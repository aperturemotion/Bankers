// @ts-nocheck
// ★ V41 builder H — THE DOMINO LINE's print and surfaces (canvas, drawn once the house fonts AND the $100 scan are in):
//   · noteFaceTex()        a block's big face: the real $100 scan (public/bill100.png) standing portrait, tinted the note's real colours
//                          (the cream-green paper, the blue 3-D security ribbon, the copper inkwell), the stack's edge shading
//   · edgeSideTex/edgeTopTex  the cut edges of ~1,000 notes: fine layered stripes, slight unevenness (some notes proud, some short)
//   · strapTex(i, big)     block i's gold paper strap (one canvas per near block): a currency-strap design — guilloche borders, rules,
//                          the date stamp (DEC 3 · 2026 …), $53,000,000 in Anton, FIFTY-THREE MILLION DOLLARS microprint, the glued seam
//   · strapAtlas()         the far blocks' straps: 96 cells (4 × 24) of the same design, one date each (h_blocks picks the cell per instance)
//   · goldFaceTex/goldBump the gold block's struck face: DEC 31 · 2034 in a sunk cartouche with a fine engraved border
//   · marbleTex()          the floor: polished black and deep-navy marble slabs (1.2 m), white-grey veins, hairline joints
//   · wallPanelTex(), damaskTex(), stoneTex()  the hall's dado panels, the blue damask above, the pale-blue stone of pilasters/cornice
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { FONTS_READY } from "../bnx/fonts";
import { aud } from "../bnx/aud";
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { BLK, STRAP, dateOf } from "./h_chain";

// ── the $100 scan, preloaded; canvases that compose it are drawn once it AND the fonts are in (V40 rev 3d) ───────────────────
const IMG = { img: null, ready: false, waiters: [] };
if (typeof document !== "undefined") {
  const img = new Image();
  const hd = delayRender("h img bill100");
  const done = () => FONTS_READY.then(() => { IMG.ready = true; IMG.waiters.splice(0).forEach((f) => f()); continueRender(hd); }, () => { IMG.ready = true; IMG.waiters.splice(0).forEach((f) => f()); continueRender(hd); });
  img.onload = done; img.onerror = done; img.src = aud("bill100.png");
  IMG.img = img;
}
/** a texture whose canvas is drawn when the scan + fonts are ready (a placeholder pale canvas until then; the frame is held anyway) */
const imgTexCache = new Map();
const imgTex = (key, w, h, draw) => {
  if (imgTexCache.has(key)) return imgTexCache.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const go = () => { const g = c.getContext("2d"); draw(g, w, h, IMG.img); t.needsUpdate = true; };
  if (IMG.ready) go(); else { const hd = delayRender("h tex " + key); IMG.waiters.push(() => { go(); continueRender(hd); }); }
  imgTexCache.set(key, t);
  return t;
};

// ── the note face (portrait: the note's left end at the BOTTOM of the block, so the portrait reads upright when tipped toward the line)
export const noteFaceTex = () => imgTex("h_noteface", 640, 1500, (c, w, h, img) => {
  c.fillStyle = "#E9ECE2"; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2);
  try { c.drawImage(img, -h / 2, -w / 2, h, w); } catch (e) {}
  c.restore();
  // the note's real colours over the grey scan: cream-green paper (multiply), the blue security ribbon, the copper bell-in-inkwell
  c.globalCompositeOperation = "multiply";
  c.fillStyle = "#E7EEDC"; c.fillRect(0, 0, w, h);
  // (portrait mapping: scan x → canvas y from the bottom; scan y → canvas x)
  const sx = (x) => h - (x / 900) * h, sy = (y) => (y / 379) * w;
  c.fillStyle = "rgba(90,140,215,0.85)"; c.fillRect(sy(0), sx(500), sy(379), sx(468) - sx(500));          // the ribbon (scan x 468–500)
  c.fillStyle = "rgba(205,140,80,0.75)"; c.fillRect(sy(232), sx(612), sy(300) - sy(232), sx(535) - sx(612)); // the inkwell (x 535–612, y 232–300)
  c.fillStyle = "rgba(180,200,170,0.35)"; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "source-over";
  // a gentle sheen variation (the outer note is never perfectly flat) and the stack's darker rim at the edges
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(20,30,20,0.16)"); g.addColorStop(0.05, "rgba(0,0,0,0)"); g.addColorStop(0.95, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(20,30,20,0.18)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const v = c.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "rgba(20,30,20,0.18)"); v.addColorStop(0.025, "rgba(0,0,0,0)"); v.addColorStop(0.975, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(20,30,20,0.2)");
  c.fillStyle = v; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,250" : "40,50,40"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 2, 1 + rnd(i + 5) * 3); }
});
// ── the cut edges: ~1,000 notes edge-on. side faces (u = along the thickness, v = height): vertical stripes; top: horizontal stripes
const edgeDraw = (vertical, seed) => (c, w, h) => {
  c.fillStyle = "#DCE3D4"; c.fillRect(0, 0, w, h);
  const n = 180, L = vertical ? w : h, along = vertical ? h : w;
  for (let i = 0; i < n; i++) {
    const p = (i / n) * L, k = rnd(i * 7.3 + seed), th = L / n;
    const col = k < 0.14 ? "rgba(110,132,104,0.26)" : k < 0.3 ? "rgba(255,255,246,0.35)" : k < 0.5 ? "rgba(150,170,150,0.16)" : "rgba(196,206,188,0.12)";
    c.fillStyle = col; if (vertical) c.fillRect(p, 0, th, along); else c.fillRect(0, p, along, th);
    c.fillStyle = `rgba(52,70,58,${0.12 + rnd(i * 3.1 + seed) * 0.2})`;
    if (vertical) c.fillRect(p + th * 0.7, 0, Math.max(0.7, th * 0.3), along); else c.fillRect(0, p + th * 0.7, along, Math.max(0.7, th * 0.3));
    // a few notes proud or short (a hand-squared stack): a short darker run along this note's edge
    for (let q = 0; q < 2; q++) if (rnd(i * 5 + q + seed) < 0.22) {
      const a0 = rnd(i + q * 17 + seed) * along, len = 20 + rnd(i + q * 3 + seed) * along * 0.25;
      c.fillStyle = rnd(i + q + 2) < 0.5 ? "rgba(30,44,36,0.22)" : "rgba(255,255,248,0.3)";
      if (vertical) c.fillRect(p, a0, th, len); else c.fillRect(a0, p, len, th);
    }
  }
  // the rounded fall-off at the faces' borders
  const g = vertical ? c.createLinearGradient(0, 0, w, 0) : c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "rgba(10,20,15,0.25)"); g.addColorStop(0.05, "rgba(0,0,0,0)"); g.addColorStop(0.95, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(10,20,15,0.25)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
};
export const edgeSideTex = () => canvasTex("h_edge_side", 256, 1024, edgeDraw(true, 3));
export const edgeTopTex = () => canvasTex("h_edge_top", 512, 256, edgeDraw(false, 11));

// ── the strap ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the band's perimeter (clockwise seen from above, from the middle of the −x side): −x half · corner · BACK (+z) · corner · +x · corner ·
// FRONT (−z) · corner · −x half. u = arc length / P. The back face's centre is at uB, the front's at uB + 0.5.
export const SB = (() => {
  const ws = BLK.W + 2 * BLK.ts, tsz = BLK.T + 2 * BLK.ts, rs = BLK.r + BLK.ts;
  const sw = ws - 2 * rs, st = tsz - 2 * rs, arc = (Math.PI / 2) * rs, P = 2 * sw + 2 * st + 4 * arc;
  return { ws, tsz, rs, sw, st, arc, P, uB: (st / 2 + arc + sw / 2) / P, uX: 0.5, faceU: sw / P, sideU: st / P };
})();
const INK = "#3B2A0A";
const guilloche = (c, x0, x1, y0, y1, s) => {
  // two interlaced bands of fine sine strands (the engraved security border of a currency strap)
  c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
  const hh = y1 - y0, cyy = (y0 + y1) / 2;
  for (let k = 0; k < 7; k++) {
    c.strokeStyle = `rgba(70,46,8,${0.32 + 0.06 * (k % 2)})`; c.lineWidth = 0.9 * s;
    c.beginPath();
    for (let x = x0; x <= x1; x += 2) { const t = (x - x0) / (22 * s); const y = cyy + Math.sin(t * Math.PI * 2 + k * 0.9) * hh * 0.36 * Math.cos(t * 0.5 + k); x === x0 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.stroke();
  }
  c.restore();
  c.fillStyle = "rgba(70,46,8,0.75)"; c.fillRect(x0, y0, x1 - x0, 1.6 * s); c.fillRect(x0, y1 - 1.6 * s, x1 - x0, 1.6 * s);
};
const paperGold = (c, w, h, s, seed) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#C99A3E"); g.addColorStop(0.5, "#E2B85C"); g.addColorStop(1, "#C3923A");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800 * s * s; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "255,240,200" : "120,80,20"},${rnd(i + 1 + seed) * 0.08})`; c.fillRect(rnd(i + 3 + seed) * w, rnd(i + 9 + seed) * h, 1 + rnd(i + 4) * 4 * s, 1); }
};
/** the strap print for one date, into the rectangle (0, 0, w, h) of canvas c (s = the px scale: 1 at 2048 wide) */
const strapDraw = (c, w, h, i, ox = 0, oy = 0) => {
  const s = w / 2048, D = i >= 0 ? dateOf(i) : { label: "" };
  c.save(); c.translate(ox, oy);
  paperGold(c, w, h, s, i * 13);
  const bandH = h * 0.075;
  guilloche(c, 0, w, 0, bandH, s); guilloche(c, 0, w, h - bandH, h, s);
  c.fillStyle = "rgba(70,46,8,0.55)"; c.fillRect(0, bandH + 4 * s, w, 1.2 * s); c.fillRect(0, h - bandH - 5 * s, w, 1.2 * s);
  const fit = (str, font, px, maxW) => { c.font = `${font.replace("PX", px)}`; const mw = c.measureText(str).width; if (mw > maxW) { px = px * maxW / mw; c.font = `${font.replace("PX", px)}`; } return px; };
  const face = (uc) => {
    const cx = uc * w, fw = SB.faceU * w;
    c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = INK;
    // the date stamp (the day this block is): heavy spaced caps in a double-ruled box — as large as the figure under it
    if ("letterSpacing" in c) c.letterSpacing = `${(4 * s).toFixed(1)}px`;
    const label = D.label;
    const dpx = fit(label || "DEC 00 · 0000", `800 PXpx ${BODY}`, h * 0.33, fw * 0.8);
    const tw = c.measureText(label || "DEC 00 · 0000").width, by = h * 0.125, bh = h * 0.335;
    c.strokeStyle = "rgba(59,42,10,0.9)"; c.lineWidth = 2.4 * s; c.strokeRect(cx - tw / 2 - 14 * s, by, tw + 28 * s, bh);
    c.lineWidth = 0.9 * s; c.strokeRect(cx - tw / 2 - 9 * s, by + 5 * s, tw + 18 * s, bh - 10 * s);
    c.fillText(label, cx + 2 * s, by + bh / 2 + dpx * 0.36);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    // the figure, fitted to the face with a margin
    fit("$53,000,000", `400 PXpx ${FIGURE}`, h * 0.42, fw * 0.88);
    c.fillText("$53,000,000", cx, h * 0.875);
    // fine rules framing the face's print
    c.fillStyle = "rgba(70,46,8,0.5)"; c.fillRect(cx - fw / 2 + 8 * s, h * 0.11, 1.2 * s, h * 0.78); c.fillRect(cx + fw / 2 - 9 * s, h * 0.11, 1.2 * s, h * 0.78);
  };
  face(SB.uB); face(SB.uB + 0.5);
  // the narrow sides: a vertical $53M seal and the glued overlap seam on the −x side
  const side = (uc) => {
    const cx = uc * w;
    c.save(); c.translate(cx, h / 2); c.rotate(-Math.PI / 2); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = INK;
    c.font = `400 ${Math.round(58 * s)}px ${FIGURE}`; c.fillText("$53M", 0, 0); c.restore();
  };
  side(SB.uX);
  c.fillStyle = "rgba(90,60,10,0.35)"; c.fillRect(0.012 * w, bandH, 2.5 * s, h - 2 * bandH); c.fillStyle = "rgba(255,235,190,0.3)"; c.fillRect(0.012 * w + 2.5 * s, bandH, 1.5 * s, h - 2 * bandH);
  c.restore();
};
export const STRAP_PX = { w: 2048, h: Math.round(2048 * STRAP.h / SB.P) };   // ≈ 346
/** block i's own strap (near blocks): big = 2048 wide (the hero blocks), else 1024 */
export const strapTex = (i, big) => canvasTex(`h_strap_${i}_${big ? 2 : 1}`, big ? STRAP_PX.w : STRAP_PX.w / 2, big ? STRAP_PX.h : Math.round(STRAP_PX.h / 2), (c, w, h) => strapDraw(c, w, h, i));
// ── the far blocks' atlas: 4 × 23 cells of 512 × 88 ───────────────────────────────────────────────────────────────────────────
export const ATLAS = { cols: 4, rows: 24, cw: 512, ch: 85 };
/** which block's date each atlas cell carries (set by h_blocks before the atlas is drawn) */
export const atlasTex = (dates) => canvasTex("h_strap_atlas", ATLAS.cols * ATLAS.cw, ATLAS.rows * ATLAS.ch, (c) => {
  dates.forEach((i, k) => strapDraw(c, ATLAS.cw, ATLAS.ch, i, (k % ATLAS.cols) * ATLAS.cw, Math.floor(k / ATLAS.cols) * ATLAS.ch));
});

// ── the gold block: its struck face (u across, v up) — the date in a sunk cartouche, an engraved border; and the bump for the cut ─
const goldFaceDraw = (bump) => (c, w, h) => {
  if (!bump) {
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#E8C36A"); g.addColorStop(0.5, "#F6D98C"); g.addColorStop(1, "#D9AE52");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,250,225" : "120,80,10"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 20, 1); }
  } else { c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h); }
  const ink = bump ? "#000000" : "rgba(92,58,6,0.92)";
  const m = w * 0.07;
  c.strokeStyle = ink; c.lineWidth = w * 0.012; c.strokeRect(m, m, w - 2 * m, h - 2 * m);
  c.lineWidth = w * 0.004; c.strokeRect(m + w * 0.025, m + w * 0.025, w - 2 * m - w * 0.05, h - 2 * m - w * 0.05);
  // the cartouche across the middle: DEC 31 / 2034 large, stacked for the narrow face
  const cy = h * 0.5, ch = h * 0.34;
  c.lineWidth = w * 0.008; c.strokeRect(m + w * 0.06, cy - ch / 2, w - 2 * m - w * 0.12, ch);
  c.fillStyle = ink; c.textAlign = "center"; c.textBaseline = "alphabetic";
  const fit = (s, px, y) => { c.font = `400 ${px}px ${FIGURE}`; const tw = c.measureText(s).width, mw = w - 2 * m - w * 0.2; if (tw > mw) c.font = `400 ${px * mw / tw}px ${FIGURE}`; c.fillText(s, w / 2, y); };
  fit("DEC 31", w * 0.3, cy - ch * 0.04);
  fit("2034", w * 0.3, cy + ch * 0.4);
  c.font = `700 ${Math.round(w * 0.045)}px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = `${(w * 0.012).toFixed(1)}px`;
  c.fillText("$53,000,000", w / 2 + w * 0.006, cy + ch / 2 + h * 0.06);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
export const goldFaceTex = () => canvasTex("h_gold_face", 768, 1792, goldFaceDraw(false));
export const goldBumpTex = () => { const t = canvasTex("h_gold_bump", 768, 1792, goldFaceDraw(true)); t.colorSpace = THREE.NoColorSpace; return t; };

// ── the hall ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the floor: 2 × 2 slabs of 1.2 m per tile — black and deep navy alternating, white-grey veins (random walks), fine speckle, joints
export const marbleTex = () => canvasTex("h_marble", 2048, 2048, (c, w, h) => {
  const n = 2, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const navy = (i + j) % 2 === 0, k = rnd(i * 7 + j * 13 + 1);
    const g = c.createLinearGradient(i * s, j * s, (i + 1) * s, (j + 1) * s);
    if (navy) { g.addColorStop(0, `hsl(216, 44%, ${21 + k * 2}%)`); g.addColorStop(1, `hsl(218, 50%, ${16 + k * 2}%)`); }
    else { g.addColorStop(0, `hsl(220, 22%, ${12 + k * 1.5}%)`); g.addColorStop(1, `hsl(222, 26%, ${10 + k * 1.5}%)`); }
    c.fillStyle = g; c.fillRect(i * s, j * s, s, s);
    // clouds (the stone's body)
    for (let q = 0; q < 26; q++) { const r0 = i * 300 + j * 77 + q; const x = i * s + rnd(r0) * s, y = j * s + rnd(r0 + 1) * s, rr = 60 + rnd(r0 + 2) * 220; const cg = c.createRadialGradient(x, y, 2, x, y, rr); cg.addColorStop(0, navy ? "rgba(40,70,130,0.10)" : "rgba(60,70,90,0.08)"); cg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = cg; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    // veins: one or two bold, several hairlines, all as forking random walks, clipped to the slab
    c.save(); c.beginPath(); c.rect(i * s, j * s, s, s); c.clip();
    for (let v = 0; v < 9; v++) {
      const r0 = i * 100 + j * 31 + v * 7, bold = v < 2;
      c.strokeStyle = bold ? `rgba(214,222,236,${0.22 + rnd(r0) * 0.16})` : `rgba(190,200,220,${0.07 + rnd(r0) * 0.12})`;
      c.lineWidth = bold ? 1.6 + rnd(r0 + 1) * 2.4 : 0.6 + rnd(r0 + 1) * 1.1;
      let x = i * s + rnd(r0 + 2) * s, y = j * s + rnd(r0 + 3) * s; const a = rnd(r0 + 4) * Math.PI * 2;
      c.beginPath(); c.moveTo(x, y);
      for (let q = 0; q < 46; q++) {
        x += Math.cos(a + (rnd(r0 + q * 3) - 0.5) * 1.3) * 18; y += Math.sin(a + (rnd(r0 + q * 5) - 0.5) * 1.3) * 18; c.lineTo(x, y);
        if (rnd(r0 + q * 11) < 0.06) { c.stroke(); c.lineWidth *= 0.6; c.beginPath(); c.moveTo(x, y); }
      }
      c.stroke();
    }
    c.restore();
  }
  for (let i = 0; i < 90000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "0,0,0" : "170,190,225"},${rnd(i + 1) * (rnd(i) < 0.6 ? 0.18 : 0.06)})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.5, 1.5); }
  // joints (hairline, slightly lighter grout catching the light, a dark line beside it)
  for (let i = 0; i <= n; i++) {
    c.fillStyle = "rgba(0,0,0,0.6)"; c.fillRect(i * s - 2, 0, 3, h); c.fillRect(0, i * s - 2, w, 3);
    c.fillStyle = "rgba(150,170,205,0.05)"; c.fillRect(i * s + 1, 0, 1, h); c.fillRect(0, i * s + 1, w, 1);
  }
});
// the runner (rev 1b): pale blue-grey veined marble (one 2.1 m slab per tile, a hairline joint), so a cast shadow reads on it
export const marbleLightTex = () => canvasTex("h_marble_light", 1024, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "hsl(214, 15%, 50%)"); g.addColorStop(1, "hsl(216, 17%, 45%)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let q = 0; q < 30; q++) { const x = rnd(q + 500) * w, y = rnd(q + 501) * h, rr = 60 + rnd(q + 502) * 200; const cg = c.createRadialGradient(x, y, 2, x, y, rr); cg.addColorStop(0, `rgba(${rnd(q) < 0.5 ? "230,236,248" : "40,52,76"},0.08)`); cg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = cg; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  for (let v = 0; v < 12; v++) {
    const r0 = 700 + v * 13, bold = v < 3;
    c.strokeStyle = bold ? `rgba(70,82,104,${0.28 + rnd(r0) * 0.15})` : `rgba(90,100,120,${0.1 + rnd(r0) * 0.12})`;
    c.lineWidth = bold ? 1.5 + rnd(r0 + 1) * 2 : 0.6 + rnd(r0 + 1);
    let x = rnd(r0 + 2) * w, y = rnd(r0 + 3) * h; const a = rnd(r0 + 4) * Math.PI * 2; c.beginPath(); c.moveTo(x, y);
    for (let q = 0; q < 50; q++) { x += Math.cos(a + (rnd(r0 + q * 3) - 0.5) * 1.3) * 16; y += Math.sin(a + (rnd(r0 + q * 5) - 0.5) * 1.3) * 16; c.lineTo(x, y); }
    c.stroke();
  }
  for (let i = 0; i < 40000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "30,40,60" : "240,244,255"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.5, 1.5); }
  c.fillStyle = "rgba(20,28,44,0.5)"; c.fillRect(0, 0, w, 2); c.fillRect(0, 0, 2, h);
});
// the floor's roughness: polished slabs (low), the joints and a faint wear (higher)
export const marbleRough = () => { const t = canvasTex("h_marble_r", 512, 512, (c, w, h) => {
  c.fillStyle = "rgb(38,38,38)"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(90,90,90,${rnd(i) * 0.25})`; c.beginPath(); c.arc(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i + 3) * 10, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = "rgb(200,200,200)"; for (let i = 0; i <= 2; i++) { c.fillRect(i * w / 2 - 2, 0, 4, h); c.fillRect(0, i * h / 2 - 2, w, 4); }
}); t.colorSpace = THREE.NoColorSpace; return t; };
// the dado: a raised walnut panel (1.6 m × 1.0 m) — stiles, rails, a bevelled field, grain
export const panelTex = () => canvasTex("h_panel", 1024, 640, (c, w, h) => {
  const grain = (x0, y0, ww, hh, vert, base) => {
    c.fillStyle = base; c.fillRect(x0, y0, ww, hh);
    for (let i = 0; i < 110; i++) { c.strokeStyle = `rgba(${rnd(i) < 0.5 ? "14,8,4" : "110,72,40"},${0.07 + rnd(i + 3) * 0.12})`; c.lineWidth = 1 + rnd(i + 1) * 2; c.beginPath();
      if (vert) { const x = x0 + rnd(i + 2) * ww; c.moveTo(x, y0); c.bezierCurveTo(x + 7, y0 + hh * 0.3, x - 7, y0 + hh * 0.7, x + rnd(i + 4) * 4, y0 + hh); }
      else { const y = y0 + rnd(i + 2) * hh; c.moveTo(x0, y); c.bezierCurveTo(x0 + ww * 0.3, y + 5, x0 + ww * 0.7, y - 5, x0 + ww, y + rnd(i + 4) * 4); }
      c.stroke(); }
  };
  const b = 96;
  grain(0, 0, w, h, true, "#2E1C12");
  grain(b + 36, b + 36, w - 2 * b - 72, h - 2 * b - 72, true, "#3A2416");
  const x0 = b, y0 = b, x1 = w - b, y1 = h - b, e = 36;
  c.fillStyle = "rgba(255,215,170,0.10)"; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1 - e, y0 + e); c.lineTo(x0 + e, y0 + e); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + e, y0 + e); c.lineTo(x0 + e, y1 - e); c.lineTo(x0, y1); c.closePath(); c.fill();
  c.fillStyle = "rgba(0,0,0,0.34)"; c.beginPath(); c.moveTo(x0, y1); c.lineTo(x1, y1); c.lineTo(x1 - e, y1 - e); c.lineTo(x0 + e, y1 - e); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x1, y0); c.lineTo(x1, y1); c.lineTo(x1 - e, y1 - e); c.lineTo(x1 - e, y0 + e); c.closePath(); c.fill();
  c.strokeStyle = "rgba(0,0,0,0.6)"; c.lineWidth = 4; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
  c.strokeStyle = "rgba(255,215,170,0.12)"; c.lineWidth = 2; c.strokeRect(x0 - 6, y0 - 6, x1 - x0 + 12, y1 - y0 + 12);
  c.fillStyle = "rgba(0,0,0,0.5)"; c.fillRect(0, 0, 3, h); c.fillRect(w - 3, 0, 3, h);
});
// the wall above the dado: a deep-blue silk damask (0.9 m repeat), its weave and a faint sheen
export const damaskTex = () => canvasTex("h_damask", 512, 512, (c, w, h) => {
  c.fillStyle = "#1C2E52"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${0.05 + rnd(y) * 0.04})`; c.fillRect(0, y, w, 1); }
  const motif = (cx, cy, sc) => {
    c.save(); c.translate(cx, cy); c.scale(sc, sc); c.fillStyle = "rgba(110,140,200,0.16)";
    c.beginPath(); c.moveTo(0, -110); c.bezierCurveTo(60, -70, 70, -10, 0, 40); c.bezierCurveTo(-70, -10, -60, -70, 0, -110); c.fill();
    c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(40, 60, 70, 100, 0, 120); c.bezierCurveTo(-70, 100, -40, 60, 0, 30); c.fill();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -20); c.bezierCurveTo(s * 60, -40, s * 100, 10, s * 80, 50); c.bezierCurveTo(s * 60, 20, s * 30, 10, 0, 10); c.fill(); }
    c.fillStyle = "rgba(150,175,225,0.10)"; c.beginPath(); c.arc(0, -40, 10, 0, Math.PI * 2); c.fill();
    c.restore();
  };
  motif(w / 2, h / 2, 1.0); motif(0, 0, 1.0); motif(w, 0, 1.0); motif(0, h, 1.0); motif(w, h, 1.0);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.08})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
});
// pale blue-grey limestone (pilasters, cornice, arch surrounds, the plinth trim's stone)
export const stoneTex = () => canvasTex("h_stone", 512, 512, (c, w, h) => {
  c.fillStyle = "#8F9DB4"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "50,60,80" : "235,240,255"},${rnd(i + 1) * 0.09})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2.5, 2.5); }
  for (let v = 0; v < 6; v++) { c.strokeStyle = `rgba(60,70,90,${0.05 + rnd(v) * 0.06})`; c.lineWidth = 1; c.beginPath(); let x = rnd(v + 30) * w, y = rnd(v + 31) * h; c.moveTo(x, y); for (let q = 0; q < 20; q++) { x += (rnd(v * 9 + q) - 0.5) * 50; y += (rnd(v * 11 + q) - 0.3) * 30; c.lineTo(x, y); } c.stroke(); }
});
// the soft rect / blob used by the instanced fake shadows (black with alpha, no hard edge anywhere)
export const softRectTex = () => canvasTex("h_softrect", 128, 256, (c, w, h) => {
  c.shadowColor = "rgba(0,0,0,1)"; c.shadowBlur = 14; c.shadowOffsetX = 1000; c.fillStyle = "#000";
  c.fillRect(22 - 1000, 18, w - 44, h - 36);
});
export const blobTex = () => canvasTex("h_blob", 128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.4, "rgba(0,0,0,0.75)"); g.addColorStop(0.75, "rgba(0,0,0,0.22)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
// a warm sconce's wash on the wall (brightest just above and below the shade, fading out)
export const washTex = () => canvasTex("h_wash", 256, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h * 0.5, 2, w / 2, h * 0.5, w * 0.5);
  g.addColorStop(0, "rgba(255,255,255,0.95)"); g.addColorStop(0.3, "rgba(255,255,255,0.4)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
