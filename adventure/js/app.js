/* ============================================================
   伊瑟利亚大陆 · 星辉魔典  —  交互逻辑（纯前端原型）
   视图切换 / 模态 / 内部通知 / 骰子 / 紧张度 / 舆图 / 创建大厅 …
   ============================================================ */
(function () {
  "use strict";

  var D = window.ISERIA;

  /* ---------------- 工具 ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function icon(id, cls) { return '<svg class="ico ' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  /* 阶段性思维链 / 作者注（<!-- … -->、<thinking> 块）：任何要显示给玩家的文本都先过这一层 */
  function stripThoughts(t) {
    if (window.ST && window.ST.stripThoughts) return window.ST.stripThoughts(t);
    return String(t == null ? "" : t).replace(/<!--[\s\S]*?(?:-->|$)/g, "").replace(/<(thinking|think)>[\s\S]*?(?:<\/\1>|$)/g, "");
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 四传奇羁绊：初始为空，全部由酒馆变量层（世界.四传奇羁绊）驱动 */
  var LEGEND_BONDS = [];

  /* ---------------- 状态 ---------------- */
  var S = {
    view: "tavern",
    /* 舆图：world = 世界舆图；mapRegion = 当前钻取的势力 id */
    mapRegion: "",
    mapSel: "蔷薇镇",
    /* 地点类型筛选："" = 全部；单一类型字符串 = 只看该类 */
    mapType: "",
    mapZoom: 1,
    mapFocus: { x: 50, y: 50 },
    invFilter: "全部",
    invSortByRarity: false,
    prof: "",
    codexTab: "种族",
    /* 世界紧张度：照搬世界书 $flags.紧张度 初始值（世界状态，非玩家数据） */
    tension: 35,
    /* 通知收件箱：初始为空（本局发生了什么才写什么） */
    notifs: [],
    started: false,
    ifLine: false,
    dlc: { sheep: false, yan: false, ifend: false },
    mainlineOn: false,
    theme: "dark",
    /* 创建器状态：严格照搬世界书 [316] initvar —— 一律默认空白，不代玩家做任何设定。
       种族保留源码默认值「人类」（initvar 即 "人类"），其余全部留空。 */
    hall: {
      name: "", gender: "", age: "", faith: "", faithNote: "", combatStyle: "",
      race: "human", aptitude: "", circuit: "",
      homeland: "", cls: "", clsCustom: "", clsKeyAttr: "",
      totalLevel: 1, jobLevel: 1, pendingJobLevel: 0, advRank: "F",
      attrAlloc: {}, freeBonus: [],
      blessing: "", blessingGrant: "", hero: "",
      backstory: "",
      starterSkills: "",
      starterPicks: [],
      /* 行囊（原版装备点数系统）：equip = { 装备id: 数量 }；eqSpent 由购买实时统计。
         默认空 —— 与 initvar 的「物品栏 {}」一致，不代玩家预置任何物品。 */
      equip: {}, eqTab: "weapon", eqJob: "",
      customGear: "", legendGear: "", legendCount: 3,
      mainline: false
    }
  };

  var blankPC = JSON.stringify(D.HERO_PC);
  var blankHall = JSON.stringify(S.hall);

  /* 职业技能点池：唯一来源是 jobInfo[职业].技能点（与变量树 基础状态.职业信息 同源）。
     创建器点选扣它、技能树习得扣它、规则引擎升级加它 —— 三处读写同一字段，不另立池子。 */
  function jobSpPool() {
    var p = D.HERO_PC;
    var cls = p.cls || "";
    if (!cls) return { get: function () { return 0; }, add: function () {}, sub: function () { return false; } };
    var info = (p.jobInfo && p.jobInfo[cls]) || null;
    if (!info) { p.jobInfo = p.jobInfo || {}; info = p.jobInfo[cls] = { 等级: p.jobLevel || 1, 技能点: 0 }; }
    return {
      get: function () { return Number(info.技能点) || 0; },
      add: function (n) { info.技能点 = (Number(info.技能点) || 0) + n; syncHeroToVars(); },
      sub: function (n) {
        if ((Number(info.技能点) || 0) < n) return false;
        info.技能点 = (Number(info.技能点) || 0) - n;
        syncHeroToVars();
        return true;
      }
    };
  }

  /* 当前职业在创建器里的初始技能点合计（等级 × 每级点数 + 种族任选加成） */
  function _spTotalOfHall() {
    var clsName = S.hall.clsCustom || ((D.HALL.classes.filter(function (x) { return x.id === S.hall.cls; })[0] || {}).name) || "";
    var jm = D.JOBS[clsName];
    var lv = Math.min(Number(S.hall.jobLevel) || 1, Number(S.hall.totalLevel) || 1);
    var race = D.HALL.races.filter(function (x) { return x.id === S.hall.race; })[0] || {};
    var rb = (race.bonus && race.bonus.free) ? 2 : 0;
    return (jm ? jm.spPerLevel * lv : 0) + rb;
  }

  /* ---------------- 背景粒子 ---------------- */
  function initMotes() {
    var wrap = $("#bg-motes");
    if (!wrap || REDUCED) return;
    wrap.innerHTML = "";
    for (var i = 0; i < 26; i++) {
      var m = el("span", "mote");
      m.style.left = Math.random() * 100 + "%";
      m.style.animationDuration = (12 + Math.random() * 16) + "s";
      m.style.animationDelay = (-Math.random() * 20) + "s";
      m.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      var sc = 0.5 + Math.random() * 1.6;
      m.style.width = m.style.height = (2 + sc) + "px";
      wrap.appendChild(m);
    }
  }
  function initCursor() {
    var glow = $("#cursor-glow");
    if (!glow || REDUCED) return;
    var x = 0, y = 0, raf = null;
    document.addEventListener("mousemove", function (e) {
      x = e.clientX; y = e.clientY;
      document.body.classList.add("has-cursor");
      if (raf) return;
      raf = requestAnimationFrame(function () {
        glow.style.transform = "translate(" + x + "px," + y + "px)";
        raf = null;
      });
    });
  }

  /* ---------------- 内部通知（Toast） ---------------- */
  var TOAST_ICONS = { info: "i-info", success: "i-check", warn: "i-alert", danger: "i-alert", arcane: "i-spark" };
  function toast(opt) {
    var root = $("#toast-root");
    var type = opt.type || "info";
    var node = el("div", "toast t-" + type);
    node.innerHTML =
      '<span class="toast-ico">' + icon(opt.ico || TOAST_ICONS[type] || "i-info") + "</span>" +
      '<div class="toast-body"><div class="toast-title">' + esc(opt.title || "提示") + "</div>" +
      (opt.msg ? '<div class="toast-msg">' + esc(opt.msg) + "</div>" : "") + "</div>" +
      '<button class="toast-close" type="button" aria-label="关闭">' + icon("i-close") + "</button>";
    root.appendChild(node);
    var timer = setTimeout(dismiss, opt.timeout || 4200);
    function dismiss() {
      clearTimeout(timer);
      if (!node.parentNode) return;
      node.classList.add("is-out");
      node.addEventListener("animationend", function () { if (node.parentNode) node.parentNode.removeChild(node); }, { once: true });
    }
    node.querySelector(".toast-close").addEventListener("click", dismiss);
    /* 移动端最多 2 条，桌面 4 条（避免一屏全被提示占满） */
    var maxToasts = (window.innerWidth || 1200) < 720 ? 2 : 4;
    while (root.children.length > maxToasts) root.removeChild(root.firstChild);
  }

  /* ---------------- 通知中心 ---------------- */
  /* 通知是「本局发生的事」：初始为空，由叙事引擎 / 玩家操作写入（不预置任何伪造的战报） */
  function pushNotif(n) {
    if (!n) return;
    S.notifs.push({ type: n.type || "info", title: n.title || "", msg: n.msg || "", ico: n.ico || "i-info" });
    renderNotifCenter();
  }
  function renderNotifCenter() {
    var list = $("#notif-list");
    var badge = $("#notif-badge");
    var items = (S.notifs || []).slice().reverse();
    list.innerHTML = items.length
      ? items.map(function (n) {
          return '<li><span class="notif-ico n-' + n.type + '">' + icon(n.ico) + "</span>" +
            '<div class="notif-body"><div class="notif-title">' + esc(n.title) + "</div>" +
            '<div class="notif-msg">' + esc(n.msg) + "</div></div></li>";
        }).join("")
      : '<li><span class="notif-ico n-info">' + icon("i-info") + '</span><div class="notif-body">' +
        '<div class="notif-msg">暂无新通知。</div></div></li>';
    if (badge) {
      badge.textContent = items.length;
      badge.style.display = items.length ? "" : "none";
    }
  }
  function toggleNotif(force) {
    var panel = $("#notif-center");
    var open = force != null ? force : panel.hidden;
    panel.hidden = !open;
    if (open) $("#notif-badge").style.display = "none";
  }

  /* ---------------- 模态 ---------------- */
  function closeModal() {
    var root = $("#modal-root");
    root.hidden = true;
    root.innerHTML = "";
  }
  function openModal(opt) {
    var root = $("#modal-root");
    root.innerHTML =
      '<div class="modal-backdrop" data-close="1"></div>' +
      '<div class="modal ' + (opt.wide ? "modal-wide" : "") + '" role="dialog" aria-modal="true" id="modal-dialog">' +
      '<button class="icon-btn icon-btn-sm modal-close" data-close="1" type="button" aria-label="关闭">' + icon("i-close") + "</button>" +
      '<header class="modal-head"><div>' +
      (opt.eyebrow ? '<div class="modal-eyebrow">' + esc(opt.eyebrow) + "</div>" : "") +
      '<h2 class="modal-title">' + esc(opt.title || "") + "</h2></div></header>" +
      '<div class="modal-body">' + (opt.body || "") + "</div>" +
      (opt.footer ? '<footer class="modal-foot">' + opt.footer + "</footer>" : "") +
      "</div>";
    root.hidden = false;
    $$("[data-close]", root).forEach(function (b) { b.addEventListener("click", closeModal); });
    if (opt.onMount) opt.onMount(root);
  }
  function confirmBox(o) {
    openModal({
      eyebrow: o.eyebrow || "确认",
      title: o.title || "确认操作",
      body: '<p>' + esc(o.msg || "") + "</p>",
      footer: '<button class="btn btn-ghost" data-close="1" type="button">取消</button>' +
        '<button class="btn ' + (o.danger ? "btn-ember" : "btn-gold") + '" id="confirm-ok" type="button">' + esc(o.ok || "确认") + "</button>",
      onMount: function (root) {
        $("#confirm-ok", root).addEventListener("click", function () { closeModal(); if (o.onOk) o.onOk(); });
      }
    });
  }

  /* ---------------- 视图切换 ---------------- */
  function switchView(name) {
    S.view = name;
    $$(".view").forEach(function (v) { v.classList.toggle("is-active", v.getAttribute("data-view") === name); });
    $$(".rail-btn[data-view]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-view") === name); });
    var view = $("#view-" + name);
    if (view) view.scrollTop = 0;
    if (name === "map") renderMap();
    /* 主线每次进入都重渲染：章节解锁 / 任务列表随变量实时变化 */
    if (name === "mainline") renderMainline();
    if (name === "party") renderParty();
    /* 舆图页独占宽度：隐藏常驻右栏，让底图铺开 */
    document.body.classList.toggle("is-map-page", name === "map");
    /* 设置页每次进入都重渲染：接口凭证（服务地址 / 密钥 / 模型）存在 IndexedDB 里，
       首次渲染可能早于 store 就绪，不重渲染会显示成空值。 */
    if (name === "settings") renderSettings();
  }

  /* ---------------- 紧张度 ---------------- */
  function tensionTier(v) {
    if (v <= 20) return "平静期";
    if (v <= 40) return "暗流期";
    if (v <= 60) return "涌动期";
    if (v <= 80) return "激荡期";
    return "临界期";
  }
  function setTension(v) {
    S.tension = clamp(Math.round(v), 0, 100);
    $("#tension-fill").style.width = S.tension + "%";
    $("#tension-marker").style.left = S.tension + "%";
    $("#tension-value").textContent = S.tension;
    $("#tension-tier").textContent = tensionTier(S.tension);
    $("#tension-scale").setAttribute("aria-label", "紧张度 " + S.tension + " / 100");
  }
  function changeTension(dir) {
    var table = [[4, "小"], [8, "中"], [14, "大"], [20, "极大"]];
    var pick = table[Math.floor(Math.random() * table.length)];
    var delta = pick[0] * (dir === "加剧" ? 1 : -1);
    setTension(S.tension + delta);
    toast({
      type: dir === "加剧" ? "danger" : "success",
      title: "世界紧张度 " + (delta > 0 ? "+" : "") + delta,
      msg: "方向：" + dir + " · 影响度：" + pick[1] + "（" + pick[0] + "）。当前 " + S.tension + "，" + tensionTier(S.tension) + "。"
    });
  }

  /* ---------------- 骰子 ---------------- */
  function rollD20(adv) {
    var a = 1 + Math.floor(Math.random() * 20);
    var b = 1 + Math.floor(Math.random() * 20);
    var v = adv === "adv" ? Math.max(a, b) : adv === "dis" ? Math.min(a, b) : a;
    var face = $("#dice-face");
    face.textContent = v;
    face.classList.remove("roll", "crit", "fail");
    void face.offsetWidth;
    face.classList.add("roll");
    if (v === 20) face.classList.add("crit");
    if (v === 1) face.classList.add("fail");
    var label = v === 20 ? "大成功！" : v === 1 ? "大失败……" : "检定结果 " + v;
    $("#dice-hint").textContent = "d20：" + v + (adv ? "（" + (adv === "adv" ? "优势取高" : "劣化取低") + "：" + a + " / " + b + "）" : "") + " · " + label;
    return v;
  }

  /* ---------------- 角色视图 ---------------- */
  var ATTR_CN = { 力量: "Str", 敏捷: "Dex", 体质: "Con", 智力: "Int", 感知: "Wis", 魅力: "Cha" };
  function mod(v) { var m = Math.floor((v - 10) / 2); return (m >= 0 ? "+" : "") + m; }
  /* 数值条：known=false（未开局 / 引擎尚未输出）显示占位；known 且上限 0 是有效值（如无回路的 MP 0） */
  function barRow(label, icoId, cls, cur, max, known) {
    var live = known != null ? !!known : true;
    var hasMax = live && typeof max === "number" && max > 0;
    var pct = hasMax ? Math.round((cur / max) * 100) : 0;
    var shown = live ? (cur == null ? 0 : cur) + " / " + (max == null ? 0 : max) : '<span class="hud-empty">— / —</span>';
    return '<div class="bar-row' + (live ? "" : " is-empty") + '"><div class="bar-top"><span class="lbl">' + icon(icoId) + label + "</span>" +
      '<span class="val">' + shown + "</span></div>" +
      '<div class="bar"><span class="bar-fill ' + cls + '" style="width:' + pct + '%"></span></div></div>';
  }
  /* 资源条是否显示真值：单一判据，角色页与右侧 HUD 必须同源。
     原来两处各写一套（HUD 只认「已选职业」，角色页还认「有上限」），
     结果开场白直接给出 HP 的角色在角色页看到 1/6、右边还是 —/—。 */
  function vitalsLive(p, started) {
    return !!started && (!!p.cls || !!(p.vitals && p.vitals.hp && p.vitals.hp[1] > 0));
  }
  function renderCharacter() {
    var p = D.HERO_PC;
    setTimeout(bindAvatarPicker, 0);
    setTimeout(bindPartyCards, 0);
    var _eqBonus = equipBonus();
    var attrCells = Object.keys(p.attrs).map(function (k) {
      return '<div class="attr-cell" id="attr-' + ATTR_CN[k] + '"><div class="attr-name">' + k + " · " + ATTR_CN[k] + "</div>" +
        '<div class="attr-val">' + p.attrs[k] + '</div><div class="attr-mod">修正 ' + mod(p.attrs[k]) + "</div></div>";
    }).join("");
    var statusTags = p.status.map(function (s) { return '<span class="pill arcane">' + esc(s) + "</span>"; }).join("");
    /* 加护阶位（0 = 尚未获得，全部不点亮） */
    var brankIdx = Math.max(0, Math.min(4, p.blessing.rank || 0));
    var brank = ["回响", "恩赐", "神授", "命格"].map(function (r, i) {
      return '<span class="' + (i < brankIdx ? "on" : "") + '">' + r + "</span>";
    }).join("");
    var apt = p.aptitude || { name: "", eff: 100, desc: "" };
    var equipCells = D.EQUIP_SLOTS.map(function (slot) {
      /* 只展示明确穿戴的装备，渲染时不改变槽位。 */
      var name = p.equipped && p.equipped[slot];
      /* 先查行囊（玩家实际装备都在物品栏里），再退回静态物品表 */
      var it = null;
      if (name) {
        it = (p.inventory && p.inventory[name]) ? findInvItem(name) : (D.ITEMS.filter(function (x) { return x.name === name; })[0] || null);
      }
      return '<div class="equip-slot' + (it ? " is-on" : "") + '"><span class="equip-ico">' + icon(it ? it.icon : "i-plus") + "</span>" +
        '<div class="equip-main"><div class="equip-lbl">' + slot + '</div><div class="equip-name">' + (it ? esc(it.name) : "空") + "</div></div>" +
        (it && it.rarity ? '<span class="equip-rar">' + it.rarity + "</span>" : "") + "</div>";
    }).join("");

    /* 未填写的字段一律显示「—」，绝不代玩家编造（0 与空串同样视为未填写） */
    function val(v) { return (v === 0 || v === "0" || v == null || v === "") ? '<span class="kv-empty">—</span>' : esc(String(v)); }
    var started = !!S.started;
    /* 生命/魔力/体力：选定职业后才由职业 HP 骰派生，否则视为尚未确定（显示占位），绝不代填 */
    /* 资源条是否显示真值：原来只认「已选职业」，但开场白（如勇者命格·战场觉醒）
       会直接给出 HP 61/61 而不选职业 —— 那会让玩家对着一个有血的角色看到「— / —」。
       有上限就是真数据，职业只影响「要不要派生」，不影响「能不能显示」。 */
    var resLive = vitalsLive(p, started);
    function sv(v, tail) { return started ? esc(String(v)) + (tail || "") : '<span class="kv-empty">—</span>'; }
    var jobKeys = Object.keys(p.jobInfo || {});
    var jobCells = jobKeys.length
      ? jobKeys.map(function (jn) {
          var jd = p.jobInfo[jn] || {};
          var meta = D.JOBS[jn];
          var jc = D.HALL.classes.filter(function (c) { return c.name === String(jn).split("·")[0]; })[0];
          var jb = jc ? '<img class="kv-badge" src="assets/badges/' + jc.id + '.png" alt="" loading="lazy" onerror="this.remove();">' : "";
          return '<div class="kv"><span class="kv-k">' + jb + esc(jn) + '</span><span class="kv-v gold">Lv.' + (jd.等级 || 1) +
            " · 技能点 " + (jd.技能点 || 0) + "</span></div>";
        }).join("")
      : '<div class="kv"><span class="kv-k">职业</span><span class="kv-v"><span class="kv-empty">尚未选择</span></span></div>';

    var html =
      '<div class="card c-5"><div class="card-title">' + icon("i-helmet") + "身份档案</div>" +
      '<div class="identity"><div class="identity-portrait' + (p.avatar ? " has-img" : "") + '" id="char-avatar" title="点击更换头像">' +
      (p.avatar ? '<img src="' + esc(p.avatar) + '" alt="头像">' : "<span>" + esc(p.sig || "—") + "</span>") +
      '<input type="file" id="char-avatar-file" accept="image/*" hidden></div>' +
      '<div class="identity-info"><div class="identity-name" id="char-name">' + (p.name ? esc(p.name) : "未命名旅人") +
      "<small>" + esc(p.race || "—") + " · " + (p.cls ? esc(p.cls) : "无职业") + "</small></div>" +
      '<div class="identity-tags"><span class="pill gold">冒险者 ' + sv(p.rank, " 级") + '</span><span class="pill">' + sv(p.tier, " 等阶") + '</span>' +
      '<span class="pill arcane">总等级 ' + sv(p.totalLevel) + "</span></div>" +
      '<div class="kv"><span class="kv-k">性别</span><span class="kv-v">' + val(p.gender) + "</span></div>" +
      '<div class="kv"><span class="kv-k">年龄</span><span class="kv-v">' + val(p.age) + "</span></div>" +
      '<div class="kv"><span class="kv-k">出身</span><span class="kv-v">' + val(p.homeland) + "</span></div>" +
      '<div class="kv"><span class="kv-k">信仰</span><span class="kv-v">' + val(p.faith) + (p.faithNote ? '<i class="attr-fixed">' + esc(p.faithNote) + "</i>" : "") + "</span></div>" +
      '<div class="kv"><span class="kv-k">魔力回路</span><span class="kv-v gold">' + (p.circuit && p.circuit.grade ? esc(p.circuit.grade) : '<span class="kv-empty">—</span>') +
      (p.circuit && p.circuit.desc ? '<i class="attr-fixed">' + esc(p.circuit.desc) + "</i>" : "") + "</span></div>" +
      '<div class="kv"><span class="kv-k">资质</span><span class="kv-v gold">' + (started && apt.name ? esc(apt.name) + " · 经验效率 " + apt.eff + "%" : '<span class="kv-empty">—</span>') + "</span></div>" +
      (p.combatStyle ? '<div class="kv"><span class="kv-k">战斗方式</span><span class="kv-v gold">' + esc(p.combatStyle) + "</span></div>" : "") +
      (p.backstory ? '<div class="kv kv-col"><span class="kv-k">背景</span><span class="kv-v">' + esc(p.backstory) + "</span></div>" : "") +
      "</div></div></div>" +

      '<div class="card c-6"><div class="card-title">' + icon("i-crown") + "职业与等级" +
      '<span class="pill gold" style="margin-left:auto">待分配职业等级 <b class="goldtx">' + (started ? (p.pendingJobLevel || 0) : "—") + "</b></span></div>" +
      jobCells +
      (started && (p.pendingJobLevel || 0) > 0
        ? '<button class="btn btn-gold" id="btn-job-levelup" type="button" style="margin:8px 0 2px">' +
          icon("i-crown") + "消耗 1 点待分配职业等级提升「" + esc(p.cls || "主职业") + "」（当前 Lv" + (p.jobLevel || 1) + "）</button>" +
          '<p class="hint" style="margin:0 0 6px">升级只给「待分配职业等级」，把它换成职业等级才会长 HP / MP / SP 与技能点。</p>'
        : "") +
      '<div class="kv"><span class="kv-k">总等级</span><span class="kv-v">' + (started ? p.totalLevel + " / " + D.LEVEL_CAP : '<span class="kv-empty">—</span>') + "</span></div>" +
      '<div class="kv"><span class="kv-k">等阶</span><span class="kv-v gold">' + sv(p.tier) + "</span></div>" +
      '<div class="kv"><span class="kv-k">防御值</span><span class="kv-v">' +
      (started
        ? ((p.defense || 10) + (_eqBonus.防御值 || 0)) + (_eqBonus.防御值 ? "（" + (p.defense || 10) + " + 装备 " + _eqBonus.防御值 + "）" : "")
        : "—") + "</span></div>" +
      (p.clsCustom ? '<p class="hint" style="margin-top:10px">自定义职业：<b class="goldtx">' + esc(p.clsCustom) + "</b> —— 1-20 级技能树由叙事引擎生成。</p>" : "") +
      "</div>" +

      '<div class="card c-7"><div class="card-title">' + icon("i-heart") + "生命与资源</div>" +
      '<div class="bars">' + barRow("生命 HP", "i-heart", "bar-hp", p.vitals.hp[0], p.vitals.hp[1], resLive) +
      barRow("魔力 MP", "i-drop", "bar-mp", p.vitals.mp[0], p.vitals.mp[1], resLive) +
      barRow("体力 SP", "i-flame", "bar-sp", p.vitals.sp[0], p.vitals.sp[1], resLive) +
      barRow("经验值", "i-spark", "bar-xp", p.xp[0], p.xp[1], started) + "</div>" +
      '<div class="divider"></div><div class="panel-title" style="font-size:13px">' + icon("i-flame") + "当前状态</div>" +
      '<div class="status-tags" style="margin-top:10px">' + (statusTags || '<span class="kv-empty">—</span>') + "</div></div>" +

      '<div class="card c-6"><div class="card-title">' + icon("i-branch") + "基础属性" +
      '<span class="pill gold" style="margin-left:auto">未分配点数 <b class="goldtx">' + (started ? p.freePoints : "—") + "</b></span></div>" +
      '<div class="attr-grid">' + attrCells + "</div>" +
      '<p class="hint" style="margin-top:10px">资质：' + (started && apt.name ? esc(apt.name) + " —— " + esc(apt.desc) : "—（尚未选择）") + "</p></div>" +

      '<div class="card c-6"><div class="card-title">' + icon("i-shield") + "装备栏" +
      '<span class="pill" style="margin-left:auto">已装备 <b class="goldtx">' + _eqBonus.件数 + "</b> 件</span></div>" +
      '<div class="equip-grid">' + equipCells + "</div>" +
      (_eqBonus.件数
        ? '<div class="equip-bonus"><div class="equip-bonus-head">' + icon("i-spark") + "装备加成</div>" +
          '<div class="equip-bonus-line">' +
          (_eqBonus.武器 ? '<span class="eb-chip">攻击 ' + esc(_eqBonus.武器) + "</span>" : "") +
          (_eqBonus.防御值 ? '<span class="eb-chip">防御 +' + _eqBonus.防御值 + "</span>" : "") +
          Object.keys(_eqBonus.属性).map(function (k) {
            return '<span class="eb-chip">' + esc(k) + (_eqBonus.属性[k] > 0 ? "+" : "") + _eqBonus.属性[k] + "</span>";
          }).join("") +
          ["HP", "MP", "SP"].filter(function (k) { return _eqBonus.上限[k]; }).map(function (k) {
            return '<span class="eb-chip">' + k + '上限+' + _eqBonus.上限[k] + "</span>";
          }).join("") +
          "</div>" +
          '<div class="equip-bonus-detail">' + _eqBonus.明细.map(function (x) {
            return "<div>" + esc(x.部位) + " · " + esc(x.名称) + " —— " + esc(x.加成) + "</div>";
          }).join("") + "</div></div>"
        : "") +
      "</div>" +

      '<div class="card c-6"><div class="card-title">' + icon("i-spark") + "已获得技能" +
      '<span class="pill" style="margin-left:auto">可用技能点 <b class="goldtx">' + (started ? jobSpPool().get() : "—") + "</b></span></div>" +
      (function () {
        var list = Object.keys(p.skills || {}).map(function (sn) {
          var sd = p.skills[sn] || {};
          return { 名: sn, 等级: sd.等级 || 1, 说明: sd.描述 || sd.说明 || "", 来源: sd.来源 || "" };
        });
        /* 兼容旧存档：只有 starterSkills 的也照样列出来 */
        (p.starterSkills || []).forEach(function (sk) {
          if (!sk || !sk.名称) return;
          if (list.some(function (x) { return x.名 === sk.名称; })) return;
          list.push({ 名: sk.名称, 等级: sk.等级 || 1, 说明: sk.说明 || "", 来源: sk.来源 || "创建器" });
        });
        return list.length
          ? '<div class="skill-rows">' + list.map(function (x) {
              var sp = parseSkillDesc(x.说明 || "");
              return '<div class="skill-row">' +
                '<span class="skill-lv">Lv.' + x.等级 + "</span>" +
                '<span class="skill-name">' + esc(x.名) + "</span>" +
                '<span class="skill-desc">' +
                (sp.type ? '<em class="skill-type ' + (sp.type.indexOf("被动") >= 0 ? "is-passive" : "is-active") + '">' + esc(sp.type) + "</em>" : "") +
                (sp.cost ? '<em class="skill-cost-tag">' + esc(sp.cost) + "</em>" : "") +
                esc(sp.effect || "—") + "</span>" +
                "</div>";
            }).join("") + "</div>"
          : '<p class="hint">还没有技艺 —— 创建器第 ⑩ 步点选，或在技艺页用可用技能点习得。</p>';
      })() +
      "</div>" +

      '<div class="card c-6"><div class="card-title">' + icon("i-crown") + "加护 · 权能 · 英灵</div>" +
      '<div class="blessing"><div class="kv"><span class="kv-k">加护</span><span class="kv-v gold">' + (p.blessing.name ? esc(p.blessing.name) : '<span class="kv-empty">—</span>') + "</span></div>" +
      (p.blessingGrant ? '<div class="kv"><span class="kv-k">' + (p.blessingGrant.kind === "selection" ? "神选" : "加护") +
        '</span><span class="kv-v gold">' + esc(p.blessingGrant.name) +
        '<i class="attr-fixed">' + esc(p.blessingGrant.kind === "selection" ? (p.blessingGrant.god || "") : (p.blessingGrant.group || "")) + "</i></span></div>" : "") +
      (p.blessingGrant && p.blessingGrant.mark ? '<div class="kv"><span class="kv-k">神纹</span><span class="kv-v">' + esc(p.blessingGrant.mark) + "</span></div>" : "") +
      '<div class="blessing-rank">' + brank + "</div></div>" +
      '<div class="kv"><span class="kv-k">权能</span><span class="kv-v">尚未领悟</span></div>' +
      (function () {
        var sh = heroOf(p.spiritName);
        if (!p.spiritName) {
          return '<div class="kv" style="margin-top:8px"><span class="kv-k">英灵契约</span><span class="kv-v"><span class="kv-empty">未缔结</span></span></div>';
        }
        return '<div class="kv" style="margin-top:8px"><span class="kv-k">' +
          (sh && sh.img ? '<img class="spirit-av" src="' + sh.img + '" alt="' + esc(sh.name) + '" onerror="this.remove();">' : "") +
          "英灵契约 · " + esc(p.spiritName) + '</span><span class="kv-v gold">残响 ' + (p.resonance || 0) + " · 契约度 " + (p.spiritBond || 0) + "</span></div>";
      })() +
      "</div>";
    html += familyCardHTML() + estateCardHTML();
    $("#char-grid").innerHTML = html;
    var fundBtn = $("#char-grid [data-fund-add]");
    if (fundBtn) fundBtn.addEventListener("click", openFundAdd);
  }

  /* 家族公账：从随身金盾充入（用户口径：公账资金来自产业收益或自身金盾） */
  function openFundAdd() {
    var st = window.TAVERN && window.TAVERN.store;
    var chat = null;
    try { chat = st && st.activeChat ? st.activeChat() : null; } catch (e) { chat = null; }
    if (!chat) { toast({ type: "warn", title: "尚未开局", msg: "公账只在正式开局后的存档里结算。" }); return; }
    var vars = chat.variables || {};
    var money = Number((vars.主角 || {}).资产与能力 && vars.主角.资产与能力.货币) || 0;
    var fund = Number((vars.家族 || {}).公账) || 0;
    if (money <= 0) {
      toast({ type: "warn", title: "身上没钱", msg: "随身金盾为 0，先挣到钱再谈公账。" });
      return;
    }
    openModal({
      eyebrow: "家族 · 公账",
      title: "把金盾放进公账",
      body: '<p class="hint" style="margin-top:0">公账的钱只用于家人（培养费优先从这里扣），不占随身。' +
        "当前随身 <b>" + money + "</b>，公账 <b>" + fund + "</b>。</p>" +
        '<label class="tv-field"><span>充入金额</span><input id="fund-amt" type="number" min="1" max="' + money + '" value="' + Math.min(100, money) + '" /></label>',
      footer: '<button class="btn btn-ghost" data-close="1" type="button">取消</button>' +
        '<button class="btn btn-gold" id="fund-ok" type="button">充入</button>',
      onMount: function () {
        document.getElementById("fund-ok").addEventListener("click", function () {
          var amt = Math.floor(Number((document.getElementById("fund-amt") || {}).value) || 0);
          if (!(amt > 0)) { toast({ type: "warn", title: "金额无效" }); return; }
          if (amt > money) { toast({ type: "warn", title: "钱不够", msg: "随身只有 " + money + "。" }); return; }
          var next = D.__clone ? D.__clone(vars) : JSON.parse(JSON.stringify(vars));
          next.家族 = Object.assign({}, next.家族 || {});
          next.家族.公账 = (Number(next.家族.公账) || 0) + amt;
          next.主角 = Object.assign({}, next.主角 || {});
          next.主角.资产与能力 = Object.assign({}, next.主角.资产与能力 || {});
          next.主角.资产与能力.货币 = money - amt;
          next.世界 = Object.assign({}, next.世界 || {});
          var flows = Object.assign({}, next.世界.追踪记录 || {});
          var fid = "F" + (Object.keys(flows).length + 1) + "_" + Math.floor(Date.now() / 1000) % 100000;
          flows[fid] = { 时间: String(next.世界.日期 || ""), 类型: "充入公账", 金额: amt, 物品: "家族公账", 数量: 1, 余额: next.主角.资产与能力.货币, 说明: "从随身金盾划入公账" };
          next.世界.追踪记录 = flows;
          Promise.resolve(st.setChatVariables(next)).then(function () {
            applyGameVariables(next);
            closeModal();
            toast({ type: "success", title: "已充入公账", msg: "公账 +" + amt + "，随身 -" + amt + "。" });
          });
        });
      }
    });
  }

  /* 家族与产业分开展示（用户要求）：
     家族卡 = 谱系 + 成员 + 子辈培养（年龄/资质/进度/可分配/属性/培养记录）
     产业卡 = 产业清单 + 最近流水
     数据来自变量树 /家族、/产业、/世界/追踪记录 —— 出厂为空，不预置家世。 */
  function familyCardHTML() {
    var p = D.HERO_PC;
    var fam = p.family || { note: "", members: {} };
    var members = fam.members || {};
    var names = Object.keys(members);
    if (!names.length) {
      return '<div class="card c-6"><div class="card-title">' + icon("i-crest") + "家族</div>" +
        '<p class="hint">还没有家族记录。剧情里成亲、认亲、收养、生育之后，成员会出现在这里；' +
        "子辈会按月结算培养进度，由书记官分配属性点并写下成长记录。</p></div>";
    }
    var rows = names.map(function (n) {
      var m = members[n] || {};
      var dead = /已故|失踪/.test(String(m.存亡 || ""));
      var child = String(m.世代 || "") === "子辈";
      var meta = [m.称谓, m.世代, m.身份, m.所在地].filter(Boolean).join(" · ");
      var extra = "";
      if (child) {
        var q = (window.ST && ST.cultivationQuota) ? ST.cultivationQuota(m) : { avail: 0, pool: 5, earned: 0 };
        var plan = m.培养计划 || {};
        var grade = (m.资质 && (m.资质.等级 || m.资质)) || "平庸";
        var attrs = m.基础属性 || {};
        var attrTxt = D.ATTR_KEYS.map(function (k) { return k.slice(0, 1) + (attrs[k] || 0); }).join(" ");
        var pct = Math.max(0, Math.min(100, Number(plan.成长进度) || 0));
        extra = '<div class="cult-row">' +
          '<span class="cult-chip">' + (m.年龄 == null ? "年龄未记" : m.年龄 + " 岁") + "</span>" +
          '<span class="cult-chip">资质 ' + esc(grade) + " · 池 " + q.pool + "</span>" +
          '<span class="cult-chip">投入 ' + (Number(plan.每期投入) || 0) + "/期</span>" +
          (q.avail > 0 ? '<span class="cult-chip is-hot">可分配 ' + q.avail + " 点</span>" : "") +
          "</div>" +
          '<div class="cult-bar"><i style="width:' + pct + '%"></i><b>进度 ' + pct + "/100</b></div>" +
          (attrTxt ? '<div class="cult-attrs">' + esc(attrTxt) + "</div>" : "") +
          (Array.isArray(m.培养记录) && m.培养记录.length
            ? '<div class="cult-log">' + m.培养记录.slice(-2).reverse().map(function (r) {
                return "<div><i>" + esc(r.时间 || "") + "</i>" + esc(r.内容 || "") +
                  (r.效果 ? '<em>' + esc(r.效果) + "</em>" : "") + "</div>";
              }).join("") + "</div>"
            : "");
      }
      return '<div class="fam-row' + (dead ? " is-dead" : "") + '">' +
        '<div class="fam-head">' + icon(dead ? "i-skull" : "i-crest") +
        '<div class="fam-name">' + esc(n) + "</div>" +
        '<span class="pill ' + (dead ? "off" : "ok") + '">' + esc(m.存亡 || "在世") + "</span></div>" +
        '<div class="fam-meta">' + esc(meta || "关系未记") + "</div>" +
        (m.描述 ? '<div class="fam-desc">' + esc(m.描述) + "</div>" : "") +
        extra + "</div>";
    }).join("");
    return '<div class="card c-6"><div class="card-title">' + icon("i-crest") + "家族" +
      '<span class="pill" style="margin-left:auto">' + names.length + " 人</span>" +
      (Number(fam.fund) ? '<span class="pill gold" title="培养投入优先从公账扣">公账 ' + Number(fam.fund) + "</span>" : "") +
      '<button class="btn btn-ghost btn-sm" data-fund-add type="button">充入公账</button>' +
      "</div>" +
      (fam.note ? '<p class="hint" style="margin-top:0">' + esc(fam.note) + "</p>" : "") +
      '<div class="fam-list">' + rows + "</div></div>";
  }

  function estateCardHTML() {
    var p = D.HERO_PC;
    var estates = p.estates || {};
    var enames = Object.keys(estates);
    var flows = p.cashflow || [];
    if (!enames.length && !flows.length) {
      return '<div class="card c-6"><div class="card-title">' + icon("i-coin") + "产业 · 经济</div>" +
        '<p class="hint">还没有产业。剧情里购置、获赠、夺占之后会出现在这里；' +
        "收益由结算脚本按月/季自动入账，不用你手算。</p></div>";
    }
    var estRows = enames.length
      ? '<div class="fam-list">' + enames.map(function (n) {
          var e = estates[n] || {};
          var income = Number(e.每期收益) || 0;
          var running = String(e.状态 || "运营中") === "运营中";
          return '<div class="est-row">' +
            '<div class="fam-head">' + icon("i-coin") + '<div class="fam-name">' + esc(n) + "</div>" +
            '<span class="pill ' + (running ? "ok" : "off") + '">' + esc(e.状态 || "运营中") + "</span></div>" +
            '<div class="fam-meta">' + esc([e.类型, e.位置].filter(Boolean).join(" · ") || "详情未记") + "</div>" +
            '<div class="est-row-2"><span>' + (income >= 0 ? "+" : "") + income + " / " + esc(e.结算周期 || "每月") + "</span>" +
            "<i>" + (e.上次结算 ? "上次结算 " + esc(e.上次结算) : "尚未结算") + "</i></div></div>";
        }).join("") + "</div>"
      : '<p class="hint">暂无产业。</p>';
    var flowRows = flows.length
      ? '<div class="estate-sub">最近流水</div><div class="estate-flow">' + flows.slice(-8).reverse().map(function (f) {
          return '<div class="estate-flow-row"><span>' + esc(f.时间) + "</span><em>" + esc(f.类型) + "</em>" +
            '<b class="' + (f.金额 >= 0 ? "pos" : "neg") + '">' + (f.金额 >= 0 ? "+" : "") + f.金额 + "</b>" +
            "<i>余额 " + f.余额 + "</i></div>";
        }).join("") + "</div>"
      : "";
    return '<div class="card c-6"><div class="card-title">' + icon("i-coin") + "产业 · 经济" +
      '<span class="pill" style="margin-left:auto">' + enames.length + " 处</span></div>" +
      estRows + flowRows + "</div>";
  }

  /* ---------------- 行囊 ---------------- */
  var INV_FILTERS = ["全部", "武器", "防具", "饰品", "消耗品", "奇物", "自定义", "技能书", "素材", "任务"];
  var RAR_ORDER = { 普通: 1, 精良: 2, 稀有: 3, 史诗: 4, 传说: 5, 神话: 6, 唯一: 7 };
  function itemCardHTML(it, idx) {
    var c = D.RARITY[it.rarity] || "#d9b45a";
    return '<article class="item-card" id="item-' + idx + '" style="--rc:' + c + '">' +
      '<div class="top"><span class="item-ico">' + icon(it.icon) + '</span><span class="item-qty">×' + it.qty + "</span></div>" +
      '<div class="item-name">' + esc(it.name) + "</div>" +
      '<div class="item-meta"><span class="rar-tag">' + it.rarity + '</span><span class="sup">' + it.type + (it.slot ? " · " + it.slot : "") + "</span></div></article>";
  }
  /* 行囊条目（照搬 initvar：物品栏 {} —— 默认空；引擎/创建器写入才有） */
  function inventoryEntries() {
    var inv = D.HERO_PC.inventory || {};
    return Object.keys(inv).map(function (name) {
      var e = inv[name] || {};
      var it = Object.assign({ name: name, qty: e.数量 || e.qty || 1, rarity: e.品阶 || e.rarity || "普通", type: e.type || "杂项", icon: e.icon || "i-branch" }, e);
      /* slot 归一：优先 e.slot，其次中文「装备位」；「无」统一为空串（= 不可装备） */
      if (!it.slot) {
        var ns = normalizeEquipSlot(e.装备位 || "");
        it.slot = ns === "无" ? "" : ns;
      }
      return it;
    });
  }
  function findInvItem(name) {
    if (!name) return null;
    var inv = D.HERO_PC.inventory || {};
    if (inv[name]) {
      var it = Object.assign({ name: name, qty: inv[name].数量 || inv[name].qty || 1, rarity: inv[name].品阶 || "普通", type: inv[name].type || "杂项", icon: inv[name].icon || "i-branch" }, inv[name]);
      if (!it.slot) {
        var ns2 = normalizeEquipSlot(inv[name].装备位 || "");
        it.slot = ns2 === "无" ? "" : ns2;
      }
      return it;
    }
    return D.ITEMS.filter(function (x) { return x.name === name; })[0] || null;
  }
  /* 装备目录（只读）：照搬原版按职业 + 解锁等级列出 1-20 级装备 */
  function renderEquipCatalog() {
    var box = $("#inv-catalog");
    if (!box) return;
    var job = D.HERO_PC.clsCustom || D.HERO_PC.cls || "";
    var lvl = D.HERO_PC.totalLevel || 1;
    var group = classGroupOf(job);
    var avail = [];
    Object.keys(D.EQUIP_DB).forEach(function (cat) {
      (D.EQUIP_DB[cat] || []).forEach(function (it) {
        if (it.job) { if (it.job === job && it.lvl <= lvl) avail.push(it); return; }
        if (it.lvl > lvl) return;
        if (it.group === "universal" || it.group === group) avail.push(it);
      });
    });
    var body = avail.length
      ? '<div class="cat-grid">' + avail.map(function (it) {
          var e = equipToInventoryEntry(it, 1); e.name = it.name; e._catalog = true;
          var rc = D.RARITY[it.rank] || "#9aa4b2";
          return '<button class="cat-card" data-cat="' + it.id + '" type="button" style="--rc:' + rc + '">' +
            '<span class="cat-name">' + esc(it.name) + "</span>" +
            '<span class="cat-meta">' + esc(it.rank || "普通") + " · Lv." + it.lvl + " · " + it.cost + " 点</span>" +
            "</button>";
        }).join("") + "</div>"
      : '<p class="hint">当前职业在 Lv.' + lvl + " 尚无目录装备。</p>";
    box.innerHTML = '<details class="inv-cat" id="inv-catalog-details"' + '><summary>📖 装备目录 · ' + esc(job || "无职业") + " Lv." + lvl +
      ' · 可用 <b class="goldtx">' + avail.length + "</b> 件<span class=\"hint\">（创建器「行囊 · 装备点数」里购置）</span></summary>" + body + "</details>";
    var byId = {};
    avail.forEach(function (it) { byId[it.id] = it; });
    $$("#inv-catalog .cat-card").forEach(function (c) {
      c.addEventListener("click", function () {
        var it = byId[c.getAttribute("data-cat")];
        if (it) { var e = equipToInventoryEntry(it, 1); e.name = it.name; e._catalog = true; showItem(e); }
      });
    });
  }
  function renderInventory() {
    var p = D.HERO_PC;
    $("#inv-equip").innerHTML =
      '<div class="panel-head"><h2 class="panel-title">' + icon("i-shield") + "装备栏</h2></div>" +
      D.EQUIP_SLOTS.map(function (slot) {
        /* 只展示明确穿戴的装备，渲染时不改变槽位。 */
      var name = p.equipped && p.equipped[slot];
        var eq = name ? findInvItem(name) : null;
        return '<div class="equip-slot' + (eq ? " is-on" : "") + '"><span class="equip-ico">' + icon(eq ? eq.icon : "i-plus") + "</span>" +
          '<div class="equip-main"><div class="equip-lbl">' + slot + '</div><div class="equip-name">' + (eq ? esc(eq.name) : "空") + "</div></div>" +
          (eq && eq.rarity ? '<span class="equip-rar">' + eq.rarity + "</span>" : "") + "</div>";
      }).join("") +
      '<div class="divider"></div>' +
      '<div class="inv-money">' +
      '<span><i>金盾</i><b>' + fmt(p.money.gold) + "</b></span>" +
      '<span><i>银盾</i><b>' + fmt(p.money.silver) + "</b></span>" +
      '<span><i>铜盾</i><b>' + fmt(p.money.copper) + "</b></span>" +
      "</div>" +
      '<p class="hint">换算：1 金盾 = 10 银盾 = 1000 铜盾。以上按红狮商会联合定价表。</p>';

    $("#inv-filters").innerHTML = INV_FILTERS.map(function (f) {
      return '<button class="ptab' + (S.invFilter === f ? " is-active" : "") + '" data-filter="' + f + '" type="button">' + f + "</button>";
    }).join("");
    $$("#inv-filters .ptab").forEach(function (b) {
      b.addEventListener("click", function () { S.invFilter = b.getAttribute("data-filter"); renderInventory(); });
    });

    var all = inventoryEntries();
    var list = all.filter(function (i) { return S.invFilter === "全部" || i.type === S.invFilter; });
    if (S.invSortByRarity) list = list.slice().sort(function (a, b) { return RAR_ORDER[b.rarity] - RAR_ORDER[a.rarity]; });
    var grid = $("#item-grid");
    if (!all.length) {
      grid.innerHTML = '<div class="inv-empty"><span class="inv-empty-ico">' + icon("i-bag") + '</span><p class="inv-empty-title">行囊空空如也</p>' +
        '<p class="hint">创建器第 ⑩ 步「行囊 · 装备点数」里按职业目录购置，或填写自定义 / 传奇装备；旅途中获得的战利品也会落在这里。</p>' +
        '<div class="inv-empty-actions">' +
        '<button class="btn btn-gold btn-sm" id="inv-empty-create" type="button">前往创建器选购</button>' +
        '<button class="btn btn-ghost btn-sm" id="inv-empty-catalog" type="button">浏览装备目录</button>' +
        "</div></div>";
      var goCreate = $("#inv-empty-create");
      if (goCreate) goCreate.addEventListener("click", function () {
        openHall();
        setTimeout(function () {
          var secs = document.querySelectorAll("#hall-body section");
          if (secs[9]) secs[9].scrollIntoView({ block: "start" });
        }, 120);
      });
      var goCat = $("#inv-empty-catalog");
      if (goCat) goCat.addEventListener("click", function () {
        var d = document.getElementById("inv-catalog-details");
        if (d) { d.open = true; d.scrollIntoView({ block: "start", behavior: "smooth" }); }
      });
    } else if (!list.length) {
      grid.innerHTML = '<p class="hint">「' + esc(S.invFilter) + "」分类下暂无物品。</p>";
    } else {
      grid.innerHTML = list.map(itemCardHTML).join("");
      $$(".item-card", grid).forEach(function (card, i) {
        card.addEventListener("click", function () { showItem(list[i]); });
      });
    }
    renderEquipCatalog();
  }
  async function persistEquipment() {
    var chat=ST.store.activeChat();
    if (!chat) return;
    var vars=ST.clone(chat.variables);
    var assets=vars.主角.资产与能力;
    var previous=assets.装备栏||{};
    var next={};
    Object.keys(D.HERO_PC.equipped).forEach(function(slot){
      var name=D.HERO_PC.equipped[slot];
      if (!name) return;
      var item=(assets.物品栏||{})[name]||{};
      next[slot]=previous[slot] && previous[slot].物品名===name ? previous[slot]
        : Object.assign({},item,{物品名:name});
    });
    assets.装备栏=next;
    try { await ST.store.setChatVariables(vars); saveSnapshot(); return true; }
    catch(e) {
      if (ST.store.activeChat()===chat) applyGameVariables(chat.variables);
      ST.store.showToast("装备保存失败，请重试","danger");
    }
  }
  function showItem(it) {
    var c = D.RARITY[it.rarity] || "#d9b45a";
    var stats = it.stats ? Object.keys(it.stats).map(function (k) {
      return '<div class="kv"><span class="kv-k">' + esc(k) + '</span><span class="kv-v gold">' + esc(it.stats[k]) + "</span></div>";
    }).join("") : "";
    var affixes = it.affixes ? Object.keys(it.affixes).map(function (k) {
      return '<div class="kv"><span class="kv-k">' + esc(k) + '</span><span class="kv-v arcane">' + esc(it.affixes[k]) + "</span></div>";
    }).join("") : "";
    /* 特殊机制 / 情境效果：照搬世界书物品模板的两个专属字段 */
    var mech = (it.mechanics || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    var ctxItems = (it.context || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    var meta = [];
    if (it.category) meta.push(it.category);
    if (it.source) meta.push(it.source);
    if (it.price) meta.push(it.price);
    if (it.weight) meta.push("重量 " + it.weight);
    var isEquipped = it.slot && D.HERO_PC.equipped && D.HERO_PC.equipped[it.slot] === it.name;
    openModal({
      eyebrow: "物品 · " + it.type + (it.category ? " · " + it.category : ""),
      title: it.name,
      body: '<div class="item-card" style="--rc:' + c + ';cursor:default"><div class="top">' +
        '<span class="item-ico">' + icon(it.icon) + '</span><span class="item-qty">×' + it.qty + "</span></div>" +
        '<div class="item-meta" style="margin-top:12px"><span class="rar-tag">' + it.rarity + '</span><span class="sup">' + it.type + (it.slot ? " · 装备位 " + it.slot : " · 无装备位") + "</span></div></div>" +
        (meta.length ? '<p class="hint" style="margin-top:10px">' + esc(meta.join(" · ")) + "</p>" : "") +
        '<div style="margin-top:16px">' +
        (it.slot ? '<div class="kv"><span class="kv-k">装备位</span><span class="kv-v">' + it.slot + (isEquipped ? '（已装备）' : "") + "</span></div>" : "") +
        (stats ? '<div class="panel-title" style="font-size:13px;margin:10px 0 4px">基础属性</div>' + stats : "") +
        (affixes ? '<div class="divider"></div><div class="panel-title" style="font-size:13px">词条</div>' + affixes : "") +
        (mech ? '<div class="divider"></div><div class="panel-title" style="font-size:13px">特殊机制</div><ul class="item-list">' + mech + "</ul>" : "") +
        (ctxItems ? '<div class="divider"></div><div class="panel-title" style="font-size:13px">情境效果</div><ul class="item-list">' + ctxItems + "</ul>" : "") +
        "</div>" +
        '<p style="margin-top:14px">' + esc(it.desc) + "</p>",
      footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>' +
        (it._catalog ? "" :
          (it.slot && isEquipped
            ? '<button class="btn btn-ember" id="item-unequip" type="button">卸下</button>'
            : '<button class="btn btn-gold" id="item-use" type="button">' + (it.slot ? "装备" : "写入行动") + "</button>")),
      onMount: function (root) {
        var un = $("#item-unequip", root);
        if (un) un.addEventListener("click", async function () {
          if (ST.store.state.isSending) return ST.store.showToast("请在本回合完成后更换装备","warn");
          if (D.HERO_PC.equipped) delete D.HERO_PC.equipped[it.slot];
          this.disabled=true;
          if (!await persistEquipment()) { this.disabled=false; return; }
          closeModal();
          renderInventory(); renderCharacter();
          toast({ type: "success", title: "已卸下", msg: it.name + " ← " + it.slot });
        });
        var btn = $("#item-use", root);
        if (btn && it.slot && !isEquipped) btn.addEventListener("click", async function () {
          if (ST.store.state.isSending) return ST.store.showToast("请在本回合完成后更换装备","warn");
          D.HERO_PC.equipped = D.HERO_PC.equipped || {};
          D.HERO_PC.equipped[it.slot] = it.name;
          this.disabled=true;
          if (!await persistEquipment()) { this.disabled=false; return; }
          closeModal();
          renderInventory(); renderCharacter();
          toast({ type: "success", title: "已装备", msg: it.name + " → " + it.slot });
        });
        else if (btn) btn.addEventListener("click", function () {
          closeModal();
          switchView("tavern");
          var input=$("#tv-input");
          if (input) {
            input.value+=(input.value.trim()?"，":"")+"使用「"+it.name+"」";
            input.focus();
          }
          toast({ type:"info",title:"已加入行动",msg:"发送后由本回合结算物品效果。" });
        });
      }
    });
  }

  /* ---------------- 技艺 ---------------- */
  /* 职业名 → 技艺体系（世界书 [200] 技能树按体系归类；「无职业」无树） */
  var CLS_TREE = {
    战士: "战士", 骑士: "战士", 猎人: "战士", 斥候: "战士", 狂战士: "战士",
    元素法师: "元素法师", 符文师: "元素法师", 塑能师: "元素法师", 死灵法师: "元素法师",
    召唤师: "元素法师", 圣光法师: "元素法师", 药剂师: "元素法师", 魔导技师: "元素法师",
    神官: "神官", 圣殿骑士: "神官",
    魔剑士: "魔剑士"
  };
  /* 技艺名归一化比对（去括号注记与 · 后缀，用于判断技能树节点是否已习得） */
  function skillCore(s) { return String(s || "").replace(/（[^）]*）/g, "").split(/[·\s]/)[0]; }
  function renderSkills() {
    var p = D.HERO_PC;
    var started = !!S.started;
    /* 已习得 = p.skills ∪ 创建器点选的 starterSkills（旧存档只有后者） */
    var _ownedMap = {};
    Object.keys(p.skills || {}).forEach(function (k) { _ownedMap[k] = p.skills[k] || {}; });
    (p.starterSkills || []).forEach(function (sk) {
      if (sk && sk.名称 && !_ownedMap[sk.名称]) _ownedMap[sk.名称] = { 等级: sk.等级 || 1, 描述: sk.说明 || "" };
    });
    var owned = Object.keys(_ownedMap);
    $("#points-value").textContent = started ? (jobSpPool().get()) : "—";

    /* 技能树只跟随玩家职业：未选职业不展示任何树，也绝不预置「已习得」 */
    var treeName = CLS_TREE[p.cls] || "";
    var prof = treeName ? D.PROFESSIONS[treeName] : null;
    S.prof = treeName;

    var _clsOfTree = D.HALL.classes.filter(function (c) { return c.name === treeName; })[0];
    var _treeBadge = _clsOfTree
      ? '<img class="ptab-badge" src="assets/badges/' + _clsOfTree.id + '.png" alt="" onerror="this.remove();">'
      : "";
    $("#prof-tabs").innerHTML = prof
      ? '<button class="ptab is-active" data-prof="' + esc(treeName) + '" type="button">' +
        (_treeBadge || icon("i-wand")) + esc(treeName) + '<span class="cnt">' + esc(prof.tree) + "</span></button>"
      : "";

    if (!prof) {
      $("#skill-tree").innerHTML = '<div class="panel" style="margin-bottom:0"><div class="panel-head" style="margin-bottom:0">' +
        '<h2 class="panel-title">' + icon("i-branch") + "技能树</h2></div>" +
        '<p class="hint" style="margin:0">' + (started
          ? "当前为「无职业」白板开局 —— 晋职后此处按世界书 [200] 显示对应职业技能树。"
          : "尚未创建角色 —— 在创建大厅选定职业后，此处按世界书 [200] 显示该职业技能树。") + "</p></div>";
    } else {
      var head = '<div class="panel" style="margin-bottom:0"><div class="panel-head" style="margin-bottom:0">' +
        '<h2 class="panel-title">' + icon("i-branch") + esc(treeName) + "</h2>" +
        '<span class="sup">' + esc(prof.tree) + " · 资源 " + esc(prof.res) + " · 关键属性 " + esc(prof.key) + " · HP骰 " + esc(prof.dice) + "</span></div></div>";
      var tiers = prof.tiers.map(function (t) {
        var nodes = t.nodes.map(function (n, i) {
          var isOwned = owned.some(function (nm) { return skillCore(nm) === skillCore(n.name); });
          var cls = "skill-node" + (isOwned ? " is-owned" : "");
          return '<div class="' + cls + '" data-node="' + t.level + "-" + i + '" role="button" tabindex="0">' +
            '<span class="skill-cost">' + n.cost + "</span>" +
            '<div class="skill-node-main"><div class="skill-node-name">' + esc(n.name) + (isOwned ? " " + icon("i-check") : "") + "</div>" +
            '<div class="skill-node-desc">' + (n.up ? '<span class="skill-up">' + esc(n.up) + "</span>" : "") + esc(n.desc) + "</div></div></div>";
        }).join("");
        return '<div class="skill-tier"><div class="skill-tier-label">' + icon("i-chev-r") + esc(t.level) + " · " + esc(t.label) +
          "</div><div class=\"skill-nodes\">" + nodes + "</div></div>";
      }).join("");
      $("#skill-tree").innerHTML = head + tiers;

      $$("#skill-tree .skill-node").forEach(function (node) {
        node.addEventListener("click", function () {
          var key = node.getAttribute("data-node").split("-");
          var t = prof.tiers.filter(function (x) { return x.level === key[0]; })[0];
          var n = t.nodes[+key[1]];
          var isOwned = owned.some(function (nm) { return skillCore(nm) === skillCore(n.name); });
          showSkill(prof, t, n, isOwned);
        });
      });
    }

    /* 已习得：只来自主角实际技艺（创建器填写 / 引擎输出），没有就是空态 */
    $("#skill-owned-list").innerHTML = owned.length
      ? owned.map(function (sn) {
          var sd = _ownedMap[sn] || {};
          return "<li>" + icon("i-check") + '<div class="li-main"><div>' + esc(sn) + " Lv." + (sd.等级 || 1) +
            '</div><div class="li-sub">' + esc(sd.描述 || "—") + "</div></div>" +
            '<button class="btn btn-ghost btn-sm" data-skill-edit="' + esc(sn) + '" type="button">编辑</button>' +
            '<button class="btn btn-ghost btn-sm" data-skill-del="' + esc(sn) + '" type="button">删除</button></li>';
        }).join("")
      : '<li class="li-empty">' + icon("i-info") + '<div class="li-main"><div>尚未习得任何技艺</div>' +
        '<div class="li-sub">点右侧「新增技艺」自己写一条，或在左侧技能树用「可用技能点」习得</div></div></li>';

    /* 手动编辑：写进变量树 /主角/资产与能力/角色技能（与引擎、创建器同一数据源） */
    var skillEditBtn = $("#skill-add");
    if (skillEditBtn) skillEditBtn.onclick = function () { openSkillEdit("", ""); };
    $$("#skill-owned-list [data-skill-edit]").forEach(function (b) {
      b.addEventListener("click", function () { openSkillEdit(b.getAttribute("data-skill-edit"), ""); });
    });
    $$("#skill-owned-list [data-skill-del]").forEach(function (b) {
      b.addEventListener("click", function () { deleteSkill(b.getAttribute("data-skill-del")); });
    });

    /* 奥义 / 权能：无数据即空态（绝不预置「可发动」） */
    var artRows = [];
    var arts = p.ults || null;
    if (arts && typeof arts === "object" && Object.keys(arts).length) {
      Object.keys(arts).forEach(function (k) {
        artRows.push("<li>" + icon("i-crown") + '<div class="li-main"><div>' + esc(k) + '</div><div class="li-sub">' + esc(arts[k] || "—") + "</div></div>" +
          '<span class="pill arcane">可用</span></li>');
      });
    } else {
      var boundUlt = pickUlt();
      if (boundUlt) {
        artRows.push("<li>" + icon("i-crown") + '<div class="li-main"><div>' + esc(boundUlt.name) +
          '</div><div class="li-sub">' + (boundUlt.holder ? "来自 " + esc(boundUlt.holder) + " · " : "") + esc(boundUlt.school || "") + "系" +
          (boundUlt.sp ? " · SP " + boundUlt.sp : "") + (boundUlt.mp ? " · MP " + boundUlt.mp : "") + "</div></div>" +
          '<span class="pill arcane">可发动</span></li>');
      } else {
        artRows.push('<li class="li-empty">' + icon("i-crown") + '<div class="li-main"><div>奥义</div>' +
          '<div class="li-sub">尚未领悟 —— 达成条件后由叙事引擎解锁</div></div><span class="pill off">未解锁</span></li>');
      }
    }
    artRows.push("<li" + (p.authority ? "" : ' class="li-empty"') + ">" + icon("i-crown") + '<div class="li-main"><div>权能' +
      (p.authority ? " · " + esc(p.authority) : "") + '</div><div class="li-sub">' +
      (p.authority ? "本源意志已加护" : "尚未领悟（需传说级战力或本源意志加护）") + "</div></div>" +
      '<span class="pill ' + (p.authority ? "arcane" : "off") + '">' + (p.authority ? "已解锁" : "未解锁") + "</span></li>");
    $("#skill-arts-list").innerHTML = artRows.join("");
  }
  /* ---------------- 技艺手动编辑（玩家自己改技能，不必等 Agent） ---------------- */
  function skillVarsChat() {
    var st = window.TAVERN && window.TAVERN.store;
    var chat = null;
    try { chat = st && st.activeChat ? st.activeChat() : null; } catch (e) { chat = null; }
    return chat;
  }
  function commitSkillVars(chat, next) {
    var st = window.TAVERN && window.TAVERN.store;
    if (!st || !chat) return Promise.resolve();
    return Promise.resolve(st.setChatVariables(next)).then(function () { applyGameVariables(next); });
  }
  function openSkillEdit(name, _unused) {
    var chat = skillVarsChat();
    if (!chat) { toast({ type: "warn", title: "尚未开局", msg: "技能改写在开局后才有存档可写。" }); return; }
    var vars = chat.variables || {};
    var ac = (vars.主角 || {}).资产与能力 || {};
    var map = ac.角色技能 || {};
    var cur = map[name] || {};
    openModal({
      eyebrow: name ? "技艺 · 编辑" : "技艺 · 新增",
      title: name ? "修改「" + name + "」" : "写一条新技艺",
      body:
        '<label class="tv-field"><span>名称</span><input id="sk-name" type="text" value="' + esc(name) + '" ' + (name ? 'readonly style="opacity:.6"' : "") + " /></label>" +
        '<label class="tv-field"><span>等级</span><input id="sk-lv" type="number" min="1" max="5" value="' + (Number(cur.等级) || 1) + '" /></label>' +
        '<label class="tv-field tv-field-col"><span>说明（写清类型/消耗/效果，界面会自动识别「被动/主动」「MP1」这类标签）</span>' +
        '<textarea id="sk-desc" rows="4">' + esc(cur.说明 || cur.描述 || "") + "</textarea></label>" +
        '<p class="hint">直接写进变量树，和引擎习得的是同一张表；不扣技能点（手动改属于玩家自己的权限）。</p>',
      footer: '<button class="btn btn-ghost" data-close="1" type="button">取消</button>' +
        '<button class="btn btn-gold" id="sk-save" type="button">保存</button>',
      onMount: function () {
        document.getElementById("sk-save").addEventListener("click", function () {
          var nm = (document.getElementById("sk-name").value || "").trim();
          if (!nm) { toast({ type: "warn", title: "名称不能为空" }); return; }
          var lv = Math.max(1, Math.min(5, Number(document.getElementById("sk-lv").value) || 1));
          var desc = String(document.getElementById("sk-desc").value || "").trim();
          var next = JSON.parse(JSON.stringify(vars));
          next.主角 = next.主角 || {};
          next.主角.资产与能力 = next.主角.资产与能力 || {};
          next.主角.资产与能力.角色技能 = Object.assign({}, next.主角.资产与能力.角色技能 || {});
          next.主角.资产与能力.角色技能[nm] = { 等级: lv, 说明: desc, 描述: desc, 来源: "玩家手动" };
          /* 重新加回来的名字要摘掉墓碑，否则永远显示不出来 */
          if (next.主角.资产与能力._删除技艺) delete next.主角.资产与能力._删除技艺[nm];
          commitSkillVars(chat, next).then(function () {
            closeModal();
            renderSkills(); renderCharacter();
            toast({ type: "success", title: name ? "已修改技艺" : "已新增技艺", msg: nm + " Lv." + lv });
          });
        });
      }
    });
  }
  function deleteSkill(name) {
    var chat = skillVarsChat();
    if (!chat || !name) return;
    confirmBox({ title: "删除技艺", msg: "「" + name + "」会从角色技能表里移除。要删吗？", ok: "删除", danger: true, onOk: function () {
      var vars = chat.variables || {};
      var next = JSON.parse(JSON.stringify(vars));
      next.主角 = next.主角 || {};
      next.主角.资产与能力 = next.主角.资产与能力 || {};
      var ac = next.主角.资产与能力;
      /* 三处一起删，少一处都会「删了又回来」：
         ① 变量里的角色技能  ② 墓碑表（挡住创建器点选的那些）
         ③ 内存里的 p.skills（否则本回合界面不会变） */
      if (ac.角色技能) delete ac.角色技能[name];
      ac._删除技艺 = ac._删除技艺 || {};
      ac._删除技艺[name] = 1;
      if (D.HERO_PC.skills) delete D.HERO_PC.skills[name];
      commitSkillVars(chat, next).then(function () {
        renderSkills(); renderCharacter();
        toast({ type: "info", title: "已删除", msg: name });
      });
    } });
  }

  function showSkill(prof, tier, n, isOwned) {
    openModal({
      eyebrow: prof.tree + " · " + tier.level,
      title: n.name,
      body: '<div class="kv"><span class="kv-k">消耗技能点</span><span class="kv-v gold">' + n.cost + "</span></div>" +
        (n.up ? '<div class="kv"><span class="kv-k">施术消耗</span><span class="kv-v gold">' + esc(n.up) + "</span></div>" : "") +
        '<div class="kv"><span class="kv-k">状态</span><span class="kv-v">' + (isOwned ? "已习得" : "未习得") + "</span></div>" +
        '<p style="margin-top:14px">' + esc(n.desc) + "</p>",
      footer: isOwned
        ? '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>'
        : '<button class="btn btn-ghost" data-close="1" type="button">关闭</button><button class="btn btn-gold" id="skill-learn" type="button">消耗 ' + n.cost + " 点习得</button>",
      onMount: function (root) {
        var b = $("#skill-learn", root);
        if (!b) return;
        b.addEventListener("click", function () {
          var pool = jobSpPool();
          if (pool.get() < n.cost) {
            toast({ type: "warn", title: "技能点不足", msg: "需要 " + n.cost + " 点，当前职业技能点仅有 " + pool.get() + " 点。" });
            return;
          }
          if (!pool.sub(n.cost)) return;
          /* 习得写入主角实际技艺表（与创建器 / 引擎同一数据源）；变量树由 syncHeroToVars 同步 */
          D.HERO_PC.skills = D.HERO_PC.skills || {};
          D.HERO_PC.skills[n.name] = { 等级: 1, 描述: n.desc };
          closeModal();
          renderSkills();
          renderCharacter();
          toast({ type: "success", title: "习得成功", msg: n.name + "（剩余职业技能点 " + pool.get() + " 点）" });
        });
      }
    });
  }

  /* ---------------- 英灵 ---------------- */
  function heroOf(name) {
    var h = D.HEROES.filter(function (x) { return x.name === name; })[0];
    return h || null;
  }
  /* 终焉纪元门控：未开启时，纪元专属英灵整体隐藏 */
  function visibleHeroes() {
    return D.HEROES.filter(function (h) { return !h.ifend || S.dlc.ifend; });
  }
  /* 四传奇在终焉纪元（IF 线）里命格已觉醒：改用觉醒立绘；其余英灵始终是残响形态 */
  function heroArtOf(h) {
    return (S.dlc.ifend && h.awaken) ? h.awaken : h.img;
  }
  function heroAwakened(h) {
    return !!(S.dlc.ifend && h.awaken);
  }
  function renderHeroes() {
    var heroes = visibleHeroes();
    var eyebrow = $("#heroes-eyebrow");
    if (eyebrow) eyebrow.textContent = "英灵图鉴 · " + heroes.length + " 柱残响" + (S.dlc.ifend ? "" : "（纪元英灵未觉醒）");
    var grid = $("#hero-grid");
    grid.innerHTML = heroes.map(function (h, i) {
      var img = heroArtOf(h);
      var art = '<div class="hero-art' + (img ? " has-img" : "") + (heroAwakened(h) ? " is-awakened" : "") + '" style="--hc1:' + h.c1 + ";--hc2:" + h.c2 + '">' +
        (img ? '<img class="hero-portrait" src="' + img + '" alt="' + esc(h.name) + '" loading="lazy" onerror="this.parentNode.classList.remove(\'has-img\');this.remove();">' : "") +
        '<span class="hero-badge">' + esc(h.epithet) + '</span>' +
        (heroAwakened(h) ? '<span class="hero-awake">' + icon("i-spark") + "命格觉醒</span>" : "") +
        '<span class="hero-bond-chip">契约 ' + h.bond + '</span>' +
        '<span class="hero-monogram">' + esc(h.sig) + "</span></div>";
      return '<article class="hero-card" id="hero-' + h.id + '">' + art +
        '<div class="hero-body"><div class="hero-name">' + esc(h.name) + '</div>' +
        '<div class="hero-title">' + esc(h.title) + " · " + esc(h.role) + "</div>" +
        '<div class="hero-bond-row"><div class="hero-bond-bar"><span class="hero-bond-fill" style="width:' + h.bond + '%"></span></div>' +
        '<div class="hero-bond-lbl"><span>残响之力 ' + h.resonance + '</span><span>' + esc(h.state) + "</span></div></div></div></article>";
    }).join("");
    $$(".hero-card", grid).forEach(function (card, i) {
      card.addEventListener("click", function () { showHero(heroes[i]); });
    });
  }
  function showHero(h) {
    openModal({
      wide: true,
      eyebrow: h.epithet,
      title: h.name + " · " + h.title,
      body: '<div class="modal-hero-art' + (heroArtOf(h) ? " has-img" : "") + (heroAwakened(h) ? " is-awakened" : "") + '" style="--hc1:' + h.c1 + ";--hc2:" + h.c2 + '">' +
        (heroArtOf(h) ? '<img class="hero-portrait" src="' + heroArtOf(h) + '" alt="' + esc(h.name) + '" onerror="this.parentNode.classList.remove(\'has-img\');this.remove();">' : "") +
        '<span class="hero-monogram" style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%)">' + esc(h.sig) + "</span></div>" +
        '<div class="modal-stats">' +
        '<div class="kv"><span class="kv-k">残响之力</span><span class="kv-v gold">' + h.resonance + "</span></div>" +
        '<div class="kv"><span class="kv-k">契约度</span><span class="kv-v gold">' + h.bond + "</span></div>" +
        '<div class="kv"><span class="kv-k">状态</span><span class="kv-v">' + esc(h.state) + "</span></div>" +
        (heroAwakened(h) ? '<div class="kv"><span class="kv-k">形态</span><span class="kv-v gold">命格觉醒 · 全盛相</span></div>' : "") +
        '<div class="kv"><span class="kv-k">定位</span><span class="kv-v">' + esc(h.role) + "</span></div>" +
        "</div>" +
        '<p style="margin-top:16px">' + esc(h.desc) + "</p>" +
        '<div class="divider"></div><div class="panel-title" style="font-size:13px">' + icon("i-wand") + "残响技艺</div>" +
        '<div class="status-tags" style="margin-top:10px">' + h.skills.map(function (s) { return '<span class="pill arcane">' + esc(s) + "</span>"; }).join("") + "</div>",
      footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>' +
        '<button class="btn btn-gold" id="hero-resonate" type="button">尝试残响共鸣</button>',
      onMount: function (root) {
        $("#hero-resonate", root).addEventListener("click", function () {
          closeModal();
          if (h.bond >= 60) {
            h.resonance += 6; h.bond = Math.min(100, h.bond + 4);
            toast({ type: "arcane", title: "共鸣成功", msg: h.name + " 的残响之力 +6，契约度提升。" });
          } else {
            toast({ type: "warn", title: "共鸣未成", msg: "契约度需达到 60，当前 " + h.bond + "。" });
          }
          renderHeroes(); renderHud();
        });
      }
    });
  }

  /* ---------------- 信仰 ---------------- */
  var GOD_FILTERS = ["全部", "光明与秩序", "自然与元素", "战争与狩猎", "知识与隐秘", "亚人与荒野", "弱小诸神"];
  function godCategory(g) {
    var d = g.domain;
    if (/光|秩序|月|夜|星辰|森林/.test(d)) return "光明与秩序";
    if (/大地|海洋|冰|龙|丰饶/.test(d)) return "自然与元素";
    if (/战争|胜利|太阳|狩猎/.test(d)) return "战争与狩猎";
    if (/魔法|知识|秘密|机械|隐秘/.test(d)) return "知识与隐秘";
    if (/兽群|荒野|锻造|熔炉/.test(d)) return "亚人与荒野";
    if (g.pool <= 25) return "弱小诸神";
    return "自然与元素";
  }
  /* ---------- 信仰：一切以变量为准，没有信仰就什么都不显示（不留任何预设） ----------
     源码「神明/信仰神术控制器」的匹配规则照搬：完全相等 → 互相包含 → 「·」前缀相等优先。
     normalizeGodKey 去掉 · 两侧空格，因为 D.GODS 写「圣光神 · 索利昂」、术式库写「圣光神·索利昂」。 */
  function normalizeGodKey(s) {
    return String(s == null ? "" : s).replace(/\s*·\s*/g, "·").replace(/^【|】$/g, "").trim();
  }
  function hasFaith() {
    var f = String(D.HERO_PC.faith || "").trim();
    return !!f && !/^(无|无信仰|不信|none|null|空)$/i.test(f);
  }
  /** 玩家所奉神明：先命中神明名录，否则用术式库里的神名兜底（弱神只有术式没有名片） */
  function faithGodOf(faith) {
    var f = normalizeGodKey(faith);
    if (!f) return null;
    var list = D.GODS.map(function (g) { return { key: normalizeGodKey(g.name), god: g }; });
    var hit = list.filter(function (x) { return x.key === f; })[0];
    if (!hit) {
      var hits = list.filter(function (x) { return x.key.indexOf(f) >= 0 || f.indexOf(x.key) >= 0; });
      hit = hits.filter(function (x) { return x.key.split("·")[0] === f.split("·")[0]; })[0] || hits[0];
    }
    if (hit) return hit.god;
    var libKey = faithLibKey(f);
    if (libKey) return { id: "", name: libKey, domain: "术式库在册", pool: 0, followers: "", c: "#8aa2ff", desc: "该神仅在术式库在册，神明速览暂无独立条目。" };
    return { id: "", name: f, domain: "", pool: 0, followers: "", c: "#8aa2ff", desc: "" };
  }
  /** 术式库键：与神明同规则匹配 D.divineSpells 的键 */
  function faithLibKey(faith) {
    var f = normalizeGodKey(faith);
    var lib = D.divineSpells || {};
    var keys = Object.keys(lib).map(normalizeGodKey);
    var hit = keys.filter(function (k) { return k === f; })[0];
    if (hit) return hit;
    var hits = keys.filter(function (k) { return k.indexOf(f) >= 0 || f.indexOf(k) >= 0; });
    return hits.filter(function (k) { return k.split("·")[0] === f.split("·")[0]; })[0] || hits[0] || "";
  }
  function faithSpellbook(faith) {
    var key = faithLibKey(faith);
    return (key && D.divineSpells[key]) ? D.divineSpells[key] : [];
  }
  /** 当前池视图 { 当前, 最大 }：变量写了用变量；没写而上限该有 → 与 MP 上限同源 */
  function faithPoolView() {
    var p = D.HERO_PC;
    var cur = (p.faithPool && p.faithPool[0]) || 0;
    var max = (p.faithPool && p.faithPool[1]) || 0;
    if (max <= 0) {
      var divine = (window.ST && ST.isDivineClass) ? ST.isDivineClass(p.cls) : false;
      if (!divine) divine = Object.keys(p.jobInfo || {}).some(function (k) { return (window.ST && ST.isDivineClass) ? ST.isDivineClass(k) : false; });
      if (divine) max = (p.vitals.mp && p.vitals.mp[1]) || 0;
    }
    if (cur > max) cur = max;
    return { 当前: cur, 最大: max };
  }
  function faithCostOf(level) {
    return (window.ST && ST.faithCost) ? ST.faithCost(level) : [4, 8, 14, 22, 34, 50][Math.max(1, Math.min(6, Number(level) || 1)) - 1];
  }

  /* 休息状态（只读）：短休 / 长休 / 祈祷 都发生在剧情里，面板不再提供免费恢复按钮。
     次数由 rules-engine 的 settleRest 结算，这里只是把「今天还剩几次」摆出来。 */
  function restStateHTML() {
    var chat = null;
    try { chat = window.TAVERN && TAVERN.store && TAVERN.store.activeChat ? TAVERN.store.activeChat() : null; } catch (e) { chat = null; }
    var w = (chat && chat.variables && chat.variables.世界) || {};
    var r = w.恢复 || {};
    var cap = (window.ST && ST.restCap) ? ST.restCap((chat && chat.variables && chat.variables.主角) || {}) : { short: 2, pray: 1, long: 1 };
    var used = {
      short: Math.max(0, Number(r.短休次数) || 0),
      pray: Math.max(0, Number(r.祈祷次数) || 0),
      long: Math.max(0, Number(r.长休次数) || 0)
    };
    function chip(label, u, c) {
      var full = u >= c;
      return '<span class="rest-chip' + (full ? " is-out" : "") + '">' + label + " <b>" + u + "/" + c + "</b></span>";
    }
    return '<div class="rest-state">' +
      '<div class="rest-row">' + chip("短休", used.short, cap.short) + chip("祈祷", used.pray, cap.pray) + chip("长休", used.long, cap.long) + "</div>" +
      '<p class="rest-hint">休息在剧情中进行，过夜自动长休。</p></div>';
  }

  function renderDivine() {
    if (!$("#divine-top")) return;
    var p = D.HERO_PC;
    var faithful = hasFaith();
    var god = faithful ? faithGodOf(p.faith) : null;
    var pool = faithPoolView();
    var pct = pool.最大 > 0 ? Math.round((pool.当前 / pool.最大) * 100) : 0;
    var divines = p.divines || {};
    var divineNames = Object.keys(divines);
    var book = faithful ? faithSpellbook(p.faith) : [];

    /* ① 所奉神明 —— 只放「你是谁的信徒」，池与施法归到神术栏 */
    var topHtml = "";
    if (faithful) {
      topHtml =
        '<div class="panel divine-mine"><div class="panel-head"><h2 class="panel-title">' + icon("i-sun") + "所奉神明</h2>" +
        '<span class="pill gold">' + esc(p.faith) + "</span></div>" +
        (god && god.id ? '<div class="divine-god">' + godArt(god, "god-art god-art-sm") : '<div class="divine-god">') +
        '<div class="divine-god-main"><div class="god-name">' + esc((god && god.name) || p.faith) + "</div>" +
        '<div class="god-domain">' + esc((god && god.domain) || "信仰对象") + "</div>" +
        (p.faithNote ? '<div class="hint" style="margin-top:6px">' + esc(p.faithNote) + "</div>" : "") +
        "</div></div></div>";
    } else {
      topHtml =
        '<div class="panel divine-mine"><div class="panel-head"><h2 class="panel-title">' + icon("i-sun") + "所奉神明</h2></div>" +
        '<div class="empty-state"><div class="empty-title">尚未立下信仰</div>' +
        '<p class="hint">信仰来自角色本身：创建器第 ① 步填写「信仰」，或剧情中正式皈依后写入 <code>主角.基础信息.信仰</code>。' +
        "没有信仰就没有神明、没有信仰之池、也没有神术 —— 此处不预设任何东西。</p></div></div>";
    }

    /* ② 神术栏 —— 池 ↔ 术式放在一起：池是施法资源，点术式即向神祈求并扣池 */
    var spellsHtml = '<div class="panel divine-spells"><div class="panel-head"><h2 class="panel-title">' + icon("i-wand") + "神术栏" +
      '<span class="pill" style="margin-left:auto">' + divineNames.length + " 项</span></h2></div>";
    if (faithful) {
      spellsHtml +=
        '<div class="pool-strip">' +
        '<div class="pool-ring pool-ring-sm" style="--p:' + pct + '"><div class="inner"><b>' + pct + '%</b><i>信仰之池</i></div></div>' +
        '<div class="pool-info">' +
        '<div class="pool-num"><b>' + pool.当前 + "</b> / " + pool.最大 + "</div>" +
        (pool.最大 > 0
          ? ""
          : '<div class="pool-sub warn">池上限为 0：与 MP 上限同源，需神术系职业（神官 / 祭司 / 圣殿骑士 / 圣光法师）且魔力回路可用</div>') +
        "</div></div>" +
        restStateHTML();
    }
    if (!faithful) {
      spellsHtml += '<p class="hint">无信仰，故无神术。神术是向神明请求而来的力量，不属于自己的力量。</p>';
    } else if (!divineNames.length) {
      spellsHtml += '<p class="hint">尚未习得神术。' +
        (book.length ? "该神术式库在册 " + book.length + " 项，见下方神明条目。" : "") + "</p>";
    } else {
      spellsHtml += '<ul class="mini-list divine-list">' + divineNames.map(function (nm) {
        var d = divines[nm] || {};
        var lv = Number(d.等级) || 1;
        var cost = Number(d.消耗) || faithCostOf(lv);
        var canCast = pool.当前 >= cost;
        return '<li class="spell-row' + (canCast ? "" : " is-poor") + '" data-spell="' + esc(nm) + '" title="' +
          (canCast ? "点击施放：消耗信仰 " + cost : "信仰之池不足（需 " + cost + "）") + '">' +
          icon("i-wand") +
          '<div class="li-main"><div>' + esc(nm) + "</div>" +
          '<div class="li-sub">' + esc(d.描述 || "") + "</div></div>" +
          '<span class="pill lv">Lv.' + lv + "</span>" +
          '<span class="skill-cost-tag">信仰 ' + cost + "</span></li>";
      }).join("") + "</ul>";
    }
    spellsHtml += "</div>";

    /* ③ 神选 · 加护 —— 沿用真实字段，没有就写无 */
    var bl = p.blessing || {};
    var grant = p.blessingGrant || null;
    var isSel = !!(grant && grant.kind === "selection");
    var blessHtml = '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-eye") + "神选 · 加护</h2></div>" +
      '<div class="kv"><span class="kv-k">神选者</span><span class="kv-v">' +
      (isSel ? esc(grant.name) + "（" + esc(grant.god || "神") + " 神选）" : "无（每位神同时代仅一人）") + "</span></div>" +
      (isSel && grant.mark ? '<div class="kv"><span class="kv-k">神纹</span><span class="kv-v gold">' + esc(grant.mark) + "</span></div>" : "") +
      (isSel && grant.taboo ? '<div class="kv"><span class="kv-k">核心禁忌</span><span class="kv-v warn">' + esc(grant.taboo) + "</span></div>" : "") +
      '<div class="kv"><span class="kv-k">当前加护</span><span class="kv-v gold">' +
      (bl.name ? esc(bl.name) + (bl.rankName ? " · " + esc(bl.rankName) : "") : "无") + "</span></div>" +
      '<p class="hint">加护不可祈求、不可转让；神选来自神明，与传说命格互斥。</p></div>';

    $("#divine-top").innerHTML = topHtml + spellsHtml + blessHtml;
    $$("#divine-top [data-spell]").forEach(function (li) {
      li.addEventListener("click", function () { faithCast(li.getAttribute("data-spell")); });
    });

    $("#god-filters").innerHTML = GOD_FILTERS.map(function (f) {
      var cnt = f === "全部" ? D.GODS.length : D.GODS.filter(function (g) { return godCategory(g) === f; }).length;
      return '<button class="ptab' + (S.codexTab === f ? "" : "") + '" data-godf="' + f + '" type="button">' + f + '<span class="cnt">' + cnt + "</span></button>";
    }).join("");
    // 复用一个状态字段
    if (!S.godFilter) S.godFilter = "全部";
    $$("#god-filters .ptab").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-godf") === S.godFilter);
      b.addEventListener("click", function () { S.godFilter = b.getAttribute("data-godf"); renderDivine(); });
    });

    var gods = D.GODS.filter(function (g) { return S.godFilter === "全部" || godCategory(g) === S.godFilter; });
    $("#god-grid").innerHTML = gods.map(function (g, i) {
      var mine = faithful && normalizeGodKey(g.name) === normalizeGodKey(p.faith);
      return '<article class="god-card' + (mine ? " is-mine" : "") + '" id="god-' + i + '" style="--gc:' + g.c + '">' +
        godArt(g) +
        '<div class="god-head"><span class="god-sigil">' + icon("i-sun") + "</span>" +
        '<div><div class="god-name">' + esc(g.name) + '</div><div class="god-domain">' + esc(g.domain) + "</div></div></div>" +
        '<div class="god-desc">' + esc(g.desc) + "</div>" +
        '<div class="god-foot"><span class="sup">信仰之池</span><span class="mini-list" style="flex:1;margin:0 10px"><li style="border:0;padding:0"><span class="bond-track" style="display:block"><i style="width:' + g.pool + '%"></i></span></li></span><span class="goldtx" style="font-family:var(--font-display)">' + g.pool + "</span></div></article>";
    }).join("");
    $$("#god-grid .god-card").forEach(function (card, i) {
      card.addEventListener("click", function () { showGod(gods[i]); });
    });
  }

  /* 变量树落库 + 回灌：信仰之池的三种恢复与施法共用同一条写回路径 */
  function commitFaithVars(vars) {
    var STx = window.ST, st = STx && STx.store;
    var chat = null;
    try { chat = st && st.activeChat ? st.activeChat() : null; } catch (e) { chat = null; }
    if (!chat) return null;
    try {
      if (STx.saveChat) {
        var pr = STx.saveChat(Object.assign({}, chat, { variables: vars, updatedAt: Date.now() }));
        if (pr && pr.catch) pr.catch(function () { });
      }
      if (st.state && st.state.chats) {
        st.state.chats = st.state.chats.map(function (c) { return c.id === chat.id ? Object.assign({}, c, { variables: vars }) : c; });
      }
    } catch (e) { /* 落库失败不影响界面 */ }
    applyGameVariables(vars);
    return chat;
  }
  /* 施法：向神明祈求 → 扣信仰之池（不扣 MP）→ 落库。池不足则不施放。 */
  function faithCast(name) {
    var p = D.HERO_PC;
    var d = (p.divines || {})[name];
    if (!hasFaith()) {
      toast({ type: "warn", title: "无法施术", msg: "没有信仰，神术不会回应。" });
      return;
    }
    if (!d) return;
    var lv = Number(d.等级) || 1;
    var cost = Number(d.消耗) || faithCostOf(lv);
    var view = faithPoolView();
    if (view.最大 <= 0) {
      toast({ type: "warn", title: "信仰之池未开启", msg: "池上限为 0：需神术系职业且 MP 上限大于 0。" });
      return;
    }
    if (view.当前 < cost) {
      toast({ type: "warn", title: "信仰之池不足", msg: "「" + name + "」需信仰 " + cost + "，当前 " + view.当前 + " / " + view.最大 + "。可祈祷或休整后再试。" });
      return;
    }
    var STx = window.ST, st = STx && STx.store;
    var chat = null;
    try { chat = st && st.activeChat ? st.activeChat() : null; } catch (e) { chat = null; }
    if (!chat) {
      toast({ type: "warn", title: "尚未开局", msg: "施法只在正式开局后的存档里结算。" });
      return;
    }
    var vars = chat.variables || {};
    var pcv = vars.主角 || (vars.主角 = {});
    var bs = pcv.基础状态 || (pcv.基础状态 = {});
    /* 先把界面池值同步进变量，避免两处不一致导致扣错 */
    bs.信仰之池 = { 当前: view.当前, 最大: view.最大 };
    var ok = STx.faithSpend ? STx.faithSpend(vars, cost) : false;
    if (!ok) {
      toast({ type: "warn", title: "信仰之池不足", msg: "「" + name + "」需信仰 " + cost + "。" });
      return;
    }
    commitFaithVars(vars);
    renderDivine();
    var after = (vars.主角.基础状态.信仰之池 || {}).当前;
    toast({ type: "arcane", title: "祈求 · " + name, msg: "信仰之池 " + view.当前 + " → " + after + " / " + view.最大 + "（消耗 " + cost + "）。" });
  }

  /* 祈祷 / 短休 / 长休 → 写入待结算标记，由引擎在下一回合掷骰结算。
     不再即时改池（那是「点一下就满」，没有意义）：写 /世界/恢复/类型，下一回合
     rules-engine 的 settleRest 读走、按次数上限结算、然后清空标记。
     效果不会丢，但玩家得真的在剧情里歇下来。 */
  function queueRest(kind, note) {
    var STx = window.ST, st = STx && STx.store;
    var chat = null;
    try { chat = st && st.activeChat ? st.activeChat() : null; } catch (e) { chat = null; }
    var label = kind === "long" ? "长休" : (kind === "short" ? "短休" : "祈祷");
    var view = faithPoolView();
    if (view.最大 <= 0) {
      toast({ type: "warn", title: label + "无池可回", msg: "信仰之池上限为 0：需为神术系职业且 MP 上限大于 0。" });
      return;
    }
    if (!chat) {
      toast({ type: "warn", title: "尚未开局", msg: "信仰之池只在正式开局后的存档里结算。" });
      return;
    }
    var vars = JSON.parse(JSON.stringify(chat.variables || {}));
    vars.世界 = vars.世界 || {};
    vars.世界.恢复 = Object.assign({ 类型: "", 说明: "", 计日: "", 短休次数: 0, 祈祷次数: 0, 长休次数: 0 }, vars.世界.恢复 || {});
    vars.世界.恢复.类型 = kind === "long" ? "长休" : (kind === "short" ? "短休" : "祈祷");
    vars.世界.恢复.说明 = String(note || "玩家在神术栏请求");
    commitFaithVars(vars);
    renderDivine();
    toast({
      type: "info", title: "已献上" + label,
      msg: "下一回合结算（" + (kind === "long" ? "回满" : (kind === "short" ? "回上述上限的 30%" : "1d4+感知修正")) + "，每日有次数上限）。"
    });
  }

  function godArt(g, cls) {
    if (!g.id) return "";
    return '<span class="' + (cls || "god-art") + '"><img src="assets/gods/' + g.id + '.png" alt="' + esc(g.name) +
      '" loading="lazy" onerror="this.parentNode.classList.add(\'is-empty\');this.remove();"></span>';
  }
  function showGod(g) {
    var book = faithSpellbook(g.name);
    var bookHtml = book.length
      ? '<div class="god-book"><div class="panel-head" style="margin-top:14px"><h2 class="panel-title">' + icon("i-wand") +
        "术式库 · " + book.length + " 项</h2></div><ul class=\"mini-list divine-list\">" + book.map(function (s, i) {
          return "<li>" + icon("i-wand") + '<div class="li-main"><div>' + esc(s.name) + "</div>" +
            '<div class="li-sub">' + esc(s.desc) + '</div><div class="li-sub">上限：' + esc(s.max) + "</div></div>" +
            '<span class="skill-cost-tag">信仰 ' + faithCostOf(Math.min(6, 2 + Math.floor(i / 2))) + "</span></li>";
        }).join("") + "</ul></div>"
      : "";
    openModal({
      eyebrow: "神明 · " + g.domain,
      title: g.name,
      body: godArt(g, "god-art god-art-lg") +
        '<div class="kv"><span class="kv-k">信仰之池（该神蓄积）</span><span class="kv-v gold">' + g.pool + " / 100</span></div>" +
        '<div class="kv"><span class="kv-k">信众</span><span class="kv-v">' + esc(g.followers) + "</span></div>" +
        '<p style="margin-top:14px">' + esc(g.desc) + "</p>" +
        '<p class="hint">神术的「型」由神明决定，「量」由施术者等级决定；弱神池亦有天花板。</p>' +
        bookHtml,
      footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>' +
        '<button class="btn btn-gold" id="god-pray" type="button">献上祈祷</button>',
      onMount: function (root) {
        $("#god-pray", root).addEventListener("click", function () {
          closeModal();
          if (!hasFaith()) {
            toast({ type: "warn", title: "尚未立下信仰", msg: "先有信仰，祈祷才会被听见。" });
            return;
          }
          queueRest("pray", "在「" + g.name + "」的神像前祈祷");
        });
      }
    });
  }

  /* ---------------- 舆图 ---------------- */
  /* ---------------- 舆图（源码点位系统：坐标即底图百分比） ---------------- */
  var MAPD = (typeof window !== "undefined" && window.ISERIA_MAP) || null;
  var MAP_TYPES = (MAPD && MAPD.TYPE) || {};
  var MAP_TYPE_KEYS = Object.keys(MAP_TYPES);
  var MAP_WORLD_H = 562;   /* 1000 × 562 ≈ 1500 × 843（base.jpg） */
  var MAP_REGION_H = 750;  /* 1000 × 750 = 4:3（各势力图 1500 × 1125） */

  function mapCtx() {
    if (!MAPD) return null;
    if (!S.mapRegion || !MAPD.REGIONS[S.mapRegion]) {
      return {
        world: true, img: MAPD.WORLD_IMG || "world", w: 1000, h: MAP_WORLD_H,
        name: "世界舆图", meta: "伊瑟利亚 · 十一势力", pts: [], routes: [], polys: MAPD.WORLD,
        desc: "自极北冻土到新大陆乌尔坎，十一股势力各据一方。点头选势力，进入其疆域细图。"
      };
    }
    var r = MAPD.REGIONS[S.mapRegion];
    return { world: false, region: r, img: r.img, w: 1000, h: MAP_REGION_H, name: r.name, meta: r.meta, desc: r.desc, pts: r.pts, routes: r.routes || [] };
  }
  function mapPtColor(t) { return (MAP_TYPES[t] && MAP_TYPES[t].color) || "#b06a8a"; }
  function mapPtTypeName(t) { return (MAP_TYPES[t] && MAP_TYPES[t].name) || "地点"; }
  function mapTypeOn(t) { return !S.mapType || S.mapType === t; }
  /* 当前所在地（世界.当前位置 / 当前地点）对应的点位名，用于标出「你在此处」 */
  function mapHereName() {
    var loc = String((D.HERO_PC && (D.HERO_PC.loc || D.HERO_PC.regionLabel)) || "");
    if (!loc || !MAPD) return "";
    var byId = MAPD.INDEX || {};
    var hit = "";
    Object.keys(byId).forEach(function (nm) { if (!hit && loc.indexOf(nm) >= 0) hit = nm; });
    return hit;
  }
  function mapUserPoint(svg, e) {
    try {
      var pt = svg.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      var m = svg.getScreenCTM();
      if (!m) return null;
      return pt.matrixTransform(m.inverse());
    } catch (err) { return null; }
  }
  function mapScale(svg) {
    try { var m = svg.getScreenCTM(); return (m && m.a) ? m.a : 1; } catch (err) { return 1; }
  }
  function mapViewBox(c) {
    var z = Math.max(1, Math.min(3.6, Number(S.mapZoom) || 1));
    var f = S.mapFocus || { x: 50, y: 50 };
    var vw = c.w / z, vh = c.h / z;
    var vx = clamp(f.x / 100 * c.w - vw / 2, 0, c.w - vw);
    var vy = clamp(f.y / 100 * c.h - vh / 2, 0, c.h - vh);
    return { x: vx, y: vy, w: vw, h: vh, z: z };
  }
  function applyMapView() {
    var svg = $("#map-svg"), c = mapCtx();
    if (!svg || !c) return;
    var vb = mapViewBox(c);
    svg.setAttribute("viewBox", vb.x + " " + vb.y + " " + vb.w + " " + vb.h);
    svg.style.setProperty("--mz", String(vb.z));
    svg.classList.toggle("is-zoomed", vb.z > 1.3);
    var lbl = $("#map-zoom-val");
    if (lbl) lbl.textContent = Math.round(vb.z * 100) + "%";
  }
  function renderMapCrumb() {
    var box = $("#map-crumb");
    if (!box) return;
    var items = ['<button class="crumb' + (!S.mapRegion ? " is-cur" : "") + '" data-crumb="world" type="button">' +
      icon("i-map") + "世界舆图</button>"];
    if (S.mapRegion && MAPD.REGIONS[S.mapRegion]) {
      items.push('<span class="crumb-sep">›</span>');
      items.push('<button class="crumb is-cur" data-crumb="' + esc(S.mapRegion) + '" type="button">' + esc(MAPD.REGIONS[S.mapRegion].name) + "</button>");
    }
    box.innerHTML = items.join("");
    $$("#map-crumb .crumb").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-crumb");
        if (k === "world") { S.mapRegion = ""; S.mapSel = ""; S.mapZoom = 1; S.mapFocus = { x: 50, y: 50 }; }
        renderMap();
      });
    });
  }
  function renderMapFilters() {
    var box = $("#map-filters");
    if (!box) return;
    var c = mapCtx();
    var pool = c.world ? [] : c.pts;
    var all = !S.mapType;
    var chips = ['<button class="mtab' + (all ? " is-active" : "") + '" data-type="__all" type="button">全部<span class="mtab-cnt">' + (pool.length || "—") + "</span></button>"];
    MAP_TYPE_KEYS.forEach(function (k) {
      var n = pool.filter(function (p) { return p.t === k; }).length;
      if (!n && !c.world) return;   /* 本区没有的类型不占位 */
      chips.push('<button class="mtab' + (S.mapType === k ? " is-active" : "") + '" data-type="' + k + '" type="button">' +
        '<i class="mtab-dot" style="background:' + mapPtColor(k) + '"></i>' + esc(mapPtTypeName(k)) +
        (n ? '<span class="mtab-cnt">' + n + "</span>" : "") + "</button>");
    });
    box.innerHTML = chips.join("");
    $$("#map-filters .mtab").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-type");
        if (k === "__all") S.mapType = "";
        else S.mapType = (S.mapType === k ? "" : k);
        renderMap();
      });
    });
  }
  function mapWorldSVG(c) {
    return c.polys.map(function (r) {
      var pts = r.poly.map(function (p) { return (p[0] / 100 * c.w).toFixed(1) + "," + (p[1] / 100 * c.h).toFixed(1); }).join(" ");
      var lx = r.label[0] / 100 * c.w, ly = r.label[1] / 100 * c.h;
      return '<g class="mr" data-r="' + r.id + '" tabindex="0" role="button">' +
        '<polygon class="mr-poly" points="' + pts + '" fill="' + r.color + '"/>' +
        '<g class="mr-tag" transform="translate(' + lx.toFixed(1) + "," + ly.toFixed(1) + ') scale(' + Math.min(mapMarkerScale(), 1.55) + ')">' +
        '<text class="mr-name" y="-2">' + esc(r.name) + '</text>' +
        '<text class="mr-sub" y="12">' + esc(r.sub) + "</text></g></g>";
    }).join("");
  }
  function mapRoutesSVG(c) {
    if (!c.routes || !c.routes.length) return "";
    var byName = {};
    c.pts.forEach(function (p) { byName[p.n] = p; });
    return c.routes.map(function (rt) {
      var a = byName[rt[0]], b = byName[rt[1]];
      if (!a || !b) return "";
      var act = (S.mapSel === a.n || S.mapSel === b.n) ? " is-active" : "";
      return '<line class="map-route' + act + '" x1="' + (a.x / 100 * c.w).toFixed(1) + '" y1="' + (a.y / 100 * c.h).toFixed(1) +
        '" x2="' + (b.x / 100 * c.w).toFixed(1) + '" y2="' + (b.y / 100 * c.h).toFixed(1) + '"/>';
    }).join("");
  }
  /* 小屏上整张图被压到几百像素，点位若按原尺寸会小到看不清：
     按视口给点位/标签一个放大系数（相当于地图图钉固定屏幕大小） */
  function mapMarkerScale() {
    var w = (typeof window !== "undefined" && window.innerWidth) || 1200;
    if (w <= 560) return 2.0;
    if (w <= 900) return 1.6;
    if (w <= 1320) return 1.15;
    return 1;
  }
  function mapMarkerSVG(c, p, here) {
    var x = p.x / 100 * c.w, y = p.y / 100 * c.h;
    var r = p.t === "cap" ? 12.5 : (p.story ? 11 : 9.6);
    var gs = (r * 2) / 24 * 0.72;
    var k = mapMarkerScale();
    var glyph = (MAPD.GLYPH[p.t] || MAPD.GLYPH.spec || "");
    var cls = "mp" + (S.mapSel === p.n ? " is-sel" : "") + (p.n === here ? " is-here" : "") + (p.story ? " is-story" : "") + (p.start ? " is-start" : "");
    return '<g class="' + cls + '" data-pt="' + esc(p.n) + '" tabindex="0" role="button">' +
      '<g class="mp-scale" transform="translate(' + x.toFixed(1) + "," + y.toFixed(1) + ') scale(' + k + ')">' +
        '<circle class="mp-hit" cx="0" cy="0" r="' + (r + 8) + '"/>' +
        '<circle class="mp-halo" cx="0" cy="0" r="' + (r + 8) + '"/>' +
        (p.start ? '<circle class="mp-ring" cx="0" cy="0" r="' + (r + 4) + '"/>' : "") +
        '<circle class="mp-plate" cx="0" cy="0" r="' + r + '" fill="' + mapPtColor(p.t) + '"/>' +
        '<g class="mp-glyph" transform="translate(' + (-12 * gs).toFixed(2) + ',' + (-12 * gs).toFixed(2) + ') scale(' + gs.toFixed(3) + ')">' + glyph + "</g>" +
        '<text class="mp-label" x="0" y="' + (r + 13) + '" text-anchor="middle">' + esc(p.n) + "</text>" +
      "</g></g>";
  }
  function renderMap() {
    if (!MAPD) return;
    var c = mapCtx();
    $("#map-region-label").textContent = c.world ? "世界舆图 · 十一势力" : c.name;
    renderMapCrumb();
    renderMapFilters();
    var vb = mapViewBox(c);
    var here = mapHereName();
    var art = '<image class="map-bg" href="assets/maps/' + c.img + '.webp" x="0" y="0" width="' + c.w + '" height="' + c.h + '" preserveAspectRatio="none"/>';
    var body;
    if (c.world) {
      body = mapWorldSVG(c);
    } else {
      var visible = c.pts.filter(function (p) { return mapTypeOn(p.t); });
      body = mapRoutesSVG(c) + visible.map(function (p) { return mapMarkerSVG(c, p, here); }).join("");
    }
    $("#map-canvas").innerHTML =
      '<svg id="map-svg" viewBox="' + vb.x + " " + vb.y + " " + vb.w + " " + vb.h + '" role="img" aria-label="' + esc(c.name) + '">' +
        '<defs><radialGradient id="mapvig" cx="50%" cy="50%" r="74%"><stop offset="52%" stop-color="#05080f" stop-opacity="0"/><stop offset="100%" stop-color="#05080f" stop-opacity=".62"/></radialGradient></defs>' +
        art +
        '<rect class="map-vig" x="0" y="0" width="' + c.w + '" height="' + c.h + '" fill="url(#mapvig)"/>' +
        body +
      "</svg>" +
      '<div class="map-zoom">' +
        '<button class="mz-btn" data-zoom="in" type="button" aria-label="放大">＋</button>' +
        '<span class="mz-val" id="map-zoom-val">' + Math.round(vb.z * 100) + "%</span>" +
        '<button class="mz-btn" data-zoom="out" type="button" aria-label="缩小">－</button>' +
        '<button class="mz-btn" data-zoom="reset" type="button" aria-label="复位">⟲</button>' +
      "</div>" +
      '<div class="map-hint">' + icon("i-compass") + (c.world ? "点选势力进入疆域细图" : "滚轮缩放 · 拖拽平移 · 点选地点") + "</div>";
    bindMapInteract(c);
    renderMapSide();
  }
  function mapZoomAt(factor, px, py) {
    var c = mapCtx(); if (!c) return;
    var vb = mapViewBox(c);
    px = (px == null) ? 0.5 : px; py = (py == null) ? 0.5 : py;
    var ux = vb.x + px * vb.w, uy = vb.y + py * vb.h;
    var z = clamp(vb.z * factor, 1, 3.6);
    var vw = c.w / z, vh = c.h / z;
    var nx = clamp(ux - px * vw, 0, c.w - vw), ny = clamp(uy - py * vh, 0, c.h - vh);
    S.mapZoom = z;
    S.mapFocus = { x: (nx + vw / 2) / c.w * 100, y: (ny + vh / 2) / c.h * 100 };
    applyMapView();
  }
  function bindMapInteract(c) {
    var svg = $("#map-svg");
    if (!svg) return;
    /* 缩放：滚轮以指针为中心（用屏幕坐标矩阵换算，兼容 letterbox） */
    svg.addEventListener("wheel", function (e) {
      e.preventDefault();
      var u = mapUserPoint(svg, e);
      if (!u) return;
      var vb = mapViewBox(c);
      var px = clamp((u.x - vb.x) / vb.w, 0, 1);
      var py = clamp((u.y - vb.y) / vb.h, 0, 1);
      var z = clamp(vb.z * (e.deltaY < 0 ? 1.16 : 1 / 1.16), 1, 3.6);
      var vw = c.w / z, vh = c.h / z;
      var nx = clamp(u.x - px * vw, 0, c.w - vw), ny = clamp(u.y - py * vh, 0, c.h - vh);
      S.mapZoom = z;
      S.mapFocus = { x: (nx + vw / 2) / c.w * 100, y: (ny + vh / 2) / c.h * 100 };
      applyMapView();
    }, { passive: false });
    /* 拖拽平移 */
    var drag = null, moved = false;
    svg.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, vb: mapViewBox(c), sc: mapScale(svg) };
      moved = false;
      svg.setPointerCapture(e.pointerId);
      svg.classList.add("is-panning");
    });
    svg.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var sc = mapScale(svg);
      var dx = (e.clientX - drag.x) / sc;
      var dy = (e.clientY - drag.y) / sc;
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) moved = true;
      var nx = clamp(drag.vb.x - dx, 0, c.w - drag.vb.w);
      var ny = clamp(drag.vb.y - dy, 0, c.h - drag.vb.h);
      S.mapFocus = { x: (nx + drag.vb.w / 2) / c.w * 100, y: (ny + drag.vb.h / 2) / c.h * 100 };
      applyMapView();
    });
    function endDrag() { drag = null; svg.classList.remove("is-panning"); }
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
    /* 点位 / 势力点击 */
    $$("#map-svg .mp").forEach(function (g) {
      g.addEventListener("click", function (e) {
        e.stopPropagation();
        if (moved) return;
        S.mapSel = g.getAttribute("data-pt");
        renderMap();
      });
    });
    $$("#map-svg .mr").forEach(function (g) {
      g.addEventListener("click", function (e) {
        e.stopPropagation();
        if (moved) return;
        S.mapRegion = g.getAttribute("data-r");
        S.mapSel = "";
        S.mapZoom = 1;
        S.mapFocus = { x: 50, y: 50 };
        renderMap();
      });
    });
    $$("#map-canvas .mz-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-zoom");
        if (k === "in") mapZoomAt(1.28);
        else if (k === "out") mapZoomAt(1 / 1.28);
        else { S.mapZoom = 1; S.mapFocus = { x: 50, y: 50 }; applyMapView(); }
      });
    });
  }
  function renderMapSide() {
    if (!MAPD) return;
    var c = mapCtx();
    var side = $("#map-side");
    if (c.world) {
      var rows = MAPD.WORLD.map(function (r) {
        var n = (MAPD.REGIONS[r.id] || {}).pts;
        return '<button class="mr-row" data-r="' + r.id + '" type="button">' +
          '<i class="mr-swatch" style="background:' + r.color + '"></i>' +
          '<span class="mr-row-main"><b>' + esc(r.name) + "</b><i>" + esc(r.sub) + "</i></span>" +
          '<span class="mr-row-cnt">' + (n ? n.length : 0) + " 处</span>" + icon("i-chev-r") + "</button>";
      }).join("");
      side.innerHTML =
        '<div class="loc-card"><div class="eyebrow">世界舆图</div><h3>伊瑟利亚</h3>' +
        '<div class="loc-type">十一势力 · 逐层钻取</div><p>' + esc(c.desc) + "</p></div>" +
        '<div class="divider"></div><div class="panel-title" style="font-size:13px">' + icon("i-branch") + "势力一览</div>" +
        '<div class="mr-list">' + rows + "</div>";
      $$("#map-side .mr-row").forEach(function (b) {
        b.addEventListener("click", function () {
          S.mapRegion = b.getAttribute("data-r");
          S.mapSel = ""; S.mapZoom = 1; S.mapFocus = { x: 50, y: 50 };
          renderMap();
        });
      });
      return;
    }
    var pts = c.pts;
    var here = mapHereName();
    var sel = null;
    for (var i = 0; i < pts.length; i++) if (pts[i].n === S.mapSel) { sel = pts[i]; break; }
    var shown = pts.filter(function (p) { return mapTypeOn(p.t); });
    var list = shown.map(function (p) {
      return '<li class="mp-li' + (p.n === S.mapSel ? " is-sel" : "") + '" data-pt="' + esc(p.n) + '">' +
        '<i class="mp-li-dot" style="background:' + mapPtColor(p.t) + '"></i>' +
        '<div class="li-main"><div>' + esc(p.n) + (p.n === here ? '<span class="mp-here">此处</span>' : "") + "</div>" +
        '<div class="li-sub">' + esc(mapPtTypeName(p.t)) + "</div></div>" + icon("i-chev-r") + "</li>";
    }).join("");
    var card = sel
      ? '<div class="loc-card"><div class="eyebrow">' + esc(mapPtTypeName(sel.t)) + " · " + esc(c.name) + "</div>" +
        '<h3>' + esc(sel.n) + "</h3><div class=\"loc-type\">" + esc(c.meta) + (sel.n === here ? " · 当前位置" : "") + "</div>" +
        "<p>" + esc(sel.d) + "</p></div>"
      : '<div class="loc-card"><div class="eyebrow">' + esc(c.meta) + "</div><h3>" + esc(c.name) + "</h3>" +
        '<div class="loc-type">' + pts.length + " 处地点</div><p>" + esc(c.desc) + "</p>" +
        '<p class="hint" style="margin-top:8px">选一个点位查看详情。</p></div>';
    side.innerHTML = card +
      '<div class="divider"></div><div class="panel-title" style="font-size:13px">' + icon("i-map") + "本区地点 <span class=\"sup\">" + shown.length + " / " + pts.length + "</span></div>" +
      '<ul class="mini-list map-ptlist">' + (list || '<li class="sup">当前筛选下没有地点</li>') + "</ul>" +
      '<button class="btn btn-gold btn-block" id="map-travel" type="button">' + icon("i-compass") + "<span>前往此地</span></button>";
    $$("#map-side .mp-li").forEach(function (li) {
      li.addEventListener("click", function () { S.mapSel = li.getAttribute("data-pt"); renderMap(); });
    });
    var btn = $("#map-travel");
    if (btn) btn.addEventListener("click", function () {
      var nm = sel ? sel.n : c.name;
      toast({ type: "info", title: "启程", msg: "前往「" + nm + "」——路线已标记（原型演示）。" });
    });
  }

  /* ---------------- 主线 ---------------- */
  function renderMainline() {
    var p = D.HERO_PC;
    var started = !!S.started;
    /* ---- 章节进度：默认只解锁序章；后续由变量「主角.主线.章节」推进 ---- */
    var cur = started ? chapterIndex() : -1;
    var track;
    if (!started) {
      track = '<div class="ml-empty">' +
        '<div class="ml-empty-ico">' + icon("i-scroll") + "</div>" +
        '<p class="ml-empty-title">尚未启程</p>' +
        '<p class="hint">创建角色、踏上旅途之后，序章才会开启。此处不会预先摊开一整套未解锁的章节。</p>' +
        '<button class="btn btn-gold" id="ml-goto-hall" type="button">' + icon("i-plus") + "前往创建大厅</button></div>";
    } else {
      /* 主线 = 阶段性任务：阶段名 / 目标 / 进度 全部来自变量树，由叙事引擎按剧情确立与推进。 */
      var ml = {};
      try {
        var _chat = window.TAVERN && window.TAVERN.store && window.TAVERN.store.activeChat();
        ml = (((_chat || {}).variables || {}).主角 || {}).主线 || {};
      } catch (e) { ml = {}; }
      /* 变量树还没写入时用界面镜像（applyGameVariables 会把 /主角/主线 映射到 p.mainline） */
      if (!ml || (!ml.阶段 && !ml.章节)) ml = p.mainline || {};
      var stage = String(ml.阶段 || "").trim();
      var goal = String(ml.目标 || "").trim();
      var prog = String(ml.进度 || "").trim();
      var done = Array.isArray(ml.已完成) ? ml.已完成 : [];
      var stageCard = stage
        ? '<div class="ml-stage"><div class="ml-stage-head">' +
            '<span class="ml-stage-dot">◆</span><span class="ml-stage-name">' + esc(stage) + "</span>" +
            '<span class="pill gold" style="margin-left:auto">当前阶段</span></div>' +
          (goal ? '<div class="ml-stage-goal"><b>阶段目标</b>' + esc(goal) + "</div>" : '<div class="ml-stage-goal hint">阶段目标待确立</div>') +
          (prog ? '<div class="ml-stage-prog"><b>进度</b>' + esc(prog) + "</div>" : "") +
          "</div>"
        : '<div class="ml-empty"><div class="ml-empty-ico">' + icon("i-hourglass") + "</div>" +
          '<p class="ml-empty-title">阶段目标尚未确立</p>' +
          '<p class="hint">主线是阶段性的任务，不是预设章节 —— 完成第一段交涉、接下第一桩委托后，叙事引擎会在这里写下当前阶段与目标。</p></div>';
      var doneRows = done.length
        ? '<div class="chapter-head" style="margin-top:16px"><span class="ch-title">' + icon("i-check") + "已完成阶段</span>" +
          '<span class="ch-count">' + done.length + " 段</span></div>" +
          done.map(function (x) {
            var t = typeof x === "string" ? x : (x && (x.阶段 || x.name)) || "";
            return '<div class="chapter-row is-done"><span class="chapter-dot">' + icon("i-check") + "</span>" +
              '<div class="chapter-info"><div class="chapter-name">' + esc(t) + "</div></div>" +
              '<span class="pill off">已完成</span></div>';
          }).join("")
        : "";
      /* 预设章节不再出现在主线页 —— 主线只呈现变量里的当前阶段与已完成阶段。 */
      track = stageCard + doneRows;
    }
    $("#chapter-track").innerHTML = track;
    var gotoHall = $("#ml-goto-hall");
    if (gotoHall) gotoHall.addEventListener("click", function () { openHall(); });

    /* ---- 纪元触发器：年份/进度取自变量，没有就是「未知」，不编数字 ---- */
    var year = String(p.date || "").match(/(\d{3,4})\s*年/);
    var demonPct = (typeof p.demonProgress === "number") ? Math.max(0, Math.min(100, p.demonProgress)) : null;
    $("#epoch-body").innerHTML =
      '<div class="epoch-clock-face"><div class="epoch-year">' + esc(year ? year[1] : "1497") + '</div>' +
      '<div class="epoch-sub">' + esc(p.date ? String(p.date) : "圣光历 · 动荡前夜") + "</div></div>" +
      '<div class="kv"><span class="kv-k">距上次魔王讨伐</span><span class="kv-v gold">约 300 年</span></div>' +
      '<div class="kv"><span class="kv-k">魔王降世进度</span><span class="kv-v gold">' +
      (demonPct == null ? "—（未开始）" : demonPct + "%") + "</span></div>" +
      (demonPct == null ? "" : '<div class="epoch-progress"><i style="width:' + demonPct + '%"></i></div>');

    /* ---- 当前任务：只显示变量里真实存在的任务 ---- */
    var qs = Array.isArray(p.quests) ? p.quests : [];
    if (!started) {
      $("#quest-list").innerHTML = '<li class="li-empty">' + icon("i-lock") + "尚未启程 · 创建角色后才会接到委托</li>";
    } else if (!qs.length) {
      $("#quest-list").innerHTML = '<li class="li-empty">' + icon("i-scroll") +
        "暂无在办任务 · 序章目标见左侧「" + esc((D.CHAPTERS[cur] || {}).name || "序章") + "」</li>";
    } else {
      $("#quest-list").innerHTML = qs.map(function (q) {
        var typ = q.type === "off" ? "off" : (q.type || "gold");
        var ic = typ === "gold" ? "i-scroll" : typ === "arcane" ? "i-spark" : "i-lock";
        return "<li>" + icon(ic) +
          '<div class="li-main"><div>' + esc(q.name) + '</div><div class="li-sub">' + esc(q.sub || "") + "</div></div>" +
          '<span class="pill ' + typ + '">' + esc(q.val || "进行中") + "</span></li>";
      }).join("");
    }

    $("#if-line-label").textContent = "终焉纪元：" + (S.ifLine ? "开启" : "关闭");
  }
  /* 当前章节序号：变量写了章节名/序号就按它，否则停在序章 */
  function chapterIndex() {
    var p = D.HERO_PC || {};
    var raw = (p.mainline && (p.mainline.chapter || p.mainline.章节)) || "";
    if (raw == null || raw === "") return 0;
    var s = String(raw).trim();
    for (var i = 0; i < D.CHAPTERS.length; i++) {
      if (D.CHAPTERS[i].no === s) return i;
      if (D.CHAPTERS[i].name === s) return i;
      if (s.indexOf(D.CHAPTERS[i].name) >= 0) return i;
    }
    var n = parseInt(s, 10);
    if (!isNaN(n) && n >= 1 && n <= D.CHAPTERS.length) return n - 1;
    return 0;
  }
  function toggleIfLine() {
    S.ifLine = !S.ifLine;
    $("#if-line-label").textContent = "终焉纪元：" + (S.ifLine ? "开启" : "关闭");
    if (S.ifLine) {
      toast({ type: "danger", title: "终焉纪元已开启", msg: "纪元触发器放开闸门，主线世界动态输出将被停用。" });
    } else {
      toast({ type: "success", title: "终焉纪元已关闭", msg: "主线世界动态输出恢复。" });
    }
  }

  /* ---------------- 战斗 ---------------- */
  /* 战斗界面是「由 <战斗结算> 标签触发的事件界面」：未收到标签前保持空态，
     绝不预置任何敌人 / 先攻 / 结算文本（角色数据同理，全部读 HERO_PC）。 */
  var combatLog = [];
  var combatEnemy = null;   /* { name, form, hp, hpMax, phase } —— 由叙事引擎输出填充 */
  var combatEngaged = false;
  /* 最近一次 <战斗结算> 原文：先攻轨道从里面读「谁先动、先攻多少」，读不到就不排座次 */
  var combatText = "";
  /* 本轮序号：每来一条新的战斗结算就 +1（同一回合重复渲染不会连加） */
  var combatRound = 1;
  var combatSettleSeq = 0;
  /* 魔王专属遭遇：三阶段立绘 + 专属对话框（由 <战斗结算> 标签识别，或玩家在战斗页预览） */
  var demonEngaged = false;
  var demonPhase = 1;
  function demonPhaseRec() { return D.DEMON.phases[demonPhase - 1] || D.DEMON.phases[0]; }
  function showDemon(phase) {
    demonPhase = clamp(Number(phase) || 1, 1, D.DEMON.phases.length);
    demonEngaged = true;
    combatEngaged = true;
    combatEnemy = null;
    combatLog = [];
    renderCombat();
  }
  /* 主角显示名：未命名时用「旅人」，绝不代填角色名 */
  function pcName() { return (D.HERO_PC.name || "").trim() || "旅人"; }
  function pcSub() {
    var p = D.HERO_PC;
    return (p.cls || "无职业") + " · Lv" + (p.jobLevel || 1) + "（总等级 " + (p.totalLevel || 1) + "）";
  }
  /* 战斗场景（assets/battle/<biome>.webp）：按敌情/地点推断，缺省平原 */
  function enemyKindOf(enemy) {
    var n = String((enemy && ((enemy.name || "") + " " + (enemy.form || ""))) || "");
    if (/龙|巨兽|狼|兽|蛛|蛇|熊|蝎/.test(n)) return "beast";
    if (/骷髅|亡灵|尸|幽魂|死灵|骨/.test(n)) return "undead";
    if (/魔像|构装|机关|傀儡|机械|铁卫/.test(n)) return "construct";
    if (/潮|虫群|群|蜂/.test(n)) return "swarm";
    if (/魔王|领主|首领|将军|大公|祭司长|王/.test(n)) return "boss";
    return "humanoid";
  }
  function battleBiomeOf(enemy) {
    var n = String((enemy && ((enemy.name || "") + " " + (enemy.form || ""))) || "") + " " + String(D.HERO_PC.loc || "");
    if (/潮|腐化|深渊|裂隙|瘴/.test(n)) return "mire";
    if (/雪|冰|霜|寒/.test(n)) return "snow";
    if (/林|森|树|庭/.test(n)) return "forest";
    if (/遗迹|废墟|古殿|陵|迷窟|地脉/.test(n)) return "ruins";
    if (/王都|城|镇|街|港/.test(n)) return "city";
    return "plains";
  }
  /* ---------------- 先攻轨道 ----------------
     原实现只有「1 旅人 / 2 敌人」两行光名字：看不出先攻值、看不出还剩多少血、
     也看不出谁先动（永远把主角排在第一位）。这里改成真正的轨道：
       ① 先攻值由 <战斗结算> 的「先攻判定」行解析，按值降序排；解析不到就标「未结算」
          并按出场顺序排列 —— 不替模型排座次。
       ② 每行给敌我分色、HP 数值、倒地被划掉。
       ③ 第一项（先攻最高且未倒地）标为当前行动者。 */
  function combatRoster() {
    var p = D.HERO_PC;
    var live = vitalsLive(p, true);
    var list = [{
      name: pcName(), sub: pcSub(), side: "ally",
      hp: live ? p.vitals.hp : null
    }];
    if (p.spiritName) {
      list.push({ name: "英灵残响 · " + p.spiritName, sub: "契约英灵 · 无独立生命池", side: "ally", hp: null });
    }
    partyFromVars().forEach(function (m) {
      if (m.已故) return;
      var hp = (m.HP && typeof m.HP === "object")
        ? [Number(m.HP.当前) || 0, Number(m.HP.最大) || 0] : null;
      list.push({ name: m.名字, sub: m.类别, side: "ally", hp: hp });
    });
    if (demonEngaged) {
      var d = demonPhaseRec();
      list.push({ name: D.DEMON.name, sub: "阶段 " + d.phase + " · " + d.form, side: "foe", hp: [d.hp, d.hpMax] });
    } else if (combatEnemy) {
      list.push({
        name: combatEnemy.name,
        sub: [combatEnemy.tier, combatEnemy.level ? "Lv." + combatEnemy.level : ""].filter(Boolean).join(" · "),
        side: "foe",
        hp: (typeof combatEnemy.hpMax === "number" && combatEnemy.hpMax > 0) ? [combatEnemy.hp, combatEnemy.hpMax] : null
      });
    }
    return list;
  }
  /** 给每个单位配上先攻值并排序；没有先攻值的一律殿后、保持出场顺序 */
  function initiativeOrder(units) {
    var rolls = (combatText && ST.parseInitiative) ? ST.parseInitiative(combatText) : [];
    var taken = {};
    units.forEach(function (u) { u.init = null; u.initExpr = ""; });
    rolls.forEach(function (r) {
      for (var i = 0; i < units.length; i++) {
        if (taken[i]) continue;
        var n = String(units[i].name || "");
        if (n === r.name || n.indexOf(r.name) >= 0 || r.name.indexOf(n) >= 0) {
          taken[i] = 1;
          units[i].init = r.value;
          units[i].initExpr = r.expr;
          return;
        }
      }
    });
    var sorted = units.slice().sort(function (a, b) {
      var av = a.init == null ? -Infinity : a.init;
      var bv = b.init == null ? -Infinity : b.init;
      return bv - av;
    });
    return { units: sorted, rolled: rolls.length > 0 };
  }
  function initiativeHTML() {
    var head0 = '<div class="panel-head"><h2 class="panel-title">' + icon("i-hourglass") + "先攻顺序</h2>";
    if (!combatEngaged && !demonEngaged) {
      return head0 + "</div><div class=\"order-empty\">先攻顺序待战斗结算输出。</div>";
    }
    var ord = initiativeOrder(combatRoster());
    var head = head0 + '<span class="order-round">第 ' + combatRound + " 轮</span></div>";
    if (!ord.units.length) return head + '<div class="order-empty">本回合未记录任何参战单位。</div>';
    var rows = ord.units.map(function (u, i) {
      var down = !!(u.hp && u.hp[1] > 0 && u.hp[0] <= 0);
      var pct = (u.hp && u.hp[1] > 0)
        ? Math.max(0, Math.min(100, Math.round((u.hp[0] / u.hp[1]) * 100))) : 0;
      var cls = "init-row" + (u.side === "foe" ? " is-foe" : " is-ally") +
        (i === 0 && !down ? " is-turn" : "") + (down ? " is-down" : "");
      return '<div class="' + cls + '" title="' + esc([u.name, u.sub, u.hp ? u.hp[0] + "/" + u.hp[1] + " HP" : "",
        u.init == null ? "先攻未结算" : "先攻 " + u.init].filter(Boolean).join(" · ")) + '">' +
        '<span class="init-no">' + (down ? "✕" : (i + 1)) + "</span>" +
        '<div class="init-main">' +
        '<div class="init-name">' + esc(u.name) +
        (i === 0 && !down ? '<em class="init-tag is-turn">行动中</em>' : "") +
        (u.side === "foe" ? '<em class="init-tag">敌</em>' : "") +
        (down ? '<em class="init-tag is-down">倒地</em>' : "") + "</div>" +
        (u.sub ? '<div class="init-sub">' + esc(u.sub) + "</div>" : "") +
        (u.hp && u.hp[1] > 0
          ? '<div class="init-vit"><span class="init-bar"><i style="width:' + pct + '%"></i></span>' +
            "<b>" + u.hp[0] + "/" + u.hp[1] + "</b></div>"
          : "") +
        "</div>" +
        '<div class="init-score">' + (u.init == null
          ? '<b class="is-na">—</b><span>未结算</span>'
          : "<b>" + u.init + "</b><span>" + esc(u.initExpr || "先攻") + "</span>") +
        "</div></div>";
    }).join("");
    return head +
      (ord.rolled ? "" : '<p class="order-hint">结算原文未写先攻值，此处按出场顺序排列。</p>') +
      '<div class="init-track">' + rows + "</div>" +
      (ord.rolled ? '<p class="order-hint">先攻高者先行；同值保持结算原文顺序。</p>' : "");
  }

  function renderCombat() {
    /* 战斗场景（assets/battle/<biome>.webp）：魔王战用魔潮，其余按敌情/地点推断 */
    var stageKey = demonEngaged ? "mire" : battleBiomeOf(combatEnemy);
    var stageArt = "assets/battle/" + stageKey + ".webp";
    /* 自定义属性里的 url() 会按 CSS 文件路径解析，这里改用绝对 URL，避免落到 css/assets/ 下 */
    var stageUrl = (function () {
      try { return new URL(stageArt, window.location.href).href; } catch (e) { return stageArt; }
    })();
    var STAGE_NAME = { plains: "黄昏草原", forest: "幽暗密林", ruins: "崩落遗迹", city: "王都夜街", snow: "风蚀雪原", mire: "魔潮废土" };
    var vc = document.getElementById("view-combat");
    if (vc) vc.style.setProperty("--battle-bg", 'url("' + stageUrl + '")');
    /* 战场横幅：放在战斗三栏上方（不存在则创建，不改 index.html 结构） */
    (function () {
      var layout = vc && vc.querySelector(".combat-layout");
      if (!layout) return;
      var st = document.getElementById("battle-stage");
      if (!st) {
        st = document.createElement("div");
        st.id = "battle-stage";
        st.className = "battle-stage";
        layout.parentNode.insertBefore(st, layout);
      }
      st.style.setProperty("--bg", 'url("' + stageUrl + '")');
      st.innerHTML = '<div class="battle-stage-info">' +
        '<span class="battle-stage-k">战场</span>' +
        "<b>" + esc(STAGE_NAME[stageKey] || "未知地域") + "</b>" +
        '<span class="battle-stage-sub">' + (demonEngaged ? "终焉魔潮 · 压迫临场" : (combatEngaged ? "交战区域 · 战斗已触发" : "尚未交战 · 此处将是战场")) + "</span></div>";
    })();
    var p = D.HERO_PC;
    var spirit = heroOf(p.spiritName);
    var spiritImg = spirit ? spirit.img : "";
    /* 单一判据：与角色页、HUD 共用 vitalsLive。
       早先这里只认 p.cls，开场白里已经有 34/34 的角色会被画成「未开始」空条。 */
    var resLive = vitalsLive(p, true);
    var eq = equipBonus();
    var partyHTML = unitHTML({
      name: pcName(), sub: pcSub(), sig: (p.name || "旅").slice(0, 1),
      hp: resLive ? p.vitals.hp : null,
      mp: resLive ? p.vitals.mp : null,
      sp: resLive ? p.vitals.sp : null,
      turn: true, known: resLive,
      /* 防御值来自已装备物品的汇总，0 也照实写 —— 空着一个格比写 0 更让人怀疑数据没读到 */
      meta: resLive ? ["防御 " + (eq.防御值 || 0), p.等阶 || ""] : [p.等阶 || ""]
    });
    /* 英灵残响：没有独立的 HP/MP 池，用契约度/残响作数值，条留空不画假血 */
    if (p.spiritName) {
      partyHTML += unitHTML({
        name: "英灵残响 · " + p.spiritName,
        sub: "结算权由契约英灵赋予",
        sig: "残", img: spiritImg, known: false,
        meta: ["契约度 " + (p.spiritBond || 0), "残响 " + (p.resonance || 0)]
      });
    }
    /* 同行者：读变量树里的 同伴 / 召唤物 / 契约兽，有 HP 才画条 */
    partyFromVars().forEach(function (m) {
      if (m.已故) return;
      var hp = (m.HP && typeof m.HP === "object")
        ? [Number(m.HP.当前) || 0, Number(m.HP.最大) || 0] : null;
      partyHTML += unitHTML({
        name: m.名字, sub: [m.类别, m.身份].filter(Boolean).join(" · "),
        sig: (m.名字 || "伴").slice(0, 1), img: partyAvatar(m.名字),
        hp: hp, known: !!(hp && hp[1] > 0),
        meta: [m.状态].filter(Boolean)
      });
    });
    $("#combat-party").innerHTML =
      '<div class="panel-head"><h2 class="panel-title">' + icon("i-shield") + "我方</h2>" +
      '<span class="order-round">' + (resLive ? "数值实时" : "未开始") + "</span></div>" + partyHTML;

    /* 敌方：魔王遭遇（含三阶段预览）优先；否则按 <战斗结算> 标签；都没有则空态 */
    if (demonEngaged) {
      var dph = demonPhaseRec();
      var dpct = dph.hpMax ? Math.round((dph.hp / dph.hpMax) * 100) : 0;
      var dpips = D.DEMON.phases.map(function (x) {
        return '<button class="phase-pip' + (x.phase === dph.phase ? " on" : "") + '" data-phase="' + x.phase +
          '" type="button" aria-label="阶段 ' + x.phase + " " + esc(x.form) + '"></button>';
      }).join("");
      $("#enemy-panel").innerHTML =
        '<div class="enemy-phase" aria-label="阶段 ' + dph.phase + " / 3\">" + dpips + "</div>" +
        '<div class="enemy-portrait"><img src="' + dph.art + '" alt="' + esc(D.DEMON.name + " · " + dph.form) +
        '" onerror="this.parentNode.classList.add(\'is-empty\');this.remove();"></div>' +
        '<div class="enemy-name">' + esc(D.DEMON.name) + "</div>" +
        '<div class="enemy-form">阶段 ' + dph.phase + " · " + esc(dph.form) + " · " + esc(D.DEMON.tier) + " 等阶 · Lv." + dph.level + "</div>" +
        '<div class="enemy-hp"><i style="width:' + dpct + '%"></i></div>' +
        '<div class="enemy-hp-lbl">' + fmt(dph.hp) + " / " + fmt(dph.hpMax) + " HP · 防御 " + dph.defense +
        (dph.mpMax ? " · MP " + fmt(dph.mp) + " / " + fmt(dph.mpMax) : " · 无 MP（魔力与肉体融为一体）") + "</div>" +
        /* 魔王专属对话框 */
        '<div class="demon-bubble"><span class="demon-av">' + esc(D.DEMON.sig) + "</span>" +
        '<div class="demon-body"><div class="demon-name">' + esc(D.DEMON.name) +
        '<span class="demon-alias">代号 · ' + esc(D.DEMON.alias) + "</span></div>" +
        "<p>" + esc(D.DEMON.lines[Math.min(dph.phase - 1, D.DEMON.lines.length - 1)]) + "</p></div></div>" +
        '<div class="enemy-kits">' + dph.kits.map(function (k) { return '<span class="pill arcane">' + esc(k) + "</span>"; }).join("") + "</div>" +
        '<p class="hint" style="margin-top:10px">外观：' + esc(dph.look) + "</p>" +
        '<p class="hint">' + esc(dph.note) + "</p>";
      $$("#enemy-panel .phase-pip").forEach(function (b) {
        b.addEventListener("click", function () { showDemon(+b.getAttribute("data-phase")); });
      });
    } else if (combatEngaged && combatEnemy) {
      var e = combatEnemy;
      var hasHp = typeof e.hpMax === "number" && e.hpMax > 0;
      var epct = hasHp ? Math.round((e.hp / e.hpMax) * 100) : 0;
      var pips = "";
      for (var i = 1; i <= (e.phaseTotal || 3); i++) pips += '<span class="' + (i <= (e.phase || 1) ? "on" : "") + '"></span>';
      /* 双方数值：敌情块里写了什么就显示什么（攻击/防御/先攻/等阶），没写不代填 */
      var stats = [
        ["等阶", [e.tier, e.level ? "Lv." + e.level : ""].filter(Boolean).join(" · ")],
        ["攻击", e.att], ["防御", e.def], ["先攻", e.init]
      ].filter(function (x) { return x[1]; });
      $("#enemy-panel").innerHTML =
        '<div class="enemy-phase" aria-label="阶段 ' + (e.phase || 1) + " / " + (e.phaseTotal || 3) + '">' + pips + "</div>" +
        '<div class="enemy-art"><img src="assets/battle/enemies/' + enemyKindOf(e) + '.webp" alt="" loading="lazy" onerror="this.parentNode.remove();"></div>' +
        '<div class="enemy-name">' + esc(e.name) + (e.count ? ' <em class="enemy-count">×' + esc(e.count) + "</em>" : "") + "</div>" +
        (e.form ? '<div class="enemy-form">形态：' + esc(e.form) + "</div>" : "") +
        '<div class="enemy-hp' + (hasHp ? "" : " is-unknown") + '"><i style="width:' + epct + '%"></i></div>' +
        '<div class="enemy-hp-lbl">' + (hasHp ? fmt(e.hp) + " / " + fmt(e.hpMax) + " HP · 阶段 " + (e.phase || 1) : "HP 以战斗结算文本为准") + "</div>" +
        (stats.length ? '<div class="enemy-stats">' + stats.map(function (s) {
          return '<div class="enemy-stat"><span>' + esc(s[0]) + "</span><b>" + esc(s[1]) + "</b></div>";
        }).join("") + "</div>" : "");
    } else if (combatEngaged) {
      $("#enemy-panel").innerHTML =
        '<div class="enemy-empty"><span class="enemy-empty-ico">' + icon("i-sword") + "</span>" +
        '<div class="enemy-empty-title">战斗中</div>' +
        '<p class="hint">本次战斗结算未标注敌情名目，逐轮战况见下方战斗日志。</p></div>';
    } else {
      $("#enemy-panel").innerHTML =
        '<div class="enemy-empty"><span class="enemy-empty-ico">' + icon("i-sword") + "</span>" +
        '<div class="enemy-empty-title">尚未进入战斗</div>' +
        '<p class="hint">战斗由叙事引擎的 <b>&lt;战斗结算&gt;</b> 标签触发：当回合输出该标签时，敌情、先攻与结算会在此面板呈现。</p>' +
        '<button class="btn btn-ghost btn-sm" id="btn-demon-preview" type="button">' + icon("i-crown") + "预览魔王三阶段立绘</button></div>";
      var bpv = $("#btn-demon-preview");
      if (bpv) bpv.addEventListener("click", function () { showDemon(1); });
    }

    $("#combat-order").innerHTML = initiativeHTML();

    $("#battle-log").innerHTML = "<div class=\"panel-head\"><h2 class=\"panel-title\">" + icon("i-scroll") + "战斗日志</h2></div>" +
      (combatLog.length
        ? combatLog.map(function (l) {
            return '<div class="log-line ' + l.cls + '"><span class="who">' + esc(l.who) + "</span><span>" + l.text + "</span></div>";
          }).join("")
        : '<div class="log-line"><span class="who">战斗日志</span><span>尚无战斗记录。</span></div>');

    /* 行动栏来自角色自身（角色技能 + 通用行动 + 奥义），不预设任何职业武备 */
    var ult = pickUlt();
    var actions = Object.keys(p.skills || {}).slice(0, 3).map(function (sn) {
      var sd = p.skills[sn] || {};
      return [sn, "角色技能 Lv." + (sd.等级 || 1), "i-wand", "—"];
    }).concat([
      ["防御姿态", "本回合减伤", "i-shield", "—"],
      ["使用物品", "来自行囊", "i-drop", "—"],
      [ult ? "奥义 · " + ult.name : "奥义 · 尚未领悟", ult ? "需演出" : "未领悟", "i-flame", "—"]
    ]);
    $("#action-bar").innerHTML = actions.map(function (a, i) {
      var off = a[0].indexOf("奥义") === 0 && !ult;
      return '<button class="action-btn' + (off ? " is-off" : "") + '" id="act-' + i + '" type="button"' + (off ? ' aria-disabled="true"' : "") + ">" + icon(a[2]) +
        '<span><span>' + a[0] + "</span></span><span class=\"cost\">" + a[3] + "</span></button>";
    }).join("");
    $$(".action-btn").forEach(function (b, i) {
      b.addEventListener("click", function () { doAction(actions[i]); });
    });
  }
  function unitHTML(o) {
    var live = o.known !== false;
    var av = o.img
      ? '<img class="unit-portrait" src="' + o.img + '" alt="' + esc(o.name) + '" onerror="this.remove();">'
      : esc(o.sig || "");
    function vit(k, cls, pair) {
      if (!live || !pair) return "";
      var c = Number(pair[0]) || 0, m = Number(pair[1]) || 0;
      var pct = m > 0 ? Math.max(0, Math.min(100, Math.round(c / m * 100))) : 0;
      return '<div class="unit-vit"><span class="unit-vk">' + k + "</span>" +
        '<span class="unit-bar"><i class="' + cls + '" style="width:' + pct + '%"></i></span>' +
        '<b class="unit-vn">' + c + "/" + m + "</b></div>";
    }
    /* 没有独立生命池的单位（英灵残响、无数据的同伴）不画空条：
       三条斜纹占位只会把卡片堆成噪音，数值已经在 meta 里给了。 */
    var bars = live
      ? '<div class="unit-bars">' + vit("HP", "bar-hp", o.hp) + vit("MP", "bar-mp", o.mp) + vit("SP", "bar-sp", o.sp) + "</div>"
      : "";
    var meta = (o.meta || []).filter(Boolean);
    return '<div class="combat-unit' + (o.turn ? " is-turn" : "") + '"><div class="unit-head"><span class="unit-avatar">' + av + "</span>" +
      '<div class="unit-id"><div class="unit-name">' + esc(o.name) + '</div><div class="unit-lv">' + esc(o.sub || "") + "</div></div></div>" + bars +
      (meta.length ? '<div class="unit-meta">' + meta.map(function (m) {
        return '<span class="unit-chip">' + esc(m) + "</span>";
      }).join("") + "</div>" : "") +
      "</div>";
  }
  function doAction(a) {
    var dmg = 0;
    var me = pcName();
    if (a[0] === "防御姿态") { combatLog.push({ who: me, text: "采取防御姿态，本回合受到伤害减半。", cls: "" }); }
    else if (a[0] === "使用物品") { combatLog.push({ who: me, text: "取用行囊中的物品（具体效果由叙事引擎结算）。", cls: "heal" }); }
    else if (a[0].indexOf("奥义") === 0) {
      var u = pickUlt();
      if (!u) {
        toast({ type: "warn", title: "尚未领悟奥义", msg: "奥义来自所缔结英灵的残响或你自身在世界书中获得的传承——目前两者皆无。" });
        return;
      }
      showUltimate(u);
      return;
    }
    else { dmg = 3 + Math.floor(Math.random() * 8); combatLog.push({ who: me, text: "施展<b>" + esc(a[0]) + "</b>，造成 <span class=\"num\">" + dmg + "</span> 点伤害。", cls: "dmg" }); }
    if (combatEngaged && combatEnemy) {
      combatLog.push({ who: combatEnemy.name, text: "反击造成 <span class=\"num\">6</span> 点伤害。", cls: "dmg" });
    }
    renderCombat();
    $("#battle-log").scrollTop = $("#battle-log").scrollHeight;
    toast({ type: "success", title: a[0], msg: "已执行战斗动作（原型演示）。", timeout: 2200 });
  }
  /* ---------------- 奥义演出（移植自卡内「大招演出」界面） ---------------- */
  var ULT_BG_BASE = "https://cdn.jsdelivr.net/gh/ayunsama/iseria-avatars@main/ults/";
  var ULT_SCHOOL_BG = { "武技": "武技.jpg", "元素": "元素.jpg", "圣光": "圣光.jpg", "暗能": "暗能.jpg", "死灵": "死灵.jpg", "召唤": "召唤.jpg", "符文": "符文.jpg", "塑能": "塑能.jpg" };
  var ULT_MONO = { "武技": "武", "元素": "元", "圣光": "圣", "暗能": "暗", "死灵": "冥", "召唤": "召", "符文": "纹", "塑能": "能" };
  var ultOverlay = null;

  function normUltSchool(s) {
    s = String(s || "");
    for (var key in ULT_SCHOOL_BG) { if (s.indexOf(key) !== -1) return key; }
    return "武技";
  }
  /* 解析 <奥义演出> 标签的 KV 文本（键序：持有者→奥义名→流派→台词→消耗） */
  function parseUltKV(text) {
    var rec = {};
    String(text || "").replace(/\u00a0/g, " ").split(/\r?\n/).forEach(function (line) {
      line = line.trim();
      if (!line) return;
      var ci = line.search(/[:：]/);
      if (ci <= 0) return;
      var k = line.slice(0, ci).trim(), v = line.slice(ci + 1).trim();
      if (k && v) rec[k] = v;
    });
    if (!rec["持有者"] && !rec["奥义名"]) return null;
    var out = {
      holder: rec["持有者"] || rec["角色"] || "",
      name: rec["奥义名"] || rec["名称"] || "未名之奥义",
      school: rec["流派"] || "",
      quote: rec["台词"] || rec["咏唱"] || "",
      cost: rec["消耗"] || "",
      av: ""
    };
    if (rec["消耗SP"] || rec["消耗MP"]) {
      out.sp = parseInt(rec["消耗SP"] || "0", 10) || 0;
      out.mp = parseInt(rec["消耗MP"] || "0", 10) || 0;
    }
    var h = heroOf(out.holder);
    if (!h && out.holder) {
      h = D.HEROES.filter(function (x) { return out.holder.indexOf(x.name) >= 0 || x.name.indexOf(out.holder) >= 0; })[0] || null;
    }
    out.av = h ? h.id : "";
    return out;
  }
  /* 当前旅人可演出的奥义：缔结英灵则用其奥义，否则用主角奥义 */
  /* 当前旅人可演出的奥义：① 自身在世界书中获得的传承（资产与能力.奥义）
     ② 所缔结英灵的残响奥义；两者皆无 → null（尚未领悟，绝不预置主角奥义） */
  function pickUlt() {
    var p = D.HERO_PC;
    var own = p.ults && typeof p.ults === "object" ? Object.keys(p.ults) : [];
    if (own.length) {
      var k = own[0];
      var v = p.ults[k] || {};
      return {
        id: "ult_own", name: k, holder: pcName(),
        school: v.流派 || v.系别 || "", quote: v.台词 || "",
        sp: v["消耗SP"] || v.SP || 0, mp: v["消耗MP"] || v.MP || 0,
        desc: v.描述 || v.效果 || ""
      };
    }
    var h = heroOf(p.spiritName);
    if (h) {
      var u = D.ULTS.filter(function (x) { return x.av === h.id; })[0];
      if (u) return u;
    }
    return null;
  }
  function closeUlt() {
    if (!ultOverlay) return;
    var node = ultOverlay;
    ultOverlay = null;
    if (node._timer) clearTimeout(node._timer);
    if (node.parentNode) node.parentNode.removeChild(node);
  }
  /* 入参：ULTS 记录对象 / <奥义演出> 标签原始文本 / null（空态） */
  function showUltimate(rawOrRec) {
    if (ultOverlay) closeUlt();
    var rec = null, broken = false;
    if (rawOrRec == null) { rec = null; }
    else if (typeof rawOrRec === "string") { rec = parseUltKV(rawOrRec); if (!rec) broken = true; }
    else { rec = rawOrRec; }

    var overlay = el("div", "ult-overlay");
    overlay.style.zIndex = 200;
    if (broken) {
      overlay.innerHTML = '<div class="ult-fx-empty">※ 演出损坏 ※</div>';
    } else if (!rec) {
      overlay.innerHTML = '<div class="ult-fx-empty">─ 奥义未至 ─</div>';
    } else {
      var school = normUltSchool(rec.school);
      var holder = rec.holder || "";
      var name = rec.name || "未名之奥义";
      var quote = rec.quote || "";
      var cost = (rec.sp != null || rec.mp != null)
        ? ("SP " + (rec.sp || 0) + " / MP " + (rec.mp || 0))
        : (rec.cost || "");
      var avUrl = rec.av ? ("assets/heroes/" + rec.av + ".png") : "";
      var faceStyle = "";
      if (avUrl) {
        var im = new Image();
        im.onload = function () {
          var face = overlay.querySelector(".ult-fx-face");
          var mono = overlay.querySelector(".ult-fx-mono");
          if (!face) return;
          face.style.backgroundImage = 'url("' + avUrl + '")';
          if (mono) mono.style.display = "none";
        };
        im.src = avUrl;
      }
      overlay.innerHTML =
        '<div class="ult-fx" data-school="' + school + '">' +
        '<div class="ult-fx-open"></div>' +
        '<div class="ult-fx-bg" style="background-image:url(\'' + ULT_BG_BASE + encodeURIComponent(ULT_SCHOOL_BG[school]) + '\')"></div>' +
        '<div class="ult-fx-lines"></div>' +
        '<div class="ult-fx-glow"></div>' +
        '<div class="ult-fx-body">' +
        '<div class="ult-fx-name">' + esc(name) + "</div>" +
        (quote ? '<div class="ult-fx-quote">「' + esc(quote) + '」</div>' : "") +
        '<div class="ult-fx-meta">' +
        (cost ? '<span class="ult-fx-cost">' + esc(cost) + "</span>" : "") +
        '<span class="ult-fx-holder">' + (holder ? "✦ " + esc(holder) + " ✦" : "") + "</span>" +
        "</div></div>" +
        '<div class="ult-fx-face"><span class="ult-fx-mono">' + (ULT_MONO[school] || "奥") + "</span></div>" +
        "</div>" +
        '<p class="ult-skip">点击任意处 / Esc 跳过演出</p>';
    }
    document.body.appendChild(overlay);
    ultOverlay = overlay;
    overlay.addEventListener("click", closeUlt);
    overlay._timer = setTimeout(closeUlt, broken || !rec ? 1400 : 5400);
    if (rec && !broken) {
      toast({ type: "danger", title: "奥义演出", msg: rec.name + " 已发动" + (rec.holder ? "（" + rec.holder + "）" : "") + "。", timeout: 3200 });
    }
  }
  /* <战斗结算> 标签到达：原文作为战斗日志条目灌入战斗界面（tavern-ui 调用） */
  /* <战斗结算> 标签到达：原文作为战斗日志条目灌入战斗界面（tavern-ui 调用）。
     敌情只从标签原文里「读出来」，读不到的字段一律留空 —— 绝不代引擎编造数值。 */
  function showCombatTag(text, enemyData) {
    var t = stripThoughts(String(text || "")).trim();
    /* 结构化敌情优先：<enemy_data> 里有名称/HP/等阶，比从结算正文里抠名字可靠得多。
       两块都缺时才算「无敌情」，界面退回「战斗中」空态。 */
    var ed = (ST.enemyFromData && enemyData) ? ST.enemyFromData(enemyData) : null;
    if (!t && !(ed && ed.name)) return;
    combatEngaged = true;
    /* 魔王遭遇：从标签原文识别（不编造）—— 命中「奥姆尼斯 / 魔王」即切到魔王立绘，
       并尝试读出台阶（阶段 N / 镜像之影 / 奥术虚影 / 绝望相）；未命中的新遭遇则退回通用敌情。 */
    var isDemon = /奥姆尼斯|渊核/.test(t) || /魔王/.test(t);
    if (isDemon) {
      demonEngaged = true;
      demonPhase = demonPhaseFromText(t);
      combatEnemy = null;
    } else {
      demonEngaged = false;
    }
    if (!demonEngaged) {
      /* 名字与血条只从标签里读，读不到就留空（界面退回「战斗中」空态 / 显示以结算文本为准）。
         解析规则统一放在 ST.enemyFromData / ST.combatEnemyName，方便单测覆盖。
         同名敌人要就地刷新 HP —— 早先只在 combatEnemy 为空时建卡，
         于是第二回合的掉血永远进不来，血条纹丝不动。 */
      var name = (ed && ed.name) || (combatEnemy && combatEnemy.name) ||
        (ST.combatEnemyName ? ST.combatEnemyName(t) : "");
      if (name) {
        var same = !!(combatEnemy && combatEnemy.name === name);
        var prev = same ? combatEnemy : {};
        var pickOr = function (v, k) { return v != null && v !== "" ? v : (same ? prev[k] : ""); };
        combatEnemy = {
          name: name,
          /* form 是「形态」（二阶段/拟态之类），等阶不往这里塞 —— 会被渲染成「形态：普通」 */
          form: pickOr(ed && ed.form, "form"),
          hp: pickOr(ed && ed.hp, "hp"),
          hpMax: pickOr(ed && ed.hpMax, "hpMax"),
          tier: pickOr(ed && ed.tier, "tier"),
          level: pickOr(ed && ed.level, "level"),
          att: pickOr(ed && ed.att, "att"),
          def: pickOr(ed && ed.def, "def"),
          init: pickOr(ed && ed.init, "init"),
          count: pickOr(ed && ed.count, "count"),
          phase: same ? (prev.phase || 1) : 1, phaseTotal: 3
        };
      }
    }
    /* 先攻轨道的数据源就是这段结算原文，存下来给 ST.parseInitiative 解析 */
    if (t) {
      combatText = t;
      combatSettleSeq += 1;
      combatRound = combatSettleSeq;
    }
    /* 只有敌情块、没有结算块时不要往日志里塞一条空行 */
    if (t) {
      combatLog.push({
        who: "战斗结算",
        text: esc(t).replace(/\n/g, "<br>"),
        cls: "settle"
      });
    }
    renderCombat();
    var log = $("#battle-log");
    if (log) log.scrollTop = log.scrollHeight;
  }
  /* 从战斗结算原文读出魔王阶段（读不到就沿用当前阶段，不猜） */
  function demonPhaseFromText(t) {
    if (/绝望相|终焉决战|万骸|残骸拼接/.test(t)) return 3;
    if (/奥术虚影|万象术核|渊术|术核|虚影/.test(t)) return 2;
    if (/镜像之影|万象拟态|拟态|镜像|人影/.test(t)) return 1;
    var m = t.match(/阶段\s*([123一二三])/);
    if (m) return ({ "1": 1, "2": 2, "3": 3, "一": 1, "二": 2, "三": 3 })[m[1]];
    return demonPhase;
  }

  /* ---------------- 图鉴 ---------------- */
  /* 势力 / 组织 → 徽记（assets/badges/<id>.png）；未收录的自动无图标 */
  var FACTION_BADGE = {
    "阿尔比恩王国": "albion", "奥尔德南帝国": "empire", "卡兰蒂亚合众城邦": "kallantia",
    "艾瑟尔邦联": "aether", "乌尔坎": "ulkan", "希尔凡蒂尔": "silvantir",
    "涅瑞廷": "nereitin",
    "圣光神教会": "church", "时钟塔": "clocktower", "魔女会": "witches"
  };
  function renderCodex() {
    var keys = Object.keys(D.CODEX);
    $("#codex-tabs").innerHTML = keys.map(function (k) {
      return '<button class="ptab' + (S.codexTab === k ? " is-active" : "") + '" data-codex="' + k + '" type="button">' +
        esc(k) + '<span class="cnt">' + D.CODEX[k].length + "</span></button>";
    }).join("");
    $$("#codex-tabs .ptab").forEach(function (b) {
      b.addEventListener("click", function () { S.codexTab = b.getAttribute("data-codex"); renderCodex(); });
    });
    var list = D.CODEX[S.codexTab] || [];
    $("#codex-grid").innerHTML = list.map(function (c, i) {
      var bid = FACTION_BADGE[c.name];
      var bimg = bid ? '<img class="codex-badge" src="assets/badges/' + bid + '.png" alt="" loading="lazy" onerror="this.remove();">' : "";
      return '<article class="codex-card" id="codex-' + i + '"><div class="cat">' + esc(S.codexTab) + "</div>" +
        "<h3>" + bimg + esc(c.name) + "</h3><p>" + esc(c.desc) + "</p>" +
        '<span class="flourish">' + icon("i-crest") + "</span></article>";
    }).join("");
    $$("#codex-grid .codex-card").forEach(function (card, i) {
      card.addEventListener("click", function () {
        openModal({ eyebrow: S.codexTab, title: list[i].name, body: "<p>" + esc(list[i].desc) + "</p>" });
      });
    });
  }

  /* ---------------- 设置 ---------------- */
  function renderSettings() {
    function row(id, name, desc, on) {
      return '<div class="setting-row"><div class="setting-main"><div class="setting-name">' + name + '</div><div class="setting-desc">' + desc + "</div></div>" +
        '<button class="switch' + (on ? " on" : "") + '" id="' + id + '" type="button" role="switch" aria-checked="' + (on ? "true" : "false") + '"></button></div>';
    }
    var layout = $("#settings-layout");
    /* 接口凭证：从酒馆设置（IndexedDB）读，未就绪时退回空值 */
    var apiCfg = (function () {
      try { return (window.TAVERN.store.state.settings || {}).api || {}; } catch (e) { return {}; }
    })();
    var hosts = (window.ST && window.ST.API_HOSTS) || [];
    /* 世界书条目数按实际载入量统计（不要在界面上写死，删改条目后会不准） */
    var lbCount = 0;
    try {
      lbCount = (window.TAVERN.store.state.lorebooks || []).reduce(function (n, b) { return n + ((b.entries || []).length); }, 0);
    } catch (e) { lbCount = 0; }
    var lbLabel = lbCount ? lbCount + " 条" : "载入中…";
    var hostOpts = hosts.map(function (h) { return '<option value="' + h.url + '">' + h.name + "</option>"; }).join("");
    /* 快捷填入按钮按面板分组（主接口 / 次 API 各一组，互不串台） */
    function hostChipsFor(target) {
      return hosts.map(function (h) {
        return '<button class="pill host-pick" type="button" data-target="' + target + '" data-host="' + h.url + '">' + h.name + "</button>";
      }).join("");
    }
    var secCfg = apiCfg.secondary || {};
    var agentCfg = (function () {
      try { return (window.TAVERN.store.state.settings || {}).agent || {}; } catch (e) { return {}; }
    })();
    layout.innerHTML =
      /* 接口与模型放最前：密钥入口必须一眼可见 */
      '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-lock") + "接口与模型" +
      '<span class="pill gold" style="margin-left:auto">开跑的前提</span></h2></div>' +
      '<p class="hint" style="margin:0 0 12px">支持任意 <b>OpenAI 兼容</b>接口 —— DeepSeek / OpenAI / 硅基流动 / 通义 / 自建中转 / 本地 Ollama 都行。' +
      "填好「服务地址 + 密钥」即自动载入模型列表，不必手写模型名。</p>" +
      '<div class="set-form">' +
      '<label class="set-field set-field-wide"><span>服务地址<i class="set-req">任意 OpenAI 兼容端点，可自由填写</i></span>' +
      '<input id="gs-baseurl" type="text" list="gs-hosts" autocomplete="off" spellcheck="false" placeholder="https://api.deepseek.com/v1" value="' + esc(apiCfg.baseUrl || "") + '" />' +
      '<datalist id="gs-hosts">' + hostOpts + "</datalist></label>" +
      '<label class="set-field set-field-wide"><span>API Key<i class="set-req">只存在你本机的浏览器里，不会上传</i></span>' +
      '<span class="set-keywrap"><input id="gs-apikey" type="password" autocomplete="off" spellcheck="false" placeholder="sk-…" value="' + esc(apiCfg.apiKey || "") + '" />' +
      '<button class="set-eye" id="gs-eye" type="button">显示</button></span></label>' +
      '<label class="set-field set-field-wide"><span>模型<i class="set-req">填完上面两项会自动载入</i></span>' +
      '<input id="gs-model" type="text" list="gs-model-list" autocomplete="off" spellcheck="false" placeholder="填好服务地址与密钥后自动载入，也可手填" value="' + esc(apiCfg.model || "") + '" />' +
      '<datalist id="gs-model-list"></datalist></label>' +
      "</div>" +
      '<div class="set-actions">' +
      '<button class="btn btn-ghost" id="gs-load" type="button">获取模型列表</button>' +
      '<button class="btn btn-ghost" id="gs-test" type="button">测试连接</button>' +
      '<button class="btn btn-ghost" id="gs-clear" type="button">清空</button>' +
      '<span class="set-note" id="gs-note"></span>' +
      "</div>" +
      '<div class="set-hosts"><span class="set-hosts-lbl">快捷填入</span><span class="chip-row">' + hostChipsFor("main") + "</span></div>" +
      "</div>" +

      /* Agent 专用接口：Agent / 审查 / 压缩都走次 API，未启用则回落主接口 */
      '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-spark") + "Agent 模式与次 API" +
      '<span class="pill arcane" style="margin-left:auto">Agent 专用接口</span></h2></div>' +
      '<p class="hint" style="margin:0 0 12px">Agent（世界书检索 + 输出审查 + 上下文压缩）调用的是 <b>次 API</b>，可以让它跑在更便宜的模型上、不占主模型额度；' +
      "不启用次 API 时直接回落主接口。<b>次 API 的地址与密钥留空也会回落主接口</b>，所以只填主接口也能开 Agent。</p>" +
      '<div class="set-form">' +
      '<label class="set-check set-field-wide"><input type="checkbox" id="ga-en" ' + (secCfg.enabled ? "checked" : "") + ' /><span>启用次 API（Agent / 审查 / 压缩跑在它上面）</span></label>' +
      '<label class="set-field set-field-wide"><span>次 API 服务地址<i class="set-req">任意 OpenAI 兼容端点，留空则用主接口地址</i></span>' +
      '<input id="ga-baseurl" type="text" list="ga-hosts" autocomplete="off" spellcheck="false" placeholder="https://api.deepseek.com/v1" value="' + esc(secCfg.baseUrl || "") + '" />' +
      '<datalist id="ga-hosts">' + hostOpts + "</datalist></label>" +
      '<label class="set-field set-field-wide"><span>次 API Key<i class="set-req">留空则沿用主接口的 Key</i></span>' +
      '<span class="set-keywrap"><input id="ga-apikey" type="password" autocomplete="off" spellcheck="false" placeholder="留空 = 用主接口的 Key" value="' + esc(secCfg.apiKey || "") + '" />' +
      '<button class="set-eye" id="ga-eye" type="button">显示</button></span></label>' +
      '<label class="set-field set-field-wide"><span>次 API 模型<i class="set-req">填完上面两项自动载入</i></span>' +
      '<input id="ga-model" type="text" list="ga-model-list" autocomplete="off" spellcheck="false" placeholder="填好地址与密钥后自动载入" value="' + esc(secCfg.model || "") + '" />' +
      '<datalist id="ga-model-list"></datalist></label>' +
      '<label class="set-field set-field-wide"><span>Agent 模型<i class="set-req">留空 = 用上面的次 API 模型；再回落主接口模型</i></span>' +
      '<input id="ga-agent-model" type="text" list="ga-model-list" autocomplete="off" spellcheck="false" placeholder="留空即用次 API 的模型" value="' + esc(agentCfg.model || "") + '" /></label>' +
      "</div>" +
      '<div class="set-actions">' +
      '<button class="btn btn-ghost" id="ga-load" type="button">获取模型列表</button>' +
      '<button class="btn btn-ghost" id="ga-test" type="button">测试连接</button>' +
      '<span class="set-note" id="ga-note"></span>' +
      "</div>" +
      '<label class="set-check"><input type="checkbox" id="ga-agent-en" ' + (agentCfg.enabled ? "checked" : "") + ' /><span>开启 Agent 模式（世界书改由 Agent 按剧情检索后注入）</span></label>' +
      '<label class="set-check"><input type="checkbox" id="ga-agent-review" ' + (agentCfg.review ? "checked" : "") + ' /><span>开启输出审查（按规则条目核查战斗轮 / 鉴定 / 输出格式）</span></label>' +
      '<div class="setting-row"><div class="setting-main"><div class="setting-name">新增世界书条目落点</div><div class="setting-desc">「历史之后（推荐）」任何新增都不打断已缓存的历史前缀，缓存命中率高；「紧跟头部世界书」仅在新增极少时才可能更省。</div></div>' +
      '<select id="ga-agent-placement"><option value="tail"' + (agentCfg.deltaPlacement !== "prefix" ? " selected" : "") + '>历史之后（推荐）</option><option value="prefix"' + (agentCfg.deltaPlacement === "prefix" ? " selected" : "") + '>紧跟头部世界书</option></select></div>' +
      '<div class="set-hosts"><span class="set-hosts-lbl">快捷填入</span><span class="chip-row">' + hostChipsFor("sec") + "</span></div>" +
      "</div>" +

      '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-eye") + "外观与可读性</h2></div>" +
      row("set-theme", "羊皮纸主题", "以浅色羊皮纸与墨色文字呈现，适合长时间阅读。", S.theme === "parchment") +
      row("set-motion", "角色与界面动效", "微交互动画、背景粒子与打字机效果。", !$("body").classList.contains("no-motion")) +
      '<div class="setting-row"><div class="setting-main"><div class="setting-name">正文字号</div><div class="setting-desc">调整全局基础字号（12 ~ 18px）。</div></div>' +
      '<input class="slider" id="set-font" type="range" min="12" max="18" step="1" value="15" aria-label="字号" /></div>' +
      "</div>" +

      '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-lock") + "DLC 门控" +
      '<span class="pill" style="margin-left:auto">默认全部关闭</span></h2></div>' +
      '<p class="hint" style="margin:0 0 10px">以下扩展世界默认不参与叙事，开启后才会载入对应的世界书条目、出身与职业。</p>' +
      '<div class="dlc-strip">' + D.HALL.dlcs.map(function (d) {
        return '<span class="dlc-thumb"><img src="assets/dlc/' + d.id + '.webp" alt="" loading="lazy" onerror="this.parentNode.remove();"><b>' + esc(d.name) + "</b></span>";
      }).join("") + "</div>" +
      D.HALL.dlcs.map(function (d) { return row("dlc-" + d.id, d.name, d.desc, !!S.dlc[d.id]); }).join("") +
      "</div>" +

      '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-scroll") + "主线与叙事</h2></div>" +
      row("set-mainline", "主线世界动态", "关闭后主线章节与纪元触发器暂停推进。", S.mainlineOn) +
      row("set-cg", "场景插图", "在叙事中启用场景插图。", true) +
      "</div>" +

      '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-grid") + "世界书状态</h2></div>" +
      '<table class="stat-table">' +
      "<tr><td>卡名 / 版本</td><td>伊瑟利亚大陆3.7</td></tr>" +
      "<tr><td>世界书条目</td><td>" + lbLabel + "</td></tr>" +
      "<tr><td>界面 / 正则</td><td>32 / 40</td></tr>" +
      "<tr><td>脚本</td><td>14 个</td></tr>" +
      "<tr><td>英灵 / 神明</td><td>" + D.HEROES.length + " / " + D.GODS.length + "</td></tr>" +
      "<tr><td>存档位</td><td>1 号 · 序章</td></tr>" +
      "</table></div>" +

      '<div class="panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-info") + "关于</h2></div>" +
      '<p style="font-size:13px;line-height:1.8">伊瑟利亚大陆 · 星辉魔典 —— 第五次魔王降世的前夜，与十二柱英灵缔结契约，在史诗的扉页写下你的传说。</p>' +
      '<div class="divider"></div>' +
      '<div class="chip-row"><span class="pill gold">日式西幻</span><span class="pill arcane">十二柱英灵</span><span class="pill ok">' + (lbCount ? lbCount + " 条世界书" : "世界书待载入") + '</span><span class="pill">骰子判定</span></div>' +
      "</div>";

    bindSwitch("set-theme", function (on) { setTheme(on ? "parchment" : "dark"); });
    bindSwitch("set-motion", function (on) { $("body").classList.toggle("no-motion", !on); if (!on) initMotes(); });
    bindSwitch("dlc-sheep", function (on) {
      S.dlc.sheep = on;
      renderHall();
      toast({ type: "info", title: "咩咩大陆", msg: on ? "已开启——远海之外的童话大陆载入世界书条目。" : "已关闭。" });
    });
    bindSwitch("dlc-yan", function (on) {
      S.dlc.yan = on;
      renderHall();
      toast({ type: "info", title: "大炎王朝", msg: on ? "已开启——极东龙之半岛与龙脉共治载入叙事。" : "已关闭。" });
    });
    bindSwitch("dlc-ifend", function (on) {
      S.dlc.ifend = on;
      if (on !== S.ifLine) toggleIfLine();
      renderHeroes(); renderHud(); renderHall();
      toast({ type: "info", title: "终焉纪元", msg: on ? "已开启（终焉纪元专属出身、职业与英灵解锁）。" : "已关闭。" });
    });
    bindSwitch("set-mainline", function (on) { S.mainlineOn = on; toast({ type: "info", title: "主线世界动态", msg: on ? "已恢复。" : "已暂停。" }); });
    bindSwitch("set-cg", function (on) { toast({ type: "info", title: "场景 CG", msg: on ? "已启用。" : "已停用。" }); });

    $("#set-font").addEventListener("input", function (e) {
      document.documentElement.style.setProperty("--font-base", e.target.value + "px");
      document.body.style.fontSize = e.target.value + "px";
    });

    bindApiPanel();
    bindAgentPanel();
  }

  /* ---------------- 接口与模型（密钥入口） ----------------
     ① 服务地址可填任意 OpenAI 兼容端点，界面不预设厂商；
     ② 填完「地址 + 密钥」自动拉取模型列表并填入，不必手写模型名；
     ③ 改动即时落库（存本机 IndexedDB），下次打开自动带出。 */
  function bindApiPanel() {
    var urlEl = $("#gs-baseurl"), keyEl = $("#gs-apikey"), modelEl = $("#gs-model");
    var listEl = $("#gs-model-list"), noteEl = $("#gs-note");
    if (!urlEl || !keyEl || !modelEl) return;

    function apiStore() { return (window.TAVERN && window.TAVERN.store) || null; }
    function setNote(text, kind) {
      if (!noteEl) return;
      noteEl.textContent = text || "";
      noteEl.className = "set-note" + (kind ? " is-" + kind : "");
    }
    function persist() {
      var st = apiStore();
      if (!st || !st.updateSettings) return;
      var cur = (st.state.settings || {}).api || {};
      st.updateSettings({ api: Object.assign({}, cur, {
        baseUrl: urlEl.value.trim(), apiKey: keyEl.value.trim(), model: modelEl.value.trim()
      }) }).catch(function () {});
    }
    async function loadModels(auto) {
      var url = urlEl.value.trim(), key = keyEl.value.trim();
      if (!url) { setNote("请先填写服务地址", "warn"); return; }
      if (!window.ST || !window.ST.fetchModels) { setNote("接口模块未就绪", "err"); return; }
      setNote(auto ? "正在自动载入模型…" : "获取中…");
      var r = await window.ST.fetchModels({ baseUrl: url, apiKey: key });
      if (listEl) {
        listEl.innerHTML = (r.models || []).map(function (m) {
          return '<option value="' + esc(m) + '"></option>';
        }).join("");
      }
      if (r.source === "remote") setNote("已载入 " + r.models.length + " 个模型 · 点模型框即可下拉选择", "ok");
      else setNote("远端未响应" + (r.error ? "（" + r.error + "）" : "") + " · 已列出常见模型名，也可手填", "warn");
    }
    function maybeAuto() {
      persist();
      if (urlEl.value.trim() && keyEl.value.trim()) loadModels(true);
    }
    urlEl.addEventListener("change", maybeAuto);
    keyEl.addEventListener("change", maybeAuto);
    modelEl.addEventListener("change", persist);

    var eye = $("#gs-eye");
    if (eye) eye.addEventListener("click", function () {
      var show = keyEl.type === "password";
      keyEl.type = show ? "text" : "password";
      eye.textContent = show ? "隐藏" : "显示";
    });
    var btnLoad = $("#gs-load");
    if (btnLoad) btnLoad.addEventListener("click", function () { persist(); loadModels(false); });
    var btnTest = $("#gs-test");
    if (btnTest) btnTest.addEventListener("click", async function () {
      persist();
      setNote("测试中…");
      var r = await window.ST.testConnection({ baseUrl: urlEl.value.trim(), apiKey: keyEl.value.trim(), model: modelEl.value.trim() });
      if (r.ok) setNote("连接成功（HTTP " + r.status + "）", "ok");
      else setNote("失败：" + (r.error || ("HTTP " + r.status + " " + (r.errorBody || ""))), "err");
    });
    var btnClear = $("#gs-clear");
    if (btnClear) btnClear.addEventListener("click", function () {
      urlEl.value = ""; keyEl.value = ""; modelEl.value = "";
      if (listEl) listEl.innerHTML = "";
      persist();
      setNote("已清空，可换一家服务商重新填写", "warn");
    });
    $$('.host-pick[data-target="main"]').forEach(function (b) {
      b.addEventListener("click", function () {
        urlEl.value = b.getAttribute("data-host") || "";
        persist();
        if (keyEl.value.trim()) loadModels(true);
        else setNote("已填入服务地址 · 再填 API Key 就会自动载入模型", "warn");
      });
    });
    /* 打开设置即自动载入一次；地址为空不发请求（避免无谓的 401 噪音） */
    if (urlEl.value.trim()) loadModels(true);
  }

  /* ---------------- Agent 模式与次 API ----------------
     取值优先级（见 agent.js / compaction.js 的 resolveEndpoint）：
       接口：次 API 启用 → 次 API（地址 / 密钥留空则回落主接口）；否则主接口
       模型：Agent 模型 > 次 API 模型 > 主接口模型 */
  function bindAgentPanel() {
    var enEl = $("#ga-en"), urlEl = $("#ga-baseurl"), keyEl = $("#ga-apikey"), modelEl = $("#ga-model");
    var agentModelEl = $("#ga-agent-model"), listEl = $("#ga-model-list"), noteEl = $("#ga-note");
    var agEn = $("#ga-agent-en"), agReview = $("#ga-agent-review");
    if (!urlEl || !keyEl || !modelEl) return;

    function settings() {
      try { return (window.TAVERN.store.state.settings || {}); } catch (e) { return {}; }
    }
    function setNote(text, kind) {
      if (!noteEl) return;
      noteEl.textContent = text || "";
      noteEl.className = "set-note" + (kind ? " is-" + kind : "");
    }
    function persist() {
      var st = window.TAVERN && window.TAVERN.store;
      if (!st || !st.updateSettings) return;
      var s = settings();
      var api = s.api || {};
      var sec = Object.assign({}, api.secondary || {});
      sec.enabled = !!(enEl && enEl.checked);
      sec.baseUrl = urlEl.value.trim();
      sec.apiKey = keyEl.value.trim();
      sec.model = modelEl.value.trim();
      var agent = Object.assign({}, s.agent || {});
      if (agentModelEl) agent.model = agentModelEl.value.trim();
      if (agEn) agent.enabled = agEn.checked;
      if (agReview) agent.review = agReview.checked;
      var agPl = $("#ga-agent-placement");
      if (agPl) agent.deltaPlacement = agPl.value === "prefix" ? "prefix" : "tail";
      st.updateSettings({
        api: Object.assign({}, api, { secondary: sec }),
        apiMode: sec.enabled ? "dual" : "single",
        agent: agent
      }).catch(function () {});
    }
    async function loadModels(auto) {
      var url = urlEl.value.trim();
      if (!url) { setNote("次 API 地址留空即沿用主接口地址；也可在此单独填一家", "warn"); return; }
      if (!window.ST || !window.ST.fetchModels) { setNote("接口模块未就绪", "err"); return; }
      setNote(auto ? "正在自动载入模型…" : "获取中…");
      /* 次 API 未填 Key 时用主接口的 Key 去拉（与运行时的回落逻辑一致） */
      var key = keyEl.value.trim() || (settings().api || {}).apiKey || "";
      var r = await window.ST.fetchModels({ baseUrl: url, apiKey: key });
      if (listEl) {
        listEl.innerHTML = (r.models || []).map(function (m) {
          return '<option value="' + esc(m) + '"></option>';
        }).join("");
      }
      if (r.source === "remote") setNote("已载入 " + r.models.length + " 个模型 · 点模型框即可下拉选择", "ok");
      else setNote("远端未响应" + (r.error ? "（" + r.error + "）" : "") + " · 已列出常见模型名，也可手填", "warn");
    }
    function maybeAuto() {
      persist();
      if (urlEl.value.trim()) loadModels(true);
    }
    urlEl.addEventListener("change", maybeAuto);
    keyEl.addEventListener("change", maybeAuto);
    modelEl.addEventListener("change", persist);
    if (agentModelEl) agentModelEl.addEventListener("change", persist);
    [enEl, agEn, agReview].forEach(function (el) { if (el) el.addEventListener("change", persist); });

    var eye = $("#ga-eye");
    if (eye) eye.addEventListener("click", function () {
      var show = keyEl.type === "password";
      keyEl.type = show ? "text" : "password";
      eye.textContent = show ? "隐藏" : "显示";
    });
    var btnLoad = $("#ga-load");
    if (btnLoad) btnLoad.addEventListener("click", function () { persist(); loadModels(false); });
    var btnTest = $("#ga-test");
    if (btnTest) btnTest.addEventListener("click", async function () {
      persist();
      setNote("测试中…");
      var key = keyEl.value.trim() || (settings().api || {}).apiKey || "";
      var r = await window.ST.testConnection({ baseUrl: urlEl.value.trim(), apiKey: key, model: modelEl.value.trim() });
      if (r.ok) setNote("连接成功（HTTP " + r.status + "）", "ok");
      else setNote("失败：" + (r.error || ("HTTP " + r.status + " " + (r.errorBody || ""))), "err");
    });
    $$('.host-pick[data-target="sec"]').forEach(function (b) {
      b.addEventListener("click", function () {
        urlEl.value = b.getAttribute("data-host") || "";
        persist();
        loadModels(true);
        setNote("已填入次 API 地址 · Key 留空即沿用主接口，也可单独填", "warn");
      });
    });
    if (urlEl.value.trim()) loadModels(true);
  }
  function bindSwitch(id, cb) {
    var sw = document.getElementById(id);
    if (!sw) return;
    sw.addEventListener("click", function () {
      var on = !sw.classList.contains("on");
      sw.classList.toggle("on", on);
      sw.setAttribute("aria-checked", on ? "true" : "false");
      if (cb) cb(on);
    });
  }
  function setTheme(t) {
    S.theme = t;
    document.body.classList.toggle("theme-parchment", t === "parchment");
  }

  /* ---------------- 右侧 HUD ---------------- */
  function renderHud() {
    var p = D.HERO_PC;
    var started = !!S.started;
    var EM = '<span class="hud-empty">—</span>';
    /* 顶栏世界状态：未启程时全部显示占位符，绝不残留默认值 */
    var scene = $("#chip-scene-value"), timeEl = $("#chip-time-value");
    if (scene) {
      var region = started ? (p.regionLabel || "") : "";
      var loc = started ? (p.loc || "") : "";
      scene.innerHTML = (region || loc) ? esc(region) + (loc ? " · " + esc(loc) : "") : EM;
    }
    if (timeEl) timeEl.innerHTML = (started && p.dateLabel) ? esc(p.dateLabel) : EM;
    var eg = $("#res-gold"), es = $("#res-silver"), ec = $("#res-copper");
    if (eg) eg.innerHTML = started ? fmt(p.money.gold) : EM;
    if (es) es.innerHTML = started ? fmt(p.money.silver) : EM;
    if (ec) ec.innerHTML = started ? fmt(p.money.copper) : EM;
    /* 残响 chip：未缔结英灵时整块隐藏（初始英灵为无） */
    var chipRes = $("#chip-resonance");
    var hasSpirit = started && !!p.spiritName;
    if (chipRes) chipRes.hidden = !hasSpirit;
    var er = $("#res-resonance"), sub = $("#res-bond-sub");
    if (er) er.textContent = hasSpirit ? p.resonance : 0;
    if (sub) sub.textContent = hasSpirit ? ("契约度 " + (p.spiritBond || 0)) : "未缔结英灵";
    var mr = $("#map-region-label");
    if (mr) mr.innerHTML = (started && (p.regionLabel || p.loc)) ? esc(p.regionLabel || p.loc) : EM;

    $("#hud-vitals").innerHTML =
      '<div class="v-top"><span class="v-avatar">' + (p.sig ? esc(p.sig) : "—") + '</span><div><div class="v-name">' + esc(p.name || "未命名旅人") + '</div>' +
      '<div class="v-sub">' + (started
        ? esc(p.race) + " · " + (p.cls ? esc(p.cls) + " · Lv" + p.totalLevel : "无职业")
        : "尚未创建角色") + "</div></div></div>" +
      '<div class="bars">' + (function () {
        var live = vitalsLive(p, started);
        return barRow("HP", "i-heart", "bar-hp", p.vitals.hp[0], p.vitals.hp[1], live) +
          barRow("MP", "i-drop", "bar-mp", p.vitals.mp[0], p.vitals.mp[1], live) +
          barRow("SP", "i-flame", "bar-sp", p.vitals.sp[0], p.vitals.sp[1], live);
      })() + "</div>";

    /* 四传奇羁绊皆为纪元英灵：未开启终焉纪元时整面板隐藏 */
    var bondPanel = $("#hud-bonds");
    if (bondPanel) bondPanel.hidden = !S.dlc.ifend;
    var bonds = LEGEND_BONDS;
    $("#bond-list").innerHTML = bonds.length
      ? bonds.map(function (b) {
          var h = heroOf(b[0]);
          return "<li>" + (h && h.img ? '<img class="bond-av" src="' + h.img + '" alt="' + esc(h.name) + '" loading="lazy" onerror="this.remove();">' : "") +
            '<span class="bond-name">' + b[0] + '</span><span class="bond-track"><i style="width:' + b[1] + '%"></i></span><span class="bond-val">' + b[1] + "</span></li>";
        }).join("")
      : '<li class="bond-empty">尚未与四传奇建立羁绊</li>';

    $("#feed-list").innerHTML = D.FEED.map(function (f) {
      return "<li><span>" + f.text + "</span><time>" + f.time + "</time></li>";
    }).join("");
  }

  /* ---------------- 创建大厅 ---------------- */
  function optBtn(kind, o, sel, extraCls) {
    /* 职业卡带徽章（assets/badges/<职业id>.png）；图缺失时静默移除，不破坏布局 */
    var badge = (kind === "cls" && /^[a-z0-9_]+$/.test(o.id))
      ? '<img class="hall-opt-badge" src="assets/badges/' + o.id + '.png" alt="" loading="lazy" onerror="this.remove();">'
      : "";
    return '<button class="hall-opt' + (sel ? " is-sel" : "") + (extraCls || "") + '" data-kind="' + kind + '" data-id="' + o.id + '" type="button">' +
      '<span class="hall-opt-name"><b class="hall-opt-label">' + badge + esc(o.name) + "</b>" + icon("i-check") + "</span>" +
      '<span class="hall-opt-desc">' + esc(o.desc) + "</span></button>";
  }
  function groupOpts(kind, list, selId) {
    // 按 group 字段分组渲染（无 group 的整组为一段）
    var groups = [];
    list.forEach(function (o) {
      var g = o.group || "";
      var last = groups[groups.length - 1];
      if (!last || last.g !== g) groups.push({ g: g, items: [o] });
      else last.items.push(o);
    });
    return groups.map(function (grp) {
      var head = grp.g ? '<div class="hall-sub-title">' + esc(grp.g) + '<span class="cnt">' + grp.items.length + "</span></div>" : "";
      return head + '<div class="hall-opts">' + grp.items.map(function (o) { return optBtn(kind, o, selId === o.id); }).join("") + "</div>";
    }).join("");
  }
  /* ---------------- 行囊 · 装备点数系统（移植原版 开局.html equipDB 机制） ---------------- */
  /* 职业系 → 装备组（原版 getClassGroup 的映射表，含 DLC / 乌尔坎变种） */
  var CLASS_GROUP = {
    melee: ["战士", "骑士", "狂战士", "圣殿骑士", "魔剑士", "战团武士", "血祭狂战士", "狂战团武士", "炎脉武士", "铁冠卫", "不死人", "连撞卫士", "绒毛骑士"],
    ranged: ["猎人", "斥候", "荒径猎手", "寻草射手"],
    magic: ["元素法师", "符文师", "塑能师", "死灵法师", "召唤师", "圣光法师", "魔导技师", "炎术士", "邪术师", "精灵术士"],
    divine: ["神官", "祭司", "荒灵祭司", "炎祖祭司", "咩语神官"],
    hybrid: ["药剂师", "德鲁伊", "魔兽使"]
  };
  function classGroupOf(name) {
    /* 元素法师·水·火 → 取点号前的职业基名（照搬世界书流派识别约定） */
    var base = String(name || "").split("·")[0];
    for (var g in CLASS_GROUP) if (CLASS_GROUP[g].indexOf(base) >= 0) return g;
    return "universal";
  }
  /* 职业页签图标：按职业系取矢量图标（空 id = 当前职业） */
  function jobIcon(id) {
    if (!id) return "i-crown";
    var g = classGroupOf(id);
    return ({ melee: "i-sword", ranged: "i-compass", magic: "i-wand", divine: "i-sun", hybrid: "i-spark" })[g] || "i-grid";
  }
  function hallJobName() {
    if (S.hall.clsCustom) return S.hall.clsCustom;
    var c = D.HALL.classes.filter(function (x) { return x.id === S.hall.cls; })[0];
    return c ? c.name : "";
  }
  function eqPointsMax() { return (Number(S.hall.totalLevel) || 1) * (D.HALL.equipPointsPerLevel || 5); }
  function eqSpent() {
    var n = 0;
    Object.keys(S.hall.equip || {}).forEach(function (id) {
      var it = D.equipById(id);
      if (it) n += it.cost * S.hall.equip[id];
    });
    return n;
  }
  function eqCount() {
    var n = 0;
    Object.keys(S.hall.equip || {}).forEach(function (id) { n += S.hall.equip[id] || 0; });
    return n;
  }
  /* 目录过滤：职业专属优先；浏览其他职业时只显示通用；否则按当前职业组 + 解锁等级 */
  function equipFiltered(cat) {
    var viewJob = S.hall.eqJob || hallJobName();
    var lvl = Number(S.hall.totalLevel) || 1;
    var group = classGroupOf(viewJob);
    return (D.EQUIP_DB[cat] || []).filter(function (it) {
      if (it.job) return it.job === viewJob && it.lvl <= lvl;
      if (it.lvl > lvl) return false;
      if (S.hall.eqJob) return it.group === "universal";
      if (it.group === "universal") return true;
      return it.group === group;
    });
  }
  var TIER_LABEL = { 1: "基础", 2: "进阶", 3: "顶级" };
  function equipCardHTML(it, spent, maxPts) {
    var owned = (S.hall.equip || {})[it.id] || 0;
    var canAfford = spent + it.cost <= maxPts;
    var rc = D.RARITY[it.rank] || "#9aa4b2";
    var stats = it.stats || {};
    var sParts = [];
    ["攻击力", "防御值", "攻击类型", "射程", "材质", "主属性"].forEach(function (k) {
      if (stats[k]) sParts.push((k === "攻击力" ? "⚔" : k === "防御值" ? "🛡+" : "") + stats[k]);
    });
    var affix = "";
    if (it.affixes && it.affixes.词条效果) {
      var keys = Object.keys(it.affixes.词条效果);
      if (keys.length) affix = "✦ " + keys.slice(0, 2).map(function (k) { return k + "：" + it.affixes.词条效果[k]; }).join("；");
    }
    return '<button class="eq-card' + (owned ? " is-owned" : "") + (canAfford ? "" : " is-poor") + '" data-kind="eq-buy" data-id="' + it.id + '" type="button" style="--rc:' + rc + '">' +
      '<span class="eq-card-top"><b class="eq-card-name">' + esc(it.name) + "</b>" +
      '<span class="eq-card-rank">' + esc(it.rank || "普通") + " · " + (TIER_LABEL[it.tier] || "") + "</span>" +
      (it.job ? '<span class="eq-card-job">' + esc(it.job) + "专属</span>" : "") + "</span>" +
      '<span class="eq-card-desc">' + esc(it.desc || "") + "</span>" +
      (sParts.length ? '<span class="eq-card-stats">' + esc(sParts.join(" | ")) + "</span>" : "") +
      (affix ? '<span class="eq-card-affix">' + esc(affix) + "</span>" : "") +
      '<span class="eq-card-foot"><span class="eq-lvl">Lv.' + it.lvl + " 起</span>" +
      '<span class="eq-cost">' + it.cost + " 点</span>" +
      (owned ? '<span class="eq-owned">已购 ×' + owned + "</span>" : (canAfford ? "" : '<span class="eq-poor">点数不足</span>')) +
      "</span></button>";
  }
  function equipListHTML() {
    if (S.hall.eqTab === "custom") return "";
    var list = equipFiltered(S.hall.eqTab);
    if (!list.length) return '<p class="hint eq-empty">当前职业与等级下暂无目录装备 —— 可换一个职业页签浏览，或使用「自定义装备」。</p>';
    var spent = eqSpent(), maxPts = eqPointsMax();
    return '<div class="eq-grid">' + list.map(function (it) { return equipCardHTML(it, spent, maxPts); }).join("") + "</div>";
  }
  /* 小队：把变量树里的 同伴 / 召唤物 / 契约兽 归一成列表（模型按剧情写入，界面只读） */
  function partyFromVars() {
    var out = [];
    var chat = null;
    try { chat = window.TAVERN && window.TAVERN.store && window.TAVERN.store.activeChat(); } catch (e) { chat = null; }
    var v = (chat && chat.variables) || {};
    var pc = v.主角 || {};
    [["同伴", "同伴"], ["召唤物", "召唤物"], ["契约兽", "契约兽"]].forEach(function (pair) {
      var box = pc[pair[0]] || {};
      if (!box || typeof box !== "object") return;
      Object.keys(box).forEach(function (nm) {
        var x = box[nm] || {};
        if (typeof x !== "object") return;
        out.push({
          名字: x.姓名 || nm,
          类别: pair[1],
          身份: x.身份 || x.职业 || x.种族 || "",
          关系: x.关系 || x.态度 || "",
          状态: x.状态 || (x.alive === false ? "已故" : ""),
          HP: x.HP || null,
          技能: Array.isArray(x.技能) ? x.技能 : (x.技能 ? [String(x.技能)] : []),
          备注: x.备注 || x.其它说明 || "",
          已故: x.alive === false
        });
      });
    });
    return out;
  }

  /* 同伴头像：先按名字找 COMPANIONS 素材，找不到用首字 */
  function partyAvatar(name) {
    var list = (D.COMPANIONS || []).filter(function (c) { return c.name === name || (c.alias || []).indexOf(name) >= 0; })[0];
    return list && list.img ? list.img : "";
  }

  /* 装备加成汇总：把已装备物品的「面板效果 / 附加词条」聚成可显示的加值。
     数值口径：防御值累加；属性与资源上限按「键名匹配 +N」解析；武器攻击骰原样展示。 */
  function equipBonus() {
    var p = D.HERO_PC;
    var out = { 防御值: 0, 属性: {}, 上限: { HP: 0, MP: 0, SP: 0 }, 武器: "", 件数: 0, 明细: [] };
    Object.keys(p.equipped || {}).forEach(function (slot) {
      var name = p.equipped[slot];
      if (!name) return;
      var it = (p.inventory || {})[name] || {};
      var st = it.面板效果 || it.stats || {};
      var af = it.附加词条 || it.affixes || {};
      out.件数++;
      var parts = [];
      if (st.防御值 != null) {
        var dv = parseInt(String(st.防御值).replace(/[^0-9-]/g, ""), 10);
        if (!isNaN(dv)) { out.防御值 += dv; parts.push("防御 +" + dv); }
      }
      if (st.攻击力) { out.武器 = String(st.攻击力); parts.push("攻击 " + st.攻击力); }
      /* 属性 / 资源上限：键名直接是「力量」「HP上限」等，值形如 +1 / 15% */
      var scan = {};
      Object.keys(st).forEach(function (k) { scan[k] = st[k]; });
      Object.keys(af).forEach(function (k) { scan[k] = af[k]; });
      Object.keys(scan).forEach(function (k) {
        var v = String(scan[k] == null ? "" : scan[k]);
        var m = /^([+\-]?\d+)\s*$/.exec(v.trim());
        if (!m) return;
        var n = parseInt(m[1], 10);
        if (!n) return;
        if (D.ATTR_KEYS.indexOf(k) >= 0) { out.属性[k] = (out.属性[k] || 0) + n; parts.push(k + (n > 0 ? "+" : "") + n); }
        else if (/HP.*上限|上限.*HP/.test(k)) { out.上限.HP += n; parts.push("HP上限+" + n); }
        else if (/MP.*上限|上限.*MP/.test(k)) { out.上限.MP += n; parts.push("MP上限+" + n); }
        else if (/SP.*上限|上限.*SP/.test(k)) { out.上限.SP += n; parts.push("SP上限+" + n); }
      });
      if (parts.length) out.明细.push({ 部位: slot, 名称: name, 加成: parts.join(" · ") });
    });
    return out;
  }

  /* 技能描述解析：原版写法「消耗 | 效果」或「[被动] 说明」——拆出类型与消耗 */
  function parseSkillDesc(desc) {
    var t = String(desc || "").trim();
    var type = "", cost = "";
    var mType = /^\[([^\]]+)\]\s*/.exec(t);
    if (mType) { type = mType[1]; t = t.slice(mType[0].length); }
    var mCost = /^((?:SP|MP|HP|信仰)\s*\d+(?:\s*\+\s*(?:SP|MP|HP|信仰)\s*\d+)*)\s*[|｜]\s*/i.exec(t);
    if (mCost) { cost = mCost[1].replace(/\s+/g, ""); t = t.slice(mCost[0].length); }
    else {
      var mCost2 = /^((?:SP|MP|HP|信仰)\s*\d+(?:\+\s*(?:SP|MP|HP|信仰)\s*\d+)*)\s*/i.exec(t);
      if (mCost2) {
        cost = mCost2[1].replace(/\s+/g, "");
        t = t.slice(mCost2[0].length);
        var mT2 = /^\[([^\]]+)\]\s*/.exec(t);
        if (mT2) { type = type || mT2[1]; t = t.slice(mT2[0].length); }
      }
    }
    if (!type && /被动/.test(t)) type = "被动";
    return { type: type, cost: cost, effect: t.trim() };
  }

  /* 队伍页：同伴 / 契约兽 / 召唤物 三类分组 */
  function renderParty() {
    var body = document.getElementById("party-body");
    if (!body) return;
    var all = partyFromVars();
    var groups = [
      { key: "同伴", title: "同伴", hint: "结下盟约、与你同行的角色" },
      { key: "契约兽", title: "契约兽", hint: "以契约缔结的兽类伙伴" },
      { key: "召唤物", title: "召唤物", hint: "临时或常驻的召唤单位" }
    ];
    body.innerHTML = groups.map(function (g) {
      var list = all.filter(function (x) { return x.类别 === g.key; });
      return '<div class="panel party-panel"><div class="panel-head"><h2 class="panel-title">' + icon("i-crown") + g.title +
        '<span class="pill" style="margin-left:auto">' + list.length + ' 名</span></h2></div>' +
        (list.length
          ? '<div class="party-grid">' + list.map(function (x) {
              var av = partyAvatar(x.名字);
              return '<div class="party-card' + (x.已故 ? " is-dead" : "") + '" data-party-name="' + esc(x.名字) + '" data-party-kind="' + esc(g.key) + '">' +
                '<div class="party-av">' + (av ? '<img src="' + esc(av) + '" alt="">' : "<span>" + esc(String(x.名字).slice(0, 1)) + "</span>") + "</div>" +
                '<div class="party-main"><div class="party-name">' + esc(x.名字) + "</div>" +
                '<div class="party-meta">' + esc([x.身份, x.状态].filter(Boolean).join(" · ") || "身份未定") + "</div></div>" +
                (x.关系 ? '<span class="party-tag">' + esc(x.关系) + "</span>" : "") +
                "</div>";
            }).join("") + "</div>"
          : '<p class="hint">' + g.hint + " —— 剧情中遇到并结下关系的会出现在这里。</p>") +
        "</div>";
    }).join("");
    bindPartyCards();
  }

  /* 同伴卡点击 → 详情弹窗 */
  function bindPartyCards() {
    var cards = document.querySelectorAll(".party-card");
    if (!cards.length) return;
    var party = partyFromVars();
    Array.prototype.forEach.call(cards, function (card) {
      if (card.dataset.bound) return;
      card.dataset.bound = "1";
      card.addEventListener("click", function () {
        var nm = card.getAttribute("data-party-name");
        var x = nm ? party.filter(function (y) { return y.名字 === nm; })[0] : party[Number(card.getAttribute("data-party"))];
        if (!x) return;
        var av = partyAvatar(x.名字);
        openModal({
          eyebrow: x.类别 + (x.已故 ? " · 已故" : ""),
          title: x.名字,
          body: '<div class="party-detail">' +
            '<div class="party-detail-av">' + (av ? '<img src="' + esc(av) + '" alt="">' : "<span>" + esc(String(x.名字).slice(0, 1)) + "</span>") + "</div>" +
            '<div class="party-detail-kv">' +
            '<div class="kv"><span class="kv-k">身份</span><span class="kv-v">' + (esc(x.身份) || "—") + "</span></div>" +
            '<div class="kv"><span class="kv-k">关系</span><span class="kv-v gold">' + (esc(x.关系) || "—") + "</span></div>" +
            '<div class="kv"><span class="kv-k">状态</span><span class="kv-v">' + (esc(x.状态) || "—") + "</span></div>" +
            (x.HP ? '<div class="kv"><span class="kv-k">HP</span><span class="kv-v">' + esc(String(x.HP.当前 || x.HP)) + " / " + esc(String(x.HP.最大 || "?")) + "</span></div>" : "") +
            (x.技能.length ? '<div class="kv"><span class="kv-k">技能</span><span class="kv-v">' + esc(x.技能.join("、")) + "</span></div>" : "") +
            '<div class="kv"><span class="kv-k">备注</span><span class="kv-v">' + (esc(x.备注) || "—") + "</span></div>" +
            "</div></div>",
          footer: '<button class="btn btn-ghost" data-close="1" type="button">关闭</button>'
        });
      });
    });
  }

  /* 头像更换：点身份档案头像 → 选图 → 压到 256px 内 → 存 p.avatar（随变量树同步） */
  function bindAvatarPicker() {
    var box = document.getElementById("char-avatar");
    var file = document.getElementById("char-avatar-file");
    if (!box || !file || box.dataset.bound) return;
    box.dataset.bound = "1";
    box.addEventListener("click", function () { file.click(); });
    file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      if (!f) return;
      if (f.size > 8 * 1024 * 1024) { toast({ type: "warn", title: "图片过大", msg: "请选择 8MB 以内的图片。" }); return; }
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var size = 256;
          var scale = Math.min(1, size / Math.max(img.width, img.height));
          var cv = document.createElement("canvas");
          cv.width = Math.max(1, Math.round(img.width * scale));
          cv.height = Math.max(1, Math.round(img.height * scale));
          cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
          D.HERO_PC.avatar = cv.toDataURL("image/jpeg", 0.86);
          saveSnapshot();
          syncHeroToVars();
          renderCharacter();
          toast({ type: "success", title: "头像已更换", msg: "已保存到本机存档与变量树。" });
        };
        img.onerror = function () { toast({ type: "warn", title: "图片无法读取", msg: "换一张试试。" }); };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(f);
    });
  }

  /* 装备位归一：原版目录的槽位 → 世界书九槽（双手/单手 → 主手；腿部 → 足部；其余同名） */
  function normalizeEquipSlot(slot) {
    var map = {
      "双手": "主手", "单手": "主手", "主手": "主手", "副手": "副手",
      "头部": "头部", "颈部": "颈部", "躯干": "躯干", "腿部": "足部",
      "手部": "手部", "足部": "足部", "腰部": "腰部", "戒指": "戒指",
      /* 目录与 Schema 里的粗粒度槽位（防具/饰品）落到具体槽 */
      "防具": "躯干", "饰品": "颈部", "衣服": "躯干", "护甲": "躯干"
    };
    return map[String(slot || "").trim()] || "无";
  }
  var EQ_TYPE_CN = { weapon: "武器", armor: "防具", accessory: "饰品", consumable: "消耗品", misc: "杂项" };
  var EQ_CAT_KEY = { "武器": "weapon", "防具": "armor", "饰品": "accessory", "消耗品": "consumable" };
  /* 物品大类 → 界面图标/类型（Schema 里的七类口径） */
  var ITEM_ICON_BY_CAT = { "武器": "i-sword", "防具": "i-shield", "饰品": "i-spark", "消耗品": "i-drop", "奇物": "i-crown", "技能书": "i-scroll", "素材": "i-branch", "任务": "i-quill" };
  var ITEM_TYPE_BY_CAT = { "武器": "武器", "防具": "防具", "饰品": "饰品", "消耗品": "消耗品", "奇物": "奇物", "技能书": "技能书", "素材": "素材", "任务": "任务", "一般物品": "杂项" };
  /* 变量树里的「物品栏」→ 界面可渲染的物品条目（七字段 Schema 直通 + 展示字段） */
  function normalizeSchemaInventory(raw) {
    var out = {};
    Object.keys(raw || {}).forEach(function (name) {
      var e = raw[name];
      if (!e || typeof e !== "object") {
        out[name] = { type: "杂项", rarity: "普通", qty: 1, icon: "i-branch", 数量: 1, 品阶: "普通" };
        return;
      }
      if (e.数量 != null && Number(e.数量)<=0) return;
      var cat = e.物品大类 || "一般物品";
      var slot = normalizeEquipSlot(e.装备位);
      var special = e.特别机制;
      if (special && typeof special === "object") {
        special = Object.keys(special).map(function (k) { return special[k] ? k + "：" + special[k] : k; }).join("；");
      }
      out[name] = {
        物品大类: cat, 品阶: e.品阶 || "普通", 装备位: slot,
        面板效果: e.面板效果 || {}, 附加词条: e.附加词条 || {}, 特别机制: special || "",
        数量: e.数量 || 1, 其它说明: e.其它说明 || "",
        type: ITEM_TYPE_BY_CAT[cat] || (cat === "消耗品" ? "消耗品" : "杂项"),
        rarity: e.品阶 || "普通",
        slot: slot === "无" ? "" : slot,
        qty: e.数量 || 1,
        icon: ITEM_ICON_BY_CAT[cat] || "i-branch",
        stats: e.面板效果 || {}, affixes: e.附加词条 || {},
        desc: e.其它说明 || "", category: cat, source: "变量 · 物品栏"
      };
    });
    return out;
  }
  function equipIcon(it) {
    var key = it._cat || EQ_CAT_KEY[it.cat] || "misc";
    if (key === "weapon") return /杖/.test(it.sub || "") ? "i-wand" : "i-sword";
    if (key === "armor") return "i-shield";
    if (key === "accessory") return "i-spark";
    if (key === "consumable") return "i-drop";
    return "i-branch";
  }
  /* 目录条目 → 物品栏条目（同时写世界书 Schema 字段与界面展示字段） */
  function equipToInventoryEntry(eq, qty) {
    var slot = normalizeEquipSlot(eq.slot);
    var key = eq._cat || EQ_CAT_KEY[eq.cat] || "misc";
    var special = "";
    var sp = eq.affixes && eq.affixes.特殊机制;
    if (sp) special = typeof sp === "string" ? sp : Object.keys(sp).map(function (k) { return sp[k] ? k + "：" + sp[k] : k; }).join("；");
    var affix = (eq.affixes && eq.affixes.词条效果) || {};
    return {
      物品大类: eq.cat || "一般物品", 品阶: eq.rank || "普通", 装备位: slot,
      面板效果: eq.stats || {}, 附加词条: affix, 特别机制: special,
      数量: qty || 1, 其它说明: eq.desc || "",
      type: EQ_TYPE_CN[key] || "杂项", rarity: eq.rank || "普通",
      slot: slot, qty: qty || 1, icon: equipIcon(eq),
      stats: eq.stats || {}, affixes: affix, desc: eq.desc || "",
      category: eq.sub || eq.cat || "", source: "创建器 · 装备点数购置"
    };
  }
  function legendPresets() {
    return [
      ["斩击爆发", "放弃防御，专精高爆发单体斩击"],
      ["元素掌控", "法杖/魔导器，元素魔力增幅"],
      ["守护壁垒", "重盾重甲，绝对防御"],
      ["灵动刺杀", "匕首双刃，高速机动"],
      ["神术圣印", "圣光法器，净化治愈"],
      ["命格共鸣", "与命格深度共鸣的灵魂武装"]
    ];
  }
  /* 把 AI 返回的 JSON 数组解析出来（原版 extractJsonArray 的等价实现：容忍围栏 / 前后杂字 / 尾逗号） */
  function parseLegendJSON(text) {
    var raw = String(text || "").replace(/<思维链>[\s\S]*?<\/思维链>/g, " ");
    var m = raw.match(/```json\s*([\s\S]*?)\s*```/i) || raw.match(/```\s*([\s\S]*?)\s*```/);
    var cand = m ? m[1] : raw;
    var start = cand.indexOf("[");
    if (start < 0) throw new Error("返回内容里没有 JSON 数组");
    var depth = 0, end = -1;
    for (var i = start; i < cand.length; i++) {
      var ch = cand[i];
      if (ch === '"') { i++; while (i < cand.length) { if (cand[i] === "\\") { i += 2; continue; } if (cand[i] === '"') break; i++; } }
      else if (ch === "[") depth++;
      else if (ch === "]") { depth--; if (depth === 0) { end = i; break; } }
    }
    if (end < 0) throw new Error("JSON 数组未闭合");
    var json = cand.slice(start, end + 1).replace(/,\s*([\]}])/g, "$1");
    var arr = JSON.parse(json);
    if (!Array.isArray(arr)) throw new Error("返回数据不是数组");
    return arr.filter(function (x) { return x && x.name && String(x.name).trim(); });
  }
  async function generateLegendaryGear() {
    var st = $("#hall-legend-status"), box = $("#hall-legend-result");
    var api = (window.ST && ST.store && ST.store.state && ST.store.state.settings && ST.store.state.settings.api) || {};
    var baseUrl = String(api.baseUrl || "").replace(/\/$/, "");
    if (!baseUrl || !api.apiKey || !api.model) {
      if (st) { st.hidden = false; st.className = "eq-legstatus is-err"; st.textContent = "尚未配置接口：请先在「设置 → 接口与模型」填入网址与密钥（自动加载模型）后重试，或直接手写传奇装备。"; }
      return;
    }
    var count = Math.max(1, Math.min(6, Number(S.hall.legendCount) || 3));
    var job = hallJobName() || "无职业";
    var attrs = D.ATTR_KEYS.map(function (k) { return k + attrValueOf(k); }).join(" ");
    var desc = String(S.hall.legendGear || "").trim();
    var prompt = "请为以下角色定制 " + count + " 件专属传奇装备（可包含武器/防具/饰品，须与角色风格成套），要紧密贴合其性格、人设、属性与职业。\n\n" +
      "【角色信息】\n姓名：" + (S.hall.name || "未命名") + " 性别：" + (S.hall.gender || "未定") + " 年龄：" + (S.hall.age || "未定") + "\n" +
      "种族：" + ((D.HALL.races.filter(function (r) { return r.id === S.hall.race; })[0] || {}).name || "人类") + "\n" +
      "信仰/人设：" + (S.hall.faith || "无") + (S.hall.faithNote ? " · " + S.hall.faithNote : "") + "\n" +
      "职业：" + job + "（总等级 Lv." + (Number(S.hall.totalLevel) || 1) + "）\n" +
      "属性：" + attrs + "\n" +
      "加护：" + (S.hall.blessing ? (D.HALL.blessings.filter(function (b) { return b.id === S.hall.blessing; })[0] || {}).name : "无") + "\n" +
      (desc ? "【定制方向】\n" + desc + "\n" : "") +
      "\n请严格按照以下 JSON 格式输出（不要输出其他文字，只输出 JSON 数组）：\n" +
      '[{"name":"装备名称","type":"武器/防具/饰品","effect":"效果描述（清晰的数值与修正，禁止百分比）","desc":"外观与来历故事"}]\n\n' +
      "要求：\n1. 严格恰好 " + count + " 件，风格与角色高度契合且彼此成套呼应\n" +
      "2. effect 用固定数值：命中/防御/施法修正 +1~+4（不超过 +5）；伤害用固定骰（额外 1d6，不超过 2d10）；暴击用范围（20→19-20）；禁止任何百分比\n" +
      "3. 数值以总等级 Lv." + (Number(S.hall.totalLevel) || 1) + " 为基准，不得超模\n" +
      "4. desc 包含外观与来历，有史诗感\n5. 只输出 JSON 数组，不要代码围栏、不要解释";
    if (st) { st.hidden = false; st.className = "eq-legstatus"; st.textContent = "正在请求模型定制传奇装备……"; }
    try {
      var res = await fetch(baseUrl + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + api.apiKey },
        body: JSON.stringify({ model: api.model, temperature: 0.85, messages: [{ role: "user", content: prompt }] })
      });
      if (!res.ok) throw new Error("HTTP " + res.status + " " + (await res.text()).slice(0, 160));
      var data = await res.json();
      var content = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
      var items = parseLegendJSON(content);
      var txt = items.map(function (it) {
        return "◆ " + (it.type ? it.type + "·" : "") + String(it.name).trim() + "\n" +
          (it.effect ? "  效果：" + String(it.effect).trim() + "\n" : "") +
          (it.desc ? "  描述：" + String(it.desc).trim() : "");
      }).join("\n").trim();
      S.hall.legendGear = txt;
      /* 局部回填：文本框 + 卡片预览（不整页重绘，保留滚动位置与焦点） */
      var gf = document.getElementById("hall-legend-gear");
      if (gf) gf.value = txt;
      if (box) {
        box.innerHTML = items.map(function (it) {
          var ic = it.type === "武器" ? "⚔️" : (it.type === "防具" ? "🛡️" : "📿");
          return '<div class="eq-legcard"><b>' + ic + " " + esc(String(it.name).trim()) +
            (it.type ? ' <span class="eq-legtype">[' + esc(String(it.type)) + "]</span>" : "") + "</b>" +
            (it.effect ? '<span>效果：' + esc(String(it.effect).trim()) + "</span>" : "") +
            (it.desc ? "<i>" + esc(String(it.desc).trim()) + "</i>" : "") + "</div>";
        }).join("");
      }
      var st2 = $("#hall-legend-status");
      if (st2) { st2.hidden = false; st2.className = "eq-legstatus is-ok"; st2.textContent = "✅ 已生成 " + items.length + " 件，可手动微调；踏上旅途时写入行囊（品阶：传说，不占装备点数）。"; }
    } catch (e) {
      if (st) { st.hidden = false; st.className = "eq-legstatus is-err"; st.textContent = "生成失败：" + (e && e.message ? e.message : e) + "。可手动填写，或检查接口配置。"; }
    }
  }
  function attrValueOf(k) {
    var race = D.HALL.races.filter(function (x) { return x.id === S.hall.race; })[0] || { bonus: {} };
    var v = 10 + (S.hall.attrAlloc[k] || 0);
    if ((S.hall.freeBonus || []).indexOf(k) >= 0) v += 1;
    if (race.bonus && race.bonus[k]) v += race.bonus[k];
    return v;
  }

  /* 属性分配池：基础 6 点 + 每级 +2（1 级即基础池）。总等级变化会即时反映到剩余点数。 */
  function attrPool() {
    var c = D.HALL.creation || {};
    var base = c.attrPointsBase != null ? c.attrPointsBase : 6;
    var per = c.attrPointsPerLevel || 0;
    var lvl = Math.max(1, Number(S.hall.totalLevel) || 1);
    return base + (lvl - 1) * per;
  }
  function attrPoolBreakdown() {
    var c = D.HALL.creation || {};
    var base = c.attrPointsBase != null ? c.attrPointsBase : 6;
    var per = c.attrPointsPerLevel || 0;
    var lvl = Math.max(1, Number(S.hall.totalLevel) || 1);
    return { base: base, level: (lvl - 1) * per, total: base + (lvl - 1) * per, per: per, lvl: lvl };
  }

  function renderHall() {
    var H = D.HALL;
    /* 全量重绘后恢复滚动位置（购置装备时不会跳回顶部） */
    var keepScroll = (document.getElementById("hall-body") || {}).scrollTop || 0;
    var hallHeroes = visibleHeroes();
    var heroOpts = '<div class="hall-opts">' +
      '<button class="hall-opt hall-opt-none' + (S.hall.hero === "none" ? " is-sel" : "") + '" data-kind="hero" data-id="none" type="button">' +
      '<span class="hall-opt-name">独身上路 · 不缔结英灵' + icon("i-check") + "</span>" +
      '<span class="hall-opt-desc">不以残响为杖。前路更险，但每一步都属于你自己。</span></button>' +
      hallHeroes.map(function (h) {
        return '<button class="hall-opt' + (S.hall.hero === h.id ? " is-sel" : "") + '" data-kind="hero" data-id="' + h.id + '" type="button">' +
          (h.img ? '<img class="hall-hero-av" src="' + h.img + '" alt="' + esc(h.name) + '" loading="lazy" onerror="this.remove();">' : "") +
          '<span class="hall-opt-name">' + esc(h.name) + " · " + esc(h.title) + icon("i-check") + "</span>" +
          '<span class="hall-opt-desc">' + esc(h.epithet) + " · 残响 " + h.resonance + "</span></button>";
      }).join("") + "</div>";
    /* 主线不强加：改为「途中的历史任务」，默认空白（未开启），玩家自行决定是否在旅途中遭遇 */
    var dlcOpts = '<div class="hall-opts">' +
      '<button class="hall-opt' + (S.hall.mainline === true ? " is-sel" : "") + '" data-kind="mainline" data-id="mainline" type="button">' +
      '<span class="hall-opt-name">途中的历史任务' + icon("i-check") + "</span>" +
      '<span class="hall-opt-desc">默认空白。开启后，旅途中会自然遭遇纪元编年中的历史任务与时代事件；不开启则只走你自己的路。</span></button></div>' +
      '<div class="hall-dlc-note">' + icon("i-lock") +
      '<div class="hall-dlc-txt">扩展内容已统一收入 <b>设置 → DLC 门控</b>，默认全部关闭，踏上旅途后可随时前往开启。</div>' +
      '<button class="btn btn-ghost btn-sm" id="hall-goto-dlc" type="button">前往设置</button></div>';

    var clsSel = S.hall.clsCustom ? "" : S.hall.cls;
    /* 自定义职业完整嵌入：职业名 + 关键属性，1-20 级技能树交由叙事引擎按此生成（照搬 [200] 技能树分阶 Lv1/3/5…/19） */
    var customCls =
      '<div class="hall-custom">' +
      '<input class="hall-custom-input" id="hall-cls-custom" type="text" maxlength="20" placeholder="输入自定义职业名（如：边境术士）" value="' + esc(S.hall.clsCustom || "") + '" />' +
      '<input class="hall-custom-input" id="hall-cls-keyattr" type="text" maxlength="20" placeholder="关键属性（如：敏捷与智力）" value="' + esc(S.hall.clsKeyAttr || "") + '" />' +
      '<button class="btn btn-ghost btn-sm" id="hall-cls-custom-ok" type="button">' + icon("i-plus") + "<span>使用自定义职业</span></button>" +
      (S.hall.clsCustom ? '<button class="btn btn-ghost btn-sm" id="hall-cls-custom-clear" type="button"><span>取消自定义</span></button>' : "") +
      "</div>" +
      (S.hall.clsCustom
        ? '<p class="hint" style="margin-top:8px">当前使用自定义职业：<b class="goldtx">' + esc(S.hall.clsCustom) + "</b>" +
          (S.hall.clsKeyAttr ? "（关键属性 " + esc(S.hall.clsKeyAttr) + "）" : "") +
          " —— 1-20 级技能树将由叙事引擎按此生成，写入 <b>职业信息</b>。</p>"
        : '<p class="hint" style="margin-top:8px">自定义职业：填写名称与关键属性后，叙事引擎将据此生成 1-20 级技能树。</p>');

    /* 终焉纪元门控（隐藏制）：未开启时，终焉纪元专属出生地 / 职业 / 英灵不出现 */
    var lands = H.homelands.filter(function (h) { return !h.ifend || S.dlc.ifend; });
    var classes = H.classes.filter(function (c) { return !c.ifend || S.dlc.ifend; });

    /* ---- ①基础信息（照搬 Schema：主角.基础信息{姓名,性别,年龄,信仰,信仰简述,战斗方式}；initvar 全为空） ---- */
    function field(id, label, val, ph, type) {
      return '<label class="hall-field"><span>' + label + '</span>' +
        '<input id="' + id + '" type="' + (type || "text") + '" value="' + esc(val || "") + '" placeholder="' + esc(ph || "") + '" /></label>';
    }
    var baseInfo =
      '<div class="hall-fields">' +
      field("hall-name", "姓名", S.hall.name, "留空则由叙事引擎按出身拟定") +
      field("hall-gender", "性别", S.hall.gender, "留空 · 自由填写") +
      field("hall-age", "年龄", S.hall.age, "0", "number") +
      field("hall-faith", "信仰", S.hall.faith, "如：圣光神·索利昂 / 无信仰") +
      "</div>" +
      '<div class="hall-fields">' +
      field("hall-faith-note", "信仰简述", S.hall.faithNote, "你对所信之物的理解（可留空）") +
      field("hall-combat", "战斗方式", S.hall.combatStyle, "如：以剑突进 / 远程压制（仅你可改）") +
      "</div>" +
      '<label class="hall-field hall-field-col" style="margin-top:10px"><span>背景故事</span>' +
      '<textarea id="hall-backstory" class="hall-textarea" rows="4" placeholder="出身、经历、为何上路、放不下的事 —— 会写入角色档案与变量树，叙事引擎据此展开开局">' +
      esc(S.hall.backstory || "") + "</textarea></label>" +
      '<p class="hint">以上全部默认留空 —— 原型不代你做任何设定。留空的字段交给叙事引擎按出身与职业自然生成。</p>';

    /* ---- ④魔力回路（照搬 [312] 体系/魔法：无 / 低劣 / 普通 / 优良 / 稀有 / 完美） ---- */
    var circuitOpts = '<div class="hall-opts">' + D.CIRCUITS.map(function (c) {
      return '<button class="hall-opt' + (S.hall.circuit === c.id ? " is-sel" : "") + '" data-kind="circuit" data-id="' + c.id + '" type="button">' +
        '<span class="hall-opt-name">' + esc(c.name) + icon("i-check") + "</span>" +
        '<span class="hall-opt-desc">' + esc(c.desc) + "</span></button>";
    }).join("") + "</div>";

    /* ---- ⑦等级（照搬 Schema：总等级1~25 / 职业信息{职业名:{等级,技能点}} / 待分配职业等级 / 冒险者等级F~S） ---- */
    var clsName = S.hall.clsCustom || (H.classes.filter(function (x) { return x.id === S.hall.cls; })[0] || {}).name || "";
    var job = D.JOBS[clsName];
    function numSel(id, label, min, max, val, tip) {
      var opts = "";
      for (var i = min; i <= max; i++) opts += '<option value="' + i + '"' + (Number(val) === i ? " selected" : "") + ">" + i + "</option>";
      return '<label class="hall-field hall-field-sm"><span>' + label + "</span>" +
        '<select id="' + id + '">' + opts + "</select>" + (tip ? '<i class="hall-field-tip">' + esc(tip) + "</i>" : "") + "</label>";
    }
    var totalLv = Number(S.hall.totalLevel) || 1;
    var jobLv = Math.min(Number(S.hall.jobLevel) || 1, totalLv);
    var spBase = job ? job.spPerLevel * jobLv : 0;
    var spRace = (H.races.filter(function (x) { return x.id === S.hall.race; })[0] || {}).bonus &&
      (H.races.filter(function (x) { return x.id === S.hall.race; })[0] || {}).bonus.free ? 2 : 0;
    var rankOpts = D.ADV_RANKS.map(function (r) {
      return '<option value="' + r.id + '"' + (S.hall.advRank === r.id ? " selected" : "") + ">" + esc(r.name) + "</option>";
    }).join("");
    var pendingOpts = "";
    for (var pi = 0; pi < D.LEVEL_CAP; pi++) pendingOpts += '<option value="' + pi + '"' + (Number(S.hall.pendingJobLevel) === pi ? " selected" : "") + ">" + pi + "</option>";
    var attrB = attrPoolBreakdown();
    var tierNow = D.tierOfLevel(totalLv);
    function lvChip(k, v) { return '<span class="lv-chip"><i>' + esc(k) + "</i><b>" + esc(String(v)) + "</b></span>"; }
    var levelBlock =
      '<div class="lv-panel">' +
      '<div class="lv-panel-head">' + icon("i-crown") + "<span>等级与位阶</span>" +
      '<span class="lv-tier">' + esc(tierNow) + "</span></div>" +
      '<div class="lv-grid">' +
      '<div class="lv-cell lv-cell-wide">' +
      '<div class="lv-top"><span class="lv-lab">总等级</span><span class="lv-num"><b id="lv-total-num">' + totalLv + "</b><i>/ " + D.LEVEL_CAP + "</i></span></div>" +
      '<input type="range" class="lv-range" id="hall-total-level" min="1" max="' + D.LEVEL_CAP + '" value="' + totalLv + '" aria-label="总等级">' +
      '<div class="lv-ticks"><span>1</span><span>5</span><span>10</span><span>15</span><span>20</span><span>25</span></div>' +
      "</div>" +
      '<div class="lv-cell">' +
      '<div class="lv-top"><span class="lv-lab">职业等级</span><span class="lv-num"><b id="lv-job-num">' + jobLv + "</b><i>≤ 总等级</i></span></div>" +
      '<input type="range" class="lv-range lv-range-sm" id="hall-job-level" min="1" max="' + totalLv + '" value="' + jobLv + '" aria-label="职业等级">' +
      "</div>" +
      '<div class="lv-cell">' +
      '<div class="lv-top"><span class="lv-lab">待分配职业等级</span></div>' +
      '<select id="hall-pending-level" class="lv-select" aria-label="待分配职业等级">' + pendingOpts + "</select>" +
      "</div>" +
      '<div class="lv-cell">' +
      '<div class="lv-top"><span class="lv-lab">冒险者等级</span></div>' +
      '<select id="hall-adv-rank" class="lv-select" aria-label="冒险者等级">' + rankOpts + "</select>" +
      "</div>" +
      "</div>" +
      '<div class="lv-chips">' +
      lvChip("属性点池", attrB.total + "（基础 " + attrB.base + " + 等级加成 " + attrB.level + "）") +
      (job ? lvChip("初始技能点", (spBase + spRace) + " 点") : "") +
      (job ? lvChip("HP 骰", job.hpDice + " · 每级 " + job.spPerLevel + " 技能点") : "") +
      (job ? lvChip("转职条件", job.req) : lvChip("职业", "尚未选择")) +
      "</div></div>";

    /* ---- ⑪初始技艺（照搬 Schema：角色技能 / 魔法栏 / 神术栏 默认 {} 空；默认空白，由玩家填写或引擎生成） ---- */
    /* 候选来源：
       1) 神术系 → 源码术式库（按信仰神明；神官「所获神术取自该神的术式库」）
       2) 其他职业 → 按体系取通用技艺树（源码未提供逐职业节点，界面标注来源）
       3) 无职业 / 特殊职业 → 空，交叙事引擎生成 */
    var _grp = classGroupOf(clsName);
    var DIVINE_JOBS = { "神官": 1, "圣光法师": 1, "圣殿骑士": 1, "祭司": 1 };
    var _godName = "";
    if (S.hall.blessingGrant && /^sel_/.test(S.hall.blessingGrant)) {
      var _sel0 = (H.blessingSelections || []).filter(function (g) { return g.id === S.hall.blessingGrant; })[0];
      if (_sel0) _godName = _sel0.god;
    }
    if (!_godName && S.hall.faith) {
      _godName = (H.blessingSelections || []).map(function (g) { return g.god; }).filter(function (g) {
        return String(S.hall.faith).indexOf(g.split("·").pop()) >= 0 || g.indexOf(String(S.hall.faith).trim()) >= 0;
      })[0] || "";
    }
    var _divine = (_godName && (H.divineSpells || {})[_godName]) || null;
    var _treeName = "", _treeSource = "";
    if (DIVINE_JOBS[clsName] && _divine) {
      _treeName = "__divine__";
      _treeSource = "神明术式库 · " + _godName;
    } else if (DIVINE_JOBS[clsName]) {
      _treeName = "神官"; _treeSource = "神术系通用技艺树（选择神选或填写信仰后改用该神术式库）";
    } else if ((D.PROFESSIONS || {})[clsName]) {
      /* 本职业自己有技艺树（战士 / 元素法师 / 神官 / 魔剑士）→ 优先用本职业的，不按体系映射 */
      _treeName = clsName; _treeSource = clsName + " · 本职业技艺树";
    } else if (_grp === "melee" || _grp === "ranged") { _treeName = "战士"; _treeSource = "武技系通用技艺树"; }
    else if (_grp === "magic") { _treeName = "元素法师"; _treeSource = "魔法系通用技艺树"; }
    else if (_grp === "divine") { _treeName = "神官"; _treeSource = "神术系通用技艺树"; }
    else if (_grp === "hybrid") { _treeName = "魔剑士"; _treeSource = "混合系通用技艺树"; }
    var treeOf = _treeName === "__divine__" ? null : ((D.PROFESSIONS || {})[_treeName] || null);
    /* 职业技艺：按职业等级解锁 —— Lv1/Lv3/Lv5/Lv7… 全部 ≤ 当前职业等级的节点都列出，
       每项带 tierLevel 以便分组显示（原来只取 tiers[0]，8 级角色也只能点 1 级技能）。 */
    var _jobLvNow = Math.min(Number(S.hall.jobLevel) || 1, Number(S.hall.totalLevel) || 1);
    var lv1Nodes = [];
    if (_treeName === "__divine__") {
      /* 神术无等级门槛：术式库全量列出 */
      lv1Nodes = (_divine || []).map(function (sp) { return { name: sp.name, cost: 1, tierLevel: 1, desc: sp.desc + (sp.max ? "（上限：" + sp.max + "）" : "") }; });
    } else {
      ((treeOf && treeOf.tiers) || []).forEach(function (tier) {
        var need = parseInt(String(tier.level || "Lv1").replace(/[^0-9]/g, ""), 10) || 1;
        if (need > _jobLvNow) return;
        (tier.nodes || []).forEach(function (nd) {
          lv1Nodes.push({ name: nd.name, cost: nd.cost || 1, tierLevel: need, tierLabel: tier.level, desc: nd.desc || "" });
        });
      });
    }
    var skillPicks = (S.hall.starterPicks || []).slice();
    var pickCost = skillPicks.reduce(function (n, nm) {
      var nd = lv1Nodes.filter(function (x) { return x.name === nm; })[0];
      return n + (nd ? nd.cost : 1);
    }, 0);
    var spTotal = spBase + spRace;
    var skillBlock;
    if (!lv1Nodes.length) {
      skillBlock = '<p class="hint">选择职业后可点选初始技艺；不选则完全留空，由叙事引擎按开局生成。</p>';
    } else {
      skillBlock =
        '<div class="hall-group-title" style="margin:0 0 6px"><span class="sup">初始技能点 <b class="goldtx">' + spTotal +
        '</b> · 已选 ' + skillPicks.length + ' 项 · 剩余 <b class="goldtx">' + Math.max(0, spTotal - pickCost) + '</b></span></div>' +
        '<div class="hall-group-title" style="margin:0 0 6px"><span class="sup">候选来源：' + esc(_treeSource) +
        (DIVINE_JOBS[clsName] && !_divine ? "（未选信仰神明，先在第 8 步选神选或填写信仰）" : "") + '</span></div>' +
        (function () {
          var groups = [];
          lv1Nodes.forEach(function (nd) {
            var g = groups.filter(function (x) { return x.lv === nd.tierLevel; })[0];
            if (!g) { g = { lv: nd.tierLevel, items: [] }; groups.push(g); }
            g.items.push(nd);
          });
          groups.sort(function (a, b) { return a.lv - b.lv; });
          return groups.map(function (g) {
            return '<div class="hall-group-title" style="margin:10px 0 4px"><span class="sup">' + (g.lv === 1 ? "Lv1 入门" : "Lv" + g.lv + " 解锁") +
              ' · ' + g.items.length + ' 项</span></div><div class="hall-pick-grid">' + g.items.map(function (nd) {
                var on = skillPicks.indexOf(nd.name) >= 0;
                var can = on || pickCost + nd.cost <= spTotal;
                return '<button class="hall-pick' + (on ? " is-on" : "") + (can ? "" : " is-locked") + '" data-kind="pick-skill" data-id="' + esc(nd.name) + '" type="button"' +
                  (can ? "" : " disabled") + "><b>" + esc(nd.name) + '</b><span class="cost">' + nd.cost + ' 点</span><i>' + esc(nd.desc) + "</i></button>";
              }).join("") + "</div>";
          }).join("");
        })() +
        '<p class="hint">点选即消耗初始技能点；取消点选返还点数。</p>';
    }
    var skillCustom =
      '<textarea id="hall-starter-skills" class="hall-textarea" rows="3" placeholder="可选：补充自定义技艺（不占技能点）。每行一条：名称 | 等级 | 描述&#10;例：火弹 | 1 | 元素学派·火系基础术式，消耗 MP 2">' +
      esc(S.hall.starterSkills || "") + "</textarea>";

    /* ---- 资质（照搬变量 Schema：主角.基础信息.资质{等级,描述,经验获取效率}，创建时花购点购置） ---- */
    var race = H.races.filter(function (x) { return x.id === S.hall.race; })[0] || { bonus: {} };
    var curApt = H.aptitudes.filter(function (a) { return a.id === S.hall.aptitude; })[0] || H.aptitudes[1];
    var aptLeft = H.creation.aptitudePoints - curApt.cost;
    var aptOpts = '<div class="hall-opts">' + H.aptitudes.map(function (a) {
      return '<button class="hall-opt' + (S.hall.aptitude === a.id ? " is-sel" : "") + '" data-kind="apt" data-id="' + a.id + '" type="button">' +
        '<span class="hall-opt-name">' + a.name + " · 效率 " + a.eff + "%" + (a.cost ? " · " + a.cost + " 购点" : " · 免费") + icon("i-check") + "</span>" +
        '<span class="hall-opt-desc">' + esc(a.desc) + "</span></button>";
    }).join("") + "</div>";

    /* ---- 六维属性分配（照搬 Schema：主角.基础属性{六维,未分配点数}；种族修正自动应用） ---- */
    function attrValue(k) {
      var v = 10 + (S.hall.attrAlloc[k] || 0);
      if (S.hall.freeBonus.indexOf(k) >= 0) v += 1;
      if (race.bonus && race.bonus[k]) v += race.bonus[k];
      return v;
    }
    var attrUsed = D.ATTR_KEYS.reduce(function (n, k) { return n + (S.hall.attrAlloc[k] || 0); }, 0);
    var attrPoolMax = attrPool();
    var attrLeft = attrPoolMax - attrUsed;
    var attrRows = D.ATTR_KEYS.map(function (k) {
      var v = attrValue(k);
      var alloc = S.hall.attrAlloc[k] || 0;
      var fixed = (race.bonus && race.bonus[k]) || 0;
      var isFree = S.hall.freeBonus.indexOf(k) >= 0;
      var freeTag = (race.bonus && race.bonus.free)
        ? '<button class="attr-free' + (isFree ? " is-on" : "") + '" data-kind="free" data-id="' + k + '" type="button" title="种族加成：任选两项 +1">族+1</button>' : "";
      return '<div class="attr-alloc-row">' +
        '<span class="attr-alloc-name">' + k + " <i>" + ATTR_CN[k] + "</i></span>" +
        '<span class="attr-alloc-val">' + v + (fixed ? '<i class="attr-fixed">含种族 +' + fixed + "</i>" : (isFree ? '<i class="attr-fixed">含种族 +1</i>' : "")) + "</span>" +
        freeTag +
        '<span class="attr-alloc-ctl">' +
        '<button data-kind="attr" data-id="' + k + '" data-delta="-1" type="button" ' + (alloc <= 0 ? "disabled" : "") + ' aria-label="' + k + ' -1">' + icon("i-minus") + "</button>" +
        '<button data-kind="attr" data-id="' + k + '" data-delta="1" type="button" ' + (attrLeft <= 0 ? "disabled" : "") + ' aria-label="' + k + ' +1">' + icon("i-plus") + "</button></span>" +
        '<span class="attr-alloc-mod">修正 ' + mod(v) + "</span></div>";
    }).join("");

    /* ---- ⑪行囊 · 装备点数（移植原版 开局.html：点数 = 总等级 × 5；职业专属目录 / 自定义 / 传奇定制） ----
       ★ 行囊默认「空无一物」：原版从不预置物品，玩家用点数自行购置，或由自定义/传奇装备填写。 */
    var eqMax = eqPointsMax(), eqUsed = eqSpent(), eqN = eqCount();
    var eqJobBtns = (D.EQUIP_JOBS || []).map(function (j) {
      var active = (S.hall.eqJob || "") === j.id;
      return '<button class="eq-jobbtn' + (active ? " is-active" : "") + '" data-kind="eq-job" data-id="' + esc(j.id) + '" type="button">' +
        icon(jobIcon(j.id)) + " " + esc(j.name) + "</button>";
    }).join("");
    var eqCatBtns = D.EQUIP_CATS.map(function (c) {
      return '<button class="eq-catbtn' + (S.hall.eqTab === c.id ? " is-active" : "") + '" data-kind="eq-tab" data-id="' + c.id + '" type="button">' +
        icon(c.icon) + " " + c.name + "</button>";
    }).join("") +
      '<button class="eq-catbtn eq-catbtn-custom' + (S.hall.eqTab === "custom" ? " is-active" : "") + '" data-kind="eq-tab" data-id="custom" type="button">' + icon("i-quill") + " 自定义装备</button>";
    var eqList = equipListHTML();
    var customGearHTML =
      '<div class="eq-custom"' + (S.hall.eqTab === "custom" ? "" : " hidden") + '>' +
      '<label class="eq-label">自定义装备 <span>（不消耗装备点数 · 手写描述，叙事引擎按描述生成具体数值）</span></label>' +
      '<textarea id="hall-custom-gear" class="hall-textarea" rows="4" placeholder="每行一件：名称（效果描述）&#10;例：家传精钢长剑（攻击 +1，附有微弱火焰铭文）&#10;        老旧皮甲（防御 +2，左肩有烧焦痕迹）">' +
      esc(S.hall.customGear || "") + "</textarea></div>";
    var legendHTML =
      '<details class="eq-legend"' + (S.hall.legendGear ? " open" : "") + '>' +
      '<summary><span class="eq-legend-title">' + icon("i-crown") + " 传奇装备 · AI 定制</span>" +
      '<span class="eq-legend-sub">让模型按你的性格、人设、属性与职业定制一套传奇武器（不占装备点数，品阶：传说）</span></summary>' +
      '<div class="eq-legend-body">' +
      '<label class="eq-label">武器风格快速选择</label>' +
      '<div class="eq-presets">' + legendPresets().map(function (p) {
        return '<button class="eq-preset" data-kind="eq-preset" data-id="' + esc(p[0]) + '" data-desc="' + esc(p[1]) + '" type="button">' + esc(p[0]) + "</button>";
      }).join("") + "</div>" +
      '<label class="eq-label">定制方向描述 <span>（可补充性格 / 偏好 / 具体机制）</span></label>' +
      '<textarea id="hall-legend-gear" class="hall-textarea" rows="5" placeholder="例：一柄与灵魂绑定的断钢大剑——持有者 HP 每降低 10 点，剑刃攻击检定 +1（上限 +3）；暴击范围 20→19-20；对魔族额外 1d6 神圣伤害。">' +
      esc(S.hall.legendGear || "") + "</textarea>" +
      '<div class="eq-legend-actions">' +
      '<button class="btn btn-gold btn-sm" id="hall-legend-gen" type="button">🤖 AI 生成传奇装备</button>' +
      '<label class="eq-count">数量 <select id="hall-legend-count">' +
      [1, 2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '"' + (Number(S.hall.legendCount) === n ? " selected" : "") + ">" + n + " 件</option>"; }).join("") +
      "</select></label>" +
      '<span class="hint">生成后可直接手改；踏上旅途时写入行囊。</span>' +
      "</div>" +
      '<div id="hall-legend-status" class="eq-legstatus" hidden></div>' +
      '<div id="hall-legend-result" class="eq-legresult"></div>' +
      "</div></details>";

    /* ---- 步骤导航（sticky）：11 步一目了然，可点击跳转 ---- */
    var STEP_NAMES = ["基础", "种族", "资质", "回路", "出生地", "职业与等级", "属性", "加护", "英灵", "技艺行囊", "扩展"];
    var stepbarHTML = '<div class="hall-stepbar" role="navigation" aria-label="创建步骤">' +
      STEP_NAMES.map(function (n, i) {
        return '<button class="hs-item" data-step="' + i + '" type="button"><b>' + (i + 1) + "</b><span>" + n + "</span></button>";
      }).join("") + "</div>";

    $("#hall-body").innerHTML =
      stepbarHTML +
      '<section><div class="hall-group-title"><span class="step">1</span>基础信息<span class="sup">默认全部留空</span></div>' + baseInfo + "</section>" +
      '<section><div class="hall-group-title"><span class="step">2</span>选择种族<span class="sup">' + H.races.length + ' 种</span></div>' + groupOpts("race", H.races, S.hall.race) +
      (race.perk ? '<p class="hint" style="margin-top:8px">种族特性：' + esc(race.perk) + "</p>" : "") + "</section>" +
      '<section><div class="hall-group-title"><span class="step">3</span>资质<span class="sup">购点剩余 <b class="goldtx">' + aptLeft + "</b> / " + H.creation.aptitudePoints + " · 天生不可改</span></div>" + aptOpts + "</section>" +
      '<section><div class="hall-group-title"><span class="step">4</span>魔力回路<span class="sup">6 档 · 天生决定上限</span></div>' + circuitOpts + "</section>" +
      '<section><div class="hall-group-title"><span class="step">5</span>选择出生地<span class="sup">' + lands.length + " / " + H.homelands.length + ' 处</span></div>' + groupOpts("homeland", lands, S.hall.homeland) + "</section>" +
      '<section><div class="hall-group-title"><span class="step">6</span>职业与等级<span class="sup">' + classes.length + " / " + H.classes.length + ' 个职业 · 等级 1–' + D.LEVEL_CAP + '</span><span class="pill gold" style="margin-left:8px">✎ 可自定义</span></div>' +
      levelBlock + groupOpts("cls", classes, clsSel) + customCls + "</section>" +
      '<section><div class="hall-group-title"><span class="step">7</span>属性分配<span class="sup">点数剩余 <b class="goldtx">' + attrLeft + "</b> / " + attrPoolMax + " · 基础 " + attrB.base + " + 等级 " + attrB.level + '</span></div>' +
      '<div class="attr-alloc">' + attrRows + "</div></section>" +
      '<section><div class="hall-group-title"><span class="step">8</span>初始加护<span class="sup">层级定强度 · 神选或命格定来源</span></div>' +
      groupOpts("blessing", H.blessings, S.hall.blessing) +
      /* 原版加护：27 项按原版分组列出（回响 / 恩赐 / 神授 / 传说命格 / 唯一加护 / 残缺命格） */
      (function () {
        var groups = [], order = ["回响级加护", "恩赐级加护", "神授级加护（世界意志的直接介入）", "传说命格 (同时代仅一人·本源意志直接刻印)", "唯一加护", "终焉纪元·残缺命格（IF线限定）", ""];
        order.forEach(function (g) { groups.push({ g: g, items: [] }); });
        (H.blessingOrigin || []).forEach(function (b) {
          if (b.ifend && !S.dlc.ifend) return;   /* 终焉残缺命格按 DLC 门控 */
          var hit = groups.filter(function (x) { return x.g === (b.group || ""); })[0] || groups[groups.length - 1];
          hit.items.push(b);
        });
        return groups.filter(function (x) { return x.items.length; }).map(function (x) {
          return '<div class="hall-group-title" style="margin:14px 0 6px"><span class="sup">' +
            (x.g || "其他") + " · " + x.items.length + ' 项（原版）</span></div><div class="hall-pick-grid">' +
            x.items.map(function (b) {
              var on = S.hall.blessingGrant === ("og_" + b.name);
              return '<button class="hall-pick' + (on ? " is-on" : "") + '" data-kind="pick-blessing" data-id="' + esc("og_" + b.name) + '" type="button" title="' +
                esc(b.desc || "") + '"><b>' + esc(b.name) + '</b><span class="cost">' + esc(x.g.replace(/（.*）|\(.*\)/g, "") || "—") + "</span><i>" +
                esc(String(b.desc || "").replace(/^效果：/, "").slice(0, 56)) + "</i></button>";
            }).join("") + "</div>";
        }).join("");
      })() +
      '<div class="hall-group-title" style="margin:18px 0 6px"><span class="sup">神选 · 神明直接选定（' + (H.blessingSelections || []).length + ' 位神明 · 与传说命格互斥）</span></div>' +
      '<div class="hall-pick-grid">' + (H.blessingSelections || []).map(function (g) {
        var on = S.hall.blessingGrant === g.id;
        return '<button class="hall-pick' + (on ? " is-on" : "") + '" data-kind="pick-blessing" data-id="' + esc(g.id) + '" type="button" title="' +
          esc("神纹：" + g.mark + "\n选定偏好：" + g.prefer + "\n核心禁忌：" + g.taboo) + '">' +
          "<b>" + esc(g.name) + '</b><span class="cost">' + esc(g.god) + "</span><i>" + esc(g.power) + "</i></button>";
      }).join("") + "</div>" +
      '<p class="hint">原版加护与神选都写进变量树；神选与传说命格互斥（本源刻印排斥神格碎片）。悬停可看完整效果与代价。</p>' +
      "</section>" +
      '<section><div class="hall-group-title"><span class="step">9</span>英灵契约<span class="sup">' + hallHeroes.length + ' 柱残响 · 可不缔结</span></div>' + heroOpts + "</section>" +
      '<section><div class="hall-group-title"><span class="step">10</span>初始技艺与行囊<span class="sup">技艺默认空白 · 行囊默认空 · 装备点数 <b class="goldtx">' + (eqMax - eqUsed) + "</b> / " + eqMax + " 点</span></div>" +
      '<div class="eq-sec-title">✦ 初始技艺</div>' +
      skillBlock +
      '<div class="eq-sec-title" style="margin-top:12px">自定义技艺（可选）</div>' +
      skillCustom +
      '<div class="eq-sec-title" style="margin-top:18px">' + icon("i-bag") + " 行囊 · 装备点数" +
      '<span class="eq-sec-sub">总等级 × 5 = ' + eqMax + ' 点 · 已花费 ' + eqUsed + ' 点 · 已选 ' + eqN + " 件</span>" +
      '<button class="btn btn-ghost btn-sm eq-clear" data-kind="eq-clear" type="button">清空重选</button></div>' +
      '<div class="eq-jobrow">' + eqJobBtns + "</div>" +
      '<div class="eq-catrow">' + eqCatBtns + "</div>" +
      '<div id="eq-list" class="eq-list"' + (S.hall.eqTab === "custom" ? " hidden" : "") + '>' + eqList + "</div>" +
      customGearHTML +
      legendHTML +
      '<p class="hint" style="margin-top:10px">行囊默认为空 —— 与源码 initvar 的「物品栏 {}」一致。此处只列<b>当前职业可用且达到解锁等级</b>的装备；职业页签可浏览其他职业的专属目录。改等级会清空已选装备。</p></section>' +
      '<section><div class="hall-group-title"><span class="step">11</span>扩展与历史任务</div>' + dlcOpts + "</section>";

    /* 重绘后把滚动位置放回原处（否则点一次购置就跳回顶部） */
    (function () {
      var hb = document.getElementById("hall-body");
      if (hb && keepScroll) hb.scrollTop = keepScroll;
    })();

    $$(".hall-opt, .attr-free, .eq-card, .eq-jobbtn, .eq-catbtn, .eq-preset, .eq-clear, .hall-pick").forEach(function (b) {
      b.addEventListener("click", function () {
        var kind = b.getAttribute("data-kind"), id = b.getAttribute("data-id");
        if (kind === "mainline") { S.hall.mainline = !(S.hall.mainline !== false); }
        else if (kind === "pick-skill") {
          var _arr = (S.hall.starterPicks || []).slice();
          var _ix = _arr.indexOf(id);
          var _jn = S.hall.clsCustom || ((H.classes.filter(function (x) { return x.id === S.hall.cls; })[0] || {}).name) || "";
          var _grp2 = classGroupOf(_jn);
          var _tree2 = (D.PROFESSIONS || {})[_jn] ? _jn
            : (_grp2 === "melee" || _grp2 === "ranged") ? "战士"
            : _grp2 === "magic" ? "元素法师" : _grp2 === "divine" ? "神官" : _grp2 === "hybrid" ? "魔剑士" : "";
          var _jobLv3 = Math.min(Number(S.hall.jobLevel) || 1, Number(S.hall.totalLevel) || 1);
          var _nd = [];
          (((D.PROFESSIONS || {})[_tree2] || {}).tiers || []).forEach(function (tier) {
            var need = parseInt(String(tier.level || "Lv1").replace(/[^0-9]/g, ""), 10) || 1;
            if (need > _jobLv3) return;
            _nd = _nd.concat(tier.nodes || []);
          });
          /* 神术系：候选来自术式库，全部按 1 点计 */
          if (DIVINE_JOBS[_jn] || !_nd.length) _nd = _nd.concat((S.hall.starterPicks || []).map(function (nm) { return { name: nm, cost: 1 }; }));
          if (!_nd.filter(function (x) { return x.name === id; }).length) _nd = _nd.concat([{ name: id, cost: 1 }]);
          if (_ix >= 0) _arr.splice(_ix, 1);
          else {
            var _found = _nd.filter(function (x) { return x.name === id; })[0];
            var _used = _arr.reduce(function (n, nm) {
              var f = _nd.filter(function (x) { return x.name === nm; })[0];
              return n + (f ? f.cost : 1);
            }, 0);
            if (!_found || _used + _found.cost > (_spTotalOfHall())) {
              toast({ type: "warn", title: "技能点不足", msg: "初始技能点已用完。" }); return;
            }
            _arr.push(id);
          }
          S.hall.starterPicks = _arr;
        }
        else if (kind === "pick-blessing") {
          var _next = (S.hall.blessingGrant === id ? "" : id);
          S.hall.blessingGrant = _next;
          /* 原版加护：按 group 反推层级（回响→echo / 恩赐→boon / 神授→grant / 命格→destiny） */
          if (_next && /^og_/.test(_next)) {
            var _bn = _next.slice(3);
            var _bo = (H.blessingOrigin || []).filter(function (x) { return x.name === _bn; })[0];
            var _bg = (_bo && _bo.group) || "";
            S.hall.blessing = /传说命格/.test(_bg) ? "destiny"
              : /神授/.test(_bg) ? "grant"
              : /恩赐/.test(_bg) ? "boon"
              : /回响/.test(_bg) ? "echo"
              : /唯一加护/.test(_bg) ? "destiny"
              : S.hall.blessing;
            return;
          }
          /* 源码规则：命格 = 层级最高档（destiny），选传说命格时把层级同步到「命格」；
             选神选时若层级停在「命格」则退回「神授」（神选层级低于传说）。 */
          if (_next) {
            var _isDestiny = /^dst_/.test(_next);
            var _destinyIdx = (H.blessings || []).map(function (b) { return b.id; }).indexOf("destiny");
            var _grantIdx = (H.blessings || []).map(function (b) { return b.id; }).indexOf("grant");
            if (_isDestiny && _destinyIdx >= 0) S.hall.blessing = "destiny";
            else if (!_isDestiny && S.hall.blessing === "destiny" && _grantIdx >= 0) S.hall.blessing = "grant";
          }
        }
        else if (kind === "cls") { S.hall.cls = id; S.hall.clsCustom = ""; S.hall.equip = {}; }
        else if (kind === "apt") { S.hall.aptitude = id; }
        else if (kind === "eq-buy") {
          var it = D.equipById(id);
          if (!it) return;
          var owned = (S.hall.equip || {})[id] || 0;
          if (owned > 0) {
            /* 再次点击 = 退还一件 */
            owned -= 1;
            if (owned <= 0) delete S.hall.equip[id]; else S.hall.equip[id] = owned;
          } else {
            if (eqSpent() + it.cost > eqPointsMax()) {
              toast({ type: "warn", title: "装备点数不足", msg: "需要 " + it.cost + " 点，剩余 " + (eqPointsMax() - eqSpent()) + " 点。可先退还其他装备，或提高总等级。" });
              return;
            }
            S.hall.equip[id] = 1;
          }
        }
        else if (kind === "eq-job") { S.hall.eqJob = id; }
        else if (kind === "eq-tab") { S.hall.eqTab = id; }
        else if (kind === "eq-clear") {
          S.hall.equip = {};
          toast({ type: "success", title: "已清空行囊", msg: "装备点数已全部退还。" });
        }
        else if (kind === "eq-preset") {
          var job = hallJobName() || "该职业";
          S.hall.legendGear = "【传奇武器风格：" + id + "】\n核心思路：" + (b.getAttribute("data-desc") || "") +
            "\n适用于职业：" + job + "\n\n请为" + job + "定制一套符合其性格、人设、属性与职业的专属传奇武器。\n效果数值请写成清晰固定修正（如 命中+2、额外1d6伤害、防御+2），不要百分比。";
        }
        else if (kind === "starter") {
          /* 旧版勾选式行囊已废弃（改为装备点数系统），保留分支避免老状态报错 */
        }
        else if (kind === "free") {
          var fi = S.hall.freeBonus.indexOf(id);
          if (fi >= 0) S.hall.freeBonus.splice(fi, 1);
          else if (S.hall.freeBonus.length < 2) S.hall.freeBonus.push(id);
          else { toast({ type: "warn", title: "种族加成仅限两项", msg: "该种族修正为「任选两项属性 +1」，请先取消一项。" }); return; }
        }
        else { S.hall[kind] = id; }
        renderHall();
      });
    });
    $$(".attr-alloc-ctl button").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-id"), delta = Number(b.getAttribute("data-delta"));
        var cur = S.hall.attrAlloc[k] || 0;
        var used = D.ATTR_KEYS.reduce(function (n, x) { return n + (S.hall.attrAlloc[x] || 0); }, 0);
        var next = cur + delta;
        if (next < 0) return;
        if (delta > 0 && used >= attrPool()) { toast({ type: "warn", title: "属性点已用尽", msg: "剩余 " + (attrPool() - used) + " 点，可提高总等级以获得更多点数。" }); return; }
        S.hall.attrAlloc[k] = next;
        renderHall();
      });
    });
    var customOk = $("#hall-cls-custom-ok");
    if (customOk) customOk.addEventListener("click", function () {
      var v = ($("#hall-cls-custom").value || "").trim();
      if (!v) { toast({ type: "warn", title: "请输入职业名", msg: "自定义职业需要一个名字（叙事引擎将据此生成 1-20 级技能树）。" }); return; }
      S.hall.clsCustom = v;
      S.hall.clsKeyAttr = ($("#hall-cls-keyattr").value || "").trim();
      renderHall();
      toast({ type: "success", title: "已采用自定义职业", msg: v + " —— 1-20 级技能树将由叙事引擎生成并写入职业信息。" });
    });
    var customClear = $("#hall-cls-custom-clear");
    if (customClear) customClear.addEventListener("click", function () {
      S.hall.clsCustom = ""; S.hall.clsKeyAttr = "";
      renderHall();
    });

    /* ---- 基础信息 / 技艺 / 行囊文本：输入即写状态，不重绘（避免焦点丢失） ---- */
    [["hall-name", "name"], ["hall-gender", "gender"], ["hall-age", "age"],
     ["hall-faith", "faith"], ["hall-faith-note", "faithNote"], ["hall-combat", "combatStyle"],
     ["hall-backstory", "backstory"],
     ["hall-starter-skills", "starterSkills"], ["hall-custom-gear", "customGear"],
     ["hall-legend-gear", "legendGear"]].forEach(function (pair) {
      var el = $("#" + pair[0]);
      if (el) el.addEventListener("input", function () { S.hall[pair[1]] = el.value; });
    });
    /* ---- 传奇装备：数量 / AI 生成 ---- */
    var legCount = $("#hall-legend-count");
    if (legCount) legCount.addEventListener("change", function () { S.hall.legendCount = Number(legCount.value) || 3; });
    var legGen = $("#hall-legend-gen");
    if (legGen) legGen.addEventListener("click", function () {
      /* 先把文本框的当前内容同步进状态（没触发 input 也不丢） */
      var gf = $("#hall-legend-gear");
      if (gf) S.hall.legendGear = gf.value;
      legGen.disabled = true;
      generateLegendaryGear().finally(function () { legGen.disabled = false; });
    });
    /* ---- 等级 / 冒险者等级：变更即重绘（等阶、技能点、点数池随之联动；改等级按原版清空已选装备） ---- */
    var totalRange = $("#hall-total-level");
    if (totalRange) totalRange.addEventListener("input", function () {
      var n = $("#lv-total-num"); if (n) n.textContent = totalRange.value;
    });
    var jobRange = $("#hall-job-level");
    if (jobRange) jobRange.addEventListener("input", function () {
      var n = $("#lv-job-num"); if (n) n.textContent = jobRange.value;
    });
    [["hall-total-level", "totalLevel"], ["hall-job-level", "jobLevel"],
     ["hall-pending-level", "pendingJobLevel"], ["hall-adv-rank", "advRank"]].forEach(function (pair) {
      var el = $("#" + pair[0]);
      if (el) el.addEventListener("change", function () {
        S.hall[pair[1]] = el.value;
        if (pair[1] === "totalLevel") {
          S.hall.jobLevel = Math.min(Number(S.hall.jobLevel) || 1, Number(el.value) || 1);
          /* 原版 refreshEquipmentShop：点数重算，已选装备清空（避免超出点数上限） */
          S.hall.equip = {};
        }
        renderHall();
      });
    });
    /* ---- 步骤导航：点击跳转 + 滚动高亮 ---- */
    (function () {
      var hb = document.getElementById("hall-body");
      var bar = hb && hb.querySelector(".hall-stepbar");
      if (!hb || !bar) return;
      var items = [].slice.call(bar.querySelectorAll(".hs-item"));
      var secs = [].slice.call(hb.querySelectorAll("section"));
      function topOf(el) {
        return el.getBoundingClientRect().top - hb.getBoundingClientRect().top + hb.scrollTop;
      }
      items.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var sec = secs[Number(btn.getAttribute("data-step"))];
          if (!sec) return;
          hb.scrollTo({ top: Math.max(0, topOf(sec) - bar.offsetHeight - 10), behavior: "smooth" });
        });
      });
      function sync() {
        var line = hb.scrollTop + bar.offsetHeight + 36;
        var idx = 0;
        secs.forEach(function (s, i) { if (topOf(s) <= line) idx = i; });
        items.forEach(function (b, i) { b.classList.toggle("is-active", i === idx); });
      }
      hb.onscroll = sync;
      sync();
    })();

    var gotoDlc = $("#hall-goto-dlc");
    if (gotoDlc) gotoDlc.addEventListener("click", function () {
      closeHall();
      switchView("settings");
      setTimeout(function () {
        var panel = Array.prototype.slice.call(document.querySelectorAll("#settings-layout .panel"))
          .filter(function (p) { return p.textContent.indexOf("DLC 门控") >= 0; })[0];
        if (panel) panel.scrollIntoView({ block: "center", behavior: "smooth" });
      }, 60);
    });
    renderHallSummary();
  }
  function renderHallSummary() {
    function nameOf(list, id) { var o = list.filter(function (x) { return x.id === id; })[0]; return o ? o.name : "—"; }
    var H = D.HALL;
    var hero = D.HEROES.filter(function (h) { return h.id === S.hall.hero; })[0];
    var race = H.races.filter(function (x) { return x.id === S.hall.race; })[0] || { bonus: {} };
    var apt = H.aptitudes.filter(function (a) { return a.id === S.hall.aptitude; })[0] || H.aptitudes[1];
    var attrSum = D.ATTR_KEYS.map(function (k) {
      var v = 10 + (S.hall.attrAlloc[k] || 0) + (S.hall.freeBonus.indexOf(k) >= 0 ? 1 : 0) + ((race.bonus && race.bonus[k]) || 0);
      return k + " " + v;
    }).join(" · ");
    var circ = D.CIRCUITS.filter(function (c) { return c.id === S.hall.circuit; })[0];
    var chips = [
      S.hall.name ? S.hall.name : "（未命名）",
      nameOf(H.races, S.hall.race),
      nameOf(H.homelands, S.hall.homeland),
      (S.hall.clsCustom || nameOf(H.classes, S.hall.cls)) + " Lv." + S.hall.jobLevel,
      "总等级 " + S.hall.totalLevel + " · " + D.tierOfLevel(Number(S.hall.totalLevel) || 1),
      "冒险者 " + S.hall.advRank + " 级",
      "资质 · " + (S.hall.aptitude ? apt.name + "（" + apt.eff + "%）" : "未选"),
      "回路 · " + (circ ? circ.name : "未选"),
      nameOf(H.blessings, S.hall.blessing),
      hero ? hero.name : "不缔结英灵",
      "行囊 · 购置 " + eqCount() + " 件（" + eqSpent() + "/" + eqPointsMax() + " 点）"
    ].concat(Object.keys(S.dlc).filter(function (k) { return S.dlc[k]; }).map(function (k) {
      var d = H.dlcs.filter(function (x) { return x.id === k; })[0];
      return d ? d.name : k;
    }));
    if (S.hall.mainline === true) chips.push("历史任务开");
    $("#hall-summary").innerHTML = chips.map(function (c) { return '<span class="pill gold">' + esc(c) + "</span>"; }).join("") +
      '<span class="pill">' + esc(attrSum) + "</span>";
  }
  function openHall() { renderHall(); $("#creation-hall").hidden = false; }
  function closeHall() { $("#creation-hall").hidden = true; }
  var PROF_TREE_MAP = {
    warrior: "战士", knight: "战士", hunter: "战士", scout: "战士", berserk: "战士",
    elemage: "元素法师", runist: "元素法师", evoker: "元素法师", necro: "元素法师",
    summoner: "元素法师", holymage: "元素法师", warlock: "元素法师", druid: "元素法师",
    elfwarlock: "元素法师", beasttamer: "元素法师",
    cleric: "神官", paladin: "神官",
    spellblade: "魔剑士"
  };
  /* 初始 HP / MP / SP：按世界书 [200] 职业 HP骰 与六维修正推演
     —— HP = 骰面 + 体质修正 +（等级-1）×（骰面均值+体质修正）；MP/SP 同法按职业资源属性推演；
        魔力回路为「无回路」时 MP 上限强制 0（世界书 [316] 明确规则）。 */
  function deriveVitals(p, jobMeta) {
    /* 未选定职业 → 不派生任何资源（保持世界书 initvar 的 0/0，界面显示占位），绝不凭空编造 */
    if (!jobMeta) { p.vitals = { hp: [0, 0], mp: [0, 0], sp: [0, 0] }; return; }
    var faces = jobMeta.hpDice ? parseInt(String(jobMeta.hpDice).replace(/\D/g, ""), 10) || 6 : 6;
    var con = Math.floor((p.attrs.体质 - 10) / 2);
    var int_ = Math.floor((p.attrs.智力 - 10) / 2);
    var str = Math.floor((p.attrs.力量 - 10) / 2);
    var dex = Math.floor((p.attrs.敏捷 - 10) / 2);
    var lv = Math.max(1, p.totalLevel || 1);
    var hpMax = Math.max(1, faces + con + (lv - 1) * (Math.floor(faces / 2) + 1 + con));
    var noCircuit = !p.circuit || !p.circuit.grade || p.circuit.grade.indexOf("无回路") >= 0;
    var mpMax = noCircuit ? 0 : Math.max(0, 4 + int_ + (lv - 1) * (2 + int_));
    var spMax = Math.max(0, 4 + Math.max(str, dex) + (lv - 1) * (2 + Math.max(str, dex)));
    p.vitals = { hp: [hpMax, hpMax], mp: [mpMax, mpMax], sp: [spMax, spMax] };
  }
  var creating=false;
  async function startGame() {
    if (creating) return;
    if (window.MP && window.MP.isInRoom()) return ST.store.showToast("请先退出联机房间再创建角色","warn");
    var store=window.ST && ST.store;
    if (!store || !store.state.initialized || store.state.isSending) {
      toast({type:"warn",title:"请等待当前操作完成"}); return;
    }
    creating=true;
    try {
      var old=store.activeChat();
      if (!old || old.messages.length || old.customOpening) {
        var draft=ST.clone(S.hall);
        var dlc=ST.clone(S.dlc);
        await store.createChat((draft.name||"旅人")+" · 新旅途");
        S.hall=draft; S.dlc=dlc;
      }
      createHero();
    } catch(e) { toast({type:"danger",title:"创建失败",msg:e.message}); }
    finally { creating=false; }
  }
  function createHero() {
    var H = D.HALL;
    var race = H.races.filter(function (x) { return x.id === S.hall.race; })[0];
    var cls = H.classes.filter(function (x) { return x.id === S.hall.cls; })[0];
    var hero = D.HEROES.filter(function (h) { return h.id === S.hall.hero; })[0];
    var apt = H.aptitudes.filter(function (a) { return a.id === S.hall.aptitude; })[0] || H.aptitudes[1];
    var circ = D.CIRCUITS.filter(function (c) { return c.id === S.hall.circuit; })[0];
    /* ①基础信息：玩家填什么落什么，没填就保持空白（不代填） */
    D.HERO_PC.name = (S.hall.name || "").trim();
    D.HERO_PC.sig = D.HERO_PC.name ? D.HERO_PC.name.slice(0, 1) : "";
    D.HERO_PC.gender = (S.hall.gender || "").trim();
    D.HERO_PC.age = Number(S.hall.age) || 0;
    D.HERO_PC.faith = (S.hall.faith || "").trim();
    D.HERO_PC.faithNote = (S.hall.faithNote || "").trim();
    D.HERO_PC.combatStyle = (S.hall.combatStyle || "").trim();
    D.HERO_PC.race = race ? race.name : D.HERO_PC.race;
    D.HERO_PC.raceMod = race && race.perk ? race.perk : "";
    D.HERO_PC.cls = S.hall.clsCustom || (cls ? cls.name : "");
    D.HERO_PC.clsCustom = S.hall.clsCustom || "";
    var land = H.homelands.filter(function (x) { return x.id === S.hall.homeland; })[0];
    D.HERO_PC.homeland = land ? land.name : "";
    /* 顶栏世界状态：区域取出生地所属国度，地点取出生地本身；日期照搬世界书初始日期 */
    D.HERO_PC.regionLabel = land ? (land.group || "") : "";
    D.HERO_PC.loc = land ? land.name : "";
    D.HERO_PC.dateLabel = "圣光历1497年1月1日 · 清晨";
    S.started = true;
    /* ④魔力回路（主角.基础信息.魔力回路{品阶,描述}） */
    D.HERO_PC.circuit = circ ? { grade: circ.name, desc: circ.desc } : { grade: "", desc: "" };
    /* ⑦等级（总等级 / 职业信息{职业名:{等级,技能点}} / 待分配职业等级 / 冒险者等级 / 等阶） */
    var totalLv2 = Math.min(Math.max(Number(S.hall.totalLevel) || 1, 1), D.LEVEL_CAP);
    var jobLv2 = Math.min(Math.max(Number(S.hall.jobLevel) || 1, 1), totalLv2);
    D.HERO_PC.totalLevel = totalLv2;
    D.HERO_PC.jobLevel = jobLv2;
    D.HERO_PC.pendingJobLevel = Math.min(Number(S.hall.pendingJobLevel) || 0, D.LEVEL_CAP - 1);
    D.HERO_PC.rank = S.hall.advRank || "F";
    D.HERO_PC.tier = D.tierOfLevel(totalLv2);
    var jobMeta = D.JOBS[D.HERO_PC.cls];
    var spRace2 = (race && race.bonus && race.bonus.free) ? 2 : 0;
    var jobSP = jobMeta ? jobMeta.spPerLevel * jobLv2 + spRace2 : spRace2;
    /* 创建器已点选的初始技艺要扣点：剩余点数 = 总额 - 已选节点花费 */
    var _tree = (D.PROFESSIONS || {})[D.HERO_PC.cls] || null;
    /* 已解锁的全部节点（与创建器一致：Lv1/Lv3/Lv5… 按职业等级取） */
    var _nodesAll = [];
    ((_tree && _tree.tiers) || []).forEach(function (tier) {
      var need = parseInt(String(tier.level || "Lv1").replace(/[^0-9]/g, ""), 10) || 1;
      if (need > jobLv2) return;
      _nodesAll = _nodesAll.concat(tier.nodes || []);
    });
    var _picks = (S.hall.starterPicks || []).slice();
    var _spent = _picks.reduce(function (n, nm) {
      var nd = _nodesAll.filter(function (x) { return x.name === nm; })[0];
      return n + (nd ? nd.cost : 1);
    }, 0);
    jobSP = Math.max(0, jobSP - _spent);
    D.HERO_PC.jobInfo = D.HERO_PC.cls ? { [D.HERO_PC.cls]: { 等级: jobLv2, 技能点: jobSP } } : {};
    /* 背景故事：写进档案与变量树 */
    D.HERO_PC.backstory = String(S.hall.backstory || "").trim();
    /* 初始技艺（点选 + 自定义文本）结构化写入角色技能栏 */
    /* 点选的初始技艺同时写入「已习得」表（p.skills）——角色页与技艺页都只认这张表，
       原来只写 starterSkills，导致创建器点了 8 项、角色里一个都没有。 */
    D.HERO_PC.skills = D.HERO_PC.skills || {};
    _picks.forEach(function (nm) {
      var nd = _nodesAll.filter(function (x) { return x.name === nm; })[0] || {};
      D.HERO_PC.skills[nm] = { 等级: 1, 描述: nd.desc || "", 来源: "创建器" };
    });
    /* 神术系职业：创建器点选的术式落「神术栏」（消耗信仰之池），不混进普通技能栏。
       术式必须来自该神在神明术式库里的术列表；没填信仰就跨库按名匹配。 */
    D.HERO_PC.divines = D.HERO_PC.divines || {};
    var _divinePicks = [];
    if (window.ST && ST.isDivineClass && ST.isDivineClass(D.HERO_PC.cls)) {
      var _bk = faithSpellbook(D.HERO_PC.faith);
      if (!_bk.length) {
        _bk = [];
        Object.keys(D.divineSpells || {}).forEach(function (g) { _bk = _bk.concat(D.divineSpells[g] || []); });
      }
      var _bkMap = {};
      _bk.forEach(function (sp) { if (sp && sp.name) _bkMap[sp.name] = sp; });
      _picks.forEach(function (nm) {
        if (!_bkMap[nm]) return;
        _divinePicks.push(nm);
        D.HERO_PC.divines[nm] = { 等级: 1, 消耗: faithCostOf(1), 描述: _bkMap[nm].desc || "" };
        delete D.HERO_PC.skills[nm];
      });
    }
    D.HERO_PC.starterSkills = _picks.filter(function (nm) {
      return _divinePicks.indexOf(nm) < 0;
    }).map(function (nm) {
      var nd = _nodesAll.filter(function (x) { return x.name === nm; })[0]
        || ((H.divineSpells && Object.keys(H.divineSpells).reduce(function (acc, god) {
          return acc.concat(H.divineSpells[god] || []);
        }, [])).filter(function (sp) { return sp.name === nm; })[0]) || {};
      return { 名称: nm, 等级: 1, 来源: D.HERO_PC.cls || "", 说明: nd.desc || "", 消耗: nd.cost || 1 };
    });
    /* 具体加护（源码移植）：神选写 神明/称号/神纹/选定偏好/能力方向/禁忌；命格写 品阶/效果/代价/描述 */
    var _ogName = /^og_/.test(String(S.hall.blessingGrant || "")) ? String(S.hall.blessingGrant).slice(3) : "";
    var _og = _ogName ? (H.blessingOrigin || []).filter(function (b) { return b.name === _ogName; })[0] : null;
    var _sel = (H.blessingSelections || []).filter(function (g) { return g.id === S.hall.blessingGrant; })[0] || null;
    D.HERO_PC.blessingGrant = _og
      ? { kind: "origin", id: "og_" + _og.name, name: _og.name, group: _og.group || "", desc: _og.desc || "" }
      : (_sel ? { kind: "selection", id: _sel.id, name: _sel.name, god: _sel.god, mark: _sel.mark, prefer: _sel.prefer, power: _sel.power, taboo: _sel.taboo } : null);
    D.HERO_PC.spiritName = hero ? hero.name : "";
    D.HERO_PC.spiritBond = hero ? hero.bond : 0;
    var blessIdx = H.blessings.map(function (b) { return b.id; }).indexOf(S.hall.blessing);
    if (blessIdx < 0) blessIdx = 0;
    D.HERO_PC.blessing = {
      name: blessIdx > 0 ? H.blessings[blessIdx].name : "",
      rank: blessIdx,
      rankName: blessIdx > 0 ? H.blessings[blessIdx].name : "",
      desc: blessIdx > 0 ? (H.blessings[blessIdx].desc || "") : ""
    };
    /* DLC 开关统一由「设置 → DLC 门控」管理，开局不再覆盖其状态 */
    /* 资质（主角.基础信息.资质） */
    D.HERO_PC.aptitude = S.hall.aptitude ? { name: apt.name, eff: apt.eff, desc: apt.desc } : { name: "", eff: 100, desc: "" };
    /* 六维属性 = 10 + 分配点 + 种族任选项 + 种族固定修正；剩余点数留作未分配 */
    D.ATTR_KEYS.forEach(function (k) {
      var v = 10 + (S.hall.attrAlloc[k] || 0);
      if (S.hall.freeBonus.indexOf(k) >= 0) v += 1;
      if (race && race.bonus && race.bonus[k]) v += race.bonus[k];
      D.HERO_PC.attrs[k] = v;
    });
    var used = D.ATTR_KEYS.reduce(function (n, k) { return n + (S.hall.attrAlloc[k] || 0); }, 0);
    D.HERO_PC.freePoints = attrPool() - used;
    /* 初始资源：按职业 HP骰 + 六维修正派生（未创建角色时保持 0，界面显示空态） */
    deriveVitals(D.HERO_PC, jobMeta);
    /* 升级所需必须与总等级匹配（原为硬编码 200，导致高等级角色开局显示 Lv1 的升级线） */
    var RU = (typeof window !== "undefined" && window.ST && window.ST.RULES) ? window.ST.RULES : null;
    D.HERO_PC.xp = [0, RU && RU.calcRequiredExp ? RU.calcRequiredExp(D.HERO_PC.totalLevel) : 200];
    D.HERO_PC.money = { gold: 0, silver: 0, copper: 0 };
    D.HERO_PC.resonance = 0;
    D.HERO_PC.ults = {};
    /* 重新开局：战斗界面回到空态（旧敌情/日志不得残留） */
    combatEngaged = false; combatEnemy = null; combatLog = [];
    demonEngaged = false; demonPhase = 1;
    /* 初始行囊（原版装备点数系统）：点数购置 + 自定义装备 + 传奇装备，全部结构化写入物品栏。
       行囊默认空 —— 没买、没写、没定制，就是空无一物。 */
    D.HERO_PC.equipped = {};
    D.HERO_PC.inventory = {};
    Object.keys(S.hall.equip || {}).forEach(function (id) {
      var eq = D.equipById(id);
      if (!eq) return;
      var entry = equipToInventoryEntry(eq, S.hall.equip[id]);
      /* 目录里有 4 组同名条目（职业专属 vs 通用），物品栏以名字为键 —— 重名加序号，避免静默覆盖 */
      var nm = eq.name;
      if (D.HERO_PC.inventory[nm]) {
        var seq = 2;
        while (D.HERO_PC.inventory[nm + "·" + seq]) seq++;
        nm = nm + "·" + seq;
      }
      D.HERO_PC.inventory[nm] = entry;
      if (entry.slot && entry.slot !== "无" && !D.HERO_PC.equipped[entry.slot]) D.HERO_PC.equipped[entry.slot] = nm;
    });
    /* 自定义装备：每行「名称（描述）」，不占点数（原版如此） */
    String(S.hall.customGear || "").split("\n").forEach(function (line) {
      line = line.trim();
      if (!line) return;
      var m = line.match(/^(.+?)[（(](.+)[）)]\s*$/);
      var nm = (m ? m[1] : line).trim().slice(0, 24);
      var note = m ? m[2].trim() : "";
      if (!nm) return;
      D.HERO_PC.inventory[nm] = {
        物品大类: "自定义装备", 品阶: "普通", 装备位: "无",
        面板效果: {}, 附加词条: {}, 特别机制: note || "玩家自定义装备",
        数量: 1, 其它说明: "创建器手写自定义装备",
        type: "自定义", rarity: "普通", slot: "", qty: 1, icon: "i-scroll",
        stats: note ? { "说明": note } : {}, affixes: {}, desc: note || "玩家自定义装备"
      };
    });
    /* 传奇装备（AI 定制 / 手写）：◆ 分块解析，品阶固定「传说」，不占装备点数 */
    (function () {
      var txt = String(S.hall.legendGear || "").trim();
      if (!txt) return;
      var blocks = [];
      if (txt.indexOf("◆") >= 0) {
        txt.split("◆").forEach(function (seg) {
          seg = seg.trim();
          if (!seg) return;
          var lines = seg.split("\n");
          var head = (lines[0] || "").trim();
          var name = head.indexOf("·") >= 0 ? head.split("·").slice(1).join("·").trim() : head;
          var mech = [], dsc = [];
          for (var i = 1; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (/^效果[:：]/.test(ln)) mech.push(ln.replace(/^效果[:：]\s*/, ""));
            else if (/^描述[:：]/.test(ln)) dsc.push(ln.replace(/^描述[:：]\s*/, ""));
            else if (ln) mech.push(ln);
          }
          blocks.push({ name: name, mech: mech.join("；"), desc: dsc.join("；") });
        });
      } else {
        blocks.push({ name: "命格装备·传奇定制", mech: txt.replace(/\n+/g, "；"), desc: "" });
      }
      blocks.forEach(function (b, i) {
        var nm = (b.name || "").trim().slice(0, 24) || ("命格装备·传奇定制" + (blocks.length > 1 ? (i + 1) : ""));
        if (D.HERO_PC.inventory[nm]) return;
        D.HERO_PC.inventory[nm] = {
          物品大类: "奇物", 品阶: "传说", 装备位: "无",
          面板效果: {}, 附加词条: {}, 特别机制: b.mech || "传奇奇物（详见描述）",
          数量: 1, 其它说明: (b.desc ? b.desc + "；" : "") + "开局 AI 定制传奇装备",
          type: "奇物", rarity: "传说", slot: "", qty: 1, icon: "i-crown",
          stats: b.mech ? { "效果": b.mech } : {}, affixes: {}, desc: (b.desc || "") + (b.desc ? "" : "开局定制传奇装备")
        };
      });
    })();
    /* ⑪自定义技艺文本：追加到已习得表。
       注意这里【不能】重置 skills —— 上面第 ⑩ 步点选的初始技艺已写进 skills，
       原来这句 `D.HERO_PC.skills = {}` 会把它们全部清空（点了 8 项、角色里 0 项的根因）。 */
    D.HERO_PC.skills = D.HERO_PC.skills || {};
    String(S.hall.starterSkills || "").split("\n").forEach(function (line) {
      var parts = line.split("|").map(function (x) { return x.trim(); });
      var nm = parts[0];
      if (!nm) return;
      /* 「帮我把技能补全一遍」这类指令不是技艺名，跳过（交给开场后台指令处理） */
      if (/帮我把|补全|补一下|生成|给我/.test(nm)) return;
      D.HERO_PC.skills[nm] = { 等级: Number(parts[1]) || 1, 描述: parts[2] || "", 来源: "创建器·自定义" };
    });
    /* ⑫历史任务（默认空白，不强制主线） */
    S.mainlineOn = S.hall.mainline === true;
    if (PROF_TREE_MAP[S.hall.cls]) S.prof = PROF_TREE_MAP[S.hall.cls];
    /* 开局三联：①档案写进叙事变量树（模型从第一句起就知道你是谁）
                ②本机存档落盘（刷新不回档） */
    syncHeroToVars(true);
    saveSnapshot();
    renderCharacter(); renderHud(); renderSettings && renderSettings(); renderSkills();
    renderInventory(); renderHeroes(); renderCombat();
    closeHall();
    var perkNote = (race && race.bonus && race.bonus.free) ? "，种族加成已任选两项 +1" : "";
    /* 未选资质/回路时不在提示里代填档位（资质默认值仅用于内部兜底，不代表玩家选择） */
    var aptNote = S.hall.aptitude ? " · 资质「" + apt.name + "」" : "";
    var circNote = (S.hall.circuit && circ) ? " · 回路「" + circ.name + "」" : "";
    toast({
      type: "success", title: "旅人已就绪",
      msg: (D.HERO_PC.name ? D.HERO_PC.name + " · " : "") + D.HERO_PC.race +
        (D.HERO_PC.cls ? " · " + D.HERO_PC.cls + " Lv." + D.HERO_PC.jobLevel : " · 无职业") +
        " · 总等级 " + D.HERO_PC.totalLevel + "（" + D.HERO_PC.tier + "）" +
        aptNote + circNote +
        (hero ? "，英灵「" + hero.name + "」已缔结契约。" : "，未缔结英灵，独身上路。") + perkNote
    });
    switchView("tavern");
    /* 踏上旅途 → 自动发一条后台指令：模型按人设与变量生成开场白，并整理玩家可能留下的
       非结构化输入（例如在自定义技艺里写「帮我把技能补全一遍」）。 */
    if (window.TAVERN) window.TAVERN.paint();
    var openingChat=window.ST.store.activeChat();
    setTimeout(function () {
      if (openingChat===window.ST.store.activeChat() && !window.ST.store.state.isSending) sendOpeningTurn();
    }, 500);
  }

  /* 首发开场：把创建器的原始输入一并交给模型整理成结构化变量 */
  function sendOpeningTurn() {
    var ST = window.ST;
    var st = ST && ST.store;
    if (!st || !st.activeChat) return;
    var chat = null;
    try { chat = st.activeChat(); } catch (e) { return; }
    if (!chat) return;
    /* 只在一局的开头跑一次 */
    if (chat.openingSent || st.state.isSending) return;
    if ((chat.messages || []).some(function (m) { return m.role === "assistant"; })) return;
    var api = (st.state.settings && st.state.settings.api) || {};
    if (!String(api.apiKey || "").trim()) {
      toast({ type: "warn", title: "尚未配置接口", msg: "配置接口后，在叙事页点「生成角色开场」。" });
      return;
    }

    var p = D.HERO_PC;
    var rawSkillText = String(S.hall.starterSkills || "").trim();
    var lines = [
      "（后台·开局指令，玩家看不到这段字）",
      "请根据本局已定的角色档案与当前变量，直接输出本局开场：",
      "1. <maintext>：开场正文。从出生地与背景故事自然切入，写出主角此刻的处境与第一个可交互对象；不要罗列属性数值、不要复述设定、不要写「醒来」八股。",
      "2. 整理玩家输入：若「玩家原文」里有非结构化描述（如「帮我把技能补全一遍」「我想要一套火系连招」），请按职业、职业等级与魔力回路，把它们整理成结构化角色技能，写入 <UpdateVariable> 的 /主角/资产与能力/角色技能（每项含 等级 / 来源 / 说明，技能名与效果必须符合职业与等级上限，不得超模）。",
      "3. <option> 给出 3 个开场选择。",
      "【玩家原文·自定义技艺】" + (rawSkillText || "（空）"),
      "【已选初始技艺】" + ((p.starterSkills || []).map(function (x) { return x.名称; }).join("、") || "（无）"),
      "【已选加护】" + (p.blessingGrant ? (p.blessingGrant.name + (p.blessingGrant.group ? "（" + p.blessingGrant.group + "）" : "")) : "（无）")
    ];
    st.sendGameMessage(lines.join("\n"), { kind: "opening" }).catch(function (e) {
      if (console && console.warn) console.warn("[OPENING] 开场生成失败：", e && e.message);
    });
  }
  function randomHall() {
    function pick(l) { return l[Math.floor(Math.random() * l.length)].id; }
    var races = D.HALL.races;
    var lands = D.HALL.homelands.filter(function (h) { return !h.ifend || S.dlc.ifend; });
    var classes = D.HALL.classes.filter(function (c) { return !c.ifend || S.dlc.ifend; });
    var heroes = visibleHeroes();
    S.hall.race = pick(races); S.hall.homeland = pick(lands);
    S.hall.cls = pick(classes); S.hall.clsCustom = "";
    S.hall.blessing = pick(D.HALL.blessings);
    S.hall.hero = Math.random() < 0.15 ? "none" : pick(heroes);
    /* 随机资质（按购点池加权：免费档更常见）与属性分配、行囊勾选 */
    var pool = D.HALL.aptitudes.filter(function (a) { return a.cost <= 2; });
    S.hall.aptitude = pick(pool);
    /* 随机魔力回路 / 等级（低阶更常见，符合世界书「品质天生决定上限」） */
    S.hall.circuit = pick(D.CIRCUITS.filter(function (c) { return c.id !== "perfect"; }));
    S.hall.totalLevel = 1 + Math.floor(Math.random() * 8);
    S.hall.jobLevel = 1 + Math.floor(Math.random() * S.hall.totalLevel);
    S.hall.pendingJobLevel = Math.floor(Math.random() * 3);
    S.hall.advRank = D.ADV_RANKS[Math.floor(Math.random() * 2)].id;
    var race = races.filter(function (x) { return x.id === S.hall.race; })[0] || { bonus: {} };
    S.hall.attrAlloc = {};
    var pts = attrPool();
    while (pts > 0) {
      var k = D.ATTR_KEYS[Math.floor(Math.random() * D.ATTR_KEYS.length)];
      S.hall.attrAlloc[k] = (S.hall.attrAlloc[k] || 0) + 1; pts--;
    }
    S.hall.freeBonus = race.bonus && race.bonus.free
      ? D.ATTR_KEYS.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 2) : [];
    /* 随机行囊：按职业与等级从目录里随机购置，点数用尽为止（原版点数制，可能空手） */
    S.hall.equip = {};
    (function () {
      var job = hallJobName();
      var group = classGroupOf(job);
      var lvl = Number(S.hall.totalLevel) || 1;
      var pool = [];
      Object.keys(D.EQUIP_DB).forEach(function (cat) {
        (D.EQUIP_DB[cat] || []).forEach(function (it) {
          if (it.job) { if (it.job === job && it.lvl <= lvl) pool.push(it); return; }
          if (it.lvl <= lvl && (it.group === "universal" || it.group === group)) pool.push(it);
        });
      });
      var max = lvl * (D.HALL.equipPointsPerLevel || 5), spent = 0, guard = 0;
      while (guard++ < 60) {
        var it = pool[Math.floor(Math.random() * pool.length)];
        if (!it || spent + it.cost > max) break;
        S.hall.equip[it.id] = (S.hall.equip[it.id] || 0) + 1;
        spent += it.cost;
        if (Math.random() < 0.35) break;
      }
    })();
    renderHall();
    toast({ type: "arcane", title: "随机命运", msg: "本源意志为你掷出了新的骰子。" });
  }

  /* ---------------- 事件绑定 ---------------- */
  function bind() {
    $$(".rail-btn[data-view]").forEach(function (b) {
      b.addEventListener("click", function () { switchView(b.getAttribute("data-view")); });
    });
    // 顶栏
    $("#btn-create-hall").addEventListener("click", openHall);
    $("#btn-char-recreate").addEventListener("click", openHall);
    $("#btn-settings-quick").addEventListener("click", function () { switchView("settings"); });
    $("#btn-notifications").addEventListener("click", function () { toggleNotif(); });
    $("#btn-notif-close").addEventListener("click", function () { toggleNotif(false); });
    $("#btn-notif-clear").addEventListener("click", function () { S.notifs = []; renderNotifCenter(); });
    /* 职业等级提升按钮在角色页内重复渲染，用事件委托绑定一次即可 */
    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("#btn-job-levelup") : null;
      if (b) { e.preventDefault(); spendJobLevel(); }
    });

    // 战斗（由 <战斗结算> 标签触发的事件界面）
    $("#btn-combat-back").addEventListener("click", function () { switchView("tavern"); });
    $("#btn-ult-show").addEventListener("click", function () { showUltimate(pickUlt()); });
    $("#btn-combat-end").addEventListener("click", function () {
      confirmBox({
        eyebrow: "战斗结算",
        title: "结束战斗",
        msg: "结束当前战斗并进入结算？未击败的魔王将保留其阶段与形态。",
        ok: "结束战斗",
        onOk: function () {
          toast({ type: "success", title: "战斗已结束", msg: "获得经验 120，掉落「中阶魔兽核」×1（原型演示）。" });
          switchView("tavern");
        }
      });
    });
    // 紧张度 / 骰子（右栏常驻面板）
    $("#btn-roll-d20").addEventListener("click", function () { rollD20(); });
    $("#dice-face").addEventListener("click", function () { rollD20(); });
    $$("[data-tension]").forEach(function (b) {
      b.addEventListener("click", function () { changeTension(b.getAttribute("data-tension")); });
    });
    // 角色
    $("#btn-char-allocate").addEventListener("click", openAllocDialog);
    // 行囊
    $("#btn-inv-sort").addEventListener("click", function () {
      S.invSortByRarity = !S.invSortByRarity;
      renderInventory();
      toast({ type: "info", title: "排序方式", msg: S.invSortByRarity ? "已按品阶从高到低排列。" : "已按默认顺序排列。", timeout: 2400 });
    });
    // 主线
    $("#btn-if-line").addEventListener("click", toggleIfLine);
    // 战斗
    $("#btn-ult-show").addEventListener("click", function () { showUltimate(pickUlt()); });
    $("#btn-combat-end").addEventListener("click", function () {
      confirmBox({
        eyebrow: "战斗结算",
        title: "结束战斗",
        msg: "结束当前战斗并进入结算？未击败的魔王将保留其阶段与形态。",
        ok: "结束战斗",
        onOk: function () { toast({ type: "success", title: "战斗已结束", msg: "获得经验 120，掉落「中阶魔兽核」×1（原型演示）。" }); }
      });
    });
    // 创建大厅
    $("#btn-hall-close").addEventListener("click", closeHall);
    $("#btn-hall-random").addEventListener("click", randomHall);
    $("#btn-hall-start").addEventListener("click", startGame);
    // 键盘
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { if (ultOverlay) closeUlt(); else if (!$("#modal-root").hidden) closeModal(); else if (!$("#notif-center").hidden) toggleNotif(false); else if (!$("#creation-hall").hidden) closeHall(); }
    });
    // 点击空白关闭通知
    document.addEventListener("click", function (e) {
      var panel = $("#notif-center");
      if (!panel.hidden && !panel.contains(e.target) && !$("#btn-notifications").contains(e.target)) toggleNotif(false);
    });
  }

  /* ---------------- 酒馆变量 → 游戏界面（后端逻辑接回 UI） ---------------- */
  /* 神术栏归一：`{ 术名: { 等级, 消耗信仰 | 消耗MP, 描述 } }`（源码变量列表口径）。
     AI 若照旧写「消耗MP」也认，换算成信仰消耗 —— 神术不再扣 MP。 */
  function normalizeDivineBar(raw) {
    var out = {};
    if (!raw || typeof raw !== "object") return out;
    Object.keys(raw).forEach(function (nm) {
      if (!nm || nm.charAt(0) === "_" || nm.charAt(0) === "$") return;
      var e = raw[nm];
      if (e == null) return;
      if (typeof e === "string") {
        out[nm] = { 等级: 1, 消耗: faithCostOf(1), 描述: e };
        return;
      }
      if (typeof e !== "object") return;
      var lv = Math.max(1, Number(e.等级 != null ? e.等级 : e.lv) || 1);
      var rawCost = e.消耗信仰 != null ? e.消耗信仰 : e.消耗MP;
      var cost = Number(String(rawCost == null ? "" : rawCost).replace(/[^0-9]/g, ""));
      if (!cost) cost = faithCostOf(lv);
      out[nm] = { 等级: lv, 消耗: cost, 描述: String(e.描述 || e.说明 || "") };
    });
    return out;
  }

  function applyGameVariables(vars) {
    if (!vars || typeof vars !== "object") return;
    var p = D.HERO_PC;
    /* Schema 树（stat_data 结构）派生平铺视图；显式平铺键（<vars>）优先，树键兜底 */
    var pc = vars.主角 || {}, world = vars.世界 || {}, hero = vars.英灵 || {};
    var bi = pc.基础信息 || {}, ba = pc.基础属性 || {}, bs = pc.基础状态 || {}, ac = pc.资产与能力 || {};
    var flags = vars.$flags || {};
    var derived = {
      HP: bs.HP && bs.HP.当前, HP上限: bs.HP && bs.HP.最大,
      MP: bs.MP && bs.MP.当前, MP上限: bs.MP && bs.MP.最大,
      SP: bs.SP && bs.SP.当前, SP上限: bs.SP && bs.SP.最大,
      经验值: bs.经验值 && bs.经验值.当前, 升级所需: bs.经验值 && bs.经验值.升级所需,
      金钱: ac.货币,
      等级: bs.总等级, 冒险者等级: bs.冒险者等级, 等阶: pc.等阶,
      英灵: hero.名称, 残响之力: hero.残响之力,
      四传奇羁绊: world.四传奇羁绊,
      当前区域: world.当前位置 || world.当前地点, 当前地点: world.当前地点,
      日期: world.日期, 时间: world.时间,
      紧张度: flags.紧张度 && flags.紧张度.当前值
    };
    /* Schema 树（stat_data 结构）为真源：树键派生值覆盖平铺镜像；未映射的平铺键仍可读 */
    var v = {};
    Object.keys(vars).forEach(function (k) { if (vars[k] != null) v[k] = vars[k]; });
    Object.keys(derived).forEach(function (k) { if (derived[k] != null) v[k] = derived[k]; });
    /* 是否已真正开局：变量树出现实质角色进展时才算启程
       —— 未启程时界面一律保持空态，绝不把默认值（平庸资质 / F 级 / 清单位置）当作玩家数据写回 */
    var progressed = (typeof bs.总等级 === "number" && bs.总等级 > 1) ||
      (bs.HP && bs.HP.最大 > 0) ||
      !!(bi.性别 || bi.年龄) ||
      !!(ac.装备栏 && Object.keys(ac.装备栏).length) ||
      !!(Object.keys(pc.任务 || {}).length) ||
      !!hero.名称 ||
      !!world.当前位置;
    if (progressed || bi.姓名) S.started = true;
    var live = S.started;

    if (live) {
      if (bi.姓名 != null) { p.name=String(bi.姓名); p.sig=p.name.slice(0,1); }
      if (bi.性别 != null) p.gender=String(bi.性别);
      if (bi.年龄 != null) p.age=Number(bi.年龄)||0;
      if (bi.种族 != null) p.race=String(bi.种族);
      if (bi.背景 != null) p.backstory=String(bi.背景);
      if (bi.魔力回路) p.circuit={grade:bi.魔力回路.品阶||"",desc:bi.魔力回路.描述||""};
      if (bi.加护 != null) p.blessing.name=bi.加护;
      /* 资质 / 六维 / 未分配点数 / 装备栏（Schema 直通） */
      if (bi.资质 && typeof bi.资质 === "object" && bi.资质.等级) {
        p.aptitude = { name: bi.资质.等级, eff: bi.资质.经验获取效率 == null ? 100 : bi.资质.经验获取效率, desc: bi.资质.描述 || "" };
      }
      if (ba && typeof ba === "object") {
        /* 只吃「有效的六维」：0 / 空值一律不覆盖，避免 initvar 空壳把创建结果冲掉 */
        D.ATTR_KEYS.forEach(function (k) { if (typeof ba[k] === "number" && ba[k] > 0) p.attrs[k] = ba[k]; });
        if (typeof ba.未分配点数 === "number" && ba.未分配点数 >= 0) p.freePoints = ba.未分配点数;
      }
      if (ac.装备栏 && typeof ac.装备栏 === "object") {
        /* Schema 装备栏：{ 槽位: { 物品名, 品阶, 面板效果 } } → 界面用 { 槽位: 物品名 } */
        var eqMap = {};
        Object.keys(ac.装备栏).forEach(function (slot) {
          var e = ac.装备栏[slot];
          var nm = typeof e === "string" ? e : (e && (e.物品名 || e.name)) || "";
          if (nm) eqMap[normalizeEquipSlot(slot)] = nm;
        });
        p.equipped = eqMap;
      }
      if (ac.物品栏 && typeof ac.物品栏 === "object") {
        p.inventory=normalizeSchemaInventory(ac.物品栏);
      }
      /* 任务：主角.任务 { 名称: { 状态, 来源/类型, 描述 } } —— 只显示变量里真实存在的任务。
         世界书规则：已完成/已交付的任务清出上下文；界面保留但标成「已完成」，不再算在办。 */
      if (pc.任务 && typeof pc.任务 === "object") {
        var qlist = [];
        Object.keys(pc.任务).forEach(function (nm) {
          var q = pc.任务[nm];
          if (!q || typeof q !== "object") { qlist.push({ name: nm, sub: "", val: "进行中", type: "gold" }); return; }
          var st = String(q.状态 || q.status || "进行中");
          var src = String(q.来源 || q.类型 || q.类别 || "");
          var desc = String(q.描述 || q.目标 || "").replace(/\s+/g, " ").slice(0, 28);
          qlist.push({
            name: nm,
            sub: [src, desc].filter(Boolean).join(" · "),
            val: st,
            type: /已完成|已交付|已结束|完成/.test(st) ? "off" : (/主线/.test(src) ? "gold" : "arcane")
          });
        });
        p.quests = qlist;
      }
      /* 主线进度：主角.主线 { 章节, 进度 } —— 未写就停在序章 */
      if (pc.主线 && typeof pc.主线 === "object") {
        /* 主线：兼容旧「章节」写法，同时承载阶段式任务（阶段/目标/进度/已完成） */
        p.mainline = {
          chapter: pc.主线.章节 || pc.主线.chapter || "",
          progress: pc.主线.进度 || "",
          阶段: pc.主线.阶段 || "",
          目标: pc.主线.目标 || "",
          已完成: Array.isArray(pc.主线.已完成) ? pc.主线.已完成 : []
        };
      }
      /* 纪元触发器：日期与魔王降世进度（$flags.魔王降世进度），没有就留空显示「未知」 */
      if (world.日期) p.date = String(world.日期);
      var dp = (flags.魔王降世进度 != null ? flags.魔王降世进度 : world.魔王降世进度);
      if (dp && typeof dp === "object") dp = dp.当前值 != null ? dp.当前值 : dp.进度;
      if (typeof dp === "number") p.demonProgress = dp;
      else if (typeof dp === "string" && dp !== "" && !isNaN(Number(dp))) p.demonProgress = Number(dp);

      /* 奥义 / 权能：只在世界书真的写入后才生效（玩家是否已获得传承由引擎判定）；
         变量树里这一段为空时保留已有传承，不让空壳把奥义页清空 */
      if (ac.奥义 && typeof ac.奥义 === "object") p.ults = ST.clone(ac.奥义);
      if (ac.权能 && typeof ac.权能 === "object") p.authority = Object.keys(ac.权能)[0] || null;
      if (v.HP != null) p.vitals.hp[0] = v.HP;
      if (v.HP上限 != null) p.vitals.hp[1] = v.HP上限;
      if (v.MP != null) p.vitals.mp[0] = v.MP;
      if (v.MP上限 != null) p.vitals.mp[1] = v.MP上限;
      if (v.SP != null) p.vitals.sp[0] = v.SP;
      if (v.SP上限 != null) p.vitals.sp[1] = v.SP上限;
      /* 信仰与信仰之池：信仰只认变量里写下的（源码「信仰神术控制器」按 基础信息.信仰 取术式库），
         没有就是没有 —— 绝不落一个默认神明。 */
      if (bi.信仰 != null) p.faith = String(bi.信仰 || "");
      if (bi.信仰简述 != null) p.faithNote = String(bi.信仰简述 || "");
      if (bi.战斗方式 != null && bi.战斗方式 !== "") p.combatStyle = String(bi.战斗方式);
      var fpv = bs.信仰之池;
      if (fpv && typeof fpv === "object") {
        p.faithPool = [Number(fpv.当前) || 0, Number(fpv.最大) || 0];
      } else {
        var rp = (window.ST && ST.faithPool) ? ST.faithPool(pc) : null;
        p.faithPool = rp ? [rp.当前, rp.最大] : [0, 0];
      }
      /* 家族 / 产业：源码根容器（/家族、/产业）。成员与产业都按原 schema 读，
         界面只做展示，收益结算在 rules-engine（AI 不许手写收益）。 */
      if (vars.家族 && typeof vars.家族 === "object") {
        p.family = {
          note: String(vars.家族.谱系说明 || ""),
          fund: Number(vars.家族.公账) || 0,
          members: (vars.家族.成员 && typeof vars.家族.成员 === "object") ? vars.家族.成员 : {}
        };
      }
      if (vars.产业 && typeof vars.产业 === "object") p.estates = vars.产业;
      /* 追踪记录（流水账）：按写入顺序取最近 12 条，界面只读 */
      if (world.追踪记录 && typeof world.追踪记录 === "object") {
        var _flows = Object.keys(world.追踪记录).map(function (k) {
          var f = world.追踪记录[k] || {};
          return {
            时间: String(f.时间 || ""), 类型: String(f.类型 || ""),
            金额: Number(f.金额) || 0, 物品: String(f.物品 || ""),
            余额: Number(f.余额) || 0, 说明: String(f.说明 || "")
          };
        }).filter(function (f) { return f.时间 || f.类型 || f.金额; });
        p.cashflow = _flows.slice(-12);
      }
      /* 神术栏：变量为真源。空对象 = 尚未习得，界面显示空态（不预置术式）。
         空的时候不覆盖本机已达成的习得（与物品栏同策略，避免空壳把创建器点选冲掉）。 */
      var _dvNext = normalizeDivineBar(ac.神术栏);
      if (ac.神术栏 != null) p.divines = _dvNext;
      /* 角色技能：变量为真源，并按「重建」处理（见 ST.mergeSkillMap）。
         以前只增不减，玩家删掉一条下一帧就被灌回来 —— 这是「删除没效果」的根因。 */
      p.skills = (window.ST && ST.mergeSkillMap) ? ST.mergeSkillMap(ac, p.skills) : (p.skills || {});
      /* 自身状态（主角.基础状态.自身状态 { 状态名: { 描述 } }）→ 档案状态标签。
         规则引擎在 HP 归零时写入「昏迷」，这里负责显示出来，否则玩家血量见底却毫无提示。 */
      p.status = Object.keys(bs.自身状态 || {}).filter(function (k) {
        return k && String(k).charAt(0) !== "_";
      });
      if (v.经验值 != null) p.xp[0] = v.经验值;
      if (v.升级所需 != null) p.xp[1] = v.升级所需;
      if (v.金钱 != null) p.money.gold = v.金钱;
      if (v.银盾 != null) p.money.silver = v.银盾;
      if (v.铜盾 != null) p.money.copper = v.铜盾;
      if (v.残响之力 != null) p.resonance = v.残响之力;
      if (v.契约度 != null) p.spiritBond = v.契约度;
      if (hero.名称==="") {p.spiritName="";p.spiritBond=0;p.resonance=0;}
      if (v.英灵) {
        /* 卡内「不缔结英灵」的写法（无 / 未契约）一律视作无英灵，不得当成名字写进档案 */
        var rawSpirit = String(v.英灵).trim();
        if (/^(无|未契约|未缔结|独身|独身上路|空|none)$/i.test(rawSpirit)) {
          p.spiritName = ""; p.spiritBond = 0; p.resonance = 0;
        } else {
          var _sh = heroByFuzzy(rawSpirit);
          p.spiritName = _sh ? _sh.name : rawSpirit;
        }
      }
      /* 职业等级 / 待分配职业等级：升级只发「待分配」，换成职业等级才长 HP/MP/SP 与技能点。
         不回灌的话界面会一直停在创建时的数值，与变量里的真实等级脱节。 */
      if (typeof bs.待分配职业等级 === "number") p.pendingJobLevel = bs.待分配职业等级;
      var jobsObj = (bs.职业信息 && typeof bs.职业信息 === "object") ? bs.职业信息 : {};
      var mainJob = jobsObj[p.cls] || jobsObj[Object.keys(jobsObj)[0] || ""] || null;
      if (mainJob && typeof mainJob.等级 === "number" && mainJob.等级 > 0) p.jobLevel = mainJob.等级;
      /* 整棵职业信息同步给界面：角色页职业卡片渲染的是 jobInfo，
         此前只更了 jobLevel 单值，导致脚本/AI 升级后卡片永远停在创建时的 "Lv.6"。 */
      if (bs.职业信息 && !Object.keys(jobsObj).length) {p.jobInfo={};p.cls="";p.jobLevel=0;}
      if (Object.keys(jobsObj).length) {
        if (!jobsObj[p.cls]) p.cls=Object.keys(jobsObj)[0];
        var cleanJobs = {};
        Object.keys(jobsObj).forEach(function (jn) {
          var jd = jobsObj[jn];
          if (!jd || typeof jd !== "object") return;
          var lv = Number(jd.等级);
          if (!isFinite(lv) || lv <= 0) return;
          cleanJobs[jn] = { 等级: lv, 技能点: Number(jd.技能点) || 0 };
        });
        if (Object.keys(cleanJobs).length) p.jobInfo = cleanJobs;
      }
      /* 总等级：优先 基础状态.总等级（Schema 的正源）；顶层「等级」是旧口径，
         小于职业等级时不得覆盖界面（否则职业 Lv.4 却显示总等级 1）。 */
      var _tl = Number(bs.总等级) || 0;
      var _top = Number(v.等级) || 0;
      var _jl = Number((mainJob && mainJob.等级) || 0);
      var _cand = Math.max(_tl, _top);
      if (_cand > 0 && _cand >= _jl) p.totalLevel = _cand;
      if (v.冒险者等级) p.rank = v.冒险者等级;
      if (v.等阶) p.tier = v.等阶;
      if (v.加护) p.blessing.name = v.加护;
      else if (ac.加护 && typeof ac.加护 === "object") {
        /* 树里的加护写作 { 名称, 说明 }；空对象不算「有加护」 */
        var blName = ac.加护.名称 || ac.加护.name || "";
        if (blName) { p.blessing.name = blName; p.blessing.rankName = blName; p.blessing.desc = ac.加护.说明 || ""; }
      }
      if (v.四传奇羁绊 && typeof v.四传奇羁绊 === "object") {
        LEGEND_BONDS = Object.keys(v.四传奇羁绊).map(function (n) {
          return [n, Number(v.四传奇羁绊[n]) || 0];
        });
      }
      /* 世界状态（顶栏区域 / 地点 / 日期）落库到主角对象，由 renderHud 统一渲染 */
      if (v.当前区域) p.regionLabel = v.当前区域;
      if (v.当前地点) p.loc = v.当前地点;
      if (v.日期) p.dateLabel = v.日期 + (v.时间 ? " · " + v.时间 : "");
    }
    if (v.紧张度 != null) setTension(v.紧张度);
    /* 变量落库后同步所有以主角数据为源的视图（英灵缔结 / 等级 / 技艺 / 资源） */
    renderHud();
    renderCharacter();
    renderSkills();
    renderCombat();
    renderInventory();
    renderHeroes();
    if (S.view==="party") renderParty();
    if (S.view==="mainline") renderMainline();
    /* 信仰页由变量驱动（信仰 / 信仰之池 / 神术栏），每回合落库后跟着刷新 */
    if (typeof renderDivine === "function") renderDivine();
  }

  /* ---------------- 开场白正文 → HTML（卡内标签的玩家化渲染） ---------------- */
  function heroByFuzzy(name) {
    if (!name) return null;
    var h = heroOf(name);
    if (h) return h;
    return D.HEROES.filter(function (x) {
      return name.indexOf(x.name) >= 0 || x.name.indexOf(name) >= 0;
    })[0] || null;
  }
  /* 同伴 NPC 模糊匹配：剧情角色（NPCS）+ 游离势力同伴（COMPANIONS）共用一张表。
     匹配顺序：名称精确 → 别名精确/包含 → 名称互相包含（与 heroByFuzzy 同策略） */
  function npcByFuzzy(name) {
    if (!name) return null;
    var pool = (D.NPCS || []).concat(D.COMPANIONS || []);
    var exact = pool.filter(function (x) { return x.name === name; })[0];
    if (exact) return exact;
    var byAlias = pool.filter(function (x) {
      return (x.alias || []).some(function (a) {
        return a === name || name.indexOf(a) >= 0 || a.indexOf(name) >= 0;
      });
    })[0];
    if (byAlias) return byAlias;
    return pool.filter(function (x) {
      return name.indexOf(x.name) >= 0 || x.name.indexOf(name) >= 0;
    })[0] || null;
  }
  /* 统一说话人解析（气泡归属的唯一入口）
     优先级：名称精确（英灵→同伴）→ 同伴别名 → 英灵包含 → 同伴包含。
     这样「莉莉丝·诺恩」按精确命中魔女候选，不会被英灵「莉莉丝」按包含规则抢走；
     而单独的「莉莉丝」仍归英灵（精确命中），两个同名的不同角色各归各位。 */
  function speakerByFuzzy(name) {
    if (!name) return null;
    var heroExact = D.HEROES.filter(function (x) { return x.name === name; })[0];
    if (heroExact) return { kind: "hero", who: heroExact };
    var pool = (D.NPCS || []).concat(D.COMPANIONS || []);
    var exact = pool.filter(function (x) { return x.name === name; })[0];
    if (exact) return { kind: exact.race ? "companion" : "npc", who: exact };
    var byAlias = pool.filter(function (x) {
      return (x.alias || []).some(function (a) { return a === name || name.indexOf(a) >= 0; });
    })[0];
    if (byAlias) return { kind: byAlias.race ? "companion" : "npc", who: byAlias };
    var h = heroByFuzzy(name);
    if (h) return { kind: "hero", who: h };
    var n = npcByFuzzy(name);
    if (n) return { kind: n.race ? "companion" : "npc", who: n };
    return null;
  }
  /* 地点 CG 文件名归一：模型写法五花八门（「阿尔比恩王国/西境」「阿尔比恩西境」「西境」），
     统一折到 assets/scenes/ 下的实际文件名，避免命中不了图而降级成文字条。 */
  var SCENE_ALIAS = {
    "阿尔比恩西境": "阿尔比恩·西境", "阿尔比恩南境": "阿尔比恩·南境",
    "阿尔比恩东境": "阿尔比恩·东境", "阿尔比恩北境": "阿尔比恩·北境",
    "西境": "阿尔比恩·西境", "南境": "阿尔比恩·南境",
    "东境": "阿尔比恩·东境", "北境": "阿尔比恩·北境",
    "白崖": "白崖城", "白崖港": "白崖城", "白崖城港口": "白崖城",
    "沉默方舟": "先民遗迹", "浮空群岛": "云中秘境",
    "巨树世界": "绿华之庭", "蛮荒与龙巢": "鳞荒",
    "北境与霜龙": "霜穹", "永夜与萤城": "烬渊",
    "魔潮废土": "莫尔加纳", "新大陆": "乌尔坎", "新大陆·乌尔坎": "乌尔坎"
  };
  function sceneFileOf(name) {
    var n = String(name || "").replace(/\s+/g, "").trim();
    if (!n) return "";
    if (SCENE_ALIAS[n]) return SCENE_ALIAS[n];
    var k = n.replace(/^小世界[·・]?/, "").replace(/^阿尔比恩王国[·・/]?/, "阿尔比恩");
    if (SCENE_ALIAS[k]) return SCENE_ALIAS[k];
    return k || n;
  }
  function renderOpeningHTML(text, userName) {
    var src = String(text == null ? "" : text).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var uname = esc(userName || "旅人");
    var frags = [];
    function keep(html) { frags.push(html); return "\u0000" + (frags.length - 1) + "\u0000"; }

    // ⓪ 阶段性思维链 / 作者注：<!-- … --> 与 <thinking> 块一律隐藏（不渲染、不占位）
    src = stripThoughts(src);

    // ⓪b 地点风景 CG：<location>地点名</location>（世界书「图片CG」协议，须先于通用标签规则）
    //    图片取自 assets/scenes/<地点名>.webp；名称必须与白名单完全一致，找不到图时降级为纯文字条
    src = src.replace(/<location>([\s\S]*?)<\/location>/gi, function (m, name) {
      var raw = String(name).replace(/\s+/g, "").trim();
      if (!raw) return "";
      var n = sceneFileOf(raw);
      var path = "assets/scenes/" + encodeURIComponent(n) + ".webp";
      return keep('<figure class="op-scene">' +
        '<img class="op-scene-img" src="' + path + '" alt="' + esc(raw) + '" loading="lazy" ' +
        'onerror="this.parentNode.className=\'op-scene is-missing\';this.remove();">' +
        '<figcaption class="op-scene-cap">' + icon("i-map") + "<span>" + esc(raw) + "</span></figcaption></figure>");
    });

    // ① 多行块：<战斗结算> / <game_data>（块内若混入作者注，同样剥离后再渲染）
    src = src.replace(/<(战斗结算|game_data)>([\s\S]*?)<\/\1>/g, function (m, tag, body) {
      var b = esc(stripThoughts(body).trim());
      if (tag === "战斗结算") {
        return keep('<div class="op-combat"><div class="op-combat-title">' + icon("i-sword") + "战斗结算</div><pre>" + b + "</pre></div>");
      }
      return keep('<div class="op-gamedata"><pre>' + b + "</pre></div>");
    });
    // ② 内心话 <pp>（须先于通用标签规则，避免被误吞）
    src = src.replace(/<pp>([\s\S]*?)<\/pp>/g, function (m, body) {
      return keep('<p class="op-pp">' + esc(body.trim()) + "</p>");
    });
    // ②b 魔王专属对话：<魔王…> / <奥姆尼斯> / <渊核> → 魔王专属对话框（与英灵气泡区分）
    src = src.replace(/<(魔王[^<>\n|]*|奥姆尼斯|渊核)(?:\|([^<>\n]+?))?>([\s\S]*?)<\/\1>/g, function (m, name, emotion, body) {
      return keep('<div class="op-demon"><span class="demon-av">' + esc(D.DEMON.sig) + '</span>' +
        '<div class="demon-body"><div class="demon-name">' + esc(name === "渊核" ? D.DEMON.name : (name === "奥姆尼斯" ? D.DEMON.name : name)) +
        (emotion ? '<span class="demon-emotion">' + esc(emotion) + '</span>' : "") +
        '</div><p>' + esc(body.trim()) + "</p></div></div>");
    });
    // ③ 英灵 / 同伴NPC 对话：<名称> / <名称|情绪>（统一走 speakerByFuzzy 定归属；都不命中落回 ④ 兜底）
    src = src.replace(/<([^<>\n|]+?)(?:\|([^<>\n]+?))?>([\s\S]*?)<\/\1>/g, function (m, name, emotion, body) {
      var sp = speakerByFuzzy(name);
      if (!sp) return m; // 非英灵非NPC（如神器低语）→ 交还 ④ 处理
      var who = sp.who;
      var isH = sp.kind === "hero";
      var isCp = sp.kind === "companion"; // 游离势力同伴（带种族字段）
      var inner = esc(body.trim()).replace(/\{\{user\}\}/g, uname);
      var av = who.img
        ? '<img class="op-spirit-av" src="' + who.img + '" alt="' + esc(who.name) + '" loading="lazy" onerror="this.remove();">'
        : '<span class="op-spirit-av op-spirit-mono">' + esc(who.sig || name.charAt(0)) + "</span>";
      return keep('<div class="op-spirit' + (isH ? "" : " op-spirit-npc") + (isCp ? " op-spirit-cp" : "") + '">' + av +
        '<div class="op-spirit-body"><div class="op-spirit-name">' + esc(who.name) +
        '<span class="op-spirit-tag">' + esc(who.title) + "</span>" +
        (isCp ? '<span class="op-spirit-race">' + esc(who.race) + "</span>" : "") +
        (emotion ? '<span class="op-spirit-emotion">' + esc(emotion) + "</span>" : "") +
        "</div><p>" + inner + "</p></div></div>");
    });
    // ④ 兜底：其他命名标签（如神器低语 <万界门钥·低语>）
    src = src.replace(/<([^<>\n|]+?)>([\s\S]*?)<\/\1>/g, function (m, name, body) {
      return keep('<div class="op-artifact"><span class="op-artifact-name">' + esc(name) + "</span><p>" + esc(body.trim()) + "</p></div>");
    });

    // ⑤ 纯文本转义 + {{user}} + 斜体 + 分段
    var plain = esc(src).replace(/\{\{user\}\}/g, uname).replace(/\*([^*\n]+)\*/g, "<i>$1</i>");
    var html = plain.split(/\n{2,}/).map(function (para) {
      var p = para.trim();
      if (!p) return "";
      // 按占位符切分：块级片段（气泡/结算块）独立成块，其余文本各自成段，避免 div 嵌进 <p>
      var segs = p.split(/\u0000(\d+)\u0000/g);
      if (segs.length === 1) return "<p>" + segs[0].replace(/\n/g, "<br>") + "</p>";
      var out = "";
      for (var i = 0; i < segs.length; i++) {
        if (i % 2 === 1) { out += frags[+segs[i]]; continue; }
        var t = segs[i].replace(/\n/g, "<br>").trim();
        if (t) out += "<p>" + t + "</p>";
      }
      return out;
    }).join("");
    // ⑥ 回填片段
    html = html.replace(/\u0000(\d+)\u0000/g, function (m, i) { return frags[+i]; });
    return html;
  }

  /* ---------------- 启动 ---------------- */
  /* 指针涟漪：按钮/卡片/页签的按压反馈（仅视觉，无逻辑副作用） */
  function initRipple() {
    if (!document.addEventListener) return;
    document.addEventListener("pointerdown", function (e) {
      var t = e.target && e.target.closest
        ? e.target.closest(".btn, .icon-btn, .hall-opt, .eq-card, .item-card, .op-card, .ptab, .eq-catbtn, .eq-jobbtn, .eq-preset")
        : null;
      if (!t) return;
      var r = t.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var s = document.createElement("span");
      s.className = "ripple";
      s.style.left = (e.clientX - r.left) + "px";
      s.style.top = (e.clientY - r.top) + "px";
      t.appendChild(s);
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 640);
    }, { passive: true });
  }

  /* ---------------- 本机存档（localStorage） ----------------
     网页端没有酒馆的服务端存档：刷新即回档的根因是「创建与游玩只写内存」——
     S（创建草稿 / 开关 / 主题 / 当前页）与 D.HERO_PC（角色档案、行囊实例）都只活在 JS 变量里。
     这里把这两块 + 战斗临时态快照到 localStorage，boot 时先回填再渲染。
     两层真源各管一段，互不覆盖：
       · D.HERO_PC      = 界面真源（姓名、行囊实例、面板数值）
       · chat.variables = 叙事真源（供 LLM 读写；开局时由 heroToVarsPatch 灌入同一份事实） */
  var SAVE_KEY = "iseria.runtime.v2";
  var saveTimer = null, lastSavedRaw = "";
  var runtimeChat = null, savesDisabled=false, drafts=Object.create(null);
  function runtimeKey() { return SAVE_KEY + ":" + runtimeChat; }
  function enterChat(id) {
    if (!id || id===runtimeChat) return;
    if (runtimeChat) {
      saveSnapshot();
      var input=$("#tv-input");
      if (input) {
        drafts[runtimeChat]=input.value;
        input.value=drafts[id]||"";
      }
    }
    var first=!runtimeChat;
    runtimeChat=id;
    lastSavedRaw="";
    D.HERO_PC=JSON.parse(blankPC);
    S.hall=JSON.parse(blankHall);
    S.started=false; S.prof=""; S.mainlineOn=false; S.ifLine=false;
    S.dlc={sheep:false,yan:false,ifend:false};
    S.notifs=[]; S.invFilter="全部"; S.tension=0; LEGEND_BONDS=[];
    combatEnemy=null; combatLog=[]; combatEngaged=false; demonEngaged=false; demonPhase=1;
    var view=S.view, theme=S.theme;
    restoreSnapshot(first && ST.store.state.chats.length===1);
    S.theme=theme;
    if (!first) S.view=view;
    if (first && $("#view-"+S.view)) switchView(S.view);
    renderNotifCenter();
  }

  function deepAssign(target, src) {
    if (!src || typeof src !== "object") return target;
    Object.keys(src).forEach(function (k) {
      var sv = src[k];
      if (sv === undefined) return;
      var tv = target[k];
      if (Array.isArray(sv)) target[k] = sv.slice();
      else if (sv && typeof sv === "object") {
        if (!tv || typeof tv !== "object" || Array.isArray(tv)) target[k] = {};
        deepAssign(target[k], sv);
      } else target[k] = sv;
    });
    return target;
  }

  function saveSnapshot() {
    if (!runtimeChat || savesDisabled) return;
    var snap = {
      v: 2,
      hall: S.hall,
      flags: {
        started: S.started, ifLine: S.ifLine, dlc: S.dlc, theme: S.theme,
        prof: S.prof, mainlineOn: S.mainlineOn, view: S.view, tension: S.tension
      },
      pc: D.HERO_PC,
      combat: {
        engaged: combatEngaged, enemy: combatEnemy, log: combatLog,
        demonEngaged: demonEngaged, demonPhase: demonPhase
      }
    };
    try {
      var raw = JSON.stringify(snap);
      if (raw === lastSavedRaw) return;          // 没变化不写，避免每帧都碰磁盘
      window.localStorage.setItem(runtimeKey(), raw);
      lastSavedRaw = raw;
    } catch (e) { /* 隐私模式 / 配额满：静默降级，不阻塞游戏 */ }
  }
  function scheduleSave() {
    if (saveTimer) return;
    saveTimer = setTimeout(function () { saveTimer = null; saveSnapshot(); }, 400);
  }
  function clearSave() {
    savesDisabled=true;
    clearTimeout(saveTimer);
    try {
      Object.keys(localStorage).filter(function(k){return k===SAVE_KEY || k.indexOf(SAVE_KEY+":")===0 || k==="iseria.activeChat.v1";})
        .forEach(function(k){localStorage.removeItem(k);});
    } catch (e) {}
    lastSavedRaw = "";
  }
  function restoreSnapshot(allowLegacy) {
    var raw = null;
    try { raw = localStorage.getItem(runtimeKey()) || (allowLegacy ? localStorage.getItem(SAVE_KEY):null); } catch (e) { return false; }
    if (!raw) return false;
    var snap = null;
    try { snap = JSON.parse(raw); } catch (e) { return false; }
    if (!snap || snap.v !== 2) return false;

    if (snap.hall && typeof snap.hall === "object") deepAssign(S.hall, snap.hall);
    var f = snap.flags || {};
    if (typeof f.started === "boolean") S.started = f.started;
    if (typeof f.ifLine === "boolean") S.ifLine = f.ifLine;
    if (f.dlc && typeof f.dlc === "object") deepAssign(S.dlc, f.dlc);
    if (f.theme) S.theme = f.theme;
    if (f.prof) S.prof = f.prof;
    if (f.mainlineOn === true) S.mainlineOn = true;
    if (typeof f.tension === "number") S.tension = f.tension;
    if (f.view) S.view = f.view;
    if (snap.pc && typeof snap.pc === "object") deepAssign(D.HERO_PC, snap.pc);

    var c = snap.combat || {};
    if (c.enemy) combatEnemy = c.enemy;
    if (Array.isArray(c.log)) combatLog = c.log;
    combatEngaged = !!c.engaged;
    demonEngaged = !!c.demonEngaged;
    demonPhase = Number(c.demonPhase) || 1;

    lastSavedRaw = raw;   // 避免刚恢复就被当成「有变化」再写一遍
    return true;
  }
  function attachAutoSave() {
    ["pointerdown", "keydown", "input", "change"].forEach(function (ev) {
      document.addEventListener(ev, scheduleSave, true);
    });
    window.addEventListener("beforeunload", saveSnapshot);
    document.addEventListener("visibilitychange", function () { if (document.hidden) saveSnapshot(); });
    setInterval(saveSnapshot, 15000);
  }

  /* ---------------- 角色档案 → 叙事变量树 ----------------
     创建器算完的种族/职业/六维/HP/行囊，必须同时写进 chat.variables，
     否则模型只看到 initvar 的空壳（人类/平庸/1 级/空行囊），
     一开口就把玩家刚建好的角色「讲回」默认值。 */
  function heroToVarsPatch() {
    var p = D.HERO_PC;
    var attrs = {};
    D.ATTR_KEYS.forEach(function (k) { attrs[k] = p.attrs[k]; });
    attrs.未分配点数 = p.freePoints || 0;

    var inv = {};
    Object.keys(p.inventory || {}).forEach(function (nm) {
      var it = p.inventory[nm] || {};
      inv[nm] = {
        物品大类: it.物品大类 || it.type || "一般物品",
        品阶: it.品阶 || it.rarity || "普通",
        装备位: it.装备位 || it.slot || "无",
        面板效果: it.面板效果 || it.stats || {},
        附加词条: it.附加词条 || it.affixes || {},
        特别机制: it.特别机制 || "",
        数量: it.数量 || it.qty || 1,
        其它说明: it.其它说明 || it.desc || ""
      };
    });
    var equip = {};
    Object.keys(p.equipped || {}).forEach(function (slot) {
      var nm = p.equipped[slot];
      if (!nm) return;
      var it = (p.inventory || {})[nm] || {};
      equip[slot] = { 物品名: nm, 品阶: it.品阶 || it.rarity || "普通", 面板效果: it.面板效果 || it.stats || {} };
    });
    var tasks = {};
    (p.quests || []).forEach(function (q) {
      if (!q || !q.name) return;
      tasks[q.name] = { 状态: q.val || "进行中", 来源: q.sub || "" };
    });
    var patch = {
      主角: {
        基础信息: {
          姓名: p.name || "",
          头像: p.avatar ? "[已设置]" : "",
          种族: p.race || "",
          性别: p.gender || "",
          年龄: p.age || 0,
          背景: p.backstory || "",
          /* 信仰：创建器填了就写，没填就留空 —— 信仰页据此决定显不显示神明与神术 */
          信仰: p.faith || "",
          信仰简述: p.faithNote || "",
          战斗方式: p.combatStyle || "",
          加护: p.blessing && p.blessing.name ? p.blessing.name : "",
          具体加护: p.blessingGrant ? (p.blessingGrant.kind === "selection"
            ? (p.blessingGrant.name + "（" + p.blessingGrant.god + " 神选）")
            : (p.blessingGrant.name + (p.blessingGrant.group ? "（" + p.blessingGrant.group + "）" : ""))) : "",
          具体加护说明: p.blessingGrant ? (p.blessingGrant.kind === "selection"
            ? ("神纹：" + p.blessingGrant.mark + "；能力方向：" + p.blessingGrant.power + "；核心禁忌：" + p.blessingGrant.taboo)
            : (p.blessingGrant.desc || "")) : "",
          魔力回路: { 品阶: (p.circuit && p.circuit.grade) || "", 描述: (p.circuit && p.circuit.desc) || "" },
          资质: {
            等级: (p.aptitude && p.aptitude.name) || "",
            描述: (p.aptitude && p.aptitude.desc) || "",
            经验获取效率: (p.aptitude && p.aptitude.eff) == null ? 100 : p.aptitude.eff
          }
        },
        等阶: p.tier || "普通",
        基础属性: attrs,
        基础状态: {
          HP: { 当前: p.vitals.hp[0], 最大: p.vitals.hp[1] },
          MP: { 当前: p.vitals.mp[0], 最大: p.vitals.mp[1] },
          SP: { 当前: p.vitals.sp[0], 最大: p.vitals.sp[1] },
          /* 信仰之池：神术系开局满池（与 MP 上限同源），非神术系 0/0 */
          信仰之池: (function () {
            var divine = (window.ST && ST.isDivineClass && ST.isDivineClass(p.cls)) ||
              Object.keys(p.jobInfo || {}).some(function (k) { return window.ST && ST.isDivineClass && ST.isDivineClass(k); });
            var mx = divine ? (p.vitals.mp[1] || 0) : 0;
            return { 当前: mx, 最大: mx };
          })(),
          经验值: { 当前: p.xp[0], 升级所需: p.xp[1] },
          职业信息: p.jobInfo || {},
          冒险者等级: p.rank || "F",
          总等级: p.totalLevel || 1,
          待分配职业等级: p.pendingJobLevel || 0
        },
        资产与能力: {
          货币: (p.money && p.money.gold) || 0,
          装备栏: equip,
          物品栏: inv,
          角色技能: (function () {
            var out = {};
            /* 创建器点选的初始技艺 + 技能树里习得的技艺，合并写入同一张表 */
            (p.starterSkills || []).forEach(function (sk) {
              if (!sk || !sk.名称) return;
              out[sk.名称] = { 等级: sk.等级 || 1, 来源: sk.来源 || "创建器", 说明: sk.说明 || "" };
            });
            Object.keys(p.skills || {}).forEach(function (nm) {
              var sk = p.skills[nm] || {};
              out[nm] = { 等级: sk.等级 || 1, 来源: sk.来源 || "技能树", 说明: sk.描述 || sk.说明 || "" };
            });
            return out;
          })(),
          奥义: p.ults || {},
          /* 神术栏：开局为空（创建器不授予神术）；习得后由叙事写入 { 术名: { 等级, 消耗信仰, 描述 } } */
          神术栏: p.divines || {}
        },
        任务: tasks
      },
      英灵: { 名称: p.spiritName || "", 残响之力: p.resonance || 0, 状态: p.spiritName ? "缔结" : "沉睡" },
      世界: {
        日期: String(p.dateLabel || "").split(" · ")[0] || undefined,
        当前位置: p.regionLabel || "",
        当前地点: p.loc || ""
      }
    };
    return patch;
  }
  function syncHeroToVars(isCreation) {
    var ST = window.ST;
    var st = ST && ST.store;
    if (!ST || !st || !st.activeChat) return false;
    var chat = null;
    try { chat = st.activeChat(); } catch (e) { return false; }
    if (!chat) return false;
    var base = chat.variables || (ST.initialStatData ? ST.initialStatData() : {});
    var patch=heroToVarsPatch();
    var next;
    if (isCreation) {
      next=ST.deepMerge(ST.initialStatData(),patch);
    } else {
      // 购买技能和分配属性不应重建主角，更不能把信仰之池回满。
      next=ST.clone(base);
      var actor=next.主角;
      actor.基础属性=Object.assign({},actor.基础属性,patch.主角.基础属性);
      actor.基础状态.职业信息=ST.deepMerge(actor.基础状态.职业信息||{},patch.主角.基础状态.职业信息);
      actor.资产与能力.角色技能=ST.deepMerge(actor.资产与能力.角色技能||{},patch.主角.资产与能力.角色技能);
    }
    var saved = Object.assign({},chat,{variables:next,updatedAt:Date.now()});
    if (isCreation) { saved.customOpening=true; saved.openingSent=false; }
    try {
      if (ST.saveChat) {
        var p = ST.saveChat(saved);
        if (p && p.catch) p.catch(function () { st.showToast("保存角色失败，请检查本地存储。", "danger"); });
      }
      if (st.state && st.state.chats) {
        st.state.chats = st.state.chats.map(function (c) {
          return c.id === chat.id ? saved : c;
        });
      }
    } catch (e) { /* store 未就绪：界面照常，下一回合还会再写 */ }
    return true;
  }

  /* 分配属性点：原来那个按钮只会给智力 +1 且只改内存（刷新即回滚、模型也不知道）。
     现在改成选属性 → 写变量树（基础属性.{属性} 与 未分配点数）→ 落库，与世界书的口径一致。 */
  function openAllocDialog() {
    var p = D.HERO_PC;
    if ((p.freePoints || 0) <= 0) {
      toast({ type: "warn", title: "无可用点数", msg: "当前没有未分配属性点，升级后才会发放。" });
      return;
    }
    var rows = D.ATTR_KEYS.map(function (k) {
      var v = p.attrs[k] || 0;
      var can = v < D.ATTR_CAP;
      return '<button class="btn btn-ghost" data-attr="' + esc(k) + '" type="button"' + (can ? "" : " disabled") +
        ' style="justify-content:space-between;width:100%;margin-bottom:6px">' +
        "<span>" + esc(k) + "</span><span>" + v + " → " + (can ? v + 1 : "封顶 " + D.ATTR_CAP) + "</span></button>";
    }).join("");
    openModal({
      eyebrow: "属性分配",
      title: "分配 1 点（剩余 " + p.freePoints + " 点）",
      body: rows + '<p class="hint" style="margin-top:8px">六维封顶 ' + D.ATTR_CAP + "，每点立刻写入角色变量与世界书，模型下一回合就能读到。</p>",
      onMount: function (root) {
        $$("[data-attr]", root).forEach(function (b) {
          b.addEventListener("click", function () {
            var k = b.getAttribute("data-attr");
            if ((D.HERO_PC.attrs[k] || 0) >= D.ATTR_CAP) return;
            allocateAttr(k, 1);
            closeModal();
          });
        });
      }
    });
  }

  /** 把 n 点写进指定属性：同时改内存状态、变量树与存档 */
  function allocateAttr(key, n) {
    var STx = window.ST, st = STx && STx.store;
    var p = D.HERO_PC;
    n = Math.max(1, Math.min(Number(n) || 1, p.freePoints || 0));
    if (!n) return;
    var cap = D.ATTR_CAP;
    if ((p.attrs[key] || 0) + n > cap) n = Math.max(0, cap - (p.attrs[key] || 0));
    if (!n) { toast({ type: "warn", title: "已达封顶", msg: key + " 不能超过 " + cap + "。" }); return; }
    var chat = null;
    try { chat = st && st.activeChat ? st.activeChat() : null; } catch (e) { chat = null; }
    if (chat) {
      var vars = chat.variables || {};
      var pcv = vars.主角 || (vars.主角 = {});
      var ba = pcv.基础属性 || (pcv.基础属性 = {});
      ba[key] = (Number(ba[key]) || 0) + n;
      ba.未分配点数 = Math.max(0, (Number(ba.未分配点数) || 0) - n);
      try {
        if (STx.saveChat) {
          var pr = STx.saveChat(Object.assign({}, chat, { variables: vars, updatedAt: Date.now() }));
          if (pr && pr.catch) pr.catch(function () { });
        }
        if (st.state && st.state.chats) {
          st.state.chats = st.state.chats.map(function (c) { return c.id === chat.id ? Object.assign({}, c, { variables: vars }) : c; });
        }
      } catch (e) { /* 落库失败：内存已改，下一回合仍会双写 */ }
      applyGameVariables(vars);
    } else {
      p.attrs[key] = (p.attrs[key] || 0) + n;
      p.freePoints = Math.max(0, (p.freePoints || 0) - n);
    }
    renderCharacter(); renderHud();
    toast({ type: "success", title: "属性已提升", msg: key + " +" + n + " → " + D.HERO_PC.attrs[key] + "，剩余 " + D.HERO_PC.freePoints + " 点。" });
  }

  /* 手动消耗「待分配职业等级」提升主职业（卡内由升级脚本按钮提供，网页端此前没有入口，
     模型忘了写职业等级时玩家就永远长不了 HP / MP / SP 与技能点） */
  function spendJobLevel() {
    var ST = window.ST, st = ST && ST.store;
    if (!st || !st.activeChat) return;
    var chat = null;
    try { chat = st.activeChat(); } catch (e) { return; }
    if (!chat) return;
    var p = D.HERO_PC;
    var main = p.cls || "";
    var vars = chat.variables || {};
    var pc = vars.主角 || (vars.主角 = {});
    var bs = pc.基础状态 || (pc.基础状态 = {});
    var jobs = bs.职业信息 || (bs.职业信息 = {});
    var pending = Number(bs.待分配职业等级) || 0;
    if (pending <= 0) { toast({ type: "warn", title: "无可用的职业等级", msg: "先靠经验升级拿到「待分配职业等级」。" }); return; }
    var name = (jobs[main] ? main : Object.keys(jobs)[0]) || main;
    if (!name) { toast({ type: "warn", title: "没有职业", msg: "尚未选定主职业。" }); return; }
    jobs[name] = jobs[name] || { 等级: 0, 技能点: 0 };
    var prev = ST.clone ? ST.clone(vars) : JSON.parse(JSON.stringify(vars));
    jobs[name].等级 = (Number(jobs[name].等级) || 0) + 1;
    /* 待分配职业等级由规则引擎在 processActor 里扣，这里不能先扣一次，否则会双倍扣减 */
    var ruled = ST.runTurnRules ? ST.runTurnRules(prev, vars) : { vars: vars, log: [] };
    var next = ruled.vars;
    try {
      if (ST.saveChat) {
        var pr = ST.saveChat(Object.assign({}, chat, { variables: next, updatedAt: Date.now() }));
        if (pr && pr.catch) pr.catch(function () { });
      }
      if (st.state && st.state.chats) {
        st.state.chats = st.state.chats.map(function (c) { return c.id === chat.id ? Object.assign({}, c, { variables: next }) : c; });
      }
    } catch (e) { /* 落库失败不影响界面 */ }
    applyGameVariables(next);
    renderCharacter(); renderHud();
    var hp = D.HERO_PC.vitals.hp;
    toast({
      type: "success", title: "职业等级提升",
      msg: "「" + name + "」→ Lv" + jobs[name].等级 + "，HP 上限 " + hp[1] + "，剩余待分配 " + bs.待分配职业等级
    });
  }

  function boot() {
    initMotes();
    initCursor();
    initRipple();
    var resumed = false;
    try {
      var bootId=localStorage.getItem("iseria.activeChat.v1");
      var prefs=JSON.parse(localStorage.getItem(SAVE_KEY+":"+bootId)||localStorage.getItem(SAVE_KEY)||"null");
      if (prefs && prefs.flags) { S.theme=prefs.flags.theme || S.theme; resumed=!!prefs.flags.started; }
    }catch(_){}
    document.body.classList.toggle("theme-parchment", S.theme === "parchment");
    setTension(S.tension);
    renderCharacter();
    renderInventory();
    renderSkills();
    renderHeroes();
    renderDivine();
    renderMap();
    renderMainline();
    renderCombat();
    renderCodex();
    renderSettings();
    renderNotifCenter();
    renderHud();
    bind();
    switchView(S.view && $("#view-" + S.view) ? S.view : "tavern");
    attachAutoSave();
    /* 恢复了本机存档就别再弹「欢迎」——直接告诉玩家「接着上次」 */
    if (resumed && S.started) {
      setTimeout(function () {
        toast({ type: "success", title: "已继续上次旅途", msg: (D.HERO_PC.name || "旅人") + " · 本机存档已恢复，刷新不再回档。", timeout: 4200 });
      }, 600);
      return;
    }
    // 开场引导
    setTimeout(function () {
      toast({ type: "arcane", title: "欢迎来到伊瑟利亚", msg: "在冒险页输入行动或点选选项推进剧情；右栏可投骰与调节紧张度。", timeout: 6000 });
    }, 700);
    setTimeout(function () {
      toast({ type: "warn", title: "纪元警报", msg: "预言中的第五次魔王降世迫在眉睫——主线章节会在世界推进中逐页解锁。", timeout: 6000 });
    }, 1600);
  }
  /* 暴露给酒馆层（tavern-ui.js）复用 */
  window.APP = {
    toast: toast, openModal: openModal, closeModal: closeModal, confirmBox: confirmBox,
    switchView: switchView, enterChat: enterChat, applyGameVariables: applyGameVariables,
    sendOpeningTurn: sendOpeningTurn, openHall: openHall, closeHall: closeHall, renderHall: renderHall,
    icon: icon, esc: esc, fmt: fmt, D: D, S: S,
    renderSkills: renderSkills, renderHud: renderHud, renderCharacter: renderCharacter, renderDivine: renderDivine,
    renderHeroes: renderHeroes,
    showCombatTag: showCombatTag, showDemon: showDemon, showUltimate: showUltimate, closeUlt: closeUlt, pickUlt: pickUlt,
    renderOpeningHTML: renderOpeningHTML,
    renderNotifCenter: renderNotifCenter, pushNotif: pushNotif,
    /* 本机存档：清空存档时要一起清；开局时把档案灌进变量树 */
    clearSave: clearSave, saveNow: saveSnapshot, syncHeroToVars: syncHeroToVars
  };

  /* 云登录回调分发：异步、不阻塞首屏。登录成功后通知 UI（设置面板云同步区） */
  function dispatchCloudAuth() {
    if (!window.ST || !window.ST.cloudRestoreAuth) return;
    window.ST.cloudRestoreAuth().then(function (r) {
      if (r && r.error) { console.warn("[CLOUD] 登录回调失败：", r.error.message || r.error); return; }
      if (r && r.session) {
        console.log("[CLOUD] 已登录");
        try { window.dispatchEvent(new CustomEvent("iseria-cloud-auth")); } catch (e) {}
      }
    }).catch(function (e) { console.warn("[CLOUD] 云入口异常：", e && e.message); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { boot(); dispatchCloudAuth(); });
  else { boot(); dispatchCloudAuth(); }
})();
