/* ============================================================
   伊瑟利亚 · 长期记忆库（L3 冷记忆检索）
   ------------------------------------------------------------
   解决什么问题：编年史压缩是**有损**的（20 回合 → 260 token，压掉 98%）。
   模型知道"大致去过哪、跟谁好过"，但玩家问「上次那个卖药的老头叫啥」
   时，摘要里早没了。

   做法：文本**离开上下文的那一刻**（被压缩掉），把原文切块存进 IndexedDB，
   之后每回合按当前场景检索 top-k，注入到**尾部易变区**。

   检索默认走**纯关键词/实体**（零 API、零成本、离线可用）：
     · 中文按「双字组 + 专名」索引（bigram + 实体词典）
     · 打分 = BM25-lite 词项分 + 专名命中加权 + 轻微时间近因加权
   向量检索留了接口（config.embeddings / options.embedFn），
   接上 /embeddings 后把 vectorWeight 调大即可，不改调用方代码。
   ============================================================ */
window.ST = window.ST || {};
(function (ST) {
  "use strict";

  ST.MEMORY_DEFAULTS = {
    enabled: true,
    mode: "keyword",        // "keyword"（默认） | "hybrid"（需要 embedFn）
    topK: 4,
    minScore: 1.6,
    chunkChars: 360,        // 每块原文字符数
    maxInjectChars: 2200,   // 注入主模型的上限
    entityBonus: 6,         // 专名命中的加权
    recencyBonus: 0.6,      // 越近的块轻微加分
    vectorWeight: 0,        // >0 且提供 embedFn 时启用向量混合
    embeddings: { enabled: false, baseUrl: "", apiKey: "", model: "" },
    debug: false
  };

  /* ---------------- 中文友好的分词 ---------------- */
  /** CJK 取双字组（bigram），ASCII 取长度≥2 的词。这是无词典中文检索的性价比最优解。 */
  ST.memoryTokenize = function (text) {
    var s = String(text == null ? "" : text).toLowerCase();
    var out = [];
    var ascii = s.match(/[a-z0-9_]{2,}/g);
    if (ascii) out = out.concat(ascii);
    var runs = s.replace(/[^\u3400-\u9fff]+/g, " ").split(" ");
    for (var r = 0; r < runs.length; r++) {
      var run = runs[r];
      if (run.length === 1) { out.push(run); continue; }
      for (var i = 0; i + 1 < run.length; i++) out.push(run.slice(i, i + 2));
    }
    return out;
  };

  /* ---------------- 专名词典（从世界书 + 变量里抽） ---------------- */
  /**
   * 专名 = 玩家嘴里的「霍尔」「盐矿」「金冠城」这类词。
   * 它们命中时信息量远大于普通词，所以单独加权。
   */
  ST.buildEntityList = function (lorebooks, variables) {
    var set = Object.create(null);
    var add = function (name) {
      var n = String(name || "").trim();
      if (n.length < 2 || n.length > 16) return;
      /* 注意：不能用 /^[\d\s\W]+$/ 判断「纯符号」——JS 的 \W 把中文也当成非单词字符。
         这里改成正面要求：至少含一个汉字或字母。 */
      if (!/[\u3400-\u9fffA-Za-z]/.test(n)) return;
      set[n] = true;
    };
    (lorebooks || []).forEach(function (lb) {
      (lb.entries || []).forEach(function (e) {
        var title = String(e.comment || e.title || "");
        title.replace(/^[\[【]|[\]】]$/g, "").split(/[\/·\-—:：]/).forEach(add);
        (e.keys || []).forEach(add);
      });
    });
    /* 变量里的角色名：同伴 / 主要NPC / 契约兽 / 召唤物 的键名 */
    var v = variables || {};
    ["同伴", "主要NPC", "契约兽", "召唤物", "敌人"].forEach(function (container) {
      var o = v[container];
      if (o && typeof o === "object") Object.keys(o).forEach(add);
    });
    if (v.主角 && v.主角.基础信息 && v.主角.基础信息.姓名) add(v.主角.基础信息.姓名);
    return Object.keys(set).sort(function (a, b) { return b.length - a.length; });
  };

  /** 从查询里找出命中的专名（长的优先，避免「霍尔」被「霍」这种碎片抢） */
  ST.matchEntities = function (query, entities, limit) {
    var q = String(query || "");
    var hits = [];
    for (var i = 0; i < entities.length && hits.length < (limit || 8); i++) {
      if (q.indexOf(entities[i]) >= 0) {
        var covered = hits.some(function (h) { return h.indexOf(entities[i]) >= 0; });
        if (!covered) hits.push(entities[i]);
      }
    }
    return hits;
  };

  /* ---------------- 切块 ---------------- */
  /**
   * 把 [fromIndex, toIndexExclusive) 的消息切成检索块：不切断单条消息，
   * 每块累计到 chunkChars 就封口，并记录可回溯的原文下标与回合号。
   */
  ST.chunkMessages = function (messages, fromIndex, toIndexExclusive, cfg) {
    var c = Object.assign({}, ST.MEMORY_DEFAULTS, cfg || {});
    var chunks = [];
    var buf = [], bufChars = 0, startIdx = fromIndex;
    /* 回合号必须是**全对话的绝对值**：压缩是按批次调用的，如果每批都从 1 数，
       检索出来的「第 15 回合」其实是第 575 回合。所以这里从 baseTurn 起算。 */
    var turn = Math.max(0, Number(c.baseTurn) || 0);
    var flush = function (endIdx) {
      if (!buf.length) return;
      chunks.push({
        fromIndex: startIdx,
        toIndex: endIdx,               // 含
        fromTurn: buf[0].turn,
        toTurn: buf[buf.length - 1].turn,
        text: buf.map(function (x) { return x.role === "user" ? "【玩家】" + x.text : x.text; }).join("\n"),
      });
      buf = []; bufChars = 0; startIdx = endIdx + 1;
    };
    for (var i = fromIndex; i < toIndexExclusive && i < messages.length; i++) {
      var m = messages[i];
      if (!m || m.role === "system" || m.role === "tool") continue;
      if (m.role === "user") turn++;
      var text = String(m.content || "").trim();
      if (!text) continue;
      buf.push({ role: m.role, text: text, turn: Math.max(1, turn) });      bufChars += text.length;
      if (bufChars >= c.chunkChars) flush(i);
    }
    flush(Math.min(toIndexExclusive, messages.length) - 1);
    return chunks;
  };

  /* ---------------- 打分（BM25-lite + 专名 + 近因） ---------------- */
  function scoreChunks(queryInfo, chunks, cfg) {
    var N = chunks.length || 1;
    var df = Object.create(null);
    chunks.forEach(function (ch) {
      var seen = Object.create(null);
      (ch.tokens || "").split(" ").forEach(function (t) { if (t && !seen[t]) { seen[t] = 1; df[t] = (df[t] || 0) + 1; } });
    });
    var qTerms = queryInfo.terms;
    var k1 = 1.2;
    /* 专名也要按稀有度加权：如果一个名字满世界都是，它就不该有满额权重。
       先统计每个查询专名在库里出现多少块，再折算成 0~1 的权重系数。 */
    var entWeight = Object.create(null);
    queryInfo.entities.forEach(function (e) {
      var df2 = 0;
      for (var i = 0; i < chunks.length; i++) {
        if (String(chunks[i].text || "").indexOf(e) >= 0) df2++;
      }
      var idf = Math.log(1 + N / (1 + df2));
      var max = Math.log(1 + N / 2);
      entWeight[e] = Math.max(0.15, Math.min(1, idf / (max || 1)));
    });
    var scored = chunks.map(function (ch, idx) {
      var toks = (ch.tokens || "").split(" ");
      var tf = Object.create(null);
      toks.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
      var s = 0;
      var matched = false;
      qTerms.forEach(function (t) {
        var f = tf[t];
        if (!f) return;
        matched = true;
        var idf = Math.log(1 + N / (1 + (df[t] || 0)));
        s += idf * (f * (k1 + 1)) / (f + k1);
      });
      /* 专名加权（按稀有度折算） */
      var entHit = 0, entScore = 0;
      queryInfo.entities.forEach(function (e) {
        if (String(ch.text || "").indexOf(e) >= 0) { entHit++; entScore += (entWeight[e] == null ? 1 : entWeight[e]); }
      });
      if (entHit) matched = true;
      s += entScore * cfg.entityBonus;
      /* 一个词都没命中就是无关块 → 直接 0 分。
         否则单靠「近因加分」会让最新的无关块越过 minScore，检索就白做了。 */
      if (!matched) return { chunk: ch, score: 0, entityHits: 0 };
      /* 轻微近因（越靠后的块越新）—— 只对已命中的块生效 */
      s += cfg.recencyBonus * (idx / N);
      return { chunk: ch, score: s, entityHits: entHit };
    });
    return scored.sort(function (a, b) { return b.score - a.score; });
  }

  /* ---------------- 向量接口（默认关闭，接上 /embeddings 就能开） ---------------- */
  async function embedTexts(cfg, texts) {
    var e = cfg.embeddings || {};
    if (!e.enabled || !e.baseUrl) throw new Error("embeddings 未启用");
    var res = await fetch(String(e.baseUrl).replace(/\/$/, "") + "/embeddings", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + (e.apiKey || "") },
      body: JSON.stringify({ model: e.model, input: texts })
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    var data = await res.json();
    return (data.data || []).map(function (d) { return d.embedding; });
  }
  ST.makeEmbedFn = function (cfg) { return function (texts) { return embedTexts(cfg, texts); }; };

  function cosine(a, b) {
    var dot = 0, na = 0, nb = 0;
    for (var i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
    return dot / ((Math.sqrt(na) * Math.sqrt(nb)) || 1);
  }

  /* ---------------- 渲染命中块 ---------------- */
  ST.renderMemoryHits = function (hits, cfg) {
    if (!hits || !hits.length) return "";
    var c = Object.assign({}, ST.MEMORY_DEFAULTS, cfg || {});
    var L = ["[记忆检索 | 命中 " + hits.length + " 条与当前场景相关的往事]"];
    var used = 0;
    for (var i = 0; i < hits.length; i++) {
      var h = hits[i];
      var head = "── 第 " + h.fromTurn + (h.toTurn > h.fromTurn ? "~" + h.toTurn : "") + " 回合 ──";
      var body = String(h.text || "").trim();
      if (used + body.length > c.maxInjectChars) body = body.slice(0, Math.max(0, c.maxInjectChars - used)) + "…（截断）";
      used += body.length;
      L.push(head);
      L.push(body);
      if (used >= c.maxInjectChars) break;
    }
    L.push("[/记忆检索]");
    return L.join("\n");
  };

  /* ---------------- 记忆库实例 ---------------- */
  ST.createMemory = function (options) {
    options = options || {};
    var cfg = Object.assign({}, ST.MEMORY_DEFAULTS, options.config || {});
    var log = cfg.debug ? function () { try { console.log.apply(console, ["[MEMORY]"].concat([].slice.call(arguments))); } catch (e) { /* ignore */ } } : function () { };
    var cache = Object.create(null);      // chatId -> chunks（内存缓存，避免每回合读库）
    var entities = options.entities || [];

    async function load(chatId) {
      if (cache[chatId]) return cache[chatId];
      if (typeof ST.getMemories !== "function") return [];
      try { cache[chatId] = await ST.getMemories(chatId); } catch (e) { cache[chatId] = []; }
      return cache[chatId];
    }

    return {
      config: cfg,
      setEntities: function (list) { entities = list || []; },
      entities: function () { return entities; },
      invalidate: function (chatId) { if (chatId) delete cache[chatId]; else cache = Object.create(null); },

      /** 把一段「即将离开上下文」的原文切块入库（同一区间重复调用不会重复入库） */
      indexMessages: async function (chat, fromIndex, toIndexExclusive) {
        if (!cfg.enabled || !chat || !chat.id) return { ok: false, reason: "disabled" };
        var all = chat.messages || [];
        /* 批次之前已经有多少回合 —— 让块里的回合号是全对话绝对值 */
        var baseTurn = 0;
        for (var bi = 0; bi < fromIndex && bi < all.length; bi++) {
          if (all[bi] && all[bi].role === "user") baseTurn++;
        }
        var raw = ST.chunkMessages(all, fromIndex, toIndexExclusive, Object.assign({}, cfg, { baseTurn: baseTurn }));
        if (!raw.length) return { ok: false, reason: "empty", added: 0 };
        var existing = await load(chat.id);
        var seen = Object.create(null);
        existing.forEach(function (m) { seen[m.fromIndex + ":" + m.toIndex] = true; });
        var fresh = [];
        raw.forEach(function (ch, i) {
          var key = ch.fromIndex + ":" + ch.toIndex;
          if (seen[key]) return;
          var tokens = ST.memoryTokenize(ch.text);
          var uniq = Object.keys(tokens.reduce(function (a, t) { a[t] = 1; return a; }, {}));
          fresh.push({
            id: "mem_" + chat.id + "_" + ch.fromIndex + "_" + i,
            chatId: chat.id,
            fromIndex: ch.fromIndex, toIndex: ch.toIndex,
            fromTurn: ch.fromTurn, toTurn: ch.toTurn,
            text: ch.text,
            chars: ch.text.length,
            tokens: uniq.join(" "),
            entityHits: ST.matchEntities(ch.text, entities, 12),
            createdAt: Date.now()
          });
        });
        if (!fresh.length) return { ok: false, reason: "already indexed", added: 0 };
        try {
          if (typeof ST.saveMemories === "function") await ST.saveMemories(fresh);
        } catch (e) { return { ok: false, reason: "save failed", error: String(e.message || e), added: 0 }; }
        cache[chat.id] = (existing || []).concat(fresh);
        log("入库 " + fresh.length + " 块（第 " + fresh[0].fromTurn + "~" + fresh[fresh.length - 1].toTurn + " 回合），累计 " + cache[chat.id].length + " 块");
        return { ok: true, added: fresh.length, total: cache[chat.id].length };
      },

      /** 检索：默认纯关键词/实体；cfg.vectorWeight>0 且有 embedFn 时混合向量 */
      search: async function (chat, query, override) {
        if (!cfg.enabled || !chat || !chat.id) return [];
        var c = Object.assign({}, cfg, override || {});
        var chunks = await load(chat.id);
        if (!chunks.length) return [];
        var q = String(query || "").trim();
        if (!q) return [];
        var qInfo = { terms: ST.memoryTokenize(q), entities: ST.matchEntities(q, entities, 8) };
        var ranked = scoreChunks(qInfo, chunks, c);

        if (c.mode === "hybrid" && c.vectorWeight > 0 && typeof options.embedFn === "function" && chunks[0].vec) {
          try {
            var qv = (await options.embedFn([q]))[0];
            ranked = ranked.map(function (r) {
              var cos = r.chunk.vec ? cosine(qv, r.chunk.vec) : 0;
              return Object.assign({}, r, { score: r.score + cos * c.vectorWeight, cosine: cos });
            }).sort(function (a, b) { return b.score - a.score; });
          } catch (e) { log("向量查询失败，退回纯关键词：", e.message); }
        }

        var out = ranked.filter(function (r) { return r.score >= c.minScore; }).slice(0, c.topK)
          .map(function (r) {
            return {
              id: r.chunk.id, score: Math.round(r.score * 100) / 100,
              entityHits: r.entityHits, fromTurn: r.chunk.fromTurn, toTurn: r.chunk.toTurn,
              fromIndex: r.chunk.fromIndex, toIndex: r.chunk.toIndex, text: r.chunk.text
            };
          });
        log("查询「" + q.slice(0, 24) + "」→ " + chunks.length + " 块中命中 " + out.length + " 条" +
          (out.length ? "（最高分 " + out[0].score + (out[0].entityHits ? "，专名×" + out[0].entityHits : "") + "）" : ""));
        return out;
      },

      stats: async function (chatId) {
        var chunks = chatId ? await load(chatId) : [];
        return { chunks: chunks.length, chars: chunks.reduce(function (a, m) { return a + (m.chars || 0); }, 0) };
      }
    };
  };
})(window.ST);
