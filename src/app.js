const STORAGE_KEY = '\u65E0\u9650\u753B\u5E03\u5DE5\u4F5C\u6D41_v1';
const PROJECTS_STORAGE_KEY = '\u65E0\u9650\u753B\u5E03\u9879\u76EE\u5E93_v1';
// API settings are stored locally for this frontend prototype. Production should proxy and encrypt secrets on the backend.
const API_CONFIG_STORAGE_KEY = '_app_config_cache';
const API_CONFIG_CLEARED_STORAGE_KEY = '_app_config_cache_cleared';
const AI_CONFIG_STORAGE_KEY = API_CONFIG_STORAGE_KEY;
const API_RELAY_DEFAULT_URL = '';
const AI_SYSTEM_PROMPT = '\u4F60\u662F\u4E00\u4E2A\u8BBE\u8BA1\u8F85\u52A9AI\uFF0C\u5E2E\u52A9\u7528\u6237\u751F\u6210\u521B\u610F\u6587\u672C\u5185\u5BB9\u3002';
const GRID_SIZE = 24;
const BOX_SELECT_THRESHOLD = 4;
const TEXT_FRAME_VIEWPORT_RATIO = 0.7;
const TEXT_FRAME_MIN_SIZE = 360;
const TEXT_FRAME_MAX_SIZE = 1400;
const TEXT_FRAME_CARD_WIDTH = 260;
const TEXT_FRAME_CARD_HEIGHT = 260;
const IMAGE_NODE_MAX_WIDTH = 520;
const IMAGE_NODE_MAX_HEIGHT = 660;
const TEXT_NODE_WIDTH = 260;
const TEXT_NODE_MIN_HEIGHT = 120;
const TEXT_NODE_MAX_HEIGHT = 330;
const MAX_INPUT_PORTS = 5;
const NODE_PORT_OUTSIDE_OFFSET = 22;
const NODE_PORT_THEMES = {
  image: {
    color: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.24)',
    inputTitle: '\u62D6\u5230\u8FD9\u91CC\u8FDE\u63A5',
    outputTitle: '\u4ECE\u8FD9\u91CC\u62D6\u51FA\u8FDE\u7EBF',
  },
  text: {
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.24)',
    inputTitle: '\u62D6\u5230\u8FD9\u91CC\u8FDE\u63A5',
    outputTitle: '\u4ECE\u8FD9\u91CC\u62D6\u51FA\u8FDE\u7EBF',
  },
  video: {
    color: '#8B5CF6',
    glow: 'rgba(139, 92, 246, 0.24)',
    inputTitle: '\u62D6\u5230\u8FD9\u91CC\u8FDE\u63A5',
    outputTitle: '\u4ECE\u8FD9\u91CC\u62D6\u51FA\u8FDE\u7EBF',
  },
};      const SVG_NS = 'http://www.w3.org/2000/svg';
const MAX_HISTORY_STEPS = 15;
const MORE_PROJECTS_LIMIT = 15;
const UNTITLED_CANVAS_NAME = '\u672A\u547D\u540D\u753B\u5E03';
const viewport = document.getElementById('viewport');
const connectionSvgLayer = document.getElementById('connectionSvgLayer');
const connectionDisconnectButton = document.getElementById('connectionDisconnectButton');
const world = document.getElementById('world');
const designWorkflowEmptyStarter = document.getElementById('designWorkflowEmptyStarter');
const emptyDesignWorkflowButton = document.getElementById('emptyDesignWorkflowButton');
const canvasImageImportInput = document.getElementById('canvasImageImportInput');
const empty = document.getElementById('empty');
const selectionBox = document.getElementById('selectionBox');
const statusText = document.getElementById('statusText');
const zoomPercent = document.getElementById('zoomPercent');
const contextMenu = document.getElementById('contextMenu');
const canvasContextMenu = document.getElementById('canvasContextMenu');
const canvasName = document.getElementById('canvasName');
const logoButton = document.getElementById('logoButton');
const logoMenu = document.getElementById('logoMenu');
const homeButton = document.getElementById('homeButton');
const projectSaveButton = document.getElementById('projectSaveButton');
const projectDeleteButton = document.getElementById('projectDeleteButton');
const themeButton = document.getElementById('themeButton');
const saveButton = document.getElementById('saveButton');
const clearButton = document.getElementById('clearButton');
const deleteButton = document.getElementById('deleteButton');
const toolbarArrangeButton = document.getElementById('toolbarArrangeButton');
const toolbarSnapButton = document.getElementById('toolbarSnapButton');
const addNodeButton = document.getElementById('addNodeButton');
const assetLibraryButton = document.getElementById('assetLibraryButton');
const historyButton = document.getElementById('historyButton');
const caseGuideButton = document.getElementById('caseGuideButton');
const zoomRange = document.getElementById('zoomRange');
const zoomInButton = document.getElementById('zoomInButton');
const zoomOutButton = document.getElementById('zoomOutButton');
const zoomFitButton = document.getElementById('zoomFitButton');
const homeScreen = document.getElementById('homeScreen');
const backToCanvasButton = document.getElementById('backToCanvasButton');
const contactSupportButton = document.getElementById('contactSupportButton');
const homeApiSettingsButton = document.getElementById('homeApiSettingsButton');
const loginButton = document.getElementById('loginButton');
const projectSearchInput = document.getElementById('projectSearchInput');
const projectSectionTitle = document.getElementById('projectSectionTitle');
const moreProjectsButton = document.getElementById('moreProjectsButton');
const projectsGrid = document.getElementById('projectsGrid');
const allProjectsPage = document.getElementById('allProjectsPage');
const allProjectsGrid = document.getElementById('allProjectsGrid');
const batchEditButton = document.getElementById('batchEditButton');
const batchDeleteButton = document.getElementById('batchDeleteButton');
const cancelBatchEditButton = document.getElementById('cancelBatchEditButton');
const backToRecentProjectsButton = document.getElementById('backToRecentProjectsButton');
const coverUploadInput = document.getElementById('coverUploadInput');
const projectMenu = document.getElementById('projectMenu');
const projectMenuOpen = document.getElementById('projectMenuOpen');
const projectMenuRename = document.getElementById('projectMenuRename');
const projectMenuCover = document.getElementById('projectMenuCover');
const projectMenuDuplicate = document.getElementById('projectMenuDuplicate');
const projectMenuDelete = document.getElementById('projectMenuDelete');
const menuDelete = document.getElementById('menuDelete');
const menuFit = document.getElementById('menuFit');
const createDesignWorkflowButton = document.getElementById('createDesignWorkflowButton');
const addTextNodeMenuItem = document.getElementById('addTextNodeMenuItem');
const designNodeMenu = document.getElementById('designNodeMenu');
const designNodeDetailPanel = document.getElementById('designNodeDetailPanel');
const designNodeDetailTitle = document.getElementById('designNodeDetailTitle');
const designNodeDetailDescription = document.getElementById('designNodeDetailDescription');
const designNodeDetailStage = document.getElementById('designNodeDetailStage');
const designNodeDetailStatus = document.getElementById('designNodeDetailStatus');
const designNodeDetailVersion = document.getElementById('designNodeDetailVersion');
const designNodeDetailTitleInput = document.getElementById('designNodeDetailTitleInput');
const designNodeDetailStatusSelect = document.getElementById('designNodeDetailStatusSelect');
const designNodeDetailNotesInput = document.getElementById('designNodeDetailNotesInput');
const designNodeDetailInputs = document.getElementById('designNodeDetailInputs');
const designNodeDetailOutputs = document.getElementById('designNodeDetailOutputs');
const designNodeDetailRequiredInputs = document.getElementById('designNodeDetailRequiredInputs');
const designNodeDetailConnectedInputs = document.getElementById('designNodeDetailConnectedInputs');
const designNodeDetailMissingInputs = document.getElementById('designNodeDetailMissingInputs');
const designNodeDetailReadiness = document.getElementById('designNodeDetailReadiness');
const designNodeDetailWorkAreaTitle = document.getElementById('designNodeDetailWorkAreaTitle');
const designNodeDetailWorkAreaDescription = document.getElementById('designNodeDetailWorkAreaDescription');
const designNodeDetailWorkAreaList = document.getElementById('designNodeDetailWorkAreaList');
const projectMaterialsInputSection = document.getElementById('projectMaterialsInputSection');
const projectMaterialProjectNameInput = document.getElementById('projectMaterialProjectNameInput');
const projectMaterialProjectTypeInput = document.getElementById('projectMaterialProjectTypeInput');
const projectMaterialAreaInput = document.getElementById('projectMaterialAreaInput');
const projectMaterialLocationInput = document.getElementById('projectMaterialLocationInput');
const projectMaterialStageInput = document.getElementById('projectMaterialStageInput');
const projectMaterialFloorPlanInput = document.getElementById('projectMaterialFloorPlanInput');
const layoutRecognitionInputSection = document.getElementById('layoutRecognitionInputSection');
const layoutRecognitionKnownDistanceInput = document.getElementById('layoutRecognitionKnownDistanceInput');
const layoutRecognitionUnitInput = document.getElementById('layoutRecognitionUnitInput');
const layoutRecognitionFloorHeightInput = document.getElementById('layoutRecognitionFloorHeightInput');
const layoutRecognitionNotesInput = document.getElementById('layoutRecognitionNotesInput');
const designNodeDetailRecentActionsList = document.getElementById('designNodeDetailRecentActionsList');
const designNodeDetailAssetList = document.getElementById('designNodeDetailAssetList');
const designNodeDetailInputAssetList = document.getElementById('designNodeDetailInputAssetList');
const designNodeDetailContextSummary = document.getElementById('designNodeDetailContextSummary');
const designNodeDetailClose = document.getElementById('designNodeDetailClose');
const designNodeEditorView = document.getElementById('designNodeEditorView');
const designNodeEditorTitle = document.getElementById('designNodeEditorTitle');
const designNodeEditorSubtitle = document.getElementById('designNodeEditorSubtitle');
const designNodeEditorBody = document.getElementById('designNodeEditorBody');
const designNodeEditorBack = document.getElementById('designNodeEditorBack');
const apiSettingsButton = document.getElementById('apiSettingsButton');
const apiSettingsOverlay = document.getElementById('apiSettingsOverlay');
const apiSettingsDrawer = document.getElementById('apiSettingsDrawer');
const apiSettingsClose = document.getElementById('apiSettingsClose');
const relayList = document.getElementById('relayList');
const addRelayButton = document.getElementById('addRelayButton');
const defaultRelayNameInput = document.getElementById('defaultRelayNameInput');
const defaultRelayUrlInput = document.getElementById('defaultRelayUrlInput');
const defaultRelayApiKeyInput = document.getElementById('defaultRelayApiKeyInput');
const gptRelaySelect = document.getElementById('gptRelaySelect');
const gptModelInput = document.getElementById('gptModelInput');
const gptTemperatureInput = document.getElementById('gptTemperatureInput');
const gptTemperatureValue = document.getElementById('gptTemperatureValue');
const gptMaxTokensInput = document.getElementById('gptMaxTokensInput');
const apiClearAllButton = document.getElementById('apiClearAllButton');
const textFrameEditorPanel = document.getElementById('textFrameEditorPanel');
const textFramePromptInput = document.getElementById('textFramePromptInput');
const textFrameGenerateButton = document.getElementById('textFrameGenerateButton');
const textFrameEditorClose = document.getElementById('textFrameEditorClose');
const textFrameEditorExpand = document.getElementById('textFrameEditorExpand');
const toast = document.getElementById('toast');
const dialogBackdrop = document.getElementById('dialogBackdrop');
const dialogTitle = document.getElementById('dialogTitle');
const dialogMessage = document.getElementById('dialogMessage');
const dialogCancel = document.getElementById('dialogCancel');
const dialogConfirm = document.getElementById('dialogConfirm');

const icons = {
  moon: '<svg class="icon" viewBox="0 0 24 24"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 7 7 0 1 0 20 15.5Z"/></svg>',
  sun: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  save: '<svg class="icon" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M7 3v7h9M8 21v-6h8v6"/></svg>',
  trash: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6"/></svg>',
  undo: '<svg class="icon" viewBox="0 0 24 24"><path d="M9 7 4 12l5 5"/><path d="M5 12h9a6 6 0 0 1 0 12h-2"/></svg>',
  arrange: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 5h7v6H4zM13 5h7v4h-7zM13 11h7v8h-7zM4 13h7v6H4z"/></svg>',
  magnet: '<svg class="icon" viewBox="0 0 24 24"><path d="M7 4v7a5 5 0 0 0 10 0V4"/><path d="M7 4h4M13 4h4M7 10h4M13 10h4"/></svg>',
  fit: '<svg class="icon" viewBox="0 0 24 24"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M21 16v5h-5"/></svg>',
  delete: '<svg class="icon" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  plus: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
  assets: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 7h6l2 2h8v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M4 7V6a2 2 0 0 1 2-2h4l2 3"/></svg>',
  history: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5M12 7v6l4 2"/></svg>',
  guide: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 4h10a4 4 0 0 1 4 4v12H8a3 3 0 0 0-3-3Z"/><path d="M5 4v16M9 8h6M9 12h5"/></svg>',
  settings: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.5-2.4 1a7 7 0 0 0-2-1.2L17.2 3h-4l-.4 2.6a7 7 0 0 0-2.2 0L10.2 3h-4l.7 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.5 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.5 2.4-1a7 7 0 0 0 2 1.2L6.2 21h4l.4-2.6a7 7 0 0 0 2.2 0l.4 2.6h4l-.7-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.5-2-1.5A7 7 0 0 0 19 12Z"/></svg>',
};

const API_SERVICE_DEFINITIONS = {
  'gpt-5.5': {
    name: 'GPT-5.5',
    type: '文本生成',
    defaultModel: 'GPT-5.5',
    defaultRelayId: 'default',
    enabled: true,
    available: true,
    buildRequest: buildOpenAICompatibleRequest,
    parseResponse: parseOpenAICompatibleResponse,
  },
  gemini: { name: 'Gemini', type: '文本/图像生成', defaultModel: 'gemini-pro', enabled: false, available: false },
  kling: { name: '可灵', type: '视频生成', defaultModel: 'kling-v1', enabled: false, available: false },
  nanobanana: { name: 'NanoBanana', type: '图像生成', defaultModel: 'nanobanana-v1', enabled: false, available: false },
  jimeng: { name: '即梦', type: '图像/视频生成', defaultModel: 'jimeng-v1', enabled: false, available: false },
};

const AI_SERVICE_CATALOG = [
  { category: '\u6587\u751F\u6587', services: ['gpt-5.5', 'gemini'] },
  { category: '\u6587\u751F\u56FE', services: ['nanobanana', 'gpt-image2'] },
  { category: '文生视频', services: ['veo-text-video', 'doubao-text-video', 'kling', 'grok-text-video', 'seedance-text-video'] },
  { category: '图生视频', services: ['veo-image-video', 'doubao-image-video', 'kling-image-video', 'grok-image-video', 'seedance-image-video'] },
];

const AI_PROVIDERS = API_SERVICE_DEFINITIONS;
let apiSettings = null;

const DESIGN_NODE_TYPES = [
  { id: 'project-materials', order: 1, phase: '资料', title: '\u9879\u76EE\u8D44\u6599', stage: '\u8D44\u6599', outputAssetType: 'RawMaterialAsset', description: '\u6536\u96C6\u539F\u59CB\u5E73\u9762\u56FE\u3001\u73B0\u573A\u7167\u7247\u3001\u5C3A\u5BF8\u548C\u9879\u76EE\u80CC\u666F\uFF0C\u4F5C\u4E3A\u540E\u7EED AI \u8BBE\u8BA1\u7684\u6E90\u5934\u8D44\u4EA7\u3002' },
  { id: 'layout-recognition', order: 2, phase: '资料', title: '\u6237\u578B/\u7A7A\u95F4\u8BC6\u522B', stage: '\u8BC6\u522B', outputAssetType: 'RecognizedLayoutAsset', description: '\u57FA\u4E8E\u539F\u59CB\u56FE\u548C\u5C3A\u5BF8\u6807\u5B9A\u8BC6\u522B\u5899\u4F53\u3001\u95E8\u7A97\u3001\u6881\u67F1\u548C\u7A7A\u95F4\u8FB9\u754C\u3002' },
  { id: 'requirement-reference-analysis', order: 3, phase: '分析', title: '\u9700\u6C42\u4E0E\u53C2\u8003\u5206\u6790', stage: '\u5206\u6790', outputAssetType: 'RequirementBriefAsset', description: '\u6574\u7406\u6587\u672C\u9700\u6C42\u548C\u53C2\u8003\u56FE\u5143\u7D20\uFF0C\u8F93\u51FA\u53EF\u8FFD\u8E2A\u7684\u8BBE\u8BA1\u7B80\u62A5\u3002' },
  { id: 'design-language', order: 4, phase: '分析', title: '\u9879\u76EE\u8BBE\u8BA1\u8BED\u8A00', stage: '\u7B56\u7565', outputAssetType: 'DesignLanguageAsset', description: '\u5C06\u9700\u6C42\u3001\u53C2\u8003\u3001\u98CE\u683C\u548C\u6750\u6599\u65B9\u5411\u7EDF\u4E00\u6210\u672C\u9879\u76EE\u7684\u8BBE\u8BA1\u8BED\u8A00\u3002' },
  { id: 'ai-plan-assistant', order: 5, phase: '方案', title: 'AI\u5E73\u9762\u52A9\u624B', stage: '\u65B9\u6848', outputAssetType: 'PlanProposalAsset', description: '\u63A5\u6536\u6237\u578B\u7EA6\u675F\u548C\u8BBE\u8BA1\u7B80\u62A5\uFF0C\u751F\u6210\u591A\u4E2A\u53EF\u6BD4\u8F83\u7684\u5E73\u9762\u5E03\u7F6E\u65B9\u6848\u3002' },
  { id: 'space-development', order: 6, phase: '深化', title: '\u7A7A\u95F4\u6DF1\u5316', stage: '\u6DF1\u5316', outputAssetType: 'SpaceDevelopmentAsset', description: '\u5C06\u5E73\u9762\u65B9\u6848\u62C6\u89E3\u4E3A\u72EC\u7ACB\u7A7A\u95F4\uFF0C\u7EF4\u62A4\u767D\u819C\u3001\u5BB6\u5177\u5BF9\u8C61\u548C\u7ACB\u9762\u7EA6\u675F\u3002' },
  { id: 'render-development', order: 7, phase: '深化', title: '\u6548\u679C\u56FE\u6DF1\u5316', stage: '\u8868\u73B0', outputAssetType: 'RenderAsset', description: '\u57FA\u4E8E\u7A7A\u95F4\u767D\u819C\u3001\u5BF9\u8C61\u7ED1\u5B9A\u548C\u53C2\u8003\u56FE\u751F\u6210\u4E00\u81F4\u7684\u6548\u679C\u56FE\u7248\u672C\u3002' },
  { id: 'construction-prep', order: 8, phase: '交付', title: '\u65BD\u5DE5\u56FE\u51C6\u5907', stage: '\u843D\u5730', outputAssetType: 'ConstructionPrepAsset', description: '\u4E3A\u540E\u7EED\u65BD\u5DE5\u56FE\u3001\u6750\u6599\u8868\u548C\u9884\u7B97\u8F93\u51FA\u9884\u7559\u7ED3\u6784\u5316\u8D44\u4EA7\u3002' },
  { id: 'presentation-output', order: 9, phase: '交付', title: '\u6C47\u62A5\u8F93\u51FA', stage: '\u4EA4\u4ED8', outputAssetType: 'PresentationAsset', description: '\u8BFB\u53D6\u524D\u9762\u8282\u70B9\u7684\u56FE\u50CF\u548C\u8BF4\u660E\uFF0C\u81EA\u52A8\u7EC4\u7EC7\u6C47\u62A5 PPT \u8349\u6848\u3002' },
];
const DESIGN_NODE_STATUS = {
  draft: { label: '\u8349\u7A3F', tone: 'neutral' },
  'in-progress': { label: '\u5904\u7406\u4E2D', tone: 'working' },
  generating: { label: '\u751F\u6210\u4E2D', tone: 'working' },
  ready: { label: '\u53EF\u7528', tone: 'success' },
  stale: { label: '\u9700\u66F4\u65B0', tone: 'warning' },
  failed: { label: '\u5931\u8D25', tone: 'danger' },
  locked: { label: '\u5DF2\u9501\u5B9A', tone: 'locked' },
  branched: { label: '\u6709\u5206\u652F', tone: 'branch' },
};

const DESIGN_NODE_PROTOCOL_FIELDS = [
  'nodeId',
  'nodeType',
  'title',
  'position',
  'size',
  'status',
  'locked',
  'version',
  'inputConnections',
  'outputConnections',
  'inputAssets',
  'outputAssets',
  'preview',
  'history',
  'metadata',
];

const DESIGN_NODE_INPUT_RULES = {
  'project-materials': [],
  'layout-recognition': ['project-materials'],
  'requirement-reference-analysis': ['project-materials'],
  'design-language': ['requirement-reference-analysis'],
  'ai-plan-assistant': ['layout-recognition', 'requirement-reference-analysis', 'design-language'],
  'space-development': ['ai-plan-assistant'],
  'render-development': ['space-development', 'design-language'],
  'construction-prep': ['layout-recognition', 'space-development', 'render-development'],
  'presentation-output': ['requirement-reference-analysis', 'ai-plan-assistant', 'render-development'],
};

const DESIGN_NODE_WORK_AREAS = {
  'project-materials': {
    title: '\u9879\u76EE\u8D44\u6599\u5DE5\u4F5C\u533A',
    description: '\u6536\u96C6\u8BBE\u8BA1\u5F00\u59CB\u524D\u7684\u539F\u59CB\u8D44\u6599\uFF0C\u4F5C\u4E3A\u540E\u7EED\u8BC6\u522B\u3001\u5206\u6790\u548C\u751F\u6210\u7684\u6570\u636E\u6E90\u3002',
    items: ['上传原始图纸', '\u8BB0\u5F55\u73B0\u573A\u7167\u7247\u4E0E\u5C3A\u5BF8', '\u6574\u7406\u9879\u76EE\u80CC\u666F\u4E0E\u4EA4\u4ED8\u8981\u6C42'],
  },
  'layout-recognition': {
    title: '\u6237\u578B\u8BC6\u522B\u5DE5\u4F5C\u533A',
    description: '\u5C06\u539F\u59CB\u56FE\u8F6C\u6210\u53EF\u7F16\u8F91\u7684\u7A7A\u95F4\u7EA6\u675F\uFF0C\u5148\u670D\u52A1\u65B9\u6848\u8BBE\u8BA1\u800C\u4E0D\u8FFD\u6C42\u65BD\u5DE5\u7EA7 CAD\u3002',
    items: ['比例校准', '\u8BC6\u522B\u5899\u4F53\u95E8\u7A97', '\u4FEE\u6B63\u6881\u67F1\u5C42\u9AD8', '\u8F93\u51FA\u7A7A\u95F4\u57FA\u7840\u6A21\u578B'],
  },
  'requirement-reference-analysis': {
    title: '\u9700\u6C42\u4E0E\u53C2\u8003\u5DE5\u4F5C\u533A',
    description: '\u628A\u6587\u672C\u9700\u6C42\u548C\u53C2\u8003\u56FE\u8F6C\u6210\u7ED3\u6784\u5316\u8BBE\u8BA1\u7B80\u62A5\uFF0C\u652F\u6301\u7ED1\u5B9A\u5230\u7A7A\u95F4\u6216\u5BF9\u8C61\u3002',
    items: ['\u8F93\u5165\u5BB6\u5EAD\u4E0E\u529F\u80FD\u9700\u6C42', '\u63D0\u53D6\u53C2\u8003\u56FE\u98CE\u683C\u6750\u8D28', '\u7ED1\u5B9A\u53C2\u8003\u5230\u7A7A\u95F4\u6216\u5BF9\u8C61', '\u8F93\u51FA\u8BBE\u8BA1\u7B80\u62A5'],
  },
  'design-language': {
    title: '\u8BBE\u8BA1\u8BED\u8A00\u5DE5\u4F5C\u533A',
    description: '\u7EDF\u4E00\u98CE\u683C\u3001\u6750\u6599\u3001\u8272\u5F69\u548C\u9020\u578B\u539F\u5219\uFF0C\u7528\u6765\u4FDD\u6301\u540E\u7EED\u7A7A\u95F4\u4E00\u81F4\u6027\u3002',
    items: ['\u751F\u6210\u98CE\u683C\u7B56\u7565', '\u5EFA\u7ACB\u6750\u6599\u4E0E\u8272\u5F69\u65B9\u5411', '\u5B9A\u4E49\u786C\u88C5\u9020\u578B\u539F\u5219', '\u56FA\u5316\u9879\u76EE\u4E00\u81F4\u6027\u7EA6\u675F'],
  },
  'ai-plan-assistant': {
    title: 'AI\u5E73\u9762\u65B9\u6848\u5DE5\u4F5C\u533A',
    description: '\u7ED3\u5408\u6237\u578B\u7EA6\u675F\u3001\u9700\u6C42\u7B80\u62A5\u548C\u8BBE\u8BA1\u8BED\u8A00\uFF0C\u751F\u6210\u53EF\u6BD4\u8F83\u7684\u5E73\u9762\u65B9\u6848\u3002',
    items: ['\u751F\u6210\u591A\u4E2A\u5E73\u9762\u65B9\u6848', '\u5BF9\u6BD4\u52A8\u7EBF\u4E0E\u4F18\u7F3A\u70B9', '\u9009\u5B9A\u4E3B\u65B9\u6848', '\u62C6\u89E3\u540E\u7EED\u7A7A\u95F4\u8282\u70B9'],
  },
  'space-development': {
    title: '\u7A7A\u95F4\u6DF1\u5316\u5DE5\u4F5C\u533A',
    description: '\u628A\u4E3B\u5E73\u9762\u65B9\u6848\u62C6\u89E3\u6210\u53EF\u5355\u72EC\u7EF4\u62A4\u7684\u7A7A\u95F4\u3001\u767D\u819C\u3001\u5BB6\u5177\u5BF9\u8C61\u548C\u7ACB\u9762\u7EA6\u675F\u3002',
    items: ['\u5212\u5206\u72EC\u7ACB\u7A7A\u95F4', '\u914D\u7F6E\u8F7B\u91CF\u7A7A\u95F4\u767D\u819C', '\u7EF4\u62A4\u5BB6\u5177\u5BF9\u8C61\u6E05\u5355', '\u751F\u6210\u7ACB\u9762\u7EA6\u675F'],
  },
  'render-development': {
    title: '\u6548\u679C\u56FE\u6DF1\u5316\u5DE5\u4F5C\u533A',
    description: '\u56F4\u7ED5\u7A7A\u95F4\u767D\u819C\u548C\u5BF9\u8C61\u5173\u7CFB\u751F\u6210\u6548\u679C\u56FE\uFF0C\u5E76\u4FDD\u7559\u5C40\u90E8\u4FEE\u6539\u7684\u4E00\u81F4\u6027\u4FE1\u606F\u3002',
    items: ['对象绑定参考', '\u5C40\u90E8\u6846\u9009\u4FEE\u6539', '\u7EF4\u62A4\u6548\u679C\u56FE\u7248\u672C', '\u540C\u6B65\u6750\u8D28\u4E0E\u98CE\u683C\u4E00\u81F4\u6027'],
  },
  'construction-prep': {
    title: '\u65BD\u5DE5\u56FE\u51C6\u5907\u5DE5\u4F5C\u533A',
    description: '\u4ECE\u5DF2\u786E\u8BA4\u7684\u65B9\u6848\u548C\u6548\u679C\u56FE\u4E2D\u6574\u7406\u843D\u5730\u6240\u9700\u7684\u56FE\u7EB8\u3001\u6750\u6599\u548C\u53CD\u9988\u7EBF\u7D22\u3002',
    items: ['\u68B3\u7406\u56FE\u7EB8\u6E05\u5355', '\u63D0\u53D6\u786C\u88C5\u4E0E\u8F6F\u88C5\u4FEE\u6539', '\u51C6\u5907\u6750\u6599\u8868\u4E0E\u9884\u7B97\u5B57\u6BB5', '\u9884\u7559 CAD/BIM \u5BFC\u51FA\u7ED3\u6784'],
  },
  'presentation-output': {
    title: '\u6C47\u62A5\u8F93\u51FA\u5DE5\u4F5C\u533A',
    description: '\u8BFB\u53D6\u4E0A\u6E38\u65B9\u6848\u3001\u6548\u679C\u56FE\u548C\u8BBE\u8BA1\u8BF4\u660E\uFF0C\u7EC4\u7EC7\u53EF\u4E8C\u6B21\u7F16\u8F91\u7684\u6C47\u62A5\u5185\u5BB9\u3002',
    items: ['PPT结构', '\u9009\u62E9\u9875\u9762\u56FE\u50CF\u5F15\u7528', '\u751F\u6210\u8BBE\u8BA1\u8BF4\u660E', '\u5BFC\u51FA\u6C47\u62A5\u8349\u6848'],
  },
};

const DESIGN_NODE_WORK_AREA_ACTIONS = {
  'project-materials': [
    { actionId: 'upload-original-drawing', status: 'pending' },
    { actionId: 'record-site-photos', status: 'todo' },
    { actionId: 'organize-project-brief', status: 'todo' },
  ],
  'layout-recognition': [
    { actionId: 'scale-calibration', status: 'pending' },
    { actionId: 'detect-walls-openings', status: 'todo' },
    { actionId: 'revise-structure-height', status: 'todo' },
    { actionId: 'export-base-space-model', status: 'todo' },
  ],
  'requirement-reference-analysis': [
    { actionId: 'input-requirements', status: 'pending' },
    { actionId: 'extract-reference-style', status: 'todo' },
    { actionId: 'bind-reference-targets', status: 'todo' },
    { actionId: 'output-design-brief', status: 'todo' },
  ],
  'design-language': [
    { actionId: 'generate-style-strategy', status: 'pending' },
    { actionId: 'define-material-color-direction', status: 'todo' },
    { actionId: 'define-hardscape-rules', status: 'todo' },
    { actionId: 'lock-consistency-rules', status: 'todo' },
  ],
  'ai-plan-assistant': [
    { actionId: 'generate-plan-options', status: 'pending' },
    { actionId: 'compare-plan-options', status: 'todo' },
    { actionId: 'select-main-plan', status: 'todo' },
    { actionId: 'split-space-nodes', status: 'todo' },
  ],
  'space-development': [
    { actionId: 'split-independent-spaces', status: 'pending' },
    { actionId: 'configure-lightweight-massing', status: 'todo' },
    { actionId: 'maintain-furniture-objects', status: 'todo' },
    { actionId: 'generate-elevation-constraints', status: 'todo' },
  ],
  'render-development': [
    { actionId: 'bind-object-reference', status: 'pending' },
    { actionId: 'local-selection-edit', status: 'todo' },
    { actionId: 'manage-render-versions', status: 'todo' },
    { actionId: 'sync-material-style-consistency', status: 'todo' },
  ],
  'construction-prep': [
    { actionId: 'organize-drawing-list', status: 'pending' },
    { actionId: 'extract-construction-feedback', status: 'todo' },
    { actionId: 'prepare-material-budget-fields', status: 'todo' },
    { actionId: 'reserve-cad-bim-export', status: 'todo' },
  ],
  'presentation-output': [
    { actionId: 'ppt-structure', status: 'pending' },
    { actionId: 'select-slide-image-references', status: 'todo' },
    { actionId: 'generate-design-narrative', status: 'todo' },
    { actionId: 'export-presentation-draft', status: 'todo' },
  ],
};

const DESIGN_NODE_WORKFLOW_LAYOUT = [
  { nodeType: 'project-materials', column: 0, row: 0 },
  { nodeType: 'layout-recognition', column: 1, row: 0 },
  { nodeType: 'requirement-reference-analysis', column: 1, row: 1 },
  { nodeType: 'design-language', column: 2, row: 1 },
  { nodeType: 'ai-plan-assistant', column: 3, row: 1 },
  { nodeType: 'space-development', column: 4, row: 1 },
  { nodeType: 'render-development', column: 5, row: 1 },
  { nodeType: 'construction-prep', column: 6, row: 0 },
  { nodeType: 'presentation-output', column: 6, row: 2 },
];

const DESIGN_NODE_WORKFLOW_CONNECTIONS = [
  { source: 'project-materials', target: 'layout-recognition', kind: 'system-primary' },
  { source: 'project-materials', target: 'requirement-reference-analysis', kind: 'system-auxiliary' },
  { source: 'requirement-reference-analysis', target: 'design-language', kind: 'system-primary' },
  { source: 'layout-recognition', target: 'ai-plan-assistant', kind: 'system-primary' },
  { source: 'requirement-reference-analysis', target: 'ai-plan-assistant', kind: 'system-auxiliary' },
  { source: 'design-language', target: 'ai-plan-assistant', kind: 'system-auxiliary' },
  { source: 'ai-plan-assistant', target: 'space-development', kind: 'system-primary' },
  { source: 'space-development', target: 'render-development', kind: 'system-primary' },
  { source: 'design-language', target: 'render-development', kind: 'system-auxiliary' },
  { source: 'layout-recognition', target: 'construction-prep', kind: 'system-auxiliary' },
  { source: 'space-development', target: 'construction-prep', kind: 'system-auxiliary' },
  { source: 'render-development', target: 'construction-prep', kind: 'system-primary' },
  { source: 'requirement-reference-analysis', target: 'presentation-output', kind: 'system-auxiliary' },
  { source: 'ai-plan-assistant', target: 'presentation-output', kind: 'system-auxiliary' },
  { source: 'render-development', target: 'presentation-output', kind: 'system-primary' },
];

function createDesignNodeProtocol(data = {}) {
  const protocolData = { ...(data.protocol || {}), ...data };
  const definition = DESIGN_NODE_TYPES.find((item) => item.id === protocolData.nodeType) || DESIGN_NODE_TYPES[0];
  return {
    nodeId: protocolData.nodeId || protocolData.id || createNodeId(),
    nodeType: protocolData.nodeType || definition.id,
    title: protocolData.title || definition.title,
    position: protocolData.position || { x: Number(protocolData.x || 0), y: Number(protocolData.y || 0) },
    size: protocolData.size || { width: Number(protocolData.width || 280), height: Number(protocolData.height || 180) },
    status: protocolData.status || 'draft',
    locked: Boolean(protocolData.locked),
    version: Number(protocolData.version || 1),
    inputConnections: Array.isArray(protocolData.inputConnections) ? protocolData.inputConnections : [],
    outputConnections: Array.isArray(protocolData.outputConnections) ? protocolData.outputConnections : [],
    inputAssets: Array.isArray(protocolData.inputAssets) ? protocolData.inputAssets : [],
    outputAssets: Array.isArray(protocolData.outputAssets) ? protocolData.outputAssets : [],
    preview: protocolData.preview || null,
    history: Array.isArray(protocolData.history) ? protocolData.history : [],
    workAreaTaskStatuses: protocolData.workAreaTaskStatuses || {},
    metadata: protocolData.metadata || {},
  };
}

const state = {
  x: 0,
  y: 0,
  scale: 1,
  isPanning: false,
  isDraggingItem: false,
  panStartX: 0,
  panStartY: 0,
  startX: 0,
  startY: 0,
  itemStartX: 0,
  itemStartY: 0,
  itemPointerStart: { x: 0, y: 0 },
  isResizingItem: false,
  resizedElement: null,
  resizeStart: { x: 0, y: 0, width: 0, height: 0 },
  selectedElement: null,
  selectedElements: new Set(),
  draggedElement: null,
  groupDragStarts: new Map(),
  isBoxSelecting: false,
  boxSelectStarted: false,
  boxSelectStart: { x: 0, y: 0 },
  boxSelectCurrent: { x: 0, y: 0 },
  boxSelectPointerId: null,
  connections: [],
  activeConnection: null,
  hoveredConnectionId: null,
  connectionRaf: null,
  dragDepth: 0,
  lastMiddleClickTime: 0,
  pendingImageImportPoint: null,
  name: '\u672A\u547D\u540D\u753B\u5E03',
  theme: 'dark',
  snapToGrid: false,
  history: [],
  isRestoringHistory: false,
  currentProjectId: null,
  activeProjectMenuId: null,
  pendingCoverProjectId: null,
  canvasContextMenuPoint: { x: 0, y: 0 },
  isBatchEditingProjects: false,
  selectedProjectIds: new Set(),
};

function normalizeCanvasName(name) {
  return String(name || '').trim() || UNTITLED_CANVAS_NAME;
}

function createProjectId() {
  return `canvas-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createEmptySnapshot(name = UNTITLED_CANVAS_NAME) {
  return {
    name: normalizeCanvasName(name),
    theme: state.theme || 'dark',
    viewport: { x: 0, y: 0, scale: 1 },
    snapToGrid: false,
    elements: [],
  };
}

const projectRepository = {
  readProjects() {
    try {
      const saved = localStorage.getItem(PROJECTS_STORAGE_KEY);
      const projects = saved ? JSON.parse(saved) : [];
      return Array.isArray(projects) ? projects : [];
    } catch {
      return [];
    }
  },
  writeProjects(projects) {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  },
  listProjects() {
    return this.readProjects().sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  },
  getProject(id) {
    return this.readProjects().find((project) => project.id === id) || null;
  },
  createProject(name) {
    const now = new Date().toISOString();
    const projectName = normalizeCanvasName(name);
    const project = {
      id: createProjectId(),
      name: projectName,
      cover: '',
      folderId: '',
      createdAt: now,
      updatedAt: now,
      snapshot: createEmptySnapshot(projectName),
    };
    const projects = this.readProjects();
    projects.push(project);
    this.writeProjects(projects);
    return project;
  },
  saveProject(id, snapshot) {
    const projects = this.readProjects();
    const index = projects.findIndex((project) => project.id === id);
    const now = new Date().toISOString();
    const projectName = normalizeCanvasName(snapshot.name);
    if (index === -1) {
      const project = {
        id: id || createProjectId(),
        name: projectName,
        cover: '',
        folderId: '',
        createdAt: now,
        updatedAt: now,
        snapshot: { ...snapshot, name: projectName },
      };
      projects.push(project);
      this.writeProjects(projects);
      return project;
    }
    projects[index] = {
      ...projects[index],
      name: projectName,
      updatedAt: now,
      snapshot: { ...snapshot, name: projectName },
    };
    this.writeProjects(projects);
    return projects[index];
  },
  renameProject(id, name) {
    const projects = this.readProjects();
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) return null;
    const projectName = normalizeCanvasName(name);
    projects[index] = {
      ...projects[index],
      name: projectName,
      updatedAt: new Date().toISOString(),
      snapshot: {
        ...(projects[index].snapshot || createEmptySnapshot(projectName)),
        name: projectName,
      },
    };
    this.writeProjects(projects);
    return projects[index];
  },
  duplicateProject(id) {
    const project = this.getProject(id);
    if (!project) return null;
    const now = new Date().toISOString();
    const copyName = `${normalizeCanvasName(project.name)} 副本`;
    const copy = {
      ...project,
      id: createProjectId(),
      name: copyName,
      createdAt: now,
      updatedAt: now,
      snapshot: {
        ...(project.snapshot || createEmptySnapshot(copyName)),
        name: copyName,
      },
    };
    const projects = this.readProjects();
    projects.push(copy);
    this.writeProjects(projects);
    return copy;
  },
  updateCover(id, dataUrl) {
    const projects = this.readProjects();
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) return null;
    projects[index] = {
      ...projects[index],
      cover: dataUrl,
      updatedAt: new Date().toISOString(),
    };
    this.writeProjects(projects);
    return projects[index];
  },
  deleteProject(id) {
    const projects = this.readProjects();
    this.writeProjects(projects.filter((project) => project.id !== id));
  },
  migrateLegacyWorkflow() {
    if (this.readProjects().length) return;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const data = JSON.parse(saved);
      const name = normalizeCanvasName(data.name);
      const now = data.savedAt || new Date().toISOString();
      const project = {
        id: createProjectId(),
        name,
        cover: '',
        createdAt: now,
        updatedAt: now,
        snapshot: {
          name,
          theme: data.theme === 'light' ? 'light' : 'dark',
          viewport: data.viewport || { x: 0, y: 0, scale: 1 },
          snapToGrid: Boolean(data.snapToGrid),
          elements: data.elements || [],
        },
      };
      this.writeProjects([project]);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  },
};

function setIconButtons() {
  saveButton.innerHTML = icons.save;
  clearButton.innerHTML = icons.trash;
  deleteButton.innerHTML = icons.undo;
  toolbarArrangeButton.innerHTML = icons.arrange;
  toolbarSnapButton.innerHTML = icons.magnet;
  zoomInButton.innerHTML = icons.plus;
  zoomOutButton.innerHTML = icons.minus;
  zoomFitButton.innerHTML = icons.fit;
  addNodeButton.innerHTML = icons.plus;
  assetLibraryButton.innerHTML = icons.assets;
  historyButton.innerHTML = icons.history;
  caseGuideButton.innerHTML = icons.guide;
  apiSettingsButton.innerHTML = icons.settings;
}

function updateTransform() {
  world.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
  setConnectionLayerTransform();
  zoomPercent.textContent = `${Math.round(state.scale * 100)}%`;
  zoomRange.value = String(Math.round(state.scale * 100));
  updateTextFrameEditorPanel();
  updateConnectionDisconnectPosition();
  renderConnections();
}

function screenToCanvas(clientX, clientY) {
  const rect = viewport.getBoundingClientRect();
  return {
    x: (clientX - rect.left - state.x) / state.scale,
    y: (clientY - rect.top - state.y) / state.scale,
  };
}

function zoomAtScreenPoint(clientX, clientY, nextScale) {
  const rect = viewport.getBoundingClientRect();
  const mouseX = clientX - rect.left;
  const mouseY = clientY - rect.top;
  const beforeX = (mouseX - state.x) / state.scale;
  const beforeY = (mouseY - state.y) / state.scale;
  state.scale = Math.max(0.05, Math.min(8, Number(nextScale.toFixed(3))));
  state.x = mouseX - beforeX * state.scale;
  state.y = mouseY - beforeY * state.scale;
  updateTransform();
}

function zoomAroundViewportCenter(delta) {
  const rect = viewport.getBoundingClientRect();
  zoomAtScreenPoint(rect.left + rect.width / 2, rect.top + rect.height / 2, state.scale + delta);
}

function setZoomFromSlider(value) {
  const nextScale = Math.max(0.05, Math.min(8, Number(value) / 100));
  const rect = viewport.getBoundingClientRect();
  zoomAtScreenPoint(rect.left + rect.width / 2, rect.top + rect.height / 2, nextScale);
}

function centerZoomIn() {
  zoomAroundViewportCenter(0.1);
}

function centerZoomOut() {
  zoomAroundViewportCenter(-0.1);
}

function createNodeId() {
  return `node-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createConnectionId() {
  return `conn-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function ensureNodeIdentity(element, data = {}) {
  element.dataset.nodeId = data.id || data.nodeId || element.dataset.nodeId || createNodeId();
  return element.dataset.nodeId;
}

function getNodeById(nodeId) {
  return nodeId ? world.querySelector(`.item[data-node-id="${CSS.escape(nodeId)}"]`) : null;
}

function getConnectionsForInput(nodeId, portIndex) {
  return state.connections.filter((connection) => connection.targetNodeId === nodeId && (portIndex === undefined || Number(connection.targetPortIndex) === Number(portIndex)));
}

function getRequiredInputPortCount(nodeId) {
  const usedIndexes = state.connections
    .filter((connection) => connection.targetNodeId === nodeId)
    .map((connection) => Number(connection.targetPortIndex) || 0);
  const highestUsed = usedIndexes.length ? Math.max(...usedIndexes) : -1;
  return Math.min(MAX_INPUT_PORTS, Math.max(1, highestUsed + 2));
}

function getNextAvailableInputPortIndex(nodeId) {
  const usedIndexes = new Set(
    state.connections
      .filter((connection) => connection.targetNodeId === nodeId)
      .map((connection) => Number(connection.targetPortIndex) || 0)
  );
  for (let index = 0; index < MAX_INPUT_PORTS; index += 1) {
    if (!usedIndexes.has(index)) return index;
  }
  return null;
}

function getNodePortTheme(elementOrType) {
  const type = typeof elementOrType === 'string' ? elementOrType : elementOrType?.dataset?.type;
  return type === 'image' ? NODE_PORT_THEMES.image : NODE_PORT_THEMES.text;
}

function applyNodePortTheme(element) {
  const theme = getNodePortTheme(element);
  element.style.setProperty('--node-port-color', theme.color);
  element.style.setProperty('--node-port-glow', theme.glow);
  const outputPort = element.querySelector(':scope > .node-ports .output-port');
  if (outputPort) {
    outputPort.title = theme.outputTitle;
    outputPort.setAttribute('aria-label', theme.outputTitle);
  }
  element.querySelectorAll(':scope > .node-ports .input-port').forEach((port) => {
    port.title = theme.inputTitle;
    port.setAttribute('aria-label', theme.inputTitle);
  });
}

function getConnectionColor(connection) {
  const sourceElement = getNodeById(connection.sourceNodeId);
  return getNodePortTheme(sourceElement).color;
}

function attachNodePorts(element) {
  if (element.querySelector(':scope > .node-ports')) {
    applyNodePortTheme(element);
    syncNodeInputPorts(element);
    return;
  }
  const theme = getNodePortTheme(element);
  const ports = document.createElement('div');
  ports.className = 'node-ports';
  const inputPorts = document.createElement('div');
  inputPorts.className = 'input-ports';
  const outputPort = document.createElement('span');
  outputPort.className = 'node-port output-port';
  outputPort.dataset.portType = 'output';
  outputPort.title = '输出端口（点击开始连线）';
  outputPort.title = theme.outputTitle;
  outputPort.addEventListener('pointerdown', (event) => startConnectionDrag(event, element, 'output'));
  ports.append(inputPorts, outputPort);
  element.appendChild(ports);
  applyNodePortTheme(element);
  syncNodeInputPorts(element);
}

function syncNodeInputPorts(element) {
  const nodeId = element.dataset.nodeId;
  const inputPorts = element.querySelector(':scope > .node-ports .input-ports');
  if (!nodeId || !inputPorts) return;
  const theme = getNodePortTheme(element);
  const count = 1;
  inputPorts.innerHTML = '';
  const port = document.createElement('span');
  port.className = 'node-port input-port';
  port.dataset.portType = 'input';
  port.dataset.portIndex = 'auto';
  port.title = '\u8F93\u5165\u7AEF\u53E3\uFF08\u53EF\u63A5\u6536\u8FDE\u7EBF\uFF09';
  port.title = theme.inputTitle;
  port.addEventListener('pointerdown', (event) => startConnectionDrag(event, element, 'input', port));
  const connected = getConnectionsForInput(nodeId).length > 0;
  port.classList.toggle('connected', connected);
  port.style.top = '50%';
  inputPorts.appendChild(port);
  applyNodePortTheme(element);
}

function syncAllNodePorts() {
  Array.from(world.children).forEach((element) => {
    if (element.classList.contains('item')) syncNodeInputPorts(element);
  });
}

function scheduleRenderConnections() {
  if (state.connectionRaf) return;
  state.connectionRaf = requestAnimationFrame(() => {
    state.connectionRaf = null;
    renderConnections();
  });
}

function getPortCanvasPoint(element, portType, index = 0) {
  const x = parseFloat(element.style.left) || 0;
  const y = parseFloat(element.style.top) || 0;
  const width = element.offsetWidth;
  const height = element.offsetHeight;
  if (portType === 'output') return { x: x + width, y: y + height / 2 };
  const topRatio = 0.5;
  return { x, y: y + height * topRatio };
}

function buildConnectionPath(source, target) {
  const distance = Math.abs(target.x - source.x);
  const offset = Math.max(80, distance * 0.4);
  return `M ${source.x} ${source.y} C ${source.x + offset} ${source.y}, ${target.x - offset} ${target.y}, ${target.x} ${target.y}`;
}

function getConnectionMidpoint(source, target) {
  return {
    x: (source.x + target.x) / 2,
    y: (source.y + target.y) / 2,
  };
}

function setConnectionLayerTransform() {
  connectionSvgLayer.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
}

function shouldRenderConnection(connection) {
  return connection.kind === 'user-link';
}

function getConnectionClassName(connection) {
  if (connection.kind === 'user-link') return 'connection-path is-user-link';
  if (connection.kind === 'system-auxiliary') return 'connection-path is-auxiliary';
  return 'connection-path is-system-primary';
}

function getConnectionLabel(connection) {
  if (connection.label) return connection.label;
  if (connection.kind === 'user-link') return '\u7528\u6237\u8FDE\u63A5';
  if (connection.kind === 'system-auxiliary') return '\u7CFB\u7EDF\u8F85\u52A9\u4F9D\u8D56';
  return '\u7CFB\u7EDF\u4E3B\u6D41\u7A0B';
}

function renderConnections() {
  setConnectionLayerTransform();
  connectionSvgLayer.innerHTML = '';
  state.connections.filter(shouldRenderConnection).forEach((connection) => {
    const sourceElement = getNodeById(connection.sourceNodeId);
    const targetElement = getNodeById(connection.targetNodeId);
    if (!sourceElement || !targetElement) return;
    const source = getPortCanvasPoint(sourceElement, 'output');
    const target = getPortCanvasPoint(targetElement, 'input', connection.targetPortIndex);
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('class', getConnectionClassName(connection));
    if (state.hoveredConnectionId === connection.id) path.classList.add('is-hovered');
    path.setAttribute('d', buildConnectionPath(source, target));
    path.setAttribute('data-connection-id', connection.id);
    path.setAttribute('data-connection-kind', connection.kind || 'user-link');
    path.setAttribute('aria-label', getConnectionLabel(connection));
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    path.style.setProperty('--connection-color', getConnectionColor(connection));
    const title = document.createElementNS(SVG_NS, 'title');
    title.textContent = getConnectionLabel(connection);
    path.appendChild(title);
    path.addEventListener('pointerenter', () => showConnectionDisconnect(connection.id));
    path.addEventListener('pointerleave', hideConnectionDisconnectSoon);
    connectionSvgLayer.appendChild(path);
  });
  if (state.activeConnection) {
    const sourceElement = getNodeById(state.activeConnection.sourceNodeId);
    if (sourceElement) {
      const source = state.activeConnection.sourcePortType === 'input'
        ? getPortCanvasPoint(sourceElement, 'input', state.activeConnection.targetInputPortIndex)
        : getPortCanvasPoint(sourceElement, 'output');
      const target = state.activeConnection.currentPoint;
      const preview = document.createElementNS(SVG_NS, 'path');
      preview.setAttribute('class', 'connection-path is-preview');
      preview.setAttribute('d', buildConnectionPath(source, target));
      preview.setAttribute('vector-effect', 'non-scaling-stroke');
      preview.setAttribute('stroke-dasharray', '8 8');
      preview.style.setProperty('--connection-color', getNodePortTheme(sourceElement).color);
      connectionSvgLayer.appendChild(preview);
    }
  }
}

function showConnectionDisconnect(connectionId) {
  const connection = state.connections.find((item) => item.id === connectionId);
  if (!connection) return;
  state.hoveredConnectionId = connectionId;
  connectionDisconnectButton.dataset.connectionId = connectionId;
  updateConnectionDisconnectPosition();
  connectionDisconnectButton.classList.add('show');
  renderConnections();
}

function updateConnectionDisconnectPosition() {
  const connectionId = connectionDisconnectButton.dataset.connectionId || state.hoveredConnectionId;
  if (!connectionId) return;
  const connection = state.connections.find((item) => item.id === connectionId);
  if (!connection) {
    hideConnectionDisconnect();
    return;
  }
  const sourceElement = getNodeById(connection.sourceNodeId);
  const targetElement = getNodeById(connection.targetNodeId);
  if (!sourceElement || !targetElement) return;
  const source = getPortCanvasPoint(sourceElement, 'output');
  const target = getPortCanvasPoint(targetElement, 'input', connection.targetPortIndex);
  const midpoint = getConnectionMidpoint(source, target);
  connectionDisconnectButton.style.left = `${state.x + midpoint.x * state.scale}px`;
  connectionDisconnectButton.style.top = `${state.y + midpoint.y * state.scale}px`;
}

function hideConnectionDisconnect() {
  state.hoveredConnectionId = null;
  delete connectionDisconnectButton.dataset.connectionId;
  connectionDisconnectButton.classList.remove('show');
  renderConnections();
}

function hideConnectionDisconnectSoon() {
  window.setTimeout(() => {
    if (connectionDisconnectButton.matches(':hover')) return;
    hideConnectionDisconnect();
  }, 120);
}

function createConnection(sourceNodeId, targetNodeId, targetPortIndex, options = {}) {
  if (!sourceNodeId || !targetNodeId || sourceNodeId === targetNodeId) return null;
  const occupied = state.connections.some((connection) => connection.targetNodeId === targetNodeId && Number(connection.targetPortIndex) === Number(targetPortIndex));
  if (occupied) return null;
  const connection = {
    id: createConnectionId(),
    sourceNodeId,
    sourcePort: 'output',
    targetNodeId,
    targetPortIndex: Number(targetPortIndex) || 0,
    kind: options.kind || 'user-link',
    label: options.label || '',
    note: options.note || '',
  };
  state.connections.push(connection);
  syncAllNodePorts();
  renderConnections();
  updateAllDesignNodeCardHints();
  updateOpenDesignNodeDetailPanel();
  return connection;
}

function deleteConnection(connectionId) {
  state.connections = state.connections.filter((connection) => connection.id !== connectionId);
  state.hoveredConnectionId = null;
  connectionDisconnectButton.classList.remove('show');
  syncAllNodePorts();
  renderConnections();
  updateAllDesignNodeCardHints();
  updateOpenDesignNodeDetailPanel();
}

function deleteConnectionsForNode(nodeId) {
  if (!nodeId) return;
  state.connections = state.connections.filter((connection) => connection.sourceNodeId !== nodeId && connection.targetNodeId !== nodeId);
  syncAllNodePorts();
  renderConnections();
  updateAllDesignNodeCardHints();
  updateOpenDesignNodeDetailPanel();
}

function findInputPortFromPoint(clientX, clientY) {
  const element = document.elementFromPoint(clientX, clientY);
  return element?.closest?.('.node-port.input-port') || null;
}

function findOutputPortFromPoint(clientX, clientY) {
  const element = document.elementFromPoint(clientX, clientY);
  return element?.closest?.('.node-port.output-port') || null;
}

function clearConnectionTargets() {
  viewport.querySelectorAll('.node-port.is-target').forEach((port) => port.classList.remove('is-target'));
}

function showConnectionMissToast() {
  showToast('\u8BF7\u62D6\u5230\u53E6\u4E00\u4E2A\u8282\u70B9\u7684\u5DE6\u4FA7\u7AEF\u53E3');
}

function startConnectionDrag(event, sourceElement, portType = 'output', sourcePort = null) {
  if (event.button !== 0) return;
  event.preventDefault();
  event.stopPropagation();
  if (portType === 'input' && sourcePort?.classList.contains('connected')) return;
  pushHistory();
  let targetPort = sourcePort;
  state.activeConnection = {
    sourceNodeId: sourceElement.dataset.nodeId,
    sourcePortType: portType,
    targetInputPortIndex: portType === 'input' ? targetPort.dataset.portIndex : null,
    currentPoint: screenToCanvas(event.clientX, event.clientY),
    pointerId: event.pointerId,
  };
  viewport.classList.add('is-connecting');
  event.currentTarget.setPointerCapture(event.pointerId);
  renderConnections();
}

function updateConnectionDrag(event) {
  if (!state.activeConnection) return;
  state.activeConnection.currentPoint = screenToCanvas(event.clientX, event.clientY);
  clearConnectionTargets();
  if (state.activeConnection.sourcePortType === 'input') {
    const targetPort = findOutputPortFromPoint(event.clientX, event.clientY);
    const targetNode = targetPort?.closest('.item');
    if (targetPort && targetNode?.dataset.nodeId !== state.activeConnection.sourceNodeId) {
      targetPort.classList.add('is-target');
    }
  } else {
    const targetPort = findInputPortFromPoint(event.clientX, event.clientY);
    const targetNode = targetPort?.closest('.item');
    if (targetPort && targetNode?.dataset.nodeId !== state.activeConnection.sourceNodeId && !targetPort.classList.contains('connected')) {
      targetPort.classList.add('is-target');
    }
  }
  scheduleRenderConnections();
}

function finishConnectionDrag(event) {
  if (!state.activeConnection) return;
  if (state.activeConnection.sourcePortType === 'input') {
    const targetPort = findOutputPortFromPoint(event.clientX, event.clientY);
    const targetNode = targetPort?.closest('.item');
    if (targetPort && targetNode && targetNode.dataset.nodeId !== state.activeConnection.sourceNodeId) {
      const targetPortIndex = getNextAvailableInputPortIndex(state.activeConnection.sourceNodeId);
      if (targetPortIndex === null) {
        showConnectionMissToast();
      } else {
        createConnection(targetNode.dataset.nodeId, state.activeConnection.sourceNodeId, targetPortIndex);
      }
    } else {
      showConnectionMissToast();
      renderConnections();
    }
  } else {
    const targetPort = findInputPortFromPoint(event.clientX, event.clientY);
    const targetNode = targetPort?.closest('.item');
    if (targetPort && targetNode && targetNode.dataset.nodeId !== state.activeConnection.sourceNodeId) {
      const targetPortIndex = getNextAvailableInputPortIndex(targetNode.dataset.nodeId);
      if (targetPortIndex === null) {
        showConnectionMissToast();
      } else {
        createConnection(state.activeConnection.sourceNodeId, targetNode.dataset.nodeId, targetPortIndex);
      }
    } else {
      showConnectionMissToast();
      renderConnections();
    }
  }
  cancelConnectionDrag();
}

function cancelConnectionDrag() {
  state.activeConnection = null;
  clearConnectionTargets();
  viewport.classList.remove('is-connecting');
  renderConnections();
}

function serializeConnections() {
  const nodeIds = new Set(Array.from(world.children).map((element) => element.dataset.nodeId).filter(Boolean));
  return state.connections.filter((connection) => nodeIds.has(connection.sourceNodeId) && nodeIds.has(connection.targetNodeId)).map((connection) => ({ ...connection }));
}

function restoreConnections(connections = []) {
  const nodeIds = new Set(Array.from(world.children).map((element) => element.dataset.nodeId).filter(Boolean));
  state.connections = connections
    .filter((connection) => nodeIds.has(connection.sourceNodeId) && nodeIds.has(connection.targetNodeId))
    .map((connection) => ({
      id: connection.id || createConnectionId(),
      sourceNodeId: connection.sourceNodeId,
      sourcePort: 'output',
      targetNodeId: connection.targetNodeId,
      targetPortIndex: Math.min(MAX_INPUT_PORTS - 1, Math.max(0, Number(connection.targetPortIndex) || 0)),
      kind: connection.kind || connection.visibility || 'user-link',
      label: connection.label || '',
      note: connection.note || '',
    }));
  syncAllNodePorts();
  renderConnections();
  updateAllDesignNodeCardHints();
}

function getNodeTextForInput(element) {
  if (!element) return '';
  if (element.dataset.type === 'text-frame') return element.dataset.text || element.querySelector('.text-frame-output')?.textContent || '';
  if (element.dataset.type === 'text') return element.dataset.text || element.querySelector('.text-content')?.textContent || '';
  return '';
}

function collectUpstreamInputs(frame) {
  const nodeId = frame?.dataset?.nodeId;
  if (!nodeId) return [];
  return state.connections
    .filter((connection) => connection.targetNodeId === nodeId)
    .sort((a, b) => Number(a.targetPortIndex) - Number(b.targetPortIndex))
    .map((connection) => {
      const source = getNodeById(connection.sourceNodeId);
      if (!source) return null;
      if (source.dataset.type === 'image') {
        return {
          type: 'image',
          src: source.dataset.src || '',
          content: source.dataset.src || '',
          width: Number(source.dataset.originalWidth || source.offsetWidth || 0),
          height: Number(source.dataset.originalHeight || source.offsetHeight || 0),
          nodeId: source.dataset.nodeId,
        };
      }
      return { type: 'text', content: getNodeTextForInput(source), nodeId: source.dataset.nodeId };
    })
    .filter(Boolean);
}

function buildPromptWithUpstreamInputs(prompt, inputs) {
  if (!inputs.length) return prompt;
  const textInputs = inputs
    .filter((input) => input.type === 'text' && input.content.trim())
    .map((input, index) => `\u4E0A\u6E38\u6587\u672C ${index + 1}\uFF08${input.nodeId}\uFF09\uFF1A\n${input.content.trim()}`);
  const imageInputs = inputs.filter((input) => input.type === 'image');
  const imageNotice = imageInputs.length ? [`\u5DF2\u8FDE\u63A5 ${imageInputs.length} \u4E2A\u56FE\u7247\u8F93\u5165\uFF0C\u5F53\u524D\u7248\u672C\u6682\u672A\u542F\u7528\u591A\u6A21\u6001\u89E3\u6790\u3002`] : [];
  return [`用户提示词：\n${prompt}`, ...textInputs, ...imageNotice].join('\n\n');
}

function setSelected(element) {
  setSelectedElements(element ? [element] : []);
}

function isTextFrameSelected() {
  return state.selectedElements.size === 1 && state.selectedElement && state.selectedElement.dataset.type === 'text-frame';
}

function getActiveTextFrameForGeneration() {
  if (isTextFrameSelected()) return state.selectedElement;
  return document.querySelector('.text-frame-item.selected, .text-frame-item.is-selected');
}

function hideTextFrameEditorPanel() {
  if (!textFrameEditorPanel) return;
  textFrameEditorPanel.classList.remove('show');
  textFrameEditorPanel.setAttribute('aria-hidden', 'true');
}

function updateTextFrameEditorPanel() {
  if (!textFrameEditorPanel || !isTextFrameSelected()) {
    hideTextFrameEditorPanel();
    return;
  }
  const rect = state.selectedElement.getBoundingClientRect();
  const panelWidth = Math.min(640, window.innerWidth - 32);
  const panelHeight = textFrameEditorPanel.offsetHeight || 150;
  const gap = 14;
  const left = Math.min(Math.max(16, rect.left + rect.width / 2 - panelWidth / 2), Math.max(16, window.innerWidth - panelWidth - 16));
  const preferredTop = rect.bottom + gap;
  const top = preferredTop + panelHeight + 16 <= window.innerHeight
    ? preferredTop
    : Math.max(16, rect.top - panelHeight - gap);
  textFrameEditorPanel.style.width = `${panelWidth}px`;
  textFrameEditorPanel.style.left = `${left}px`;
  textFrameEditorPanel.style.top = `${top}px`;
  textFrameEditorPanel.classList.add('show');
  textFrameEditorPanel.setAttribute('aria-hidden', 'false');
}

function setSelectedElements(elements) {
  state.selectedElements.forEach((element) => element.classList.remove('selected', 'is-selected'));
  state.selectedElements = new Set(elements.filter(Boolean));
  state.selectedElement = state.selectedElements.values().next().value || null;
  state.selectedElements.forEach((element) => element.classList.add('selected', 'is-selected'));

  if (state.selectedElements.size === 1) {
    statusText.textContent = `\u5DF2\u9009\u4E2D ${state.selectedElement.dataset.name || '\u56FE\u7247\u5143\u7D20'}`;
  } else if (state.selectedElements.size > 1) {
    statusText.textContent = `已选中 ${state.selectedElements.size} 个元素`;
  } else {
    statusText.textContent = world.children.length ? `\u753B\u5E03\u4E2D\u6709 ${world.children.length} \u4E2A\u5143\u7D20` : '\u51C6\u5907\u5C31\u7EEA\uFF1A\u5F53\u524D\u6CA1\u6709\u5143\u7D20';
  }
  updateTextFrameEditorPanel();
}

function clearSelection() {
  setSelectedElements([]);
}

function deleteSelected() {
  if (!state.selectedElements.size) return;
  const count = state.selectedElements.size;
  pushHistory();
  state.selectedElements.forEach((element) => {
    deleteConnectionsForNode(element.dataset.nodeId);
    element.remove();
  });
  state.selectedElements = new Set();
  state.selectedElement = null;
  updateEmptyState();
  updateDesignWorkflowEmptyStarter();
  clearSelection();
  showToast(count > 1 ? `\u5DF2\u5220\u9664 ${count} \u4E2A\u5143\u7D20` : '\u5DF2\u5220\u9664');
}

function updateEmptyState() {
  empty.style.display = 'none';
}

function updateDesignWorkflowEmptyStarter() {
  const shouldShow = world.querySelectorAll('.design-node-item').length === 0 && !homeScreen.classList.contains('show');
  designWorkflowEmptyStarter.classList.toggle('show', shouldShow);
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2000);
}

function showConfirm({ title = '确认操作', message, confirmText = '确认', cancelText = '取消' }) {
  return new Promise((resolve) => {
    dialogTitle.textContent = title;
    dialogMessage.textContent = message;
    dialogConfirm.textContent = confirmText;
    dialogCancel.textContent = cancelText;
    dialogBackdrop.classList.add('show');
    dialogBackdrop.setAttribute('aria-hidden', 'false');

    const finish = (value) => {
      dialogBackdrop.classList.remove('show');
      dialogBackdrop.setAttribute('aria-hidden', 'true');
      dialogConfirm.removeEventListener('click', onConfirm);
      dialogCancel.removeEventListener('click', onCancel);
      dialogBackdrop.removeEventListener('pointerdown', onBackdrop);
      resolve(value);
    };
    const onConfirm = () => finish(true);
    const onCancel = () => finish(false);
    const onBackdrop = (event) => {
      if (event.target === dialogBackdrop) finish(false);
    };

    dialogConfirm.addEventListener('click', onConfirm);
    dialogCancel.addEventListener('click', onCancel);
    dialogBackdrop.addEventListener('pointerdown', onBackdrop);
  });
}

function showPrompt({ title = '输入内容', message, defaultValue = '', confirmText = '确认', cancelText = '取消' }) {
  return new Promise((resolve) => {
    dialogTitle.textContent = title;
    dialogMessage.innerHTML = '';
    const label = document.createElement('label');
    label.style.display = 'grid';
    label.style.gap = '8px';
    label.textContent = message;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = defaultValue;
    input.style.width = '100%';
    input.style.height = '36px';
    input.style.border = '1px solid var(--line)';
    input.style.borderRadius = '8px';
    input.style.background = 'var(--canvas)';
    input.style.color = 'var(--text)';
    input.style.padding = '0 10px';
    label.appendChild(input);
    dialogMessage.appendChild(label);
    dialogConfirm.textContent = confirmText;
    dialogCancel.textContent = cancelText;
    dialogBackdrop.classList.add('show');
    dialogBackdrop.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => {
      input.focus();
      input.select();
    }, 0);

    const finish = (value) => {
      dialogBackdrop.classList.remove('show');
      dialogBackdrop.setAttribute('aria-hidden', 'true');
      dialogConfirm.removeEventListener('click', onConfirm);
      dialogCancel.removeEventListener('click', onCancel);
      dialogBackdrop.removeEventListener('pointerdown', onBackdrop);
      input.removeEventListener('keydown', onKeydown);
      dialogMessage.textContent = '';
      resolve(value);
    };
    const onConfirm = () => finish(input.value);
    const onCancel = () => finish(null);
    const onBackdrop = (event) => {
      if (event.target === dialogBackdrop) finish(null);
    };
    const onKeydown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        finish(input.value);
      }
      if (event.key === 'Escape') finish(null);
    };

    dialogConfirm.addEventListener('click', onConfirm);
    dialogCancel.addEventListener('click', onCancel);
    dialogBackdrop.addEventListener('pointerdown', onBackdrop);
    input.addEventListener('keydown', onKeydown);
  });
}

function formatProjectTime(value) {
  if (!value) return '尚未保存';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '尚未保存';
  return `\u6700\u8FD1\u4FDD\u5B58 ${date.toLocaleString('zh-CN', { hour12: false })}`;
}

function hideProjectMenu() {
  projectMenu.classList.remove('show');
  state.activeProjectMenuId = null;
}

function showProjectMenu(projectId, anchor) {
  state.activeProjectMenuId = projectId;
  const rect = anchor.getBoundingClientRect();
  projectMenu.style.left = `${Math.min(rect.left, window.innerWidth - 160)}px`;
  projectMenu.style.top = `${rect.bottom + 6}px`;
  projectMenu.classList.add('show');
}

function createProjectCardElement(project, { batchMode = false } = {}) {
  const card = document.createElement('article');
  card.className = 'project-card';
  card.tabIndex = 0;
  card.dataset.projectId = project.id;

  const cover = document.createElement('div');
  cover.className = 'project-cover';
  if (project.cover) {
    const image = document.createElement('img');
    image.src = project.cover;
    image.alt = normalizeCanvasName(project.name);
    cover.appendChild(image);
  }

  if (batchMode) {
    const checkbox = document.createElement('input');
    checkbox.className = 'batch-select-checkbox';
    checkbox.type = 'checkbox';
    checkbox.checked = state.selectedProjectIds.has(project.id);
    checkbox.setAttribute('aria-label', `选择${normalizeCanvasName(project.name)}`);
    cover.appendChild(checkbox);
    if (checkbox.checked) card.classList.add('batch-selected');
    checkbox.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleProjectSelection(project.id);
    });
  } else {
    const menuButton = document.createElement('button');
    menuButton.className = 'project-card-menu-button';
    menuButton.type = 'button';
    menuButton.setAttribute('aria-label', '打开画布项目菜单');
    menuButton.textContent = '...';
    cover.appendChild(menuButton);
    menuButton.addEventListener('click', (event) => {
      event.stopPropagation();
      showProjectMenu(project.id, menuButton);
    });
  }

  const name = document.createElement('div');
  name.className = 'project-name';
  name.contentEditable = 'false';
  name.spellcheck = false;
  name.textContent = normalizeCanvasName(project.name);

  const time = document.createElement('div');
  time.className = 'project-time';
  time.textContent = formatProjectTime(project.updatedAt);

  card.append(cover, name, time);
  card.addEventListener('click', (event) => {
    if (event.target === name) return;
    if (batchMode) {
      toggleProjectSelection(project.id);
      return;
    }
    openProject(project.id);
  });
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    if (batchMode) {
      toggleProjectSelection(project.id);
      return;
    }
    openProject(project.id);
  });
  name.addEventListener('click', (event) => {
    event.stopPropagation();
    if (batchMode) return;
    name.contentEditable = 'true';
    name.focus();
    document.getSelection().selectAllChildren(name);
  });
  name.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      name.blur();
    }
  });
  name.addEventListener('blur', () => {
    if (batchMode) return;
    const renamed = projectRepository.renameProject(project.id, name.textContent);
    if (renamed && renamed.id === state.currentProjectId) {
      state.name = renamed.name;
      canvasName.textContent = renamed.name;
    }
    renderProjects();
  });
  return card;
}

function createStartProjectCard() {
  const createProjectCard = document.createElement('article');
  createProjectCard.className = 'project-card project-create-card';
  createProjectCard.tabIndex = 0;
  createProjectCard.setAttribute('role', 'button');
  createProjectCard.setAttribute('aria-label', '\u5F00\u59CB\u521B\u4F5C');
  createProjectCard.innerHTML = '<span class="project-create-icon">+</span><strong>&#x5F00;&#x59CB;&#x521B;&#x4F5C;</strong><span>&#x521B;&#x5EFA;&#x65B0;&#x7684;&#x7A7A;&#x767D;&#x753B;&#x5E03;</span>'; 
  createProjectCard.addEventListener('click', createNewCanvas);
  createProjectCard.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') createNewCanvas();
  });
  return createProjectCard;
}

function updateBatchEditControls() {
  batchEditButton.hidden = state.isBatchEditingProjects;
  batchDeleteButton.hidden = !state.isBatchEditingProjects;
  cancelBatchEditButton.hidden = !state.isBatchEditingProjects;
  batchDeleteButton.disabled = state.selectedProjectIds.size === 0;
  batchDeleteButton.textContent = state.selectedProjectIds.size
    ? `删除选中 (${state.selectedProjectIds.size})`
    : '删除选中';
}

function toggleProjectSelection(projectId) {
  if (state.selectedProjectIds.has(projectId)) {
    state.selectedProjectIds.delete(projectId);
  } else {
    state.selectedProjectIds.add(projectId);
  }
  renderProjects();
}

function toggleBatchEditMode() {
  state.isBatchEditingProjects = true;
  state.selectedProjectIds.clear();
  renderProjects();
}

function cancelBatchEditMode() {
  state.isBatchEditingProjects = false;
  state.selectedProjectIds.clear();
  renderProjects();
}

async function deleteSelectedProjects() {
  if (!state.selectedProjectIds.size) {
    showToast('请选择要删除的项目');
    return;
  }
  const selectedIds = Array.from(state.selectedProjectIds);
  const confirmed = await showConfirm({
    title: '批量删除',
    message: `\u786E\u5B9A\u5220\u9664\u9009\u4E2D ${selectedIds.length} \u4E2A\u9879\u76EE\u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002`,
    confirmText: '删除',
    cancelText: '取消',
  });
  if (!confirmed) return;
  selectedIds.forEach((projectId) => projectRepository.deleteProject(projectId));
  if (selectedIds.includes(state.currentProjectId)) {
    state.currentProjectId = null;
    resetCanvasForNewProject();
  }
  state.isBatchEditingProjects = false;
  state.selectedProjectIds.clear();
  renderProjects();
  showToast('已删除选中项目');
}
function renderProjectCards(targetGrid, projects, { includeCreateCard = false, emptyText = '\u8FD8\u6CA1\u6709\u4FDD\u5B58\u597D\u7684\u753B\u5E03\u6587\u4EF6', batchMode = false } = {}) {
  targetGrid.innerHTML = '';
  if (includeCreateCard) targetGrid.appendChild(createStartProjectCard());
  if (!projects.length) {
    const emptyState = document.createElement('div');
    emptyState.className = 'project-empty';
    emptyState.textContent = emptyText;
    targetGrid.appendChild(emptyState);
    return;
  }
  projects.forEach((project) => targetGrid.appendChild(createProjectCardElement(project, { batchMode })));
}

function getFilteredProjects() {
  const query = projectSearchInput.value.trim().toLowerCase();
  return projectRepository
    .listProjects()
    .filter((project) => normalizeCanvasName(project.name).toLowerCase().includes(query));
}

function renderProjects() {
  const query = projectSearchInput.value.trim();
  const allProjects = getFilteredProjects();
  const recentProjects = query ? allProjects : allProjects.slice(0, MORE_PROJECTS_LIMIT);
  renderProjectCards(projectsGrid, recentProjects, {
    includeCreateCard: true,
    emptyText: query ? '\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u753B\u5E03' : '\u8FD8\u6CA1\u6709\u4FDD\u5B58\u597D\u7684\u753B\u5E03\u6587\u4EF6',
  });
  renderProjectCards(allProjectsGrid, allProjects, {
    includeCreateCard: false,
    emptyText: query ? '\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u753B\u5E03' : '\u8FD8\u6CA1\u6709\u9879\u76EE\u6587\u4EF6',
    batchMode: state.isBatchEditingProjects,
  });
  updateBatchEditControls();
}

function handleProjectSearch() {
  renderProjects();
}

function showAllProjectsPage() {
  state.isBatchEditingProjects = false;
  state.selectedProjectIds.clear();
  renderProjects();
  allProjectsPage.classList.add('show');
  allProjectsPage.setAttribute('aria-hidden', 'false');
  projectSearchInput.closest('.home-hero').style.display = 'none';
  document.querySelector('.project-section').style.display = 'none';
}

function hideAllProjectsPage() {
  state.isBatchEditingProjects = false;
  state.selectedProjectIds.clear();
  allProjectsPage.classList.remove('show');
  allProjectsPage.setAttribute('aria-hidden', 'true');
  projectSearchInput.closest('.home-hero').style.display = '';
  document.querySelector('.project-section').style.display = '';
  renderProjects();
}

function resetCanvasForNewProject(name = UNTITLED_CANVAS_NAME) {
  state.name = normalizeCanvasName(name);
  state.theme = 'dark';
  state.x = 0;
  state.y = 0;
  state.scale = 1;
  state.snapToGrid = false;
  state.history = [];
  canvasName.textContent = state.name;
  world.innerHTML = '';
  state.connections = [];
  connectionSvgLayer.innerHTML = '';
  setSelected(null);
  applyTheme();
  setSnapToGrid(false, false);
  updateTransform();
  updateEmptyState();
}

function openProject(projectId) {
  const project = projectRepository.getProject(projectId);
  if (!project) {
    showToast('\u753B\u5E03\u4E0D\u5B58\u5728');
    renderProjects();
    return;
  }
  state.currentProjectId = project.id;
  applyCanvasSnapshot(project.snapshot || createEmptySnapshot(project.name));
  state.name = normalizeCanvasName(project.name);
  canvasName.textContent = state.name;
  hideProjectMenu();
  hideHomePage();
  showToast('\u5DF2\u6253\u5F00\u753B\u5E03');
}

async function createNewCanvas() {
  const name = await showPrompt({
    title: '\u65B0\u5EFA\u753B\u5E03',
    message: '\u8BF7\u8F93\u5165\u753B\u5E03\u540D\u79F0',
    defaultValue: UNTITLED_CANVAS_NAME,
    confirmText: '\u521B\u5EFA',
  });
  if (name === null) return;
  const project = projectRepository.createProject(name);
  state.currentProjectId = project.id;
  resetCanvasForNewProject(project.name);
  renderProjects();
  hideHomePage();
  showToast('\u5DF2\u65B0\u5EFA\u753B\u5E03');
}

async function renameProjectFromHome() {
  const project = projectRepository.getProject(state.activeProjectMenuId);
  hideProjectMenu();
  if (!project) return;
  const name = await showPrompt({
    title: '\u91CD\u547D\u540D\u753B\u5E03',
    message: '\u8BF7\u8F93\u5165\u65B0\u7684\u753B\u5E03\u540D\u79F0',
    defaultValue: normalizeCanvasName(project.name),
    confirmText: '保存',
  });
  if (name === null) return;
  const renamed = projectRepository.renameProject(project.id, name);
  if (renamed && renamed.id === state.currentProjectId) {
    state.name = renamed.name;
    canvasName.textContent = renamed.name;
  }
  renderProjects();
  showToast('已重命名');
}

function changeProjectCover() {
  state.pendingCoverProjectId = state.activeProjectMenuId;
  hideProjectMenu();
  coverUploadInput.value = '';
  coverUploadInput.click();
}

function duplicateProjectFromHome() {
  const copy = projectRepository.duplicateProject(state.activeProjectMenuId);
  hideProjectMenu();
  if (!copy) return;
  renderProjects();
  showToast('\u5DF2\u521B\u5EFA\u526F\u672C');
}

async function deleteProjectFromHome() {
  const projectId = state.activeProjectMenuId;
  hideProjectMenu();
  if (!projectId) return;
  const ok = await showConfirm({
    title: '删除画布',
    message: '\u786E\u5B9A\u5220\u9664\u8BE5\u753B\u5E03\u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002',
    confirmText: '删除',
  });
  if (!ok) return;
  projectRepository.deleteProject(projectId);
  if (state.currentProjectId === projectId) {
    state.currentProjectId = null;
    resetCanvasForNewProject();
  }
  renderProjects();
  showToast('\u753B\u5E03\u5DF2\u5220\u9664');
}

function applyTheme() {
  document.body.classList.toggle('dark', state.theme === 'dark');
  themeButton.innerHTML = state.theme === 'dark' ? icons.sun : icons.moon;
  themeButton.setAttribute('aria-label', state.theme === 'dark' ? '\u5207\u6362\u4E3A\u6D45\u8272\u6A21\u5F0F' : '\u5207\u6362\u4E3A\u6DF1\u8272\u6A21\u5F0F');
  themeButton.setAttribute('title', state.theme === 'dark' ? '\u5207\u6362\u4E3A\u6D45\u8272\u6A21\u5F0F' : '\u5207\u6362\u4E3A\u6DF1\u8272\u6A21\u5F0F');
}

function setSnapToGrid(enabled, shouldToast = true) {
  state.snapToGrid = enabled;
  toolbarSnapButton.setAttribute('aria-pressed', String(state.snapToGrid));
  toolbarSnapButton.classList.toggle('active', state.snapToGrid);
  if (shouldToast) showToast(state.snapToGrid ? '\u7F51\u683C\u5438\u9644\u5DF2\u5F00\u542F' : '\u7F51\u683C\u5438\u9644\u5DF2\u5173\u95ED');
}

function snapValue(value) {
  return state.snapToGrid ? Math.round(value / GRID_SIZE) * GRID_SIZE : value;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getAdaptiveTextFrameSize() {
  return {
    width: TEXT_FRAME_CARD_WIDTH,
    height: TEXT_FRAME_CARD_HEIGHT,
  };
}

function clampTextFramePositionToViewport(x, y, width, height) {
  const topLeft = screenToCanvas(0, 0);
  const bottomRight = screenToCanvas(viewport.clientWidth, viewport.clientHeight);
  return {
    x: clamp(x, topLeft.x, Math.max(topLeft.x, bottomRight.x - width)),
    y: clamp(y, topLeft.y, Math.max(topLeft.y, bottomRight.y - height)),
  };
}

function getScaledImageNodeSize(data = {}, image = {}) {
  if (data.width && data.height) {
    return { width: Number(data.width), height: Number(data.height) };
  }
  const sourceWidth = Number(data.originalWidth || image.naturalWidth || IMAGE_NODE_MAX_WIDTH);
  const sourceHeight = Number(data.originalHeight || image.naturalHeight || IMAGE_NODE_MAX_HEIGHT);
  const scale = Math.min(1, IMAGE_NODE_MAX_WIDTH / sourceWidth, IMAGE_NODE_MAX_HEIGHT / sourceHeight);
  return {
    width: Math.round(sourceWidth * scale),
    height: Math.round(sourceHeight * scale),
  };
}

function getTextNodeSize(data = {}) {
  return {
    width: Number(data.width) || TEXT_NODE_WIDTH,
    height: Number(data.height) || TEXT_NODE_MIN_HEIGHT,
  };
}

function adjustTextNodeHeight(element) {
  if (!element || element.dataset.type !== 'text') return;
  const content = element.querySelector('.text-content');
  if (!content) return;
  const nextHeight = Math.min(TEXT_NODE_MAX_HEIGHT, Math.max(TEXT_NODE_MIN_HEIGHT, content.scrollHeight));
  element.style.height = `${nextHeight}px`;
  content.style.overflowY = content.scrollHeight > nextHeight ? 'auto' : 'hidden';
  syncNodeInputPorts(element);
  scheduleRenderConnections();
}

function setItemPosition(element, x, y) {
  element.style.left = `${snapValue(x)}px`;
  element.style.top = `${snapValue(y)}px`;
  if (element === state.selectedElement) updateTextFrameEditorPanel();
  scheduleRenderConnections();
}

function addSelectionHandles(element) {
  ['nw', 'ne', 'sw', 'se'].forEach((position) => {
    const handle = document.createElement('span');
    handle.className = `selection-handle ${position}`;
    element.appendChild(handle);
  });
}

function attachItemEvents(element) {
  element.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    if (event.target.closest('.resize-handle')) return;
    event.stopPropagation();
    hideLogoMenu();
    hideContextMenu();
    hideCanvasContextMenu();
    if (!state.selectedElements.has(element)) setSelected(element);
    state.isDraggingItem = true;
    state.draggedElement = element;
    element.classList.add('dragging');
    state.itemPointerStart = screenToCanvas(event.clientX, event.clientY);
    state.itemStartX = parseFloat(element.style.left) || 0;
    state.itemStartY = parseFloat(element.style.top) || 0;
    prepareGroupDrag();
    pushHistory();
    element.setPointerCapture(event.pointerId);
  });

  element.addEventListener('pointermove', (event) => {
    if (!state.isDraggingItem || state.draggedElement !== element) return;
    moveDraggedSelection(event);
  });

  element.addEventListener('pointerup', () => {
    state.isDraggingItem = false;
    state.draggedElement = null;
    state.groupDragStarts = new Map();
    element.classList.remove('dragging');
  });

  element.addEventListener('pointercancel', () => {
    state.isDraggingItem = false;
    state.draggedElement = null;
    state.groupDragStarts = new Map();
    element.classList.remove('dragging');
  });
}

function prepareGroupDrag() {
  state.groupDragStarts = new Map();
  state.selectedElements.forEach((element) => {
    state.groupDragStarts.set(element, {
      x: parseFloat(element.style.left) || 0,
      y: parseFloat(element.style.top) || 0,
    });
  });
}

function moveDraggedSelection(event) {
  const point = screenToCanvas(event.clientX, event.clientY);
  const deltaX = point.x - state.itemPointerStart.x;
  const deltaY = point.y - state.itemPointerStart.y;
  state.groupDragStarts.forEach((start, element) => {
    setItemPosition(element, start.x + deltaX, start.y + deltaY);
  });
}

function startBoxSelect(event) {
  state.isBoxSelecting = true;
  state.boxSelectStarted = false;
  state.boxSelectPointerId = event.pointerId;
  state.boxSelectStart = { x: event.clientX, y: event.clientY };
  state.boxSelectCurrent = { x: event.clientX, y: event.clientY };
  viewport.setPointerCapture(event.pointerId);
}

function drawSelectionBox() {
  const rect = viewport.getBoundingClientRect();
  const left = Math.min(state.boxSelectStart.x, state.boxSelectCurrent.x) - rect.left;
  const top = Math.min(state.boxSelectStart.y, state.boxSelectCurrent.y) - rect.top;
  const width = Math.abs(state.boxSelectCurrent.x - state.boxSelectStart.x);
  const height = Math.abs(state.boxSelectCurrent.y - state.boxSelectStart.y);
  selectionBox.style.left = `${left}px`;
  selectionBox.style.top = `${top}px`;
  selectionBox.style.width = `${width}px`;
  selectionBox.style.height = `${height}px`;
}

function updateBoxSelect(event) {
  if (!state.isBoxSelecting) return;
  state.boxSelectCurrent = { x: event.clientX, y: event.clientY };
  const deltaX = Math.abs(state.boxSelectCurrent.x - state.boxSelectStart.x);
  const deltaY = Math.abs(state.boxSelectCurrent.y - state.boxSelectStart.y);
  if (!state.boxSelectStarted && Math.max(deltaX, deltaY) < BOX_SELECT_THRESHOLD) return;
  state.boxSelectStarted = true;
  selectionBox.classList.add('show');
  drawSelectionBox();
  const selectionBounds = getSelectionBoxCanvasBounds();
  const selected = Array.from(world.children).filter((element) => boundsIntersect(selectionBounds, getItemCanvasBounds(element)));
  setSelectedElements(selected);
}

function finishBoxSelect() {
  if (!state.isBoxSelecting) return;
  const shouldClear = !state.boxSelectStarted;
  state.isBoxSelecting = false;
  state.boxSelectStarted = false;
  state.boxSelectPointerId = null;
  selectionBox.classList.remove('show');
  if (shouldClear) clearSelection();
}

function cancelBoxSelect() {
  state.isBoxSelecting = false;
  state.boxSelectStarted = false;
  state.boxSelectPointerId = null;
  selectionBox.classList.remove('show');
}

function getSelectionBoxCanvasBounds() {
  const start = screenToCanvas(state.boxSelectStart.x, state.boxSelectStart.y);
  const current = screenToCanvas(state.boxSelectCurrent.x, state.boxSelectCurrent.y);
  return {
    left: Math.min(start.x, current.x),
    top: Math.min(start.y, current.y),
    right: Math.max(start.x, current.x),
    bottom: Math.max(start.y, current.y),
  };
}

function getItemCanvasBounds(element) {
  const left = parseFloat(element.style.left) || 0;
  const top = parseFloat(element.style.top) || 0;
  return {
    left,
    top,
    right: left + element.offsetWidth,
    bottom: top + element.offsetHeight,
  };
}

function boundsIntersect(a, b) {
  return a.left <= b.right && a.right >= b.left && a.top <= b.bottom && a.bottom >= b.top;
}

function addImage(file, clientX, clientY) {
  if (!file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    const image = new Image();
    image.addEventListener('load', () => {
      const point = screenToCanvas(clientX, clientY);
      pushHistory();
      createImageElement({
        name: file.name,
        src: reader.result,
        x: point.x,
        y: point.y,
        originalWidth: image.naturalWidth,
        originalHeight: image.naturalHeight,
      });
    });
    image.src = reader.result;
  });
  reader.readAsDataURL(file);
}

function openCanvasImageImport(event) {
  if (event.button !== 0 || event.target !== viewport) return;
  event.preventDefault();
  state.pendingImageImportPoint = { clientX: event.clientX, clientY: event.clientY };
  canvasImageImportInput.value = '';
  canvasImageImportInput.click();
}

function handleCanvasImageImport() {
  const files = Array.from(canvasImageImportInput.files || []);
  files.filter((file) => file.type.startsWith('image/')).forEach((file, index) => {
    addImage(file, state.pendingImageImportPoint.clientX + index * 28, state.pendingImageImportPoint.clientY + index * 28);
  });
  state.pendingImageImportPoint = null;
  canvasImageImportInput.value = '';
}

function createImageElement(data) {
  if (!data.src) return;
  const image = new Image();
  image.addEventListener('load', () => {
    const size = getScaledImageNodeSize(data, image);
    const element = document.createElement('div');
    element.className = 'item image-item';
    element.dataset.type = 'image';
    element.dataset.name = data.name || '图片元素';
    element.dataset.src = data.src;
    element.dataset.originalWidth = String(image.naturalWidth || data.originalWidth || size.width);
    element.dataset.originalHeight = String(image.naturalHeight || data.originalHeight || size.height);
    ensureNodeIdentity(element, data);
    element.style.left = `${data.x || 0}px`;
    element.style.top = `${data.y || 0}px`;
    element.style.width = `${size.width}px`;
    element.style.height = `${size.height}px`;
    image.alt = element.dataset.name;
    image.width = size.width;
    image.height = size.height;
    element.appendChild(image);
    addSelectionHandles(element);
    attachNodePorts(element);
    attachItemEvents(element);
    world.appendChild(element);
    setSelected(element);
    updateEmptyState();
    syncAllNodePorts();
    scheduleRenderConnections();
  });
  image.src = data.src;
}

function createTextElement(data = {}) {
  const size = getTextNodeSize(data);
  const element = document.createElement('div');
  element.className = 'item text-item';
  if (data.isAIGenerated) element.classList.add('ai-generated-text');
  element.dataset.type = 'text';
  element.dataset.name = '文本节点';
  element.dataset.text = data.text || '双击编辑文本';
  ensureNodeIdentity(element, data);
  if (data.isAIGenerated) element.dataset.aiGenerated = 'true';
  element.style.left = `${data.x || 0}px`;
  element.style.top = `${data.y || 0}px`;
  element.style.width = `${size.width}px`;
  element.style.height = `${size.height}px`;

  const content = document.createElement('div');
  content.className = 'text-content';
  content.textContent = element.dataset.text;
  element.appendChild(content);
  addSelectionHandles(element);
  attachNodePorts(element);
  attachItemEvents(element);
  element.addEventListener('dblclick', (event) => {
    event.stopPropagation();
    enterTextEditMode(element);
  });
  world.appendChild(element);
  adjustTextNodeHeight(element);
  setSelected(element);
  updateEmptyState();
  syncAllNodePorts();
  scheduleRenderConnections();
  if (data.editAfterCreate) enterTextEditMode(element);
}

function enterTextEditMode(element) {
  const content = element.querySelector('.text-content');
  if (!content) return;
  content.contentEditable = 'true';
  content.focus();
  const range = document.createRange();
  range.selectNodeContents(content);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);

  const finish = () => {
    content.contentEditable = 'false';
    const text = content.textContent.trim() || '双击编辑文本';
    content.textContent = text;
    element.dataset.text = text;
    adjustTextNodeHeight(element);
    content.removeEventListener('blur', finish);
  };

  content.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      content.blur();
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      content.blur();
    }
  });
  content.addEventListener('blur', finish);
}

function buildOpenAICompatibleURL(config) {
  const base = (config.apiUrl || '').trim().replace(/\/+$/, '');
  if (!base) return '';
  return /\/chat\/completions$/i.test(base) ? base : `${base}/chat/completions`;
}

function getOpenAIBaseURLFromCompletionURL(url) {
  return (url || '').trim().replace(/\/chat\/completions\/?$/i, '').replace(/\/+$/, '');
}

function getRelayAPIBaseCandidates(baseUrl) {
  const normalized = (baseUrl || '').trim().replace(/\/+$/, '');
  if (!normalized) return [];
  const candidates = [normalized];
  if (!/\/v\d+$/i.test(normalized) && !/\/chat\/completions$/i.test(normalized)) candidates.push(`${normalized}/v1`);
  return Array.from(new Set(candidates));
}

function buildOpenAICompatibleRequest(config, prompt) {
  return {
    url: buildOpenAICompatibleURL(config),
    options: {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: 'system', content: AI_SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        temperature: config.temperature,
        max_tokens: config.maxTokens,
      }),
    },
  };
}

function extractAITextContent(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) {
    return value.map((item) => extractAITextContent(item)).filter(Boolean).join('\n').trim();
  }
  if (typeof value === 'object') {
    return extractAITextContent(value.text)
      || extractAITextContent(value.output_text)
      || extractAITextContent(value.content)
      || extractAITextContent(value.message?.content)
      || extractAITextContent(value.delta?.content);
  }
  return '';
}

function looksLikeHTMLDocument(text) {
  const value = (text || '').trim().toLowerCase();
  return value.startsWith('<!doctype html')
    || value.startsWith('<html')
    || /<head[\s>]/i.test(value)
    || /<body[\s>]/i.test(value);
}

function parseOpenAICompatibleResponse(data) {
  if (looksLikeHTMLDocument(data?.rawText)) {
    throw new Error('AI \u751F\u6210\u5931\u8D25\uFF1A\u4E2D\u8F6C\u7AD9\u5730\u5740\u8FD4\u56DE\u4E86\u7F51\u9875 HTML\uFF0C\u8BF7\u586B\u5199 API \u5730\u5740\uFF08\u901A\u5E38\u4EE5 /v1 \u7ED3\u5C3E\uFF09');
  }
  return extractAITextContent(data?.choices?.[0]?.message?.content)
    || extractAITextContent(data?.choices?.[0]?.text)
    || extractAITextContent(data?.choices?.[0]?.delta?.content)
    || extractAITextContent(data?.message?.content)
    || extractAITextContent(data?.output_text)
    || extractAITextContent(data?.output)
    || extractAITextContent(data?.content)
    || extractAITextContent(data?.data)
    || extractAITextContent(data?.rawText);
}

async function readAIResponseBody(response) {
  const rawText = await response.text();
  if (!rawText) return {};
  try {
    return JSON.parse(rawText);
  } catch {
    return { rawText };
  }
}

function readAIErrorMessage(data) {
  return data?.error?.message || data?.message || data?.msg || data?.rawText || '';
}

async function tryOpenAICompatibleRequest(config, prompt) {
  const request = buildOpenAICompatibleRequest(config, prompt);
  const response = await fetch(request.url, request.options);
  const data = await readAIResponseBody(response);
  return { data, request, response };
}

function buildGeminiRequest() {
  throw new Error('Gemini \u5F85\u63A5\u5165');
}

function parseGeminiResponse() {
  throw new Error('Gemini \u5F85\u63A5\u5165');
}

function encodeSensitiveValue(value) {
  if (!value) return '';
  return btoa(unescape(encodeURIComponent(value)));
}

function decodeSensitiveValue(value) {
  if (!value) return '';
  try {
    return decodeURIComponent(escape(atob(value)));
  } catch {
    return '';
  }
}

function createDefaultAPISettings() {
  const serviceSettings = {};
  Object.entries(API_SERVICE_DEFINITIONS).forEach(([id, definition]) => {
    serviceSettings[id] = {
      relayId: definition.defaultRelayId || 'default',
      model: definition.defaultModel,
      temperature: 0.8,
      maxTokens: 2000,
    };
  });
  return {
    relays: [
      {
        id: 'default',
        name: '\u9ED8\u8BA4\u4E2D\u8F6C\u7AD9',
        baseUrl: API_RELAY_DEFAULT_URL,
        apiKey: '',
        locked: true,
        status: 'unconfigured',
        lastTestedAt: '',
      },
    ],
    serviceSettings,
  };
}

function readStoredAPISettings() {
  try {
    return JSON.parse(localStorage.getItem(API_CONFIG_STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

function readLegacyAIConfig() {
  try {
    return JSON.parse(localStorage.getItem(LEGACY_AI_CONFIG_STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

function normalizeAPISettings(saved) {
  const settings = createDefaultAPISettings();
  if (saved && typeof saved === 'object') {
    const storedRelays = Array.isArray(saved.relays) ? saved.relays : [];
    if (storedRelays.length) {
      settings.relays = storedRelays.map((relay, index) => ({
        id: index === 0 || relay.id === 'default' ? 'default' : relay.id || `relay-${Date.now()}-${index}`,
        name: relay.name || (index === 0 ? '\u9ED8\u8BA4\u4E2D\u8F6C\u7AD9' : '\u81EA\u5B9A\u4E49\u4E2D\u8F6C\u7AD9'),
        baseUrl: relay.baseUrl || '',
        apiKey: decodeSensitiveValue(relay.apiKey || ''),
        locked: index === 0 || relay.id === 'default' ? true : !!relay.locked,
        status: relay.status || 'unconfigured',
        lastTestedAt: relay.lastTestedAt || '',
      }));
      if (!settings.relays.some((relay) => relay.id === 'default')) settings.relays.unshift(createDefaultAPISettings().relays[0]);
    } else if (saved.baseUrl || saved.services?.['gpt-5.5']?.apiKey) {
      settings.relays[0].baseUrl = saved.baseUrl || '';
      settings.relays[0].apiKey = decodeSensitiveValue(saved.services?.['gpt-5.5']?.apiKey || '');
    }
    Object.entries(settings.serviceSettings).forEach(([id, service]) => {
      const stored = saved.serviceSettings?.[id] || saved.services?.[id] || {};
      service.relayId = stored.relayId || service.relayId;
      service.model = stored.model || service.model;
      service.temperature = Number.isFinite(Number(stored.temperature)) ? Number(stored.temperature) : service.temperature;
      service.maxTokens = Number.isFinite(Number(stored.maxTokens)) ? Number(stored.maxTokens) : service.maxTokens;
    });
  }
  const legacy = localStorage.getItem(API_CONFIG_CLEARED_STORAGE_KEY) ? null : readLegacyAIConfig();
  if (!saved && legacy) {
    settings.relays[0].baseUrl = legacy.apiUrl || '';
    settings.relays[0].apiKey = legacy.apiKey || '';
    settings.serviceSettings['gpt-5.5'].model = legacy.model || 'GPT-5.5';
  }
  return settings;
}

function serializeAPISettings(settings) {
  const payload = {
    relays: settings.relays.map((relay) => ({
      id: relay.id,
      name: relay.name || '',
      baseUrl: relay.baseUrl || '',
      apiKey: encodeSensitiveValue(relay.apiKey || ''),
      locked: !!relay.locked,
      status: relay.status || 'unconfigured',
      lastTestedAt: relay.lastTestedAt || '',
    })),
    serviceSettings: {},
  };
  Object.entries(settings.serviceSettings).forEach(([id, service]) => {
    payload.serviceSettings[id] = {
      relayId: service.relayId || 'default',
      model: service.model || API_SERVICE_DEFINITIONS[id].defaultModel,
      temperature: Number(service.temperature) || 0.8,
      maxTokens: Number(service.maxTokens) || 2000,
    };
  });
  return payload;
}

function loadAPISettings() {
  apiSettings = normalizeAPISettings(readStoredAPISettings());
  syncAPISettingsForm();
  saveAPISettings(false);
  return apiSettings;
}

function saveAPISettings(syncFromForm = true) {
  if (!apiSettings) apiSettings = normalizeAPISettings(readStoredAPISettings());
  if (syncFromForm) {
    syncAPISettingsFromForm();
    localStorage.removeItem(API_CONFIG_CLEARED_STORAGE_KEY);
  }
  localStorage.setItem(AI_CONFIG_STORAGE_KEY, JSON.stringify(serializeAPISettings(apiSettings)));
  renderRelayOptions();
  updateRelayStatusIndicators();
  return apiSettings;
}

function syncAPISettingsForm() {
  if (!apiSettings) return;
  renderRelayCards();
  renderRelayOptions();
  const gpt = apiSettings.serviceSettings['gpt-5.5'];
  gptRelaySelect.value = gpt.relayId || 'default';
  gptModelInput.value = gpt.model || 'GPT-5.5';
  gptTemperatureInput.value = String(gpt.temperature ?? 0.8);
  gptTemperatureValue.textContent = String(gpt.temperature ?? 0.8);
  gptMaxTokensInput.value = String(gpt.maxTokens || 2000);
}

function syncAPISettingsFromForm() {
  if (!apiSettings) return;
  relayList.querySelectorAll('[data-relay-card]').forEach((card) => {
    const relay = apiSettings.relays.find((item) => item.id === card.dataset.relayCard);
    if (!relay) return;
    relay.name = card.querySelector('[data-relay-field="name"]').value.trim() || (relay.locked ? '\u9ED8\u8BA4\u4E2D\u8F6C\u7AD9' : '\u81EA\u5B9A\u4E49\u4E2D\u8F6C\u7AD9');
    relay.baseUrl = card.querySelector('[data-relay-field="baseUrl"]').value.trim();
    relay.apiKey = card.querySelector('[data-relay-field="apiKey"]').value.trim();
    if (!relay.apiKey || !relay.baseUrl) relay.status = 'unconfigured';
  });
  const gpt = apiSettings.serviceSettings['gpt-5.5'];
  gpt.relayId = gptRelaySelect.value || 'default';
  gpt.model = gptModelInput.value.trim() || 'GPT-5.5';
  gpt.temperature = Number(gptTemperatureInput.value) || 0.8;
  gpt.maxTokens = Math.max(1, Number(gptMaxTokensInput.value) || 2000);
  gptTemperatureValue.textContent = String(gpt.temperature);
}

function getRelayConfigForService(serviceName) {
  if (!apiSettings) loadAPISettings();
  const service = apiSettings.serviceSettings[serviceName];
  const relay = apiSettings.relays.find((item) => item.id === service?.relayId) || apiSettings.relays[0];
  return relay || null;
}

function getAPIConfig(serviceName) {
  if (!apiSettings) loadAPISettings();
  const definition = API_SERVICE_DEFINITIONS[serviceName];
  const service = apiSettings?.serviceSettings?.[serviceName];
  const relay = getRelayConfigForService(serviceName);
  if (!definition || !service) return null;
  return {
    serviceName,
    label: definition.name,
    relayId: relay?.id || 'default',
    relayName: relay?.name || '\u9ED8\u8BA4\u4E2D\u8F6C\u7AD9',
    enabled: !!definition.enabled,
    available: !!definition.available,
    apiUrl: relay?.baseUrl || '',
    apiKey: relay?.apiKey || '',
    model: service.model || definition.defaultModel,
    temperature: Number(service.temperature) || 0.8,
    maxTokens: Number(service.maxTokens) || 2000,
    status: relay?.status || 'unconfigured',
    lastTestedAt: relay?.lastTestedAt || '',
    buildRequest: definition.buildRequest,
    parseResponse: definition.parseResponse,
  };
}

function getAPIStatusLabel(status, configured) {
  if (!configured) return '\u672A\u914D\u7F6E';
  if (status === 'connected') return '\u5DF2\u8FDE\u63A5';
  if (status === 'failed') return '连接失败';
  return '\u672A\u914D\u7F6E';
}

function createRelayCard(relay) {
  const article = document.createElement('article');
  article.className = 'api-relay-card';
  article.dataset.relayCard = relay.id;

  const header = document.createElement('header');
  header.className = 'api-service-head';
  const title = document.createElement('strong');
  title.textContent = relay.name || '自定义中转站';
  header.append(title);
  if (relay.locked) {
    const badge = document.createElement('span');
    badge.className = 'api-badge connected';
    badge.textContent = '预置';
    header.append(badge);
  } else {
    const deleteButton = document.createElement('button');
    deleteButton.className = 'api-clear-button';
    deleteButton.type = 'button';
    deleteButton.dataset.relayDelete = relay.id;
    deleteButton.textContent = '删除';
    header.append(deleteButton);
  }

  const nameLabel = document.createElement('label');
  nameLabel.className = 'api-field';
  nameLabel.append('中转站名称');
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.value = relay.name || '';
  nameInput.dataset.relayField = 'name';
  nameInput.dataset.relayId = relay.id;
  nameInput.autocomplete = 'off';
  nameLabel.append(nameInput);

  const urlLabel = document.createElement('label');
  urlLabel.className = 'api-field';
  urlLabel.append('中转站地址');
  const urlInput = document.createElement('input');
  urlInput.type = 'url';
  urlInput.value = relay.baseUrl || '';
  urlInput.placeholder = relay.locked ? 'https://default-relay.example.com/v1' : 'https://your-relay.com/v1';
  urlInput.dataset.relayField = 'baseUrl';
  urlInput.dataset.relayId = relay.id;
  urlInput.autocomplete = 'off';
  urlLabel.append(urlInput);

  const keyLabel = document.createElement('label');
  keyLabel.className = 'api-field';
  keyLabel.append('API Key');
  const secretRow = document.createElement('span');
  secretRow.className = 'api-secret-row';
  const keyInput = document.createElement('input');
  keyInput.type = 'password';
  keyInput.value = relay.apiKey || '';
  keyInput.placeholder = '请输入 API Key';
  keyInput.dataset.relayField = 'apiKey';
  keyInput.dataset.relayId = relay.id;
  keyInput.autocomplete = 'off';
  const toggleButton = document.createElement('button');
  toggleButton.className = 'api-secret-toggle';
  toggleButton.type = 'button';
  toggleButton.dataset.relayKeyToggle = relay.id;
  toggleButton.setAttribute('aria-label', '显示或隐藏 API Key');
  toggleButton.textContent = 'show';
  secretRow.append(keyInput, toggleButton);
  keyLabel.append(secretRow);

  const footer = document.createElement('div');
  footer.className = 'api-card-footer';
  const meta = document.createElement('span');
  meta.className = 'api-service-meta';
  const dot = document.createElement('span');
  dot.className = 'api-status-dot';
  dot.dataset.relayStatusDot = relay.id;
  const status = document.createElement('span');
  status.dataset.relayStatusText = relay.id;
  status.textContent = '未配置';
  meta.append(dot, ' ', status);
  const testButton = document.createElement('button');
  testButton.className = 'api-button';
  testButton.type = 'button';
  testButton.dataset.relayTest = relay.id;
  testButton.textContent = '测试连接';
  footer.append(meta, testButton);

  article.append(header, nameLabel, urlLabel, keyLabel);
  if (relay.locked) {
    const helpText = document.createElement('p');
    helpText.className = 'api-help-text';
    helpText.textContent = '官方推荐中转站，稳定可靠。';
    article.append(helpText);
  }
  article.append(footer);
  return article;
}

function renderRelayCards() {
  if (!apiSettings) return;
  relayList.innerHTML = '';
  apiSettings.relays.forEach((relay) => relayList.append(createRelayCard(relay)));
  updateRelayStatusIndicators();
}

function updateRelayStatusIndicators() {
  if (!apiSettings) return;
  apiSettings.relays.forEach((relay) => {
    const configured = !!relay.baseUrl && !!relay.apiKey;
    const statusLabel = getAPIStatusLabel(relay.status, configured);
    const dotClass = relay.status === 'connected' && configured ? 'connected' : relay.status === 'failed' && configured ? 'failed' : '';
    const dot = document.querySelector(`[data-relay-status-dot="${relay.id}"]`);
    const text = document.querySelector(`[data-relay-status-text="${relay.id}"]`);
    if (dot) dot.className = `api-status-dot ${dotClass}`;
    if (text) text.textContent = statusLabel;
  });
}

function renderRelayOptions() {
  if (!apiSettings) return;
  const selected = apiSettings.serviceSettings['gpt-5.5'].relayId || 'default';
  gptRelaySelect.innerHTML = '';
  apiSettings.relays.forEach((relay) => {
    const option = document.createElement('option');
    option.value = relay.id;
    option.textContent = relay.name || '未命名中转站';
    gptRelaySelect.append(option);
  });
  gptRelaySelect.value = apiSettings.relays.some((relay) => relay.id === selected) ? selected : 'default';
}

function addRelayStation() {
  if (!apiSettings) loadAPISettings();
  const id = `relay-${Date.now()}`;
  apiSettings.relays.push({ id, name: '自定义中转站', baseUrl: '', apiKey: '', locked: false, status: 'unconfigured', lastTestedAt: '' });
  syncAPISettingsForm();
  saveAPISettings();
}

function deleteRelayStation(relayId) {
  if (relayId === 'default') return;
  apiSettings.relays = apiSettings.relays.filter((relay) => relay.id !== relayId);
  Object.values(apiSettings.serviceSettings).forEach((service) => {
    if (service.relayId === relayId) service.relayId = 'default';
  });
  syncAPISettingsForm();
  saveAPISettings();
}

function openAPISettingsCenter(tab = 'apis') {
  apiSettingsOverlay.classList.add('show');
  apiSettingsDrawer.classList.add('open');
  apiSettingsOverlay.setAttribute('aria-hidden', 'false');
  apiSettingsDrawer.setAttribute('aria-hidden', 'false');
}

function closeAPISettingsCenter() {
  apiSettingsOverlay.classList.remove('show');
  apiSettingsDrawer.classList.remove('open');
  apiSettingsOverlay.setAttribute('aria-hidden', 'true');
  apiSettingsDrawer.setAttribute('aria-hidden', 'true');
}

function setAPISettingsTab() {}

async function testRelayConnection(relayId) {
  saveAPISettings();
  const relay = apiSettings.relays.find((item) => item.id === relayId);
  if (!relay?.baseUrl || !relay.apiKey) {
    relay.status = 'unconfigured';
    saveAPISettings(false);
    showToast('\u8BF7\u5148\u586B\u5199\u4E2D\u8F6C\u7AD9\u5730\u5740\u548C API Key');
    return;
  }
  try {
    const config = getAPIConfig('gpt-5.5') || {};
    config.apiUrl = relay.baseUrl;
    config.apiKey = relay.apiKey;
    config.temperature = 0.1;
    config.maxTokens = 16;
    config.buildRequest = config.buildRequest || buildOpenAICompatibleRequest;
    config.parseResponse = config.parseResponse || parseOpenAICompatibleResponse;
    let result;
    for (const candidate of getRelayAPIBaseCandidates(relay.baseUrl)) {
      const candidateConfig = { ...config, apiUrl: candidate };
      const candidateResult = await tryOpenAICompatibleRequest(candidateConfig, '\u8BF7\u56DE\u590D OK\uFF0C\u7528\u4E8E\u6D4B\u8BD5\u8FDE\u63A5\u3002');
      result = candidateResult;
      if (candidateResult.response.ok && !looksLikeHTMLDocument(candidateResult.data?.rawText)) {
        relay.baseUrl = getOpenAIBaseURLFromCompletionURL(candidateResult.request.url);
        break;
      }
      if (!looksLikeHTMLDocument(candidateResult.data?.rawText)) break;
    }
    if (!result?.response?.ok) throw new Error(readAIErrorMessage(result?.data) || `HTTP ${result?.response?.status || '请求失败'}`);
    if (looksLikeHTMLDocument(result.data?.rawText)) throw new Error('\u4E2D\u8F6C\u7AD9\u5730\u5740\u8FD4\u56DE\u4E86\u7F51\u9875 HTML\uFF0C\u8BF7\u586B\u5199 API \u5730\u5740\uFF08\u901A\u5E38\u4EE5 /v1 \u7ED3\u5C3E\uFF09');
    const content = config.parseResponse(result.data);
    if (!content) throw new Error('\u5F53\u524D\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u53EF\u7528\u6587\u672C\uFF0C\u8BF7\u68C0\u67E5\u6A21\u578B\u540D\u79F0\u662F\u5426\u53EF\u7528');
    relay.status = 'connected';
    relay.lastTestedAt = new Date().toLocaleString('zh-CN');
    syncAPISettingsForm();
    saveAPISettings(false);
    showToast(`${relay.name || '\u4E2D\u8F6C\u7AD9'} \u8FDE\u63A5\u6210\u529F`);
  } catch (error) {
    relay.status = 'failed';
    relay.lastTestedAt = new Date().toLocaleString('zh-CN');
    saveAPISettings(false);
    const detail = error?.message ? `: ${error.message}` : '';
    showToast(`${relay.name || '\u4E2D\u8F6C\u7AD9'} \u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E${detail}`);
  }
}

function showAPIConfigRequired(serviceName) {
  showToast('\u8BF7\u5148\u5728 API \u8BBE\u7F6E\u4E2D\u5FC3\u914D\u7F6E\u4E2D\u8F6C\u7AD9\u548C API Key\uFF0C\u524D\u5F80\u8BBE\u7F6E');
  openAPISettingsCenter('apis');
}

function loadAIConfig() {
  return loadAPISettings();
}

function getTextFrameContentElement(frame) {
  return frame?.querySelector('.text-frame-content');
}

function adjustTextFrameHeightToContent(frame) {
  const content = getTextFrameContentElement(frame);
  if (!content) return;
  const output = frame.querySelector('.text-frame-output');
  if (output) output.style.height = '';
  const nextHeight = frame.classList.contains('has-generated-content')
    ? Math.max(frame.offsetHeight, 360)
    : Math.max(220, content.scrollHeight + 58);
  setItemSize(frame, frame.offsetWidth, nextHeight);
  updateTextFrameScrollFade(frame);
}

function updateTextFrameScrollFade(frame) {
  const output = frame.querySelector('.text-frame-output');
  if (!output) return;
  const hasOverflow = output.scrollHeight > output.clientHeight + 2;
  const isAtBottom = output.scrollTop + output.clientHeight >= output.scrollHeight - 2;
  frame.classList.toggle('has-scroll-overflow', hasOverflow);
  frame.classList.toggle('scrolled-to-bottom', isAtBottom);
}

function handleTextFrameWheelScroll(frame, event) {
  if (!frame.classList.contains('has-generated-content')) return;
  if (!frame.classList.contains('selected') && !frame.classList.contains('is-selected')) return;
  const output = frame.querySelector('.text-frame-output');
  if (!output || output.scrollHeight <= output.clientHeight + 2) return;
  event.preventDefault();
  event.stopPropagation();
  output.scrollTop += event.deltaY;
  updateTextFrameScrollFade(frame);
}

function setTextFrameGenerating(frame, isGenerating) {
  const status = frame.querySelector('.text-frame-generation-status');
  if (!status) return;
  if (isGenerating) {
    status.classList.remove('fade-out');
    frame.classList.add('is-generating');
    adjustTextFrameHeightToContent(frame);
    return;
  }
  status.classList.add('fade-out');
  window.setTimeout(() => {
    frame.classList.remove('is-generating');
    status.classList.remove('fade-out');
  }, 300);
}

function setTextFrameGeneratedContent(frame, content) {
  const output = frame.querySelector('.text-frame-output');
  if (!output) return;
  output.textContent = content;
  frame.dataset.text = content;
  frame.classList.add('has-generated-content');
  adjustTextFrameHeightToContent(frame);
  setSelected(frame);
  frame.classList.add('ai-generated-flash');
  window.setTimeout(() => frame.classList.remove('ai-generated-flash'), 500);
}

function showTextFrameGenerationError(frame) {
  const error = frame.querySelector('.text-frame-error-message');
  if (!error) return;
  error.textContent = '生成失败，请重试';
  error.classList.add('show');
  window.setTimeout(() => error.classList.remove('show'), 2000);
}

async function generateTextFromFrameEditor() {
  const sourceFrame = getActiveTextFrameForGeneration();
  const prompt = textFramePromptInput.value.trim();
  const relay = getRelayConfigForService('gpt-5.5');
  const config = getAPIConfig('gpt-5.5');

  if (!sourceFrame) {
    showToast('请先选中文本处理节点');
    return;
  }
  if (!prompt) {
    showToast('\u8BF7\u8F93\u5165\u6587\u672C\u5904\u7406\u547D\u4EE4');
    return;
  }
  if (!relay?.baseUrl || !relay.apiKey || !config?.apiUrl || !config.apiKey) {
    showAPIConfigRequired('gpt-5.5');
    return;
  }
  if (!config.enabled || !config.available) {
    showToast('GPT-5.5 未启用，请在 API 设置中心启用服务');
    openAPISettingsCenter('apis');
    return;
  }

  const previousText = textFrameGenerateButton.textContent;
  textFrameGenerateButton.disabled = true;
  textFrameGenerateButton.textContent = '\u751F\u6210\u4E2D...';
  setTextFrameGenerating(sourceFrame, true);
  try {
    const upstreamInputs = collectUpstreamInputs(sourceFrame);
    const promptWithInputs = buildPromptWithUpstreamInputs(prompt, upstreamInputs);
    let result;
    for (const candidate of getRelayAPIBaseCandidates(config.apiUrl)) {
      const candidateConfig = { ...config, apiUrl: candidate };
      const candidateResult = await tryOpenAICompatibleRequest(candidateConfig, promptWithInputs);
      result = candidateResult;
      if (candidateResult.response.ok && !looksLikeHTMLDocument(candidateResult.data?.rawText)) {
        if (relay && candidate !== config.apiUrl) {
          relay.baseUrl = getOpenAIBaseURLFromCompletionURL(candidateResult.request.url);
          saveAPISettings(false);
        }
        break;
      }
      if (!looksLikeHTMLDocument(candidateResult.data?.rawText)) break;
    }
    if (!result?.response?.ok) {
      const detail = readAIErrorMessage(result?.data);
      throw new Error(detail ? `AI 生成失败（HTTP ${result?.response?.status}）：${detail}` : `AI 生成失败（HTTP ${result?.response?.status || '请求失败'}）`);
    }
    const content = config.parseResponse(result.data);
    if (!content) throw new Error('AI 生成失败：响应中没有可用文本内容');
    pushHistory();
    setTextFrameGeneratedContent(sourceFrame, content);
    showToast('AI \u5185\u5BB9\u5DF2\u751F\u6210');
  } catch (error) {
    const message = error.message && error.message.startsWith('AI \u751F\u6210\u5931\u8D25') ? error.message : `AI \u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 API \u914D\u7F6E${error?.message ? `: ${error.message}` : ''}`;
    showTextFrameGenerationError(sourceFrame);
    showToast(message);
  } finally {
    setTextFrameGenerating(sourceFrame, false);
    textFrameGenerateButton.disabled = false;
    textFrameGenerateButton.textContent = previousText;
  }
}

function setItemSize(element, width, height) {
  element.style.width = `${Math.max(260, width)}px`;
  element.style.height = `${Math.max(220, height)}px`;
  if (element === state.selectedElement) updateTextFrameEditorPanel();
  syncNodeInputPorts(element);
  scheduleRenderConnections();
}

function attachResizeEvents(element, handle) {
  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    pushHistory();
    setSelected(element);
    state.isResizingItem = true;
    state.resizedElement = element;
    state.resizeStart = {
      x: event.clientX,
      y: event.clientY,
      width: element.offsetWidth,
      height: element.offsetHeight,
      aspectRatio: element.offsetWidth / element.offsetHeight,
    };
    handle.setPointerCapture(event.pointerId);
  });

  handle.addEventListener('pointermove', (event) => {
    if (!state.isResizingItem || state.resizedElement !== element) return;
    const deltaX = (event.clientX - state.resizeStart.x) / state.scale;
    const deltaY = (event.clientY - state.resizeStart.y) / state.scale;
    let nextWidth = state.resizeStart.width + deltaX;
    let nextHeight = state.resizeStart.height + deltaY;
    if (element.dataset.type === 'text-frame') {
      if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        nextHeight = nextWidth / state.resizeStart.aspectRatio;
      } else {
        nextWidth = nextHeight * state.resizeStart.aspectRatio;
      }
    }
    setItemSize(element, nextWidth, nextHeight);
  });

  const finish = () => {
    state.isResizingItem = false;
    state.resizedElement = null;
  };
  handle.addEventListener('pointerup', finish);
  handle.addEventListener('pointercancel', finish);
}

function createFrameIcon(path) {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('class', 'icon');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const iconPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  iconPath.setAttribute('d', path);
  icon.appendChild(iconPath);
  return icon;
}

function getDesignNodeDefinition(nodeType) {
  return DESIGN_NODE_TYPES.find((item) => item.id === nodeType) || DESIGN_NODE_TYPES[0];
}

function formatDesignNodeOrder(order) {
  return String(Number(order) || 0).padStart(2, '0');
}

function readDesignNodeProtocol(element) {
  try {
    return JSON.parse(element.dataset.protocol || '{}');
  } catch (error) {
    return createDesignNodeProtocol({
      nodeType: element.dataset.designNodeType,
      nodeId: element.dataset.nodeId,
      title: element.dataset.name,
      status: element.dataset.status,
      x: parseFloat(element.style.left) || 0,
      y: parseFloat(element.style.top) || 0,
      width: element.offsetWidth || 280,
      height: element.offsetHeight || 180,
    });
  }
}

function formatAssetSummary(assets, fallback) {
  return Array.isArray(assets) && assets.length ? `${assets.length} \u4E2A\u8D44\u4EA7` : fallback;
}

function formatDesignNodeAssetTime(value) {
  if (!value) return '\u672A\u8BB0\u5F55\u65F6\u95F4';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '\u672A\u8BB0\u5F55\u65F6\u95F4';
  return date.toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function renderDesignNodeOutputAssetDetails(assets = []) {
  designNodeDetailAssetList.innerHTML = '';
  if (!Array.isArray(assets) || !assets.length) {
    const empty = document.createElement('p');
    empty.className = 'design-node-asset-card';
    empty.textContent = '\u6682\u65E0\u8F93\u51FA\u8D44\u4EA7';
    designNodeDetailAssetList.appendChild(empty);
    return;
  }
  assets.forEach((asset) => {
    const assetCard = document.createElement('article');
    assetCard.className = 'design-node-asset-card';
    const assetTitle = document.createElement('strong');
    assetTitle.textContent = asset.title || asset.type;
    const assetMeta = document.createElement('span');
    assetMeta.textContent = [asset.type, asset.action, formatDesignNodeAssetTime(asset.createdAt)]
      .filter(Boolean)
      .join(' / ');
    const assetSummary = document.createElement('p');
    assetSummary.textContent = asset.summary || '\u7ED3\u6784\u5316\u8D44\u4EA7\u5DF2\u751F\u6210';
    assetCard.append(assetTitle, assetMeta, assetSummary);
    designNodeDetailAssetList.appendChild(assetCard);
  });
}

function collectDesignNodeInputAssetDetails(element) {
  return getDesignNodeUpstreamNodes(element).flatMap((sourceNode) => {
    const sourceProtocol = readDesignNodeProtocol(sourceNode);
    return (sourceProtocol.outputAssets || []).map((asset) => ({
      ...asset,
      sourceNodeTitle: sourceProtocol.title || sourceNode.dataset.name || getDesignNodeDefinition(sourceProtocol.nodeType).title,
      sourceNodeType: sourceProtocol.nodeType,
    }));
  });
}

function renderDesignNodeInputAssetDetails(assets = []) {
  designNodeDetailInputAssetList.innerHTML = '';
  if (!Array.isArray(assets) || !assets.length) {
    const empty = document.createElement('p');
    empty.className = 'design-node-asset-card';
    empty.textContent = '\u6682\u65E0\u8F93\u5165\u8D44\u4EA7';
    designNodeDetailInputAssetList.appendChild(empty);
    return;
  }
  assets.forEach((asset) => {
    const assetCard = document.createElement('article');
    assetCard.className = 'design-node-asset-card';
    const assetTitle = document.createElement('strong');
    assetTitle.textContent = asset.title || asset.type;
    const assetMeta = document.createElement('span');
    assetMeta.textContent = [asset.sourceNodeTitle, asset.type, formatDesignNodeAssetTime(asset.createdAt)]
      .filter(Boolean)
      .join(' / ');
    const assetSummary = document.createElement('p');
    assetSummary.textContent = asset.summary || '\u4E0A\u6E38\u7ED3\u6784\u5316\u8D44\u4EA7';
    assetCard.append(assetTitle, assetMeta, assetSummary);
    designNodeDetailInputAssetList.appendChild(assetCard);
  });
}

function renderDesignNodeContextSummary(protocol, definition, status, readiness, inputAssets = []) {
  designNodeDetailContextSummary.innerHTML = '';
  const inputAssetCount = inputAssets.length;
  const outputAssetCount = Array.isArray(protocol.outputAssets) ? protocol.outputAssets.length : 0;
  const missingText = formatDesignNodeTypeList(readiness.missingTypes, '\u5DF2\u6EE1\u8DB3');
  const summaryItems = [
    `\u8282\u70B9\uFF1A${protocol.title || definition.title}\uFF08${definition.title}\uFF09`,
    `\u72B6\u6001\uFF1A${status.label}`,
    `\u8F93\u5165\u8D44\u4EA7\uFF1A${inputAssetCount} \u4E2A`,
    `\u8F93\u51FA\u8D44\u4EA7\uFF1A${outputAssetCount} \u4E2A`,
    `\u7F3A\u5C11\u8F93\u5165\uFF1A${missingText}`,
    `\u751F\u6210\u72B6\u6001\uFF1A${readiness.ready ? '\u53EF\u751F\u6210' : '\u7B49\u5F85\u4E0A\u6E38'}`,
  ];
  summaryItems.forEach((item) => {
    const summaryItem = document.createElement('li');
    summaryItem.textContent = item;
    designNodeDetailContextSummary.appendChild(summaryItem);
  });
}

function getDesignNodeWorkArea(nodeType) {
  return DESIGN_NODE_WORK_AREAS[nodeType] || {
    title: '\u8282\u70B9\u5DE5\u4F5C\u533A',
    description: '\u8BE5\u8282\u70B9\u7528\u4E8E\u627F\u63A5\u4E0A\u6E38\u8D44\u4EA7\u5E76\u8F93\u51FA\u7ED3\u6784\u5316\u8BBE\u8BA1\u7ED3\u679C\u3002',
    items: ['\u68C0\u67E5\u8F93\u5165\u8D44\u4EA7', '\u8865\u5145\u8BBE\u8BA1\u5224\u65AD', '\u751F\u6210\u8F93\u51FA\u8D44\u4EA7'],
  };
}

function getDesignNodeWorkAreaTaskStatusLabel(status) {
  if (status === 'in-progress') return '\u5904\u7406\u4E2D';
  if (status === 'pending') return '\u5F85\u63A5\u5165';
  if (status === 'ready') return '\u53EF\u914D\u7F6E';
  return '\u5F85\u5904\u7406';
}

function createDesignNodeHistoryEntry({ actionId, label, nodeType }) {
  return {
    id: createId('history'),
    actionId,
    label,
    nodeType,
    status: 'placeholder',
    createdAt: new Date().toISOString(),
  };
}

function renderDesignNodeRecentActions(history = []) {
  designNodeDetailRecentActionsList.innerHTML = '';
  if (!Array.isArray(history) || !history.length) {
    const empty = document.createElement('li');
    empty.className = 'design-node-recent-action';
    empty.textContent = '\u6682\u65E0\u52A8\u4F5C\u8BB0\u5F55';
    designNodeDetailRecentActionsList.appendChild(empty);
    return;
  }
  history.slice(0, 5).forEach((entry) => {
    const item = document.createElement('li');
    item.className = 'design-node-recent-action';
    const title = document.createElement('strong');
    title.textContent = entry.label || entry.actionId || '\u672A\u547D\u540D\u52A8\u4F5C';
    const meta = document.createElement('span');
    meta.textContent = [entry.actionId, entry.status, formatDesignNodeAssetTime(entry.createdAt)]
      .filter(Boolean)
      .join(' / ');
    item.append(title, meta);
    designNodeDetailRecentActionsList.appendChild(item);
  });
}

function appendDesignNodeHistoryEntry(actionId, label) {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return null;
  const protocol = readDesignNodeProtocol(element);
  protocol.history = [createDesignNodeHistoryEntry({ actionId, label, nodeType: protocol.nodeType }), ...(protocol.history || [])];
  protocol.workAreaTaskStatuses = {
    ...(protocol.workAreaTaskStatuses || {}),
    [actionId]: 'in-progress',
  };
  if (protocol.status === 'draft') protocol.status = 'in-progress';
  commitDesignNodeProtocol(element, protocol);
  const definition = getDesignNodeDefinition(protocol.nodeType);
  renderDesignNodeWorkArea(definition, protocol);
  renderDesignNodeRecentActions(protocol.history);
  return protocol;
}

function normalizeDesignNodeWorkAreaTask(item, actionMeta = {}, index = 0) {
  if (typeof item === 'string') {
    return {
      label: item,
      actionId: actionMeta.actionId || `work-area-task-${index + 1}`,
      status: actionMeta.status || 'todo',
    };
  }
  return {
    label: item.label || item.title || `\u4EFB\u52A1 ${index + 1}`,
    actionId: item.actionId || actionMeta.actionId || `work-area-task-${index + 1}`,
    status: item.status || actionMeta.status || 'todo',
  };
}

function runDesignNodeWorkAreaAction(actionId, label) {
  appendDesignNodeHistoryEntry(actionId, label);
  showToast(`${label}\u529F\u80FD\u5F85\u63A5\u5165`);
}

function renderDesignNodeWorkArea(definition, protocol) {
  const workArea = getDesignNodeWorkArea(protocol.nodeType || definition.id);
  const actionMetaList = DESIGN_NODE_WORK_AREA_ACTIONS[protocol.nodeType || definition.id] || [];
  designNodeDetailWorkAreaTitle.textContent = workArea.title;
  designNodeDetailWorkAreaDescription.textContent = workArea.description;
  designNodeDetailWorkAreaList.innerHTML = '';
  workArea.items.forEach((item, index) => {
    const normalizedItem = normalizeDesignNodeWorkAreaTask(item, actionMetaList[index], index);
    normalizedItem.status = protocol.workAreaTaskStatuses?.[normalizedItem.actionId] || normalizedItem.status;
    const listItem = document.createElement('li');
    const button = document.createElement('button');
    button.className = 'design-node-work-area-item';
    button.type = 'button';
    button.dataset.workAreaActionId = normalizedItem.actionId;
    button.dataset.workAreaTaskLabel = normalizedItem.label;
    button.dataset.workAreaTaskStatus = normalizedItem.status || 'todo';
    button.classList.toggle('is-in-progress', normalizedItem.status === 'in-progress');
    const labelEl = document.createElement('span');
    labelEl.textContent = normalizedItem.label;
    const statusEl = document.createElement('span');
    statusEl.className = 'design-node-work-area-status';
    statusEl.textContent = getDesignNodeWorkAreaTaskStatusLabel(normalizedItem.status);
    button.append(labelEl, statusEl);
    listItem.appendChild(button);
    designNodeDetailWorkAreaList.appendChild(listItem);
  });
}

function syncProjectMaterialsInputSection(protocol) {
  projectMaterialsInputSection.hidden = protocol.nodeType !== 'project-materials';
  const projectMaterials = protocol.metadata?.projectMaterials || {};
  projectMaterialProjectNameInput.value = projectMaterials.projectName || '';
  projectMaterialProjectTypeInput.value = projectMaterials.projectType || '';
  projectMaterialAreaInput.value = projectMaterials.area || '';
  projectMaterialLocationInput.value = projectMaterials.location || '';
  projectMaterialStageInput.value = projectMaterials.designStage || '';
  projectMaterialFloorPlanInput.value = projectMaterials.floorPlanSource || '';
}

function syncLayoutRecognitionInputSection(protocol) {
  layoutRecognitionInputSection.hidden = protocol.nodeType !== 'layout-recognition';
  const layoutRecognition = protocol.metadata?.layoutRecognition || {};
  layoutRecognitionKnownDistanceInput.value = layoutRecognition.knownDistance || '';
  layoutRecognitionUnitInput.value = layoutRecognition.unit || '';
  layoutRecognitionFloorHeightInput.value = layoutRecognition.floorHeight || '';
  layoutRecognitionNotesInput.value = layoutRecognition.notes || '';
}

function setDesignNodeDetailSectionCollapsed(section, collapsed) {
  section.classList.toggle('is-collapsed', collapsed);
  const toggle = section.querySelector('[data-detail-toggle] strong');
  if (toggle) toggle.textContent = collapsed ? '\u5C55\u5F00' : '\u6536\u8D77';
}

function initializeDesignNodeDetailSections() {
  designNodeDetailPanel.querySelectorAll('[data-detail-section]').forEach((section) => {
    setDesignNodeDetailSectionCollapsed(section, section.dataset.defaultCollapsed === 'true');
  });
}

function toggleDesignNodeDetailSection(section) {
  setDesignNodeDetailSectionCollapsed(section, !section.classList.contains('is-collapsed'));
}

function getDesignNodeInputRules(nodeType) {
  return DESIGN_NODE_INPUT_RULES[nodeType] || [];
}

function formatDesignNodeTypeList(nodeTypes, emptyText) {
  if (!nodeTypes.length) return emptyText;
  return nodeTypes.map((nodeType) => getDesignNodeDefinition(nodeType).title).join('\u3001');
}

function getDesignNodeUpstreamNodes(element) {
  const nodeId = element?.dataset?.nodeId;
  if (!nodeId) return [];
  return state.connections
    .filter((connection) => connection.targetNodeId === nodeId)
    .map((connection) => world.querySelector(`[data-node-id="${connection.sourceNodeId}"]`))
    .filter((node) => node && node.dataset.type === 'design-node');
}

function getDesignNodeReadiness(element) {
  const protocol = readDesignNodeProtocol(element);
  const requiredTypes = getDesignNodeInputRules(protocol.nodeType);
  const upstreamNodes = getDesignNodeUpstreamNodes(element);
  const connectedTypes = upstreamNodes.map((node) => node.dataset.designNodeType).filter(Boolean);
  const missingTypes = requiredTypes.filter((nodeType) => !connectedTypes.includes(nodeType));
  return {
    requiredTypes,
    upstreamNodes,
    connectedTypes,
    missingTypes,
    ready: missingTypes.length === 0,
  };
}

function getDesignNodeCardHint(element) {
  const protocol = readDesignNodeProtocol(element);
  const readiness = getDesignNodeReadiness(element);
  if (protocol.status === 'ready') {
    return { text: '\u5DF2\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u4E0B\u6E38', action: '\u67E5\u770B', actionType: 'edit' };
  }
  if (!readiness.ready) {
    return {
      text: `\u7F3A\u5C11\uFF1A${formatDesignNodeTypeList(readiness.missingTypes, '\u4E0A\u6E38\u8D44\u4EA7')}`,
      action: '\u7F16\u8F91',
      actionType: 'edit',
    };
  }
  return { text: '\u53EF\u751F\u6210', action: '\u751F\u6210', actionType: 'generate' };
}

function updateDesignNodeCardHint(element) {
  if (!element || element.dataset.type !== 'design-node') return;
  const hint = getDesignNodeCardHint(element);
  const hintText = element.querySelector('.design-node-hint-text');
  const actionChip = element.querySelector('.design-node-action-chip');
  if (hintText) hintText.textContent = hint.text;
  if (actionChip) {
    actionChip.textContent = hint.action;
    actionChip.dataset.designNodeCardAction = hint.actionType;
  }
}

function updateAllDesignNodeCardHints() {
  world.querySelectorAll('.design-node-item').forEach(updateDesignNodeCardHint);
}

function syncDesignNodeDetailStatusOptions() {
  if (designNodeDetailStatusSelect.options.length) return;
  Object.entries(DESIGN_NODE_STATUS).forEach(([value, status]) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = status.label;
    designNodeDetailStatusSelect.appendChild(option);
  });
}

function updateOpenDesignNodeDetailPanel() {
  const nodeId = designNodeDetailPanel.dataset.nodeId;
  if (!nodeId || !designNodeDetailPanel.classList.contains('show')) return;
  const element = world.querySelector(`[data-node-id="${nodeId}"]`);
  if (element) updateDesignNodeDetailPanel(element);
}

function updateDesignNodeDetailPanel(element) {
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  const definition = getDesignNodeDefinition(protocol.nodeType);
  const status = DESIGN_NODE_STATUS[protocol.status] || DESIGN_NODE_STATUS.draft;
  const readiness = getDesignNodeReadiness(element);
  const inputAssets = collectDesignNodeInputAssetDetails(element);
  syncDesignNodeDetailStatusOptions();
  designNodeDetailTitle.textContent = protocol.title || definition.title;
  designNodeDetailDescription.textContent = definition.description || '\u8BE5\u8282\u70B9\u7528\u4E8E\u627F\u63A5\u4E0A\u6E38\u8D44\u4EA7\u5E76\u8F93\u51FA\u7ED3\u6784\u5316\u8BBE\u8BA1\u7ED3\u679C\u3002';
  designNodeDetailStage.textContent = definition.stage;
  designNodeDetailStatus.textContent = status.label;
  designNodeDetailVersion.textContent = `v${protocol.version || 1}`;
  designNodeDetailTitleInput.value = protocol.title || definition.title;
  designNodeDetailStatusSelect.value = protocol.status || 'draft';
  designNodeDetailNotesInput.value = protocol.metadata?.notes || '';
  designNodeDetailInputs.textContent = formatAssetSummary(protocol.inputAssets, '\u7B49\u5F85\u4E0A\u6E38\u8D44\u4EA7');
  designNodeDetailOutputs.textContent = formatAssetSummary(protocol.outputAssets, definition.outputAssetType);
  designNodeDetailRequiredInputs.textContent = formatDesignNodeTypeList(readiness.requiredTypes, '\u65E0\u5FC5\u586B\u4E0A\u6E38');
  designNodeDetailConnectedInputs.textContent = readiness.upstreamNodes.length ? readiness.upstreamNodes.map((node) => node.dataset.name || getDesignNodeDefinition(node.dataset.designNodeType).title).join('\u3001') : '\u672A\u8FDE\u63A5';
  designNodeDetailMissingInputs.textContent = formatDesignNodeTypeList(readiness.missingTypes, '\u5DF2\u6EE1\u8DB3');
  designNodeDetailReadiness.textContent = readiness.ready ? '\u53EF\u8FDB\u5165\u4E0B\u4E00\u6B65' : '\u7B49\u5F85\u4E0A\u6E38\u8D44\u4EA7';
  renderDesignNodeOutputAssetDetails(protocol.outputAssets);
  renderDesignNodeInputAssetDetails(inputAssets);
  renderDesignNodeContextSummary(protocol, definition, status, readiness, inputAssets);
  renderDesignNodeWorkArea(definition, protocol);
  syncProjectMaterialsInputSection(protocol);
  syncLayoutRecognitionInputSection(protocol);
  renderDesignNodeRecentActions(protocol.history);
  designNodeDetailPanel.dataset.nodeId = element.dataset.nodeId || '';
}

function saveDesignNodeDetailBasics() {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  const definition = getDesignNodeDefinition(protocol.nodeType);
  protocol.title = designNodeDetailTitleInput.value.trim() || definition.title;
  protocol.status = designNodeDetailStatusSelect.value;
  protocol.metadata = { ...protocol.metadata, notes: designNodeDetailNotesInput.value.trim() };
  const status = DESIGN_NODE_STATUS[protocol.status] || DESIGN_NODE_STATUS.draft;
  element.dataset.protocol = JSON.stringify(protocol);
  element.dataset.name = protocol.title;
  element.dataset.status = protocol.status;
  element.querySelector('.design-node-title').textContent = protocol.title;
  element.querySelector('.design-node-status').textContent = status.label;
  updateDesignNodeCardHint(element);
  updateDesignNodeDetailPanel(element);
  markDesignNodeDownstreamStale(element);
  showToast('\u8282\u70B9\u57FA\u7840\u4FE1\u606F\u5DF2\u4FDD\u5B58');
}

function createProjectMaterialsAsset(protocol) {
  const projectMaterials = protocol.metadata?.projectMaterials || {};
  return {
    id: createId('asset'),
    type: 'RawMaterialAsset',
    sourceNodeId: protocol.nodeId,
    sourceNodeType: protocol.nodeType,
    title: projectMaterials.projectName || protocol.title || '\u9879\u76EE\u8D44\u6599',
    status: 'ready',
    createdAt: new Date().toISOString(),
    summary: `${projectMaterials.projectType || '\u9879\u76EE'} / ${projectMaterials.area || '\u9762\u79EF\u5F85\u8865\u5145'} / ${projectMaterials.designStage || '\u9636\u6BB5\u5F85\u786E\u8BA4'}`,
    data: projectMaterials,
  };
}

function saveProjectMaterialsInput() {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  if (protocol.nodeType !== 'project-materials') return;
  protocol.metadata = {
    ...protocol.metadata,
    projectMaterials: {
      projectName: projectMaterialProjectNameInput.value.trim(),
      projectType: projectMaterialProjectTypeInput.value.trim(),
      area: projectMaterialAreaInput.value.trim(),
      location: projectMaterialLocationInput.value.trim(),
      designStage: projectMaterialStageInput.value.trim(),
      floorPlanSource: projectMaterialFloorPlanInput.value.trim(),
    },
  };
  protocol.outputAssets = [createProjectMaterialsAsset(protocol)];
  protocol.status = 'ready';
  commitDesignNodeProtocol(element, protocol);
  markDesignNodeDownstreamStale(element);
  showToast('\u9879\u76EE\u8D44\u6599\u5DF2\u4FDD\u5B58');
}

function createLayoutRecognitionAsset(protocol) {
  const layoutRecognition = protocol.metadata?.layoutRecognition || {};
  return {
    id: createId('asset'),
    type: 'LayoutRecognitionAsset',
    sourceNodeId: protocol.nodeId,
    sourceNodeType: protocol.nodeType,
    title: `${protocol.title || '\u6237\u578B\u8BC6\u522B'}\u8349\u7A3F`,
    status: 'draft',
    createdAt: new Date().toISOString(),
    summary: `\u5DF2\u77E5\u5C3A\u5BF8\uFF1A${layoutRecognition.knownDistance || '\u5F85\u586B'} ${layoutRecognition.unit || ''} / \u5C42\u9AD8\uFF1A${layoutRecognition.floorHeight || '\u5F85\u586B'}`,
    data: {
      calibration: layoutRecognition,
      walls: [],
      doors: [],
      windows: [],
      beams: [],
      columns: [],
      spaces: [],
    },
  };
}

function saveLayoutRecognitionInput() {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  if (protocol.nodeType !== 'layout-recognition') return;
  protocol.metadata = {
    ...protocol.metadata,
    layoutRecognition: {
      knownDistance: layoutRecognitionKnownDistanceInput.value.trim(),
      unit: layoutRecognitionUnitInput.value.trim(),
      floorHeight: layoutRecognitionFloorHeightInput.value.trim(),
      notes: layoutRecognitionNotesInput.value.trim(),
    },
  };
  commitDesignNodeProtocol(element, protocol);
  showToast('\u6237\u578B\u8BC6\u522B\u53C2\u6570\u5DF2\u4FDD\u5B58');
}

function generateLayoutRecognitionDraft() {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  if (protocol.nodeType !== 'layout-recognition') return;
  protocol.metadata = {
    ...protocol.metadata,
    layoutRecognition: {
      knownDistance: layoutRecognitionKnownDistanceInput.value.trim(),
      unit: layoutRecognitionUnitInput.value.trim(),
      floorHeight: layoutRecognitionFloorHeightInput.value.trim(),
      notes: layoutRecognitionNotesInput.value.trim(),
    },
  };
  protocol.outputAssets = [createLayoutRecognitionAsset(protocol)];
  protocol.status = 'ready';
  commitDesignNodeProtocol(element, protocol);
  markDesignNodeDownstreamStale(element);
  showToast('\u6237\u578B\u8BC6\u522B\u8349\u7A3F\u5DF2\u751F\u6210');
}

function getEditorFieldValue(id) {
  return document.getElementById(id)?.value.trim() || '';
}

function createEditorTextField({ id, label, value = '', multiline = false }) {
  const field = document.createElement('label');
  field.className = 'api-field';
  field.textContent = label;
  const input = document.createElement(multiline ? 'textarea' : 'input');
  input.id = id;
  input.value = value || '';
  input.autocomplete = 'off';
  if (multiline) input.rows = 4;
  field.appendChild(input);
  return field;
}

function getRequirementReferenceDraft() {
  return {
    clientProfile: getEditorFieldValue('requirementReferenceClientInput'),
    functionalNeeds: getEditorFieldValue('requirementReferenceFunctionsInput'),
    stylePreference: getEditorFieldValue('requirementReferenceStyleInput'),
    budgetRange: getEditorFieldValue('requirementReferenceBudgetInput'),
    taboos: getEditorFieldValue('requirementReferenceTabooInput'),
    references: getEditorFieldValue('requirementReferenceRefsInput'),
  };
}

function createRequirementReferenceAsset(protocol) {
  const requirementReference = protocol.metadata?.requirementReference || {};
  return {
    id: createId('asset'),
    type: 'RequirementReferenceAsset',
    sourceNodeId: protocol.nodeId,
    sourceNodeType: protocol.nodeType,
    title: `${protocol.title || '\u9700\u6C42\u4E0E\u53C2\u8003'}\u7B80\u62A5`,
    status: 'ready',
    createdAt: new Date().toISOString(),
    summary: [
      requirementReference.clientProfile || '\u5BA2\u6237\u753B\u50CF\u5F85\u8865\u5145',
      requirementReference.functionalNeeds || '\u529F\u80FD\u9700\u6C42\u5F85\u8865\u5145',
      requirementReference.stylePreference || '\u98CE\u683C\u504F\u597D\u5F85\u8865\u5145',
    ].join(' / '),
    data: requirementReference,
  };
}

function saveRequirementReferenceInput() {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  if (protocol.nodeType !== 'requirement-reference-analysis') return;
  protocol.metadata = {
    ...protocol.metadata,
    requirementReference: getRequirementReferenceDraft(),
  };
  commitDesignNodeProtocol(element, protocol);
  showToast('\u9700\u6C42\u4E0E\u53C2\u8003\u5DF2\u4FDD\u5B58');
}

function generateRequirementBrief() {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  if (protocol.nodeType !== 'requirement-reference-analysis') return;
  protocol.metadata = {
    ...protocol.metadata,
    requirementReference: getRequirementReferenceDraft(),
  };
  protocol.outputAssets = [createRequirementReferenceAsset(protocol)];
  protocol.status = 'ready';
  commitDesignNodeProtocol(element, protocol);
  markDesignNodeDownstreamStale(element);
  showToast('\u9700\u6C42\u7B80\u62A5\u5DF2\u751F\u6210');
}

function createPlanProposalAsset(protocol) {
  const planProposal = protocol.metadata?.planProposal || {};
  return {
    id: createId('asset'),
    type: 'PlanProposalAsset',
    sourceNodeId: protocol.nodeId,
    sourceNodeType: protocol.nodeType,
    title: `${protocol.title || 'AI\u5E73\u9762\u52A9\u624B'}\u65B9\u6848`,
    status: 'ready',
    createdAt: new Date().toISOString(),
    summary: planProposal.strategy || '\u5DF2\u751F\u6210\u5E73\u9762\u5E03\u7F6E\u65B9\u6848\u8349\u6848',
    data: planProposal,
  };
}

function generatePlanProposalDraft() {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  if (protocol.nodeType !== 'ai-plan-assistant') return;
  const inputAssets = collectDesignNodeInputAssetDetails(element);
  protocol.metadata = {
    ...protocol.metadata,
    planProposal: {
      strategy: '\u57FA\u4E8E\u6237\u578B\u7EA6\u675F\u4E0E\u9700\u6C42\u7B80\u62A5\u751F\u6210\u53EF\u6BD4\u8F83\u65B9\u6848',
      inputAssetCount: inputAssets.length,
      generatedAt: new Date().toISOString(),
    },
  };
  protocol.outputAssets = [createPlanProposalAsset(protocol)];
  protocol.status = 'ready';
  commitDesignNodeProtocol(element, protocol);
  markDesignNodeDownstreamStale(element);
  showToast('\u5E73\u9762\u65B9\u6848\u8349\u6848\u5DF2\u751F\u6210');
}

function createEditorPanel(title, rows = [], actions = []) {
  const panel = document.createElement('section');
  panel.className = 'design-node-editor-panel';
  const heading = document.createElement('h3');
  heading.textContent = title;
  panel.appendChild(heading);
  rows.forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'design-node-detail-row';
    const labelEl = document.createElement('span');
    labelEl.textContent = label;
    const valueEl = document.createElement('strong');
    valueEl.textContent = value || '\u5F85\u586B\u5199';
    row.append(labelEl, valueEl);
    panel.appendChild(row);
  });
  if (actions.length) {
    const actionWrap = document.createElement('div');
    actionWrap.className = 'design-node-editor-actions';
    actions.forEach((action) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.designNodeAction = action.action;
      button.textContent = action.label;
      actionWrap.appendChild(button);
    });
    panel.appendChild(actionWrap);
  }
  return panel;
}

function renderProjectMaterialsEditor(protocol) {
  const projectMaterials = protocol.metadata?.projectMaterials || {};
  return createEditorPanel('\u9879\u76EE\u8D44\u6599', [
    ['\u9879\u76EE\u540D\u79F0', projectMaterials.projectName],
    ['\u9879\u76EE\u7C7B\u578B', projectMaterials.projectType],
    ['\u9762\u79EF', projectMaterials.area],
    ['\u4F4D\u7F6E', projectMaterials.location],
    ['\u8BBE\u8BA1\u9636\u6BB5', projectMaterials.designStage],
    ['\u539F\u59CB\u5E73\u9762\u56FE', projectMaterials.floorPlanSource],
  ], [{ action: 'save-project-materials', label: '\u4FDD\u5B58\u9879\u76EE\u8D44\u6599' }]);
}

function renderLayoutRecognitionEditor(protocol) {
  const layoutRecognition = protocol.metadata?.layoutRecognition || {};
  return createEditorPanel('\u6237\u578B\u8BC6\u522B', [
    ['\u5DF2\u77E5\u5C3A\u5BF8', layoutRecognition.knownDistance],
    ['\u5355\u4F4D', layoutRecognition.unit],
    ['\u5C42\u9AD8', layoutRecognition.floorHeight],
    ['\u8BC6\u522B\u5907\u6CE8', layoutRecognition.notes],
  ], [
    { action: 'save-layout-recognition', label: '\u4FDD\u5B58\u8BC6\u522B\u53C2\u6570' },
    { action: 'generate-layout-draft', label: '\u751F\u6210\u8BC6\u522B\u8349\u7A3F' },
  ]);
}

function renderRequirementReferenceEditor(protocol) {
  const requirementReference = protocol.metadata?.requirementReference || {};
  const panel = createEditorPanel('\u9700\u6C42\u4E0E\u53C2\u8003', [
    ['\u5F53\u524D\u72B6\u6001', '\u5F85\u5EFA\u7ACB\u9700\u6C42\u7B80\u62A5'],
    ['\u8F93\u51FA\u8D44\u4EA7', 'RequirementReferenceAsset'],
  ], [
    { action: 'save-requirement-reference', label: '\u4FDD\u5B58\u9700\u6C42\u53C2\u8003' },
    { action: 'generate-requirement-brief', label: '\u751F\u6210\u9700\u6C42\u7B80\u62A5' },
  ]);
  panel.append(
    createEditorTextField({ id: 'requirementReferenceClientInput', label: '\u5BA2\u6237\u753B\u50CF', value: requirementReference.clientProfile, multiline: true }),
    createEditorTextField({ id: 'requirementReferenceFunctionsInput', label: '\u529F\u80FD\u9700\u6C42', value: requirementReference.functionalNeeds, multiline: true }),
    createEditorTextField({ id: 'requirementReferenceStyleInput', label: '\u98CE\u683C\u504F\u597D', value: requirementReference.stylePreference }),
    createEditorTextField({ id: 'requirementReferenceBudgetInput', label: '\u9884\u7B97\u8303\u56F4', value: requirementReference.budgetRange }),
    createEditorTextField({ id: 'requirementReferenceTabooInput', label: '\u7981\u5FCC\u4E0E\u7EA6\u675F', value: requirementReference.taboos, multiline: true }),
    createEditorTextField({ id: 'requirementReferenceRefsInput', label: '\u53C2\u8003\u6848\u4F8B', value: requirementReference.references, multiline: true }),
  );
  return panel;
}

function renderAiPlanAssistantEditor(protocol) {
  return createEditorPanel('AI\u5E73\u9762\u52A9\u624B', [
    ['\u5F53\u524D\u72B6\u6001', '\u5F85\u8BFB\u53D6\u6237\u578B\u4E0E\u9700\u6C42\u8D44\u4EA7'],
    ['\u8F93\u51FA\u8D44\u4EA7', 'PlanProposalAsset'],
  ], [{ action: 'generate-plan-proposal', label: '\u751F\u6210\u65B9\u6848\u8349\u6848' }]);
}

function renderDesignNodeEditor(element) {
  const protocol = readDesignNodeProtocol(element);
  const definition = getDesignNodeDefinition(protocol.nodeType);
  const status = DESIGN_NODE_STATUS[protocol.status] || DESIGN_NODE_STATUS.draft;
  designNodeEditorTitle.textContent = protocol.title || definition.title;
  designNodeEditorSubtitle.textContent = `${definition.stage} / ${status.label} / v${protocol.version || 1}`;
  designNodeEditorBody.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'design-node-editor-grid';
  const primaryPanel = protocol.nodeType === 'project-materials'
    ? renderProjectMaterialsEditor(protocol)
    : protocol.nodeType === 'layout-recognition'
      ? renderLayoutRecognitionEditor(protocol)
      : protocol.nodeType === 'requirement-reference-analysis'
        ? renderRequirementReferenceEditor(protocol)
        : protocol.nodeType === 'ai-plan-assistant'
          ? renderAiPlanAssistantEditor(protocol)
          : createEditorPanel(definition.title, [['\u8282\u70B9\u8BF4\u660E', definition.description]]);
  const assetPanel = createEditorPanel('\u8D44\u4EA7\u6982\u51B5', [
    ['\u8F93\u5165\u8D44\u4EA7', formatAssetSummary(protocol.inputAssets, '\u7B49\u5F85\u4E0A\u6E38\u8D44\u4EA7')],
    ['\u8F93\u51FA\u8D44\u4EA7', formatAssetSummary(protocol.outputAssets, definition.outputAssetType)],
    ['\u4E0B\u4E00\u6B65', getDesignNodeCardHint(protocol, definition)],
  ]);
  grid.append(primaryPanel, assetPanel);
  designNodeEditorBody.appendChild(grid);
}

function openDesignNodeEditor(element) {
  if (!element || element.dataset.type !== 'design-node') return;
  renderDesignNodeEditor(element);
  designNodeEditorView.dataset.nodeId = element.dataset.nodeId || '';
  designNodeEditorView.classList.add('show');
  designNodeEditorView.setAttribute('aria-hidden', 'false');
  hideDesignNodeDetailPanel();
}

function closeDesignNodeEditor() {
  designNodeEditorView.classList.remove('show');
  designNodeEditorView.setAttribute('aria-hidden', 'true');
  delete designNodeEditorView.dataset.nodeId;
}

function getActiveDesignNodeElement() {
  const nodeId = designNodeEditorView.dataset.nodeId || designNodeDetailPanel.dataset.nodeId;
  return nodeId ? world.querySelector(`[data-node-id="${nodeId}"]`) : null;
}

function handleDesignNodeAction(action) {
  if (action === 'save-basic') {
    saveDesignNodeDetailBasics();
    return;
  }
  if (action === 'save-project-materials') {
    saveProjectMaterialsInput();
    return;
  }
  if (action === 'save-layout-recognition') {
    saveLayoutRecognitionInput();
    return;
  }
  if (action === 'generate-layout-draft') {
    generateLayoutRecognitionDraft();
    return;
  }
  if (action === 'save-requirement-reference') {
    saveRequirementReferenceInput();
    return;
  }
  if (action === 'generate-requirement-brief') {
    generateRequirementBrief();
    return;
  }
  if (action === 'generate-plan-proposal') {
    generatePlanProposalDraft();
    return;
  }
  if (action === 'edit') {
    showToast('\u7F16\u8F91\u9762\u677F\u5F85\u5B8C\u5584');
    return;
  }
  runDesignNodeWorkflowAction(action);
}

function createDesignNodeOutputAsset(protocol, definition, action) {
  return {
    id: createId('asset'),
    type: definition.outputAssetType,
    sourceNodeId: protocol.nodeId,
    sourceNodeType: protocol.nodeType,
    title: `${protocol.title || definition.title} v${protocol.version || 1}`,
    action,
    status: 'ready',
    createdAt: new Date().toISOString(),
    summary: `${definition.title}\u5DF2\u751F\u6210\u53EF\u4F20\u9012\u7684\u7ED3\u6784\u5316\u8D44\u4EA7`,
  };
}

function commitDesignNodeProtocol(element, protocol) {
  const definition = getDesignNodeDefinition(protocol.nodeType);
  const status = DESIGN_NODE_STATUS[protocol.status] || DESIGN_NODE_STATUS.draft;
  element.dataset.protocol = JSON.stringify(protocol);
  element.dataset.name = protocol.title || definition.title;
  element.dataset.status = protocol.status;
  element.querySelector('.design-node-title').textContent = protocol.title || definition.title;
  element.querySelector('.design-node-status').textContent = status.label;
  const versionEl = element.querySelector('.design-node-asset');
  if (versionEl) versionEl.textContent = `v${protocol.version || 1}`;
  updateDesignNodeCardHint(element);
  updateDesignNodeDetailPanel(element);
}

function markDesignNodeDownstreamStale(sourceElement) {
  const sourceNodeId = sourceElement?.dataset?.nodeId;
  if (!sourceNodeId) return;
  state.connections
    .filter((connection) => connection.sourceNodeId === sourceNodeId)
    .forEach((connection) => {
      const downstreamElement = world.querySelector(`[data-node-id="${connection.targetNodeId}"]`);
      if (!downstreamElement || downstreamElement.dataset.type !== 'design-node') return;
      const downstreamProtocol = readDesignNodeProtocol(downstreamElement);
      if (downstreamProtocol.status !== 'ready') return;
      const sourceProtocol = readDesignNodeProtocol(sourceElement);
      downstreamProtocol.status = 'stale';
      downstreamProtocol.metadata = {
        ...downstreamProtocol.metadata,
        staleReason: `${sourceProtocol.title || sourceElement.dataset.name || '\u4E0A\u6E38\u8282\u70B9'}\u5DF2\u66F4\u65B0`,
        staleSourceNodeId: sourceNodeId,
        staleAt: new Date().toISOString(),
      };
      commitDesignNodeProtocol(downstreamElement, downstreamProtocol);
    });
  updateOpenDesignNodeDetailPanel();
}

function runDesignNodeWorkflowAction(action) {
  const element = getActiveDesignNodeElement();
  if (!element || element.dataset.type !== 'design-node') return;
  const protocol = readDesignNodeProtocol(element);
  const definition = getDesignNodeDefinition(protocol.nodeType);
  if (action === 'generate') {
    protocol.status = 'generating';
    commitDesignNodeProtocol(element, protocol);
    showToast('\u8282\u70B9\u6B63\u5728\u751F\u6210');
    setTimeout(() => {
      const latestProtocol = readDesignNodeProtocol(element);
      latestProtocol.status = 'ready';
      latestProtocol.outputAssets = [createDesignNodeOutputAsset(latestProtocol, definition, action)];
      commitDesignNodeProtocol(element, latestProtocol);
      markDesignNodeDownstreamStale(element);
      showToast('\u8282\u70B9\u5DF2\u751F\u6210');
    }, 360);
    return;
  }
  if (action === 'regenerate') {
    protocol.version = (protocol.version || 1) + 1;
    protocol.status = 'ready';
    protocol.outputAssets = [createDesignNodeOutputAsset(protocol, definition, action)];
    commitDesignNodeProtocol(element, protocol);
    markDesignNodeDownstreamStale(element);
    showToast('\u8282\u70B9\u5DF2\u91CD\u65B0\u751F\u6210');
    return;
  }
  if (action === 'mark-ready') {
    protocol.status = 'ready';
    if (!Array.isArray(protocol.outputAssets) || !protocol.outputAssets.length) {
      protocol.outputAssets = [createDesignNodeOutputAsset(protocol, definition, action)];
    }
    commitDesignNodeProtocol(element, protocol);
    showToast('\u8282\u70B9\u5DF2\u6807\u8BB0\u5B8C\u6210');
  }
}

function showDesignNodeDetailPanel(element) {
  updateDesignNodeDetailPanel(element);
  designNodeDetailPanel.classList.add('show');
  designNodeDetailPanel.setAttribute('aria-hidden', 'false');
}

function hideDesignNodeDetailPanel() {
  designNodeDetailPanel.classList.remove('show');
  designNodeDetailPanel.setAttribute('aria-hidden', 'true');
  delete designNodeDetailPanel.dataset.nodeId;
}

function createDesignNodeElement(data = {}) {
  const protocol = createDesignNodeProtocol(data);
  const definition = getDesignNodeDefinition(protocol.nodeType);
  const status = DESIGN_NODE_STATUS[protocol.status] || DESIGN_NODE_STATUS.draft;
  const element = document.createElement('div');
  element.className = 'item design-node-item';
  element.dataset.type = 'design-node';
  ensureNodeIdentity(element, { id: protocol.nodeId });
  element.dataset.designNodeType = protocol.nodeType;
  element.dataset.name = protocol.title;
  element.dataset.stage = definition.stage;
  element.dataset.phase = definition.phase;
  element.dataset.workflowOrder = String(definition.order);
  element.dataset.status = protocol.status;
  element.dataset.outputAssetType = definition.outputAssetType;
  element.dataset.protocol = JSON.stringify(protocol);
  element.style.left = `${protocol.position.x}px`;
  element.style.top = `${protocol.position.y}px`;
  setItemSize(element, protocol.size.width, protocol.size.height);

  const shell = document.createElement('div');
  shell.className = 'design-node-shell';
  const head = document.createElement('div');
  head.className = 'design-node-head';
  const titleWrap = document.createElement('div');
  titleWrap.className = 'design-node-title-wrap';
  const order = document.createElement('span');
  order.className = 'design-node-order';
  order.textContent = formatDesignNodeOrder(definition.order);
  const title = document.createElement('div');
  title.className = 'design-node-title';
  title.textContent = protocol.title;
  titleWrap.append(order, title);
  const phase = document.createElement('span');
  phase.className = 'design-node-phase';
  phase.textContent = definition.phase;
  head.append(titleWrap, phase);

  const body = document.createElement('div');
  body.className = 'design-node-body';
  [['\u8F93\u5165', protocol.inputAssets.length ? `${protocol.inputAssets.length} \u4E2A\u8D44\u4EA7` : '\u7B49\u5F85\u4E0A\u6E38\u8D44\u4EA7'], ['\u8F93\u51FA', definition.outputAssetType]].forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'design-node-row';
    const labelEl = document.createElement('span');
    labelEl.textContent = label;
    const valueEl = document.createElement('span');
    valueEl.textContent = value;
    row.append(labelEl, valueEl);
    body.append(row);
  });
  const hint = getDesignNodeCardHint(element);
  const hintEl = document.createElement('div');
  hintEl.className = 'design-node-hint';
  const hintText = document.createElement('span');
  hintText.className = 'design-node-hint-text';
  hintText.textContent = hint.text;
  const actionChip = document.createElement('button');
  actionChip.className = 'design-node-card-edit';
  actionChip.type = 'button';
  actionChip.dataset.designNodeAction = 'open-editor';
  actionChip.textContent = '\u8FDB\u5165\u7F16\u8F91';
  actionChip.addEventListener('pointerdown', (event) => event.stopPropagation());
  actionChip.addEventListener('click', (event) => {
    event.stopPropagation();
    openDesignNodeEditor(element);
  });
  hintEl.append(hintText, actionChip);
  body.append(hintEl);

  const footer = document.createElement('div');
  footer.className = 'design-node-footer';
  const statusEl = document.createElement('span');
  statusEl.className = 'design-node-status';
  statusEl.textContent = status.label;
  const assetEl = document.createElement('span');
  assetEl.className = 'design-node-stage';
  assetEl.textContent = definition.stage;
  const versionEl = document.createElement('span');
  versionEl.className = 'design-node-asset';
  versionEl.textContent = `v${protocol.version}`;
  footer.append(statusEl, assetEl, versionEl);
  shell.append(head, body, footer);
  element.append(shell);
  world.appendChild(element);
  attachItemEvents(element);
  addSelectionHandles(element);
  attachNodePorts(element);
  const resizeHandle = document.createElement('span');
  resizeHandle.className = 'resize-handle';
  element.appendChild(resizeHandle);
  attachResizeEvents(element, resizeHandle);
  element.addEventListener('dblclick', (event) => {
    event.stopPropagation();
    openDesignNodeEditor(element);
  });
  syncNodeInputPorts(element);
  updateEmptyState();
  updateDesignWorkflowEmptyStarter();
  return element;
}

function createTextFrameElement(data = {}) {
  const element = document.createElement('div');
  element.className = 'item text-frame-item';
  element.dataset.type = 'text-frame';
  ensureNodeIdentity(element, data);
  element.dataset.name = '文本节点';
  const size = data.width && data.height ? data : getAdaptiveTextFrameSize();
  const position = data.width && data.height
    ? { x: data.x || 0, y: data.y || 0 }
    : clampTextFramePositionToViewport(data.x || 0, data.y || 0, size.width, size.height);
  element.style.left = `${position.x}px`;
  element.style.top = `${position.y}px`;
  setItemSize(element, size.width, size.height);

  const shell = document.createElement('div');
  shell.className = 'text-frame-shell';
  const title = document.createElement('div');
  title.className = 'text-frame-title';
  title.append(createFrameIcon('M5 4h11l3 3v13H5zM15 4v4h4M8 12h8M8 16h6'), document.createTextNode('文本节点'));

  const content = document.createElement('div');
  content.className = 'text-frame-content';
  const output = document.createElement('div');
  output.className = 'text-frame-output';
  output.textContent = data.text || '';
  output.addEventListener('scroll', () => updateTextFrameScrollFade(element));
  element.addEventListener('wheel', (event) => handleTextFrameWheelScroll(element, event), { passive: false });
  const placeholder = document.createElement('div');
  placeholder.className = 'text-frame-placeholder';
  placeholder.append(document.createElement('span'), document.createElement('span'), document.createElement('span'), document.createElement('span'));

  const options = document.createElement('div');
  options.className = 'text-frame-options';
  const label = document.createElement('div');
  label.className = 'text-frame-options-title';
  label.textContent = '尝试:';
  options.append(label);

  [
    ['M5 4h14v16H5zM8 8h8M8 12h8M8 16h5', '自己编写内容'],
    ['M5 5h14v14H5zM10 9l5 3-5 3z', '文生视频'],
    ['M4 5h16v14H4zM8 13l2-2 3 3 2-3 3 4M8 9h.01', '\u56FE\u7247\u53CD\u63A8\u63D0\u793A\u8BCD'],
    ['M5 9v6h4l5 4V5L9 9zM17 9a4 4 0 0 1 0 6', '\u6587\u5B57\u751F\u97F3\u4E50'],
  ].forEach(([path, text]) => {
    const row = document.createElement('div');
    row.className = 'text-frame-option';
    row.append(createFrameIcon(path), document.createTextNode(text));
    options.append(row);
  });

  const generationStatus = document.createElement('div');
  generationStatus.className = 'text-frame-generation-status';
  const generationTrack = document.createElement('div');
  generationTrack.className = 'text-frame-generation-track';
  const generationBar = document.createElement('div');
  generationBar.className = 'text-frame-generation-bar';
  const generationLabel = document.createElement('div');
  generationLabel.className = 'text-frame-generation-label';
  generationLabel.textContent = 'AI \u751F\u6210\u4E2D...';
  generationTrack.appendChild(generationBar);
  generationStatus.append(generationTrack, generationLabel);

  const errorMessage = document.createElement('div');
  errorMessage.className = 'text-frame-error-message';
  errorMessage.textContent = '生成失败，请重试';
  const scrollFade = document.createElement('div');
  scrollFade.className = 'text-frame-scroll-fade';

  if (data.text) {
    element.dataset.text = data.text;
    element.classList.add('has-generated-content');
  }

  content.append(output, placeholder, options, generationStatus, errorMessage, scrollFade);
  shell.append(title, content);
  element.appendChild(shell);
  addSelectionHandles(element);
  attachNodePorts(element);
  const resizeHandle = document.createElement('span');
  resizeHandle.className = 'resize-handle';
  element.appendChild(resizeHandle);
  attachResizeEvents(element, resizeHandle);
  attachItemEvents(element);
  world.appendChild(element);
  setSelected(element);
  updateEmptyState();
  syncAllNodePorts();
  scheduleRenderConnections();
}

function fitToContent() {
  const elements = Array.from(world.children);
  if (!elements.length) {
    state.x = 0;
    state.y = 0;
    state.scale = 1;
    updateTransform();
    showToast('没有内容可适应');
    return;
  }

  const bounds = elements.reduce(
    (acc, element) => {
      const left = parseFloat(element.style.left) || 0;
      const top = parseFloat(element.style.top) || 0;
      const width = element.offsetWidth;
      const height = element.offsetHeight;
      return {
        minX: Math.min(acc.minX, left),
        minY: Math.min(acc.minY, top),
        maxX: Math.max(acc.maxX, left + width),
        maxY: Math.max(acc.maxY, top + height),
      };
    },
    { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity },
  );

  const padding = 96;
  const viewportWidth = viewport.clientWidth;
  const viewportHeight = viewport.clientHeight;
  const contentWidth = Math.max(1, bounds.maxX - bounds.minX);
  const contentHeight = Math.max(1, bounds.maxY - bounds.minY);
  const nextScale = Math.min(
    1,
    Math.max(0.05, Math.min((viewportWidth - padding * 2) / contentWidth, (viewportHeight - padding * 2) / contentHeight)),
  );

  state.scale = nextScale;
  state.x = (viewportWidth - contentWidth * nextScale) / 2 - bounds.minX * nextScale;
  state.y = (viewportHeight - contentHeight * nextScale) / 2 - bounds.minY * nextScale;
  updateTransform();
  showToast('已适应全部内容');
}

function resetViewport() {
  state.x = 0;
  state.y = 0;
  state.scale = 1;
  updateTransform();
}

async function clearCanvas() {
  const ok = await showConfirm({
    title: '清空画布',
    message: '\u662F\u5426\u6E05\u7A7A\u753B\u5E03\u5185\u5BB9\uFF1F\u70B9\u51FB\u201C\u662F\u201D\u5219\u6E05\u7A7A\uFF0C\u70B9\u51FB\u201C\u5426\u201D\u5219\u4E0D\u6E05\u7A7A\u3002',
    confirmText: '\u662F',
    cancelText: '\u5426',
  });
  if (!ok) return;
  pushHistory();
  world.innerHTML = '';
  state.connections = [];
  connectionSvgLayer.innerHTML = '';
  setSelected(null);
  updateDesignWorkflowEmptyStarter();
  resetViewport();
  updateEmptyState();
  showToast('\u5DF2\u6E05\u7A7A');
}

function confirmCanvasName() {
  const name = normalizeCanvasName(canvasName.textContent);
  state.name = name;
  canvasName.textContent = name;
  canvasName.setAttribute('contenteditable', 'false');
  if (state.currentProjectId) {
    projectRepository.renameProject(state.currentProjectId, name);
    renderProjects();
  }
}

function editCanvasName() {
  canvasName.setAttribute('contenteditable', 'true');
  canvasName.focus();
  const range = document.createRange();
  range.selectNodeContents(canvasName);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function serializeElements() {
  return Array.from(world.children).map((element) => ({
    id: element.dataset.nodeId,
    type: element.dataset.type,
    name: element.dataset.name || '图片元素',
    nodeType: element.dataset.designNodeType || '',
    status: element.dataset.status || '',
    stage: element.dataset.stage || '',
    outputAssetType: element.dataset.outputAssetType || '',
    protocol: element.dataset.protocol ? JSON.parse(element.dataset.protocol) : undefined,
    src: element.dataset.src || element.querySelector('img')?.src || '',
    originalWidth: Number(element.dataset.originalWidth || 0) || undefined,
    originalHeight: Number(element.dataset.originalHeight || 0) || undefined,
    text: element.dataset.text || element.querySelector('.text-frame-output')?.textContent || element.querySelector('.text-content')?.textContent || '',
    isAIGenerated: element.dataset.aiGenerated === 'true',
    x: parseFloat(element.style.left) || 0,
    y: parseFloat(element.style.top) || 0,
    width: element.offsetWidth,
    height: element.offsetHeight,
  }));
}

function captureCanvasSnapshot() {
  return {
    name: state.name,
    theme: state.theme,
    viewport: { x: state.x, y: state.y, scale: state.scale },
    snapToGrid: state.snapToGrid,
    elements: serializeElements(),
    connections: serializeConnections(),
  };
}

function pushHistory() {
  if (state.isRestoringHistory) return;
  state.history.push(captureCanvasSnapshot());
  if (state.history.length > MAX_HISTORY_STEPS) {
    state.history.shift();
  }
}

function applyCanvasSnapshot(snapshot) {
  state.isRestoringHistory = true;
  state.name = snapshot.name || '\u672A\u547D\u540D\u753B\u5E03';
  state.theme = snapshot.theme === 'light' ? 'light' : 'dark';
  state.x = Number(snapshot.viewport?.x || 0);
  state.y = Number(snapshot.viewport?.y || 0);
  state.scale = Number(snapshot.viewport?.scale || 1);
  state.snapToGrid = Boolean(snapshot.snapToGrid);
  canvasName.textContent = state.name;
  setSnapToGrid(state.snapToGrid, false);
  world.innerHTML = '';
  state.connections = [];
  connectionSvgLayer.innerHTML = '';
  state.selectedElement = null;
  (snapshot.elements || []).forEach((element) => {
    switch (element.type) {
      case 'design-node': createDesignNodeElement(element); break;
      case 'text-frame': createTextFrameElement(element); break;
      case 'text': createTextElement(element); break;
      default: createImageElement(element);
    }
  });
  applyTheme();
  updateTransform();
  updateEmptyState();
  window.setTimeout(() => restoreConnections(snapshot.connections || []), 80);
  setSelected(null);
  window.setTimeout(() => {
    state.isRestoringHistory = false;
    setSelected(null);
  }, 0);
}

function undoLastStep() {
  const snapshot = state.history.pop();
  if (!snapshot) {
    showToast('没有可撤回的步骤');
    return;
  }
  applyCanvasSnapshot(snapshot);
  showToast('\u5DF2\u64A4\u56DE\u4E0A\u4E00\u6B65');
}

function restoreElements(elements) {
  world.innerHTML = '';
  state.connections = [];
  connectionSvgLayer.innerHTML = '';
  state.selectedElement = null;
  elements.forEach((element) => {
    switch (element.type) {
      case 'design-node': createDesignNodeElement(element); break;
      case 'text-frame': createTextFrameElement(element); break;
      case 'text': createTextElement(element); break;
      default: createImageElement(element);
    }
  });
  restoreConnections([]);
  updateEmptyState();
  updateDesignWorkflowEmptyStarter();
}

// Save workflow to localStorage.
function saveWorkflow() {
  confirmCanvasName();
  const payload = {
    version: 1,
    name: state.name,
    theme: state.theme,
    viewport: { x: state.x, y: state.y, scale: state.scale },
    snapToGrid: state.snapToGrid,
    elements: serializeElements(),
    connections: serializeConnections(),
    savedAt: new Date().toISOString(),
  };
  if (!state.currentProjectId) {
    const project = projectRepository.createProject(state.name);
    state.currentProjectId = project.id;
  }
  projectRepository.saveProject(state.currentProjectId, payload);
  showToast('\u5DF2\u4FDD\u5B58');
  renderProjects();
}

function handleSaveShortcut(event) {
  const isSaveShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's';
  if (!isSaveShortcut) return false;
  event.preventDefault();
  saveWorkflow();
  return true;
}

function handleUndoShortcut(event) {
  const isUndoShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z';
  if (!isUndoShortcut) return false;
  event.preventDefault();
  undoLastStep();
  return true;
}

async function saveCanvasFromMenu() {
  const ok = await showConfirm({
    title: '保存画布',
    message: '\u662F\u5426\u4FDD\u5B58\u8BE5\u753B\u5E03\uFF1F\u70B9\u51FB\u201C\u662F\u201D\u5219\u4FDD\u5B58\uFF0C\u70B9\u51FB\u201C\u5426\u201D\u5219\u7EE7\u7EED\u5728\u8BE5\u753B\u5E03\u64CD\u4F5C\u3002',
    confirmText: '\u662F',
    cancelText: '\u5426',
  });
  if (!ok) return;
  saveWorkflow();
}

function showHomePage() {
  renderProjects();
  homeScreen.classList.add('show');
  homeScreen.setAttribute('aria-hidden', 'false');
  setSelected(null);
  hideContextMenu();
  hideLogoMenu();
  hideProjectMenu();
  updateDesignWorkflowEmptyStarter();
}

function hideHomePage() {
  homeScreen.classList.remove('show');
  homeScreen.setAttribute('aria-hidden', 'true');
  updateDesignWorkflowEmptyStarter();
}

async function goHomeWithSave() {
  const ok = await showConfirm({
    title: '\u56DE\u5230\u4E3B\u9875',
    message: '\u662F\u5426\u9000\u5230\u4E3B\u9875\u9762\uFF1F\u70B9\u51FB\u201C\u662F\u201D\u5C06\u81EA\u52A8\u4FDD\u5B58\u5F53\u524D\u753B\u5E03\u5185\u5BB9\u5E76\u9000\u5230\u4E3B\u9875\u9762\uFF0C\u70B9\u51FB\u201C\u5426\u201D\u5219\u7EE7\u7EED\u5728\u8BE5\u753B\u5E03\u64CD\u4F5C\u3002',
    confirmText: '\u662F',
    cancelText: '\u5426',
  });
  if (!ok) return;
  saveWorkflow();
  showHomePage();
}

// Restore saved workflow on page load.
function restoreWorkflow() {
  projectRepository.migrateLegacyWorkflow();
  applyTheme();
  renderProjects();
  showHomePage();
}

function getDesignNodeWorkflowPosition(element, fallbackIndex = 0) {
  const layout = DESIGN_NODE_WORKFLOW_LAYOUT.find((item) => item.nodeType === element.dataset.designNodeType);
  const column = layout ? layout.column : fallbackIndex;
  const row = layout ? layout.row : 3 + fallbackIndex;
  return {
    x: column * 360,
    y: row * 260,
  };
}

function arrangeDesignWorkflowNodes(designNodes) {
  const groupedCounts = new Map();
  designNodes.forEach((element, index) => {
    const base = getDesignNodeWorkflowPosition(element, index);
    const duplicateIndex = groupedCounts.get(element.dataset.designNodeType) || 0;
    groupedCounts.set(element.dataset.designNodeType, duplicateIndex + 1);
    setItemPosition(element, base.x + duplicateIndex * 34, base.y + duplicateIndex * 34);
  });
}

function createDesignWorkflowConnections(createdNodes) {
  const nodesByType = new Map(createdNodes.map((node) => [node.dataset.designNodeType, node]));
  DESIGN_NODE_WORKFLOW_CONNECTIONS.forEach((connection, targetPortIndex) => {
    const sourceNode = nodesByType.get(connection.source);
    const targetNode = nodesByType.get(connection.target);
    if (!sourceNode || !targetNode) return;
    createConnection(sourceNode.dataset.nodeId, targetNode.dataset.nodeId, targetPortIndex, { kind: connection.kind });
  });
}

function createFullDesignWorkflowTemplate() {
  pushHistory();
  const createdNodes = [];
  DESIGN_NODE_TYPES.forEach((definition) => {
    createdNodes.push(createDesignNodeElement({
      nodeType: definition.id,
      x: 0,
      y: 0,
    }));
  });
  arrangeDesignWorkflowNodes(createdNodes);
  createDesignWorkflowConnections(createdNodes);
  fitToContent();
  hideCanvasContextMenu();
  updateDesignWorkflowEmptyStarter();
  showToast('\u5DF2\u751F\u6210\u5B8C\u6574\u4E13\u4E1A\u8BBE\u8BA1\u6D41\u7A0B');
}

function arrangeGridNodes(elements) {
  const gap = 48;
  const columns = Math.max(1, Math.ceil(Math.sqrt(elements.length)));
  let cursorX = 0;
  let cursorY = 0;
  let rowHeight = 0;

  elements.forEach((element, index) => {
    if (index > 0 && index % columns === 0) {
      cursorX = 0;
      cursorY += rowHeight + gap;
      rowHeight = 0;
    }
    setItemPosition(element, cursorX, cursorY);
    cursorX += element.offsetWidth + gap;
    rowHeight = Math.max(rowHeight, element.offsetHeight);
  });
}

async function arrangeCanvas() {
  const elements = Array.from(world.children);
  if (!elements.length) {
    showToast('\u5F53\u524D\u6CA1\u6709\u53EF\u6574\u7406\u7684\u8282\u70B9');
    return;
  }
  pushHistory();
  const previous = elements.map((element) => ({
    element,
    x: parseFloat(element.style.left) || 0,
    y: parseFloat(element.style.top) || 0,
  }));
  const designNodes = elements.filter((element) => element.dataset.type === 'design-node');
  if (designNodes.length) arrangeDesignWorkflowNodes(designNodes);
  else arrangeGridNodes(elements);

  fitToContent();
  const keep = await showConfirm({
    title: '\u6574\u7406\u753B\u5E03',
    message: '\u662F\u5426\u4FDD\u7559\u6574\u7406\u540E\u7684\u753B\u5E03\uFF1F\u53D6\u6D88\u5C06\u8FD8\u539F\u3002',
    confirmText: '\u4FDD\u7559',
  });
  if (keep) {
    showToast('\u5DF2\u4FDD\u7559\u6574\u7406\u7ED3\u679C');
    return;
  }
  previous.forEach(({ element, x, y }) => setItemPosition(element, x, y));
  fitToContent();
  showToast('\u5DF2\u8FD8\u539F');
}

async function cleanCanvasWithRestore() {
  const previousSnapshot = captureCanvasSnapshot();
  if (!previousSnapshot.elements.length) {
    showToast('当前没有可清理的节点');
    return;
  }
  pushHistory();
  world.innerHTML = '';
  state.connections = [];
  connectionSvgLayer.innerHTML = '';
  setSelected(null);
  resetViewport();
  const keep = await showConfirm({
    title: '画布清理',
    message: '\u662F\u5426\u4FDD\u7559\u6E05\u7406\u540E\u7684\u753B\u5E03\uFF1F\u53D6\u6D88\u5C06\u8FD8\u539F\u3002',
    confirmText: '保留',
  });
  if (keep) {
    showToast('\u5DF2\u4FDD\u7559\u6E05\u7406\u7ED3\u679C');
    return;
  }
  applyCanvasSnapshot(previousSnapshot);
  showToast('\u5DF2\u8FD8\u539F');
}

async function deleteProject() {
  const ok = await showConfirm({
    title: '删除项目',
    message: '\u786E\u5B9A\u8981\u5220\u9664\u9879\u76EE\u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002',
    confirmText: '删除',
  });
  if (!ok) return;
  if (state.currentProjectId) projectRepository.deleteProject(state.currentProjectId);
  state.currentProjectId = null;
  resetCanvasForNewProject();
  renderProjects();
  showToast('\u9879\u76EE\u5DF2\u5220\u9664');
}

async function deleteCanvasFromMenu() {
  const ok = await showConfirm({
    title: '删除画布',
    message: '\u662F\u5426\u5220\u9664\u8BE5\u753B\u5E03\uFF1F\u70B9\u51FB\u201C\u662F\u201D\u5219\u5220\u9664\u8BE5\u753B\u5E03\u5E76\u9000\u5230\u4E3B\u9875\u9762\uFF0C\u70B9\u51FB\u201C\u5426\u201D\u5219\u7EE7\u7EED\u5728\u8BE5\u753B\u5E03\u64CD\u4F5C\u3002',
    confirmText: '\u662F',
    cancelText: '\u5426',
  });
  if (!ok) return;
  if (state.currentProjectId) projectRepository.deleteProject(state.currentProjectId);
  state.currentProjectId = null;
  resetCanvasForNewProject();
  renderProjects();
  showHomePage();
  showToast('\u753B\u5E03\u5DF2\u5220\u9664');
}

function hideContextMenu() {
  contextMenu.classList.remove('show');
}

function hideCanvasContextMenu() {
  canvasContextMenu.classList.remove('show');
}

function hideLogoMenu() {
  logoMenu.classList.remove('open');
  logoButton.setAttribute('aria-expanded', 'false');
}

function toggleLogoMenu() {
  const rect = logoButton.getBoundingClientRect();
  logoMenu.style.left = `${rect.left}px`;
  logoMenu.style.top = `${rect.bottom + 8}px`;
  const open = !logoMenu.classList.contains('open');
  logoMenu.classList.toggle('open', open);
  logoButton.setAttribute('aria-expanded', String(open));
}

function showCanvasContextMenu(event) {
  const point = screenToCanvas(event.clientX, event.clientY);
  openCanvasContextMenu(event.clientX, event.clientY, point);
}

function openCanvasContextMenu(clientX, clientY, canvasPoint) {
  const menuWidth = 190;
  const menuHeight = canvasContextMenu.offsetHeight || 410;
  const left = Math.min(Math.max(clientX, 12), window.innerWidth - menuWidth - 12);
  const top = Math.min(Math.max(clientY, 12), window.innerHeight - menuHeight - 12);
  state.canvasContextMenuPoint = { x: canvasPoint.x, y: canvasPoint.y };
  canvasContextMenu.style.left = `${Math.round(left)}px`;
  canvasContextMenu.style.top = `${Math.round(top)}px`;
  canvasContextMenu.classList.add('show');
}

function openAddNodeMenu(event) {
  const rect = addNodeButton.getBoundingClientRect();
  const canvasPoint = screenToCanvas(rect.left + rect.width / 2, rect.top);
  openCanvasContextMenu(rect.left, rect.top - canvasContextMenu.offsetHeight - 8, canvasPoint);
  event.preventDefault();
  event.stopPropagation();
}

viewport.addEventListener('pointerdown', (event) => {
  hideLogoMenu();
  hideContextMenu();
  hideCanvasContextMenu();
  if (state.activeConnection) return;
  if (event.button === 1 || (event.buttons & 4)) {
    event.preventDefault();
    const now = Date.now();
    if (now - state.lastMiddleClickTime < 320) {
      state.lastMiddleClickTime = 0;
      fitToContent();
      return;
    }
    state.lastMiddleClickTime = now;
    state.isPanning = true;
    state.panStartX = event.clientX;
    state.panStartY = event.clientY;
    state.startX = state.x;
    state.startY = state.y;
    viewport.classList.add('panning');
    viewport.setPointerCapture(event.pointerId);
    return;
  }
  if (event.button === 0 && event.target === viewport) {
    hideConnectionDisconnect();
    startBoxSelect(event);
  }
});

viewport.addEventListener('pointermove', (event) => {
  if (state.activeConnection) {
    updateConnectionDrag(event);
    return;
  }
  if (state.isPanning) {
    state.x = state.startX + event.clientX - state.panStartX;
    state.y = state.startY + event.clientY - state.panStartY;
    updateTransform();
    return;
  }
  updateBoxSelect(event);
});

viewport.addEventListener('pointerup', (event) => {
  if (state.activeConnection) {
    finishConnectionDrag(event);
    return;
  }
  finishBoxSelect();
  state.isPanning = false;
  viewport.classList.remove('panning');
});

viewport.addEventListener('pointercancel', () => {
  if (state.activeConnection) cancelConnectionDrag();
  cancelBoxSelect();
  state.isPanning = false;
  viewport.classList.remove('panning');
});

viewport.addEventListener('auxclick', (event) => {
  if (event.button === 1) event.preventDefault();
});

viewport.addEventListener('dblclick', (event) => {
  if (event.button === 1 || event.buttons === 4) {
    event.preventDefault();
    fitToContent();
    return;
  }
  openCanvasImageImport(event);
});

viewport.addEventListener(
  'wheel',
  (event) => {
    if (state.activeConnection) {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    hideContextMenu();
    const factor = Math.exp(-event.deltaY * 0.0012);
    zoomAtScreenPoint(event.clientX, event.clientY, state.scale * factor);
  },
  { passive: false },
);

viewport.addEventListener('dragenter', (event) => {
  event.preventDefault();
  state.dragDepth += 1;
  viewport.classList.add('dragging-file');
});

viewport.addEventListener('dragover', (event) => {
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
});

viewport.addEventListener('dragleave', (event) => {
  event.preventDefault();
  state.dragDepth = Math.max(0, state.dragDepth - 1);
  if (!state.dragDepth) viewport.classList.remove('dragging-file');
});

viewport.addEventListener('drop', (event) => {
  event.preventDefault();
  state.dragDepth = 0;
  viewport.classList.remove('dragging-file');
  const files = Array.from(event.dataTransfer ? event.dataTransfer.files : []);
  files.filter((file) => file.type.startsWith('image/')).forEach((file, index) => {
    addImage(file, event.clientX + index * 28, event.clientY + index * 28);
  });
  if (!files.length) showToast('没有检测到图片文件');
});

viewport.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  hideLogoMenu();
  hideContextMenu();
  hideCanvasContextMenu();
  const item = event.target.closest('.item');
  if (item) {
    if (!state.selectedElements.has(item)) setSelected(item);
    contextMenu.style.left = `${event.clientX}px`;
    contextMenu.style.top = `${event.clientY}px`;
    contextMenu.classList.add('show');
    return;
  }
  if (event.target === viewport) showCanvasContextMenu(event);
});

document.addEventListener('keydown', (event) => {
  if (handleSaveShortcut(event)) return;
  if (handleUndoShortcut(event)) return;
  if (event.key === 'Delete' && canvasName.getAttribute('contenteditable') !== 'true' && !event.target.closest?.('.text-content')) {
    deleteSelected();
  }
  if (event.key === 'Escape') {
    cancelBoxSelect();
    clearSelection();
    hideContextMenu();
    hideCanvasContextMenu();
    hideLogoMenu();
    confirmCanvasName();
    dialogBackdrop.classList.remove('show');
  }
});

document.addEventListener('pointerdown', (event) => {
  if (!contextMenu.contains(event.target)) hideContextMenu();
  if (!canvasContextMenu.contains(event.target) && !addNodeButton.contains(event.target)) hideCanvasContextMenu();
  if (projectMenu && !projectMenu.contains(event.target) && !event.target.closest('.project-card-menu-button')) hideProjectMenu();
  if (logoButton.contains(event.target) || logoMenu.contains(event.target)) return;
  if (!logoMenu.contains(event.target) && !logoButton.contains(event.target)) hideLogoMenu();
});

window.addEventListener('resize', updateTextFrameEditorPanel);

logoButton.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleLogoMenu();
});
homeButton.addEventListener('click', () => {
  hideLogoMenu();
  goHomeWithSave();
});
projectSaveButton.addEventListener('click', () => {
  hideLogoMenu();
  saveCanvasFromMenu();
});
projectDeleteButton.addEventListener('click', () => {
  hideLogoMenu();
  deleteCanvasFromMenu();
});
backToCanvasButton.addEventListener('click', hideHomePage);
contactSupportButton.addEventListener('click', () => showToast('联系客服功能后续接入'));
homeApiSettingsButton.addEventListener('click', () => openAPISettingsCenter('apis'));
loginButton.addEventListener('click', () => showToast('\u767B\u5F55\u529F\u80FD\u540E\u7EED\u5F00\u53D1'));
projectSearchInput.addEventListener('input', handleProjectSearch);
moreProjectsButton.addEventListener('click', showAllProjectsPage);
batchEditButton.addEventListener('click', toggleBatchEditMode);
batchDeleteButton.addEventListener('click', deleteSelectedProjects);
cancelBatchEditButton.addEventListener('click', cancelBatchEditMode);
backToRecentProjectsButton.addEventListener('click', hideAllProjectsPage);
projectMenuOpen.addEventListener('click', () => {
  const projectId = state.activeProjectMenuId;
  hideProjectMenu();
  if (projectId) openProject(projectId);
});
projectMenuRename.addEventListener('click', renameProjectFromHome);
projectMenuCover.addEventListener('click', changeProjectCover);
projectMenuDuplicate.addEventListener('click', duplicateProjectFromHome);
projectMenuDelete.addEventListener('click', deleteProjectFromHome);
coverUploadInput.addEventListener('change', () => {
  const file = coverUploadInput.files?.[0];
  const projectId = state.pendingCoverProjectId;
  if (!file || !projectId) return;
  if (!file.type.startsWith('image/')) {
    showToast('请选择图片文件');
    return;
  }
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    projectRepository.updateCover(projectId, reader.result);
    state.pendingCoverProjectId = null;
    renderProjects();
    showToast('\u5C01\u9762\u5DF2\u66F4\u65B0');
  });
  reader.readAsDataURL(file);
});
canvasName.addEventListener('click', editCanvasName);
canvasImageImportInput.addEventListener('change', handleCanvasImageImport);
connectionDisconnectButton.addEventListener('pointerenter', () => {
  const connectionId = connectionDisconnectButton.dataset.connectionId;
  if (connectionId) state.hoveredConnectionId = connectionId;
});
connectionDisconnectButton.addEventListener('pointerleave', hideConnectionDisconnectSoon);
connectionDisconnectButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const connectionId = connectionDisconnectButton.dataset.connectionId;
  if (connectionId) {
    pushHistory();
    deleteConnection(connectionId);
    hideConnectionDisconnect();
  }
});
canvasName.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    canvasName.blur();
  }
});
canvasName.addEventListener('blur', confirmCanvasName);
themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
});
saveButton.addEventListener('click', saveWorkflow);
clearButton.addEventListener('click', clearCanvas);
deleteButton.addEventListener('click', undoLastStep);
zoomRange.addEventListener('input', (event) => setZoomFromSlider(event.target.value));
zoomInButton.addEventListener('click', centerZoomIn);
zoomOutButton.addEventListener('click', centerZoomOut);
zoomFitButton.addEventListener('click', fitToContent);
toolbarArrangeButton.addEventListener('click', arrangeCanvas);
toolbarSnapButton.addEventListener('click', () => setSnapToGrid(!state.snapToGrid));
textFrameEditorClose.addEventListener('click', hideTextFrameEditorPanel);
textFrameEditorExpand.addEventListener('click', () => showToast('编辑框展开功能开发中'));
textFrameEditorPanel.querySelectorAll('.text-frame-editor-button:not(.primary)').forEach((button) => {
  button.addEventListener('click', () => showToast('文本处理功能开发中'));
});
textFrameGenerateButton.addEventListener('click', generateTextFromFrameEditor);
designNodeDetailClose.addEventListener('click', hideDesignNodeDetailPanel);
designNodeEditorBack.addEventListener('click', closeDesignNodeEditor);
designNodeEditorView.addEventListener('click', (event) => {
  const actionButton = event.target.closest('[data-design-node-action]');
  if (!actionButton) return;
  handleDesignNodeAction(actionButton.dataset.designNodeAction);
  const nodeId = designNodeEditorView.dataset.nodeId;
  const element = nodeId ? world.querySelector(`[data-node-id="${nodeId}"]`) : null;
  if (element) renderDesignNodeEditor(element);
});
designNodeDetailPanel.addEventListener('click', (event) => {
  const sectionToggle = event.target.closest('[data-detail-toggle]');
  if (sectionToggle) {
    const section = sectionToggle.closest('[data-detail-section]');
    if (section) toggleDesignNodeDetailSection(section);
    return;
  }
  const workAreaButton = event.target.closest('[data-work-area-action-id]');
  if (workAreaButton) {
    runDesignNodeWorkAreaAction(workAreaButton.dataset.workAreaActionId, workAreaButton.dataset.workAreaTaskLabel);
    return;
  }
  const actionButton = event.target.closest('[data-design-node-action]');
  if (!actionButton) return;
  handleDesignNodeAction(actionButton.dataset.designNodeAction);
});
apiSettingsButton.addEventListener('click', () => openAPISettingsCenter('apis'));
apiSettingsClose.addEventListener('click', closeAPISettingsCenter);
apiSettingsOverlay.addEventListener('click', closeAPISettingsCenter);
document.querySelectorAll('[data-api-card-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const card = document.querySelector(`[data-service-card="${button.dataset.apiCardToggle}"]`);
    const expanded = card.classList.toggle('expanded');
    button.textContent = expanded ? '^' : 'v';
  });
});
[gptRelaySelect, gptModelInput, gptTemperatureInput, gptMaxTokensInput].forEach((input) => {
  input.addEventListener('input', () => saveAPISettings());
  input.addEventListener('change', () => saveAPISettings());
});
relayList.addEventListener('input', () => saveAPISettings());
relayList.addEventListener('change', () => saveAPISettings());
relayList.addEventListener('click', (event) => {
  const toggleButton = event.target.closest('[data-relay-key-toggle]');
  if (!toggleButton) return;
  const input = relayList.querySelector(`[data-relay-field="apiKey"][data-relay-id="${toggleButton.dataset.relayKeyToggle}"]`);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
  toggleButton.textContent = input.type === 'password' ? 'show' : 'hide';
});
apiSettingsDrawer.addEventListener('click', (event) => {
  const testButton = event.target.closest('[data-relay-test]');
  if (testButton) testRelayConnection(testButton.dataset.relayTest);
  const deleteButton = event.target.closest('[data-relay-delete]');
  if (deleteButton) deleteRelayStation(deleteButton.dataset.relayDelete);
});
addRelayButton.addEventListener('click', addRelayStation);
apiClearAllButton.addEventListener('click', async () => {
  const confirmed = await showConfirm({
    title: '清除 API 配置',
    message: '\u786E\u5B9A\u6E05\u9664\u6240\u6709 API \u914D\u7F6E\u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002',
    confirmText: '清除',
    cancelText: '取消',
  });
  if (!confirmed) return;
  localStorage.removeItem(AI_CONFIG_STORAGE_KEY);
  localStorage.removeItem(LEGACY_AI_CONFIG_STORAGE_KEY);
  localStorage.setItem(API_CONFIG_CLEARED_STORAGE_KEY, '1');
  apiSettings = createDefaultAPISettings();
  syncAPISettingsForm();
  localStorage.setItem(AI_CONFIG_STORAGE_KEY, JSON.stringify(serializeAPISettings(apiSettings)));
  showToast('API \u914D\u7F6E\u5DF2\u6E05\u9664');
});

createDesignWorkflowButton.addEventListener('click', createFullDesignWorkflowTemplate);
emptyDesignWorkflowButton.addEventListener('click', createFullDesignWorkflowTemplate);

addTextNodeMenuItem.addEventListener('click', () => {
  pushHistory();
  createTextFrameElement({
    x: state.canvasContextMenuPoint.x,
    y: state.canvasContextMenuPoint.y,
  });
  hideCanvasContextMenu();
});
designNodeMenu.addEventListener('click', (event) => {
  const button = event.target.closest('[data-design-node-type]');
  if (!button) return;
  pushHistory();
  const designNodeOffset = world.querySelectorAll('.design-node-item').length * 34;
  createDesignNodeElement({
    nodeType: button.dataset.designNodeType,
    x: state.canvasContextMenuPoint.x + designNodeOffset,
    y: state.canvasContextMenuPoint.y + designNodeOffset,
  });
  hideCanvasContextMenu();
});
addNodeButton.addEventListener('pointerdown', openAddNodeMenu);
addNodeButton.addEventListener('click', openAddNodeMenu);
assetLibraryButton.addEventListener('click', () => showToast('\u8D44\u4EA7\u5E93\u529F\u80FD\u5F85\u5F00\u53D1'));
historyButton.addEventListener('click', () => showToast('\u5386\u53F2\u8BB0\u5F55\u529F\u80FD\u5F85\u5F00\u53D1'));
caseGuideButton.addEventListener('click', () => showToast('\u6848\u4EF6\u6307\u5357\u529F\u80FD\u5F85\u5F00\u53D1'));
menuDelete.addEventListener('click', () => {
  deleteSelected();
  hideContextMenu();
});
menuFit.addEventListener('click', () => {
  fitToContent();
  hideContextMenu();
});

setIconButtons();
loadAPISettings();
initializeDesignNodeDetailSections();
restoreWorkflow();
updateDesignWorkflowEmptyStarter();
updateTransform();
updateEmptyState();
