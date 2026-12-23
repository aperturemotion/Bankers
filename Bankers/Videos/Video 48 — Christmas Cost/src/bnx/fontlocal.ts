// @ts-nocheck
// ★ V48: WHILE RENDERING, the Google fonts come from public/fonts/gf (scratchpad/fontfetch.cjs) instead of the network: one hung request held
//   "world waits for fonts" until the 4-minute timeout. The Studio keeps the network addresses. Must be the FIRST import of src/index.ts.
import { getRemotionEnvironment, staticFile } from "remotion";
if (typeof window !== "undefined" && typeof window.FontFace !== "undefined" && getRemotionEnvironment().isRendering) {
  const Real = window.FontFace;
  window.FontFace = class extends Real {
    constructor(family, src, d) { super(family, typeof src === "string" ? src.replace(/url\(https:\/\/fonts\.gstatic\.com\/[^)]*\/([^/)]+)\)/g, (_, n) => `url(${staticFile("fonts/gf/" + n)})`) : src, d); }
  };
}
export {};
