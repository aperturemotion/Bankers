// a do-nothing DOM for evaluating station modules in node (camera maths only)
const any = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "width" || k === "height" ? 64 : any()), apply: () => any(), construct: () => any(), set: () => true });
globalThis.document = { createElement: () => ({ width: 64, height: 64, getContext: () => any(), style: {} }), createElementNS: () => ({ width: 64, height: 64, getContext: () => any(), style: {}, addEventListener() {}, removeEventListener() {}, set src(v) {} }), fonts: { ready: new Promise(() => {}) } };
globalThis.Image = function () { return { set src(v) {}, addEventListener() {} }; };
globalThis.FontFace ??= function () { return { load: () => new Promise(() => {}) }; }; globalThis.document.fonts.add ??= () => {};
