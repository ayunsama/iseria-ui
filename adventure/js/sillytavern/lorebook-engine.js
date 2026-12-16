/* ============================================================
   SillyTavern Web — 世界书匹配引擎
   对照 tavernlike@3.0.0 templates/react/sillytavern/lorebook-engine.ts
   ============================================================ */
(function (ST) {
  "use strict";

  function LorebookEngine(lorebook) { this.lorebook = lorebook; }

  LorebookEngine.prototype.scan = function (text, additionalContext) {
    var self = this;
    var cs = this.lorebook.caseSensitive;
    var normText = cs ? text : String(text || "").toLowerCase();
    var normCtx = additionalContext ? (cs ? additionalContext : String(additionalContext).toLowerCase()) : normText;
    var matched = [];

    (this.lorebook.entries || []).forEach(function (entry) {
      if (entry.disable) return; // 世界书条目被禁用（ST 语义）
      if (entry.constant) {
        matched.push({ entry: entry, score: -9999, matchedKeywords: ["constant"] });
        return;
      }
      if (Math.random() * 100 >= (entry.probability == null ? 100 : entry.probability)) return;
      if (self._checkEntryMatch(entry, normText, normCtx)) {
        matched.push({
          entry: entry,
          score: entry.order == null ? 100 : entry.order,
          matchedKeywords: (entry.keys || []).filter(function (k) { return self._contains(normText, self._norm(k)); })
        });
      }
    });
    return matched.sort(function (a, b) { return a.score - b.score; });
  };

  LorebookEngine.prototype.recursiveScan = function (initialText, maxDepth, additionalContext) {
    if (maxDepth == null) maxDepth = 3;
    if (!this.lorebook.recursiveScanning || maxDepth <= 0) return this.scan(initialText, additionalContext);
    var seen = {};
    var all = [];
    var currentText = initialText;
    var depth = 0;
    while (depth < maxDepth) {
      var newMatches = this.scan(currentText, additionalContext);
      var hasNew = false;
      for (var i = 0; i < newMatches.length; i++) {
        var m = newMatches[i];
        if (!seen[m.entry.id]) { seen[m.entry.id] = 1; all.push(m); currentText += " " + m.entry.content; hasNew = true; }
      }
      if (!hasNew) break;
      depth++;
    }
    return all.sort(function (a, b) { return a.score - b.score; });
  };

  LorebookEngine.prototype._checkEntryMatch = function (entry, text, context) {
    var self = this;
    var keys = entry.keys || [];
    var secondary = entry.secondaryKeys || [];
    if (!keys.length) return false;

    var primary = keys.map(function (k) { return self._contains(text, self._norm(k)); });
    var allPrimary = primary.every(Boolean);
    var anyPrimary = primary.some(Boolean);
    var logic = entry.selectiveLogic || "and_any";

    var primaryOk;
    switch (logic) {
      case "not_all": primaryOk = !allPrimary; break;
      case "not_any": primaryOk = !anyPrimary; break;
      case "and_all":
      case "and_any":
      default: primaryOk = anyPrimary;
    }
    if (!primaryOk) return false;
    if (!entry.selective || !secondary.length) return primaryOk;

    var sec = secondary.map(function (k) { return self._contains(context, self._norm(k)); });
    var allSec = sec.every(Boolean);
    var anySec = sec.some(Boolean);
    switch (logic) {
      case "and_all":
      case "not_all": return allSec;
      case "and_any":
      case "not_any":
      default: return anySec;
    }
  };

  LorebookEngine.prototype._norm = function (k) { return this.lorebook.caseSensitive ? k : String(k).toLowerCase(); };

  LorebookEngine.prototype._contains = function (text, keyword) {
    if (this.lorebook.matchWholeWords) {
      var re = new RegExp("\\b" + keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      return re.test(text);
    }
    return String(text || "").indexOf(keyword) >= 0;
  };

  ST.LorebookEngine = LorebookEngine;
  ST.createLorebookEngine = function (lb) { return new LorebookEngine(lb); };
})(window.ST);
