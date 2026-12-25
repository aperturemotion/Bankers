// @ts-nocheck
// ★ V49 builder A, round 2 — the rows: deep-buttoned crimson velvet in a walnut frame with a gilt bead, a rolled top cushion, wooden arm rests, cast-iron standards,
//   scrolled iron row ends with a rosette, engraved brass number plates. Near rows are full models, far rows a lighter one (all instanced).
import * as THREE from "three";
import { Mesher, Lm, grid, T, rake, canvasTex, relief, rnd, I4, tx, plaque } from "./a50_kit";
import { FIG, txt } from "./a49_kit";
const TILT = 0.15, crest = (x) => 0.50 - 1.15 * x * x;
const seat = (hi) => {
  const m = new Mesher(), W = "#FFFFFF", a = hi ? 10 : 5; m.pushR([0, 0.42, 0.06], [TILT, 0, 0]);
  // rear cushion, buttoned, set into the frame
  m.add("tuft", grid(a, hi ? 9 : 3, (u, v) => { const x = -0.225 + 0.45 * u, h = 0.12 + (crest(x) - 0.045 - 0.12) * v; return [x, h, 0.030 + 0.022 * Math.pow(Math.sin(Math.PI * u) * Math.sin(Math.PI * v), 0.4)]; }, (u, v, p) => [p[0] / 0.47 + 0.5, (p[1] - 0.115) / 0.30]), I4, W);
  // the crest rail: a rounded walnut moulding along the curve, a gilt bead below its back edge
  const rail = (r, zc, dy, mat, n, k, sx = 0.255) => m.add(mat, grid(n, k, (u, v) => { const x = -sx + 2 * sx * u, b = -0.7 + v * (Math.PI + 1.4), y = crest(x) + dy; return [x, y + r * 0.8 * Math.sin(b), zc + r * Math.cos(b)]; }, (u, v) => [u * 0.5 + 0.13, v * 0.09]), I4, W);
  rail(0.026, 0.024, -0.020, "walnut", hi ? 18 : 8, hi ? 5 : 3); rail(0.0065, 0.049, -0.043, "giltP", hi ? 18 : 6, hi ? 2 : 1, 0.232);
  for (const q of [-1, 1]) { m.box("walnut", [q * 0.243, 0.195, 0.018], [0.030, 0.43, 0.052], W, { metric: true }); if (hi) m.sph("walnut", [q * 0.243, 0.415, 0.018], [0.021, 0.026, 0.030], "#C8B8A8", { seg: 8 }); else m.add("walnut", new THREE.ConeGeometry(0.026, 0.03, 4), Lm([q * 0.243, 0.424, 0.018], [0.8, 1, 1.4], [0, Math.PI / 4, 0]), "#A89888"); if (hi) m.box("giltP", [q * 0.226, 0.27, 0.046], [0.007, 0.33, 0.008], W); }
  m.box("walnut", [0, 0.045, 0.018], [0.49, 0.15, 0.05], W, { metric: true }); if (hi) { m.box("walnut", [0, 0.045, 0.046], [0.38, 0.085, 0.014], "#C9B8A8", { metric: true }); m.box("giltP", [0, 0.117, 0.045], [0.45, 0.007, 0.009], W); }
  // the sitter's cushion, seen over the rail: a fat roll with cross pleats
  m.add("tuft", grid(a, hi ? 7 : 4, (u, v) => { const x = -0.235 + 0.47 * u, b = 0.15 + v * 3.3, e = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, 0.03 + 0.94 * u))), 0.22), r = 0.050 * e; return [x, crest(x) - 0.012 + r * 1.05 * Math.sin(b), -0.048 + r * 1.15 * Math.cos(b)]; }, (u, v) => [u, 0.15 + v * 0.55]), I4, W);
  m.add("tuft", grid(a >> 1, 3, (u, v) => { const x = 0.235 - 0.47 * u; return [x, 0.02 + (crest(x) - 0.05) * v, -0.10]; }, (u, v) => [u, v * 1.5]), I4, W); m.pop();
  // the tipped-up seat, arm rests, standards
  m.add("tuft", grid(4, 3, (u, v) => [-0.225 + 0.45 * u, 0.36 + 0.40 * v, -0.10 - 0.05 * Math.sin(Math.PI * v)], (u, v) => [u, v * 1.4]), I4, "#C8C8C8");
  m.box("iron", [0.2825, 0.31, -0.03], [0.026, 0.62, 0.085], W, { metric: true }); m.box("iron", [0.2825, 0.02, -0.02], [0.05, 0.04, 0.26], W, { metric: true });
  if (hi) m.add("walnut", grid(5, 6, (u, v) => { const b = v * 6.283; return [0.2825 + 0.030 * Math.cos(b), 0.655 + 0.016 * Math.sin(b) + 0.012 * Math.sin(u * 3.1), 0.06 - 0.36 * (1 - u)]; }, (u, v) => [u * 0.4, v * 0.12]), I4, W); else m.box("walnut", [0.2825, 0.655, -0.12], [0.058, 0.03, 0.36], W, { metric: true });
  return m;
};
/** the row ends: a cast-iron side with a scrolled edge, a raised border and a rosette */
const endIron = () => { const m = new Mesher(), s = new THREE.Shape(); s.moveTo(-0.17, 0); s.lineTo(0.19, 0); s.lineTo(0.19, 0.05); s.bezierCurveTo(0.06, 0.09, 0.07, 0.24, 0.13, 0.34); s.bezierCurveTo(0.20, 0.46, 0.14, 0.60, 0.17, 0.74); s.bezierCurveTo(0.19, 0.86, 0.16, 0.95, 0.09, 0.95); s.bezierCurveTo(0.02, 0.95, 0.02, 0.86, 0.06, 0.84); s.bezierCurveTo(0.03, 0.74, 0.0, 0.70, -0.08, 0.69); s.bezierCurveTo(-0.24, 0.69, -0.27, 0.62, -0.22, 0.58); s.bezierCurveTo(-0.12, 0.54, -0.10, 0.42, -0.08, 0.30); s.bezierCurveTo(-0.07, 0.16, -0.10, 0.08, -0.17, 0.05); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.010, bevelSegments: 2, curveSegments: 7 }); m.add("iron", g, Lm([-0.011, 0, 0], [1, 1, 1], [0, -Math.PI / 2, 0]), "#FFFFFF", { metric: true }); for (const q of [-1, 1]) { m.push([q * 0.024, 0, 0], (q * Math.PI) / 2); plaque(m, "rosI", [0, 0.50, 0], 0.22, 0.22, 9); plaque(m, "rosI", [0, 0.23, 0], 0.12, 0.12, 5); m.pop(); } return m; };
const plateTex = () => canvasTex("a50_seatno", 2048, 1024, (c, w, h) => { const X = 8, Y = 8, cw = w / X, ch = h / Y; for (let i = 0; i < 64; i++) { const x = (i % X) * cw, y = Math.floor(i / X) * ch, g = c.createLinearGradient(x, y, x + cw, y + ch); g.addColorStop(0, "#F0CB7E"); g.addColorStop(0.5, "#C4913F"); g.addColorStop(1, "#E8BC68"); c.fillStyle = "#2A1A0C"; c.fillRect(x, y, cw, ch); c.fillStyle = g; c.beginPath(); c.roundRect(x + 6, y + 6, cw - 12, ch - 12, 40); c.fill(); c.strokeStyle = "#5A3A12"; c.lineWidth = 5; c.beginPath(); c.roundRect(x + 17, y + 17, cw - 34, ch - 34, 32); c.stroke(); txt(c, String(i + 1), x + cw / 2, y + ch * 0.72, 82, { w: 800, color: "#2B1705" }); for (const q of [30, cw - 30]) { c.fillStyle = "#7A5420"; c.beginPath(); c.arc(x + q, y + ch / 2, 8, 0, 7); c.fill(); } } });
export const seats = (ROWS) => {
  const G = new THREE.Group(), arm = T("tuft", "arm"), tuft = new THREE.MeshStandardMaterial({ map: T("tuft", "diff"), normalMap: T("tuft", "nor"), aoMap: arm, color: "#B41424", roughness: 0.92, vertexColors: true, side: THREE.DoubleSide }); tuft.normalScale.setScalar(0.65); rake(tuft, "seat", { sheen: [0.95, 0.13, 0.16] });
  const walnut = rake(new THREE.MeshStandardMaterial({ map: tx("smoked_walnut_veneer", "diff", 0.22), normalMap: tx("smoked_walnut_veneer", "nor_gl", 0.22), roughnessMap: tx("smoked_walnut_veneer", "rough", 0.22), color: "#A8653E", roughness: 0.8, vertexColors: true }), "seat", { spec: 0.07 }), iron = rake(new THREE.MeshStandardMaterial({ color: "#1E2026", normalMap: tx("painted_plaster_wall", "nor_gl", 0.3), metalness: 0.30, roughness: 0.86, vertexColors: true }), "seat"), giltP = relief("plain", 0, { lamps: "seat", metal: 0.7, env: 0.4, color: "#C9A878" }), rosI = relief("rosace", 0.022, { lamps: "seat", alpha: true, color: "#A08A62" });
  const M = { tuft, walnut, iron, giltP, rosI }, inst = (mesher, at, ry) => { for (const c of [...mesher.build(M).children]) { const im = new THREE.InstancedMesh(c.geometry, c.material, at.length); at.forEach(([x, y, z], i) => im.setMatrixAt(i, Lm([x, y, z], [1, 1, 1], [0, ry ? 0 : -x * 0.006, 0]))); im.frustumCulled = false; im.userData.noCast = true; G.add(im); } };
  const hiR = (r) => r < 2 || (r > 3 && r < 9), near = ROWS.filter((r) => hiR(r[3])), far = ROWS.filter((r) => !hiR(r[3])); inst(seat(true), near); inst(seat(false), far);
  const ends = []; for (const [x, y, z, r, i] of ROWS) { if (r >= 8) continue; if (!ROWS.some((q) => q[3] === r && q[4] === i + 1)) ends.push([x + 0.305, y, z]); if (!ROWS.some((q) => q[3] === r && q[4] === i - 1)) ends.push([x - 0.2825, y, z]); } inst(endIron(), ends, 1);
  // number plates on the crest rails of the near rows
  const pm = new Mesher(); for (const [x, y, z, r, i] of near) { const k = (i % 36) + 1, c = (k - 1) % 8, l = Math.floor((k - 1) / 8), h = 0.42 + (crest(0) - 0.052) * Math.cos(TILT); pm.quad("plate", [x, y + h, z + 0.06 + 0.055 * Math.cos(TILT) + (crest(0) - 0.05) * Math.sin(TILT)], 0.078, 0.039, "#FFFFFF", [c / 8 + 0.002, 1 - (l + 1) / 8 + 0.003, (c + 1) / 8 - 0.002, 1 - l / 8 - 0.003], { r: [TILT - 0.35, 0, 0] }); }
  const plate = rake(new THREE.MeshStandardMaterial({ map: plateTex(), metalness: 0.3, roughness: 0.6, color: "#BFA37A", vertexColors: true }), "seat"), b = pm.build({ plate }); b.children.forEach((c) => (c.userData.noCast = true)); G.add(b); return G;
};
export { seat as _seat, endIron as _end };
