import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('index.html is a complete Chinese single-file infinite canvas app', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

  assert.match(html, /<style>/);
  assert.match(html, /<script>/);
  assert.doesNotMatch(html, /<link\s+rel="stylesheet"/);
  assert.match(html, /无限画布/);
  assert.match(html, /lastMiddleClickTime/);
  assert.match(html, /fitToContent/);
  assert.match(html, /event\.key === 'Delete'/);
  assert.match(html, /wheel/);
  assert.match(html, /button\s*===\s*1|buttons\s*&\s*4/);
  assert.match(html, /DataTransfer|dataTransfer/);
  assert.match(html, /FileReader/);
  assert.match(html, /deleteSelected/);
  assert.match(html, /selected/);
});

test('toolbar uses minimalist icon controls and persistent workflow actions', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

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
  assert.match(html, /保存工作流/);
  assert.match(html, /恢复工作流/);
});

test('visual polish includes glass UI, neutral themes, animations, and custom dialogs', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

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

test('zoom controls are bottom-right horizontal glass controls with slider and fit', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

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

test('canvas elements include selection handles, delete bubble, context menu and bottom tools', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

  assert.match(html, /selection-handle/);
  assert.match(html, /floatingDeleteButton/);
  assert.match(html, /#4A90D9/);
  assert.match(html, /pop-in/);
  assert.match(html, /context-menu\.show/);
  assert.match(html, /删除选中元素/);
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


test('home page manages multiple canvas projects with search and card actions', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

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
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

  assert.match(html, /createProjectCard/);
  assert.match(html, /开始创作/);
  assert.match(html, /project-create-card/);
  assert.match(html, /createProjectCard\.addEventListener\('click', createNewCanvas\)/);
  assert.match(html, /includeCreateCard:\s*true/);
});

test('login action uses a polished account icon instead of arrow text', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

  assert.match(html, /id="loginButton"/);
  assert.match(html, /login-icon/);
  assert.match(html, /aria-hidden="true"/);
  assert.doesNotMatch(html, /id="loginButton"[^>]*>↗<\/button>/);
});

test('home page limits recent projects and exposes all projects view', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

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


test('all projects page supports folders and moving canvas files into folders', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

  assert.match(html, /createFolderButton/);
  assert.match(html, /backFolderButton/);
  assert.match(html, /projectMenuMove/);
  assert.match(html, /activeFolderId/);
  assert.match(html, /createFolder/);
  assert.match(html, /moveProjectToFolder/);
  assert.match(html, /showFolderProjects/);
  assert.match(html, /createFolderCardElement/);
  assert.match(html, /includeFolderCards/);
  assert.match(html, /folder-card/);
  assert.match(html, /folderId/);
  assert.match(html, /新建文件夹/);
  assert.match(html, /移动到文件夹/);
  assert.match(html, /移动至文件夹/);
  assert.doesNotMatch(html, /allProjectsRootButton/);
});
