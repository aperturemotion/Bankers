// @ts-nocheck
// ★ V41 builder B — THE DESK's printed matter and material textures (news + why). Every printed surface carries real, legible words
//   (CLAUDE.md "no grey lines"), every figure from FACTCHECK.md; plain type only (no masthead art, no logos), no photos, no likeness.
//   · the morning newspaper: THE OMAHA MORNING POST (an invented neutral name), WEDNESDAY, DECEMBER 2, 2026, WARREN E. BUFFETT / 1930–2026,
//     the dek, body text of neutral facts, and the second headline FORTUNE PUT AT ABOUT $158 BILLION;
//   · the engraved share certificate: BERKSHIRE HATHAWAY INC. · CLASS A COMMON STOCK, a green guilloche border, an engraved vignette of a
//     generic allegorical building (no person), the word SHARES;
//   · the news release of July 14, 2026 (the real quoted text), the key line set on its own line;
//   · the brass desk name plates SUSIE / HOWARD / PETER and their ages (separate decals that land on the words).
//   All canvases go through kit.canvasTex (drawn with the loaded fonts; the faces here are system serif/sans, not house faces).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { line, para, flow, rule, grain, SERIF, SANS } from "./print_type";

// ── tiling material textures (no text) ─────────────────────────────────────────────────────────────────────────────────────
const cache = new Map();
const tileTex = (key, w, h, draw, rep = [1, 1], srgb = true) => {
  const k = "b41_" + key + "|" + rep.join(",");
  if (cache.has(k)) return cache.get(k);
  const base = canvasTex("b41_" + key, w, h, draw);
  const t = base.clone(); t.source = base.source;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  t.anisotropy = 8; t.needsUpdate = true; cache.set(k, t);
  return t;
};
/** figured walnut: long flowing grain, cathedral arcs, pores */
const walnutDraw = (base, dark, light, seed) => (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  // broad colour bands along the grain
  for (let i = 0; i < 26; i++) {
    const y = rnd(i * 7 + seed) * h, bw = 20 + rnd(i * 3 + seed) * 90;
    const g = c.createLinearGradient(0, y - bw, 0, y + bw);
    const col = rnd(i + seed * 3) < 0.5 ? dark : light;
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, col); g.addColorStop(1, "rgba(0,0,0,0)");
    c.globalAlpha = 0.18 + rnd(i * 5) * 0.2; c.fillStyle = g; c.fillRect(0, y - bw, w, bw * 2);
  }
  c.globalAlpha = 1;
  // grain lines
  for (let i = 0; i < 420; i++) {
    const y0 = rnd(i * 3 + seed) * h, a = 3 + rnd(i + seed) * 10, per = 300 + rnd(i * 7 + seed) * 700, ph = rnd(i * 11 + seed) * 6;
    c.strokeStyle = dark; c.globalAlpha = 0.06 + rnd(i * 5 + seed) * 0.2; c.lineWidth = 0.6 + rnd(i * 13 + seed) * 2.2;
    c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin(x / per * 6.283 + ph) + 2 * Math.sin(x / 41 + i); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  // cathedral arcs (flat-sawn figure)
  for (let k = 0; k < 4; k++) {
    const cx = rnd(k * 9 + seed) * w, cy = rnd(k * 5 + seed + 1) * h;
    for (let r = 10; r < 160; r += 9) { c.strokeStyle = dark; c.globalAlpha = 0.1; c.lineWidth = 1.4; c.beginPath(); c.ellipse(cx, cy, r * 5, r * 0.9, 0, Math.PI * 0.05, Math.PI * 0.95); c.stroke(); }
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.6 ? "20,10,4" : "255,230,200"},${0.03 + rnd(i + 2) * 0.06})`; c.fillRect(rnd(i + 3 + seed) * w, rnd(i + 5) * h, 2 + rnd(i) * 9, 1); }
};
export const walnutTex = (rep = [1, 1], seed = 3) => tileTex("walnut" + seed, 2048, 1024, walnutDraw("#4A2C1A", "#1E1008", "#7A4E2E", seed), rep);
/** a dark green leather blotter: pebble grain + mottling */
export const leatherTex = (key, base, rep = [1, 1]) => tileTex("leather_" + key, 1024, 1024, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { const x = rnd(i * 3 + 7) * w, y = rnd(i * 5 + 1) * h, r = 60 + rnd(i) * 180; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i + 2) < 0.5 ? "rgba(0,0,0,0.18)" : "rgba(255,255,255,0.06)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 26000; i++) { const x = rnd(i * 3 + 1) * w, y = rnd(i * 7 + 2) * h; c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${0.04 + rnd(i + 5) * 0.08})`; c.beginPath(); c.arc(x, y, 1 + rnd(i + 9) * 2.2, 0, 6.283); c.fill(); }
}, rep);
// ★ REV 1 (Timur, 46 s: "for the table, there's a division between the green layers. Fix that, so it's one full layer"): the blotter was a
//   tiled green field between two darker green leather rails with gilt strips laid on top (three layers, a seam at each rail, and the tiled
//   mottling repeated with a visible join). It is now ONE continuous leather inlay: one mesh, one texture spread once over the whole piece
//   (no repeat → no seam), its border TOOLED IN GOLD in the texture itself (double fillet, a roulette of dots, corner fleurons) with a
//   matching metal/roughness map and a debossed bump — nothing stacked, nothing coplanar.
const pebbleTile = (bump) => {
  const t = document.createElement("canvas"); t.width = t.height = 256; const c = t.getContext("2d");
  for (let i = 0; i < 4200; i++) {
    const x = rnd(i * 3 + 1) * 256, y = rnd(i * 7 + 2) * 256, r = 0.7 + rnd(i + 9) * 1.4, light = rnd(i) < 0.5;
    c.fillStyle = bump ? (light ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.22)") : `rgba(${light ? "170,210,180" : "0,0,0"},${light ? 0.02 + rnd(i + 5) * 0.025 : 0.04 + rnd(i + 5) * 0.05})`;
    for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { c.beginPath(); c.arc(x + ox, y + oy, r, 0, 6.283); c.fill(); }
  }
  return t;
};
export const INLAY = { w: 0.958, d: 0.6, px: [2048, 1282] };
const inlayBorder = (c, w, h, col, wid = 1) => {
  const mm = w / (INLAY.w * 1000);                 // px per mm
  c.strokeStyle = col; c.fillStyle = col;
  for (const [ins, lw] of [[20, 2.6], [25.5, 1.2]]) { const i = ins * mm; c.lineWidth = lw * mm * 0.5 * wid; c.strokeRect(i, i, w - 2 * i, h - 2 * i); }
  // the roulette (a row of tiny dots) inside the fillets
  const r = 31 * mm;
  for (let x = r; x <= w - r; x += 3.2 * mm) { c.beginPath(); c.arc(x, r, 0.55 * mm * wid, 0, 6.283); c.fill(); c.beginPath(); c.arc(x, h - r, 0.55 * mm * wid, 0, 6.283); c.fill(); }
  for (let y = r; y <= h - r; y += 3.2 * mm) { c.beginPath(); c.arc(r, y, 0.55 * mm * wid, 0, 6.283); c.fill(); c.beginPath(); c.arc(w - r, y, 0.55 * mm * wid, 0, 6.283); c.fill(); }
  // corner fleurons: a small quatrefoil with a dot, at each inner corner
  for (const [cx, cy] of [[1, 1], [w / mm - 1, 1], [1, h / mm - 1], [w / mm - 1, h / mm - 1]]) {
    const X = (cx < 2 ? 42 : w / mm - 42) * mm, Y = (cy < 2 ? 42 : h / mm - 42) * mm;
    c.lineWidth = 1.1 * mm * 0.5 * wid;
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; c.beginPath(); c.arc(X + Math.cos(a) * 3.2 * mm, Y + Math.sin(a) * 3.2 * mm, 3.2 * mm, 0, 6.283); c.stroke(); }
    c.beginPath(); c.arc(X, Y, 1.2 * mm, 0, 6.283); c.fill();
  }
};
export const inlayTex = () => canvasTex("b41_inlay", INLAY.px[0], INLAY.px[1], (c, w, h) => {
  c.fillStyle = "#1F3D2D"; c.fillRect(0, 0, w, h);
  // soft, large, low-contrast mottling (a hide's natural variation) — no small bright specks
  for (let i = 0; i < 60; i++) { const x = rnd(i * 3 + 7) * w, y = rnd(i * 5 + 1) * h, r = 120 + rnd(i) * 380; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i + 2) < 0.55 ? "rgba(0,0,0,0.10)" : "rgba(150,200,160,0.035)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  // fine pebble grain (one 256-px tile, laid as a pattern)
  c.fillStyle = c.createPattern(pebbleTile(false), "repeat"); c.fillRect(0, 0, w, h);
  // a slightly darker, worn band just inside the border (handled more at the edges)
  inlayBorder(c, w, h, "#B8954E");
  // the tooling's pressed shadow beside each gilt line
  c.globalAlpha = 0.25; c.translate(1.2, 1.2); inlayBorder(c, w, h, "#0B1A12"); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  inlayBorder(c, w, h, "#C9A55A");
});
/** metal (B) + roughness (G) for the inlay: the gilt tooling is metal, the leather is not */
export const inlayMR = () => { const t = canvasTex("b41_inlaymr", 1024, 641, (c, w, h) => {
  c.fillStyle = "rgb(0,160,0)"; c.fillRect(0, 0, w, h);
  inlayBorder(c, w, h, "rgb(0,80,255)", 1.6);
}); t.colorSpace = THREE.NoColorSpace; return t; };
export const inlayBump = () => { const t = canvasTex("b41_inlaybump", INLAY.px[0], INLAY.px[1], (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  c.fillStyle = c.createPattern(pebbleTile(true), "repeat"); c.fillRect(0, 0, w, h);
  inlayBorder(c, w, h, "rgba(0,0,0,0.85)", 1.4);   // the tooling is pressed in
}); t.colorSpace = THREE.NoColorSpace; return t; };
/** a leather bump map (grey) */
export const leatherBump = (rep = [1, 1]) => tileTex("leatherbump", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 14000; i++) { const x = rnd(i * 3 + 11) * w, y = rnd(i * 7 + 12) * h; c.fillStyle = rnd(i) < 0.5 ? "rgba(0,0,0,0.25)" : "rgba(255,255,255,0.25)"; c.beginPath(); c.arc(x, y, 1 + rnd(i + 9) * 2.5, 0, 6.283); c.fill(); }
}, rep, false);
/** a deep navy wool carpet */
export const carpetTex = (rep = [1, 1]) => tileTex("carpet", 512, 512, (c, w, h) => {
  c.fillStyle = "#14223C"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "120,150,200"},${0.05 + rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  // a woven border line pattern every 128 px (a faint diamond)
  c.strokeStyle = "rgba(90,120,170,0.12)"; c.lineWidth = 2;
  for (let x = 0; x < w; x += 64) for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(x + 32, y + 8); c.lineTo(x + 56, y + 32); c.lineTo(x + 32, y + 56); c.lineTo(x + 8, y + 32); c.closePath(); c.stroke(); }
}, rep);
/** painted plaster (blue-grey) */
export const plasterTex = (rep = [1, 1]) => tileTex("plaster", 512, 512, (c, w, h) => {
  c.fillStyle = "#3A4E6E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,220,255"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 3, 3); }
}, rep);
/** brushed brass (a little warm, fine horizontal brushing) */
export const brassTex = (rep = [1, 1]) => tileTex("brass", 512, 128, (c, w, h) => {
  c.fillStyle = "#B8914A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "90,60,20" : "255,235,180"},${0.05 + rnd(i + 1) * 0.12})`; c.fillRect(0, rnd(i + 2) * h, w, 0.6 + rnd(i + 3)); }
}, rep);

// ── the night outside the window: a deep-blue sky, the city's lit windows deep in the haze ────────────────────────────────────
export const nightTex = () => canvasTex("b41_night", 1024, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#04122A"); g.addColorStop(0.55, "#0C2C58"); g.addColorStop(1, "#1B4A86");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // distant towers (in the haze) with lit windows
  for (let b = 0; b < 16; b++) {
    const x = rnd(b * 7 + 1) * w, bw = 40 + rnd(b * 3) * 110, top = h * (0.45 + rnd(b * 5 + 2) * 0.35);
    c.fillStyle = `rgba(6,22,48,${0.55 + rnd(b) * 0.3})`; c.fillRect(x, top, bw, h - top);
    for (let yy = top + 10; yy < h; yy += 14) for (let xx = x + 6; xx < x + bw - 6; xx += 11) if (rnd(xx * 3 + yy * 7 + b) < 0.22) { c.fillStyle = rnd(xx + yy) < 0.7 ? "rgba(255,200,130,0.55)" : "rgba(170,205,255,0.5)"; c.fillRect(xx, yy, 5, 7); }
  }
  // haze over everything (the blue fog)
  const hz = c.createLinearGradient(0, h * 0.4, 0, h); hz.addColorStop(0, "rgba(20,60,120,0)"); hz.addColorStop(1, "rgba(30,75,140,0.55)");
  c.fillStyle = hz; c.fillRect(0, 0, w, h);
});

// ── THE NEWSPAPER (a broadsheet front page, 0.36 × 0.56 m) ──────────────────────────────────────────────────────────────────
export const NEWS = { w: 0.36, h: 0.56, px: [1316, 2048] };
const NP = { ink: "#16181C", paper: "#E9E4D6" };
// layout anchors in page fractions (u across, v down) — the camera reads them
export const NEWS_AT = { mast: [0.5, 0.075], head: [0.5, 0.21], dek: [0.5, 0.285], body: [0.5, 0.45], head2: [0.5, 0.665], sub2: [0.5, 0.705] };
const LEAD = [
  "OMAHA, Neb. — Warren E. Buffett, the chairman emeritus of Berkshire Hathaway Inc., passed away on December 1 in Omaha. He was 96. Berkshire Hathaway announced his passing in a statement on Tuesday.",
  "Mr. Buffett ran Berkshire Hathaway from 1965. Over six decades he built the fortune that now passes, almost entirely, to charity.",
  "In June 2024 he set out a plan under which 99.5% of his remaining wealth goes to charity. His three children, Susie, Howard and Peter, decide where the money goes, and all three have to agree on every gift.",
  "In a news release on July 14, 2026, he set a date: every share is to be given away by December 31, 2034. “My children are unfortunately growing older,” he wrote.",
  "He had already given away more than $60 billion in stock during his lifetime.",
  "In 1986 he told Fortune that a rich parent should leave the children “enough money so that they would feel they could do anything, but not so much that they could do nothing.”",
  "He had led Berkshire Hathaway since 1965.",
];
const SECOND = [
  "Mr. Buffett's fortune is put at about $158 billion, according to wealth indexes, and almost all of it is held in Berkshire Hathaway shares.",
  "Under the plan he announced, about $156 billion of Berkshire stock is to go to charity by December 31, 2034 — roughly $19 billion a year.",
  "The shares go to four foundations: the Susan Thompson Buffett Foundation, the Sherwood Foundation, the Howard G. Buffett Foundation and the NoVo Foundation.",
  "His children, who decide where the money goes, are 73, 71 and 68.",
  "In his July statement Mr. Buffett said his goal was to dispose of all of his Berkshire shares within about eight years.",
  "The deadline is set out in the release itself: “Of course, mortality is unpredictable, but my remaining shares will be donated to the four foundations one way or the other by December 31, 2034.”",
];
export const newspaperTex = () => canvasTex("b41_news", NEWS.px[0], NEWS.px[1], (c, w, h) => {
  c.fillStyle = NP.paper; c.fillRect(0, 0, w, h);
  // newsprint tone: faint fibres and a slight yellowing toward the edges
  grain(c, w, h, 26000, rnd, "70,64,50", 0.02, 0.05, 1.6);
  const vg = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(120,96,50,0.12)");
  c.fillStyle = vg; c.fillRect(0, 0, w, h);
  const L = 48, R = w - 48, ink = NP.ink;
  // the ears + the masthead in plain type (no masthead art)
  line(c, "“All the news of the Heartland”", L, 70, { px: 22, style: "italic", color: ink });
  line(c, "FINAL EDITION", R, 70, { px: 22, w: 700, color: ink, align: "right", track: 2, fam: SANS });
  line(c, "THE OMAHA MORNING POST", w / 2, 172, { px: 98, w: 700, color: ink, align: "center", maxW: R - L, track: 1 });
  rule(c, L, 196, R, 4, ink); rule(c, L, 203, R, 1.2, ink);
  line(c, "OMAHA, NEBRASKA", L, 232, { px: 24, w: 700, color: ink, fam: SANS, track: 1.5 });
  line(c, "WEDNESDAY, DECEMBER 2, 2026", w / 2, 232, { px: 26, w: 700, color: ink, align: "center", track: 1.5 });
  line(c, "FOUNDED IN OMAHA", R, 232, { px: 24, w: 700, color: ink, fam: SANS, align: "right", track: 1.5 });
  rule(c, L, 248, R, 1.2, ink); rule(c, L, 255, R, 4, ink);
  // THE HEADLINE
  line(c, "WARREN E. BUFFETT", w / 2, 392, { px: 128, w: 700, color: ink, align: "center", maxW: R - L });
  line(c, "1930 – 2026", w / 2, 520, { px: 104, w: 400, color: ink, align: "center", track: 6 });
  // the dek
  line(c, "Berkshire Hathaway's chairman emeritus passed away", w / 2, 590, { px: 42, style: "italic", color: ink, align: "center", maxW: R - L });
  line(c, "on December 1 in Omaha, at 96", w / 2, 642, { px: 42, style: "italic", color: ink, align: "center" });
  rule(c, w / 2 - 120, 676, w / 2 + 120, 1.5, ink);
  // the lead story: no photo — a column rule and body text (5 columns)
  const top = 706, bot = 1268, n = 5, gut = 22, cw = (R - L - gut * (n - 1)) / n;
  const cols = Array.from({ length: n }, (_, i) => ({ x: L + i * (cw + gut), y0: top, y1: bot, w: cw }));
  line(c, "BY THE POST STAFF", cols[0].x, top + 14, { px: 19, w: 700, color: ink, fam: SANS, track: 1 });
  cols[0].y0 = top + 30;
  flow(c, [...LEAD, ...LEAD.slice(1, 5)], cols, { px: 23, lh: 1.24, color: ink, indent: 18 });
  for (let i = 1; i < n; i++) rule(c, cols[i].x - gut / 2, top + 4, cols[i].x - gut / 2, 0, ink), c.fillRect(cols[i].x - gut / 2 - 0.6, top, 1.2, bot - top);
  rule(c, L, 1290, R, 3, ink);
  // THE SECOND HEADLINE (4 columns wide) + an index box in the fifth
  const c4 = L + 4 * (cw + gut) - gut;
  line(c, "FORTUNE PUT AT ABOUT $158 BILLION", (L + c4) / 2, 1382, { px: 70, w: 700, color: ink, align: "center", maxW: c4 - L });
  line(c, "Almost all of it is held in Berkshire Hathaway shares", (L + c4) / 2, 1440, { px: 36, style: "italic", color: ink, align: "center", maxW: c4 - L });
  rule(c, L, 1466, c4, 1.2, ink);
  const cols2 = Array.from({ length: 4 }, (_, i) => ({ x: L + i * (cw + gut), y0: 1480, y1: h - 96, w: cw }));
  flow(c, [...SECOND, ...SECOND.slice(0, 3)], cols2, { px: 23, lh: 1.24, color: ink, indent: 18 });
  for (let i = 1; i < 4; i++) c.fillRect(cols2[i].x - gut / 2 - 0.6, 1480, 1.2, h - 96 - 1480);
  // the index box
  const bx = L + 4 * (cw + gut);
  c.fillRect(bx - gut / 2 - 0.6, 1300, 1.2, h - 96 - 1300);
  c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(bx, 1312, cw, 560);
  line(c, "INSIDE", bx + cw / 2, 1356, { px: 30, w: 700, color: ink, align: "center", fam: SANS, track: 3 });
  rule(c, bx + 16, 1374, bx + cw - 16, 1.2, ink);
  let yy = 1414;
  for (const s of ["A life in business, from 1965 to 2026", "How the four foundations will receive his shares", "The children who will decide where the money goes", "His 1986 words on leaving money to children", "Tributes from Omaha"]) {
    yy = para(c, s, bx + 16, yy, cw - 32, { px: 23, lh: 1.25, color: ink, w: 700 }) + 30;
    rule(c, bx + 16, yy - 22, bx + cw - 16, 0.8, "#555");
  }
  // the folio
  rule(c, L, h - 70, R, 1.2, ink);
  line(c, "THE OMAHA MORNING POST", L, h - 40, { px: 20, w: 700, color: ink, fam: SANS, track: 1.5 });
  line(c, "WEDNESDAY, DECEMBER 2, 2026", R, h - 40, { px: 20, w: 700, color: ink, fam: SANS, align: "right", track: 1.5 });
  line(c, "A1", w / 2, h - 40, { px: 22, w: 700, color: ink, align: "center" });
});
/** the pages under the front page (their edges show): a plain newsprint inside page */
export const newsUnderTex = () => canvasTex("b41_newsunder", 512, 800, (c, w, h) => {
  c.fillStyle = "#E2DCCB"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, rnd, "70,64,50", 0.02, 0.05, 1.4);
});

// ── THE SHARE CERTIFICATE (0.30 × 0.20 m, engraved, green guilloche) ─────────────────────────────────────────────────────────
export const CERT = { w: 0.30, h: 0.20, px: [2048, 1366] };   // the certificate itself is drawn by b_cert41.ts (C's drawing)
/** the certificate's paper edge (deckled cream) */
export const certEdgeTex = () => canvasTex("b41_certedge", 256, 32, (c, w, h) => {
  c.fillStyle = "#E8E0CB"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(120,100,60,${0.05 + rnd(i) * 0.1})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 1); }
});

// ── THE NEWS RELEASE (US letter, 0.216 × 0.279 m) ────────────────────────────────────────────────────────────────────────────
export const REL = { w: 0.2159, h: 0.2794, px: [1582, 2048] };
/** the key line's place on the sheet, in page px — the camera, the pen and the underline read it (set when the page is drawn) */
// fixed layout (the camera reads these in node too); key.x1 is measured when the page is drawn (the underline reads it)
export const REL_AT = { date: [1250, 430], quote: [791, 1270], head: [791, 210], key: { x0: 240, x1: 1110, y: 1275 } };
// ★ the REAL release text (Berkshire Hathaway, July 14, 2026), verbatim; the key line "my children are unfortunately growing older." is set on
//   its own line in a larger italic (typographic emphasis only — the words are his, unchanged).
// ★ REV 1 (Timur, 2026-12-02, 40 s: "make the paper … a lot more detailed … the paper itself, the design of it"): a real corporate release —
//   a letterhead block (BERKSHIRE HATHAWAY INC. in spaced caps, OMAHA, NEBRASKA — no street address: it is not in FACTCHECK), a double rule,
//   NEWS RELEASE set large, the FOR IMMEDIATE RELEASE / date row between rules, spaced paragraphs, the comments block indented behind a
//   hairline, "— END —", a footer and the page number 1; on a warm laid stock with fibres, edge toning, the two tri-fold creases and the
//   paper-clip's pressure mark, the ink slightly soft (a 0.45-px spread + a little density variation). Every word as before.
export const REL_FOLD = [0.334, 0.667];          // the tri-fold creases (v down the sheet) — the geometry folds at the same lines
export const REL_CLIP = { x: 118, y: 0 };        // the paper clip on the top edge (page px) — the geometry and the pressure mark agree
export const releaseTex = () => canvasTex("b41_release_r1", REL.px[0], REL.px[1], (c, w, h) => {
  // ── the stock: warm off-white, laid lines, fibres, slight toning toward the edges ──
  c.fillStyle = "#F2ECDF"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 7) { c.fillStyle = `rgba(150,130,95,${0.018 + rnd(y) * 0.012})`; c.fillRect(0, y, w, 1.2); }            // laid lines
  for (let x = 40; x < w; x += 118) { c.fillStyle = "rgba(150,130,95,0.025)"; c.fillRect(x, 0, 2, h); }                                  // chain lines
  grain(c, w, h, 22000, rnd, "120,100,70", 0.015, 0.03, 1.5);
  for (let i = 0; i < 900; i++) {                                                                                                         // fibres
    const x = rnd(i * 3 + 91) * w, y = rnd(i * 5 + 17) * h, a = rnd(i * 7 + 3) * Math.PI, L = 6 + rnd(i * 11) * 22;
    c.strokeStyle = `rgba(${rnd(i) < 0.7 ? "130,110,80" : "255,255,250"},${0.05 + rnd(i + 4) * 0.08})`; c.lineWidth = 0.7;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + 3, y + Math.sin(a) * L * 0.5 - 3, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke();
  }
  const tone = c.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.78);
  tone.addColorStop(0, "rgba(0,0,0,0)"); tone.addColorStop(1, "rgba(150,115,60,0.10)");
  c.fillStyle = tone; c.fillRect(0, 0, w, h);
  // the tri-fold creases: a thin compressed line with a lit lip on one side and a soft shade on the other
  for (const v of REL_FOLD) {
    const y = v * h;
    const g = c.createLinearGradient(0, y - 22, 0, y + 22);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.42, "rgba(90,70,40,0.07)"); g.addColorStop(0.5, "rgba(70,55,30,0.16)");
    g.addColorStop(0.56, "rgba(255,255,255,0.10)"); g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.fillRect(0, y - 22, w, 44);
    for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(80,60,35,${0.05 + rnd(x + y) * 0.08})`; c.fillRect(x, y - 0.6 + (rnd(x * 3) - 0.5) * 1.2, 3, 1.2); }
  }
  // the clip's pressure mark (a faint polished track where the wire has sat)
  c.strokeStyle = "rgba(120,100,70,0.10)"; c.lineWidth = 5;
  c.beginPath(); c.roundRect?.(REL_CLIP.x - 34, -40, 68, 300, 34); c.stroke();

  // ── the ink ──
  const ink = "#17181C", navy = "#14223D", L = 170, R = w - 170, o = { px: 34, lh: 1.46, color: ink, justify: true };
  // the letterhead block
  line(c, "BERKSHIRE HATHAWAY INC.", w / 2, 196, { px: 66, w: 700, color: navy, align: "center", track: 12 });
  line(c, "OMAHA,  NEBRASKA", w / 2, 248, { px: 25, w: 700, color: navy, align: "center", track: 10, fam: SANS });
  rule(c, L, 280, R, 4, navy); rule(c, L, 290, R, 1.4, navy);
  // NEWS RELEASE, large
  line(c, "NEWS RELEASE", w / 2, 372, { px: 84, w: 700, color: ink, align: "center", track: 16 });
  // the release row between hairlines
  rule(c, L, 398, R, 1.2, ink);
  line(c, "FOR IMMEDIATE RELEASE", L, 446, { px: 32, w: 700, color: ink, track: 3, fam: SANS });
  line(c, "July 14, 2026", R, 446, { px: 38, w: 700, color: ink, align: "right" });
  rule(c, L, 470, R, 1.2, ink);
  // the body, spaced paragraphs
  let y = 548;
  y = para(c, "Omaha, NE (BRK.A; BRK.B) – Today, Warren E. Buffett will convert 8,000 Berkshire Hathaway Class A shares into 12,000,000 Berkshire Hathaway Class B shares in order to donate the 12,000,000 Class “B” shares to four foundations: 9,000,000 shares to the Susan Thompson Buffett Foundation and 1,000,000 shares to each of the Sherwood Foundation, Howard G. Buffett Foundation and Novo Foundation.", L, y, R - L, { ...o, indent: 44 });
  y = para(c, "Mr. Buffett’s ownership of Berkshire now consists of 188,290 Class A shares and 1,162 Class B shares.", L, y + 22, R - L, { ...o, indent: 44 });
  line(c, "*          *          *", w / 2, 1006, { px: 34, color: ink, align: "center" });
  para(c, "Mr. Buffett’s comments follow:", L, 1076, R - L, { ...o, justify: false });
  // the comments block, indented behind a hairline (the key line keeps its place: the camera and the underline read REL_AT.key)
  const qL = REL_AT.key.x0;
  c.fillStyle = "rgba(20,34,61,0.55)"; c.fillRect(qL - 34, 1112, 2.2, 1712 - 1112);
  line(c, "“My goal is to dispose of all of my Berkshire shares", qL, 1150, { px: 38, color: ink });
  line(c, "within about eight years. As I explained last year,", qL, 1210, { px: 38, color: ink });
  const wd = line(c, "my children are unfortunately growing older.", qL, REL_AT.key.y, { px: 46, style: "italic", color: ink });
  REL_AT.key.x1 = qL + wd;
  line(c, "I have every hope that the three of them are able to", qL, 1342, { px: 38, color: ink });
  line(c, "carry out the disposal of my shares by December 31, 2034.", qL, 1402, { px: 38, color: ink });
  para(c, "Of course, mortality is unpredictable, but my remaining shares will be donated to the four foundations one way or the other by December 31, 2034. …”", qL, 1480, R - qL - 40, { ...o, px: 38, lh: 1.5 });
  // the end mark, the footer, the folio
  line(c, "— END —", w / 2, 1806, { px: 32, w: 700, color: ink, align: "center", track: 8 });
  rule(c, L, h - 172, R, 1.2, navy);
  line(c, "BERKSHIRE HATHAWAY INC.", L, h - 134, { px: 22, w: 700, color: navy, track: 5, fam: SANS });
  line(c, "OMAHA, NEBRASKA", R, h - 134, { px: 22, w: 700, color: navy, track: 5, fam: SANS, align: "right" });
  line(c, "1", w / 2, h - 78, { px: 30, color: ink, align: "center" });
  // soft ink: one 0.4-px spread over the printed sheet
  c.filter = "blur(0.4px)"; c.drawImage(c.canvas, 0, 0); c.filter = "none";
  // a little uneven ink density (the press): faint paper-coloured flecks over the type
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(242,236,223,${0.18 + rnd(i * 13) * 0.3})`; c.fillRect(rnd(i * 3 + 5) * w, rnd(i * 7 + 9) * h, 1.2, 1.2); }
});

// ── THE BRASS NAME PLATES (0.22 × 0.055 m) ───────────────────────────────────────────────────────────────────────────────────
export const PLATE = { w: 0.18, h: 0.05, px: [1024, 284] };
const plateBase = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D9B46A"); g.addColorStop(0.5, "#B88E45"); g.addColorStop(1, "#9C7434");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "80,50,10" : "255,240,200"},${0.04 + rnd(i + 1) * 0.1})`; c.fillRect(0, rnd(i + 2) * h, w, 0.6 + rnd(i + 3)); }
  // a bevelled edge: light top/left, dark bottom/right
  c.fillStyle = "rgba(255,245,210,0.55)"; c.fillRect(0, 0, w, 6); c.fillRect(0, 0, 6, h);
  c.fillStyle = "rgba(60,36,8,0.55)"; c.fillRect(0, h - 6, w, 6); c.fillRect(w - 6, 0, 6, h);
  c.strokeStyle = "rgba(70,44,10,0.6)"; c.lineWidth = 2; c.strokeRect(16, 16, w - 32, h - 32);
};
/** engraved type: the black enamel infill with a bright lower lip (the cut's lit wall) */
const engrave = (c, s, x, y, px, align = "center", track = 10, maxW) => {
  line(c, s, x, y + 2, { px, w: 700, color: "rgba(255,236,190,0.75)", align, track, maxW });
  line(c, s, x, y, { px, w: 700, color: "#1A1208", align, track, maxW });
};
// the name on the left half, the age's place on the right (the age is its own decal so it can land on its word)
export const PLATE_NAME_X = 0.40, PLATE_AGE_X = 0.80;
export const plateTex = (name) => canvasTex("b41_plate_" + name, PLATE.px[0], PLATE.px[1], (c, w, h) => {
  plateBase(c, w, h);
  engrave(c, name, w * PLATE_NAME_X, h * 0.66, 118, "center", 12, w * 0.5);
  engrave(c, "·", w * 0.655, h * 0.62, 100, "center", 0);
});
/** the age decal (transparent; engraved numerals) */
export const ageTex = (age) => canvasTex("b41_age_" + age, 256, 284, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  line(c, age, w / 2, h * 0.66 + 2, { px: 118, w: 700, color: "rgba(255,236,190,0.75)", align: "center", track: 6 });
  line(c, age, w / 2, h * 0.66, { px: 118, w: 700, color: "#1A1208", align: "center", track: 6 });
});
