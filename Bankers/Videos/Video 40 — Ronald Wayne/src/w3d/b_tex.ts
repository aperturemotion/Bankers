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
  c.fillStyle = "#B9CBBE"; c.fillRect(0, 0, w, h);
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
  frame(c); tree(c);
});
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

// ── the MANUAL COVER (mark): typed on a white card cover, two staples (US Letter) ─────────────────────────────────────────────────────
export const manualTex = () => canvasTex("b40_manual", 1536, 1984, (c, w, h) => {
  c.fillStyle = "#F4F2EA"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.8); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(150,130,90,0.12)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  grain(c, w, h, 7000, (i) => rnd(i + 5153), "120,110,90", 0.02, 0.05, 1.5);
  const INK = "#1C2130";
  line(c, "APPLE-1", w / 2, 660, { px: 168, fam: MONO, color: INK, align: "center", w: 700, track: 14 });
  line(c, "OPERATION MANUAL", w / 2, 820, { px: 96, fam: MONO, color: INK, align: "center", w: 700, track: 6 });
  rule(c, w / 2 - 470, 900, w / 2 + 470, 5, INK);
  line(c, "APPLE COMPUTER COMPANY", w / 2, h - 300, { px: 58, fam: MONO, color: INK, align: "center", w: 700, track: 4 });
  // the staples' marks (the metal staples are 3-D on the booklet)
  c.fillStyle = "rgba(60,60,60,0.25)"; c.fillRect(80, 140, 10, 110); c.fillRect(80, h - 250, 10, 110);
});

// ── the ATARI wall sign: a painted board, plain capitals (no logo artwork) ──────────────────────────────────────────────────────────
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
  else { c.fillStyle = "rgba(230,240,255,0.95)"; for (let x = 16; x < w; x += 40) for (let y = 20; y < h; y += 40) { c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill(); } c.beginPath(); c.arc(w / 2, h / 2, 150, 0, Math.PI * 2); c.stroke(); }
  for (let y = 0; y < h; y += 4) { c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(0, y, w, 1.5); }   // scanlines
  const g = c.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.62); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.6)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
});
/** the cabinet's woodgrain laminate sides */
export const cabWoodTex = () => tileTex("cabwood", 1024, 1024, (c, w, h) => { woodDraw("#4A3424", "#1E140C", 7, 220)(c, w, h); }, true, [1, 1]);
/** the backlit marquee: a plain lit panel with stripes (no game artwork, no name) */
export const marqueeTex = (k = 0) => canvasTex("b40_marq_" + k, 512, 160, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, k ? "#2E6FC8" : "#1F4E9A"); g.addColorStop(1, k ? "#5C9AE8" : "#3F7FD0"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 4; i++) c.fillRect(0, 30 + i * 26, w, 10);
  c.fillStyle = "rgba(255,200,120,0.9)"; c.fillRect(0, h - 22, w, 8);
});
/** the typewriter's key legends: one cell per key (8 columns × 6 rows of 128 px) */
export const KEY_ROWS = ["1234567890-=", "QWERTYUIOP½", "ASDFGHJKL;'", "ZXCVBNM,./"];
export const keyAtlas = () => canvasTex("b40_keys", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#E9ECEF"; c.fillRect(0, 0, w, h);
  const all = KEY_ROWS.join("").split("");
  c.fillStyle = "#1A2230"; c.textAlign = "center"; c.textBaseline = "middle";
  all.forEach((ch, i) => { const x = (i % 8) * 128 + 64, y = Math.floor(i / 8) * 128 + 64; c.font = `700 64px ${SANS}`; c.fillText(ch, x, y + 4); });
  // cell 47: a blank key (space bar / function keys)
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
