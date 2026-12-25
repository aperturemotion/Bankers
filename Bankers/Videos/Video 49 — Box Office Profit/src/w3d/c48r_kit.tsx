// @ts-nocheck
// ★ V48 revision 1, builder C — helpers for the shop window and the kitchen (new things only; everything else comes from c48_kit).
//   taper()   a curved strand whose thickness follows a function: hair, beard and moustache locks, plume barbs, wire, folded cloth hems
//   latheS()  a turned profile, smoothed through its points: what a wood turner or a potter makes
//   paintW()  enamel paint over turned wood: the grain and the brush marks stay in the gloss
import * as THREE from "three";
import { TN, PH, boxUV, lathe, rnd, mat4 } from "./c48_kit";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const one = new Map(); export const memo = (k, fn) => { if (!one.has(k)) one.set(k, fn()); return one.get(k); };
export const sph = (r, a = 28, b = 18) => memo(`s${r}|${a}|${b}`, () => new THREE.SphereGeometry(r, a, b));
/** a tapered tube through pts; rf(t) = its radius at t 0…1; flat < 1 presses it into a ribbon-like leaf */
export const taper = (pts, rf, seg = 10, rad = 6) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), F = c.computeFrenetFrames(seg, false), P = [], U = [], I = [], L = c.getLength(), q = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, q); const r = rf(i / seg); for (let j = 0; j <= rad; j++) { const a = (j / rad) * 6.283185, x = Math.cos(a) * r, y = Math.sin(a) * r, N = F.normals[i], B = F.binormals[i]; P.push(q.x + N.x * x + B.x * y, q.y + N.y * x + B.y * y, q.z + N.z * x + B.z * y); U.push((i / seg) * L, (j / rad) * 6.283 * r); if (i < seg && j < rad) { const k = i * (rad + 1) + j; I.push(k, k + rad + 1, k + 1, k + 1, k + rad + 1, k + rad + 2); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I.map((_, k) => I[k - (k % 3) + [0, 2, 1][k % 3]])); g.computeVertexNormals(); return g;
};
export const lockR = (r) => (t) => r * (0.55 + 0.45 * Math.min(1, t * 5)) * Math.pow(Math.max(0, 1 - Math.pow(t, 2.4)), 0.7) + 0.00012;
/** the smoothed profile itself (so other parts can sit exactly on it) and its radius at a height */
export const smooth = (pts, n = 72) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal").getPoints(n).map((v) => [Math.max(0, v.x), v.y]);
export const latheS = (pts, n = 72, seg = 56) => lathe(smooth(pts, n), seg);
export const rAt = (prof, y) => { for (let i = 1; i < prof.length; i++) { const [r0, y0] = prof[i - 1], [r1, y1] = prof[i]; if ((y0 <= y && y <= y1) || (y1 <= y && y <= y0)) return r0 + (r1 - r0) * (Math.abs(y1 - y0) < 1e-6 ? 0 : (y - y0) / (y1 - y0)); } return prof[prof.length - 1][0]; };
/** enamel over turned wood */
export const paintW = (c, o = {}) => TN("white_oak_veneer", 0.16, c, { rough: 0.5, ns: 0.16, env: 1, ...o, phys: { clearcoat: 0.75, clearcoatRoughness: 0.2, ...(o.phys || {}) } });
export const gloss = (c, o = {}) => PH(c, { roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.2, ...o });
export const goldP = () => TN("Metal009", 0.12, "#DDB060", { metal: 1, rough: 0.5, ns: 0.1, env: 1.7 });
/** a box with six printable faces (u, v 0…1 on each) and softly rounded edges; material order: right, left, top, bottom, front, back */
export const printBox = (w, h, d, r = 0.002) => memo(`pb${w}|${h}|${d}|${r}`, () => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)));
export { boxUV, rnd, mat4 };
