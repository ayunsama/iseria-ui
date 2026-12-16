/* ============================================================
   伊瑟利亚 · 联机（跑团式回合制）
   ------------------------------------------------------------
   规则：
     · 房主权威 —— 只有房主用自己配置的接口跑主模型，结果广播给所有人，
       世界状态只有一份，不会分叉。
     · 全员就绪 —— 每个成员写完自己的行动点「就绪」，全部就绪后房主才能
       按「推进」。推进时把所有行动合成一条消息交给主模型。
     · 2–4 人，需同时在线（离线成员由房主决定等或踢）。
     · AI 队友 —— 房主给的提示词创建，作为独立成员每回合自己发言。
     · 同步 —— 云端 SDK 无实时通道，房间状态 2 秒轮询一次，靠 version 判断变化。
   数据：public.mp_rooms / public.mp_members（RLS：成员可见，房主可写）
   ============================================================ */
(function (ST) {
  "use strict";

  var POLL_MS = 2000;
  var MAX_PLAYERS = 4;
  var HEARTBEAT_EVERY = 5;        // 每 5 次轮询写一次在线时间，少打云端
  var ONLINE_WINDOW = 20000;      // 20 秒内有心跳视为在线
  var TURN_TAG = "【第 ";
  var AI_CTX_CHARS = 1200;

  var S = {
    on: false,            // 联机开关
    user: null,
    room: null,           // {id, code, title, phase, turn_no, version, host_id...}
    members: [],
    me: null,
    isHost: false,
    versionSeen: -1,
    busy: "",
    err: "",
    timer: null,
    tick: 0,
    panelOpen: false,
    lastStrip: ""
  };

  /* ============================================================
     纯函数区（Node 单测直接调用 MP.__pure）
     ============================================================ */

  /** 房间码：6 位大写字母数字，用户常带空格/小写/连字符，统一归一 */
  function normalizeCode(code) {
    return String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  }

  /** 主要面板：从变量树取，字段名与 variables.js 的 schema 一致 */
  function sheetFromVars(vars) {
    var v = vars || {};
    var pc = v.主角 || {};
    var inf = pc.基础信息 || {};
    var bs = pc.基础状态 || {};
    var at = pc.基础属性 || {};
    var hp = bs.HP || {}, mp = bs.MP || {};
    var status = [];
    Object.keys(bs.自身状态 || {}).slice(0, 4).forEach(function (k) {
      if (k) status.push(String(k));
    });
    return {
      name: inf.姓名 || inf.名称 || "无名者",
      title: inf.职业 || pc.等阶 || "",
      level: Number(bs.总等级) || 1,
      rank: bs.冒险者等级 || "F",
      hp: { cur: Number(hp.当前) || 0, max: Number(hp.最大) || 0 },
      mp: { cur: Number(mp.当前) || 0, max: Number(mp.最大) || 0 },
      attrs: {
        力量: Number(at.力量) || 0, 敏捷: Number(at.敏捷) || 0, 体质: Number(at.体质) || 0,
        智力: Number(at.智力) || 0, 感知: Number(at.感知) || 0, 魅力: Number(at.魅力) || 0
      },
      status: status
    };
  }

  /** 面板压成一行，进提示词用（不给模型看整棵树，只给判定要的几个数） */
  function sheetLine(sheet) {
    if (!sheet) return "";
    var a = sheet.attrs || {};
    var bits = [];
    bits.push(sheet.name + (sheet.title ? "·" + sheet.title : ""));
    bits.push("Lv." + (sheet.level || 1) + " " + (sheet.rank || "F") + "级");
    if (sheet.hp && sheet.hp.max) bits.push("HP " + sheet.hp.cur + "/" + sheet.hp.max);
    if (sheet.mp && sheet.mp.max) bits.push("MP " + sheet.mp.cur + "/" + sheet.mp.max);
    var six = ["力量", "敏捷", "体质", "智力", "感知", "魅力"]
      .map(function (k) { return k.slice(0, 1) + (a[k] == null ? "-" : a[k]); }).join(" ");
    bits.push(six);
    bits.push("状态：" + ((sheet.status && sheet.status.length) ? sheet.status.join("、") : "正常"));
    return bits.join("｜");
  }

  /** 真人成员：AI 队友不参与「就绪」门槛 —— 它们的发言由队长推进时自动补，
      否则一个没接上话的 AI 会把整个回合卡死。 */
  function humans(members) {
    return (members || []).filter(function (m) { return m.role !== "ai"; });
  }

  /** 全员就绪：指所有真人成员；空房间不算就绪 */
  function allReady(members) {
    var list = humans(members);
    if (!list.length) return false;
    for (var i = 0; i < list.length; i++) if (list[i].ready !== true) return false;
    return true;
  }

  /** 缺行动的真人（房间里提示「还差谁」用） */
  function pendingMembers(members) {
    return humans(members).filter(function (m) { return m.ready !== true; });
  }

  function aiCount(members) {
    return (members || []).filter(function (m) { return m.role === "ai"; }).length;
  }

  /** 就绪文案：真人分子/分母，AI 另记 */
  function readyLabel(members) {
    var h = humans(members);
    var r = h.filter(function (m) { return m.ready === true; }).length;
    var s = r + "/" + h.length;
    var a = aiCount(members);
    return a ? s + "（+AI " + a + "）" : s;
  }

  /** 能不能推进：房主 + 行动阶段 + 全员就绪 */
  function canAdvance(room, members, isHost) {
    if (!room || !isHost) return false;
    if (room.phase !== "acting") return false;
    return allReady(members);
  }

  /** 回合文案：把所有成员的行动合成一条 user 消息交给主模型 */
  function composeTurnText(turnNo, entries) {
    var list = (entries || []).filter(function (e) { return e && String(e.action || "").trim(); });
    var out = [];
    out.push(TURN_TAG + (Number(turnNo) || 1) + " 回合 · 联机行动】");
    out.push("以下是本回合小队每名成员各自的行动。请把它们全部纳入同一段叙述，逐人给出结果与彼此的反应，不要只回应其中一人、也不要把不同人的行动混成一个人做的。");
    list.forEach(function (e) {
      var tag = e.role === "ai" ? "（AI 队友）" : "";
      out.push("- " + e.name + tag + "：" + String(e.action).trim());
    });
    return out.join("\n");
  }

  /** AI 队友的系统提示词：只让它写自己这一回合的动作，不许替 GM 叙事 */
  function aiSystemPrompt(name, persona) {
    var p = persona || {};
    var text = String(p.prompt || "").trim();
    return "你是「" + name + "」，一支冒险小队里的同伴，由玩家预设的提示词驱动。\n\n" +
      "## 你的人物设定\n" + (text || "（未填写，按名字与队伍处境自行把握一个可靠的同伴形象。）") + "\n\n" +
      "## 你的职责\n" +
      "只写你自己这一回合做了什么：第一人称，2–4 句，先动作、必要时补一句台词。\n" +
      "不要描写其他队友的动作，不要替主持人（GM）叙述结果与判定，不要输出变量、面板、标签或任何格式标记。\n" +
      "保持人设的语气与立场；不确定的事就做出符合性格的选择，不要反问玩家。";
  }

  function aiUserPrompt(sheet, recent) {
    var bits = [];
    if (sheet) bits.push("你当前的状态：" + sheetLine(sheet));
    if (recent) bits.push("最近发生的事（供你判断处境，不要复述）：\n" + recent);
    bits.push("现在轮到你行动。直接写你的行动。");
    return bits.join("\n\n");
  }

  function memberById(members, id) {
    for (var i = 0; i < (members || []).length; i++) if (members[i].id === id) return members[i];
    return null;
  }

  function isOnline(m, now) {
    if (!m || !m.online_at) return false;
    var t = Date.parse(m.online_at);
    if (!t) return false;
    return (now || Date.now()) - t < ONLINE_WINDOW;
  }

  function displayOf(m) {
    return (m && (m.display_name || (m.persona && m.persona.name))) || "未命名";
  }

  /* ============================================================
     云端调用
     ============================================================ */

  function db() { return ST.initCloud().database; }

  async function rpc(name, args) {
    var r = await db().rpc(name, args || {});
    if (r && r.error) {
      var msg = r.error.message || "云端调用失败";
      throw new Error(translateErr(msg));
    }
    return r.data;
  }

  function translateErr(msg) {
    var m = String(msg || "");
    if (m.indexOf("ROOM_NOT_FOUND") >= 0) return "房间不存在：检查房间码。";
    if (m.indexOf("ROOM_FULL") >= 0) return "房间满了（最多 " + MAX_PLAYERS + " 人）。";
    if (m.indexOf("ROOM_CLOSED") >= 0) return "这个房间已经关闭。";
    if (m.indexOf("NOT_HOST") >= 0) return "只有队长能做这个操作。";
    if (m.indexOf("NOT_SIGNED_IN") >= 0) return "请先用 WorkBuddy 账号登录。";
    return m;
  }

  async function myName() {
    if (!S.user) S.user = await ST.cloudGetUser();
    var u = S.user || {};
    var n = u.name || (u.user_metadata && u.user_metadata.name) || (u.email ? String(u.email).split("@")[0] : "");
    return n || "旅行者";
  }

  /* ============================================================
     状态采纳 / 广播
     ============================================================ */

  function adopt(res) {
    if (!res || !res.room) return;
    S.room = res.room;
    S.members = res.members || [];
    S.me = pickMe(S.members);
    S.isHost = !!(S.room && S.me && S.me.role === "host");
    S.err = "";
  }

  function pickMe(members) {
    for (var i = 0; i < (members || []).length; i++) if (members[i].mine) return members[i];
    return null;
  }

  /** 房间里的 AI 成员（房主端负责替它们生成发言） */
  function aiMembers() {
    return (S.members || []).filter(function (m) { return m.role === "ai"; });
  }

  async function setRoom(patch) {
    if (!S.room) return;
    var row = Object.assign({ updated_at: new Date().toISOString() }, patch || {});
    var r = await db().from("mp_rooms").update(row).eq("id", S.room.id);
    if (r && r.error) throw new Error(translateErr(r.error.message));
    Object.assign(S.room, patch || {});
  }

  async function refresh(silent) {
    if (!S.room) return null;
    var res;
    try {
      res = await rpc("mp_sync", { p_room: S.room.id });
    } catch (e) {
      if (!silent) S.err = String(e.message || e);
      emit();
      return null;
    }
    if (!res || !res.room) {
      /* 房间被解散：本地跟着退出，别让玩家对着空气点按钮 */
      S.room = null; S.members = []; S.me = null; S.isHost = false;
      S.err = "房间已解散。";
      stopLoop();
      emit();
      return null;
    }
    var prevVersion = S.room.version;
    S.room = res.room;
    S.members = res.members || [];
    S.me = pickMe(S.members);
    S.isHost = !!(S.me && S.me.role === "host");
    /* 版本变了：非房主拉一次世界快照（房主自己就是产出方，不用拉） */
    if (S.room.version !== prevVersion && !S.isHost) await pullState();
    S.versionSeen = S.room.version;
    emit();
    return S.room;
  }

  async function pullState() {
    if (!S.room) return false;
    var r = await db().from("mp_rooms").select("state, version, turn_no").eq("id", S.room.id).maybeSingle();
    if (r && r.error) return false;
    var st = r && r.data && r.data.state;
    var chat = st && st.chat;
    if (!chat || !chat.id) return false;
    await applyChat(chat);
    return true;
  }

  /** 把房主那边的世界快照落到本地：覆盖同 id 会话 → 重载 → 切过去 */
  async function applyChat(chat) {
    var cur = ST.store.activeChat();
    if (cur && cur.id === chat.id && Number(cur.updatedAt || 0) >= Number(chat.updatedAt || 0)) return false;
    await ST.saveChat(chat);
    await ST.store.loadAll();
    await ST.store.selectChat(chat.id);
    return true;
  }

  /* ============================================================
     开关 / 登录 / 建房 / 加入
     ============================================================ */

  function isInRoom() { return !!(S.on && S.room); }

  async function enable(on) {
    S.on = !!on;
    if (!on) { await leave(true); stopLoop(); emit(); return; }
    if (!S.user) S.user = await ST.cloudGetUser();
    if (!S.user) {
      S.err = "联机需要 WorkBuddy 账号：请先点「登录」。";
      emit();
      return;
    }
    S.err = "";
    startLoop();
    emit();
  }

  async function signIn() {
    try {
      await ST.cloudSignIn();
    } catch (e) {
      S.err = "登录失败：" + String(e.message || e);
      emit();
    }
  }

  async function ensureAuth() {
    if (S.user) return true;
    S.user = await ST.cloudGetUser();
    return !!S.user;
  }

  async function createRoom(opts) {
    opts = opts || {};
    if (!(await ensureAuth())) throw new Error("请先用 WorkBuddy 账号登录。");
    var name = opts.name || (await myName());
    var chat = ST.store.activeChat();
    var sheet = opts.sheet || sheetFromVars((chat && chat.variables) || {});
    var res = await rpc("mp_create", {
      p_title: opts.title || "未命名小队",
      p_name: name,
      p_sheet: sheet
    });
    adopt(res);
    /* 建房即把当前世界快照挂上：队友一进来看到的和你一样 */
    if (chat) {
      try {
        await setRoom({ state: { chat: chat }, phase: "lobby", version: 1 });
        S.room.version = 1;
        S.versionSeen = 1;
      } catch (e) { /* 快照失败不阻断建房：开始游戏时会再传一次 */ }
    }
    startLoop();
    emit();
    return S.room;
  }

  async function joinRoom(code, opts) {
    opts = opts || {};
    if (!(await ensureAuth())) throw new Error("请先用 WorkBuddy 账号登录。");
    var c = normalizeCode(code);
    if (c.length !== 6) throw new Error("房间码是 6 位字母数字。");
    var name = opts.name || (await myName());
    var chat = ST.store.activeChat();
    var sheet = sheetFromVars((chat && chat.variables) || {});
    var res = await rpc("mp_join", { p_code: c, p_name: name, p_sheet: sheet });
    adopt(res);
    S.versionSeen = S.room.version;
    await pullState();
    startLoop();
    emit();
    return S.room;
  }

  async function leave(silent) {
    if (S.room) {
      try { await rpc("mp_leave", { p_room: S.room.id }); } catch (e) { /* 网络问题也允许本地退出 */ }
    }
    S.room = null; S.members = []; S.me = null; S.isHost = false;
    S.versionSeen = -1;
    if (!silent) { S.on = false; stopLoop(); }
    emit();
  }

  /* ============================================================
     行动 / 就绪 / 推进
     ============================================================ */

  async function submitAction(text) {
    if (!S.room || !S.me) throw new Error("你不在房间里。");
    var t = String(text || "").trim();
    if (!t) return;
    if (S.room.phase === "resolving") throw new Error("队长正在推进，等这一回合出结果。");
    var r = await db().from("mp_members")
      .update({ action: t, ready: true, online_at: new Date().toISOString() })
      .eq("id", S.me.id);
    if (r && r.error) throw new Error(translateErr(r.error.message));
    await refresh(true);
  }

  async function setReady(flag) {
    if (!S.me) return;
    var patch = { ready: !!flag, online_at: new Date().toISOString() };
    if (!flag) patch.action = null;
    var r = await db().from("mp_members").update(patch).eq("id", S.me.id);
    if (r && r.error) throw new Error(translateErr(r.error.message));
    await refresh(true);
  }

  async function addAI(opts) {
    opts = opts || {};
    if (!S.isHost) throw new Error("只有队长可以加 AI 队友。");
    var name = String(opts.name || "").trim();
    if (!name) throw new Error("给 AI 队友起个名字。");
    var res = await rpc("mp_add_ai", {
      p_room: S.room.id,
      p_name: name,
      p_persona: {
        prompt: String(opts.prompt || "").trim(),
        avatar: opts.avatar || "",
        sheet: opts.sheet || null
      }
    });
    adopt(res);
    emit();
  }

  async function removeMember(id) {
    if (!S.isHost) throw new Error("只有队长可以移除成员。");
    var r = await db().from("mp_members").delete().eq("id", id);
    if (r && r.error) throw new Error(translateErr(r.error.message));
    await refresh(true);
  }

  /** 开场：把当前世界快照推上去，进入行动阶段 */
  async function startGame() {
    if (!S.isHost) throw new Error("只有队长可以开始。");
    var chat = ST.store.activeChat();
    if (!chat) throw new Error("本地还没有进行中的故事。");
    await setRoom({
      phase: "acting",
      state: { chat: chat },
      version: Number(S.room.version || 0) + 1,
      turn_no: 0,
      updated_at: new Date().toISOString()
    });
    await clearActions();
    await refresh(true);
  }

  async function clearActions() {
    if (!S.room) return;
    var r = await db().from("mp_members").update({ action: null, ready: false }).eq("room_id", S.room.id);
    if (r && r.error) throw new Error(translateErr(r.error.message));
  }

  /** 主模型：非流式一次性调用，只给 AI 队友发言用（便宜、可控） */
  async function oneShot(messages, maxTokens) {
    var s = ST.store.state.settings || {};
    if (!s.api || !String(s.api.apiKey || "").trim()) throw new Error("队长还没有配置接口，AI 队友无法发言。");
    var router = ST.createApiRouter(s.api);
    var res = await router.call("util", { messages: messages, temperature: 0.85, max_tokens: maxTokens || 320, stream: false });
    if (!res || !res.response || !res.response.ok) {
      throw new Error("AI 队友生成失败（HTTP " + (res && res.response ? res.response.status : "?") + "）");
    }
    var data = await res.response.json();
    var text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    return String(text || "").trim();
  }

  function recentNarrative(chat) {
    if (!chat || !chat.messages) return "";
    for (var i = chat.messages.length - 1; i >= 0; i--) {
      var m = chat.messages[i];
      if (m.role !== "assistant") continue;
      var t = (m.parsed && m.parsed.maintext) || m.content || "";
      t = String(t).replace(/<[^>]+>/g, "").trim();
      if (t) return t.slice(-AI_CTX_CHARS);
    }
    return "";
  }

  /** AI 队友补齐发言：房主端跑，写回成员行 */
  async function ensureAIActions() {
    var todo = aiMembers().filter(function (m) { return m.ready !== true; });
    if (!todo.length) return 0;
    var chat = ST.store.activeChat();
    var recent = recentNarrative(chat);
    var done = 0;
    for (var i = 0; i < todo.length; i++) {
      var m = todo[i];
      var nm = displayOf(m);
      try {
        var text = await oneShot([
          { role: "system", content: aiSystemPrompt(nm, m.persona) },
          { role: "user", content: aiUserPrompt(m.persona && m.persona.sheet, recent) }
        ]);
        if (!text) throw new Error("空回复");
        var r = await db().from("mp_members").update({ action: text, ready: true, online_at: new Date().toISOString() }).eq("id", m.id);
        if (r && r.error) throw new Error(r.error.message);
        done++;
      } catch (e) {
        /* 单个 AI 失败不阻断整回合：记下来，房主可选择踢掉它再推 */
        S.err = nm + " 没接上话：" + String(e.message || e) + "（可移除后重推）";
      }
    }
    await refresh(true);
    return done;
  }

  /** 推进：房主唯一入口。补 AI → 合成 → 调主模型 → 广播快照 → 清行动 */
  async function advance() {
    if (!S.isHost) throw new Error("只有队长可以推进。");
    if (!S.room) throw new Error("你不在房间里。");
    if (S.room.phase !== "acting") throw new Error("当前不是行动阶段。");
    if (ST.store.state.isSending) throw new Error("主模型还在生成，等这一回合结束。");
    if (!allReady(S.members)) throw new Error("还有成员没就绪。");

    if (S.busy) throw new Error("队长正在推进，请稍候。");
    S.busy = "推进中";
    emit();
    var resolving = false;
    try {
      await setRoom({ phase: "resolving", version: Number(S.room.version || 0) + 1 });
      resolving = true;
      await ensureAIActions();
      var entries = S.members.map(function (m) {
        return { name: displayOf(m), role: m.role, action: m.action };
      });
      var text = composeTurnText(Number(S.room.turn_no || 0) + 1, entries);
      var sheetBlock = S.members.filter(function (m) { return m.sheet; })
        .map(function (m) { return sheetLine(m.sheet); }).filter(Boolean).join("\n");
      if (sheetBlock) text += "\n\n【队伍面板】\n" + sheetBlock;

      var committed = await ST.store.sendGameMessage(text, { kind: "mp" });
      if (!committed) throw new Error("本回合未生成，已保留队伍行动。");
      var chat = ST.store.activeChat();
      await setRoom({
        state: { chat: chat },
        phase: "acting",
        turn_no: Number(S.room.turn_no || 0) + 1,
        version: Number(S.room.version || 0) + 1
      });
      await clearActions();
      await autoCloudSave();
    } catch (e) {
      S.err = String(e.message || e);
      if (resolving) { try { await setRoom({ phase: "acting" }); } catch (e2) { } }
      throw e;
    } finally {
      S.busy = "";
      await refresh(true);
      emit();
    }
  }

  /* ============================================================
     云存档
     ============================================================ */

  function cloudSlot() { return S.room ? "mp-" + S.room.code : "mp"; }

  async function autoCloudSave() {
    try { await ST.cloudUploadSave(cloudSlot()); } catch (e) { /* 自动存档失败不打断回合 */ }
  }

  async function saveCloudNow() {
    if (!S.room) throw new Error("不在房间里。");
    return ST.cloudUploadSave(cloudSlot());
  }

  async function restoreCloud() {
    var info = await ST.cloudSaveInfo(cloudSlot());
    if (!info) throw new Error("这个房间还没有云存档。");
    return ST.cloudDownloadSave(cloudSlot());
  }

  /* ============================================================
     轮询
     ============================================================ */

  function startLoop() {
    if (S.timer) return;
    S.timer = setInterval(function () { tickOnce(); }, POLL_MS);
  }

  function stopLoop() {
    if (S.timer) { clearInterval(S.timer); S.timer = null; }
  }

  async function tickOnce() {
    if (!S.room || !S.on) return;
    S.tick++;
    try {
      await refresh(true);
      if (S.me && S.tick % HEARTBEAT_EVERY === 0) {
        await db().from("mp_members").update({ online_at: new Date().toISOString() }).eq("id", S.me.id);
      }
    } catch (e) { /* 轮询失败静默重试 */ }
  }

  /* ============================================================
     渲染
     ============================================================ */

  var listeners = [];
  function subscribe(fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; }
  function emit() {
    saveLocal();
    renderStrip();
    if (S.panelOpen) renderPanel();
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](snapshot()); } catch (e) { /* 单个订阅者出错不影响其他人 */ }
    }
    if (typeof document !== "undefined" && document.dispatchEvent) {
      document.dispatchEvent(new CustomEvent("mp:change", { detail: snapshot() }));
    }
  }

  /* 刷新后自动回到上次的房间：开关 + 房间码存本机，登录态由云端会话恢复 */
  function saveLocal() {
    try {
      localStorage.setItem("iseria.mp", JSON.stringify({
        on: S.on, code: S.room ? S.room.code : ""
      }));
    } catch (e) { }
  }

  function readLocal() {
    try { return JSON.parse(localStorage.getItem("iseria.mp") || "{}") || {}; } catch (e) { return {}; }
  }

  async function autoResume() {
    var loc = readLocal();
    if (!loc.on) return false;
    S.user = await ST.cloudGetUser();
    if (!S.user) return false;
    S.on = true;
    if (loc.code) {
      try {
        var res = await rpc("mp_join", { p_code: loc.code, p_name: await myName(), p_sheet: sheetFromVars((ST.store.activeChat() || {}).variables) });
        adopt(res);
        S.versionSeen = S.room.version;
        await pullState();
        startLoop();
      } catch (e) {
        S.err = String(e.message || e);
      }
    }
    emit();
    return true;
  }

  function snapshot() {
    return {
      on: S.on, inRoom: !!S.room, isHost: S.isHost, busy: S.busy, err: S.err,
      room: S.room, members: S.members, me: S.me,
      readyCount: humans(S.members).filter(function (m) { return m.ready === true; }).length,
      humanCount: humans(S.members).length,
      allReady: allReady(S.members), canAdvance: canAdvance(S.room, S.members, S.isHost)
    };
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function hpBar(cur, max) {
    var p = max > 0 ? Math.max(0, Math.min(100, Math.round(cur / max * 100))) : 0;
    return '<span class="mp-bar"><i style="width:' + p + '%"></i></span>';
  }

  function memberRowHTML(m, isHost) {
    var on = isOnline(m);
    var tag = m.role === "ai" ? '<span class="mp-tag mp-tag-ai">AI</span>'
      : (m.role === "host" ? '<span class="mp-tag mp-tag-host">队长</span>' : "");
    var state = m.ready ? '<span class="mp-dot is-ready"></span>已就绪'
      : (m.role === "ai" ? '<span class="mp-dot"></span>推进时自动发言'
        : '<span class="mp-dot"></span>' + (m.action ? "已写行动·未就绪" : "待行动"));
    return '<div class="mp-mem" data-mid="' + esc(m.id) + '">' +
      '<div class="mp-mem-top"><b>' + esc(displayOf(m)) + "</b>" + tag +
      '<span class="mp-mem-on">' + (on ? "在线" : "离线") + "</span></div>" +
      '<div class="mp-mem-sub">' + state + "</div>" +
      (m.action ? '<div class="mp-mem-act">' + esc(String(m.action).slice(0, 90)) + "</div>" : "") +
      (isHost && m.role === "ai" ? '<button class="mp-link" data-kick="' + esc(m.id) + '" type="button">移除</button>' : "") +
      "</div>";
  }

  function squadCardHTML(m) {
    var sh = m.sheet;
    if (!sh) {
      return '<div class="mp-squad"><div class="mp-squad-h"><b>' + esc(displayOf(m)) + "</b>" +
        '<span class="mp-squad-rank">' + (m.role === "ai" ? "AI" : "队员") + "</span></div>" +
        '<div class="mp-squad-empty">还没有角色面板</div></div>';
    }
    var six = ["力量", "敏捷", "体质", "智力", "感知", "魅力"]
      .map(function (k) {
        var v = sh.attrs ? (sh.attrs[k] == null ? "-" : sh.attrs[k]) : "-";
        return '<span class="mp-six"><i>' + k.slice(0, 1) + "</i>" + v + "</span>";
      }).join("");
    return '<div class="mp-squad">' +
      '<div class="mp-squad-h"><b>' + esc(sh.name || displayOf(m)) + "</b>" +
      '<span class="mp-squad-rank">' + esc(sh.title || "") + " Lv." + (sh.level || 1) + "</span></div>" +
      '<div class="mp-squad-bar"><span>HP</span>' + hpBar(sh.hp.cur, sh.hp.max) + "<em>" + sh.hp.cur + "/" + sh.hp.max + "</em></div>" +
      '<div class="mp-squad-bar"><span>MP</span>' + hpBar(sh.mp.cur, sh.mp.max) + "<em>" + sh.mp.cur + "/" + sh.mp.max + "</em></div>" +
      '<div class="mp-squad-six">' + six + "</div>" +
      '<div class="mp-squad-st">' + ((sh.status && sh.status.length) ? esc(sh.status.join("、")) : "状态正常") + "</div>" +
      "</div>";
  }

  /* ---- 游戏内常驻条 ---- */
  function renderStrip() {
    var host = document.getElementById("tavern-game");
    if (!host) return;
    var bar = document.getElementById("mp-strip");
    if (!S.on) { if (bar) bar.remove(); S.lastStrip = ""; return; }
    var pane = host.querySelector(".tv-pane");
    if (!pane) return;
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "mp-strip";
      bar.className = "mp-strip";
      pane.insertBefore(bar, pane.firstChild);
    }
    var inRoom = !!S.room;
    var html;
    if (!inRoom) {
      html = '<span class="mp-strip-title">联机已开启</span>' +
        '<span class="mp-strip-sub">还没进房间</span>' +
        '<span class="mp-strip-sp"></span>' +
        '<button class="btn btn-ghost btn-sm" id="mp-strip-open" type="button">建房 / 加入</button>';
    } else {
      var phaseTxt = S.room.phase === "lobby" ? "整备中" : (S.room.phase === "resolving" ? "推进中…" : "行动阶段");
      html = '<span class="mp-strip-title">' + esc(S.room.title || "小队") + " · " + esc(S.room.code) + "</span>" +
        '<span class="mp-strip-sub">第 ' + (Number(S.room.turn_no) || 0) + " 回合 · " + phaseTxt + " · 就绪 " + readyLabel(S.members) + "</span>" +
        '<span class="mp-strip-sp"></span>' +
        '<span class="mp-strip-squad">' + S.members.map(function (m) {
          return '<span class="mp-chip' + (m.ready ? " is-ready" : "") + '">' + esc(displayOf(m)) + "</span>";
        }).join("") + "</span>" +
        (S.busy ? '<span class="mp-strip-busy">' + esc(S.busy) + "</span>" : "") +
        (S.room.phase === "acting" && S.me && !S.me.ready ? '<button class="btn btn-ghost btn-sm" id="mp-strip-ready" type="button">就绪</button>' : "") +
        (canAdvance(S.room, S.members, S.isHost) ? '<button class="btn btn-gold btn-sm" id="mp-strip-adv" type="button">推进</button>' : "") +
        '<button class="btn btn-ghost btn-sm" id="mp-strip-open" type="button">房间</button>';
    }
    if (html !== S.lastStrip) {
      bar.innerHTML = html;
      S.lastStrip = html;
      bindStrip();
    }
  }

  function bindStrip() {
    var o = document.getElementById("mp-strip-open");
    if (o) o.addEventListener("click", function () { MP.open(); });
    var r = document.getElementById("mp-strip-ready");
    if (r) r.addEventListener("click", function () { setReady(true).catch(toastErr); });
    var a = document.getElementById("mp-strip-adv");
    if (a) a.addEventListener("click", function () { advance().catch(toastErr); });
  }

  /* ---- 面板 ---- */
  function panelBodyHTML() {
    if (!S.on) {
      return '<div class="mp-sec"><p class="mp-note">打开联机开关后，你可以和 1–3 位朋友同队冒险，也可以给自己加 AI 队友。</p>' +
        '<label class="mp-switch"><input type="checkbox" id="mp-on" /><span>开启联机</span></label></div>';
    }
    if (!S.user) {
      return '<div class="mp-sec"><p class="mp-note">联机与云存档都走 WorkBuddy 账号。登录后房间、存档才会跟着你走。</p>' +
        '<div class="mp-row"><button class="btn btn-gold" id="mp-login" type="button">用 WorkBuddy 账号登录</button>' +
        '<button class="btn btn-ghost" id="mp-on-off" type="button">关闭联机</button></div>' +
        (S.err ? '<p class="mp-err">' + esc(S.err) + "</p>" : "") + "</div>";
    }
    if (!S.room) {
      return '<div class="mp-sec"><h4>建一支小队</h4>' +
        '<label class="mp-field"><span>小队名</span><input id="mp-title" type="text" placeholder="西境佣兵小队" maxlength="24" /></label>' +
        '<div class="mp-row"><button class="btn btn-gold" id="mp-create" type="button">建房</button>' +
        '<button class="btn btn-ghost" id="mp-on-off" type="button">关闭联机</button></div></div>' +
        '<div class="mp-sec"><h4>加入朋友</h4>' +
        '<div class="mp-row"><input id="mp-code" class="mp-code" type="text" placeholder="6 位房间码" maxlength="6" autocomplete="off" />' +
        '<button class="btn btn-ghost" id="mp-join" type="button">加入</button></div></div>' +
        (S.err ? '<p class="mp-err">' + esc(S.err) + "</p>" : "");
    }
    /* 在房间里 */
    var room = S.room;
    var head = '<div class="mp-sec mp-roomhead">' +
      '<div class="mp-roomcode"><span>房间码</span><b>' + esc(room.code) + '</b><button class="mp-link" id="mp-copy" type="button">复制</button></div>' +
      '<div class="mp-roommeta">' + esc(room.title || "小队") + " · 第 " + (Number(room.turn_no) || 0) + " 回合 · 就绪 " + readyLabel(S.members) +
      (S.isHost ? ' · <span class="mp-hostmark">你是队长</span>' : "") + "</div>" +
      (S.err ? '<p class="mp-err">' + esc(S.err) + "</p>" : "") +
      "</div>";

    var lobbyBtns = room.phase === "lobby" && S.isHost
      ? '<button class="btn btn-gold" id="mp-start" type="button">开始冒险</button>'
      : (room.phase === "lobby" ? '<span class="mp-note">等队长开始…</span>' : "");

    var turnBtns = room.phase === "acting"
      ? '<div class="mp-row mp-turnrow">' +
      (S.me && !S.me.ready ? '<button class="btn btn-ghost" id="mp-ready" type="button">我就绪了</button>' : "") +
      (S.me && S.me.ready ? '<button class="btn btn-ghost" id="mp-unready" type="button">取消就绪</button>' : "") +
      (canAdvance(room, S.members, S.isHost) ? '<button class="btn btn-gold" id="mp-adv" type="button">推进这一回合</button>'
        : (S.isHost ? '<span class="mp-note">等所有人就绪后就能推进</span>' : "")) +
      "</div>" : "";

    var aiForm = S.isHost ? '<div class="mp-sec"><h4>加一个 AI 队友</h4>' +
      '<label class="mp-field"><span>名字</span><input id="mp-ai-name" type="text" placeholder="艾梅" maxlength="16" /></label>' +
      '<label class="mp-field"><span>角色提示词</span><textarea id="mp-ai-prompt" rows="4" placeholder="21 岁的见习修女，说话轻，遇事先看别人；擅长治疗神术，怕血但硬撑。"></textarea></label>' +
      '<div class="mp-row"><button class="btn btn-ghost" id="mp-ai-add" type="button">加入队伍</button></div></div>' : "";

    var tools = '<div class="mp-sec"><h4>云存档</h4>' +
      '<div class="mp-row"><button class="btn btn-ghost" id="mp-save" type="button">存到云端</button>' +
      '<button class="btn btn-ghost" id="mp-load" type="button">从云端恢复</button>' +
      '<button class="btn btn-ghost" id="mp-exit" type="button">退出房间</button></div>' +
      '<p class="mp-note">每回合推进后自动存一次（slot: ' + esc(cloudSlot()) + "）。</p></div>";

    return head +
      '<div class="mp-sec"><h4>队伍（' + S.members.length + "/" + MAX_PLAYERS + "）</h4>" +
      '<div class="mp-memlist">' + S.members.map(function (m) { return memberRowHTML(m, S.isHost); }).join("") + "</div>" +
      '<div class="mp-row">' + lobbyBtns + "</div>" + turnBtns + "</div>" +
      '<div class="mp-sec"><h4>小队面板</h4><div class="mp-squads">' +
      S.members.map(squadCardHTML).join("") + "</div></div>" +
      aiForm + tools;
  }

  function renderPanel() {
    var body = document.getElementById("mp-panel-body");
    if (!body) return;
    body.innerHTML = panelBodyHTML();
    bindPanel(body);
  }

  function bindPanel(root) {
    function on(id, ev, fn) { var el = document.getElementById(id); if (el) el.addEventListener(ev, fn); }
    on("mp-on", "change", function (e) { enable(e.target.checked).catch(toastErr); });
    on("mp-on-off", "click", function () { enable(false).catch(toastErr); });
    on("mp-login", "click", function () { signIn(); });
    on("mp-create", "click", function () {
      var t = (document.getElementById("mp-title") || {}).value || "";
      createRoom({ title: t.trim() || "未命名小队" }).then(function () { renderPanel(); }).catch(toastErr);
    });
    on("mp-join", "click", function () {
      var c = (document.getElementById("mp-code") || {}).value || "";
      joinRoom(c).then(function () { renderPanel(); }).catch(toastErr);
    });
    on("mp-code", "keydown", function (e) { if (e.key === "Enter") { var b = document.getElementById("mp-join"); if (b) b.click(); } });
    on("mp-copy", "click", function () {
      try { navigator.clipboard.writeText(S.room ? S.room.code : ""); } catch (e) { }
      toastMsg("房间码已复制");
    });
    on("mp-start", "click", function () { startGame().then(renderPanel).catch(toastErr); });
    on("mp-ready", "click", function () { setReady(true).catch(toastErr); });
    on("mp-unready", "click", function () { setReady(false).catch(toastErr); });
    on("mp-adv", "click", function () { advance().then(renderPanel).catch(toastErr); });
    on("mp-ai-add", "click", function () {
      var n = (document.getElementById("mp-ai-name") || {}).value || "";
      var p = (document.getElementById("mp-ai-prompt") || {}).value || "";
      addAI({ name: n.trim(), prompt: p.trim() }).then(function () { renderPanel(); }).catch(toastErr);
    });
    on("mp-save", "click", function () { saveCloudNow().then(function () { toastMsg("已存到云端"); }).catch(toastErr); });
    on("mp-load", "click", function () { restoreCloud().then(function () { toastMsg("已从云端恢复"); }).catch(toastErr); });
    on("mp-exit", "click", function () { leave().catch(toastErr); });
    Array.prototype.forEach.call(root.querySelectorAll("[data-kick]"), function (b) {
      b.addEventListener("click", function () { removeMember(b.getAttribute("data-kick")).catch(toastErr); });
    });
  }

  function toastMsg(msg) {
    if (window.APP && window.APP.toast) window.APP.toast({ type: "success", title: "联机", msg: msg });
  }
  function toastErr(e) {
    var msg = String((e && e.message) || e || "出错了");
    S.err = msg;
    if (window.APP && window.APP.toast) window.APP.toast({ type: "warn", title: "联机", msg: msg, timeout: 6000 });
    if (S.panelOpen) renderPanel();
  }

  function open() {
    S.panelOpen = true;
    if (window.APP && window.APP.openModal) {
      window.APP.openModal({
        eyebrow: "联机",
        title: "小队与房间",
        wide: true,
        body: '<div id="mp-panel-body" class="mp-panel"></div>',
        onMount: function () { renderPanel(); }
      });
      var root = document.getElementById("modal-root");
      if (root) {
        var mo = new MutationObserver(function () {
          if (root.hidden) { S.panelOpen = false; mo.disconnect(); }
        });
        mo.observe(root, { attributes: true, attributeFilter: ["hidden"] });
      }
    }
  }

  /* ============================================================
     导出
     ============================================================ */

  var MP = window.MP = {
    /* 状态 */
    get state() { return S; },
    snapshot: snapshot,
    subscribe: subscribe,
    isOn: function () { return S.on; },
    isInRoom: isInRoom,
    /* 开关与房间 */
    enable: enable, signIn: signIn, open: open, autoResume: autoResume,
    createRoom: createRoom, joinRoom: joinRoom, leave: leave,
    startGame: startGame, refresh: refresh,
    /* 成员 */
    addAI: addAI, removeMember: removeMember,
    submitAction: submitAction, setReady: setReady,
    /* 回合 */
    advance: advance, ensureAIActions: ensureAIActions,
    canAdvance: function () { return canAdvance(S.room, S.members, S.isHost); },
    allReady: function () { return allReady(S.members); },
    /* 存档 */
    saveCloudNow: saveCloudNow, restoreCloud: restoreCloud, cloudSlot: cloudSlot,
    /* 面板 */
    render: function () { renderStrip(); if (S.panelOpen) renderPanel(); },
    /* 纯函数：单测入口 */
    __pure: {
      normalizeCode: normalizeCode, sheetFromVars: sheetFromVars, sheetLine: sheetLine,
      allReady: allReady, pendingMembers: pendingMembers, canAdvance: canAdvance,
      composeTurnText: composeTurnText, aiSystemPrompt: aiSystemPrompt, aiUserPrompt: aiUserPrompt,
      humans: humans, aiCount: aiCount, readyLabel: readyLabel,
      isOnline: isOnline, memberById: memberById, displayOf: displayOf
    },
    LIMITS: { maxPlayers: MAX_PLAYERS, pollMs: POLL_MS }
  };

  /* 深链：#mp 直接打开联机面板（队友发链接时用得上，也是自检的入口） */
  if (typeof document !== "undefined" && document.addEventListener) {
    window.addEventListener("load", function () {
      setTimeout(function () {
        if (location.hash === "#mp") { try { MP.open(); } catch (e) { } }
      }, 600);
    });
  }

  /* 布局预览：?mp-demo 用假数据渲染房间界面，不连云端、不写任何表。
     只给样式调试和截图看版用，正常入口不会走到这里。 */
  function demo() {
    S.on = true;
    S.user = { name: "预览玩家" };
    S.room = { id: "demo", code: "K7M2QX", title: "西境佣兵小队", phase: "acting", turn_no: 4, version: 9, host_id: "demo" };
    S.members = [
      { id: "m1", display_name: "凯夫", role: "host", mine: true, ready: true, action: "我把盾牌压低，贴着墙根先探出半步。", online_at: new Date().toISOString(), sheet: sheetFromVars(sampleVars("凯夫·伍德", "骑士", 3, 32, 40, 8, 12)) },
      { id: "m2", display_name: "林恩", role: "player", ready: true, action: "我数到三，把火把扔进走廊。", online_at: new Date().toISOString(), sheet: sheetFromVars(sampleVars("林恩", "游侠", 2, 21, 26, 14, 18)) },
      { id: "m3", display_name: "艾梅", role: "ai", ready: false, online_at: new Date().toISOString(), persona: { prompt: "21 岁见习修女" }, sheet: sheetFromVars(sampleVars("艾梅", "见习修女", 2, 18, 22, 20, 24)) }
    ];
    S.me = S.members[0];
    S.isHost = true;
    emit();
  }

  function sampleVars(name, job, lv, hp, hpm, mp, mpm) {
    return {
      主角: {
        基础信息: { 姓名: name, 职业: job },
        基础状态: { HP: { 当前: hp, 最大: hpm }, MP: { 当前: mp, 最大: mpm }, 总等级: lv, 冒险者等级: "D", 自身状态: { 轻伤: true } },
        基础属性: { 力量: 13, 敏捷: 11, 体质: 12, 智力: 10, 感知: 12, 魅力: 11 }
      }
    };
  }

  MP.__demo = demo;
  if (typeof location !== "undefined" && location.search.indexOf("mp-demo") >= 0) {
    window.addEventListener("load", function () {
      setTimeout(function () {
        try {
          demo();
          if (location.search.indexOf("nopanel") < 0) MP.open();
        } catch (e) { }
      }, 700);
    });
  }
})(window.ST);
