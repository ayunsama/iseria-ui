/* ============================================================
   SillyTavern Web — 整合状态层（vanilla store）
   对照 tavernlike@3.0.0 templates/react/hooks/useSillytavern.ts
   与 SKILL.md「vanilla/sillytavern-store.ts」。
   额外：v3 游戏模式（streamState / sendGameMessage / jumpToFloor /
   regenerateLast / abortStream）以及「未配置 API Key 时的演示流」。
   ============================================================ */
(function (ST) {
  "use strict";

  ST.createSillytavernStore = function () {
    var listeners = new Set();

    var state = {
      settings: null,
      presets: [],
      lorebooks: [],
      chats: [],
      activeChatId: null,
      initialized: false,
      isSending: false,
      toast: null,
      streamState: { thinking: "", maintext: "", options: [], sum: "", varsRaw: "", raw: "", isStreaming: false },
      ui: { settings: false, lorebooks: false, presets: false, variables: false, history: false }
    };
    state.assets = { worldbook: false, preset: false, worldbookEntries: 0 };

    var notifyScheduled = false;
    function notify() {
      if (notifyScheduled) return;
      notifyScheduled = true;
      Promise.resolve().then(function () {
        notifyScheduled = false;
        listeners.forEach(function (cb) { try { cb(state); } catch (e) { console.error(e); } });
      });
    }
    function notifyNow() { listeners.forEach(function (cb) { try { cb(state); } catch (e) { console.error(e); } }); }

    function subscribe(cb) { listeners.add(cb); return function () { listeners.delete(cb); }; }

    var lastChatKey = "iseria.activeChat.v1";
    function activate(id) {
      state.activeChatId = id;
      try {
        if (id) localStorage.setItem(lastChatKey, id);
        else localStorage.removeItem(lastChatKey);
      } catch (_) {}
    }
    function activeChat() { return state.chats.filter(function (c) { return c.id === state.activeChatId; })[0] || null; }
    function activePreset() {
      if (!state.settings) return state.presets[0] || null;
      return state.presets.filter(function (p) { return p.id === state.settings.activePresetId; })[0] || state.presets[0] || null;
    }

    var toastTimer = null;
    var toastSeq = 0;
    function showToast(message, type) {
      state.toast = { id: ++toastSeq, message: message, type: type || "info" };
      notify();
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { state.toast = null; notify(); }, 2600);
    }

    /* ---------------- 载入角色卡自带资产（真实世界书 / 专属预设） ---------------- */
    async function seedBuiltinAssets() {
      state.assets = { worldbook: false, preset: false, worldbookEntries: 0 };
      // 仅替换未编辑的旧内置书。ID 不变，原开关与其他自定义书不受影响。
      const legacy = state.lorebooks.find(b => b.name === '伊瑟利亚3.7' && b.entries.length === 340);
      if (legacy) {
        try {
          const previous = ST.importLorebook(await (await fetch('data/iseria-worldbook.json')).json());
          if (ST.sameBuiltinBook(legacy, previous)) {
            const updated = ST.importLorebook(await (await fetch('data/card39.json')).json());
            if (updated.entries.length !== 369) throw new Error('3.9 世界书不完整');
            const next = Object.assign({}, legacy, updated, {updatedAt: Date.now()});
            await ST.saveLorebook(next);
            state.lorebooks = state.lorebooks.map(b => b === legacy ? next : b);
          }
        } catch (error) { console.warn('保留原世界书', error); }
      }
      if (!state.lorebooks.length) {
        try {
          var res = await fetch("data/card39.json");
          if (res.ok) {
            var raw = await res.json();
            var book = ST.importLorebook(raw);
            book.id = ST.uuid();
            book.createdAt = Date.now();
            book.updatedAt = Date.now();
            await ST.saveLorebook(book);
            state.lorebooks = [book];
            state.assets.worldbook = true;
            state.assets.worldbookEntries = book.entries.length;
            if (!((state.settings.activeLorebookIds || []).length) && state.settings) {
              await updateSettings({ activeLorebookIds: [book.id] });
            }
          }
        } catch (e) { /* file:// 或离线时跳过，可手动导入 */ }
      }
      // 预设：若没有「专属预设」则导入卡内真实预设（注意内置默认预设名也含“伊瑟利亚”，故用更精确的判据）
      var hasIseria = state.presets.some(function (p) { return p.name && p.name.indexOf("专属预设") >= 0; });
      if (!hasIseria) {
        try {
          var r2 = await fetch("data/iseria-preset.json");
          if (r2.ok) {
            var praw = await r2.json();
            var preset = Object.assign({}, ST.importPreset(praw), {
              id: ST.uuid(), name: "伊瑟利亚专属预设 4.7", createdAt: Date.now(), updatedAt: Date.now()
            });
            await ST.savePreset(preset);
            state.presets = state.presets.concat([preset]);
            state.assets.preset = true;
            await updateSettings({ activePresetId: preset.id });
          }
        } catch (e) { /* 同上 */ }
      }
      // 以实际状态回填资产标记（已持久化时也能正确显示）
      state.assets.worldbook = state.lorebooks.length > 0;
      state.assets.worldbookEntries = state.lorebooks[0] && state.lorebooks[0].entries ? state.lorebooks[0].entries.length : 0;
      state.assets.preset = state.presets.some(function (p) { return p.name && p.name.indexOf("专属预设") >= 0; });
    }

    /* ---------------- 初始化 ---------------- */
    async function loadAll() {
      await ST.initializeDatabase();
      var res = await Promise.all([ST.getLorebooks(), ST.getPresets(), ST.getSettings(), ST.getChats()]);
      state.lorebooks = res[0];
      state.presets = res[1];
      state.settings = Object.assign({}, ST.DEFAULT_SETTINGS, res[2] || {});
      state.settings.api = Object.assign({}, ST.DEFAULT_SETTINGS.api, (res[2] && res[2].api) || {});
      state.chats = res[3];
      if (!state.chats.length) {
        await createChat(state.settings.characterName + " · 序章");
      } else {
        var chosen;
        try { chosen = localStorage.getItem(lastChatKey); } catch (_) {}
        var newest = state.chats.slice().sort(function(a,b){ return b.updatedAt-a.updatedAt; })[0];
        activate(state.chats.some(function(c){return c.id===chosen;}) ? chosen : newest.id);
      }
      await seedBuiltinAssets();
      state.initialized = true;
      notifyNow();
    }

    /* ---------------- 会话 ---------------- */
    async function createChat(name, options) {
      if (busy()) return;
      options = options || {};
      var s = state.settings || ST.DEFAULT_SETTINGS;
      var chat = {
        id: ST.uuid(),
        name: name || (s.characterName + " - 新对话"),
        messages: [],
        characterName: s.characterName,
        userName: s.userName,
        presetId: options.presetId || s.activePresetId || null,
        lorebookIds: options.lorebookIds || (s.activeLorebookIds || []),
        variables: seedVariables(),
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      await ST.saveChat(chat);
      state.chats = state.chats.concat([chat]);
      activate(chat.id);
      notify();
      return chat.id;
    }
    function seedVariables() {
      /* Schema 树为唯一真源（stat_data 结构，供 <UpdateVariable> JSONPatch 作用），
         初始值严格取自世界书 [316] initvar —— 不注入任何演示数值（角色未开局时全为空/0） */
      return ST.initialStatData();
    }
    // 只允许基于当前会话版本提交。持久化成功以后再发布新状态。
    var saving = false;
    async function updateActiveChat(patch, expected) {
      if (busy()) return false;
      var chat = activeChat();
      if (!chat || (expected && chat !== expected)) {
        showToast("旅途已更新，请重新打开面板", "warn");
        return false;
      }
      saving = true;
      try {
        var next = Object.assign({}, chat, patch, { updatedAt: Date.now() });
        await ST.saveChat(next);
        state.chats = state.chats.map(function (c) { return c === chat ? next : c; });
        notify();
        return true;
      } catch (err) {
        showToast("保存失败，请检查本机存储后重试", "danger");
        return false;
      } finally {
        saving = false;
      }
    }
    function selectChat(id) {
      if (!state.chats.some(function(c){ return c.id===id; }) || busy()) return;
      activate(id);
      resetStream();
      notify();
    }
    async function removeChat(id) {
      if (busy()) return;
      await ST.deleteChat(id);
      state.chats = state.chats.filter(function (c) { return c.id !== id; });
      if (state.activeChatId === id) activate(state.chats[0] ? state.chats[0].id : null);
      notify();
    }
    function setChatVariables(vars, expected, creation) {
      var patch = { variables: ST.clone(vars) };
      if (creation) { patch.customOpening = true; patch.openingSent = false; }
      return updateActiveChat(patch, expected);
    }

    async function editMessage(id, content) {
      var chat = activeChat(); if (!chat) return;
      await updateActiveChat({ messages: chat.messages.map(function (m) { return m.id === id ? Object.assign({}, m, { content: content }) : m; }) });
    }
    async function deleteMessage(id) {
      var chat = activeChat(); if (!chat) return;
      await updateActiveChat({ messages: chat.messages.filter(function (m) { return m.id !== id; }) });
    }
    // 用户楼层取发送前的独立快照。旧存档向前找最近一次结算，不能沿用未来数值。
    function checkpoint(chat, idx) {
      var target=chat.messages[idx];
      var vars=target && target.variablesAfter;
      for(var k=idx-1; !vars && k>=0; --k) vars=chat.messages[k].variablesAfter;
      if(!vars) return null;
      var nextUser=chat.messages.slice(idx+1).find(function(m){return m.role==="user";});
      var meta=target.role==="user" ? target : nextUser;
      var ledgers=meta ? meta.ledgersBefore : chat.ledgers;
      var compaction=chat.compaction && chat.compaction.coveredCount<=idx+1 ? chat.compaction : null;
      return {messages:chat.messages.slice(0,idx+1),variables:ST.clone(vars),
        ledgers:ST.clone(ledgers||null),compaction:ST.clone(compaction),agentState:null,
        memoryKey:idx>=chat.messages.length-2 && compaction ? (chat.memoryKey||chat.id) : ST.uuid()};
    }
    async function rollbackTo(messageId) {
      if (busy()) return;
      var chat = activeChat(); if (!chat) return;
      var idx = chat.messages.findIndex(function (m) { return m.id === messageId; });
      if (idx < 0) return;
      var patch=checkpoint(chat,idx);
      if (!patch) { showToast("旧楼层没有可恢复的快照，已保留当前进度","warn"); return; }
      await updateActiveChat(patch);
    }
    async function jumpToFloor(messageId) { await rollbackTo(messageId); }
    async function branchFromMessage(messageId, name) {
      if (busy()) return;
      var chat = activeChat(); if (!chat) return null;
      var idx = chat.messages.findIndex(function (m) { return m.id === messageId; });
      if (idx < 0) return null;
      var s = state.settings || ST.DEFAULT_SETTINGS;
      var count = state.chats.filter(function (c) { return c.characterName === s.characterName; }).length;
      var patch=checkpoint(chat,idx);
      if (!patch) { showToast("该楼层没有可用快照","warn"); return null; }
      var branch = ST.branchChat(chat, idx, {
        name: name || (s.characterName + " - 分支 " + (count + 1)),
        presetId: s.activePresetId || (state.presets[0] && state.presets[0].id) || null,
        lorebookIds: s.activeLorebookIds || [],
        variables: patch.variables
      });
      branch.ledgers=patch.ledgers;
      branch.compaction=patch.compaction;
      branch.messages=ST.clone(branch.messages);
      await ST.saveChat(branch);
      state.chats = state.chats.concat([branch]);
      activate(branch.id);
      notify();
      showToast("已创建分支「" + branch.name + "」", "success");
      return branch.id;
    }

    /* ---------------- 设置 / 世界书 / 预设 ---------------- */
    async function updateSettings(patch) {
      if (!state.settings) return;
      state.settings = Object.assign({}, state.settings, patch);
      await ST.saveSettings(state.settings);
      notify();
    }
    function toggleLorebook(id) {
      if (!state.settings) return;
      var ids = new Set(state.settings.activeLorebookIds || []);
      if (ids.has(id)) ids.delete(id); else ids.add(id);
      updateSettings({ activeLorebookIds: Array.from(ids) });
    }
    async function addLorebook(book) { await ST.saveLorebook(book); state.lorebooks = state.lorebooks.concat([book]); notify(); }
    async function updateLorebook(book) {
      var next = Object.assign({}, book, { updatedAt: Date.now() });
      await ST.saveLorebook(next);
      state.lorebooks = state.lorebooks.map(function (b) { return b.id === next.id ? next : b; });
      notify();
    }
    async function deleteLorebook(id) {
      await ST.deleteLorebook(id);
      state.lorebooks = state.lorebooks.filter(function (b) { return b.id !== id; });
      notify();
    }
    async function addLorebookFromDefault(name) {
      var book = ST.createDefaultLorebook(name);
      await addLorebook(book);
      showToast("已创建世界书「" + book.name + "」", "success");
      return book;
    }
    async function addPreset(preset) { await ST.savePreset(preset); state.presets = state.presets.concat([preset]); notify(); }
    async function updatePreset(preset) {
      var next = Object.assign({}, preset, { updatedAt: Date.now() });
      await ST.savePreset(next);
      state.presets = state.presets.map(function (p) { return p.id === next.id ? next : p; });
      notify();
    }
    async function deletePreset(id) {
      await ST.deletePreset(id);
      state.presets = state.presets.filter(function (p) { return p.id !== id; });
      if (state.settings && state.settings.activePresetId === id) await updateSettings({ activePresetId: null });
      notify();
    }
    async function addPresetFromDefault(name) {
      var base = ST.createDefaultPreset();
      var preset = Object.assign({}, base, { id: ST.uuid(), name: name || base.name, createdAt: Date.now(), updatedAt: Date.now() });
      await addPreset(preset);
      showToast("已创建预设「" + preset.name + "」", "success");
      return preset;
    }

    /* ---------------- v3 游戏模式 ---------------- */
    var parser = null;
    var eventBuf = [], streamRaw = "";
    var abortFlag = false;

    function resetStream() {
      eventBuf = [];
      streamRaw = "";
      state.streamState = { thinking: "", maintext: "", options: [], sum: "", varsRaw: "", raw: "", isStreaming: false };
    }
    function feedChunk(chunk) {
      if (!parser) return;
      streamRaw += chunk;
      var events = parser.feed(chunk);
      eventBuf = eventBuf.concat(events);
      state.streamState = Object.assign(ST.applyStreamEvents(state.streamState, events), { isStreaming: true });
      notify();
    }
    function finishStream(chat, dice) {
      const round = dice ? ST.resolveRound(chat.variables, streamRaw, dice, chat.messages) : null;
      if (round && round.text !== streamRaw) {
        parser = new ST.StreamTagParser(ST.mergeTags(state.settings.customTags), ST.DEFAULT_OPAQUE_TAGS, ST.DEFAULT_CONTAINER_TAGS);
        eventBuf = parser.feed(round.text);
      }
      var tail = parser ? parser.finish() : [];
      eventBuf = eventBuf.concat(tail);
      state.streamState = Object.assign(ST.applyStreamEvents(state.streamState, tail), { isStreaming: false });
      var parsed = ST.aggregateEvents(eventBuf);
      var content = eventBuf
        .filter(function (e) { return e.type === "tag-chunk" || e.type === "raw"; })
        .map(function (e) { return e.chunk; })
        .join("");
      /* maintext 兜底：真模型常省略 <maintext> 标签（实跑 50 楼约 1/4 回合正文为空），
         此时从 raw 文本中剥离思维链与功能标签段，提取裸正文，界面不至于整楼空白。 */
      if (!String(parsed.maintext || "").trim()) {
        parsed.maintext = ST.extractFallbackMaintext(content);
      }
      /* 裸 COT 剥离：模型有时不用 <思维链> 标签，把七步协议整段裸写在正文前。
         这里把 COT 段与正文段切开 —— COT 进折叠区（thinking），正文只留叙述，
         避免整屏 COT 占满正文（实测「【时空】…【第七步·剧情判断与收尾】」直出）。 */
      if (ST.splitCotAndBody) {
        var _cotSplit = ST.splitCotAndBody(parsed.maintext || "");
        if (_cotSplit.cot) {
          parsed.maintext = _cotSplit.body || "";
          if (!String(parsed.thinking || "").trim()) parsed.thinking = _cotSplit.cot;
        }
        /* 无 maintext 时，裸正文可能也带着 COT（走 raw 全文）——同一套拆分再兜一次 */
        if (!String(parsed.maintext || "").trim()) {
          var _rawSplit = ST.splitCotAndBody(content);
          if (_rawSplit.body) parsed.maintext = _rawSplit.body;
          if (_rawSplit.cot && !String(parsed.thinking || "").trim()) parsed.thinking = _rawSplit.cot;
        }
      }
      /* 行内骰子宏：落库时掷一次并固定（同一楼重绘不再变值）；流式期间不影响显示 */
      if (ST.rollInlineMacros && parsed.maintext) {
        var _rolled = ST.rollInlineMacros(parsed.maintext);
        if (_rolled.results.length) {
          parsed.maintextRolled = _rolled.text;
          parsed.diceRolls = _rolled.results;
        }
      }
      notify();
      return { parsed: parsed, content: content, round: round };
    }
    var streamController = null;
    function busy() {
      if (saving) { showToast("正在保存，请稍候", "warn"); return true; }
      if (!state.isSending) return false;
      showToast("请先停止生成或等待当前回合结束", "warn");
      return true;
    }
    function abortStream() {
      if (!streamController) return;
      abortFlag = true;
      streamController.abort();
    }

    function isDemo() {
      var s = state.settings;
      return !s || !s.api || !String(s.api.apiKey || "").trim();
    }

    /* 每回合预掷一组骰值（世界书：骰值必须由脚本给出，模型不得自编）。
       卡内由「战斗轮脚本」发骰，网页端没有该脚本，这里用同一套随机源在提示词尾部供模型取用。 */
    function buildDicePool() {
      if (!ST.rollCheck) return "";
      var d20 = [], d6 = [];
      for (var i = 0; i < 4; i++) d20.push(ST.rollCheck("d20", 0).roll);
      for (var j = 0; j < 4; j++) d6.push(ST.rollCheck("d6", 0).roll);
      return "【本回合骰值（脚本预掷·必须按先后取用，禁止自行编造）】\n" +
        "d20 序列：" + d20.join(" → ") + "\n" +
        "d6 序列：" + d6.join(" → ") + "\n" +
        "规则：本回合每次需要掷骰时，按先后顺序取用队首的那一枚（先 d20 后 d6），用掉即出队；" +
        "取完仍不够时方可说明「骰池已空」并跳过该次检定，绝对禁止自己编数字。" +
        "输出时在检定处标注所取骰值，例如「命中检定 d20=14+3=17 ≥ 15，成功」。";
    }

    /* 回合收尾三件套：实跑发现模型会用 <UpdateVariable> 但漏掉日期与经验申报
       （50 楼实跑：日期 50 楼只推进 0 次、经验 0 申报，还发明了不存在的 /世界/时间 字段）。
       这类「软约定」散在世界书条目里，检索注入后仍会被忽略，所以在尾部易变区做硬提醒。 */
    function buildTurnClosing() {
      return "【回合收尾·三件必做】\n" +
        "1. 正文必须包在 <maintext>…</maintext> 内。\n" +
        "2. JSONPatch 必含 /世界/日期 的 replace（按剧情推进；禁写不存在的 /世界/时间）。\n" +
        "3. 有战斗/收获/劳作必申报 基础获取；纯赶路对话免报，但须在 Analysis 说明。\\n" +
        "4. 任何需要掷骰的判定（攻击/豁免/技能/察觉）一律写 {{roll 1d20}} 或 {{roll 2d6+3}}，" +
        "系统会在显示时掷出真值；严禁自己编造骰面数字，也不要写「骰池」。\n" +
        "5. 主线是阶段性目标（非预设章节）：剧情推进到新阶段时，用 JSONPatch 更新 " +
        "/主线/阶段（一句话阶段名）与 /主线/目标（本阶段要达成什么）；完成时把旧阶段 append 进 /主线/已完成。\n" +
        "6. 结下盟约的角色写入 /主角/同伴/{名字}，严格 JSON：{ 姓名, 身份, 状态, 关系, HP:{当前,最大}, 技能:[], 备注 }；" +
        "召唤物与契约兽分别写入 /主角/召唤物 与 /主角/契约兽（同结构）。\n" +
        "7. 神术只消耗「信仰之池」，绝不扣 MP：施术前用 delta 减 /主角/基础状态/信仰之池/当前；" +
        "阶位消耗 Lv1=4、Lv2=8、Lv3=14、Lv4=22、Lv5=34、Lv6+=50（越高阶越吃池）。" +
        "池不足时神明可拒绝或只降下残缺效果，不得凭空施术。\n" +
        "8. 习得神术写入 /主角/资产与能力/神术栏/{术名}，严格 JSON：{ 等级, 消耗信仰, 描述 }；" +
        "术式名必须取自该神在「神明术式库」中的术列表（按 /主角/基础信息/信仰 取用），不得跨神借名。\n" +
        "9. 休息必须真的发生在剧情里。角色确实停下来歇脚之后，才把 /世界/恢复/类型 写成 短休 / 长休 / 祈祷，" +
        "并把 /世界/恢复/说明 写清在哪儿歇、歇了多久；引擎下一回合按 短休=上限30%、长休=回满、祈祷=1d4+感知修正 结算，结算完自动清空该标记。\n" +
        "   每天上限：短休 2 次、祈祷 感知修正次（至少 1）、长休 1 次；跨日过夜会自动算一次长休。\n" +
        "   不要自己编恢复数值，也不要为了回池凭空安排一次休息 —— 在危险的地方歇脚本来就该有代价，" +
        "守卫会巡逻、荒野会有人来、时间会往前走。\n" +
        "10. 家族写入 /家族/成员/{姓名}，严格 JSON：{ 称谓, 世代, 性别, 种族, 出生年月日, 存亡, 所在地, 身份, 好感度, 资质, 魔力回路, 等阶, 培养计划, 技能, 描述 }；" +
        "枚举 称谓[父亲/母亲/祖父/祖母/外祖父/外祖母/兄/姐/弟/妹/配偶/儿子/女儿/亲戚/其他]、世代[祖辈/父母辈/同辈/子辈]、存亡[在世/已故/失踪/已独立]。\n" +
        "11. 家族成员禁止 remove（死亡改 存亡=已故、失踪改 失踪）；出生年月日与资质写入后永不改；培养计划里的成长进度/上次结算由脚本托管。\n" +
        "12. 产业写入 /产业/{产业名}，严格 JSON：{ 类型, 位置, 描述, 结算周期, 每期收益, 上次结算, 状态, 购入价, 其他说明 }；" +
        "枚举 类型[房产/田地/商铺/工坊/矿场/股权/船运/其他]、状态[运营中/停业/升级中]、结算周期[每月/每季度]；每期收益可为负（净维护费）。\n" +
        "13. 产业收益由结算脚本按 上次结算+周期 自动补算并入账，绝对不要自己算、也不要写 /世界/追踪记录；产业禁止 remove（失去改 状态=停业并在其他说明写清）。\n" +
        "14. 剧情里出现「另一个讲述者」时（酒馆说书人开口、亡魂附耳、场外看客插话），把 /世界/叙述者/临时 设为该叙述者 id、" +
        "/世界/叙述者/来源 写清是谁（例：坎特伯里酒馆的说书人）；那段场景结束、讲述者离场时，把 临时 与 来源 置空即还原。" +
        "可选 id：world（世界意识）、bard（白鸦）、dead（缇丝）、acolyte（艾梅）、dealer（薇拉）、fae（铃）、clerk（钟塔记录员）、watcher（穹顶旁观者）。" +
        "只能改用已有 id，不要自创；玩家自己选的那位由设置决定，你不要动它。";
    }

    /* 采样参数（设置 · 叙事偏好 → 采样）：卡里是 temperature 1.01 / presence 0.5 /
       max_tokens 60000。60000 大多数端点直接 400，这里按 settings 给的值发，
       默认 8192；用户可在面板改回卡值（若端点支持）。 */
    function samplingParams(settings) {
      var s = (settings && settings.narrative && settings.narrative.sampling) || {};
      var out = {};
      if (isFinite(Number(s.temperature))) out.temperature = Number(s.temperature);
      if (isFinite(Number(s.topP))) out.top_p = Number(s.topP);
      if (isFinite(Number(s.presencePenalty))) out.presence_penalty = Number(s.presencePenalty);
      if (isFinite(Number(s.frequencyPenalty))) out.frequency_penalty = Number(s.frequencyPenalty);
      if (isFinite(Number(s.maxTokens)) && Number(s.maxTokens) > 0) out.max_tokens = Number(s.maxTokens);
      return out;
    }

    /* 家族培养上下文：只列子辈与未分配点数，够书记官分点即可，不塞整棵家族树 */
    function buildCultivationBrief(vars) {
      var fam = (vars && vars.家族) || {};
      var members = fam.成员 || {};
      var rows = [];
      Object.keys(members).forEach(function (name) {
        var m = members[name] || {};
        if (String(m.世代 || "") !== "子辈") return;
        if (/已故|失踪|已独立/.test(String(m.存亡 || ""))) return;
        var q = ST.cultivationQuota ? ST.cultivationQuota(m) : { avail: 0, pool: 5, earned: 0, used: 0 };
        var plan = m.培养计划 || {};
        var grade = (m.资质 && (m.资质.等级 || m.资质)) || "平庸";
        rows.push("- " + name + "：" + (m.年龄 == null ? "年龄未知" : m.年龄 + "岁") +
          "，资质" + grade + "（点池 " + q.pool + "），成长进度 " + (Number(plan.成长进度) || 0) + "/100" +
          "，已获 " + q.earned + " 点、已用 " + q.used + "，**可分配 " + q.avail + " 点**" +
          "；方向 " + (plan.方向 || "未定") + "，期望职业 " + (plan.期望职业 || "未定") +
          "；现状 " + String(m.描述 || "无").slice(0, 60));
      });
      return rows.length ? rows.join("\n") : "（无子辈需要培养）";
    }

    /* 元叙事：单独问叙述者一句话。独立调用、独立输出，不写进 chat.messages，
       所以不会污染正文上下文，也不会改动任何变量。 */
    async function askNarrator(question) {
      var q = String(question || "").trim();
      if (!q) return { error: "问题为空" };
      var chat = activeChat();
      var narrator = ST.narratorOf ? ST.narratorOf(state.settings) : null;
      /* 上下文只给「当前记录」的极简快照：日期、地点、主角一行，够它核对事实即可 */
      var ctx = "";
      try {
        var v = (chat && chat.variables) || {};
        var pc = v.主角 || {}, bs = pc.基础状态 || {}, world = v.世界 || {};
        var bits = [];
        if (world.日期) bits.push("日期：" + world.日期 + (world.时间 ? " " + world.时间 : ""));
        if (world.当前地点) bits.push("地点：" + world.当前地点);
        if (pc.基础信息 && pc.基础信息.姓名) bits.push("主角：" + pc.基础信息.姓名);
        if (bs.HP && bs.HP.最大) bits.push("HP " + bs.HP.当前 + "/" + bs.HP.最大);
        if (v.主线 && v.主线.阶段) bits.push("主线阶段：" + v.主线.阶段);
        ctx = bits.join("；");
      } catch (e) { ctx = ""; }
      var messages = [
        { role: "system", content: ST.narratorMetaPrompt ? ST.narratorMetaPrompt(narrator, ctx) : "你是叙述者。" },
        { role: "user", content: q }
      ];
      try {
        var router = ST.createApiRouter(state.settings.api);
        var res = await router.call("story", { messages: messages, temperature: 0.7, max_tokens: 700, stream: false });
        if (!res || !res.response || !res.response.ok) return { error: "HTTP " + (res && res.response ? res.response.status : "?") };
        var data = await res.response.json();
        var text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
        if (!text) return { error: "叙述者没有回答" };
        return { text: String(text).trim(), narrator: narrator ? narrator.name : "" };
      } catch (e) {
        return { error: String((e && e.message) || e) };
      }
    }

    // 生成期间只修改工作副本。一次提交完整的输入、正文、变量，失败时保留原楼层。
    async function sendGameMessage(userText, opts) {
      if (busy() || !String(userText || "").trim()) return false;
      state.isSending=true;
      abortFlag=false;
      streamController=new AbortController();
      try {
        return !!(await generateTurn(userText,opts,streamController.signal));
      } catch(e) {
        showToast(abortFlag ? "已停止，原进度已保留" : "生成失败，原进度已保留：" + (e.message || e), abortFlag?"info":"danger");
        return false;
      } finally {
        state.isSending=false;
        streamController=null;
        parser=null;
        resetStream();
        notify();
      }
    }
    async function generateTurn(userText, opts, signal) {
      opts = opts || {};
      var chat = activeChat();
      if (!chat || !state.settings) return;
      var preset = activePreset();
      if (!preset) { showToast("没有可用预设", "warn"); return; }

      /* 无演示模式：未配置 API Key 时直接拦截，不落用户消息，引导去设置配置 */
      if (!state.settings.api || !String(state.settings.api.apiKey || "").trim()) {
        showToast("尚未配置接口：请在「设置 · 接口」中填写 API Key 后再开始冒险。", "warn");
        return;
      }

      var origin = chat;
      if (opts.retryIndex != null) {
        var rewind = checkpoint(chat,opts.retryIndex);
        if (!rewind) throw new Error("此旧存档缺少回合前快照");
        rewind.messages.pop();
        chat = Object.assign({}, chat, rewind);
      }
      var userMsg = {id:ST.uuid(),role:"user",content:userText,timestamp:Date.now(),
        variablesAfter:ST.clone(chat.variables),ledgersBefore:ST.clone(chat.ledgers||null)};
      if (opts.kind) userMsg.kind=opts.kind;
      var withUser = Object.assign({},chat,{messages:chat.messages.concat([userMsg]),
        variables:ST.clone(chat.variables),compaction:ST.clone(chat.compaction),updatedAt:Date.now()});
      function checkTurn() {
        if (signal.aborted) throw new Error("已停止");
        if (activeChat() !== origin) throw new Error("当前进度已改变，请重新发送");
      }
      // 辅助模型的旧实现不接收信号。停止后立即释放界面并丢弃迟到的结果。
      function waitForTask(task) {
        return new Promise(function(resolve,reject) {
          function stop() { reject(new Error("已停止")); }
          signal.addEventListener("abort",stop,{once:true});
          if (signal.aborted) stop();
          Promise.resolve(task).then(function(value) {
            signal.removeEventListener("abort",stop);
            resolve(value);
          },function(e) {
            signal.removeEventListener("abort",stop);
            reject(e);
          });
        });
      }
      resetStream();
      parser = new ST.StreamTagParser(ST.mergeTags ? ST.mergeTags(state.settings.customTags) : (state.settings.customTags || ST.DEFAULT_TAGS), ST.DEFAULT_OPAQUE_TAGS, ST.DEFAULT_CONTAINER_TAGS);
      state.streamState = Object.assign({}, state.streamState, { isStreaming: true });
      notify();

      /* ---------- Agent 配置（压缩与检索都要用，先解析） ---------- */
      var agentCfg = Object.assign({}, ST.AGENT_DEFAULTS, state.settings.agent || {});
      var agentMode = !!agentCfg.enabled && typeof ST.createAgent === "function";
      var cfgDeltaPlacement = function (c) { return c.deltaPlacement || "tail"; };

      /* ---------- 长期记忆（L3）：被压缩掉的原文入库，供以后按需检索 ---------- */
      var memoryCfg = {
        enabled: agentCfg.memory !== "off",
        mode: "keyword",
        topK: Number(agentCfg.memoryTopK) || 4,
        minScore: Number(agentCfg.memoryMinScore) || 1.6,
        chunkChars: Number(agentCfg.memoryChunkChars) || 360,
        debug: !!agentCfg.debug,
        embeddings: { enabled: false }
      };
      var memory = null;
      if (memoryCfg.enabled && typeof ST.createMemory === "function") {
        try {
          memory = ST.createMemory({
            config: memoryCfg,
            entities: typeof ST.buildEntityList === "function"
              ? ST.buildEntityList(state.lorebooks, withUser.variables) : []
          });
        } catch (memErr) { console.warn("[MEMORY] 初始化失败，跳过：", memErr); }
      }

      /* ---------- 上下文压缩（固定回合数触发，失败即保持原文） ---------- */
      var compactionCfg = {
        enabled: agentCfg.compaction !== "off",
        everyTurns: Number(agentCfg.compactionEveryTurns) || 20,
        keepRecentTurns: Number(agentCfg.compactionKeepTurns) || 8,
        mergeAt: Number(agentCfg.compactionMergeAt) || 12,
        summaryModel: agentCfg.model || "",
        debug: !!agentCfg.debug
      };
      if (compactionCfg.enabled && typeof ST.createCompactor === "function") {
        try {
          var compactor = ST.createCompactor({ config: compactionCfg, apiSettings: state.settings.api });
          var decision = compactor.decide(withUser);
          if (decision.compact) {
            var cres = await waitForTask(compactor.compact(withUser));
            if (cres.ok) {
              ST.applyVolume(withUser, cres.volume, decision.toIndexExclusive);
              /* 原文离开上下文的那一刻，同时进入记忆库 */
              if (memory) {
                try {
                  var ires = await waitForTask(memory.indexMessages(Object.assign({},withUser,{id:withUser.memoryKey||withUser.id}), decision.fromIndex, decision.toIndexExclusive));
                  if (compactionCfg.debug && ires.ok) console.log("[MEMORY] 入库 " + ires.added + " 块，累计 " + ires.total);
                } catch (mixErr) { console.warn("[MEMORY] 入库失败（不影响压缩）：", mixErr); }
              }

              if (compactionCfg.debug) console.log("[COMPACT] 卷" + cres.volume.index + " 覆盖第 " + cres.volume.fromTurn + "~" + cres.volume.toTurn + " 回合");
            } else {
              console.warn("[COMPACT] 压缩未完成，原文保留：", cres.reason);
            }
          }
          /* 分层合并：12 卷 → 1 章，12 章 → 1 纪元（把线性增长压成对数） */
          checkTurn();
          var mplan = compactor.mergePlan(withUser);
          if (mplan) {
            var mres = await waitForTask(compactor.merge(withUser));
            if (mres.ok) {
              ST.applyMerge(withUser, mres.plan, mres.merged);

              if (compactionCfg.debug) console.log("[COMPACT] 合并 → " + mres.level + mres.merged.index);
            } else {
              console.warn("[COMPACT] 合并未完成，保持原样：", mres.reason);
            }
          }
        } catch (cmpErr) {
          console.warn("[COMPACT] 异常，跳过（原文保留）：", cmpErr);
        }
      }
      checkTurn();
      var coveredCount = (withUser.compaction && withUser.compaction.coveredCount) || 0;
      var visibleHistory = withUser.messages.slice(coveredCount);
      var chronicleVolumes = typeof ST.compactionVolumesOf === "function" ? ST.compactionVolumesOf(withUser) : [];

      /* ---------- 长期记忆检索：用「玩家本轮输入 + 上一段叙事」当查询 ---------- */
      var memoryContext = "";
      if (memory) {
        try {
          var lastNarr = "";
          for (var hi = visibleHistory.length - 1; hi >= 0; hi--) {
            if (visibleHistory[hi].role === "assistant") { lastNarr = String(visibleHistory[hi].content || ""); break; }
          }
          var query = (userText + " " + lastNarr.slice(0, 300)).trim();
          var hits = await waitForTask(memory.search(Object.assign({},withUser,{id:withUser.memoryKey||withUser.id}), query));
          memoryContext = ST.renderMemoryHits(hits, memoryCfg);
          if (compactionCfg.debug && hits.length) console.log("[MEMORY] 命中 " + hits.length + " 条，注入 " + memoryContext.length + " 字符");
        } catch (msErr) { console.warn("[MEMORY] 检索失败（不影响主流程）：", msErr); }
      }

      checkTurn();
      /* ---------- Agent 模式：先检索世界书，再决定注入什么 ---------- */
      var activeIds = new Set(state.settings.activeLorebookIds || []);
      var activeLorebooks = state.lorebooks.filter(function (l) { return activeIds.has(l.id); }).map(function (book) { return ST.cardBookForTurn(book, withUser.variables); });
      const chapterList = activeLorebooks.find(b => b.chapters)?.chapters;
      // 旧档可能刚完成一章，模型写下一章的状态前先补齐任务，仅改动回合草稿。
      if (chapterList) ST.chapters.ensure(withUser.variables, chapterList);
      var agent = null, agentInjection = null, agentTailInjection = null, injectedEntries = [];

      try {
        if (agentMode) {
          agent = ST.createAgent({ config: agentCfg, apiSettings: state.settings.api });
          /* 检索触发制：首轮与战斗回合必跑，其余靠粘性注入（跨轮检索上下文无法命中缓存，
             是未命中 tokens 的固定大头；粘性注入会保留旧条目，跳过检索不影响前缀稳定）。 */
          /* 当前回合号 = 已完成的助手楼层 + 1（开场为 1，第二回合为 2…） */
          var turnNo = (withUser.messages.filter(function (m) { return m.role === "assistant"; }).length) + 1;
          var combatTurn = /(战斗|攻击|敌人|出手|挥剑|拔剑|射|袭击|伏击)/.test(String(userText || ""));
          var everyS = Math.max(1, Number(agentCfg.searchEveryTurns) || 3);
          var searchDue = !withUser.agentState || turnNo === 1 || combatTurn || (turnNo - 1) % everyS === 0;
          if (!searchDue && withUser.agentState && withUser.agentState.lastHead !== undefined) {
            agentInjection = withUser.agentState.lastHead;
            agentTailInjection = withUser.agentState.lastTail || null;
            injectedEntries = withUser.agentState.lastEntries || [];
          }
          if (searchDue) {
          try {
            var prep = await waitForTask(agent.prepareWorldInfo({
              userInput: userText,
              history: visibleHistory,
              variables: withUser.variables,
              lorebooks: activeLorebooks,
              chat: withUser,
              turn: turnNo
            }));
            /* agent 可能通过 apply_patch 改了玩家的资产（技能/装备/物品/任务/货币）。
               它改的是草稿副本，这里才正式采纳，并让本轮提示词就看到新值。 */
            if (prep && prep.variables) {
              withUser.variables = prep.variables;
              if (console && console.debug) console.debug("[AGENT] 采纳变量改写 " + prep.patches.length + " 处");
            }
            agentInjection = prep.headText;
            agentTailInjection = prep.tailText;
            /* 本轮新增条目的落点，两种策略二选一（见 agent.js 注释）：
                 prefix（默认）—— 紧跟头部世界书，属于稳定前缀的一部分；新增条目少时最省，
                                   代价是「新增的那一回合」会打断其后（system + 历史）的缓存。
                 tail          —— 放到历史之后；每回合都要多处理这一小段，但任何新增都不会
                                   打断已缓存的历史前缀。新增频繁时选它。 */
            if (cfgDeltaPlacement(agentCfg) === "tail") {
              agentInjection = prep.headText;
              agentTailInjection = prep.tailText;
            } else {
              agentInjection = [prep.headText, prep.tailText].filter(Boolean).join("\n\n");
              agentTailInjection = null;
            }
            injectedEntries = prep.entries || [];
            /* 持久化粘性状态：order 只增不改，headCount 划出「永不动」的头部 */
            withUser.agentState = {
              order: prep.ids, headCount: prep.headCount,
              lastHead: agentInjection, lastTail: agentTailInjection, lastEntries: injectedEntries
            };
            if (agentCfg.debug) console.log("[AGENT] 注入 " + injectedEntries.length + " 条（头部 " + prep.headIds.length + " / 本轮新增 " + Math.max(0, prep.ids.length - prep.headIds.length) + "）：", prep.trace);
          } catch (agentErr) {
            console.warn("[AGENT] 世界书检索失败，本轮不注入：", agentErr);
          }
          }
        }

        checkTurn();
        var asm = ST.assemblePrompt({
          userInput: userText,
          history: visibleHistory,
          preset: preset,
          lorebooks: activeLorebooks,
          userName: state.settings.userName,
          characterName: state.settings.characterName,
          extraVariables: withUser.variables,
          formatPrompt: state.settings.formatPromptTemplate,
          worldEjs: state.settings.worldEjsMode,
          agentMode: agentMode,
          agentWorldInfo: agentInjection,
          agentTailInfo: agentTailInjection,
          compactionVolumes: chronicleVolumes,
          memoryContext: memoryContext,
          /* 骰池：默认不注入（改为让模型写 {{roll 1d20}}，显示时掷值，省 token）。
             需要旧行为可在「设置 → Agent」里打开「注入预掷骰池」。 */
          dicePool: (state.settings.agent && state.settings.agent.dicePoolEnabled) ? buildDicePool() : "",
          turnClosing: buildTurnClosing(),
          ledgerDigest: buildLedgerDigest(withUser),
          /* 预设策展：哪些条目注入、宏变量取什么值，全部来自「设置 · 叙事偏好」。
             未配置时就是「照卡默认」（preset-profile.js 里的 SINGLE_DEFAULT / TOGGLES.on）。 */
          presetEnabled: ST.presetEnabled ? ST.presetEnabled(state.settings) : null,
          presetVars: ST.presetVars ? ST.presetVars(state.settings) : null,
          /* 叙述者段 + 文风契约（活人感）：叙述者管「谁在讲」，文风契约管「像不像活人写的」。
             两者都钉在稳定前缀里；camera 档没有叙述者段，但文风契约照旧生效。 */
          narratorText: (function () {
            var parts = [];
            /* 剧情内临时叙述者（/世界/叙述者/临时）优先于设置里选的那位 */
            var pick = ST.narratorFor ? ST.narratorFor(state.settings, withUser.variables && withUser.variables.世界) : null;
            if (ST.narratorPrompt) parts.push(ST.narratorPrompt(pick ? pick.narrator : ST.narratorOf(state.settings)));
            if (ST.humanStylePrompt) parts.push(ST.humanStylePrompt());
            /* 输出契约：界面读的标签（敌情 / 战报 / 选项 / 变量回写）。世界书 29 条常驻
               条目合计 12 万字，只能按需检索，实测开打那回合没检索到敌人输出规则 —— 
               这一段是兜底，只讲界面接口，不复述规则正文。 */
            if (ST.webOutputPrompt) parts.push(ST.webOutputPrompt());
            return parts.filter(Boolean).join("\n\n");
          })(),
          narratorBefore: ST.COT_PROMPT_ID || null
        });
          checkTurn();
          var dice = activeLorebooks.some(b => b.description === "ayunsama/iseria-card@de9e3f3") ? ST.roundDice() : null;
          if (dice) asm.messages.splice(-1, 0, {role:"system",content:ST.diceInstructions(dice) + "\n正文统一包在 <maintext> 中。脚本宏已处理的数值禁止再写入变量补丁。"});
          var router = ST.createApiRouter(state.settings.api);
          await ST.sendStream(router, {
            task: "story",
            messages: asm.messages,
            sampling: samplingParams(state.settings),
            signal: signal, onChunk: function (delta) { if (!signal.aborted) feedChunk(delta); }
          });
      } catch (e) { checkTurn(); throw e; }
      checkTurn();
      var fin = finishStream(withUser, dice);
      if (!String(fin.content || "").trim()) throw new Error("模型未返回内容");
      if (!String(fin.parsed.maintext || "").trim() &&
          !String((fin.parsed.unknown || {})["战斗结算"] || "").trim() &&
          !Object.keys(fin.parsed.panels || {}).length)
        throw new Error("模型没有返回正文，请重试");

      /* ---------- Agent 审查：规则符合性 + 剧情逻辑；不通过则末尾追加修正指令重生成 ---------- */
      if (agentMode && agent && agentCfg.review) {
        var everyR = Math.max(1, Number(agentCfg.reviewEveryTurns) || 3);
        var reviewDue = combatTurn || turnNo === 1 || (turnNo - 1) % everyR === 0;
        var review = null;
        if (!reviewDue) {
          /* 非审查回合：直接放行，不调用审查模型（原来这里只赋值、后面照样调用，跳了个寂寞） */
          review = { ok: true, violations: [], fix: "", skipped: "非审查回合（每 " + everyR + " 回合审一次，战斗必审）" };
        }
        try {
          if (reviewDue) review = await waitForTask(agent.reviewOutput({
            userInput: userText,
            history: visibleHistory,
            output: fin.content,
            injectedEntries: injectedEntries,
            variables: withUser.variables,
            lorebooks: activeLorebooks
          }));
        } catch (reviewErr) {
          console.warn("[AGENT] 审查失败，跳过：", reviewErr);
        }
        checkTurn();
        if (review && review.ok === false && review.violations && review.violations.length && agentCfg.reviewRetry) {
          var correction = agent.buildCorrection(review, {});
          if (agentCfg.debug) console.log("[AGENT] 审查不通过，重生成：", review.violations);
          resetStream();
          parser = new ST.StreamTagParser(ST.mergeTags ? ST.mergeTags(state.settings.customTags) : (state.settings.customTags || ST.DEFAULT_TAGS), ST.DEFAULT_OPAQUE_TAGS, ST.DEFAULT_CONTAINER_TAGS);
          state.streamState = Object.assign({}, state.streamState, { isStreaming: true });
          notify();
          try {
            /* 关键：前缀原样复用（缓存继续命中），修正指令只追加在最后一条 */
            checkTurn();
            await ST.sendStream(router, {
              task: "story",
              messages: asm.messages.concat([{ role: "user", content: correction }]),
              signal: signal, onChunk: function (delta) { if (!signal.aborted) feedChunk(delta); }
            });
            var fin2 = finishStream(withUser, dice);
            /* 只有「格式完整」的重生成才采用。
               实测坑：重生成若丢掉 <maintext> 标签，模型的自述/规划文本会变成裸文本混进正文，
               parsed.maintext 只剩一小段碎片 —— 审查一拦，玩家反而拿到比首次更差的结果。
               判据：正文不得明显缩水（≥100 字且不低于首次的 60%），否则回退首次输出。 */
            var retryMain = String((fin2 && fin2.parsed && fin2.parsed.maintext) || "").trim();
            var firstMain = String((fin.parsed && fin.parsed.maintext) || "").trim();
            var retryOk = !!(fin2 && fin2.content) && retryMain.length >= 100 &&
              retryMain.length >= firstMain.length * 0.6;
            if (retryOk) {
              fin = fin2; fin.agentReview = review; fin.agentRetried = true;
            } else {
              console.warn("[AGENT] 重生成结果不合格式（正文 " + retryMain.length + " 字 vs 首次 " +
                firstMain.length + " 字），沿用首次输出");
            }
          } catch (retryErr) {
            console.warn("[AGENT] 重生成失败，沿用首次输出：", retryErr);
          }
        }
        fin.agentReview = fin.agentReview || review;
      }
      checkTurn();
      fin.agentInjected = injectedEntries.map(function (e) { return e.id; });
      fin.agentMode = agentMode;
      var applied = ST.applyParsedToChat(withUser.variables || {}, fin.parsed);
      /* <UpdateVariable>（照搬 mvu_update 规则）：<Analysis> + <JSONPatch>（replace/delta/insert/remove/move） */
      var uvRaw = fin.parsed.unknown && fin.parsed.unknown["UpdateVariable"];
      if (typeof console !== "undefined" && console.debug) {
        console.debug("[VARS] UpdateVariable " + (uvRaw ? ("len=" + String(uvRaw).length) : "缺失") +
          " ｜ unknown keys=" + Object.keys(fin.parsed.unknown || {}).join(","));
      }
      if (uvRaw) {
        var uv = ST.parseUpdateVariable(uvRaw);
        if (typeof console !== "undefined" && console.debug) console.debug("[VARS] ops=" + uv.ops.length);
        if (uv.ops.length) {
          var patchResult = ST.applyJsonPatch(applied.nextVariables, uv.ops);
          applied = { nextVariables: patchResult.root, snapshot: ST.clone(patchResult.root), rejected: patchResult.rejected };
        }
      }
      if (fin.round?.next) {
        ST.mergeRound(withUser.variables, fin.round.next, applied.nextVariables);
        applied.snapshot = ST.clone(applied.nextVariables);
      }
      /* ---- 休息结算：叙事里出现短休 / 长休 / 祈祷 → 由脚本回信仰之池 ----
         模型只负责叙述，数值一律脚本给（提示词第 9 条），避免它自己编恢复量。
         顺序放在 runTurnRules 之前，钳制规则随后再兜一次上限。 */
      if (ST.faithRest) {
        var _restBody = String((fin.parsed && (fin.parsed.maintextRolled || fin.parsed.maintext)) || fin.content || "");
        var _restKind = /(长休|休息一夜|睡到天亮|过了一夜|营地过夜|扎营过夜|一夜无话)/.test(_restBody) ? "long"
          : /(短休|小憩|短暂休息|歇息片刻|休息片刻|喘口气)/.test(_restBody) ? "short"
            : /(祈祷|祷告)/.test(_restBody) ? "pray" : "";
        if (_restKind) {
          var _fr = ST.faithRest(applied.nextVariables, _restKind);
          if (_fr && _fr.gain > 0) {
            applied = {
              nextVariables: applied.nextVariables,
              snapshot: ST.clone(applied.nextVariables),
              rejected: applied.rejected || []
            };
            state.faithRestNote = { kind: _restKind, gain: _fr.gain, after: _fr.after, max: _fr.max };
          }
        }
      }
      ST.chapters.settle(chat.variables, applied.nextVariables, chapterList);
      /* ---- 规则引擎：经验结算 / 自动升级 / 职业成长 / 资源钳制 ----
         卡内由「产业结算脚本·自动记账」+「自动升级脚本」在 VARIABLE_UPDATE_ENDED 上执行，
         网页端此前没有这段，导致等级 / HP上限 / 属性点 / 技能点全部冻结。这里补上同一段结算。 */
      if (ST.runTurnRules) {
        var ruled = ST.runTurnRules(withUser.variables || {}, applied.nextVariables, withUser.messages.length);
        applied = {
          nextVariables: ruled.vars,
          snapshot: ST.clone(ruled.vars),
          rejected: applied.rejected || []
        };
        state.lastRuleLog = ruled.log || [];
        if (ruled.levelUps > 0 && typeof showToast === "function") {
          showToast("等级提升 ×" + ruled.levelUps, "success");
        }
        if (ruled.log && ruled.log.length && typeof console !== "undefined" && console.debug) {
          console.debug("[RULES] " + ruled.log.join(" | "));
        }
      }
      var assistantMsg = {
        id: ST.uuid(),
        role: "assistant",
        content: fin.content,
        timestamp: Date.now(),
        parsed: fin.parsed,
        variablesAfter: applied.snapshot,
        apiUsed: "primary"
      };
      var finalChat = Object.assign({}, withUser, {
        messages: withUser.messages.concat([assistantMsg]),
        variables: applied.nextVariables,
        updatedAt: Date.now()
      });
      if (opts.kind === "opening") finalChat.openingSent=true;
      checkTurn();
      streamController=null;
      await ST.saveChat(finalChat);
      state.chats = state.chats.map(function (c) { return c.id === finalChat.id ? finalChat : c; });

      if (fin.parsed.maintext) showToast("本回合已生成", "success");
      /* ---- 账本（方案C）：世界/物品/剧情流水为纯函数同步抽取；人物书记官异步后台 ---- */
      updateLedgers(finalChat, withUser.variables || {}, applied.nextVariables, fin.parsed, userMsg.content);
      return true;
    }

    /* 人物账极简摘要注入（默认关）：只在开关打开且有账时给主模型一行式在场人物状态 */
    function buildLedgerDigest(chat) {
      var s = state.settings || {};
      if (!s.agent || s.agent.ledgerInject !== true) return "";
      var chars = chat && chat.ledgers && chat.ledgers.characters;
      var digest = ST.summarizeCharacterLedger ? ST.summarizeCharacterLedger(chars, { max: 8 }) : "";
      if (!digest) return "";
      return "【人物账速览（书记官维护 · 供保持人物状态一致，不要复述）】\n" + digest;
    }

    /* ================= 账本（方案C）=================
       四本账存 chat.ledgers：world/items/plot 由变量树 diff 抽取（确定性），
       characters 由「人物书记官」独立上下文推断（次 API 优先）。互不混写。 */
    var ledgerBusy = false;
    function updateLedgers(chat, prevVars, nextVars, parsed, userInput) {
      /* 说明：人物账与编剧账由 updateLedgers 内部的书记官调用维护（见下）；
         这里先把既有编剧账保留，避免被兜底覆盖。 */
      try {
        var s = state.settings || {};
        var ag = Object.assign({}, ST.LEDGER_DEFAULTS, (s.agent || {}));
        /* 人物书记官独立开关：s.agent.ledgerEnabled，默认开；纯函数流水不受它影响 */
        var keeperOff = s.agent && s.agent.ledgerEnabled === false;
        var turn = (chat.ledgers && chat.ledgers.turn || 0) + 1;
        var ledgers = Object.assign({ characters: {}, world: [], items: [], plot: [], turn: turn }, chat.ledgers || {});
        ledgers.turn = turn;
        ledgers.world = (ledgers.world || []).concat(ST.extractWorldLedger(prevVars, nextVars, turn)).slice(-200);
        ledgers.items = (ledgers.items || []).concat(ST.extractItemLedger(prevVars, nextVars, turn)).slice(-400);
        ledgers.plot = (ledgers.plot || []).concat(ST.extractPlotLedger(prevVars, nextVars, turn)).slice(-200);
        chat.ledgers = ledgers;
        ST.saveChat(Object.assign({}, chat)).catch(function(){showToast("账本写入失败","warn");});
        if (console && console.debug) console.debug("[LEDGER] T" + turn + " world " + ledgers.world.length + " 条 · items " + ledgers.items.length + " 条 · plot " + ledgers.plot.length + " 条");
        /* 人物书记官：异步，不阻塞下一回合输入；完成后按 id 重取最新会话只 merge ledgers，避免整对象覆盖竞态 */
        if (keeperOff || ledgerBusy || !ST.createLedgerKeeper) return;
        ledgerBusy = true;
        var keeper = ST.createLedgerKeeper({ apiSettings: s, config: { enabled: true, maxBody: ag.maxBody, maxChars: ag.maxChars } });
        var maintext = String((parsed && parsed.maintext) || "");
        keeper.updateCharacters({
          maintext: maintext,
          userInput: userInput,
          turn: turn,
          characters: ledgers.characters,
          vars: (nextVars && nextVars.主角) || {},
          cultivationBrief: buildCultivationBrief(nextVars)
        }).then(function (res) {
          ledgerBusy = false;
          if (res.error) { if (console && console.debug) console.debug("[LEDGER] 书记官失败：" + res.error); return; }
          if (!res.delta) return;
          var merged = ST.mergeCharacterLedger(ledgers.characters, res.delta, turn, ag.maxChars);
          /* 重取最新（期间用户可能已发新回合），只写 ledgers 字段 */
          var latest = state.chats.filter(function (c) { return c.id === chat.id; })[0];
          // 已回退或被重生成替换的楼层不能再写入书记官结果。
          if (!latest || !latest.messages.some(function(m){ return m.id===chat.messages[chat.messages.length-1].id; })) return;
          if ((saving || state.isSending) && latest===activeChat()) return;
          /* 编剧账：与人物账同一次书记官调用产出，一并落库 */
          var sp = (res.delta && res.delta.screenplay) ? ST.mergeScreenplay((latest.ledgers || ledgers || {}).screenplay, res.delta.screenplay, turn) : null;
          var nextLedgers = Object.assign({}, latest.ledgers || ledgers, { characters: merged });
          if (sp) nextLedgers.screenplay = sp;
          var patched = Object.assign({}, latest, { ledgers: nextLedgers });
          /* 家族培养：书记官只负责「分点 + 写记录/描述」，点数上限由脚本封顶 */
          if (res.delta && Array.isArray(res.delta.cultivation) && ST.applyCultivation) {
            try {
              var vnext = ST.clone(latest.variables || {});
              var cult = ST.applyCultivation(vnext, res.delta.cultivation, ((vnext.世界 || {}).日期) || "");
              if (cult.granted > 0) {
                patched.variables = vnext;
                if (console && console.debug) console.debug("[CULT] 分配 " + cult.granted + " 点：" + cult.applied.map(function (a) { return a.成员; }).join("、"));
              }
              if (cult.notes && cult.notes.length && console && console.debug) console.debug("[CULT] " + cult.notes.join("；"));
            } catch (e) { if (console && console.warn) console.warn("[CULT] 培养分配失败", e); }
          }
          ST.saveChat(patched).catch(function(){showToast("账本写入失败","warn");});
          state.chats = state.chats.map(function (c) { return c.id === patched.id ? patched : c; });
          notify();
          if (console && console.debug) console.debug("[LEDGER] 人物账更新：" + Object.keys(merged).length + " 人" + (sp ? "；编剧账已更新" : ""));
        }).catch(function () { ledgerBusy = false; });
      } catch (e) {
        ledgerBusy = false;
        if (console && console.warn) console.warn("[LEDGER] 账本更新异常", e);
      }
    }

    /* 以开场白开局：重置消息，把卡内「第一条消息」作为首条 assistant 消息压入 */
    async function startWithOpening(id) {
      if (busy()) return;
      var chat = activeChat();
      if (!chat || !state.settings) return;
      var opening = (window.ISERIA && window.ISERIA.OPENINGS || []).filter(function (o) { return o.id === id; })[0];
      if (!opening) { showToast("开场白不存在", "warn"); return; }
      var userName = state.settings.userName || "旅人";
      var html = (window.APP && window.APP.renderOpeningHTML)
        ? window.APP.renderOpeningHTML(opening.text, userName)
        : String(opening.text).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }).replace(/\n/g, "<br>");
      /* 开场白 initvar：平铺键照旧保留（兼容读取），同时按映射写入 Schema 树（双轨一致） */
      var vars = ST.applyVarsPatch(chat.messages.length ? ST.initialStatData() : ST.clone(chat.variables || ST.initialStatData()), { merge: opening.vars || {} });
      vars = ST.applyVarsPatch(vars, { merge: ST.flatToStatData(opening.vars || {}) });
      /* 开场白行囊：切换开场白 = 切换这套初始物品；未配置就是空行囊（不沿用上一套） */
      (function () {
        var D = window.ISERIA || {};
        var list = Array.isArray(opening.inventory) ? opening.inventory : [];
        var inv = {};
        list.forEach(function (it) {
          var eq = (it.eq && typeof D.equipById === "function") ? D.equipById(it.eq) : null;
          if (eq) {
            inv[eq.name] = {
              物品大类: eq.cat || "一般物品", 品阶: eq.rank || "普通", 装备位: eq.slot || "无",
              面板效果: eq.stats || {}, 附加词条: (eq.affixes && eq.affixes.词条效果) || {},
              特别机制: "", 数量: it.qty || 1, 其它说明: eq.desc || ""
            };
          } else if (it.name) {
            inv[it.name] = {
              物品大类: it.type || "一般物品", 品阶: it.rank || "普通", 装备位: "无",
              面板效果: {}, 附加词条: {}, 特别机制: "", 数量: it.quantity || 1, 其它说明: it.desc || ""
            };
          }
        });
        vars.主角 = vars.主角 || {};
        vars.主角.资产与能力 = vars.主角.资产与能力 || {};
        vars.主角.资产与能力.物品栏 = inv;
      })();
      /* 开场白 initvar 也要过一遍规则引擎：校准升级所需 / 等阶 / 资源钳制 */
      if (ST.runTurnRules) { vars = ST.runTurnRules(vars, vars).vars; }
      var msg = {
        id: ST.uuid(),
        role: "assistant",
        content: opening.text,
        timestamp: Date.now(),
        parsed: { maintext: opening.text, maintextHtml: html, options: opening.options || [] },
        variablesAfter: ST.clone(vars),
        apiUsed: "opening"
      };
      if (!await updateActiveChat({ messages:[msg], variables:vars, openingSent:false, customOpening:false,
        agentState:null, ledgers:null, compaction:null, memoryKey:ST.uuid() }, chat)) return;
      showToast("已进入开场白「" + opening.name + "」，命运自此落笔", "success");
    }

    async function regenerateLast() {
      var chat = activeChat();
      if (!chat) return;
      var lastUserIdx = -1;
      for (var i = chat.messages.length - 1; i >= 0; i--) {
        if (chat.messages[i].role === "user") { lastUserIdx = i; break; }
      }
      if (lastUserIdx < 0) { showToast("没有可重 roll 的用户输入", "warn"); return; }
      var user = chat.messages[lastUserIdx];
      return sendGameMessage(user.content, {kind:user.kind,retryIndex:lastUserIdx});
    }

    function openModal(k) { state.ui = Object.assign({}, state.ui, { [k]: true }); notify(); }
    function closeModal(k) { state.ui = Object.assign({}, state.ui, { [k]: false }); notify(); }

    return {
      get state() { return state; },
      subscribe: subscribe,
      loadAll: loadAll,
      // 会话
      createChat: createChat, selectChat: selectChat, removeChat: removeChat,
      sendMessage: sendGameMessage,
      editMessage: editMessage, deleteMessage: deleteMessage,
      rollbackTo: rollbackTo, jumpToFloor: jumpToFloor, branchFromMessage: branchFromMessage,
      // 设置
      updateSettings: updateSettings, setChatVariables: setChatVariables,
      // 世界书 / 预设
      toggleLorebook: toggleLorebook, addLorebook: addLorebook, updateLorebook: updateLorebook,
      deleteLorebook: deleteLorebook, addLorebookFromDefault: addLorebookFromDefault,
      addPreset: addPreset, updatePreset: updatePreset, deletePreset: deletePreset, addPresetFromDefault: addPresetFromDefault,
      // v3
      sendGameMessage: sendGameMessage, regenerateLast: regenerateLast, abortStream: abortStream,
      askNarrator: askNarrator,
      startWithOpening: startWithOpening,
      // 弹层
      openModal: openModal, closeModal: closeModal,
      // 其他
      showToast: showToast, isDemo: isDemo,
      activeChat: activeChat, activePreset: activePreset
    };
  };

  ST.store = ST.createSillytavernStore();
})(window.ST);
