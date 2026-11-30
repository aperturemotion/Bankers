// @ts-nocheck
// ★ V40 builder B — the PRINTED MATTER and material textures of the 1976 interiors (atari, contract, mark): Atari's engineering floor at
//   night, Wayne's drafting table and his desk. Every printed surface carries real, legible words (CLAUDE.md "no grey lines"): the vellum
//   cabinet drawing with its title block (ATARI INC. / DRAWN: R. G. WAYNE), the pen-and-ink drawing of a tree with one apple (our own
//   drawing — never the real Newton artwork, no person in it), the typed manual cover APPLE-1 OPERATION MANUAL, the ATARI wall sign
//   (plain capitals, no logo artwork), the typewriter's key legends, the pinned notes. Nothing invented that could pass for a record:
//   no dates, part numbers or addresses on the drawings; the drawing's dimensions are the cabinet's own inches.
import * as THREE from "three";
import { canvasTex, rnd, clamp01 } from "./kit";
import { line, para, rule, grain, SANS, SERIF } from "./print_type";
import { MONO } from "./p_props";

// ── tiling textures (own cache: RepeatWrapping) ─────────────────────────────────────────────────────────────────────────────────────
const cache = new Map();
export const tileTex = (key, w, h, draw, srgb = true, rep = [1, 1]) => {
  const k = "b40_" + key + "|" + rep.join(",");
  if (cache.has(k)) return cache.get(k);
  let base = cache.get("b40_" + key + "|base");
  if (!base) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); base = c; cache.set("b40_" + key + "|base", base); }
  const t = new THREE.CanvasTexture(base);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  t.anisotropy = 8; t.needsUpdate = true; cache.set(k, t);
  return t;
};
/** wood grain: long wavy grain lines, rays, a couple of knots */
export const woodDraw = (base, dark, seed = 1, lines = 170) => (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < lines; i++) {
    const y0 = rnd(i * 3 + seed) * h, a = 2 + rnd(i + seed) * 7, per = 200 + rnd(i * 7 + seed) * 420, ph = rnd(i * 11 + seed) * 6;
    c.strokeStyle = dark; c.globalAlpha = 0.05 + rnd(i * 5 + seed) * 0.17; c.lineWidth = 0.6 + rnd(i * 13 + seed) * 2.6;
    c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin(x / per * 6.283 + ph) + 3 * Math.sin(x / 37 + i); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "40,24,10" : "255,240,220"},${0.03 + rnd(i + 2) * 0.05})`; c.fillRect(rnd(i + 3 + seed) * w, rnd(i + 5) * h, 3 + rnd(i) * 12, 1); }
  for (let k = 0; k < 2; k++) { const x = rnd(k + seed * 5) * w, y = rnd(k * 3 + seed) * h; for (let r = 3; r < 28; r += 3) { c.strokeStyle = dark; c.globalAlpha = 0.2; c.lineWidth = 1; c.beginPath(); c.ellipse(x, y, r * 2.6, r * 0.6, 0, 0, Math.PI * 2); c.stroke(); } }
  c.globalAlpha = 1;
};
export const woodTex = (key, base, dark, rep = [1, 1], seed = 1) => tileTex("wood_" + key, 2048, 512, woodDraw(base, dark, seed), true, rep);
/** the desk's woodgrain top (finer across the grain: the arrival lands close on it) */
export const deskWoodTex = () => tileTex("deskwood", 2048, 1024, woodDraw("#7A5536", "#3A2414", 11, 320), true, [3, 2]);
export const noiseTex = (key, base, amt = 14, rep = [1, 1]) => tileTex("noise_" + key, 256, 256, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 7000; i++) { const v = (rnd(i + key.length * 31) - 0.5) * amt; c.fillStyle = v > 0 ? `rgba(255,255,255,${v / 100})` : `rgba(0,10,30,${-v / 100})`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 7 + 2) * h, 2, 2); }
}, true, rep);
/** 1970s vinyl composition tile (12-inch squares), blue-grey with a marbled chip pattern, two tones laid checkerwise-ish; 4 × 4 tiles */
export const vctTex = (rep) => tileTex("vct", 1024, 1024, (c, w, h) => {
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const tone = (i + j) % 2 ? [150, 160, 176] : [126, 140, 160];
    const v = rnd(i * 7 + j * 13) * 10;
    c.fillStyle = `rgb(${tone[0] + v},${tone[1] + v},${tone[2] + v})`; c.fillRect(i * s, j * s, s, s);
    for (let k = 0; k < 160; k++) {   // the marbling: short streaks in one direction per tile
      const a = ((i * 3 + j) % 2 ? 0.35 : -0.4) + rnd(k + i * 99) * 0.2, x = i * s + rnd(k * 3 + i) * s, y = j * s + rnd(k * 5 + j) * s, L = 8 + rnd(k) * 40;
      c.strokeStyle = rnd(k + 7) < 0.5 ? "rgba(235,240,248,0.25)" : "rgba(40,52,72,0.18)"; c.lineWidth = 1 + rnd(k + 2) * 3;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke();
    }
    c.fillStyle = "rgba(20,28,40,0.35)"; c.fillRect(i * s, j * s, s, 2); c.fillRect(i * s, j * s, 2, s);   // the joints
  }
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "0,0,0"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
}, true, rep);
/** fissured acoustic ceiling tile (2 × 2 ft) */
export const ceilTex = (rep) => tileTex("ceil", 512, 512, (c, w, h) => {
  c.fillStyle = "#D9DEE6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.strokeStyle = `rgba(90,100,120,${0.15 + rnd(i) * 0.25})`; c.lineWidth = 1 + rnd(i + 1) * 2; const x = rnd(i + 2) * w, y = rnd(i + 3) * h; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y + rnd(i) * 8 - 4, x + 4 + rnd(i + 4) * 14, y + rnd(i + 5) * 10 - 5); c.stroke(); }
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(70,80,100,${0.08 + rnd(i + 9) * 0.2})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 2, 2); }
}, true, rep);
/** the drafting board's cover (the classic pale green vinyl) */
export const boardCoverTex = () => tileTex("vyco", 512, 512, (c, w, h) => {
  c.fillStyle = "#7E9C88"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 8000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "40,60,50"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  for (let k = 0; k < 40; k++) { c.strokeStyle = "rgba(60,80,70,0.08)"; c.lineWidth = 1; const x = rnd(k * 9) * w, y = rnd(k * 11) * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 + rnd(k) * 120, y + rnd(k + 1) * 6); c.stroke(); }   // old knife/pencil marks
}, true, [2, 2]);

// ── the VELLUM: an upright arcade-cabinet assembly drawing, 36 × 24 in (D size), in pencil on vellum ──────────────────────────────────
export const VELLUM = { w: 0.91, h: 0.61 };
export const VPX = { w: 2048, h: 1373 };
export const VINK = "#262C36";
// the title block sits bottom-right (canvas px); it is drawn crisper on its own decal (titleBlockTex) — the sheet leaves its cells blank
export const TB = { x: VPX.w - 60 - 470, y: VPX.h - 60 - 250, w: 470, h: 250 };
const arrowHead = (c, x, y, ang, s = 14) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x - s * Math.cos(ang - 0.28), y - s * Math.sin(ang - 0.28)); c.lineTo(x - s * Math.cos(ang + 0.28), y - s * Math.sin(ang + 0.28)); c.closePath(); c.fill(); };
const dimH = (c, x0, x1, y, txt, ext0, ext1) => {   // a horizontal dimension with extension lines and arrowheads, the figure centred
  c.lineWidth = 1.6; c.beginPath(); c.moveTo(x0, ext0); c.lineTo(x0, y + 10); c.moveTo(x1, ext1); c.lineTo(x1, y + 10); c.stroke();
  c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); arrowHead(c, x0, y, Math.PI); arrowHead(c, x1, y, 0);
  c.fillStyle = "#E8ECE6"; const tw = c.measureText(txt).width + 16; c.fillRect((x0 + x1) / 2 - tw / 2, y - 16, tw, 32); c.fillStyle = VINK;
  c.textAlign = "center"; c.fillText(txt, (x0 + x1) / 2, y + 9);
};
const dimV = (c, y0, y1, x, txt, ext0, ext1) => {
  c.lineWidth = 1.6; c.beginPath(); c.moveTo(ext0, y0); c.lineTo(x - 10, y0); c.moveTo(ext1, y1); c.lineTo(x - 10, y1); c.stroke();
  c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); arrowHead(c, x, y0, -Math.PI / 2); arrowHead(c, x, y1, Math.PI / 2);
  c.save(); c.translate(x, (y0 + y1) / 2); c.rotate(-Math.PI / 2); c.fillStyle = "#E8ECE6"; const tw = c.measureText(txt).width + 16; c.fillRect(-tw / 2, -16, tw, 32); c.fillStyle = VINK; c.textAlign = "center"; c.fillText(txt, 0, 9); c.restore();
};
const LET = (px, wt = 400) => `${wt} ${px}px ${SANS}`;
export const vellumTex = () => canvasTex("b40_vellum_cab", VPX.w, VPX.h, (c, w, h) => {
  c.fillStyle = "#E8ECE6"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(w * 0.45, h * 0.45, w * 0.1, w / 2, h / 2, w * 0.7); g.addColorStop(0, "rgba(255,255,255,0.25)"); g.addColorStop(1, "rgba(150,160,150,0.12)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  grain(c, w, h, 14000, (i) => rnd(i + 4441), "90,100,95", 0.02, 0.05, 1.5);
  // smudges of graphite where the hand and the parallel rule have rubbed
  for (let k = 0; k < 14; k++) { const x = rnd(k * 17) * w, y = rnd(k * 23) * h, r = 40 + rnd(k) * 120; const gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, "rgba(80,90,100,0.06)"); gg.addColorStop(1, "rgba(80,90,100,0)"); c.fillStyle = gg; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  c.strokeStyle = VINK; c.fillStyle = VINK;
  // the border and its zone marks
  c.lineWidth = 2; c.strokeRect(28, 28, w - 56, h - 56); c.lineWidth = 4; c.strokeRect(60, 60, w - 120, h - 120);
  c.font = LET(24, 700); c.textAlign = "center";
  for (let i = 0; i < 8; i++) { const x = 60 + (i + 0.5) * (w - 120) / 8; c.fillText(String(8 - i), x, 52); c.fillText(String(8 - i), x, h - 34); if (i) { c.lineWidth = 2; c.beginPath(); c.moveTo(60 + i * (w - 120) / 8, 28); c.lineTo(60 + i * (w - 120) / 8, 60); c.moveTo(60 + i * (w - 120) / 8, h - 60); c.lineTo(60 + i * (w - 120) / 8, h - 28); c.stroke(); } }
  "DCBA".split("").forEach((L, i) => { const y = 60 + (i + 0.5) * (h - 120) / 4 + 8; c.fillText(L, 44, y); c.fillText(L, w - 44, y); });
  // ── the cabinet: 1 in = 8 px on paper here (1:8 at this sheet's scale ≈ the drawing's own); mm → px
  const S = 0.29;   // px per mm
  // SIDE ELEVATION (left of the sheet), cabinet depth along x, height up
  const sx = 210, sy = 1110;   // the floor line, the cabinet's front at sx
  const P = [[40, 0], [740, 0], [740, 1780], [270, 1780], [205, 1755], [205, 1560], [265, 1530], [310, 1490], [235, 1075], [65, 1000], [25, 965], [25, 900], [65, 880], [65, 60], [40, 40]];
  const tp = ([x, y]) => [sx + x * S, sy - y * S];
  c.lineWidth = 4.2; c.beginPath(); P.forEach((p, i) => { const [x, y] = tp(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.stroke();
  c.lineWidth = 2; // inner lines: the screen glass, the marquee panel, the control panel lid, the back door, the kick
  [[[310, 1490], [700, 1490]], [[235, 1075], [700, 1075]], [[205, 1560], [700, 1560]], [[65, 1000], [700, 1000]], [[65, 880], [700, 880]], [[700, 60], [700, 1780]], [[40, 60], [740, 60]]].forEach(([a, b]) => { const A = tp(a), B = tp(b); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); });
  // the monitor inside (hidden lines, dashed)
  c.setLineDash([14, 9]); c.lineWidth = 1.8;
  [[[300, 1470], [620, 1420]], [[620, 1420], [620, 1120]], [[620, 1120], [250, 1090]]].forEach(([a, b]) => { const A = tp(a), B = tp(b); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); });
  { const A = tp([300, 600]), B = tp([600, 300]); c.strokeRect(A[0], A[1], B[0] - A[0], B[1] - A[1]); }   // the coin box
  c.setLineDash([]);
  // hatching on the side panel's cut edge (a section strip along the back)
  c.lineWidth = 1.2; for (let y = 0; y < 1780; y += 40) { const A = tp([700, y]), B = tp([740, y + 40]); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); }
  c.font = LET(30, 700); c.textAlign = "center"; c.fillText("SIDE ELEVATION", sx + 390 * S, sy + 110);
  c.font = LET(26, 400); c.fillText("SCALE 1:8", sx + 390 * S, sy + 146);
  c.font = LET(28, 400);
  dimV(c, sy - 1780 * S, sy, sx - 70, "70.00", sx + 30, sx + 10);
  dimH(c, sx + 40 * S, sx + 740 * S, sy + 60, "29.00", sy + 6, sy + 6);
  dimV(c, sy - 1000 * S, sy, sx + 740 * S + 70, "39.38", sx + 70 * S, sx + 745 * S);
  // FRONT ELEVATION (middle of the sheet)
  const fx = 760, fW = 640 * S, top = sy - 1780 * S;
  c.lineWidth = 4.2; c.strokeRect(fx, top, fW, 1780 * S);
  c.lineWidth = 2.2;
  const R = (x0, y0, x1, y1) => c.strokeRect(fx + x0 * S, sy - y1 * S, (x1 - x0) * S, (y1 - y0) * S);
  R(40, 1560, 600, 1755);   // the marquee
  R(70, 1110, 570, 1480);   // the screen bezel
  R(110, 1150, 530, 1440);  // the screen opening
  R(25, 880, 615, 1000);    // the control panel
  R(170, 300, 470, 680);    // the coin door
  R(205, 560, 285, 640); R(355, 560, 435, 640);   // the two coin mechs
  R(40, 0, 600, 60);        // the kick plate
  c.beginPath(); c.arc(fx + 210 * S, sy - 940 * S, 22 * S, 0, Math.PI * 2); c.arc(fx + 430 * S, sy - 940 * S, 22 * S, 0, Math.PI * 2); c.stroke();   // the controls
  c.beginPath(); c.arc(fx + 320 * S, sy - 940 * S, 34 * S, 0, Math.PI * 2); c.stroke();
  // coin slots and return buttons
  [245, 395].forEach((x) => { c.fillRect(fx + (x - 4) * S, sy - 620 * S, 8 * S, 34 * S); c.beginPath(); c.arc(fx + x * S, sy - 580 * S, 9 * S, 0, Math.PI * 2); c.stroke(); });
  // the speaker grille: a row of slots under the marquee
  for (let k = 0; k < 9; k++) c.fillRect(fx + (150 + k * 40) * S, sy - 1530 * S, 18 * S, 4);
  // the centre line (dash-dot)
  c.setLineDash([40, 10, 6, 10]); c.lineWidth = 1.4; c.beginPath(); c.moveTo(fx + fW / 2, top - 30); c.lineTo(fx + fW / 2, sy + 30); c.stroke(); c.setLineDash([]);
  c.font = LET(30, 700); c.textAlign = "center"; c.fillText("FRONT ELEVATION", fx + fW / 2, sy + 110);
  c.font = LET(26, 400); c.fillText("SCALE 1:8", fx + fW / 2, sy + 146);
  c.font = LET(28, 400);
  dimH(c, fx, fx + fW, top - 50, "25.25", top - 8, top - 8);
  dimH(c, fx + 170 * S, fx + 470 * S, sy - 300 * S + 46, "11.81", sy - 300 * S + 6, sy - 300 * S + 6);
  // DETAIL A: the T-moulding on the panel edge, in a circle, enlarged
  const dx = 1240, dy = 330, dr = 130;
  c.lineWidth = 2.4; c.beginPath(); c.arc(dx, dy, dr, 0, Math.PI * 2); c.stroke();
  c.save(); c.beginPath(); c.arc(dx, dy, dr - 3, 0, Math.PI * 2); c.clip();
  c.lineWidth = 3.5; c.strokeRect(dx - 150, dy - 34, 190, 68);   // the panel
  c.lineWidth = 1.2; for (let k = -200; k < 60; k += 14) { c.beginPath(); c.moveTo(dx + k, dy + 34); c.lineTo(dx + k + 68, dy - 34); c.stroke(); }   // section hatch
  c.lineWidth = 3.5; c.beginPath(); c.moveTo(dx + 40, dy - 50); c.lineTo(dx + 40, dy + 50); c.moveTo(dx + 40, dy - 50); c.quadraticCurveTo(dx + 70, dy - 50, dx + 72, dy); c.quadraticCurveTo(dx + 70, dy + 50, dx + 40, dy + 50); c.stroke();
  c.lineWidth = 2; c.beginPath(); c.moveTo(dx + 40, dy - 8); c.lineTo(dx + 10, dy - 8); c.moveTo(dx + 40, dy + 8); c.lineTo(dx + 10, dy + 8); c.stroke();   // the barb
  c.restore();
  c.font = LET(30, 700); c.fillText("DETAIL A", dx, dy + dr + 44); c.font = LET(26, 400); c.fillText("T-MOLDING AT PANEL EDGE", dx, dy + dr + 78); c.fillText("SCALE 2:1", dx, dy + dr + 110);
  // a leader from the side elevation's edge to detail A
  { const A = tp([25, 930]); c.lineWidth = 1.6; c.beginPath(); c.moveTo(A[0] - 10, A[1]); c.lineTo(A[0] - 60, A[1] - 90); c.lineTo(A[0] - 120, A[1] - 90); c.stroke(); c.beginPath(); c.arc(A[0] - 10, A[1], 5, 0, Math.PI * 2); c.fill(); c.font = LET(30, 700); c.textAlign = "right"; c.fillText("A", A[0] - 130, A[1] - 80); }
  // CONTROL PANEL — TOP VIEW (above the notes)
  const cx = 1520, cy = 210;
  c.lineWidth = 3.2; c.strokeRect(cx, cy, 420, 150); c.lineWidth = 1.8;
  [[110, 75, 22], [310, 75, 22], [210, 75, 34]].forEach(([x, y, r]) => { c.beginPath(); c.arc(cx + x, cy + y, r, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(cx + x - r - 10, cy + y); c.lineTo(cx + x + r + 10, cy + y); c.moveTo(cx + x, cy + y - r - 10); c.lineTo(cx + x, cy + y + r + 10); c.stroke(); });
  c.font = LET(30, 700); c.textAlign = "center"; c.fillText("CONTROL PANEL — TOP VIEW", cx + 210, cy + 210);
  c.font = LET(28, 400); dimH(c, cx, cx + 420, cy - 40, "23.25", cy - 6, cy - 6);
  // NOTES
  c.textAlign = "left"; c.font = LET(30, 700); c.fillText("NOTES:", 1460, 520);
  c.font = LET(27, 400);
  ["1. MATERIAL: 3/4 IN. PARTICLE BOARD,", "    WOODGRAIN LAMINATE BOTH SIDES.", "2. ALL EXPOSED EDGES: T-MOLDING, SEE DETAIL A.", "3. BREAK ALL SHARP EDGES.", "4. DIMENSIONS IN INCHES UNLESS NOTED.", "5. COIN DOOR AND MONITOR BY PURCHASED PARTS."].forEach((s, i) => c.fillText(s, 1460, 566 + i * 40));
  // the parts list over the title block
  const px0 = TB.x, py0 = TB.y - 230;
  c.lineWidth = 2.4; c.strokeRect(px0, py0, TB.w, 230); c.lineWidth = 1.4;
  for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(px0, py0 + k * 38); c.lineTo(px0 + TB.w, py0 + k * 38); c.stroke(); }
  c.beginPath(); c.moveTo(px0 + 60, py0); c.lineTo(px0 + 60, py0 + 230); c.moveTo(px0 + TB.w - 70, py0); c.lineTo(px0 + TB.w - 70, py0 + 230); c.stroke();
  c.font = LET(22, 700); c.fillText("ITEM", px0 + 6, py0 + 222); c.fillText("DESCRIPTION", px0 + 70, py0 + 222); c.fillText("QTY", px0 + TB.w - 60, py0 + 222);
  c.font = LET(22, 400);
  [["1", "SIDE PANEL", "2"], ["2", "FRONT PANEL, LOWER", "1"], ["3", "MARQUEE PANEL", "1"], ["4", "CONTROL PANEL", "1"], ["5", "BACK DOOR", "1"]].forEach(([a, b, q], i) => {
    const y = py0 + 188 - i * 38; c.textAlign = "center"; c.fillText(a, px0 + 30, y); c.textAlign = "left"; c.fillText(b, px0 + 70, y); c.textAlign = "center"; c.fillText(q, px0 + TB.w - 35, y); c.textAlign = "left";
  });
  // the title block's frame (its lettering is on the crisp decal)
  c.lineWidth = 3.2; c.strokeRect(TB.x, TB.y, TB.w, TB.h);
  // ── rev 1 (Timur: "a lot more detailed … more realistic paper"): a SECTION view, the section's cut line on the front elevation, a
  //    revision block, faint construction lines, erasures and graphite smudges, a coffee ring's ghost, the drafter's pencil notes
  const sx0 = 1010, sy0 = 600;   // SECTION B-B: a cut through the control panel and the cabinet's front, hatched
  c.strokeStyle = VINK; c.fillStyle = VINK;
  const poly = (pts, close = true) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (close) c.closePath(); };
  const hatchIn = (pts, step = 11, ang = 1) => { c.save(); poly(pts); c.clip(); c.lineWidth = 1.1; for (let k = -500; k < 500; k += step) { c.beginPath(); c.moveTo(sx0 + k, sy0 - 40); c.lineTo(sx0 + k + 520 * ang, sy0 + 520); c.stroke(); } c.restore(); };
  const panel = [[sx0, sy0 + 120], [sx0 + 330, sy0 + 60], [sx0 + 340, sy0 + 84], [sx0 + 12, sy0 + 146]];
  const front = [[sx0, sy0 + 146], [sx0 + 22, sy0 + 146], [sx0 + 22, sy0 + 460], [sx0, sy0 + 460]];
  const cleat = [[sx0 + 22, sy0 + 150], [sx0 + 70, sy0 + 150], [sx0 + 70, sy0 + 190], [sx0 + 22, sy0 + 190]];
  [panel, front, cleat].forEach((q) => { c.lineWidth = 3.2; poly(q); c.stroke(); hatchIn(q, 10, q === cleat ? -1 : 1); });
  c.lineWidth = 2; c.beginPath(); c.arc(sx0 + 120, sy0 + 92, 16, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(sx0 + 120, sy0 + 40); c.lineTo(sx0 + 120, sy0 + 230); c.stroke();   // the joystick shaft through the panel
  c.beginPath(); c.arc(sx0 + 120, sy0 + 30, 18, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.rect(sx0 + 96, sy0 + 150, 48, 70); c.stroke();   // the switch block
  for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(sx0 + 30 + k * 40, sy0 + 300); c.lineTo(sx0 + 30 + k * 40, sy0 + 330); c.stroke(); }   // wood screws
  c.font = LET(30, 700); c.textAlign = "center"; c.fillText("SECTION B-B", sx0 + 170, sy0 + 520); c.font = LET(26, 400); c.fillText("SCALE 1:2", sx0 + 170, sy0 + 554);
  c.font = LET(24, 400); c.textAlign = "left"; c.fillText("3/4 PARTICLE BD.", sx0 + 190, sy0 + 260); c.lineWidth = 1.4; c.beginPath(); c.moveTo(sx0 + 186, sy0 + 252); c.lineTo(sx0 + 26, sy0 + 300); c.stroke();
  c.fillText("1 x 2 CLEAT", sx0 + 190, sy0 + 196); c.beginPath(); c.moveTo(sx0 + 186, sy0 + 188); c.lineTo(sx0 + 72, sy0 + 172); c.stroke();
  // the cut line B—B across the front elevation, with its arrows and letters
  const fxx = 760, cyB = 1110 - 960 * 0.29;
  c.setLineDash([46, 10, 8, 10]); c.lineWidth = 2.4; c.beginPath(); c.moveTo(fxx - 40, cyB); c.lineTo(fxx + 640 * 0.29 + 40, cyB); c.stroke(); c.setLineDash([]);
  [fxx - 40, fxx + 640 * 0.29 + 40].forEach((x) => { c.lineWidth = 3; c.beginPath(); c.moveTo(x, cyB); c.lineTo(x, cyB - 40); c.stroke(); arrowHead(c, x, cyB - 44, -Math.PI / 2, 16); c.font = LET(32, 700); c.textAlign = "center"; c.fillText("B", x, cyB - 56); });
  // the revision block (top left), one revision, no dates
  const rx = 90, ry = 86;
  c.lineWidth = 2.2; c.strokeRect(rx, ry, 560, 132); c.beginPath(); c.moveTo(rx, ry + 44); c.lineTo(rx + 560, ry + 44); c.moveTo(rx, ry + 88); c.lineTo(rx + 560, ry + 88); c.moveTo(rx + 60, ry + 44); c.lineTo(rx + 60, ry + 132); c.stroke();
  c.font = LET(26, 700); c.textAlign = "center"; c.fillText("REVISIONS", rx + 280, ry + 32); c.font = LET(22, 700); c.fillText("LTR", rx + 30, ry + 76); c.textAlign = "left"; c.fillText("DESCRIPTION", rx + 74, ry + 76);
  c.font = LET(22, 400); c.textAlign = "center"; c.fillText("A", rx + 30, ry + 120); c.textAlign = "left"; c.fillText("ADDED T-MOLDING, SEE DETAIL A", rx + 74, ry + 120);
  // faint construction lines (light blue-grey pencil) and two erasures where lines were moved
  c.strokeStyle = "rgba(120,130,150,0.22)"; c.lineWidth = 1; [380, 520, 742, 960].forEach((y) => { c.beginPath(); c.moveTo(120, y); c.lineTo(1450, y); c.stroke(); }); [612, 1004, 1430].forEach((x) => { c.beginPath(); c.moveTo(x, 240); c.lineTo(x, 1180); c.stroke(); });
  [[700, 380, 90, 26], [1330, 920, 120, 30]].forEach(([x, y, rw, rh]) => { const gg = c.createRadialGradient(x, y, 4, x, y, rw); gg.addColorStop(0, "rgba(235,240,236,0.85)"); gg.addColorStop(1, "rgba(235,240,236,0)"); c.fillStyle = gg; c.fillRect(x - rw, y - rh, rw * 2, rh * 2); c.strokeStyle = "rgba(60,70,80,0.18)"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - rw * 0.6, y + 4); c.lineTo(x + rw * 0.5, y + 2); c.stroke(); });
  for (let k = 0; k < 24; k++) { const x = 100 + rnd(k * 31 + 7) * (w - 200), y = 100 + rnd(k * 37 + 3) * (h - 200), r = 30 + rnd(k + 9) * 90; const gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, "rgba(70,78,90,0.07)"); gg.addColorStop(1, "rgba(70,78,90,0)"); c.fillStyle = gg; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  c.strokeStyle = "rgba(120,95,60,0.10)"; c.lineWidth = 7; c.beginPath(); c.arc(1820, 120, 70, 0.4, 5.6); c.stroke();   // the ghost of a coffee ring at the top right corner
  c.fillStyle = VINK; c.strokeStyle = VINK;
  c.font = `italic 400 24px ${SANS}`; c.textAlign = "left"; c.fillText("CHK. HINGE CLEARANCE W/ COIN DOOR", 640, 1240);
});
/** the TITLE BLOCK, crisp, ink only on transparent (lies on the vellum over TB); 1410 × 750 px for TB's 470 × 250 */
export const TB_PX = { w: 1410, h: 750 };
export const titleBlockTex = () => canvasTex("b40_titleblock", TB_PX.w, TB_PX.h, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.strokeStyle = VINK; c.fillStyle = VINK; c.textBaseline = "alphabetic";
  const k = w / TB.w;   // decal px per sheet px
  c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12);
  const hl = (y) => { c.beginPath(); c.moveTo(6, y); c.lineTo(w - 6, y); c.stroke(); };
  const vl = (x, y0, y1) => { c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); };
  c.lineWidth = 3; hl(240); hl(400); hl(570);
  vl(820, 400, 744); vl(1090, 570, 744); vl(560, 570, 744);
  const lab = (s, x, y) => { c.font = `700 30px ${SANS}`; c.textAlign = "left"; c.fillText(s, x, y); };
  const val = (s, x, y, px = 62, wt = 400) => { c.font = `${wt} ${px}px ${SANS}`; c.textAlign = "left"; if ("letterSpacing" in c) c.letterSpacing = "3px"; c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; };
  // the company (top cell) — plain capitals, no logo artwork
  c.font = `700 150px ${SANS}`; c.textAlign = "center"; if ("letterSpacing" in c) c.letterSpacing = "18px"; c.fillText("ATARI INC.", w / 2, 190); if ("letterSpacing" in c) c.letterSpacing = "0px";
  lab("TITLE", 24, 280); val("CABINET ASSEMBLY, UPRIGHT", 24, 370, 66);
  lab("DRAWN", 24, 440); val("R. G. WAYNE", 24, 532, 86, 700);
  lab("CHECKED", 840, 440);
  lab("SIZE", 24, 610); val("D", 24, 700, 70);
  lab("SCALE", 580, 610); val("1:8", 580, 700, 66);
  lab("SHEET", 1110, 610); val("1 OF 1", 1110, 700, 56);
  lab("DWG. NO.", 840, 610);
});

// ── the PEN-AND-INK DRAWING (mark): an ornate oval frame round a tree with ONE apple — our own drawing on white illustration board ──────
export const ART = { w: 0.30, h: 0.38 };
export const APX = { w: 1536, h: 1946 };
const AINK = "#15171C";
// the oval
const OV = { cx: APX.w / 2, cy: APX.h * 0.47, rx: 560, ry: 760 };
// the APPLE (the last strokes the pen finishes, drawn on its own overlay so the pen can trace them)
export const APPLE = { x: OV.cx + 232, y: OV.cy + 140, r: 66 };
const tree = (c) => {
  const { cx, cy, rx, ry } = OV;
  const ground = cy + 470, tx = cx - 40;
  c.save(); c.beginPath(); c.ellipse(cx, cy, rx - 10, ry - 10, 0, 0, Math.PI * 2); c.clip();
  c.strokeStyle = AINK; c.fillStyle = AINK; c.lineCap = "round";
  // paper-white under the tree, the canopy and the ground, so the engraved sky's lines stop at them
  { const PAPER = "#F7F6F1", L0 = (x) => cx - 40 + x, Y0 = (y) => ground + y;
    c.fillStyle = PAPER;
    [[0, -760, 250], [-220, -660, 190], [220, -670, 200], [-110, -900, 190], [130, -910, 200], [-340, -560, 130], [330, -575, 135], [0, -1060, 140], [230, -820, 150], [-230, -830, 150]].forEach(([x, y, r]) => { c.beginPath(); c.arc(L0(x), Y0(y), r + 16, 0, Math.PI * 2); c.fill(); });
    c.beginPath(); c.moveTo(L0(-130), Y0(0)); c.lineTo(L0(-160), Y0(-430)); c.lineTo(L0(180), Y0(-420)); c.lineTo(L0(140), Y0(0)); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(cx - 560, ground + 40); for (let x = cx - 560; x <= cx + 560; x += 8) c.lineTo(x, ground + 30 - 62 * Math.sin(clamp01((x - (cx - 560)) / 1120) * Math.PI) - 4); c.lineTo(cx + 560, cy + 900); c.lineTo(cx - 560, cy + 900); c.closePath(); c.fill();
    c.fillStyle = AINK; }
  // the ground: a gentle rise, grass tufts along its line, hatched shade under it
  const gy = (x) => ground + 30 - 62 * Math.sin(clamp01((x - (cx - 560)) / 1120) * Math.PI);
  c.lineWidth = 3.2; c.beginPath(); for (let x = cx - 560; x <= cx + 560; x += 8) { x === cx - 560 ? c.moveTo(x, gy(x)) : c.lineTo(x, gy(x)); } c.stroke();
  c.lineWidth = 1.5;
  for (let i = 0; i < 320; i++) { const x = cx - 540 + rnd(i * 3) * 1080, y = gy(x) + 2, L = 8 + rnd(i) * 20; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (rnd(i + 1) - 0.5) * 10, y - L * 0.6, x + (rnd(i + 2) - 0.5) * 14, y - L); c.stroke(); }
  for (let k = 0; k < 90; k++) { const x0 = cx - 560 + k * 12.5; c.beginPath(); c.moveTo(x0, gy(x0) + 18 + rnd(k) * 8); c.lineTo(x0 + 22, gy(x0) + 40 + rnd(k + 2) * 26); c.stroke(); }
  // the trunk: two outlines flaring into roots, forking into three limbs; bark strokes between, shaded on the right
  const L = (x) => tx + x, Y = (y) => ground + y;
  c.lineWidth = 3.6;
  c.beginPath(); c.moveTo(L(-120), Y(-2)); c.bezierCurveTo(L(-60), Y(-20), L(-46), Y(-90), L(-44), Y(-200)); c.bezierCurveTo(L(-42), Y(-280), L(-70), Y(-330), L(-150), Y(-420)); c.stroke();
  c.beginPath(); c.moveTo(L(130), Y(-4)); c.bezierCurveTo(L(64), Y(-24), L(48), Y(-100), L(46), Y(-200)); c.bezierCurveTo(L(44), Y(-280), L(80), Y(-330), L(170), Y(-410)); c.stroke();
  c.beginPath(); c.moveTo(L(-36), Y(-300)); c.bezierCurveTo(L(-14), Y(-360), L(-8), Y(-420), L(-20), Y(-520)); c.stroke();
  c.beginPath(); c.moveTo(L(30), Y(-300)); c.bezierCurveTo(L(14), Y(-360), L(12), Y(-420), L(24), Y(-520)); c.stroke();
  c.lineWidth = 1.6;
  for (let k = 0; k < 40; k++) { const x = L(-40 + k * 2.1 + (k > 30 ? 6 : 0)), sh = k / 40; if (rnd(k + 5) < 0.35 - sh * 0.3) continue; c.beginPath(); c.moveTo(x, Y(-14 - rnd(k) * 30)); c.bezierCurveTo(x + 4, Y(-90), x - 4, Y(-160), x + (k - 20) * 0.6, Y(-250 - rnd(k + 1) * 40)); c.stroke(); }
  for (let k = 0; k < 26; k++) { const y = Y(-30 - k * 9); c.beginPath(); c.moveTo(L(18), y); c.lineTo(L(44), y - 6); c.stroke(); }   // the shaded right side of the trunk
  // the canopy: the scalloped outline of a union of leaf masses, inner scallops for depth, hatched shade on the lower right
  const C = [[0, -760, 250], [-220, -660, 190], [220, -670, 200], [-110, -900, 190], [130, -910, 200], [-340, -560, 130], [330, -575, 135], [0, -1060, 140], [230, -820, 150], [-230, -830, 150]].map(([x, y, r]) => [L(x), Y(y), r]);
  const inside = (x, y, skip = -1, k = 0.97) => C.some(([X, Yc, r], j) => j !== skip && Math.hypot(x - X, y - Yc) < r * k);
  c.lineWidth = 3;
  C.forEach(([X, Yc, r], j) => {
    let pen = false; c.beginPath();
    for (let i = 0; i <= 240; i++) {
      const a = (i / 240) * Math.PI * 2, rr = r + 14 * Math.abs(Math.sin(a * Math.round(r / 18))), x = X + Math.cos(a) * rr, y = Yc + Math.sin(a) * rr;
      if (inside(x, y, j)) { pen = false; continue; }
      if (!pen) { c.moveTo(x, y); pen = true; } else c.lineTo(x, y);
    }
    c.stroke();
  });
  // inner scallops (the lower-right rim of each mass, where it lies over the one behind)
  c.lineWidth = 2;
  C.forEach(([X, Yc, r], j) => {
    c.beginPath(); let pen = false;
    for (let i = 0; i <= 80; i++) { const a = 0.1 + (i / 80) * 1.9, rr = r * 0.92 + 10 * Math.abs(Math.sin(a * Math.round(r / 18))), x = X + Math.cos(a) * rr, y = Yc + Math.sin(a) * rr; if (!inside(x, y, j, 0.9)) { pen = false; continue; } if (!pen) { c.moveTo(x, y); pen = true; } else c.lineTo(x, y); }
    c.stroke();
  });
  // leaf flecks and the shade: short curved strokes, denser and crossed toward the lower right (light from the upper left)
  for (let i = 0; i < 2600; i++) {
    const x = tx - 420 + rnd(i * 7 + 1) * 840, y = ground - 1210 + rnd(i * 11 + 3) * 840;
    if (!inside(x, y, -1, 0.93) || Math.hypot(x - APPLE.x, y - APPLE.y) < APPLE.r * 1.5) continue;
    const sh = clamp01(((x - tx) / 420 + (y - (ground - 760)) / 420) * 0.6 + 0.35);
    if (rnd(i + 99) > 0.25 + sh * 0.75) continue;
    c.lineWidth = 1.3; c.beginPath();
    if (sh < 0.55) { c.arc(x, y, 6 + rnd(i) * 5, Math.PI * 0.1, Math.PI * 0.9); }
    else { c.moveTo(x - 9, y + 5); c.lineTo(x + 9, y - 6); if (sh > 0.75) { c.moveTo(x - 8, y - 5); c.lineTo(x + 8, y + 5); } }
    c.stroke();
  }
  // small pointed leaves along the canopy's rim (engraved one by one)
  C.forEach(([X, Yc, r], j) => { for (let i = 0; i < 70; i++) { const a = rnd(i * 5 + j * 71) * Math.PI * 2, rr = r + 6 + rnd(i + j) * 12, x = X + Math.cos(a) * rr, y = Yc + Math.sin(a) * rr; if (inside(x, y, j, 1.0)) continue; c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2 + (rnd(i) - 0.5)); c.lineWidth = 1.4; c.beginPath(); c.moveTo(-9, 0); c.quadraticCurveTo(0, -6, 9, 0); c.quadraticCurveTo(0, 6, -9, 0); c.stroke(); c.beginPath(); c.moveTo(-7, 0); c.lineTo(7, 0); c.stroke(); c.restore(); } });
  c.restore();
};
const frame = (c) => {
  const { cx, cy, rx, ry } = OV;
  c.strokeStyle = AINK;
  c.lineWidth = 6; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 2.5; c.beginPath(); c.ellipse(cx, cy, rx + 26, ry + 26, 0, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 6; c.beginPath(); c.ellipse(cx, cy, rx + 78, ry + 78, 0, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 2.5; c.beginPath(); c.ellipse(cx, cy, rx + 98, ry + 98, 0, 0, Math.PI * 2); c.stroke();
  // the band between: a running bead-and-leaf ornament
  const n = 120;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, rx2 = rx + 52, ry2 = ry + 52;
    const x = cx + Math.cos(a) * rx2, y = cy + Math.sin(a) * ry2, tang = Math.atan2(Math.cos(a) * ry2, -Math.sin(a) * rx2);
    c.save(); c.translate(x, y); c.rotate(tang);
    if (i % 2) { c.lineWidth = 2; c.beginPath(); c.ellipse(0, 0, 13, 6, 0, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); c.stroke(); }
    else { c.fillStyle = AINK; c.beginPath(); c.arc(0, 0, 5.5, 0, Math.PI * 2); c.fill(); }
    c.restore();
  }
  // scrolls at the top and the foot of the frame (acanthus-like curls, our own)
  const scroll = (x, y, s, flip) => {
    c.save(); c.translate(x, y); c.scale(flip, 1); c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(60 * s, -10 * s, 120 * s, -60 * s, 110 * s, -110 * s); c.bezierCurveTo(100 * s, -150 * s, 50 * s, -150 * s, 52 * s, -112 * s); c.bezierCurveTo(54 * s, -86 * s, 86 * s, -88 * s, 84 * s, -110 * s); c.stroke();
    c.lineWidth = 2; c.beginPath(); c.moveTo(10 * s, -4 * s); c.bezierCurveTo(60 * s, -25 * s, 96 * s, -60 * s, 96 * s, -100 * s); c.stroke();
    for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo((20 + k * 15) * s, (-6 - k * 9) * s); c.lineTo((26 + k * 15) * s, (6 - k * 10) * s); c.stroke(); }
    c.restore();
  };
  const top = cy - ry - 98, bot = cy + ry + 98;
  scroll(cx, top + 4, 1.25, 1); scroll(cx, top + 4, 1.25, -1);
  c.save(); c.translate(0, 2 * bot); c.scale(1, -1); scroll(cx, bot - 4, 1.25, 1); scroll(cx, bot - 4, 1.25, -1); c.restore();
  c.fillStyle = AINK; c.beginPath(); c.arc(cx, top - 6, 12, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(cx, bot + 6, 12, 0, Math.PI * 2); c.fill();
};
export const artTex = () => canvasTex("b40_art_tree", APX.w, APX.h, (c, w, h) => {
  c.fillStyle = "#F7F6F1"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, (i) => rnd(i + 911), "120,115,100", 0.02, 0.04, 1.4);
  // light pencil construction lines under the ink (a drafted drawing): the oval's axes, faint
  c.strokeStyle = "rgba(90,95,110,0.18)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(OV.cx, 60); c.lineTo(OV.cx, h - 60); c.moveTo(60, OV.cy); c.lineTo(w - 60, OV.cy); c.stroke();
  engravedSky(c); frame(c); tree(c); ribbon(c);
});
// rev 1 (Timur: "make the drawing more detailed"): an engraver's sky inside the oval — fine horizontal lines, closer and darker toward the
// top, a few cloud banks left as open paper — and a far line of hills behind the tree
const engravedSky = (c) => {
  const { cx, cy, rx, ry } = OV;
  c.save(); c.beginPath(); c.ellipse(cx, cy, rx - 10, ry - 10, 0, 0, Math.PI * 2); c.clip();
  c.strokeStyle = AINK; c.lineCap = "round";
  const clouds = [[cx - 260, cy - 430, 170, 46], [cx + 250, cy - 520, 150, 40], [cx - 120, cy - 600, 120, 30]];
  for (let y = cy - ry; y < cy + 300; y += 7) {
    const t = (y - (cy - ry)) / (ry + 300), lw = 1.5 - t * 1.1; if (lw < 0.35) continue;
    c.lineWidth = lw; c.beginPath(); let pen = false;
    for (let x = cx - rx; x <= cx + rx; x += 6) {
      const inCloud = clouds.some(([X, Y, a, b]) => ((x - X) / a) ** 2 + ((y - Y) / b) ** 2 < 1);
      if (inCloud || rnd(Math.floor(x / 6) * 7 + Math.floor(y)) < 0.04) { pen = false; continue; }
      const yy = y + Math.sin(x / 90 + y * 0.01) * 1.2;
      if (!pen) { c.moveTo(x, yy); pen = true; } else c.lineTo(x, yy);
    }
    c.stroke();
  }
  clouds.forEach(([X, Y, a, b]) => { c.lineWidth = 1.6; c.beginPath(); for (let i = 0; i <= 40; i++) { const an = Math.PI + (i / 40) * Math.PI, r = 1 + 0.12 * Math.abs(Math.sin(an * 4)); const x = X + Math.cos(an) * a * r, y = Y + Math.sin(an) * b * r; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); });
  // the far hills: a soft line with short vertical shading strokes beneath it
  const hy = (x) => cy + 330 - 70 * Math.sin((x - cx) / 260 + 0.6) - 26 * Math.sin((x - cx) / 90);
  c.fillStyle = "#F7F6F1"; c.beginPath(); c.moveTo(cx - rx, cy + 600); for (let x = cx - rx; x <= cx + rx; x += 8) c.lineTo(x, hy(x)); c.lineTo(cx + rx, cy + 600); c.closePath(); c.fill();
  c.lineWidth = 2; c.beginPath(); for (let x = cx - rx; x <= cx + rx; x += 8) (x === cx - rx ? c.moveTo(x, hy(x)) : c.lineTo(x, hy(x))); c.stroke();
  c.lineWidth = 1; for (let x = cx - rx; x <= cx + rx; x += 9) { const L = 10 + rnd(x) * 22; c.beginPath(); c.moveTo(x, hy(x) + 6); c.lineTo(x + 3, hy(x) + 6 + L); c.stroke(); }
  c.restore();
};
// a lettering-free RIBBON SCROLL across the oval's foot: the band (paper-white, covering the frame), its folded tails, shading strokes
const ribbon = (c) => {
  const { cx, cy, ry } = OV, y0 = cy + ry + 20, half = 470, bh = 92;
  const yc = (x) => y0 - 40 * Math.cos(((x - cx) / half) * Math.PI * 0.5);
  c.strokeStyle = AINK; c.lineWidth = 3.4; c.lineJoin = "round";
  [-1, 1].forEach((sd) => {   // the tails behind the band: folded back, with a swallowtail cut
    const xa = cx + sd * (half - 40), xb = cx + sd * (half + 150), y = yc(cx + sd * half) + 34;
    c.fillStyle = "#F7F6F1"; c.beginPath(); c.moveTo(xa, y - bh / 2 + 10); c.lineTo(xb, y - bh / 2 + 26); c.lineTo(xb - sd * 50, y + 14); c.lineTo(xb, y + bh / 2 + 2); c.lineTo(xa, y + bh / 2 - 6); c.closePath(); c.fill(); c.stroke();
    c.lineWidth = 1.2; for (let k = 0; k < 14; k++) { const x = xa + sd * (10 + k * 9); c.beginPath(); c.moveTo(x, y - bh / 2 + 16 + k); c.lineTo(x, y + bh / 2 - 10 + k * 0.3); c.stroke(); } c.lineWidth = 3.4;
  });
  c.fillStyle = "#F7F6F1"; c.beginPath();
  for (let x = cx - half; x <= cx + half; x += 6) c.lineTo(x, yc(x) - bh / 2);
  for (let x = cx + half; x >= cx - half; x -= 6) c.lineTo(x, yc(x) + bh / 2);
  c.closePath(); c.fill(); c.stroke();
  c.lineWidth = 1.5; [-1, 1].forEach((sd) => { for (let k = 0; k < 10; k++) { const x = cx + sd * (half - 8 - k * 8); c.beginPath(); c.moveTo(x, yc(x) - bh / 2 + 6); c.lineTo(x, yc(x) + bh / 2 - 6); c.stroke(); } });
  c.lineWidth = 1.6; c.beginPath(); for (let x = cx - half + 30; x <= cx + half - 30; x += 6) (x === cx - half + 30 ? c.moveTo(x, yc(x) - bh / 2 + 14) : c.lineTo(x, yc(x) - bh / 2 + 14)); c.stroke();
  c.beginPath(); for (let x = cx - half + 30; x <= cx + half - 30; x += 6) (x === cx - half + 30 ? c.moveTo(x, yc(x) + bh / 2 - 14) : c.lineTo(x, yc(x) + bh / 2 - 14)); c.stroke();
};
/** the apple, ink only on transparent (the pen draws it on "drew Apple's first logo"): outline + highlight + stem + leaf + its shading */
export const APPLE_PX = 256;   // the overlay covers a square of 2.6 r round the apple's centre
export const appleTex = () => canvasTex("b40_art_apple", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.strokeStyle = AINK; c.fillStyle = AINK;
  const s = w / (APPLE.r * 5.2), X = w / 2, Y = h / 2, r = APPLE.r * s;
  c.lineWidth = 3.4 * s; c.beginPath();
  // an apple's outline: a circle with a dimple at the top
  for (let i = 0; i <= 64; i++) { const a = -Math.PI / 2 + (i / 64) * Math.PI * 2; const dip = 1 - 0.14 * Math.exp(-Math.pow(((a + Math.PI / 2 + Math.PI) % (2 * Math.PI) - Math.PI) / 0.35, 2)); const x = X + Math.cos(a) * r * 1.04 * dip, y = Y + Math.sin(a) * r * dip; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();
  c.lineWidth = 1.5 * s; for (let k = 0; k < 9; k++) { const a = 0.2 + k * 0.17; c.beginPath(); c.arc(X, Y, r * (0.55 + k * 0.045), a, a + 0.9); c.stroke(); }   // hatched shade, lower right
  c.lineWidth = 2.2 * s; c.beginPath(); c.arc(X - r * 0.35, Y - r * 0.3, r * 0.22, Math.PI, Math.PI * 1.6); c.stroke();   // the highlight edge
  c.lineWidth = 3 * s; c.beginPath(); c.moveTo(X, Y - r * 0.85); c.quadraticCurveTo(X + 3 * s, Y - r * 1.2, X + 6 * s, Y - r * 1.45); c.stroke();   // the stem
  c.lineWidth = 2.2 * s; c.beginPath(); c.moveTo(X + 4 * s, Y - r * 1.15); c.quadraticCurveTo(X + r * 0.6, Y - r * 1.55, X + r * 0.95, Y - r * 1.15); c.quadraticCurveTo(X + r * 0.5, Y - r * 0.95, X + 4 * s, Y - r * 1.15); c.stroke();   // the leaf
  c.lineWidth = 1.2 * s; c.beginPath(); c.moveTo(X + 8 * s, Y - r * 1.15); c.lineTo(X + r * 0.8, Y - r * 1.17); c.stroke();
});
// the apple in board UV (0..1, v from the top) and its size
export const APPLE_UV = { u: APPLE.x / APX.w, v: APPLE.y / APX.h, s: (APPLE.r * 5.2) / APX.w, sv: (APPLE.r * 5.2) / APX.h };

// ── the MANUAL COVER (mark; builder C reuses it on the Byte Shop counter): the APPLE-1 OPERATION MANUAL, a 1976 card cover — the title
//    TYPESET (a bold old-style serif), a framed ornamental border (double rules, corner fleurons, a running bead), a small ornament rule,
//    the company line; card-stock texture, a dog-eared corner, foxing, the staples' rust marks. No logo artwork (not the Newton drawing).
export const MAN_PX = { w: 1536, h: 1984 };
export const manualCoverTex = () => canvasTex("b40_manual_cover", MAN_PX.w, MAN_PX.h, (c, w, h) => {
  c.fillStyle = "#EFE8D6"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(w * 0.48, h * 0.45, w * 0.15, w / 2, h / 2, w * 0.85); g.addColorStop(0, "rgba(255,252,240,0.35)"); g.addColorStop(1, "rgba(140,115,70,0.22)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  grain(c, w, h, 16000, (i) => rnd(i + 5153), "120,100,70", 0.02, 0.06, 1.6);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${0.04 + rnd(i + 2) * 0.05})`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 5 + 4) * h, 1 + rnd(i) * 3, 1); }   // card fibres
  for (let k = 0; k < 18; k++) { const x = rnd(k * 13 + 2) * w, y = rnd(k * 17 + 5) * h, r = 4 + rnd(k) * 12; c.fillStyle = `rgba(150,110,60,${0.06 + rnd(k + 3) * 0.08})`; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }   // foxing
  const INK = "#1E2433", RED = "#7A2A22";
  // the frame: double rule, a running bead between, fleurons in the corners
  const m = 110;
  c.strokeStyle = INK; c.lineWidth = 9; c.strokeRect(m, m, w - 2 * m, h - 2 * m);
  c.lineWidth = 3; c.strokeRect(m + 34, m + 34, w - 2 * m - 68, h - 2 * m - 68);
  c.fillStyle = INK;
  const bead = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / 30); for (let i = 1; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; if (i % 2) { c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); } else { c.save(); c.translate(x, y); c.rotate(Math.atan2(y1 - y0, x1 - x0)); c.beginPath(); c.ellipse(0, 0, 10, 4, 0, 0, Math.PI * 2); c.fill(); c.restore(); } } };
  const b0 = m + 17; bead(b0, b0, w - b0, b0); bead(b0, h - b0, w - b0, h - b0); bead(b0, b0, b0, h - b0); bead(w - b0, b0, w - b0, h - b0);
  const fleuron = (x, y, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = INK; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(40, -10, 70, 20, 60, 60); c.bezierCurveTo(40, 40, 20, 30, 0, 0); c.fill(); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-10, 40, 20, 70, 60, 60); c.bezierCurveTo(40, 40, 30, 20, 0, 0); c.fill(); c.beginPath(); c.arc(0, 0, 9, 0, Math.PI * 2); c.fill(); c.restore(); };
  fleuron(m + 34, m + 34, 0); fleuron(w - m - 34, m + 34, Math.PI / 2); fleuron(w - m - 34, h - m - 34, Math.PI); fleuron(m + 34, h - m - 34, -Math.PI / 2);
  // the title, typeset
  const SER = `"Liberation Serif", "DejaVu Serif", serif`;
  line(c, "APPLE-1", w / 2, 640, { px: 230, fam: SER, color: INK, align: "center", w: 700, track: 10 });
  line(c, "OPERATION MANUAL", w / 2, 800, { px: 94, fam: SER, color: INK, align: "center", w: 400, track: 12 });
  // an ornament rule: a lozenge between two tapered rules
  const oy = 892; c.fillStyle = RED; c.beginPath(); c.moveTo(w / 2, oy - 18); c.lineTo(w / 2 + 18, oy); c.lineTo(w / 2, oy + 18); c.lineTo(w / 2 - 18, oy); c.closePath(); c.fill();
  [-1, 1].forEach((sd) => { c.beginPath(); c.moveTo(w / 2 + sd * 34, oy - 4); c.lineTo(w / 2 + sd * 420, oy); c.lineTo(w / 2 + sd * 34, oy + 4); c.closePath(); c.fill(); });
  line(c, "APPLE COMPUTER COMPANY", w / 2, h - 330, { px: 64, fam: SER, color: INK, align: "center", w: 700, track: 6 });
  c.fillStyle = RED; c.fillRect(w / 2 - 140, h - 300, 280, 4);
  // wear: a soft dog-ear at the lower right, scuffs along the spine, the staples' rust
  const dg = c.createLinearGradient(w - 160, h - 160, w, h); dg.addColorStop(0, "rgba(120,95,60,0)"); dg.addColorStop(1, "rgba(120,95,60,0.28)"); c.fillStyle = dg; c.beginPath(); c.moveTo(w - 200, h); c.lineTo(w, h - 200); c.lineTo(w, h); c.closePath(); c.fill();
  for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(110,90,60,${0.05 + rnd(i) * 0.08})`; c.fillRect(rnd(i + 8) * 60, rnd(i * 3 + 9) * h, 2 + rnd(i) * 8, 1.5); }
  c.fillStyle = "rgba(120,80,40,0.22)"; [[60, 170], [60, h - 300]].forEach(([x, y]) => { c.fillRect(x - 6, y - 8, 22, 140); });
});
/** kept for the old name */
export const manualTex = manualCoverTex;

// ── the ATARI wall sign: a painted board, plain capitals (no logo artwork) ──────────────────────────────────────────────────────────
export const boxLabelTex = (t) => canvasTex("b40_box_" + t, 512, 256, (c, w, h) => {
  c.fillStyle = "#F1EEE4"; c.fillRect(0, 0, w, h); c.strokeStyle = "#20283A"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
  c.fillStyle = "#20283A"; c.textAlign = "center"; c.font = `700 30px ${SANS}`; c.fillText("ATARI INC.", w / 2, 62); let px = 54; c.font = `700 ${px}px ${SANS}`; while (c.measureText(t).width > w - 60) { px -= 2; c.font = `700 ${px}px ${SANS}`; } c.fillText(t, w / 2, 150); c.font = `400 26px ${SANS}`; c.fillText("THIS SIDE UP", w / 2, 210);
});
export const signTex = () => canvasTex("b40_sign_atari", 2048, 640, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#123A6E"); g.addColorStop(1, "#0C2C57"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(220,232,250,0.8)"; c.lineWidth = 10; c.strokeRect(34, 34, w - 68, h - 68);
  c.fillStyle = "#F2F6FC"; c.textAlign = "center"; c.font = `700 330px ${SANS}`; if ("letterSpacing" in c) c.letterSpacing = "70px"; c.fillText("ATARI", w / 2 + 35, 400); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = "#9CC2F0"; c.font = `700 92px ${SANS}`; if ("letterSpacing" in c) c.letterSpacing = "30px"; c.fillText("ENGINEERING", w / 2 + 15, 548); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
/** the door plate on the engineering floor's door */
export const doorPlateTex = () => canvasTex("b40_doorplate", 1024, 320, (c, w, h) => {
  c.fillStyle = "#E9EDF2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#1B3A66"; c.lineWidth = 8; c.strokeRect(12, 12, w - 24, h - 24);
  c.fillStyle = "#1B3A66"; c.textAlign = "center"; c.font = `700 120px ${SANS}`; if ("letterSpacing" in c) c.letterSpacing = "26px"; c.fillText("ATARI", w / 2 + 13, 150); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.font = `700 56px ${SANS}`; c.fillText("ENGINEERING — AUTHORIZED ONLY", w / 2, 250);
});

// ── the arcade monitors: a cross-hatch ALIGNMENT pattern (an engineering bench's monitor, not a game) ─────────────────────────────────
export const screenTex = (kind = 0) => canvasTex("b40_screen_" + kind, 512, 400, (c, w, h) => {
  c.fillStyle = "#04070C"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(230,240,255,0.95)"; c.lineWidth = 3;
  if (kind === 0) { for (let x = 16; x < w; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 20; y < h; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } }
  else if (kind === 2) { for (let i = 0; i < 8; i++) { const v = Math.round(30 + i * 30); c.fillStyle = `rgb(${v},${v + 4},${v + 10})`; c.fillRect(i * w / 8, 40, w / 8, h - 80); } }
  else if (kind === 3) { c.fillStyle = "rgba(230,240,255,0.95)"; c.font = `700 38px "DejaVu Sans Mono", monospace`; c.textAlign = "left"; ["SELF TEST", "", "RAM    OK", "ROM    OK", "SWITCH TEST", "COIN 1  OFF", "COIN 2  OFF", "START   OFF"].forEach((t, i) => c.fillText(t, 70, 70 + i * 42)); }
  else { c.fillStyle = "rgba(230,240,255,0.95)"; for (let x = 16; x < w; x += 40) for (let y = 20; y < h; y += 40) { c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill(); } c.beginPath(); c.arc(w / 2, h / 2, 150, 0, Math.PI * 2); c.stroke(); }
  for (let y = 0; y < h; y += 4) { c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(0, y, w, 1.5); }   // scanlines
  const g = c.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.62); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.6)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
});
/** the cabinet's woodgrain laminate sides */
export const cabWoodTex = () => tileTex("cabwood", 1024, 1024, (c, w, h) => { woodDraw("#4A3424", "#1E140C", 7, 220)(c, w, h); }, true, [1, 1]);
/** the cabinet SIDE ART (generic geometric: a bold sweep of stripes and a starburst on black — no game art) */
export const sideArtTex = (k = 0) => canvasTex("b40_sideart_" + k, 1024, 2048, (c, w, h) => {
  c.fillStyle = "#0B0E14"; c.fillRect(0, 0, w, h);
  const cols = k % 2 ? ["#2E6FC8", "#7FB4F2", "#E8EEF8", "#F0A23A"] : ["#F0A23A", "#E86A2C", "#2E6FC8", "#E8EEF8"];
  c.save(); c.translate(w * 0.5, h * 0.62); c.rotate(-0.5 - k * 0.12);
  cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-1400, -170 + i * 92, 2800, 60); });
  c.restore();
  c.save(); c.translate(w * 0.55, h * 0.3); for (let i = 0; i < 24; i++) { c.rotate(Math.PI / 12); c.fillStyle = i % 2 ? "rgba(127,180,242,0.55)" : "rgba(232,238,248,0.25)"; c.beginPath(); c.moveTo(0, 0); c.lineTo(520, -22); c.lineTo(520, 22); c.closePath(); c.fill(); } c.restore();
  c.fillStyle = "#0B0E14"; c.beginPath(); c.arc(w * 0.55, h * 0.3, 90, 0, Math.PI * 2); c.fill(); c.strokeStyle = "#E8EEF8"; c.lineWidth = 10; c.stroke();
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.04})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
});
/** the screen BEZEL: a printed card round the monitor (generic border graphics and the player-start instructions) */
export const bezelTex = (k = 0) => canvasTex("b40_bezel_" + k, 1024, 1024, (c, w, h) => {
  c.fillStyle = "#06080C"; c.fillRect(0, 0, w, h);
  const acc = k % 2 ? "#7FB4F2" : "#F0A23A";
  c.strokeStyle = acc; c.lineWidth = 8; c.strokeRect(40, 40, w - 80, h - 80); c.lineWidth = 3; c.strokeRect(62, 62, w - 124, h - 124);
  c.clearRect(150, 150, w - 300, h - 330);   // the window (the CRT shows through: transparent)
  c.fillStyle = acc; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(100 + i * 75, 106, 9, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = "#E8EEF8"; c.textAlign = "center"; c.font = `700 44px ${SANS}`; if ("letterSpacing" in c) c.letterSpacing = "6px"; c.fillText("PUSH 1 OR 2 PLAYER START", w / 2, h - 118); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.font = `400 30px ${SANS}`; c.fillStyle = acc; c.fillText("INSERT COIN", w / 2, h - 72);
});
/** the control panel overlay */
export const panelTex = (k = 0) => canvasTex("b40_cpanel_" + k, 1024, 320, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#11161F"); g.addColorStop(1, "#1A2232"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = k % 2 ? "#2E6FC8" : "#E86A2C"; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 26, w, 26);
  c.fillStyle = "#E8EEF8"; c.font = `700 30px ${SANS}`; c.textAlign = "center"; c.fillText("1 PLAYER", w * 0.62, h - 60); c.fillText("2 PLAYER", w * 0.82, h - 60);
  c.strokeStyle = "rgba(232,238,248,0.6)"; c.lineWidth = 3; c.beginPath(); c.arc(w * 0.22, h * 0.5, 92, 0, Math.PI * 2); c.stroke();
});
/** the coin door's labels */
export const coinLabelTex = () => canvasTex("b40_coinlabel", 512, 256, (c, w, h) => {
  c.fillStyle = "#C9CED6"; c.fillRect(0, 0, w, h); c.fillStyle = "#111"; c.textAlign = "center"; c.font = `700 52px ${SANS}`; c.fillText("INSERT COIN", w / 2, 90); c.font = `700 40px ${SANS}`; c.fillText("COIN RETURN", w / 2, 200);
});
/** a dark green self-healing CUTTING MAT (mark: under the drawing and the manual, so the white paper separates) */
export const matTex = () => canvasTex("b40_mat", 2048, 1536, (c, w, h) => {
  c.fillStyle = "#1D4234"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,170,140" : "0,20,10"},${0.03 + rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  const cm = w / 60;   // a 60 × 45 cm mat
  for (let i = 0; i <= 60; i++) { c.fillStyle = i % 5 ? "rgba(190,225,205,0.10)" : "rgba(200,235,215,0.20)"; c.fillRect(i * cm, 0, i % 5 ? 1.2 : 2, h); }
  for (let j = 0; j <= 45; j++) { c.fillStyle = j % 5 ? "rgba(190,225,205,0.10)" : "rgba(200,235,215,0.20)"; c.fillRect(0, j * cm, w, j % 5 ? 1.2 : 2); }
  c.fillStyle = "rgba(210,240,220,0.55)"; c.font = `700 20px ${SANS}`; c.textAlign = "center"; for (let i = 5; i < 60; i += 5) { c.fillText(String(i), i * cm, 24); c.fillText(String(i), i * cm, h - 10); }
  for (let k = 0; k < 40; k++) { c.strokeStyle = "rgba(10,30,20,0.35)"; c.lineWidth = 1; const x = rnd(k * 7) * w, y = rnd(k * 9) * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd(k) - 0.5) * 400, y + (rnd(k + 1) - 0.5) * 60); c.stroke(); }   // knife scores
});
/** the backlit marquee: a plain lit panel with stripes (no game artwork, no name) */
export const marqueeTex = (k = 0) => canvasTex("b40_marq_" + k, 512, 160, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, k ? "#2E6FC8" : "#1F4E9A"); g.addColorStop(1, k ? "#5C9AE8" : "#3F7FD0"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 4; i++) c.fillRect(0, 30 + i * 26, w, 10);
  c.fillStyle = "rgba(255,200,120,0.9)"; c.fillRect(0, h - 22, w, 8);
});
/** the typewriter's key legends: one cell per key (8 columns × 6 rows of 128 px) */
export const KEY_ROWS = ["1234567890-=", "QWERTYUIOP½", "ASDFGHJKL;'", "ZXCVBNM,./"];
/** Selectric II keytop legends: cells 0–43 the 44 character keys (KEY_ROWS order), 44+ the function keys (FN_KEYS order, small caps) */
export const FN_KEYS = ["MAR REL", "\u2190", "TAB", "INDEX", "LOCK", "RETURN", "SHIFT", "CODE"];
export const keyAtlas = () => canvasTex("b40_keys3", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#23262D"; c.fillRect(0, 0, w, h);
  const all = KEY_ROWS.join("").split("");
  c.fillStyle = "#E9ECEF"; c.textAlign = "center"; c.textBaseline = "middle";
  all.forEach((ch, i) => { const x = (i % 8) * 128 + 64, y = Math.floor(i / 8) * 128 + 64; c.font = `700 64px ${SANS}`; c.fillText(ch, x, y + 4); });
  FN_KEYS.forEach((s, k) => {
    const i = all.length + k, x = (i % 8) * 128 + 64, y = Math.floor(i / 8) * 128 + 64, ws = s.split(" ");
    c.fillStyle = "#EEF3FA";
    if (s.length === 1) { c.font = `700 70px ${SANS}`; c.fillText(s, x, y + 4); return; }
    c.font = `700 ${ws.length > 1 ? 30 : s.length > 5 ? 25 : 30}px ${SANS}`;
    ws.forEach((t, j) => c.fillText(t, x, y + 4 + (j - (ws.length - 1) / 2) * 32));
  });
});
/** the small ON / OFF plate beside the power rocker */
export const onOffTex = () => canvasTex("b40_onoff", 256, 128, (c, w, h) => {
  c.fillStyle = "#1A1D23"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#E6ECF4"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 40px ${SANS}`;
  c.fillText("ON", w * 0.25, h / 2 + 2); c.fillText("OFF", w * 0.72, h / 2 + 2);
});
/** pinned sheets on the walls: an engineering change notice and a parts list (generic engineering text) */
export const noticeTex = (k = 0) => canvasTex("b40_notice_" + k, 1024, 1320, (c, w, h) => {
  c.fillStyle = k ? "#F1F3EE" : "#F4EFE0"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 3000, (i) => rnd(i + 77 + k), "120,110,90", 0.02, 0.05, 1.5);
  const INK = "#20283A";
  if (k === 0) {
    line(c, "ENGINEERING CHANGE NOTICE", w / 2, 120, { px: 50, fam: SANS, w: 700, align: "center", color: INK });
    rule(c, 60, 150, w - 60, 4, INK);
    ["ITEM:  CABINET, UPRIGHT", "CHANGE:  ADD T-MOLDING TO ALL", "EXPOSED PANEL EDGES.", "REASON:  EDGE WEAR IN FIELD.", "", "AFFECTS:  SIDE PANELS,", "CONTROL PANEL, MARQUEE.", "", "DRAWINGS TO BE REVISED", "BEFORE NEXT BUILD."].forEach((s, i) => line(c, s, 70, 240 + i * 66, { px: 40, fam: MONO, color: INK }));
    rule(c, 70, h - 200, w - 70, 2, INK); line(c, "APPROVED", 70, h - 160, { px: 32, fam: SANS, w: 700, color: INK });
  } else {
    line(c, "PARTS LIST — COIN DOOR", w / 2, 120, { px: 50, fam: SANS, w: 700, align: "center", color: INK });
    rule(c, 60, 150, w - 60, 4, INK);
    ["DOOR FRAME, STEEL", "COIN MECHANISM", "COIN RETURN BUTTON", "LOCK AND KEY", "COIN BOX", "LAMP, COIN ENTRY", "HINGE PIN", "MOUNTING BOLTS"].forEach((s, i) => { line(c, String(i + 1), 80, 250 + i * 80, { px: 40, fam: MONO, color: INK }); line(c, s, 160, 250 + i * 80, { px: 40, fam: MONO, color: INK }); rule(c, 60, 270 + i * 80, w - 60, 1.5, "rgba(32,40,58,0.5)"); });
  }
});
/** the night outside the window: a deep-blue sky over a low 1970s industrial park and a line of trees (the horizon inside the fog) */
export const nightTex = () => canvasTex("b40_night", 2048, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#020F24"); g.addColorStop(0.45, "#0A2C5A"); g.addColorStop(0.72, "#1E4D8C"); g.addColorStop(1, "#0C3060");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) { c.fillStyle = `rgba(220,232,250,${0.15 + rnd(i) * 0.5})`; const s = 1 + rnd(i + 9) * 1.8; c.fillRect(rnd(i + 3) * w, rnd(i + 7) * h * 0.55, s, s); }
  const hz = h * 0.8;
  // low flat-roofed buildings with a few lit windows, a water tower, power poles
  for (let k = 0; k < 14; k++) { const x = rnd(k * 5) * w, bw = 120 + rnd(k + 1) * 260, bh = 40 + rnd(k + 2) * 60; c.fillStyle = "#0A1E3C"; c.fillRect(x, hz - bh, bw, bh + 4); for (let j = 0; j < 6; j++) if (rnd(k * 17 + j) < 0.45) { c.fillStyle = "rgba(255,206,140,0.85)"; c.fillRect(x + 12 + j * bw / 6.5, hz - bh + 14, 14, 8); } }
  c.fillStyle = "#0A1E3C"; c.fillRect(w * 0.72, hz - 150, 10, 150); c.fillRect(w * 0.76, hz - 150, 10, 150); c.beginPath(); c.ellipse(w * 0.74, hz - 170, 70, 36, 0, 0, Math.PI * 2); c.fill();
  for (let k = 0; k < 40; k++) { const x = (k / 40) * w + rnd(k) * 40, r = 24 + rnd(k + 3) * 40; c.fillStyle = "#081A33"; c.beginPath(); c.arc(x, hz - r * 0.5, r, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = "#081A33"; c.fillRect(0, hz, w, h - hz);
});
