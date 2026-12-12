// @ts-nocheck —— 酒馆运行时脚本 + 浏览器独立沙盒双兼容
/**
 * 伊瑟利亚 · 叙事减负自动化脚本 (v2.7 · 原生渲染层无缝融合版：战斗/治疗/检定/休息/国战/生产)
 *
 * 核心设计（零重复 UI，100% 复用原版「战斗结算面板」「国战渲染」「生产结算前端」「变量折叠」）：
 *   1. 原地回填（In-Place Backfill）：
 *      - 战斗/治疗/检定/生产：
 *          @init(角色, 加值=0, 位阶=可选)
 *          @roll(角色, 属性, DC=18, 加值=0)
 *          @dmg(攻击者, 目标, 3d10+6, 暴击=false, 抗性=1)
 *          @dmg((2d10+6+1d6)*1.8-3)   ← 兼容自由算术嵌套括号骰式
 *          @heal(施法者, 目标或目标列表, 4d8+3, 倍率=1)  ← v2.3 新增治疗自动化（支持群体多目标与0HP濒死复苏）
 *          @hp(角色名) / @mp(角色名) / @sp(角色名) ← 实时读取或按本楼伤害自动推算剩余值
 *          @cost(角色, MP=18, SP=5, 铜盾=0)
 *      - 国战/城战策略伤害（彻底摆脱旧 d6 骰子池与手算战损）：
 *          @war(2d6+2, 判定=成功, 尺度=千人, 敌兵=60)
 *      - 短休/长休：
 *          <休息结算 类型="短休|长休" 天数="1" 目标="全队|主角"/>
 *      - 同时监听 MVU VARIABLE_UPDATE_ENDED 与酒馆 MESSAGE_RECEIVED / GENERATION_ENDED 双通道兜底，
 *        无论本楼是否触发变量更新，均确保 100% 原地回填，绝不残留任何 @dmg / @hp 源码！
 *   2. 后台边界守护（静默零侵入）：
 *      - 自动钳制主角与同伴 HP/MP/SP 至 [0, 最大]，货币与经验非负取整；
 *      - 自动校准圣光历非法日期（30日/月、12月/年自动进位）；
 *      - 自动为 自身状态 中的「剩余N轮/回合」倒计时，归零自动移除。
 */
(function (root) {
  'use strict';

  const RANK_TABLE = {
    '普通': { bonus: 0, mult: 1.0 },
    '超凡': { bonus: 1, mult: 1.2 },
    '精英': { bonus: 2, mult: 1.5 },
    '史诗': { bonus: 3, mult: 1.8 },
    '传说': { bonus: 4, mult: 2.2 },
    '神话': { bonus: 5, mult: 2.8 }
  };

  const HAS_MACRO_RE = /@(?:roll|init|dmg|heal|cost|war|hp|mp|sp)\(|<休息结算\s+/i;

  function getRankInfo(rankStr) {
    const k = String(rankStr || '普通').trim();
    for (const key of Object.keys(RANK_TABLE)) {
      if (k.includes(key)) return { name: key, ...RANK_TABLE[key] };
    }
    return { name: '普通', ...RANK_TABLE['普通'] };
  }

  function attrMod(val) {
    const n = Number(val);
    return Number.isFinite(n) ? Math.floor((n - 10) / 2) : 0;
  }

  function clamp(v, lo, hi) {
    const n = Number(v);
    if (!Number.isFinite(n)) return lo;
    return Math.min(hi, Math.max(lo, n));
  }

  /**
   * 单遍按文本出现先后顺序扫描多个 @macro(...)，保证共享骰池消费顺位 100% 与文本一致
   */
  function replaceBalancedMacrosInOrder(input, macroHandlers) {
    const src = String(input || '');
    const names = Object.keys(macroHandlers);
    const re = new RegExp('@(' + names.join('|') + ')\\(', 'gi');
    let out = '';
    let pos = 0;
    while (pos < src.length) {
      re.lastIndex = pos;
      const m = re.exec(src);
      if (!m) {
        out += src.slice(pos);
        break;
      }
      const idx = m.index;
      const macroName = m[1].toLowerCase();
      const prefixLen = m[0].length;
      out += src.slice(pos, idx);
      let depth = 1;
      let i = idx + prefixLen;
      while (i < src.length && depth > 0) {
        const ch = src[i];
        if (ch === '(' || ch === '（') depth++;
        else if (ch === ')' || ch === '）') depth--;
        i++;
      }
      if (depth !== 0) {
        out += src.slice(idx, idx + prefixLen);
        pos = idx + prefixLen;
        continue;
      }
      const argStr = src.slice(idx + prefixLen, i - 1);
      const replaced = macroHandlers[macroName](argStr, out, idx);
      out += replaced;
      pos = i;
    }
    return out;
  }

  /**
   * 括号平衡扫描替换器：安全支持任意层嵌套括号，如 @dmg((2d10+6+1d6)*1.8-3)
   */
  function replaceBalancedCall(input, macroName, replacer) {
    return replaceBalancedMacrosInOrder(input, { [macroName.toLowerCase()]: replacer });
  }

  /**
   * 安全的递归下降算术求值器（支持 + - * / ( ) 与小数，禁止任意代码执行）
   */
  function evalMathExpr(expr) {
    const s = String(expr || '').replace(/\s+/g, '');
    let p = 0;
    function parseAddSub() {
      let left = parseMulDiv();
      while (p < s.length && (s[p] === '+' || s[p] === '-')) {
        const op = s[p++];
        const right = parseMulDiv();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }
    function parseMulDiv() {
      let left = parseUnary();
      while (p < s.length && (s[p] === '*' || s[p] === '/')) {
        const op = s[p++];
        const right = parseUnary();
        if (op === '*') left *= right;
        else left = right === 0 ? left : left / right;
      }
      return left;
    }
    function parseUnary() {
      if (s[p] === '+') { p++; return parseUnary(); }
      if (s[p] === '-') { p++; return -parseUnary(); }
      return parsePrimary();
    }
    function parsePrimary() {
      if (s[p] === '(') {
        p++;
        const v = parseAddSub();
        if (s[p] === ')') p++;
        return v;
      }
      const start = p;
      while (p < s.length && ((s[p] >= '0' && s[p] <= '9') || s[p] === '.')) p++;
      if (p === start) return NaN;
      return parseFloat(s.slice(start, p));
    }
    const val = parseAddSub();
    return Number.isFinite(val) ? val : NaN;
  }

  function consumePooledDie(faces, rng, dicePool) {
    if (dicePool && !dicePool.consumed) {
      const key = 'd' + faces;
      const arr = dicePool[key];
      if (Array.isArray(arr)) {
        if (!dicePool.cursors) dicePool.cursors = {};
        const idx = Number(dicePool.cursors[key] || 0);
        if (idx < arr.length) {
          dicePool.cursors[key] = idx + 1;
          const val = parseInt(arr[idx], 10);
          if (Number.isFinite(val) && val >= 1 && val <= faces) return val;
        }
      }
    }
    return Math.floor(rng() * faces) + 1;
  }

  // 只有真正发送给模型的那一轮可以消费预掷值。预览、变量重试与其他聊天不能换骰。
  let pendingPool = null;
  const currentChat = () => root.getCurrentChatId?.() ?? root.SillyTavern?.getCurrentChatId?.() ?? null;

  // MVU 重试按最后一个 UpdateVariable 定位。保护示例标签，将误入正文的更新放到文末。
  // 不删除叙事段落，不尝试从历史楼层补写当前正文。
  function normalizeMessageLayout(raw) {
    const status = /<StatusPlaceHolderImpl\s*\/?\s*>/gi;
    const updates = [];
    let text = String(raw).replace(/<(思维链|thinking|thought|think)>[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi,
      block => block.replace(/<\/?UpdateVariable>|<StatusPlaceHolderImpl\s*\/?\s*>/gi, tag => '&lt;' + tag.slice(1, -1) + '&gt;'));
    const hasStatus = status.test(text);
    if (hasStatus) text = text.replace(status, '');
    // 未闭合的开标签遇到正文边界时仅转义标签，防止插件把后面的整篇正文当作补丁移除。
    text = text.replace(/<UpdateVariable>(?:(?:(?!<\/?content\s*>|<UpdateVariable>)[\s\S])*?<\/UpdateVariable>)?/gi, block => {
      if (!/<\/UpdateVariable>$/i.test(block)) return '&lt;UpdateVariable&gt;';
      updates.push(block);
      return '';
    });
    // 仅补已有正文的闭合标记，不补写被模型截掉的内容。
    const visible = text.replace(passiveBlocks, '');
    const boundary = visible.match(/<\/?content\s*>/gi)?.at(-1);
    if (boundary && !boundary.startsWith('</')) {
      text = text.trimEnd() + '\n</content>';
    }
    if (!updates.length && !hasStatus) return text;
    return [text.trimEnd(), ...updates, ...(hasStatus ? ['<StatusPlaceHolderImpl/>'] : [])].filter(Boolean).join('\n\n');
  }

  // 思维链、注释与变量 JSON 中的宏只是示例或数据，不能抢走第一枚骰或重复扣费。
  const passiveBlocks = /<(思维链|thinking|thought|think|UpdateVariable|JSONPatch|Analysis)>[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi;
  function maskPassiveBlocks(text) {
    const blocks = [];
    let prefix = '\uE000';
    while (text.includes(prefix)) prefix += '\uE000';
    const masked = text.replace(passiveBlocks, block => prefix + (blocks.push(block) - 1) + '\uE001');
    return { masked, restore: value => value.replace(new RegExp(prefix + '(\\d+)\\uE001', 'g'), (_, i) => blocks[i]) };
  }

  /**
   * 通用骰式与嵌套算术求值：支持 3d10+6 以及 ((2d10+6+1d6)*1.8-3)
   */
  function rollFormula(expr, isCrit = false, rng = Math.random, dicePool = null) {
    const normalized = String(expr || '0')
      .replace(/[（]/g, '(')
      .replace(/[）]/g, ')')
      .replace(/[×xX]/g, '*')
      .replace(/[÷]/g, '/')
      .replace(/[－—–]/g, '-')
      .replace(/\s+/g, '');

    let detailExpr = '';
    let mathExpr = '';
    const diceRe = /(\d*)[dD](\d+)/g;
    let lastIndex = 0;
    let m;

    while ((m = diceRe.exec(normalized)) !== null) {
      const seg = normalized.slice(lastIndex, m.index);
      detailExpr += seg;
      mathExpr += seg;
      const baseCnt = m[1] ? parseInt(m[1], 10) : 1;
      const cnt = Math.min(100, Math.max(1, baseCnt) * (isCrit ? 2 : 1));
      const faces = Math.max(1, parseInt(m[2], 10));
      let sub = 0;
      const rolls = [];
      for (let i = 0; i < cnt; i++) {
        const r = consumePooledDie(faces, rng, dicePool);
        rolls.push(r);
        sub += r;
      }
      detailExpr += `${cnt}d${faces}[${rolls.join(',')}]`;
      mathExpr += String(sub);
      lastIndex = diceRe.lastIndex;
    }
    detailExpr += normalized.slice(lastIndex);
    mathExpr += normalized.slice(lastIndex);

    const evaluated = evalMathExpr(mathExpr);
    const total = Number.isFinite(evaluated) ? Math.max(0, Math.round(evaluated)) : 0;
    const prettyDetail = detailExpr.replace(/\*/g, '×').replace(/\//g, '÷');
    return { total, rawFloat: evaluated, detail: prettyDetail };
  }

  function normalizeDate(dateStr, addDays = 0) {
    const s = String(dateStr || '圣光历1497年1月1日');
    const m = s.match(/^(.*?)(\d+)年\s*(\d+)月(?:\s*(\d+)日)?(.*)$/);
    if (!m) return s;
    const prefix = m[1] || '圣光历';
    let totalDays = (parseInt(m[2], 10) * 360) + ((parseInt(m[3], 10) - 1) * 30) + ((m[4] ? parseInt(m[4], 10) : 1) - 1) + Math.trunc(addDays || 0);
    if (totalDays < 0) totalDays = 0;
    const ny = Math.floor(totalDays / 360);
    const rem = totalDays % 360;
    return `${prefix}${ny}年${Math.floor(rem / 30) + 1}月${(rem % 30) + 1}日${m[5] || ''}`;
  }

  function parseTagAttrs(attrStr) {
    const out = {};
    const re = /([\u4e00-\u9fa5A-Za-z0-9_]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s/>,)]+))/g;
    let m;
    while ((m = re.exec(attrStr || '')) !== null) {
      out[m[1]] = m[2] ?? m[3] ?? m[4] ?? '';
    }
    return out;
  }

  /**
   * 顶层逗号分割参数（不切分括号内部逗号）
   */
  function parseCallArgs(argStr) {
    const positional = [];
    const named = {};
    const raw = String(argStr || '');
    const parts = [];
    let cur = '';
    let depth = 0;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (ch === '(' || ch === '（') { depth++; cur += ch; }
      else if (ch === ')' || ch === '）') { depth = Math.max(0, depth - 1); cur += ch; }
      else if ((ch === ',' || ch === '，') && depth === 0) {
        if (cur.trim()) parts.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());

    for (const p of parts) {
      const kv = p.match(/^([\u4e00-\u9fa5A-Za-z0-9_]+)\s*[:=]\s*(.+)$/);
      if (kv) named[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '');
      else positional.push(p.replace(/^['"]|['"]$/g, ''));
    }
    return { positional, named };
  }

  /**
   * 安全的角色别名边界匹配：仅允许精确相等，或按中点/括号/空格切分的首段相等，
   * 杜绝裸 startsWith 把「莉莉」误匹配为「莉莉丝」或把「魔狼」误匹配为「魔狼王」。
   */
  function actorNameMatches(fullName, queryName) {
    const a = String(fullName || '').trim();
    const b = String(queryName || '').trim();
    if (!a || !b) return false;
    if (a === b) return true;
    const headA = a.split(/[·•・(（\s]/)[0].trim();
    const headB = b.split(/[·•・(（\s]/)[0].trim();
    if (headA && headA === b) return true;
    if (headB && headB === a) return true;
    return false;
  }

  function findMatchedKey(map, name) {
    const n = String(name || '').trim();
    if (!n || !map) return null;
    if (map[n]) return n;
    for (const k of Object.keys(map)) {
      if (actorNameMatches(k, n)) return k;
    }
    return null;
  }

  function parseInlineActors(texts) {
    const map = {};
    const list = Array.isArray(texts) ? texts : [texts];
    for (const raw of list) {
      const s = String(raw || '');
      // 1. 解析全部中英文正文建档标签
      const re = /<(enemy_data|npc_data|ally_data|summon_data|contract_data|cluster_data|友军数据|敌方数据|召唤物数据|契约兽数据|集群数据)>([\s\S]*?)<\/\1>/gi;
      let m;
      while ((m = re.exec(s)) !== null) {
        const tag = String(m[1] || '').toLowerCase();
        const block = m[2];
        const nameM = block.match(/\[(?:名称|姓名)\s*\|\s*([^\]]+)\]/) || block.match(/(?:^|[\n|])\s*(?:名称|姓名|单位)\s*[:：]\s*([^\r\n|\]]+)/);
        if (!nameM) continue;
        const name = nameM[1].trim();
        const rankM = block.match(/\[(?:个体等阶|等阶|位阶)\s*\|\s*([^\]]+)\]/) || block.match(/(?:^|[\n|])\s*(?:个体等阶|等阶|位阶)\s*[:：]\s*([^\r\n|\]]+)/);
        const rank = rankM ? rankM[1].trim() : '普通';
        const attrs = {};
        const attrLineM = block.match(/\[属性\s*\|([^\]]+)\]/) || block.match(/(?:^|[\n|])\s*属性\s*[:：]\s*([^\r\n\]]+)/);
        const attrSearch = attrLineM ? attrLineM[1] : block;
        for (const k of ['力量', '敏捷', '体质', '智力', '感知', '魅力']) {
          // 兼容标准原值（力量18）及偶发带符号修正值（力量+4 / 魅力-1）
          const km = attrSearch.match(new RegExp(`${k}\\s*[:：]?\\s*([+-])?(\\d+)`));
          if (km) {
            const rawNum = parseInt(km[2], 10);
            attrs[k] = km[1] ? (10 + (km[1] === '-' ? -rawNum : rawNum) * 2) : rawNum;
          }
        }
        const hpM = block.match(/\[HP\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\]/i) || block.match(/HP\s*[:：]?\s*(\d+)\s*\/\s*(\d+)/i);
        const mpM = block.match(/\[MP\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\]/i) || block.match(/MP\s*[:：]?\s*(\d+)\s*\/\s*(\d+)/i);
        const spM = block.match(/\[SP\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\]/i) || block.match(/SP\s*[:：]?\s*(\d+)\s*\/\s*(\d+)/i);
        const initM = block.match(/\[先攻修正\s*\|\s*([+-]?\d+)\s*\]/);
        const hp = hpM ? { 当前: parseInt(hpM[1], 10), 最大: parseInt(hpM[2], 10) } : null;
        const mp = mpM ? { 当前: parseInt(mpM[1], 10), 最大: parseInt(mpM[2], 10) } : null;
        const sp = spM ? { 当前: parseInt(spM[1], 10), 最大: parseInt(spM[2], 10) } : null;
        const isEnemyTag = tag === 'enemy_data' || tag === 'cluster_data' || tag === '敌方数据' || tag === '集群数据';

        // 若历史楼层先建了短名空壳（如 露易丝），合并其最新状态后移除短名空壳，杜绝双份血量分裂
        const prevShortKey = Object.keys(map).find(k => k !== name && actorNameMatches(name, k) && (!map[k].基础属性 || Object.keys(map[k].基础属性).length === 0));
        let mergedHp = hp;
        let prevInstantDead = false;
        if (prevShortKey) {
          if (!mergedHp && map[prevShortKey]._inlineHp) mergedHp = map[prevShortKey]._inlineHp;
          if (map[prevShortKey]._instantDead) prevInstantDead = true;
          delete map[prevShortKey];
        }
        map[name] = {
          等阶: rank,
          基础属性: attrs,
          基础状态: {
            ...(mergedHp ? { HP: mergedHp } : {}),
            ...(mp ? { MP: mp } : {}),
            ...(sp ? { SP: sp } : {}),
          },
          _inlineHp: mergedHp,
          _inlineInitMod: initM ? parseInt(initM[1], 10) : null,
          _isInline: true,
          _isEnemy: isEnemyTag,
          _instantDead: prevInstantDead,
        };
      }
      // 2. 解析战况总览中的 | 角色: xxx | 位阶: xxx | HP: a/b |（支持单行与折行）
      const overviewBlocks = [...s.matchAll(/<战斗结算>[\s\S]*?\{战况总览[^}]*\}([\s\S]*?)<\/战斗结算>/g)];
      const overviewChunks = overviewBlocks.length ? overviewBlocks.map(b => b[1]) : [s];
      for (const chunk of overviewChunks) {
        const rowRe = /\|\s*角色\s*[:：]\s*([^|\r\n]+)\|([\s\S]*?)(?=(?:\r?\n[ \t]*\|\s*角色\s*[:：])|(?:\r?\n[ \t]*<)|$)/g;
        let rm;
        while ((rm = rowRe.exec(chunk)) !== null) {
          const name = rm[1].trim();
          const rest = rm[2];
          if (!/位阶\s*[:：]|HP\s*[:：]/i.test(rest)) continue;
          const rkM = rest.match(/位阶\s*[:：]\s*([^|\r\n]+)/);
          const hpM = rest.match(/HP\s*[:：]\s*(\d+)\s*\/\s*(\d+)/i);
          let targetKey = findMatchedKey(map, name);
          if (!targetKey) {
            targetKey = name;
            map[targetKey] = { 等阶: rkM ? rkM[1].trim() : '普通', 基础属性: {}, _inlineHp: null, _isInline: true, _isEnemy: false, _instantDead: false };
          } else if (rkM && (!map[targetKey].等阶 || map[targetKey].等阶 === '普通')) {
            map[targetKey].等阶 = rkM[1].trim();
          }
          if (hpM) {
            const hpObj = { 当前: parseInt(hpM[1], 10), 最大: parseInt(hpM[2], 10) };
            map[targetKey]._inlineHp = hpObj;
            if (map[targetKey].基础状态) map[targetKey].基础状态.HP = hpObj;
          }
        }
      }
      // 3. 解析历史楼层已回填的（目标 HP A→B/Max [· 濒死昏迷/已击破/瞬间死亡/濒死复苏]），支持目标名内含一层括号
      const histHpRe = /[（(]((?:[^（）()\r\n]|[（(][^（）()\r\n]*[）)])+?)\s+HP\s+\d+\s*(?:→|->)\s*(\d+)\s*\/\s*(\d+)(?:\s*[·•・]\s*([^（）()\r\n]+))?[）)]/g;
      let hm;
      while ((hm = histHpRe.exec(s)) !== null) {
        const name = hm[1].trim();
        const cur = parseInt(hm[2], 10);
        const max = parseInt(hm[3], 10);
        const tagText = String(hm[4] || '');
        const isInstDead = /瞬间死亡/.test(tagText);
        let targetKey = findMatchedKey(map, name);
        if (!targetKey) {
          targetKey = name;
          map[targetKey] = { 等阶: '普通', 基础属性: {}, _inlineHp: { 当前: cur, 最大: max }, _isInline: true, _isEnemy: false, _instantDead: isInstDead };
        } else {
          map[targetKey]._inlineHp = { 当前: cur, 最大: max };
          if (map[targetKey].基础状态) map[targetKey].基础状态.HP = { 当前: cur, 最大: max };
          if (isInstDead) map[targetKey]._instantDead = true;
        }
      }
    }
    return map;
  }

  function getActor(sd, name, inlineActors) {
    const n = String(name || '').trim();
    if (sd) {
      if (!n || n === '主角' || (sd.主角 && sd.主角.基础信息 && sd.主角.基础信息.姓名 === n)) {
        return sd.主角 || null;
      }
      // 依次检索 同伴 / 契约兽 / 召唤物（精确匹配 → 边界别名匹配）
      for (const groupKey of ['同伴', '契约兽', '召唤物']) {
        const grp = sd[groupKey];
        if (!grp || typeof grp !== 'object') continue;
        if (grp[n]) return grp[n];
        for (const k of Object.keys(grp)) {
          if (actorNameMatches(k, n)) return grp[k];
        }
      }
    }
    if (inlineActors && n) {
      let picked = inlineActors[n] || null;
      if (!picked || !picked.基础属性 || Object.keys(picked.基础属性).length === 0) {
        for (const k of Object.keys(inlineActors)) {
          if (actorNameMatches(k, n)) {
            const cand = inlineActors[k];
            if (!picked) picked = cand;
            if (cand && cand.基础属性 && Object.keys(cand.基础属性).length > 0) {
              picked = cand;
              break;
            }
          }
        }
      }
      // 唯一后缀兜底（如「魔狼」在仅存在「深渊魔狼」且无冲突时匹配）
      if (!picked && n.length >= 2) {
        const suffixHits = Object.keys(inlineActors).filter(k => k.endsWith(n) && k.length > n.length);
        if (suffixHits.length === 1) picked = inlineActors[suffixHits[0]];
      }
      if (picked) return picked;
    }
    return null;
  }

  function isAllyActor(sd, name, actorObj) {
    if (actorObj && !actorObj._isInline) return true;
    if (actorObj && actorObj._isInline && actorObj._isEnemy === false) return true;
    const n = String(name || '').trim();
    if (!n || !sd) return false;
    if (n === '主角' || (sd.主角 && sd.主角.基础信息 && sd.主角.基础信息.姓名 === n)) return true;
    for (const groupKey of ['同伴', '契约兽', '召唤物']) {
      const grp = sd[groupKey];
      if (!grp || typeof grp !== 'object') continue;
      for (const k of Object.keys(grp)) {
        if (actorNameMatches(k, n)) return true;
      }
    }
    return false;
  }

  function splitTargetList(raw, sd, inlineActors) {
    const s = String(raw || '').trim();
    if (!s) return [];
    const primary = s.split(/[、,，;；&+]/).map(x => x.trim()).filter(Boolean);
    const out = [];
    for (const item of primary) {
      // 若整体已能直接命中已知角色，绝不按「和/与/及」劈断（避免「阿卡迪亚和平守卫」被劈开）
      if ((sd || inlineActors) && getActor(sd, item, inlineActors)) {
        out.push(item);
        continue;
      }
      const sub = item.split(/(?<=.{2})[与和及](?=.{2})/).map(x => x.trim()).filter(Boolean);
      if (sub.length > 1 && (sd || inlineActors)) {
        const anyKnown = sub.some(p => !!getActor(sd, p, inlineActors));
        if (anyKnown) out.push(...sub);
        else out.push(item);
      } else if (sub.length > 1 && !sd && !inlineActors) {
        out.push(...sub);
      } else {
        out.push(item);
      }
    }
    return out;
  }

  function getAllActors(sd) {
    const list = [];
    if (sd && sd.主角) list.push({ name: (sd.主角.基础信息 && sd.主角.基础信息.姓名) || '主角', ref: sd.主角, isMain: true });
    for (const groupKey of ['同伴', '契约兽', '召唤物']) {
      if (sd && sd[groupKey] && typeof sd[groupKey] === 'object') {
        for (const k of Object.keys(sd[groupKey])) {
          if (sd[groupKey][k] && typeof sd[groupKey][k] === 'object') list.push({ name: k, ref: sd[groupKey][k], isMain: false });
        }
      }
    }
    return list;
  }

  // ── 资源边界守护 + 日期合法进位 + 状态回合自动倒计时 ──
  function guardResourcesAndBuffs(sd, options = {}) {
    const logs = [];
    if (!sd || typeof sd !== 'object') return logs;
    const tickRound = !!options.tickRound;

    if (sd.世界 && typeof sd.世界.日期 === 'string' && sd.世界.日期) {
      const fixed = normalizeDate(sd.世界.日期, 0);
      if (fixed !== sd.世界.日期) {
        logs.push(`日期校准：${sd.世界.日期} → ${fixed}`);
        sd.世界.日期 = fixed;
      }
    }

    if (sd.主角 && sd.主角.资产与能力 && typeof sd.主角.资产与能力.货币 !== 'undefined') {
      const orig = sd.主角.资产与能力.货币;
      const fixed = Math.max(0, Math.floor(Number(orig) || 0));
      if (fixed !== orig) {
        logs.push(`货币钳制：${orig} → ${fixed}`);
        sd.主角.资产与能力.货币 = fixed;
      }
    }

    for (const actor of getAllActors(sd)) {
      const st = actor.ref.基础状态;
      if (!st || typeof st !== 'object') continue;
      for (const resKey of ['HP', 'MP', 'SP']) {
        const bar = st[resKey];
        if (!bar || typeof bar !== 'object') continue;
        const maxV = Math.max(0, Math.floor(Number(bar.最大) || 0));
        const curRaw = Number(bar.当前);
        const curV = clamp(Math.floor(Number.isFinite(curRaw) ? curRaw : 0), 0, maxV);
        if (bar.最大 !== maxV || bar.当前 !== curV) {
          logs.push(`${actor.name}.${resKey} 钳制：${bar.当前}/${bar.最大} → ${curV}/${maxV}`);
          bar.最大 = maxV;
          bar.当前 = curV;
        }
      }
      if (st.经验值 && typeof st.经验值 === 'object') {
        const curE = Math.max(0, Math.floor(Number(st.经验值.当前) || 0));
        if (st.经验值.当前 !== curE) st.经验值.当前 = curE;
      }
      if (tickRound && st.自身状态 && typeof st.自身状态 === 'object') {
        for (const buffName of Object.keys(st.自身状态)) {
          const item = st.自身状态[buffName];
          const desc = typeof item === 'string' ? item : String((item && item.描述) || '');
          const m = desc.match(/(剩余)\s*(\d+)\s*(轮|回合)/);
          if (!m) continue;
          const left = parseInt(m[2], 10) - 1;
          if (left <= 0) {
            delete st.自身状态[buffName];
            logs.push(`${actor.name} 状态到期移除：【${buffName}】`);
          } else {
            const nextDesc = desc.replace(/(剩余)\s*\d+\s*(轮|回合)/, `$1${left}$2`);
            if (typeof item === 'string') st.自身状态[buffName] = nextDesc;
            else item.描述 = nextDesc;
            logs.push(`${actor.name} 状态倒计时：【${buffName}】剩余${left}${m[3]}`);
          }
        }
      }
    }
    return logs;
  }

  // ── 原地回填主函数：将占位符与 <休息结算/> 实时求值并改写为原版 <战斗结算> 语法 ──
  function rewriteMessageWithResults(sd, rawText, options = {}) {
    const rng = options.rng || Math.random;
    const dicePool = options.dicePool || null;
    const { masked, restore } = maskPassiveBlocks(String(rawText || ''));
    let text = masked;
    let changed = false;
    const summary = [];
    let lastComputedDmg = null;
    const inlineActors = parseInlineActors([...(options.historyTexts || []).map(s => s.replace(passiveBlocks, '')), text]);

    // 1. <休息结算 类型="短休|长休" 天数="1" 目标="全队|主角"/>
    text = text.replace(/<休息结算\s+([^>]*?)\/?\s*>/g, function (_, attrStr) {
      changed = true;
      const attrs = parseTagAttrs(attrStr);
      const type = (attrs['类型'] || '短休').includes('长') ? '长休' : '短休';
      const days = Math.max(0, parseInt(attrs['天数'] || (type === '长休' ? '1' : '0'), 10) || 0);
      const actors = attrs['目标'] === '主角' ? getAllActors(sd).filter(a => a.isMain) : getAllActors(sd);
      const lines = [];
      const cleared = [];

      for (const a of actors) {
        const st = a.ref.基础状态;
        if (!st) continue;
        const conMod = attrMod(a.ref.基础属性 && a.ref.基础属性.体质);
        const hp = st.HP || { 当前: 0, 最大: 0 };
        const mp = st.MP || { 当前: 0, 最大: 0 };
        const sp = st.SP || { 当前: 0, 最大: 0 };
        const bHp = hp.当前, bMp = mp.当前, bSp = sp.当前;
        if (type === '长休') {
          hp.当前 = hp.最大; mp.当前 = mp.最大; sp.当前 = sp.最大;
          if (st.自身状态) {
            for (const k of Object.keys(st.自身状态)) {
              if (/疲劳|力竭|轻伤|虚弱|畏缩/.test(k)) { delete st.自身状态[k]; cleared.push(`${a.name}:${k}`); }
            }
          }
        } else {
          hp.当前 = clamp(hp.当前 + Math.max(1, Math.floor(hp.最大 * 0.25) + conMod), 0, hp.最大);
          mp.当前 = clamp(mp.当前 + Math.floor(mp.最大 * 0.30), 0, mp.最大);
          sp.当前 = clamp(sp.当前 + Math.floor(sp.最大 * 0.50), 0, sp.最大);
        }
        lines.push(`| 角色: ${a.name} | HP: ${bHp}→${hp.当前}/${hp.最大} | MP: ${bMp}→${mp.当前}/${mp.最大} | SP: ${bSp}→${sp.当前}/${sp.最大} |`);
      }

      let dateLine = '| 休整耗时: 当日短暂休整 |';
      if (days > 0 && sd && sd.世界 && sd.世界.日期) {
        const prev = sd.世界.日期;
        sd.世界.日期 = normalizeDate(prev, days);
        dateLine = `| 日期推进: ${prev} → ${sd.世界.日期}（+${days}天） |`;
      }
      const clearLine = cleared.length ? `\n| 状态解除: ${cleared.join('、')} |` : '';
      summary.push(`${type}结算完成`);
      return `<战斗结算>\n{${type === '长休' ? '营地长休结算' : '短暂休整结算'}}\n${dateLine}${clearLine}\n${lines.join('\n')}\n</战斗结算>`;
    });

    // 2~4.2 按 {行动/攻击} 段落顺序逐段结算（保证前一段落击破/致死后，后续段落已倒下单位无法继续出手；且命中失败不结算伤害）
    function isActorDefeated(actor) {
      if (!actor) return false;
      if (!actor._isInline && actor.基础状态 && actor.基础状态.HP && actor.基础状态.HP.最大 > 0) {
        return actor.基础状态.HP.当前 <= 0;
      }
      if (actor._inlineHp && actor._inlineHp.最大 > 0) {
        return actor._inlineHp.当前 <= 0;
      }
      return false;
    }

    function isActorInstantDead(actor) {
      return !!(actor && actor._instantDead);
    }

    function isSaveCellContext(beforeCtx) {
      // 取当前 | 分隔单元格内、@roll 之前的文本判断是否豁免，避免同行混写或无冒号时误判
      const ctx = String(beforeCtx || '');
      const lastLine = ctx.slice(ctx.lastIndexOf('\n') + 1);
      const lastCell = lastLine.slice(lastLine.lastIndexOf('|') + 1);
      return /豁免/.test(lastCell);
    }

    function splitCombatSegments(src) {
      // 仅按结算标签边界或行首独立 {区块标题} 切分，避免被行内气泡 {艾琳}<...> 或 {炎之印} 劈断，且不限制标题字数
      const chunks = String(src || '').split(/(?=<(?:战斗结算|检定结算|战争结算|生产结算)>)|(?<=<\/(?:战斗结算|检定结算|战争结算|生产结算)>)/);
      const out = [];
      for (const ch of chunks) {
        const sub = ch.split(/(?=^[ \t]*\{[^\r\n{}]+\}[ \t]*$)/m);
        for (const s of sub) {
          if (s) out.push(s);
        }
      }
      return out;
    }

    function processCombatSegment(seg) {
      const segAttackRolls = [];
      const segTotalDmgs = (seg.match(/@dmg\(/gi) || []).length;
      let segDmgIdx = 0;

      // 统一按文本出现先后顺序单遍执行 @init / @roll / @cost / @dmg / @heal / @war，确保共享骰池顺位 100% 一致
      seg = replaceBalancedMacrosInOrder(seg, {
        init: function (argStr) {
          changed = true;
          const { positional, named } = parseCallArgs(argStr);
          const actorName = named['角色'] || positional[0] || '主角';
          const extra = parseInt(named['加值'] || positional[1] || '0', 10) || 0;
          const actor = getActor(sd, actorName, inlineActors);
          let aMod = 0;
          if (actor && actor.基础属性 && actor.基础属性['敏捷'] !== undefined) {
            aMod = attrMod(actor.基础属性['敏捷']);
          } else if (actor && typeof actor._inlineInitMod === 'number') {
            aMod = actor._inlineInitMod;
          }
          const rankOverride = named['位阶'] || named['等阶'] || positional[2];
          const rk = getRankInfo(rankOverride || (actor && actor.等阶));
          const d20 = consumePooledDie(20, rng, dicePool);
          const total = d20 + aMod + rk.bonus + extra;
          summary.push(`${actorName}先攻:${total}`);
          return String(total);
        },

        roll: function (argStr, beforeCtx) {
          changed = true;
          const { positional, named } = parseCallArgs(argStr);
          const actorName = named['角色'] || positional[0] || '主角';
          const statKey = named['属性'] || positional[1] || '力量';
          const hasNamedDc = named['DC'] !== undefined || named['难度'] !== undefined;
          const rawDc = hasNamedDc ? (named['DC'] ?? named['难度']) : positional[2];
          const dcParsed = parseInt(rawDc, 10);
          const dc = Number.isFinite(dcParsed) ? dcParsed : 12;
          // 兼容混合参数：若 DC 通过命名传入（如 @roll(主角, 力量, DC=15, 4)），则位置加值落在 positional[2]
          const extraRaw = named['加值'] !== undefined ? named['加值'] : (hasNamedDc ? positional[2] : positional[3]);
          const extra = parseInt(extraRaw || '0', 10) || 0;
          const actor = getActor(sd, actorName, inlineActors);
          const isSaveRoll = isSaveCellContext(beforeCtx);
          const prevCell = String(beforeCtx || '').slice(Math.max(String(beforeCtx || '').lastIndexOf('\n'), String(beforeCtx || '').lastIndexOf('|')) + 1);
          const isBrief = /^(true|1|是)$/i.test(String(named['简洁'] || '')) || isSaveRoll;

          if (isActorInstantDead(actor)) {
            summary.push(`${actorName}已瞬间死亡无法行动`);
            return `【${actorName}已瞬间死亡，无法行动】`;
          }
          // 非豁免类的主动攻击/检定：若该单位已击破/濒死（HP<=0），直接阻止继续出手
          if (!/豁免|濒死|复苏|复活/.test(prevCell) && isActorDefeated(actor)) {
            summary.push(`${actorName}已倒下无法行动`);
            return `【${actorName}已倒下/已击破，无法行动】`;
          }
          const statVal = (actor && actor.基础属性 && actor.基础属性[statKey]) ?? 10;
          const sMod = attrMod(statVal);
          const rankOverride = named['位阶'] || named['等阶'] || (hasNamedDc ? positional[3] : positional[4]);
          const rk = getRankInfo(rankOverride || (actor && actor.等阶));
          const d20 = consumePooledDie(20, rng, dicePool);
          const total = d20 + sMod + rk.bonus + extra;
          const outcome = d20 === 20 ? '大成功' : (d20 === 1 ? '大失败' : (total >= dc ? '成功' : '失败'));
          summary.push(`${actorName} ${statKey}检定:${total}/${dc}(${outcome})`);

          if (!isSaveRoll) {
            segAttackRolls.push({ outcome, isCrit: d20 === 20, actor: actorName });
          }

          if (isBrief) {
            const natNote = d20 === 20 ? '(自然20)' : (d20 === 1 ? '(自然1)' : '');
            return `${total}${natNote} vs DC${dc} → 【${outcome}】`;
          }
          return `d20(${d20}) + ${statKey}修正(${sMod >= 0 ? '+' + sMod : sMod}) + ${rk.name}位阶(+${rk.bonus})${extra ? ` + 加值(${extra >= 0 ? '+' + extra : extra})` : ''} = ${total} vs DC${dc} → 【${outcome}】`;
        },

        cost: function (argStr) {
          changed = true;
          const { positional, named } = parseCallArgs(argStr);
          const actorName = named['角色'] || positional[0] || '主角';
          const actor = getActor(sd, actorName, inlineActors);
          if (isActorDefeated(actor) || isActorInstantDead(actor)) return '已倒下，无消耗';
          const out = [];
          for (const k of ['HP', 'MP', 'SP']) {
            const v = parseInt(named[k] || '0', 10) || 0;
            if (!v) continue;
            if (actor && actor.基础状态 && actor.基础状态[k]) {
              const b = actor.基础状态[k], p = b.当前;
              b.当前 = clamp(b.当前 - v, 0, b.最大);
              if (k === 'HP' && actor._inlineHp) actor._inlineHp.当前 = b.当前;
              const zeroTag = (k === 'HP' && b.当前 <= 0) ? ' · 濒死昏迷' : '';
              out.push(`${k} -${v}（${p}→${b.当前}/${b.最大}${zeroTag}）`);
            } else {
              out.push(`${k} -${v}`);
            }
          }
          const coin = parseInt(named['铜盾'] || named['货币'] || '0', 10) || 0;
          if (coin) {
            if (sd && sd.主角 && sd.主角.资产与能力 && (!actor || actor === sd.主角)) {
              const p = sd.主角.资产与能力.货币 || 0;
              sd.主角.资产与能力.货币 = Math.max(0, p - coin);
              out.push(`铜盾 -${coin}（余额 ${sd.主角.资产与能力.货币}）`);
            } else {
              out.push(`铜盾 -${coin}`);
            }
          }
          summary.push(`${actorName}消耗:${out.join(',')}`);
          return out.length ? out.join('，') : '无消耗';
        },

        dmg: function (argStr) {
          changed = true;
          const myDmgIdx = segDmgIdx++;
          const { positional, named } = parseCallArgs(argStr);
          const isPureExpr = positional.length === 1 && Object.keys(named).length === 0 && /(?:\d*[dD]\d+|[+\-*/×÷()])/.test(positional[0]);

          // 精准命中判定：多 @dmg 与多 @roll 按序号 1-to-1 配对；单 @dmg 配多 @roll 时仅全部失败才取消
          let missed = false;
          let autoCritFromNat20 = false;
          if (segAttackRolls.length > 0) {
            if (segTotalDmgs > 1 && segAttackRolls.length >= segTotalDmgs) {
              const paired = segAttackRolls[myDmgIdx];
              if (paired) {
                missed = paired.outcome === '失败' || paired.outcome === '大失败';
                autoCritFromNat20 = !!paired.isCrit;
              }
            } else {
              missed = segAttackRolls.every(r => r.outcome === '失败' || r.outcome === '大失败');
              autoCritFromNat20 = segAttackRolls.some(r => r.isCrit);
            }
          }

          if (missed) {
            lastComputedDmg = 0;
            return '未命中，伤害取消（0 点伤害）';
          }

          if (isPureExpr) {
            const rolled = rollFormula(positional[0], autoCritFromNat20, rng, dicePool);
            lastComputedDmg = rolled.total;
            summary.push(`骰式伤害:${rolled.total}`);
            return `${autoCritFromNat20 ? '★暴击 ' : ''}${rolled.detail} = 【${rolled.total} 点伤害】`;
          }

          const atkName = named['攻击者'] || positional[0] || '主角';
          const defName = named['目标'] || positional[1] || '敌方';
          const formula = named['骰式'] || positional[2] || '1d8';
          const rawCrit = named['暴击'] !== undefined ? named['暴击'] : positional[3];
          const explicitCrit = /^(true|1|是|暴击)$/i.test(String(rawCrit || ''));
          // 自然 20 大成功自动联动暴击翻倍（即便模板带默认 暴击=false）
          const isCrit = explicitCrit || autoCritFromNat20;

          const rawResist = named['抗性'] !== undefined ? named['抗性'] : positional[4];
          const resistStr = String(rawResist ?? '').trim();
          const resistParsed = resistStr === '' ? NaN : Number(resistStr);
          const resist = Number.isFinite(resistParsed) ? resistParsed : 1;

          const attacker = getActor(sd, atkName, inlineActors);
          if (isActorDefeated(attacker) || isActorInstantDead(attacker)) {
            lastComputedDmg = 0;
            return `已倒下/已击破，攻击取消（0 点伤害）`;
          }

          const rankOverride = named['位阶'] || named['等阶'] || positional[5];
          const rk = getRankInfo(rankOverride || (attacker && attacker.等阶));
          const rolled = rollFormula(formula, isCrit, rng, dicePool);
          const finalDmg = Math.max(0, Math.round(rolled.total * rk.mult * resist));
          lastComputedDmg = finalDmg;

          const defTargets = splitTargetList(defName, sd, inlineActors);
          const hpTags = [];
          for (const dt of (defTargets.length ? defTargets : [defName])) {
            const defender = getActor(sd, dt, inlineActors);
            const isAllyDef = isAllyActor(sd, dt, defender);
            if (defender && !defender._isInline && defender.基础状态 && defender.基础状态.HP) {
              const b = defender.基础状态.HP, p = b.当前;
              b.当前 = clamp(b.当前 - finalDmg, 0, b.最大);
              let zeroSuffix = '';
              if (b.当前 <= 0) {
                const isInst = finalDmg - p >= b.最大 && b.最大 > 0;
                if (isInst) defender._instantDead = true;
                zeroSuffix = isInst ? ' · 瞬间死亡' : ' · 濒死昏迷';
              }
              hpTags.push(`${dt} HP ${p}→${b.当前}/${b.最大}${zeroSuffix}`);
            } else if (defender && defender._inlineHp) {
              const b = defender._inlineHp, p = b.当前;
              b.当前 = clamp(b.当前 - finalDmg, 0, b.最大);
              if (defender.基础状态 && defender.基础状态.HP) defender.基础状态.HP.当前 = b.当前;
              let zeroSuffix = '';
              if (b.当前 <= 0) {
                if (isAllyDef) {
                  const isInst = finalDmg - p >= b.最大 && b.最大 > 0;
                  if (isInst) defender._instantDead = true;
                  zeroSuffix = isInst ? ' · 瞬间死亡' : ' · 濒死昏迷';
                } else {
                  zeroSuffix = ' · 已击破';
                }
              }
              hpTags.push(`${dt} HP ${p}→${b.当前}/${b.最大}${zeroSuffix}`);
            }
          }
          const hpTag = hpTags.length ? `（${hpTags.join('；')}）` : '';
          summary.push(`${atkName}→${defName}:-${finalDmg}`);
          return `${isCrit ? '★暴击 ' : ''}${rolled.detail} = ${rolled.total} × ${rk.name}倍率(${rk.mult})${resist !== 1 ? ` × 抗性(${resist})` : ''} = 【${finalDmg} 点伤害】${hpTag}`;
        },

        heal: function (argStr) {
          changed = true;
          const { positional, named } = parseCallArgs(argStr);
          const isPureExpr = positional.length === 1 && Object.keys(named).length === 0 && /(?:\d*[dD]\d+|[+\-*/×÷()])/.test(positional[0]);
          if (isPureExpr) {
            const rolled = rollFormula(positional[0], false, rng, dicePool);
            summary.push(`骰式治疗:+${rolled.total}`);
            return `${rolled.detail} = 【恢复 ${rolled.total} 点生命】`;
          }

          let casterName = '';
          let targetRaw = '';
          let formula = '1d8';
          if (positional.length === 2 && !named['施法者'] && !named['目标'] && !named['骰式']) {
            targetRaw = positional[0];
            formula = positional[1];
          } else {
            casterName = named['施法者'] || named['角色'] || positional[0] || '';
            targetRaw = named['目标'] || positional[1] || casterName || '主角';
            formula = named['骰式'] || positional[2] || '1d8';
          }

          // 0 HP 已击破/濒死或瞬间死亡者禁止施放治疗
          if (casterName) {
            const casterActor = getActor(sd, casterName, inlineActors);
            if (isActorDefeated(casterActor) || isActorInstantDead(casterActor)) {
              summary.push(`${casterName}已倒下无法施法治疗`);
              return `【${casterName}已倒下/已击破，无法施法治疗】`;
            }
          }

          let mult = 1;
          let multLabel = '';
          if (named['倍率'] !== undefined && String(named['倍率']).trim() !== '' && Number.isFinite(Number(named['倍率']))) {
            mult = Number(named['倍率']);
            if (mult !== 1) multLabel = ` × 倍率(${mult})`;
          } else if (named['位阶'] || named['等阶']) {
            const rk = getRankInfo(named['位阶'] || named['等阶']);
            mult = rk.mult;
            if (mult !== 1) multLabel = ` × ${rk.name}倍率(${mult})`;
          }

          let targets = splitTargetList(targetRaw, sd, inlineActors);
          if (targets.length === 1 && /^(?:小队全员|全队|友方全体|全体|我方全员)$/.test(targets[0])) {
            const all = getAllActors(sd).map(a => a.name);
            if (all.length) targets = all;
          }
          if (!targets.length) targets = ['主角'];

          const parts = [];
          for (const tName of targets) {
            const targetActor = getActor(sd, tName, inlineActors);
            if (isActorInstantDead(targetActor)) {
              summary.push(`治疗无效→${tName}(瞬间死亡)`);
              parts.push(`（${tName} 已瞬间死亡，无法以普通治疗拉起）`);
              continue;
            }
            const rolled = rollFormula(formula, false, rng, dicePool);
            const finalHeal = Math.max(0, Math.round(rolled.total * mult));
            let hpTag = '';
            if (targetActor && !targetActor._isInline && targetActor.基础状态 && targetActor.基础状态.HP) {
              const b = targetActor.基础状态.HP, p = b.当前;
              b.当前 = clamp(b.当前 + finalHeal, 0, b.最大);
              const reviveNote = (p <= 0 && b.当前 > 0) ? ' · 濒死复苏' : '';
              hpTag = `（${tName} HP ${p}→${b.当前}/${b.最大}${reviveNote}）`;
            } else if (targetActor && targetActor._inlineHp) {
              const b = targetActor._inlineHp, p = b.当前;
              b.当前 = clamp(b.当前 + finalHeal, 0, b.最大);
              if (targetActor.基础状态 && targetActor.基础状态.HP) targetActor.基础状态.HP.当前 = b.当前;
              const reviveNote = (p <= 0 && b.当前 > 0) ? ' · 濒死复苏' : '';
              hpTag = `（${tName} HP ${p}→${b.当前}/${b.最大}${reviveNote}）`;
            } else {
              hpTag = `（${tName} +${finalHeal} HP）`;
            }
            summary.push(`治疗→${tName}:+${finalHeal}`);
            parts.push(`${rolled.detail}${multLabel ? ` = ${rolled.total}${multLabel}` : ''} = 【恢复 ${finalHeal} 点生命】${hpTag}`);
          }
          return parts.join(' | ');
        },

        war: function (argStr) {
          changed = true;
          const { positional, named } = parseCallArgs(argStr);
          const formula = named['骰式'] || positional[0] || '2d6';
          const outcome = String(named['判定'] || positional[1] || '成功').trim();
          const scaleRaw = String(named['尺度'] || named['单位'] || positional[2] || '千人').trim();
          const enemyTroops = parseFloat(named['敌兵'] || named['目标兵力'] || positional[3] || '0') || 0;
          const isSmall = /十|城战|10/.test(scaleRaw);

          function fmtTroops(pts) {
            if (isSmall) return `${pts * 10} 人`;
            return pts >= 10 ? `${(pts / 10).toFixed(1).replace(/\.0$/, '')} 万兵力` : `${pts * 1000} 兵力`;
          }

          if (outcome.includes('大失败')) {
            const back = rollFormula('1d6', false, rng, dicePool);
            summary.push(`国战大失败反噬:-${back.total}`);
            return `✘大失败反噬 ${back.detail} = 【己方反噬损失 ${fmtTroops(back.total)}｜己方士气 -5】`;
          }
          if (outcome.includes('失败')) {
            summary.push('国战策略失败:0');
            return `判定失败 → 【无策略战损（攻势受挫）】`;
          }
          const isCrit = outcome.includes('大成功');
          const rolled = rollFormula(formula, false, rng, dicePool);
          const totalPts = isCrit ? rolled.total * 2 : rolled.total;
          let moraleNote = '';
          if (enemyTroops > 0 && totalPts >= enemyTroops / 5) {
            const drop = isCrit ? 10 : Math.min(10, Math.max(5, Math.round((totalPts / enemyTroops) * 25)));
            moraleNote = `｜重创≥1/5，敌方士气 -${drop}`;
          }
          summary.push(`国战策略伤害:${totalPts}(${isSmall ? '十人' : '千人'})`);
          return `${isCrit ? '★大成功 ' : ''}${rolled.detail} = ${rolled.total}${isCrit ? ' × 2' : ''} = 【${totalPts} 点（折合 ${fmtTroops(totalPts)}${moraleNote}）】`;
        }
      });

      // 2.1 @roll 结果回填到紧随其后的「判定结果: ...」占位符或 AI 提前瞎编的成功/失败
      (function backfillRollOutcomes() {
        const placeholderRe = /((?:判定结果|最终结果|结果)\s*[:：]\s*)(?:[\[【]?\s*(?:待后台回填|待回填|待判定|待结算|待自动回填|待计算)\s*[\]】]?|\[?\s*成功\s*\/\s*失败(?:\s*\/\s*大成功(?:\(自然20\))?\s*\/\s*大失败(?:\(自然1\))?)?\s*\]?|[\[【]?\s*(?:大成功(?:\(自然20\))?|大失败(?:\(自然1\))?|成功|失败)\s*[\]】]?)(?=\s*(?:\||$))/g;
        // 一行可以有多个掷骰/结果对，按表格单元格消费，防止后续候选被写成 null。
        const lines = seg.split(/(?<=\|)|(?=\n)/);
        let lastRollLabel = null;
        let anyUpdated = false;
        for (let i = 0; i < lines.length; i++) {
          let line = lines[i];
          if (/【[^】]*已倒下\/已击破，无法行动】/.test(line)) {
            lastRollLabel = '无法行动（已击破）';
          } else if (/【[^】]*已瞬间死亡，无法行动】/.test(line)) {
            lastRollLabel = '无法行动（已瞬间死亡）';
          } else {
            const rollMatch = line.match(/→\s*【(大成功|大失败|成功|失败)】/);
            if (rollMatch) {
              const rawOutcome = rollMatch[1];
              if (rawOutcome === '大成功' && (/d20\s*\(\s*20\s*\)|自然20/.test(line))) {
                lastRollLabel = '大成功(自然20)';
              } else if (rawOutcome === '大失败' && (/d20\s*\(\s*1\s*\)|自然1/.test(line))) {
                lastRollLabel = '大失败(自然1)';
              } else {
                lastRollLabel = rawOutcome;
              }
            }
          }
          if (lastRollLabel) {
            const replaced = line.replace(placeholderRe, function (_m, prefix) {
              if (!lastRollLabel) return _m;
              anyUpdated = true;
              changed = true;
              const out = lastRollLabel;
              lastRollLabel = null;
              return prefix + out;
            });
            if (replaced !== line) lines[i] = replaced;
          }
          if (/<\/(?:检定结算|战斗结算|生产结算|战争结算)>/.test(lines[i])) {
            lastRollLabel = null;
          }
        }
        if (anyUpdated) seg = lines.join('');
      })();

      return seg;
    }

    const segments = splitCombatSegments(text);
    text = segments.map(processCombatSegment).join('');

    // 4.8 @hp(角色名) / @mp(角色名) / @sp(角色名) —— 实时读 stat_data 或内联建档，或按前文原值与本楼伤害自动推算
    for (const resKey of ['hp', 'mp', 'sp']) {
      const upperKey = resKey.toUpperCase();
      text = replaceBalancedCall(text, resKey, function (argStr, beforeContext) {
        changed = true;
        const targetName = String(argStr || '').trim().replace(/^['"]|['"]$/g, '');
        const actor = getActor(sd, targetName, inlineActors);
        if (actor && actor.基础状态 && actor.基础状态[upperKey]) {
          const bar = actor.基础状态[upperKey];
          return `${bar.当前}/${bar.最大}`;
        }
        if (upperKey === 'HP' && actor && actor._inlineHp) {
          return `${actor._inlineHp.当前}/${actor._inlineHp.最大}`;
        }
        // 敌方/非队内角色兜底：识别紧邻前文的 "HP 227 -> " 并扣除紧邻前文最近一次结算伤害
        const ctxStr = String(beforeContext || '');
        const dmgMatches = [...ctxStr.matchAll(/【(\d+)\s*点伤害】/g)];
        const nearestDmg = dmgMatches.length ? parseInt(dmgMatches[dmgMatches.length - 1][1], 10) : lastComputedDmg;
        const tail = ctxStr.slice(-80);
        const prevM = tail.match(new RegExp(`${upperKey}\\s*[:：]?\\s*(\\d+)(?:\\s*\\/\\s*(\\d+))?\\s*(?:->|→|=>)\\s*$`, 'i'));
        if (prevM) {
          const prevVal = parseInt(prevM[1], 10);
          const maxVal = prevM[2] ? parseInt(prevM[2], 10) : null;
          const nextVal = upperKey === 'HP' && nearestDmg !== null ? Math.max(0, prevVal - nearestDmg) : prevVal;
          return maxVal !== null ? `${nextVal}/${maxVal}` : `${nextVal}`;
        }
        return nearestDmg !== null && upperKey === 'HP' ? `已扣减 ${nearestDmg} 点` : '已同步';
      });
    }

    // 5. 执行边界守护（仅在显式指定 tickRound 或本楼实际发生伤害/治疗宏回填时推进状态回合，避免无伤害总览或双通道重入连扣 2 次）
    const tickRound = options.tickRound !== undefined ? !!options.tickRound : (changed && /@(?:dmg|heal)\(/i.test(masked));
    const guardLogs = guardResourcesAndBuffs(sd, { tickRound });

    return { text: restore(text), changed, summary, guardLogs };
  }

  root.__iseriaAutoEngine = {
    version: '2.7',
    normalizeMessageLayout,
    RANK_TABLE,
    getRankInfo,
    attrMod,
    rollFormula,
    evalMathExpr,
    normalizeDate,
    guardResourcesAndBuffs,
    rewriteMessageWithResults
  };

  // 酒馆运行时自动挂载：双通道（MVU VARIABLE_UPDATE_ENDED + 酒馆 MESSAGE_RECEIVED / GENERATION_ENDED 兜底）
  if (typeof root.eventOn === 'function') {
    let _busy = false;

    async function processLatestMessage(statDataOverride, shouldSyncVars) {
      if (_busy) return;
      _busy = true;
      try {
        const lastArr = typeof root.getChatMessages === 'function' ? root.getChatMessages(-1) : [];
        const last = lastArr && lastArr.length ? lastArr[lastArr.length - 1] : null;
        if (!last || !last.message || last.role !== 'assistant') return;
        let historyTexts = [];
        try {
          const lastId = Number(last.message_id);
          if (!isNaN(lastId) && lastId > 0 && typeof root.getChatMessages === 'function') {
            const startId = Math.max(0, lastId - 12);
            const histMsgs = root.getChatMessages(`${startId}-${lastId - 1}`) || [];
            historyTexts = histMsgs.map(m => m.message || '');
          }
        } catch (_he) {}

        let sd = statDataOverride;
        let fullChatVars = null;
        if (!sd && typeof root.getVariables === 'function') {
          try {
            fullChatVars = root.getVariables({ type: 'chat' }) || {};
            sd = fullChatVars.stat_data || null;
          } catch (_ve) {}
        }

        const normalized = normalizeMessageLayout(last.message);
        const hasMacro = HAS_MACRO_RE.test(normalized);
        if (!hasMacro && !statDataOverride && normalized === last.message) return;

        const pool = pendingPool;
        const activePool = pool && pool.chatId === currentChat() && last.message_id >= pool.floor
          ? { ...pool, cursors: { ...pool.cursors } } : null;
        const res = rewriteMessageWithResults(sd || {}, normalized, { historyTexts, dicePool: activePool });
        if (res.text !== last.message && typeof root.setChatMessages === 'function') {
          await root.setChatMessages([{ message_id: last.message_id, message: res.text }], { refresh: 'affected' });
          if (res.changed && activePool && pendingPool === pool) pendingPool = null;
          if (res.changed && shouldSyncVars && fullChatVars && sd && typeof root.replaceVariables === 'function') {
            try {
              fullChatVars.stat_data = sd;
              await root.replaceVariables(fullChatVars, { type: 'chat' });
            } catch (_se) {}
          }
        }
      } catch (e) {
        console.error('[叙事减负自动化脚本 v2.7]', e);
      } finally {
        _busy = false;
      }
    }

    // 通道 1：MVU 变量更新结束（优先同步 stat_data）
    if (typeof root.waitGlobalInitialized === 'function') {
      (async function initMvuHook() {
        try {
          await root.waitGlobalInitialized('Mvu');
          if (root.Mvu && root.Mvu.events && root.Mvu.events.VARIABLE_UPDATE_ENDED) {
            if (root.Mvu.events.BEFORE_MESSAGE_UPDATE) {
              root.eventOn(root.Mvu.events.BEFORE_MESSAGE_UPDATE, context => {
                if (typeof context?.message_content === 'string') {
                  context.message_content = normalizeMessageLayout(context.message_content);
                }
              });
            }
            root.eventOn(root.Mvu.events.VARIABLE_UPDATE_ENDED, async function (currentData) {
              if (!currentData || !currentData.stat_data) return;
              await processLatestMessage(currentData.stat_data, false);
            });
          }
        } catch (err) {
          console.warn('[叙事减负自动化脚本 v2.7] MVU 挂钩跳过:', err);
        }
      })();
    }

    // 通道 0：请求发出前（CHAT_COMPLETION_PROMPT_READY）注入本轮共享真随机【回合骰值表】，实现“先算结果再写正文”
    try {
      const ev = root.tavern_events || {};
      for (const name of [ev.CHAT_CHANGED, ev.GENERATION_STOPPED].filter(Boolean)) {
        root.eventOn(name, () => { pendingPool = null; });
      }
      if (ev.CHAT_COMPLETION_PROMPT_READY) {
        root.eventOn(ev.CHAT_COMPLETION_PROMPT_READY, function (payload) {
          try {
            if (payload?.dryRun || root.__ISURIA_NON_RP__ || root.Mvu?.isDuringExtraAnalysis?.()) return;
            const chat = Array.isArray(payload) ? payload : (payload && Array.isArray(payload.chat) ? payload.chat : null);
            if (!chat || !chat.length) return;
            let hasUser = false;
            let hasRuleOrTable = false;
            for (const c of chat) {
              if (!c) continue;
              const txt = Array.isArray(c.content)
                ? c.content.map(part => part?.text || '').join('\n') : String(c.content || '');
              if (c.role === 'user' && txt.trim()) hasUser = true;
              if (c.role === 'system' && /行为一致性审核员|<incremental_repair_directive>|【回合骰值表·后台真随机骰池】/.test(txt)) return;
              if (c.role !== 'assistant' && /\[(?:判定规则|检定协议|战斗协议|ISERA OUTPUT CONTRACT)\]|@(?:roll|init)\(|<(?:检定结算|战斗结算|enemy_data)>|战况总览/.test(txt)) {
                hasRuleOrTable = true;
              }
            }
            if (!hasRuleOrTable) {
              try {
                const vars = typeof root.getAllVariables === 'function' ? root.getAllVariables() : null;
                if (vars && vars.stat_data && vars.stat_data.$flags && vars.stat_data.$flags.战斗快照 && vars.stat_data.$flags.战斗快照.active) {
                  hasRuleOrTable = true;
                }
              } catch (_ve) {}
            }
            if (!hasUser || !hasRuleOrTable) return;

            const mk = (cnt, sides) => Array.from({ length: cnt }, () => Math.floor(Math.random() * sides) + 1);
            const pool = {
              chatId: currentChat(),
              floor: root.getLastMessageId?.() ?? 0,
              d20: mk(24, 20),
              d12: mk(6, 12),
              d10: mk(6, 10),
              d8: mk(8, 8),
              d6: mk(10, 6),
              d4: mk(6, 4),
              cursors: { d20: 0, d12: 0, d10: 0, d8: 0, d6: 0, d4: 0 },
              consumed: false
            };
            const fmt = (arr) => arr.map((v, i) => '#' + (i + 1) + '=' + v).join(', ');
            // 尾部为玩家输入或 assistant 预填时保留其末位，只有一条用户消息也先插入规则。
            const insertIdx = chat.length - 1;
            chat.splice(insertIdx, 0, {
              role: 'system',
              content: [
                '【回合骰值表·后台真随机骰池】',
                '以下为本轮后台预掷的真随机骰池（仅本次有效，历史表作废）。你在写每一段正文与 <战斗结算>/<检定结算> 前，必须先按顺位预读骰值心算结果：',
                '1. 顺位对齐：@init 与 @roll 依次消耗 d20（#1, #2...）；@dmg/@heal/@war 依次消耗对应面数骰（如 1d8 消耗 d8 #1）。',
                '2. @roll 自然1必为大失败，不受加值影响；自然20必为大成功。其余按 d20 + 属性修正 + 位阶加成 + 加值 ≥ DC 判定。失败时正文和效果必须体现失败，不输出 @dmg。只计算实际结算宏，禁止跟随历史结果、另掷或先写相反结局。',
                '3. 击破即停（禁止死后出手）：若前一段攻击的预读伤害已使目标当前 HP <= 0（已击破），本轮后续段落严禁再安排该单位出手、写攻击正文/台词或输出攻击 <战斗结算>，必须直接跳过进入下一存活角色回合！',
                'd20: ' + fmt(pool.d20),
                '自然骰提示（仅 @roll）：' + pool.d20.map((v, i) => v === 1 || v === 20 ? '#' + (i + 1) + (v === 1 ? '大失败' : '大成功') : '').filter(Boolean).join('、'),
                'd12: ' + fmt(pool.d12),
                'd10: ' + fmt(pool.d10),
                'd8:  ' + fmt(pool.d8),
                'd6:  ' + fmt(pool.d6),
                'd4:  ' + fmt(pool.d4)
              ].join('\n')
            });
            pendingPool = pool;
          } catch (error) { console.warn('[叙事减负] 回合骰值注入失败', error); }
        });
      }
    } catch (_ce) {}

    // 通道 2：酒馆消息接收 / 生成结束兜底（防本楼无 MVU 更新或延迟导致残留 @dmg/@hp 源码）
    try {
      const ev = root.tavern_events || {};
      const fallbackEvents = [ev.MESSAGE_RECEIVED, ev.GENERATION_ENDED].filter(Boolean);
      for (const evName of fallbackEvents) {
        root.eventOn(evName, function () {
          setTimeout(function () {
            processLatestMessage(null, true);
          }, 160);
        });
      }
    } catch (_te) {}
  }

  // ============================================================================
  // 正文美化持久化补丁 (v4.0 · 宿主 DOM 跨楼层实时同步 + localStorage 永久记忆)
  // ============================================================================
  (function initParchmentPersistence() {
    try {
      const hostWin = (typeof window !== 'undefined' && window.parent && window.parent !== window && window.parent.document)
        ? window.parent
        : (typeof window !== 'undefined' ? window : null);
      if (!hostWin || !hostWin.document) return;
      if (hostWin.__ISERIA_PARCHMENT_PERSIST_V4__) return;
      hostWin.__ISERIA_PARCHMENT_PERSIST_V4__ = true;

      const doc = hostWin.document;
      const LS_THEME = 'pt_theme';
      const LS_FONT = 'pt_font';

      function readPref(key, fallback) {
        try { return hostWin.localStorage.getItem(key) || fallback; } catch (_) { return fallback; }
      }
      function writePref(key, val) {
        try { hostWin.localStorage.setItem(key, val); } catch (_) {}
      }

      function applyToNode(el, theme, font) {
        if (!el || el.nodeType !== 1) return;
        if (theme) {
          if (el.getAttribute('data-pt-theme') !== theme) el.setAttribute('data-pt-theme', theme);
          const r = el.querySelector('input[name="pt-theme"][value="' + theme + '"]');
          if (r && !r.checked) r.checked = true;
        }
        if (font) {
          if (el.getAttribute('data-pt-font') !== font) el.setAttribute('data-pt-font', font);
          const f = el.querySelector('input[name="pt-font"][value="' + font + '"]');
          if (f && !f.checked) f.checked = true;
        }
      }

      function syncAll(themeOverride, fontOverride) {
        const theme = themeOverride || readPref(LS_THEME, '');
        const font = fontOverride || readPref(LS_FONT, '');
        if (!theme && !font) return;
        const nodes = doc.querySelectorAll('[data-parchment]');
        for (let i = 0; i < nodes.length; i++) applyToNode(nodes[i], theme, font);
      }

      // 1. 监听任意楼层右上角 ⚙ 面板的主题 / 字号切换 → 持久化并即时同步全楼层
      doc.addEventListener('change', function (e) {
        const t = e && e.target;
        if (!t || t.tagName !== 'INPUT') return;
        if (!t.closest || !t.closest('[data-parchment]')) return;
        if (t.name === 'pt-theme' && t.value) {
          writePref(LS_THEME, t.value);
          syncAll(t.value, null);
        } else if (t.name === 'pt-font' && t.value) {
          writePref(LS_FONT, t.value);
          syncAll(null, t.value);
        }
      }, true);

      // 2. 监听 #chat DOM 新增消息（新回复、滑动切换、刷新重载）自动回放持久化偏好
      let _syncTimer = null;
      function scheduleSync() {
        if (_syncTimer) clearTimeout(_syncTimer);
        _syncTimer = setTimeout(function () {
          _syncTimer = null;
          syncAll();
        }, 220);
      }
      const chatRoot = doc.getElementById('chat') || doc.body;
      if (chatRoot && typeof hostWin.MutationObserver === 'function') {
        const mo = new hostWin.MutationObserver(function (muts) {
          for (let i = 0; i < muts.length; i++) {
            if (muts[i].addedNodes && muts[i].addedNodes.length) {
              scheduleSync();
              break;
            }
          }
        });
        mo.observe(chatRoot, { childList: true, subtree: true });
      }

      // 3. 挂钩酒馆渲染事件兜底 + 首次启动立即同步
      try {
        const ev = root.tavern_events || {};
        [ev.CHAT_CHANGED, ev.CHARACTER_MESSAGE_RENDERED, ev.USER_MESSAGE_RENDERED, ev.MESSAGE_UPDATED, ev.MESSAGE_SWIPED]
          .filter(Boolean)
          .forEach(function (evName) {
            if (typeof root.eventOn === 'function') {
              root.eventOn(evName, function () { setTimeout(syncAll, 80); });
            }
          });
      } catch (_evErr) {}

      syncAll();
      setTimeout(syncAll, 350);
    } catch (pe) {
      console.warn('[正文美化持久化补丁 v4.0]', pe);
    }
  })();

  // ============================================================================
  // 时空印记（时空存档·读档全局常驻补丁 v2.4）
  // 直接挂载至宿主 document，不依赖状态栏 iframe 是否展开，开局/任意楼层点击即时生效
  // ============================================================================
  (function initSaveSlotPatch() {
    try {
      const hostWin = (typeof window !== 'undefined' && window.parent && window.parent !== window && window.parent.document)
        ? window.parent
        : (typeof window !== 'undefined' ? window : null);
      if (!hostWin || !hostWin.document) return;
      const doc = hostWin.document;
      if (doc.__ISERIA_SAVE_PATCH_V24__) return;
      doc.__ISERIA_SAVE_PATCH_V24__ = true;

      // 优先使用 JS-Slash-Runner 脚本沙盒注入的全局 API，回退 hostWin.TavernHelper
      function api() {
        const th = hostWin.TavernHelper || (hostWin.top && hostWin.top.TavernHelper) || (root && root.TavernHelper) || {};
        return {
          getVars: (typeof root.getVariables === 'function' ? root.getVariables : th.getVariables),
          setVars: (typeof root.insertOrAssignVariables === 'function' ? root.insertOrAssignVariables : th.insertOrAssignVariables),
          getMsgs: (typeof root.getChatMessages === 'function' ? root.getChatMessages : th.getChatMessages),
          delMsgs: (typeof root.deleteChatMessages === 'function' ? root.deleteChatMessages : th.deleteChatMessages),
          getLastId: (typeof root.getLastMessageId === 'function' ? root.getLastMessageId : th.getLastMessageId),
          toast: (typeof root.toastr !== 'undefined' ? root.toastr : (hostWin.toastr || th.toastr || null)),
        };
      }

      function floorOf(el) {
        let cur = el, guard = 0;
        while (cur && cur !== doc.body && guard++ < 200) {
          const m = cur.getAttribute && (cur.getAttribute('mesid') || cur.getAttribute('message_id') || cur.getAttribute('mes'));
          if (m !== null && m !== undefined && m !== '') {
            const n = parseInt(m, 10);
            if (!isNaN(n)) return n;
          }
          cur = cur.parentNode;
        }
        return null;
      }

      async function getSlots() {
        try {
          const a = api();
          if (!a.getVars) return {};
          const v = await Promise.resolve(a.getVars({ type: 'chat' }));
          return (v && v.isuria_save_slots && typeof v.isuria_save_slots === 'object') ? v.isuria_save_slots : {};
        } catch (_) { return {}; }
      }

      async function setSlots(slots) {
        try {
          const a = api();
          if (!a.setVars) return false;
          await Promise.resolve(a.setVars({ isuria_save_slots: slots }, { type: 'chat' }));
          return true;
        } catch (_) { return false; }
      }

      function dateOfFloor(floor) {
        try {
          const a = api();
          if (!a.getMsgs) return '';
          const ctx = a.getMsgs(floor);
          const arr = Array.isArray(ctx) ? ctx : (ctx && typeof ctx === 'object' ? Object.values(ctx) : []);
          const mes = arr.length ? String((arr[0] && (arr[0].message ?? arr[0].mes)) || '') : String((ctx && ctx.message) || '');
          const m = mes.match(/圣光历\d+年(?:\s*\d+月)?(?:\s*\d+日)?/);
          return m ? m[0] : '';
        } catch (_) { return ''; }
      }

      async function refreshAllSaveBars() {
        const boxes = doc.querySelectorAll('[data-iz-savebar]');
        if (!boxes.length) return;
        const slots = await getSlots();
        for (let i = 0; i < boxes.length; i++) {
          const box = boxes[i];
          const spans = box.querySelectorAll('[data-iz-info]');
          for (let s = 0; s < spans.length; s++) {
            const parts = [];
            for (let k = 1; k <= 3; k++) {
              const sl = slots[k];
              parts.push('存' + k + ':' + (sl ? ('楼' + sl.floor + (sl.date ? '·' + sl.date : '')) : '空'));
            }
            spans[s].textContent = parts.join('　');
          }
          for (let k = 1; k <= 3; k++) {
            const sl = slots[k];
            const grp = box.querySelector('[data-iz-slot="' + k + '"]');
            if (grp) grp.classList.toggle('has-save', !!sl);
            const metaEl = box.querySelector('[data-iz-slot-meta="' + k + '"]');
            if (metaEl) {
              if (sl) {
                const shortDate = String(sl.date || '').replace(/^圣光历\d+年/, '');
                metaEl.textContent = '楼' + sl.floor + (shortDate ? '·' + shortDate : '');
              } else {
                metaEl.textContent = '未刻录';
              }
            }
          }
          const btns = box.querySelectorAll('[data-iz-load]');
          for (let b = 0; b < btns.length; b++) {
            const sl2 = slots[btns[b].getAttribute('data-iz-load')];
            btns[b].style.opacity = sl2 ? '1' : '.42';
          }
        }
      }

      doc.addEventListener('click', async function (ev) {
        let t = ev.target;
        while (t && t !== doc.body && !(t.getAttribute && (t.getAttribute('data-iz-save') || t.getAttribute('data-iz-load')))) {
          t = t.parentNode;
        }
        if (!t || t === doc.body) return;
        ev.preventDefault();
        ev.stopPropagation();

        const a = api();
        const bar = t.closest ? t.closest('[data-iz-savebar]') : null;
        const floor = floorOf(bar || t);
        if (floor === null) {
          if (a.toast) a.toast.warning('未能定位当前楼层号', '时空印记');
          return;
        }

        const sv = t.getAttribute('data-iz-save');
        if (sv) {
          const slots = await getSlots();
          slots[sv] = { floor: floor, date: dateOfFloor(floor), snippet: '' };
          const ok = await setSlots(slots);
          if (ok) {
            if (a.toast) a.toast.success('已刻录时空印记：第 ' + floor + ' 楼', '时空印记');
            await refreshAllSaveBars();
          } else {
            if (a.toast) a.toast.error('存档写入失败（变量接口不可用）', '时空印记');
          }
          return;
        }

        const ld = t.getAttribute('data-iz-load');
        if (ld) {
          const slots = await getSlots();
          const sl = slots && slots[ld];
          if (!sl || sl.floor === undefined) {
            if (a.toast) a.toast.info('该印记槽位为空，请先点击「存' + ld + '」', '时空印记');
            return;
          }
          let latest = a.getLastId ? a.getLastId() : null;
          if (latest === null && a.getMsgs) {
            try {
              const lastArr = a.getMsgs(-1);
              if (lastArr && lastArr[0] && lastArr[0].message_id != null) latest = Number(lastArr[0].message_id);
            } catch (_) {}
          }
          if (latest === null || latest <= sl.floor) {
            if (a.toast) a.toast.info('当前已在第 ' + sl.floor + ' 楼或更早，无需回溯', '时空印记');
            return;
          }
          const msg = '读档将回溯至 第 ' + sl.floor + ' 楼' + (sl.date ? '（' + sl.date + '）' : '') + '，其后的 ' + (latest - sl.floor) + ' 楼剧情将被删除。确定回溯吗？';
          if (!hostWin.confirm(msg)) return;
          if (!a.delMsgs) {
            if (a.toast) a.toast.error('当前客户端未开放 deleteChatMessages 接口', '时空印记');
            return;
          }
          try {
            const ids = [];
            for (let f2 = sl.floor + 1; f2 <= latest; f2++) ids.push(f2);
            await Promise.resolve(a.delMsgs(ids));
            if (a.toast) a.toast.success('时空已回溯至 第 ' + sl.floor + ' 楼', '时空印记');
          } catch (e2) {
            if (a.toast) a.toast.error('读档失败: ' + (e2 && e2.message || e2), '时空印记');
          }
        }
      }, true);

      try {
        const st = doc.createElement('style');
        st.textContent = '[data-iz-savebar],[data-iz-savebar] *{pointer-events:auto !important;}[data-iz-savebar] [data-iz-save],[data-iz-savebar] [data-iz-load]{cursor:pointer !important;}';
        (doc.head || doc.documentElement).appendChild(st);
      } catch (_) {}

      const chatRoot = doc.getElementById('chat') || doc.body;
      if (chatRoot && typeof hostWin.MutationObserver === 'function') {
        let _sTimer = null;
        const mo2 = new hostWin.MutationObserver(function () {
          if (_sTimer) clearTimeout(_sTimer);
          _sTimer = setTimeout(function () { _sTimer = null; refreshAllSaveBars(); }, 250);
        });
        mo2.observe(chatRoot, { childList: true, subtree: true });
      }
      refreshAllSaveBars();
      setTimeout(refreshAllSaveBars, 600);
    } catch (se) {
      console.warn('[时空印记补丁 v2.4]', se);
    }
  })();
})(typeof globalThis !== 'undefined' ? globalThis : window);
