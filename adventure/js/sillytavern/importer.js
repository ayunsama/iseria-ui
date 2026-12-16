/* ============================================================
   SillyTavern Web — 世界书 / 预设 导入导出适配
   对照 tavernlike@3.0.0 templates/react/sillytavern/importer.ts
   ============================================================ */
(function (ST) {
  "use strict";

  var POSITION_MAP = { 0: "before_char", 1: "after_char", 2: "before_example", 3: "after_example", 4: "at_depth", 5: "example_msg_top", 6: "example_msg_bottom", 7: "outlet" };
  var REV_POSITION = { before_char: 0, after_char: 1, before_example: 2, after_example: 3, at_depth: 4, example_msg_top: 5, example_msg_bottom: 6, outlet: 7 };
  var LOGIC_MAP = { 0: "and_any", 1: "not_all", 2: "not_any", 3: "and_all" };
  var REV_LOGIC = { and_any: 0, not_all: 1, not_any: 2, and_all: 3 };

  ST.importLorebook = function (data) {
    var raw = Object.keys(data.entries || {}).map(function (k) { return data.entries[k]; });
    var entries = raw
      .filter(function (e) { return !e.excluded; })
      .map(function (e) {
        return {
          id: ST.uuid(),
          disable: !!e.disable,
          keys: e.key || [],
          secondaryKeys: e.keysecondary || [],
          content: e.content || "",
          comment: e.comment,
          order: e.order == null ? 100 : e.order,
          position: POSITION_MAP[e.position == null ? 1 : e.position] || "after_char",
          depth: e.depth,
          role: e.role,
          selective: e.selective || false,
          selectiveLogic: LOGIC_MAP[e.selectiveLogic == null ? 1 : e.selectiveLogic] || "not_all",
          constant: e.constant || false,
          probability: e.useProbability ? (e.probability == null ? 100 : e.probability) : 100,
          useProbability: e.useProbability || false,
          addMemo: e.addMemo || false,
          sticky: e.sticky, cooldown: e.cooldown, delay: e.delay, weight: e.weight,
          scanDepth: e.scanDepth, caseSensitive: e.caseSensitive, matchWholeWords: e.matchWholeWords,
          excludeRecursion: e.excludeRecursion, preventRecursion: e.preventRecursion,
          useGroupScoring: e.useGroupScoring, group: e.group, decorators: e.decorators,
          characterFilter: e.characterFilter
        };
      });
    return {
      name: data.name || "导入的世界书",
      description: data.description,
      entries: entries,
      recursiveScanning: !!(data.settings && data.settings.recursive_scanning),
      caseSensitive: !!(data.settings && data.settings.case_sensitive),
      matchWholeWords: !!(data.settings && data.settings.match_whole_words)
    };
  };

  ST.exportLorebook = function (lb) {
    var entries = {};
    lb.entries.forEach(function (e, i) {
      entries[String(i)] = {
        uid: i, key: e.keys, keysecondary: e.secondaryKeys || [],
        comment: e.comment || e.content.slice(0, 50), content: e.content,
        constant: !!e.constant, selective: !!e.selective,
        selectiveLogic: REV_LOGIC[e.selectiveLogic] == null ? 1 : REV_LOGIC[e.selectiveLogic],
        addMemo: !!e.addMemo, order: e.order, position: REV_POSITION[e.position], role: e.role || 0,
        disable: !!e.disable, probability: e.probability, depth: e.depth == null ? 4 : e.depth,
        group: e.group || "", useProbability: e.useProbability == null ? (e.probability < 100) : e.useProbability,
        excluded: false, sticky: e.sticky || 0, cooldown: e.cooldown || 0, delay: e.delay || 0,
        weight: e.weight == null ? 100 : e.weight, scanDepth: e.scanDepth || 0,
        caseSensitive: !!e.caseSensitive, matchWholeWords: !!e.matchWholeWords,
        excludeRecursion: !!e.excludeRecursion, preventRecursion: !!e.preventRecursion,
        useGroupScoring: !!e.useGroupScoring,
        matchPersonaDescription: !!e.matchPersonaDescription, matchCharacterDescription: !!e.matchCharacterDescription,
        matchCharacterPersonality: !!e.matchCharacterPersonality, matchCharacterDepthPrompt: !!e.matchCharacterDepthPrompt,
        matchScenario: !!e.matchScenario, matchCreatorNotes: !!e.matchCreatorNotes,
        decorators: e.decorators || [], characterFilter: e.characterFilter || { isExclude: false, names: [], tags: [] }
      };
    });
    return {
      name: lb.name, description: lb.description, entries: entries,
      settings: { recursive_scanning: lb.recursiveScanning, case_sensitive: lb.caseSensitive, match_whole_words: lb.matchWholeWords }
    };
  };

  ST.importPreset = function (data) {
    return { name: data.preset || data.name || "导入的预设", description: data.description, settings: data };
  };
  ST.exportPreset = function (preset) {
    return Object.assign({}, preset.settings, { name: preset.name, description: preset.description });
  };

  ST.importMultipleLorebooks = function (inputs) {
    var successes = [], failures = [];
    inputs.forEach(function (input) {
      try {
        if (!input.json || typeof input.json !== "object" || Array.isArray(input.json)) throw new Error("Invalid lorebook JSON");
        successes.push({ fileName: input.fileName, lorebook: ST.importLorebook(input.json) });
      } catch (e) {
        failures.push({ fileName: input.fileName, error: String(e.message || e) });
      }
    });
    return { successes: successes, failures: failures };
  };

  ST.renameLorebook = function (lb, newName) { return Object.assign({}, lb, { name: newName, updatedAt: Date.now() }); };

  ST.exportToJson = function (data, filename) {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  ST.importJsonFile = function () {
    return new Promise(function (resolve) {
      var input = document.createElement("input");
      input.type = "file"; input.accept = ".json,application/json";
      input.onchange = async function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return resolve(null);
        try { resolve(JSON.parse(await file.text())); } catch (err) { resolve(null); }
      };
      input.click();
    });
  };
})(window.ST);
