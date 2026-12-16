/* ============================================================
   SillyTavern Web — API 工具（模型发现 / 连通性测试）
   对照 tavernlike@3.0.0 templates/react/sillytavern/api-tools.ts
   ============================================================ */
(function (ST) {
  "use strict";

  var COMMON = [
    { match: "deepseek", models: ["deepseek-chat", "deepseek-reasoner"] },
    { match: "moonshot", models: ["moonshot-v1-8k", "moonshot-v1-32k", "moonshot-v1-128k"] },
    { match: "kimi", models: ["moonshot-v1-8k", "moonshot-v1-32k", "moonshot-v1-128k"] },
    { match: "dashscope", models: ["qwen-turbo", "qwen-plus", "qwen-max"] },
    { match: "qwen", models: ["qwen-turbo", "qwen-plus", "qwen-max"] },
    { match: "openai", models: ["gpt-3.5-turbo", "gpt-4", "gpt-4-turbo", "gpt-4o", "gpt-4o-mini"] },
    { match: "anthropic", models: ["claude-3-5-sonnet-latest", "claude-3-opus-latest"] },
    { match: "gemini", models: ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.0-flash"] },
    { match: "localhost", models: ["local-model"] },
    { match: "1234", models: ["local-model"] }
  ];
  var FALLBACK = ["deepseek-chat", "gpt-4o-mini", "qwen-plus", "moonshot-v1-8k"];

  /* 常见 OpenAI 兼容端点 —— 仅用于界面上的「快捷填入」，不是默认值：
     用户可在输入框里改成任意地址（自建中转、局域网、任意厂商兼容端点皆可）。 */
  ST.API_HOSTS = [
    { name: "DeepSeek", url: "https://api.deepseek.com/v1" },
    { name: "OpenAI", url: "https://api.openai.com/v1" },
    { name: "硅基流动", url: "https://api.siliconflow.cn/v1" },
    { name: "通义千问", url: "https://dashscope.aliyuncs.com/compatible-mode/v1" },
    { name: "智谱 GLM", url: "https://open.bigmodel.cn/api/paas/v4" },
    { name: "月之暗面", url: "https://api.moonshot.cn/v1" },
    { name: "本地 Ollama", url: "http://127.0.0.1:11434/v1" },
    { name: "本地 LM Studio", url: "http://127.0.0.1:1234/v1" }
  ];

  ST.getFallbackModels = function (baseUrl) {
    var url = String(baseUrl || "").toLowerCase();
    for (var i = 0; i < COMMON.length; i++) if (url.indexOf(COMMON[i].match) >= 0) return COMMON[i].models;
    return FALLBACK;
  };

  function normalize(url) { return String(url || "").trim().replace(/\/$/, ""); }

  async function tryFetchModels(baseUrl, headers) {
    var res = await fetch(baseUrl + "/models", { headers: Object.assign({ Accept: "application/json" }, headers) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    var data = await res.json();
    return ((data.data || []).map(function (m) { return m.id; }).filter(Boolean)).sort();
  }

  ST.fetchModels = async function (target) {
    var baseUrl = normalize(target.baseUrl);
    if (!baseUrl) return { models: [], source: "fallback", error: "请填写 API 基础 URL" };
    var key = (target.apiKey || "").trim();
    var lastError = null;
    try {
      var m1 = await tryFetchModels(baseUrl, key ? { Authorization: "Bearer " + key } : {});
      if (m1.length) return { models: m1, source: "remote" };
    } catch (e) { lastError = e; }
    try {
      var m2 = await tryFetchModels(baseUrl, key ? { "api-key": key } : {});
      if (m2.length) return { models: m2, source: "remote" };
    } catch (e2) { lastError = e2; }
    return { models: ST.getFallbackModels(baseUrl), source: "fallback", error: (lastError && lastError.message) || "unknown" };
  };

  ST.testConnection = async function (target) {
    var baseUrl = normalize(target.baseUrl);
    var key = (target.apiKey || "").trim();
    var model = (target.model || "").trim() || "gpt-3.5-turbo";
    if (!baseUrl || !key) return { ok: false, error: "请填写 URL 和 Key" };
    try {
      var res = await fetch(baseUrl + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: "Bearer " + key },
        body: JSON.stringify({ model: model, messages: [{ role: "user", content: "ping" }], max_tokens: 5 })
      });
      if (!res.ok) {
        var text = "";
        try { text = await res.text(); } catch (e) {}
        return { ok: false, status: res.status, errorBody: text.slice(0, 200) };
      }
      return { ok: true, status: res.status };
    } catch (e) {
      return { ok: false, error: (e && e.message) || String(e) };
    }
  };
})(window.ST);
