/* ============================================================
   SillyTavern Web — 主/次 API 路由 + SSE 流式读取
   对照 tavernlike@3.0.0 api-router.ts / useApiRouter.ts
   ============================================================ */
(function (ST) {
  "use strict";

  ST.createApiRouter = function (settings, deps) {
    deps = deps || {};
    var fetchImpl = deps.fetch || window.fetch.bind(window);
    var useSecondary = !!(settings.secondary && settings.secondary.enabled);

    function targetFor(task) {
      if (!useSecondary) return "primary";
      return task === "story" ? "primary" : "secondary";
    }
    function endpointFor(target) {
      if (target === "secondary" && settings.secondary) {
        return { baseUrl: settings.secondary.baseUrl, apiKey: settings.secondary.apiKey, model: settings.secondary.model };
      }
      return { baseUrl: settings.baseUrl, apiKey: settings.apiKey, model: settings.model };
    }
    async function callOnce(target, body, signal) {
      var ep = endpointFor(target);
      var ctrl = new AbortController();
      function cancel() { ctrl.abort(); }
      if (signal) {
        if (signal.aborted) cancel();
        else signal.addEventListener("abort", cancel, { once: true });
      }
      var timer = setTimeout(function () { ctrl.abort(); }, settings.timeout || 60000);
      try {
        return await fetchImpl(String(ep.baseUrl || "").replace(/\/$/, "") + "/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + (ep.apiKey || "") },
          body: JSON.stringify(Object.assign({}, body, { model: ep.model })),
          signal: ctrl.signal
        });
      } finally {
        clearTimeout(timer);
        if (signal) signal.removeEventListener("abort", cancel);
      }
    }
    async function call(task, payload, signal) {
      var target = targetFor(task);
      if (target === "secondary") {
        try {
          var res = await callOnce("secondary", payload, signal);
          if (!res.ok) throw new Error("secondary HTTP " + res.status);
          return { targetUsed: "secondary", response: res };
        } catch (e) {
          if (signal && signal.aborted) throw e;
          var r2 = await callOnce("primary", payload, signal);
          return { targetUsed: "primary", response: r2 };
        }
      }
      var r = await callOnce("primary", payload, signal);
      return { targetUsed: "primary", response: r };
    }
    return { targetFor: targetFor, call: call, timeout: settings.timeout || 60000 };
  };

  /** SSE 流式：逐 delta 回调 onChunk */
  ST.sendStream = async function (router, args) {
    var task = args.task, messages = args.messages, onChunk = args.onChunk, onTarget = args.onTarget, signal = args.signal;
    /* 采样参数（temperature / top_p / presence_penalty / max_tokens）由「叙事偏好」给出，
       卡里是 1.01 / 0.5 / 60000，网页默认按端点能接受的值发。 */
    var payload = Object.assign({}, args.sampling || {}, { messages: messages, stream: true });
    var callRes = await router.call(task, payload, signal);
    if (onTarget) onTarget(callRes.targetUsed);
    var response = callRes.response;
    if (!response.ok) {
      var errText = "";
      try { errText = (await response.text()).slice(0, 300); } catch (e) { /* ignore */ }
      throw new Error("HTTP " + response.status + (errText ? " · " + errText : ""));
    }
    var full = "";
    function accept(json) {
      if (json.error) throw new Error(json.error.message || "接口返回错误");
      var choice = (json.choices || [])[0] || {};
      var delta = (choice.delta || choice.message || {}).content || choice.text;
      if (typeof delta === "string" && delta) { full += delta; onChunk(delta); }
    }
    if (!response.body) {
      accept(await response.json());
      return { full: full };
    }
    var reader = response.body.getReader();
    var decoder = new TextDecoder();
    var buf = "", jsonBody = "", timedOut = false;
    var isJson = /application\/(?:[\w.+-]+\+)?json\b/i.test(response.headers && response.headers.get("content-type") || "");
    function cancel() { reader.cancel().catch(function () {}); }
    function consume(line) {
      var str = line.trim();
      if (!str || str[0] === ":") return false;
      if (str[0] === "{" || isJson) { isJson = true; jsonBody += line + "\n"; return false; }
      if (!/^data:/.test(str)) return false;
      var data = str.slice(5).trim();
      if (data === "[DONE]") return true;
      if (data) accept(JSON.parse(data));
      return false;
    }
    if (signal) signal.addEventListener("abort", cancel, { once: true });
    try {
      for (;;) {
        if (signal && signal.aborted) throw new Error("已停止");
        var timer = setTimeout(function () { timedOut = true; cancel(); }, router.timeout || 60000);
        var step;
        try { step = await reader.read(); } finally { clearTimeout(timer); }
        if (timedOut) throw new Error("等待接口数据超时");
        if (signal && signal.aborted) throw new Error("已停止");
        buf += step.done ? decoder.decode() : decoder.decode(step.value, {stream:true});
        var lines = buf.split(/\r\n|\n|\r/);
        buf = step.done ? "" : lines.pop();
        for (var i=0; i<lines.length; i++) {
          if (consume(lines[i])) return {full:full};
        }
        if (step.done) break;
      }
      if (jsonBody) accept(JSON.parse(jsonBody));
      return { full: full };
    } finally {
      if (signal) signal.removeEventListener("abort", cancel);
      cancel();
    }
  };
})(window.ST);
