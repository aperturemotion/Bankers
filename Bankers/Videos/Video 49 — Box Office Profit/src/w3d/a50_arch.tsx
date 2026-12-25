// @ts-nocheck
// ★ V49 builder A, round 2 — the carved architecture of the hall: the gilded proscenium (beads, egg-and-dart, a running acanthus frieze on blue, corner rosettes, dentils,
//   leaf cornice, the lyre crest), fluted pilasters with Corinthian capitals, organ screens, wall panels with laurel festoons, the coffered ceiling, the balcony's soffit, the footlights.
import * as THREE from "three";
import { Mesher, Lm, grid, surround, band, plaque, lathe, I4 } from "./a50_kit";
import { rb, mats } from "./a49_kit";
import { HL } from "./a49_lay";
export const PR = { x0: 5.98, top: 7.3, z: HL.stageZ - 0.4, bot: -1.25 };   // the stage opening
const G = "#FFFFFF", M = { metric: true }, W = HL.halfW;
export const arch = (m) => {
  const { x0, top, z: zP, bot } = PR, B = { x0, top, bot };
  // the wall round the opening, the jambs and the soffit
  m.box("wall", [0, (top + HL.ceil) / 2 + 0.6, zP - 0.2], [2 * W, HL.ceil - top + 0.8, 0.4], G, M); for (const s of [-1, 1]) m.box("wall", [s * (W + x0 + 0.1) / 2, 3.5, zP - 0.2], [W - x0 - 0.1, 14, 0.4], G, M);
  m.box("gold", [0, top + 0.03, zP - 0.02], [2 * x0 + 0.3, 0.06, 0.66], "#B9A58A", M); for (const s of [-1, 1]) m.box("gold", [s * (x0 + 0.03), (top + bot) / 2, zP - 0.02], [0.06, top - bot, 0.66], "#B9A58A", M);
  // the frame, from the opening outward: bead and reel, egg-and-dart on a swelling ovolo, fillet, frieze, beads
  surround(m, "beads", { ...B, o0: 0.0, o1: 0.13, z: zP + 0.31, tile: 0.46, step: 0.035, nv: 5 });
  surround(m, "egg", { ...B, o0: 0.13, o1: 0.47, z: (v) => zP + 0.31 + 0.17 * Math.sin((v * Math.PI) / 2), tile: 0.62, step: 0.04, nv: 9 });
  surround(m, "gold", { ...B, o0: 0.47, o1: 0.55, z: (v) => zP + 0.52 + 0.025 * Math.sin(v * Math.PI), tile: 1, step: 0.5, nv: 4, color: "#F2E4CC" });
  const f0 = 0.55, f1 = 1.55, zF = zP + 0.36, tile = (x0 + f0) / 3;   // three repeats from the middle to the corner
  m.add("rin", grid(150, 22, (u, v) => [-(x0 + f0) * (1 - u), top + f0 + v, zF], (u, v, p) => [Math.abs(p[0]) / tile, v]), I4, G); m.add("rin", grid(150, 22, (u, v) => [(x0 + f0) * u, top + f0 + v, zF], (u, v, p) => [Math.abs(p[0]) / tile, v]), I4, G);
  for (const s of [-1, 1]) { m.add("rin", grid(190, 22, (u, v) => { const q = s < 0 ? u : 1 - u; return [s * (x0 + f0 + v), bot + (top + f0 - bot) * q, zF]; }, (u, v, p) => [(p[1] - bot) / tile, v]), I4, G);
    const cx = s * (x0 + f0 + 0.5), cy = top + f0 + 0.5; m.box("blue", [cx, cy, zF - 0.03], [1, 1, 0.1], G, M); plaque(m, "rosA", [cx, cy, zF + 0.03], 0.86, 0.86, 40, [0, 0, 0]); for (const [a, b, c, d] of [[0, 0.46, 1, 0.08], [0, -0.46, 1, 0.08], [0.46, 0, 0.08, 1], [-0.46, 0, 0.08, 1]]) rb(m, "gold", [cx + a, cy + b, zF + 0.07], [c, d, 0.12], G, { rad: 0.03 }); }
  surround(m, "beads", { ...B, o0: 1.55, o1: 1.69, z: zP + 0.47, tile: 0.46, step: 0.04, nv: 5 }); surround(m, "gold", { ...B, o0: 1.69, o1: 1.78, z: (v) => zP + 0.50 - 0.45 * v * v, tile: 1, step: 0.5, nv: 4, head: false });
  // the entablature over frame and pilasters: a leaf cove, dentils, the corona, the leaf crown
  const X = 9.25, y0 = top + 1.69;
  const bandH = (mat, o0, o1, z0, z1, tl, nv, bow = 0, step = 0.045) => m.add(mat, grid(Math.round((2 * X) / step), nv, (u, v) => [-X + 2 * X * u, y0 + o0 + (o1 - o0) * v, zP + z0 + (z1 - z0) * v + bow * Math.sin(Math.PI * v)], (u, v, p) => [(p[0] + 100 * tl) / tl, v]), I4, G);
  m.box("gold", [0, y0 + 0.62, zP + 0.2], [2 * X, 1.0, 0.4], "#8F7C62", M); bandH("leaf", 0.0, 0.34, 0.48, 0.70, 0.62, 7, -0.05); m.box("gold", [0, y0 + 0.36, zP + 0.42], [2 * X, 0.05, 0.62], G, M);
  for (let i = 0; i < 101; i++) rb(m, "gold", [(i - 50) * 0.183, y0 + 0.47, zP + 0.74], [0.112, 0.15, 0.16], G, { rad: 0.012, seg: 1 }); m.box("gold", [0, y0 + 0.47, zP + 0.44], [2 * X, 0.17, 0.46], "#6A5236", M);
  rb(m, "gold", [0, y0 + 0.64, zP + 0.60], [2 * X + 0.1, 0.17, 0.92], G, { rad: 0.02 }); bandH("leafU", 0.72, 1.02, 1.04, 1.26, 0.50, 7, -0.06); m.box("gold", [0, y0 + 1.045, zP + 0.72], [2 * X + 0.14, 0.06, 1.12], G, M);
  plaque(m, "crest", [0, top + 1.24, zP + 0.93], 5.3, 2.96, 160, [0.235, 0, 0]); m.box("gold", [0, top + 1.2, zP + 0.55], [1.5, 1.7, 0.5], "#5A4630", M);   // the lyre crest leans out to the seats, as crests do, on its block
  // fluted pilasters on pedestals, their capitals under the cornice
  for (const s of [-1, 1]) { const cx = s * 8.42, w = 0.98, yb = 0.15, yt = 7.62, prof = [], nF = 7, p = w / nF;
    for (let i = 0; i < nF; i++) { const a = -w / 2 + i * p; prof.push([a, 0, 1], [a + p * 0.14, 0, 1]); for (let k = 0; k <= 8; k++) { const t = (k / 8) * Math.PI; prof.push([a + p * (0.5 - 0.35 * Math.cos(t)), -0.052 * Math.sin(t), 1 - 0.62 * Math.sin(t)]); } prof.push([a + p * 0.86, 0, 1]); } prof.push([w / 2, 0, 1]);
    for (let i = 0; i < prof.length - 1; i++) { const [a, za, ca] = prof[i], [b, zb, cb] = prof[i + 1]; if (b - a < 1e-6) continue; const c = (ca + cb) / 2; m.add("shaft", grid(1, 1, (u, v) => [cx + a + (b - a) * u, yb + (yt - yb) * v, zP + 0.42 + za + (zb - za) * u], (u, v, q) => [q[0] * 0.8, q[1] * 0.8]), I4, new THREE.Color(c, c, c)); }
    for (const q of [-1, 1]) m.box("shaft", [cx + q * (w / 2 + 0.005), (yb + yt) / 2, zP + 0.21], [0.01, yt - yb, 0.42], "#8A8A8A", M);
    for (const [y, h, d, e] of [[yb, 0.09, 0.08, 0], [yb + 0.10, 0.10, 0.05, 0], [yb - 0.10, 0.12, 0.13, 0], [yt - 0.05, 0.08, 0.05, 0]]) rb(m, "gold", [cx, y, zP + 0.24], [w + 2 * d, h, 0.46 + d], G, { rad: h * 0.45, seg: 3 });
    m.box("shaft", [cx, -0.55, zP + 0.26], [w + 0.22, 1.3, 0.56], "#D8D8D8", M); plaque(m, "rosA", [cx, -0.5, zP + 0.55], 0.7, 0.7, 24); rb(m, "gold", [cx, -1.16, zP + 0.28], [w + 0.36, 0.14, 0.64], G, { rad: 0.03 });
    m.box("gold", [cx, 8.27, zP + 0.24], [w * 0.9, 1.3, 0.48], "#7A6244", M); plaque(m, "cap", [cx, 8.28, zP + 0.46], 1.68, 1.35, 64);
    // organ screens in the outer bays: a carved trellis before dark cloth, in an egg-and-dart frame
    const ox = s * 10.42, ow = 1.7, y1 = -0.4, y2 = 8.6; m.box("clothD", [ox, (y1 + y2) / 2, zP + 0.05], [ow, y2 - y1, 0.06], G, M); m.add("lat", grid(28, 140, (u, v) => [ox + (u - 0.5) * ow, y1 + (y2 - y1) * v, zP + 0.2], (u, v, q) => [u * 2, ((y2 - y1) * v) / 0.85]), I4, G);
    for (const [a, b, up] of [[[ox - ow / 2, y1, 0], [ox - ow / 2, y2, 0], [-1, 0, 0]], [[ox + ow / 2, y2, 0], [ox + ow / 2, y1, 0], [1, 0, 0]], [[ox - ow / 2 - 0.22, y2, 0], [ox + ow / 2 + 0.22, y2, 0], [0, 1, 0]]]) band(m, "egg", [a[0], a[1], zP + 0.3], [b[0], b[1], zP + 0.3], up, 0.24, 0.45, { nv: 6, step: 0.05 }); }
  // the wall over the cornice: framed blue panels with laurel festoons, a leaf cove under the ceiling
  for (const [x, w] of [[0, 6.2], [-6.2, 4.4], [6.2, 4.4]]) { const y = 11.42, h = 2.1, z = zP + 0.03; m.box("damask", [x, y, z - 0.01], [w, h, 0.03], G, M); for (const [a, b, up] of [[[x - w / 2, y + h / 2], [x + w / 2, y + h / 2], [0, 1, 0]], [[x + w / 2, y - h / 2], [x - w / 2, y - h / 2], [0, -1, 0]], [[x - w / 2, y - h / 2], [x - w / 2, y + h / 2], [-1, 0, 0]], [[x + w / 2, y + h / 2], [x + w / 2, y - h / 2], [1, 0, 0]]]) { band(m, "egg", [a[0], a[1], z + 0.05], [b[0], b[1], z + 0.05], up, 0.2, 0.38, { nv: 5, step: 0.07 }); band(m, "beads", [a[0] - up[0] * 0.09, a[1] - up[1] * 0.09, z + 0.05], [b[0] - up[0] * 0.09, b[1] - up[1] * 0.09, z + 0.05], up, 0.09, 0.32, { nv: 3, step: 0.08 }); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) plaque(m, "rosA", [x + sx * (w / 2 + 0.08), y + sy * (h / 2 + 0.08), z + 0.08], 0.46, 0.46, 16); const n = x === 0 ? 2 : 1; for (let i = 0; i < n; i++) plaque(m, "fest", [x + (i - (n - 1) / 2) * 2.75, y - 0.02, z + 0.02], 2.95, 1.475, 74); }
  m.add("leafU", grid(280, 6, (u, v) => [-W + 2 * W * u, 12.72 + 0.46 * v, zP + 0.06 + 0.5 * v * v], (u, v, p) => [(p[0] + 100) / 0.84, v]), I4, G);
  // the stage: boards, a carved apron with the same running scroll, footlights behind small shells
  const fy = HL.floorY(HL.stageZ), sz = HL.stageZ; m.box("wood", [0, fy + 0.52, sz - 1.9], [2 * W, 1.04, 3.6], "#B49A86", M); m.add("rin", grid(260, 10, (u, v) => [-W + 2 * W * u, fy + 0.18 + 0.72 * v, sz - 0.06], (u, v, p) => [(p[0] + 100) / 1.44, v]), I4, "#C8C8C8"); rb(m, "gold", [0, fy + 0.98, sz - 0.05], [2 * W, 0.14, 0.24], G, { rad: 0.05 }); band(m, "beads", [-W, fy + 1.04, sz + 0.03], [W, fy + 1.04, sz + 0.03], [0, 1, 0], 0.09, 0.36, { nv: 4 });
  for (let i = 0; i < 19; i++) { const x = (i - 9) * 0.62; plaque(m, "shell", [x, fy + 1.30, sz - 0.02], 0.52, 0.42, 16, [-0.12, 0, 0]); m.sph("lampA", [x, fy + 1.22, sz - 0.16], [0.06, 0.08, 0.06], G, { seg: 8 }); m.box("gold", [x, fy + 1.09, sz - 0.1], [0.4, 0.06, 0.2], "#9A886C", M); }
};
// ── ceilings ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** everything that repeats in one coffer, looking down (−y), centred at 0, its field at y = +deep */
const coffer = (a, deep, ros, { egg = 0.22, bead = 0.09, n = 24, lamp = 0, rm = "rosL" } = {}) => {
  const m = new Mesher(), h = a / 2, ring = (mat, r0, y0, r1, y1, tl, nv, bow = 0) => { for (let k = 0; k < 4; k++) { m.push([0, 0, 0], (k * Math.PI) / 2); m.add(mat, grid(Math.max(6, Math.round((2 * r0) / (a > 2 ? 0.11 : 0.09))), nv, (u, v) => { const r = r0 + (r1 - r0) * v; return [-r + 2 * r * u, y0 + (y1 - y0) * v - bow * Math.sin(Math.PI * v), -r]; }, (u, v, p) => [(p[0] + 20 * tl) / tl, 1 - v]), I4, G); m.pop(); } };
  // from the beams' edge upward: a plain step, an ovolo of eggs, beads, the painted field with its rosette
  ring("goldK", h, 0, h, deep * 0.34, 1, 1); ring("egg", h, deep * 0.34, h - egg, deep * 0.86, egg * 1.9, 4, 0.03); ring("goldK", h - egg, deep * 0.86, h - egg - 0.02, deep, 1, 1);
  ring("beads", h - egg - 0.02, deep - 0.004, h - egg - 0.02 - bead, deep - 0.012, bead * 4, 1); m.box("blueC", [0, deep + 0.03, 0], [a, 0.04, a], G, M);
  m.add(rm, grid(n, n, (u, v) => [(u - 0.5) * ros, deep - 0.01, (v - 0.5) * ros], (u, v) => [u, v]), I4, G); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const q = h - egg - bead - ros * 0.13; m.add("rosS", grid(5, 5, (u, v) => [sx * q + (u - 0.5) * ros * 0.24, deep - 0.012, sz * q + (v - 0.5) * ros * 0.24], (u, v) => [u, v]), I4, G); }
  if (lamp) { const y = deep - 0.15 * ros, R = lamp * 1.25, z = [[0.55, 0.0], [0.86, -0.28], [1.0, -0.62], [0.88, -0.98], [0.52, -1.22], [0.02, -1.32]], C = ["#7A3E14", "#B4662A", "#E09A4C", "#FFCF8E", "#FFEBC8"]; m.add("gold", new THREE.TorusGeometry(R * 0.72, R * 0.14, 6, 18), Lm([0, y, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), G);   // a pressed-glass bowl in a brass collar: amber at its shoulder, bright at the bottom
    for (let k = 0; k < 5; k++) { const g = lathe([z[k], z[k + 1]].map(([a, b]) => [a * R, b * R]), 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), q = 1 + 0.07 * Math.cos(a * 8); p.setX(i, p.getX(i) * q); p.setZ(i, p.getZ(i) * q); } m.add("bulb", g, Lm([0, y, 0]), C[k]); } }
  return m;
};
/** instanced coffers and the carved beams between them; returns a group. The hall's ceiling and the balcony's soffit both use it */
export const ceilings = (M2, { soffit = false } = {}) => {
  const g = new THREE.Group(), inst = (mesher, at, noCast = true) => { for (const c of [...mesher.build(M2).children]) { const im = new THREE.InstancedMesh(c.geometry, c.material, at.length); at.forEach((p, i) => im.setMatrixAt(i, Lm(p))); im.frustumCulled = false; if (c.material.isMeshBasicMaterial) im.userData.noShadow = true; else im.userData.noCast = noCast; g.add(im); } };
  // the great ceiling: 7 across, coffers 3.28 m, beams 0.56 m wide with a guilloche; the chandelier's own medallion takes the middle
  // (only the four rows the lens ever sees past the balcony, frames 135–153; the rest is plain ceiling)
  const p = (2 * W) / 7, zc = -24.3, yb = HL.ceil - 0.42, at = []; for (let j = -3; j <= 0; j++) for (let i = -3; i <= 3; i++) if (i || j) at.push([i * p, yb, zc + j * p]); inst(coffer(p - 0.56, 0.42, 1.95), at);
  const m = new Mesher(); for (let i = -4; i <= 3; i++) band(m, "guil", [(i + 0.5) * p + 0.28, yb, zc - 3.5 * p], [(i + 0.5) * p + 0.28, yb, zc + 0.5 * p], [-1, 0, 0], 0.56, 1.05, { nv: 6, step: 0.09 });
  for (let j = -4; j <= 0; j++) for (let i = -3; i <= 3; i++) band(m, "guil", [i * p - p / 2 + 0.3, yb - 0.004, zc + (j + 0.5) * p - 0.28], [i * p + p / 2 - 0.3, yb - 0.004, zc + (j + 0.5) * p - 0.28], [0, 0, 1], 0.56, 1.05, { nv: 6, step: 0.09 });
  for (let j = -4; j <= 0; j++) for (let i = -4; i <= 3; i++) { const x = (i + 0.5) * p, z = zc + (j + 0.5) * p; m.box("gold", [x, yb - 0.02, z], [0.62, 0.08, 0.62], G, M); m.add("rosS", grid(8, 8, (u, v) => [x + (u - 0.5) * 0.62, yb - 0.07, z + (v - 0.5) * 0.62], (u, v) => [u, v]), I4, G); }
  { const r = p / 2 - 0.28; m.box("blueC", [0, HL.ceil, zc], [2 * r, 0.04, 2 * r], G, M); m.add("rosL", grid(60, 60, (u, v) => [(u - 0.5) * 2.7, HL.ceil - 0.06, zc + (v - 0.5) * 2.7], (u, v) => [u, v]), I4, G); for (let k = 0; k < 4; k++) { m.push([0, 0, zc], (k * Math.PI) / 2); m.add("egg", grid(60, 7, (u, v) => { const q = r - 0.3 * v; return [-q + 2 * q * u, yb + 0.4 * v, -q]; }, (u, v, q) => [(q[0] + 20) / 0.55, 1 - v]), I4, G); m.pop(); } }
  m.box("blueC", [0, HL.ceil + 0.1, -18], [2 * W, 0.06, 36], G, M);
  // the balcony's soffit: since hook v2 the lens starts at the rail and never sees it, so its carving is left out unless asked for (15 × 5 small coffers, 130k triangles)
  const q = (2 * W) / 15, y = 4.52; if (soffit) {
  const qz = 1.46, bt = []; for (let j = 0; j < 5; j++) for (let i = -5; i <= 5; i++) bt.push([i * q, y, -0.86 - qz * (j + 0.5)]); inst(coffer(q - 0.3, 0.17, 0.82, { egg: 0.13, bead: 0.06, n: 20, lamp: 0.062, rm: "rosM" }), bt);
  for (let i = -6; i <= 5; i++) band(m, "guilB", [(i + 0.5) * q + 0.15, y, -8.16], [(i + 0.5) * q + 0.15, y, -0.86], [-1, 0, 0], 0.3, 0.6, { nv: 4, step: 0.08 }); for (let j = 0; j <= 5; j++) for (let i = -5; i <= 5; i++) band(m, "guilB", [i * q - q / 2 + 0.15, y - 0.003, -0.86 - qz * j - 0.15], [i * q + q / 2 - 0.15, y - 0.003, -0.86 - qz * j - 0.15], [0, 0, 1], 0.3, 0.6, { nv: 4, step: 0.08 });
  for (let j = 0; j <= 5; j++) for (let i = -6; i <= 5; i++) { const x = (i + 0.5) * q, z = -0.86 - qz * j; m.box("gold", [x, y - 0.012, z], [0.32, 0.05, 0.32], G, M); m.add("rosS", grid(6, 6, (u, v) => [x + (u - 0.5) * 0.31, y - 0.042, z + (v - 0.5) * 0.31], (u, v) => [u, v]), I4, G); }
  }
  // its front beam: leaves, a fillet, the parapet (only the lower edge is ever seen)
  m.add("leafB", grid(260, 6, (u, v) => [W - 2 * W * u, y - 0.02 - 0.05 * Math.sin(Math.PI * v), -8.3 - 0.34 * v], (u, v, p) => [(p[0] + 100) / 0.62, v]), I4, G); rb(m, "gold", [0, y + 0.02, -8.74], [2 * W, 0.16, 0.2], G, { rad: 0.06 }); m.box("gold", [0, y + 0.6, -8.5], [2 * W, 1.1, 0.5], G, M); m.box("blueC", [0, y + 0.32, -4.4], [2 * W, 0.12, 8.4], G, M);
  const b = m.build(M2); for (const c of b.children) c.userData.noCast = true; g.add(b); return g;
};
