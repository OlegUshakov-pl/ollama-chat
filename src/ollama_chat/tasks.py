# Licensed under the MIT License
# https://github.com/craigahobbs/ollama-chat/blob/main/LICENSE

"""
The ollama-chat scheduled task manager
"""

# pylint: disable=cyclic-import
# The tasks module and the chat module depend on each other's helpers. Both imports are
# lazy (function-level), so no actual import cycle occurs at run time.

import datetime
import json
import pathlib
import re
import threading
import time
import types
import uuid

from .memory import MEMORY_LIMIT_DEFAULT, memory_context, workspace_dir
from .providers.registry import create_provider, provider_config


# The tools a scheduled task may have in its tools list. The read-only tools are the default;
# send_email is opt-in (unchecked by default in the tasks page) since a task sending email has
# no user confirmation step.
TASK_TOOLS = ('web_search', 'fetch_page', 'check_email', 'send_email')
TASK_DEFAULT_TOOLS = ('web_search', 'fetch_page', 'check_email')


def _task_web_tools():
    # Imported inline to avoid a circular import with the chat and email modules
    from .email_tools import EMAIL_TOOLS  # pylint: disable=import-outside-toplevel
    from .web_tools import WEB_TOOLS  # pylint: disable=import-outside-toplevel
    return [*WEB_TOOLS, *EMAIL_TOOLS]


# Is a task enabled? (Tasks created before the enabled field, or with it unset, are enabled.)
def task_enabled(task):
    return task.get('enabled', True)


# A task's last-run generation statistics, as stored by run_stored_task - {'tokPerSec', ...} for
# the exchange stats of its task conversation, or None when the last run reported none
def task_run_stats(task):
    tok_per_sec = task.get('lastTokPerSec')
    if not isinstance(tok_per_sec, (int, float)) or isinstance(tok_per_sec, bool) or tok_per_sec <= 0:
        return None
    stats = {'tokPerSec': round(float(tok_per_sec), 1)}
    for stored_key, stats_key in (('lastEvalCount', 'evalCount'), ('lastPromptEvalCount', 'promptEvalCount')):
        count = task.get(stored_key)
        if isinstance(count, int) and not isinstance(count, bool) and count > 0:
            stats[stats_key] = count
    return stats


# A task's tools list, as stored in tasks.json - None means the default read-only tools
def _task_tool_names(tools):
    if isinstance(tools, str):
        tool_names = [tool.strip() for tool in tools.split(',') if tool.strip()]
    else:
        tool_names = [tool.strip() for tool in (tools or TASK_DEFAULT_TOOLS)]
    unknown_tools = [tool for tool in tool_names if tool not in TASK_TOOLS]
    if unknown_tools:
        raise ValueError(f'unknown or disallowed task tool(s): {", ".join(unknown_tools)}')
    return tool_names or list(TASK_DEFAULT_TOOLS)


# The workspace task and log file names
TASKS_FILENAME = 'tasks.json'
LOGS_DIRNAME = 'logs'

# The task schedule day-of-week presets. Days are ISO weekdays - Monday is 1, Sunday is 7.
TASK_DAY_PRESETS = {'all': [1, 2, 3, 4, 5, 6, 7], 'weekdays': [1, 2, 3, 4, 5], 'weekends': [6, 7]}
_TASK_DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

# The scheduler tick, in seconds
SCHEDULER_TICK = 30

# The missed-task catch-up window
CATCHUP_WINDOW = datetime.timedelta(hours=24)


# The workspace tasks.json path
def tasks_path(workspace):
    return pathlib.Path(workspace, TASKS_FILENAME)


# Load the workspace's task list, or [] when there is no (or an unreadable) tasks.json
def load_tasks(workspace):
    try:
        with open(tasks_path(workspace), 'r', encoding='utf-8') as tasks_fh:
            tasks = json.load(tasks_fh)
    except (OSError, ValueError, TypeError):
        return []
    return tasks if isinstance(tasks, list) else []


# Save the workspace's task list
def save_tasks(workspace, tasks):
    workspace_path = pathlib.Path(workspace)
    workspace_path.mkdir(parents=True, exist_ok=True)
    with open(tasks_path(workspace), 'w', encoding='utf-8') as tasks_fh:
        json.dump(tasks, tasks_fh, indent=4)


# Generate a new, unique task ID from the task's name
def task_id_new(name, tasks):
    task_id_base = (re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-') or 'task')
    suffix = 0
    while True:
        task_id = task_id_base + (f'-{suffix}' if suffix else '')
        if not any(task.get('id') == task_id for task in tasks):
            return task_id
        suffix += 1


# Parse a task's "HH:MM" schedule time
def parse_task_time(text):
    match = re.fullmatch(r'(\d{1,2}):(\d{2})', str(text).strip())
    if not match:
        raise ValueError(f'invalid time "{text}", expected "HH:MM"')
    hours, minutes = (int(match.group(1)), int(match.group(2)))
    if not (0 <= hours <= 23 and 0 <= minutes <= 59):
        raise ValueError(f'invalid time "{text}", expected "HH:MM"')
    return datetime.time(hours, minutes)


# Parse a task's run days - 'all', 'weekdays', 'weekends', or a comma list of ISO weekdays
# (Monday is 1, Sunday is 7)
def parse_task_days(text):
    text = str(text).strip().lower()
    if text in TASK_DAY_PRESETS:
        return list(TASK_DAY_PRESETS[text])
    days = []
    for day_text in text.split(','):
        match = re.fullmatch(r'\s*([1-7])\s*', day_text)
        if not match:
            raise ValueError(f'invalid days "{text}", expected "all", "weekdays", "weekends", or "1,3,5"')
        day = int(match.group(1))
        if day not in days:
            days.append(day)
    if not days:
        raise ValueError(f'invalid days "{text}"')
    return sorted(days)


# Textual description of a task's run days
def task_days_text(days):
    if not days:
        return 'never'
    if sorted(days) == TASK_DAY_PRESETS['all']:
        return 'every day'
    return ', '.join(_TASK_DAY_NAMES[day - 1] for day in sorted(days))


# Textual summary of the task list, for the /tasks command reply
def tasks_summary(tasks):
    if not tasks:
        return 'There are no scheduled tasks.'
    lines = ['Tasks:']
    for ix, task in enumerate(tasks):
        line = \
            f'{ix + 1}. {task.get("id", "")} - "{task.get("name", "")}" - ' \
            f'{task.get("time", "")} {task_days_text(task.get("days"))} - model {task.get("model", "")}'
        if not task_enabled(task):
            line += ' (disabled)'
        if task.get('lastRun'):
            line += f' - last run {task["lastRun"]}'
        if task.get('lastError'):
            line += f' - ERROR: {task["lastError"]}'
        lines.append(line)
    return '\n'.join(lines)


# Add a task to the workspace's task list, returning the new task's ID
def task_add(workspace, name, run_time, days, prompt, model, num_ctx=None, tools=None, dest='daily'):
    tasks = load_tasks(workspace)
    tool_names = _task_tool_names(tools)
    task = {
        'id': task_id_new(name, tasks),
        'name': name,
        'time': run_time.strftime('%H:%M'),
        'days': sorted(days),
        'prompt': prompt,
        'model': model,
        'num_ctx': _task_num_ctx(num_ctx),
        'tools': tool_names,
        'dest': dest,
        'enabled': True,
        'lastRun': None,
        'lastError': None
    }
    tasks.append(task)
    save_tasks(workspace, tasks)
    return task['id']


# Create or update a task, for the tasks page's setTask endpoint. Creates a new task when
# task_id is None; otherwise updates the task - keeping its lastRun/lastError. All form fields
# are required. Returns the stored task dict, raising ValueError on bad field values.
def task_upsert(workspace, task_id, name, run_time, days, prompt, model, num_ctx=None, tools=None, enabled=True, \
                tool_rounds=None, provider=None):
    tasks = load_tasks(workspace)
    normalized_name = str(name or '').strip()
    if not normalized_name:
        raise ValueError('the task name must not be empty')
    tool_names = _task_tool_names(tools)
    task = None
    if task_id is not None:
        task = next((task_search for task_search in tasks if task_search.get('id') == task_id), None)
        if task is None:
            raise ValueError(f'No task "{task_id}"')

    # Validate the model
    model_name = str(model or '').strip()
    if not model_name:
        raise ValueError('the task model must not be empty')

    num_ctx = _task_num_ctx(num_ctx)
    tool_rounds = _task_tool_rounds(tool_rounds)
    # Keep an explicitly passed provider; otherwise preserve the existing one on update
    if provider is None and task is not None:
        provider = task.get('provider')
    if task is not None:
        task.update({
            'name': normalized_name,
            'time': run_time.strftime('%H:%M'),
            'days': sorted(days),
            'prompt': str(prompt or ''),
            'model': model_name,
            'provider': provider,
            'num_ctx': num_ctx,
            'tool_rounds': tool_rounds,
            'tools': tool_names,
            'enabled': bool(enabled or enabled is None),
        })
    else:
        task = {
            'id': task_id_new(normalized_name, tasks),
            'name': normalized_name,
            'time': run_time.strftime('%H:%M'),
            'days': sorted(days),
            'prompt': str(prompt or ''),
            'model': model_name,
            'provider': provider,
            'num_ctx': num_ctx,
            'tool_rounds': tool_rounds,
            'tools': tool_names,
            'dest': 'daily',
            'enabled': bool(enabled or enabled is None),
            'lastRun': None,
            'lastError': None
        }
        tasks.append(task)
    save_tasks(workspace, tasks)
    return task


# A task's num_ctx argument, as stored in tasks.json - None, or a positive integer
def _task_num_ctx(num_ctx):
    if num_ctx is None or num_ctx == '':
        return None
    try:
        num_ctx = int(num_ctx)
    except (TypeError, ValueError):
        raise ValueError(f'invalid num_ctx "{num_ctx}"') from None
    if num_ctx <= 0:
        raise ValueError(f'invalid num_ctx "{num_ctx}"')
    return num_ctx


# A task's tool-call round limit, as stored in tasks.json - None (default), or 1-50
def _task_tool_rounds(tool_rounds):
    if tool_rounds is None or tool_rounds == '':
        return None
    try:
        tool_rounds = int(tool_rounds)
    except (TypeError, ValueError):
        raise ValueError(f'invalid tool_rounds "{tool_rounds}"') from None
    if not 1 <= tool_rounds <= 50:
        raise ValueError(f'invalid tool_rounds "{tool_rounds}"')
    return tool_rounds


# Remove a task from the workspace's task list by ID
def task_remove(workspace, task_id):
    tasks = load_tasks(workspace)
    tasks_new = [task for task in tasks if task.get('id') != task_id]
    if len(tasks_new) == len(tasks):
        raise ValueError(f'No task "{task_id}"')
    save_tasks(workspace, tasks_new)


# A task's most recent scheduled run on or before "now"
def task_last_slot(task, now):
    run_time = parse_task_time(task.get('time', ''))
    days = task.get('days')
    if days is None:
        days = TASK_DAY_PRESETS['all']
    for days_back in range(8):
        day = now.date() - datetime.timedelta(days=days_back)
        if day.isoweekday() not in days:
            continue
        slot = datetime.datetime.combine(day, run_time)
        if slot <= now:
            return slot
    return None


# Run a task by ID, updating lastRun/lastError and saving tasks.json. Returns the report text.
# Used both by the app's scheduler and by the standalone run_task.py script. With a "stop"
# threading.Event the run aborts at its next chunk or tool round once the event is set.
def run_stored_task(workspace, pool_manager, task_id, memory_limit=MEMORY_LIMIT_DEFAULT, now=None, stop=None):
    tasks = load_tasks(workspace)
    task = next((task_search for task_search in tasks if task_search.get('id') == task_id), None)
    if task is None:
        raise ValueError(f'No task "{task_id}"')

    now = datetime.datetime.now() if now is None else now
    report = None
    run_stats = {}
    try:
        report = _run_task( \
            pool_manager, workspace, task, memory_limit=memory_limit, now=now, stop=stop, stats_out=run_stats \
        )
        # An empty report is treated as a failure, so the tasks page shows why nothing was written
        if not (report or '').strip():
            report = None
            raise ValueError('the model returned an empty report')
        write_task_result(workspace, task, now, report)
        task['lastError'] = None
        log_task_event( \
            workspace, task_id, \
            f'report saved to memory/daily/{now:%Y-%m-%d}.md, {len(report)} characters', \
            now=now \
        )
    except Exception as exc:
        log_task_error(workspace, task_id, exc, now=now)
        task['lastError'] = str(exc)

    task['lastRun'] = now.strftime('%Y-%m-%d %H:%M')
    task['lastTokPerSec'] = run_stats.get('tokPerSec')
    task['lastEvalCount'] = run_stats.get('evalCount')
    task['lastPromptEvalCount'] = run_stats.get('promptEvalCount')
    save_tasks(workspace, tasks)
    return report


# Run a single task: generate the report with the tool-calling chat loop. (Never raises.)
def run_task_once(pool_manager, workspace, task, memory_limit=MEMORY_LIMIT_DEFAULT, now=None):
    # Imported inline to avoid a circular import with the chat module
    from .chat import _MAX_TOOL_ROUNDS, _StreamTokenFilter, _run_tool, _tool_call_arguments  # pylint: disable=import-outside-toplevel

    try:
        return _run_task(pool_manager, workspace, task, memory_limit=memory_limit, now=now)
    except Exception as exc:
        log_task_error(workspace, str(task.get('id', '')), exc, now=now)
        return None


# Run a single task, raising exceptions on failure. When "stats_out" (a dict) is given, the run's
# generation statistics ({'evalCount', 'tokPerSec', ...}) are stored into it on success.
def _run_task(pool_manager, workspace, task, memory_limit=MEMORY_LIMIT_DEFAULT, now=None, stop=None, stats_out=None):
    # Imported inline to avoid a circular import with the chat module
    from .chat import (FINAL_ANSWER_PROMPT, _MAX_TOOL_ROUNDS, _StreamTokenFilter, _accumulate_generation_stats,  # pylint: disable=import-outside-toplevel
                       _chunk_generation_stats, _finalize_generation_stats, _run_tool, _tool_call_arguments)

    now = datetime.datetime.now() if now is None else now

    # The model and provider come from the settings (config) when available, so a task always
    # follows the currently selected model/provider instead of a stale value saved with it.
    app = getattr(pool_manager, 'app', None)
    config_model = None
    config_provider = None
    if app is not None:
        with app.config() as config:
            config_model = config.get('model')
            config_provider = config.get('provider')
            provider_id = config_provider or task.get('provider')
            provider_entry = provider_config(config, provider_id)
        crypto = getattr(app, 'crypto', None) or getattr(pool_manager, 'crypto', None)
    else:
        provider_id = task.get('provider')
        provider_entry = provider_config({}, provider_id)
        crypto = getattr(pool_manager, 'crypto', None)
    model = config_model or task.get('model')
    if not model:
        raise ValueError(f'task "{task["id"]}" has no model')

    provider = create_provider(provider_id, pool_manager, provider_entry, crypto=crypto)

    # The messages - workspace memory context plus the task prompt
    prompt = str(task.get('prompt') or '')
    messages = []
    memory_text = memory_context(workspace, prompt, memory_limit)
    if memory_text:
        messages.append({'role': 'system', 'content': memory_text})
    messages.append({'role': 'user', 'content': prompt})

    # The task's allowed tools (read-only tools only) - unused when the model can't tool-call.
    # The model capabilities fetch (an /api/show request for Ollama) happens only when the task
    # has tools and is shared with chat_stream.
    capabilities = None
    request_tools = None
    task_tool_names = [tool for tool in (task.get('tools') or []) if tool in TASK_TOOLS]
    if task_tool_names:
        capabilities = provider.model_capabilities(model)
        request_tools = _task_tool_list(capabilities, task_tool_names)

    # Generate the report using the chat tool-calling loop. The chat shim allows send_email
    # only when the task's tools explicitly include it - otherwise chat.py's send_email flow
    # rejects the call.
    chat_shim = types.SimpleNamespace(
        app=types.SimpleNamespace(pool_manager=pool_manager),
        allow_email_send='send_email' in (task.get('tools') or [])
    )
    tool_rounds = 0
    final_attempts = 0
    generation_stats = {'evalCount': 0, 'promptEvalCount': 0, 'evalDurationSec': 0.0}
    # The task's tool-call round limit (default 5) - tolerate a bad stored value
    task_tool_rounds = task.get('tool_rounds')
    max_tool_rounds = task_tool_rounds if isinstance(task_tool_rounds, int) and task_tool_rounds >= 1 \
        else _MAX_TOOL_ROUNDS
    while True:
        # Stopped by the user?
        if stop is not None and stop.is_set():
            raise ValueError('the task was stopped')

        round_tools = request_tools if request_tools is None or tool_rounds < max_tool_rounds else None

        # The tool call budget was just exhausted - tell the model to write its final answer now,
        # instead of planning more tool calls. Some models (e.g. MiMo) keep emitting tool calls
        # with an empty content even once the tools are no longer offered.
        if request_tools is not None and round_tools is None and final_attempts == 0:
            messages.append({'role': 'user', 'content': FINAL_ANSWER_PROMPT})

        # Stream this round's response, collecting the model's tool calls
        content_filter = _StreamTokenFilter()
        round_content = ''
        tool_calls = []
        round_started = time.monotonic()
        round_chunk_stats = None
        for chunk in provider.chat_stream( \
            model, messages, think=False, tools=round_tools, num_ctx=task.get('num_ctx'), \
            capabilities=capabilities \
        ):
            # Stopped by the user?
            if stop is not None and stop.is_set():
                raise ValueError('the task was stopped')

            message = chunk.get('message') or {}
            if message.get('content'):
                round_content += content_filter.add(message['content'])
            if message.get('tool_calls'):
                tool_calls.extend(message['tool_calls'])
            chunk_stats = _chunk_generation_stats(chunk)
            if chunk_stats:
                round_chunk_stats = chunk_stats
            if chunk.get('done'):
                break
        _accumulate_generation_stats(generation_stats, round_chunk_stats, time.monotonic() - round_started)

        # A round with the tools still offered: execute the tool calls and loop
        if round_tools is not None and tool_calls:
            tool_rounds += 1
            messages.append({'role': 'assistant', 'content': round_content, 'tool_calls': tool_calls})
            for tool_call in tool_calls:
                tool_name, arguments = _tool_call_arguments(tool_call)
                try:
                    tool_content, _tool_event = _run_tool(chat_shim, tool_name, arguments)
                except Exception as exc:
                    # Tool errors are returned to the model as text rather than failing the task
                    tool_content = f'Error: {exc}'
                messages.append({'role': 'tool', 'tool_name': tool_name, 'content': tool_content})
            continue

        # With the tools no longer offered, the round's content is the report. But a model that
        # answers with yet more phantom tool calls and no text gets one more chance to write it -
        # the FINAL_ANSWER_PROMPT message is already in the history.
        if round_content or not tool_calls or final_attempts >= 1:
            if stats_out is not None:
                finalized_stats = _finalize_generation_stats(generation_stats)
                if finalized_stats:
                    stats_out.update(finalized_stats)
            return round_content
        final_attempts += 1


# A task's allowed tool list (only the task's permitted, read-only tools), or None when the
# model doesn't support tool calling
def _task_tool_list(capabilities, tool_names):
    if not capabilities.get('tools'):
        return None
    return [tool for tool in _task_web_tools() if tool['function']['name'] in tool_names]


# Write a single task's report to the daily memory file (memory/daily/YYYY-MM-DD.md)
def write_task_result(workspace, task, now, report):
    daily_dir = pathlib.Path(workspace, 'memory', 'daily')
    daily_dir.mkdir(parents=True, exist_ok=True)
    with open(daily_dir / f'{now:%Y-%m-%d}.md', 'a', encoding='utf-8') as daily_fh:
        daily_fh.write(
            f'\n## {task["name"]} ({now:%H:%M})\n\n'
            + report.strip()
            + '\n'
        )


# Log a task error to workspace/logs/YYYY-MM-DD.log
def log_task_error(workspace, task_id, error, now=None):
    _log_task_line(workspace, task_id, 'ERROR', str(error), now=now)


# Log a task event (e.g. a successful run) to workspace/logs/YYYY-MM-DD.log
def log_task_event(workspace, task_id, message, now=None):
    _log_task_line(workspace, task_id, 'OK', str(message), now=now)


def _log_task_line(workspace, task_id, level, message, now=None):
    now = datetime.datetime.now() if now is None else now
    logs_dir = pathlib.Path(workspace, LOGS_DIRNAME)
    logs_dir.mkdir(parents=True, exist_ok=True)
    with open(logs_dir / f'{now:%Y-%m-%d}.log', 'a', encoding='utf-8') as logs_fh:
        logs_fh.write(f'{now:%H:%M:%S} {level} task "{task_id}": {message}\n')


# A task's run log - the workspace's log lines that mention the task, newest first. Each line
# is prefixed with its log file's date, so entries from different days are distinguishable.
# Returns the log text, or None when there are no log lines for the task.
def task_log_text(workspace, task_id, max_lines=50):
    logs_dir = pathlib.Path(workspace, LOGS_DIRNAME)
    lines = []
    if logs_dir.is_dir():
        for log_path in sorted(logs_dir.glob('*.log'), reverse=True):
            try:
                with open(log_path, 'r', encoding='utf-8') as log_fh:
                    content_lines = log_fh.read().splitlines()
            except OSError:
                continue
            lines.extend(reversed([f'{log_path.stem} {line}' for line in content_lines]))
    log_lines = [line for line in lines if f'task "{task_id}"' in line]
    if not log_lines:
        return None
    return '\n'.join(log_lines[:max_lines])


# The scheduled task manager, running tasks due on their schedule
class TaskManager():
    __slots__ = ('app', 'started', 'running', 'running_lock', 'stop_events')


    def __init__(self, app):
        self.app = app
        # Carry the app and its crypto on the pool manager so provider adapters can resolve
        # the provider's config entry and decrypt its API key
        try:
            self.app.pool_manager.app = self.app
            self.app.pool_manager.crypto = self.app.crypto
        except Exception:  # pylint: disable=broad-exception-caught
            pass
        self.started = False
        self.running = set()
        self.running_lock = threading.Lock()
        self.stop_events = {} # task ID -> threading.Event, for running tasks

        # Start the scheduler thread when the workspace already has tasks - otherwise the
        # thread starts lazily, when a task is added
        with app.config() as config:
            tasks = load_tasks(workspace_dir(config))
        if tasks:
            self.start()


    # Start the scheduler thread, if not already running
    def start(self):
        if self.started:
            return
        self.started = True
        thread = threading.Thread(target=TaskManager.task_thread_fn, args=(self,))
        thread.daemon = True
        thread.start()


    @staticmethod
    def task_thread_fn(task_manager):
        while True:
            task_manager.tick()
            threading.Event().wait(SCHEDULER_TICK)


    # Run a task by ID now (e.g. the tasks page's "Run now" button), updating lastRun/lastError
    def run_task_by_id(self, task_id, now=None):
        return self._run_tracked(task_id, lambda stop: self._run_task_by_id(task_id, now, stop))


    # run_task_by_id's body, wrapped to track the task's running state
    def _run_task_by_id(self, task_id, now=None, stop=None):
        with self.app.config() as config:
            workspace = str(workspace_dir(config))
            memory_limit = config.get('memoryLimit', MEMORY_LIMIT_DEFAULT)
        now = datetime.datetime.now() if now is None else now
        report = run_stored_task(workspace, self.app.pool_manager, task_id, memory_limit=memory_limit, now=now, stop=stop)
        # On success, publish the report as a task conversation the user can continue chatting with
        if report is not None:
            task = next((loaded_task for loaded_task in load_tasks(workspace) if loaded_task.get('id') == task_id), None)
            if task is not None:
                self.add_task_conversation(task, report, now, task_run_stats(task))
        return report


    # Is the task currently running? (The tasks page shows a "Running" spinner.)
    def task_running(self, task_id):
        with self.running_lock:
            return task_id in self.running


    # Request a running task's stop. Returns True when the task was running - the task run
    # aborts at its next chunk or tool round, and then reports "stopped" as its lastError.
    def stop_task(self, task_id):
        with self.running_lock:
            stop_event = self.stop_events.get(task_id)
        if stop_event is None:
            return False
        stop_event.set()
        return True


    # Run a task function, tracking the task's ID as running for the duration
    def _run_tracked(self, task_id, run_fn):
        stop_event = threading.Event()
        with self.running_lock:
            self.running.add(task_id)
            self.stop_events[task_id] = stop_event
        try:
            return run_fn(stop_event)
        finally:
            with self.running_lock:
                self.running.discard(task_id)
                self.stop_events.pop(task_id, None)


    # Run all due tasks. The "now" and "catchup" arguments are for unit tests.
    def tick(self, now=None, catchup=None):
        now = datetime.datetime.now() if now is None else now
        with self.app.config() as config:
            workspace = str(workspace_dir(config))
            memory_limit = config.get('memoryLimit', MEMORY_LIMIT_DEFAULT)
            if catchup is None:
                catchup = config.get('tasksCatchUp', False)

        tasks = load_tasks(workspace)
        for task in tasks:
            try:
                self._tick_task(workspace, task, now, memory_limit, catchup)
            except Exception: # pylint: disable=broad-exception-caught
                pass


    # Run a single task if its scheduled time has came (and it hasn't already run for the slot)
    def _tick_task(self, workspace, task, now, memory_limit, catchup):
        # Disabled tasks never run
        if not task_enabled(task):
            return
        slot = task_last_slot(task, now)
        if slot is None:
            return

        # Already ran for this slot?
        last_run_text = task.get('lastRun')
        if last_run_text:
            try:
                if datetime.datetime.strptime(last_run_text, '%Y-%m-%d %H:%M') >= slot:
                    return
            except ValueError:
                pass

        # Run now, catch up on missed runs within the catch-up window, or wait for the next
        # scheduled run
        delta = now - slot
        if not (delta <= datetime.timedelta(seconds=2 * SCHEDULER_TICK) or (catchup and delta <= CATCHUP_WINDOW)):
            return
        report = self._run_tracked(task['id'], lambda stop: run_stored_task( \
            workspace, self.app.pool_manager, task['id'], memory_limit=memory_limit, now=now, stop=stop \
        ))
        # On success, publish the report as a task conversation the user can continue chatting with
        if report is not None:
            reloaded_task = next( \
                (loaded_task for loaded_task in load_tasks(workspace) if loaded_task.get('id') == task['id']), task \
            )
            self.add_task_conversation(reloaded_task, report, now, task_run_stats(reloaded_task))


    # Add a "task conversation" holding a finished task run's report. The conversation appears in
    # the sidebar's Tasks section, where the user can open it and ask questions about the report.
    # The run's generation statistics ("stats") ride along on the exchange when the task recorded any.
    def add_task_conversation(self, task, report, now, stats=None):
        exchange = {'user': str(task.get('prompt') or ''), 'model': report}
        if stats:
            exchange['stats'] = stats
        with self.app.config(save=True) as config:
            config['conversations'].insert(0, {
                'id': str(uuid.uuid4()),
                'model': str(task.get('model') or ''),
                'title': f'{task.get("name") or "Task"} {now:%Y-%m-%d %H:%M}',
                'exchanges': [exchange],
                'taskId': str(task.get('id') or '')
            })
