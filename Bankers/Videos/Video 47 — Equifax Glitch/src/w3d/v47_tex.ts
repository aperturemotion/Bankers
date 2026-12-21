// @ts-nocheck
// ★ V46 BuffettCash, builder V — THE VAULT's PRINT (canvas, deterministic, drawn through kit.canvasTex / fontSafeDraw only).
//   · markTex()          the BERKSHIRE HATHAWAY INC. wordmark (serif capitals, wide tracking) as inlaid brass letters (alpha for alphaTest)
//   · sealDraw()         the Department of the Treasury seal (ring text THE DEPARTMENT OF THE TREASURY 1789, the shield: scales on top,
//                        the chevron with 13 stars, the key below)
//   · billStackTop/Side  the top and sides of a pallet tier of banded $100 bundles (6 × 18 bundles, 87 layers) — the real $100 scan
//   · tbrick*            a T-bill brick: 2 × 5 bundles × 20 layers with a paper strap printed with the Treasury seal
//   · bandTex()          the paper band round the front stack: $352 BILLION
//   · counterTex(v)      the split-flap counter: $<v>M over PER DAY (cached per integer value)
//   · plateTex(key,...)  engraved brass plates: DEC 1, 2026 · GREG ABEL / CEO · SINCE JAN 1, 2026
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { aud } from "../bnx/aud";
import { canvasTex, rnd } from "./kit";
import { FIGURE, BODY, SERIF } from "./fonts3d";

// ── the $100 scan, loaded once (module level); textures that draw it wait for it ─────────────────────────────────────────────
const IMG = { img: null, ok: false, waiters: [] };
if (typeof document !== "undefined") {
  const img = new Image(), h = delayRender("v47 bill100");
  img.onload = () => { IMG.ok = true; for (const w of IMG.waiters) try { w(); } catch (e) {} IMG.waiters = []; continueRender(h); };
  img.onerror = () => { IMG.ok = true; continueRender(h); };
  img.src = aud("bill100.png");
  IMG.img = img;
}
const cache = new Map();
/** like canvasTex, but redrawn once the $100 scan has loaded (no house fonts used in these) */
const billCanvasTex = (key, w, h, draw) => {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const run = () => { const g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; };
  if (IMG.ok) run(); else { run(); const hd = delayRender("v47 " + key); IMG.waiters.push(() => { run(); continueRender(hd); }); }
  cache.set(key, t);
  return t;
};
export const STRAP = { c0: "#C49A3C", c1: "#D8B256" };   // the ABA mustard strap of 100 × $100 (printed plain here: no figure on it)
const EDGE = "#DCE2D3";

// one bundle's face (the note with the strap round its middle) into the rect
const bundleFace = (g, x, y, w, h, k) => {
  g.fillStyle = "#E9ECE6"; g.fillRect(x, y, w, h);
  if (IMG.img && IMG.ok) try { g.drawImage(IMG.img, x + (rnd(k) - 0.5) * 2, y + (rnd(k + 1) - 0.5) * 2, w, h); } catch (e) {}
  const sw = w * 0.22, sx = x + (w - sw) / 2;
  const gr = g.createLinearGradient(sx, 0, sx + sw, 0); gr.addColorStop(0, STRAP.c0); gr.addColorStop(0.5, STRAP.c1); gr.addColorStop(1, STRAP.c0);
  g.fillStyle = gr; g.fillRect(sx, y, sw, h);
  g.fillStyle = "rgba(255,255,240,0.6)"; g.fillRect(sx + sw * 0.08, y, Math.max(1, sw * 0.03), h); g.fillRect(sx + sw * 0.89, y, Math.max(1, sw * 0.03), h);
  // the bundle's soft edge and the dark seam to its neighbour
  g.strokeStyle = "rgba(20,30,25,0.55)"; g.lineWidth = Math.max(1.5, w * 0.008); g.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  const v = g.createLinearGradient(0, y, 0, y + h); v.addColorStop(0, "rgba(0,0,0,0.16)"); v.addColorStop(0.1, "rgba(0,0,0,0)"); v.addColorStop(0.9, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.18)");
  g.fillStyle = v; g.fillRect(x, y, w, h);
};
// rows of note edges (paper sheets edge-on), with the strap band on a bundle's long side
const edgeRow = (g, x, y, w, h, k, strap) => {
  g.fillStyle = EDGE; g.fillRect(x, y, w, h);
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(${rnd(k * 9 + i) < 0.5 ? "90,110,90" : "255,255,245"},${0.08 + rnd(k * 7 + i) * 0.12})`; g.fillRect(x, y + (i / 6) * h, w, Math.max(1, h / 9)); }
  if (strap) { const sw = w * 0.22, sx = x + (w - sw) / 2; g.fillStyle = STRAP.c0; g.fillRect(sx, y, sw, h); g.fillStyle = "rgba(255,240,200,0.3)"; g.fillRect(sx, y, sw, Math.max(1, h * 0.15)); }
  g.fillStyle = "rgba(35,45,38,0.55)"; g.fillRect(x, y + h - Math.max(1, h * 0.14), w, Math.max(1, h * 0.14));   // the gap under the bundle
  g.fillStyle = "rgba(35,45,38,0.45)"; g.fillRect(x + w - 1.5, y, 1.5, h);                                        // the seam to the next
};

// ── a pallet tier: 6 bundles across (x, 0.936 m) × 18 deep (z, 1.188 m) × 87 layers (0.95 m) ─────────────────────────────────────
export const TIER = { nx: 6, nz: 18, nl: 87, w: 0.936, d: 1.188, h: 0.948 };
export const stackTopTex = () => billCanvasTex("v47_stacktop", 1536, 1950, (g, w, h) => {
  const cw = w / TIER.nx, ch = h / TIER.nz;
  for (let i = 0; i < TIER.nx; i++) for (let j = 0; j < TIER.nz; j++) bundleFace(g, i * cw, j * ch, cw, ch, i * 31 + j * 7);
});
/** long: the x side (6 bundles' long sides per layer, with straps); else the z side (18 short ends per layer) */
export const stackSideTex = (long) => billCanvasTex("v47_stackside" + (long ? "L" : "S"), long ? 1024 : 1536, 1280, (g, w, h) => {
  const n = long ? TIER.nx : TIER.nz, cw = w / n, rh = h / TIER.nl;
  for (let l = 0; l < TIER.nl; l++) for (let i = 0; i < n; i++) edgeRow(g, i * cw + (rnd(l * 13 + i) - 0.5) * 3, l * rh, cw, rh, l * 41 + i, long);
});

// ── the Department of the Treasury seal ─────────────────────────────────────────────────────────────────────────────────────
export const sealDraw = (g, cx, cy, r, ink = "#123A2A", paper = null) => {
  g.save(); g.translate(cx, cy);
  if (paper) { g.fillStyle = paper; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = ink; g.fillStyle = ink;
  g.lineWidth = r * 0.05; g.beginPath(); g.arc(0, 0, r * 0.97, 0, Math.PI * 2); g.stroke();
  g.lineWidth = r * 0.022; g.beginPath(); g.arc(0, 0, r * 0.7, 0, Math.PI * 2); g.stroke();
  // the ring text, round the top, and 1789 at the foot
  const ringText = (txt, rad, a0, a1, size) => {
    g.font = `700 ${size}px ${BODY}`; g.textAlign = "center"; g.textBaseline = "middle";
    const n = txt.length;
    for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * (i + 0.5)) / n; g.save(); g.rotate(a); g.translate(0, -rad); g.fillText(txt[i], 0, 0); g.restore(); }
  };
  ringText("THE DEPARTMENT OF THE TREASURY", r * 0.835, -Math.PI * 0.78, Math.PI * 0.78, r * 0.15);
  g.font = `700 ${r * 0.17}px ${BODY}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("1789", 0, r * 0.835);
  // dots between the end of the ring text and 1789
  for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * 0.835 * Math.sin(Math.PI * 0.86), r * 0.835 * Math.cos(Math.PI * 0.14), r * 0.03, 0, Math.PI * 2); g.fill(); }
  // the shield: a flat top, sides curving to a point
  const S = r * 0.62;
  const shield = () => { g.beginPath(); g.moveTo(-S * 0.62, -S * 0.78); g.lineTo(S * 0.62, -S * 0.78); g.lineTo(S * 0.62, S * 0.1); g.quadraticCurveTo(S * 0.6, S * 0.68, 0, S * 0.95); g.quadraticCurveTo(-S * 0.6, S * 0.68, -S * 0.62, S * 0.1); g.closePath(); };
  shield(); g.lineWidth = r * 0.03; g.stroke();
  g.save(); shield(); g.clip();
  // the chevron (a broad inverted V band) with 13 stars
  const cyv = -S * 0.12, cw = S * 0.2;
  g.beginPath(); g.moveTo(-S * 0.7, cyv + S * 0.38); g.lineTo(0, cyv - S * 0.22); g.lineTo(S * 0.7, cyv + S * 0.38); g.lineTo(S * 0.7, cyv + S * 0.38 + cw); g.lineTo(0, cyv - S * 0.22 + cw); g.lineTo(-S * 0.7, cyv + S * 0.38 + cw); g.closePath(); g.fill();
  const star = (x, y, rr) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? rr * 0.42 : rr; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); g.fill(); };
  const prevFill = g.fillStyle; g.fillStyle = paper ?? "#F2EEDC";
  for (let i = 0; i < 13; i++) { const t = (i - 6) / 6, x = t * S * 0.62, y = cyv - S * 0.22 + cw / 2 + Math.abs(t) * S * 0.6 * (0.62 / 0.7); star(x, y, S * 0.045); }
  g.fillStyle = prevFill;
  // the scales (balance) in the top field
  const by = -S * 0.56;
  g.lineWidth = r * 0.022; g.beginPath(); g.moveTo(-S * 0.36, by); g.lineTo(S * 0.36, by); g.stroke();
  g.beginPath(); g.moveTo(0, by - S * 0.1); g.lineTo(0, by + S * 0.16); g.stroke();
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(s * S * 0.36, by); g.lineTo(s * S * 0.25, by + S * 0.17); g.moveTo(s * S * 0.36, by); g.lineTo(s * S * 0.47, by + S * 0.17); g.stroke();
    g.beginPath(); g.arc(s * S * 0.36, by + S * 0.17, S * 0.11, 0, Math.PI); g.fill();
  }
  // the key in the lower field
  const ky = S * 0.42;
  g.lineWidth = r * 0.026; g.beginPath(); g.arc(-S * 0.2, ky, S * 0.08, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(-S * 0.12, ky); g.lineTo(S * 0.26, ky); g.stroke();
  g.fillRect(S * 0.14, ky, S * 0.04, S * 0.1); g.fillRect(S * 0.21, ky, S * 0.04, S * 0.13);
  g.restore();
  g.restore();
};

// ── a T-bill brick: 3 bundles across (x 0.468) × 5 deep (z 0.33) × 20 layers (y 0.218), a paper Treasury strap round its middle ───
export const TB = { w: 0.468, d: 0.33, h: 0.218, sw: 0.15 };   // 3 bundles across (0.468), 5 deep (0.33), 20 layers
export const tbTopTex = () => billCanvasTex("v47_tbtop3", 768, 544, (g, w, h) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) bundleFace(g, i * w / 3, j * h / 5, w / 3, h / 5, 300 + i * 11 + j); });
export const tbSideTex = (long) => billCanvasTex("v47_tbside3" + (long ? "L" : "S"), 512, 384, (g, w, h) => {
  const n = long ? 3 : 5, cw = w / n, rh = h / 20;
  for (let l = 0; l < 20; l++) for (let i = 0; i < n; i++) edgeRow(g, i * cw, l * rh, cw, rh, 500 + l * 7 + i, long);
});
/** the strap's paper: cream, the seal in green ink and US TREASURY (canvas x = across the strap, y = round it) */
export const tbStrapTex = (face) => canvasTex("v47_tbstrap_" + face, 512, 1024, (g, w, h) => {
  g.fillStyle = "#EFE9D6"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,110,80" : "255,255,250"},${rnd(i + 1) * 0.08})`; g.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1, 2 + rnd(i + 4) * 4); }
  g.fillStyle = "#1F5A3C"; g.fillRect(18, 0, 10, h); g.fillRect(w - 28, 0, 10, h);
  if (face === "top") {
    sealDraw(g, w / 2, h * 0.42, w * 0.4, "#1C5536");
    g.fillStyle = "#1C5536"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `800 ${w * 0.1}px ${BODY}`;
    g.fillText("US TREASURY", w / 2, h * 0.82);
  } else {
    sealDraw(g, w / 2, h / 2, w * 0.36, "#1C5536");
  }
});

// ── the band round the front stack: $352 BILLION (the print alone, for the fade-in decal) ───────────────────────────────────────
export const BAND = { w: 2.86, h: 0.82 };
export const bandPaperTex = () => canvasTex("v47_bandpaper", 1024, 256, (g, w, h) => {
  g.fillStyle = "#F1ECDD"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${rnd(i) < 0.5 ? "130,120,90" : "255,255,250"},${rnd(i + 1) * 0.07})`; g.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1, 1 + rnd(i + 4) * 3); }
  g.fillStyle = "#0B2547"; g.fillRect(0, h * 0.06, w, h * 0.035); g.fillRect(0, h * 0.905, w, h * 0.035);
});
export const bandInkTex = () => canvasTex("v47_bandink", 4096, 988, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.fillStyle = "#0B2547"; g.textAlign = "center"; g.textBaseline = "alphabetic";
  g.font = `400 ${Math.round(h * 0.74)}px ${FIGURE}`;
  if ("letterSpacing" in g) g.letterSpacing = `${Math.round(h * 0.02)}px`;
  const mw = g.measureText("$352 BILLION").width, k = Math.min(1, (w * 0.94) / mw);
  g.save(); g.translate(w / 2, h * 0.5 + h * 0.74 * 0.36); g.scale(k, 1); g.fillText("$352 BILLION", 0, 0); g.restore();
});

// ── the wordmark: BERKSHIRE HATHAWAY INC. in brass serif capitals (alpha cut-out for alphaTest; a darker engraved outline) ─────────
export const MARK = { w: 4.3, h: 0.42 };
export const markTex = () => canvasTex("v47_mark", 4096, 400, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.textAlign = "center"; g.textBaseline = "middle";
  const size = Math.round(h * 0.78);
  g.font = `400 ${size}px ${SERIF}`;
  if ("letterSpacing" in g) g.letterSpacing = `${Math.round(size * 0.1)}px`;
  // fit the width
  const mw = g.measureText("BERKSHIRE HATHAWAY INC.").width, k = Math.min(1, (w * 0.97) / mw);
  g.save(); g.translate(w / 2, h * 0.54); g.scale(k, 1);
  const gr = g.createLinearGradient(0, -size / 2, 0, size / 2); gr.addColorStop(0, "#F3D995"); gr.addColorStop(0.5, "#C99A45"); gr.addColorStop(1, "#8E6524");
  g.lineWidth = size * 0.05; g.strokeStyle = "#5A3E12"; g.strokeText("BERKSHIRE HATHAWAY INC.", 0, 0);
  g.fillStyle = gr; g.fillText("BERKSHIRE HATHAWAY INC.", 0, 0);
  g.restore();
});

// ── engraved brass plates: the plate's brass (canvas colour over the brass PBR) and the engraving as a separate ink decal ──────────
const brassBase = (g, w, h, seed) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#D9B466"); gr.addColorStop(0.5, "#B98E3E"); gr.addColorStop(1, "#9C7430");
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(seed + i) < 0.5 ? "90,60,15" : "255,240,200"},${rnd(seed + i + 1) * 0.08})`; g.fillRect(0, rnd(seed + i + 2) * h, w, 1); }
  // a bevel line inset from the edge
  g.strokeStyle = "rgba(80,55,15,0.7)"; g.lineWidth = h * 0.025; g.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
};
export const brassPlateTex = (key, w, h) => canvasTex("v47_brass_" + key, w, h, (g, W, H) => brassBase(g, W, H, key.length * 17));
/** the engraving only (transparent elsewhere): lines = [{ t, size (fraction of h), y (fraction), font: "fig"|"body"|"serif" }] */
export const engraveTex = (key, w, h, lines) => canvasTex("v47_eng_" + key, w, h, (g, W, H) => {
  g.clearRect(0, 0, W, H);
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const L of lines) {
    const px = Math.round(H * L.size);
    g.font = L.font === "fig" ? `400 ${px}px ${FIGURE}` : L.font === "serif" ? `400 ${px}px ${SERIF}` : `800 ${px}px ${BODY}`;
    if ("letterSpacing" in g) g.letterSpacing = `${Math.round(px * (L.track ?? 0.04))}px`;
    const mw = g.measureText(L.t).width, k = Math.min(1, (W * 0.9) / mw);
    g.save(); g.translate(W / 2, H * L.y); g.scale(k, 1);
    g.fillStyle = "rgba(255,236,190,0.55)"; g.fillText(L.t, px * 0.012, px * 0.02);   // the lit lower lip of the cut
    g.fillStyle = "#24180A"; g.fillText(L.t, 0, 0);
    g.restore();
  }
});

// ── the split-flap counter: 4 big flaps ($, two digits, M) over 7 small ones (PER DAY), cached per integer value ─────────────────
export const COUNTER = { w: 2.2, h: 1.1 };
export const counterTex = (v) => canvasTex("v47_counter_" + v, 1600, 800, (g, w, h) => {
  g.fillStyle = "#0E1218"; g.fillRect(0, 0, w, h);
  const s = String(v), top = s.length === 1 ? [" ", "$", s, "M"] : ["$", s[0], s[1], "M"];   // right-aligned: [ ][$][5][M]
  const flap = (x, y, fw, fh, ch, size, font) => {
    const gr = g.createLinearGradient(0, y, 0, y + fh); gr.addColorStop(0, "#2A3140"); gr.addColorStop(0.5, "#1C222D"); gr.addColorStop(0.5, "#151A23"); gr.addColorStop(1, "#202733");
    g.fillStyle = gr; g.beginPath(); g.roundRect ? g.roundRect(x, y, fw, fh, fh * 0.05) : g.rect(x, y, fw, fh); g.fill();
    if (ch !== " ") { g.fillStyle = "#F4F1E6"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `400 ${size}px ${font}`; g.fillText(ch, x + fw / 2, y + fh * 0.53); }
    g.fillStyle = "#06080C"; g.fillRect(x, y + fh / 2 - fh * 0.012, fw, fh * 0.024);   // the split
    g.fillStyle = "rgba(255,255,255,0.06)"; g.fillRect(x, y, fw, fh * 0.04);
    g.fillStyle = "#3A4250"; g.fillRect(x - fw * 0.03, y + fh / 2 - fh * 0.05, fw * 0.03, fh * 0.1); g.fillRect(x + fw, y + fh / 2 - fh * 0.05, fw * 0.03, fh * 0.1);   // the axle pins
  };
  const bw = w * 0.205, bh = h * 0.56, gap = w * 0.025, x0 = (w - (4 * bw + 3 * gap)) / 2;
  top.forEach((ch, i) => flap(x0 + i * (bw + gap), h * 0.05, bw, bh, ch, Math.round(bh * 0.82), FIGURE));
  const sw = w * 0.115, sh = h * 0.3, sg = w * 0.012, sx0 = (w - (7 * sw + 6 * sg)) / 2;
  "PER DAY".split("").forEach((ch, i) => flap(sx0 + i * (sw + sg), h * 0.66, sw, sh, ch, Math.round(sh * 0.74), FIGURE));
});
