import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

function decodeNumericHtmlEntities(value) {
  return value.replace(/&#x([0-9A-Fa-f]+);|&#(\d+);/g, (_, hex, dec) =>
    String.fromCodePoint(Number.parseInt(hex || dec, hex ? 16 : 10)),
  );
}

function decodeJsUnicodeEscapes(value) {
  return value.replace(/\\u([0-9A-Fa-f]{4})/g, (_, hex) =>
    String.fromCodePoint(Number.parseInt(hex, 16)),
  );
}

async function readAppSource() {
  const [html, css, js] = await Promise.all([
    readFile(new URL('../index.html', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles.css', import.meta.url), 'utf8'),
    readFile(new URL('../src/app.js', import.meta.url), 'utf8'),
  ]);
  const source = [html, css, js].join('\n');
  return [source, decodeNumericHtmlEntities(source), decodeJsUnicodeEscapes(source)].join('\n');
}

test('app is split into maintainable HTML, CSS, and JS files', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  const js = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  const app = [html, css, js].join('\n');

  assert.match(html, /<link\s+rel="stylesheet"\s+href="src\/styles\.css">/);
  assert.match(html, /<script\s+src="src\/app\.js"><\/script>/);
  assert.doesNotMatch(html, /<style>/);
  assert.doesNotMatch(html, /<script>\s*const /);
  assert.ok(css.length > 10000, 'styles.css should contain extracted app styles');
  assert.ok(js.length > 10000, 'app.js should contain extracted app logic');
  assert.match(app, /\u65E0\u9650\u753B\u5E03/);
  assert.match(app, /lastMiddleClickTime/);
  assert.match(app, /fitToContent/);
  assert.match(app, /event\.key === 'Delete'/);
  assert.match(app, /wheel/);
  assert.match(app, /button\s*===\s*1|buttons\s*&\s*4/);
  assert.match(app, /DataTransfer|dataTransfer/);
  assert.match(app, /FileReader/);
  assert.match(app, /deleteSelected/);
  assert.match(app, /selected/);
});

test('toolbar uses minimalist icon controls and persistent workflow actions', async () => {
  const html = await readAppSource();

  assert.match(html, /未命名画布/);
  assert.match(html, /logo-button/);
  assert.match(html, /回到主页/);
  assert.match(html, /保存项目/);
  assert.match(html, /删除项目/);
  assert.match(html, /保存该画布/);
  assert.match(html, /删除该画布/);
  assert.match(html, /退到主页面/);
  assert.match(html, /goHomeWithSave/);
  assert.match(html, /saveCanvasFromMenu/);
  assert.match(html, /deleteCanvasFromMenu/);
  assert.match(html, /showHomePage/);
  assert.match(html, /home-screen/);
  assert.match(html, /toolbar-group/);
  assert.match(html, /icon-button/);
  assert.match(html, /aria-label="切换为/);
  assert.match(html, /aria-label="保存"/);
  assert.match(html, /aria-label="清空画布"/);
  assert.match(html, /aria-label="撤回上一步"/);
  assert.match(html, /title="撤回上一步 Ctrl\+Z"/);
  assert.match(html, /undoLastStep/);
  assert.match(html, /handleUndoShortcut/);
  assert.match(html, /pushHistory/);
  assert.match(html, /MAX_HISTORY_STEPS\s*=\s*15/);
  assert.match(html, /toolbarArrangeButton/);
  assert.match(html, /toolbarSnapButton/);
  assert.match(html, /aria-label="整理画布"/);
  assert.match(html, /aria-label="网格吸附"/);
  assert.match(html, /setSnapToGrid/);
  assert.match(html, /清空画布内容/);
  assert.match(html, /confirmText:\s*'是'/);
  assert.match(html, /cancelText:\s*'否'/);
  assert.match(html, /handleSaveShortcut/);
  assert.match(html, /ctrlKey/);
  assert.match(html, /metaKey/);
  assert.match(html, /event\.preventDefault\(\)/);
  assert.match(html, /localStorage/);
  assert.match(html, /function saveWorkflow/);
  assert.match(html, /function restoreWorkflow/);
});

test('visual polish includes glass UI, neutral themes, animations, and custom dialogs', async () => {
  const html = await readAppSource();

  assert.match(html, /#f5f5f5/);
  assert.match(html, /#1e1e1e/);
  assert.match(html, /backdrop-filter:\s*blur\(10px\)/);
  assert.match(html, /transition:\s*.*0\.2s ease/);
  assert.match(html, /-apple-system/);
  assert.match(html, /confirm-dialog/);
  assert.match(html, /dialog-backdrop/);
  assert.match(html, /showConfirm/);
  assert.doesNotMatch(html, /window\.confirm|confirm\(/);
});

test('confirmation dialogs use clear yes and no labels', async () => {
  const html = await readAppSource();

  assert.doesNotMatch(html, /confirmText:\s*'\?'/);
  assert.doesNotMatch(html, /cancelText:\s*'\?'/);
  assert.match(html, /confirmText:\s*'\\u662F'/);
  assert.match(html, /cancelText:\s*'\\u5426'/);
});

test('zoom controls are bottom-right horizontal glass controls with slider and fit', async () => {
  const html = await readAppSource();

  assert.match(html, /class="zoom-controls"/);
  assert.match(html, /zoomInButton/);
  assert.match(html, /zoomOutButton/);
  assert.match(html, /zoomFitButton/);
  assert.match(html, /zoomRange/);
  assert.match(html, /type="range"/);
  assert.match(html, /拖动调整画布比例/);
  assert.match(html, /setZoomFromSlider/);
  assert.match(html, /缩放百分比/);
  assert.match(html, /monospace/);
  assert.match(html, /centerZoomIn/);
  assert.match(html, /centerZoomOut/);
  assert.match(html, /0\.1/);
  assert.doesNotMatch(html, /id="fitButton"/);
});

test('canvas elements include selection handles, context menu and bottom tools without floating delete bubble', async () => {
  const html = await readAppSource();

  assert.match(html, /selection-handle/);
  assert.match(html, /#4A90D9/);
  assert.match(html, /pop-in/);
  assert.match(html, /context-menu\.show/);
  assert.match(html, /删除选中元素/);
  assert.doesNotMatch(html, /floatingDeleteButton/);
  assert.doesNotMatch(html, /delete-bubble/);
  assert.doesNotMatch(html, /bottom-left-tools/);
  assert.doesNotMatch(html, /画布辅助工具/);
  assert.match(html, /bottom-center-tools/);
  assert.match(html, /添加节点/);
  assert.match(html, /资产库/);
  assert.match(html, /历史记录/);
  assert.match(html, /案件指南/);
  assert.match(html, /整理画布/);
  assert.match(html, /网格吸附/);
});

test('canvas supports drag box selection for multiple nodes', async () => {
  const html = await readAppSource();

  assert.match(html, /class="selection-box"/);
  assert.match(html, /selectedElements:\s*new Set\(\)/);
  assert.match(html, /isBoxSelecting:\s*false/);
  assert.match(html, /boxSelectStart:\s*\{\s*x:\s*0,\s*y:\s*0\s*\}/);
  assert.match(html, /function setSelectedElements/);
  assert.match(html, /function clearSelection/);
  assert.match(html, /function startBoxSelect/);
  assert.match(html, /function updateBoxSelect/);
  assert.match(html, /function finishBoxSelect/);
  assert.match(html, /function cancelBoxSelect/);
  assert.match(html, /function getSelectionBoxCanvasBounds/);
  assert.match(html, /function getItemCanvasBounds/);
  assert.match(html, /function boundsIntersect/);
  assert.match(html, /BOX_SELECT_THRESHOLD\s*=\s*4/);
  assert.match(html, /deleteConnectionsForNode\(element\.dataset\.nodeId\)/);
  assert.match(html, /element\.remove\(\)/);
});

test('canvas imports local images from a left double click on blank space', async () => {
  const html = await readAppSource();

  assert.match(html, /id="canvasImageImportInput"[^>]*type="file"[^>]*accept="image\/\*"/);
  assert.match(html, /multiple/);
  assert.match(html, /pendingImageImportPoint:\s*null/);
  assert.match(html, /function openCanvasImageImport/);
  assert.match(html, /function handleCanvasImageImport/);
  assert.match(html, /event\.button === 0 && event\.target === viewport/);
  assert.match(html, /state\.pendingImageImportPoint = \{ clientX:\s*event\.clientX,\s*clientY:\s*event\.clientY \}/);
  assert.match(html, /canvasImageImportInput\.click\(\)/);
  assert.match(html, /Array\.from\(canvasImageImportInput\.files \|\| \[\]\)/);
  assert.match(html, /files\.filter\(\(file\) => file\.type\.startsWith\('image\/'\)\)/);
  assert.match(html, /addImage\(file,\s*state\.pendingImageImportPoint\.clientX \+ index \* 28,\s*state\.pendingImageImportPoint\.clientY \+ index \* 28\)/);
  assert.match(html, /canvasImageImportInput\.value = ''/);
});

test('canvas interaction polish supports default cursor, strong selection and group dragging', async () => {
  const html = await readAppSource();

  assert.match(html, /\.viewport\s*\{[^}]*cursor:\s*default/s);
  assert.match(html, /\.item\s*\{[^}]*cursor:\s*default/s);
  assert.match(html, /\.item\.selected:hover,\s*\.item\.is-selected:hover\s*\{[^}]*cursor:\s*grab/s);
  assert.match(html, /\.item\.dragging,\s*\.item\.selected\.dragging,\s*\.item\.is-selected\.dragging\s*\{[^}]*cursor:\s*grabbing/s);
  assert.match(html, /border:\s*3px solid #3B82F6/);
  assert.match(html, /box-shadow:\s*0 0 0 5px rgba\(59,\s*130,\s*246,\s*0\.25\)/);
  assert.match(html, /groupDragStarts:\s*new Map\(\)/);
  assert.match(html, /function prepareGroupDrag/);
  assert.match(html, /function moveDraggedSelection/);
  assert.match(html, /state\.selectedElements\.has\(element\)/);
});

test('right click text processing menu creates resizable placeholder frame nodes', async () => {
  const html = await readAppSource();

  assert.match(html, /id="canvasContextMenu"/);
  assert.match(html, /id="addTextNodeMenuItem"/);
  assert.match(html, /<button id="addTextNodeMenuItem" type="button"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true">/);
  assert.match(html, /<\/svg>文本处理<\/button>/);
  assert.match(html, /更多功能开发中/);
  assert.match(html, /function showCanvasContextMenu/);
  assert.match(html, /function hideCanvasContextMenu/);
  assert.match(html, /function createTextFrameElement/);
  assert.match(html, /function getAdaptiveTextFrameSize/);
  assert.match(html, /function clampTextFramePositionToViewport/);
  assert.match(html, /className = 'item text-frame-item'/);
  assert.match(html, /dataset\.type = 'text-frame'/);
  assert.match(html, /文本节点/);
  assert.match(html, /自己编写内容/);
  assert.match(html, /文生视频/);
  assert.match(html, /图片反推提示词/);
  assert.match(html, /文字生音乐/);
  assert.match(html, /\.text-frame-placeholder\s*\{[^}]*align-self:\s*start/s);
  assert.match(html, /\.text-frame-options\s*\{[^}]*align-self:\s*end/s);
  assert.match(html, /\.text-frame-options\s*\{[^}]*justify-self:\s*start/s);
  assert.match(html, /\.text-frame-options\s*\{[^}]*font-size:\s*38px/s);
  assert.match(html, /\.text-frame-options-title\s*\{[^}]*font-size:\s*32px/s);
  assert.match(html, /\.text-frame-option \.icon\s*\{[^}]*width:\s*38px/s);
  assert.match(html, /resize-handle/);
  assert.match(html, /function attachResizeEvents/);
  assert.match(html, /function setItemSize/);
  assert.match(html, /const size = data\.width && data\.height \? data : getAdaptiveTextFrameSize\(\)/);
  assert.match(html, /setItemSize\(element,\s*size\.width,\s*size\.height\)/);
  assert.match(html, /type:\s*element\.dataset\.type/);
  assert.match(html, /width:\s*element\.offsetWidth/);
  assert.match(html, /case 'text-frame':\s*createTextFrameElement/);
});

test('text processing frame defaults to compact card size and resizes proportionally', async () => {
  const html = await readAppSource();

  assert.match(html, /TEXT_FRAME_CARD_WIDTH\s*=\s*260/);
  assert.match(html, /TEXT_FRAME_CARD_HEIGHT\s*=\s*260/);
  assert.match(html, /return \{\s*width:\s*TEXT_FRAME_CARD_WIDTH,\s*height:\s*TEXT_FRAME_CARD_HEIGHT,\s*\}/);
  assert.match(html, /\.text-frame-title\s*\{[^}]*font-size:\s*clamp\(10px,\s*5%,\s*13px\)/s);
  assert.match(html, /\.text-frame-content\s*\{[^}]*gap:\s*clamp\(8px,\s*8%,\s*28px\)/s);
  assert.match(html, /\.text-frame-content\s*\{[^}]*padding:\s*clamp\(16px,\s*12%,\s*48px\)\s*clamp\(14px,\s*10%,\s*28px\)\s*clamp\(14px,\s*10%,\s*28px\)/s);
  assert.match(html, /\.text-frame-options\s*\{[^}]*font-size:\s*clamp\(18px,\s*14%,\s*38px\)/s);
  assert.match(html, /\.text-frame-options-title\s*\{[^}]*font-size:\s*clamp\(16px,\s*12%,\s*32px\)/s);
  assert.match(html, /state\.resizeStart\.aspectRatio/);
  assert.match(html, /element\.dataset\.type === 'text-frame'/);
  assert.match(html, /Math\.abs\(deltaX\)\s*>=\s*Math\.abs\(deltaY\)/);
  assert.match(html, /nextHeight = nextWidth \/ state\.resizeStart\.aspectRatio/);
  assert.match(html, /nextWidth = nextHeight \* state\.resizeStart\.aspectRatio/);
});

test('selected text processing frame shows a lower editor panel placeholder', async () => {
  const html = await readAppSource();

  assert.match(html, /id="textFrameEditorPanel"/);
  assert.match(html, /class="text-frame-editor-panel"/);
  assert.match(html, /text-frame-editor-textarea/);
  assert.match(html, /输入文本处理命令/);
  assert.match(html, /Gemini 3 Flash Preview/);
  assert.match(html, /提示词 0/);
  assert.match(html, /无上游文本/);
  assert.match(html, /未接图片/);
  assert.match(html, /分镜图片/);
  assert.match(html, /生成/);
  assert.match(html, /function isTextFrameSelected/);
  assert.match(html, /function getActiveTextFrameForGeneration/);
  assert.match(html, /function updateTextFrameEditorPanel/);
  assert.match(html, /function hideTextFrameEditorPanel/);
  assert.match(html, /state\.selectedElement\.dataset\.type === 'text-frame'/);
  assert.match(html, /document\.querySelector\('\.text-frame-item\.selected,\s*\.text-frame-item\.is-selected'\)/);
  assert.match(html, /textFrameEditorPanel\.classList\.add\('show'\)/);
  assert.match(html, /textFrameEditorPanel\.classList\.remove\('show'\)/);
  assert.match(html, /updateTextFrameEditorPanel\(\)/);
});

test('canvas provides relay-station API settings center with service catalog', async () => {
  const html = await readAppSource();

  assert.match(html, /id="apiSettingsButton"/);
  assert.match(html, /id="homeApiSettingsButton"/);
  assert.match(html, /aria-label="打开 API 设置中心"/);
  assert.match(html, /id="apiSettingsOverlay"/);
  assert.match(html, /id="apiSettingsDrawer"/);
  assert.match(html, /API 设置中心/);
  assert.match(html, /我的中转站/);
  assert.match(html, /可用 AI 服务/);
  assert.match(html, /data-relay-card="default"/);
  assert.match(html, /id="defaultRelayNameInput"/);
  assert.match(html, /value="默认中转站/);
  assert.match(html, /id="defaultRelayUrlInput"/);
  assert.match(html, /placeholder="https:\/\/你的默认中转站地址\.com\/v1"/);
  assert.match(html, /官方推荐中转站，稳定可靠/);
  assert.match(html, /id="defaultRelayApiKeyInput"[^>]*type="password"/);
  assert.match(html, /data-relay-key-toggle="default"/);
  assert.match(html, /id="addRelayButton"/);
  assert.match(html, /\+ 添加中转站/);
  assert.match(html, /function createRelayCard/);
  assert.match(html, /function addRelayStation/);
  assert.match(html, /function deleteRelayStation/);
  assert.match(html, /function getRelayConfigForService/);
  assert.match(html, /API_RELAY_DEFAULT_URL/);
  assert.match(html, /AI_SERVICE_CATALOG/);
  assert.match(html, /文生文/);
  assert.match(html, /文生图/);
  assert.match(html, /文生视频/);
  assert.match(html, /图生视频/);
  assert.match(html, /data-service-card="gpt-5\.5"/);
  assert.match(html, /GPT-5\.5/);
  assert.match(html, /已接入/);
  assert.match(html, /data-service-card="gemini"/);
  assert.match(html, /data-service-card="gpt-image2"/);
  assert.match(html, /data-service-card="veo-text-video"/);
  assert.match(html, /data-service-card="doubao-text-video"/);
  assert.match(html, /data-service-card="kling"/);
  assert.match(html, /data-service-card="grok-text-video"/);
  assert.match(html, /data-service-card="seedance-text-video"/);
  assert.match(html, /data-service-card="veo-image-video"/);
  assert.match(html, /data-service-card="doubao-image-video"/);
  assert.match(html, /data-service-card="grok-image-video"/);
  assert.match(html, /data-service-card="seedance-image-video"/);
  assert.match(html, /data-service-card="nanobanana"/);
  assert.match(html, /Gemini/);
  assert.match(html, /GPT Image2/);
  assert.match(html, /Veo/);
  assert.match(html, /Doubao（豆包）/);
  assert.match(html, /可灵/);
  assert.match(html, /Grok/);
  assert.match(html, /Seedance/);
  assert.match(html, /NanoBanana/);
  assert.match(html, /即将上线/);
  assert.match(html, /id="gptRelaySelect"/);
  assert.match(html, /data-api-field="relayId"/);
  assert.match(html, /Temperature/);
  assert.match(html, /Max Tokens/);
  assert.match(html, /测试连接/);
  assert.match(html, /清除所有配置/);
  assert.match(html, /AI_CONFIG_STORAGE_KEY/);
  assert.match(html, /'_app_config_cache'/);
  assert.match(html, /API_CONFIG_CLEARED_STORAGE_KEY/);
  assert.match(html, /'_app_config_cache_cleared'/);
  assert.match(html, /localStorage\.removeItem\(LEGACY_AI_CONFIG_STORAGE_KEY\)/);
  assert.match(html, /localStorage\.setItem\(API_CONFIG_CLEARED_STORAGE_KEY,\s*'1'\)/);
  assert.match(html, /API_SERVICE_DEFINITIONS/);
  assert.match(html, /function encodeSensitiveValue/);
  assert.match(html, /function decodeSensitiveValue/);
  assert.match(html, /function loadAPISettings/);
  assert.match(html, /function saveAPISettings/);
  assert.match(html, /function getAPIConfig\(serviceName\)/);
  assert.match(html, /localStorage\.setItem\(AI_CONFIG_STORAGE_KEY/);
  assert.match(html, /function openAPISettingsCenter/);
  assert.match(html, /function closeAPISettingsCenter/);
  assert.match(html, /async function testRelayConnection/);
  assert.match(html, /const config = getAPIConfig\('gpt-5\.5'\) \|\| \{\}/);
  assert.match(html, /function getOpenAIBaseURLFromCompletionURL/);
  assert.match(html, /function getRelayAPIBaseCandidates/);
  assert.match(html, /function tryOpenAICompatibleRequest/);
  assert.match(html, /getRelayAPIBaseCandidates\(relay\.baseUrl\)/);
  assert.match(html, /relay\.baseUrl = getOpenAIBaseURLFromCompletionURL\(candidateResult\.request\.url\)/);
  assert.match(html, /const content = config\.parseResponse\(result\.data\)/);
  assert.match(html, /当前模型没有返回可用文本，请检查模型名称是否可用/);
  assert.match(html, /AI 生成失败：响应中没有可用文本内容/);
});

test('text frame editor writes AI output back into the selected text frame', async () => {
  const html = await readAppSource();

  assert.match(html, /id="textFramePromptInput"/);
  assert.match(html, /id="textFrameGenerateButton"/);
  assert.match(html, /function buildOpenAICompatibleRequest/);
  assert.match(html, /function extractAITextContent/);
  assert.match(html, /function looksLikeHTMLDocument/);
  assert.match(html, /function parseOpenAICompatibleResponse/);
  assert.match(html, /function buildGeminiRequest/);
  assert.match(html, /function parseGeminiResponse/);
  assert.match(html, /const config = getAPIConfig\('gpt-5\.5'\)/);
  assert.match(html, /const relay = getRelayConfigForService\('gpt-5\.5'\)/);
  assert.match(html, /buildOpenAICompatibleURL\(config\)/);
  assert.match(html, /getRelayAPIBaseCandidates\(config\.apiUrl\)/);
  assert.match(html, /Authorization:\s*`Bearer \$\{config\.apiKey\}`/);
  assert.match(html, /'Content-Type':\s*'application\/json'/);
  assert.match(html, /AI_SYSTEM_PROMPT/);
  assert.match(html, /设计辅助AI/);
  assert.match(html, /temperature:\s*config\.temperature/);
  assert.match(html, /max_tokens:\s*config\.maxTokens/);
  assert.match(html, /choices\?\.\[0\]\?\.message\?\.content/);
  assert.match(html, /choices\?\.\[0\]\?\.text/);
  assert.match(html, /choices\?\.\[0\]\?\.delta\?\.content/);
  assert.match(html, /data\?\.output_text/);
  assert.match(html, /data\?\.output/);
  assert.match(html, /data\?\.content/);
  assert.match(html, /data\?\.data/);
  assert.match(html, /data\?\.rawText/);
  assert.match(html, /中转站地址返回了网页 HTML，请填写 API 地址（通常以 \/v1 结尾）/);
  assert.match(html, /function readAIErrorMessage/);
  assert.match(html, /AI 生成失败（HTTP \$\{result\?\.response\?\.status/);
  assert.match(html, /catch \(error\)/);
  assert.match(html, /error\.message\.startsWith\('AI 生成失败'\)/);
  assert.match(html, /AI 生成失败：响应中没有可用文本内容/);
  assert.match(html, /function generateTextFromFrameEditor/);
  assert.match(html, /const sourceFrame = getActiveTextFrameForGeneration\(\)/);
  assert.match(html, /function setTextFrameGeneratedContent/);
  assert.match(html, /function setTextFrameGenerating/);
  assert.match(html, /function showTextFrameGenerationError/);
  assert.match(html, /function adjustTextFrameHeightToContent/);
  assert.match(html, /\.text-frame-content\s*\{[^}]*grid-template-rows:\s*1fr auto/s);
  assert.match(html, /\.text-frame-content\s*\{[^}]*height:\s*100%/s);
  assert.match(html, /\.text-frame-content\s*\{[^}]*padding:\s*clamp\(16px,\s*12%,\s*48px\)\s*clamp\(14px,\s*10%,\s*28px\)\s*clamp\(14px,\s*10%,\s*28px\)/s);
  assert.match(html, /\.text-frame-output\s*\{[^}]*width:\s*100%/s);
  assert.match(html, /\.text-frame-output\s*\{[^}]*height:\s*100%/s);
  assert.match(html, /font-size:\s*17px/);
  assert.match(html, /line-height:\s*1\.72/);
  assert.doesNotMatch(html, /--text-frame-output-max-width/);
  assert.doesNotMatch(html, /--text-frame-output-max-height/);
  assert.doesNotMatch(html, /max-width:\s*var\(--text-frame-output-max-width\)/);
  assert.doesNotMatch(html, /max-height:\s*var\(--text-frame-output-max-height\)/);
  assert.match(html, /overflow-y:\s*hidden/);
  assert.match(html, /\.text-frame-item\.selected\.has-generated-content \.text-frame-output,\s*\.text-frame-item\.is-selected\.has-generated-content \.text-frame-output\s*\{[^}]*overflow-y:\s*auto/s);
  assert.match(html, /::-webkit-scrollbar/);
  assert.match(html, /text-frame-scroll-fade/);
  assert.match(html, /function updateTextFrameScrollFade/);
  assert.match(html, /function handleTextFrameWheelScroll/);
  assert.match(html, /output\.scrollTop \+= event\.deltaY/);
  assert.match(html, /element\.addEventListener\('wheel',\s*\(event\) => handleTextFrameWheelScroll\(element,\s*event\),\s*\{\s*passive:\s*false\s*\}\)/);
  assert.match(html, /output\.scrollTop \+ output\.clientHeight >= output\.scrollHeight - 2/);
  assert.match(html, /Math\.max\(frame\.offsetHeight,\s*360\)/);
  assert.match(html, /setTextFrameGenerating\(sourceFrame,\s*true\)/);
  assert.match(html, /setTextFrameGeneratedContent\(sourceFrame,\s*content\)/);
  assert.match(html, /classList\.add\('ai-generated-flash'\)/);
  assert.match(html, /生成中\.\.\./);
  assert.match(html, /请先在 API 设置中心配置中转站和 API Key/);
  assert.match(html, /前往设置/);
  assert.match(html, /text-frame-generation-status/);
  assert.match(html, /text-frame-generation-bar/);
  assert.match(html, /text-frame-error-message/);
  assert.match(html, /@keyframes textFrameProgressShimmer/);
  assert.doesNotMatch(html, /function createAIGeneratedTextNode/);
  assert.doesNotMatch(html, /createTextElement\(\{\s*text:\s*content/s);
});

test('canvas nodes support visual ports, SVG connections, persistence and upstream AI inputs', async () => {
  const html = await readAppSource();

  assert.match(html, /id="connectionSvgLayer"/);
  assert.match(html, /class="connection-svg-layer"/);
  assert.match(html, /connections:\s*\[\]/);
  assert.match(html, /activeConnection:\s*null/);
  assert.match(html, /MAX_INPUT_PORTS\s*=\s*5/);
  assert.match(html, /function createNodeId/);
  assert.match(html, /function ensureNodeIdentity/);
  assert.match(html, /function attachNodePorts/);
  assert.match(html, /function syncNodeInputPorts/);
  assert.match(html, /function syncAllNodePorts/);
  assert.match(html, /NODE_PORT_THEMES\s*=\s*\{/);
  assert.match(html, /image:\s*\{[^}]*color:\s*'#3B82F6'/s);
  assert.match(html, /text:\s*\{[^}]*color:\s*'#10B981'/s);
  assert.match(html, /video:\s*\{[^}]*color:\s*'#8B5CF6'/s);
  assert.match(html, /inputTitle:\s*'\\u62D6\\u5230\\u8FD9\\u91CC\\u8FDE\\u63A5'/);
  assert.match(html, /outputTitle:\s*'\\u4ECE\\u8FD9\\u91CC\\u62D6\\u51FA\\u8FDE\\u7EBF'/);
  assert.match(html, /function getNodePortTheme/);
  assert.match(html, /function applyNodePortTheme/);
  assert.match(html, /function getConnectionColor/);
  assert.match(html, /node-port input-port/);
  assert.match(html, /node-port output-port/);
  assert.match(html, /\.node-port\s*\{[^}]*width:\s*34px/s);
  assert.match(html, /\.node-port\s*\{[^}]*height:\s*34px/s);
  assert.match(html, /\.node-port::before,\s*\.node-port::after/);
  assert.match(html, /\.node-port::before\s*\{[^}]*width:\s*15px/s);
  assert.match(html, /\.node-port::after\s*\{[^}]*height:\s*15px/s);
  assert.match(html, /--node-port-outside-offset:\s*22px/);
  assert.match(html, /NODE_PORT_OUTSIDE_OFFSET\s*=\s*22/);
  assert.match(html, /\.node-port\.input-port\s*\{[^}]*left:\s*calc\(0px - var\(--node-port-outside-offset\)\)/s);
  assert.match(html, /\.node-port\.output-port\s*\{[^}]*left:\s*calc\(100% \+ var\(--node-port-outside-offset\)\)/s);
  assert.match(html, /title = theme\.inputTitle/);
  assert.match(html, /title = theme\.outputTitle/);
  assert.match(html, /setAttribute\('aria-label',\s*theme\.inputTitle\)/);
  assert.match(html, /setAttribute\('aria-label',\s*theme\.outputTitle\)/);
  assert.match(html, /style\.setProperty\('--node-port-color',\s*theme\.color\)/);
  assert.match(html, /style\.setProperty\('--node-port-glow',\s*theme\.glow\)/);
  assert.match(html, /style\.setProperty\('--connection-color',\s*getConnectionColor\(connection\)\)/);
  assert.match(html, /\.item:hover \.node-ports/);
  assert.match(html, /\.viewport\.is-connecting \.node-ports/);
  assert.match(html, /function startConnectionDrag/);
  assert.match(html, /function updateConnectionDrag/);
  assert.match(html, /function finishConnectionDrag/);
  assert.match(html, /function cancelConnectionDrag/);
  assert.match(html, /startConnectionDrag\(event,\s*element,\s*'input'/);
  assert.match(html, /startConnectionDrag\(event,\s*element,\s*'output'/);
  assert.match(html, /function findOutputPortFromPoint/);
  assert.match(html, /targetInputPortIndex:\s*portType === 'input' \? targetPort\.dataset\.portIndex : null/);
  assert.match(html, /sourcePortType:\s*portType/);
  assert.match(html, /function createConnection/);
  assert.match(html, /function deleteConnection/);
  assert.match(html, /function deleteConnectionsForNode/);
  assert.match(html, /function getNextAvailableInputPortIndex/);
  assert.match(html, /function renderConnections/);
  assert.match(html, /function getPortCanvasPoint/);
  assert.match(html, /return \{ x: x \+ width,\s*y:\s*y \+ height \/ 2 \}/);
  assert.match(html, /return \{ x,\s*y:\s*y \+ height \* topRatio \}/);
  assert.match(html, /state\.activeConnection\.sourcePortType === 'input'/);
  assert.match(html, /getNextAvailableInputPortIndex\(state\.activeConnection\.sourceNodeId\)/);
  assert.match(html, /createConnection\(targetNode\.dataset\.nodeId,\s*state\.activeConnection\.sourceNodeId,\s*targetPortIndex\)/);
  assert.match(html, /function buildConnectionPath/);
  assert.match(html, /requestAnimationFrame/);
  assert.match(html, /setAttribute\('vector-effect',\s*'non-scaling-stroke'\)/);
  assert.match(html, /stroke-dasharray/);
  assert.match(html, /#10B981/);
  assert.match(html, /connection-disconnect/);
  assert.match(html, /deleteConnectionsForNode\(element\.dataset\.nodeId\)/);
  assert.match(html, /function serializeConnections/);
  assert.match(html, /function restoreConnections/);
  assert.match(html, /connections:\s*serializeConnections\(\)/);
  assert.match(html, /restoreConnections\(snapshot\.connections \|\| \[\]\)/);
  assert.match(html, /function collectUpstreamInputs/);
  assert.match(html, /function buildPromptWithUpstreamInputs/);
  assert.match(html, /type:\s*'image',\s*src:\s*source\.dataset\.src/);
  assert.match(html, /width:\s*Number\(source\.dataset\.originalWidth/);
  assert.match(html, /height:\s*Number\(source\.dataset\.originalHeight/);
  assert.match(html, /collectUpstreamInputs\(sourceFrame\)/);
  assert.match(html, /buildPromptWithUpstreamInputs\(prompt,\s*upstreamInputs\)/);
});

test('connection ports stay discoverable and explain drag direction', async () => {
  const html = await readAppSource();

  assert.match(html, /\.design-node-item\s*\{[^}]*overflow:\s*visible/s);
  assert.match(html, /\.node-ports\s*\{[^}]*opacity:\s*0/s);
  assert.match(html, /\.node-ports\s*\{[^}]*pointer-events:\s*none/s);
  assert.match(html, /\.item:hover \.node-ports/);
  assert.match(html, /\.item\.selected \.node-ports/);
  assert.match(html, /\.viewport\.is-connecting \.node-ports/);
  assert.match(html, /\.node-port\.input-port\s*\{[^}]*opacity:\s*1/s);
  assert.match(html, /\.node-port\.output-port\s*\{[^}]*opacity:\s*1/s);
  assert.match(html, /\.node-port\.output-port\s*\{[^}]*animation:\s*portPulse/s);
  assert.match(html, /@keyframes portPulse/);
  assert.match(html, /\.connection-path\.is-preview\s*\{[^}]*stroke-width:\s*3/s);
  assert.match(html, /\.connection-path\.is-preview\s*\{[^}]*filter:\s*drop-shadow/s);
  assert.match(html, /inputTitle:\s*'\\u62D6\\u5230\\u8FD9\\u91CC\\u8FDE\\u63A5'/);
  assert.match(html, /outputTitle:\s*'\\u4ECE\\u8FD9\\u91CC\\u62D6\\u51FA\\u8FDE\\u7EBF'/);
  assert.match(html, /setAttribute\('aria-label',\s*theme\.inputTitle\)/);
  assert.match(html, /setAttribute\('aria-label',\s*theme\.outputTitle\)/);
});

test('canvas shows one input and one output port while allowing multiple upstream links', async () => {
  const html = await readAppSource();

  assert.match(html, /const count = 1/);
  assert.doesNotMatch(html, /for \(let index = 0; index < count; index \+= 1\)/);
  assert.match(html, /port\.dataset\.portIndex = 'auto'/);
  assert.match(html, /port\.style\.top = '50%'/);
  assert.match(html, /function getNextAvailableInputPortIndex/);
  assert.match(html, /const targetPortIndex = getNextAvailableInputPortIndex\(targetNode\.dataset\.nodeId\)/);
  assert.match(html, /createConnection\(state\.activeConnection\.sourceNodeId,\s*targetNode\.dataset\.nodeId,\s*targetPortIndex\)/);
  assert.match(html, /getConnectionsForInput\(nodeId\)\.length > 0/);
});

test('selected connection delete control tracks zoom and clears on blank canvas click', async () => {
  const html = await readAppSource();

  assert.match(html, /function updateConnectionDisconnectPosition/);
  assert.match(html, /function hideConnectionDisconnect/);
  assert.match(html, /updateTransform\(\)[\s\S]*updateConnectionDisconnectPosition\(\)/);
  assert.match(html, /state\.x \+ midpoint\.x \* state\.scale/);
  assert.match(html, /state\.y \+ midpoint\.y \* state\.scale/);
  assert.match(html, /event\.button === 0 && event\.target === viewport[\s\S]*hideConnectionDisconnect\(\)/);
  assert.match(html, /state\.hoveredConnectionId = null/);
  assert.match(html, /delete connectionDisconnectButton\.dataset\.connectionId/);
});

test('new image and text nodes use compact card-like display constraints without changing source quality', async () => {
  const html = await readAppSource();

  assert.match(html, /--image-node-max-width:\s*520px/);
  assert.match(html, /--image-node-max-height:\s*660px/);
  assert.match(html, /--text-node-width:\s*260px/);
  assert.match(html, /--text-node-min-height:\s*120px/);
  assert.match(html, /--text-node-max-height:\s*330px/);
  assert.match(html, /--text-frame-card-width:\s*260px/);
  assert.match(html, /--text-frame-card-height:\s*260px/);
  assert.match(html, /IMAGE_NODE_MAX_WIDTH\s*=\s*520/);
  assert.match(html, /IMAGE_NODE_MAX_HEIGHT\s*=\s*660/);
  assert.match(html, /TEXT_NODE_WIDTH\s*=\s*260/);
  assert.match(html, /TEXT_NODE_MIN_HEIGHT\s*=\s*120/);
  assert.match(html, /TEXT_NODE_MAX_HEIGHT\s*=\s*330/);
  assert.match(html, /TEXT_FRAME_CARD_WIDTH\s*=\s*260/);
  assert.match(html, /TEXT_FRAME_CARD_HEIGHT\s*=\s*260/);
  assert.match(html, /function getScaledImageNodeSize/);
  assert.match(html, /Math\.min\(1,\s*IMAGE_NODE_MAX_WIDTH \/ sourceWidth,\s*IMAGE_NODE_MAX_HEIGHT \/ sourceHeight\)/);
  assert.match(html, /function getTextNodeSize/);
  assert.match(html, /function adjustTextNodeHeight/);
  assert.match(html, /\.item\.image-item\s*\{[^}]*border-radius:\s*8px/s);
  assert.match(html, /\.item\.image-item\s*\{[^}]*overflow:\s*visible/s);
  assert.match(html, /\.item\.image-item img\s*\{[^}]*border-radius:\s*8px/s);
  assert.match(html, /\.item img\s*\{[^}]*object-fit:\s*contain/s);
  assert.match(html, /\.item img\s*\{[^}]*width:\s*100%/s);
  assert.match(html, /\.item img\s*\{[^}]*height:\s*100%/s);
  assert.match(html, /element\.className = 'item image-item'/);
  assert.match(html, /const size = getScaledImageNodeSize\(data,\s*image\)/);
  assert.match(html, /element\.style\.width = `\$\{size\.width\}px`/);
  assert.match(html, /element\.style\.height = `\$\{size\.height\}px`/);
  assert.match(html, /element\.dataset\.originalWidth = String\(image\.naturalWidth \|\| data\.originalWidth \|\| size\.width\)/);
  assert.match(html, /element\.dataset\.originalHeight = String\(image\.naturalHeight \|\| data\.originalHeight \|\| size\.height\)/);
  assert.match(html, /src:\s*element\.dataset\.src/);
  assert.doesNotMatch(html, /width:\s*DEFAULT_CANVAS_NODE_WIDTH/);
  assert.doesNotMatch(html, /height:\s*DEFAULT_CANVAS_NODE_HEIGHT/);
  assert.match(html, /\.text-item\s*\{[^}]*width:\s*var\(--text-node-width\)/s);
  assert.match(html, /\.text-item\s*\{[^}]*min-height:\s*var\(--text-node-min-height\)/s);
  assert.match(html, /\.text-item\s*\{[^}]*max-height:\s*var\(--text-node-max-height\)/s);
  assert.match(html, /\.text-content\s*\{[^}]*padding:\s*12px 16px/s);
  assert.match(html, /\.text-content\s*\{[^}]*overflow-y:\s*auto/s);
  assert.match(html, /adjustTextNodeHeight\(element\)/);
  assert.match(html, /Math\.min\(TEXT_NODE_MAX_HEIGHT,\s*Math\.max\(TEXT_NODE_MIN_HEIGHT/);
  assert.match(html, /TEXT_FRAME_CARD_WIDTH/);
  assert.match(html, /TEXT_FRAME_CARD_HEIGHT/);
  assert.match(html, /setTextFrameGeneratedContent\(frame,\s*content\)[\s\S]*adjustTextFrameHeightToContent\(frame\)/);
});


test('home page manages multiple canvas projects with search and card actions', async () => {
  const html = await readAppSource();

  assert.match(html, /PROJECTS_STORAGE_KEY/);
  assert.match(html, /无限画布项目库_v1/);
  assert.match(html, /projectRepository/);
  assert.match(html, /currentProjectId/);
  assert.match(html, /contactSupportButton/);
  assert.doesNotMatch(html, /id="newCanvasButton"/);
  assert.match(html, /loginButton/);
  assert.match(html, /projectSearchInput/);
  assert.match(html, /projectsGrid/);
  assert.match(html, /projectMenu/);
  assert.match(html, /打开/);
  assert.match(html, /重命名/);
  assert.match(html, /修改封面/);
  assert.match(html, /创建副本/);
  assert.match(html, /删除/);
  assert.match(html, /createNewCanvas/);
  assert.match(html, /renderProjects/);
  assert.match(html, /openProject/);
  assert.match(html, /renameProjectFromHome/);
  assert.match(html, /changeProjectCover/);
  assert.match(html, /duplicateProjectFromHome/);
  assert.match(html, /deleteProjectFromHome/);
  assert.match(html, /handleProjectSearch/);
  assert.match(html, /coverUploadInput/);
  assert.match(html, /FileReader/);
});

test('projects grid starts with a create card that reuses new canvas flow', async () => {
  const html = await readAppSource();

  assert.match(html, /createProjectCard/);
  assert.match(html, /开始创作/);
  assert.match(html, /project-create-card/);
  assert.match(html, /createProjectCard\.addEventListener\('click', createNewCanvas\)/);
  assert.match(html, /includeCreateCard:\s*true/);
});

test('login action uses a polished account icon instead of arrow text', async () => {
  const html = await readAppSource();

  assert.match(html, /id="loginButton"/);
  assert.match(html, /login-icon/);
  assert.match(html, /aria-hidden="true"/);
  assert.doesNotMatch(html, /id="loginButton"[^>]*>→<\/button>/);
});

test('home page limits recent projects and exposes all projects view', async () => {
  const html = await readAppSource();

  assert.match(html, /MORE_PROJECTS_LIMIT\s*=\s*15/);
  assert.match(html, /moreProjectsButton/);
  assert.match(html, /allProjectsPage/);
  assert.match(html, /allProjectsGrid/);
  assert.match(html, /backToRecentProjectsButton/);
  assert.match(html, /batchEditButton/);
  assert.match(html, /batchDeleteButton/);
  assert.match(html, /cancelBatchEditButton/);
  assert.match(html, /toggleBatchEditMode/);
  assert.match(html, /deleteSelectedProjects/);
  assert.match(html, /selectedProjectIds/);
  assert.match(html, /batch-select-checkbox/);
  assert.match(html, /更多项目/);
  assert.match(html, /批量编辑/);
  assert.match(html, /删除选中/);
  assert.match(html, /项目文件管理/);
  assert.match(html, /返回最近项目/);
  assert.match(html, /showAllProjectsPage/);
  assert.match(html, /hideAllProjectsPage/);
  assert.match(html, /slice\(0,\s*MORE_PROJECTS_LIMIT\)/);
  assert.doesNotMatch(html, /moreProjectsButton\.hidden/);
});


test('all projects page does not expose folder management', async () => {
  const html = await readAppSource();

  assert.doesNotMatch(html, /createFolderButton/);
  assert.doesNotMatch(html, /backFolderButton/);
  assert.doesNotMatch(html, /projectMenuMove/);
  assert.doesNotMatch(html, /activeFolderId/);
  assert.doesNotMatch(html, /createFolder\(/);
  assert.doesNotMatch(html, /moveProjectToFolder/);
  assert.doesNotMatch(html, /showFolderProjects/);
  assert.doesNotMatch(html, /createFolderCardElement/);
  assert.doesNotMatch(html, /includeFolderCards/);
  assert.doesNotMatch(html, /folder-card/);
  assert.match(html, /folderId/);
  assert.doesNotMatch(html, /新建文件夹/);
  assert.doesNotMatch(html, /移动到文件夹/);
  assert.doesNotMatch(html, /移动至文件夹/);
  assert.doesNotMatch(html, /allProjectsRootButton/);
});



test('canvas defines professional design node protocol and lifecycle states', async () => {
  const html = await readAppSource();

  assert.match(html, /DESIGN_NODE_TYPES\s*=\s*\[/);
  assert.match(html, /id:\s*'project-materials'/);
  assert.match(html, /id:\s*'layout-recognition'/);
  assert.match(html, /id:\s*'requirement-reference-analysis'/);
  assert.match(html, /id:\s*'design-language'/);
  assert.match(html, /id:\s*'ai-plan-assistant'/);
  assert.match(html, /id:\s*'space-development'/);
  assert.match(html, /id:\s*'render-development'/);
  assert.match(html, /id:\s*'construction-prep'/);
  assert.match(html, /id:\s*'presentation-output'/);
  assert.match(html, /DESIGN_NODE_STATUS\s*=\s*\{/);
  assert.match(html, /draft:\s*\{/);
  assert.match(html, /generating:\s*\{/);
  assert.match(html, /ready:\s*\{/);
  assert.match(html, /stale:\s*\{/);
  assert.match(html, /failed:\s*\{/);
  assert.match(html, /locked:\s*\{/);
  assert.match(html, /branched:\s*\{/);
  assert.match(html, /DESIGN_NODE_PROTOCOL_FIELDS\s*=\s*\[/);
  assert.match(html, /'inputAssets'/);
  assert.match(html, /'outputAssets'/);
  assert.match(html, /function createDesignNodeProtocol/);
});

test('canvas exposes professional design node menu and card creation', async () => {
  const html = await readAppSource();

  assert.match(html, /designNodeMenu/);
  assert.match(html, /data-design-node-type/);
  [
    'project-materials',
    'layout-recognition',
    'requirement-reference-analysis',
    'design-language',
    'ai-plan-assistant',
    'space-development',
    'render-development',
    'construction-prep',
    'presentation-output',
  ].forEach((type) => assert.match(html, new RegExp(type)));
  assert.match(html, /createDesignNodeElement/);
  assert.match(html, /design-node-item/);
  assert.match(html, /design-node-stage/);
  assert.match(html, /design-node-status/);
  assert.match(html, /createDesignNodeElement[\s\S]*attachNodePorts\(element\)/);
  assert.match(html, /case 'design-node'/);
});

test('professional design node cards show workflow sequence and phase grouping', async () => {
  const html = await readAppSource();

  assert.match(html, /order:\s*1/);
  assert.match(html, /order:\s*9/);
  assert.match(html, /phase:\s*'资料'/);
  assert.match(html, /phase:\s*'分析'/);
  assert.match(html, /phase:\s*'方案'/);
  assert.match(html, /phase:\s*'深化'/);
  assert.match(html, /phase:\s*'交付'/);
  assert.match(html, /function formatDesignNodeOrder/);
  assert.match(html, /formatDesignNodeOrder\(definition\.order\)/);
  assert.match(html, /design-node-order/);
  assert.match(html, /design-node-title-wrap/);
  assert.match(html, /design-node-phase/);
  assert.match(html, /element\.dataset\.workflowOrder = String\(definition\.order\)/);
  assert.match(html, /element\.dataset\.phase = definition\.phase/);
});

test('professional design node cards show readiness and next action hints', async () => {
  const html = await readAppSource();

  assert.match(html, /function getDesignNodeCardHint/);
  assert.match(html, /function updateDesignNodeCardHint/);
  assert.match(html, /function updateAllDesignNodeCardHints/);
  assert.match(html, /design-node-hint/);
  assert.match(html, /design-node-hint-text/);
  assert.match(html, /design-node-action-chip/);
  assert.match(html, /\\u7F3A\\u5C11\\uFF1A/);
  assert.match(html, /\\u53EF\\u751F\\u6210/);
  assert.match(html, /\\u5DF2\\u5B8C\\u6210\\uFF0C\\u53EF\\u7EE7\\u7EED\\u4E0B\\u6E38/);
  assert.match(html, /actionType:\s*'generate'/);
  assert.match(html, /actionType:\s*'edit'/);
  assert.match(html, /actionChip\.dataset\.designNodeAction = 'open-editor'/);
  assert.match(html, /getDesignNodeReadiness\(element\)/);
  assert.match(html, /updateAllDesignNodeCardHints\(\)/);
  assert.match(html, /createConnection\(sourceNodeId,\s*targetNodeId,\s*targetPortIndex,\s*options = \{\}\)[\s\S]*updateAllDesignNodeCardHints\(\)/);
  assert.match(html, /deleteConnection\(connectionId\)[\s\S]*updateAllDesignNodeCardHints\(\)/);
  assert.match(html, /restoreConnections\(connections = \[\]\)[\s\S]*updateAllDesignNodeCardHints\(\)/);
});

test('professional design nodes expose a detail panel with workflow actions', async () => {
  const html = await readAppSource();

  assert.match(html, /id="designNodeDetailPanel"/);
  assert.match(html, /id="designNodeDetailTitle"/);
  assert.match(html, /id="designNodeDetailStage"/);
  assert.match(html, /id="designNodeDetailStatus"/);
  assert.match(html, /id="designNodeDetailInputs"/);
  assert.match(html, /id="designNodeDetailOutputs"/);
  assert.match(html, /id="designNodeDetailVersion"/);
  assert.match(html, /id="designNodeDetailDescription"/);
  assert.match(html, /data-design-node-action="generate"/);
  assert.match(html, /data-design-node-action="edit"/);
  assert.match(html, /data-design-node-action="mark-ready"/);
  assert.match(html, /data-design-node-action="regenerate"/);
  assert.match(html, /function showDesignNodeDetailPanel/);
  assert.match(html, /function updateDesignNodeDetailPanel/);
  assert.match(html, /function hideDesignNodeDetailPanel/);
  assert.match(html, /element\.addEventListener\('dblclick',\s*\(event\) => \{\s*event\.stopPropagation\(\);\s*openDesignNodeEditor\(element\)/s);
});

test('professional design node editor opens only from explicit edit entry', async () => {
  const html = await readAppSource();

  assert.match(html, /element\.addEventListener\('dblclick',\s*\(event\) => \{\s*event\.stopPropagation\(\);\s*openDesignNodeEditor\(element\)/s);
  assert.match(html, /actionChip\.addEventListener\('click',\s*\(event\) => \{\s*event\.stopPropagation\(\);\s*openDesignNodeEditor\(element\)/s);
  assert.doesNotMatch(html, /pointerdown[\s\S]{0,700}element\.dataset\.type === 'design-node'[\s\S]{0,160}openDesignNodeEditor\(element\)/);
});

test('professional design node detail panel shows upstream requirements and readiness', async () => {
  const html = await readAppSource();

  assert.match(html, /DESIGN_NODE_INPUT_RULES\s*=\s*\{/);
  assert.match(html, /'ai-plan-assistant':\s*\[/);
  assert.match(html, /'layout-recognition'/);
  assert.match(html, /'requirement-reference-analysis'/);
  assert.match(html, /'design-language'/);
  assert.match(html, /id="designNodeDetailRequiredInputs"/);
  assert.match(html, /id="designNodeDetailConnectedInputs"/);
  assert.match(html, /id="designNodeDetailMissingInputs"/);
  assert.match(html, /id="designNodeDetailReadiness"/);
  assert.match(html, /function getDesignNodeInputRules/);
  assert.match(html, /function getDesignNodeUpstreamNodes/);
  assert.match(html, /function getDesignNodeReadiness/);
  assert.match(html, /designNodeDetailRequiredInputs\.textContent/);
  assert.match(html, /designNodeDetailConnectedInputs\.textContent/);
  assert.match(html, /designNodeDetailMissingInputs\.textContent/);
  assert.match(html, /designNodeDetailReadiness\.textContent/);
  assert.match(html, /updateOpenDesignNodeDetailPanel/);
  assert.match(html, /createConnection\(sourceNodeId,\s*targetNodeId,\s*targetPortIndex,\s*options = \{\}\)[\s\S]*updateOpenDesignNodeDetailPanel/);
  assert.match(html, /deleteConnection\(connectionId\)[\s\S]*updateOpenDesignNodeDetailPanel/);
});

test('professional design node detail panel edits title status and notes', async () => {
  const html = await readAppSource();

  assert.match(html, /id="designNodeDetailTitleInput"/);
  assert.match(html, /id="designNodeDetailStatusSelect"/);
  assert.match(html, /id="designNodeDetailNotesInput"/);
  assert.match(html, /data-design-node-action="save-basic"/);
  assert.match(html, /function saveDesignNodeDetailBasics/);
  assert.match(html, /protocol\.title = designNodeDetailTitleInput\.value\.trim\(\) \|\| definition\.title/);
  assert.match(html, /protocol\.status = designNodeDetailStatusSelect\.value/);
  assert.match(html, /protocol\.metadata = \{ \.\.\.protocol\.metadata,\s*notes: designNodeDetailNotesInput\.value\.trim\(\) \}/);
  assert.match(html, /element\.dataset\.protocol = JSON\.stringify\(protocol\)/);
  assert.match(html, /element\.dataset\.name = protocol\.title/);
  assert.match(html, /element\.dataset\.status = protocol\.status/);
  assert.match(html, /element\.querySelector\('\.design-node-title'\)\.textContent = protocol\.title/);
  assert.match(html, /element\.querySelector\('\.design-node-status'\)\.textContent = status\.label/);
  assert.match(html, /showToast\('\\u8282\\u70B9\\u57FA\\u7840\\u4FE1\\u606F\\u5DF2\\u4FDD\\u5B58'\)/);
});

test('project materials node captures raw project asset inputs', async () => {
  const html = await readAppSource();

  assert.match(html, /function createId\(prefix = 'id'\)/);
  assert.match(html, /data-detail-section="project-materials-input"/);
  assert.match(html, /id="projectMaterialProjectNameInput"/);
  assert.match(html, /id="projectMaterialProjectTypeInput"/);
  assert.match(html, /id="projectMaterialAreaInput"/);
  assert.match(html, /id="projectMaterialLocationInput"/);
  assert.match(html, /id="projectMaterialStageInput"/);
  assert.match(html, /id="projectMaterialFloorPlanInput"/);
  assert.match(html, /data-design-node-action="save-project-materials"/);
  assert.match(html, /function createProjectMaterialsAsset/);
  assert.match(html, /type:\s*'RawMaterialAsset'/);
  assert.match(html, /protocol\.metadata = \{[\s\S]*projectMaterials:/);
  assert.match(html, /protocol\.outputAssets = \[createProjectMaterialsAsset\(protocol\)\]/);
  assert.match(html, /protocol\.status = 'ready'/);
  assert.match(html, /projectMaterialsInputSection\.hidden = protocol\.nodeType !== 'project-materials'/);
  assert.match(html, /saveProjectMaterialsInput\(\)/);
});

test('layout recognition node captures calibration inputs and draft asset', async () => {
  const html = await readAppSource();

  assert.match(html, /data-detail-section="layout-recognition-input"/);
  assert.match(html, /id="layoutRecognitionKnownDistanceInput"/);
  assert.match(html, /id="layoutRecognitionUnitInput"/);
  assert.match(html, /id="layoutRecognitionFloorHeightInput"/);
  assert.match(html, /id="layoutRecognitionNotesInput"/);
  assert.match(html, /data-design-node-action="save-layout-recognition"/);
  assert.match(html, /data-design-node-action="generate-layout-draft"/);
  assert.match(html, /function createLayoutRecognitionAsset/);
  assert.match(html, /type:\s*'LayoutRecognitionAsset'/);
  assert.match(html, /protocol\.metadata = \{[\s\S]*layoutRecognition:/);
  assert.match(html, /protocol\.outputAssets = \[createLayoutRecognitionAsset\(protocol\)\]/);
  assert.match(html, /protocol\.status = 'ready'/);
  assert.match(html, /layoutRecognitionInputSection\.hidden = protocol\.nodeType !== 'layout-recognition'/);
  assert.match(html, /syncLayoutRecognitionInputSection\(protocol\)/);
  assert.match(html, /saveLayoutRecognitionInput\(\)/);
  assert.match(html, /generateLayoutRecognitionDraft\(\)/);
});

test('professional design nodes open a unified editor view', async () => {
  const html = await readAppSource();

  assert.match(html, /id="designNodeEditorView"/);
  assert.match(html, /id="designNodeEditorTitle"/);
  assert.match(html, /id="designNodeEditorSubtitle"/);
  assert.match(html, /id="designNodeEditorBody"/);
  assert.match(html, /id="designNodeEditorBack"/);
  assert.match(html, /dataset\.designNodeAction = 'open-editor'/);
  assert.match(html, /function openDesignNodeEditor/);
  assert.match(html, /function closeDesignNodeEditor/);
  assert.match(html, /function renderDesignNodeEditor/);
  assert.match(html, /designNodeEditorView\.classList\.add\('show'\)/);
  assert.match(html, /designNodeEditorView\.classList\.remove\('show'\)/);
  assert.match(html, /renderProjectMaterialsEditor\(protocol\)/);
  assert.match(html, /renderLayoutRecognitionEditor\(protocol\)/);
  assert.match(html, /renderRequirementReferenceEditor\(protocol\)/);
  assert.match(html, /renderAiPlanAssistantEditor\(protocol\)/);
  assert.match(html, /openDesignNodeEditor\(element\)/);
});

test('plan phase creates requirement and plan proposal assets from unified editor', async () => {
  const html = await readAppSource();

  assert.match(html, /id:\s*'requirementReferenceClientInput'/);
  assert.match(html, /id:\s*'requirementReferenceFunctionsInput'/);
  assert.match(html, /id:\s*'requirementReferenceStyleInput'/);
  assert.match(html, /id:\s*'requirementReferenceBudgetInput'/);
  assert.match(html, /id:\s*'requirementReferenceTabooInput'/);
  assert.match(html, /id:\s*'requirementReferenceRefsInput'/);
  assert.match(html, /action:\s*'save-requirement-reference'/);
  assert.match(html, /action:\s*'generate-requirement-brief'/);
  assert.match(html, /action:\s*'generate-plan-proposal'/);
  assert.match(html, /function createRequirementReferenceAsset/);
  assert.match(html, /type:\s*'RequirementReferenceAsset'/);
  assert.match(html, /function createPlanProposalAsset/);
  assert.match(html, /type:\s*'PlanProposalAsset'/);
  assert.match(html, /protocol\.metadata = \{[\s\S]*requirementReference:/);
  assert.match(html, /protocol\.metadata = \{[\s\S]*planProposal:/);
  assert.match(html, /protocol\.outputAssets = \[createRequirementReferenceAsset\(protocol\)\]/);
  assert.match(html, /protocol\.outputAssets = \[createPlanProposalAsset\(protocol\)\]/);
  assert.match(html, /renderRequirementReferenceEditor\(protocol\)/);
  assert.match(html, /renderAiPlanAssistantEditor\(protocol\)/);
  assert.match(html, /saveRequirementReferenceInput\(\)/);
  assert.match(html, /generateRequirementBrief\(\)/);
  assert.match(html, /generatePlanProposalDraft\(\)/);
});

test('professional design node workflow actions update status version and output assets', async () => {
  const html = await readAppSource();

  assert.match(html, /function createDesignNodeOutputAsset/);
  assert.match(html, /function commitDesignNodeProtocol/);
  assert.match(html, /function runDesignNodeWorkflowAction/);
  assert.match(html, /protocol\.status = 'generating'/);
  assert.match(html, /setTimeout\(\(\) => \{\s*const latestProtocol = readDesignNodeProtocol\(element\)/s);
  assert.match(html, /latestProtocol\.status = 'ready'/);
  assert.match(html, /latestProtocol\.outputAssets = \[createDesignNodeOutputAsset\(latestProtocol,\s*definition,\s*action\)\]/);
  assert.match(html, /protocol\.version = \(protocol\.version \|\| 1\) \+ 1/);
  assert.match(html, /protocol\.status = 'ready'/);
  assert.match(html, /protocol\.outputAssets = \[createDesignNodeOutputAsset\(protocol,\s*definition,\s*action\)\]/);
  assert.match(html, /commitDesignNodeProtocol\(element,\s*protocol\)/);
  assert.match(html, /updateDesignNodeCardHint\(element\)/);
  assert.match(html, /updateDesignNodeDetailPanel\(element\)/);
  assert.match(html, /showToast\('\\u8282\\u70B9\\u5DF2\\u6807\\u8BB0\\u5B8C\\u6210'\)/);
  assert.match(html, /handleDesignNodeAction\(actionButton\.dataset\.designNodeAction\)/);
});

test('professional design nodes mark ready downstream nodes stale after upstream changes', async () => {
  const html = await readAppSource();

  assert.match(html, /function markDesignNodeDownstreamStale/);
  assert.match(html, /connection\.sourceNodeId === sourceNodeId/);
  assert.match(html, /downstreamProtocol\.status !== 'ready'/);
  assert.match(html, /downstreamProtocol\.status = 'stale'/);
  assert.match(html, /downstreamProtocol\.metadata = \{[\s\S]*\.\.\.downstreamProtocol\.metadata,[\s\S]*staleReason:/);
  assert.match(html, /commitDesignNodeProtocol\(downstreamElement,\s*downstreamProtocol\)/);
  assert.match(html, /updateOpenDesignNodeDetailPanel\(\)/);
  assert.match(html, /markDesignNodeDownstreamStale\(element\)/);
  assert.match(html, /saveDesignNodeDetailBasics[\s\S]*markDesignNodeDownstreamStale\(element\)/);
  assert.match(html, /latestProtocol\.outputAssets = \[createDesignNodeOutputAsset\(latestProtocol,\s*definition,\s*action\)\][\s\S]*markDesignNodeDownstreamStale\(element\)/);
  assert.match(html, /protocol\.version = \(protocol\.version \|\| 1\) \+ 1[\s\S]*markDesignNodeDownstreamStale\(element\)/);
});

test('professional design node detail panel renders output asset details', async () => {
  const html = await readAppSource();

  assert.match(html, /id="designNodeDetailAssetList"/);
  assert.match(html, /class="design-node-asset-list"/);
  assert.match(html, /function formatDesignNodeAssetTime/);
  assert.match(html, /function renderDesignNodeOutputAssetDetails/);
  assert.match(html, /designNodeDetailAssetList\.innerHTML = ''/);
  assert.match(html, /\\u6682\\u65E0\\u8F93\\u51FA\\u8D44\\u4EA7/);
  assert.match(html, /assetCard\.className = 'design-node-asset-card'/);
  assert.match(html, /assetTitle\.textContent = asset\.title \|\| asset\.type/);
  assert.match(html, /assetMeta\.textContent = \[asset\.type,\s*asset\.action,\s*formatDesignNodeAssetTime\(asset\.createdAt\)\]/);
  assert.match(html, /assetSummary\.textContent = asset\.summary \|\| '\\u7ED3\\u6784\\u5316\\u8D44\\u4EA7\\u5DF2\\u751F\\u6210'/);
  assert.match(html, /renderDesignNodeOutputAssetDetails\(protocol\.outputAssets\)/);
});

test('professional design node detail panel renders upstream input asset details', async () => {
  const html = await readAppSource();

  assert.match(html, /id="designNodeDetailInputAssetList"/);
  assert.match(html, /function collectDesignNodeInputAssetDetails/);
  assert.match(html, /function renderDesignNodeInputAssetDetails/);
  assert.match(html, /getDesignNodeUpstreamNodes\(element\)/);
  assert.match(html, /sourceNodeTitle:/);
  assert.match(html, /sourceNodeType:/);
  assert.match(html, /\\u6682\\u65E0\\u8F93\\u5165\\u8D44\\u4EA7/);
  assert.match(html, /assetTitle\.textContent = asset\.title \|\| asset\.type/);
  assert.match(html, /assetMeta\.textContent = \[asset\.sourceNodeTitle,\s*asset\.type,\s*formatDesignNodeAssetTime\(asset\.createdAt\)\]/);
  assert.match(html, /assetSummary\.textContent = asset\.summary \|\| '\\u4E0A\\u6E38\\u7ED3\\u6784\\u5316\\u8D44\\u4EA7'/);
  assert.match(html, /const inputAssets = collectDesignNodeInputAssetDetails\(element\)/);
  assert.match(html, /renderDesignNodeInputAssetDetails\(inputAssets\)/);
});

test('professional design node detail panel renders an AI context summary', async () => {
  const html = await readAppSource();

  assert.match(html, /id="designNodeDetailContextSummary"/);
  assert.match(html, /class="design-node-context-summary"/);
  assert.match(html, /function renderDesignNodeContextSummary/);
  assert.match(html, /designNodeDetailContextSummary\.innerHTML = ''/);
  assert.match(html, /const inputAssetCount = inputAssets\.length/);
  assert.match(html, /const outputAssetCount = Array\.isArray\(protocol\.outputAssets\) \? protocol\.outputAssets\.length : 0/);
  assert.match(html, /missingText = formatDesignNodeTypeList\(readiness\.missingTypes,\s*'\\u5DF2\\u6EE1\\u8DB3'\)/);
  assert.match(html, /readiness\.ready \? '\\u53EF\\u751F\\u6210' : '\\u7B49\\u5F85\\u4E0A\\u6E38'/);
  assert.match(html, /summaryItems\.forEach\(\(item\) =>/);
  assert.match(html, /renderDesignNodeContextSummary\(protocol,\s*definition,\s*status,\s*readiness,\s*inputAssets\)/);
});

test('professional design node detail panel supports collapsible sections', async () => {
  const html = await readAppSource();

  assert.match(html, /data-detail-section="basic"/);
  assert.match(html, /data-detail-section="assets"/);
  assert.match(html, /data-detail-section="output-assets"/);
  assert.match(html, /data-detail-section="input-assets"/);
  assert.match(html, /data-detail-section="context"/);
  assert.match(html, /data-detail-section="actions"/);
  assert.match(html, /data-detail-toggle/);
  assert.match(html, /data-default-collapsed="true"/);
  assert.match(html, /function setDesignNodeDetailSectionCollapsed/);
  assert.match(html, /function initializeDesignNodeDetailSections/);
  assert.match(html, /function toggleDesignNodeDetailSection/);
  assert.match(html, /\.design-node-detail-section\.is-collapsed \.design-node-detail-section-body/);
  assert.match(html, /designNodeDetailPanel\.addEventListener\('click',[\s\S]*toggleDesignNodeDetailSection\(section\)/);
  assert.match(html, /initializeDesignNodeDetailSections\(\)/);
});

test('professional design node detail panel renders type-specific work areas', async () => {
  const html = await readAppSource();

  assert.match(html, /DESIGN_NODE_WORK_AREAS\s*=\s*\{/);
  [
    'project-materials',
    'layout-recognition',
    'requirement-reference-analysis',
    'design-language',
    'ai-plan-assistant',
    'space-development',
    'render-development',
    'construction-prep',
    'presentation-output',
  ].forEach((type) => assert.match(html, new RegExp(`'${type}':\\s*\\{`)));
  assert.match(html, /data-detail-section="work-area"/);
  assert.match(html, /id="designNodeDetailWorkAreaTitle"/);
  assert.match(html, /id="designNodeDetailWorkAreaDescription"/);
  assert.match(html, /id="designNodeDetailWorkAreaList"/);
  assert.match(html, /function getDesignNodeWorkArea/);
  assert.match(html, /function renderDesignNodeWorkArea/);
  assert.match(html, /designNodeDetailWorkAreaTitle\.textContent = workArea\.title/);
  assert.match(html, /designNodeDetailWorkAreaDescription\.textContent = workArea\.description/);
  assert.match(html, /workArea\.items\.forEach\(\(item,\s*index\) =>/);
  assert.match(html, /renderDesignNodeWorkArea\(definition,\s*protocol\)/);
  assert.match(html, /上传原始图纸/);
  assert.match(html, /比例校准/);
  assert.match(html, /对象绑定参考/);
  assert.match(html, /PPT结构/);
});

test('professional design node work area tasks are clickable action entries', async () => {
  const html = await readAppSource();

  assert.match(html, /actionId:\s*'upload-original-drawing'/);
  assert.match(html, /actionId:\s*'scale-calibration'/);
  assert.match(html, /actionId:\s*'bind-object-reference'/);
  assert.match(html, /actionId:\s*'ppt-structure'/);
  assert.match(html, /status:\s*'pending'/);
  assert.match(html, /status:\s*'todo'/);
  assert.match(html, /function getDesignNodeWorkAreaTaskStatusLabel/);
  assert.match(html, /function runDesignNodeWorkAreaAction/);
  assert.match(html, /button\.className = 'design-node-work-area-item'/);
  assert.match(html, /button\.type = 'button'/);
  assert.match(html, /button\.dataset\.workAreaActionId = normalizedItem\.actionId/);
  assert.match(html, /button\.dataset\.workAreaTaskStatus = normalizedItem\.status \|\| 'todo'/);
  assert.match(html, /statusEl\.className = 'design-node-work-area-status'/);
  assert.match(html, /statusEl\.textContent = getDesignNodeWorkAreaTaskStatusLabel\(normalizedItem\.status\)/);
  assert.match(html, /workAreaButton = event\.target\.closest\('\[data-work-area-action-id\]'\)/);
  assert.match(html, /runDesignNodeWorkAreaAction\(workAreaButton\.dataset\.workAreaActionId,\s*workAreaButton\.dataset\.workAreaTaskLabel\)/);
  assert.match(html, /showToast\(`\$\{label\}\\u529F\\u80FD\\u5F85\\u63A5\\u5165`\)/);
});

test('professional design node work area actions append recent history entries', async () => {
  const html = await readAppSource();

  assert.match(html, /data-detail-section="recent-actions"/);
  assert.match(html, /id="designNodeDetailRecentActionsList"/);
  assert.match(html, /function createDesignNodeHistoryEntry/);
  assert.match(html, /function appendDesignNodeHistoryEntry/);
  assert.match(html, /function renderDesignNodeRecentActions/);
  assert.match(html, /protocol\.history = \[createDesignNodeHistoryEntry\(\{ actionId,\s*label,\s*nodeType: protocol\.nodeType \}\),\s*\.\.\.\(protocol\.history \|\| \[\]\)\]/);
  assert.match(html, /status:\s*'placeholder'/);
  assert.match(html, /createdAt:\s*new Date\(\)\.toISOString\(\)/);
  assert.match(html, /commitDesignNodeProtocol\(element,\s*protocol\)/);
  assert.match(html, /renderDesignNodeRecentActions\(protocol\.history\)/);
  assert.match(html, /runDesignNodeWorkAreaAction\(workAreaButton\.dataset\.workAreaActionId,\s*workAreaButton\.dataset\.workAreaTaskLabel\)/);
  assert.match(html, /designNodeDetailRecentActionsList\.innerHTML = ''/);
  assert.match(html, /\\u6682\\u65E0\\u52A8\\u4F5C\\u8BB0\\u5F55/);
});

test('professional design node history persists through serialization and restore', async () => {
  const html = await readAppSource();

  assert.match(html, /protocol:\s*element\.dataset\.protocol \? JSON\.parse\(element\.dataset\.protocol\) : undefined/);
  assert.match(html, /const protocolData = \{ \.\.\.\(data\.protocol \|\| \{\}\), \.\.\.data \}/);
  assert.match(html, /const definition = DESIGN_NODE_TYPES\.find\(\(item\) => item\.id === protocolData\.nodeType\)/);
  assert.match(html, /history:\s*Array\.isArray\(protocolData\.history\) \? protocolData\.history : \[\]/);
  assert.match(html, /metadata:\s*protocolData\.metadata \|\| \{\}/);
  assert.match(html, /case 'design-node': createDesignNodeElement\(element\); break/);
  assert.match(html, /renderDesignNodeRecentActions\(protocol\.history\)/);
});

test('professional design node work area actions move draft nodes into progress', async () => {
  const html = await readAppSource();

  assert.match(html, /['"]in-progress['"]:\s*\{ label:\s*'\\u5904\\u7406\\u4E2D'/);
  assert.match(html, /if \(protocol\.status === 'draft'\) protocol\.status = 'in-progress'/);
  assert.match(html, /const status = DESIGN_NODE_STATUS\[protocol\.status\] \|\| DESIGN_NODE_STATUS\.draft/);
  assert.match(html, /element\.dataset\.status = protocol\.status/);
  assert.match(html, /element\.querySelector\('\.design-node-status'\)\.textContent = status\.label/);
  assert.match(html, /commitDesignNodeProtocol\(element,\s*protocol\)/);
  assert.match(html, /renderDesignNodeRecentActions\(protocol\.history\)/);
});

test('professional design node work area actions persist task progress state', async () => {
  const html = await readAppSource();

  assert.match(html, /workAreaTaskStatuses:\s*protocolData\.workAreaTaskStatuses \|\| \{\}/);
  assert.match(html, /protocol\.workAreaTaskStatuses = \{\s*\.\.\.\(protocol\.workAreaTaskStatuses \|\| \{\}\),\s*\[actionId\]: 'in-progress',\s*\}/s);
  assert.match(html, /normalizedItem\.status = protocol\.workAreaTaskStatuses\?\.\[normalizedItem\.actionId\] \|\| normalizedItem\.status/);
  assert.match(html, /if \(status === 'in-progress'\) return '\\u5904\\u7406\\u4E2D'/);
  assert.match(html, /button\.classList\.toggle\('is-in-progress', normalizedItem\.status === 'in-progress'\)/);
  assert.match(html, /renderDesignNodeWorkArea\(definition,\s*protocol\)/);
});

test('arrange canvas lays out professional design nodes as a workflow map', async () => {
  const html = await readAppSource();

  assert.match(html, /DESIGN_NODE_WORKFLOW_LAYOUT\s*=\s*\[/);
  [
    'project-materials',
    'layout-recognition',
    'requirement-reference-analysis',
    'design-language',
    'ai-plan-assistant',
    'space-development',
    'render-development',
    'construction-prep',
    'presentation-output',
  ].forEach((type) => assert.match(html, new RegExp(`nodeType:\\s*'${type}'`)));
  assert.match(html, /function getDesignNodeWorkflowPosition/);
  assert.match(html, /function arrangeDesignWorkflowNodes/);
  assert.match(html, /function arrangeGridNodes/);
  assert.match(html, /const designNodes = elements\.filter\(\(element\) => element\.dataset\.type === 'design-node'\)/);
  assert.match(html, /if \(designNodes\.length\) arrangeDesignWorkflowNodes\(designNodes\)/);
  assert.match(html, /showConfirm\(\{\s*title:\s*'\\u6574\\u7406\\u753B\\u5E03'/);
  assert.match(html, /confirmText:\s*'\\u4FDD\\u7559'/);
  assert.doesNotMatch(html, /鏁寸悊鐢诲竷/);
  assert.doesNotMatch(html, /淇濈暀/);
});
test('canvas can create the full professional workflow template in one action', async () => {
  const html = await readAppSource();

  assert.match(html, /id="createDesignWorkflowButton"/);
  assert.match(html, /data-action="create-design-workflow"/);
  assert.match(html, /function createFullDesignWorkflowTemplate/);
  assert.match(html, /DESIGN_NODE_TYPES\.forEach\(\(definition\) =>/);
  assert.match(html, /createDesignNodeElement\(\{\s*nodeType:\s*definition\.id/);
  assert.match(html, /arrangeDesignWorkflowNodes\(createdNodes\)/);
  assert.match(html, /createDesignWorkflowButton\.addEventListener\('click',\s*createFullDesignWorkflowTemplate\)/);
  assert.match(html, /showToast\('\\u5DF2\\u751F\\u6210\\u5B8C\\u6574\\u4E13\\u4E1A\\u8BBE\\u8BA1\\u6D41\\u7A0B'\)/);
});

test('empty canvas offers a quick professional workflow starter', async () => {
  const html = await readAppSource();

  assert.match(html, /id="designWorkflowEmptyStarter"/);
  assert.match(html, /id="emptyDesignWorkflowButton"/);
  assert.match(html, /生成专业设计流程/);
  assert.match(html, /function updateDesignWorkflowEmptyStarter/);
  assert.match(html, /world\.querySelectorAll\('\.design-node-item'\)\.length === 0/);
  assert.match(html, /designWorkflowEmptyStarter\.classList\.toggle\('show',\s*shouldShow\)/);
  assert.match(html, /emptyDesignWorkflowButton\.addEventListener\('click',\s*createFullDesignWorkflowTemplate\)/);
  assert.match(html, /createFullDesignWorkflowTemplate[\s\S]*updateDesignWorkflowEmptyStarter\(\)/);
  assert.match(html, /restoreWorkflow\(\)[\s\S]*updateDesignWorkflowEmptyStarter\(\)/);
});

test('add node button opens the canvas menu from normal click interactions', async () => {
  const html = await readAppSource();

  assert.match(html, /function openAddNodeMenu/);
  assert.match(html, /addNodeButton\.addEventListener\('pointerdown',\s*openAddNodeMenu\)/);
  assert.match(html, /addNodeButton\.addEventListener\('click',\s*openAddNodeMenu\)/);
});

test('full professional workflow template creates default upstream connections', async () => {
  const html = await readAppSource();

  assert.match(html, /DESIGN_NODE_WORKFLOW_CONNECTIONS\s*=\s*\[/);
  [
    ["project-materials", "layout-recognition"],
    ["project-materials", "requirement-reference-analysis"],
    ["requirement-reference-analysis", "design-language"],
    ["layout-recognition", "ai-plan-assistant"],
    ["requirement-reference-analysis", "ai-plan-assistant"],
    ["design-language", "ai-plan-assistant"],
    ["ai-plan-assistant", "space-development"],
    ["space-development", "render-development"],
    ["design-language", "render-development"],
    ["layout-recognition", "construction-prep"],
    ["space-development", "construction-prep"],
    ["render-development", "construction-prep"],
    ["requirement-reference-analysis", "presentation-output"],
    ["ai-plan-assistant", "presentation-output"],
    ["render-development", "presentation-output"],
  ].forEach(([source, target]) => {
    assert.match(html, new RegExp(`source:\\s*'${source}',\\s*target:\\s*'${target}'`));
  });
  assert.match(html, /function createDesignWorkflowConnections/);
  assert.match(html, /const nodesByType = new Map\(/);
  assert.match(html, /DESIGN_NODE_WORKFLOW_CONNECTIONS\.forEach\(\(connection,\s*targetPortIndex\) =>/);
  assert.match(html, /createConnection\(sourceNode\.dataset\.nodeId,\s*targetNode\.dataset\.nodeId,\s*targetPortIndex,\s*\{ kind:\s*connection\.kind \}\)/);
  assert.match(html, /createDesignWorkflowConnections\(createdNodes\)/);
});

test('professional workflow keeps system dependencies hidden and renders only user links on canvas', async () => {
  const html = await readAppSource();

  assert.match(html, /kind:\s*'system-primary'/);
  assert.match(html, /kind:\s*'system-auxiliary'/);
  assert.match(html, /kind:\s*options\.kind \|\| 'user-link'/);
  assert.match(html, /function shouldRenderConnection/);
  assert.match(html, /return connection\.kind === 'user-link'/);
  assert.match(html, /state\.connections\.filter\(shouldRenderConnection\)\.forEach/);
  assert.match(html, /function getConnectionClassName/);
  assert.match(html, /if \(connection\.kind === 'system-auxiliary'\) return 'connection-path is-auxiliary'/);
  assert.match(html, /path\.setAttribute\('class', getConnectionClassName\(connection\)\)/);
  assert.match(html, /\.connection-path\.is-auxiliary/);
  assert.match(html, /kind:\s*connection\.kind \|\| connection\.visibility \|\| 'user-link'/);
  assert.match(html, /createConnection\(sourceNode\.dataset\.nodeId,\s*targetNode\.dataset\.nodeId,\s*targetPortIndex,\s*\{ kind:\s*connection\.kind \}\)/);
});

test('user-created links are visually distinct and keep label metadata for future editing', async () => {
  const html = await readAppSource();

  assert.match(html, /\.connection-path\.is-user-link/);
  assert.match(html, /\.connection-path\.is-system-primary/);
  assert.match(html, /function getConnectionClassName/);
  assert.match(html, /connection\.kind === 'user-link'/);
  assert.match(html, /return 'connection-path is-user-link'/);
  assert.match(html, /return 'connection-path is-system-primary'/);
  assert.match(html, /path\.setAttribute\('class', getConnectionClassName\(connection\)\)/);
  assert.match(html, /path\.setAttribute\('data-connection-kind', connection\.kind \|\| 'user-link'\)/);
  assert.match(html, /path\.setAttribute\('aria-label', getConnectionLabel\(connection\)\)/);
  assert.match(html, /const title = document\.createElementNS\(SVG_NS,\s*'title'\)/);
  assert.match(html, /path\.appendChild\(title\)/);
  assert.match(html, /function getConnectionLabel/);
  assert.match(html, /if \(connection\.label\) return connection\.label/);
  assert.match(html, /if \(connection\.kind === 'user-link'\) return '\\u7528\\u6237\\u8FDE\\u63A5'/);
  assert.match(html, /label:\s*options\.label \|\| ''/);
  assert.match(html, /note:\s*options\.note \|\| ''/);
  assert.match(html, /label:\s*connection\.label \|\| ''/);
  assert.match(html, /note:\s*connection\.note \|\| ''/);
});

test('canvas explains connection types with a lightweight legend', async () => {
  const html = await readAppSource();

  assert.match(html, /id="connectionLegend"/);
  assert.match(html, /class="connection-legend"/);
  assert.match(html, /aria-label="自由连线说明"/);
  assert.match(html, /用户自由连线/);
  assert.match(html, /手动建立参考、控制、修改关系/);
  assert.match(html, /\.connection-legend/);
  assert.match(html, /\.connection-legend-line\.is-user-link/);
  assert.match(html, /title="用户自由连线：你手动建立的设计逻辑"/);
  assert.doesNotMatch(html, /<span class="connection-legend-text">系统主流程线<\/span>/);
  assert.doesNotMatch(html, /<span class="connection-legend-text">\s*系统辅助依赖/);
});

test('canvas teaches free-link dragging and warns when the target port is missed', async () => {
  const html = await readAppSource();

  assert.match(html, /id="connectionDragHint"/);
  assert.match(html, /class="connection-drag-hint"/);
  assert.match(html, /从节点右侧端口拖到另一个节点左侧端口/);
  assert.match(html, /\.viewport\.is-connecting \.connection-drag-hint/);
  assert.match(html, /function showConnectionMissToast/);
  assert.match(html, /showToast\('\\u8BF7\\u62D6\\u5230\\u53E6\\u4E00\\u4E2A\\u8282\\u70B9\\u7684\\u5DE6\\u4FA7\\u7AEF\\u53E3'\)/);
  assert.match(html, /showConnectionMissToast\(\)/);
});
