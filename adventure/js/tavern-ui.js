/* ============================================================
   SillyTavern Web — 游戏模式 UI（vanilla）
   对照 tavernlike@3.0.0 GameView / ThinkingFold / MainTextPane /
   OptionList / HistoryDrawer / SettingsModal / LorebookModal /
   PresetModal / VariablesModal，移植到本原型的暗色魔典设计系统。
   订阅 ST.store，把流式解析结果渲染为 正文 + 选项，并把 <vars>
   回灌到游戏状态栏（HP/MP/金钱/紧张度/羁绊…）。
   ============================================================ */
(function () {
  "use strict";
  var ST = window.ST;
  var UI = window.APP;
  if (!ST || !UI) { console.error("[tavern] ST 或 APP 未就绪"); return; }
  var store = ST.store;
  var esc = UI.esc, icon = UI.icon;

  var el = {
    toolbar: null, thinking: null, maintext: null, panels: null, options: null, sum: null,
    input: null, hint: null, wrap: null, openings: null
  };
  var lastVarsKey = "";
  var lastCombatMsgId = ""; // 已处理过 <战斗结算> 的消息 id（防止重复切入）
  var lastUltMsgId = "";    // 已处理过 <奥义演出> 的消息 id（防止重复播放）
  var lastPanelKey = "";    // 面板区的渲染指纹（避免每帧重建 DOM）
  var orderIndex = {};      // identifier → prompt_order 项（预设弹层内按 identifier 联动）

  /* ---------------- 骨架 ---------------- */
  function renderSkeleton() {
    var host = document.getElementById("tavern-game");
    if (!host) return;
    host.innerHTML =
      '<div class="tv-toolbar" id="tv-toolbar">' +
        '<button class="tv-btn" id="tv-history" type="button">' + icon("i-scroll") + '<span>历史</span><span class="tv-badge" id="tv-badge-msgs">0</span></button>' +
        '<button class="tv-btn" id="tv-opening" type="button">' + icon("i-quill") + '<span>开场白</span></button>' +
        '<button class="tv-btn" id="tv-settings" type="button">' + icon("i-gear") + '<span>设置</span></button>' +
        '<button class="tv-btn" id="tv-lorebooks" type="button">' + icon("i-map") + '<span>世界书</span><span class="tv-badge" id="tv-badge-books">0</span></button>' +
        '<button class="tv-btn" id="tv-presets" type="button">' + icon("i-wand") + '<span>预设</span></button>' +
        '<button class="tv-btn" id="tv-ledger" type="button">' + icon("i-scroll") + '<span>账本</span></button>' +
        '<button class="tv-btn" id="tv-narrator" type="button">' + icon("i-eye") + '<span id="tv-narrator-name">叙述者</span></button>' +
        '<button class="tv-btn" id="tv-variables" type="button">' + icon("i-grid") + '<span>变量</span><span class="tv-badge" id="tv-badge-vars">0</span></button>' +
        '<button class="tv-btn" id="tv-combat" type="button">' + icon("i-sword") + '<span>战斗</span></button>' +
        '<span class="tv-spacer"></span>' +
        '<span class="tv-conn" id="tv-conn"></span>' +
        '<button class="tv-btn" id="tv-regen" type="button">' + icon("i-spark") + '<span>重 roll</span></button>' +
        '<button class="tv-btn tv-btn-stop" id="tv-stop" type="button" hidden>' + icon("i-close") + '<span>停止</span></button>' +
      '</div>' +
      '<div class="tv-pane">' +
        '<details class="tv-think" id="tv-think" hidden><summary>' + icon("i-eye") + '思考过程<span class="tv-think-peek" id="tv-think-peek"></span></summary><div class="tv-think-body" id="tv-think-body"></div></details>' +
        '<div class="tv-openings" id="tv-openings" hidden></div>' +
        '<article class="tv-maintext" id="tv-maintext"></article>' +
        '<div class="tv-panels" id="tv-panels"></div>' +
        '<p class="tv-sum" id="tv-sum" hidden></p>' +
        '<div class="tv-options" id="tv-options"></div>' +
        '<div class="tv-inputbar">' +
          '<input class="tv-input" id="tv-input" type="text" placeholder="自由输入你的行动…（回车发送）" autocomplete="off" />' +
          '<button class="tv-send" id="tv-send" type="button">' + icon("i-chev-r") + '<span>发送</span></button>' +
        '</div>' +
      '</div>';

    el.thinking = document.getElementById("tv-think");
    el.maintext = document.getElementById("tv-maintext");
    el.panels = document.getElementById("tv-panels");
    el.openings = document.getElementById("tv-openings");
    el.options = document.getElementById("tv-options");
    el.sum = document.getElementById("tv-sum");
    el.input = document.getElementById("tv-input");

    document.getElementById("tv-history").addEventListener("click", openHistory);
    document.getElementById("tv-opening").addEventListener("click", openOpeningPicker);
    document.getElementById("tv-settings").addEventListener("click", openSettings);
    document.getElementById("tv-lorebooks").addEventListener("click", openLorebooks);
    document.getElementById("tv-presets").addEventListener("click", openPresets);
    document.getElementById("tv-ledger").addEventListener("click", openLedger);
    document.getElementById("tv-narrator").addEventListener("click", openNarrator);
    document.getElementById("tv-variables").addEventListener("click", openVariables);
    document.getElementById("tv-combat").addEventListener("click", function () {
      if (UI.switchView) UI.switchView("combat");
    });
    document.getElementById("tv-regen").addEventListener("click", function () {
      if (window.MP && window.MP.isInRoom()) return store.showToast("联机中不能单独重生成回合","warn");
      store.regenerateLast();
    });
    document.getElementById("tv-stop").addEventListener("click", function () { store.abortStream(); });
    document.getElementById("tv-send").addEventListener("click", submitInput);
    el.input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); submitInput(); } });
  }

  function submitInput() {
    var text = el.input.value.trim();
    if (!text) return;
    if (store.state.isSending) { UI.toast({ type: "warn", title: "正在生成", msg: "请等待本回合结束或点击「停止」。" }); return; }
    /* 联机房间内：输入框内容是「我这一回合的行动」，先交到房间排队；
       主模型只在队长点「推进」后跑一次，不会因为你按下回车就推进剧情。 */
    var chatId=store.state.activeChatId;
    function restoreDraft() {
      if (!el.input.value && chatId===store.state.activeChatId) el.input.value=text;
    }
    if (window.MP && window.MP.isInRoom()) {
      el.input.value = "";
      window.MP.submitAction(text).then(function () {
        UI.toast({ type: "success", title: "已提交行动", msg: "等所有人就绪后由队长推进。", timeout: 3500 });
      }).catch(function (e) {
        restoreDraft();
        UI.toast({ type: "warn", title: "联机", msg: String((e && e.message) || e), timeout: 6000 });
      });
      return;
    }
    if (store.isDemo()) { store.showToast("请先在设置中配置接口", "warn"); return; }
    el.input.value = "";
    store.sendGameMessage(text).then(function (ok) { if (!ok) restoreDraft(); }, restoreDraft);
  }

  /* ---------------- 渲染 ---------------- */
  function lastAssistant(chat) {
    if (!chat) return null;
    for (var i = chat.messages.length - 1; i >= 0; i--) if (chat.messages[i].role === "assistant") return chat.messages[i];
    return null;
  }
  function optionHTML(text, idx) {
    /* 模型常自带「1. / 2、 / （3）」编号，界面已有序号 —— 剥掉行首编号避免双重编号 */
    var clean = String(text || "").replace(/^\s*[（(]?\s*[0-9一二三四五六七八九十]{1,2}\s*[）).、,:：]\s*/, "").trim();
    return '<button class="tv-opt" id="tv-opt-' + idx + '" type="button"><span class="tv-opt-key">' + (idx + 1) + "</span>" +
      '<span class="tv-opt-txt">' + esc(clean) + "</span>" + icon("i-chev-r") + "</button>";
  }
  function bindOptions(list) {
    Array.prototype.forEach.call(document.querySelectorAll("#tv-options .tv-opt"), function (btn, i) {
      btn.addEventListener("click", function () {
        if (store.state.isSending) return;
        if (window.MP && window.MP.isInRoom()) { window.MP.submitAction(list[i]).catch(function () { }); return; }
        store.sendGameMessage(list[i]);
      });
    });
  }

  /* 存储可用性自检：无痕 / 被内嵌限制时 IndexedDB 与 localStorage 会被拒，
     此时连会话都只能存在内存里 —— 必须显式告诉玩家，别让他以为是自己操作丢了档。 */
  var warnedStorage = false;
  function checkStorageOnce() {
    if (warnedStorage) return;
    var kind = (ST.getBackendKind && ST.getBackendKind()) || "none";
    var lsOk = true;
    try {
      window.localStorage.setItem("__iseria_probe__", "1");
      window.localStorage.removeItem("__iseria_probe__");
    } catch (e) { lsOk = false; }
    if (kind === "indexeddb" && lsOk) return;
    warnedStorage = true;
    UI.toast({
      type: "warn", title: "本机存储不可用",
      msg: "当前浏览器环境（无痕模式或被内嵌限制）拒绝了本地存档，刷新会丢失进度。请用普通窗口打开，或允许本站使用存储。",
      timeout: 9000
    });
  }

  function paint() {
    var s = store.state;
    var chat = store.activeChat();
    if (chat) UI.enterChat(chat.id);
    var streaming = s.streamState.isStreaming;
    var last = lastAssistant(chat);
    if (s.initialized) checkStorageOnce();

    var display = streaming
      ? { thinking: s.streamState.thinking, maintext: s.streamState.maintext, maintextHtml: "", options: s.streamState.options, sum: s.streamState.sum }
      : {
          thinking: (last && last.parsed && last.parsed.thinking) || "",
          maintextRolled: (last && last.parsed && last.parsed.maintextRolled) || "",
          maintext: (last && last.parsed && last.parsed.maintext) || (last ? last.content : ""),
          maintextHtml: (last && last.parsed && last.parsed.maintextHtml) || "",
          options: (last && last.parsed && last.parsed.options) || [],
          sum: (last && last.parsed && last.parsed.sum) || ""
        };

    // 数字徽标
    var setBadge = function (id, n) {
      var b = document.getElementById(id);
      if (!b) return;
      b.textContent = n;
      b.hidden = !n;
    };
    setBadge("tv-badge-msgs", chat ? chat.messages.length : 0);
    setBadge("tv-badge-books", (s.settings && s.settings.activeLorebookIds ? s.settings.activeLorebookIds.length : 0));
    setBadge("tv-badge-vars", chat ? Object.keys(chat.variables || {}).length : 0);
    /* 联机徽标：房间里显示「已就绪人数」，方便一眼看出谁还没写 */
    if (window.MP) {
      var mp = window.MP.snapshot();
      var mb = document.getElementById("mp-badge");
      if (mb) {
        var mn = mp.inRoom ? mp.readyCount : 0;
        mb.textContent = mn;
        mb.hidden = !mn;
      }
    }

    // 连接状态
    var conn = document.getElementById("tv-conn");
    if (conn) {
      var demo = store.isDemo();
      conn.className = "tv-conn" + (demo ? " is-demo" : " is-live");
      conn.innerHTML = icon(demo ? "i-info" : "i-check") + "<span>" + (demo ? "未配置接口" : "已连接") + "</span>";
    }
    // 停止按钮
    var stopBtn = document.getElementById("tv-stop");
    if (stopBtn) stopBtn.hidden = !s.isSending;
    document.getElementById("tv-regen").disabled = s.isSending;

    // 思考折叠
    var mode = (s.settings && s.settings.thinkingDisplay) || "fold";
    if (el.thinking) {
      el.thinking.hidden = !display.thinking || mode === "hide";
      var peek = document.getElementById("tv-think-peek");
      if (peek) peek.textContent = display.thinking ? " · " + display.thinking.slice(0, 34) + (display.thinking.length > 34 ? "…" : "") : "";
      var body = document.getElementById("tv-think-body");
      if (body) body.textContent = display.thinking;
      if (mode === "inline") el.thinking.setAttribute("open", "");
    }
    // 开场白选择器：尚无任何消息时展示「选择开场白 · 命运的起点」
    var needOpening = !streaming && !!chat && chat.messages.length === 0;
    if (el.openings) {
      el.openings.hidden = !needOpening;
      if (needOpening) {
        renderOpeningGrid(el.openings, false);
        if (chat.customOpening) {
          var retry=document.createElement("button");
          retry.className="btn btn-gold";
          retry.textContent="生成角色开场";
          retry.id="tv-retry-opening";
          retry.onclick=UI.sendOpeningTurn;
          el.openings.prepend(retry);
        }
      }
    }
    if (el.maintext) el.maintext.hidden = needOpening;
    paintNarratorName();
    // 正文（开场白消息带预渲染 html 分支）
    if (el.maintext && !needOpening) {
      /* 阶段性思维链 / 作者注（<!-- … --> 等）在渲染前再兜底剥一次，绝不显示给玩家 */
      /* 行内骰子宏：优先用落库时已掷定的文本（maintextRolled），流式期间仍显示宏原文 */
      var rawText = display.maintextRolled || display.maintext || "";
      /* 外语台词 <语|精灵语>…</语>：预设正则原本把它换成内联 HTML 条，
         那套注入会破主题，这里改成抽成占位符后由本站样式渲染。 */
      const storyPanels = [];
      if (!streaming && !display.maintextHtml) {
        rawText = ST.replaceStoryPanels(rawText, (tag, body) => {
          storyPanels.push(ST.renderPanelBlock(tag, body));
          return "\n@@STORY" + (storyPanels.length - 1) + "@@\n";
        });
      }
      var langLines = [];
      var preLang = String(rawText).replace(/<语\s*\|\s*([^>|：\n]+)>([\s\S]*?)<\/语>/g, function (m, lang, body) {
        langLines.push({ lang: String(lang || "").trim(), body: String(body || "").trim() });
        return "@@LANG" + (langLines.length - 1) + "@@";
      });
      /* 内嵌思维链（NPC 心声 / 战斗内演算）：先抽成占位符，正文渲染完再换成折叠块 ——
         这样它们不会混进正文，也不必挤进主思维链的折叠区。 */
      var inlineCots = [];
      var preCot = preLang.replace(/<(NPC思维链|战斗思维链)>([\s\S]*?)<\/\1>/g, function (m, tag, body) {
        inlineCots.push({ tag: tag, body: String(body || "").trim() });
        return "\n@@COT" + (inlineCots.length - 1) + "@@\n";
      });
      var plain = ST.stripThoughts ? ST.stripThoughts(preCot) : preCot;
      /* 流式期间内嵌标签还没闭合，抽不成占位符；这里把残留的标签标记抹掉，
         免得玩家眼看着 `<NPC思维链>`、`<语|精灵语>` 这样的原文往外冒。 */
      plain = plain.replace(/<\/?(?:NPC思维链|战斗思维链|语\s*\|[^>\n]{0,24})>/g, "");
      /* 开场白消息自带预渲染 html；模型回合在流式结束后补渲染一次：
         <角色|情绪>台词</角色> 走头像气泡，避免把尖括号原样甩给玩家。
         流式过程中仍走纯文本（标签未闭合时无法安全成泡）。 */
      var html = display.maintextHtml;
      if (!html && !streaming && plain && window.APP && window.APP.renderOpeningHTML) {
        html = window.APP.renderOpeningHTML(plain, (s.settings && s.settings.userName) || "旅人");
      }
      var outHtml = html || (esc(plain).replace(/\n/g, "<br>"));
      if (inlineCots.length) {
        outHtml = outHtml.replace(/@@COT(\d+)@@/g, function (m, i) {
          var c = inlineCots[Number(i)];
          if (!c) return "";
          var label = c.tag === "NPC思维链" ? "NPC 心声" : "战斗内演算";
          return '<details class="tv-cot-inline"><summary>' + label + '</summary>' +
            '<div class="tv-cot-inline-body">' + esc(c.body).replace(/\n/g, "<br>") + "</div></details>";
        });
      }
      if (langLines.length) {
        outHtml = outHtml.replace(/@@LANG(\d+)@@/g, function (m, i) {
          var L = langLines[Number(i)];
          if (!L) return "";
          return '<span class="tv-lang"><i>' + esc(L.lang) + "</i><em>" + esc(L.body) + "</em></span>";
        });
      }
      if (storyPanels.length) outHtml = outHtml.replace(/@@STORY(\d+)@@/g, (m,i) => storyPanels[i] || "");
      el.maintext.innerHTML = outHtml + (streaming ? '<span class="caret"></span>' : "");
    }
    // 选项
    if (el.options) {
      if (needOpening) { el.options.innerHTML = ""; }
      else {
        el.options.innerHTML = display.options.length
          ? display.options.map(optionHTML).join("")
          : (streaming ? "" : '<p class="tv-empty">等待本回合选项…</p>');
        bindOptions(display.options);
      }
    }
    // 世界书面板（敌情 / 人物 / 检定 / 生产 / 战报 / 物品数据 / 小剧场…）
    /* 只在流式结束后渲染：面板是回合产物，边流边拼会闪。
       数据取自消息落库时保存的 parsed.panels，所以回看历史消息照样有卡。 */
    if (el.panels) {
      if (needOpening || streaming) { el.panels.innerHTML = ""; lastPanelKey = ""; }
      else {
        var pTags = (last && last.parsed && last.parsed.panelOrder) || [];
        var pKey = (last && last.id ? last.id : "") + "|" + pTags.join(",") + "|" + pTags.length;
        if (pKey !== lastPanelKey) {
          lastPanelKey = pKey;
          el.panels.innerHTML = last && last.parsed && ST.renderPanels ? ST.renderPanels(last.parsed) : "";
        }
      }
    }

    // 总结
    if (el.sum) {
      el.sum.hidden = !display.sum;
      el.sum.innerHTML = display.sum ? '<span class="tv-sum-k">本回合总结</span>' + esc(display.sum) : "";
    }

    // <vars> → 游戏界面
    if (chat) {
      var key = chat.id + "|" + JSON.stringify(chat.variables || {});
      if (key !== lastVarsKey) {
        lastVarsKey = key;
        UI.applyGameVariables(chat.variables || {});
      }
    }

    // 战场来自已保存的回复。重生成、回退、分支和切换会话都使用同一条重建路径。
    var battleKey = chat ? chat.id + "|" + (last ? last.id : "") : "";
    if (battleKey !== lastCombatMsgId) {
      lastCombatMsgId = battleKey;
      var frames = ST.combatFrames(chat ? chat.messages : []);
      UI.restoreCombat(frames);
      if (frames.length) UI.switchView("combat");
      else if (UI.S.view === "combat") UI.switchView("tavern");
    }

    // <奥义演出> → 全屏奥义演出（按消息 id 去重）
    var ultTag = last && last.parsed && last.parsed.unknown && last.parsed.unknown["奥义演出"];
    if (ultTag && last.id !== lastUltMsgId) {
      lastUltMsgId = last.id;
      if (UI.showUltimate) UI.showUltimate(ultTag);
    }
  }

  /* ---------------- 弹层：设置 ---------------- */
  function field(label, value, id, type) {
    return '<label class="tv-field"><span>' + esc(label) + '</span><input id="' + id + '" type="' + (type || "text") + '" value="' + esc(value == null ? "" : value) + '" /></label>';
  }

  /* 叙事偏好（预设策展）：把卡里 95 条 prompt 按「单选组 + 开关组」暴露给玩家。
     数据在 js/preset-profile.js，这里只负责渲染与回写。 */
  function narrativeSectionHTML(s) {
    var P = ST.PRESET_PROFILE;
    if (!P) return "";
    var nv = P.narrativeOf(s);
    var h = '<div class="tv-sect tv-narr"><h3>' + icon("i-feather") + "叙事偏好（预设策展）</h3>" +
      '<p class="tv-hint">卡内 95 条 prompt 已按层重组：每组只能选一个，关掉的条目不注入、也不参与变量预扫。' +
      '当前每回合预设约 <b id="nv-chars">' + (ST.presetCharCount ? ST.presetCharCount(s) : "—") + "</b> 字（不含世界书与历史）。</p>";
    /* 叙述者：风格的总载体 —— 选它即装载 基调/文风/扮演原则 */
    var narrs = ST.NARRATORS || [];
    if (narrs.length) {
      var curN = ST.narratorOf ? ST.narratorOf(s) : null;
      h += '<div class="tv-nv-group"><div class="tv-nv-head">叙述者（决定「谁在讲」：嗓音 + 基调 + 文风 + 扮演原则）</div>' +
        '<div class="narr-pick">' + narrs.map(function (n) {
          return '<button class="narr-opt' + (curN && curN.id === n.id ? " is-on" : "") + '" data-nv-narrator="' + n.id + '" type="button">' +
            "<b>" + esc(n.name) + "</b><i>" + esc(n.oneLiner) + "</i></button>";
        }).join("") + "</div></div>";
    }
    /* 单选组 */
    var ovState = (ST.narratorStyleState ? ST.narratorStyleState(s) : { overridden: {} }).overridden || {};
    P.singles.forEach(function (g) {
      var followable = g.key === "tone" || g.key === "style" || g.key === "principle";
      var ov = !!ovState[g.key];
      h += '<label class="tv-line"><span>' + esc(g.label) +
        '<i class="tv-sub">' + esc(g.desc) + (followable ? (ov ? " · 已覆盖" : " · 跟随叙述者") : "") + "</i></span>" +
        (followable ? '<button class="narr-reset" data-nv-reset="' + g.key + '" type="button" title="清掉手动覆盖，重新跟随叙述者">↺</button>' : "") +
        '<select data-nv-single="' + g.key + '">' +
        g.items.map(function (it) {
          return '<option value="' + it.id + '"' + (nv.style[g.key] === it.id ? " selected" : "") + ">" +
            esc(it.name) + " · " + it.chars + " 字</option>";
        }).join("") + "</select></label>";
    });
    /* 开关组 */
    P.toggles.forEach(function (g) {
      h += '<div class="tv-nv-group"><div class="tv-nv-head">' + esc(g.label) + "</div>";
      g.items.forEach(function (it) {
        var on = it.locked ? true : nv.toggles[it.id] !== false;
        h += '<label class="tv-check' + (it.locked ? " is-locked" : "") + '"><input type="checkbox" data-nv-toggle="' + it.id + '"' +
          (on ? " checked" : "") + (it.locked ? " disabled" : "") + " /><span>" + esc(it.name) +
          '<i class="tv-sub">' + it.chars + " 字</i></span></label>";
      });
      h += "</div>";
    });
    /* 输出预算 */
    var o = nv.output;
    h += '<div class="tv-nv-group"><div class="tv-nv-head">输出预算（改动后自动停用卡里的「输出语言」，改用这里的值）</div>' +
      '<div class="tv-row">' + field("正文最少字数", o.minChars, "nv-min", "number") + field("正文最多字数", o.maxChars, "nv-max", "number") + "</div>" +
      '<div class="tv-row">' + field("对白占比", o.dialogue, "nv-dialog") + field("语言", o.language, "nv-lang") + "</div>" +
      '<label class="tv-field"><span>思维链预算</span><input id="nv-cot" type="text" value="' + esc(o.cotBudget) + '" /></label></div>';
    /* 采样 */
    var sp = nv.sampling;
    h += '<div class="tv-nv-group"><div class="tv-nv-head">采样（卡内原值：temperature 1.01 · presence 0.5 · max_tokens 60000）</div>' +
      '<div class="tv-row">' + field("temperature", sp.temperature, "nv-temp", "number") + field("top_p", sp.topP, "nv-topp", "number") + "</div>" +
      '<div class="tv-row">' + field("presence_penalty", sp.presencePenalty, "nv-pres", "number") +
      field("frequency_penalty", sp.frequencyPenalty, "nv-freq", "number") +
      field("max_tokens", sp.maxTokens, "nv-maxtok", "number") + "</div></div>";
    return h + "</div>";
  }
  /* 模型下拉框：已获取的模型列表 + 自定义项；当前模型不在列表时置顶保留 */
  function modelField(selId, current) {
    return '<label class="tv-field tv-field-col"><span>模型</span>' +
      '<select id="' + selId + '">' +
      (current ? '<option value="' + esc(current) + '" selected>' + esc(current) + "</option>" : '<option value="">（尚未获取 · 打开即自动拉取）</option>') +
      '<option value="__custom">✎ 自定义模型…</option>' +
      "</select>" +
      '<input id="' + selId + '-custom" type="text" placeholder="输入模型 ID，如 gpt-4o-mini" hidden style="margin-top:7px" />' +
      "</label>";
  }
  function fillModelSelect(selId, models, source, current) {
    var sel = document.getElementById(selId);
    if (!sel) return;
    var html = "";
    if (source === "fallback") html += '<option value="__note" disabled>── 远端未响应 · 以下为常用模型 ──</option>';
    if (current && models.indexOf(current) < 0) html += '<option value="' + esc(current) + '" selected>' + esc(current) + "（当前）</option>";
    html += models.map(function (m) {
      return '<option value="' + esc(m) + '"' + (m === current ? " selected" : "") + ">" + esc(m) + "</option>";
    }).join("");
    html += '<option value="__custom">✎ 自定义模型…</option>';
    sel.innerHTML = html;
    syncModelCustom(selId);
  }
  function syncModelCustom(selId) {
    var custom = document.getElementById(selId + "-custom");
    var sel = document.getElementById(selId);
    if (sel && custom) custom.hidden = sel.value !== "__custom";
  }
  function modelValue(selId) {
    var sel = document.getElementById(selId);
    if (!sel) return "";
    if (sel.value === "__custom") {
      var c = document.getElementById(selId + "-custom");
      return c ? c.value.trim() : "";
    }
    return sel.value === "__note" ? "" : sel.value;
  }
  function openSettings() {
    var s = store.state.settings;
    if (!s) return;
    var ast = store.state.assets || {};
    var api = s.api || {};
    var sec = api.secondary || {};
    var ag = Object.assign({}, (ST.AGENT_DEFAULTS || {}), s.agent || {});
    var body =
      narrativeSectionHTML(s) +
      '<div class="tv-sect"><h3>' + icon("i-gear") + "接口</h3>" +
      '<label class="tv-field"><span>基础 URL（任意 OpenAI 兼容端点，可自由填写）</span><input id="set-baseurl" type="text" list="tv-hosts" autocomplete="off" spellcheck="false" placeholder="https://api.deepseek.com/v1" value="' + esc(api.baseUrl || "") + '" /></label>' +
      '<datalist id="tv-hosts">' + ((ST.API_HOSTS || []).map(function (h) { return '<option value="' + esc(h.url) + '">' + esc(h.name) + "</option>"; }).join("")) + "</datalist>" +
      field("API Key", api.apiKey, "set-apikey", "password") +
      modelField("set-model", api.model) +
      '<div class="tv-row"><button class="btn btn-ghost btn-sm" id="set-test" type="button">测试连接</button>' +
      '<button class="btn btn-ghost btn-sm" id="set-models" type="button">获取模型列表</button>' +
      '<span class="tv-testres" id="set-testres"></span></div></div>' +

      '<div class="tv-sect"><h3>' + icon("i-branch") + "双 API 分流</h3>" +
      '<label class="tv-check"><input type="checkbox" id="set-secen" ' + (sec.enabled ? "checked" : "") + ' /><span>启用次 API（变量 / 总结交给更便宜的模型）</span></label>' +
      field("次 API URL", sec.baseUrl, "set-securl") +
      field("次 API Key", sec.apiKey, "set-seckey", "password") +
      modelField("set-secmodel", sec.model) +
      '<div class="tv-row"><button class="btn btn-ghost btn-sm" id="set-models-sec" type="button">获取模型列表</button>' +
      '<span class="tv-testres" id="set-testres-sec"></span></div></div>' +

      '<div class="tv-sect"><h3>' + icon("i-spark") + "Agent 模式（世界书调度 + 输出审查）</h3>" +
      '<label class="tv-check"><input type="checkbox" id="set-agent-en" ' + (ag.enabled ? "checked" : "") + ' /><span>开启 Agent 模式：世界书改由 Agent 按剧情检索后注入，主模型不再自己扫世界书</span></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-agent-rule" ' + (ag.review ? "checked" : "") + ' /><span>开启输出审查：按规则条目核查战斗轮 / 鉴定 / 输出格式，并修正剧情逻辑漏洞</span></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-agent-sticky" ' + (ag.sticky ? "checked" : "") + ' /><span>粘性注入（推荐）：已注入条目跨回合保留、只增不改 → 前缀稳定、缓存命中率高</span></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-agent-dis" ' + (ag.includeDisabled ? "checked" : "") + ' /><span>索引「已禁用」条目（本卡规则类条目多为禁用态 = 作者本意是改为按需注入）</span></label>' +
      '<label class="tv-line"><span>EJS 处理</span><select id="set-agent-ejs">' +
      '<option value="strip"' + (ag.ejsMode !== "render" ? " selected" : "") + '>剥离模板（安全 · 默认）</option>' +
      '<option value="render"' + (ag.ejsMode === "render" ? " selected" : "") + '>真渲染（用当前变量算出年龄/HP 等具体值）</option>' +
      '</select></label>' +
      '<label class="tv-field"><span>忽略的条目（按标题子串匹配，逗号分隔）</span><input id="set-agent-exclude" type="text" value="' + esc((ag.excludeTitles || []).join(",")) + '" placeholder="例如 [职业技能树]" /></label>' +
      '<div class="tv-row">' +
      field("注入预算（字符）", ag.injectBudget, "set-agent-budget", "number") +
      field("单条读取上限（字符）", ag.readLimit, "set-agent-read", "number") +
      field("分块大小（字符）", ag.chunkChars, "set-agent-chunk", "number") +
      "</div>" +
      '<label class="tv-field"><span>Agent 模型（留空 = 用次 API；未启用次 API 则用主 API）</span><input id="set-agent-model" type="text" value="' + esc(ag.model || "") + '" placeholder="例如 deepseek-chat" /></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-agent-write" ' + (ag.write !== false ? "checked" : "") + ' /><span>允许 Agent 直接改你的东西：技能 / 装备 / 物品 / 神术 / 任务 / 货币（属性与家族产业仍受保护）</span></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-agent-debug" ' + (ag.debug ? "checked" : "") + ' /><span>调试日志（控制台输出检索过程，便于排查）</span></label>' +
      '<div class="tv-row"><button class="btn btn-ghost btn-sm" id="set-agent-log" type="button">查看 Agent 日志</button><span class="tv-testres">看它本轮检索了什么、改了什么</span></div>' +
      '<label class="tv-check"><input type="checkbox" id="set-dice-pool"' + (ag.dicePoolEnabled ? " checked" : "") + ' /><span>注入预掷骰池（默认关：改由模型写 {{roll 1d20}}，显示时掷出真值，省 token）</span></label>' +
      '<label class="tv-line"><span>检索 / 审查频率（缓存优化）</span><select id="set-agent-freq">' +
      '<option value="3"' + ((Number(ag.searchEveryTurns) || 3) === 3 ? " selected" : "") + '>每 3 回合（推荐 · 战斗必跑 · 缓存命中最高）</option>' +
      '<option value="1"' + (Number(ag.searchEveryTurns) === 1 ? " selected" : "") + '>每回合（最准 · 缓存命中最低）</option>' +
      '<option value="5"' + (Number(ag.searchEveryTurns) === 5 ? " selected" : "") + '>每 5 回合（最省）</option>' +
      '</select></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-ledger-en" ' + (s.agent.ledgerEnabled !== false ? "checked" : "") + ' /><span>人物书记官（独立上下文维护人物性格/关系/生死账本，走次 API）</span></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-ledger-inject" ' + (s.agent.ledgerInject === true ? "checked" : "") + ' /><span>把人物账摘要注入主模型（默认关：账本与主模型完全隔离；开启后主模型每回合能看到在场人物一行式状态）</span></label>' +
      '<label class="tv-line"><span>结构化规则 rules.json</span><select id="set-agent-rules">' +
      '<option value="auto"' + (ag.rulesMode !== "off" ? " selected" : "") + '>auto（有则用，缺失/损坏自动回退散文）</option>' +
      '<option value="off"' + (ag.rulesMode === "off" ? " selected" : "") + '>off（完全不用，纯散文审查）</option>' +
      '</select></label>' +
      '<label class="tv-check"><input type="checkbox" id="set-agent-contract" ' + (ag.rulesContract === "relevant" ? "checked" : "") + ' /><span>把本轮相关规则的紧凑 JSON 也注入主模型（放尾部易变区，不影响前缀缓存）</span></label>' +
      '<label class="tv-line"><span>上下文压缩</span><select id="set-agent-cmp">' +
      '<option value="turns"' + (ag.compaction !== "off" ? " selected" : "") + '>固定回合数收「编年史卷」（推荐）</option>' +
      '<option value="off"' + (ag.compaction === "off" ? " selected" : "") + '>关闭（历史只增不压缩）</option>' +
      '</select></label>' +
      '<div class="tv-row">' +
      field("每 N 回合收一卷", ag.compactionEveryTurns, "set-agent-cmp-every", "number") +
      field("最近保留原文的回合数", ag.compactionKeepTurns, "set-agent-cmp-keep", "number") +
      "</div>" +
      '<label class="tv-line"><span>长期记忆检索</span><select id="set-agent-mem">' +
      '<option value="keyword"' + (ag.memory !== "off" ? " selected" : "") + '>关键词/实体检索（默认，零 API 成本）</option>' +
      '<option value="off"' + (ag.memory === "off" ? " selected" : "") + '>关闭（不建记忆库、不检索）</option>' +
      '</select></label>' +
      '<div class="tv-row">' +
      field("每次注入几条", ag.memoryTopK, "set-agent-mem-topk", "number") +
      field("最低相关分", ag.memoryMinScore, "set-agent-mem-score", "number") +
      "</div>" +
      '<p class="hint">开启后：世界书固定在消息最前面、聊天记录在末尾、变量与格式约定挪到末尾（三者共同保证前缀缓存命中）。审查不通过时会带修正指令重生成一次。</p></div>' +

      '<div class="tv-sect"><h3>' + icon("i-eye") + "显示</h3>" +
      '<label class="tv-line"><span>UI 模式</span><select id="set-uimode"><option value="game"' + (s.uiMode === "game" ? " selected" : "") + '>游戏式（正文 + 选项）</option><option value="chat"' + (s.uiMode === "chat" ? " selected" : "") + '>聊天列表</option></select></label>' +
      '<label class="tv-line"><span>思考显示</span><select id="set-think"><option value="fold"' + (s.thinkingDisplay === "fold" ? " selected" : "") + '>折叠</option><option value="hide"' + (s.thinkingDisplay === "hide" ? " selected" : "") + '>隐藏</option><option value="inline"' + (s.thinkingDisplay === "inline" ? " selected" : "") + '>展开</option></select></label>' +
      '<label class="tv-field"><span>角色名（{{char}}）</span><input id="set-char" type="text" value="' + esc(s.characterName) + '" /></label>' +
      '<label class="tv-field"><span>用户名（{{user}}）</span><input id="set-user" type="text" value="' + esc(s.userName) + '" /></label></div>' +

      '<div class="tv-sect"><h3>' + icon("i-scroll") + "标签集与格式约定</h3>" +
      '<label class="tv-field"><span>自定义标签（空格分隔，需含 maintext 与 option）</span><input id="set-tags" type="text" value="' + esc((s.customTags || []).join(" ")) + '" /></label>' +
      '<label class="tv-line"><span>世界书 EJS 模板</span><select id="set-worldejs">' +
      '<option value="render"' + (s.worldEjsMode !== "strip" && s.worldEjsMode !== "off" ? " selected" : "") + '>渲染：用当前变量算出成品文本（推荐）</option>' +
      '<option value="strip"' + (s.worldEjsMode === "strip" ? " selected" : "") + '>剥离：不执行模板，只去掉 &lt;% %&gt;</option>' +
      '<option value="off"' + (s.worldEjsMode === "off" ? " selected" : "") + '>原样注入：模板代码会进提示词（旧行为）</option>' +
      '</select></label>' +
      '<p class="hint">本卡有 127 条条目含 EJS 模板（如 &lt;% getvar(\'stat_data.世界.日期\') %&gt;）。' +
      '「渲染」会把它们替换成当前存档的真实值；单条模板出错或被安全拦截时，会自动退回「剥离」，不会中断本轮。</p>' +
      '<label class="tv-field tv-field-col"><span>注入给模型的格式约定（formatPromptTemplate）</span><textarea id="set-fmt" rows="6">' + esc(s.formatPromptTemplate || "") + "</textarea></label></div>" +

      '<div class="tv-sect"><h3>' + icon("i-info") + "数据</h3>" +
      '<div class="tv-row"><button class="btn btn-ghost btn-sm" id="set-export" type="button">导出全部数据</button>' +
      '<button class="btn btn-ghost btn-sm" id="set-import" type="button">导入备份</button>' +
      '<span class="tv-testres" id="tv-dbres"></span></div>' +
      '<div class="tv-row"><button class="btn btn-ghost btn-sm" id="set-recreate" type="button">' + icon("i-crown") + "重新创建角色</button>" +
      '<button class="btn btn-ember btn-sm" id="set-reset" type="button">' + icon("i-alert") + "清空存档并重新开始</button></div>" +
      '<p class="hint">已装载：世界书 ' + (ast.worldbook ? ast.worldbookEntries + " 条" : "未装载") + " · 预设 " + (ast.preset ? esc(ast.preset.name || "伊瑟利亚专属") : "内置默认") + "</p></div>" +

      '<div class="tv-sect"><h3>' + icon("i-crown") + "云同步（WorkBuddy 账号）</h3>" +
      '<div class="tv-row" id="cloud-status-row"><span class="tv-testres" id="cloud-status">正在检查登录状态…</span></div>' +
      '<div class="tv-row" id="cloud-actions">' +
      '<button class="btn btn-gold btn-sm" id="cloud-login" type="button">使用 WorkBuddy 登录</button>' +
      '<button class="btn btn-ghost btn-sm" id="cloud-upload" type="button" title="把当前全部存档（会话 / 预设 / 世界书 / 设置）备份到云端">上传存档到云端</button>' +
      '<button class="btn btn-ghost btn-sm" id="cloud-download" type="button" title="用云端快照覆盖本机存档（本机 API 密钥保留）">从云端恢复存档</button>' +
      '<button class="btn btn-ember btn-sm" id="cloud-logout" type="button">退出登录</button></div>' +
      '<p class="hint">存档快照存储在你自己的云账号下，按账号隔离；<b>API 密钥不上传</b>（云端快照不含密钥，恢复时保留本机密钥）。恢复操作会用云端快照覆盖本机全部数据，不可撤销。</p></div>';

    UI.openModal({
      wide: true, eyebrow: "偏好 · 接口与显示", title: "设置", body: body,
      footer: '<button class="btn btn-ghost" data-close="1" type="button">取消</button><button class="btn btn-gold" id="set-save" type="button">保存设置</button>',
      onMount: function (root) {
        /* 模型列表 → 下拉栏：打开自动拉取，按钮手动刷新 */
        async function loadModelList(kind, resId) {
          var isMain = kind === "main";
          var selId = isMain ? "set-model" : "set-secmodel";
          var sel = document.getElementById(selId);
          var res = document.getElementById(resId);
          var wasCustom = !!(sel && sel.value === "__custom");
          var cur = modelValue(selId);
          if (res) res.textContent = "获取中…";
          var r = await ST.fetchModels({ baseUrl: val(isMain ? "set-baseurl" : "set-securl"), apiKey: val(isMain ? "set-apikey" : "set-seckey") });
          fillModelSelect(selId, r.models, r.source, cur);
          if (wasCustom && sel) { sel.value = "__custom"; syncModelCustom(selId); }
          if (res) res.textContent = r.source === "remote"
            ? "已获取 " + r.models.length + " 个模型 · 下拉选择"
            : "远端未响应，已填入 " + r.models.length + " 个常用模型";
        }
        document.getElementById("set-model").addEventListener("change", function () { syncModelCustom("set-model"); });
        document.getElementById("set-secmodel").addEventListener("change", function () { syncModelCustom("set-secmodel"); });
        document.getElementById("set-test").addEventListener("click", async function () {
          var res = document.getElementById("set-testres");
          res.textContent = "测试中…";
          var r = await ST.testConnection({ baseUrl: val("set-baseurl"), apiKey: val("set-apikey"), model: modelValue("set-model") });
          res.textContent = r.ok ? "连接成功（HTTP " + r.status + "）" : "失败：" + (r.error || ("HTTP " + r.status + " " + (r.errorBody || "")));
        });
        document.getElementById("set-models").addEventListener("click", function () { loadModelList("main", "set-testres"); });
        document.getElementById("set-models-sec").addEventListener("click", function () { loadModelList("sec", "set-testres-sec"); });
        /* 填完「地址 + 密钥」即自动拉模型列表，不必先手点按钮 */
        ["set-baseurl", "set-apikey"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.addEventListener("change", function () {
            if (val("set-baseurl") && val("set-apikey")) loadModelList("main", "set-testres");
          });
        });
        ["set-securl", "set-seckey"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.addEventListener("change", function () {
            if (val("set-securl") && val("set-seckey")) loadModelList("sec", "set-testres-sec");
          });
        });
        // 打开设置即自动拉取模型列表（填了 URL 就拉，不必手动点）
        if (val("set-baseurl")) loadModelList("main", "set-testres");
        if (sec.enabled && val("set-securl")) loadModelList("sec", "set-testres-sec");
        /* ---- 云同步：状态渲染 + 登录 / 上传 / 恢复 / 退出 ---- */
        function cloudStatus(text, kind) {
          var el = document.getElementById("cloud-status");
          if (el) { el.textContent = text; el.style.color = kind === "ok" ? "var(--ok)" : kind === "err" ? "var(--danger,#e05c6e)" : ""; }
        }
        function cloudButtons(loggedIn) {
          var login = document.getElementById("cloud-login");
          var logout = document.getElementById("cloud-logout");
          var up = document.getElementById("cloud-upload");
          var down = document.getElementById("cloud-download");
          if (login) login.hidden = !!loggedIn;
          if (logout) logout.hidden = !loggedIn;
          if (up) up.disabled = !loggedIn;
          if (down) down.disabled = !loggedIn;
        }
        (async function renderCloudState() {
          try {
            if (!window.ST || !window.ST.initCloud) { cloudStatus("云同步模块未加载"); return; }
            var sess = await ST.cloudGetSession();
            if (sess && sess.user) {
              cloudStatus("已登录：" + (sess.user.name || sess.user.email || sess.user.id), "ok");
              cloudButtons(true);
              var info = null;
              try { info = await ST.cloudSaveInfo("main"); } catch (e) {}
              if (info && info.updated_at) cloudStatus("已登录 · 云端存档：" + new Date(info.updated_at).toLocaleString(), "ok");
            } else {
              cloudStatus("未登录 —— 登录后可把冒险存档备份到云端，换设备一键恢复。");
              cloudButtons(false);
            }
          } catch (e) {
            cloudStatus("云同步暂不可用：" + (e && e.message || e), "err");
            cloudButtons(false);
          }
        })();
        var loginBtn = document.getElementById("cloud-login");
        if (loginBtn) loginBtn.addEventListener("click", async function () {
          try {
            cloudStatus("正在跳转到 WorkBuddy 登录…");
            await ST.cloudSignIn();
          } catch (e) { cloudStatus("登录失败：" + (e && e.message || e), "err"); }
        });
        var uploadBtn = document.getElementById("cloud-upload");
        if (uploadBtn) uploadBtn.addEventListener("click", async function () {
          try {
            cloudStatus("正在上传存档…", "ok");
            var r = await ST.cloudUploadSave("main");
            cloudStatus("上传完成（" + (r.op === "update" ? "已更新云端快照" : "已创建云端快照") + "）· " + new Date().toLocaleTimeString(), "ok");
          } catch (e) { cloudStatus("上传失败：" + (e && e.message || e), "err"); }
        });
        var downBtn = document.getElementById("cloud-download");
        if (downBtn) downBtn.addEventListener("click", async function () {
          confirmAct("从云端恢复存档", "将用云端快照覆盖本机的全部会话、预设、世界书与设置（本机 API 密钥保留）。此操作不可撤销。", async function () {
            try {
              cloudStatus("正在恢复…", "ok");
              if (store.state.isSending) return store.showToast("请先停止生成","warn");
              var r = await ST.cloudDownloadSave("main");
              cloudStatus("恢复完成（云端快照时间：" + new Date(r.updatedAt || r.exportedAt).toLocaleString() + "）—— 正在刷新界面…", "ok");
              lastVarsKey = "";
              await store.loadAll();
              setTimeout(function () { location.reload(); }, 800);
            } catch (e) { cloudStatus("恢复失败：" + (e && e.message || e), "err"); }
          });
        });
        var logoutBtn = document.getElementById("cloud-logout");
        if (logoutBtn) logoutBtn.addEventListener("click", async function () {
          try { await ST.cloudSignOut(); } catch (e) {}
          cloudStatus("已退出登录。"); cloudButtons(false);
        });
        window.addEventListener("iseria-cloud-auth", function () {
          cloudButtons(true);
          ST.cloudGetSession().then(function (sess) {
            cloudStatus("已登录：" + (sess && sess.user ? (sess.user.name || sess.user.email || sess.user.id) : ""), "ok");
          });
        });

        var agentLogBtn = document.getElementById("set-agent-log");
        if (agentLogBtn) agentLogBtn.addEventListener("click", openAgentLog);

        document.getElementById("set-export").addEventListener("click", async function () {
          var data = await ST.exportAllData();
          ST.exportToJson(data, "iseria-sillytavern-backup.json");
          UI.toast({ type: "success", title: "已导出", msg: "备份文件已开始下载。" });
        });
        document.getElementById("set-import").addEventListener("click", async function () {
          var data = await ST.importJsonFile();
          if (!data) return;
          if (!["settings","chats","presets","lorebooks"].every(function(key){return Array.isArray(data[key]);})) {
            UI.toast({type:"warn",title:"请选择由「导出全部数据」生成的完整备份"}); return;
          }
          confirmAct("导入备份？","会覆盖本机的会话、设置、世界书和预设。需要保留现有旅途时，请取消并先导出全部数据。",async function(){
            if (store.state.isSending) return store.showToast("请先停止生成","warn");
            try {
              await ST.importAllData(data);
              lastVarsKey=""; lastPanelKey="";
              await store.loadAll();
              UI.toast({ type:"success", title:"已导入", msg:"数据已恢复。" });
            } catch(e) { UI.toast({type:"danger",title:"导入失败",msg:String(e.message||e)}); }
          });
        });
        /* 叙事偏好 → settings.narrative */
        function collectNarrative() {
          var P = ST.PRESET_PROFILE;
          var prev = store.state.settings.narrative || {};
          if (!P) return prev;
          var style = {};
          Array.prototype.forEach.call(document.querySelectorAll("[data-nv-single]"), function (sel) {
            style[sel.getAttribute("data-nv-single")] = sel.value;
          });
          var toggles = {};
          Array.prototype.forEach.call(document.querySelectorAll("[data-nv-toggle]"), function (cb) {
            toggles[cb.getAttribute("data-nv-toggle")] = cb.checked;
          });
          var picked = document.querySelector(".narr-opt.is-on");
          return {
            narrator: picked ? picked.getAttribute("data-nv-narrator") : (prev.narrator || ST.NARRATOR_DEFAULT || "world"),
            style: style, toggles: toggles,
            output: {
              minChars: Number(val("nv-min")) || 1200, maxChars: Number(val("nv-max")) || 2500,
              dialogue: val("nv-dialog") || "60%", language: val("nv-lang") || "简体中文",
              cotBudget: val("nv-cot") || "MAX/满预算，2500及以上"
            },
            sampling: {
              temperature: Number(val("nv-temp")), topP: Number(val("nv-topp")),
              presencePenalty: Number(val("nv-pres")), frequencyPenalty: Number(val("nv-freq")),
              maxTokens: Number(val("nv-maxtok")) || 8192
            }
          };
        }
        /* 改任何一项就即时刷新「每回合预设字数」，让成本看得见 */
        function refreshNvChars() {
          var el = document.getElementById("nv-chars");
          if (!el || !ST.presetCharCount) return;
          el.textContent = ST.presetCharCount({ narrative: collectNarrative() });
        }
        Array.prototype.forEach.call(document.querySelectorAll("[data-nv-single],[data-nv-toggle],#nv-min,#nv-max"), function (el) {
          el.addEventListener("change", refreshNvChars);
        });
        /* 选叙述者：单选高亮 + 立刻把三层下拉切到该叙述者的配置（视觉上「跟随」） */
        Array.prototype.forEach.call(document.querySelectorAll(".narr-opt"), function (b) {
          b.addEventListener("click", function () {
            Array.prototype.forEach.call(document.querySelectorAll(".narr-opt"), function (x) { x.classList.remove("is-on"); });
            b.classList.add("is-on");
            var n = (ST.NARRATORS || []).filter(function (x) { return x.id === b.getAttribute("data-nv-narrator"); })[0];
            if (n) {
              [["tone", n.tone], ["style", n.style], ["principle", n.principle]].forEach(function (pair) {
                var sel = document.querySelector('[data-nv-single="' + pair[0] + '"]');
                if (sel && pair[1]) sel.value = pair[1];
              });
            }
            refreshNvChars();
          });
        });
        /* 重置单个覆盖 = 回到跟随叙述者 */
        Array.prototype.forEach.call(document.querySelectorAll("[data-nv-reset]"), function (b) {
          b.addEventListener("click", function () {
            var key = b.getAttribute("data-nv-reset");
            var picked = document.querySelector(".narr-opt.is-on");
            var n = picked ? (ST.NARRATORS || []).filter(function (x) { return x.id === picked.getAttribute("data-nv-narrator"); })[0] : null;
            var sel = document.querySelector('[data-nv-single="' + key + '"]');
            if (n && sel && n[key]) sel.value = n[key];
            refreshNvChars();
          });
        });

        document.getElementById("set-save").addEventListener("click", async function () {
          var tags = val("set-tags").split(/\s+/).filter(Boolean);
          if (tags.indexOf("maintext") < 0 || tags.indexOf("option") < 0) {
            UI.toast({ type: "warn", title: "标签集无效", msg: "必须包含 maintext 与 option，否则默认 UI 不可用。" });
            return;
          }
          await store.updateSettings({
            api: Object.assign({}, store.state.settings.api, {
              baseUrl: val("set-baseurl"), apiKey: val("set-apikey"), model: modelValue("set-model"),
              secondary: { enabled: document.getElementById("set-secen").checked, baseUrl: val("set-securl"), apiKey: val("set-seckey"), model: modelValue("set-secmodel") }
            }),
            apiMode: document.getElementById("set-secen").checked ? "dual" : "single",
            agent: {
              enabled: document.getElementById("set-agent-en").checked,
              review: document.getElementById("set-agent-rule").checked,
              sticky: document.getElementById("set-agent-sticky").checked,
              includeDisabled: document.getElementById("set-agent-dis").checked,
              ejsMode: val("set-agent-ejs") === "render" ? "render" : "strip",
              excludeTitles: val("set-agent-exclude").split(/[,，]/).map(function (x) { return x.trim(); }).filter(Boolean),
              rulesMode: val("set-agent-rules") === "off" ? "off" : "auto",
              rulesContract: document.getElementById("set-agent-contract").checked ? "relevant" : "off",
              compaction: val("set-agent-cmp") === "off" ? "off" : "turns",
              compactionEveryTurns: Math.max(2, Number(val("set-agent-cmp-every")) || 20),
              compactionKeepTurns: Math.max(0, Number(val("set-agent-cmp-keep")) || 8),
              memory: val("set-agent-mem") === "off" ? "off" : "keyword",
              memoryTopK: Math.max(1, Number(val("set-agent-mem-topk")) || 4),
              memoryMinScore: Math.max(0, Number(val("set-agent-mem-score")) || 1.6),
              debug: document.getElementById("set-agent-debug").checked,
              write: document.getElementById("set-agent-write").checked,
              dicePoolEnabled: document.getElementById("set-dice-pool").checked,
              searchEveryTurns: Number(val("set-agent-freq")) || 3,
              reviewEveryTurns: Number(val("set-agent-freq")) || 3,
              ledgerEnabled: document.getElementById("set-ledger-en").checked,
              ledgerInject: document.getElementById("set-ledger-inject").checked,
              model: val("set-agent-model"),
              injectBudget: Math.max(1000, Number(val("set-agent-budget")) || 12000),
              readLimit: Math.max(200, Number(val("set-agent-read")) || 2400),
              chunkChars: Math.max(400, Number(val("set-agent-chunk")) || 2400)
            },
            uiMode: val("set-uimode"), thinkingDisplay: val("set-think"),
            characterName: val("set-char") || "伊瑟利亚大陆", userName: val("set-user") || "旅人",
            customTags: tags, formatPromptTemplate: document.getElementById("set-fmt").value,
            worldEjsMode: val("set-worldejs") || "render",
            narrative: collectNarrative()
          });
          UI.closeModal();
          UI.toast({ type: "success", title: "设置已保存", msg: store.isDemo() ? "尚未填写 API Key —— 开始冒险前请先完成接口配置。" : "已切换到真实模型。" });
        });
        // 重新创建角色 → 打开创建大厅
        document.getElementById("set-recreate").addEventListener("click", function () {
          UI.closeModal();
          if (UI.openHall) UI.openHall();
          else UI.toast({ type: "warn", title: "创建大厅不可用" });
        });
        // 清空存档并重新开始
        document.getElementById("set-reset").addEventListener("click", function () {
          confirmAct("清空存档", "将删除本机的全部会话、变量、世界书与预设，并重新装载角色卡自带的世界书/预设。此操作不可撤销。", async function () {
            if (store.state.isSending) return store.showToast("请先停止生成","warn");
            await ST.clearAllData();
            /* 本机存档（角色档案 / 创建草稿）也要一起清，否则刷新后旧角色又回来了 */
            if (UI.clearSave) UI.clearSave();
            UI.toast({ type: "info", title: "已清空", msg: "正在重新装载…" });
            setTimeout(function () { window.location.reload(); }, 600);
          });
        });
      }
    });
    function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; }
  }

  /* 内部确认框（不使用浏览器原生 confirm） */
  function confirmAct(title, msg, onOk) {
    UI.openModal({
      eyebrow: "确认", title: title,
      body: '<p class="tv-confirm-msg">' + esc(msg) + "</p>",
      footer: '<button class="btn btn-ghost" data-close="1" type="button">取消</button><button class="btn btn-ember" id="tv-confirm-ok" type="button">确认执行</button>',
      onMount: function (root) {
        document.getElementById("tv-confirm-ok").addEventListener("click", function () { UI.closeModal(); if (onOk) onOk(); });
      }
    });
  }

  /* ---------------- 开场白选择器（移植自卡内首页） ---------------- */
  function openingCardHTML(o, i) {
    var invN = (o.inventory || []).length;
    var idx = String((i || 0) + 1).padStart(2, "0");
    return '<button class="op-card" data-opening="' + o.id + '" data-idx="' + idx + '" type="button">' +
      '<span class="op-card-art"><img src="assets/openings/' + o.id + '.webp" alt="" loading="lazy" onerror="this.parentNode.remove();"></span>' +
      '<span class="op-card-top"><span class="op-card-ico">' + icon(o.icon) + "</span>" +
      '<span class="op-card-badge">' + esc(o.badge) + "</span></span>" +
      '<span class="op-card-name">' + esc(o.name) + "</span>" +
      '<span class="op-card-desc">' + esc(o.desc) + "</span>" +
      '<span class="op-card-inv' + (invN ? "" : " is-empty") + '">' + icon("i-bag") + (invN ? "初始行囊 ×" + invN : "空手开局") + "</span></button>";
  }
  function renderOpeningGrid(host, hasMsgs) {
    var list = (window.ISERIA && window.ISERIA.OPENINGS) || [];
    host.innerHTML =
      '<div class="op-title">' + icon("i-quill") + "选择开场白 · 命运的起点</div>" +
      '<p class="op-sub">' + (window.ISERIA && window.ISERIA.OPENINGS ? window.ISERIA.OPENINGS.length : 9) + ' 段被写好的序章。选定其一，世界从此处展开；之后每一步，都由你落笔。</p>' +
      '<div class="op-grid">' + list.map(function (o, i) { return openingCardHTML(o, i); }).join("") + "</div>";
    Array.prototype.forEach.call(host.querySelectorAll(".op-card"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-opening");
        if (store.state.isSending) return store.showToast("请先停止生成","warn");
        if (hasMsgs || store.activeChat().customOpening) {
          if (window.MP && window.MP.isInRoom()) return store.showToast("请先退出联机房间再新开旅途","warn");
          confirmAct("用这段序章开启新旅途？", "原旅途会保留在历史中。", async function () {
            var created=await store.createChat(null);
            if (created && store.state.activeChatId===created) await store.startWithOpening(id);
          });
        } else {
          UI.closeModal();
          store.startWithOpening(id);
        }
      });
    });
  }
  function openOpeningPicker() {
    var chat = store.activeChat();
    var hasMsgs = !!(chat && chat.messages.length);
    UI.openModal({
      wide: true, eyebrow: "序章", title: "选择开场白 · 命运的起点",
      body: '<div class="tv-openings" id="op-modal-host" style="margin:0"></div>',
      footer: '<button class="btn btn-ghost" data-close="1" type="button">稍后再说</button>',
      onMount: function (root) {
        renderOpeningGrid(root.querySelector("#op-modal-host"), hasMsgs);
      }
    });
  }

  /* ---------------- 弹层：世界书 ---------------- */
  function openLorebooks() {
    var s = store.state;
    var active = new Set((s.settings && s.settings.activeLorebookIds) || []);
    var body = '<div class="tv-row tv-row-end">' +
      '<button class="btn btn-ghost btn-sm" id="lb-new" type="button">' + icon("i-plus") + "新建</button>" +
      '<button class="btn btn-ghost btn-sm" id="lb-import" type="button">' + icon("i-scroll") + "导入 JSON</button></div>" +
      (s.lorebooks.length
        ? '<ul class="tv-lb-list">' + s.lorebooks.map(function (lb) {
            var dis = lb.entries.filter(function (e) { return e.disable; }).length;
            return '<li class="tv-lb"><label class="tv-check"><input type="checkbox" data-lb="' + lb.id + '" ' + (active.has(lb.id) ? "checked" : "") + ' /><span class="tv-lb-name">' + esc(lb.name) + "</span></label>" +
              '<span class="tv-lb-meta">' + lb.entries.length + " 条目" + (dis ? " · 禁用 " + dis : "") + "</span>" +
              '<button class="btn btn-ghost btn-sm" data-lb-edit="' + lb.id + '" type="button">编辑</button>' +
              '<button class="btn btn-ghost btn-sm" data-lb-exp="' + lb.id + '" type="button">导出</button>' +
              '<button class="btn btn-ghost btn-sm" data-lb-del="' + lb.id + '" type="button">删除</button></li>';
          }).join("") + "</ul>"
        : '<p class="tv-empty">还没有世界书。点击「新建」或「导入 JSON」添加。</p>') +
      '<p class="hint">勾选即激活；激活的世界书会按关键词在每回合自动匹配并注入 Prompt。</p>';

    UI.openModal({
      wide: true, eyebrow: "世界书", title: "世界书管理", body: body,
      footer: '<button class="btn btn-gold" data-close="1" type="button">完成</button>',
      onMount: function (root) {
        root.querySelectorAll("[data-lb]").forEach(function (cb) {
          cb.addEventListener("change", function () { store.toggleLorebook(cb.getAttribute("data-lb")); paint(); });
        });
        root.querySelectorAll("[data-lb-edit]").forEach(function (b) {
          b.addEventListener("click", function () { openLorebookEditor(b.getAttribute("data-lb-edit")); });
        });
        root.querySelectorAll("[data-lb-exp]").forEach(function (b) {
          b.addEventListener("click", function () {
            var lb = store.state.lorebooks.filter(function (x) { return x.id === b.getAttribute("data-lb-exp"); })[0];
            ST.exportToJson(ST.exportLorebook(lb), (lb.name || "lorebook") + ".json");
            UI.toast({ type: "success", title: "已导出", msg: lb.name });
          });
        });
        root.querySelectorAll("[data-lb-del]").forEach(function (b) {
          b.addEventListener("click", async function () {
            await store.deleteLorebook(b.getAttribute("data-lb-del"));
            openLorebooks();
            UI.toast({ type: "info", title: "已删除世界书" });
          });
        });
        document.getElementById("lb-new").addEventListener("click", async function () {
          await store.addLorebookFromDefault("新建世界书 " + (store.state.lorebooks.length + 1));
          openLorebooks();
        });
        document.getElementById("lb-import").addEventListener("click", async function () {
          var data = await ST.importJsonFile();
          if (!data) return;
          var book = ST.importLorebook(data);
          book.id = ST.uuid(); book.createdAt = Date.now(); book.updatedAt = Date.now();
          await store.addLorebook(book);
          openLorebooks();
          UI.toast({ type: "success", title: "已导入世界书", msg: book.name + " · " + book.entries.length + " 条目" });
        });
      }
    });
  }

  var LBE_PAGE = 60;
  var lbeState = { id: null, page: 0 };
  function openLorebookEditor(id, page) {
    var lb = store.state.lorebooks.filter(function (x) { return x.id === id; })[0];
    if (!lb) return;
    if (lbeState.id !== id) lbeState = { id: id, page: 0 };
    if (page != null) lbeState.page = page;
    var total = lb.entries.length;
    var pages = Math.max(1, Math.ceil(total / LBE_PAGE));
    if (lbeState.page >= pages) lbeState.page = pages - 1;
    var start = lbeState.page * LBE_PAGE;
    var slice = lb.entries.slice(start, start + LBE_PAGE);

    var body =
      '<div class="tv-row tv-row-between">' +
      '<span class="tv-lbe-count">共 ' + total + " 条目 · 第 " + (lbeState.page + 1) + " / " + pages + " 页</span>" +
      '<span class="tv-row" style="margin:0">' +
      '<button class="btn btn-ghost btn-sm" id="lbe-prev" type="button"' + (lbeState.page === 0 ? " disabled" : "") + ">上一页</button>" +
      '<button class="btn btn-ghost btn-sm" id="lbe-next" type="button"' + (lbeState.page >= pages - 1 ? " disabled" : "") + ">下一页</button>" +
      '<button class="btn btn-ghost btn-sm" id="lbe-add" type="button">' + icon("i-plus") + "添加条目</button>" +
      '<button class="btn btn-gold btn-sm" id="lbe-save" type="button">' + icon("i-check") + "保存世界书</button></span></div>" +
      '<div class="tv-lbe-list">' + (slice.length ? slice.map(function (e, i) {
        var abs = start + i;
        return '<div class="tv-lbe' + (e.disable ? " is-off" : "") + '" data-abs="' + abs + '">' +
          '<div class="tv-lbe-head"><span class="tv-lbe-no">#' + (abs + 1) + "</span>" +
          '<input class="tv-lbe-keys" data-f="keys" placeholder="主关键词（逗号分隔）" value="' + esc((e.keys || []).join(",")) + '" />' +
          '<label class="tv-check"><input type="checkbox" data-f="constant" ' + (e.constant ? "checked" : "") + " />常驻</label>" +
          '<label class="tv-check"><input type="checkbox" data-f="disable" ' + (e.disable ? "checked" : "") + " />禁用</label>" +
          '<button class="btn btn-ghost btn-sm" data-del="' + abs + '" type="button">删除</button></div>' +
          '<textarea class="tv-lbe-content" data-f="content" rows="3" placeholder="条目内容">' + esc(e.content) + "</textarea></div>";
      }).join("") : '<p class="tv-empty">暂无条目，点击「添加条目」。</p>') + "</div>";

    UI.openModal({
      wide: true, eyebrow: "世界书 · " + esc(lb.name), title: "条目编辑", body: body,
      footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>',
      onMount: function (root) {
        function collect() {
          root.querySelectorAll(".tv-lbe").forEach(function (row) {
            var abs = Number(row.getAttribute("data-abs"));
            var e = lb.entries[abs];
            if (!e) return;
            e.keys = row.querySelector('[data-f="keys"]').value.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
            e.content = row.querySelector('[data-f="content"]').value;
            e.constant = row.querySelector('[data-f="constant"]').checked;
            e.disable = row.querySelector('[data-f="disable"]').checked;
          });
        }
        document.getElementById("lbe-add").addEventListener("click", function () {
          collect();
          lb.entries.push(ST.createDefaultEntry({ keys: ["新关键词"], content: "条目内容（命中关键词后注入 Prompt）" }));
          openLorebookEditor(id, Math.floor((lb.entries.length - 1) / LBE_PAGE));
        });
        document.getElementById("lbe-prev").addEventListener("click", function () { collect(); openLorebookEditor(id, lbeState.page - 1); });
        document.getElementById("lbe-next").addEventListener("click", function () { collect(); openLorebookEditor(id, lbeState.page + 1); });
        document.getElementById("lbe-save").addEventListener("click", async function () {
          collect();
          await store.updateLorebook(lb);
          UI.toast({ type: "success", title: "世界书已保存", msg: lb.name + " · " + lb.entries.length + " 条目" });
          openLorebooks();
        });
        root.querySelectorAll("[data-del]").forEach(function (b) {
          b.addEventListener("click", function () {
            collect();
            lb.entries.splice(Number(b.getAttribute("data-del")), 1);
            openLorebookEditor(id);
          });
        });
      }
    });
  }

  /* ---------------- 弹层：预设 ---------------- */
  function openPresets() {
    var preset = store.activePreset();
    if (!preset) { UI.toast({ type: "warn", title: "没有预设" }); return; }
    var st = preset.settings || {};
    // 兼容 SillyTavern 原生嵌套：prompt_order: [{ character_id, order: [...] }, ...]
    var rawOrder = st.prompt_order || [];
    var nested = !!(rawOrder.length && rawOrder[0] && Array.isArray(rawOrder[0].order));
    var containers = nested
      ? rawOrder.map(function (c) {
          return { character_id: c.character_id, order: (c.order || []).map(function (o) { return Object.assign({}, o); }) };
        })
      : [{ character_id: null, order: rawOrder.map(function (o) { return Object.assign({}, o); }) }];
    // 按容器大小升序建索引 → 大容器（角色专属，即组装器实际采用的那个）覆盖小容器
    containers.slice().sort(function (a, b) { return a.order.length - b.order.length; }).forEach(function (c) {
      c.order.forEach(function (o) { if (o.identifier) orderIndex[o.identifier] = o; });
    });
    var prompts = (st.prompts || []).map(function (p) { return Object.assign({}, p); });
    var totalOrder = containers.reduce(function (n, c) { return n + c.order.length; }, 0);

    var PB_PAGE = 20;
    var pb = { q: "", page: 0 };

    function orderHTML(ci) {
      return containers[ci].order.map(function (o, i) {
        var label = o.name || o.identifier || ("# " + i);
        return '<li class="tv-po"><label class="tv-check"><input type="checkbox" data-ci="' + ci + '" data-po-en="' + i + '" ' + (o.enabled !== false ? "checked" : "") + ' /><span>' + esc(label) + '</span></label>' +
          '<span class="tv-po-id">' + esc(o.identifier || "—") + '</span>' +
          '<button class="btn btn-ghost btn-sm" data-ci="' + ci + '" data-po-up="' + i + '" type="button" title="上移">↑</button>' +
          '<button class="btn btn-ghost btn-sm" data-ci="' + ci + '" data-po-dn="' + i + '" type="button" title="下移">↓</button></li>';
      }).join("");
    }
    function filtered() {
      var q = pb.q.trim().toLowerCase();
      if (!q) return prompts;
      return prompts.filter(function (p) {
        return String(p.name || "").toLowerCase().indexOf(q) >= 0 ||
          String(p.identifier || "").toLowerCase().indexOf(q) >= 0 ||
          String(p.content || "").toLowerCase().indexOf(q) >= 0;
      });
    }
    function promptHTML(p) {
      var oe = orderIndex[p.identifier];
      var enabled = oe ? oe.enabled !== false : null;
      var pos = p.injection_position === 1 ? "对话内 @ 深度 " + p.injection_depth : "相对 @ 深度 " + p.injection_depth;
      var meta = ["role " + (p.role || "system"), pos, "order " + (p.injection_order == null ? 100 : p.injection_order)];
      if (p.system_prompt) meta.push("system_prompt");
      if (p.forbid_overrides) meta.push("forbid_overrides");
      var state = enabled === null
        ? '<span class="tv-prompt-state" style="color:var(--text-mute)">未在 prompt_order（不注入）</span>'
        : (enabled ? '<span class="tv-prompt-state" style="color:var(--ok)">已注入</span>' : '<span class="tv-prompt-state" style="color:var(--danger,#e05c6e)">已关闭</span>');
      var content = String(p.content || "").trim() || "（该 prompt 块没有内容）";
      return '<div class="tv-prompt' + (enabled === false ? " is-off" : "") + '" data-pb="' + esc(p.identifier) + '">' +
        '<div class="tv-prompt-head">' +
        '<label class="tv-check"><input type="checkbox" data-pb-en="' + esc(p.identifier) + '" ' + (enabled ? "checked" : "") + (enabled === null ? " disabled" : "") + ' /><span class="tv-prompt-name">' + esc(p.name || p.identifier) + "</span></label>" +
        '<span class="tv-prompt-id">' + esc(p.identifier) + "</span>" +
        '<span class="tv-prompt-role' + (p.role === "system" ? " is-system" : "") + '">' + esc(p.role || "system") + "</span>" +
        state +
        '<button class="tv-prompt-editbtn btn btn-ghost btn-sm" data-pb-edit="' + esc(p.identifier) + '" type="button">编辑</button></div>' +
        '<div class="tv-prompt-meta">' + esc(meta.join(" · ")) + "</div>" +
        '<div class="tv-prompt-content">' + esc(content) + "</div>" +
        '<div class="tv-prompt-editform" hidden>' +
        '<label class="tv-field"><span>名称</span><input data-pb-name="' + esc(p.identifier) + '" type="text" value="' + esc(p.name || p.identifier || "") + '" /></label>' +
        '<label class="tv-line"><span>角色（role）</span><select data-pb-role="' + esc(p.identifier) + '">' +
        ["system", "user", "assistant"].map(function (r) { return '<option value="' + r + '"' + ((p.role || "system") === r ? " selected" : "") + ">" + r + "</option>"; }).join("") +
        "</select></label>" +
        '<label class="tv-field tv-field-col"><span>内容（支持 {{char}} / {{user}} 宏）</span><textarea data-pb-content="' + esc(p.identifier) + '" rows="8">' + esc(String(p.content || "")) + "</textarea></label>" +
        '<div class="tv-row" style="justify-content:flex-end"><button class="btn btn-ghost btn-sm" data-pb-cancel="1" type="button">取消</button>' +
        '<button class="btn btn-gold btn-sm" data-pb-apply="' + esc(p.identifier) + '" type="button">应用修改</button></div></div>' +
        '<button class="tv-prompt-toggle btn btn-ghost btn-sm" type="button">查看全文</button></div>';
    }
    function promptListHTML() {
      var list = filtered();
      var pages = Math.max(1, Math.ceil(list.length / PB_PAGE));
      if (pb.page >= pages) pb.page = pages - 1;
      var start = pb.page * PB_PAGE;
      var slice = list.slice(start, start + PB_PAGE);
      var html = slice.map(promptHTML).join("") ||
        '<p class="tv-prompt-empty">没有匹配的 prompt 块。</p>';
      var pager = '<div class="tv-row tv-row-between" style="margin-top:10px">' +
        '<span class="hint">共 ' + list.length + " 块 · 第 " + (pb.page + 1) + " / " + pages + " 页" + (pb.q ? "（搜索：「" + esc(pb.q) + "」）" : "") + "</span>" +
        '<span class="tv-row" style="margin:0">' +
        '<button class="btn btn-ghost btn-sm" id="pb-prev" type="button"' + (pb.page === 0 ? " disabled" : "") + ">上一页</button>" +
        '<button class="btn btn-ghost btn-sm" id="pb-next" type="button"' + (pb.page >= pages - 1 ? " disabled" : "") + ">下一页</button></span></div>";
      return html + pager;
    }

    var allPresets = store.state.presets || [];
    var body =
      '<div class="tv-sect"><h3>' + icon("i-gear") + "预设管理（" + allPresets.length + "）</h3>" +
      '<div class="tv-row">' +
      '<select id="pr-select" class="tv-line" style="flex:1">' +
      allPresets.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === preset.id ? " selected" : "") + ">" + esc(p.name || p.id) + (p.id === preset.id ? "（当前）" : "") + "</option>";
      }).join("") +
      "</select>" +
      '<button class="btn btn-ghost btn-sm" id="pr-clone" type="button">新建副本</button>' +
      '<button class="btn btn-ghost btn-sm" id="pr-blank" type="button">新建空白</button>' +
      '<button class="btn btn-ember btn-sm" id="pr-del" type="button"' + (allPresets.length <= 1 ? " disabled" : "") + ">删除</button></div>" +
      '<label class="tv-field"><span>预设名称</span><input id="pr-name" type="text" value="' + esc(preset.name || "") + '" /></label>' +
      '<p class="hint">切换预设立即生效并写库；「新建副本」复制当前预设的全部参数与 Prompt 块，方便在副本上试改而不动原版。</p></div>' +
      '<div class="tv-sect"><h3>' + icon("i-wand") + '采样参数 · ' + esc(preset.name) + "</h3>" +
      '<div class="tv-grid2">' +
      '<label class="tv-field"><span>temperature</span><input id="pr-temp" type="number" step="0.05" value="' + (st.temp_openai != null ? st.temp_openai : 0.85) + '" /></label>' +
      '<label class="tv-field"><span>top_p</span><input id="pr-topp" type="number" step="0.05" value="' + (st.top_p_openai != null ? st.top_p_openai : 0.95) + '" /></label>' +
      '<label class="tv-field"><span>max_tokens</span><input id="pr-maxtok" type="number" value="' + (st.openai_max_tokens || 2048) + '" /></label>' +
      '<label class="tv-field"><span>max_context</span><input id="pr-maxctx" type="number" value="' + (st.openai_max_context || 8192) + '" /></label></div>' +
      '<label class="tv-field tv-field-col"><span>主提示（main）</span><textarea id="pr-main" rows="3">' + esc(st.main || "") + "</textarea></label></div>" +
      '<div class="tv-sect"><h3>' + icon("i-branch") + "Prompt 顺序（prompt_order）</h3>" +
      '<p class="hint" style="margin-bottom:10px">该预设含 ' + prompts.length + " 个提示词块 · 启用顺序 " + totalOrder + " 项" +
      (nested ? " · " + containers.length + " 个容器（character_id 绑定，保存时原位写回嵌套结构）" : "") + "</p>" +
      containers.map(function (c, ci) {
        var title = c.character_id != null ? "容器 · character_id = " + c.character_id : "全局顺序";
        return '<div class="tv-po-container"><div class="tv-po-title">' + esc(title) + '<span class="cnt">' + c.order.length + " 项</span></div>" +
          '<ul class="tv-po-list" data-ci="' + ci + '">' + (orderHTML(ci) || '<li class="tv-empty">空容器</li>') + "</ul></div>";
      }).join("") +
      '<p class="hint">关闭开关即从 Prompt 中移除该块；chatHistory 决定对话历史插入的位置。角色专属容器（条目最多者）为组装器实际采用的顺序。</p></div>' +
      '<div class="tv-sect"><h3>' + icon("i-scroll") + "Prompt 块内容（" + prompts.length + "）</h3>" +
      '<p class="hint" style="margin-bottom:10px">卡内 95 个提示词块的真实内容。勾选状态与上方启用顺序联动；灰色条目为作者默认关闭的备选块（如备用扮演原则）。</p>' +
      '<input class="tv-prompt-search" id="pb-search" type="search" placeholder="搜索名称 / identifier / 内容关键词…" />' +
      '<div class="tv-prompt-list" id="pb-list">' + promptListHTML() + "</div></div>";

    UI.openModal({
      wide: true, eyebrow: "提示词预设", title: "预设与 Prompt 顺序", body: body,
      footer: '<button class="btn btn-ghost" data-close="1" type="button">取消</button><button class="btn btn-gold" id="pr-save" type="button">保存预设</button>',
      onMount: function (root) {
        function rebindOrder() {
          root.querySelectorAll("[data-po-up]").forEach(function (b) {
            b.onclick = function () {
              var ci = Number(b.getAttribute("data-ci"));
              containers[ci].order = ST.movePromptItem(containers[ci].order, Number(b.getAttribute("data-po-up")), -1);
              refreshOrder(ci);
            };
          });
          root.querySelectorAll("[data-po-dn]").forEach(function (b) {
            b.onclick = function () {
              var ci = Number(b.getAttribute("data-ci"));
              containers[ci].order = ST.movePromptItem(containers[ci].order, Number(b.getAttribute("data-po-dn")), 1);
              refreshOrder(ci);
            };
          });
        }
        function refreshOrder(ci) {
          var ul = root.querySelector('.tv-po-list[data-ci="' + ci + '"]');
          if (ul) ul.innerHTML = orderHTML(ci);
          rebindOrder();
        }
        rebindOrder();
        function refreshPrompts() {
          var wrap = document.getElementById("pb-list");
          if (wrap) { wrap.innerHTML = promptListHTML(); bindPrompts(); }
        }
        function bindPrompts() {
          var search = document.getElementById("pb-search");
          if (search && search.value !== pb.q) search.value = pb.q;
          root.querySelectorAll(".tv-prompt-toggle").forEach(function (b) {
            b.onclick = function () {
              var card = b.closest(".tv-prompt");
              var open = card.classList.toggle("is-open");
              b.textContent = open ? "收起" : "查看全文";
            };
          });
          /* prompt 块编辑：展开表单 → 应用写回内存 prompts → 保存预设时一并落库 */
          root.querySelectorAll("[data-pb-edit]").forEach(function (b) {
            b.onclick = function () {
              var card = b.closest(".tv-prompt");
              var form = card.querySelector(".tv-prompt-editform");
              var showing = !form.hidden;
              form.hidden = showing;
              b.textContent = showing ? "编辑" : "收起编辑";
              if (!showing) card.classList.add("is-open");
            };
          });
          root.querySelectorAll("[data-pb-cancel]").forEach(function (b) {
            b.onclick = function () {
              var card = b.closest(".tv-prompt");
              card.querySelector(".tv-prompt-editform").hidden = true;
              var eb = card.querySelector("[data-pb-edit]");
              if (eb) eb.textContent = "编辑";
            };
          });
          root.querySelectorAll("[data-pb-apply]").forEach(function (b) {
            b.onclick = function () {
              var card = b.closest(".tv-prompt");
              var id = b.getAttribute("data-pb-apply");
              /* identifier 可能含 . / [ ] 等选择器特殊字符，直接在卡片内取唯一表单元素，不做属性选择器匹配 */
              var form = card.querySelector(".tv-prompt-editform");
              var idx = -1;
              for (var i = 0; i < prompts.length; i++) { if (prompts[i].identifier === id) { idx = i; break; } }
              if (idx < 0) { UI.toast({ type: "warn", title: "未找到该块", msg: id }); return; }
              var nameEl = form.querySelector("[data-pb-name]");
              var roleEl = form.querySelector("[data-pb-role]");
              var ctEl = form.querySelector("[data-pb-content]");
              if (nameEl) prompts[idx].name = nameEl.value.trim() || prompts[idx].identifier;
              if (roleEl) prompts[idx].role = roleEl.value;
              if (ctEl) prompts[idx].content = ctEl.value;
              /* orderIndex 里的顺序项名称联动 */
              if (orderIndex[id]) orderIndex[id].name = prompts[idx].name;
              UI.toast({ type: "success", title: "已应用", msg: prompts[idx].name + "（点「保存预设」落库）" });
              refreshPrompts();
            };
          });
          var prev = document.getElementById("pb-prev");
          if (prev) prev.onclick = function () { pb.page--; refreshPrompts(); };
          var next = document.getElementById("pb-next");
          if (next) next.onclick = function () { pb.page++; refreshPrompts(); };
        }
        bindPrompts();
        var searchBox = document.getElementById("pb-search");
        if (searchBox) searchBox.addEventListener("input", function () { pb.q = searchBox.value; pb.page = 0; refreshPrompts(); searchBox.focus(); });

        /* ---- 预设管理：切换 / 副本 / 空白 / 删除（操作后重开弹层加载新预设） ---- */
        function reopen() { UI.closeModal(); openPresets(); paint(); }
        var prSel = document.getElementById("pr-select");
        if (prSel) prSel.addEventListener("change", async function () {
          await store.updateSettings({ activePresetId: prSel.value });
          UI.toast({ type: "info", title: "已切换预设", msg: (store.activePreset() || {}).name || prSel.value });
          reopen();
        });
        var cloneBtn = document.getElementById("pr-clone");
        if (cloneBtn) cloneBtn.onclick = async function () {
          var copy = JSON.parse(JSON.stringify(preset));
          copy.id = ST.uuid();
          copy.name = (preset.name || "预设") + " 副本";
          copy.createdAt = Date.now(); copy.updatedAt = Date.now();
          await store.addPreset(copy);
          await store.updateSettings({ activePresetId: copy.id });
          UI.toast({ type: "success", title: "已创建副本", msg: copy.name });
          reopen();
        };
        var blankBtn = document.getElementById("pr-blank");
        if (blankBtn) blankBtn.onclick = async function () {
          var made = await store.addPresetFromDefault("新预设");
          await store.updateSettings({ activePresetId: made.id });
          reopen();
        };
        var delBtn = document.getElementById("pr-del");
        if (delBtn) delBtn.onclick = function () {
          if (allPresets.length <= 1) { UI.toast({ type: "warn", title: "无法删除", msg: "至少保留一个预设。" }); return; }
          confirmAct("删除预设", "将永久删除「" + (preset.name || preset.id) + "」。此操作不可撤销。", async function () {
            await store.deletePreset(preset.id);
            UI.toast({ type: "info", title: "已删除", msg: preset.name || preset.id });
            reopen();
          });
        };

        document.getElementById("pr-save").addEventListener("click", async function () {
          // prompt_order 启用态（按容器原位收集）
          containers.forEach(function (c) {
            c.order.forEach(function (o) { orderIndex[o.identifier] = o; });
          });
          root.querySelectorAll("[data-po-en]").forEach(function (cb) {
            var ci = Number(cb.getAttribute("data-ci"));
            var item = containers[ci].order[Number(cb.getAttribute("data-po-en"))];
            if (item) item.enabled = cb.checked;
          });
          // prompt 块勾选 → 写回其 identifier 对应的 order 项
          root.querySelectorAll("[data-pb-en]").forEach(function (cb) {
            var id = cb.getAttribute("data-pb-en");
            if (orderIndex[id]) orderIndex[id].enabled = cb.checked;
          });
          preset.settings = Object.assign({}, st, {
            temp_openai: Number(val("pr-temp")), top_p_openai: Number(val("pr-topp")),
            openai_max_tokens: Number(val("pr-maxtok")), openai_max_context: Number(val("pr-maxctx")),
            main: document.getElementById("pr-main").value,
            prompts: prompts,   /* 编辑过的名称 / role / 内容一并写回 */
            prompt_order: nested
              ? containers.map(function (c) { return { character_id: c.character_id, order: c.order }; })
              : containers[0].order
          });
          var nameEl = document.getElementById("pr-name");
          if (nameEl && nameEl.value.trim()) preset.name = nameEl.value.trim();
          await store.updatePreset(preset);
          UI.closeModal();
          UI.toast({ type: "success", title: "预设已保存", msg: preset.name + " · " + prompts.length + " 个 prompt 块" });
          paint();
        });
      }
    });
    function val(id) { var e = document.getElementById(id); return e ? e.value : ""; }
  }

  /* ---------------- 叙述者：切台 + 元叙事问答 ----------------
     设计（用户定义）：叙述者是风格的总载体；正文里不现身，只有元叙事时才能用「我」。
     问答走 store.askNarrator 的独立调用，不写进 chat.messages。 */
  var narratorLog = [];

  function narratorCardHTML(n) {
    if (!n) return '<p class="tv-empty">未选择叙述者。</p>';
    var tierName = n.tier === "hidden" ? "隐身档（原卡行为）" : (n.tier === "meta" ? "越界档" : "在场档");
    return '<div class="narr-card"><div class="narr-card-head"><b>' + esc(n.name) + "</b>" +
      (n.role ? '<span class="narr-role">' + esc(n.role) + "</span>" : "") +
      '<span class="pill">' + tierName + "</span></div>" +
      '<p class="narr-one">' + esc(n.oneLiner) + "</p>" +
      '<div class="narr-kv"><span>称呼你</span><b>' + esc(n.address) + "</b></div>" +
      (n.look ? '<div class="narr-kv"><span>形貌</span><p>' + esc(n.look) + "</p></div>" : "") +
      '<div class="narr-kv"><span>嗓音</span><p>' + esc(n.voice) + "</p></div>" +
      '<div class="narr-kv"><span>红线</span><p>' + esc(n.limits) + "</p></div>" +
      '<div class="narr-kv"><span>元叙事</span><p>' + esc(n.meta) + "</p></div>" +
      '<div class="narr-samples">' + (n.sample || []).map(function (x) { return "<q>" + esc(x) + "</q>"; }).join("") + "</div></div>";
  }

  function renderNarrLog() {
    var el = document.getElementById("narr-log");
    if (!el) return;
    el.innerHTML = narratorLog.length
      ? narratorLog.map(function (x) {
          return '<div class="narr-q">' + esc(x.q) + "</div>" +
            (x.a ? '<div class="narr-a">' + esc(x.a) + "</div>" : '<div class="narr-a is-pending">…</div>');
        }).join("")
      : '<p class="tv-empty">还没有问过。它只回答故事里的疑问，不替你决定下一步。</p>';
  }

  /* 剧情内临时叙述者：由叙事引擎写 /世界/叙述者/临时，这里只负责提示与一键撤销 */
  function tempRowHTML() {
    var chat = null;
    try { chat = store.activeChat ? store.activeChat() : null; } catch (e) { chat = null; }
    var w = (chat && chat.variables && chat.variables.世界 && chat.variables.世界.叙述者) || {};
    if (!String(w.临时 || "").trim()) return "";
    var pick = ST.narratorFor ? ST.narratorFor(store.state.settings, { 叙述者: w }) : null;
    return '<div class="narr-temp"><b>剧情内叙述者：' + esc(pick && pick.narrator ? pick.narrator.name : w.临时) + "</b>" +
      (w.来源 ? '<i>' + esc(w.来源) + "</i>" : "") +
      '<button class="btn btn-ghost btn-sm" id="narr-temp-clear" type="button">结束临时叙述</button></div>';
  }

  async function clearTempNarrator() {
    var chat = null;
    try { chat = store.activeChat ? store.activeChat() : null; } catch (e) { chat = null; }
    if (!chat) return;
    var vars = Object.assign({}, chat.variables || {});
    vars.世界 = Object.assign({}, vars.世界 || {});
    vars.世界.叙述者 = Object.assign({}, vars.世界.叙述者 || {}, { 临时: "", 来源: "" });
    if (!await store.setChatVariables(vars, chat)) return;
    paintNarratorName();
    UI.toast({ type: "info", title: "已结束临时叙述", msg: "下一回合回到设置里选的那位叙述者。" });
    UI.closeModal();
  }

  function openNarrator() {
    paintNarratorName();
    var st = store.state.settings;
    var cur = ST.narratorOf ? ST.narratorOf(st) : null;
    var list = ST.NARRATORS || [];
    var body =
      '<div class="tv-sect"><h3>' + icon("i-eye") + "叙述者 · 切台</h3>" +
      '<label class="tv-field tv-field-col"><span>当前叙述者（换人 = 换嗓音与基调/文风/扮演原则；会打断一次前缀缓存）</span>' +
      '<select id="narr-pick">' + list.map(function (n) {
        return '<option value="' + n.id + '"' + (cur && cur.id === n.id ? " selected" : "") + ">" + esc(n.name) + " —— " + esc(n.oneLiner) + "</option>";
      }).join("") + "</select></label>" +
      '<p class="tv-hint">叙述者相当于这场故事的主持人（GM）：世界由它维持、因果由它给出、判定由它叙述。' +
      '但正文里它不跳出来说话——这份自觉只体现在取舍与嗓音上。要单独问它，用下面的元叙事。</p>' +
      tempRowHTML() + "</div>" +
      '<div class="tv-sect" id="narr-card-host">' + narratorCardHTML(cur) + "</div>" +
      '<div class="tv-sect"><h3>' + icon("i-quill") + "元叙事 · 问叙述者</h3>" +
      '<p class="tv-hint">独立通道：不进正文、不改时间线、不改任何数值。回答 ≤150 字。</p>' +
      '<div class="narr-log" id="narr-log"></div>' +
      '<div class="tv-row"><input id="narr-q" type="text" placeholder="例如：刚才那阵香气是什么？" style="flex:1" />' +
      '<button class="btn btn-gold btn-sm" id="narr-send" type="button">发问</button></div></div>';

    UI.openModal({
      wide: true, eyebrow: "叙述者", title: "谁在讲这个故事", body: body,
      footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>',
      onMount: function () {
        renderNarrLog();
        var tmpBtn = document.getElementById("narr-temp-clear");
        if (tmpBtn) tmpBtn.addEventListener("click", clearTempNarrator);
        var pick = document.getElementById("narr-pick");
        pick.addEventListener("change", async function () {
          var id = pick.value;
          var narr = (list.filter(function (n) { return n.id === id; })[0]) || null;
          var prev = (st.narrative || {});
          await store.updateSettings({
            narrative: Object.assign({}, prev, { narrator: id, style: (prev.style && Object.keys(prev.style).length) ? prev.style : {} })
          });
          st.narrative = Object.assign({}, prev, { narrator: id });
          document.getElementById("narr-card-host").innerHTML = narratorCardHTML(narr);
          paintNarratorName();
          UI.toast({ type: "info", title: "已切台：" + (narr ? narr.name : id), msg: "下一回合生效；基调/文风/扮演原则随之切换（若你在设置里手动覆盖过，则以覆盖为准）。" });
        });
        var input = document.getElementById("narr-q");
        var btn = document.getElementById("narr-send");
        function send() {
          var q = String(input.value || "").trim();
          if (!q) return;
          input.value = "";
          var row = { q: q, a: "" };
          narratorLog.push(row);
          renderNarrLog();
          var logEl = document.getElementById("narr-log");
          if (logEl) logEl.scrollTop = logEl.scrollHeight;
          (store.askNarrator ? store.askNarrator(q) : Promise.resolve({ error: "叙述者通道不可用" })).then(function (r) {
            row.a = (r && r.text) ? r.text : ("（没有回应：" + ((r && r.error) || "未知原因") + "）");
            renderNarrLog();
          });
        }
        btn.addEventListener("click", send);
        input.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
      }
    });
  }

  /** 工具栏按钮上显示当前叙述者名（切台后即时更新） */
  function paintNarratorName() {
    var el = document.getElementById("tv-narrator-name");
    if (!el) return;
    var chat = null;
    try { chat = store.activeChat ? store.activeChat() : null; } catch (e) { chat = null; }
    var world = chat && chat.variables && chat.variables.世界;
    var pick = ST.narratorFor ? ST.narratorFor(store.state.settings, world) : null;
    if (pick && pick.temp) {
      el.textContent = pick.narrator.name + "（剧情）";
      el.title = "剧情内临时叙述者" + (pick.source ? "：" + pick.source : "");
    } else {
      el.textContent = pick && pick.narrator ? pick.narrator.name : "叙述者";
      el.title = "";
    }
  }

  /* ---------------- 弹层：Agent 日志（它在检索什么、改了什么） ---------------- */
  var AGENT_LOG_KIND = { turn: "回合", tool: "工具", write: "改写", warn: "受阻", commit: "注入", review: "审查" };

  function openAgentLog() {
    var rows = (ST.agentLog ? ST.agentLog(120) : []);
    var body =
      '<div class="tv-sect"><h3>' + icon("i-eye") + "Agent 日志</h3>" +
      '<p class="tv-hint">按时间倒序。只记最近 200 条，关掉页面就没了（不写进存档）。</p>' +
      '<div class="agent-log" id="agent-log-list">' +
      (rows.length ? rows.slice().reverse().map(function (x) {
        var t = new Date(x.t);
        var hh = ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2) + ":" + ("0" + t.getSeconds()).slice(-2);
        return '<div class="agent-log-row k-' + esc(x.kind) + '">' +
          '<span class="agent-log-t">' + hh + '</span>' +
          '<span class="agent-log-k">' + esc(AGENT_LOG_KIND[x.kind] || x.kind) + '</span>' +
          '<span class="agent-log-x">' + esc(x.text) + "</span></div>";
      }).join("") : '<p class="tv-empty">还没有记录。开启 Agent 模式并跑一回合，这里会显示它的检索与改写动作。</p>') +
      "</div></div>";
    UI.openModal({
      wide: true, eyebrow: "Agent", title: "它在做什么", body: body,
      footer: '<button class="btn btn-ghost" id="agent-log-clear" type="button">清空</button>' +
        '<button class="btn btn-gold" data-close="1" type="button">关闭</button>',
      onMount: function () {
        var clr = document.getElementById("agent-log-clear");
        if (clr) clr.addEventListener("click", function () {
          if (ST.clearAgentLog) ST.clearAgentLog();
          var list = document.getElementById("agent-log-list");
          if (list) list.innerHTML = '<p class="tv-empty">已清空。</p>';
        });
      }
    });
  }

  /* ---------------- 弹层：账本（四本账只读查看） ---------------- */
  function openLedger() {
    var chat = store.activeChat();
    if (!chat) { UI.toast({ type: "warn", title: "没有会话" }); return; }
    var snap = ST.ledgerSnapshot ? ST.ledgerSnapshot(chat.ledgers) : { characters: {}, world: [], items: [], plot: [], turn: 0 };
    var charRows = Object.keys(snap.characters).map(function (n) {
      var c = snap.characters[n];
      var dead = c.alive === false;
      return '<div class="tv-ledger-row' + (dead ? " is-dead" : "") + '"><b>' + esc(n) + "</b>" +
        '<span class="tv-ledger-tags">' + (dead ? '<em class="dead">已死亡/离场</em>' : "") +
        (c.relation ? "<i>" + esc(c.relation) + "</i>" : "") + (c.personality ? "<i>" + esc(c.personality) + "</i>" : "") + "</span>" +
        '<p>' + esc(c.status || "") + (c.note ? "（" + esc(c.note) + "）" : "") + '<small>· 最近出现 T' + (c.lastSeenTurn || 0) + "</small></p></div>";
    }).join("") || '<p class="tv-empty">还没有人物记录（开启 Agent 模式并跑几回合后，书记官会自动建档）。</p>';
    var worldRows = snap.world.slice().reverse().map(function (w) {
      var ch = (w.changes || []).map(function (c) { return esc(c.field) + "：" + esc(String(c.from == null ? "—" : c.from)) + " → " + esc(String(c.to == null ? "—" : c.to)); }).join("；");
      return '<div class="tv-ledger-line"><b>T' + w.turn + "</b> " + (ch || "（无变化）") + "</div>";
    }).join("") || '<p class="tv-empty">还没有世界变更。</p>';
    var itemRows = snap.items.slice().reverse().map(function (it) {
      var verb = it.op === "gain" ? "获得" : (it.op === "lose" ? "失去" : "数量变化");
      return '<div class="tv-ledger-line"><b>T' + it.turn + "</b> " + verb + " " + esc(it.item) + (it.delta ? " ×" + esc(String(it.delta)) : "") + "（现存 " + esc(String(it.now)) + "）</div>";
    }).join("") || '<p class="tv-empty">还没有物品进出。</p>';
    /* 编剧账：长远规划（主线走向 / 阶段目标 / 伏笔 / 待回收 / 下一步） */
    var sp = (snap.screenplay) || {};
    var spRows = (function () {
      var out = [];
      if (sp.主线走向) out.push('<div class="tv-ledger-line"><b>走向</b> ' + esc(sp.主线走向) + "</div>");
      if (sp.阶段目标) out.push('<div class="tv-ledger-line"><b>阶段目标</b> ' + esc(sp.阶段目标) + "</div>");
      if (sp.下一步) out.push('<div class="tv-ledger-line"><b>下一步</b> ' + esc(sp.下一步) + "</div>");
      (sp.伏笔 || []).forEach(function (x) { out.push('<div class="tv-ledger-line"><b>伏笔</b> ' + esc(x) + "</div>"); });
      (sp.待回收 || []).forEach(function (x) { out.push('<div class="tv-ledger-line"><b>待回收</b> ' + esc(x) + "</div>"); });
      return out.join("") || '<p class="tv-empty">编剧账还没有内容（开启 Agent 模式并跑几回合后由书记官建立）。</p>';
    })();

    var body =
      '<div class="tv-sect"><h3>' + icon("i-scroll") + "人物账（书记官维护 · 当前 " + Object.keys(snap.characters).length + " 人 · 第 " + snap.turn + " 回合）</h3>" +
      charRows + "</div>" +
      '<div class="tv-sect"><h3>' + icon("i-map") + "世界账（时间 / 地点变更流水）</h3>" + worldRows + "</div>" +
      '<div class="tv-sect"><h3>' + icon("i-grid") + "物品账（逐件进出流水）</h3>" + itemRows + "</div>" +
      '<div class="tv-sect"><h3>' + icon("i-quill") + "编剧账（长远规划 · 书记官维护）</h3>" + spRows + "</div>" +
      /* 经济账：书记官从正文里抠出来的钱货往来（与规则引擎的产业结算互补） */
      '<div class="tv-sect"><h3>' + icon("i-coin") + "经济账（书记官记录 · 产业结算由脚本入账）</h3>" +
      ((snap.economy || []).slice().reverse().map(function (e) {
        var rows = [];
        (e.收入 || []).forEach(function (x) {
          rows.push('<div class="tv-ledger-line eco-in"><b>T' + (e.turn || 0) + " 收入</b> " + esc(x.项目) +
            ' <em>+' + x.金额 + " " + esc(x.单位 || "") + "</em></div>");
        });
        (e.支出 || []).forEach(function (x) {
          rows.push('<div class="tv-ledger-line eco-out"><b>T' + (e.turn || 0) + " 支出</b> " + esc(x.项目) +
            ' <em>-' + x.金额 + " " + esc(x.单位 || "") + "</em></div>");
        });
        if (e.产业) rows.push('<div class="tv-ledger-line"><b>产业</b> ' + esc(e.产业) + "</div>");
        return rows.join("");
      }).join("") || '<p class="tv-empty">还没有钱货往来记录（书记官只记正文里写清金额的交易）。</p>') + "</div>" +
      /* 审校栏：原卡「工头监修」并进书记官后，批注落在这里 —— 不占正文、不脏正文 */
      '<div class="tv-sect"><h3>' + icon("i-shield") + "审校（界律 · 心声 · 审查 · 史官）</h3>" +
      ((snap.review || []).slice().reverse().map(function (x) {
        return '<div class="tv-ledger-line">' + esc(x) + "</div>";
      }).join("") || '<p class="tv-empty">暂无审校意见（书记官每回合检查数值、OOC、时间线与行囊，有问题才记一条）。</p>') + "</div>" +
      '<p class="hint">世界 / 物品账由规则引擎从变量树 diff 抽取（确定性，零 API 成本）；人物账与编剧账由独立上下文的书记官代理从正文推断（走次 API），与主模型互相隔离。编剧账负责长期走向，主模型按它推演，剧情偏离时由编剧账实时修正。</p>';

    UI.openModal({
      wide: true, eyebrow: "独立账本", title: "账本 · 四本分记", body: body,
      footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>'
    });
  }

  /* ---------------- 弹层：变量 ---------------- */
  function openVariables() {
    var chat = store.activeChat();
    if (!chat) return;
    var keys = Object.keys(chat.variables || {});
    var rows = keys.map(function (k) {
      var v = chat.variables[k];
      var isObj = v && typeof v === "object";
      return '<div class="tv-var-row"><input class="tv-var-k" ' + (isObj ? "readonly " : "") + 'value="' + esc(k) + '" />' +
        '<input class="tv-var-v" value="' + esc(isObj ? JSON.stringify(v) : v) + '" ' + (isObj ? 'readonly title="嵌套对象（由 AI 深合并维护）"' : "") + " /></div>";
    }).join("");
    var body = '<p class="hint">这里的变量由每回合结算自动更新，并注入叙事引擎的提示词；也可以手动增改。</p>' +
      '<div class="tv-var-list" id="tv-var-list">' + rows + "</div>" +
      '<div class="tv-row tv-row-end"><button class="btn btn-ghost btn-sm" id="var-add" type="button">' + icon("i-plus") + "添加变量</button></div>";
    UI.openModal({
      wide: true, eyebrow: "状态变量", title: "变量编辑", body: body,
      footer: '<button class="btn btn-ghost" data-close="1" type="button">取消</button><button class="btn btn-gold" id="var-save" type="button">保存变量</button>',
      onMount: function (root) {
        document.getElementById("var-add").addEventListener("click", function () {
          var list = document.getElementById("tv-var-list");
          list.insertAdjacentHTML("beforeend", '<div class="tv-var-row"><input class="tv-var-k" placeholder="名称" /><input class="tv-var-v" placeholder="值" /></div>');
        });
        document.getElementById("var-save").addEventListener("click", async function () {
          var next = Object.create(null);
          var rows = root.querySelectorAll(".tv-var-row");
          for (var i=0; i<rows.length; i++) {
            var key = rows[i].querySelector(".tv-var-k").value.trim();
            var input = rows[i].querySelector(".tv-var-v");
            var raw = input.value;
            if (!key) continue;
            if (Object.prototype.hasOwnProperty.call(next, key)) {
              store.showToast("变量名重复，请修改：" + key, "warn"); return;
            }
            var original = chat.variables[keys[i]];
            if (i < keys.length && (input.readOnly || raw === input.defaultValue)) next[key] = original;
            else if (typeof original === "boolean" && /^(true|false)$/.test(raw)) next[key] = raw === "true";
            else if (typeof original !== "string" && raw.trim() && Number.isFinite(Number(raw))) next[key] = Number(raw);
            else next[key] = raw;
          }
          if (!await store.setChatVariables(next, chat)) return;
          lastVarsKey = "";
          paint();
          UI.closeModal();
          UI.toast({ type: "success", title: "变量已更新", msg: "已注入下一回合的系统提示词。" });
        });
      }
    });
  }

  /* ---------------- 弹层：历史楼层 ---------------- */
  function openHistory() {
    if (store.state.isSending) return store.showToast("请先停止生成再切换会话", "warn");
    if (window.MP && window.MP.isInRoom()) return store.showToast("请先退出联机房间再切换会话","warn");
    var chat = store.activeChat();
    if (!chat) return;
    var chooser = '<label style="display:block">切换旅途<select class="input" data-chat-select style="width:100%;display:block;margin:.6rem 0;padding:.5rem">' +
      store.state.chats.slice().sort(function(a,b) { return b.updatedAt-a.updatedAt; }).map(function(c) {
        var hero = ((c.variables || {}).主角 || {}).基础信息 || {};
        var label = [c.name || '未命名', hero.姓名, c.messages.length+' 楼', new Date(c.updatedAt).toLocaleString()].filter(Boolean).join(' · ');
        return '<option value="'+esc(c.id)+'"'+(chat.id===c.id?' selected':'')+'>'+esc(label)+'</option>';
      }).join('') + '</select></label>';
    var items = chat.messages.map(function (m, i) {
      var summary = m.role === "assistant"
        ? ST.stripThoughts(((m.parsed && m.parsed.maintext) || m.content) || "").replace(/\s+/g, " ").trim().slice(0, 58)
        : (m.content || "").slice(0, 58);
      return '<li class="tv-floor"><div class="tv-floor-meta">#' + i + " · " + m.role + " · " + new Date(m.timestamp).toLocaleTimeString() +
        "</div>" +
        '<div class="tv-floor-txt">' + esc(summary) + "…</div>" +
        '<div class="tv-floor-actions">' +
        '<button class="btn btn-ghost btn-sm" data-f-jump="' + m.id + '" type="button">跳转到此</button>' +
        '<button class="btn btn-ghost btn-sm" data-f-branch="' + m.id + '" type="button">从此分支</button>' +
        '<button class="btn btn-ghost btn-sm" data-f-del="' + m.id + '" type="button">删后续</button>' +
        "</div></li>";
    }).join("");
    UI.openModal({
      wide: true, eyebrow: "楼层快照", title: "历史 · " + chat.name,
      body: chooser + '<p class="hint">跳转或删除后续楼层会截断本会话。想保留原记录，请选择「从此分支」。</p>' +
        '<ol class="tv-floor-list">' + (items || '<li class="tv-empty">还没有楼层。</li>') + "</ol>",
      footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button><button class="btn btn-gold" id="fh-new" type="button">新建会话</button>',
      onMount: function (root) {
        root.querySelector("[data-chat-select]").onchange = function () {
          store.selectChat(this.value);
          UI.closeModal();
        };
        root.querySelectorAll("[data-f-jump]").forEach(function (b) { b.onclick = function () { var id=b.getAttribute("data-f-jump"); confirmAct("回到这一层？", "后续楼层会被删除。如果要保留，请取消并选择「从此分支」。", function(){ store.jumpToFloor(id); }); }; });
        root.querySelectorAll("[data-f-branch]").forEach(function (b) { b.onclick = function () { store.branchFromMessage(b.getAttribute("data-f-branch")); UI.closeModal(); paint(); }; });
        root.querySelectorAll("[data-f-del]").forEach(function (b) { b.onclick = function () { var id=b.getAttribute("data-f-del"); confirmAct("回到这一层？", "后续楼层会被删除。如果要保留，请取消并选择「从此分支」。", function(){ store.rollbackTo(id); }); }; });
        document.getElementById("fh-new").addEventListener("click", async function () {
          await store.createChat(null);
          UI.closeModal(); lastVarsKey = ""; paint();
          UI.toast({ type: "info", title: "已新建会话" });
        });
      }
    });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    renderSkeleton();
    var lastToastId = 0;
    store.subscribe(function () {
      var s = store.state;
      paint();
      if (s.toast && s.toast.id !== lastToastId) {
        lastToastId = s.toast.id;
        UI.toast({ type: s.toast.type, title: s.toast.message, timeout: 2200 });
      }
    });
    /* 联机状态变化（成员就绪 / 回合切换）只刷新徽标与常驻条，不重排正文 */
    if (window.MP && window.MP.subscribe) {
      var mpBtn = document.getElementById("btn-mp");
      if (mpBtn) mpBtn.addEventListener("click", function () { window.MP.open(); });
      window.MP.subscribe(function () {
        if (window.MP) {
          var mp = window.MP.snapshot();
          var b = document.getElementById("mp-badge");
          if (b) {
            var n = mp.inRoom ? mp.readyCount : 0;
            b.textContent = n;
            b.hidden = !n;
          }
        }
      });
      /* 上次开着联机就自动回到那个房间（登录态在云端会话里） */
      window.MP.autoResume().catch(function () { });
    }
    store.loadAll().then(function () {
      paint();
      var chat = store.activeChat();
      var fresh = !chat || chat.messages.length === 0;
      UI.toast({
        type: "arcane",
        title: "旅途开始",
        msg: fresh
          ? "先选一段开场白吧——命运的起点，由你亲手翻开。"
          : (store.isDemo() ? "尚未配置 API Key —— 请在「设置 · 接口」填写后再出发。" : "已连接叙事引擎。")
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  /* 供外部（导航切换 / 调试）调用 */
  window.TAVERN = {
    paint: paint, store: store,
    openSettings: openSettings, openLorebooks: openLorebooks, openLorebookEditor: openLorebookEditor,
    openPresets: openPresets, openLedger: openLedger, openVariables: openVariables, openHistory: openHistory,
    openOpeningPicker: openOpeningPicker
  };
})();
