// @ts-nocheck
// ★ V48: WHILE RENDERING, the Google fonts come from public/fonts/gf (scratchpad/fontfetch.cjs) instead of the network.
//   (It did NOT end the "world waits for fonts" stalls: one more came with local files; see the two holds in Main.tsx.) The Studio keeps the network addresses. Must be the FIRST import of src/index.ts.
import { getRemotionEnvironment, staticFile } from "remotion";
if (typeof window !== "undefined" && typeof window.FontFace !== "undefined" && getRemotionEnvironment().isRendering) {
  const Real = window.FontFace;
  window.FontFace = class extends Real {
    constructor(family, src, d) { super(family, typeof src === "string" ? src.replace(/url\(https:\/\/fonts\.gstatic\.com\/[^)]*\/([^/)]+)\)/g, (_, n) => `url(${staticFile("fonts/gf/" + n)})`) : src, d); }
  };
}
export {};
