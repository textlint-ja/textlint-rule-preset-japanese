var re = [
  "direction",
  // RTL support
  "boxSizing",
  "width",
  // on Chrome and IE, exclude the scrollbar, so the mirror div wraps exactly as the textarea does
  "height",
  "overflowX",
  "overflowY",
  // copy the scrollbar for IE
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "borderTopStyle",
  "borderRightStyle",
  "borderBottomStyle",
  "borderLeftStyle",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  // https://developer.mozilla.org/en-US/docs/Web/CSS/font
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "fontStretch",
  "fontSize",
  "fontSizeAdjust",
  "lineHeight",
  "fontFamily",
  "textAlign",
  "textTransform",
  "textIndent",
  "textDecoration",
  // might not make a difference, but better be safe
  "letterSpacing",
  "wordSpacing",
  "tabSize",
  "MozTabSize"
], Re = [
  { n: "direction", v: "inherit" },
  // RTL support
  { n: "boxSizing", v: "inherit" },
  { n: "width", v: "auto" },
  { n: "height", v: "auto" },
  { n: "height", v: "auto" },
  { n: "borderTopWidth", v: "0px" },
  { n: "borderRightWidth", v: "0px" },
  { n: "borderBottomWidth", v: "0px" },
  { n: "borderLeftWidth", v: "0px" },
  { n: "borderStyle", v: "none" },
  { n: "paddingTop", v: "0px" },
  { n: "paddingRight", v: "0px" },
  { n: "paddingBottom", v: "0px" },
  { n: "paddingLeft", v: "0px" },
  { n: "marginTop", v: "0px" },
  { n: "maringRight", v: "0px" },
  { n: "maringBottom", v: "0px" },
  { n: "maringLeft", v: "0px" },
  { n: "fontStyle", v: "inherit" },
  { n: "fontVariant", v: "inherit" },
  { n: "fontWeight", v: "inherit" },
  { n: "fontStretch", v: "inherit" },
  { n: "fontSize", v: "inherit" },
  { n: "fontSizeAdjust", v: "inherit" },
  { n: "lineHeight", v: "inherit" },
  { n: "fontFamily", v: "inherit" },
  { n: "textAlign", v: "inherit" },
  { n: "textTransform", v: "inherit" },
  { n: "textIndent", v: "inherit" },
  { n: "textDecoration", v: "inherit" },
  // might not make a difference, but better be safe
  { n: "letterSpacing", v: "inherit" },
  { n: "wordSpacing", v: "inherit" },
  { n: "tabSize", v: "inherit" }
], Ee = typeof window < "u", We = Ee && globalThis.mozInnerScreenX != null, j = globalThis.getComputedStyle ? globalThis.getComputedStyle : function(i) {
  return i.currentStyle;
}, $;
function Oe(i) {
  var e = i && i.id || "input-textarea-caret-position-mirror-div", n = i && i.debug || !1, t = n || i && i.reuse || !1, r;
  return t && (r = document.getElementById(e)), r || (r = document.createElement("div"), r.id = e, document.body.appendChild(r), $ = void 0), r;
}
function ze() {
  var i = document.createElement("span"), e = i.style;
  e.position = "absolute", e.visibility = "hidden", e.fontSize = "100px", document.body.appendChild(i);
  var n = parseFloat(j(i).getPropertyValue("font-size"));
  return i.parentNode !== null && i.parentNode.removeChild(i), isFinite(n) ? n / 100 : 1;
}
function De(i, e, n, t) {
  var r = t && t.debug || !1, s = r || t && t.reuse || !1;
  if (s) {
    var l = t && t.forceUpdateStyle || !1;
    !l && t && !t.reuse && (l = !0);
    var c;
    if (l ? c = !1 : c = t && t.guessIfUpdateStyle || !1, c && (typeof c == "function" && !c(n) || $ === i.tagName))
      return;
    $ = i.tagName;
  } else
    $ = void 0;
  var a = n.style, u = j(i), p = i.nodeName === "INPUT";
  a.whiteSpace = "pre-wrap", p ? (!t || !t.allowInputWrap) && (a.wordWrap = "normal") : a.wordWrap = "break-word", a.position = "absolute", r || (a.visibility = "hidden"), t && t.fontZoom === !0 && (t.fontZoom = 1 / ze());
  var o = t && t.additionalStyles ? re.concat(t.additionalStyles) : re;
  o.forEach(function(d) {
    if (p && d === "lineHeight") {
      var h = u;
      if (u.lineHeight === "normal" && (a.lineHeight = "1em", a.height = u.height, h = j(n)), u.boxSizing === "border-box") {
        var g = parseInt(u.height), x = parseInt(u.paddingTop) + parseInt(u.paddingBottom) + parseInt(u.borderTopWidth) + parseInt(u.borderBottomWidth), f = x + parseInt(h.lineHeight);
        g > f ? a.lineHeight = g - x + "px" : g === f ? a.lineHeight = h.lineHeight : a.lineHeight = 0;
      } else {
        var v, m, C = 0;
        isFinite(parseFloat(h.lineHeight)) && isFinite(v = parseFloat(u.height)) ? (["borderTop", "borderBottom", "paddingTop", "paddingBottom", "marginTop", "marginBottom"].forEach(
          function(F) {
            m = parseFloat(u[F]), isFinite(m) && (C += m);
          }
        ), C === 0 ? a.lineHeight = u.height : (m = Math.max(v - C, 0), a.lineHeight = (m > 0 ? m : v) + "px")) : a[d] = h[d];
      }
    } else if (t && typeof t.fontZoom == "number" && (d === "fontSize" || d === "lineHeight")) {
      var b;
      isFinite(b = parseFloat(u[d])) ? a[d] = b * t.fontZoom + "px" : a[d] = u[d];
    } else
      a[d] = u[d];
  }), We && i.scrollHeight > parseInt(u.height) && (a.overflowY = "scroll");
}
function je() {
  $ = void 0;
}
function se(i, e) {
  return e && e.text ? typeof e.text == "function" ? e.text(i, e) : e.text : i.value;
}
const qe = () => {
  let i = "", e = null;
  return (n) => {
    const t = n.value;
    return i === t || (i = t, e = j(n)), e;
  };
}, Ze = qe();
function Ue(i, e, n, t) {
  i.scrollLeft && (n.scrollLeft = i.scrollLeft), i.scrollTop && (n.scrollTop = i.scrollTop), i.dir && (n.dir = i.dir), t && t.additionalAttributes && t.additionalAttributes.forEach(function(u) {
    n[u] = i[u];
  });
  var r = Ze(i), s = i.nodeName === "INPUT";
  n.textContent = se(i, t).substring(0, e), s && (!t || !t.allowInputWrap) && (n.textContent = n.textContent.replace(/\s/g, " "));
  var l = document.createElement("span");
  if (l.textContent = se(i, t).substring(e) || ".", t.fauxId && (l.id = t.fauxId), t.forceClearFauxStyle) {
    var c = l.style;
    Re.forEach(function(u) {
      c[u.n] = u.v;
    });
  }
  n.appendChild(l);
  var a = {
    top: l.offsetTop + parseInt(r.borderTopWidth),
    left: l.offsetLeft + parseInt(r.borderLeftWidth),
    height: parseInt(r.lineHeight)
  };
  return t && t.returnHeight && (a.height = l.offsetHeight), a;
}
function ae(i, e, n) {
  if (!Ee)
    throw new Error("textarea-caret-position#getCaretCoordinates should only be called in a browser");
  var t = n && n.debug || !1, r = t || n && n.reuse || !1, s = Oe(n);
  De(i, e, s, n);
  var l = Ue(i, e, s, n);
  t && (s.style.backgroundColor = "#aaa", l._div = s);
  var c = n && n.returnDiv;
  return !r && !c ? (je(), document.body.removeChild(s)) : c && (l._div = s), l;
}
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const Xe = /* @__PURE__ */ new WeakMap(), R = (i) => typeof i == "function" && Xe.has(i);
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const le = typeof window < "u" && window.customElements != null && window.customElements.polyfillWrapFlushCallback !== void 0, Ie = (i, e, n = null) => {
  for (; e !== n; ) {
    const t = e.nextSibling;
    i.removeChild(e), e = t;
  }
};
/**
 * @license
 * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const M = {}, de = {};
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const N = `{{lit-${String(Math.random()).slice(2)}}}`, Se = `<!--${N}-->`, ce = new RegExp(`${N}|${Se}`), B = "$lit$";
class Ye {
  constructor(e, n) {
    this.parts = [], this.element = n;
    const t = [], r = [], s = document.createTreeWalker(n.content, 133, null, !1);
    let l = 0, c = -1, a = 0;
    const { strings: u, values: { length: p } } = e;
    for (; a < p; ) {
      const o = s.nextNode();
      if (o === null) {
        s.currentNode = r.pop();
        continue;
      }
      if (c++, o.nodeType === 1) {
        if (o.hasAttributes()) {
          const d = o.attributes, { length: h } = d;
          let g = 0;
          for (let x = 0; x < h; x++)
            ue(d[x].name, B) && g++;
          for (; g-- > 0; ) {
            const x = u[a], f = G.exec(x)[2], v = f.toLowerCase() + B, m = o.getAttribute(v);
            o.removeAttribute(v);
            const C = m.split(ce);
            this.parts.push({ type: "attribute", index: c, name: f, strings: C }), a += C.length - 1;
          }
        }
        o.tagName === "TEMPLATE" && (r.push(o), s.currentNode = o.content);
      } else if (o.nodeType === 3) {
        const d = o.data;
        if (d.indexOf(N) >= 0) {
          const h = o.parentNode, g = d.split(ce), x = g.length - 1;
          for (let f = 0; f < x; f++) {
            let v, m = g[f];
            if (m === "")
              v = P();
            else {
              const C = G.exec(m);
              C !== null && ue(C[2], B) && (m = m.slice(0, C.index) + C[1] + C[2].slice(0, -B.length) + C[3]), v = document.createTextNode(m);
            }
            h.insertBefore(v, o), this.parts.push({ type: "node", index: ++c });
          }
          g[x] === "" ? (h.insertBefore(P(), o), t.push(o)) : o.data = g[x], a += x;
        }
      } else if (o.nodeType === 8)
        if (o.data === N) {
          const d = o.parentNode;
          (o.previousSibling === null || c === l) && (c++, d.insertBefore(P(), o)), l = c, this.parts.push({ type: "node", index: c }), o.nextSibling === null ? o.data = "" : (t.push(o), c--), a++;
        } else {
          let d = -1;
          for (; (d = o.data.indexOf(N, d + 1)) !== -1; )
            this.parts.push({ type: "node", index: -1 }), a++;
        }
    }
    for (const o of t)
      o.parentNode.removeChild(o);
  }
}
const ue = (i, e) => {
  const n = i.length - e.length;
  return n >= 0 && i.slice(n) === e;
}, Je = (i) => i.index !== -1, P = () => document.createComment(""), G = (
  // eslint-disable-next-line no-control-regex
  /([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/
);
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
class he {
  constructor(e, n, t) {
    this.__parts = [], this.template = e, this.processor = n, this.options = t;
  }
  update(e) {
    let n = 0;
    for (const t of this.__parts)
      t !== void 0 && t.setValue(e[n]), n++;
    for (const t of this.__parts)
      t !== void 0 && t.commit();
  }
  _clone() {
    const e = le ? this.template.element.content.cloneNode(!0) : document.importNode(this.template.element.content, !0), n = [], t = this.template.parts, r = document.createTreeWalker(e, 133, null, !1);
    let s = 0, l = 0, c, a = r.nextNode();
    for (; s < t.length; ) {
      if (c = t[s], !Je(c)) {
        this.__parts.push(void 0), s++;
        continue;
      }
      for (; l < c.index; )
        l++, a.nodeName === "TEMPLATE" && (n.push(a), r.currentNode = a.content), (a = r.nextNode()) === null && (r.currentNode = n.pop(), a = r.nextNode());
      if (c.type === "node") {
        const u = this.processor.handleTextExpression(this.options);
        u.insertAfterNode(a.previousSibling), this.__parts.push(u);
      } else
        this.__parts.push(...this.processor.handleAttributeExpressions(a, c.name, c.strings, this.options));
      s++;
    }
    return le && (document.adoptNode(e), customElements.upgrade(e)), e;
  }
}
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const pe = window.trustedTypes && trustedTypes.createPolicy("lit-html", { createHTML: (i) => i }), Ge = ` ${N} `;
class Me {
  constructor(e, n, t, r) {
    this.strings = e, this.values = n, this.type = t, this.processor = r;
  }
  /**
   * Returns a string of HTML used to create a `<template>` element.
   */
  getHTML() {
    const e = this.strings.length - 1;
    let n = "", t = !1;
    for (let r = 0; r < e; r++) {
      const s = this.strings[r], l = s.lastIndexOf("<!--");
      t = (l > -1 || t) && s.indexOf("-->", l + 1) === -1;
      const c = G.exec(s);
      c === null ? n += s + (t ? Ge : Se) : n += s.substr(0, c.index) + c[1] + c[2] + B + c[3] + N;
    }
    return n += this.strings[e], n;
  }
  getTemplateElement() {
    const e = document.createElement("template");
    let n = this.getHTML();
    return pe !== void 0 && (n = pe.createHTML(n)), e.innerHTML = n, e;
  }
}
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const ee = (i) => i === null || !(typeof i == "object" || typeof i == "function"), K = (i) => Array.isArray(i) || // eslint-disable-next-line @typescript-eslint/no-explicit-any
!!(i && i[Symbol.iterator]);
class He {
  constructor(e, n, t) {
    this.dirty = !0, this.element = e, this.name = n, this.strings = t, this.parts = [];
    for (let r = 0; r < t.length - 1; r++)
      this.parts[r] = this._createPart();
  }
  /**
   * Creates a single part. Override this to create a differnt type of part.
   */
  _createPart() {
    return new Pe(this);
  }
  _getValue() {
    const e = this.strings, n = e.length - 1, t = this.parts;
    if (n === 1 && e[0] === "" && e[1] === "") {
      const s = t[0].value;
      if (typeof s == "symbol")
        return String(s);
      if (typeof s == "string" || !K(s))
        return s;
    }
    let r = "";
    for (let s = 0; s < n; s++) {
      r += e[s];
      const l = t[s];
      if (l !== void 0) {
        const c = l.value;
        if (ee(c) || !K(c))
          r += typeof c == "string" ? c : String(c);
        else
          for (const a of c)
            r += typeof a == "string" ? a : String(a);
      }
    }
    return r += e[n], r;
  }
  commit() {
    this.dirty && (this.dirty = !1, this.element.setAttribute(this.name, this._getValue()));
  }
}
class Pe {
  constructor(e) {
    this.value = void 0, this.committer = e;
  }
  setValue(e) {
    e !== M && (!ee(e) || e !== this.value) && (this.value = e, R(e) || (this.committer.dirty = !0));
  }
  commit() {
    for (; R(this.value); ) {
      const e = this.value;
      this.value = M, e(this);
    }
    this.value !== M && this.committer.commit();
  }
}
class q {
  constructor(e) {
    this.value = void 0, this.__pendingValue = void 0, this.options = e;
  }
  /**
   * Appends this part into a container.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  appendInto(e) {
    this.startNode = e.appendChild(P()), this.endNode = e.appendChild(P());
  }
  /**
   * Inserts this part after the `ref` node (between `ref` and `ref`'s next
   * sibling). Both `ref` and its next sibling must be static, unchanging nodes
   * such as those that appear in a literal section of a template.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  insertAfterNode(e) {
    this.startNode = e, this.endNode = e.nextSibling;
  }
  /**
   * Appends this part into a parent part.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  appendIntoPart(e) {
    e.__insert(this.startNode = P()), e.__insert(this.endNode = P());
  }
  /**
   * Inserts this part after the `ref` part.
   *
   * This part must be empty, as its contents are not automatically moved.
   */
  insertAfterPart(e) {
    e.__insert(this.startNode = P()), this.endNode = e.endNode, e.endNode = this.startNode;
  }
  setValue(e) {
    this.__pendingValue = e;
  }
  commit() {
    if (this.startNode.parentNode === null)
      return;
    for (; R(this.__pendingValue); ) {
      const n = this.__pendingValue;
      this.__pendingValue = M, n(this);
    }
    const e = this.__pendingValue;
    e !== M && (ee(e) ? e !== this.value && this.__commitText(e) : e instanceof Me ? this.__commitTemplateResult(e) : e instanceof Node ? this.__commitNode(e) : K(e) ? this.__commitIterable(e) : e === de ? (this.value = de, this.clear()) : this.__commitText(e));
  }
  __insert(e) {
    this.endNode.parentNode.insertBefore(e, this.endNode);
  }
  __commitNode(e) {
    this.value !== e && (this.clear(), this.__insert(e), this.value = e);
  }
  __commitText(e) {
    const n = this.startNode.nextSibling;
    e = e ?? "";
    const t = typeof e == "string" ? e : String(e);
    n === this.endNode.previousSibling && n.nodeType === 3 ? n.data = t : this.__commitNode(document.createTextNode(t)), this.value = e;
  }
  __commitTemplateResult(e) {
    const n = this.options.templateFactory(e);
    if (this.value instanceof he && this.value.template === n)
      this.value.update(e.values);
    else {
      const t = new he(n, e.processor, this.options), r = t._clone();
      t.update(e.values), this.__commitNode(r), this.value = t;
    }
  }
  __commitIterable(e) {
    Array.isArray(this.value) || (this.value = [], this.clear());
    const n = this.value;
    let t = 0, r;
    for (const s of e)
      r = n[t], r === void 0 && (r = new q(this.options), n.push(r), t === 0 ? r.appendIntoPart(this) : r.insertAfterPart(n[t - 1])), r.setValue(s), r.commit(), t++;
    t < n.length && (n.length = t, this.clear(r && r.endNode));
  }
  clear(e = this.startNode) {
    Ie(this.startNode.parentNode, e.nextSibling, this.endNode);
  }
}
class Ke {
  constructor(e, n, t) {
    if (this.value = void 0, this.__pendingValue = void 0, t.length !== 2 || t[0] !== "" || t[1] !== "")
      throw new Error("Boolean attributes can only contain a single expression");
    this.element = e, this.name = n, this.strings = t;
  }
  setValue(e) {
    this.__pendingValue = e;
  }
  commit() {
    for (; R(this.__pendingValue); ) {
      const n = this.__pendingValue;
      this.__pendingValue = M, n(this);
    }
    if (this.__pendingValue === M)
      return;
    const e = !!this.__pendingValue;
    this.value !== e && (e ? this.element.setAttribute(this.name, "") : this.element.removeAttribute(this.name), this.value = e), this.__pendingValue = M;
  }
}
class Qe extends He {
  constructor(e, n, t) {
    super(e, n, t), this.single = t.length === 2 && t[0] === "" && t[1] === "";
  }
  _createPart() {
    return new et(this);
  }
  _getValue() {
    return this.single ? this.parts[0].value : super._getValue();
  }
  commit() {
    this.dirty && (this.dirty = !1, this.element[this.name] = this._getValue());
  }
}
class et extends Pe {
}
let Ne = !1;
(() => {
  try {
    const i = {
      get capture() {
        return Ne = !0, !1;
      }
    };
    window.addEventListener("test", i, i), window.removeEventListener("test", i, i);
  } catch {
  }
})();
class tt {
  constructor(e, n, t) {
    this.value = void 0, this.__pendingValue = void 0, this.element = e, this.eventName = n, this.eventContext = t, this.__boundHandleEvent = (r) => this.handleEvent(r);
  }
  setValue(e) {
    this.__pendingValue = e;
  }
  commit() {
    for (; R(this.__pendingValue); ) {
      const s = this.__pendingValue;
      this.__pendingValue = M, s(this);
    }
    if (this.__pendingValue === M)
      return;
    const e = this.__pendingValue, n = this.value, t = e == null || n != null && (e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive), r = e != null && (n == null || t);
    t && this.element.removeEventListener(this.eventName, this.__boundHandleEvent, this.__options), r && (this.__options = nt(e), this.element.addEventListener(this.eventName, this.__boundHandleEvent, this.__options)), this.value = e, this.__pendingValue = M;
  }
  handleEvent(e) {
    typeof this.value == "function" ? this.value.call(this.eventContext || this.element, e) : this.value.handleEvent(e);
  }
}
const nt = (i) => i && (Ne ? { capture: i.capture, passive: i.passive, once: i.once } : i.capture);
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
class it {
  /**
   * Create parts for an attribute-position binding, given the event, attribute
   * name, and string literals.
   *
   * @param element The element containing the binding
   * @param name  The attribute name
   * @param strings The string literals. There are always at least two strings,
   *   event for fully-controlled bindings with a single expression.
   */
  handleAttributeExpressions(e, n, t, r) {
    const s = n[0];
    return s === "." ? new Qe(e, n.slice(1), t).parts : s === "@" ? [new tt(e, n.slice(1), r.eventContext)] : s === "?" ? [new Ke(e, n.slice(1), t)] : new He(e, n, t).parts;
  }
  /**
   * Create parts for a text-position binding.
   * @param templateFactory
   */
  handleTextExpression(e) {
    return new q(e);
  }
}
const ot = new it();
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
function rt(i) {
  let e = fe.get(i.type);
  e === void 0 && (e = {
    stringsArray: /* @__PURE__ */ new WeakMap(),
    keyString: /* @__PURE__ */ new Map()
  }, fe.set(i.type, e));
  let n = e.stringsArray.get(i.strings);
  if (n !== void 0)
    return n;
  const t = i.strings.join(N);
  return n = e.keyString.get(t), n === void 0 && (n = new Ye(i, i.getTemplateElement()), e.keyString.set(t, n)), e.stringsArray.set(i.strings, n), n;
}
const fe = /* @__PURE__ */ new Map();
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
const ge = /* @__PURE__ */ new WeakMap(), Q = (i, e, n) => {
  let t = ge.get(e);
  t === void 0 && (Ie(e, e.firstChild), ge.set(e, t = new q(Object.assign({ templateFactory: rt }, n))), t.appendInto(e)), t.setValue(i), t.commit();
};
/**
 * @license
 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt
 * The complete set of authors may be found at
 * http://polymer.github.io/AUTHORS.txt
 * The complete set of contributors may be found at
 * http://polymer.github.io/CONTRIBUTORS.txt
 * Code distributed by Google as part of the polymer project is also
 * subject to an additional IP rights grant found at
 * http://polymer.github.io/PATENTS.txt
 */
typeof window < "u" && (window.litHtmlVersions || (window.litHtmlVersions = [])).push("1.4.1");
const T = (i, ...e) => new Me(i, e, "html", ot);
var ke = function() {
  var i = /* @__PURE__ */ new Set();
  return { on: function(e) {
    i.add(e);
  }, off: function(e) {
    i.delete(e);
  }, offAll: function() {
    i.clear();
  }, emit: function(e) {
    i.forEach(function(n) {
      return n(e);
    });
  } };
};
const st = (i) => {
  let e = {
    visibleTop: 0,
    visibleLeft: 0,
    visibleWidth: 0,
    visibleHeight: 0,
    rectItems: [],
    annotationItems: [],
    highlightRectIdSet: /* @__PURE__ */ new Set(),
    mouseHoverRectIdMap: /* @__PURE__ */ new Map(),
    ...i
  };
  const n = ke();
  return {
    get() {
      return e;
    },
    onChange(t) {
      n.on(t);
    },
    dispose() {
      n.offAll();
    },
    highlightRectIndexes(t) {
      e = {
        ...e,
        highlightRectIdSet: new Set(t)
      }, n.emit();
    },
    update(t) {
      e = {
        ...e,
        ...t
      }, n.emit();
    },
    clear() {
      e = {
        ...e,
        rectItems: [],
        annotationItems: [],
        highlightRectIdSet: /* @__PURE__ */ new Set(),
        mouseHoverRectIdMap: /* @__PURE__ */ new Map()
      }, n.emit();
    },
    clearHoverState() {
      e = {
        ...e,
        highlightRectIdSet: /* @__PURE__ */ new Set(),
        mouseHoverRectIdMap: /* @__PURE__ */ new Map()
      }, n.emit();
    }
  };
};
function Ve(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var Z, me;
function at() {
  return me || (me = 1, Z = function(e, n) {
    n || (n = [0, ""]), e = String(e);
    var t = parseFloat(e, 10);
    return n[0] = t, n[1] = e.match(/[\d.\-\+]*\s*(.*)/)[1] || "", n;
  }), Z;
}
var U, ve;
function lt() {
  if (ve) return U;
  ve = 1;
  var i = at();
  U = r;
  var e = t("in", document.body);
  function n(s, l) {
    var c = i(getComputedStyle(s).getPropertyValue(l));
    return c[0] * r(c[1], s);
  }
  function t(s, l) {
    var c = document.createElement("div");
    c.style.height = "128" + s, l.appendChild(c);
    var a = n(c, "height") / 128;
    return l.removeChild(c), a;
  }
  function r(s, l) {
    if (!s) return null;
    switch (l = l || document.body, s = (s + "" || "px").trim().toLowerCase(), (l === window || l === document) && (l = document.body), s) {
      case "%":
        return l.clientHeight / 100;
      case "ch":
      case "ex":
        return t(s, l);
      case "em":
        return n(l, "font-size");
      case "rem":
        return n(document.body, "font-size");
      case "vw":
        return window.innerWidth / 100;
      case "vh":
        return window.innerHeight / 100;
      case "vmin":
        return Math.min(window.innerWidth, window.innerHeight) / 100;
      case "vmax":
        return Math.max(window.innerWidth, window.innerHeight) / 100;
      case "in":
        return e;
      case "cm":
        return e / 2.54;
      case "mm":
        return e / 25.4;
      case "pt":
        return e / 72;
      case "pc":
        return e / 6;
      case "px":
        return 1;
    }
    var c = i(s);
    if (!isNaN(c[0]) && c[1]) {
      var a = r(c[1], l);
      return typeof a == "number" ? c[0] * a : null;
    }
    return null;
  }
  return U;
}
var dt = lt();
const k = /* @__PURE__ */ Ve(dt), ct = (i, e = !1) => e ? T`<span
            style="pointer-events: none; border: 2px dotted red; position: absolute; left: ${i.left}px; top: ${i.top}px; width: ${i.width}px; height: ${i.height}px;"
        ></span>` : T`<span
            style="pointer-events: none; border-bottom: 2px dotted red; position: absolute; left: ${i.left}px; top: ${i.top}px; width: ${i.width}px; height: ${i.height}px;"
        ></span>`;
class Ae extends HTMLElement {
  constructor(e) {
    super(), this.hoverPadding = 8, this.isFocus = !1, this.isHovering = !1, this.attributeChangedCallback = (n, t, r) => {
      this[n] && (this[n] = r, n === "target" && (this.targetElement = document.querySelector(r)));
    }, this.onMouseEnter = () => {
      var n;
      this.isHovering = !0, (n = this.onEnter) == null || n.call(this);
    }, this.onMouseLeave = () => {
      var n;
      this.isHovering = !1, (n = this.onLeave) == null || n.call(this), this.resetHoverState();
    }, this.renderAnnotationMarkers = (n) => {
      const t = n.rectItems.map((r) => ct(r, n.highlightRectIdSet.has(r.id)));
      Q(t, this.annotationBox);
    }, this.onFocus = () => {
      this.isFocus = !0;
    }, this.onBlur = () => {
      this.isFocus = !1;
    }, this.isHoverRectItem = (n) => !!this.store.get().mouseHoverRectIdMap.get(n.id), this.onMouseUpdate = (n) => {
      const t = this.store.get(), r = this.hoverPadding, s = t.rectItems.filter((l) => {
        const c = {
          x: n.clientX - l.boxAbsoluteX,
          y: n.clientY - l.boxAbsoluteY
        };
        return l.left - r <= c.x && l.left + l.width + r >= c.x && l.top - r <= c.y && l.top + l.height + r >= c.y;
      }).map((l) => l.id);
      t.rectItems.forEach((l) => {
        var u, p;
        const c = t.mouseHoverRectIdMap.get(l.id), a = s.includes(l.id);
        !c && a ? (u = t.annotationItems.find((o) => o.id === l.id)) == null || u.onMouseEnter({
          rectItem: l
        }) : c && !a && ((p = t.annotationItems.find((o) => o.id === l.id)) == null || p.onMouseLeave({
          rectItem: l
        })), t.mouseHoverRectIdMap.set(l.id, a);
      }), this.store.highlightRectIndexes(s);
    }, this.store = st(), this.targetElement = e == null ? void 0 : e.targetElement, this.onEnter = e == null ? void 0 : e.onEnter, this.onLeave = e == null ? void 0 : e.onLeave, this.hoverPadding = (e == null ? void 0 : e.hoverPadding) ?? 8;
  }
  static get observedAttributes() {
    return ["target", "hoverPadding"];
  }
  connectedCallback() {
    if (!this.targetElement)
      throw new Error("target element is not found");
    const n = this.attachShadow({ mode: "closed" }), t = document.createElement("div");
    t.className = "overlay", t.setAttribute(
      "style",
      "color: transparent; border: position: absolute; top: 0px; left: 0px; pointer-events: none;"
    );
    const r = document.createElement("div");
    r.className = "annotationBox", t.append(r), n.append(t), this.annotationBox = r, this.targetElement.dataset.attachedTextCheckerElement = "true", this.targetElement.addEventListener("mousemove", this.onMouseUpdate), this.targetElement.addEventListener("focus", this.onFocus), this.targetElement.addEventListener("blur", this.onBlur), this.targetElement.addEventListener("mouseenter", this.onMouseEnter), this.targetElement.addEventListener("mouseleave", this.onMouseLeave), this.store.onChange(() => {
      this.renderAnnotationMarkers(this.store.get());
    });
  }
  disconnectedCallback() {
    this.targetElement.removeEventListener("mousemove", this.onMouseUpdate), this.targetElement.removeEventListener("focus", this.onFocus), this.targetElement.removeEventListener("blur", this.onBlur), this.targetElement.removeEventListener("mouseenter", this.onMouseEnter), this.targetElement.removeEventListener("mouseleave", this.onMouseLeave);
  }
  resetAnnotations() {
    this.store.clear();
  }
  resetHoverState() {
    this.store.clearHoverState();
  }
  updateAnnotations(e) {
    const n = this.targetElement, t = window.getComputedStyle(n), s = ["box-sizing"].map((L) => `${L}: ${t.getPropertyValue(L)};`).join("");
    this.annotationBox.setAttribute(
      "style",
      `color: transparent; overflow:hidden; position: absolute; pointer-events: none; ${s}`
    );
    const l = n.offsetTop, c = n.offsetLeft, a = n.offsetHeight, u = n.clientWidth + parseInt(t.borderLeftWidth || "0", 10) + parseInt(t.borderRightWidth || "0", 10), p = t.zIndex !== null && t.zIndex !== "auto" ? +t.zIndex : 0;
    this.annotationBox.style.zIndex = `${p + 1}`, this.annotationBox.style.left = `${c}px`, this.annotationBox.style.top = `${l}px`, this.annotationBox.style.height = `${a}px`, this.annotationBox.style.width = `${u}px`;
    const o = k(t.getPropertyValue("font-size")) ?? 16.123, d = k(t.getPropertyValue("margin-top")) ?? 0, h = k(t.getPropertyValue("margin-bottom")) ?? 0, g = k(t.getPropertyValue("border-width")) ?? 0, x = k(t.getPropertyValue("padding-top")) ?? 0, f = k(t.getPropertyValue("padding-bottom")) ?? 0, v = n.getBoundingClientRect(), m = v.x, C = v.y, b = v.width, F = v.height, w = {
      top: n.scrollTop,
      left: n.scrollLeft
    };
    this.annotationBox.scrollTop = n.scrollTop, this.annotationBox.scrollLeft = n.scrollLeft;
    const _ = e.slice().reverse();
    let y = !1;
    const I = _.flatMap((L) => {
      var te, ne, ie, oe;
      if (y)
        return [];
      const W = L.start, $e = L.end, E = ae(this.targetElement, W, {
        reuse: !0,
        returnHeight: !0,
        returnDiv: !1,
        debug: !1
      });
      if (E.top + o < w.top)
        return y = !0, [];
      const O = ae(this.targetElement, $e, {
        reuse: !0,
        returnHeight: !0,
        returnDiv: !0,
        debug: !1
      });
      return E.top === O.top ? [
        {
          id: L.id,
          // left and top is visible position
          // annotationBox(textarea) also scroll with same position of actual textarea
          left: E.left - w.left,
          top: E.top - w.top,
          height: o,
          //startCoordinate.height,
          width: O.left - E.left,
          boxMarginTop: d,
          boxMarginBottom: h,
          boxBorderWidth: g,
          boxAbsoluteX: m,
          boxAbsoluteY: C,
          boxWidth: b,
          boxHeight: F,
          boxPaddingTop: x,
          boxPaddingBottom: f
        }
      ] : (
        // two line
        [
          {
            id: L.id,
            left: E.left - w.left,
            top: E.top - w.top,
            height: o,
            //startCoordinate.height,
            width: (((ne = (te = E == null ? void 0 : E._div) == null ? void 0 : te.getBoundingClientRect()) == null ? void 0 : ne.width) ?? 0) - E.left,
            boxMarginTop: d,
            boxMarginBottom: h,
            boxBorderWidth: g,
            boxAbsoluteX: m,
            boxAbsoluteY: C,
            boxWidth: b,
            boxHeight: F,
            boxPaddingTop: x,
            boxPaddingBottom: f
          },
          {
            id: L.id,
            left: -w.left,
            top: O.top - w.top,
            height: o,
            width: (((oe = (ie = E == null ? void 0 : E._div) == null ? void 0 : ie.getBoundingClientRect()) == null ? void 0 : oe.left) ?? 0) + O.left,
            boxMarginTop: d,
            boxMarginBottom: h,
            boxBorderWidth: g,
            boxAbsoluteX: m,
            boxAbsoluteY: C,
            boxWidth: b,
            boxHeight: F,
            boxPaddingTop: x,
            boxPaddingBottom: f
          }
        ]
      );
    });
    this.store.update({
      annotationItems: e,
      rectItems: I
    });
  }
}
window.customElements.get("text-checker-element") || window.customElements.define("text-checker-element", Ae);
const ut = (i) => {
  let e = {
    ...i
  };
  const n = ke();
  return {
    get() {
      return e;
    },
    onChange(t) {
      n.on(t);
    },
    dispose() {
      n.offAll();
    },
    update(t) {
      e = {
        ...e,
        ...t
      }, n.emit();
    },
    removeCardById(t) {
      var r;
      ((r = e == null ? void 0 : e.card) == null ? void 0 : r.id) === t && (e = {
        ...e,
        card: void 0
      }, n.emit());
    },
    removeAllCard() {
      e = {
        ...e,
        card: void 0
      }, n.emit();
    }
  };
};
class Be extends HTMLElement {
  constructor(e) {
    super(), this.isHovering = !1, this.onMouseEnter = () => {
      var n;
      this.isHovering = !0, (n = this.onEnter) == null || n.call(this);
    }, this.onMouseLeave = () => {
      var n;
      this.isHovering = !1, (n = this.onLeave) == null || n.call(this);
    }, this.renderAnnotationMarkers = (n) => {
      var d, h, g, x;
      const t = n.targetRect;
      if (!t)
        return;
      if (!n.card) {
        Q("", this.overlay);
        return;
      }
      const r = 16, s = n.card.message.split(/\n/)[0], l = T` <svg
            class="popup-listItem--icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M7.5 5.6L5 7L6.4 4.5L5 2L7.5 3.4L10 2L8.6 4.5L10 7L7.5 5.6ZM19.5 15.4L22 14L20.6 16.5L22 19L19.5 17.6L17 19L18.4 16.5L17 14L19.5 15.4ZM22 2L20.6 4.5L22 7L19.5 5.6L17 7L18.4 4.5L17 2L19.5 3.4L22 2ZM13.34 12.78L15.78 10.34L13.66 8.22L11.22 10.66L13.34 12.78ZM14.37 7.29L16.71 9.63C17.1 10 17.1 10.65 16.71 11.04L5.04 22.71C4.65 23.1 4 23.1 3.63 22.71L1.29 20.37C0.899998 20 0.899998 19.35 1.29 18.96L12.96 7.29C13.35 6.9 14 6.9 14.37 7.29Z"
            />
        </svg>`, c = [
        n.card.fixable ? {
          message: s,
          label: T`Fix it!`,
          onClick: (d = n.handlers) == null ? void 0 : d.onFixText,
          icon: l
        } : {
          message: n.card.message
        },
        ...(n.card.suggestions ?? []).map((f, v) => ({
          label: T`${f.message}`,
          onClick: () => {
            var m, C;
            (C = (m = n.handlers) == null ? void 0 : m.onApplySuggestion) == null || C.call(m, v);
          },
          icon: l
        })),
        ...n.card.fixable ? [
          {
            label: T`Fix
                              <span class="popup-listItem--ruleName">${n.card.messageRuleId}</span> problems`,
            onClick: (h = n.handlers) == null ? void 0 : h.onFixRule,
            icon: l
          }
        ] : [],
        ...n.card.fixable ? [
          {
            label: T`Fix all problems`,
            onClick: (g = n.handlers) == null ? void 0 : g.onFixAll,
            icon: l
          }
        ] : [],
        {
          label: T`Ignore`,
          onClick: () => {
            var f, v;
            (v = (f = n.handlers) == null ? void 0 : f.onIgnore) == null || v.call(f);
          },
          icon: T`
                    <svg
                        class="popup-listItem--icon"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M5.00299 20C5.00299 21.103 5.89999 22 7.00299 22H17.003C18.106 22 19.003 21.103 19.003 20V8H21.003V6H17.003V4C17.003 2.897 16.106 2 15.003 2H9.00299C7.89999 2 7.00299 2.897 7.00299 4V6H3.00299V8H5.00299V20ZM9.00299 4H15.003V6H9.00299V4ZM8.00299 8H17.003L17.004 20H7.00299V8H8.00299Z"
                            fill="#9095AA"
                        />
                        <path d="M9.00299 10H11.003V18H9.00299V10ZM13.003 10H15.003V18H13.003V10Z" />
                    </svg>
                `
        },
        {
          label: T`Rule <span class="popup-listItem--ruleName">${n.card.messageRuleId}</span>`,
          onClick: (x = n.handlers) == null ? void 0 : x.onSeeDocument,
          icon: T` <svg
                    class="popup-listItem--iconImage"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z"
                        fill="#F4F4F4"
                    />
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M8.33502 8.33504H5.39325V18.6067H18.6067V8.33504L18.6067 15.665H8.33502V8.33504Z"
                        fill="#878787"
                    />
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M5.39325 5.39326H18.6067V8.33504H13.4831V18.6067L18.6067 18.6067H5.39325L10.5168 18.6067V8.33504H5.39325V5.39326Z"
                        fill="black"
                    />
                </svg>`
        }
      ], a = T` <ul class="popoup-list" style="--padding: ${r}px">
            ${c.map((f) => {
        const v = {
          handleEvent: f.onClick
        };
        return f.message ? f.onClick ? T` <li
                            @click=${v}
                            class="popup-listItem"
                            style="--padding: ${r}px;"
                            tabindex="0"
                        >
                            <p class="popup-listItem-message">${f.message}</p>
                            <p class="popup-listItem-content">${f.icon}${f.label}</p>
                        </li>` : T` <li
                            class="popup-listItem"
                            style="--padding: ${r}px; padding-bottom: 0;"
                            tabindex="0"
                        >
                            <p class="popup-listItem-message">${f.message}</p>
                            <p class="popup-listItem-content">${f.icon}${f.label}</p>
                        </li>` : T` <li
                    @click=${v}
                    class="popup-listItem"
                    style="--padding: ${r}px;"
                    tabindex="0"
                >
                    <p class="popup-listItem-content">${f.icon}${f.label}</p>
                </li>`;
      })}
        </ul>`, u = `position: fixed; z-index: 2147483644; min-width: 300px; max-width: 800px; top: ${t.top}px; left: ${t.left - r}px;`;
      this.overlay.setAttribute("style", u), Q(a, this.overlay);
      const p = document.documentElement.clientHeight, o = this.overlay.getBoundingClientRect().height;
      if (t.top + o > p) {
        const f = t.top - (t.height ?? 0) - o;
        this.overlay.style.top = `${Math.max(0, f)}px`, this.overlay.style.maxHeight = `${p}px`, this.overlay.style.overflowY = "auto";
      }
    }, this.onEnter = e.onEnter, this.onLeave = e.onLeave, this.store = ut();
  }
  connectedCallback() {
    const e = this.attachShadow({ mode: "closed" }), n = document.createElement("div");
    n.className = "popup";
    const t = document.createElement("style"), r = "#F35373", s = "#9095AA";
    t.textContent = `
:root {
    --highlight-color: ${r};
    --highlight-textColor: ${s};
}
.popup {
  color: #000;
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,.2);
  padding: 0; 
}
.popoup-list {
    margin: 0;
    padding: 0 0 var(--padding) 0;
    list-style: none;
}
.popup-listItem {
    padding: var(--padding);
    cursor: pointer;
}

.popup-listItem--icon, .popup-listItem--iconImage {
    padding-right: 12px; 
    fill: ${s};
    width: 24px;
    height: 24px;
    min-height: 24px;
    min-width: 24px;
}

.popup-listItem:first-child {
    padding-top: var(--padding);
    padding-bottom: var(--padding);
}

.popup-listItem-message {
    font-size: 12px;
    margin: 0;
    padding: 0 0 6px 0;
}

.popup-listItem--ruleName {
    font-size: 12px;
    margin: 0 0.5em;
}

.popup-listItem-content {
    font-size: 16px;
    /* align icon + text */
    display: flex;
    align-items: center;
    margin: 0;
    padding: 0;
}
.popup-listItem:hover {
    color: #fff;
    background-color: ${r};
}
.popup-listItem:hover .popup-listItem--icon {
    fill: #ffffff !important;
    stroke: #ffffff !important;
}
`, this.overlay = n, this.overlay.addEventListener("mouseenter", this.onMouseEnter), this.overlay.addEventListener("mouseleave", this.onMouseLeave), e.append(t), e.append(n), this.store.onChange(() => {
      this.renderAnnotationMarkers(this.store.get());
    });
  }
  disconnectedCallback() {
    this.overlay.removeEventListener("mouseenter", this.onMouseEnter), this.overlay.removeEventListener("mouseleave", this.onMouseLeave);
  }
  updateCard({
    card: e,
    rect: n,
    handlers: t
  }) {
    this.store.update({
      card: e,
      targetRect: n,
      handlers: t
    });
  }
  dismissCard(e) {
    this.store.removeCardById(e.id);
  }
  dismissCards() {
    this.store.removeAllCard();
  }
}
window.customElements.get("textchecker-popoup-element") || window.customElements.define("textchecker-popoup-element", Be);
var z = { exports: {} }, xe;
function ht() {
  if (xe) return z.exports;
  xe = 1;
  const i = (e, n, t = {}) => {
    if (!Number.isFinite(n))
      throw new TypeError("Expected `wait` to be a finite number");
    let r, s, l = [];
    return function(...c) {
      return new Promise((a) => {
        const u = t.leading && !s;
        clearTimeout(s), s = setTimeout(() => {
          s = null;
          const p = t.leading ? r : e.apply(this, c);
          for (a of l)
            a(p);
          l = [];
        }, n), u ? (r = e.apply(this, c), a(r)) : l.push(a);
      });
    };
  };
  return z.exports = i, z.exports.default = i, z.exports;
}
var pt = ht();
const ft = /* @__PURE__ */ Ve(pt), Ce = localStorage.DEBUG ?? "", gt = Ce === "*" ? Ce.startsWith("@textlint") : !1, S = (...i) => {
  gt && console.log("[textchecker-element]", ...i);
}, mt = () => {
  let i = !1;
  return {
    onComposition: i,
    handleEvent: (e) => {
      e.type === "compositionend" ? i = !1 : e.type === "compositionstart" && (i = !0);
    }
  };
}, vt = (i) => {
  const e = new Be(i);
  return document.body.append(e), e;
};
function xt(i) {
  const e = window.getComputedStyle(i);
  if (e.display === "none" || e.visibility === "hidden")
    return !1;
  const n = i.getBoundingClientRect();
  return n.height === 0 || n.width === 0 ? !1 : n.top >= 0 && n.left >= 0 && n.bottom <= (window.innerHeight || document.documentElement.clientHeight) && n.right <= (window.innerWidth || document.documentElement.clientWidth);
}
const Ct = ({
  textAreaElement: i,
  lintingDebounceMs: e,
  lintEngine: n
}) => {
  if (!i)
    return S("Can not attach. No textarea", i), () => {
    };
  if (i.readOnly)
    return S("Can not attach textarea that is readonly", i), () => {
    };
  if (i.dataset.attachedTextCheckerElement === "true")
    return S("Can not attach textarea that is already attached", i), () => {
    };
  const t = () => {
    S("dismissCards", {
      textCheckerPopup: r.isHovering,
      textChecker: s.isHovering,
      textCheckerF: s.isFocus
    }), !r.isHovering && !s.isHovering && !s.isFocus && (r.dismissCards(), s.resetHoverState());
  }, r = vt({
    onLeave() {
      t();
    }
  }), s = new Ae({
    targetElement: i,
    hoverPadding: 20,
    onLeave() {
      setTimeout(t, 500);
    }
  });
  i.before(s);
  const l = mt(), c = ft(async () => {
    if (!xt(i) || l.onComposition)
      return;
    const h = i.value, g = await n.lintText({
      text: h
    });
    S("lint results", g);
    const x = async (v, m) => {
      const C = i.value;
      C === h && C !== v && (i.value = v, await a(), r.dismissCard(m));
    }, f = g.flatMap((v) => v.messages.map((m) => {
      var w;
      const C = m.range ?? ((w = m.fix) == null ? void 0 : w.range) ?? [m.index, m.index + 1], b = {
        id: `${m.ruleId}::${C[0]}-${C[1]}`,
        message: m.message,
        messageRuleId: m.ruleId,
        fixable: !!m.fix,
        suggestions: m.suggestions
      };
      let F = null;
      return {
        id: `${m.ruleId}::${C[0]}-${C[1]}`,
        start: C[0],
        end: C[1],
        onMouseEnter: ({ rectItem: _ }) => {
          S("annotation - onMouseEnter"), F && clearTimeout(F), r.updateCard({
            card: b,
            rect: {
              top: _.boxBorderWidth + _.boxMarginTop + _.boxPaddingTop + _.boxAbsoluteY + _.top + _.height,
              left: _.boxAbsoluteX + _.left,
              width: _.width,
              height: _.height
            },
            handlers: {
              async onFixText() {
                const y = await n.fixText({
                  text: h,
                  messages: [m]
                });
                await x(y.output, b);
              },
              async onApplySuggestion(y) {
                var W;
                const I = (W = m.suggestions) == null ? void 0 : W[y];
                if (!I)
                  return;
                const L = await n.fixText({
                  text: h,
                  messages: [{ ...m, fix: I.fix }]
                });
                await x(L.output, b);
              },
              async onFixAll() {
                const y = await n.fixText({
                  text: h,
                  messages: v.messages
                });
                await x(y.output, b);
              },
              async onFixRule() {
                const y = v.messages.filter(
                  (L) => L.ruleId === m.ruleId
                ), I = await n.fixText({
                  text: h,
                  messages: y
                });
                await x(I.output, b);
              },
              async onIgnore() {
                await n.ignoreText({
                  text: h,
                  message: m
                }), r.dismissCard(b), await a();
              },
              onSeeDocument() {
                const y = m.ruleId.includes("/") ? m.ruleId.split("/")[1] : m.ruleId;
                window.open(
                  `https://github.com/search?q=textlint ${encodeURIComponent(y)}`,
                  "_blank",
                  "noopener"
                );
              }
            }
          });
        },
        async onMouseLeave({ rectItem: _ }) {
          try {
            S("annotation - onMouseLeave"), F = setTimeout(() => {
              const y = s.isHoverRectItem(_);
              S("dismiss", {
                textCheckerPopup: r.isHovering,
                isRectElementHover: y
              }), !(r.isHovering || y) && r.dismissCard(b);
            }, 500);
          } catch (y) {
            S("Abort dismiss popup", y);
          }
        }
      };
    }));
    S("annotations", f), s.updateAnnotations(f);
  }, e), a = async () => {
    try {
      await c();
    } catch (h) {
      S("update error", h), s.updateAnnotations([]);
    }
  }, u = new ResizeObserver(() => {
    S("ResizeObserver do update"), r.dismissCards(), s.resetAnnotations(), a();
  });
  u.observe(i);
  const p = () => {
    r.dismissCards(), s.resetAnnotations(), a();
  }, o = () => {
    r.dismissCards(), a();
  }, d = (h) => {
    h.relatedTarget === s || h.relatedTarget === r || r.dismissCards();
  };
  return i.addEventListener("compositionstart", l), i.addEventListener("compositionend", l), i.addEventListener("input", c), i.addEventListener("focus", o), i.addEventListener("blur", d), i.addEventListener("focusout", t), window.addEventListener("scroll", p), i.addEventListener("scroll", p), a(), () => {
    window.removeEventListener("scroll", p), i.removeEventListener("scroll", p), i.removeEventListener("compositionstart", l), i.removeEventListener("compositionend", l), i.removeEventListener("input", c), i.removeEventListener("focus", o), i.removeEventListener("blur", d), u.disconnect();
  };
};
var X = {}, H = {}, D = { exports: {} }, Y, ye;
function yt() {
  if (ye) return Y;
  ye = 1;
  var i = 1e3, e = i * 60, n = e * 60, t = n * 24, r = t * 7, s = t * 365.25;
  Y = function(p, o) {
    o = o || {};
    var d = typeof p;
    if (d === "string" && p.length > 0)
      return l(p);
    if (d === "number" && isFinite(p))
      return o.long ? a(p) : c(p);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(p)
    );
  };
  function l(p) {
    if (p = String(p), !(p.length > 100)) {
      var o = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        p
      );
      if (o) {
        var d = parseFloat(o[1]), h = (o[2] || "ms").toLowerCase();
        switch (h) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return d * s;
          case "weeks":
          case "week":
          case "w":
            return d * r;
          case "days":
          case "day":
          case "d":
            return d * t;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return d * n;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return d * e;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return d * i;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return d;
          default:
            return;
        }
      }
    }
  }
  function c(p) {
    var o = Math.abs(p);
    return o >= t ? Math.round(p / t) + "d" : o >= n ? Math.round(p / n) + "h" : o >= e ? Math.round(p / e) + "m" : o >= i ? Math.round(p / i) + "s" : p + "ms";
  }
  function a(p) {
    var o = Math.abs(p);
    return o >= t ? u(p, o, t, "day") : o >= n ? u(p, o, n, "hour") : o >= e ? u(p, o, e, "minute") : o >= i ? u(p, o, i, "second") : p + " ms";
  }
  function u(p, o, d, h) {
    var g = o >= d * 1.5;
    return Math.round(p / d) + " " + h + (g ? "s" : "");
  }
  return Y;
}
var J, be;
function bt() {
  if (be) return J;
  be = 1;
  function i(e) {
    t.debug = t, t.default = t, t.coerce = u, t.disable = c, t.enable = s, t.enabled = a, t.humanize = yt(), t.destroy = p, Object.keys(e).forEach((o) => {
      t[o] = e[o];
    }), t.names = [], t.skips = [], t.formatters = {};
    function n(o) {
      let d = 0;
      for (let h = 0; h < o.length; h++)
        d = (d << 5) - d + o.charCodeAt(h), d |= 0;
      return t.colors[Math.abs(d) % t.colors.length];
    }
    t.selectColor = n;
    function t(o) {
      let d, h = null, g, x;
      function f(...v) {
        if (!f.enabled)
          return;
        const m = f, C = Number(/* @__PURE__ */ new Date()), b = C - (d || C);
        m.diff = b, m.prev = d, m.curr = C, d = C, v[0] = t.coerce(v[0]), typeof v[0] != "string" && v.unshift("%O");
        let F = 0;
        v[0] = v[0].replace(/%([a-zA-Z%])/g, (_, y) => {
          if (_ === "%%")
            return "%";
          F++;
          const I = t.formatters[y];
          if (typeof I == "function") {
            const L = v[F];
            _ = I.call(m, L), v.splice(F, 1), F--;
          }
          return _;
        }), t.formatArgs.call(m, v), (m.log || t.log).apply(m, v);
      }
      return f.namespace = o, f.useColors = t.useColors(), f.color = t.selectColor(o), f.extend = r, f.destroy = t.destroy, Object.defineProperty(f, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => h !== null ? h : (g !== t.namespaces && (g = t.namespaces, x = t.enabled(o)), x),
        set: (v) => {
          h = v;
        }
      }), typeof t.init == "function" && t.init(f), f;
    }
    function r(o, d) {
      const h = t(this.namespace + (typeof d > "u" ? ":" : d) + o);
      return h.log = this.log, h;
    }
    function s(o) {
      t.save(o), t.namespaces = o, t.names = [], t.skips = [];
      const d = (typeof o == "string" ? o : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const h of d)
        h[0] === "-" ? t.skips.push(h.slice(1)) : t.names.push(h);
    }
    function l(o, d) {
      let h = 0, g = 0, x = -1, f = 0;
      for (; h < o.length; )
        if (g < d.length && (d[g] === o[h] || d[g] === "*"))
          d[g] === "*" ? (x = g, f = h, g++) : (h++, g++);
        else if (x !== -1)
          g = x + 1, f++, h = f;
        else
          return !1;
      for (; g < d.length && d[g] === "*"; )
        g++;
      return g === d.length;
    }
    function c() {
      const o = [
        ...t.names,
        ...t.skips.map((d) => "-" + d)
      ].join(",");
      return t.enable(""), o;
    }
    function a(o) {
      for (const d of t.skips)
        if (l(o, d))
          return !1;
      for (const d of t.names)
        if (l(o, d))
          return !0;
      return !1;
    }
    function u(o) {
      return o instanceof Error ? o.stack || o.message : o;
    }
    function p() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    return t.enable(t.load()), t;
  }
  return J = i, J;
}
var we;
function wt() {
  return we || (we = 1, (function(i, e) {
    e.formatArgs = t, e.save = r, e.load = s, e.useColors = n, e.storage = l(), e.destroy = /* @__PURE__ */ (() => {
      let a = !1;
      return () => {
        a || (a = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), e.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function n() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
        return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
        return !1;
      let a;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && (a = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(a[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function t(a) {
      if (a[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + a[0] + (this.useColors ? "%c " : " ") + "+" + i.exports.humanize(this.diff), !this.useColors)
        return;
      const u = "color: " + this.color;
      a.splice(1, 0, u, "color: inherit");
      let p = 0, o = 0;
      a[0].replace(/%[a-zA-Z%]/g, (d) => {
        d !== "%%" && (p++, d === "%c" && (o = p));
      }), a.splice(o, 0, u);
    }
    e.log = console.debug || console.log || (() => {
    });
    function r(a) {
      try {
        a ? e.storage.setItem("debug", a) : e.storage.removeItem("debug");
      } catch {
      }
    }
    function s() {
      let a;
      try {
        a = e.storage.getItem("debug") || e.storage.getItem("DEBUG");
      } catch {
      }
      return !a && typeof process < "u" && "env" in process && (a = process.env.DEBUG), a;
    }
    function l() {
      try {
        return localStorage;
      } catch {
      }
    }
    i.exports = bt()(e);
    const { formatters: c } = i.exports;
    c.j = function(a) {
      try {
        return JSON.stringify(a);
      } catch (u) {
        return "[UnexpectedJSONParseError]: " + u.message;
      }
    };
  })(D, D.exports)), D.exports;
}
var Fe;
function Ft() {
  if (Fe) return H;
  Fe = 1;
  var i = H && H.__importDefault || function(u) {
    return u && u.__esModule ? u : { default: u };
  };
  Object.defineProperty(H, "__esModule", { value: !0 }), H.applyFixesToText = l, H.applyFixesToSourceCode = c, H.revertSourceCode = a;
  const n = (0, i(wt()).default)("textlint:source-code-fixer"), t = "\uFEFF";
  function r(u, p) {
    const o = u.line - p.line;
    return o === 0 ? u.column - p.column : o;
  }
  function s(u) {
    return JSON.parse(JSON.stringify(u));
  }
  function l(u, p) {
    const o = u.charCodeAt(0) === 65279;
    return c({
      // `applyFixesToSourceCode` writes the BOM from `hasBOM`, so the text it is given must not carry one too,
      // as `TextlintSourceCodeImpl` keeps it apart from the text. Ranges are counted without the BOM
      text: o ? u.slice(1) : u,
      hasBOM: o
    }, p).output;
  }
  function c(u, p) {
    n("Applying fixes");
    const o = u.text, d = [], h = [], g = p.slice(), x = [];
    let f = o.length, v = u.hasBOM ? t : "";
    if (g.forEach((m) => {
      m && m.fix !== void 0 ? x.push(m) : d.push(m);
    }), x.length) {
      n("Found fixes to apply"), x.sort((b, F) => F.fix.range[1] - b.fix.range[1] || F.fix.range[0] - b.fix.range[0]);
      const m = [];
      let C = o.length;
      return x.forEach((b) => {
        const F = b.fix;
        let w = F.range[0];
        const _ = F.range[1];
        let y = F.text;
        if (_ <= f && w <= f) {
          w < 0 && (v = "", w = 0), w === 0 && y[0] === t && (v = t, y = y.slice(1));
          const I = Math.max(w, _);
          m.push(o.slice(I, C), y), C = w, f = w;
          const L = s(b);
          L.fix = {
            range: [w, w + y.length],
            text: o.slice(w, I)
          }, h.push(L);
        } else
          d.push(b);
      }), m.push(o.slice(0, C)), {
        fixed: !0,
        messages: g,
        // have order
        applyingMessages: h.reverse(),
        // have order
        remainingMessages: d.sort(r),
        // have not order
        output: v + m.reverse().join("")
      };
    } else
      return n("No fixes to apply"), {
        fixed: !1,
        messages: g,
        applyingMessages: h,
        remainingMessages: d,
        output: v + o
      };
  }
  function a(u, p) {
    n("Restore applied fixes");
    let o = u.text;
    return p.forEach((d) => {
      const h = {
        text: o,
        hasBOM: u.hasBOM
      };
      o = c(h, [d]).output;
    }), o;
  }
  return H;
}
var _e;
function _t() {
  return _e || (_e = 1, (function(i) {
    Object.defineProperty(i, "__esModule", { value: !0 }), i.revertSourceCode = i.applyFixesToSourceCode = i.applyFixesToText = void 0;
    var e = /* @__PURE__ */ Ft();
    Object.defineProperty(i, "applyFixesToText", { enumerable: !0, get: function() {
      return e.applyFixesToText;
    } }), Object.defineProperty(i, "applyFixesToSourceCode", { enumerable: !0, get: function() {
      return e.applyFixesToSourceCode;
    } }), Object.defineProperty(i, "revertSourceCode", { enumerable: !0, get: function() {
      return e.revertSourceCode;
    } });
  })(X)), X;
}
var Lt = /* @__PURE__ */ _t();
const Le = document.querySelector("#js-status"), V = (i) => {
  Le && (Le.textContent = i);
}, Tt = (i) => {
  let e = null;
  const n = new Promise((t) => {
    e = t;
  });
  return i.addEventListener(
    "message",
    function(t) {
      const r = t.data;
      r.command === "init" && e && e(r.metadata);
    },
    {
      once: !0
    }
  ), {
    ready() {
      return n;
    }
  };
}, Te = () => crypto.randomUUID(), Et = ({ worker: i, ext: e }) => ({
  lintText: async ({ text: r }) => {
    V("linting...");
    const s = new AbortController(), l = new Promise((c, a) => {
      const u = Te();
      return i.addEventListener(
        "message",
        (p) => {
          const o = p.data;
          o.command === "error" && (!("id" in o) || o.id === u) ? a(o.error) : o.command === "lint:result" && o.id === u && c([o.result]);
        },
        { signal: s.signal }
      ), i.postMessage({
        id: u,
        command: "lint",
        text: r,
        ext: e
      });
    });
    return l.then(() => {
      V("linted");
    }).catch(() => {
      V("failed to lint");
    }).finally(() => {
      s.abort();
    }), l;
  },
  fixText: async ({
    text: r,
    message: s
  }) => {
    V("fixing...");
    const l = new AbortController(), c = new Promise((a, u) => {
      const p = Te();
      return i.addEventListener(
        "message",
        (o) => {
          const d = o.data;
          d.command === "error" && (!("id" in d) || d.id === p) ? u(d.error) : d.command === "fix:result" && d.id === p && a(d.result);
        },
        { signal: l.signal }
      ), i.postMessage({
        id: p,
        command: "fix",
        text: r,
        ruleId: s == null ? void 0 : s.ruleId,
        ext: e
      });
    });
    return c.then(() => {
      V("fixed");
    }).catch(() => {
      V("failed to fix");
    }).finally(() => {
      l.abort();
    }), c;
  }
});
function A(i) {
  return i.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
async function St(i) {
  var d;
  const e = new Worker(i), n = Tt(e), t = new URL(location.href).searchParams.get("text"), r = document.querySelectorAll("textarea"), s = Et({ worker: e, ext: ".md" }), l = await n.ready(), c = /* @__PURE__ */ new Map(), a = (h, g) => {
    var f;
    const x = g.range ?? ((f = g == null ? void 0 : g.fix) == null ? void 0 : f.range) ?? [g.index, g.index + 1];
    return h.slice(x[0], x[1]);
  }, u = ({ text: h, message: g }) => {
    const x = c.get(g.ruleId);
    return x ? x.has(a(h, g)) : !1;
  }, p = {
    async lintText({ text: h }) {
      return (await s.lintText({ text: h })).map((x) => ({
        filePath: x.filePath,
        messages: x.messages.filter((f) => !u({ text: h, message: f }))
      }));
    },
    async fixText({ text: h, messages: g }) {
      const x = g.filter((f) => !u({ text: h, message: f }));
      return {
        output: Lt.applyFixesToText(h, x)
      };
    },
    async ignoreText({ text: h, message: g }) {
      const x = c.get(g.ruleId) ?? /* @__PURE__ */ new Set();
      return x.add(a(h, g)), c.set(g.ruleId, x), !0;
    }
  };
  r.forEach((h) => {
    t && (h.value = t), Ct({
      textAreaElement: h,
      lintingDebounceMs: 200,
      lintEngine: p
    });
  });
  const o = document.createElement("div");
  o.innerHTML = `
<h3>Script metadata</h3>
<ul>
    ${Object.entries(l).map(([h, g]) => {
    const x = (f, v) => f === "homepage" ? `<a href="${A(v)}">${A(v)}</a>` : typeof v == "object" ? `<pre>${A(JSON.stringify(v, null, 4))}</pre>` : A(v);
    return `<dt>${A(h)}</dt><dd>${x(h, g)}</dd>`;
  }).join(`
`)}
</ul>`, (d = document.querySelector("#metadata")) == null || d.append(o);
}
export {
  St as run
};
