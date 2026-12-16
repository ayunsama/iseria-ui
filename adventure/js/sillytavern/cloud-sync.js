/* ============================================================
   SillyTavern Web — 云同步（WorkBuddy Cloud Service）
   ------------------------------------------------------------
   能力：WorkBuddy 账号登录（OAuth Relay 回调分发）+ 冒险存档云端备份/恢复。
   数据：public.cloud_saves 表，每用户每 slot 一行全量快照（JSONB），
         RLS 限定 owner_id = auth.uid()，客户端永不传 owner_id。
   安全：上传前剥离 settings 里的 API 密钥（apiKey 不落云端）；
         恢复时把云端 settings 的密钥字段替换为本机当前值（覆盖不丢 key）。
   依赖：index.html 先载 CDN SDK（全局 WorkBuddyCloud）与 js/cloud-config.js。
   ============================================================ */
(function (ST) {
  "use strict";

  var cloud = null;

  function cfg() { return window.ISERIA_CLOUD_CONFIG || {}; }

  /** 惰性初始化：endpoint + publishableKey 必传，web 另传 oauthRelayBaseUrl */
  ST.initCloud = function () {
    if (cloud) return cloud;
    var c = cfg();
    if (!c.endpoint || !c.publishableKey) throw new Error("云端配置缺失（ISERIA_CLOUD_CONFIG）");
    if (!window.WorkBuddyCloud) throw new Error("云 SDK 未加载（CDN 脚本缺失或被拦截）");
    cloud = window.WorkBuddyCloud.createWorkBuddyCloud({
      endpoint: c.endpoint,
      oauthRelayBaseUrl: c.oauthRelayBaseUrl,
      publishableKey: c.publishableKey
    });
    return cloud;
  };

  function c() { return ST.initCloud(); }

  /* ---------------- Auth ---------------- */

  ST.cloudGetSession = async function () {
    try {
      var r = await c().auth.getSession();
      return (r && r.data && r.data.session) || null;
    } catch (e) { return null; }
  };

  ST.cloudGetUser = async function () {
    try {
      var r = await c().auth.getUser();
      return (r && r.data && r.data.user) || null;
    } catch (e) { return null; }
  };

  /** 登录按钮：signInWithOAuth 不导航，返回 URL 由页面跳转（同页签，PKCE 本地证明不能丢） */
  ST.cloudSignIn = async function () {
    var back = new URL(location.href);
    back.pathname = "/";
    ["code", "state", "provider"].forEach(function (k) { back.searchParams.delete(k); });
    var r = await c().auth.signInWithOAuth({ provider: "workbuddy", redirectTo: back.toString() });
    if (r && r.error) throw new Error(r.error.message || "登录失败");
    if (r && r.data && r.data.url) location.assign(r.data.url);
    return r;
  };

  ST.cloudSignOut = async function () {
    await c().auth.signOut();
  };

  /**
   * 入口回调分发：有 code/error 则按 provider 处理；否则恢复既有会话。
   * 返回 { session, error } —— session 非空即登录成功；error 非空即登录失败。
   */
  ST.cloudRestoreAuth = async function () {
    var url = new URL(location.href);
    var hasCode = url.searchParams.has("code");
    var hasError = url.searchParams.has("error");
    if (!hasCode && !hasError) {
      var sess = await ST.cloudGetSession();
      return { session: sess, error: null };
    }
    var provider = url.searchParams.get("provider");
    if (provider !== "workbuddy") {
      return { session: null, error: new Error("授权回调缺少有效的登录方式，请重新登录。") };
    }
    var r = await c().auth.handleWorkBuddyCallback();
    for (var i = 0; i < 3; i++) url.searchParams.delete(["code", "state", "provider"][i]);
    history.replaceState(null, "", url.pathname + url.search + url.hash);
    if (r && r.error) return { session: null, error: r.error };
    return { session: (r && r.data) || null, error: null };
  };

  /* ---------------- 存档快照 ---------------- */

  /** 上传前剥离密钥：settings 里 api/secondary 的 apiKey 绝不上云 */
  function stripKeys(backup) {
    if (backup == null) return backup;
    var out = JSON.parse(JSON.stringify(backup));
    if (out && Array.isArray(out.settings)) {
      out.settings.forEach(function (row) {
        var s = row && row.value;
        if (!s || typeof s !== "object") return;
        ["api", "secondary"].forEach(function (k) {
          if (s[k] && typeof s[k] === "object") {
            if ("apiKey" in s[k]) s[k].apiKey = "";
          }
        });
        if (s.agent && typeof s.agent === "object") delete s.agent.debug;
      });
    }
    return out;
  }

  ST.cloudBuildPayload = function () {
    var backup = ST.exportAllData();
    return { version: 2, kind: "iseria-cloud-save", exportedAt: Date.now(), data: stripKeys(backup) };
  };
  ST.cloudStripKeys = stripKeys;   /* 测试钩子：密钥剥离是安全关键路径 */

  /** 上传：有行则 update，无则 insert（客户端永不传 owner_id，DEFAULT auth.uid() + RLS 兜底） */
  ST.cloudUploadSave = async function (slot) {
    slot = slot || "main";
    var session = await ST.cloudGetSession();
    if (!session) throw new Error("尚未登录：请先使用 WorkBuddy 账号登录。");
    var user = await ST.cloudGetUser();
    var payload = ST.cloudBuildPayload();
    var table = c().database.from("cloud_saves");
    var sel = await table.select("id").eq("slot", slot).maybeSingle();
    if (sel.error) throw new Error(sel.error.message || "查询云端存档失败");
    var row = { slot: slot, payload: payload, owner_name: (user && (user.name || (user.user_metadata && user.user_metadata.name))) || null, updated_at: new Date().toISOString() };
    if (sel.data && sel.data.id) {
      var up = await table.update(row).eq("id", sel.data.id);
      if (up.error) throw new Error(up.error.message || "上传失败");
      return { op: "update" };
    }
    var ins = await table.insert(row);
    if (ins.error) throw new Error(ins.error.message || "上传失败");
    return { op: "insert" };
  };

  /** 恢复：拉云端快照 → 云端 settings 的密钥字段用本机当前值回填 → 全量导入本地 */
  ST.cloudDownloadSave = async function (slot) {
    slot = slot || "main";
    var session = await ST.cloudGetSession();
    if (!session) throw new Error("尚未登录：请先使用 WorkBuddy 账号登录。");
    var sel = await c().database.from("cloud_saves").select("payload, updated_at").eq("slot", slot).order("updated_at", { ascending: false }).limit(1).maybeSingle();
    if (sel.error) throw new Error(sel.error.message || "拉取云端存档失败");
    if (!sel.data || !sel.data.payload) throw new Error("云端还没有存档：先在旧设备上传一次。");
    var payload = sel.data.payload;
    if (!payload || payload.kind !== "iseria-cloud-save" || !payload.data) throw new Error("云端存档格式无法识别。");
    var backup = payload.data;
    /* 密钥回填：云端快照不含 apiKey，覆盖 settings 时保留本机密钥 */
    try {
      var local = await ST.exportAllData();
      var localSettings = Array.isArray(local.settings) ? local.settings[0] : null;
      if (localSettings && localSettings.value && Array.isArray(backup.settings) && backup.settings[0]) {
        var ls = localSettings.value, cs = backup.settings[0].value;
        ["api", "secondary"].forEach(function (k) {
          if (ls[k] && cs[k]) {
            if ("apiKey" in ls[k]) cs[k].apiKey = ls[k].apiKey;
            if ("baseUrl" in ls[k] && ls[k].baseUrl) cs[k].baseUrl = ls[k].baseUrl;
            if ("model" in ls[k] && ls[k].model) cs[k].model = ls[k].model;
          }
        });
      }
    } catch (e) { /* 回填失败不阻断恢复：云端本就没有密钥可泄露 */ }
    await ST.importAllData(backup);
    return { exportedAt: payload.exportedAt, updatedAt: sel.data.updated_at };
  };

  /** 云端快照元信息（设置面板显示用） */
  ST.cloudSaveInfo = async function (slot) {
    slot = slot || "main";
    var sel = await c().database.from("cloud_saves").select("updated_at").eq("slot", slot).order("updated_at", { ascending: false }).limit(1).maybeSingle();
    if (sel.error) throw new Error(sel.error.message || "查询失败");
    return sel.data || null;
  };
})(window.ST);
