// 伊瑟利亚 · PVE/PVP 破损古卷演武台 & 蒙特卡洛模拟器（独立可分享外链版）
// 仓库链接: https://github.com/ayunsama/iseria-ui/blob/main/scripts/PVE演武台_独立分享加载器.js
// 特性: 本地缓存秒开 + CDN 多镜像容灾 + 内置「🔄 检查更新」一键热重载
(async function () {
  'use strict';
  const SCRIPT_CACHE_KEY = 'iseria_pve_arena_share_code_v1';
  const DB_CACHE_KEY = 'iseria_pve_db_v3_6';
  const SCRIPT_MIRRORS = [
    'https://cdn.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/PVE竞技场.js',
    'https://fastly.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/PVE竞技场.js',
    'https://testingcf.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/PVE竞技场.js',
    'https://raw.githubusercontent.com/ayunsama/iseria-ui/main/scripts/PVE竞技场.js',
  ];
  const DB_MIRRORS = [
    'https://cdn.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
    'https://fastly.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
    'https://testingcf.jsdelivr.net/gh/ayunsama/iseria-ui@main/scripts/pve_roster_db.js',
    'https://raw.githubusercontent.com/ayunsama/iseria-ui/main/scripts/pve_roster_db.js',
  ];

  const pdoc = (window.parent && window.parent.document) || document;
  const pwin = (window.parent && window.parent.window) || window;

  async function fetchFirst(urls, checkStr) {
    for (const u of urls) {
      try {
        const res = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) continue;
        const txt = await res.text();
        if (txt && (!checkStr || txt.includes(checkStr))) return txt;
      } catch (_e) {}
    }
    return null;
  }

  async function execCode(code) {
    if (!code) return false;
    try {
      (0, eval)(code);
      return true;
    } catch (e) {
      console.warn('[PVE演武台外链] 执行失败:', e);
      return false;
    }
  }

  function cleanupOldDom() {
    for (const id of ['arx-fab', 'arx-backdrop', 'arx-style-v3']) {
      const el = pdoc.getElementById(id);
      if (el) el.remove();
    }
  }

  // 暴露给内置「🔄 检查更新」按钮的一键热更新钩子
  const checkUpdate = async () => {
    const newDb = await fetchFirst(DB_MIRRORS, '__ISERIA_PVE_DB__');
    if (newDb) {
      try { localStorage.setItem(DB_CACHE_KEY, newDb); } catch (_e) {}
      await execCode(newDb);
    }
    const oldCode = (() => { try { return localStorage.getItem(SCRIPT_CACHE_KEY); } catch (_e) { return null; } })();
    const newCode = await fetchFirst(SCRIPT_MIRRORS, '__ISERIA_PVE_ENGINE__');
    if (!newCode) return 'offline';
    if (oldCode && newCode === oldCode) {
      if (pwin && pwin.toastr) pwin.toastr.info('当前已是最新版本！', '伊瑟利亚演武台');
      return 'latest';
    }
    try { localStorage.setItem(SCRIPT_CACHE_KEY, newCode); } catch (_e) {}
    const wasOpen = !!(pdoc.getElementById('arx-backdrop') && pdoc.getElementById('arx-backdrop').classList.contains('open'));
    cleanupOldDom();
    await execCode(newCode);
    if (wasOpen) {
      setTimeout(() => {
        const fab = pdoc.getElementById('arx-fab');
        if (fab) fab.click();
      }, 150);
    }
    if (pwin && pwin.toastr) pwin.toastr.success('✅ 已热更新至最新仓库版本！', '伊瑟利亚演武台');
    return 'reloaded';
  };
  try {
    window.__ISERIA_PVE_CHECK_UPDATE__ = checkUpdate;
    if (pwin && pwin !== window) pwin.__ISERIA_PVE_CHECK_UPDATE__ = checkUpdate;
  } catch (_e) {}

  // 1. 优先从本地缓存秒启动
  let booted = false;
  try {
    const cachedDb = localStorage.getItem(DB_CACHE_KEY);
    if (cachedDb) await execCode(cachedDb);
    const cachedScript = localStorage.getItem(SCRIPT_CACHE_KEY);
    if (cachedScript && cachedScript.includes('__ISERIA_PVE_ENGINE__')) {
      booted = await execCode(cachedScript);
    }
  } catch (_e) {}

  // 2. 无缓存时在线拉取并写入缓存
  if (!booted) {
    const dbCode = await fetchFirst(DB_MIRRORS, '__ISERIA_PVE_DB__');
    if (dbCode) {
      try { localStorage.setItem(DB_CACHE_KEY, dbCode); } catch (_e) {}
      await execCode(dbCode);
    }
    const scCode = await fetchFirst(SCRIPT_MIRRORS, '__ISERIA_PVE_ENGINE__');
    if (scCode) {
      try { localStorage.setItem(SCRIPT_CACHE_KEY, scCode); } catch (_e) {}
      booted = await execCode(scCode);
    }
    if (!booted && pwin && pwin.toastr) {
      pwin.toastr.error('演武台外链加载失败，请检查网络或代理设置', '伊瑟利亚演武台');
    }
    return;
  }

  // 3. 缓存秒开后后台静默检查更新（有新版则缓存并在下次刷新生效，或点击界面「🔄 检查更新」立即热更新）
  setTimeout(async () => {
    try {
      const oldCode = localStorage.getItem(SCRIPT_CACHE_KEY);
      const newCode = await fetchFirst(SCRIPT_MIRRORS, '__ISERIA_PVE_ENGINE__');
      if (newCode && newCode !== oldCode) {
        localStorage.setItem(SCRIPT_CACHE_KEY, newCode);
        const newDb = await fetchFirst(DB_MIRRORS, '__ISERIA_PVE_DB__');
        if (newDb) localStorage.setItem(DB_CACHE_KEY, newDb);
        if (pwin && pwin.toastr) pwin.toastr.info('演武台有新版本，点击顶栏「🔄 检查更新」可立即热更新', '伊瑟利亚演武台');
      }
    } catch (_e) {}
  }, 1500);
})();
