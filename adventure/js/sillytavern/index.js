/* ============================================================
   SillyTavern Web — 模块入口聚合
   对照 tavernlike@3.0.0 templates/react/sillytavern/index.ts
   所有模块挂载在 window.ST 下：
     ST.<类型常量 / 解析 / 世界书 / 组装 / API / 存储 / 导入导出 / 编辑器工具>
   ============================================================ */
(function (ST) {
  "use strict";
  // types.js / vars-merger.js / stream-parser.js / variables.js /
  // lorebook-engine.js / prompt-assembler.js / api-router.js /
  // api-tools.js / database.js / importer.js / editor-utils.js
  // 均已在 window.ST 上注册；store.js 提供整合状态层。
  ST.ready = true;
})(window.ST);
