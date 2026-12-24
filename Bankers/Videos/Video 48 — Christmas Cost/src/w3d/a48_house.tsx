// @ts-nocheck
// ★ V48 builder A — THE HERO HOUSE (hook): a clapboard cottage under snow, its picture window with the wreath, and the living room behind it. (metres; the
//   front wall's outer face is z = 0, the yard is +z, the room runs back to z = −4.7; ground y 0, room floor y 0.45)
//   Room: the decorated fir, a brick fireplace with a burning log fire, an oak mantel with a lit garland, stockings, a painting, a window seat with three
//   presents (tags TOYS, JEWELRY, CANDY) under the open garden window, an armchair, a lamp, a rug. The biggest present stands at the front window: its
//   card tag lies folded forward on it and springs up against the bow on "9.1%": CHRISTMAS / +9.1%.
import React, { useMemo } from "react";
import * as THREE from "three";
import { clamp01 } from "./kit";
import { winRect } from "./town_parts";
import { canvasTex, rnd, mats48, built, frame, B48, rb, rbox, Lm, fir, sprigGeo, sprigMat, mesh, slab, glows, pool, garland, swag, bow, gift, papers, tagGeo, tagShape, cardBase, wordTag, txt, FIG } from "./a48_kit";
import { paintingLake } from "./i2eq_lprint";
import { T48 } from "./a48_cam";

export const FL = 0.45, CE = 2.8, BZ = -4.7;                                   // floor, ceiling, back wall (inner face)
export const FWIN = { x0: -1.5, x1: 1.5, y0: 0.95, y1: 2.42, c: 0.85 };       // the front window: a clear centre pane ±c, a sash light each side
export const BWIN = { x0: 0.30, x1: 1.66, y0: 1.32, y1: 2.45 };               // the garden window (its casements stand open)
export const GIFT = { x: 0.02, z: -1.0, w: 0.96, h: 0.68, d: 0.62 };          // the biggest present
export const TAG = { w: 0.76, h: 0.47, y: FL + GIFT.h + 0.012, z: -0.80, lean: 0.2 };
const CREAM = "#ECEAE3", TR = "#E9ECEF";

// a wall in the xy plane between x0..x1, y0..y1 with rectangular holes, as boxes
export const wall = (m, mat, col, x0, x1, y0, y1, z0, z1, holes) => {
  const xs = [...new Set([x0, x1, ...holes.flatMap((h) => [h.x0, h.x1])])].sort((a, b) => a - b);
  for (let i = 0; i + 1 < xs.length; i++) { const a = xs[i], b = xs[i + 1]; const cut = holes.filter((h) => h.x0 <= a + 1e-6 && h.x1 >= b - 1e-6).sort((p, q) => p.y0 - q.y0); let y = y0; for (const h of [...cut, { y0: y1, y1: y1 }]) { if (h.y0 > y + 1e-4) B48(m, mat, [(a + b) / 2, (y + h.y0) / 2, (z0 + z1) / 2], [b - a, h.y0 - y, z1 - z0], col, { uo: [(a + b) / 2, (y + h.y0) / 2] }); y = h.y1; } }
};
const LB = [];
const bagTex = () => canvasTex("a48_bag", 512, 768, (c, w, h) => { const g = c.createRadialGradient(w / 2, h * 0.68, 10, w / 2, h * 0.62, h * 0.62); g.addColorStop(0, "#FFF3C4"); g.addColorStop(0.3, "#FFCB6E"); g.addColorStop(0.75, "#D98A36"); g.addColorStop(1, "#8E5524"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(120,66,22,0.35)"; c.fillRect(0, h * 0.9, w, h * 0.1); c.fillStyle = "rgba(255,250,214,0.95)"; for (let i = 0; i < 6; i++) { c.save(); c.translate(w / 2, h * 0.34); c.rotate((i * Math.PI) / 3); c.fillRect(-7, -110, 14, 110); c.fillRect(-34, -78, 68, 12); c.restore(); } });
const exterior = (m, G) => {
  wall(m, "lap", "#6F86A6", -4.2, 4.2, 0.3, 2.9, -0.13, -0.02, [FWIN]);
  // lap siding: tapered boards at 12.5 cm, cut round the window casing
  for (let y = 0.42; y < 2.8; y += 0.125) for (const [a, b] of y > FWIN.y0 - 0.2 && y < FWIN.y1 + 0.16 ? [[-4.2, FWIN.x0 - 0.13], [FWIN.x1 + 0.13, 4.2]] : [[-4.2, 4.2]]) B48(m, "lap", [(a + b) / 2, y, 0.0], [b - a, 0.137, 0.018], ["#7089AB", "#6C85A7", "#748DAF"][Math.round(y * 8) % 3], { r: [0.09, 0, 0], uo: [y * 3.7, y] });
  B48(m, "brick", [0, 0.17, 0.02], [8.5, 0.36, 0.14], "#C9BFBC");
  for (const s of [-1, 1]) B48(m, "paint", [s * 4.2, 1.5, 0.02], [0.16, 2.5, 0.1], TR);
  // the picture window: casing, head with a cap, a deep sill carrying snow, mullions, the two sash lights with muntins
  const { x0, x1, y0, y1, c } = FWIN, W = x1 - x0;
  for (const s of [-1, 1]) rb(m, "paint", [s * (x1 + 0.065), (y0 + y1) / 2, 0.02], [0.13, y1 - y0 + 0.02, 0.07], TR, { rad: 0.006 });
  rb(m, "paint", [0, y1 + 0.075, 0.025], [W + 0.36, 0.15, 0.08], TR, { rad: 0.006 }); rb(m, "paint", [0, y1 + 0.17, 0.05], [W + 0.46, 0.045, 0.15], TR, { rad: 0.01 });
  rb(m, "paint", [0, y0 - 0.035, 0.05], [W + 0.4, 0.07, 0.2], TR, { rad: 0.012 }); rb(m, "paint", [0, y0 - 0.12, 0.02], [W + 0.26, 0.1, 0.05], TR, { rad: 0.006 });
  G.push([slab(W + 0.32, 0.17, 0.06, 2, 40, 6, 0.4), Lm([0, y0, 0.055])]); G.push([slab(W + 0.42, 0.13, 0.055, 5, 40, 6, 0.4), Lm([0, y1 + 0.192, 0.055])]);
  for (const s of [-1, 1]) {
    rb(m, "paint", [s * (c + 0.045), (y0 + y1) / 2, -0.06], [0.09, y1 - y0, 0.14], TR, { rad: 0.005 }); rb(m, "paint", [s * (x1 - 0.02), (y0 + y1) / 2, -0.06], [0.04, y1 - y0, 0.14], TR, { rad: 0.005 });
    const a = c + 0.09, b = x1 - 0.04, cx = s * (a + b) / 2, w = b - a;
    for (const [yy, h] of [[y0 + 0.03, 0.06], [(y0 + y1) / 2, 0.05], [y1 - 0.03, 0.06]]) rb(m, "paint", [cx, yy, -0.05], [w, h, 0.04], TR, { rad: 0.004 });
    for (const sx of [-1, 1]) rb(m, "paint", [cx + sx * (w / 2 - 0.018), (y0 + y1) / 2, -0.05], [0.036, y1 - y0, 0.04], TR, { rad: 0.004 });
    B48(m, "paint", [cx, (y0 + y1) / 2, -0.05], [0.018, y1 - y0, 0.024], TR); for (const k of [0.25, 0.75]) B48(m, "paint", [cx, y0 + (y1 - y0) * k, -0.05], [w, 0.018, 0.024], TR);
  }
  for (const yy of [y0 + 0.015, y1 - 0.015]) rb(m, "paint", [0, yy, -0.06], [2 * c, 0.03, 0.14], TR, { rad: 0.004 });
  // panelled shutters
  for (const s of [-1, 1]) { const x = s * (x1 + 0.38); rb(m, "paint", [x, (y0 + y1) / 2, 0.045], [0.44, y1 - y0 + 0.06, 0.035], "#1D3A5F", { rad: 0.006 }); for (let k = 0; k < 17; k++) B48(m, "paint", [x, y0 + 0.08 + k * 0.081, 0.066], [0.34, 0.06, 0.012], "#24466F", { r: [0.5, 0, 0] }); }
  // the roof: rafters' soffit, fascia, gutter, shingles, the snow on it, icicles, the coloured bulbs under the gutter
  const S = 0.17, ez = 0.46, L = Math.hypot(2.95, 2.95 * S), a = Math.atan(S), cy = 2.86 + 1.475 * S, T0 = 0.1;
  B48(m, "paint", [0, 2.80, 0.22], [8.9, 0.04, 0.5], "#D9DEE5"); B48(m, "paint", [0, 2.84, ez + 0.01], [9.0, 0.2, 0.04], TR);
  m.cyl("paint", [0, 2.88, ez + 0.09], 0.062, 9.0, "#DDE2E8", { r: [0, 0, Math.PI / 2], seg: 12 });
  B48(m, "shingle", [0, cy + T0 / 2, ez - 1.475], [9.0, T0, L], "#E4EAF4", { r: [a, 0, 0] }); B48(m, "shingle", [0, cy + T0 / 2, ez - 1.475 - 2.95], [9.0, T0, L], "#E4EAF4", { r: [-a, 0, 0] });
  G.push([slab(9.1, L - 0.12, 0.19, 7, 130, 40, 0.6), Lm([0, cy + T0 + 0.02, ez - 1.475 - 0.1], [1, 1, 1], [a, 0, 0])]);
  // an attic dormer on the front slope: a lit sash, its own snowy gable
  m.push([1.62, 2.86 + 1.0 * S + 0.1, ez - 1.0], 0); B48(m, "lap", [0, 0.24, -0.5], [0.8, 0.62, 1.2], "#7089AB"); m.quad("win", [0, 0.3, 0.115], 0.42, 0.42, "#FFFFFF", winRect(2, 0)); for (const s of [-1, 1]) { B48(m, "paint", [s * 0.235, 0.3, 0.125], [0.055, 0.53, 0.04], TR); B48(m, "paint", [s * 0.39, 0.25, 0.115], [0.06, 0.62, 0.04], TR); } for (const y of [0.055, 0.54]) B48(m, "paint", [0, y, 0.13], [0.56, 0.055, 0.06], TR);
  { const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute([-0.4, 0.55, 0.1, 0.4, 0.55, 0.1, 0, 0.83, 0.1], 3)); tg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 0.8, 0, 0.4, 0.3], 2)); tg.setAttribute("normal", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); tg.setIndex([0, 1, 2]); m.add("lap", tg, new THREE.Matrix4(), "#7089AB", {}); }
  for (const s of [-1, 1]) { const q = Math.atan2(0.28, 0.4); B48(m, "shingle", [s * 0.25, 0.69, -0.42], [0.62, 0.045, 1.3], "#E4EAF4", { r: [0, 0, -s * q] }); B48(m, "paint", [s * 0.25, 0.66, 0.245], [0.62, 0.07, 0.03], TR, { r: [0, 0, -s * q] }); const mx = m.M.clone().multiply(Lm([s * 0.235, 0.725, -0.44], [1, 1, 1], [0, 0, -s * q])); G.push([slab(0.55, 1.24, 0.09, 3 + s, 14, 20, 0.4), mx]); }
  m.pop(); G.push([slab(9.1, L + 0.1, 0.17, 9, 60, 16, 0.42), Lm([0, cy + T0, ez - 1.475 - 2.95], [1, 1, 1], [-a, 0, 0])]);
  for (let i = 0; i < 88; i++) { const x = -4.2 + i * 0.096 + rnd(i) * 0.05, l = 0.05 + 0.2 * rnd(i * 3) ** 2; if (rnd(i * 7) < 0.25) continue; m.add("ice", new THREE.ConeGeometry(0.010 + l * 0.04, l, 6), Lm([x, 2.83 - l / 2, ez + 0.12], [1, 1, 1], [Math.PI, 0, 0]), "#DDE9F8"); }
  // the chimney over the hearth
  B48(m, "brick", [-0.62, 3.7, -4.98], [0.92, 2.5, 0.6], "#D2C6C2", { uo: [0.2, 0.1] }); for (let k = 0; k < 3; k++) B48(m, "brick", [-0.62, 4.72 + k * 0.075, -4.98], [0.98 + k * 0.05, 0.075, 0.66 + k * 0.05], "#CDBFBA", { uo: [0.3 * k, 0.4] }); B48(m, "stone", [-0.62, 4.97, -4.98], [1.14, 0.08, 0.82], "#AEB6C1"); G.push([slab(1.12, 0.8, 0.12, 4, 16, 12, 0.3), Lm([-0.62, 5.01, -4.98])]); m.cyl("rubber", [-0.62, 5.16, -4.98], 0.13, 0.3, "#6A4438", { seg: 16 });
  // the yard: a stepping path cleared through the snow, box hedges are sprigs (below)
  // a cleared flagstone path along the front, a row of lit paper-bag lanterns (luminarias, sand in the foot, a candle inside) on each side of it
  for (let i = 0; i < 12; i++) rb(m, "stone", [-3.3 + i * 0.6, 0.085, 1.72 + 0.03 * Math.sin(i * 2.3)], [0.53, 0.05, 0.46 + 0.05 * Math.sin(i * 4)], ["#A2ABB8", "#B2BAC5", "#949EAC"][i % 3], { rad: 0.018, ry: 0.06 * Math.sin(i * 3) });
  for (let i = 0; i < 12; i++) for (const [z, o] of [[1.27, 0], [2.2, 0.24]]) { const x = -2.9 + i * 0.5 + o, y = 0.112; if (Math.abs(x) > 1.85) continue; m.push([x, y, z], 0.5 * Math.sin(i * 3 + z)); m.quad("p_bag", [0, 0.1, 0.055], 0.13, 0.2, "#FFFFFF", [0, 0, 1, 1]); m.quad("p_bag", [0, 0.1, -0.055], 0.13, 0.2, "#FFFFFF", [0, 0, 1, 1], { r: [0, Math.PI, 0] }); for (const s of [-1, 1]) m.quad("p_bag", [s * 0.065, 0.1, 0], 0.11, 0.2, "#EFDCC8", [0, 0, 1, 1], { r: [0, s * Math.PI / 2, 0] }); m.pop(); LB.push([x, y, z]); }
};
export const bulbsOn = (m, W, pts, seed, r = 0.022, cols = ["#FF5140", "#FFC04E", "#4FD07C", "#5B9DFF", "#FF9A3C"], gs = 0.24) => pts.forEach(([x, y, z], i) => { const c = cols[(i + seed) % cols.length]; m.sph("lamp", [x, y, z], [r, r * 1.35, r], c, { seg: r > 0.015 ? 16 : 8 }); W.push([x, y, z + 0.02, gs, c]); });

export const stockingG = (() => { let g = null; return () => { if (g) return g; const s = new THREE.Shape(); s.moveTo(-0.075, 0); s.lineTo(0.075, 0); s.lineTo(0.08, -0.2); s.quadraticCurveTo(0.085, -0.27, 0.16, -0.31); s.quadraticCurveTo(0.21, -0.36, 0.15, -0.405); s.quadraticCurveTo(0.02, -0.43, -0.055, -0.37); s.quadraticCurveTo(-0.09, -0.32, -0.075, -0.2); s.closePath(); g = new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.018, bevelSegments: 4, curveSegments: 14 }); return g; }; })();
const interior = (m, W, S) => {
  const zf = -0.14, X = 2.95;
  B48(m, "floor", [0, FL - 0.03, (zf + BZ) / 2], [2 * X, 0.06, zf - BZ], "#FFF3E2"); B48(m, "stone", [0, 0.2, (zf + BZ) / 2], [2 * X, 0.4, zf - BZ], "#8C949F");
  wall(m, "plaster", "#D9CDB6", -X, X, FL, CE, zf - 0.03, zf, [FWIN]);
  wall(m, "plaster", "#8EA6C2", -X, X, FL, CE, BZ - 0.16, BZ, [BWIN, { x0: -1.0, x1: -0.24, y0: FL, y1: FL + 0.72 }]);
  for (const s of [-1, 1]) B48(m, "plaster", [s * (X + 0.05), (FL + CE) / 2, (zf + BZ) / 2], [0.1, CE - FL, zf - BZ], "#8EA6C2");
  B48(m, "plaster", [0, CE + 0.02, (zf + BZ) / 2], [2 * X, 0.04, zf - BZ], "#EFEAE0"); for (const z of [-1.5, -3.1]) rb(m, "lap", [0, CE - 0.07, z], [2 * X, 0.14, 0.15], "#8A5E42", { rad: 0.012 });
  // crown, skirting, wainscot panels on the back wall
  rb(m, "paint", [0, CE - 0.05, BZ + 0.04], [2 * X, 0.1, 0.08], CREAM); 
  for (const [a, b] of [[-X, -1.52], [0.28, X]]) { B48(m, "paint", [(a + b) / 2, FL + 0.42, BZ + 0.012], [b - a, 0.84, 0.024], CREAM); rb(m, "paint", [(a + b) / 2, FL + 0.87, BZ + 0.03], [b - a, 0.05, 0.06], CREAM); rb(m, "paint", [(a + b) / 2, FL + 0.08, BZ + 0.03], [b - a, 0.16, 0.05], CREAM); for (let x = a + 0.28; x < b - 0.1; x += 0.52) rb(m, "paint", [x, FL + 0.5, BZ + 0.03], [0.38, 0.5, 0.02], CREAM, { rad: 0.008 }); }
  // the rug (woven border), hearth stone
  B48(m, "rug", [0.35, FL + 0.007, -2.6], [2.7, 0.014, 2.0], "#8E2A30"); B48(m, "rug", [0.35, FL + 0.010, -2.6], [2.48, 0.016, 1.78], "#D8CDB8"); B48(m, "rug", [0.35, FL + 0.013, -2.6], [2.32, 0.018, 1.62], "#27466F"); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) B48(m, "rug", [-0.55 + i * 0.45, FL + 0.016, -3.15 + j * 0.55], [0.2, 0.018, 0.2], (i + j) % 2 ? "#C9A65E" : "#A9343A", { ry: Math.PI / 4 });
  // ── the fireplace: brick breast to the ceiling, arch, fire-back, iron grate, burning logs, hearth, oak mantel on corbels
  const fx = -0.62, hw = 0.78, fz = BZ + 0.24;
  for (const [a, b, y0, y1] of [[-hw, -0.38, FL, CE], [0.38, hw, FL, CE], [-0.38, 0.38, FL + 0.72, CE]]) B48(m, "brick", [fx + (a + b) / 2, (y0 + y1) / 2, (BZ + fz) / 2], [b - a, y1 - y0, fz - BZ], "#D8C4BC", { uo: [a, y0] });
  for (let i = 0; i < 9; i++) B48(m, "brick", [fx - 0.36 + i * 0.09, FL + 0.77, fz + 0.012], [0.075, 0.17, 0.03], i % 2 ? "#C9A597" : "#B98A7C", { r: [0, 0, (4 - i) * 0.055], uo: [i * 0.13, 0] });
  B48(m, "brickD", [fx, FL + 0.36, BZ - 0.32], [0.78, 0.74, 0.05], "#4A3B36"); for (const s of [-1, 1]) B48(m, "brickD", [fx + s * 0.4, FL + 0.36, BZ - 0.04], [0.04, 0.74, 0.56], "#5A4942"); B48(m, "brickD", [fx, FL + 0.03, BZ - 0.02], [0.78, 0.06, 0.6], "#3E332F");
  rb(m, "stone", [fx, FL + 0.045, fz + 0.24], [1.72, 0.09, 0.5], "#8E959F", { rad: 0.012 });
  for (const s of [-1, 1]) { m.cyl("iron", [fx + s * 0.25, FL + 0.2, BZ + 0.16], 0.014, 0.3, "#23272E", { seg: 10 }); m.sph("gold", [fx + s * 0.25, FL + 0.37, BZ + 0.16], 0.03, "#D9A94E", { seg: 14 }); } for (let i = 0; i < 6; i++) m.cyl("iron", [fx - 0.25 + i * 0.1, FL + 0.13, BZ - 0.02], 0.009, 0.34, "#23272E", { r: [Math.PI / 2, 0, 0], seg: 8 });
  for (const [x, y, z, r, l, a, b] of [[0, 0.19, -0.1, 0.062, 0.6, 0.06, 0.05], [0.02, 0.185, 0.05, 0.055, 0.56, -0.08, 0], [-0.03, 0.29, -0.03, 0.05, 0.52, 0.25, 0.1]]) { m.cyl("bark", [fx + x, FL + y, BZ + z], r, l, "#7A5B48", { r: [a, 0, Math.PI / 2 + b], seg: 14, metric: true }); for (const s of [-1, 1]) m.cyl("wood", [fx + x + s * l / 2, FL + y, BZ + z], r * 0.93, 0.006, "#D8A66E", { r: [a, 0, Math.PI / 2 + b], seg: 14 }); }
  for (let i = 0; i < 46; i++) m.ico("lamp", [fx + (rnd(i) - 0.5) * 0.5, FL + 0.085 + rnd(i * 5) * 0.03, BZ - 0.02 + (rnd(i * 3) - 0.5) * 0.3], 0.012 + 0.016 * rnd(i * 7), ["#FF5A14", "#FF8A24", "#C8320C", "#FFB040"][i % 4]);
  rb(m, "lap", [fx, FL + 1.2, fz + 0.09], [1.86, 0.09, 0.3], "#A9764C", { rad: 0.012 }); rb(m, "lap", [fx, FL + 1.135, fz + 0.06], [1.74, 0.045, 0.22], "#9A6A44", { rad: 0.01 }); for (const s of [-1, 1]) rb(m, "lap", [fx + s * 0.68, FL + 1.03, fz + 0.055], [0.11, 0.18, 0.12], "#94643F", { rad: 0.02 });
  // on the mantel: candles in brass sticks, a clock-free row of small things; the lit garland along its edge
  for (const [x, h] of [[-0.8, 0.2], [-0.66, 0.14], [0.68, 0.14], [0.8, 0.2]]) { m.cyl("gold", [fx + x, FL + 1.255, fz + 0.1], 0.036, 0.02, "#D9A94E", { seg: 20 }); m.cyl("gold", [fx + x, FL + 1.29, fz + 0.1], 0.012, 0.06, "#D9A94E", { seg: 14 }); m.cyl("paint", [fx + x, FL + 1.32 + h / 2, fz + 0.1], 0.016, h, "#F6F0E2", { seg: 16 }); m.sph("lamp", [fx + x, FL + 1.345 + h, fz + 0.1], [0.007, 0.02, 0.007], "#FFD27A", { seg: 8 }); W.push([fx + x, FL + 1.345 + h, fz + 0.12, 0.3, "#FFB65A"]); }
  const g1 = garland([[fx - 0.95, FL + 1.12, fz + 0.27], ...swag([fx - 0.86, FL + 1.27, fz + 0.27], [fx, FL + 1.27, fz + 0.27], 0.075, 7), ...swag([fx, FL + 1.27, fz + 0.27], [fx + 0.86, FL + 1.27, fz + 0.27], 0.075, 7).slice(1), [fx + 0.95, FL + 1.12, fz + 0.27]], { size: 0.14, n: 58, thick: 0.1, seed: 4 }); S.push(...g1.list);
  bulbsOn(m, W, Array.from({ length: 24 }, (_, i) => { const p = g1.curve.getPointAt((i + 0.5) / 24); return [p.x, p.y - 0.01 + 0.03 * Math.sin(i * 2), p.z + 0.075]; }), 0, 0.013, ["#FFE0A0"], 0.2);
  for (const x of [-0.88, 0, 0.88]) bow(m, [fx + x, FL + 1.25, fz + 0.36], 0.1, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.2, 0, 0] });
  // stockings hung from brass hooks: knitted, cuffed
  [[-0.5, "#A8232D"], [-0.17, "#2B5A40"], [0.16, "#A8232D"], [0.49, "#1F4478"]].forEach(([x, c], i) => { m.add("knit", stockingG(), Lm([fx + x, FL + 1.075, fz + 0.075], [0.92, 0.92, 0.92], [0, 0, 0.05 * (i % 2 ? 1 : -1)]), c, { metric: true }); rb(m, "rug", [fx + x, FL + 1.06, fz + 0.094], [0.185, 0.085, 0.095], "#F3EFE6", { rad: 0.03, seg: 4 }); m.cyl("gold", [fx + x, FL + 1.125, fz + 0.1], 0.006, 0.05, "#D9A94E", { seg: 8 }); });
  // the painting over it, in a gilt frame
  rb(m, "gold", [fx, FL + 1.86, fz + 0.025], [0.92, 0.62, 0.05], "#C99A4A", { rad: 0.014, seg: 3 }); m.quad("p_lake", [fx, FL + 1.86, fz + 0.056], 0.78, 0.48, "#FFFFFF", [0, 0, 1, 1]);
  // ── the garden window: jamb, casing, sill, two open casements outside, a pine swag over it; the window seat with its cushion
  const { x0, x1, y0, y1 } = BWIN, cx = (x0 + x1) / 2, bw = x1 - x0;
  for (const s of [-1, 1]) { rb(m, "paint", [cx + s * (bw / 2 + 0.055), (y0 + y1) / 2, BZ + 0.025], [0.11, y1 - y0 + 0.02, 0.05], CREAM, { rad: 0.008 }); B48(m, "paint", [cx + s * (bw / 2 - 0.01), (y0 + y1) / 2, BZ - 0.09], [0.03, y1 - y0, 0.19], CREAM);
    const hx = cx + s * (bw / 2 - 0.02), cw = bw / 2 - 0.02; m.push([hx, (y0 + y1) / 2, BZ - 0.2], s * 1.75);   // hinged at the jamb, swung out past square
    const h = y1 - y0 - 0.03, o = -s * cw / 2; for (const q of [-1, 1]) { rb(m, "paint", [o + q * (cw / 2 - 0.025), 0, 0], [0.05, h, 0.04], CREAM, { rad: 0.006 }); rb(m, "paint", [o, q * (h / 2 - 0.028), 0], [cw, 0.056, 0.04], CREAM, { rad: 0.006 }); } B48(m, "paint", [o, 0, 0], [0.02, h, 0.026], CREAM); for (const k of [-0.17, 0.17]) B48(m, "paint", [o, k * h, 0], [cw, 0.02, 0.026], CREAM); m.pop(); }
  rb(m, "paint", [cx, y1 + 0.06, BZ + 0.03], [bw + 0.3, 0.12, 0.06], CREAM, { rad: 0.008 }); rb(m, "paint", [cx, y0 - 0.02, BZ + 0.0], [bw + 0.26, 0.04, 0.2], CREAM, { rad: 0.01 }); B48(m, "paint", [cx, y1 - 0.012, BZ - 0.09], [bw, 0.024, 0.19], CREAM); B48(m, "paint", [cx, y0 - 0.02, BZ - 0.17], [bw + 0.1, 0.05, 0.2], CREAM);
  const g2 = garland(swag([x0 - 0.1, y1 + 0.12, BZ + 0.09], [x1 + 0.1, y1 + 0.12, BZ + 0.09], 0.05, 9), { size: 0.12, n: 60, thick: 0.08, seed: 9 }); S.push(...g2.list); bulbsOn(m, W, Array.from({ length: 14 }, (_, i) => { const p = g2.curve.getPointAt((i + 0.5) / 14); return [p.x, p.y, p.z + 0.06]; }), 0, 0.012, ["#FFE0A0"], 0.18);
  for (const x of [x0 - 0.08, x1 + 0.08]) bow(m, [x, y1 + 0.1, BZ + 0.15], 0.1, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.2, 0, 0] });
  const sy = FL + 0.44, sz = BZ + 0.27; rb(m, "paint", [cx, FL + 0.21, sz], [1.72, 0.42, 0.5], CREAM, { rad: 0.008 }); for (let i = 0; i < 3; i++) rb(m, "paint", [cx - 0.55 + i * 0.55, FL + 0.22, sz + 0.25], [0.46, 0.28, 0.02], "#DDDAD0", { rad: 0.008 }); rb(m, "velvet", [cx, sy + 0.025, sz + 0.01], [1.7, 0.09, 0.5], "#33557F", { rad: 0.03, seg: 4 });
  const cy = sy + 0.071;
  gift(m, [cx - 0.42, cy, sz + 0.0], [0.42, 0.25, 0.32], 0.12, "stripe", "#1F5A3E", { bw: 0.035, bs: 0.13 });
  gift(m, [cx + 0.1, cy, sz + 0.03], [0.26, 0.17, 0.24], -0.16, "gold", "#A81F2A", { bw: 0.026, bs: 0.09 });
  gift(m, [cx + 0.55, cy, sz + 0.0], [0.36, 0.21, 0.3], -0.1, "dots", "#1D4078", { bw: 0.034, bs: 0.12 });
  // ── more presents: round the tree and on the hearth
  for (const [x, z, w, h, d, r, p, c] of [[-1.62, -1.02, 0.5, 0.34, 0.4, 0.3, "flakes", "#D9DEE6"], [-0.78, -1.62, 0.36, 0.44, 0.34, -0.25, "pines", "#A81F2A"], [-0.82, -2.25, 0.46, 0.24, 0.36, 0.5, "dots", "#1F5A3E"], [-1.9, -1.75, 0.42, 0.5, 0.36, 0.1, "stars", "#C9A050"], [-0.72, -1.12, 0.3, 0.2, 0.28, 0.35, "gold", "#1D4078"], [1.0, -1.18, 0.0, 0, 0, 0, "", ""], [-1.18, -0.66, 0.4, 0.2, 0.3, -0.2, "stripe", "#A81F2A"], [1.72, -1.35, 0.5, 0.42, 0.44, -0.3, "plaid", "#D8B25C"], [1.6, -0.62, 0.42, 0.3, 0.34, 0.2, "stars", "#A81F2A"], [1.68, -1.95, 0.4, 0.26, 0.34, 0.15, "flakes", "#C9D3E0"], [1.72, -1.36, 0.0, 0, 0, 0, "", ""], [0.18, -3.0, 0.34, 0.24, 0.3, 0.3, "pines", "#1F5A3E"], [0.62, -3.35, 0.4, 0.3, 0.3, -0.12, "flakes", "#D9DEE6"], [1.25, -3.0, 0.36, 0.22, 0.34, 0.24, "stripe", "#1D4078"]]) if (w) gift(m, [x, FL + 0.022, z], [w, h, d], r, p, c, { bw: 0.04, bs: 0.13 });
  // the biggest one, at the window
  gift(m, [GIFT.x, FL, GIFT.z], [GIFT.w, GIFT.h, GIFT.d], 0, "plaid", "#E8DCC0", { bw: 0.085, bs: 0.27, bowAt: [0, -0.06] });
  // ── the tree stand, trunk; the armchair and its lamp, a side table; curtains
  m.cyl("wood", [TREE.x, FL + 0.17, TREE.z], 0.045, 0.34, "#6E4E38", { seg: 12 }); m.cyl("rug", [TREE.x, FL + 0.03, TREE.z], 0.5, 0.05, "#A3262F", { seg: 40, rt: 0.55 }); m.cyl("rug", [TREE.x, FL + 0.012, TREE.z], 0.56, 0.02, "#F1ECE0", { seg: 40 });
  frame(m, [2.25, FL, -2.9], -1.05, 1, () => { rb(m, "velvet", [0, 0.27, 0], [0.8, 0.3, 0.76], "#9C2F38", { rad: 0.06, seg: 5 }); rb(m, "velvet", [0, 0.47, 0.05], [0.56, 0.15, 0.62], "#AB3A43", { rad: 0.06, seg: 5 }); rb(m, "velvet", [0, 0.72, -0.32], [0.72, 0.78, 0.18], "#9C2F38", { rad: 0.08, seg: 5, r: [-0.14, 0, 0] }); for (const s of [-1, 1]) rb(m, "velvet", [s * 0.36, 0.46, 0.02], [0.15, 0.34, 0.74], "#9C2F38", { rad: 0.06, seg: 5 }); for (const x of [-0.32, 0.32]) for (const z of [-0.3, 0.32]) m.cyl("wood", [x, 0.06, z], 0.026, 0.12, "#6E4A30", { seg: 12 }); rb(m, "knit", [0.1, 0.62, -0.17], [0.4, 0.36, 0.1], "#E6DCC6", { rad: 0.045, seg: 5, r: [-0.2, 0, 0.1] }); });
  m.cyl("gold", [2.62, FL + 0.02, -3.9], 0.15, 0.03, "#C99A4A", { seg: 28 }); m.cyl("gold", [2.62, FL + 0.75, -3.9], 0.013, 1.46, "#C99A4A", { seg: 12 }); m.cyl("lamp", [2.62, FL + 1.55, -3.9], 0.2, 0.26, "#FFE0AE", { seg: 32, rt: 0.68, open: true }); W.push([2.62, FL + 1.5, -3.8, 1.6, "#FFB868"]);
  // front curtains, drawn to the sides, on a brass rod
  m.cyl("gold", [0, FWIN.y1 + 0.13, zf - 0.09], 0.014, 3.5, "#D0A04C", { r: [0, 0, Math.PI / 2], seg: 12 });
  for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(0.34, 1.95, 60, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i); p.setX(i, u * (1 - 0.2 * Math.exp(-((v + 0.25) ** 2) * 9))); p.setZ(i, 0.032 * Math.sin(u * 115) * (0.7 + 0.3 * (0.5 - v / 1.95))); } g.computeVertexNormals(); m.add("linen", g, Lm([s * 1.62, FL + 1.12, zf - 0.09]), "#EADFC8", { metric: true }); }
};
export const TREE = { x: -1.26, z: -1.85 };
export const tree = (m, W, S) => {
  const h = 2.12, F = fir({ h, r: 0.74, y0: 0.32, whorls: 22, per: 15, card: 0.19, seed: 5, full: 1.05 }), at = (p) => [p[0] + TREE.x, p[1] + FL + 0.02, p[2] + TREE.z];
  for (const s of F.list) S.push([...at(s), ...s.slice(3)]);
  const tips = F.tips.filter((_, i) => i % 2 === 0), C = ["#B3202A", "#D7A545", "#2F5FA8", "#C9D3DF", "#B3202A", "#E3C27A"];
  tips.forEach(([x, y, z, nx, , nz, l, t], i) => { const p = at([x * 0.97, y - 0.055, z * 0.97]), r = 0.026 + 0.018 * rnd(i * 3); if (i % 3 === 2) return; const c = C[i % 6]; m.sph("ball", p, r, c, { seg: 18 }); m.cyl("gold", [p[0], p[1] + r + 0.004, p[2]], 0.008, 0.012, "#D9A94E", { seg: 8 }); });
  // candy canes, gold stars, small bows on some tips
  tips.forEach(([x, y, z, nx, , nz], i) => { if (i % 3 !== 2) return; const p = at([x * 1.0, y, z * 1.0]), ry = Math.atan2(nx, nz); if (i % 2) bow(m, [p[0], p[1], p[2]], 0.052, "#B3202A", ry, { loops: 0, tilt: [Math.PI / 2 - 0.3, 0, 0] }); else for (let k = 0; k < 10; k++) { const a = k < 6 ? null : (k - 5) / 5 * Math.PI, q = a === null ? [0, -0.07 + k * 0.014] : [0.02 - 0.02 * Math.cos(a), 0.0 + 0.02 * Math.sin(a) + 0.012]; m.sph("paint", [p[0] + q[0], p[1] - 0.02 + q[1], p[2] + 0.01], [0.0085, 0.009, 0.0085], k % 2 ? "#C2242E" : "#F6F3EC", { seg: 8 }); } });
  // the string of warm lights and a bead garland wound round it
  const L = []; for (let i = 0; i < 190; i++) { const t = i / 190, a = t * 6.283 * 9.2, y = 0.42 + (h - 0.55) * t, r = 0.74 * Math.pow(1 - (y - 0.32) / (h - 0.32), 0.85) * 0.99 + 0.035; L.push(at([Math.cos(a) * r, y - 0.1 * r, Math.sin(a) * r])); } bulbsOn(m, W, L, 0, 0.0115, ["#FFD890", "#FFE6B4", "#FFCF7A"], 0.17);
  for (let i = 0; i < 520; i++) { const t = i / 520, a = 1 + t * 6.283 * 6.6, y = 0.4 + (h - 0.5) * t, r = 0.74 * Math.pow(1 - (y - 0.32) / (h - 0.32), 0.85) + 0.02, sg = 0.035 * Math.abs(Math.sin(a * 3.5)); m.sph("ball", at([Math.cos(a) * r, y - 0.1 * r - 0.02 + sg - 0.03, Math.sin(a) * r]), 0.0095, "#C2242E", { seg: 7 }); }
  // the star
  const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.055 : 0.125; st[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } st.closePath();
  m.add("gold", new THREE.ExtrudeGeometry(st, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 2 }), Lm(at([0, h + 0.07, -0.005])), "#F0C35E"); W.push([...at([0, h + 0.07, 0.05]), 0.7, "#FFC66A"]);
};
// two wreaths on the sash lights at the sides of the picture window (the clear pane and the tag stay free), each on a red ribbon
const wreath = (m, W, S) => { for (const x of [-1.2, 1.2]) wreath1(m, W, S, { x, y: 1.92, r: 0.135, z: 0.045 }); trimF(m, W, S); };
const wreath1 = (m, W, S, WR) => {
  const { x, y, r, z } = WR; m.add("bark", new THREE.TorusGeometry(r, 0.026, 10, 48), Lm([x, y, z]), "#6A4C36");
  for (let i = 0; i < 230; i++) { const a = (i / 230) * 6.283 * 3, b = rnd(i * 3) * 6.283, rr = r + 0.032 * Math.cos(b), t = i % 2 ? 1 : -1; S.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr, z + 0.02 + 0.025 * Math.abs(Math.sin(b)), Math.cos(a) * Math.cos(b) * 0.9 - Math.sin(a) * t * 0.7, Math.sin(a) * Math.cos(b) * 0.9 + Math.cos(a) * t * 0.7, 0.55 * Math.abs(Math.sin(b)) + 0.1, 0.10 + 0.03 * rnd(i * 7), 0.5 + 0.5 * rnd(i)]); }
  for (let i = 0; i < 54; i++) { const a = Math.floor(i / 6) * 0.698 + 0.25 + (rnd(i) - 0.5) * 0.12, rr = r + (rnd(i * 3) - 0.5) * 0.06; m.sph("ball", [x + Math.cos(a) * rr, y + Math.sin(a) * rr, z + 0.075 + 0.012 * rnd(i * 5)], 0.0105, "#C01F2A", { seg: 10 }); }
  bulbsOn(m, W, Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.283 + 0.1; return [x + Math.cos(a) * (r + 0.01), y + Math.sin(a) * (r + 0.01), z + 0.082]; }), 0, 0.0085, ["#FFE2A4"], 0.13);
  for (const s of [-1, 1]) B48(m, "satin", [x + s * 0.012, (y + r + FWIN.y1 + 0.04) / 2, z + 0.035], [0.03, FWIN.y1 + 0.04 - y - r + 0.04, 0.003], "#B3202A", { r: [0.0, 0, s * 0.05] }); m.cyl("gold", [x, FWIN.y1 + 0.06, 0.09], 0.007, 0.05, "#D9A94E", { r: [Math.PI / 2, 0, 0], seg: 10 });
  bow(m, [x, y + r + 0.015, z + 0.075], 0.09, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.15, 0, 0] });
};
const trimF = (m, W, S) => {   // a fir garland with bulbs over the window's head
  const g = garland([[-1.72, 1.7, 0.1], [-1.69, 2.2, 0.11], ...swag([-1.62, 2.54, 0.13], [0, 2.58, 0.13], 0.05, 8), ...swag([0, 2.58, 0.13], [1.62, 2.54, 0.13], 0.05, 8).slice(1), [1.69, 2.2, 0.11], [1.72, 1.7, 0.1]], { size: 0.15, n: 70, thick: 0.10, seed: 21 }); S.push(...g.list);
  bulbsOn(m, W, Array.from({ length: 46 }, (_, i) => { const p = g.curve.getPointAt((i + 0.5) / 46); return [p.x, p.y + 0.03 * Math.sin(i * 3), p.z + 0.085]; }), 1, 0.017, undefined, 0.24);
  for (const s of [-1, 1]) bow(m, [s * 1.66, 2.52, 0.24], 0.17, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.15, 0, 0] });
  // the big bulbs under the gutter, on their cable
  bulbsOn(m, W, Array.from({ length: 34 }, (_, i) => [-4.3 + i * 0.26, 2.72 - 0.02 * (i % 2), 0.56]), 2, 0.03, undefined, 0.42); m.cyl("rubber", [0, 2.765, 0.56], 0.007, 8.8, "#14301F", { r: [0, 0, Math.PI / 2], seg: 6 });
};
// the window box under the sill: oak-brown boards on brackets, packed with cut fir, red berries, cones and a string of warm lights; a snow drift along the wall
const planter = (m, W, S, G) => {
  rb(m, "lap", [0, 0.62, 0.17], [3.0, 0.2, 0.24], "#9A6242", { rad: 0.012 }); for (const y of [0.545, 0.7]) rb(m, "paint", [0, y, 0.295], [3.04, 0.03, 0.02], TR, { rad: 0.004 }); for (const x of [-1.2, -0.4, 0.4, 1.2]) rb(m, "iron", [x, 0.47, 0.12], [0.03, 0.12, 0.2], "#2A3442", { rad: 0.004 });
  for (let i = 0; i < 520; i++) { const x = -1.46 + 2.92 * rnd(i * 3 + 1), fr = rnd(i * 5), a = (rnd(i * 7) - 0.5) * 1.5; S.push([x, 0.69 + 0.03 * rnd(i * 11), 0.12 + 0.16 * fr, Math.sin(a), 0.35 + 0.5 * (1 - fr), 0.25 + 1.0 * fr, 0.13 + 0.07 * rnd(i * 13), 0.45 + 0.55 * rnd(i * 17)]); }
  for (let i = 0; i < 26; i++) { const x = -1.4 + i * 0.112; for (let k = 0; k < 4; k++) m.sph("ball", [x + 0.022 * Math.cos(k * 1.7 + i), 0.79 + 0.02 * Math.sin(k * 2.3) + 0.03 * rnd(i), 0.3 + 0.03 * rnd(i * 3) + 0.012 * k], 0.012, "#C01F2A", { seg: 9 }); }
  bulbsOn(m, W, Array.from({ length: 36 }, (_, i) => [-1.45 + i * 0.083, 0.76 + 0.05 * Math.sin(i * 1.9), 0.33 + 0.03 * Math.sin(i * 3.1)]), 0, 0.012, ["#FFE6B0"], 0.2);
  for (const x of [-1.5, 0, 1.5]) bow(m, [x, 0.66, 0.31], 0.12, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.15, 0, 0] });
  for (let i = 0; i < 9; i++) G.push([slab(0.26 + 0.2 * rnd(i), 0.12, 0.035, i, 12, 6, 0.6), Lm([-1.3 + i * 0.33, 0.775, 0.2], [1, 1, 1], [0.12, 0.1 * Math.sin(i), 0])]);
  G.push([slab(8.6, 0.95, 0.26, 12, 120, 16, 0.6), Lm([0, 0.02, 0.42])]);
};

let _h = null;
const houseGroup = () => {
  if (_h) return _h;
  const root = new THREE.Group(), G = [], W = [], S = [];
  const lake = new THREE.MeshStandardMaterial({ map: paintingLake(), vertexColors: true, roughness: 0.6 });
  root.add(built((m) => { exterior(m, G); interior(m, W, S); tree(m, W, S); wreath(m, W, S); planter(m, W, S, G); for (const [g, mx] of G) m.add(g.attributes.position.count > 900 ? "snow" : "snowS", g, mx, "#FFFFFF"); }, { ...papers(), p_lake: lake, p_bag: new THREE.MeshBasicMaterial({ map: bagTex(), vertexColors: true, toneMapped: false }) }));
  root.add(mesh(sprigGeo(S), sprigMat(0)));
  root.add(glows([...W, ...LB.map(([x, y, z]) => [x, y + 0.1, z + 0.09, 0.8, "#FFAE50"])], { opacity: 0.5 })); for (const [x, y, z] of LB) root.add(pool([x, 0.108, z + 0.05], 0.85, 0.85, "#FFA44A", 0.75));
  root.add(pool([0, 0.16, 1.75], 5.8, 3.6, "#FFA95C", 0.75));   // the window's light on the snow
  return (_h = root);
};

// ── the fire: three crossed flame sheets, a pure function of f ────────────────────────────────────────────────────────────
export const Fire = ({ f }) => {
  const m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } },
    vertexShader: "varying vec2 v; varying float s; void main(){ v=uv; s=position.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: `uniform float t; varying vec2 v; varying float s; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 p=vec2(v.x*5.0+s*31.0, v.y*2.6-t*1.55); float q=n(p)*0.55+n(p*2.1+vec2(3.1,-t*0.9))*0.3+n(p*4.3)*0.15; float w=1.0-pow(abs(v.x*2.0-1.0),2.0); float tong=0.55+0.45*sin(v.x*17.0+s*40.0+sin(t*1.3+v.x*4.0));
      float a=smoothstep(0.0,0.42,q*1.35*w*tong+0.22*w-v.y*0.92); a*=smoothstep(0.0,0.06,v.y); vec3 c=mix(vec3(0.85,0.12,0.01),mix(vec3(1.0,0.46,0.06),vec3(1.0,0.86,0.45),smoothstep(0.55,1.0,a)),smoothstep(0.1,0.6,a)); gl_FragColor=vec4(c*a*1.15,1.0); }` }), []);
  m.uniforms.t.value = f / 30;
  const gs = useMemo(() => [-0.09, 0.0, 0.1].map((z, i) => { const g = new THREE.PlaneGeometry(0.56 - i * 0.05, 0.5 - i * 0.05); g.translate(0, 0.25 - i * 0.02, z); return g; }), []);
  return <group position={[-0.62, FL + 0.17, BZ - 0.02]}>{gs.map((g, i) => <mesh key={i} geometry={g} material={m} renderOrder={6} userData={{ noShadow: true }} />)}</group>;
};
// ── the big card tag ────────────────────────────────────────────────────────────────────────────────────────────────────
const TW = 3072, TH = Math.round((3072 * TAG.h) / TAG.w);
export const tagTex = () => canvasTex("a48_bigtag", TW, TH, (c, w, h) => {
  cardBase(c, w, h, 7); const k = h * 0.24, i = 62;
  c.strokeStyle = "#B8893A"; c.lineWidth = 16; c.beginPath(); c.moveTo(i, h - i); c.lineTo(w - i, h - i); c.lineTo(w - i, k + i * 0.45); c.lineTo(w - k - i * 0.45, i); c.lineTo(k + i * 0.45, i); c.lineTo(i, k + i * 0.45); c.closePath(); c.stroke();
  c.lineWidth = 5; const j = 98; c.beginPath(); c.moveTo(j, h - j); c.lineTo(w - j, h - j); c.lineTo(w - j, k + j * 0.45); c.lineTo(w - k - j * 0.45, j); c.lineTo(k + j * 0.45, j); c.lineTo(j, k + j * 0.45); c.closePath(); c.stroke();
  // the eyelet's brass ring
  c.lineWidth = 34; c.strokeStyle = "#C79A48"; c.beginPath(); c.arc(w / 2, h * 0.085, h * 0.047, 0, 7); c.stroke();
  // holly in the two lower corners: leaves with a midrib, berries
  for (const s of [-1, 1]) { c.save(); c.translate(w / 2 + s * (w / 2 - 300), h * 0.262); c.scale(s, 1); for (const a of [-0.5, 0.35]) { c.save(); c.rotate(a); c.fillStyle = "#1F5A3A"; c.beginPath(); c.moveTo(0, 0); for (let q = 0; q < 4; q++) c.quadraticCurveTo(-(20 + q * 38), 22, -(38 + q * 38), 46 - q * 6); c.lineTo(-190, 0); for (let q = 3; q >= 0; q--) c.quadraticCurveTo(-(38 + q * 38), -22, -(q * 38), q ? -(46 - q * 6) : 0); c.fill(); c.strokeStyle = "#7DB08C"; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(-180, 0); c.stroke(); c.restore(); } c.fillStyle = "#B81E28"; for (const [x, y] of [[8, -8], [26, 20], [-8, 26]]) { c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); } c.restore(); }
  txt(c, "CHRISTMAS", w / 2, h * 0.35, 296, { w: 800, color: "#12325F", track: 18 });
  c.font = `800 1000px ${FIG}`; const fit = Math.min(980, (1000 * (w - 400)) / c.measureText("+9.1%").width); txt(c, "+9.1%", w / 2, h * 0.865, fit, { w: 800, color: "#A3141F" });
});
export const Tag = ({ f }) => {
  const t = T48(), a = t.nine - 11;                                             // released before the word, upright 1 f after it
  const u = f <= a ? 0 : f < t.nine + 1 ? Math.pow((f - a) / (t.nine + 1 - a), 1.7) : 1 + 0.055 * Math.exp(-(f - t.nine - 1) * 0.28) * Math.sin((f - t.nine - 1) * 0.85) * -1;
  const lie = Math.PI / 2 - 0.012, up = -TAG.lean, ang = lie + (up - lie) * u;   // rotation about x at its foot: lying forward → leaning back on the bow
  const G = useMemo(() => { const g = tagGeo(TAG.w, TAG.h, 0.006); g.translate(0, TAG.h / 2, 0); const sg = new THREE.ShapeGeometry(tagShape(TAG.w, TAG.h), 20), sp = sg.attributes.position, su = sg.attributes.uv; for (let i = 0; i < sp.count; i++) su.setXY(i, sp.getX(i) / TAG.w + 0.5, sp.getY(i) / TAG.h + 0.5); sg.translate(0, TAG.h / 2, 0.0068);
    const face = new THREE.MeshStandardMaterial({ map: tagTex(), roughness: 0.82 }), back = new THREE.MeshStandardMaterial({ map: canvasTex("a48_tagback", 1536, 950, (c, w, h) => { c.fillStyle = "#B98A58"; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${i % 2 ? "70,45,20" : "235,205,160"},${0.06 + 0.1 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 4 + 16 * rnd(i * 7), 2); } c.strokeStyle = "#F3E9D6"; c.lineWidth = 7; c.setLineDash([26, 18]); c.strokeRect(70, 190, w - 140, h - 250); }), roughness: 0.9 }), edge = new THREE.MeshStandardMaterial({ color: "#D9CCB2", roughness: 0.9 });
    const loop = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, TAG.h * 0.905, 0.012], [0.02, TAG.h * 0.99, 0.02], [0.05, TAG.h * 1.0, -0.03], [0.02, TAG.h * 0.8, -0.1], [-0.03, TAG.h * 0.98, -0.03], [-0.015, TAG.h * 0.99, 0.015], [0, TAG.h * 0.905, 0.012]].map((p) => new THREE.Vector3(...p))), 50, 0.006, 8);
    return { g, sg, face, mats: [back, edge], loop, red: new THREE.MeshStandardMaterial({ color: "#A81F2A", roughness: 0.5 }) }; }, []);
  return <group position={[GIFT.x, TAG.y + 0.012, TAG.z]} rotation={[ang, 0, 0]}><mesh geometry={G.g} material={G.mats} /><mesh geometry={G.sg} material={G.face} /><mesh geometry={G.loop} material={G.red} /></group>;
};
// small ribbon tags on the window-seat presents (plain words)
const SmallTags = () => {
  const G = useMemo(() => tagGeo(0.2, 0.125, 0.003), []), E = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D9CCB2", roughness: 0.9 }), []);
  const cx = (BWIN.x0 + BWIN.x1) / 2, y = FL + 0.44 + 0.071, z = BZ + 0.27;
  const L = [["TOYS", cx - 0.40, z + 0.2, 0.12, 1.12], ["JEWELRY", cx + 0.105, z + 0.19, -0.1, 1.05], ["CANDY", cx + 0.55, z + 0.18, -0.1, 1.1]];
  const M = useMemo(() => L.map(([w]) => new THREE.MeshStandardMaterial({ map: wordTag(w), roughness: 0.85 })), []);
  return L.map(([w, x, zz, ry, s], i) => <mesh key={w} geometry={G} material={[M[i], E]} position={[x, y + 0.0625 * s * 0.98, zz]} rotation={[-0.16, ry, 0, "YXZ"]} scale={s} />);
};
const Frost = () => {   // frost ferns and lodged snow in the corners of the panes (clear in the middle)
  const m = useMemo(() => new THREE.MeshStandardMaterial({ map: canvasTex("a48_frost", 1024, 1024, (c, w, h) => { c.clearRect(0, 0, w, h); for (const [cx, cy] of [[0, 0], [w, 0], [0, h], [w, h]]) for (let i = 0; i < 420; i++) { const a = rnd(i * 3 + cx) * 1.57 + (cx ? (cy ? Math.PI : Math.PI / 2) : cy ? -Math.PI / 2 : 0), d = Math.pow(rnd(i * 5 + cy), 1.9) * (cy ? 330 : 190), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, r = 7 + 26 * rnd(i * 7) * (1 - d / 360); c.fillStyle = `rgba(235,243,253,${0.03 + 0.17 * (1 - d / 340)})`; c.beginPath(); c.ellipse(x, y, r * 1.5, r * 0.8, a, 0, 7); c.fill(); } }), transparent: true, depthWrite: false, roughness: 0.7 }), []);
  const { x1, y0, y1, c } = FWIN, h = y1 - y0 - 0.06;
  return [[0, 2 * c], [-(c + x1 + 0.05) / 2, x1 - c - 0.17], [(c + x1 + 0.05) / 2, x1 - c - 0.17]].map(([x, w], i) => <mesh key={i} position={[x, (y0 + y1) / 2, -0.035]} material={m} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[w, h]} /></mesh>);
};
export const HeroHouse = ({ f }) => (
  <group>
    <primitive object={useMemo(houseGroup, [])} />
    <Fire f={f} /><Tag f={f} /><SmallTags /><Frost />
  </group>
);
