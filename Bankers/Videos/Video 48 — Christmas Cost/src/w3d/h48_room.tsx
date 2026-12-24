// @ts-nocheck
// ★ V48 HOOK — the living room round the gift tower (room units: floor y = 0, back wall z = BZ, open behind the camera). Brick fireplace with a burning
//   log fire, oak mantel with a lit garland and stockings, a painting, a big wreath; a tall window on the snowy evening; the decorated tree; oak ceiling
//   beams wound with fir and warm bulbs; plank floor and a woven rug. Built from the V48 living-room parts (a48_house, a48_kit).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, built, B48, rb, Lm, garland, swag, bow, sprigGeo, sprigMat, mesh, glows, pool, papers } from "./a48_kit";
import { Fire, tree, wall, bulbsOn, stockingG, TREE, FL } from "./a48_house";
import { paintingLake } from "./i2eq_lprint";
import { Snow } from "./req_snow";

export const RBZ = -2.85, RCE = 3.95; const X = 2.7, ZF = 6.2, CREAM = "#ECEAE3", WALL = "#7E9CC4";
export const RWIN = { x0: 0.02, x1: 1.06, y0: 0.98, y1: 3.02 };
export const TREE_AT = [1.66, -1.72], FX = -1.22;
// the evening outside: blue hour over a snowy garden, a lit house, firs, a lamp by the gate
const nightTex = () => canvasTex("h48_night", 1024, 1792, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0C2350"); g.addColorStop(0.42, "#28518F"); g.addColorStop(0.60, "#6C8DC0"); g.addColorStop(0.66, "#C39A92"); g.addColorStop(0.665, "#8FA9D0"); g.addColorStop(1, "#4E6FA6"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { c.fillStyle = `rgba(255,255,255,${0.25 + 0.6 * rnd(i)})`; const r = 1 + 2.2 * rnd(i * 3); c.beginPath(); c.arc(rnd(i * 7) * w, rnd(i * 11) * h * 0.42, r, 0, 7); c.fill(); }
  const Y = h * 0.665; const firs = (x, y, s, a) => { for (let k = 0; k < 7; k++) { const q = k / 7; c.fillStyle = a; c.beginPath(); c.moveTo(x, y - s * (1 - q * 0.78)); c.lineTo(x - s * (0.08 + 0.24 * q), y - s * (0.70 - q * 0.74)); c.lineTo(x + s * (0.08 + 0.24 * q), y - s * (0.70 - q * 0.74)); c.fill(); c.fillStyle = "rgba(226,236,250,0.88)"; c.beginPath(); c.moveTo(x, y - s * (1 - q * 0.78)); c.lineTo(x - s * (0.05 + 0.18 * q), y - s * (0.79 - q * 0.75)); c.quadraticCurveTo(x, y - s * (0.86 - q * 0.75), x + s * (0.05 + 0.18 * q), y - s * (0.79 - q * 0.75)); c.fill(); } };
  for (let i = 0; i < 16; i++) firs(i * 72 + 20 * rnd(i), Y + 16 + 14 * rnd(i * 3), 150 + 130 * rnd(i * 5), "#1B3A66");
  // the house
  { const x = w * 0.36, y = Y + 74, s = 250; c.fillStyle = "#5B4A52"; c.fillRect(x - s * 0.62, y - s * 0.62, s * 1.24, s * 0.62); c.fillStyle = "#EAF1FB"; c.beginPath(); c.moveTo(x - s * 0.8, y - s * 0.58); c.lineTo(x - s * 0.3, y - s * 1.12); c.lineTo(x + s * 0.44, y - s * 1.12); c.lineTo(x + s * 0.82, y - s * 0.58); c.fill(); c.fillStyle = "#6A4A44"; c.fillRect(x + s * 0.2, y - s * 1.32, s * 0.16, s * 0.3); c.fillStyle = "#F4F8FE"; c.fillRect(x + s * 0.18, y - s * 1.35, s * 0.2, s * 0.05);
    for (const [a, b] of [[-0.46, 0.24], [-0.1, 0.24], [0.34, 0.24]]) { const gg = c.createRadialGradient(x + a * s + 20, y - s * 0.32, 4, x + a * s + 20, y - s * 0.32, 130); gg.addColorStop(0, "rgba(255,190,90,0.75)"); gg.addColorStop(1, "rgba(255,190,90,0)"); c.fillStyle = gg; c.fillRect(x + a * s - 130, y - s * 0.32 - 130, 300, 300); c.fillStyle = "#FFD58A"; c.fillRect(x + a * s, y - s * 0.46, s * b * 0.7, s * 0.26); c.fillStyle = "#5B4A52"; c.fillRect(x + a * s + s * b * 0.33, y - s * 0.46, 5, s * 0.26); c.fillRect(x + a * s, y - s * 0.34, s * b * 0.7, 5); } }
  const sn = c.createLinearGradient(0, Y, 0, h); sn.addColorStop(0, "#A9C0E2"); sn.addColorStop(1, "#6586BC"); c.fillStyle = sn; c.beginPath(); c.moveTo(0, Y + 60); c.bezierCurveTo(w * 0.3, Y + 100, w * 0.6, Y + 36, w, Y + 82); c.lineTo(w, h); c.lineTo(0, h); c.fill();
  firs(w * 0.80, Y + 330, 520, "#17325A"); firs(w * 0.97, Y + 250, 360, "#1B3A66"); firs(w * 0.04, Y + 300, 420, "#17325A");
  { const x = w * 0.60, y = Y + 250; c.fillStyle = "#101C30"; c.fillRect(x - 6, y - 250, 12, 250); const gg = c.createRadialGradient(x, y - 270, 4, x, y - 270, 190); gg.addColorStop(0, "rgba(255,214,140,1)"); gg.addColorStop(0.12, "rgba(255,196,110,0.8)"); gg.addColorStop(1, "rgba(255,180,90,0)"); c.fillStyle = gg; c.fillRect(x - 190, y - 460, 380, 380); const p2 = c.createRadialGradient(x, y + 10, 6, x, y + 10, 230); p2.addColorStop(0, "rgba(255,204,130,0.6)"); p2.addColorStop(1, "rgba(255,190,110,0)"); c.save(); c.translate(0, (y + 10) * 0.7); c.scale(1, 0.3); c.fillStyle = p2; c.fillRect(x - 240, y - 230, 480, 480); c.restore(); }
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(245,250,255,${0.25 + 0.5 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 13) * w, rnd(i * 17) * h, 2 + 5 * rnd(i * 5), 0, 7); c.fill(); }
});
const room = () => {
  const root = new THREE.Group(), W = [], S = [];
  const lake = new THREE.MeshStandardMaterial({ map: paintingLake(), vertexColors: true, roughness: 0.6 }), night = new THREE.MeshBasicMaterial({ map: nightTex(), vertexColors: true, toneMapped: false });
  root.add(built((m) => {
    // shell
    B48(m, "floor", [0, -0.03, (RBZ + ZF) / 2], [2 * X, 0.06, ZF - RBZ], "#F6DFC4");
    const fz = RBZ + 0.26, hw = 0.80, OW = 0.40, OH = 0.74;
    wall(m, "plaster", WALL, -X, X, 0, RCE, RBZ - 0.16, RBZ, [RWIN, { x0: FX - OW, x1: FX + OW, y0: 0, y1: OH }]);
    for (const s of [-1, 1]) B48(m, "plaster", [s * (X + 0.05), RCE / 2, (RBZ + ZF) / 2], [0.1, RCE, ZF - RBZ], WALL);
    B48(m, "plaster", [0, RCE + 0.02, (RBZ + ZF) / 2], [2 * X, 0.04, ZF - RBZ], "#EDE4D4");
    // wainscot, rails, crown
    for (const [a, b] of [[-X, FX - hw], [FX + hw, X]]) { B48(m, "paint", [(a + b) / 2, 0.42, RBZ + 0.012], [b - a, 0.84, 0.024], CREAM); rb(m, "paint", [(a + b) / 2, 0.87, RBZ + 0.03], [b - a, 0.05, 0.06], CREAM); rb(m, "paint", [(a + b) / 2, 0.08, RBZ + 0.03], [b - a, 0.16, 0.05], CREAM); for (let x = a + 0.3; x < b - 0.2; x += 0.52) { rb(m, "paint", [x, 0.5, RBZ + 0.03], [0.4, 0.52, 0.02], CREAM, { rad: 0.008 }); rb(m, "paint", [x, 0.5, RBZ + 0.04], [0.3, 0.42, 0.014], "#E2DFD6", { rad: 0.006 }); } }
    rb(m, "paint", [0, RCE - 0.06, RBZ + 0.05], [2 * X, 0.12, 0.1], CREAM);
    // ceiling beams, each wound with fir and warm bulbs
    [-1.75, -0.35, 1.05].forEach((z, k) => { rb(m, "lap", [0, RCE - 0.10, z], [2 * X, 0.2, 0.19], "#8A5E42", { rad: 0.014 }); for (let i = 0; i < 5; i++) B48(m, "lap", [-2.2 + i * 1.1, RCE - 0.10, z + 0.097], [0.9, 0.006, 0.002], "#6A452E");
      const pts = []; for (let i = 0; i < 6; i++) pts.push(...swag([-2.7 + i * 0.9, RCE - 0.16, z + 0.12], [-1.8 + i * 0.9, RCE - 0.16, z + 0.12], 0.15, 7).slice(i ? 1 : 0)); const g = garland(pts, { size: 0.15, n: 40, thick: 0.1, seed: 30 + k }); S.push(...g.list); bulbsOn(m, W, Array.from({ length: 48 }, (_, i) => { const p = g.curve.getPointAt((i + 0.5) / 48); return [p.x, p.y - 0.02, p.z + 0.08]; }), 0, 0.014, ["#FFE0A0"], 0.24); for (let i = 1; i < 6; i++) bow(m, [-2.7 + i * 0.9, RCE - 0.15, z + 0.2], 0.11, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.2, 0, 0] }); });
    // rug
    { const y = 0.006, cz = 0.75; B48(m, "rug", [0, y, cz], [3.0, 0.012, 3.5], "#C23A42"); B48(m, "rug", [0, y + 0.005, cz], [2.8, 0.012, 3.3], "#D8CDB8"); B48(m, "rug", [0, y + 0.010, cz], [2.62, 0.012, 3.12], "#3F6BA6"); for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { B48(m, "rug", [-1.08 + i * 0.432, y + 0.015, cz - 1.3 + j * 0.433], [0.21, 0.012, 0.21], (i + j) % 2 ? "#C9A65E" : "#A9343A", { ry: Math.PI / 4 }); B48(m, "rug", [-1.08 + i * 0.432, y + 0.02, cz - 1.3 + j * 0.433], [0.09, 0.012, 0.09], "#EFE6D2", { ry: Math.PI / 4 }); } for (const s of [-1, 1]) for (let i = 0; i < 70; i++) B48(m, "rug", [-1.48 + i * 0.043, 0.005, cz + s * 1.79], [0.012, 0.006, 0.09], "#E9DFCB", { ry: 0.2 * (rnd(i) - 0.5) }); }
    // ── fireplace: breast to the ceiling, arch, grate, logs, hearth, mantel
    for (const [a, b, y0, y1] of [[-hw, -OW, 0, RCE], [OW, hw, 0, RCE], [-OW, OW, OH, RCE]]) B48(m, "brick", [FX + (a + b) / 2, (y0 + y1) / 2, (RBZ + fz) / 2], [b - a, y1 - y0, fz - RBZ], "#DCC6BC", { uo: [a, y0] });
    for (let i = 0; i < 9; i++) B48(m, "brick", [FX - 0.38 + i * 0.095, OH + 0.05, fz + 0.012], [0.08, 0.18, 0.03], i % 2 ? "#C9A597" : "#B98A7C", { r: [0, 0, (4 - i) * 0.055], uo: [i * 0.13, 0] });
    B48(m, "brickD", [FX, OH / 2, RBZ - 0.36], [0.84, OH, 0.05], "#4A3B36"); for (const s of [-1, 1]) B48(m, "brickD", [FX + s * (OW + 0.02), OH / 2, RBZ - 0.06], [0.04, OH, 0.6], "#5A4942"); B48(m, "brickD", [FX, 0.02, RBZ - 0.04], [0.84, 0.05, 0.64], "#3E332F"); B48(m, "brickD", [FX, OH + 0.02, RBZ - 0.08], [0.84, 0.05, 0.6], "#2E2623");
    rb(m, "stone", [FX, 0.045, fz + 0.25], [1.78, 0.09, 0.52], "#959CA6", { rad: 0.014 });
    for (const s of [-1, 1]) { m.cyl("iron", [FX + s * 0.27, 0.2, RBZ + 0.18], 0.014, 0.3, "#23272E", { seg: 10 }); m.sph("gold", [FX + s * 0.27, 0.37, RBZ + 0.18], 0.03, "#D9A94E", { seg: 14 }); } for (let i = 0; i < 7; i++) m.cyl("iron", [FX - 0.27 + i * 0.09, 0.13, RBZ - 0.02], 0.009, 0.34, "#23272E", { r: [Math.PI / 2, 0, 0], seg: 8 });
    for (const [x, y, z, r, l, a, b] of [[0, 0.19, -0.1, 0.062, 0.6, 0.06, 0.05], [0.02, 0.185, 0.05, 0.055, 0.56, -0.08, 0], [-0.03, 0.29, -0.03, 0.05, 0.52, 0.25, 0.1]]) { m.cyl("bark", [FX + x, y, RBZ + z], r, l, "#7A5B48", { r: [a, 0, Math.PI / 2 + b], seg: 14, metric: true }); for (const s of [-1, 1]) m.cyl("wood", [FX + x + s * l / 2, y, RBZ + z], r * 0.93, 0.006, "#D8A66E", { r: [a, 0, Math.PI / 2 + b], seg: 14 }); }
    for (let i = 0; i < 46; i++) m.ico("lamp", [FX + (rnd(i) - 0.5) * 0.5, 0.085 + rnd(i * 5) * 0.03, RBZ - 0.02 + (rnd(i * 3) - 0.5) * 0.3], 0.012 + 0.016 * rnd(i * 7), ["#FF5A14", "#FF8A24", "#C8320C", "#FFB040"][i % 4]);
    const MY = 1.24; rb(m, "lap", [FX, MY, fz + 0.09], [1.92, 0.09, 0.3], "#A9764C", { rad: 0.012 }); rb(m, "lap", [FX, MY - 0.065, fz + 0.06], [1.8, 0.045, 0.22], "#9A6A44", { rad: 0.01 }); for (const s of [-1, 1]) rb(m, "lap", [FX + s * 0.70, MY - 0.17, fz + 0.055], [0.11, 0.18, 0.12], "#94643F", { rad: 0.02 });
    for (const [x, h] of [[-0.82, 0.24], [-0.68, 0.16], [0.68, 0.16], [0.82, 0.24]]) { m.cyl("gold", [FX + x, MY + 0.055, fz + 0.1], 0.036, 0.02, "#D9A94E", { seg: 20 }); m.cyl("gold", [FX + x, MY + 0.09, fz + 0.1], 0.012, 0.06, "#D9A94E", { seg: 14 }); m.cyl("paint", [FX + x, MY + 0.12 + h / 2, fz + 0.1], 0.016, h, "#F6F0E2", { seg: 16 }); m.sph("lamp", [FX + x, MY + 0.145 + h, fz + 0.1], [0.007, 0.02, 0.007], "#FFD27A", { seg: 8 }); W.push([FX + x, MY + 0.145 + h, fz + 0.12, 0.34, "#FFB050"]); }
    const g1 = garland([[FX - 0.98, MY - 0.08, fz + 0.27], ...swag([FX - 0.89, MY + 0.07, fz + 0.27], [FX, MY + 0.07, fz + 0.27], 0.075, 7), ...swag([FX, MY + 0.07, fz + 0.27], [FX + 0.89, MY + 0.07, fz + 0.27], 0.075, 7).slice(1), [FX + 0.98, MY - 0.08, fz + 0.27]], { size: 0.14, n: 58, thick: 0.1, seed: 4 }); S.push(...g1.list);
    bulbsOn(m, W, Array.from({ length: 24 }, (_, i) => { const p = g1.curve.getPointAt((i + 0.5) / 24); return [p.x, p.y - 0.01 + 0.03 * Math.sin(i * 2), p.z + 0.075]; }), 0, 0.013, ["#FFE0A0"], 0.2); for (const x of [-0.9, 0, 0.9]) bow(m, [FX + x, MY + 0.05, fz + 0.36], 0.1, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.2, 0, 0] });
    [[-0.52, "#A8232D"], [-0.17, "#2B5A40"], [0.17, "#A8232D"], [0.52, "#1F4478"]].forEach(([x, c], i) => { m.add("knit", stockingG(), Lm([FX + x, MY - 0.125, fz + 0.075], [0.92, 0.92, 0.92], [0, 0, 0.05 * (i % 2 ? 1 : -1)]), c, { metric: true }); rb(m, "rug", [FX + x, MY - 0.14, fz + 0.094], [0.185, 0.085, 0.095], "#F3EFE6", { rad: 0.03, seg: 4 }); m.cyl("gold", [FX + x, MY - 0.075, fz + 0.1], 0.006, 0.05, "#D9A94E", { seg: 8 }); });
    rb(m, "gold", [FX, MY + 0.72, fz + 0.025], [0.98, 0.70, 0.05], "#C99A4A", { rad: 0.014, seg: 3 }); m.quad("h_lake", [FX, MY + 0.72, fz + 0.056], 0.82, 0.54, "#FFFFFF", [0, 0, 1, 1]);
    // the wreath over the painting
    { const y = MY + 1.62, r = 0.27, z = fz + 0.05; m.add("bark", new THREE.TorusGeometry(r, 0.04, 10, 48), Lm([FX, y, z]), "#6A4C36"); for (let i = 0; i < 330; i++) { const a = (i / 330) * 18.85, b = rnd(i * 3) * 6.283, rr = r + 0.05 * Math.cos(b), t = i % 2 ? 1 : -1; S.push([FX + Math.cos(a) * rr, y + Math.sin(a) * rr, z + 0.02 + 0.04 * Math.abs(Math.sin(b)), Math.cos(a) * Math.cos(b) * 0.9 - Math.sin(a) * t * 0.7, Math.sin(a) * Math.cos(b) * 0.9 + Math.cos(a) * t * 0.7, 0.55 * Math.abs(Math.sin(b)) + 0.1, 0.13 + 0.04 * rnd(i * 7), 0.5 + 0.5 * rnd(i)]); } for (let i = 0; i < 60; i++) { const a = Math.floor(i / 6) * 0.628 + 0.25, rr = r + (rnd(i * 3) - 0.5) * 0.09; m.sph("ball", [FX + Math.cos(a) * rr, y + Math.sin(a) * rr, z + 0.11], 0.015, "#C01F2A", { seg: 10 }); } bulbsOn(m, W, Array.from({ length: 16 }, (_, i) => { const a = i * 0.3927 + 0.1; return [FX + Math.cos(a) * r, y + Math.sin(a) * r, z + 0.12]; }), 0, 0.011, ["#FFE2A4"], 0.17); bow(m, [FX, y - r + 0.02, z + 0.13], 0.17, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.1, 0, 0] }); }
    // ── the tall window: evening behind it, sashes and muntins, casing, sill, swag, linen curtains on a brass rod
    { const { x0, x1, y0, y1 } = RWIN, cx = (x0 + x1) / 2, bw = x1 - x0, cy = (y0 + y1) / 2, bh = y1 - y0; m.quad("h_night", [cx, cy, RBZ - 0.42], bw * 1.32, bh * 1.16, "#FFFFFF", [0, 0, 1, 1]);
      for (const s of [-1, 1]) { rb(m, "paint", [cx + s * (bw / 2 + 0.055), cy, RBZ + 0.025], [0.11, bh + 0.02, 0.05], CREAM, { rad: 0.008 }); B48(m, "paint", [cx + s * (bw / 2 - 0.012), cy, RBZ - 0.09], [0.03, bh, 0.19], CREAM); rb(m, "paint", [cx + s * (bw / 2 - 0.05), cy, RBZ - 0.10], [0.06, bh, 0.045], CREAM, { rad: 0.005 }); }
      for (const [yy, hh] of [[y0 + 0.035, 0.07], [cy, 0.06], [y1 - 0.035, 0.07]]) rb(m, "paint", [cx, yy, RBZ - 0.10], [bw, hh, 0.045], CREAM, { rad: 0.005 }); for (const x of [cx]) B48(m, "paint", [x, cy, RBZ - 0.10], [0.024, bh, 0.026], CREAM); for (const k of [0.25, 0.75]) B48(m, "paint", [cx, y0 + bh * k, RBZ - 0.10], [bw, 0.022, 0.026], CREAM);
      rb(m, "paint", [cx, y1 + 0.07, RBZ + 0.03], [bw + 0.3, 0.14, 0.06], CREAM, { rad: 0.008 }); rb(m, "paint", [cx, y0 - 0.02, RBZ + 0.03], [bw + 0.26, 0.045, 0.22], CREAM, { rad: 0.01 });
      const g2 = garland(swag([x0 - 0.12, y1 + 0.14, RBZ + 0.13], [x1 + 0.12, y1 + 0.14, RBZ + 0.13], 0.06, 9), { size: 0.14, n: 60, thick: 0.09, seed: 9 }); S.push(...g2.list); bulbsOn(m, W, Array.from({ length: 16 }, (_, i) => { const p = g2.curve.getPointAt((i + 0.5) / 16); return [p.x, p.y, p.z + 0.07]; }), 0, 0.012, ["#FFE0A0"], 0.18);
      m.cyl("gold", [cx, y1 + 0.3, RBZ + 0.12], 0.013, bw + 0.75, "#D0A04C", { r: [0, 0, Math.PI / 2], seg: 12 }); for (const s of [-1, 1]) { m.sph("gold", [cx + s * (bw / 2 + 0.39), y1 + 0.3, RBZ + 0.12], 0.03, "#D0A04C", { seg: 16 }); const g = new THREE.PlaneGeometry(0.30, 2.36, 60, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i); p.setX(i, u * (1 - 0.35 * Math.exp(-((v + 0.35) ** 2) * 9))); p.setZ(i, 0.03 * Math.sin(u * 125) * (0.7 + 0.3 * (0.5 - v / 2.36))); } g.computeVertexNormals(); m.add("linen", g, Lm([cx + s * (bw / 2 + 0.19), y1 + 0.3 - 1.18, RBZ + 0.12]), "#FFF6E2", { metric: true }); rb(m, "satin", [cx + s * (bw / 2 + 0.19), y1 + 0.3 - 1.53, RBZ + 0.12], [0.205, 0.05, 0.085], "#B3202A", { rad: 0.02 }); }
      for (const [x, hh] of [[cx - 0.32, 0.17], [cx + 0.05, 0.24], [cx + 0.34, 0.13]]) { m.cyl("paint", [x, y0 + 0.003 + hh / 2, RBZ + 0.06], 0.032, hh, "#F3E9D4", { seg: 20 }); m.sph("lamp", [x, y0 + hh + 0.03, RBZ + 0.06], [0.009, 0.026, 0.009], "#FFD27A", { seg: 8 }); W.push([x, y0 + hh + 0.03, RBZ + 0.08, 0.36, "#FFB050"]); } }
  }, { ...papers(), h_lake: lake, h_night: night }));
  root.add(mesh(sprigGeo(S), sprigMat(0))); root.add(glows(W, { opacity: 0.5 }));
  // the tree (a48_house's own, moved here)
  { const g = new THREE.Group(), W2 = [], S2 = []; g.add(built((m) => { tree(m, W2, S2); m.cyl("wood", [TREE.x, FL + 0.17, TREE.z], 0.045, 0.34, "#6E4E38", { seg: 12 }); m.cyl("rug", [TREE.x, FL + 0.03, TREE.z], 0.5, 0.05, "#A3262F", { seg: 40, rt: 0.55 }); m.cyl("rug", [TREE.x, FL + 0.012, TREE.z], 0.56, 0.02, "#F1ECE0", { seg: 40 }); }, papers())); g.add(mesh(sprigGeo(S2), sprigMat(0))); g.add(glows(W2, { opacity: 0.5 })); // more glass balls, large and small, all the way up to the star
    const BC = ["#B3202A", "#E0B452", "#2F5FA8", "#E8EDF4", "#C9303A", "#2B6A4A"]; g.add(built((m) => { const h = 2.12, N = 92; for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, a = i * 2.39996, y = 0.42 + (h - 0.62) * t, r = 0.74 * Math.pow(1 - (y - 0.32) / (h - 0.32), 0.85) * (0.99 + 0.05 * rnd(i)) + 0.03, q = (0.047 - 0.017 * t) * (0.85 + 0.35 * rnd(i * 3)), p = [TREE.x + Math.cos(a) * r, FL + y - 0.1 * r, TREE.z + Math.sin(a) * r], col = BC[i % 6]; m.sph("ball", p, q, col, { seg: 22 }); m.cyl("gold", [p[0], p[1] + q + 0.004, p[2]], 0.009, 0.014, "#D9A94E", { seg: 10 }); if (i % 3 === 0) m.add("gold", new THREE.TorusGeometry(q * 1.005, q * 0.05, 6, 28), Lm(p, [1, 1, 1], [Math.PI / 2 + 0.2, 0, 0]), "#F0D08A"); } }));
    const k = 1.16; g.scale.setScalar(k); g.position.set(TREE_AT[0] - TREE.x * k, -FL * k, TREE_AT[1] - TREE.z * k); root.add(g); }
  root.add(pool([FX, 0.02, RBZ + 0.95], 2.2, 1.5, "#FF8A3C", 0.55));
  return root;
};
export const Room = ({ f }) => (
  <group>
    <primitive object={useMemo(room, [])} />
    <group position={[FX + 0.62, 0 - FL, RBZ + 4.7]}><Fire f={f} /></group>
    <Snow f={f} box={{ c: [0.54, 2.0, RBZ - 0.30], s: [1.5, 2.5, 0.16] }} n={240} size={0.022} opacity={0.9} speed={0.35} />
    {/* the ceiling lamp out of frame (key), the fire, the tree, the evening at the window */}
    <spotLight position={[-1.5, 3.55, 3.7]} target-position={[0.05, 1.3, 0]} angle={0.72} penumbra={0.7} intensity={135} distance={14} decay={2} color="#FFDDB2" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02} shadow-camera-near={0.5} shadow-camera-far={12} />
    <pointLight position={[1.5, 2.7, 1.9]} color="#FFC890" intensity={8} distance={7} decay={2} />
    <pointLight position={[-0.9, 1.7, 2.7]} color="#FFCF9C" intensity={7.5} distance={6} decay={2} />
    <pointLight position={[FX + 0.15, 0.5, RBZ + 0.75]} color="#FF8A38" intensity={9 + 0.9 * Math.sin(f * 0.83) * Math.sin(f * 0.31 + 1)} distance={4.5} decay={2} />
    <pointLight position={[-0.1, 3.0, -1.5]} color="#FFD2A0" intensity={6} distance={5} decay={2} />
    <pointLight position={[TREE_AT[0] - 0.75, 1.3, TREE_AT[1] + 0.9]} color="#FFC88A" intensity={2.4} distance={3} decay={2} />
  </group>
);
