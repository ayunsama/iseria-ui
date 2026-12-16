/* ============================================================
   SillyTavern Web — <vars> JSON 深合并
   对照 tavernlike@3.0.0 templates/react/sillytavern/vars-merger.ts
   ============================================================ */
(function (ST) {
  "use strict";

  /** 解析 <vars> 块内的 JSON（失败则返回空补丁） */
  ST.parseVarsBlock = function (raw) {
    var trimmed = String(raw == null ? "" : raw).trim();
    if (!trimmed) return { merge: {} };
    try {
      var parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return { merge: parsed };
      return { merge: {} };
    } catch (e) {
      return { merge: {} };
    }
  };

  function deepMerge(target, source) {
    var out = Object.assign({}, target || {});
    Object.keys(source || {}).forEach(function (key) {
      var sv = source[key];
      var tv = out[key];
      if (Array.isArray(sv)) out[key] = sv.slice();
      else if (sv && typeof sv === "object" && tv && typeof tv === "object" && !Array.isArray(tv)) out[key] = deepMerge(tv, sv);
      else out[key] = sv;
    });
    return out;
  }
  ST.deepMerge = deepMerge;

  ST.applyVarsPatch = function (existing, patch) {
    return deepMerge(existing || {}, (patch && patch.merge) || {});
  };
})(window.ST);
