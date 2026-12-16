/* ============================================================
   世界书面板 → DOM 卡片
   ------------------------------------------------------------
   世界书 193 / 204 / 190 / 191 / 197 / 208 这些协议要求模型输出
   <enemy_data> / <检定结算> / <生产结算> / <游戏数据面板> 等块级面板。
   原卡的渲染全靠预设里 13 条 markdownOnly 正则注入整页 HTML+CSS，
   那套在 web 端会破主题、破移动端、破前缀缓存，所以这里用组件重做：
   解析 → 结构化 → 用本站的设计语言渲染。

   两种文本格式都要吃得下：
     ① 方括号行式（193）：[键|值|值]        —— 敌人 / NPC / 召唤物 / 契约兽 / 集群
     ② 竖线行式（204/190/197/191）：| 键: 值 | 键: 值 |
     ③ 缩进 YAML（208）：武器: /   名称: xxx /   词条: /     - 效果
   ============================================================ */
(function (ST) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(id, cls) {
    return '<svg class="ico ' + (cls || "") + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }
  function clampPct(a, b) {
    var n = Number(a), d = Number(b);
    if (!isFinite(n) || !isFinite(d) || d <= 0) return 0;
    return Math.max(0, Math.min(100, Math.round((n / d) * 100)));
  }

  /* ============================================================
     ① 方括号行式：[键|值|值]  另含 {小标题} 与裸文本行
     返回 { rows:[{key, vals[]}], groups:[{at, title}], texts:[{at, text}] }
     ============================================================ */
  function parseBracket(text) {
    var rows = [], groups = [], texts = [];
    String(text || "").split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim();
      if (!line) return;
      /* [键|值|值] 或 [键] —— 后者当小标题 */
      var m = /^\[([^\[\]]+)\]$/.exec(line);
      if (m) {
        var parts = m[1].split(/[|｜]/);
        var key = String(parts[0] || "").trim();
        var vals = parts.slice(1).map(function (x) { return String(x).trim(); });
        if (!vals.length) { groups.push({ at: rows.length, title: key }); return; }
        rows.push({ key: key, vals: vals });
        return;
      }
      /* {小标题} */
      var g = /^\{(.+)\}$/.exec(line);
      if (g) { groups.push({ at: rows.length, title: g[1].trim() }); return; }
      texts.push({ at: rows.length, text: line });
    });
    return { rows: rows, groups: groups, texts: texts };
  }

  /* ============================================================
     ② 竖线行式：| 键: 值 | 键: 值 |
     ============================================================ */
  function parsePipe(text) {
    var rows = [], groups = [], texts = [];
    String(text || "").split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim();
      if (!line) return;
      var g = /^\{(.+)\}$/.exec(line);
      if (g) { groups.push({ at: rows.length, title: g[1].trim() }); return; }
      if (line.charAt(0) === "|") {
        var seg = line.split("|").map(function (x) { return x.trim(); }).filter(Boolean);
        seg.forEach(function (s) {
          var kv = /^([^:：]{1,30})[:：]\s*([\s\S]*)$/.exec(s);
          if (kv) rows.push({ key: kv[1].trim(), vals: [kv[2].trim()] });
          else texts.push({ at: rows.length, text: s });
        });
        return;
      }
      var m = /^\[([^\[\]]+)\]$/.exec(line);
      if (m) {
        var parts = m[1].split(/[|｜]/);
        var key = String(parts[0] || "").trim();
        var vals = parts.slice(1).map(function (x) { return String(x).trim(); });
        if (!vals.length) { groups.push({ at: rows.length, title: key }); return; }
        rows.push({ key: key, vals: vals });
        return;
      }
      texts.push({ at: rows.length, text: line });
    });
    return { rows: rows, groups: groups, texts: texts };
  }

  function pick(parsed, keys) {
    for (var i = 0; i < keys.length; i++) {
      for (var j = 0; j < parsed.rows.length; j++) {
        if (parsed.rows[j].key === keys[i]) return parsed.rows[j];
      }
    }
    return null;
  }
  function valOf(parsed, keys) {
    var r = pick(parsed, keys);
    return r ? r.vals.filter(Boolean).join(" · ") : "";
  }

  /* ============================================================
     ③ 缩进 YAML（208 的 <game_data>）
     ============================================================ */
  function parseYaml(text) {
    var root = { children: [] };
    var stack = [{ indent: -1, node: root }];
    String(text || "").split(/\r?\n/).forEach(function (raw) {
      if (!raw.trim()) return;
      /* 208 模板前后的说明行（** - 物品·技能…）不是数据 */
      if (/^\s*\*\*/.test(raw) || /^={2,}/.test(raw.trim())) return;
      var indent = raw.match(/^(\s*)/)[1].replace(/\t/g, "  ").length;
      var line = raw.trim();
      var node;
      var li = /^[-•]\s*(.*)$/.exec(line);
      if (li) {
        node = { key: li[1].trim(), value: "", children: [], item: true };
      } else {
        var kv = /^([^:：]{1,40})[:：]\s*(.*)$/.exec(line);
        if (kv) node = { key: kv[1].trim(), value: kv[2].trim(), children: [] };
        else node = { key: line, value: "", children: [] };
      }
      while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
      stack[stack.length - 1].node.children.push(node);
      if (!node.value) stack.push({ indent: indent, node: node });
    });
    return root.children;
  }

  /* 组内渲染：列表项单独成行；纯键值排进两列小网格 */
  function renderYamlList(nodes) {
    if (!nodes || !nodes.length) return "";
    return nodes.map(function (n) {
      if (n.item) return '<div class="gp-item">' + esc(n.key) + "</div>";
      if (n.children && n.children.length) {
        /* 组里套组（基础属性 → 攻击力 / 重量）：标题 + 缩进 */
        return '<div class="gp-sub"><div class="gp-sub-h">' + esc(n.key) + "</div>" +
          renderYamlList(n.children) + "</div>";
      }
      return '<div class="gp-kv"><span>' + esc(n.key) + "</span><b>" + esc(n.value || "—") + "</b></div>";
    }).join("");
  }

  /* 顶层：简单字段进网格，带子项的字段各自成块 */
  function renderYamlRoot(nodes) {
    if (!nodes || !nodes.length) return "";
    var simple = [], blocks = [];
    nodes.forEach(function (n) { (n.children && n.children.length) ? blocks.push(n) : simple.push(n); });
    var html = "";
    if (simple.length) {
      html += '<div class="gp-kvgrid">' + simple.map(function (n) {
        return '<div class="gp-kv"><span>' + esc(n.key) + "</span><b>" + esc(n.value || "—") + "</b></div>";
      }).join("") + "</div>";
    }
    html += blocks.map(function (b) {
      return '<div class="gp-dblk"><div class="gp-dh">' + esc(b.key) + "</div>" +
        renderYamlList(b.children) + "</div>";
    }).join("");
    return html;
  }

  /* ============================================================
     单位卡（敌人 / NPC / 召唤物 / 契约兽 / 集群 / 友军）
     ============================================================ */
  var UNIT_META = {
    enemy_data: { cls: "gp-foe", icon: "i-skull", label: "敌情", titleKeys: ["名称"] },
    cluster_data: { cls: "gp-foe", icon: "i-skull", label: "集群", titleKeys: ["名称"] },
    ally_data: { cls: "gp-ally", icon: "i-shield", label: "友军", titleKeys: ["名称", "姓名"] },
    npc_data: { cls: "gp-npc", icon: "i-crest", label: "人物", titleKeys: ["姓名", "名称"] },
    summon_data: { cls: "gp-ally", icon: "i-wand", label: "召唤物", titleKeys: ["名称"] },
    contract_data: { cls: "gp-ally", icon: "i-heart", label: "契约兽", titleKeys: ["名称"] }
  };
  /* 头部徽章：这些键不进正文表格 */
  var BADGE_KEYS = ["等阶", "等级", "个体等阶", "个体等级", "种类", "种族", "性别", "年龄", "数量", "剩余数量", "体型", "元素属性", "职业", "身份"];
  /* 资源条：这些键画百分比 */
  // 缺失数值不能当作 0。支持 [HP|12|50] 和 [HP|12/50]。
  function resourcePair(values) {
    var parts = String(values[0] || "").split(/[/／]/);
    function numeric(raw) {
      var token = String(raw == null ? "" : raw).trim().replace(/[,，]/g, "");
      if (!/^-?\d+(?:\.\d+)?(?:\s*(?:HP|MP|SP|点))?$/i.test(token)) return null;
      var n = parseFloat(token);
      return Number.isFinite(n) ? n : null;
    }
    var current = numeric(parts[0]);
    var max = numeric(parts.length > 1 ? parts[1] : values[1]);
    if (!(max > 0)) max = null;
    if (current !== null) current = Math.max(0, max ? Math.min(max, current) : current);
    return {current:current, max:max};
  }

  var BAR_KEYS = ["HP", "MP", "SP", "平均生命值"];
  /* 多值字段用列表展示更清楚 */
  var LIST_KEYS = ["攻击", "集群攻击", "能力", "机制", "奥义", "权能", "战利品", "战术", "属性", "词条", "特殊机制", "情境效果"];

  function renderUnit(tag, raw) {
    var meta = UNIT_META[tag] || UNIT_META.npc_data;
    var p = parseBracket(raw);
    if (!p.rows.length) return "";
    var used = {};
    var title = valOf(p, meta.titleKeys) || meta.label;
    /* 标题那一行不再重复显示 */
    (pick(p, meta.titleKeys) || {}) && (used[pick(p, meta.titleKeys).key] = 1);

    var badges = [];
    BADGE_KEYS.forEach(function (k) {
      var r = pick(p, [k]);
      if (!r) return;
      used[k] = 1;
      var text = k === "等级" || k === "个体等级" ? "Lv." + r.vals.join("") : r.vals.join(" · ");
      /* 种族名常常是条目名的一部分（霜血九头蛇 / 渊冰深井…霜血九头蛇），别重复 */
      if (badges.length >= 4 || text === title || (text && title.indexOf(text) >= 0)) return;
      badges.push(text);
    });

    var bars = "";
    BAR_KEYS.forEach(function (k) {
      var r = pick(p, [k]);
      if (!r) return;
      used[k] = 1;
      var pair = resourcePair(r.vals);
      var cur = pair.current, max = pair.max;
      if (cur === null) { cur = r.vals.join("/") || "未知"; max = null; }
      if (max == null) { bars += '<div class="gp-vit"><span>' + esc(k) + "</span><b>" + esc(cur) + "</b></div>"; return; }
      var pct = clampPct(cur, max);
      bars += '<div class="gp-vit"><span>' + esc(k) + "</span>" +
        '<div class="gp-bar' + (pct <= 30 ? " is-low" : "") + '"><i style="width:' + pct + '%"></i></div>' +
        "<b>" + esc(cur) + "/" + esc(max) + "</b></div>";
    });

    var grid = "", list = "", hidden = 0;
    p.rows.forEach(function (r) {
      if (used[r.key]) return;
      if (/^(叙事指导|备注)$/.test(r.key)) { hidden++; return; }
      var txt = r.vals.filter(Boolean).join(" · ");
      /* 多值 / 长文本独占一行：塞进两列网格会把隔壁那列挤没 */
      if (LIST_KEYS.indexOf(r.key) >= 0 || r.vals.length >= 3 || txt.length > 15) {
        list += '<div class="gp-li"><em>' + esc(r.key) + "</em><span>" + esc(txt || "—") + "</span></div>";
      } else {
        grid += '<div class="gp-row"><span>' + esc(r.key) + "</span><b>" + esc(txt || "—") + "</b></div>";
      }
    });
    /* 名字本身已在标题里，若标题字段被当成普通行漏出来则补一次 */
    if (pick(p, meta.titleKeys)) used[pick(p, meta.titleKeys).key] = 1;

    return '<section class="gp ' + meta.cls + '">' +
      '<header class="gp-head">' + icon(meta.icon, "gp-ico") +
      '<h4 class="gp-title">' + esc(title) + "</h4>" +
      '<span class="gp-kind">' + meta.label + "</span>" +
      (badges.length ? '<div class="gp-badges">' + badges.map(function (b) {
        return '<span class="gp-b">' + esc(b) + "</span>";
      }).join("") + "</div>" : "") +
      "</header>" +
      (bars ? '<div class="gp-vitals">' + bars + "</div>" : "") +
      (grid ? '<div class="gp-grid">' + grid + "</div>" : "") +
      (list ? '<div class="gp-lists">' + list + "</div>" : "") +
      "</section>";
  }

  /* ============================================================
     检定结算：解析成一条检定带
     ============================================================ */
  function renderCheck(raw) {
    var p = parsePipe(raw);
    var who = valOf(p, ["角色"]);
    var item = valOf(p, ["检定项目"]);
    var dc = valOf(p, ["难度DC", "DC"]);
    var roll = valOf(p, ["掷骰"]);
    var result = valOf(p, ["判定结果", "结果"]);
    var effect = valOf(p, ["效果", "追加"]);
    var ok = /成功/.test(result) && !/失败/.test(result);
    var nat = /大成功/.test(result) ? " is-crit" : (/大失败/.test(result) ? " is-fumble" : "");
    var tone = /失败/.test(result) ? " is-fail" : (ok ? " is-ok" : "");
    /* 掷骰文本里把「= 总值」拆出来加粗 */
    var rollHtml = esc(roll).replace(/=\s*([-\d]+)\s*$/, '=<b>$1</b>');
    return '<section class="gp gp-check' + tone + nat + '">' +
      '<div class="gp-check-l"><span class="gp-check-tag">检定</span>' +
      (item ? '<b class="gp-check-item">' + esc(item) + "</b>" : "") +
      "<span class=\"gp-check-who\">" + esc([who, dc ? "DC " + dc : ""].filter(Boolean).join(" · ")) + "</span></div>" +
      '<div class="gp-check-r">' +
      (roll ? '<span class="gp-check-roll">' + rollHtml + "</span>" : "") +
      (result ? '<span class="gp-check-res">' + esc(result) + "</span>" : "") +
      "</div>" +
      (effect ? '<p class="gp-check-note">' + esc(effect) + "</p>" : "") +
      "</section>";
  }

  /* ============================================================
     生产 / 通用事务卡（竖线式）
     ============================================================ */
  function renderCraft(raw) {
    var p = parsePipe(raw);
    var title = valOf(p, ["目标", "目标成品", "成品"]) || "生产";
    var head = [];
    ["制作者", "类型", "生产类型", "品类", "工坊", "工具/工坊"].forEach(function (k) {
      var v = valOf(p, [k]);
      if (v) head.push(k.replace("生产类型", "类型") + "：" + v);
    });
    var rows = "";
    p.rows.forEach(function (r) {
      if (/^(目标|目标成品|成品|制作者)$/.test(r.key)) return;
      var txt = r.vals.filter(Boolean).join(" · ");
      if (LIST_KEYS.indexOf(r.key) >= 0 || r.vals.length >= 2 || txt.length > 15) {
        rows += '<div class="gp-li"><em>' + esc(r.key) + "</em><span>" + esc(txt || "—") + "</span></div>";
      } else {
        rows += '<div class="gp-row"><span>' + esc(r.key) + "</span><b>" + esc(txt || "—") + "</b></div>";
      }
    });
    return '<section class="gp gp-craft"><header class="gp-head">' + icon("i-flame", "gp-ico") +
      '<h4 class="gp-title">' + esc(title) + '</h4><span class="gp-kind">生产</span>' +
      (head.length ? '<div class="gp-badges">' + head.map(function (b) { return '<span class="gp-b">' + esc(b) + "</span>"; }).join("") + "</div>" : "") +
      "</header>" + (rows ? '<div class="gp-grid is-1">' + rows + "</div>" : "") + "</section>";
  }

  /* ============================================================
     战争结算：兵力变化 / 士气 / 战局
     ============================================================ */
  function renderWar(raw) {
    var p = parsePipe(raw);
    var war = valOf(p, ["战争"]) || "战报";
    var att = valOf(p, ["攻方"]), def = valOf(p, ["守方"]);
    var sit = valOf(p, ["态势"]);
    var rows = "";
    p.rows.forEach(function (r) {
      if (/^(战争|态势)$/.test(r.key)) return;
      var txt = r.vals.filter(Boolean).join(" · ");
      /* 「X -> Y」染成升降 */
      txt = txt.replace(/(\d+)\s*(?:->|→)\s*(\d+)/g, function (m, a, b) {
        var up = Number(b) > Number(a);
        return '<span class="gp-delta ' + (up ? "is-up" : "is-down") + '">' + a + " → " + b + "</span>";
      });
      if (/^攻方兵力|^守方兵力|^攻方士气|^守方士气/.test(r.key)) {
        rows += '<div class="gp-row"><span>' + esc(r.key) + "</span><b>" + txt + "</b></div>";
      } else if (LIST_KEYS.indexOf(r.key) >= 0 || r.vals.length >= 2) {
        rows += '<div class="gp-li"><em>' + esc(r.key) + "</em><span>" + esc(txt || "—") + "</span></div>";
      } else {
        rows += '<div class="gp-row"><span>' + esc(r.key) + "</span><b>" + esc(txt) + "</b></div>";
      }
    });
    return '<section class="gp gp-war"><header class="gp-head">' + icon("i-crown", "gp-ico") +
      '<h4 class="gp-title">' + esc(war) + '</h4><span class="gp-kind">战报</span>' +
      ((att || def) ? '<div class="gp-badges"><span class="gp-b">攻 ' + esc(att || "?") + "</span>" +
        '<span class="gp-b">守 ' + esc(def || "?") + "</span></div>" : "") +
      "</header>" + (sit ? '<p class="gp-lead">' + esc(sit) + "</p>" : "") +
      (rows ? '<div class="gp-grid is-1">' + rows + "</div>" : "") + "</section>";
  }

  /* ============================================================
     死亡 / 回溯 / 档案清算：结果卡
     ============================================================ */
  function renderFatal(tag, raw) {
    var p = parsePipe(raw);
    var label = tag === "回溯结算" ? "法则干涉 · 回溯" : (tag === "档案清算" ? "命轨清算" : "命轨终结");
    var title = valOf(p, ["触发者", "个体", "死因"]) || label;
    var rows = "";
    p.rows.forEach(function (r) {
      var txt = r.vals.filter(Boolean).join(" · ");
      if (r.key === "个体" || r.key === "触发者") return;
      rows += '<div class="gp-row"><span>' + esc(r.key) + "</span><b>" + esc(txt || "—") + "</b></div>";
    });
    p.texts.forEach(function (t) {
      rows += '<p class="gp-lead">' + esc(t.text) + "</p>";
    });
    return '<section class="gp gp-fatal"><header class="gp-head">' + icon("i-skull", "gp-ico") +
      '<h4 class="gp-title">' + esc(title) + '</h4><span class="gp-kind">' + label + "</span></header>" +
      (rows ? '<div class="gp-grid">' + rows + "</div>" : "") + "</section>";
  }

  /* ============================================================
     游戏数据面板 / game_data：物品·技能·任务卡
     用户明确要求「在冒险正文里给玩家看」，所以保留展示。
     ============================================================ */
  function renderGameData(raw) {
    /* 208 的模板是 <游戏数据面板> 包着若干个 <game_data>；这里统一剥掉外层标签，
       让一次输出里的武器 / 防具 / 技能各自成卡。 */
    var tree = parseYaml(String(raw || "").replace(/<\/?game_data[^>]*>/g, "\n"));
    if (!tree.length) return "";
    var top = tree[0];
    /* 顶层通常只有一个节点（武器/防具/技能/任务…），也可能并列多个 */
    var cards = tree.map(function (node) {
      var kind = node.key;
      var kids = (node.children || []).slice();
      var titleNode = kids.filter(function (c) { return /^(名称|任务名)$/.test(c.key); })[0];
      var title = (titleNode && titleNode.value) || kind;
      var badgeKeys = ["品阶", "等级", "品质", "类型", "类别", "状态"];
      var badges = [], usedKey = { "名称": 1, "任务名": 1 };
      kids.forEach(function (c) {
        if (badgeKeys.indexOf(c.key) >= 0 && c.value) { badges.push(c.value); usedKey[c.key] = 1; }
      });
      /* 标题与徽章已经说过的，正文里不再重复一遍 */
      var body = kids.filter(function (c) { return !usedKey[c.key]; });
      return '<section class="gp gp-data"><header class="gp-head">' + icon("i-grid", "gp-ico") +
        '<h4 class="gp-title">' + esc(title) + '</h4><span class="gp-kind">' + esc(kind) + "</span>" +
        (badges.length ? '<div class="gp-badges">' + badges.slice(0, 4).map(function (b) {
          return '<span class="gp-b">' + esc(b) + "</span>";
        }).join("") + "</div>" : "") +
        "</header>" + renderYamlRoot(body) + "</section>";
    }).join("");
    return '<div class="gp-data-wrap">' + cards + "</div>";
  }

  /* ============================================================
     折叠卡（小剧场 / 平行世界）
     ============================================================ */
  function renderFold(tag, raw) {
    var isDream = tag === "dream_parallel_event";
    var label = isDream ? "平行世界 · 另一条命轨" : "小剧场";
    var body = String(raw || "").trim();
    if (!body) return "";
    return '<details class="gp gp-fold' + (isDream ? " gp-dream" : "") + '">' +
      "<summary>" + icon(isDream ? "i-branch" : "i-quill", "gp-ico") + "<span>" + label + "</span>" +
      '<em class="gp-fold-peek">' + esc(body.replace(/\s+/g, " ").slice(0, 42)) + "…</em></summary>" +
      '<div class="gp-fold-body">' + esc(body).replace(/\n/g, "<br>") + "</div></details>";
  }

  /* ============================================================
     对外：单块 / 整组
     ============================================================ */
  ST.renderPanelBlock = function (tag, raw) {
    /* 空块（模型只写了标签没写内容）不生成空卡片 */
    if (!raw || !String(raw).trim()) return "";
    try {
      if (tag === "战斗结算") return '<details class="gp gp-fold" open><summary>战斗结算</summary><div class="gp-fold-body">' +
        esc(raw.trim()).replace(/\n/g, "<br>") + "</div></details>";
      if (UNIT_META[tag]) return renderUnit(tag, raw);
      if (tag === "检定结算") return renderCheck(raw);
      if (tag === "生产结算") return renderCraft(raw);
      if (tag === "战争结算") return renderWar(raw);
      if (tag === "死亡结算" || tag === "回溯结算" || tag === "档案清算") return renderFatal(tag, raw);
      if (tag === "游戏数据面板" || tag === "game_data") return renderGameData(raw);
      if (tag === "小剧场" || tag === "dream_parallel_event") return renderFold(tag, raw);
      return "";
    } catch (e) {
      /* 渲染失败绝不能把整段正文带崩：降级成可折叠原文 */
      return '<details class="gp gp-fold gp-broken"><summary>面板解析失败（' + esc(tag) + "）</summary>" +
        '<div class="gp-fold-body">' + esc(raw) + "</div></details>";
    }
  };

  /** 按出现顺序渲染整组面板 */
  ST.renderPanels = function (parsed) {
    if (!parsed || !parsed.panels) return "";
    var order = parsed.panelOrder || Object.keys(parsed.panels);
    var cursor = {};
    var out = [];
    order.forEach(function (tag) {
      var list = parsed.panels[tag] || [];
      var i = cursor[tag] || 0;
      if (i >= list.length) return;
      cursor[tag] = i + 1;
      var html = ST.renderPanelBlock(tag, list[i]);
      if (html) out.push(html);
    });
    return out.join("");
  };

  /* 供测试与其他模块使用 */
  /* ---- 从 <战斗结算> 原文里读敌人名 ----------------------------------------
     只读、不编造：读不到就返回空串，由界面退回「战斗中」空态。
     坑：卡里的模板写的是 `{攻击结算}` 这种占位符，模型会原样抄下来，
     照抄会让先攻顺序里出现一个叫「{攻击结算}」的单位。 */
  function isPlaceholderName(s) {
    if (!s) return true;
    if (/^[{[（(][^}\])）]*[}\])）]$/.test(s)) return true;
    return /^(攻击结算|战斗结算|升级提示|战斗日志|结算|战况)$/.test(s);
  }

  ST.combatEnemyName = function (text) {
    var lines = String(text || "").split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!lines.length) return "";
    var name = String(lines[0] || "")
      .replace(/^(遭遇战|战斗|战况总览|战况|交战|战斗回合)\s*[·:：]?\s*/, "").trim();
    if (!isPlaceholderName(name)) return name;
    for (var i = 1; i < lines.length && i < 6; i++) {
      var cand = lines[i];
      if (isPlaceholderName(cand)) continue;
      if (/[|｜]/.test(cand)) continue;        /* 键值行不是名字 */
      if (cand.length > 18) continue;
      return cand.replace(/^(敌情|敌人|对手|遭遇)\s*[·:：]?\s*/, "").trim();
    }
    return "";
  };

  /* ---- 从 <战斗结算> 里读先攻判定 ------------------------------------------
     卡内模板：`先攻判定：旅人 1d20+3 = 16 ｜ 魔狼 1d20+2 = 9 → 旅人先攻`
     也吃 `先攻判定：旅人 16 ｜ 魔狼 9` 这种没写表达式的。
     读不到任何一项就返回 [] —— 界面据此显示「按出场顺序」，绝不替模型排座次。 */
  ST.parseInitiative = function (text) {
    var lines = String(text || "").split(/\r?\n/);
    var line = "";
    /* 优先含分隔符的那行（真正的判定行），否则退回第一条提到先攻的行 */
    for (var i = 0; i < lines.length; i++) {
      if (/先攻/.test(lines[i]) && /[｜|]/.test(lines[i])) { line = lines[i]; break; }
    }
    if (!line) for (var j = 0; j < lines.length; j++) { if (/先攻/.test(lines[j])) { line = lines[j]; break; } }
    if (!line) return [];
    var seg = line.replace(/^[^:：]*[:：]\s*/, "");          /* 去掉「先攻判定：」前缀 */
    seg = seg.replace(/[→\-—>＞]+\s*[^｜|]{0,14}先攻\s*$/, ""); /* 去掉「→ 旅人先攻」尾巴 */
    var parts = seg.split(/[｜|]/).map(function (s) { return s.trim(); }).filter(Boolean);
    var out = [];
    parts.forEach(function (p, idx) {
      var name = "", expr = "", value = null;
      var m = /^(.+?)\s*[=＝]\s*(-?\d+)\s*$/.exec(p);
      if (m) {
        var left = m[1].trim();
        var dm = /(\d*d\d+(?:\s*[+\-]\s*\d+)?)\s*$/.exec(left);
        if (dm) { expr = dm[1].replace(/\s+/g, ""); name = left.slice(0, dm.index).trim(); }
        else name = left;
        value = Number(m[2]);
      } else {
        var m2 = /^(.+?)\s+(-?\d+)\s*$/.exec(p);
        if (!m2) return;
        name = m2[1].trim();
        value = Number(m2[2]);
      }
      if (!name || !isFinite(value) || isPlaceholderName(name)) return;
      out.push({ name: name, expr: expr, value: value, order: idx });
    });
    /* 值大的先动；同值保持原文顺序（并列由模型自己交代，界面不擅自改判） */
    out.sort(function (a, b) { return (b.value - a.value) || (a.order - b.order); });
    return out;
  };

  /* ---- 从 <enemy_data> 结构化块里读敌情 --------------------------------------
     比从 <战斗结算> 正文里抠名字可靠：名称、HP、等阶、防御、先攻都是显式字段。
     读不到的字段留空/null，界面照旧显示「以战斗结算文本为准」，不代填。 */
  ST.enemyFromData = function (raw) {
    var out = { name: "", hp: null, hpMax: null, tier: "", level: "", def: "", init: "", att: "", count: "", form: "" };
    if (!raw) return out;
    var parsed = parseBracket(raw);
    var row = function (k) {
      var hit = null;
      (parsed.rows || []).forEach(function (r) { if (!hit && r.key === k) hit = r; });
      return hit;
    };
    var nameRow = row("名称");
    if (nameRow && nameRow.vals.length && !isPlaceholderName(nameRow.vals[0])) out.name = nameRow.vals[0];
    var hpRow = row("HP");
    if (hpRow) {
      var pair = resourcePair(hpRow.vals);
      out.hp = pair.current;
      out.hpMax = pair.max;
      out.hpReported = true;
    }
    var t = row("等阶"); if (t && t.vals.length) out.tier = t.vals[0];
    var lv = row("等级"); if (lv && lv.vals.length) out.level = lv.vals[0];
    var df = row("防御值") || row("防御");
    if (df && df.vals.length) out.def = df.vals.filter(Boolean).join(" ");
    var ini = row("先攻修正") || row("先攻");
    if (ini && ini.vals.length) out.init = ini.vals.filter(Boolean).join(" ");
    var at = row("攻击");
    if (at && at.vals.length) out.att = at.vals.filter(Boolean).join(" ");
    var cnt = row("数量") || row("剩余数量");
    if (cnt && cnt.vals.length) out.count = cnt.vals[0];
    var fm = row("形态");
    if (fm && fm.vals.length) out.form = fm.vals[0];
    return out;
  };

  // 只读取当前连续战斗楼层，按时间正序回放；不重复执行变量或骰子结算。
  ST.combatFrames = function (messages) {
    var frames = [];
    for (var i = messages.length - 1; i >= 0; i--) {
      var m = messages[i];
      if (m.role !== "assistant") continue;
      var p = m.parsed || {}, tags = p.unknown || {}, panels = p.panels || {};
      var enemies = panels.enemy_data || (tags.enemy_data ? [tags.enemy_data] : []);
      var text = String(tags["战斗结算"] || "").trim();
      if (!text && !enemies.length) break;
      frames.push({text:text, enemies:enemies.map(ST.enemyFromData)});
    }
    return frames.reverse();
  };

  ST.PANELS = {
    parseBracket: parseBracket,
    parsePipe: parsePipe,
    parseYaml: parseYaml,
    renderBlock: function (t, r) { return ST.renderPanelBlock(t, r); },
    renderYamlRoot: renderYamlRoot
  };
})(window.ST);
