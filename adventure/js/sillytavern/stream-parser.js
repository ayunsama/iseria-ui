/* ============================================================
   SillyTavern Web — 流式 XML 标签解析器
   对照 tavernlike@3.0.0 templates/react/sillytavern/stream-parser.ts
   状态机: NORMAL → BUFFER_TAG → TAGGED / OPAQUE / COMMENT
   事件: tag-open / tag-chunk / tag-close / option-line / raw
   注: <!-- … --> 阶段性思维链 / 作者注一律走 COMMENT 态整段丢弃，不出现在正文里。
   ============================================================ */
(function (ST) {
  "use strict";

  var PARTIAL_LIMIT = 64;

  function StreamTagParser(tags, opaqueTags, containerTags) {
    this.tags = tags || [];
    this.opaqueTags = opaqueTags || [];
    /* 容器标签：内部允许出现其它标签，一律原样保留在容器内容里，不做状态切换。
       原实现遇到 <maintext>前文<NPC思维链>…</NPC思维链>后文</maintext> 时，
       只有「前文」进得了 maintext，后面全变成 raw 丢掉 —— 正文会被腰斩。 */
    this.containerTags = containerTags || ["maintext"];
    this.state = "NORMAL";
    this.partial = "";
    this.currentTag = "";
    this.currentBuf = "";
    this.optionBuf = "";
    this.commentBuf = "";
    this.events = [];
  }

  StreamTagParser.prototype.feed = function (chunk) {
    this.events = [];
    for (var i = 0; i < chunk.length; i++) this._consumeChar(chunk.charAt(i));
    return this.events;
  };

  StreamTagParser.prototype.finish = function () {
    this.events = [];
    /* 未闭合的注释：丢弃注释正文，回到被打断的那个标签继续收尾 */
    if (this.state === "COMMENT") this._resumeAfterComment();
    if (this.state === "BUFFER_TAG" && this.partial) {
      this.events.push({ type: "raw", chunk: "<" + this.partial });
      this.partial = "";
    }
    if (this.state === "TAGGED" || this.state === "OPAQUE") {
      if (this.state === "TAGGED" && this.currentTag === "option" && this.optionBuf) {
        this.events.push({ type: "option-line", line: this.optionBuf });
        this.optionBuf = "";
      }
      this.events.push({ type: "tag-close", tag: this.currentTag, full: this.currentBuf });
      this.currentBuf = "";
      this.currentTag = "";
    }
    this.state = "NORMAL";
    return this.events;
  };

  StreamTagParser.prototype._consumeChar = function (ch) {
    if (this.state === "NORMAL") {
      if (ch === "<") { this.state = "BUFFER_TAG"; this.partial = ""; }
      else this.events.push({ type: "raw", chunk: ch });
      return;
    }
    if (this.state === "BUFFER_TAG") {
      /* 阶段性思维链 / 作者注：<!-- … --> 整段丢弃（不进正文、不产生任何事件） */
      if (this.partial === "!--") {
        this.state = "COMMENT";
        this.commentBuf = "!--";
        this._consumeCommentChar(ch);
        return;
      }
      if (ch === ">") { this._flushTagBuffer(); return; }
      if (this.partial.length >= PARTIAL_LIMIT) {
        this.events.push({ type: "raw", chunk: "<" + this.partial + ch });
        this.partial = ""; this.state = "NORMAL";
        return;
      }
      this.partial += ch;
      return;
    }
    if (this.state === "COMMENT") { this._consumeCommentChar(ch); return; }
    if (this.state === "OPAQUE") {
      this.currentBuf += ch;
      var closeMarker = "</" + this.currentTag + ">";
      if (this.currentBuf.slice(-closeMarker.length) === closeMarker) {
        var full = this.currentBuf.slice(0, -closeMarker.length);
        this.events.push({ type: "tag-chunk", tag: this.currentTag, chunk: ch });
        this.events.push({ type: "tag-close", tag: this.currentTag, full: full });
        this.state = "NORMAL"; this.currentBuf = ""; this.currentTag = "";
      } else {
        this.events.push({ type: "tag-chunk", tag: this.currentTag, chunk: ch });
      }
      return;
    }
    if (this.state === "TAGGED") {
      if (ch === "<") { this.state = "BUFFER_TAG"; this.partial = ""; return; }
      if (this.currentTag === "option" && ch === "\n") {
        this.events.push({ type: "option-line", line: this.optionBuf });
        this.optionBuf = "";
      } else if (this.currentTag === "option") {
        this.optionBuf += ch;
      }
      this.currentBuf += ch;
      this.events.push({ type: "tag-chunk", tag: this.currentTag, chunk: ch });
      return;
    }
  };

  /* 注释态：吞掉直到 "-->"（含），不产生任何事件。
     用独立缓冲 commentBuf —— 绝不能碰 currentBuf/currentTag，
     否则写在 <maintext> 等标签内部的注释会破坏该标签已累积的内容。 */
  StreamTagParser.prototype._consumeCommentChar = function (ch) {
    this.commentBuf += ch;
    if (this.commentBuf.slice(-3) === "-->") this._resumeAfterComment();
  };

  /* 注释结束后回到「被打断的那个标签」继续解析：
     否则 <maintext> 内部的注释会把后续正文从 maintext 里挤出去（变成裸 raw）。 */
  StreamTagParser.prototype._resumeAfterComment = function () {
    this.commentBuf = "";
    if (this.currentTag) this.state = this.opaqueTags.indexOf(this.currentTag) >= 0 ? "OPAQUE" : "TAGGED";
    else this.state = "NORMAL";
  };

  StreamTagParser.prototype._flushTagBuffer = function () {
    var tagText = this.partial;
    this.partial = "";
    /* 兜底：任何以 !-- 开头的标签缓冲都视作注释，整段丢弃 */
    if (tagText.slice(0, 3) === "!--") {
      if (tagText.slice(-2) !== "--") { this.state = "COMMENT"; this.commentBuf = tagText; }
      else this.state = "NORMAL";
      return;
    }
    var isClose = tagText.charAt(0) === "/";
    var name = isClose ? tagText.slice(1) : tagText;

    /* 容器内部：除容器自身的闭标签外，一切标签原样写回缓冲。
       这样 <maintext> 里的 <NPC思维链> / <语|精灵语> / <dream_parallel_event> 都不会
       再打断正文；它们由渲染层用正则单独处理。 */
    if (this.currentTag && this.containerTags.indexOf(this.currentTag) >= 0) {
      if (!(isClose && name === this.currentTag)) {
        var keep = "<" + tagText + ">";
        this.currentBuf += keep;
        this.events.push({ type: "tag-chunk", tag: this.currentTag, chunk: keep });
        this.state = "TAGGED";
        return;
      }
    }

    if (isClose) {
      if (this.currentTag && this.currentTag === name) {
        if (this.currentTag === "option" && this.optionBuf) {
          this.events.push({ type: "option-line", line: this.optionBuf });
          this.optionBuf = "";
        }
        this.events.push({ type: "tag-close", tag: this.currentTag, full: this.currentBuf });
        this.currentBuf = ""; this.currentTag = ""; this.state = "NORMAL";
      } else {
        this.events.push({ type: "raw", chunk: "</" + name + ">" });
        this.state = "NORMAL";
      }
      return;
    }

    if (this.tags.indexOf(name) < 0) {
      this.events.push({ type: "raw", chunk: "<" + name + ">" });
      this.state = "NORMAL";
      return;
    }

    this.currentTag = name;
    this.currentBuf = "";
    this.optionBuf = "";
    this.events.push({ type: "tag-open", tag: name });
    this.state = this.opaqueTags.indexOf(name) >= 0 ? "OPAQUE" : "TAGGED";
  };

  ST.StreamTagParser = StreamTagParser;
})(window.ST);
