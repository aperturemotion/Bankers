// @ts-nocheck
// ★ V49 builder A — THE GRAND OLD THEATER (front wall z = 0, looking +z): sandstone and terracotta, pilasters, arched windows, cornice with dentils, a tall
//   vertical blade sign THEATER, the marquee canopy on rods (AVENGERS: / DOOMSDAY in plain black capitals on lit white), hundreds of warm bulbs, a brass
//   mechanical counter with rolling number drums, a light box 6 DAYS, and the closed double doors with the golden light behind them.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Mesher, Lm, mats, rb, mould, txt, fit, canvasTex, rnd, FIG, softTex, addM, Add } from "./a49_kit";
import { FR, MQ, TM, SHAKES, doorA, doorJolt, goldK, bulbK, counterV, sst, cl } from "./a49_lay";

// ── prints ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const titleTex = () => canvasTex("a49_title", 4096, 1464, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFFDF6"); g.addColorStop(0.5, "#FFF9EA"); g.addColorStop(1, "#FBEFD6"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { const x = ((i + 0.5) / 9) * w, q = c.createRadialGradient(x, h / 2, 0, x, h / 2, h * 0.62); q.addColorStop(0, "rgba(255,255,255,0.55)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(0, 0, w, h); }   // the lamps behind the glass
  for (let i = 1; i < 6; i++) { c.fillStyle = "rgba(120,96,60,0.35)"; c.fillRect((i / 6) * w - 3, 0, 6, h); }   // glass joints
  const px = fit(c, "DOOMSDAY", 3560, 800), cap = px * 0.7, y1 = 96 + cap, y2 = h - 96;
  for (const y of [y1 - cap - 26, y1 + 26, y2 - cap - 26, y2 + 26]) { c.fillStyle = "#8C7A5A"; c.fillRect(0, y - 9, w, 18); c.fillStyle = "rgba(255,255,255,0.75)"; c.fillRect(0, y - 9, w, 5); c.fillStyle = "rgba(60,44,20,0.35)"; c.fillRect(0, y + 9, w, 6); }   // the letter rails
  for (const [s, y] of [["AVENGERS:", y1], ["DOOMSDAY", y2]]) { c.save(); c.shadowColor = "rgba(70,48,16,0.5)"; c.shadowBlur = 20; c.shadowOffsetX = 9; c.shadowOffsetY = 12; txt(c, s, w / 2, y, px, { w: 800, color: "#0C0D11" }); c.restore(); txt(c, s, w / 2, y, px, { w: 800, color: "#0C0D11" }); }
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(96,72,36,${0.03 + 0.06 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 2 + 5 * rnd(i * 5), 20 + 90 * rnd(i * 9)); }
});
const daysTex = () => canvasTex("a49_days", 2048, 460, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFF6DF"); g.addColorStop(1, "#FFE9BE"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { const x = ((i + 0.5) / 5) * w, q = c.createRadialGradient(x, h / 2, 0, x, h / 2, h * 0.8); q.addColorStop(0, "rgba(255,255,255,0.5)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(0, 0, w, h); } const px = 526; txt(c, "6 DAYS", w / 2, h / 2 + px * 0.35, px, { w: 800, color: "#0C0D11", sx: 0.94 }); });
const sideTex = () => canvasTex("a49_side", 2048, 1464, (c, w, h) => { c.fillStyle = "#FFF8E6"; c.fillRect(0, 0, w, h); const px = 300; ["PREMIERE", "TONIGHT"].forEach((s, i) => txt(c, s, w / 2, h * (0.44 + 0.4 * i), px, { w: 800, color: "#0C0D11" })); });
const bladeTex = () => canvasTex("a49_blade", 512, 4096, (c, w, h) => { c.fillStyle = "#0A1F45"; c.fillRect(0, 0, w, h); for (let i = 0; i < 600; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.09)"; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 2 + 3 * rnd(i), 20 + 120 * rnd(i * 7)); } c.strokeStyle = "#D7A64A"; c.lineWidth = 10; c.strokeRect(40, 40, w - 80, h - 80); });
const letTex = (s) => canvasTex("a49_let_" + s, 256, 256, (c, w, h) => { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); const px = 330; c.save(); c.shadowColor = "#FFB860"; c.shadowBlur = 26; txt(c, s, w / 2, h / 2 + px * 0.35, px, { w: 800, color: "#FFF2D8" }); c.restore(); txt(c, s, w / 2, h / 2 + px * 0.35, px, { w: 800, color: "#FFF2D8" }); });
const caseTex = (id, a, b) => canvasTex("a49_case_" + id, 1024, 1536, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#12305F"); g.addColorStop(1, "#071A38"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = "#D7A64A"; c.lineWidth = 14; c.strokeRect(56, 56, w - 112, h - 112); a.forEach((s, i) => txt(c, s, w / 2, 470 + i * 210, 168, { w: 800, color: "#FFF2D8" })); c.fillStyle = "#D7A64A"; c.fillRect(w / 2 - 200, 960, 400, 8); b.forEach((s, i) => txt(c, s, w / 2, 1120 + i * 120, 84, { w: 600, color: "#F3D9A4" })); });
const stainTex = () => canvasTex("a49_arch", 1024, 1536, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5E3A16"); g.addColorStop(0.5, "#A86A26"); g.addColorStop(1, "#6E4417"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (const s of [0, 1]) for (let i = 0; i < 9; i++) { const x = s ? w - 40 - i * 36 : 40 + i * 36, q = c.createLinearGradient(x - 18, 0, x + 18, 0); q.addColorStop(0, "rgba(70,18,14,0.9)"); q.addColorStop(0.5, "rgba(150,48,30,0.9)"); q.addColorStop(1, "rgba(60,14,12,0.9)"); c.fillStyle = q; c.fillRect(x - 18, 0, 37, h); } const l = c.createRadialGradient(w / 2, h * 0.32, 0, w / 2, h * 0.32, 300); l.addColorStop(0, "rgba(255,226,160,0.95)"); l.addColorStop(0.2, "rgba(255,196,110,0.6)"); l.addColorStop(1, "rgba(255,180,90,0)"); c.fillStyle = l; c.fillRect(0, 0, w, h); c.fillStyle = "#22130A"; for (let i = 1; i < 4; i++) c.fillRect((i / 4) * w - 9, 0, 18, h); for (let i = 1; i < 6; i++) c.fillRect(0, (i / 6) * h - 8, w, 16); });

// ── the wall and everything fixed to it ────────────────────────────────────────────────────────────────────────────────────
const BL = { x: 0, w: 1.62, y0: 7.72, y1: 14.75, z: 1.15, d: 0.62 };   // the blade sign over the marquee
const wall = () => {
  const m = new Mesher(), W = FR.halfW, D = 3.35, dz = FR.door.z, top = 16.4, cS = "#FFFFFF", cT = "#F6E3C4";
  // ground floor: rusticated courses either side of the entrance, a granite base
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) { const y = 0.95 + i * 0.5; rb(m, "stone", [s * (D + W) / 2, y + 0.235, 0.0], [W - D, 0.47, 0.3], i % 2 ? "#F2E6D2" : "#E3D3BA", { rad: 0.035 }); }
    m.box("stone", [s * (D + W) / 2, 2.8, -0.2], [W - D, 5.6, 0.2], "#8E8066", { metric: true }); rb(m, "granite", [s * (D + W) / 2, 0.47, 0.06], [W - D + 0.06, 0.94, 0.46], "#FFFFFF", { rad: 0.03 });
    // entrance side walls in marble, a brass poster case on each, brass corner post
    m.box("marble", [s * 3.35, 2.4, (dz - 0.1) / 2 + 0.05], [0.12, 4.8, Math.abs(dz) + 0.3], "#FFFFFF", { metric: true }); rb(m, "brass", [s * 3.27, 2.35, 0.16], [0.07, 4.7, 0.07], "#FFFFFF");
    m.box("marble", [s * 2.42, 2.4, dz - 0.12], [1.86, 4.8, 0.14], "#FFFFFF", { metric: true });
    for (const [a, b, c, d] of [[2.42, 3.19, 1.26, 0.07], [2.42, 0.93, 1.26, 0.07], [1.79, 2.06, 0.07, 2.33], [3.05, 2.06, 0.07, 2.33]]) rb(m, "brass", [s * a, b, dz - 0.0], [c, d, 0.1], "#FFFFFF", { rad: 0.012 });
    // wall lantern beside the entrance
    rb(m, "brass", [s * 4.3, 3.0, 0.24], [0.1, 0.34, 0.12], "#FFFFFF"); m.cyl("lit", [s * 4.3, 3.12, 0.42], 0.1, 0.36, "#FFD9A0", { seg: 14 }); for (const y of [2.92, 3.32]) m.cyl("brass", [s * 4.3, y, 0.42], 0.13, 0.05, "#FFFFFF", { seg: 14 }); m.cyl("brass", [s * 4.3, 3.42, 0.42], 0.07, 0.16, "#FFFFFF", { seg: 14, rt: 0.2 });
  }
  // over the doors: transom with brass bars, door jambs and head
  m.box("marble", [0, 4.2, dz - 0.12], [3.0, 1.2, 0.14], "#FFFFFF", { metric: true }); rb(m, "brass", [0, FR.door.h + 0.1, dz + 0.02], [3.1, 0.18, 0.18], "#FFFFFF", { rad: 0.03 }); for (const s of [-1, 1]) rb(m, "brass", [s * 1.47, 1.6, dz + 0.02], [0.12, 3.2, 0.18], "#FFFFFF", { rad: 0.03 }); for (let i = 0; i < 13; i++) rb(m, "gilt", [-1.2 + i * 0.2, 3.44, dz - 0.03], [0.09, 0.34, 0.05], "#FFFFFF", { rad: 0.02 });
  m.box("granite", [0, 0.015, dz], [3.0, 0.03, 0.42], "#FFFFFF", { metric: true });
  // belt course over the ground floor
  mould(m, "terra", -W, W, 5.5, 0.12, [[0, 0.14, 0.12], [0.14, 0.34, 0.3], [0.34, 0.44, 0.4]], cT); for (let i = 0; i < 44; i++) rb(m, "terra", [-W + 0.12 + i * 0.241, 5.56, 0.3], [0.11, 0.13, 0.16], cT, { rad: 0.015 });
  // upper wall, pilasters, arched windows, spandrels
  m.box("stone", [0, 10.6, -0.1], [2 * W, 9.4, 0.4], "#EFE0C6", { metric: true });
  for (const x of [-4.95, -2.72, -1.28, 1.28, 2.72, 4.95]) { rb(m, "terra", [x, 9.9, 0.2], [0.5, 6.6, 0.22], cT, { rad: 0.03 }); for (const o of [-0.13, 0, 0.13]) rb(m, "terra", [x + o, 9.9, 0.32], [0.07, 6.0, 0.05], "#D9C29A", { rad: 0.022 }); rb(m, "terra", [x, 6.45, 0.22], [0.66, 0.36, 0.34], cT, { rad: 0.05 }); rb(m, "terra", [x, 13.3, 0.24], [0.62, 0.2, 0.34], cT, { rad: 0.05 }); rb(m, "terra", [x, 13.55, 0.26], [0.78, 0.18, 0.44], cT, { rad: 0.05 }); for (const o of [-0.22, 0.22]) m.cyl("terra", [x + o, 13.4, 0.42], 0.13, 0.14, cT, { r: [Math.PI / 2, 0, 0], seg: 14, metric: true }); }
  for (const s of [-1, 1]) { const x = s * 3.84;
    for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI; rb(m, "terra", [x + 0.86 * Math.cos(a), 11.3 + 0.86 * Math.sin(a), 0.2], [0.24, 0.2, 0.26], i % 2 ? cT : "#E4CDA6", { rad: 0.02, r: [0, 0, a] }); } rb(m, "terra", [x, 12.34, 0.28], [0.3, 0.44, 0.3], cT, { rad: 0.05 });
    for (const o of [-0.86, 0.86]) rb(m, "terra", [x + o, 9.35, 0.18], [0.22, 3.9, 0.24], cT, { rad: 0.02 }); rb(m, "terra", [x, 7.32, 0.26], [2.1, 0.18, 0.42], cT, { rad: 0.03 }); for (const o of [-0.7, 0.7]) rb(m, "terra", [x + o, 7.12, 0.2], [0.2, 0.26, 0.3], cT, { rad: 0.04 });
    for (let i = 0; i < 9; i++) { rb(m, "iron", [x - 0.8 + i * 0.2, 7.72, 0.42], [0.022, 0.6, 0.022]); } rb(m, "iron", [x, 8.03, 0.42], [1.74, 0.05, 0.06]); rb(m, "iron", [x, 7.45, 0.42], [1.74, 0.04, 0.04]);   // a small iron balcony rail
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; m.sph("terra", [s * 3.84 + 0.2 * Math.cos(a), 6.35 + 0.2 * Math.sin(a), 0.16], [0.09, 0.09, 0.06], cT, { seg: 8 }); } m.sph("terra", [s * 3.84, 6.35, 0.18], [0.12, 0.12, 0.09], cT, { seg: 10 }); m.add("terra", new THREE.TorusGeometry(0.4, 0.05, 8, 26), Lm([s * 3.84, 6.35, 0.12]), cT, { metric: true });
  }
  // the crown: frieze, dentils, brackets, cornice, parapet with urns
  rb(m, "terra", [0, 14.05, 0.1], [2 * W, 0.8, 0.3], "#E9D4AF", { rad: 0.02 }); for (let i = 0; i < 20; i++) m.add("terra", new THREE.TorusGeometry(0.14, 0.03, 6, 16), Lm([-W + 0.27 + i * 0.53, 14.05, 0.27]), cT, { metric: true });
  for (let i = 0; i < 52; i++) rb(m, "terra", [-W + 0.1 + i * 0.204, 14.55, 0.32], [0.1, 0.16, 0.2], cT, { rad: 0.012 }); mould(m, "terra", -W, W, 14.64, 0.1, [[0, 0.12, 0.3], [0.12, 0.26, 0.55], [0.26, 0.46, 0.72], [0.46, 0.54, 0.8]], cT); for (let i = 0; i < 12; i++) rb(m, "terra", [-W + 0.35 + i * 0.905, 14.5, 0.5], [0.2, 0.36, 0.42], "#E4CDA6", { rad: 0.05 });
  rb(m, "stone", [0, 15.75, -0.05], [2 * W, 1.2, 0.4], "#E7D8BE", { rad: 0.02 }); rb(m, "terra", [0, 16.42, 0], [2 * W + 0.2, 0.18, 0.6], cT, { rad: 0.03 }); for (const x of [-4.95, -2.72, 2.72, 4.95]) { m.cyl("terra", [x, 16.75, 0], 0.16, 0.5, cT, { seg: 14, rb: 0.6 }); m.sph("terra", [x, 17.1, 0], [0.24, 0.24, 0.24], cT, { seg: 14 }); m.cyl("terra", [x, 17.4, 0], 0.09, 0.3, cT, { seg: 10, rt: 0.2 }); }
  // the canopy: body, fascia crown, underside coffers, brass edges, the rods up to rosettes on the wall
  const z = FR.signZ, hw = 3.45, y0 = MQ.title.y0 - 0.2, y1 = MQ.title.y1 + 0.2;
  m.box("navy", [0, (y0 + y1) / 2, z / 2 - 0.06], [2 * hw - 0.1, y1 - y0, z - 0.1], "#FFFFFF", { metric: true });
  for (const [y, h, d, mt] of [[y1 + 0.02, 0.2, 0.16, "gilt"], [y1 - 0.12, 0.06, 0.12, "brass"], [y0 + 0.12, 0.06, 0.12, "brass"], [y0 - 0.03, 0.2, 0.16, "gilt"]]) { rb(m, mt, [0, y, z - 0.02], [2 * hw + 0.12, h, d], "#FFFFFF", { rad: 0.03 }); for (const s of [-1, 1]) rb(m, mt, [s * hw, y, z / 2], [d, h, z], "#FFFFFF", { rad: 0.03 }); }
  for (const s of [-1, 1]) rb(m, "brass", [s * (hw - 0.13), (y0 + y1) / 2, z + 0.02], [0.07, y1 - y0 - 0.3, 0.1], "#FFFFFF");
  for (let i = -6; i <= 6; i++) { m.add("gilt", new THREE.TorusGeometry(0.19, 0.045, 8, 20, Math.PI), Lm([i * 0.52, y1 + 0.13, z - 0.02]), "#FFFFFF", { metric: true }); m.sph("giltS", [i * 0.52, y1 + 0.2, z], [0.07, 0.09, 0.05], "#FFFFFF", { seg: 8 }); }   // a crest of gilt shells
  m.box("plaster", [0, y0 - 0.1, z / 2 - 0.04], [2 * hw - 0.2, 0.06, z - 0.2], "#FFF1D8", { metric: true }); for (let i = 0; i <= 7; i++) rb(m, "gilt", [-hw + 0.15 + i * ((2 * hw - 0.3) / 7), y0 - 0.15, z / 2], [0.08, 0.09, z - 0.3], "#FFFFFF", { rad: 0.02 }); for (let i = 0; i <= 3; i++) rb(m, "gilt", [0, y0 - 0.15, 0.2 + i * 0.86], [2 * hw - 0.3, 0.09, 0.08], "#FFFFFF", { rad: 0.02 });
  for (const x of [-3.05, -1.5, 1.5, 3.05]) { const a = [x, y1 + 0.1, z - 0.35], b = [x, 10.4, 0.28], L = Math.hypot(b[1] - a[1], b[2] - a[2]), an = Math.atan2(b[2] - a[2], b[1] - a[1]); m.cyl("iron", [x, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], 0.028, L, "#FFFFFF", { r: [an, 0, 0], seg: 10 }); m.cyl("brass", [x, a[1] + 0.62 * (b[1] - a[1]), a[2] + 0.62 * (b[2] - a[2])], 0.05, 0.3, "#FFFFFF", { r: [an, 0, 0], seg: 10 }); m.sph("gilt", [x, 10.42, 0.3], [0.2, 0.2, 0.1], "#FFFFFF", { seg: 14 }); m.sph("brass", [x, a[1], a[2]], 0.07, "#FFFFFF", { seg: 10 }); }
  // blade sign body, its brackets, foot and crown
  const by = (BL.y0 + BL.y1) / 2, bh = BL.y1 - BL.y0; rb(m, "navy", [0, by, BL.z - BL.d / 2], [BL.w, bh, BL.d], "#FFFFFF", { rad: 0.08 }); for (const s of [-1, 1]) rb(m, "gilt", [s * (BL.w / 2), by, BL.z - 0.04], [0.12, bh, 0.16], "#FFFFFF", { rad: 0.04 }); for (const y of [9.4, 11.6, 13.9]) for (const s of [-1, 1]) rb(m, "iron", [s * 0.5, y, 0.34], [0.09, 0.12, 0.7]);
  for (const [y, w, h] of [[BL.y0 - 0.08, 1.3, 0.22], [BL.y0 - 0.26, 0.86, 0.2], [BL.y0 - 0.4, 0.4, 0.14]]) rb(m, "gilt", [0, y, BL.z - 0.28], [w, h, 0.5], "#FFFFFF", { rad: 0.06 }); for (const [y, w, h] of [[BL.y1 + 0.12, 1.9, 0.26], [BL.y1 + 0.38, 1.3, 0.3], [BL.y1 + 0.66, 0.7, 0.3]]) rb(m, "gilt", [0, y, BL.z - 0.28], [w, h, 0.6], "#FFFFFF", { rad: 0.08 }); m.sph("giltS", [0, BL.y1 + 1.0, BL.z - 0.28], 0.24, "#FFFFFF", { seg: 16 });
  // the counter's brass housing: frame, inner lips, corner screws, two straps up to the canopy; and the light box under it
  const c = MQ.ctr, cw = c.w, ch = c.h, cz = z + 0.02;
  m.box("iron", [0, c.y, cz - 0.42], [cw - 0.1, ch - 0.06, 0.06], "#30343C", { metric: true }); for (const [x, y, w, h] of [[0, c.y + ch / 2, cw + 0.16, 0.13], [0, c.y - ch / 2, cw + 0.16, 0.13], [-cw / 2, c.y, 0.17, ch], [cw / 2, c.y, 0.17, ch]]) { rb(m, "brass", [x, y, cz - 0.16], [w, h, 0.56], "#FFFFFF", { rad: 0.03, seg: 3 }); rb(m, "giltS", [x * 0.985, y + (y > c.y ? -0.075 : y < c.y ? 0.075 : 0), cz + 0.1], [w > h ? w - 0.18 : 0.035, h > w ? h - 0.1 : 0.035, 0.05], "#FFFFFF", { rad: 0.012 }); }
  for (const x of [-cw / 2, -cw / 6, cw / 6, cw / 2]) for (const y of [c.y - ch / 2, c.y + ch / 2]) { m.cyl("giltS", [x, y, cz + 0.13], 0.032, 0.02, "#FFFFFF", { r: [Math.PI / 2, 0, 0], seg: 12 }); m.box("rubber", [x, y, cz + 0.142], [0.044, 0.007, 0.004], "#2A1C08", { r: [0, 0, rnd(x * 9 + y) * 3] }); }
  const d = MQ.days; rb(m, "navy", [0, d.y, cz - 0.16], [d.w, d.h, 0.3], "#FFFFFF", { rad: 0.03 }); for (const [x, y, w, h] of [[0, d.y + d.h / 2, d.w + 0.12, 0.09], [0, d.y - d.h / 2, d.w + 0.12, 0.09], [-d.w / 2, d.y, 0.1, d.h], [d.w / 2, d.y, 0.1, d.h]]) rb(m, "brass", [x, y, cz - 0.1], [w, h, 0.32], "#FFFFFF", { rad: 0.025, seg: 3 });
  // sidewalk canopy columns: brass-banded posts at the wall side are the marble corners; nothing stands in the way of the doors
  return m;
};

// ── bulbs: every one a glass globe in a brass cup; brightness runs in soft waves (emissive only), all steady after "six" ───────────
const bulbs = () => {
  const L = [], z = FR.signZ + 0.075, T = MQ.title, hw = 3.34; const row = (x0, x1, y, n, zz = z, g = 0) => { for (let i = 0; i < n; i++) L.push([x0 + ((x1 - x0) * i) / (n - 1), y, zz, g + i]); };
  row(-hw, hw, T.y1 + 0.05, 40); row(-hw, hw, T.y0 - 0.05, 40); for (const s of [-1, 1]) for (let i = 1; i < 12; i++) L.push([s * hw, T.y0 - 0.05 + (i * (T.y1 - T.y0 + 0.1)) / 12, z, i + 40]);
  for (const s of [-1, 1]) for (let i = 0; i < 16; i++) for (const y of [T.y1 + 0.05, T.y0 - 0.05]) L.push([s * 3.55, y, 0.2 + i * 0.185, i]);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 21; i++) L.push([-3.15 + i * 0.315, T.y0 - 0.37, 0.18 + j * 0.31, i + j * 2]);   // the ceiling of the canopy
  for (const s of [-1, 1]) for (let i = 0; i < 39; i++) L.push([s * (BL.w / 2 - 0.09), BL.y0 + 0.12 + i * ((BL.y1 - BL.y0 - 0.24) / 38), BL.z + 0.05, i]); for (const y of [BL.y0 + 0.12, BL.y1 - 0.12]) for (let i = 1; i < 8; i++) L.push([-BL.w / 2 + 0.09 + (i * (BL.w - 0.18)) / 8, y, BL.z + 0.05, i]);
  for (const s of [-1, 1]) for (let i = 0; i < 12; i++) L.push([s * (MQ.days.w / 2 + 0.16), MQ.days.y - 0.3 + i * 0.055 * 1.0, z - 0.04, i]);
  return L.filter((q, i) => !(Math.abs(q[0]) > MQ.days.w / 2 + 0.1 && Math.abs(q[1] - MQ.days.y) < 0.36 && i % 2));
};
const Bulbs = ({ f }) => {
  const o = useMemo(() => {
    const L = bulbs(), g = new THREE.SphereGeometry(0.042, 10, 8), a = new THREE.InstancedBufferAttribute(new Float32Array(L.map((q) => q[3])), 1); g.setAttribute("aI", a);
    const m = new THREE.MeshBasicMaterial({ color: "#FFFFFF", fog: false }); m.userData = { u: { uT: { value: 0 }, uK: { value: 1 }, uA: { value: 1 } } };
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, m.userData.u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aI; varying float vI; varying float vF;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvI = aI; vF = normalize(normalMatrix * normal).z;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vI; varying float vF; uniform float uT; uniform float uK; uniform float uA;").replace("#include <color_fragment>", "#include <color_fragment>\nfloat w = mix(1.0, 0.62 + 0.38 * sin(vI * 0.785398 - uT), uA); diffuseColor.rgb = mix(vec3(1.0, 0.42, 0.1), vec3(1.0, 0.76, 0.42), smoothstep(0.1, 0.9, vF)) * uK * w * (0.75 + 1.1 * smoothstep(0.5, 1.0, vF));"); };
    const im = new THREE.InstancedMesh(g, m, L.length); L.forEach((q, i) => im.setMatrixAt(i, Lm([q[0], q[1], q[2]]))); im.frustumCulled = false; im.userData.noShadow = true;
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(L.flatMap((q) => [q[0], q[1], q[2] + 0.06]), 3)); const pm = new THREE.PointsMaterial({ size: 0.42, map: softTex(), color: "#FF8A2A", transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); const pt = new THREE.Points(pg, pm); pt.frustumCulled = false; pt.renderOrder = 5;
    return { im, m, pt, pm };
  }, []);
  const u = o.m.userData.u, k = bulbK(f); let T = 0; for (let i = 0; i < f; i++) T += 0.16 + 0.2 * sst(i, TM.made, TM.billion + 10);
  u.uT.value = T; u.uK.value = 1.15 * k; u.uA.value = 0.55 * (1 - sst(f, TM.six - 6, TM.six + 6)); o.pm.opacity = 0.24 * k;
  return <><primitive object={o.im} /><primitive object={o.pt} /></>;
};

// ── the counter: eleven drums; each is a curved strip whose print rolls; a fast drum is smeared by its own speed (shutter blur) ───────
const CELL = (() => { const W = MQ.ctr.w - 0.22, u = { d: 0.392, c: 0.118 }; const L = [["A", u.d], ["B", u.d + u.c], [8, u.d], [7, u.d], [6, u.d + u.c], [5, u.d], [4, u.d], [3, u.d + u.c], [2, u.d], [1, u.d], [0, u.d]], g = 0.024, tot = L.reduce((p, q) => p + q[1], 0) + g * (L.length - 1), k = W / tot; let x = -W / 2; return L.map(([id, w]) => { const q = { id, w: w * k, x: x + (w * k) / 2, comma: w > u.d + 0.01, dw: u.d * k }; x += (w + g) * k; return q; }); })();
const DPX = 300;   // one digit's height on the strip
const stripTex = (kind, wide) => { const H = DPX * 10, w = Math.round(DPX * (wide ? 0.51 : 0.392) / 0.72); return canvasTex(`a49_strip_${kind}_${wide}`, w, H, (c, W) => {
  c.fillStyle = "#0B0C10"; c.fillRect(0, 0, W, H); const dw = wide ? (W * 0.392) / 0.51 : W, px = 336;
  for (let d = 0; d < 10; d++) { const y = H - (d + 0.5) * DPX; let s = String(d), cm = wide; if (kind === "A") { s = d === 1 ? "$" : ""; cm = false; } if (kind === "B") { s = d === 0 ? "$" : d === 1 ? "1" : ""; cm = d === 1; } c.save(); if (s) txt(c, s, dw / 2 + 2, y + px * 0.35, px, { w: 800, color: "#FFEFCF", sx: 0.74 }); if (cm) for (const yy of [y, y - H, y + H]) txt(c, ",", dw + (W - dw) / 2 - 6, yy + px * 0.29, px * 0.86, { w: 800, color: "#FFEFCF", sx: 0.95 }); c.restore(); c.fillStyle = "rgba(255,255,255,0.05)"; c.fillRect(0, H - d * DPX - 2, W, 3); }
}); };
const drumPos = (id, f) => {   // which print is in the window (a real number; whole = centred)
  const v = counterV(f), done = f >= TM.six, jig = done ? 0.05 * Math.exp(-(f - TM.six) / 2.6) * Math.cos((f - TM.six) * 1.9) : 0;
  if (id === "A" || id === "B") return sst(f, TM.six - 5, TM.six) + (done ? jig * 0.6 : 0);
  if (done) return jig; const r = v / Math.pow(10, id);
  if (id >= 8) { const fr = r - Math.floor(r); return Math.floor(r) + Math.max(0, (fr - 0.72) / 0.28); }
  return r % 10;
};
const Drums = ({ f }) => {
  const o = useMemo(() => {
    const R = 0.46, h = MQ.ctr.h - 0.13, S = 18, box = new THREE.Group(), us = [];
    CELL.forEach((q) => {
      const g = new THREE.PlaneGeometry(q.w, h, 1, S), P = g.attributes.position, U = g.attributes.uv, N = g.attributes.normal; for (let i = 0; i < P.count; i++) { const y = P.getY(i), a = Math.asin(Math.max(-0.999, Math.min(0.999, (y / R) * 0.94))); P.setZ(i, R * (Math.cos(a) - 1)); U.setY(i, (a * R) / 0.72); N.setXYZ(i, 0, Math.sin(a), Math.cos(a)); }   // uv.y in digits
      const kind = typeof q.id === "string" ? q.id : "D", u = { uTex: { value: stripTex(kind, q.comma) }, uP: { value: 0 }, uB: { value: 0 }, uG: { value: 1 } }, m = new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.42, metalness: 0.1, fog: false });
      stripTex(kind, q.comma).wrapT = THREE.RepeatWrapping;
      m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vS;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS = uv;");
        s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vS; uniform sampler2D uTex; uniform float uP; uniform float uB; uniform float uG;")
          .replace("#include <map_fragment>", "vec3 dc = vec3(0.0); for (int i = 0; i < 13; i++) { float o = (float(i) / 12.0 - 0.5) * uB; dc += textureLod(uTex, vec2(vS.x, (vS.y + uP + 0.5 + o) * 0.1), 0.0).rgb; } dc /= 13.0; diffuseColor.rgb = dc;")
          .replace("#include <emissivemap_fragment>", "float edge = 1.0 - smoothstep(0.24, 0.62, abs(vS.y)); totalEmissiveRadiance = dc * uG * (0.25 + 0.75 * edge);"); };
      m.customProgramCacheKey = () => "a49drum"; const e = new THREE.Mesh(g, m); e.position.set(q.x, MQ.ctr.y, FR.signZ + 0.02); box.add(e); us.push([q.id, u]);
    });
    // brass fins between the drums, a glass front with one soft reflection
    const mm = new Mesher(); CELL.slice(1).forEach((q, i) => { const p = CELL[i], x = (p.x + p.w / 2 + q.x - q.w / 2) / 2; rb(mm, "giltS", [x, MQ.ctr.y, FR.signZ + 0.0], [0.016, h, 0.09], "#FFFFFF", { rad: 0.005 }); }); box.add(mm.build(mats()));
    return { box, us };
  }, []);
  const k = bulbK(f);
  for (const [id, u] of o.us) { const p = drumPos(id, f), q = drumPos(id, f - 1), sp = typeof id === "string" ? Math.abs(p - q) : id >= 8 ? Math.abs(p - q) : Math.abs(counterV(f) - counterV(f - 1)) / Math.pow(10, id); u.uP.value = p % 10; u.uB.value = f >= TM.six ? 0 : Math.min(2.6, 0.55 * sp); u.uG.value = 0.95 + 0.3 * (k - 1) + 0.25 * sst(f, TM.six - 1, TM.six + 3); }
  return <primitive object={o.box} />;
};

// ── the doors ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const leaf = (s) => {   // s = −1 left leaf (hinge at −x), +1 right; built with the hinge at x = 0, the leaf reaching toward the middle
  const m = new Mesher(), w = FR.door.w - 0.004, h = FR.door.h - 0.03, t = FR.door.t, d = -s, cx = (d * w) / 2, y0 = 0.035, W = "#FFFFFF";
  rb(m, "wood", [cx, y0 + h / 2, 0], [w, h - 0.01, t], W, { rad: 0.008 });
  for (const [y, hh] of [[0.72, 0.62], [1.62, 0.86], [2.6, 0.72]]) { rb(m, "wood", [cx, y, t / 2 + 0.004], [w - 0.34, hh, 0.02], "#C8B8A8", { rad: 0.01 }); for (const [x, yy, a, b] of [[cx, y + hh / 2, w - 0.3, 0.045], [cx, y - hh / 2, w - 0.3, 0.045], [cx - (w - 0.32) / 2, y, 0.045, hh], [cx + (w - 0.32) / 2, y, 0.045, hh]]) rb(m, "giltS", [x, yy, t / 2 + 0.014], [a, b, 0.03], W, { rad: 0.012 }); m.add("gilt", new THREE.TorusGeometry(Math.min(0.2, hh * 0.27), 0.022, 8, 28), Lm([cx, y, t / 2 + 0.018]), W, { metric: true }); m.sph("giltS", [cx, y, t / 2 + 0.018], [0.07, 0.07, 0.03], W, { seg: 12 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; m.sph("giltS", [cx + 0.13 * Math.cos(a), y + 0.13 * Math.sin(a), t / 2 + 0.016], [0.04, 0.02, 0.014], W, { seg: 8, r: [0, 0, a] }); } }
  rb(m, "brass", [cx, y0 + 0.13, t / 2 + 0.006], [w - 0.06, 0.24, 0.012], W, { rad: 0.004 });   // kick plate
  const hx = d * (w - 0.12); m.cyl("brass", [hx, 1.32, t / 2 + 0.085], 0.024, 1.05, W, { seg: 14 }); for (const y of [0.88, 1.76]) { m.cyl("brass", [hx, y, t / 2 + 0.045], 0.018, 0.09, W, { r: [Math.PI / 2, 0, 0], seg: 10 }); m.cyl("brass", [hx, y, t / 2 + 0.008], 0.05, 0.016, W, { r: [Math.PI / 2, 0, 0], seg: 18 }); } for (const y of [0.78, 1.86]) m.sph("brass", [hx, y, t / 2 + 0.085], 0.034, W, { seg: 12 });
  for (const y of [0.45, 1.6, 2.75]) m.cyl("brass", [0, y, t / 2], 0.02, 0.16, W, { seg: 10 }); for (let i = 0; i < 22; i++) m.sph("giltS", [d * 0.05, 0.36 + i * 0.128, t / 2], [0.016, 0.016, 0.012], W, { seg: 6 });
  return m;
};
export const Doors = ({ f }) => {
  const L = useMemo(() => [-1, 1].map((s) => leaf(s).build(mats())), []), a = doorA(f), j = doorJolt(f);
  return [-1, 1].map((s, i) => <group key={i} position={[s * FR.door.w, 0.0, FR.door.z + 0.05 + 0.006 * j]} rotation={[0, s * a * (1 + 0.04 * s * j), 0]}><primitive object={L[i]} /></group>);
};
const streak = () => canvasTex("a49_streak", 512, 1024, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, u = Math.abs(x / w - 0.5) * 2, ww = 0.12 + 0.88 * v, g = Math.exp(-Math.pow(u / ww, 2) * 5.2) * Math.pow(1 - v, 1.5) * Math.min(1, v * 26 + 0.25), k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * g; } c.putImageData(im, 0, 0); });
const slit = () => canvasTex("a49_slit", 256, 1024, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, u = Math.abs(x / w - 0.5) * 2, g = (0.75 * Math.exp(-Math.pow(u / 0.09, 2)) + 0.32 * Math.exp(-Math.pow(u / 0.42, 2) * 1.6)) * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, v))), 0.35), k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * Math.min(1, g) * (u < 0.98 ? 1 : 0); } c.putImageData(im, 0, 0); });
/** the light behind and around the doors */
export const DoorLight = ({ f }) => {
  const g = goldK(f), a = doorA(f), gap = Math.min(2.8, 2 * FR.door.w * (1 - Math.cos(a)) + 0.012 + a * 0.12), open = f >= TM.it, w = open ? 1 : cl(0.35 + gap * 6), gs = Math.min(gap, 0.42), op = 1 - sst(f, TM.it - 1, TM.it + 3), g2 = g * w * op;   // the slits of light die as the doors swing clear; the soft gold flood stays a moment
  const back = useMemo(() => new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, map: softTex(), side: THREE.DoubleSide }), []); back.color.set(open ? "#FF6A14" : "#FF8A22").multiplyScalar(open ? 0.9 * g * (1 - sst(f, TM.it + 3, TM.it + 8)) : 4.2 * g);
  const z = FR.door.z;
  return (<group>
    {g > 0.001 && <mesh position={[0, 1.6, z - 0.2]} material={back} scale={[6.4, 7.4, 1]} userData={{ noShadow: true }} renderOrder={6}><planeGeometry args={[1, 1]} /></mesh>}
    <Add p={[0, 1.58, z + 0.13]} s={[0.55 + 5.5 * gs, 3.25, 1]} map={slit()} color="#FF8420" o={2.3 * g2} order={7} />
    <Add p={[0, 0.07, z + 0.16]} r={[0, 0, Math.PI / 2]} s={[0.34 + 1.2 * gs, 3.0, 1]} map={slit()} color="#FF8420" o={2.0 * g2} order={7} nm />
    {[-1, 1].map((s) => <Add key={s} p={[s * 1.4, 1.58, z + 0.13]} s={[0.3 + 0.8 * gs, 3.2, 1]} map={slit()} color="#FFAE40" o={0.7 * g2} order={7} />)}
    <Add p={[0, 0.022, z + 2.9]} r={[-Math.PI / 2, 0, 0]} s={[4.6, 5.4, 1]} map={streak()} color="#FF6A10" o={2.9 * g * w * (0.3 + 0.7 * op)} order={5} nm />
    <Add p={[0, 1.5, z + 0.5]} s={[5.2, 5.2, 1]} map={softTex()} color="#FF7C1C" o={0.6 * g * w * (0.4 + 0.6 * op)} order={7} />
    {[-0.62, -0.34, -0.12, 0.14, 0.37, 0.66].map((q, i) => <Add key={i} p={[0, 1.6, z + 0.2 + 0.02 * i]} r={[0, 0, q + 0.012 * Math.sin(f / 9 + i * 2)]} s={[0.35 + 1.6 * gs, 6.4, 1]} map={slit()} color="#FFA63A" o={(0.1 + 0.05 * Math.sin(i * 4)) * g * op * cl(gap * 14 + 0.15) * 1.5} order={7} />)}
  </group>);
};
/** dust that jumps off the frame and the sill with every shake, and a bigger burst when they blow open */
const DustN = 46;
export const DoorDust = ({ f }) => {
  const o = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(DustN * 4 * 3), 3)); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(DustN * 4 * 3), 3)); const m = new THREE.PointsMaterial({ size: 0.075, map: softTex(), vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 8; return { p, g }; }, []);
  const P = o.g.attributes.position.array, C = o.g.attributes.color.array;
  [...SHAKES, { at: TM.it - 1, k: 2.3 }].forEach((s, j) => { for (let i = 0; i < DustN; i++) { const k = (j * DustN + i) * 3, t = f - s.at, r = (n) => rnd(j * 997 + i * 13.7 + n * 3.3), side = i % 3, x0 = side === 0 ? (r(1) - 0.5) * 2.9 : (side === 1 ? 0 : r(1) < 0.5 ? -1.42 : 1.42) + (r(2) - 0.5) * 0.08, y0 = side === 0 ? (r(3) < 0.55 ? 0.04 : 3.14) : r(4) * 3.1, vx = (r(5) - 0.5) * 0.05 * s.k, vy = (y0 < 0.3 ? 0.035 : 0.004) * (0.4 + r(6)) * s.k, vz = (0.02 + 0.05 * r(7)) * s.k, tau = 9; const e = tau * (1 - Math.exp(-Math.max(0, t) / tau));
    P[k] = x0 + vx * e * 1.4; P[k + 1] = Math.max(0.03, y0 + vy * e * 1.6 - 0.00035 * t * t); P[k + 2] = FR.door.z + 0.12 + vz * e * 1.5; const b = t < 0 || t > 40 ? 0 : sst(t, -1, 1.5) * (1 - sst(t, 12, 38)) * (0.35 + 0.65 * r(8)) * 0.8; C[k] = b; C[k + 1] = b * 0.68; C[k + 2] = b * 0.34; } });
  o.g.attributes.position.needsUpdate = o.g.attributes.color.needsUpdate = true; return <primitive object={o.p} />;
};

const LET = "THEATER".split("");
const boardTex = (id, s, w, h, px) => canvasTex("a51_board_" + id, w, h, (c) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFF6DF"); g.addColorStop(1, "#FFE6B8"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { const x = ((i + 0.5) / 7) * w, q = c.createRadialGradient(x, h / 2, 0, x, h / 2, h * 0.8); q.addColorStop(0, "rgba(255,255,255,0.5)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(0, 0, w, h); } for (const y of [h * 0.1, h * 0.9]) { c.fillStyle = "rgba(120,96,60,.5)"; c.fillRect(0, y - 4, w, 8); } txt(c, s, w / 2, h / 2 + px * 0.35, px, { w: 800, color: "#0C0D11" }); });
const Boards = () => { const m = useMemo(() => [new THREE.MeshBasicMaterial({ map: boardTex("a", "NOW SHOWING", 2048, 330, 262), fog: false, color: new THREE.Color(1.15, 1.08, 0.94) }), new THREE.MeshBasicMaterial({ map: boardTex("b", "ALL SEATS", 1536, 372, 262), fog: false, color: new THREE.Color(1.1, 1.03, 0.9) })], []), z = FR.signZ;
  return <><mesh position={[0, MQ.ctr.y, z + 0.04]} material={m[0]} userData={{ noShadow: true }}><planeGeometry args={[MQ.ctr.w - 0.12, MQ.ctr.h - 0.1]} /></mesh><mesh position={[0, MQ.days.y, z + 0.055]} material={m[1]} userData={{ noShadow: true }}><planeGeometry args={[MQ.days.w - 0.12, MQ.days.h - 0.1]} /></mesh></>; };
export const Front = ({ f, plain = false }) => {
  const grp = useMemo(() => wall().build(mats()), []), k = bulbK(f), on = sst(f, TM.six - 1, TM.six + 1), z = FR.signZ;
  const M = useMemo(() => ({ title: new THREE.MeshBasicMaterial({ map: titleTex(), fog: false }), side: new THREE.MeshBasicMaterial({ map: sideTex(), fog: false }), days: new THREE.MeshBasicMaterial({ map: daysTex(), fog: false }), blade: new THREE.MeshStandardMaterial({ map: bladeTex(), roughness: 0.4 }), lets: LET.map((s) => new THREE.MeshBasicMaterial({ map: letTex(s), fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), cs: [["a", ["NOW", "SHOWING"], ["EVERY SCREEN", "ALL SEATS"]], ["b", ["PREMIERE", "TONIGHT"], ["DOORS OPEN", "PLEASE LINE UP"]]].map((q) => new THREE.MeshBasicMaterial({ map: caseTex(...q) })), win: new THREE.MeshBasicMaterial({ map: stainTex() }) }), []);
  M.title.color.setRGB(1, 0.965, 0.88).multiplyScalar(1.22 + 0.5 * (k - 1)); M.side.color.setScalar(0.8); M.days.color.setRGB(1, 0.95, 0.84).multiplyScalar(0.003 + 1.35 * on); M.win.color.setScalar(0.62); M.cs.forEach((m) => m.color.setScalar(0.85)); M.lets.forEach((m) => m.color.setRGB(1, 0.72, 0.36).multiplyScalar(2.1 * (0.85 + 0.15 * k)));
  const arch = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.78, -1.95); s.lineTo(0.78, -1.95); s.lineTo(0.78, 1.95); s.absarc(0, 1.95, 0.78, 0, Math.PI, false); s.lineTo(-0.78, -1.95); const g = new THREE.ShapeGeometry(s, 24), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + 0.78) / 1.56, (p.getY(i) + 1.95) / 4.7); return g; }, []);
  const ns = { noShadow: true }, th = MQ.title.y1 - MQ.title.y0, ty = (MQ.title.y0 + MQ.title.y1) / 2;
  return (<group>
    <primitive object={grp} />
    <mesh position={[0, ty, z + 0.035]} material={M.title} userData={ns}><planeGeometry args={[MQ.title.w, th]} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[s * 3.47, ty, z / 2]} rotation={[0, (s * Math.PI) / 2, 0]} material={M.side} userData={ns}><planeGeometry args={[2.7, th - 0.2]} /></mesh>)}
    {plain ? <Boards /> : <mesh position={[0, MQ.days.y, z + 0.055]} material={M.days} userData={ns}><planeGeometry args={[MQ.days.w - 0.12, MQ.days.h - 0.1]} /></mesh>}
    <mesh position={[0, (BL.y0 + BL.y1) / 2, BL.z + 0.012]} material={M.blade}><planeGeometry args={[BL.w - 0.14, BL.y1 - BL.y0 - 0.14]} /></mesh>
    {LET.map((s, i) => <mesh key={i} position={[0, BL.y1 - 0.72 - i * 0.935, BL.z + 0.045]} material={M.lets[i]} userData={ns} renderOrder={3}><planeGeometry args={[0.94, 0.94]} /></mesh>)}
    {[-1, 1].map((s) => <mesh key={"w" + s} geometry={arch} position={[s * 3.84, 9.35, 0.115]} material={M.win} userData={ns} />)}
    {[-1, 1].map((s, i) => <mesh key={"c" + s} position={[s * 2.42, 2.06, FR.door.z - 0.035]} material={M.cs[i]} userData={ns}><planeGeometry args={[1.2, 2.2]} /></mesh>)}
    <Add p={[0, ty + 0.2, 0.95]} s={[17, 10, 1]} map={softTex()} color="#FF8A2E" o={0.3 * k} order={4} /><Add p={[0, 12.2, 0.8]} s={[7, 15, 1]} map={softTex()} color="#FF8230" o={0.2 * k} order={4} />
    <Bulbs f={f} />{plain ? <Doors f={0} /> : <><Drums f={f} /><Doors f={f} /><DoorLight f={f} /><DoorDust f={f} /></>}
  </group>);
};
export { wall as _wall, leaf as _leaf };
