// sd-launcher: localhost で起動しているツール（Stable Diffusion WebUI 等）を
// URLタブ（iframe）で開くための最小サンプル。app.tabs.openUrl の呼び出し例。

// 翻訳は locales/ja.json・locales/en.json（manifest の locales）。設定の項目名もここから引くので、1 か所にまとめる（T186）

app.hooks.register('app-started', function () {
  app.ui.addContextMenuItem({
    label: app.i18n.t('sdLauncher.menuLabel'),
    actionHook: 'sd-launcher:open',
    group: app.i18n.t('sdLauncher.menuGroup'),
    sortOrder: 90,
  });
  // タブバー「+」右クリックの URL 入力ダイアログに候補を出す（コア側の直書き候補を置き換え。T103）
  app.tabs.registerUrlSuggestion({
    label: app.settings.get('tab_title') || 'Stable Diffusion WebUI',
    url: app.settings.get('url') || 'http://localhost:7860',
  });
});

app.hooks.register('sd-launcher:open', function () {
  var url = app.settings.get('url') || 'http://localhost:7860';
  var title = app.settings.get('tab_title') || 'Tool';
  app.tabs.openUrl(url, title);
  return { ok: true };
});
