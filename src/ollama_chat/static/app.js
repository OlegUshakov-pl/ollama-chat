/* Ollama Chat - new frontend (step d: composer + model picker).
 * Plain JS, no framework, no CDN, works offline. Vendor globals:
 * window.marked (marked.umd) and window.DOMPurify (purify.min.js).
 */

const STRINGS = {
    appTitle: 'Ollama Chat',
    navChat: 'Chat',
    navNewChat: 'New chat',
    chatsHeading: 'Chats',
    tasksHeading: 'Tasks',
    pinnedHeading: 'Pinned',
    greeting: 'How can I help you today?',
    composerPlaceholder: 'Send a message',
    errorBannerPrefix: 'Error: ',
    errorLoadConversations: 'Failed to load conversations.',
    errorLoadConversation: 'Failed to load the chat.',
    errorLoadModels: 'Failed to load models.',
    errorNoModel: 'No model selected. Download a model first.',
    errorSend: 'Failed to send the message.',
    sidebarToggle: 'Toggle sidebar',
    openSidebar: 'Open sidebar',
    themeToggle: 'Toggle theme',
    noConversations: 'No conversations yet.',
    noTaskRuns: 'Run a task to see results here.',
    loading: 'Loading…',
    chatMenu: 'Chat actions',
    menuRename: 'Rename',
    menuPin: 'Pin',
    menuUnpin: 'Unpin',
    menuDownload: 'Download .md',
    menuDelete: 'Delete',
    renameTitle: 'Rename chat',
    renameLabel: 'Title',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    deleteTitle: 'Delete chat',
    deleteConfirm: 'Delete this chat? This cannot be undone.',
    deleteTaskTitle: 'Delete task',
    deleteTaskConfirm: 'Delete this scheduled task? This cannot be undone.',
    deleteButton: 'Delete',
    generating: 'Generating…',
    thinkingNow: 'Thinking…',
    thoughtDone: 'Thought',
    retry: 'Retry',
    backToChats: 'Back to chats',
    sendLabel: 'Send',
    stopLabel: 'Stop',
    modelLabel: 'Model',
    selectModel: 'Select model',
    noModels: 'No models',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    regenerateLabel: 'Regenerate',
    deleteResponseLabel: 'Delete response',
    deleteEntryLabel: 'Delete entry',
    downloadEntryLabel: 'Download as Markdown',
    codeLabel: 'code',
    svgPreviewLabel: 'SVG preview',
    imageViewerLabel: 'Image viewer',
    imageOpenOriginal: 'Open original',
    thinkingOn: 'Thinking on',
    thinkingOff: 'Thinking off',
    webSearchOn: 'Web search on',
    webSearchOff: 'Web search off',
    toolRounds: 'Tool call rounds',
    emailOn: 'Email tools on',
    emailOff: 'Email tools off',
    toolsLabel: 'Tools',
    toolSearch: 'Search',
    toolOpen: 'Opened page',
    toolCheck: 'Read email',
    toolSend: 'Email to',
    emailConfirmTitle: 'Send this email?',
    emailDraftTo: 'To',
    emailDraftSubject: 'Subject',
    emailSendDraft: 'Send',
    emailDiscard: 'Discard',
    emailSent: 'Email sent',
    menuExportPdf: 'Export PDF',
    pdfExported: 'PDF exported to',
    uploadFile: 'Upload file',
    uploadFilesMax: 'A maximum of 10 files can be attached to a message.',
    uploadFilesType: 'Only txt, md, docx, png, jpg and jpeg files can be attached.',
    removeFile: 'Remove file',
    attachedFiles: 'Attached files',
    openMd: 'Open markdown',
    mdViewerTitle: 'Markdown preview',
    mdClose: 'Close preview',
    navSettings: 'Settings',
    navTasks: 'Tasks',
    navProfile: 'Profile',
    profileHeading: 'Profile',
    profileHint: 'Saved to memory/USER.md in the workspace and added to the system prompt of every message. Use "Text" to edit the file as markdown.',
    profileModeForm: 'Form',
    profileModeText: 'Text',
    profileWarning: 'Do not enter passwords, secret keys, your exact home address or document numbers. USER.md is sent to the model with every message.',
    profileName: 'Name',
    profileProfession: 'Profession',
    profileCountry: 'Country',
    profileCity: 'City (optional)',
    profileTimezone: 'Time zone',
    profileTimezoneHint: 'IANA name, e.g. Europe/Warsaw - the current date and local time are added to prompts.',
    profileLanguages: 'Languages',
    profileReplyLanguage: 'Reply language',
    profileInterests: 'Interests',
    profileEquipment: 'Equipment',
    profileNotInterested: 'Not interested in',
    profileReplyStyle: 'Reply style',
    profileOther: 'Other',
    profileChars: 'characters',
    profileLimitReached: 'The profile is over the character limit - shorten it before saving.',
    profileSaved: 'Profile saved to memory/USER.md',
    settingsHeading: 'Settings',
    settingsWorkspace: 'Workspace',
    workspaceLabel: 'Workspace folder',
    workspaceHint: 'Memory files, tasks, logs, reports and exports live here.',
    workspaceSave: 'Save workspace',
    workspaceSaved: 'Workspace saved',
    workspaceError: 'The folder does not exist and could not be created (or is not writable).',
    settingsOllama: 'Ollama server',
    ollamaHostLabel: 'Ollama server URL',
    ollamaHostHint: 'Address of the local Ollama server, e.g. http://127.0.0.1:11434 on this machine or http://192.168.1.50:11434 on another machine. On a remote machine Ollama must listen on the network (OLLAMA_HOST=0.0.0.0:11434) and the firewall must allow the port. Leave empty to use the OLLAMA_HOST environment variable or the default http://127.0.0.1:11434. Test checks the URL currently typed in the field.',
    ollamaSaved: 'Ollama server saved',
    ollamaSave: 'Save Ollama server',
    settingsGmail: 'Gmail (IMAP / SMTP)',
    imapHostLabel: 'IMAP server',
    imapPortLabel: 'IMAP port',
    smtpHostLabel: 'SMTP server',
    smtpPortLabel: 'SMTP port',
    emailUserLabel: 'Account (login)',
    emailUserHint: 'For Gmail, your e-mail address, e.g. you@gmail.com.',
    emailPasswordLabel: 'App password',
    emailPasswordHint: 'Stored on the server in .env and never sent back to the browser.',
    emailPasswordSave: 'Leave empty to keep the saved password.',
    emailPasswordSavedPlaceholder: '•••••••• (saved)',
    settingsSaveEmail: 'Save',
    emailSaved: 'Email settings saved',
    testConnection: 'Test connection',
    testing: 'Testing…',
    connectionHint: 'This checks the saved settings - save first.',
    connectionOk: 'Connection OK',
    openaiCompatibleAdd: '+ OpenAI Compatible',
    openaiCompatibleAdded: 'OpenAI Compatible provider added',
    openaiCompatibleHint: 'Local OpenAI-compatible server (LM Studio, llama.cpp, vLLM or another machine). The API key is optional for local servers. Examples: http://localhost:1234/v1, http://192.168.1.50:8080/v1.',
    portHint: 'Port',
    tasksHeading: 'Tasks',
    newTask: 'New task',
    noTasks: 'No scheduled tasks yet.',
    taskNewTitle: 'New task',
    taskEditTitle: 'Edit task',
    taskNameLabel: 'Name',
    taskTimeLabel: 'Run time',
    taskDaysLabel: 'Run days',
    dayNames: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    taskPromptLabel: 'Task prompt',
    taskModelLabel: 'Model',
    taskNumCtxLabel: 'Context size (num_ctx)',
    taskNumCtxHint: 'Leave empty for the default context size.',
    taskToolRoundsLabel: 'Tool call rounds',
    taskToolRoundsHint: 'How many web/email tool rounds the task may use. Default is 5.',
    taskDefaultLabel: 'default',
    taskToolsLabel: 'Allowed tools',
    sendEmailDefaultOff: 'off by default - a task sending email is not confirmed by anyone',
    taskEnabledLabel: 'Enabled',
    taskRunNow: 'Run now',
    taskStop: 'Stop',
    taskStarted: 'Task started - see the workspace logs for the result',
    taskRunning: 'Running…',
    taskLastRun: 'Last run',
    taskSchedule: 'Schedule',
    taskEditing: 'Editing',
    scheduleEveryDay: 'every day',
    taskSaveLabel: 'Save task',
    taskLogTitle: 'Task log',
    noTaskLog: 'No log entries for this task yet.',
    toolsTaskWebSearch: 'Web search',
    toolsTaskFetchPage: 'Open pages',
    toolsTaskCheckEmail: 'Read email',
    toolsTaskSendEmail: 'Send email',
    everyDayShort: 'Every day',
    navMemory: 'Memory',
    memoryHeading: 'Memory',
    memoryEnabled: 'Auto memory: on',
    memoryDisabled: 'Auto memory: off',
    memoryModel: 'Extraction model:',
    memoryChatModel: 'current chat model (local Ollama)',
    memoryFind: 'Find facts in this chat',
    memoryFinding: 'Looking for facts…',
    memoryStarted: 'Looking for facts in the background',
    memoryNotStarted: 'Open a chat first, then find facts in it.',
    memoryAcceptAll: 'Accept all',
    memoryRejectAll: 'Reject all',
    memoryAccept: 'Accept',
    memoryReject: 'Reject',
    memoryEdit: 'Edit',
    memorySave: 'Save',
    memoryCancel: 'Cancel',
    memoryAdd: 'Add',
    memoryUpdate: 'Change',
    memoryDelete: 'Delete',
    memoryTargetMemory: 'MEMORY.md',
    memoryTargetUser: 'USER.md',
    memoryWas: 'was',
    memoryEmpty: 'No pending facts. Enable auto memory in Settings → General → Auto memory, or use "Find facts in this chat".',
    memoryNotice: 'New facts for memory:',
    memoryNoticeOpen: 'open',
    memorySettings: 'Auto memory',
    memorySettingsHint: 'A local model proposes durable facts after replies. Nothing is written until you confirm it on the Memory page. Only text you typed is analyzed; memory is never sent to a cloud provider.',
    memoryEnableLabel: 'Propose memory facts',
    memoryModelLabel: 'Extraction model',
    memoryModelDefault: 'Current chat model (local Ollama)',
    memoryEveryLabel: 'Every N exchanges',
    memoryMinCharsLabel: 'Minimum typed characters',
    memoryMaxPendingLabel: 'Maximum pending facts',
    memoryCloudHint: 'A cloud provider is selected. Set an extraction model to keep memory on local Ollama, otherwise auto memory stays off.',
    memorySaved: 'Auto-memory settings saved',
    memoryError: 'Failed to load memory proposals.',
};

/** Inline SVG icons (contour style, 20px, stroke 1.75, currentColor). */
const ICONS = {
    panel: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/></svg>',
    newChat: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    dots: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>',
    sun: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    up: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
    stop: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',
    chevron: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    bulb: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2Z"/></svg>',
    copy: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    refresh: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/></svg>',
    trash: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>',
    download: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>',
    paw: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="10" r="5"/><path d="M8 21v-1a4 4 0 0 1 4-4 4 4 0 0 1 4 4v1"/><path d="M16 7.5V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2.5"/><path d="M4 11.5V9a6 6 0 0 1 6-6h0a6 6 0 0 1 6 6v2.5"/></svg>',
    pawOff: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="10" r="5"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="4" y1="7" x2="20" y2="23"/><path d="M16 7.5V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2.5"/></svg>',
    globe: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><ellipse cx="12" cy="12" rx="4" ry="9"/></svg>',
    globeOff: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><ellipse cx="12" cy="12" rx="4" ry="9"/><line x1="4.5" y1="4.5" x2="19.5" y2="19.5"/></svg>',
    mail: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    mailOff: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/><line x1="4" y1="5" x2="20" y2="19"/></svg>',
    pdfExport: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M12 18v-5"/><path d="m9 16 3 3 3-3"/></svg>',
    upload: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    clip: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.44 11.05 12.25 20.24a6 6 0 0 1-8.49-8.49l8.57-8.57a4 4 0 1 1 5.66 5.66l-8.58 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    md: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M8 9h2"/></svg>',
    user: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',
    gear: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    checklist: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h12"/><path d="M9 12h12"/><path d="M9 18h12"/><path d="m3 6 1 1 2-2"/><path d="m3 12 1 1 2-2"/><path d="m3 18 1 1 2-2"/></svg>',
    play: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 3 14 9-14 9Z"/></svg>',
    folder: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h5l2 2h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg>',
    edit: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    memory: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a3 3 0 0 0-5.7-1.3A3 3 0 0 0 3.5 8 3 3 0 0 0 4 14a3 3 0 0 0 3 4.8A3 3 0 0 0 12 20V5Z"/><path d="M12 5a3 3 0 0 1 5.7-1.3A3 3 0 0 1 20.5 8a3 3 0 0 1-.5 6 3 3 0 0 1-3 4.8A3 3 0 0 1 12 20"/></svg>',
    pin: '<svg class="icon icon-small" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17v5"/><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3-1-6z"/></svg>',
};

/** The tool-call round limit options the composer's tool-rounds button cycles through. */
const TOOL_ROUNDS_OPTIONS = [1, 3, 5, 10, 20];
const TOOL_ROUNDS_DEFAULT = 5;

/** Poll interval (ms) while a response is generating. */
const POLL_MS = 400;
/** Poll interval (ms) for the tasks page list refresh. */
const TASKS_POLL_MS = 4000;

/** Poll interval (ms) refreshing the sidebar's task runs and chats without a page reload. */
const SIDEBAR_POLL_MS = 5000;

/** The task tools thetasks form offers, in order (send_email is opt-in: unchecked). */
const TASK_FORM_TOOLS = ['web_search', 'fetch_page', 'check_email', 'send_email'];

/** The user profile form fields - the field id, the USER.md bullet key and which section of
 * USER.md the field belongs to (values are written as "- <key>: <value>" bullets). */
const PROFILE_FIELDS = [
    { id: 'name', key: 'Name', str: 'profileName', section: 'user' },
    { id: 'profession', key: 'Profession', str: 'profileProfession', section: 'user' },
    { id: 'country', key: 'Country', str: 'profileCountry', section: 'user' },
    { id: 'city', key: 'City', str: 'profileCity', section: 'user' },
    { id: 'timezone', key: 'Timezone', str: 'profileTimezone', section: 'user' },
    { id: 'languages', key: 'Languages', str: 'profileLanguages', section: 'user' },
    { id: 'interests', key: 'Interests', str: 'profileInterests', section: 'user' },
    { id: 'equipment', key: 'Equipment', str: 'profileEquipment', section: 'user' },
    { id: 'replyLanguage', key: 'Reply language', str: 'profileReplyLanguage', section: 'prefs' },
    { id: 'notInterested', key: 'Not interested in', str: 'profileNotInterested', section: 'prefs' },
    { id: 'replyStyle', key: 'Reply style', str: 'profileReplyStyle', section: 'prefs' },
    { id: 'other', key: 'Other', str: 'profileOther', section: 'prefs' }
];

/** Maximum number of files that can be attached to a single message. */
const MAX_ATTACH_FILES = 10;

/** File extensions accepted as message attachments. */
const ATTACH_FILE_EXTS = ['txt', 'md', 'docx', 'png', 'jpg', 'jpeg'];

/** File extensions read as base64 images rather than text. */
const IMAGE_FILE_EXTS = ['png', 'jpg', 'jpeg'];

/** Distance (px) from the bottom that still counts as "at the bottom" for autoscroll. */
const SCROLL_STICK_PX = 80;

const root = document.getElementById('app');

let uploadFiles = [];

const state = {
    route: parseRoute(),
    conversations: [],
    sidebarTimer: null,
    sidebarSnapshot: null,
    error: null,
    openMenuId: null,
    contextMenu: null,
    modal: null,
    sidebarCollapsed: false,
    current: null,
    pollTimer: null,
    models: null,
    selectedModel: null,
    modelMenuOpen: false,
    drafts: {},
    composerFocus: false,
    sending: false,
    thinkingOpen: {},
    thinkingEnabled: loadThinkingEnabled(),
    toolsOpen: {},
    webSearchEnabled: loadWebSearchEnabled(),
    emailEnabled: loadEmailEnabled(),
    toolRounds: loadToolRounds(),
    notice: null,
    uploading: false,
    mdViewer: null,
    workspace: null,
    settings: { loading: false, error: null, data: null, saving: false, test: null, notice: null, savingEmail: false, savingOllama: false, ollamaTest: null },
    settingsTab: 'general',
    selectedProvider: null,
    providerForms: {},
    providers: { loading: false, error: null, list: [], models: {}, saving: {}, testing: {}, notice: null },
    profile: { loading: false, error: null, data: null, saving: false, notice: null, values: {}, mode: 'form' },
    tasksPage: { loading: false, error: null, items: null, timer: null },
    taskForm: null,
    taskLog: null,
    memoryPage: { loading: false, error: null, data: null, settings: null, busy: false, editing: null, notice: null },
    memoryBadge: 0,
    memoryLastSeen: 0,
    memoryNotice: null,
    memoryTimer: null,
    lastChatId: null,
};

function loadThinkingEnabled() {
    try {
        return window.localStorage.getItem('ollama-chat-thinking') === 'true';
    } catch (err) { return true; }
}

function saveThinkingEnabled(val) {
    try { window.localStorage.setItem('ollama-chat-thinking', String(val)); } catch (err) { /* ignore */ }
}

function loadWebSearchEnabled() {
    try {
        return window.localStorage.getItem('ollama-chat-websearch') === 'true';
    } catch (err) { return false; }
}

function saveWebSearchEnabled(val) {
    try { window.localStorage.setItem('ollama-chat-websearch', String(val)); } catch (err) { /* ignore */ }
}

function loadEmailEnabled() {
    try {
        return window.localStorage.getItem('ollama-chat-email') === 'true';
    } catch (err) { return false; }
}

function saveEmailEnabled(val) {
    try { window.localStorage.setItem('ollama-chat-email', String(val)); } catch (err) { /* ignore */ }
}

function loadToolRounds() {
    try {
        const value = Number(window.localStorage.getItem('ollama-chat-toolrounds'));
        return TOOL_ROUNDS_OPTIONS.includes(value) ? value : TOOL_ROUNDS_DEFAULT;
    } catch (err) { return TOOL_ROUNDS_DEFAULT; }
}

function saveToolRounds(val) {
    try { window.localStorage.setItem('ollama-chat-toolrounds', String(val)); } catch (err) { /* ignore */ }
}

function fileExt(name) {
    return String(name).split('.').pop().toLowerCase();
}

function isAttachFile(file) {
    return ATTACH_FILE_EXTS.includes(fileExt(file.name));
}

function uploadFileKey(file) {
    return `${file.name}:${file.size}`;
}

/** The attachment-related error banner messages. */
function uploadError(kind) {
    return `${STRINGS.errorBannerPrefix}${kind}`;
}

function isUploadError() {
    return state.error === uploadError(STRINGS.uploadFilesMax) || state.error === uploadError(STRINGS.uploadFilesType);
}

/** Add the selected files to the attachment list (keeping the 10 file maximum). */
function addUploadFiles(selected) {
    const rejected = selected.filter((file) => !isAttachFile(file));
    const chosen = selected.filter((file) => isAttachFile(file) &&
        !uploadFiles.some((fileCur) => uploadFileKey(fileCur) === uploadFileKey(file)));
    const room = Math.max(MAX_ATTACH_FILES - uploadFiles.length, 0);
    uploadFiles = uploadFiles.concat(chosen.slice(0, room));
    if (rejected.length) {
        state.error = uploadError(STRINGS.uploadFilesType);
    } else if (chosen.length > room) {
        state.error = uploadError(STRINGS.uploadFilesMax);
    } else if (isUploadError()) {
        state.error = null;
    }
    return uploadFiles.length;
}

/** Remove one of the attached files by its index. */
function removeUploadFile(ix) {
    uploadFiles.splice(ix, 1);
    if (state.error === uploadError(STRINGS.uploadFilesMax)) {
        state.error = null;
    }
}

function readFilesAsData(files) {
    const results = [];
    for (const file of files.slice(0, MAX_ATTACH_FILES)) {
        const ext = fileExt(file.name);
        if (!ATTACH_FILE_EXTS.includes(ext)) continue;
        results.push(new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
                let data;
                if (IMAGE_FILE_EXTS.includes(ext)) {
                    const base64 = reader.result.split(',')[1] || reader.result;
                    data = base64;
                } else {
                    data = reader.result;
                }
                resolve({ name: file.name, type: file.type || `application/${ext === 'docx' ? 'vnd.openxmlformats-officedocument.wordprocessingml.document' : ext === 'md' ? 'markdown' : ext === 'txt' ? 'plaintext' : ext === 'png' ? 'png' : 'jpeg'}`, data });
            };
            reader.onerror = () => resolve(null);
            if (IMAGE_FILE_EXTS.includes(ext)) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
        }));
    }
    return Promise.all(results).then((items) => items.filter(Boolean));
}

function parseRoute() {
    const hash = window.location.hash || '#/';
    if (hash === '#/settings') {
        return { name: 'settings' };
    }
    if (hash === '#/tasks') {
        return { name: 'tasks' };
    }
    if (hash === '#/profile') {
        return { name: 'profile' };
    }
    if (hash === '#/memory') {
        return { name: 'memory' };
    }
    const match = hash.match(/^#\/c\/([A-Za-z0-9-]+)/);
    if (match) {
        return { name: 'chat', id: match[1] };
    }
    return { name: 'new' };
}

/** The workspace folder's display name (the workspace path's last segment). */
function workspaceName() {
    const path = state.workspace || '';
    if (!path) {
        return '';
    }
    const parts = String(path).split(/[\\/]/).filter(Boolean);
    return parts.length ? parts[parts.length - 1] : path;
}

function draftKey() {
    return state.route.name === 'chat' ? `c:${state.route.id}` : 'new';
}

function getDraft() {
    return state.drafts[draftKey()] || '';
}

function setDraft(text) {
    state.drafts[draftKey()] = text;
}

async function apiGet(action, query) {
    const url = query ? `/${action}?${query}` : `/${action}`;
    const response = await fetch(url, { headers: { Accept: 'application/json' } });
    const data = await response.json();
    if (!response.ok || data.error) {
        throw new Error(data.message || data.error || `GET ${action} failed (${response.status})`);
    }
    return data;
}

async function apiPost(action, body) {
    const response = await fetch(`/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body || {}),
    });
    const data = await response.json();
    if (!response.ok || data.error) {
        throw new Error(data.message || data.error || `POST ${action} failed (${response.status})`);
    }
    return data;
}

/** Escape user text (never innerHTML user text without escaping). */
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** Render model markdown safely (marked + DOMPurify). Full polish in step (d). */
function renderMarkdown(markdownText) {
    const raw = window.marked ? window.marked.parse(String(markdownText || '')) : escapeHtml(markdownText);
    return window.DOMPurify ? window.DOMPurify.sanitize(raw) : escapeHtml(raw);
}

/** File name for the .md export (letters, digits and dashes, like before). */
function buildMarkdownFilename(title) {
    let name = String(title || '').toLowerCase().replace(/['"]/g, '');
    name = name.replace(/[^a-z0-9]+/g, '-').replace(/^-/, '').replace(/-$/, '');
    return `${name || 'chat'}.md`;
}

/** Markdown export body: "# <title>", "**Model:** <model>", then "## User:"/"## Model:" per exchange. */
function buildMarkdownExport(conversation) {
    const parts = [`# ${conversation.title}`, '', `**Model:** ${conversation.model}`];
    for (const exchange of conversation.exchanges || []) {
        parts.push('', '## User:', '');
        const files = exchange.files || [];
        if (files.length) {
            parts.push(`**Files:** ${files.map((file) => file.name).join(', ')}`, '');
        }
        parts.push(exchange.user, '', '## Model:', '', exchange.model);
    }
    return parts.join('\n');
}

/** Markdown export body for a single exchange: "# <title>", "**Model:** <model>", then the
 * "## User:"/"## Model:" sections (and the speed when the exchange recorded one). */
function buildExchangeMarkdownExport(conversation, exchange) {
    const parts = [`# ${conversation.title}`, '', `**Model:** ${conversation.model}`];
    const tokPerSec = exchangeTokPerSec(exchange);
    if (tokPerSec !== null) {
        parts.push(`**Speed:** ${tokPerSec.toFixed(1)} tok/s`);
    }
    parts.push('', '## User:', '');
    const files = exchange.files || [];
    if (files.length) {
        parts.push(`**Files:** ${files.map((file) => file.name).join(', ')}`, '');
    }
    parts.push(exchange.user || '', '', '## Model:', '', exchange.model || '');
    return parts.join('\n');
}

/** The generation speed (tokens/second) recorded on an exchange or task, or null when unknown. */
function exchangeTokPerSec(source) {
    if (!source) {
        return null;
    }
    const stats = source.stats || {};
    const value = source.lastTokPerSec ?? source.tokPerSec ?? stats.tokPerSec;
    const num = Number(value);
    return Number.isFinite(num) && num > 0 ? num : null;
}

/** The "5.6 tok/s" span shown under an entry, or '' when its speed is unknown. */
function tokPerSecHtml(source) {
    const tokPerSec = exchangeTokPerSec(source);
    if (tokPerSec === null) {
        return '';
    }
    const evalCount = source && (source.lastEvalCount || (source.stats && source.stats.evalCount));
    const title = evalCount ? `${evalCount} tokens` : 'tok/s';
    return `<span class="tok-rate" title="${escapeHtml(title)}">${escapeHtml(`${tokPerSec.toFixed(1)} tok/s`)}</span>`;
}

function downloadFile(filename, text) {
    const blob = new Blob([text], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadChat(id) {
    const data = await apiGet('getConversation', `id=${encodeURIComponent(id)}`);
    const conversation = data.conversation;
    downloadFile(buildMarkdownFilename(conversation.title), buildMarkdownExport(conversation));
}

async function downloadCurrentChat() {
    if (state.route.name !== 'chat') {
        return;
    }
    try {
        await downloadChat(state.route.id);
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

/** Confirm (send=true) or discard (send=false) a model-drafted email. */
async function sendEmailDraft(ix, send) {
    if (state.route.name !== 'chat') {
        return;
    }
    try {
        await apiPost('sendEmail', { id: state.route.id, send });
        state.notice = send ? STRINGS.emailSent : null;
        await loadConversation(state.route.id);
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

/** Export the chat's current conversation as a PDF (server-rendered). */
async function exportCurrentChatPdf() {
    if (state.route.name !== 'chat') {
        return;
    }
    try {
        const data = await apiPost('exportPdf', { id: state.route.id });
        state.notice = `${STRINGS.pdfExported} ${data.file}`;
        render();
        const box = messagesBox();
        if (box) {
            box.scrollTop = 0;
        }
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

/* ---------- Settings page ---------- */

async function loadSettings() {
    state.settings = { ...state.settings, loading: true, error: null, test: null, ollamaTest: null, notice: null };
    state.providers = { ...state.providers, loading: true, error: null };
    render();
    try {
        const data = await apiGet('getSettings');
        state.settings.data = data;
        state.settings.loading = false;
        state.workspace = data.workspace;
        if (data.model) state.selectedModel = data.model;
        if (data.provider) state.selectedProvider = data.provider;
    } catch (err) {
        state.settings.loading = false;
        state.settings.error = err.message;
    }
    try {
        const pdata = await apiGet('getProviders');
        state.providers.list = (pdata && pdata.providers) || [];
        state.providers.loading = false;
        if (!state.selectedProvider && state.providers.list.length) {
            state.selectedProvider = state.providers.list[0].id;
        }
        // Fetch the selected provider's model list only (best effort) - other providers'
        // models are loaded lazily when the user selects them, so opening settings is fast
        if (state.selectedProvider) {
            try {
                const md = await apiGet('getProviderModels', 'provider=' + encodeURIComponent(state.selectedProvider));
                state.providers.models[state.selectedProvider] = (md && md.models) || [];
            } catch (e) {
                state.providers.models[state.selectedProvider] = [];
            }
        }
    } catch (err) {
        state.providers.loading = false;
        state.providers.error = err.message;
    }
    // The auto-memory model picker lists the locally installed Ollama models
    if (!state.models) {
        try {
            await loadModels();
        } catch (err) {
            state.models = { current: null, list: [] };
        }
    }
    render();
}

/** Save the workspace folder (the server creates it and verifies it is writable). */
async function submitWorkspace() {
    const input = document.getElementById('workspace-input');
    const path = input ? input.value.trim() : '';
    if (!path) {
        return;
    }
    state.settings.saving = true;
    state.settings.error = null;
    state.settings.notice = null;
    render();
    try {
        const data = await apiPost('setWorkspace', { path });
        state.workspace = data.workspace;
        state.settings.data = { ...state.settings.data, workspace: data.workspace };
        state.settings.saving = false;
        state.settings.notice = STRINGS.workspaceSaved;
    } catch (err) {
        state.settings.saving = false;
        state.settings.error = err.message;
    }
    render();
}

/** Save the local Ollama server URL (stored as the built-in Ollama provider's baseUrl - an empty
 * value clears it, falling back to OLLAMA_HOST or the default). Refreshes the effective host and
 * the model list so chats, the models page and memory extraction use the new server right away. */
async function submitOllamaSettings() {
    const input = document.getElementById('ollama-host');
    const host = input ? input.value.trim() : '';
    state.settings.savingOllama = true;
    state.settings.error = null;
    state.settings.notice = null;
    render();
    try {
        await apiPost('saveProvider', { id: 'ollama', name: 'Ollama', baseUrl: host });
        const data = await apiGet('getSettings');
        state.settings.data = data;
        state.settings.notice = STRINGS.ollamaSaved;
        state.providers.models['ollama'] = [];
        state.models = null;
        try {
            const pdata = await apiGet('getProviders');
            state.providers.list = (pdata && pdata.providers) || [];
        } catch (e) { /* best effort */ }
        try {
            await loadModels();
        } catch (e) {
            state.models = { current: null, list: [] };
        }
    } catch (err) {
        state.settings.error = err.message;
    }
    state.settings.savingOllama = false;
    render();
}

/** Test the Ollama server URL currently typed in the field (without saving it). */
async function testOllamaConnection() {
    const input = document.getElementById('ollama-host');
    const host = input ? input.value.trim() : '';
    state.settings.ollamaTest = { running: true };
    render();
    try {
        const body = { id: 'ollama' };
        if (host) body.baseUrl = host;
        const data = await apiPost('testProvider', body);
        state.settings.ollamaTest = { running: false, ok: true, message: data.message };
    } catch (err) {
        state.settings.ollamaTest = { running: false, ok: false, message: err.message };
    }
    render();
}

/** Save the email settings. The password field is sent only when the user typed one. */
async function submitEmailSettings() {
    const form = state.settings;
    if (!form.data) {
        return;
    }
    const read = (id) => (document.getElementById(id) ? document.getElementById(id).value : '');
    const body = {
        imapHost: read('email-imap-host'),
        imapPort: read('email-imap-port') || undefined,
        smtpHost: read('email-smtp-host'),
        smtpPort: read('email-smtp-port') || undefined,
        user: read('email-user'),
    };
    const password = read('email-password');
    if (password) {
        body.password = password;
    }
    if (!body.imapHost) {
        state.settings.error = `${STRINGS.imapHostLabel}: required`;
    } else if (!body.smtpHost) {
        state.settings.error = `${STRINGS.smtpHostLabel}: required`;
    } else {
        state.settings.savingEmail = true;
        state.settings.error = null;
        state.settings.notice = null;
        render();
        try {
            await apiPost('setEmailSettings', body);
            const data = await apiGet('getSettings');
            state.settings.data = data;
            state.settings.savingEmail = false;
            state.settings.notice = STRINGS.emailSaved;
        } catch (err) {
            state.settings.savingEmail = false;
            state.settings.error = err.message;
        }
    }
    render();
}

async function toggleProviderEnabled(id, enabled) {
    const prov = (state.providers.list || []).find((p) => p.id === id);
    state.providers.saving[id] = true;
    render();
    try {
        await apiPost('saveProvider', { id, name: prov ? prov.name : id, enabled });
        const pdata = await apiGet('getProviders');
        state.providers.list = (pdata && pdata.providers) || [];
    } catch (err) {
        state.providers.error = err.message;
    }
    state.providers.saving[id] = false;
    render();
}

async function saveProviderCard(id) {
    const urlInput = document.getElementById('prov-url-' + id);
    const keyInput = document.getElementById('prov-key-' + id);
    const modelSelect = document.getElementById('prov-model-' + id);
    const form = state.providerForms[id] || {};
    const prov = (state.providers.list || []).find((p) => p.id === id);
    const body = { id, name: prov ? prov.name : id };
    if (urlInput) body.baseUrl = urlInput.value.trim();
    const key = (keyInput ? keyInput.value : '') || form.apiKey || '';
    if (key) body.apiKey = key;
    if (modelSelect) body.defaultModel = modelSelect.value;
    state.providers.saving[id] = true;
    render();
    try {
        await apiPost('saveProvider', body);
        const pdata = await apiGet('getProviders');
        state.providers.list = (pdata && pdata.providers) || [];
        state.providers.notice = 'Saved';
        if (state.providerForms[id]) state.providerForms[id].apiKey = '';
        // Make the saved provider + chosen model the active selection for new chats
        const chosenModel = (modelSelect && modelSelect.value) ? modelSelect.value :
            (body.defaultModel || (state.providers.models[id] && state.providers.models[id].length ? (state.providers.models[id][0].id || state.providers.models[id][0]) : '') || state.selectedModel || '');
        if (chosenModel) {
            state.selectedProvider = id;
            state.selectedModel = chosenModel;
            try { await apiPost('setModel', { model: chosenModel, provider: id }); } catch (e) { /* best effort */ }
        }
    } catch (err) {
        state.providers.error = err.message;
    }
    state.providers.saving[id] = false;
    render();
}

async function checkKeyCard(id) {
    // save first then test
    await saveProviderCard(id);
    state.providers.testing[id] = true;
    render();
    try {
        const data = await apiPost('testProvider', { id });
        if (state.providerForms[id]) state.providerForms[id].keyStatus = 'ok';
        state.providers.notice = (data && data.message) || 'OK';
    } catch (err) {
        if (state.providerForms[id]) state.providerForms[id].keyStatus = 'error';
        state.providers.error = err.message;
    }
    state.providers.testing[id] = false;
    render();
}

async function addModelManual(id) {
    const modelId = prompt('Model ID:');
    if (!modelId) return;
    const modelSelect = document.getElementById('prov-model-' + id);
    // just add option
    if (modelSelect) {
        const opt = document.createElement('option');
        opt.value = modelId;
        opt.textContent = modelId;
        modelSelect.appendChild(opt);
        modelSelect.value = modelId;
    }
}

async function testProviderCard(id) {
    state.providers.testing[id] = true;
    render();
    try {
        const urlInput = document.getElementById('prov-url-' + id);
        const body = { id };
        if (urlInput && urlInput.value.trim()) body.baseUrl = urlInput.value.trim();
        const data = await apiPost('testProvider', body);
        state.providers.notice = (data && data.message) || 'OK';
    } catch (err) {
        state.providers.error = err.message;
    }
    state.providers.testing[id] = false;
    render();
}

async function refreshProviderModels(id) {
    try {
        const urlInput = document.getElementById('prov-url-' + id);
        const query = 'provider=' + encodeURIComponent(id) + '&refresh=true' +
            (urlInput && urlInput.value.trim() ? '&baseUrl=' + encodeURIComponent(urlInput.value.trim()) : '');
        const data = await apiGet('getProviderModels', query);
        state.providers.models[id] = (data && data.models) || [];
    } catch (err) {
        state.providers.error = err.message;
    }
    render();
}

async function deleteProviderCard(id) {
    if (!confirm('Delete this provider?')) return;
    try {
        await apiPost('deleteProvider', { id });
        const pdata = await apiGet('getProviders');
        state.providers.list = (pdata && pdata.providers) || [];
        delete state.providers.models[id];
        if (state.selectedProvider === id) {
            state.selectedProvider = state.providers.list.length ? state.providers.list[0].id : null;
        }
    } catch (err) {
        state.providers.error = err.message;
    }
    render();
}

async function addCustomProvider() {
    const nameInput = prompt('OpenAI Compatible provider name:', 'OpenAI Compatible');
    if (nameInput === null) return;
    const urlInput = prompt('Base URL (e.g. http://localhost:1234/v1 for LM Studio, http://192.168.1.50:8080/v1 for llama.cpp):', 'http://localhost:1234/v1');
    if (urlInput === null) return;
    try {
        const data = await apiPost('saveProvider', { name: nameInput.trim() || 'OpenAI Compatible', baseUrl: urlInput.trim(), enabled: true });
        const pdata = await apiGet('getProviders');
        state.providers.list = (pdata && pdata.providers) || [];
        state.providers.error = null;
        state.providers.notice = STRINGS.openaiCompatibleAdded;
        const created = (data && data.provider) || null;
        if (created) {
            state.selectedProvider = created.id;
            if (!state.providerForms[created.id]) {
                state.providerForms[created.id] = { apiKey: '', showKey: false, keyStatus: created.hasApiKey ? 'ok' : 'unchecked' };
            }
            state.providers.models[created.id] = [];
            try {
                const md = await apiGet('getProviderModels', 'provider=' + encodeURIComponent(created.id));
                state.providers.models[created.id] = (md && md.models) || [];
            } catch (e) { /* server may be offline - the user can fill in the settings and retry */ }
        }
    } catch (err) {
        state.providers.error = err.message;
    }
    render();
}

/** Check the saved email settings (IMAP + SMTP logins). */
async function testConnection() {
    state.settings.test = { running: true };
    render();
    try {
        const data = await apiPost('testEmailConnection');
        state.settings.test = { running: false, ok: true, message: data.message };
    } catch (err) {
        state.settings.test = { running: false, ok: false, message: err.message };
    }
    render();
}

/* ---------- Profile page ---------- */

/** Load the profile page data - the USER.md content and its character limit. */
async function loadProfile() {
    state.profile = { ...state.profile, loading: true, error: null, notice: null };
    render();
    try {
        const data = await apiGet('getProfile');
        state.profile = {
            ...state.profile,
            loading: false,
            data: { content: data.content, limit: data.limit },
            values: parseProfileContent(data.content),
            mode: 'form',
            error: null
        };
    } catch (err) {
        state.profile = { ...state.profile, loading: false, error: err.message };
    }
    render();
}

/** Parse the USER.md markdown into the profile form values. Known "- <key>: <value>" bullets
 * are matched case-insensitively; multi-line values use indented continuation lines; unknown
 * bullets are kept in the "Other" field so nothing is lost. */
function parseProfileContent(content) {
    const values = {};
    PROFILE_FIELDS.forEach((field) => { values[field.id] = ''; });
    const fieldByKey = new Map(PROFILE_FIELDS.map((field) => [field.key.toLowerCase(), field]));
    let current = null;
    for (const line of content.split('\n')) {
        if (!line.trim()) {
            current = null;
            continue;
        }
        if (/^#{1,6} /.test(line)) {
            current = null;
            continue;
        }
        const bullet = line.match(/^- (.*)$/);
        if (bullet) {
            const kvMatch = bullet[1].match(/^(.{1,40}?):\s*(.*)$/);
            const field = kvMatch ? fieldByKey.get(kvMatch[1].trim().toLowerCase()) : null;
            if (field) {
                current = field;
                values[field.id] = kvMatch[2].trim();
                continue;
            }
            current = null;
            values.other = appendProfileLine(values.other, bullet[1].trim());
            continue;
        }
        if (current) {
            values[current.id] = appendProfileLine(values[current.id], line.trim());
        }
    }
    return values;
}

/** Append a value line to a profile field's (possibly multi-line) value. */
function appendProfileLine(value, line) {
    return value ? `${value}\n${line}` : line;
}

/** The current profile form field values, read from the form's inputs. */
function profileFormValues() {
    const values = {};
    PROFILE_FIELDS.forEach((field) => {
        const input = document.getElementById(`profile-f-${field.id}`);
        values[field.id] = input ? input.value : (state.profile.values[field.id] || '');
    });
    return values;
}

/** The USER.md markdown content for the profile form values - the "About the user" and
 * "Preferences" sections, "- <key>: <value>" bullets (continuation lines are re-indented). */
function serializeProfileFields(values) {
    const userLines = [];
    const prefLines = [];
    PROFILE_FIELDS.forEach((field) => {
        const value = String(values[field.id] || '').trim();
        if (!value) {
            return;
        }
        const target = field.section === 'user' ? userLines : prefLines;
        value.split('\n').forEach((part, ix) => {
            part = part.trim();
            if (part) {
                target.push(ix === 0 ? `- ${field.key}: ${part}` : `  ${part}`);
            }
        });
    });
    const lines = ['# About the user', ''];
    lines.push(...userLines);
    if (prefLines.length) {
        lines.push('', '# Preferences', '');
        lines.push(...prefLines);
    }
    return lines.join('\n');
}

/** Switch the profile page between the form mode and the raw USER.md text mode, carrying the
 * current content across the switch. */
function setProfileMode(mode) {
    const form = state.profile;
    if (!form.data || form.mode === mode) {
        return;
    }
    let content;
    if (mode === 'form') {
        const textarea = document.getElementById('profile-text');
        content = textarea ? textarea.value : form.data.content;
        form.values = parseProfileContent(content);
    } else {
        content = serializeProfileFields(profileFormValues());
    }
    form.data.content = content;
    form.mode = mode;
    form.error = null;
    form.notice = null;
    render();
}

/** Save the profile page content - the serialized form or the raw text. */
async function submitProfile() {
    const form = state.profile;
    if (!form.data || form.saving) {
        return;
    }
    let content;
    if (form.mode === 'text') {
        const textarea = document.getElementById('profile-text');
        content = textarea ? textarea.value : form.data.content;
    } else {
        content = serializeProfileFields(profileFormValues());
    }
    if (content.length > form.data.limit) {
        form.error = STRINGS.profileLimitReached;
        render();
        return;
    }
    form.saving = true;
    form.error = null;
    form.notice = null;
    render();
    try {
        await apiPost('setProfile', { content });
        form.saving = false;
        form.data.content = content;
        if (form.mode === 'form') {
            form.values = parseProfileContent(content);
        }
        form.notice = STRINGS.profileSaved;
    } catch (err) {
        form.saving = false;
        form.error = err.message;
    }
    render();
}

/** The current profile content's character count - the form serialization in form mode or the
 * text area's value in text mode. */
function profileContentLength() {
    const form = state.profile;
    if (!form.data) {
        return 0;
    }
    if (form.mode === 'text') {
        const textarea = document.getElementById('profile-text');
        return textarea ? textarea.value.length : form.data.content.length;
    }
    return serializeProfileFields(profileFormValues()).length;
}

/** Update the character counter and the save button in place (no re-render, keeps focus). */
function updateProfileCounter() {
    const form = state.profile;
    if (!form.data) {
        return;
    }
    const over = profileContentLength() > form.data.limit;
    const counter = document.getElementById('profile-counter');
    if (counter) {
        counter.textContent = `${profileContentLength()} / ${form.data.limit} ${STRINGS.profileChars}`;
        counter.classList.toggle('limit-over', over);
    }
    const button = document.getElementById('profile-save');
    if (button) {
        button.disabled = over;
    }
}

/* ---------- Tasks page ---------- */

/** The run-days text, e.g. "every day" or "Mon, Thu". */
function taskDaysText(days) {
    const dayList = Array.isArray(days) ? days : [];
    if (dayList.length === 7) {
        return STRINGS.everyDayShort;
    }
    return dayList.map((day) => STRINGS.dayNames[day - 1]).join(', ') || '—';
}

async function loadTasksPage() {
    stopTasksPolling();
    state.tasksPage = { ...state.tasksPage, loading: true, error: null };
    render();
    try {
        const data = await apiGet('getTasks');
        state.tasksPage.items = data.tasks || [];
        state.tasksPage.loading = false;
    } catch (err) {
        state.tasksPage.loading = false;
        state.tasksPage.error = err.message;
    }
    render();
    scheduleTasksPoll();
}

/**
 * While the tasks page is open, refresh the list every few seconds so "Run now" results and
 * the scheduler's lastRun updates appear.
 */
function scheduleTasksPoll() {
    if (state.route.name !== 'tasks') {
        return;
    }
    state.tasksPage.timer = setTimeout(async () => {
        state.tasksPage.timer = null;
        if (state.route.name !== 'tasks' || state.taskForm || state.taskLog) {
            scheduleTasksPoll();
            return;
        }
        await refreshTasksPage();
        scheduleTasksPoll();
    }, TASKS_POLL_MS);
}

/** Fetch the tasks page's list and patch it in place (keeps the page's scroll position). */
async function refreshTasksPage() {
    try {
        const data = await apiGet('getTasks');
        state.tasksPage.items = data.tasks || [];
        state.tasksPage.error = null;
        patchTasksList();
    } catch (err) {
        state.tasksPage.error = err.message;
        patchTasksList();
    }
}

function stopTasksPolling() {
    if (state.tasksPage.timer) {
        clearTimeout(state.tasksPage.timer);
        state.tasksPage.timer = null;
    }
    if (state.taskForm || state.taskLog) {
        return;
    }
    state.tasksPage.items = null;
    state.tasksPage.error = null;
}

/** Re-render only the tasks list (keeps scroll position). */
function patchTasksList() {
    const list = document.getElementById('tasks-list');
    if (list) {
        list.innerHTML = buildTasksListHtml();
    }
}

/** Open the task form - with a task (edit) or without (create). */
function openTaskForm(task) {
    state.taskForm = task
        ? {
            id: task.id,
            name: task.name || '',
            time: task.time || '',
            days: new Set((task.days || []).map(Number)),
            prompt: task.prompt || '',
            model: task.model || '',
            numCtx: task.numCtx != null ? String(task.numCtx) : '',
            toolRounds: task.toolRounds != null ? String(task.toolRounds) : '',
            tools: new Set(task.tools || []),
            enabled: task.enabled !== false,
            error: null,
            saving: false
        }
        : {
            id: null,
            name: '',
            time: '09:00',
            days: new Set([1, 2, 3, 4, 5, 6, 7]),
            prompt: '',
            model: state.selectedModel || '',
            numCtx: '',
            toolRounds: '',
            tools: new Set(['web_search', 'fetch_page', 'check_email']),
            enabled: true,
            error: null,
            saving: false
        };
    render();
}

async function submitTaskForm() {
    const form = state.taskForm;
    if (!form || form.saving) {
        return;
    }
    const input = (id) => (document.getElementById(id) ? document.getElementById(id).value : '');
    const name = input('task-name').trim();
    const time = input('task-time');
    const prompt = document.getElementById('task-prompt') ? document.getElementById('task-prompt').value : '';
    const numCtx = input('task-numctx');
    const toolRounds = input('task-toolrounds');
    if (!name || !form.days.size) {
        form.error = !name ? `${STRINGS.taskNameLabel}: required` : `${STRINGS.taskDaysLabel}: required`;
        render();
        return;
    }
    form.saving = true;
    form.error = null;
    render();
    const body = {
        name,
        time,
        days: [...form.days],
        model: form.model || state.selectedModel || composerModel() || '',
        provider: state.selectedProvider || undefined,
        prompt,
        tools: [...form.tools],
    };
    if (form.id) {
        body.id = form.id;
    }
    if (numCtx) {
        body.numCtx = Number(numCtx);
    }
    if (toolRounds) {
        body.toolRounds = Number(toolRounds);
    }
    body.enabled = form.enabled;
    try {
        await apiPost('setTask', body);
        state.taskForm = null;
        state.notice = null;
        window.setTimeout(loadTasksPage, 250);
        return null;
    } catch (err) {
        form.saving = false;
        form.error = err.message;
        render();
    }
    return null;
}

function setTaskFormField(field, id, on) {
    const form = state.taskForm;
    if (!form) {
        return;
    }
    if (field === 'day') {
        if (on) {
            form.days.add(id);
        } else {
            form.days.delete(id);
        }
    } else if (field === 'tool') {
        if (on) {
            form.tools.add(id);
        } else {
            form.tools.delete(id);
        }
    } else {
        form[field] = on;
    }
    render();
}

/** Toggle a task's enabled state in the list. */
async function toggleTask(taskId) {
    const item = (state.tasksPage.items || []).find((task) => task.id === taskId);
    if (!item) {
        return;
    }
    const body = {
        id: item.id,
        name: item.name,
        time: item.time,
        days: item.days || [],
        model: item.model,
        prompt: item.prompt || '',
        tools: item.tools || [],
        enabled: !(item.enabled !== false),
    };
    if (item.numCtx != null) {
        body.numCtx = item.numCtx;
    }
    try {
        await apiPost('setTask', body);
        scheduleTasksPoll();
    } catch (err) {
        state.tasksPage.error = err.message;
        patchTasksList();
    }
}

/** Run a task now - the server runs it in the background. */
async function runTaskNow(taskId) {
    try {
        await apiPost('runTask', { id: taskId });
        state.notice = STRINGS.taskStarted;
        render();
        // Fetch the list right away so the task's "Running" spinner appears immediately - the
        // regular poll catches up a few seconds later
        const data = await apiGet('getTasks');
        state.tasksPage.items = data.tasks || [];
        patchTasksList();
    } catch (err) {
        state.tasksPage.error = err.message;
        patchTasksList();
    }
}

/** Stop a running task - the run aborts at its next chunk or tool round. */
async function stopTaskNow(taskId) {
    try {
        await apiPost('stopTask', { id: taskId });
        // Fetch the list right away; the "Running" spinner clears once the run thread unwinds
        const data = await apiGet('getTasks');
        state.tasksPage.items = data.tasks || [];
        patchTasksList();
    } catch (err) {
        state.tasksPage.error = err.message;
        patchTasksList();
    }
}

/** Delete a task (confirm via the shared modal). */
function openTaskDelete(taskId) {
    const item = (state.tasksPage.items || []).find((task) => task.id === taskId);
    state.modal = { type: 'delete-task', id: taskId, title: item ? item.name : taskId, error: null };
    render();
}

async function submitTaskDelete() {
    const id = state.modal.id;
    try {
        await apiPost('deleteTask', { id });
        state.modal = null;
        if (state.taskForm && state.taskForm.id === id) {
            state.taskForm = null;
        }
        await loadTasksPage();
    } catch (err) {
        state.modal.error = err.message;
        render();
    }
}

/** Show a task's run log. */
async function openTaskLog(taskId) {
    const item = (state.tasksPage.items || []).find((task) => task.id === taskId);
    state.taskLog = { id: taskId, name: item ? item.name : taskId, loading: true, text: null, error: null };
    render();
    try {
        const data = await apiGet('getTaskLog', `id=${encodeURIComponent(taskId)}`);
        state.taskLog = { id: taskId, name: item ? item.name : taskId, loading: false, text: data.log || null, error: null };
    } catch (err) {
        state.taskLog = { id: taskId, name: item ? item.name : taskId, loading: false, text: null, error: err.message };
    }
    render();
}

function applyTheme(theme) {
    if (theme) {
        document.documentElement.setAttribute('data-theme', theme);
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
}

function currentTheme() {
    return document.documentElement.getAttribute('data-theme')
        || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function chatTitle(id) {
    const conv = state.conversations.find((item) => item.id === id);
    return conv ? conv.title : id;
}

/** Model shown in the composer: the open chat's model (read-only) or the selected model. */
function composerModel() {
    if (state.route.name === 'chat' && state.current && state.current.conversation) {
        return state.current.conversation.model;
    }
    return state.selectedModel;
}

function isGenerating() {
    return Boolean(state.current && state.current.generating && state.route.name === 'chat');
}

function messagesBox() {
    return document.querySelector('.messages');
}

function scrollMessagesToBottom() {
    const box = messagesBox();
    if (box) {
        box.scrollTop = box.scrollHeight;
    }
}

function isNearBottom(box) {
    return box.scrollHeight - box.scrollTop - box.clientHeight <= SCROLL_STICK_PX;
}

/** Re-render only the messages region (keeps focus, menu and modal intact during polling). */
function patchMessages() {
    const inner = document.getElementById('messages');
    if (!inner) {
        return;
    }
    const box = messagesBox();
    const stick = box ? isNearBottom(box) : true;
    inner.innerHTML = buildMessagesHtml();
    enhanceCodeBlocks(inner);
    if (stick) {
        scrollMessagesToBottom();
    }
}

/** Re-render only the sidebar list (skipped while a chat menu is open). */
function patchSidebarList() {
    if (state.openMenuId || state.contextMenu) {
        return;
    }
    const list = document.getElementById('chat-list');
    if (list) {
        list.innerHTML = buildSidebarListHtml();
    }
}

function isThinkingOpen(ix, isLast, generating) {
    if (Object.prototype.hasOwnProperty.call(state.thinkingOpen, ix)) {
        return state.thinkingOpen[ix];
    }
    return isLast && generating;
}

function renderThinking(exchange, ix, isLast, generating) {
    const open = isThinkingOpen(ix, isLast, generating);
    const label = generating && isLast ? STRINGS.thinkingNow : STRINGS.thoughtDone;
    return `<div class="thinking">` +
        `<button type="button" class="thinking-head" data-action="thinking" data-ix="${ix}" aria-expanded="${open}">` +
        `${ICONS.bulb}<span>${escapeHtml(label)}</span>${ICONS.chevron}</button>` +
        `<div class="thinking-body md"${open ? '' : ' hidden'}>${renderMarkdown(exchange.thinking)}</div>` +
        `</div>`;
}

/** The web tool call's icon and label (e.g. "Search: python news"). */
function toolCallIcon(tool) {
    if (tool.action === 'search') return '🔍';
    if (tool.action === 'open') return '🌐';
    if (tool.action === 'check') return '📧';
    if (tool.action === 'send') return '📤';
    return '🌐';
}

function toolCallLabel(tool) {
    if (tool.action === 'search') return `${STRINGS.toolSearch}: ${tool.value}`;
    if (tool.action === 'open') return `${STRINGS.toolOpen}: ${tool.value}`;
    if (tool.action === 'check') return `${STRINGS.toolCheck}: ${tool.value}`;
    if (tool.action === 'send') return `${STRINGS.toolSend}: ${tool.value}`;
    return `${STRINGS.toolOpen}: ${tool.value}`;
}

function isToolCallsOpen(ix) {
    if (Object.prototype.hasOwnProperty.call(state.toolsOpen, ix)) {
        return state.toolsOpen[ix];
    }
    return false;
}

/** Render an exchange's web/email tool calls as a collapsible block. */
function renderToolCalls(exchange, ix) {
    const tools = exchange.tools || [];
    const open = isToolCallsOpen(ix);
    const first = tools[0] || {};
    const label = tools.length === 1 ? toolCallLabel(first) : `${STRINGS.toolsLabel} (${tools.length})`;
    const rows = tools.map((tool) =>
        `<div class="tool-call">${toolCallIcon(tool)}<span>${escapeHtml(toolCallLabel(tool))}</span></div>`
    ).join('');
    return `<div class="tool-calls">` +
        `<button type="button" class="tool-calls-head" data-action="tools" data-ix="${ix}" aria-expanded="${open}">` +
        `${toolCallIcon(first)}<span>${escapeHtml(label)}</span>${ICONS.chevron}</button>` +
        `<div class="tool-calls-body"${open ? '' : ' hidden'}>${rows}</div>` +
        `</div>`;
}

/** Render an exchange's email draft awaiting the user's send confirmation. */
function renderEmailDraft(email, ix) {
    if (email.sent) {
        return `<div class="email-draft email-draft-sent" role="status">✅ ` +
            `<span>${escapeHtml(`${STRINGS.emailSent}: ${email.to}`)}</span></div>`;
    }
    return `<div class="email-draft" role="group" aria-label="${escapeHtml(STRINGS.emailConfirmTitle)}">` +
        `<div class="email-draft-head">📧<strong>${escapeHtml(STRINGS.emailConfirmTitle)}</strong></div>` +
        `<p class="email-draft-row"><span class="email-draft-label">${escapeHtml(STRINGS.emailDraftTo)}:</span>` +
        `<span class="email-draft-value">${escapeHtml(email.to)}</span></p>` +
        `<p class="email-draft-row"><span class="email-draft-label">${escapeHtml(STRINGS.emailDraftSubject)}:</span>` +
        `<span class="email-draft-value">${escapeHtml(email.subject)}</span></p>` +
        `<pre class="email-draft-body">${escapeHtml(email.body)}</pre>` +
        `<div class="email-draft-actions">` +
        `<button type="button" class="btn btn-primary" data-action="send-email" data-ix="${ix}">${escapeHtml(STRINGS.emailSendDraft)}</button>` +
        `<button type="button" class="btn" data-action="discard-email" data-ix="${ix}">${escapeHtml(STRINGS.emailDiscard)}</button>` +
        `</div></div>`;
}

function renderActions(ix, isLast, generating, exchange) {
    let html = `<div class="msg-actions">`;
    // Every finished entry carries the same row: delete it, download it as Markdown (while a
    // response is generating the conversation is busy, so the row is hidden until it finishes)
    if (!generating) {
        html += `<button type="button" class="action-btn" data-action="delete-exchange" data-ix="${ix}" ` +
            `title="${escapeHtml(STRINGS.deleteEntryLabel)}" aria-label="${escapeHtml(STRINGS.deleteEntryLabel)}">${ICONS.trash}</button>` +
            `<button type="button" class="action-btn" data-action="download-exchange" data-ix="${ix}" ` +
            `title="${escapeHtml(STRINGS.downloadEntryLabel)}" aria-label="${escapeHtml(STRINGS.downloadEntryLabel)}">${ICONS.download}</button>`;
    }
    html += `<button type="button" class="action-btn" data-action="copy" data-ix="${ix}" ` +
        `title="${escapeHtml(STRINGS.copyLabel)}" aria-label="${escapeHtml(STRINGS.copyLabel)}">${ICONS.copy}</button>`;
    if (isLast && !generating) {
        html += `<button type="button" class="action-btn" data-action="regenerate" ` +
            `title="${escapeHtml(STRINGS.regenerateLabel)}" aria-label="${escapeHtml(STRINGS.regenerateLabel)}">${ICONS.refresh}</button>`;
    }
    html += tokPerSecHtml(exchange);
    return `${html}</div>`;
}

/** Render an exchange's attached file references as chips. */
function renderExchangeFiles(files) {
    if (!files || !files.length) {
        return '';
    }
    const chips = files.map((file) => {
        const name = file.name || '';
        return `<span class="msg-file" title="${escapeHtml(name)}">${ICONS.clip}<span class="msg-file-name">${escapeHtml(name)}</span></span>`;
    }).join('');
    return `<div class="msg-files" aria-label="${escapeHtml(STRINGS.attachedFiles)}">${chips}</div>`;
}

function renderExchange(exchange, ix, isLast, generating) {
    const filesHtml = renderExchangeFiles(exchange.files);
    let html = `<div class="msg msg-user">${filesHtml}` +
        (exchange.user || !filesHtml ? `<div class="bubble">${escapeHtml(exchange.user)}</div>` : '') + `</div>`;
    if (exchange.thinking) {
        html += renderThinking(exchange, ix, isLast, generating);
    }
    if (exchange.tools && exchange.tools.length) {
        html += renderToolCalls(exchange, ix);
    }
    if (exchange.email) {
        html += renderEmailDraft(exchange.email, ix);
    }
    if (exchange.model) {
        html += `<div class="msg msg-model"><div class="md">${renderMarkdown(exchange.model)}</div>` +
            renderActions(ix, isLast, generating, exchange) + `</div>`;
    } else if (generating && isLast) {
        html += `<div class="msg msg-model"><span class="typing" aria-label="${escapeHtml(STRINGS.generating)}">…</span></div>`;
    }
    return html;
}

/** Wrap rendered <pre> blocks with a language label + copy button (DOM APIs only, no innerHTML). */
function enhanceCodeBlocks(container) {
    if (!container || !container.querySelectorAll || !document.createElement) {
        return;
    }
    const pres = container.querySelectorAll('pre');
    pres.forEach((pre) => {
        if (pre.parentNode && pre.parentNode.classList && pre.parentNode.classList.contains('codeblock')) {
            return;
        }
        const code = pre.querySelector ? pre.querySelector('code') : null;
        let lang = '';
        if (code && code.className) {
            const match = code.className.match(/language-([\w+-]+)/);
            if (match) {
                lang = match[1];
            }
        }

        // SVG blocks are drawn as a picture instead of showing their source
        const source = (code || pre).textContent || '';
        if (isSvgSource(lang, source)) {
            const preview = buildSvgPreview(source);
            if (preview && pre.parentNode) {
                pre.parentNode.replaceChild(preview, pre);
                return;
            }
        }

        const wrap = document.createElement('div');
        wrap.className = 'codeblock';
        const head = document.createElement('div');
        head.className = 'codeblock-head';
        const label = document.createElement('span');
        label.className = 'codeblock-lang';
        label.textContent = lang || STRINGS.codeLabel;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'codeblock-copy';
        button.textContent = STRINGS.copyLabel;
        button.setAttribute('aria-label', STRINGS.copyLabel);
        button.addEventListener('click', () => copyCode(button, code || pre));
        head.appendChild(label);
        head.appendChild(button);
        pre.parentNode.insertBefore(wrap, pre);
        wrap.appendChild(head);
        wrap.appendChild(pre);

        // Python blocks get a light syntax highlight (view only)
        if (code && (lang === 'python' || lang === 'py')) {
            highlightPython(code);
        }
    });
}

/** True when a fenced block holds SVG source - by language tag or by its own content. */
function isSvgSource(lang, source) {
    const language = String(lang || '').toLowerCase();
    const text = String(source || '');
    return language === 'svg' || /^\s*(?:<\?xml[\s\S]*?\?>\s*)?(?:<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i.test(text);
}

/**
 * Build a sanitized inline <svg> element from SVG source, or null when the source does not
 * parse to one. Scripts, event handlers, foreign HTML and external references are stripped.
 */
function buildSvgPreview(source) {
    if (!window.DOMPurify || !document.createElement) {
        return null;
    }
    const clean = window.DOMPurify.sanitize(String(source || ''), {
        FORBID_TAGS: ['foreignObject', 'iframe', 'object', 'embed', 'script', 'link', 'meta', 'base'],
        FORBID_ATTR: ['srcset', 'formaction'],
    });
    const host = document.createElement('div');
    host.innerHTML = clean;
    const svg = host.querySelector('svg');
    if (!svg) {
        return null;
    }

    // Keep only local references: "#..." fragments and data:image/* data URLs
    const nodes = [svg].concat(Array.from(svg.querySelectorAll('*')));
    nodes.forEach((node) => {
        ['href', 'xlink:href', 'src'].forEach((attr) => {
            const value = node.getAttribute ? node.getAttribute(attr) : null;
            if (value !== null && !/^\s*(?:#|data:image\/)/i.test(value)) {
                node.removeAttribute(attr);
            }
        });
        if (node.tagName && String(node.tagName).toLowerCase() === 'style' && node.textContent) {
            node.textContent = sanitizeSvgCss(node.textContent);
        }
    });

    // A viewBox without an explicit size scales with the message column
    if (svg.hasAttribute('viewBox')) {
        if (!svg.hasAttribute('width')) {
            svg.style.width = '100%';
        }
        if (!svg.hasAttribute('height')) {
            svg.style.height = 'auto';
        }
    }

    const wrap = document.createElement('div');
    wrap.className = 'svg-preview';
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', STRINGS.svgPreviewLabel);
    wrap.appendChild(svg);
    return wrap;
}

/** Drop @import and non-local url(...) references from an SVG's inline CSS. */
function sanitizeSvgCss(cssText) {
    return String(cssText)
        .replace(/@import[^;]*;?/gi, '')
        .replace(/url\(\s*(?:"[^"]*"|'[^']*'|[^)'"]*)\s*\)/gi, (match) => {
            return /^\s*url\(\s*['"]?(?:#|data:image\/)/i.test(match) ? match : 'none';
        });
}

/** The Python keywords highlighted in python code blocks. */
const PYTHON_KEYWORDS = [
    'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue',
    'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in',
    'is', 'lambda', 'match', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while',
    'with', 'yield'
];

/** Comment | string (incl. triple-quoted and prefixed) | decorator | keyword | number. */
const PYTHON_TOKEN_RE = new RegExp(
    '(#[^\\n]*)' +
    '|("""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|[rbfuRBFU]{0,2}(?:"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'))' +
    '|(@[A-Za-z_][\\w.]*)' +
    '|\\b(' + PYTHON_KEYWORDS.join('|') + ')\\b' +
    '|\\b(\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)\\b',
    'g'
);

/** Light Python syntax highlighting of a <code> element's text (escaped pieces only). */
function highlightPython(codeEl) {
    if (!codeEl || codeEl.dataset.hl || typeof codeEl.textContent !== 'string') {
        return;
    }
    const text = codeEl.textContent;
    if (!text) {
        return;
    }
    let html = '';
    let last = 0;
    PYTHON_TOKEN_RE.lastIndex = 0;
    let match = PYTHON_TOKEN_RE.exec(text);
    while (match) {
        html += escapeHtml(text.slice(last, match.index));
        const cls = match[1] ? 'tok-com'
            : match[2] ? 'tok-str'
            : match[3] ? 'tok-dec'
            : match[4] ? 'tok-key'
            : 'tok-num';
        html += `<span class="${cls}">${escapeHtml(match[0])}</span>`;
        last = match.index + match[0].length;
        match = PYTHON_TOKEN_RE.exec(text);
    }
    html += escapeHtml(text.slice(last));
    codeEl.innerHTML = html;
    codeEl.dataset.hl = '1';
}

async function copyText(text) {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
}

function flashCopied(button, done) {
    try {
        button.classList.add('copied');
        if (done) {
            const previous = button.innerHTML;
            button.innerHTML = ICONS.check;
            setTimeout(() => {
                if (button.isConnected) {
                    button.innerHTML = previous;
                    button.classList.remove('copied');
                }
            }, 1200);
        } else {
            const previous = button.textContent;
            button.textContent = STRINGS.copiedLabel;
            setTimeout(() => {
                if (button.isConnected) {
                    button.textContent = previous;
                    button.classList.remove('copied');
                }
            }, 1200);
        }
    } catch (err) { /* ignore */ }
}

async function copyCode(button, node) {
    try {
        await copyText(node.textContent);
        flashCopied(button, false);
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

/** Close the enlarged image view. Returns true when one was open. */
function closeImageLightbox() {
    const box = document.querySelector ? document.querySelector('.img-lightbox') : null;
    if (!box) {
        return false;
    }
    box.remove();
    return true;
}

/**
 * Show a model reply's markdown image enlarged. Clicking the backdrop or Esc closes it; a plain
 * http(s) source gets an "Open original" link. The overlay lives on document.body so message
 * re-renders (polling) do not tear it down.
 */
function openImageLightbox(img) {
    closeImageLightbox();
    const src = img && img.getAttribute ? (img.getAttribute('src') || '') : '';
    if (!src) {
        return;
    }
    const alt = (img.getAttribute('alt') || '').trim();

    const box = document.createElement('div');
    box.className = 'img-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', alt || STRINGS.imageViewerLabel);

    const picture = document.createElement('img');
    picture.src = src;
    picture.alt = alt;
    box.appendChild(picture);

    const bar = document.createElement('div');
    bar.className = 'img-lightbox-bar';
    if (alt) {
        const caption = document.createElement('span');
        caption.className = 'img-lightbox-alt';
        caption.textContent = alt;
        bar.appendChild(caption);
    }
    if (/^https?:\/\//i.test(src)) {
        const link = document.createElement('a');
        link.className = 'img-lightbox-open';
        link.href = src;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = STRINGS.imageOpenOriginal;
        bar.appendChild(link);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'icon-btn img-lightbox-close';
    close.setAttribute('aria-label', STRINGS.close);
    close.innerHTML = ICONS.close;
    close.addEventListener('click', () => closeImageLightbox());
    bar.appendChild(close);
    box.appendChild(bar);

    box.addEventListener('click', (event) => {
        if (event.target === box) {
            closeImageLightbox();
        }
    });

    document.body.appendChild(box);
    close.focus();
}

async function copyExchange(button, ix) {
    const conv = state.current && state.current.conversation;
    const exchange = conv && (conv.exchanges || [])[ix];
    if (!exchange) {
        return;
    }
    try {
        await copyText(exchange.model);
        flashCopied(button, true);
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

async function regenerateLastExchange() {
    if (state.route.name !== 'chat') {
        return;
    }
    try {
        await apiPost('regenerateConversationExchange', { id: state.route.id });
        state.thinkingOpen = {};
        state.toolsOpen = {};
        await loadConversation(state.route.id);
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

/** Delete the exchange at index "ix" (its trash icon under the entry). */
async function deleteExchange(ix) {
    if (state.route.name !== 'chat') {
        return;
    }
    try {
        await apiPost('deleteConversationExchange', { id: state.route.id, index: ix });
        state.thinkingOpen = {};
        state.toolsOpen = {};
        await loadConversation(state.route.id);
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

/** Download one exchange (its download icon under the entry) as a Markdown file. */
function downloadExchange(ix) {
    const conv = state.current && state.current.conversation;
    const exchange = conv && (conv.exchanges || [])[ix];
    if (!exchange) {
        return;
    }
    const base = buildMarkdownFilename(conv.title).replace(/\.md$/, '');
    downloadFile(`${base}-message-${ix + 1}.md`, buildExchangeMarkdownExport(conv, exchange));
}

/** Download a scheduled task (its download icon under the task entry) as Markdown - the task's
 * details and prompt, plus its latest run's report when a task conversation for it is known. */
async function downloadTask(taskId) {
    const task = (state.tasksPage.items || []).find((item) => item.id === taskId);
    if (!task) {
        return;
    }
    const parts = [`# ${task.name}`, '', `**Model:** ${task.model || ''}`,
        `**Schedule:** ${task.time || ''} · ${taskDaysText(task.days)}`];
    if (task.lastRun) {
        parts.push(`**Last run:** ${task.lastRun}`);
    }
    const tokPerSec = exchangeTokPerSec(task);
    if (tokPerSec !== null) {
        parts.push(`**Speed:** ${tokPerSec.toFixed(1)} tok/s`);
    }
    if ((task.tools || []).length) {
        parts.push(`**Tools:** ${task.tools.join(', ')}`);
    }
    parts.push('', '## Prompt', '', task.prompt || '');
    if (task.lastError) {
        parts.push('', '## Last error', '', task.lastError);
    }
    try {
        const conv = (state.conversations || []).find((item) => item.taskId === taskId);
        if (conv) {
            const data = await apiGet('getConversation', `id=${encodeURIComponent(conv.id)}`);
            const exchanges = (data.conversation && data.conversation.exchanges) || [];
            const report = exchanges.length ? exchanges[exchanges.length - 1].model : '';
            if (report) {
                parts.push('', '## Report', '', report);
            }
        }
    } catch (err) {
        // The task details alone are still a useful download - the report is best effort
    }
    downloadFile(buildMarkdownFilename(task.name), parts.join('\n'));
}

/* ---------- Settings & tasks page builders ---------- */

/** A page shell: sidebar + scrolling main column (no composer). */
function buildPageHtml(titleText, innerHtml) {
    return `<div class="page-scroll"><div class="page"><h1 class="page-title">${escapeHtml(titleText)}</h1>${innerHtml}</div></div>`;
}

/** The auto-memory settings panel on the Settings / General tab. */
function buildMemorySettingsHtml() {
    const memory = (state.settings.data && state.settings.data.memory) || {
        enabled: false, model: '', every: 3, minChars: 40, maxPending: 30
    };
    const models = (state.models && state.models.list) || [];
    const options = `<option value="">${escapeHtml(STRINGS.memoryModelDefault)}</option>` +
        models.map((model) => `<option value="${escapeHtml(model.id)}"${model.id === memory.model ? ' selected' : ''}>${escapeHtml(model.id)}</option>`).join('');
    const cloudProvider = state.selectedProvider && state.selectedProvider !== 'ollama';
    const cloudHint = cloudProvider && !memory.model
        ? `<p class="form-hint">${escapeHtml(STRINGS.memoryCloudHint)}</p>` : '';
    return `<section class="panel">` +
        `<h2>${escapeHtml(STRINGS.memorySettings)}</h2>` +
        `<label class="checkbox-field"><input id="memory-enabled" type="checkbox"${memory.enabled ? ' checked' : ''}>` +
        `<span>${escapeHtml(STRINGS.memoryEnableLabel)}</span></label>` +
        `<div class="form-grid">` +
        `<label class="form-field" for="memory-model"><span>${escapeHtml(STRINGS.memoryModelLabel)}</span>` +
        `<select id="memory-model">${options}</select></label>` +
        `<label class="form-field" for="memory-every"><span>${escapeHtml(STRINGS.memoryEveryLabel)}</span>` +
        `<input id="memory-every" type="number" min="1" value="${Number(memory.every) || 3}"></label>` +
        `<label class="form-field" for="memory-minchars"><span>${escapeHtml(STRINGS.memoryMinCharsLabel)}</span>` +
        `<input id="memory-minchars" type="number" min="0" value="${Number(memory.minChars) || 0}"></label>` +
        `<label class="form-field" for="memory-maxpending"><span>${escapeHtml(STRINGS.memoryMaxPendingLabel)}</span>` +
        `<input id="memory-maxpending" type="number" min="1" value="${Number(memory.maxPending) || 30}"></label>` +
        `</div>` +
        `<p class="form-hint">${escapeHtml(STRINGS.memorySettingsHint)}</p>` + cloudHint +
        `<div class="panel-actions">` +
        `<button type="button" class="btn btn-primary" data-action="saveMemory"${state.settings.saving ? ' disabled' : ''}>` +
        `${escapeHtml(STRINGS.save)}</button>` +
        `</div></section>`;
}

/** Save the auto-memory settings from the Settings / General panel. */
async function submitMemorySettings() {
    const read = (id) => (document.getElementById(id) ? document.getElementById(id).value : '');
    const checkbox = document.getElementById('memory-enabled');
    const body = {
        enabled: Boolean(checkbox && checkbox.checked),
        model: read('memory-model') || '',
        every: Number(read('memory-every')) || 3,
        minChars: Number(read('memory-minchars')) || 0,
        maxPending: Number(read('memory-maxpending')) || 30
    };
    state.settings.saving = true;
    state.settings.error = null;
    state.settings.notice = null;
    render();
    try {
        const data = await apiPost('setMemorySettings', body);
        state.settings.data = { ...state.settings.data, memory: data.memory };
        state.settings.notice = STRINGS.memorySaved;
    } catch (err) {
        state.settings.error = err.message;
    }
    state.settings.saving = false;
    render();
}

function buildSettingsHtml() {
    const form = state.settings;
    if (form.loading || !form.data) {
        return buildPageHtml(STRINGS.settingsHeading, `<p class="page-status">${escapeHtml(STRINGS.loading)}</p>`);
    }
    if (form.error && !form.data) {
        return buildPageHtml(STRINGS.settingsHeading,
            `<div class="error-banner" role="alert">${escapeHtml(`${STRINGS.errorBannerPrefix}${form.error}`)}</div>` +
            `<p class="page-status"><button type="button" class="btn" data-action="reloadSettings">${escapeHtml(STRINGS.retry)}</button></p>`);
    }
    const tabs = `<div class="settings-tabs" style="display:flex;gap:0.5rem;margin-bottom:1rem;border-bottom:1px solid var(--border,#ccc);">` +
        `<button type="button" class="btn${state.settingsTab === 'general' ? ' btn-primary' : ''}" data-action="settingsTab" data-id="general">General</button>` +
        `<button type="button" class="btn${state.settingsTab === 'ai' ? ' btn-primary' : ''}" data-action="settingsTab" data-id="ai">AI</button>` +
        `<button type="button" class="btn${state.settingsTab === 'profile' ? ' btn-primary' : ''}" data-action="settingsTab" data-id="profile">Profile</button>` +
        `</div>`;
    let inner = tabs;
    if (state.settingsTab === 'general') {
        const data = form.data;
        const workspaceHtml =
            `<section class="panel">` +
            `<h2>${escapeHtml(STRINGS.settingsWorkspace)}</h2>` +
            `<div class="form-row form-row-wide">` +
            `<label class="form-field" for="workspace-input"><span>${escapeHtml(STRINGS.workspaceLabel)}</span>` +
            `<input id="workspace-input" type="text" value="${escapeHtml(data.workspace)}" spellcheck="false"></label>` +
            `<button type="button" class="btn btn-primary" data-action="saveWorkspace"${form.saving ? ' disabled' : ''}>` +
            `${escapeHtml(STRINGS.workspaceSave)}</button>` +
            `</div>` +
            `<p class="form-hint">${escapeHtml(STRINGS.workspaceHint)}</p>` +
            `</section>`;
        const ollamaTest = form.ollamaTest;
        const ollamaHtml =
            `<section class="panel">` +
            `<h2>${escapeHtml(STRINGS.settingsOllama)}</h2>` +
            `<label class="form-field" for="ollama-host"><span>${escapeHtml(STRINGS.ollamaHostLabel)}</span>` +
            `<input id="ollama-host" type="text" value="${escapeHtml(data.ollamaHost || '')}" spellcheck="false" placeholder="http://127.0.0.1:11434"></label>` +
            `<p class="form-hint">${escapeHtml(STRINGS.ollamaHostHint)}</p>` +
            `<div class="panel-actions">` +
            `<button type="button" class="btn btn-primary" data-action="saveOllama"${form.savingOllama ? ' disabled' : ''}>` +
            `${escapeHtml(STRINGS.ollamaSave)}</button>` +
            `<button type="button" class="btn" data-action="testOllama"${ollamaTest && ollamaTest.running ? ' disabled' : ''}>` +
            `${escapeHtml(ollamaTest && ollamaTest.running ? STRINGS.testing : STRINGS.testConnection)}</button>` +
            `</div>` +
            (ollamaTest && !ollamaTest.running
                ? `<div class="${ollamaTest.ok ? 'status-ok' : 'status-err'}" role="status">${ollamaTest.ok ? '✔' : '✖'} ${escapeHtml(ollamaTest.message)}</div>`
                : '') +
            `</section>`;
        const email = data.email || {};
        const passwordField = email.hasPassword
            ? `<input id="email-password" type="password" placeholder="${escapeHtml(STRINGS.emailPasswordSavedPlaceholder)}" autocomplete="new-password">`
            : `<input id="email-password" type="password" autocomplete="new-password">`;
        const gmailHtml =
            `<section class="panel">` +
            `<h2>${escapeHtml(STRINGS.settingsGmail)}</h2>` +
            `<div class="form-grid">` +
            `<label class="form-field" for="email-imap-host"><span>${escapeHtml(STRINGS.imapHostLabel)}</span>` +
            `<input id="email-imap-host" type="text" value="${escapeHtml(email.imapHost || '')}" spellcheck="false" placeholder="imap.gmail.com"></label>` +
            `<label class="form-field" for="email-imap-port"><span>${escapeHtml(STRINGS.imapPortLabel)}</span>` +
            `<input id="email-imap-port" type="number" min="1" max="65535" value="${email.imapPort || 993}"></label>` +
            `<label class="form-field" for="email-smtp-host"><span>${escapeHtml(STRINGS.smtpHostLabel)}</span>` +
            `<input id="email-smtp-host" type="text" value="${escapeHtml(email.smtpHost || '')}" spellcheck="false" placeholder="smtp.gmail.com"></label>` +
            `<label class="form-field" for="email-smtp-port"><span>${escapeHtml(STRINGS.smtpPortLabel)}</span>` +
            `<input id="email-smtp-port" type="number" min="1" max="65535" value="${email.smtpPort || 465}"></label>` +
            `<label class="form-field" for="email-user"><span>${escapeHtml(STRINGS.emailUserLabel)}</span>` +
            `<input id="email-user" type="text" value="${escapeHtml(email.user || '')}" spellcheck="false"></label>` +
            `<label class="form-field" for="email-password"><span>${escapeHtml(STRINGS.emailPasswordLabel)}</span>` +
            passwordField + `</label>` +
            `</div>` +
            `<p class="form-hint">${escapeHtml(STRINGS.emailPasswordHint)} ${escapeHtml(STRINGS.emailPasswordSave)} ${escapeHtml(STRINGS.connectionHint)}</p>` +
            `<div class="panel-actions">` +
            `<button type="button" class="btn btn-primary" data-action="saveEmail"${form.savingEmail ? ' disabled' : ''}>` +
            `${escapeHtml(STRINGS.settingsSaveEmail)}</button>` +
            `<button type="button" class="btn" data-action="testConnection"${form.test && form.test.running ? ' disabled' : ''}>` +
            `${escapeHtml(form.test && form.test.running ? STRINGS.testing : STRINGS.testConnection)}</button>` +
            `</div>` +
            (form.test && !form.test.running
                ? `<div class="${form.test.ok ? 'status-ok' : 'status-err'}" role="status">${form.test.ok ? '✔' : '✖'} ${escapeHtml(form.test.message)}</div>`
                : '') +
            `</section>`;
        let banners = '';
        if (form.error) banners += `<div class="error-banner" role="alert">${escapeHtml(`${STRINGS.errorBannerPrefix}${form.error}`)}</div>`;
        if (form.notice) banners += `<div class="notice-banner" role="status">${escapeHtml(form.notice)}</div>`;
        inner += banners + workspaceHtml + ollamaHtml + gmailHtml + buildMemorySettingsHtml();
    } else if (state.settingsTab === 'ai') {
        inner += buildAiTabHtml();
    } else if (state.settingsTab === 'profile') {
        inner += buildProfileHtml();
    } else {
        inner += `<section class="panel"><p>Users management placeholder.</p></section>`;
    }
    return buildPageHtml(STRINGS.settingsHeading, inner);
}

function buildAiTabHtml() {
    const ps = state.providers;
    if (ps.loading) {
        return `<p class="page-status">${escapeHtml(STRINGS.loading)}</p>`;
    }
    if (ps.error) {
        return `<div class="error-banner" role="alert">${escapeHtml(ps.error)}</div>`;
    }
    const list = ps.list || [];
    if (!state.selectedProvider && list.length) {
        state.selectedProvider = list[0].id;
    }
    const selected = list.find((p) => p.id === state.selectedProvider) || list[0];
    if (!selected) {
        return `<p class="page-status">No providers</p>`;
    }
    // provider forms
    if (!state.providerForms[selected.id]) {
        state.providerForms[selected.id] = { apiKey: '', showKey: false, keyStatus: (selected.hasApiKey ? 'ok' : 'unchecked') };
    }
    const form = state.providerForms[selected.id];
    const isOllama = selected.type === 'ollama';
    const models = ps.models[selected.id] || [];
    const testing = !!ps.testing[selected.id];
    const saving = !!ps.saving[selected.id];
    const meta = { anthropic: 'https://console.anthropic.com/settings/keys', openai: 'https://platform.openai.com/api-keys', google: 'https://aistudio.google.com/app/apikey', mistral: 'https://console.mistral.ai/api-keys', groq: 'https://console.groq.com/keys', deepseek: 'https://platform.deepseek.com/api_keys', openrouter: 'https://openrouter.ai/keys', opencode: 'https://opencode.ai/settings/keys' };
    const keyUrl = meta[selected.type] || '';
    const typeBadge = selected.type === 'ollama' ? 'local' : (selected.type === 'custom' ? 'openai-compatible' : (selected.type === 'openrouter' ? 'aggregator' : 'cloud'));
    // grid
    let html = `<div class="provider-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.75rem;margin-bottom:1rem;">`;
    for (const p of list) {
        const sel = p.id === selected.id;
        const badge = p.type === 'ollama' ? 'local' : (p.type === 'custom' ? 'openai-compatible' : (p.type === 'openrouter' ? 'aggregator' : 'cloud'));
        html += `<button type="button" data-action="selectProvider" data-id="${escapeHtml(p.id)}" style="text-align:left;padding:0.75rem;border:2px solid ${sel ? 'var(--accent,#f97316)' : 'var(--border,#ccc)'};background:${sel ? 'rgba(249,115,22,0.08)' : 'transparent'};cursor:pointer;">` +
            `<div style="font-weight:600;">${escapeHtml(p.name)}</div>` +
            `<span style="font-size:0.75rem;padding:0.1rem 0.4rem;background:#eee;">${escapeHtml(badge)}</span>` +
            (p.type === 'ollama' ? ` <span style="display:inline-block;width:8px;height:8px;background:${p.enabled ? 'green' : 'gray'};margin-left:4px;"></span>` : '') +
            `</button>`;
    }
    html += `<button type="button" data-action="addCustomProvider" style="text-align:left;padding:0.75rem;border:2px dashed var(--border,#ccc);background:transparent;cursor:pointer;">` +
        `<div style="font-weight:600;">${escapeHtml(STRINGS.openaiCompatibleAdd)}</div>` +
        `<span style="font-size:0.75rem;padding:0.1rem 0.4rem;background:#eee;">add server</span>` +
        `</button>`;
    html += `</div>`;
    // form
    html += `<div style="max-width:40rem;">`;
    if (!isOllama) {
        const statusColor = form.keyStatus === 'ok' ? 'green' : (form.keyStatus === 'error' ? 'red' : 'gray');
        html += `<div style="margin-bottom:0.75rem;">` +
            `<label style="display:block;font-weight:500;margin-bottom:0.25rem;">API Key <span style="display:inline-block;width:8px;height:8px;background:${statusColor};margin-left:4px;"></span></label>` +
            `<div style="display:flex;gap:0.5rem;">` +
            `<input id="prov-key-${escapeHtml(selected.id)}" type="${form.showKey ? 'text' : 'password'}" value="${escapeHtml(form.apiKey)}" placeholder="${selected.hasApiKey ? 'Key saved - enter a new one to replace' : 'sk-...'}" style="flex:1;padding:0.5rem;" oninput="state.providerForms['${selected.id}'].apiKey=this.value">` +
            `<button type="button" class="btn" data-action="toggleKey" data-id="${escapeHtml(selected.id)}">${form.showKey ? 'Hide' : 'Show'}</button>` +
            `<button type="button" class="btn" data-action="checkKey" data-id="${escapeHtml(selected.id)}"${testing ? ' disabled' : ''}>${testing ? 'Checking…' : 'Check Key'}</button>` +
            `</div>` +
            (keyUrl ? `<p style="font-size:0.75rem;margin-top:0.25rem;">Get key: <a href="${escapeHtml(keyUrl)}" target="_blank">${escapeHtml(keyUrl)}</a></p>` : '') +
            (selected.hasApiKey && selected.apiKeyMask ? `<p style="font-size:0.75rem;margin-top:0.25rem;">Saved key: ${escapeHtml(selected.apiKeyMask)}</p>` : '') +
            `</div>`;
    } else {
        html += `<div style="margin-bottom:0.75rem;">` +
            `<label style="display:block;font-weight:500;margin-bottom:0.25rem;">Base URL</label>` +
            `<input id="prov-url-${escapeHtml(selected.id)}" type="text" value="${escapeHtml(selected.baseUrl || 'http://localhost:11434')}" style="width:100%;padding:0.5rem;">` +
            `<button type="button" class="btn" data-action="testProvider" data-id="${escapeHtml(selected.id)}"${testing ? ' disabled' : ''}>${testing ? 'Testing…' : 'Test connection'}</button>` +
            `</div>`;
    }
    // Advanced base URL for non-ollama (shown directly for OpenAI-compatible custom servers)
    if (!isOllama) {
        const isCustom = selected.type === 'custom';
        const urlInput = `<label style="display:block;font-weight:500;margin:0.5rem 0 0.25rem;">Base URL</label>` +
            `<input id="prov-url-${escapeHtml(selected.id)}" type="text" value="${escapeHtml(selected.baseUrl || (isCustom ? '' : 'https://openrouter.ai/api/v1'))}" placeholder="http://localhost:1234/v1" style="width:100%;padding:0.5rem;">` +
            (isCustom ? `<p class="form-hint">${escapeHtml(STRINGS.openaiCompatibleHint)}</p>` : '');
        html += isCustom
            ? `<div style="margin-bottom:0.75rem;">${urlInput}</div>`
            : `<details style="margin-bottom:0.75rem;"><summary>Advanced</summary>${urlInput}</details>`;
    }
    // Model select
    const modelOptions = models.map((m) => {
        const id = (typeof m === 'string') ? m : (m.id || m.name || '');
        return `<option value="${escapeHtml(id)}"${id === selected.defaultModel ? ' selected' : ''}>${escapeHtml(id)}</option>`;
    }).join('');
    html += `<div style="margin-bottom:0.75rem;">` +
        `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">` +
        `<label style="font-weight:500;">Select Model</label>` +
        `<span style="font-size:0.75rem;">Updated: ${selected.modelsSyncedAt ? new Date(selected.modelsSyncedAt).toLocaleString() : 'Never updated'}</span>` +
        `<button type="button" class="btn" data-action="refreshProviderModels" data-id="${escapeHtml(selected.id)}">Refresh</button>` +
        `</div>` +
        `<select id="prov-model-${escapeHtml(selected.id)}" style="width:100%;padding:0.5rem;">` +
        `<option value="">Select model</option>${modelOptions}</select>` +
        `<div style="margin-top:0.5rem;"><button type="button" class="btn" data-action="addModelManual" data-id="${escapeHtml(selected.id)}">+ Add model manually</button></div>` +
        `</div>`;
    // save
    html += `<div class="panel-actions" style="margin-top:1rem;">` +
        `<button type="button" class="btn btn-primary" data-action="saveProvider" data-id="${escapeHtml(selected.id)}"${saving ? ' disabled' : ''}>Save</button>` +
        (!selected.builtIn ? `<button type="button" class="btn" data-action="deleteProvider" data-id="${escapeHtml(selected.id)}">Delete provider</button>` : '') +
        `</div>`;
    html += `</div>`;
    // version
    html += `<p style="margin-top:1rem;font-size:0.75rem;color:#888;">Version: 1.0.0</p>`;
    if (ps.notice) html = `<div class="notice-banner" role="status">${escapeHtml(ps.notice)}</div>` + html;
    return html;
}

/** A profile form field's HTML (single-line inputs; "Other" is a multi-line text area). */
function buildProfileFieldHtml(field, value) {
    const common = ` id="profile-f-${escapeHtml(field.id)}" spellcheck="false"`;
    const input = field.id === 'other'
        ? `<textarea${common} rows="4">${escapeHtml(value)}</textarea>`
        : `<input${common} type="text" value="${escapeHtml(String(value || ''))}">`;
    let hint = '';
    if (field.id === 'timezone') {
        hint = `<span class="form-hint">${escapeHtml(STRINGS.profileTimezoneHint)}</span>`;
    }
    return `<label class="form-field" for="profile-f-${escapeHtml(field.id)}">` +
        `<span>${escapeHtml(STRINGS[field.str])}</span>${input}${hint}</label>`;
}

function buildProfileHtml() {
    const form = state.profile;
    if (form.loading || (!form.data && !form.error)) {
        return buildPageHtml(STRINGS.profileHeading, `<p class="page-status">${escapeHtml(STRINGS.loading)}</p>`);
    }
    if (form.error && !form.data) {
        return buildPageHtml(STRINGS.profileHeading,
            `<div class="error-banner" role="alert">${escapeHtml(`${STRINGS.errorBannerPrefix}${form.error}`)}</div>` +
            `<p class="page-status"><button type="button" class="btn" data-action="reloadProfile">${escapeHtml(STRINGS.retry)}</button></p>`);
    }
    const data = form.data;
    const values = form.mode === 'form'
        ? profileFormValues()
        : form.values;
    const userFields = PROFILE_FIELDS.filter((field) => field.section === 'user')
        .map((field) => buildProfileFieldHtml(field, values[field.id])).join('');
    const prefFields = PROFILE_FIELDS.filter((field) => field.section === 'prefs')
        .map((field) => buildProfileFieldHtml(field, values[field.id])).join('');
    const length = profileContentLength();
    const over = length > data.limit;
    const modeButton = (mode, labelKey) =>
        `<button type="button" class="btn${form.mode === mode ? ' btn-primary' : ''}" data-action="profile-mode" data-id="${escapeHtml(mode)}">` +
        `${escapeHtml(STRINGS[labelKey])}</button>`;
    let banners = '';
    if (form.error) {
        banners += `<div class="error-banner" role="alert">${escapeHtml(`${STRINGS.errorBannerPrefix}${form.error}`)}</div>`;
    }
    if (form.notice) {
        banners += `<div class="notice-banner" role="status">${escapeHtml(form.notice)}</div>`;
    }
    if (over) {
        banners += `<div class="error-banner" role="alert">${escapeHtml(STRINGS.profileLimitReached)}</div>`;
    }
    const formHtml = form.mode === 'form'
        ? (
            `<section class="panel">` +
            `<div class="form-grid">${userFields}</div>` +
            `</section>` +
            `<section class="panel">` +
            `<div class="form-grid">${prefFields}</div>` +
            `</section>`)
        : (
            `<section class="panel">` +
            `<label class="form-field form-row-wide" for="profile-text"><span>${escapeHtml(STRINGS.profileHint)}</span>` +
            `<textarea id="profile-text" rows="18" spellcheck="false">${escapeHtml(data.content)}</textarea></label>` +
            `</section>`);
    return buildPageHtml(STRINGS.profileHeading,
        banners +
        `<div class="panel-actions">` +
        modeButton('form', 'profileModeForm') +
        modeButton('text', 'profileModeText') +
        `<span id="profile-counter">` +
        `${escapeHtml(`${length} / ${data.limit} ${STRINGS.profileChars}`)}</span>` +
        `<button type="button" class="btn btn-primary" id="profile-save" data-action="saveProfile"${over || form.saving ? ' disabled' : ''}>` +
        `${escapeHtml(STRINGS.save)}</button>` +
        `</div>` +
        `<p class="form-hint">${escapeHtml(STRINGS.profileHint)}</p>` +
        formHtml +
        `<p class="form-hint profile-warning">${escapeHtml(STRINGS.profileWarning)}</p>`);
}

function buildTasksListHtml() {
    const page = state.tasksPage;
    if (page.loading) {
        return `<p class="page-status">${escapeHtml(STRINGS.loading)}</p>`;
    }
    if (page.error) {
        return `<div class="error-banner" role="alert">${escapeHtml(`${STRINGS.errorBannerPrefix}${page.error}`)}</div>` +
            `<p class="page-status"><button type="button" class="btn" data-action="reloadTasks">${escapeHtml(STRINGS.retry)}</button></p>`;
    }
    const items = page.items || [];
    if (!items.length) {
        return `<p class="page-status">${escapeHtml(STRINGS.noTasks)}</p>`;
    }
    return items.map((item) => {
        const enabled = item.enabled !== false;
        return `<div class="task-item${enabled ? '' : ' task-disabled'}">` +
            `<div class="task-main">` +
            `<div class="task-title-row">` +
            `<button type="button" class="task-toggle${enabled ? ' on' : ''}" data-action="task-toggle" data-id="${escapeHtml(item.id)}" ` +
            `role="switch" aria-checked="${enabled}" title="${escapeHtml(STRINGS.taskEnabledLabel)}"></button>` +
            `<strong class="task-name">${escapeHtml(item.name)}</strong>` +
            `<span class="task-schedule">${escapeHtml(item.time || '')} · ${escapeHtml(taskDaysText(item.days))}</span>` +
            `</div>` +
            `<div class="task-meta">` +
            `<span>${escapeHtml(state.selectedModel || item.model || '')}</span>` +
            (item.lastRun ? `<span>· ${escapeHtml(STRINGS.taskLastRun)}: ${escapeHtml(item.lastRun)}</span>` : '') +
            (item.lastError ? `<span class="status-err">· ✖ ${escapeHtml(item.lastError)}</span>` : '') +
            (item.running ? `<span class="task-running">${escapeHtml(STRINGS.taskRunning)}</span>` : '') +
            `</div>` +
            `<div class="task-tools">${(item.tools || []).map((tool) => `<span class="tool-tag">${escapeHtml(tool)}</span>`).join('')}</div>` +
            `<div class="msg-actions task-entry-actions">` +
            `<button type="button" class="action-btn" data-action="task-delete" data-id="${escapeHtml(item.id)}" ` +
            `title="${escapeHtml(STRINGS.deleteEntryLabel)}" aria-label="${escapeHtml(STRINGS.deleteEntryLabel)}">${ICONS.trash}</button>` +
            `<button type="button" class="action-btn" data-action="task-download" data-id="${escapeHtml(item.id)}" ` +
            `title="${escapeHtml(STRINGS.downloadEntryLabel)}" aria-label="${escapeHtml(STRINGS.downloadEntryLabel)}">${ICONS.download}</button>` +
            tokPerSecHtml(item) +
            `</div>` +
            `</div>` +
            `<div class="task-actions">` +
            (item.running
                ? `<button type="button" class="btn" data-action="task-stop" data-id="${escapeHtml(item.id)}">` +
                  `${ICONS.stop}${escapeHtml(STRINGS.taskStop)}</button>`
                : `<button type="button" class="btn" data-action="task-run" data-id="${escapeHtml(item.id)}">` +
                  `${ICONS.play}${escapeHtml(STRINGS.taskRunNow)}</button>`) +
            `<button type="button" class="btn" data-action="task-log" data-id="${escapeHtml(item.id)}">${escapeHtml(STRINGS.taskLogTitle)}</button>` +
            `<button type="button" class="icon-btn" data-action="task-edit" data-id="${escapeHtml(item.id)}" ` +
            `title="${escapeHtml(STRINGS.taskEditTitle)}" aria-label="${escapeHtml(STRINGS.taskEditTitle)}">${ICONS.edit}</button>` +
            `<button type="button" class="icon-btn" data-action="task-delete" data-id="${escapeHtml(item.id)}" ` +
            `title="${escapeHtml(STRINGS.menuDelete)}" aria-label="${escapeHtml(STRINGS.menuDelete)}">${ICONS.trash}</button>` +
            `</div>` +
            `</div>`;
    }).join('');
}

/** The task form's tool-call round limit select - "default" (5) or an explicit value. */
function buildToolRoundsSelect(selected) {
    const options = [...TOOL_ROUNDS_OPTIONS];
    if (selected && !options.includes(Number(selected))) {
        options.push(Number(selected));
        options.sort((a, b) => a - b);
    }
    const optionHtml = options.map((value) =>
        `<option value="${value}"${Number(selected) === value ? ' selected' : ''}>${value}</option>`
    ).join('');
    return `<select id="task-toolrounds">` +
        `<option value=""${selected ? '' : ' selected'}>${TOOL_ROUNDS_DEFAULT} (${escapeHtml(STRINGS.taskDefaultLabel)})</option>` +
        optionHtml + `</select>`;
}

function buildTaskFormHtml() {
    const form = state.taskForm;
    if (!form) {
        return '';
    }
    const dayButtons = STRINGS.dayNames.map((name, ix) => {
        const day = ix + 1;
        const on = form.days.has(day);
        return `<button type="button" class="day-toggle${on ? ' on' : ''}" data-action="task-day" data-id="${day}" ` +
            `aria-pressed="${on}" title="${escapeHtml(name)}">${escapeHtml(name)}</button>`;
    }).join('');
    const toolLabels = {
        web_search: STRINGS.toolsTaskWebSearch,
        fetch_page: STRINGS.toolsTaskFetchPage,
        check_email: STRINGS.toolsTaskCheckEmail,
        send_email: STRINGS.toolsTaskSendEmail
    };
    const toolChecks = TASK_FORM_TOOLS.map((tool) => {
        const checked = form.tools.has(tool);
        return `<label class="tool-check${checked ? ' on' : ''}">` +
            `<input type="checkbox" data-tool="${escapeHtml(tool)}"${checked ? ' checked' : ''}>` +
            `<span>${escapeHtml(toolLabels[tool] || tool)}</span></label>`;
    }).join('');
    return `<div class="modal-overlay" id="modal-overlay">` +
        `<div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="${escapeHtml(form.id ? STRINGS.taskEditTitle : STRINGS.taskNewTitle)}">` +
        `<h2>${escapeHtml(form.id ? STRINGS.taskEditTitle : STRINGS.taskNewTitle)}</h2>` +
        (form.error ? `<p class="modal-error" role="alert">${escapeHtml(form.error)}</p>` : '') +
        `<div class="form-grid">` +
        `<label class="form-field" for="task-name"><span>${escapeHtml(STRINGS.taskNameLabel)}</span>` +
        `<input id="task-name" type="text" value="${escapeHtml(form.name)}" maxlength="200"></label>` +
        `<label class="form-field" for="task-time"><span>${escapeHtml(STRINGS.taskTimeLabel)}</span>` +
        `<input id="task-time" type="time" value="${escapeHtml(form.time)}"></label>` +
        `</div>` +
        `<div class="form-field"><span>${escapeHtml(STRINGS.taskDaysLabel)}</span><div class="day-toggles">${dayButtons}</div></div>` +
        `<label class="form-field form-row-wide" for="task-prompt"><span>${escapeHtml(STRINGS.taskPromptLabel)}</span>` +
        `<textarea id="task-prompt" rows="4">${escapeHtml(form.prompt)}</textarea></label>` +
        `<div class="form-grid">` +
        `<div class="form-field"><span>${escapeHtml(STRINGS.taskModelLabel)}</span>` +
        `<div class="model-pill" style="margin-top:0.25rem;"><span class="model-name">${escapeHtml(state.selectedModel || STRINGS.noModels)}</span></div></div>` +
        `<label class="form-field" for="task-numctx"><span>${escapeHtml(STRINGS.taskNumCtxLabel)}</span>` +
        `<input id="task-numctx" type="number" min="128" step="128" value="${escapeHtml(form.numCtx)}" placeholder="default">` +
        `<span class="form-hint">${escapeHtml(STRINGS.taskNumCtxHint)}</span></label>` +
        `</div>` +
        `<label class="form-field" for="task-toolrounds"><span>${escapeHtml(STRINGS.taskToolRoundsLabel)}</span>` +
        buildToolRoundsSelect(form.toolRounds) +
        `<span class="form-hint">${escapeHtml(STRINGS.taskToolRoundsHint)}</span></label>` +
        `<div class="form-field"><span>${escapeHtml(STRINGS.taskToolsLabel)}</span><div class="tools-list">${toolChecks}</div>` +
        `<span class="form-hint">${escapeHtml(STRINGS.toolsTaskSendEmail)} - ${escapeHtml(STRINGS.sendEmailDefaultOff)}</span></div>` +
        `<label class="check-row"><input type="checkbox" id="task-enabled"${form.enabled ? ' checked' : ''}>` +
        `<span>${escapeHtml(STRINGS.taskEnabledLabel)}</span></label>` +
        `<div class="modal-actions">` +
        `<button type="button" class="btn" data-action="task-form-cancel">${escapeHtml(STRINGS.cancel)}</button>` +
        `<button type="button" class="btn btn-primary" data-action="task-form-save"${form.saving ? ' disabled' : ''}>` +
        `${escapeHtml(STRINGS.taskSaveLabel)}</button>` +
        `</div></div></div>`;
}

function buildTaskLogHtml() {
    const log = state.taskLog;
    if (!log) {
        return '';
    }
    return `<div class="modal-overlay" id="modal-overlay">` +
        `<div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="${escapeHtml(STRINGS.taskLogTitle)}">` +
        `<h2>${escapeHtml(log.name)}</h2>` +
        (log.loading
            ? `<p class="page-status">${escapeHtml(STRINGS.loading)}</p>`
            : log.error
                ? `<div class="error-banner" role="alert">${escapeHtml(`${STRINGS.errorBannerPrefix}${log.error}`)}</div>`
                : log.text
                    ? `<pre class="task-log">${escapeHtml(log.text)}</pre>`
                    : `<p class="page-status">${escapeHtml(STRINGS.noTaskLog)}</p>`) +
        `<div class="modal-actions">` +
        `<button type="button" class="btn" data-action="task-log-close">${escapeHtml(STRINGS.close)}</button>` +
        `</div></div></div>`;
}

function buildTasksHtml() {
    const header =
        `<div class="panel-actions tasks-header">` +
        `<button type="button" class="btn btn-primary" data-action="task-new">${escapeHtml(STRINGS.newTask)}</button>` +
        `</div>`;
    const inner = header + `<div id="tasks-list">${buildTasksListHtml()}</div>`;
    return buildPageHtml(STRINGS.tasksHeading, inner);
}

function buildMdViewerHtml() {
    const viewer = state.mdViewer;
    if (!viewer) return '';
    return `<div class="md-viewer">` +
        `<div class="md-viewer-header">` +
        `<strong>${escapeHtml(viewer.name)}</strong>` +
        `<button type="button" class="btn" data-action="closeMd">${escapeHtml(STRINGS.mdClose)}</button>` +
        `</div>` +
        `<div class="md md-viewer-body">${renderMarkdown(viewer.text)}</div>` +
        `</div>`;
}

function buildMessagesHtml() {
    if (state.mdViewer) {
        return buildMdViewerHtml();
    }
    if (state.route.name === 'new') {
        return (state.error ? `<div class="error-banner" role="alert">${escapeHtml(STRINGS.errorBannerPrefix)}${escapeHtml(state.error)}</div>` : '') +
            (state.notice ? `<div class="notice-banner" role="status">${escapeHtml(state.notice)}</div>` : '') +
            `<p>${escapeHtml(STRINGS.greeting)}</p>`;
    }
    const cur = state.current;
    let html = '';
    if (state.error) {
        html += `<div class="error-banner" role="alert">${escapeHtml(STRINGS.errorBannerPrefix)}${escapeHtml(state.error)}</div>`;
    }
    if (state.notice) {
        html += `<div class="notice-banner" role="status">${escapeHtml(state.notice)}</div>`;
    }
    if (!cur || cur.loading) {
        return `${html}<p>${escapeHtml(STRINGS.loading)}</p>`;
    }
    if (cur.error && !cur.conversation) {
        return `${html}<div class="error-banner" role="alert">${escapeHtml(STRINGS.errorBannerPrefix)}${escapeHtml(cur.error)}</div>` +
            `<p><a class="back-link" href="#/">${escapeHtml(STRINGS.backToChats)}</a> ` +
            `<button type="button" class="btn" data-action="retry">${escapeHtml(STRINGS.retry)}</button></p>`;
    }
    if (cur.error) {
        html += `<div class="error-banner" role="alert">${escapeHtml(STRINGS.errorBannerPrefix)}${escapeHtml(cur.error)}</div>`;
    }
    const exchanges = cur.conversation.exchanges || [];
    exchanges.forEach((exchange, index) => {
        html += renderExchange(exchange, index, index === exchanges.length - 1, cur.generating);
    });
    if (state.memoryNotice > 0) {
        html += `<div class="memory-notice" role="status">${escapeHtml(STRINGS.memoryNotice)} ${state.memoryNotice} ` +
            `→ <a href="#/memory">${escapeHtml(STRINGS.memoryNoticeOpen)}</a></div>`;
    }
    return html;
}

/* ---------- Memory page ---------- */

/** Patch only the sidebar badge, so polling doesn't disturb the page. */
function patchMemoryBadge() {
    const badge = document.querySelector('[data-role="memory-badge"]');
    if (!badge) {
        return;
    }
    badge.textContent = String(state.memoryBadge);
    badge.style.display = state.memoryBadge > 0 ? '' : 'none';
}

/** Refresh the pending count (after replies and every 15 seconds). */
async function refreshMemoryCount() {
    try {
        const data = await apiGet('getMemoryProposals');
        const count = data.pending || 0;
        const previous = state.memoryLastSeen;
        state.memoryBadge = count;
        state.memoryLastSeen = count;
        patchMemoryBadge();
        if (state.route.name === 'memory' && state.memoryPage.data) {
            state.memoryPage.data = data;
            const list = document.querySelector('.memory-list');
            if (list && !state.memoryPage.editing) {
                list.outerHTML = buildMemoryListHtml(data.proposals || []);
            }
            return;
        }
        if (count > previous && state.route.name !== 'memory') {
            state.memoryNotice = count;
            patchMessages();
        } else if (count === 0 && state.memoryNotice) {
            state.memoryNotice = null;
            patchMessages();
        }
    } catch (err) {
        // A stale badge is better than a broken page
    }
}

async function loadMemoryPage() {
    state.memoryPage = { ...state.memoryPage, loading: true, error: null, notice: null, editing: null };
    render();
    try {
        const [data, settings] = await Promise.all([apiGet('getMemoryProposals'), apiGet('getSettings')]);
        state.memoryPage = {
            ...state.memoryPage, loading: false, data, settings: settings.memory || null, busy: false
        };
        state.memoryBadge = data.pending || 0;
        state.memoryLastSeen = state.memoryBadge;
        state.memoryNotice = null;
        patchMemoryBadge();
    } catch (err) {
        state.memoryPage = { ...state.memoryPage, loading: false, error: err.message };
    }
    render();
}

async function resolveMemoryProposalAction(id, accept, text) {
    state.memoryPage.busy = true;
    render();
    try {
        const body = { id, accept };
        if (text !== undefined) {
            body.text = text;
        }
        await apiPost('resolveMemoryProposal', body);
        await loadMemoryPage();
    } catch (err) {
        state.memoryPage.busy = false;
        state.memoryPage.error = err.message;
        render();
    }
}

async function resolveAllMemoryProposalsAction(accept) {
    state.memoryPage.busy = true;
    render();
    try {
        await apiPost('resolveAllMemoryProposals', { accept });
        await loadMemoryPage();
    } catch (err) {
        state.memoryPage.busy = false;
        state.memoryPage.error = err.message;
        render();
    }
}

/** Start a manual extraction in the last open chat (ignores the count/length thresholds). */
async function extractMemoryNow() {
    if (!state.lastChatId) {
        state.memoryPage.notice = STRINGS.memoryNotStarted;
        render();
        return;
    }
    state.memoryPage.busy = true;
    render();
    try {
        const data = await apiPost('extractMemory', { id: state.lastChatId });
        state.memoryPage = {
            ...state.memoryPage, busy: false,
            notice: data.started ? STRINGS.memoryStarted : STRINGS.memoryNotStarted
        };
    } catch (err) {
        state.memoryPage.busy = false;
        state.memoryPage.error = err.message;
    }
    render();
}

function buildMemoryCard(proposal) {
    const id = String(proposal.id || '');
    const editing = state.memoryPage.editing === id;
    const actionLabel = proposal.action === 'add' ? STRINGS.memoryAdd
        : proposal.action === 'update' ? STRINGS.memoryUpdate : STRINGS.memoryDelete;
    const targetLabel = proposal.target === 'user' ? STRINGS.memoryTargetUser : STRINGS.memoryTargetMemory;
    const was = proposal.matched
        ? `<p class="memory-was"><span>${escapeHtml(STRINGS.memoryWas)}:</span> <del>${escapeHtml(proposal.matched)}</del></p>`
        : '';
    const text = editing
        ? `<input class="memory-edit-input" id="memory-edit-input" type="text" value="${escapeHtml(proposal.text)}">`
        : `<pre class="memory-text">${escapeHtml(proposal.text)}</pre>`;
    const actions = editing
        ? `<button type="button" class="btn btn-primary" data-action="memory-edit-save" data-id="${escapeHtml(id)}">${escapeHtml(STRINGS.memorySave)}</button>` +
          `<button type="button" class="btn" data-action="memory-edit-cancel">${escapeHtml(STRINGS.memoryCancel)}</button>`
        : `<button type="button" class="btn btn-primary" data-action="memory-accept" data-id="${escapeHtml(id)}"${state.memoryPage.busy ? ' disabled' : ''}>${escapeHtml(STRINGS.memoryAccept)}</button>` +
          `<button type="button" class="btn" data-action="memory-edit" data-id="${escapeHtml(id)}">${escapeHtml(STRINGS.memoryEdit)}</button>` +
          `<button type="button" class="btn" data-action="memory-reject" data-id="${escapeHtml(id)}"${state.memoryPage.busy ? ' disabled' : ''}>${escapeHtml(STRINGS.memoryReject)}</button>`;
    return `<article class="memory-card">` +
        `<div class="memory-card-head"><span class="memory-action memory-${escapeHtml(proposal.action)}">${escapeHtml(actionLabel)}</span>` +
        `<span class="memory-target">${escapeHtml(targetLabel)}</span></div>` +
        was + text +
        `<div class="memory-actions">${actions}</div>` +
        `</article>`;
}

function buildMemoryListHtml(proposals) {
    if (!proposals.length) {
        return `<section class="panel"><p class="page-status">${escapeHtml(STRINGS.memoryEmpty)}</p></section>`;
    }
    return `<section class="memory-list">${proposals.map(buildMemoryCard).join('')}</section>`;
}

function buildMemoryHtml() {
    const page = state.memoryPage;
    if (page.loading || !page.data) {
        return buildPageHtml(STRINGS.memoryHeading, `<p class="page-status">${escapeHtml(STRINGS.loading)}</p>`);
    }
    const settings = page.settings || { enabled: false, model: '' };
    const status = `${settings.enabled ? STRINGS.memoryEnabled : STRINGS.memoryDisabled} · ${STRINGS.memoryModel} ` +
        `${settings.model ? settings.model : STRINGS.memoryChatModel}`;
    const header = `<section class="panel">` +
        `<p class="page-status">${escapeHtml(status)}</p>` +
        `<div class="panel-actions tasks-header">` +
        `<button type="button" class="btn" data-action="memory-extract"${page.busy ? ' disabled' : ''}>` +
        `${escapeHtml(page.busy ? STRINGS.memoryFinding : STRINGS.memoryFind)}</button>` +
        `<button type="button" class="btn" data-action="memory-all" data-id="reject"${page.busy || !page.data.pending ? ' disabled' : ''}>` +
        `${escapeHtml(STRINGS.memoryRejectAll)}</button>` +
        `<button type="button" class="btn btn-primary" data-action="memory-all" data-id="accept"${page.busy || !page.data.pending ? ' disabled' : ''}>` +
        `${escapeHtml(STRINGS.memoryAcceptAll)}</button>` +
        `</div></section>`;
    let banners = '';
    if (page.error) {
        banners += `<div class="error-banner" role="alert">${escapeHtml(`${STRINGS.errorBannerPrefix}${page.error}`)}</div>`;
    }
    if (page.notice) {
        banners += `<div class="notice-banner" role="status">${escapeHtml(page.notice)}</div>`;
    }
    return buildPageHtml(STRINGS.memoryHeading, header + banners + buildMemoryListHtml(page.data.proposals || []));
}

function buildSidebarListHtml() {
    // Pinned chats live in their own section above Tasks and are not repeated in Chats.
    const pinned = state.conversations.filter((conv) => conv.pinned);
    const pinnedIds = new Set(pinned.map((conv) => conv.id));
    const taskRuns = state.conversations.filter((conv) => conv.taskId && !pinnedIds.has(conv.id));
    const chats = state.conversations.filter((conv) => !conv.taskId && !pinnedIds.has(conv.id));
    let html = '';
    if (pinned.length) {
        html += `<p class="chat-list-title">${escapeHtml(STRINGS.pinnedHeading)}</p>`;
        html += pinned.map(renderChatItem).join('');
    }
    html += `<p class="chat-list-title">${escapeHtml(STRINGS.tasksHeading)}</p>`;
    html += taskRuns.length
        ? taskRuns.map(renderChatItem).join('')
        : `<p class="chat-list-title">${escapeHtml(STRINGS.noTaskRuns)}</p>`;
    html += `<p class="chat-list-title">${escapeHtml(STRINGS.chatsHeading)}</p>`;
    html += chats.length
        ? chats.map(renderChatItem).join('')
        : `<p class="chat-list-title">${escapeHtml(STRINGS.noConversations)}</p>`;
    return html;
}

function renderChatItem(conv) {
    const active = state.route.name === 'chat' && state.route.id === conv.id ? ' active' : '';
    const menuOpen = state.openMenuId === conv.id ? ' menu-open' : '';
    const pinLabel = conv.pinned ? STRINGS.menuUnpin : STRINGS.menuPin;
    const menu = state.openMenuId === conv.id
        ? `<div class="chat-menu" role="menu">` +
            `<button type="button" role="menuitem" data-action="pin" data-id="${escapeHtml(conv.id)}">${escapeHtml(pinLabel)}</button>` +
            `<button type="button" role="menuitem" data-action="rename" data-id="${escapeHtml(conv.id)}">${escapeHtml(STRINGS.menuRename)}</button>` +
            `<button type="button" role="menuitem" data-action="download" data-id="${escapeHtml(conv.id)}">${escapeHtml(STRINGS.menuDownload)}</button>` +
            `<button type="button" role="menuitem" class="danger" data-action="delete" data-id="${escapeHtml(conv.id)}">${escapeHtml(STRINGS.menuDelete)}</button>` +
            `</div>`
        : '';
    return `<div class="chat-item${active}${menuOpen}" data-id="${escapeHtml(conv.id)}">` +
        `<a class="chat-link" href="#/c/${escapeHtml(conv.id)}" title="${escapeHtml(conv.title || conv.id)}">` +
        (conv.pinned ? `<span class="chat-pin" title="${escapeHtml(STRINGS.pinnedHeading)}">${ICONS.pin}</span>` : '') +
        (conv.taskId ? `${ICONS.checklist} ` : '') +
        `${escapeHtml(conv.title || conv.id)}</a>` +
        (conv.generating ? `<span class="gen-dot" title="${escapeHtml(STRINGS.generating)}" aria-label="${escapeHtml(STRINGS.generating)}"></span>` : '') +
        `<button type="button" class="icon-btn chat-menu-btn" data-action="menu" data-id="${escapeHtml(conv.id)}" ` +
        `title="${escapeHtml(STRINGS.chatMenu)}" aria-label="${escapeHtml(STRINGS.chatMenu)}" aria-haspopup="menu" aria-expanded="${state.openMenuId === conv.id}">${ICONS.dots}</button>` +
        menu +
        `</div>`;
}

/** The right-click menu, positioned at the cursor and kept inside the viewport. */
function buildContextMenuHtml() {
    const ctx = state.contextMenu;
    if (!ctx) {
        return '';
    }
    const conv = state.conversations.find((item) => item.id === ctx.id);
    const pinLabel = conv && conv.pinned ? STRINGS.menuUnpin : STRINGS.menuPin;
    return `<div class="chat-menu context-menu" id="context-menu" role="menu" data-id="${escapeHtml(ctx.id)}" ` +
        `style="left:${ctx.x}px;top:${ctx.y}px">` +
        `<button type="button" role="menuitem" data-action="pin" data-id="${escapeHtml(ctx.id)}">${escapeHtml(pinLabel)}</button>` +
        `<button type="button" role="menuitem" data-action="rename" data-id="${escapeHtml(ctx.id)}">${escapeHtml(STRINGS.menuRename)}</button>` +
        `<button type="button" role="menuitem" data-action="download" data-id="${escapeHtml(ctx.id)}">${escapeHtml(STRINGS.menuDownload)}</button>` +
        `<button type="button" role="menuitem" class="danger" data-action="delete" data-id="${escapeHtml(ctx.id)}">${escapeHtml(STRINGS.menuDelete)}</button>` +
        `</div>`;
}

/** Clamp the context menu to the window after it has been rendered and measured. */
function positionContextMenu() {
    const menu = document.getElementById('context-menu');
    if (!menu || !state.contextMenu) {
        return;
    }
    const pad = 8;
    const rect = menu.getBoundingClientRect();
    const x = Math.max(pad, Math.min(state.contextMenu.x, window.innerWidth - rect.width - pad));
    const y = Math.max(pad, Math.min(state.contextMenu.y, window.innerHeight - rect.height - pad));
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
}

function buildChatHeaderHtml() {
    if (state.route.name !== 'chat') {
        return '';
    }
    const cur = state.current;
    const conversation = cur && cur.conversation;
    const title = conversation ? conversation.title : chatTitle(state.route.id);
    const buttons = conversation
        ? `<button type="button" class="action-btn" data-action="download-chat" ` +
            `title="${escapeHtml(STRINGS.menuDownload)}" aria-label="${escapeHtml(STRINGS.menuDownload)}">${ICONS.download}</button>` +
            `<button type="button" class="action-btn" data-action="export-pdf" ` +
            `title="${escapeHtml(STRINGS.menuExportPdf)}" aria-label="${escapeHtml(STRINGS.menuExportPdf)}">${ICONS.pdfExport}</button>`
        : '';
    return `<div class="chat-header"><h1 class="chat-header-title">${escapeHtml(title)}</h1>${buttons}</div>`;
}

function buildModelMenuHtml() {
    if (!state.modelMenuOpen || !state.models) {
        return '';
    }
    const options = state.models.list.map((model) => {
        const selected = model.id === composerModel() ? ' aria-current="true"' : '';
        return `<button type="button" role="menuitemradio"${selected} data-action="model" data-id="${escapeHtml(model.id)}" ` +
            `title="${escapeHtml(model.id)}">${escapeHtml(model.id)}</button>`;
    }).join('');
    return `<div class="model-menu" role="menu">${options || `<p class="chat-list-title">${escapeHtml(STRINGS.noModels)}</p>`}</div>`;
}

function buildComposerHtml() {
    const draft = getDraft();
    const generating = isGenerating();
    const model = composerModel();
    const readOnly = true;
    const canSend = (draft.trim() !== '' || uploadFiles.length > 0) && !state.sending && !generating;
    const sendLabel = generating ? STRINGS.stopLabel : STRINGS.sendLabel;
    const sendIcon = generating ? ICONS.stop : ICONS.up;
    const thinkingIcon = state.thinkingEnabled ? ICONS.paw : ICONS.pawOff;
    const thinkingTitle = state.thinkingEnabled ? STRINGS.thinkingOn : STRINGS.thinkingOff;
    const webSearchIcon = state.webSearchEnabled ? ICONS.globe : ICONS.globeOff;
    const webSearchTitle = state.webSearchEnabled ? STRINGS.webSearchOn : STRINGS.webSearchOff;
    const emailIcon = state.emailEnabled ? ICONS.mail : ICONS.mailOff;
    const emailTitle = state.emailEnabled ? STRINGS.emailOn : STRINGS.emailOff;
    return `<textarea id="composer-input" rows="1" placeholder="${escapeHtml(STRINGS.composerPlaceholder)}" ` +
        `aria-label="${escapeHtml(STRINGS.composerPlaceholder)}">${escapeHtml(draft)}</textarea>` +
        (uploadFiles.length ? buildUploadChipsHtml() : '') +
        `<div class="composer-row">` +
        `<div class="model-picker">` +
        (readOnly
            ? `<span class="model-pill" title="${escapeHtml(model || '')}"><span class="model-name">${escapeHtml(model || STRINGS.noModels)}</span></span>`
            : `<button type="button" class="model-pill" id="model-pill" aria-haspopup="menu" aria-expanded="${state.modelMenuOpen}" ` +
                `title="${escapeHtml(STRINGS.selectModel)}"><span class="model-name">${escapeHtml(model || STRINGS.noModels)}</span>${ICONS.chevron}</button>`) +
        `</div>` +
        `<button type="button" class="icon-btn${state.webSearchEnabled ? ' websearch-active' : ''}" id="websearch-btn" data-action="toggleWebSearch" ` +
        `title="${escapeHtml(webSearchTitle)}" aria-label="${escapeHtml(webSearchTitle)}">${webSearchIcon}</button>` +
        `<button type="button" class="icon-btn${state.emailEnabled ? ' email-active' : ''}" id="email-btn" data-action="toggleEmail" ` +
        `title="${escapeHtml(emailTitle)}" aria-label="${escapeHtml(emailTitle)}">${emailIcon}</button>` +
        `<button type="button" class="icon-btn toolrounds-btn${state.toolRounds !== TOOL_ROUNDS_DEFAULT ? ' toolrounds-active' : ''}" id="toolrounds-btn" data-action="cycleToolRounds" ` +
        `title="${escapeHtml(`${STRINGS.toolRounds}: ${state.toolRounds}`)}" aria-label="${escapeHtml(`${STRINGS.toolRounds}: ${state.toolRounds}`)}">${ICONS.refresh}<span class="btn-count">${state.toolRounds}</span></button>` +
        `<button type="button" class="icon-btn${state.thinkingEnabled ? ' thinking-active' : ''}" id="thinking-btn" data-action="toggleThinking" ` +
        `title="${escapeHtml(thinkingTitle)}" aria-label="${escapeHtml(thinkingTitle)}">${thinkingIcon}</button>` +
        `<button type="button" class="icon-btn${uploadFiles.length ? ' upload-active' : ''}" id="upload-btn" data-action="uploadFile" ` +
        `title="${escapeHtml(uploadFiles.length ? `${uploadFiles.length} / ${MAX_ATTACH_FILES}` : STRINGS.uploadFile)}" aria-label="${escapeHtml(STRINGS.uploadFile)}">${ICONS.upload}</button>` +
        `<input type="file" id="file-input" accept=".txt,.md,.docx,.png,.jpg,.jpeg" multiple style="display:none">` +
        `<button type="button" class="send-btn${canSend ? ' ready' : ''}" id="send-btn" data-action="send" ` +
        `title="${escapeHtml(sendLabel)}" aria-label="${escapeHtml(sendLabel)}"${canSend || generating ? '' : ' disabled'}>${sendIcon}</button>` +
        `</div>`;
}

/** The attached-files chips shown above the composer controls. */
function buildUploadChipsHtml() {
    const chips = uploadFiles.map((file, ix) =>
        `<span class="file-chip" title="${escapeHtml(file.name)}">${ICONS.clip}` +
        `<span class="file-chip-name">${escapeHtml(file.name)}</span>` +
        `<button type="button" class="file-chip-remove" data-action="removeFile" data-ix="${ix}" ` +
        `title="${escapeHtml(STRINGS.removeFile)}" aria-label="${escapeHtml(`${STRINGS.removeFile}: ${file.name}`)}">&times;</button>` +
        `</span>`).join('');
    return `<div class="file-chips" aria-label="${escapeHtml(STRINGS.attachedFiles)}">${chips}` +
        `<span class="file-chip-count">${uploadFiles.length} / ${MAX_ATTACH_FILES}</span></div>`;
}

function renderModal() {
    if (!state.modal) {
        return '';
    }
    const modal = state.modal;
    if (modal.type === 'rename') {
        return `<div class="modal-overlay" id="modal-overlay">` +
            `<div class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(STRINGS.renameTitle)}">` +
            `<h2>${escapeHtml(STRINGS.renameTitle)}</h2>` +
            (modal.error ? `<p class="modal-error" role="alert">${escapeHtml(modal.error)}</p>` : '') +
            `<label>${escapeHtml(STRINGS.renameLabel)}<input id="modal-input" type="text" value="${escapeHtml(modal.title)}" maxlength="200"></label>` +
            `<div class="modal-actions">` +
            `<button type="button" class="btn" data-action="modal-cancel">${escapeHtml(STRINGS.cancel)}</button>` +
            `<button type="button" class="btn btn-primary" data-action="modal-save">${escapeHtml(STRINGS.save)}</button>` +
            `</div></div></div>`;
    }
    const delTitle = modal.type === 'delete-task' ? STRINGS.deleteTaskTitle : STRINGS.deleteTitle;
    const delConfirm = modal.type === 'delete-task' ? STRINGS.deleteTaskConfirm : STRINGS.deleteConfirm;
    return `<div class="modal-overlay" id="modal-overlay">` +
        `<div class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(delTitle)}">` +
        `<h2>${escapeHtml(delTitle)}</h2>` +
        (modal.error ? `<p class="modal-error" role="alert">${escapeHtml(modal.error)}</p>` : '') +
        `<p>${escapeHtml(delConfirm)}</p>` +
        `<p class="modal-target">“${escapeHtml(modal.title)}”</p>` +
        `<div class="modal-actions">` +
        `<button type="button" class="btn" data-action="modal-cancel">${escapeHtml(STRINGS.cancel)}</button>` +
        `<button type="button" class="btn btn-danger" data-action="modal-confirm">${escapeHtml(STRINGS.deleteButton)}</button>` +
        `</div></div></div>`;
}

function render() {
    const theme = currentTheme();
    const pageName = state.route.name === 'settings' ? STRINGS.settingsHeading
        : state.route.name === 'tasks' ? STRINGS.tasksHeading
        : state.route.name === 'profile' ? STRINGS.profileHeading
        : state.route.name === 'memory' ? STRINGS.memoryHeading
        : state.route.name === 'chat' ? chatTitle(state.route.id)
        : STRINGS.appTitle;
    document.title = state.route.name === 'new' ? STRINGS.appTitle : `${pageName} - ${STRINGS.appTitle}`;

    // The settings/tasks pages show a scrolling page instead of the chat area (no composer)
    const page = state.route.name === 'settings' ? buildSettingsHtml()
        : state.route.name === 'tasks' ? buildTasksHtml()
        : state.route.name === 'profile' ? buildProfileHtml()
        : state.route.name === 'memory' ? buildMemoryHtml()
        : null;
    const main = page !== null
        ? page
        : ((state.sidebarCollapsed ? `<button class="icon-btn sidebar-fab" id="btn-sidebar-fab" title="${escapeHtml(STRINGS.openSidebar)}" aria-label="${escapeHtml(STRINGS.openSidebar)}">${ICONS.panel}</button>` : '') +
            buildChatHeaderHtml() +
            `<div class="messages"><div class="messages-inner" id="messages">${buildMessagesHtml()}</div></div>` +
            `<div class="composer-wrap"><div class="composer">${buildComposerHtml()}</div></div>`);

    root.innerHTML =
        `<div class="layout${state.sidebarCollapsed ? ' sidebar-collapsed' : ''}" id="layout">` +
        buildSidebarHtml(theme) +
        `<main class="main">` +
        `<header class="topbar">` +
        `<button class="icon-btn" id="btn-sidebar-open" title="${escapeHtml(STRINGS.openSidebar)}" aria-label="${escapeHtml(STRINGS.openSidebar)}">${ICONS.panel}</button>` +
        `<span class="topbar-title">${escapeHtml(STRINGS.appTitle)}</span>` +
        `</header>` +
        main +
        `</main>` +
        `<aside class="right-panel" aria-hidden="true"></aside>` +
        `</div>` +
        (state.openMenuId || state.modelMenuOpen || state.contextMenu ? `<div class="overlay" id="menu-overlay"></div>` : '') +
        buildContextMenuHtml() +
        renderModal() +
        renderModalTask() +
        `<input type="file" id="md-file-input" accept=".md,.markdown,text/markdown" style="display:none">`;

    positionContextMenu();
    autoresizeComposer();
    enhanceCodeBlocks(document.getElementById('messages'));
    // Scrolling here would fire a scroll event and close a just-opened menu. Keep the
    // scroll position untouched while any menu/modal is open.
    if (!state.openMenuId && !state.contextMenu && !state.modelMenuOpen && !state.modal && !state.taskForm && !state.taskLog) {
        scrollMessagesToBottom();
    }
    const modalInput = document.getElementById('modal-input');
    if (modalInput) {
        modalInput.focus();
        modalInput.select();
    } else if (state.composerFocus) {
        const composer = document.getElementById('composer-input');
        if (composer) {
            composer.focus();
            composer.setSelectionRange(composer.value.length, composer.value.length);
        }
    }
}

/** The left sidebar: app nav, workspace name and the Settings/Tasks links. */
function buildSidebarHtml(theme) {
    const work = workspaceName();
    const routeName = state.route.name;
    return `<aside class="sidebar" aria-label="${escapeHtml(STRINGS.chatsHeading)}">` +
        `<div class="sidebar-toolbar">` +
        `<button class="icon-btn" id="btn-sidebar" title="${escapeHtml(STRINGS.sidebarToggle)}" aria-label="${escapeHtml(STRINGS.sidebarToggle)}">${ICONS.panel}</button>` +
        `<button class="icon-btn" id="btn-theme" title="${escapeHtml(STRINGS.themeToggle)}" aria-label="${escapeHtml(STRINGS.themeToggle)}">${theme === 'dark' ? ICONS.sun : ICONS.moon}</button>` +
        `<button class="icon-btn" id="btn-md" title="${escapeHtml(STRINGS.openMd)}" aria-label="${escapeHtml(STRINGS.openMd)}">${ICONS.md}</button>` +
        `</div>` +
        `<nav class="nav-list">` +
        `<a class="nav-item${routeName === 'new' ? ' active' : ''}" href="#/">${ICONS.newChat}<span>${escapeHtml(STRINGS.navChat)}</span></a>` +
        `<a class="nav-item${routeName === 'settings' ? ' active' : ''}" href="#/settings">${ICONS.gear}<span>${escapeHtml(STRINGS.navSettings)}</span></a>` +
        `<a class="nav-item${routeName === 'tasks' ? ' active' : ''}" href="#/tasks">${ICONS.checklist}<span>${escapeHtml(STRINGS.navTasks)}</span></a>` +
        `<a class="nav-item${routeName === 'memory' ? ' active' : ''}" href="#/memory">${ICONS.memory}<span>${escapeHtml(STRINGS.navMemory)}</span>` +
        `<span class="nav-badge" data-role="memory-badge"${state.memoryBadge > 0 ? '' : ' style="display:none"'}>${state.memoryBadge}</span></a>` +

        `</nav>` +
        (work ? `<p class="workspace-label" title="${escapeHtml(state.workspace)}">${ICONS.folder}<span>${escapeHtml(work)}</span></p>` : '') +
        `<div class="chat-list" id="chat-list">${buildSidebarListHtml()}</div>` +
        `</aside>`;
}

/** The task form and task log modals (rendered next to the shared modal). */
function renderModalTask() {
    if (state.taskLog) {
        return buildTaskLogHtml();
    }
    if (state.taskForm) {
        return buildTaskFormHtml();
    }
    return '';
}

function autoresizeComposer() {
    const composer = document.getElementById('composer-input');
    if (composer) {
        composer.style.height = 'auto';
        composer.style.height = `${composer.scrollHeight}px`;
    }
}

/** Update the send button in place while typing (no re-render, keeps focus). */
function updateSendButton() {
    const button = document.getElementById('send-btn');
    if (!button || isGenerating()) {
        return;
    }
    const ready = (getDraft().trim() !== '' || uploadFiles.length > 0) && !state.sending;
    button.classList.toggle('ready', ready);
    if (ready) {
        button.removeAttribute('disabled');
    } else {
        button.setAttribute('disabled', '');
    }
}

function stopPolling() {
    if (state.pollTimer) {
        clearTimeout(state.pollTimer);
        state.pollTimer = null;
    }
}

function schedulePoll() {
    stopPolling();
    state.pollTimer = setTimeout(pollTick, POLL_MS);
}

async function loadConversation(id) {
    stopPolling();
    state.lastChatId = id;
    state.current = { id, loading: true, error: null, conversation: null, generating: false };
    state.thinkingOpen = {};
    state.toolsOpen = {};
    render();
    scrollMessagesToBottom();
    try {
        const data = await apiGet('getConversation', `id=${encodeURIComponent(id)}`);
        if (!state.current || state.current.id !== id) {
            return;
        }
        state.current.loading = false;
        state.current.conversation = data.conversation;
        state.current.generating = Boolean(data.conversation.generating);
        render();
        scrollMessagesToBottom();
        await syncConversationModel();
        if (state.current.generating) {
            schedulePoll();
        }
    } catch (err) {
        if (!state.current || state.current.id !== id) {
            return;
        }
        state.current.loading = false;
        state.current.error = err.message;
        render();
    }
}

async function pollTick() {
    state.pollTimer = null;
    const cur = state.current;
    if (!cur || state.route.name !== 'chat' || state.route.id !== cur.id) {
        return;
    }
    try {
        const data = await apiGet('getConversation', `id=${encodeURIComponent(cur.id)}`);
        if (!state.current || state.current.id !== cur.id) {
            return;
        }
        const wasGenerating = cur.generating;
        cur.conversation = data.conversation;
        cur.generating = Boolean(data.conversation.generating);
        cur.error = null;
        patchMessages();
        patchSidebarList();
        if (cur.generating) {
            schedulePoll();
        } else if (wasGenerating) {
            await refreshConversations();
            // The settings' model may have changed while the reply was generating
            await syncConversationModel();
            // New auto-memory proposals may have appeared during the reply
            await refreshMemoryCount();
        }
    } catch (err) {
        cur.error = err.message;
        patchMessages();
        schedulePoll();
    }
}

async function loadModels() {
    const data = await apiGet('getModels');
    state.models = { current: data.model || null, list: data.models || [] };
    if (data.provider) {
        state.selectedProvider = data.provider;
    }
    if (!state.selectedModel) {
        state.selectedModel = state.models.current || (state.models.list.length ? state.models.list[0].id : null);
    }
    if (data.model && !state.selectedModel) {
        state.selectedModel = data.model;
    }
}

/**
 * Keep the open chat on the model chosen on the Settings page: when a conversation is loaded (or
 * right after a reply finishes) and the settings' model differs, the conversation is switched to
 * it. No-op when no chat is open, when the models already match, or while the chat is generating.
 */
async function syncConversationModel() {
    if (state.route.name !== 'chat' || !state.current || !state.current.conversation) {
        return;
    }
    const conversation = state.current.conversation;
    const model = state.selectedModel;
    if (!model || !conversation.model || conversation.model === model) {
        return;
    }
    if (state.current.generating || state.sending) {
        return;
    }
    try {
        await apiPost('setConversationModel', {
            id: state.current.id,
            model,
            provider: state.selectedProvider || undefined,
        });
        conversation.model = model;
        if (state.selectedProvider) {
            conversation.provider = state.selectedProvider;
        }
        render();
    } catch (err) {
        // The chat is busy or already gone - it keeps its own model
    }
}

async function submitComposer() {
    if (state.sending) {
        return;
    }
    if (isGenerating() && state.route.name === 'chat') {
        await stopCurrentChat();
        return;
    }
    const text = getDraft().trim();
    if (!text && !uploadFiles.length) {
        return;
    }
    state.sending = true;
    state.error = null;
    state.notice = null;
    render();
    try {
        if (state.route.name === 'new') {
            const model = composerModel();
            if (!model) {
                throw new Error(STRINGS.errorNoModel);
            }
            const files = await readFilesAsData(uploadFiles);
            const data = await apiPost('startConversation', { model, user: text, think: state.thinkingEnabled, search: state.webSearchEnabled, email: state.emailEnabled, toolRounds: state.toolRounds, files, provider: state.selectedProvider || undefined });
            setDraft('');
            uploadFiles = [];
            state.sending = false;
            window.location.hash = `#/c/${data.id}`;
            await refreshConversations();
        } else {
            const files = await readFilesAsData(uploadFiles);
            await apiPost('replyConversation', { id: state.route.id, user: text, think: state.thinkingEnabled, search: state.webSearchEnabled, email: state.emailEnabled, toolRounds: state.toolRounds, files });
            setDraft('');
            uploadFiles = [];
            state.sending = false;
            state.composerFocus = true;
            await loadConversation(state.route.id);
        }
    } catch (err) {
        state.sending = false;
        state.error = `${STRINGS.errorSend} ${err.message}`;
        state.composerFocus = state.route.name !== 'new';
        render();
    }
}

async function stopCurrentChat() {
    if (state.route.name !== 'chat') {
        return;
    }
    try {
        await apiPost('stopConversation', { id: state.route.id });
        await loadConversation(state.route.id);
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        render();
    }
}

async function handleMenuAction(action, id) {
    if (action === 'rename') {
        state.openMenuId = null;
        state.modal = { type: 'rename', id, title: chatTitle(id), error: null };
        render();
    } else if (action === 'delete') {
        state.openMenuId = null;
        state.modal = { type: 'delete', id, title: chatTitle(id), error: null };
        render();
    } else if (action === 'download') {
        state.openMenuId = null;
        render();
        try {
            await downloadChat(id);
        } catch (err) {
            state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
            render();
        }
    } else if (action === 'model') {
        state.selectedModel = id;
        state.modelMenuOpen = false;
        render();
    }
}

/** Pin or unpin a chat. Wait for the server first, then refresh the sidebar from its answer. */
async function toggleConversationPinned(id) {
    const conv = state.conversations.find((item) => item.id === id);
    const pinned = !(conv && conv.pinned);
    try {
        await apiPost('setConversationPinned', { id, pinned });
        state.openMenuId = null;
        state.contextMenu = null;
        await refreshConversations();
    } catch (err) {
        state.error = `${STRINGS.errorBannerPrefix}${err.message}`;
        state.openMenuId = null;
        state.contextMenu = null;
        render();
    }
}

async function submitRename() {
    const input = document.getElementById('modal-input');
    const title = input ? input.value.trim() : '';
    if (!title) {
        return;
    }
    const renamedId = state.modal.id;
    try {
        await apiPost('setConversationTitle', { id: renamedId, title });
        state.modal = null;
        await refreshConversations();
        if (state.current && state.current.conversation && state.current.id === renamedId) {
            state.current.conversation.title = title;
        }
        render();
    } catch (err) {
        state.modal.error = err.message;
        render();
    }
}

async function submitDelete() {
    const id = state.modal.id;
    try {
        await apiPost('deleteConversation', { id });
        state.modal = null;
        state.openMenuId = null;
        state.contextMenu = null;
        // Refresh the sidebar data *before* any navigation so the deleted chat is gone
        // from the freshly rendered list instead of reappearing until the next reload.
        await refreshConversations();
        if (state.route.name === 'chat' && state.route.id === id) {
            window.location.hash = '#/';
        }
    } catch (err) {
        state.modal.error = err.message;
        render();
    }
}

async function refreshConversations() {
    try {
        const data = await apiGet('getConversations');
        state.conversations = data.conversations || [];
        state.sidebarSnapshot = JSON.stringify([state.conversations, data.workspace]);
        if (data.workspace) {
            state.workspace = data.workspace;
        }
        if (!state.selectedModel && data.model) {
            state.selectedModel = data.model;
        }
        state.error = null;
    } catch (err) {
        state.error = `${STRINGS.errorLoadConversations} ${err.message}`;
    }
    render();
}

/** Quietly fetch the conversation list, patching just the sidebar when something changed - so
    background task runs appear in the Tasks section without a page reload. */
async function refreshConversationsQuietly() {
    let data;
    try {
        data = await apiGet('getConversations');
    } catch (err) {
        return; // Quiet - the sidebar keeps its last known state
    }
    const snapshot = JSON.stringify([data.conversations, data.workspace]);
    if (snapshot === state.sidebarSnapshot) {
        return;
    }
    state.sidebarSnapshot = snapshot;
    state.conversations = data.conversations || [];
    if (data.workspace) {
        state.workspace = data.workspace;
    }
    if (!state.selectedModel && data.model) {
        state.selectedModel = data.model;
    }
    patchSidebarList();
}

function scheduleSidebarPoll() {
    state.sidebarTimer = setTimeout(async () => {
        state.sidebarTimer = null;
        await refreshConversationsQuietly();
        scheduleSidebarPoll();
    }, SIDEBAR_POLL_MS);
}

function onHashChange() {
    stopPolling();
    stopTasksPolling();
    closeImageLightbox();
    state.route = parseRoute();
    state.openMenuId = null;
    state.contextMenu = null;
    state.modal = null;
    state.modelMenuOpen = false;
    state.mdViewer = null;
    state.current = null;
    state.sending = false;
    state.notice = null;
    state.taskForm = null;
    state.taskLog = null;
    state.thinkingOpen = {};
    state.toolsOpen = {};
    document.getElementById('layout')?.classList.remove('sidebar-open');
    render();
    if (state.route.name === 'chat') {
        loadConversation(state.route.id);
    } else if (state.route.name === 'settings') {
        loadSettings();
    } else if (state.route.name === 'tasks') {
        loadTasksPage();
    } else if (state.route.name === 'profile') {
        loadProfile();
    } else if (state.route.name === 'memory') {
        loadMemoryPage();
    }
}

/** Single delegated click handler (survives messages/sidebar patches during polling). */
function onRootClick(event) {
    const actionButton = event.target.closest ? event.target.closest('[data-action]') : null;
    if (actionButton) {
        const { action, id } = actionButton.dataset;
        if (action === 'menu') {
            event.preventDefault();
            event.stopPropagation();
            state.openMenuId = state.openMenuId === id ? null : id;
            render();
        } else if (action === 'pin') {
            toggleConversationPinned(id);
        } else if (action === 'rename' || action === 'delete' || action === 'download' || action === 'model') {
            handleMenuAction(action, id);
        } else if (action === 'modal-cancel') {
            state.modal = null;
            render();
        } else if (action === 'modal-save') {
            submitRename();
        } else if (action === 'modal-confirm') {
            if (state.modal.type === 'delete-task') {
                submitTaskDelete();
            } else {
                submitDelete();
            }
        } else if (action === 'reloadSettings') {
            loadSettings();
        } else if (action === 'saveWorkspace') {
            submitWorkspace();
        } else if (action === 'saveOllama') {
            submitOllamaSettings();
        } else if (action === 'testOllama') {
            testOllamaConnection();
        } else if (action === 'saveEmail') {
            submitEmailSettings();
        } else if (action === 'testConnection') {
            testConnection();
        } else if (action === 'saveMemory') {
            submitMemorySettings();
        } else if (action === 'memory-extract') {
            extractMemoryNow();
        } else if (action === 'memory-all') {
            resolveAllMemoryProposalsAction(id === 'accept');
        } else if (action === 'memory-accept') {
            resolveMemoryProposalAction(id, true);
        } else if (action === 'memory-reject') {
            resolveMemoryProposalAction(id, false);
        } else if (action === 'memory-edit') {
            state.memoryPage.editing = id;
            render();
        } else if (action === 'memory-edit-cancel') {
            state.memoryPage.editing = null;
            render();
        } else if (action === 'memory-edit-save') {
            const input = document.getElementById('memory-edit-input');
            resolveMemoryProposalAction(id, true, input ? input.value : undefined);
        } else if (action === 'toggleProvider') {
            toggleProviderEnabled(id, actionButton.checked);
        } else if (action === 'settingsTab') {
            state.settingsTab = id;
            if (id === 'profile' && (!state.profile || !state.profile.data)) {
                loadProfile();
            } else {
                render();
            }
        } else if (action === 'selectProvider') {
            state.selectedProvider = id;
            if (!state.providerForms[id]) state.providerForms[id] = { apiKey: '', showKey: false, keyStatus: 'unchecked' };
            render();
            // Load this provider's model list lazily if it hasn't been loaded yet
            if (state.providers.models[id] === undefined) {
                (async () => {
                    try {
                        const md = await apiGet('getProviderModels', 'provider=' + encodeURIComponent(id));
                        state.providers.models[id] = (md && md.models) || [];
                    } catch (e) {
                        state.providers.models[id] = [];
                    }
                    render();
                })();
            }
        } else if (action === 'toggleKey') {
            if (!state.providerForms[id]) state.providerForms[id] = { apiKey: '', showKey: false, keyStatus: 'unchecked' };
            state.providerForms[id].showKey = !state.providerForms[id].showKey;
            render();
        } else if (action === 'checkKey') {
            checkKeyCard(id);
        } else if (action === 'addModelManual') {
            addModelManual(id);
        } else if (action === 'saveProvider') {
            saveProviderCard(id);
        } else if (action === 'testProvider') {
            testProviderCard(id);
        } else if (action === 'refreshProviderModels') {
            refreshProviderModels(id);
        } else if (action === 'deleteProvider') {
            deleteProviderCard(id);
        } else if (action === 'addCustomProvider') {
            addCustomProvider();
        } else if (action === 'reloadProfile') {
            loadProfile();
        } else if (action === 'profile-mode') {
            setProfileMode(id);
        } else if (action === 'saveProfile') {
            submitProfile();
        } else if (action === 'reloadTasks') {
            loadTasksPage();
        } else if (action === 'task-new') {
            openTaskForm(null);
        } else if (action === 'task-edit') {
            openTaskForm((state.tasksPage.items || []).find((task) => task.id === id) || null);
        } else if (action === 'task-delete') {
            openTaskDelete(id);
        } else if (action === 'task-download') {
            downloadTask(id);
        } else if (action === 'task-run') {
            runTaskNow(id);
        } else if (action === 'task-stop') {
            stopTaskNow(id);
        } else if (action === 'task-log') {
            openTaskLog(id);
        } else if (action === 'task-toggle') {
            toggleTask(id);
        } else if (action === 'task-day') {
            const day = Number(id);
            setTaskFormField('day', day, !state.taskForm.days.has(day));
        } else if (action === 'task-form-save') {
            submitTaskForm();
        } else if (action === 'task-form-cancel') {
            state.taskForm = null;
            render();
        } else if (action === 'task-log-close') {
            state.taskLog = null;
            render();
        } else if (action === 'retry' && state.route.name === 'chat') {
            loadConversation(state.route.id);
        } else if (action === 'send') {
            submitComposer();
        } else if (action === 'copy') {
            copyExchange(actionButton, Number(actionButton.dataset.ix));
        } else if (action === 'regenerate') {
            regenerateLastExchange();
        } else if (action === 'delete-exchange') {
            deleteExchange(Number(actionButton.dataset.ix));
        } else if (action === 'download-exchange') {
            downloadExchange(Number(actionButton.dataset.ix));
        } else if (action === 'download-chat') {
            downloadCurrentChat();
        } else if (action === 'export-pdf') {
            exportCurrentChatPdf();
        } else if (action === 'send-email') {
            sendEmailDraft(Number(actionButton.dataset.ix), true);
        } else if (action === 'discard-email') {
            sendEmailDraft(Number(actionButton.dataset.ix), false);
        } else if (action === 'thinking') {
            const ix = Number(actionButton.dataset.ix);
            const cur = state.current;
            const lastIx = cur && cur.conversation ? (cur.conversation.exchanges || []).length - 1 : -1;
            const shown = isThinkingOpen(ix, ix === lastIx, Boolean(cur && cur.generating));
            state.thinkingOpen[ix] = !shown;
            patchMessages();
        } else if (action === 'toggleThinking') {
            state.thinkingEnabled = !state.thinkingEnabled;
            saveThinkingEnabled(state.thinkingEnabled);
            render();
        } else if (action === 'toggleWebSearch') {
            state.webSearchEnabled = !state.webSearchEnabled;
            saveWebSearchEnabled(state.webSearchEnabled);
            render();
        } else if (action === 'toggleEmail') {
            state.emailEnabled = !state.emailEnabled;
            saveEmailEnabled(state.emailEnabled);
            render();
        } else if (action === 'cycleToolRounds') {
            // Cycle through the tool-call round limit options
            const ix = TOOL_ROUNDS_OPTIONS.indexOf(state.toolRounds);
            state.toolRounds = TOOL_ROUNDS_OPTIONS[(ix + 1) % TOOL_ROUNDS_OPTIONS.length];
            saveToolRounds(state.toolRounds);
            render();
        } else if (action === 'tools') {
            const toolIx = Number(actionButton.dataset.ix);
            state.toolsOpen[toolIx] = !isToolCallsOpen(toolIx);
            patchMessages();
        } else if (action === 'uploadFile') {
            document.getElementById('file-input')?.click();
        } else if (action === 'removeFile') {
            removeUploadFile(Number(actionButton.dataset.ix));
            state.composerFocus = true;
            render();
        } else if (action === 'closeMd') {
            state.mdViewer = null;
            render();
        }
        return;
    }
    // A markdown image in a model reply opens the enlarged view
    const mdImage = event.target.closest ? event.target.closest('.md img') : null;
    if (mdImage) {
        event.preventDefault();
        openImageLightbox(mdImage);
        return;
    }
    if (event.target.id === 'menu-overlay') {
        state.openMenuId = null;
        state.modelMenuOpen = false;
        state.contextMenu = null;
        render();
        return;
    }
    if (event.target.id === 'modal-overlay') {
        state.modal = null;
        state.taskForm = null;
        state.taskLog = null;
        render();
        return;
    }
    const button = event.target.closest ? event.target.closest('#btn-sidebar,#btn-sidebar-open,#btn-sidebar-fab,#btn-theme,#btn-md,#model-pill') : null;
    if (button) {
        if (button.id === 'btn-sidebar') {
            state.sidebarCollapsed = true;
            state.openMenuId = null;
            render();
        } else if (button.id === 'btn-sidebar-open') {
            state.sidebarCollapsed = false;
            document.getElementById('layout').classList.add('sidebar-open');
        } else if (button.id === 'btn-sidebar-fab') {
            state.sidebarCollapsed = false;
            render();
        } else if (button.id === 'btn-theme') {
            const next = currentTheme() === 'dark' ? 'light' : 'dark';
            try {
                window.localStorage.setItem('ollama-chat-theme', next);
            } catch (err) { /* ignore */ }
            applyTheme(next);
            render();
        } else if (button.id === 'model-pill') {
            toggleModelMenu();
        } else if (button.id === 'btn-md') {
            document.getElementById('md-file-input')?.click();
        }
    }
}

/** Right-click a chat in the sidebar: show a menu at the cursor with Pin / Unpin and actions. */
function onRootContextMenu(event) {
    const item = event.target.closest ? event.target.closest('.chat-item') : null;
    if (!item || !item.dataset.id) {
        if (state.contextMenu) {
            state.contextMenu = null;
            render();
        }
        return; // Keep the browser menu everywhere else
    }
    event.preventDefault();
    state.openMenuId = null;
    state.contextMenu = { id: item.dataset.id, x: event.clientX, y: event.clientY };
    render();
}

/** A fixed-position context menu must follow the scroll; dismiss it on scroll. The inline
 * chat menu is anchored to a row, so leave it alone (render() itself scrolls the message
 * box and rebuilds the chat list, which would otherwise close it the instant it opens). */
function onScrollCloseMenu(event) {
    if (!state.contextMenu) {
        return;
    }
    const target = event.target;
    if (target instanceof Element && target.closest('.messages, textarea, input, select')) {
        return;
    }
    state.contextMenu = null;
    render();
}

async function toggleModelMenu() {
    if (state.modelMenuOpen) {
        state.modelMenuOpen = false;
        render();
        return;
    }
    try {
        await loadModels();
        state.modelMenuOpen = true;
        render();
    } catch (err) {
        state.error = `${STRINGS.errorLoadModels} ${err.message}`;
        render();
    }
}

function onRootKeyDown(event) {
    if (event.key === 'Enter' && event.target && event.target.id === 'modal-input') {
        submitRename();
    } else if (event.key === 'Enter' && event.target && event.target.id === 'composer-input' && !event.shiftKey) {
        event.preventDefault();
        submitComposer();
    } else if (event.key === 'Enter' && event.target && (event.target.id === 'workspace-input' || event.target.matches?.('label.form-field input[id^="profile-f-"]'))) {
        event.preventDefault();
        if (event.target.id === 'workspace-input') {
            submitWorkspace();
        } else {
            submitProfile();
        }
    } else if (event.key === 'Enter' && event.target && /^memory-(enabled|model|every|minchars|maxpending)$/.test(event.target.id)) {
        event.preventDefault();
        submitMemorySettings();
    } else if (event.key === 'Enter' && event.target && event.target.id === 'memory-edit-input') {
        event.preventDefault();
        const button = document.querySelector('[data-action="memory-edit-save"]');
        if (button) {
            resolveMemoryProposalAction(button.dataset.id, true, event.target.value);
        }
    } else if (event.key === 'Enter' && event.target && (event.target.id === 'task-name' || event.target.id === 'task-time' || event.target.id === 'task-numctx')) {
        // Enter inside a task form field - move the focus to the next field instead of submitting
        const focusables = Array.from(document.querySelectorAll('.modal .form-field input, .modal .form-field textarea'));
        const ix = focusables.indexOf(event.target);
        if (ix >= 0 && ix + 1 < focusables.length) {
            event.preventDefault();
            focusables[ix + 1].focus();
        }
    }
}

function onRootInput(event) {
    if (event.target && (event.target.id === 'composer-input')) {
        setDraft(event.target.value);
        autoresizeComposer();
        updateSendButton();
    } else if (event.target && (event.target.id === 'profile-text' || (typeof event.target.id === 'string' && event.target.id.startsWith('profile-f-')))) {
        updateProfileCounter();
    }
}

function onRootFocus(event) {
    if (event.target && event.target.id === 'composer-input') {
        state.composerFocus = true;
    }
}

function onRootBlur(event) {
    if (event.target && event.target.id === 'composer-input') {
        state.composerFocus = false;
    }
}

function onKeyDown(event) {
    if (event.key === 'Escape') {
        if (closeImageLightbox()) {
            return;
        }
        if (state.modal) {
            state.modal = null;
            render();
        } else if (state.taskForm) {
            state.taskForm = null;
            render();
        } else if (state.taskLog) {
            state.taskLog = null;
            render();
        } else if (state.mdViewer) {
            state.mdViewer = null;
            render();
        } else if (state.openMenuId || state.modelMenuOpen || state.contextMenu) {
            state.openMenuId = null;
            state.modelMenuOpen = false;
            state.contextMenu = null;
            render();
        }
    }
}

async function init() {
    let saved = null;
    try {
        saved = window.localStorage.getItem('ollama-chat-theme');
    } catch (err) { /* ignore */ }
    if (saved === 'light' || saved === 'dark') {
        applyTheme(saved);
    }
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScrollCloseMenu, true);
    window.addEventListener('resize', positionContextMenu);
    root.addEventListener('click', onRootClick);
    root.addEventListener('contextmenu', onRootContextMenu);
    root.addEventListener('keydown', onRootKeyDown);
    root.addEventListener('input', onRootInput);
    root.addEventListener('focusin', onRootFocus);
    root.addEventListener('focusout', onRootBlur);
    root.addEventListener('change', (event) => {
        if (event.target.id === 'file-input') {
            const files = event.target.files;
            if (files && files.length) {
                addUploadFiles(Array.from(files));
            }
            event.target.value = '';
            render();
        } else if (event.target.id === 'md-file-input') {
            const file = event.target.files && event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = () => {
                    state.mdViewer = { name: file.name, text: String(reader.result || '') };
                    event.target.value = '';
                    render();
                    enhanceCodeBlocks(document.getElementById('messages'));
                };
                reader.onerror = () => {
                    state.error = `${STRINGS.errorBannerPrefix}Failed to read ${file.name}`;
                    event.target.value = '';
                    render();
                };
                reader.readAsText(file);
            } else {
                event.target.value = '';
            }
        } else if (event.target.matches && event.target.matches('input[data-tool]')) {
            setTaskFormField('tool', event.target.dataset.tool, event.target.checked);
        } else if (event.target.id === 'task-enabled') {
            setTaskFormField('enabled', event.target.checked);
        } else if (event.target.id === 'task-model') {
            if (state.taskForm) {
                state.taskForm.model = event.target.value;
            }
        } else if (event.target.id === 'memory-enabled' && state.settings.data && state.settings.data.memory) {
            state.settings.data.memory.enabled = event.target.checked;
        }
    });
    render();
    try {
        await loadModels();
    } catch (err) {
        state.error = `${STRINGS.errorLoadModels} ${err.message}`;
    }
    try {
        await loadSettings();
    } catch (err) {
        // Settings/providers are optional for the chat view; keep going
    }
    await refreshConversations();
    scheduleSidebarPoll();
    state.memoryTimer = setInterval(refreshMemoryCount, 15000);
    refreshMemoryCount();
    if (state.route.name === 'chat') {
        loadConversation(state.route.id);
    } else if (state.route.name === 'settings') {
        loadSettings();
    } else if (state.route.name === 'tasks') {
        loadTasksPage();
    } else if (state.route.name === 'profile') {
        loadProfile();
    } else if (state.route.name === 'memory') {
        loadMemoryPage();
    } else {
        render();
    }
}

init();

export { STRINGS, parseRoute, renderMarkdown, escapeHtml, apiGet, apiPost, buildMarkdownFilename, buildMarkdownExport };
