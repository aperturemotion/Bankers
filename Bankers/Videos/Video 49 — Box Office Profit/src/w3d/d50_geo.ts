// @ts-nocheck
// ★ V49 build 2, builder D — the mason's kit for the castle (metres; y up; UVs in metres so every map keeps its real size on any part).
//   Bag: parts gathered by material, merged into one mesh each; inst(): the same carved piece set many times (one InstancedMesh per piece + material).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const M4 = (p = [0, 0, 0], r = [0, 0, 0], s = 1) => new THREE.Matrix4().compose(V(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r, "YXZ")), Array.isArray(s) ? V(...s) : V(s, s, s));
/** a frame from three axes (columns) and a place */
export const basis = (x, y, z, p, s = 1) => new THREE.Matrix4().makeBasis(x.clone().multiplyScalar(s), y.clone().multiplyScalar(s), z.clone().multiplyScalar(s)).setPosition(p.x, p.y, p.z);
const fin = (g, tint = 1) => {   // indexed, only position / normal / uv / aT (tint)
  const n = g.attributes.position.count; if (!g.index) { const ix = new Uint32Array(n); for (let i = 0; i < n; i++) ix[i] = i; g.setIndex(new THREE.BufferAttribute(ix, 1)); }
  else if (!(g.index.array instanceof Uint32Array)) g.setIndex(new THREE.BufferAttribute(new Uint32Array(g.index.array), 1));
  for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "aT"].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.aT) g.setAttribute("aT", new THREE.BufferAttribute(new Float32Array(n).fill(tint), 1)); g.morphAttributes = {}; g.clearGroups(); return g;
};
export class Bag {
  constructor() { this.parts = {}; this.ins = {}; this.tri = 0; }
  add(mat, g, m = null, tint = 1) { if (Array.isArray(g)) { g.forEach((q) => this.add(mat, q, m, tint)); return this; } g = fin(g.clone(), tint); if (m) { g.applyMatrix4(m); if (m.determinant() < 0) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } } } (this.parts[mat] ??= []).push(g); this.tri += g.index.count / 3; return this; }
  inst(mat, key, g, m) { const q = (this.ins[mat + "|" + key] ??= { mat, g: null, m: [] }); if (!q.g) q.g = fin(typeof g === "function" ? g() : g); q.m.push(m); this.tri += q.g.index.count / 3; return this; }
  done() { const out = { merged: Object.entries(this.parts).map(([mat, l]) => ({ mat, g: mergeGeometries(l) })), inst: Object.values(this.ins), tri: this.tri }; this.parts = {}; return out; }
}
const G = (pos, nor, uv, idx) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; };
export const box = (w, h, d) => { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, sp = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const j = f * 4 + i; uv.setXY(j, uv.getX(j) * sp[f][0], uv.getY(j) * sp[f][1]); } return g; };
/** a box with its long edges cut (dressed stone) */
export const cbox = (w, h, d, c = 0.03) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + c, -d / 2); s.lineTo(w / 2 - c, -d / 2); s.lineTo(w / 2, -d / 2 + c); s.lineTo(w / 2, d / 2 - c); s.lineTo(w / 2 - c, d / 2); s.lineTo(-w / 2 + c, d / 2); s.lineTo(-w / 2, d / 2 - c); s.lineTo(-w / 2, -d / 2 + c); const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * c, bevelEnabled: true, bevelSize: c, bevelThickness: c, bevelOffset: -c, bevelSegments: 1, steps: 1 }); g.rotateX(-Math.PI / 2); g.translate(0, -h / 2 + c, 0); return boxUV(g); };
/** UVs in metres by the main axis of each face's normal (for extrusions) */
export const boxUV = (g) => { const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); if (ay > ax && ay > az) { uv[i * 2] = p.getX(i); uv[i * 2 + 1] = -p.getZ(i); } else if (ax > az) { uv[i * 2] = -p.getZ(i); uv[i * 2 + 1] = p.getY(i); } else { uv[i * 2] = p.getX(i); uv[i * 2 + 1] = p.getY(i); } } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g; };
export const ngon = (n, r, a0 = 0, cx = 0, cz = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + (i / n) * Math.PI * 2; return [cx + Math.sin(a) * r, cz + Math.cos(a) * r]; });   // counter-clockwise seen from above, starts at +z
export const rect = (x0, x1, z0, z1) => [[x0, z1], [x1, z1], [x1, z0], [x0, z0]];   // front edge (z1) first
/** a moulding swept round a plan (mitred corners): prof = [[out, y] …] from the bottom up; smooth = a round plan */
export const ring = (prof, poly, { smooth = false, closed = true, u0 = 0 } = {}) => {
  const n = poly.length, N = closed ? n : n - 1, E = [], pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i < N; i++) { const a = poly[i], b = poly[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); E.push({ d: [(b[0] - a[0]) / L, (b[1] - a[1]) / L], L }); }
  const out = (e) => [-e.d[1], e.d[0]], mit = poly.map((_, i) => { const e0 = closed ? E[(i - 1 + N) % N] : E[Math.max(0, i - 1)], e1 = closed ? E[i % N] : E[Math.min(N - 1, i)], a = out(e0), b = out(e1), s = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...s) || 1, k = [s[0] / l, s[1] / l], c = k[0] * a[0] + k[1] * a[1]; return { k, c: 1 / Math.max(0.3, c) }; });
  let S = u0, w = 0; const vl = [0]; for (let j = 1; j < prof.length; j++) vl.push(vl[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]));
  for (let i = 0; i < N; i++) { const i1 = (i + 1) % n, o = out(E[i]);
    for (let j = 0; j + 1 < prof.length; j++) { const p0 = prof[j], p1 = prof[j + 1], dy = p1[1] - p0[1], dO = p1[0] - p0[0], l = Math.hypot(dy, dO); if (l < 1e-6) continue; const ny = -dO / l, no = dy / l, b = pos.length / 3;
      for (const [q, m, u] of [[poly[i], mit[i], S], [poly[i1], mit[i1], S + E[i].L]]) for (const [pp, vv] of [[p0, vl[j]], [p1, vl[j + 1]]]) { pos.push(q[0] + m.k[0] * m.c * pp[0], pp[1], q[1] + m.k[1] * m.c * pp[0]); const d = smooth ? m.k : o; nor.push(d[0] * no, ny, d[1] * no); uv.push(u, vv); }
      idx.push(b, b + 2, b + 1, b + 2, b + 3, b + 1); }
    S += E[i].L; }
  return G(pos, nor, uv, idx);
};
/** a flat cap over a plan (y up) */
export const cap = (poly, y) => { const s = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z))); const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g; };
export const lathe = (pts, seg = 32, a0 = 0, al = Math.PI * 2) => { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg, a0, al), uv = g.attributes.uv, R = Math.max(...pts.map((p) => p[0])); let L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * R * al, L[i % pts.length]); return g; };
/** a round or many-sided roof laid in stepped courses of slate: sides n (0 = round), radius r at y0, height h; flare = the bell-cast at the eaves */
export const spire = (r, h, { n = 0, row = 0.42, flare = 0.18, a0 = 0, tip = 0.03, lip = 0.035 } = {}) => {
  const N = Math.max(6, Math.round(h / row)), prof = [], R = (t) => (r - tip) * (1 - t) + tip + r * flare * Math.pow(1 - t, 7);
  for (let i = 0; i < N; i++) { const t0 = i / N, t1 = (i + 1) / N; prof.push([R(t0) + lip * (1 - t0 * 0.7), h * t0], [R(t1) + lip * 0.05, h * t1]); }
  const sides = n || 40, base = ngon(sides, 1, a0), pos = [], nor = [], uv = [], idx = [], apo = Math.cos(Math.PI / sides);
  let vv = 0; for (let j = 0; j + 1 < prof.length; j++) { const p0 = prof[j], p1 = prof[j + 1], l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); if (l < 1e-6) continue; const no = (p1[1] - p0[1]) / l, ny = -(p1[0] - p0[0]) / l, course = j % 2 === 0;
    for (let i = 0; i < sides; i++) { const a = base[i], b = base[(i + 1) % sides], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ml = Math.hypot(...m), B = pos.length / 3, k = i / sides;
      for (const [q, e] of [[a, 0], [b, 1]]) for (const [pp, s] of [[p0, 0], [p1, 1]]) { pos.push(q[0] * pp[0], pp[1], q[1] * pp[0]); const d = n ? [m[0] / ml, m[1] / ml] : q; nor.push(d[0] * no, ny, d[1] * no); uv.push((k + e / sides) * 2 * Math.PI * r + (j >> 1) * 0.37, vv + s * l); }
      idx.push(B, B + 2, B + 1, B + 2, B + 3, B + 1); }
    if (course) vv += l; }
  return G(pos, nor, uv, idx);
};
export const spireR = (r, h, y, { flare = 0.18, tip = 0.03 } = {}) => { const t = y / h; return (r - tip) * (1 - t) + tip + r * flare * Math.pow(1 - t, 7); };
// ── pointed arches ────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** the outline of a pointed opening: half-width a, springing at hs, arc radius R (≥ a); from the left foot up over the point to the right foot */
export const arch = (a, hs, R, seg = 14, foot = 0) => { const c = R - a, th = Math.acos(c / R), p = [[-a, foot]]; for (let i = 0; i <= seg; i++) { const t = (i / seg) * th; p.push([c - Math.cos(t) * R, hs + Math.sin(t) * R]); } for (let i = seg - 1; i >= 0; i--) { const t = (i / seg) * th; p.push([-c + Math.cos(t) * R, hs + Math.sin(t) * R]); } p.push([a, foot]); return p; };
export const apex = (a, hs, R) => hs + Math.sqrt(R * R - (R - a) * (R - a));
/** a moulding along a line in the xy plane: prof = [[out from the opening, z] …]; pts left to right over the arch, so "out" is away from the opening */
export const along = (prof, pts, closed = false) => {
  const n = pts.length, pos = [], nor = [], uv = [], idx = [], N = closed ? n : n - 1, T = []; for (let i = 0; i < N; i++) { const a = pts[i], b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; T.push([(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]); }
  const o = (t) => [-t[1], t[0]], mit = pts.map((_, i) => { const t0 = closed ? T[(i - 1 + N) % N] : T[Math.max(0, i - 1)], t1 = closed ? T[i % N] : T[Math.min(N - 1, i)], a = o(t0), b = o(t1), s = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...s) || 1, k = [s[0] / l, s[1] / l]; return { k, c: Math.min(2.2, 1 / Math.max(0.2, k[0] * a[0] + k[1] * a[1])), soft: a[0] * b[0] + a[1] * b[1] > 0.9 }; });
  let S = 0; const vl = [0]; for (let j = 1; j < prof.length; j++) vl.push(vl[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]));
  const pn = prof.map((_, j) => { const f = (q) => { if (q < 0 || q + 1 >= prof.length) return null; const d = [prof[q + 1][0] - prof[q][0], prof[q + 1][1] - prof[q][1]], l = Math.hypot(...d) || 1; return [-d[1] / l, d[0] / l]; }; return [f(j - 1), f(j)]; });
  for (let i = 0; i < N; i++) { const i1 = (i + 1) % n, e = o(T[i]);
    for (let j = 0; j + 1 < prof.length; j++) { const B = pos.length / 3, f = pn[j][1], sm = (q) => { const a = pn[q][0], b = pn[q][1]; if (!a || !b || a[0] * b[0] + a[1] * b[1] < 0.72) return f; const s = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...s); return [s[0] / l, s[1] / l]; };
      for (const [q, m, u] of [[pts[i], mit[i], S], [pts[i1], mit[i1], S + T[i][2]]]) for (const jj of [j, j + 1]) { const pp = prof[jj], nn = sm(jj), k = m.soft ? m.k : e; pos.push(q[0] + m.k[0] * m.c * pp[0], q[1] + m.k[1] * m.c * pp[0], pp[1]); nor.push(k[0] * nn[0], k[1] * nn[0], nn[1]); uv.push(u, vl[jj]); }
      idx.push(B, B + 2, B + 1, B + 2, B + 3, B + 1); }
    S += T[i][2]; }
  return G(pos, nor, uv, idx);
};
/** a round roll moulding (three-quarter bead) for `along`: at out o, height z, radius r */
export const roll = (o, z, r, seg = 8, a0 = -0.25, a1 = 1.25) => Array.from({ length: seg + 1 }, (_, i) => { const t = Math.PI * (a0 + ((a1 - a0) * i) / seg); return [o - Math.cos(t) * r, z + Math.sin(t) * r]; });
const toShape = (pts, S = THREE.Shape) => { const s = new S(); pts.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); s.closePath(); return s; };
export const shape = (pts) => toShape(pts); export const hole = (pts) => toShape(pts, THREE.Path);
export const circle = (cx, cy, r, n = 20, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + (i / n) * 2 * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
/** a foil opening (trefoil, quatrefoil, cinquefoil …): n lobes of radius r set at distance d */
export const foil = (cx, cy, n, d, r, a0 = Math.PI / 2, seg = 7) => { const p = [], b = Math.PI / n, t = d * Math.cos(b) + Math.sqrt(Math.max(0, r * r - (d * Math.sin(b)) ** 2)), w = Math.atan2(t * Math.sin(b), t * Math.cos(b) - d); for (let i = 0; i < n; i++) { const a = a0 + (i / n) * 2 * Math.PI, X = cx + Math.cos(a) * d, Y = cy + Math.sin(a) * d; for (let j = 0; j < seg; j++) { const q = a - w + (2 * w * j) / seg; p.push([X + Math.cos(q) * r, Y + Math.sin(q) * r]); } } return p; };
/** pierced stone: a plate with openings, thickness th, its front at z = 0, chamfered c */
export const plate = (outline, holes, th, c = 0.02) => { const s = toShape(outline); holes.forEach((h) => s.holes.push(hole(h))); const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, th - 2 * c), bevelEnabled: c > 0, bevelSize: c, bevelThickness: c, bevelOffset: -c, bevelSegments: 1, steps: 1, curveSegments: 6 }); g.translate(0, 0, -th + c); return boxUV(g); };
const scale2 = (pts, k, cx = 0, cy = 0) => pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]);
/** a traceried window, foot at y = 0, front of the tracery at z = 0: { stone: [geometries], glass: geometry, w, top }. lights = 1, 2, 3 or 4 */
export const windowG = (a, hs, { R = a * 1.35, lights = 2, sill = true, surround = 0.16, proud = 0.10, deep = 0.18, back = 0.02, hood = true } = {}) => {
  const L = arch(a, hs, R, 12), top = apex(a, hs, R), st = [], b = 0.055 + a * 0.03, holes = [], inner = arch(a - b * 0.6, hs, R - b * 0.6, 12, b * 0.7);
  if (lights === 1) holes.push(inner.map((p) => p));
  else { const n = lights, W = (2 * (a - b * 0.6) - (n - 1) * b) / n, lh = hs - (n > 2 ? 0.05 : 0.0) * a; let r0 = W / 2;
    for (let i = 0; i < n; i++) { const cx = -(a - b * 0.6) + W / 2 + i * (W + b); const y1 = n >= 3 && (i === 1 || (n === 4 && i === 2)) ? lh + a * 0.10 : lh; holes.push(arch(r0, y1 - r0 * 0.2, r0 * 1.35, 7, b * 0.7).map(([x, y]) => [x + cx, y])); }
    const y0 = lh + (n === 2 ? 0.55 * r0 : 1.1 * r0 + a * 0.10) + b, hh = top - y0, r = Math.min(a * 0.42, hh * 0.37), cy = y0 + r * 0.98; holes.push(foil(0, cy, n > 2 ? 6 : 4, r * 0.52, r * 0.44)); if (n > 2) for (const s of [-1, 1]) { const q = r * 0.42; holes.push(foil(s * (r + q * 1.35), y0 + q * 0.75, 3, q * 0.5, q * 0.46)); } }
  st.push(plate(L, holes, 0.12, 0.022)); st.push(along([[0, -deep], [0, proud * 0.35], [surround * 0.35, proud], [surround * 0.75, proud], [surround, proud * 0.6], [surround, -back]], L));
  if (hood) { const H = arch(a + surround, hs, R + surround, 12, hs - 0.12); st.push(along([[0, -back], [0.02, proud + 0.10], [0.07, proud + 0.13], [0.13, proud + 0.06], [0.14, -back]], H)); }
  if (sill) { const s = box(2 * (a + surround) + 0.16, 0.10, 0.34); s.translate(0, -0.05, 0.08); st.push(s); const s2 = box(2 * (a + surround), 0.09, 0.22); s2.translate(0, -0.14, 0.04); st.push(s2); }
  const gl = new THREE.ShapeGeometry(toShape(arch(a, hs, R, 10))); gl.translate(0, 0, -0.075); return { stone: st, glass: gl, w: 2 * (a + surround), top: top + surround, out: arch(a + surround * 0.5, hs, R + surround * 0.5, 10, -0.04) };
};
// ── carved pieces ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const surf = (nu, nv, fn, twoSided = false) => { const pos = [], uv = [], idx = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = fn(i / nu, j / nv); pos.push(...p); uv.push((j / nv) * 0.4, (i / nu) * 0.6); } const w = nv + 1; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * w + j; idx.push(a, a + 1, a + w, a + w, a + 1, a + w + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
/** an acanthus leaf, 1 high, standing on y = 0 against a wall behind it (z = 0), its ribs raised, its lobed edge cut in, its head curling out (+z) */
export const acanthus = (nu = 16, nv = 12, curl = 1) => surf(nu, nv, (u, v) => { const s = v * 2 - 1, lob = 1 - 0.30 * Math.pow(Math.abs(Math.sin(u * Math.PI * 4.0)), 0.7) * Math.min(1, u * 5), w = 0.44 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.80 + 0.17)), 0.65) * lob + 0.02, x = s * w, rib = 0.05 * Math.cos(s * Math.PI * 3.0) * (1 - Math.abs(s)) + 0.035 * Math.max(0, 1 - Math.abs(s) * 7); const c = Math.max(0, (u - 0.62) / 0.38) * curl, th = c * 2.6, r = 0.15; const y = u < 0.62 ? u : 0.62 + (Math.sin(Math.min(th, Math.PI)) * r * 1.55) * 1 + 0.0, z = 0.05 + 0.16 * u * u + (c > 0 ? r * (1 - Math.cos(th)) * 1.15 : 0) + rib - 0.10 * s * s * (0.4 + u); return [x, c > 0 && th > Math.PI / 2 ? 0.62 + Math.sin(th) * r * 1.55 : y, z]; });
/** a crocket: a short stem with a leaf bud curling up; grows along +z out of the ridge, y = up the ridge */
export const crocket = () => mergeGeometries([surf(8, 6, (u, v) => { const a = v * Math.PI * 2, t = u * 2.1, r = 0.075 * (1 + 1.5 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.02)), 2) * (0.75 + 0.25 * Math.cos(a * 3))) * (1 - 0.72 * Math.max(0, u - 0.7) / 0.3), cy = Math.sin(t) * 0.17 + u * 0.05, cz = 0.33 * (1 - Math.cos(t * 0.72)) * 1.1 + u * 0.08; return [Math.cos(a) * r * 1.35, cy + Math.sin(a) * r * Math.cos(t * 0.6), cz - Math.sin(a) * r * Math.sin(t * 0.6)]; })]);
/** a rose of six petals in relief, radius 1, facing +z */
export const rosette = (petals = 6) => surf(9, 36, (u, v) => { const a = v * Math.PI * 2, c = Math.abs(Math.cos((a * petals) / 2)), r = u * (0.80 + 0.20 * Math.pow(c, 0.6)), inn = Math.exp(-Math.pow(u / 0.22, 2)) * 0.26, p1 = Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.18) / 0.80))) * (0.13 + 0.20 * Math.pow(c, 0.55)); return [-Math.cos(a) * r, Math.sin(a) * r, 0.02 + inn + p1]; });
/** a gilded finial: stem, collar, ball, spike. h high, on y = 0 */
export const finial = (h = 2) => lathe([[0.10, 0], [0.13, 0.03], [0.07, 0.10], [0.05, 0.20], [0.05, 0.28], [0.12, 0.31], [0.05, 0.34], [0.10, 0.38], [0.145, 0.44], [0.145, 0.48], [0.10, 0.54], [0.04, 0.58], [0.06, 0.61], [0.028, 0.65], [0.018, 0.80], [0.004, 1.0]].map(([r, y]) => [r * h * 0.5, y * h]), 14);
/** a stone poppy-head: four leaves round a stem, 1 high */
export const poppy = () => { const l = []; const a = acanthus(8, 6); for (let k = 0; k < 4; k++) { const g = a.clone(); g.scale(0.7, 0.62, 0.8); g.translate(0, 0.30, 0.04); g.rotateY((k * Math.PI) / 2); l.push(g); const g2 = a.clone(); g2.scale(0.42, 0.40, 0.5); g2.translate(0, 0.62, 0.02); g2.rotateY((k * Math.PI) / 2 + Math.PI / 4); l.push(g2); } const s = lathe([[0.09, 0], [0.09, 0.3], [0.15, 0.33], [0.07, 0.38], [0.06, 0.95], [0.10, 0.98], [0.10, 1.04], [0.02, 1.12]], 8); s.deleteAttribute("aT"); l.push(s); return mergeGeometries(l.map((g) => (g.index ? g : g))); };
/** a column with a moulded base, shaft and a capital of two rows of leaves; radius r, height h */
export const column = (r, h, { leaves = 8, flute = 0 } = {}) => { const st = [], cy = h - r * 3.4; st.push(lathe([[r * 1.75, 0], [r * 1.75, r * 0.35], [r * 1.5, r * 0.4], [r * 1.62, r * 0.6], [r * 1.5, r * 0.85], [r * 1.18, r * 0.95], [r * 1.18, r * 1.1], [r * 1.35, r * 1.2], [r * 1.2, r * 1.45], [r, r * 1.55], [r, cy], [r * 1.22, cy + r * 0.08], [r * 1.22, cy + r * 0.24], [r * 1.02, cy + r * 0.32], [r * 1.05, h - r * 1.4], [r * 1.55, h - r * 0.5]], 16)); const ab = box(r * 3.7, r * 0.5, r * 3.7); ab.translate(0, h - r * 0.25, 0); st.push(ab);
  const a = acanthus(9, 6); for (let k = 0; k < leaves; k++) { const g = a.clone(); g.scale(r * 1.35, r * 1.9, r * 1.5); g.translate(0, cy + r * 0.3, r * 0.93); g.rotateY((k / leaves) * 2 * Math.PI); st.push(g); const g2 = a.clone(); g2.scale(r * 1.3, r * 1.75, r * 1.7); g2.translate(0, cy + r * 1.2, r * 1.02); g2.rotateY(((k + 0.5) / leaves) * 2 * Math.PI); st.push(g2); } return st; };
/** a small square pinnacle: shaft with gablets, a crocketed spirelet and a poppy-head; s = its width, h = its height, foot at y = 0 */
export const pinnacle = (bag, mat, m, s, h) => { const hb = h * 0.42, P = rect(-s / 2, s / 2, -s / 2, s / 2); const put = (g, mm = null) => bag.add(mat, g, mm ? m.clone().multiply(mm) : m);
  put(ring([[0.10 * s, 0], [0.10 * s, 0.10 * s], [0, 0.2 * s], [0, hb], [0.12 * s, hb + 0.06 * s], [0.12 * s, hb + 0.15 * s], [0, hb + 0.22 * s]], P)); for (let k = 0; k < 4; k++) { const r = M4([0, 0, 0], [0, (k * Math.PI) / 2, 0]); put(plate([[-0.62 * s, hb - 0.1 * s], [0.62 * s, hb - 0.1 * s], [0, hb + 1.15 * s]], [foil(0, hb + 0.26 * s, 3, 0.12 * s, 0.12 * s)], 0.16 * s, 0.02 * s), r.clone().multiply(M4([0, 0, 0.60 * s]))); put(along([[0, 0.0], [0.03 * s, 0.05 * s], [0.09 * s, 0.05 * s], [0.12 * s, 0]], arch(0.28 * s, hb * 0.62, 0.40 * s, 5, 0.3 * s)), r.clone().multiply(M4([0, 0, 0.5 * s]))); }
  const ht = h - hb - 0.55 * s; put(spire(0.62 * s, ht, { n: 4, a0: Math.PI / 4, row: ht, flare: 0, lip: 0 }), M4([0, hb + 0.2 * s, 0])); const n = Math.max(3, Math.round(ht / (0.55 * s)));
  for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, R = 0.62 * s * (1 - t); bag.inst(mat, "crk", crocket, m.clone().multiply(M4([0, hb + 0.2 * s + ht * t, 0], [0, Math.PI / 4 + (k * Math.PI) / 2, 0])).multiply(M4([0, 0, R * 0.92], [0, 0, 0], s * 0.72 * (1 - t * 0.4)))); }
  bag.inst(mat, "pop", poppy, m.clone().multiply(M4([0, hb + ht + 0.02 * s, 0], [0, 0, 0], s * 0.85))); };
