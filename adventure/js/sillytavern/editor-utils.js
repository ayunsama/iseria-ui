/* ============================================================
   SillyTavern Web — 编辑器纯函数
   对照 tavernlike@3.0.0 templates/react/sillytavern/editor-utils.ts
   无副作用，供世界书/预设编辑器使用。
   ============================================================ */
(function (ST) {
  "use strict";

  ST.clampNumber = function (v, min, max, fallback) {
    var n = Number(v);
    if (Number.isNaN(n)) return fallback == null ? min : fallback;
    return Math.min(max, Math.max(min, n));
  };

  ST.createDefaultEntry = function (overrides) {
    return Object.assign({
      id: ST.uuid(),
      keys: [],
      secondaryKeys: [],
      content: "",
      comment: "",
      disable: false,
      order: 100,
      position: "after_char",
      depth: 4,
      role: 0,
      selective: false,
      selectiveLogic: "and_any",
      constant: false,
      probability: 100,
      useProbability: false,
      addMemo: false,
      sticky: 0, cooldown: 0, delay: 0, weight: 100, scanDepth: 0,
      caseSensitive: false, matchWholeWords: false,
      excludeRecursion: false, preventRecursion: false, useGroupScoring: false,
      group: "", decorators: [],
      characterFilter: { isExclude: false, names: [], tags: [] }
    }, overrides || {});
  };

  /** 兼容 SillyTavern 导出条目：补齐缺省字段 */
  ST.applyEntryDefaults = function (entry) {
    return ST.createDefaultEntry(entry);
  };

  ST.createDefaultLorebook = function (name) {
    return {
      id: ST.uuid(),
      name: name || "新建世界书",
      description: "",
      entries: [],
      recursiveScanning: false,
      caseSensitive: false,
      matchWholeWords: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  };

  ST.updateEntry = function (lorebook, entryId, patch) {
    return Object.assign({}, lorebook, {
      entries: lorebook.entries.map(function (e) { return e.id === entryId ? Object.assign({}, e, patch) : e; }),
      updatedAt: Date.now()
    });
  };

  ST.removeEntry = function (lorebook, entryId) {
    return Object.assign({}, lorebook, {
      entries: lorebook.entries.filter(function (e) { return e.id !== entryId; }),
      updatedAt: Date.now()
    });
  };

  /** prompt_order 数组的上下移动 */
  ST.movePromptItem = function (order, index, delta) {
    var next = order.slice();
    var target = index + delta;
    if (target < 0 || target >= next.length) return next;
    var tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    return next;
  };
})(window.ST);
