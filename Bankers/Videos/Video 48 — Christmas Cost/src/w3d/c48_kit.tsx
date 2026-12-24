// @ts-nocheck
// ★ V48 builder C — shared helpers for THE SHOP WINDOW (shop), THE DINNER TABLE (dinner) and THE WEIGHTED BASKET (envelopes).
//   The texture loader and metre-UV helpers are copied from req_kit.tsx (V47 R) with the keys renamed; new here:
//   sdfGeo()   an organic solid from a signed-distance function (surface nets, box-projected metre UVs): bears, bread, a velvet bust
//   Garland    evergreen garland: thousands of instanced needles along a curve, with fairy lights, berries and baubles
//   Gift       a wrapped present: patterned paper, ribbon round it, a tied bow
//   Bauble, Bow, Candle, wicker() (a really woven basket wall), Fur (alpha-tested fur shells)
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree, useFrame } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
export const FIG = BODY;
export { mergeGeometries, rnd };

// ── PBR maps (loaded once, the frame held until they are in, one redraw per batch) ──────────────────────────────────────────
const loader = new THREE.TextureLoader();
let redraw = null;
export const C48Redraw = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const SHORT = new Set(["herringbone_parquet", "white_oak_veneer", "white_plaster_02", "marble016", "marble014", "marble020", "marble023", "plank_flooring_02"]);
const file = (n, k) => SHORT.has(n) ? `tex/${n}/${k === "nor_gl" ? "nor" : k}.jpg` : `tex/${n}/${n}_${k}_1k.jpg`;
const base = {}; let pending = 0; const held = [];
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
const load = (name, kind) => {
  const k = name + "/" + kind; if (base[k]) return base[k];
  const h = delayRender("c48 pbr " + k, { timeoutInMilliseconds: 230000 }); held.push(h); pending++;
  const rec = { t: null, ok: false, clones: [] };
  rec.t = loader.load(staticFile(file(name, kind)), () => { rec.ok = true; rec.t.needsUpdate = true; rec.clones.forEach((c) => { c.needsUpdate = true; }); rec.clones.length = 0; settle(); }, undefined, () => { console.error("c48 pbr FAIL " + k); settle(); });
  rec.t.wrapS = rec.t.wrapT = THREE.RepeatWrapping; rec.t.anisotropy = 8; if (kind === "diff") rec.t.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = rec);
};
const rep = (rec, r, rot = 0) => { const c = rec.t.clone(); c.repeat.set(r, r); c.rotation = rot; if (rec.ok) c.needsUpdate = true; else rec.clones.push(c); return c; };
const cache = new Map();
/** T(name, tile m, { color, rough, metal, ns, env, rot, phys, extra }) → textured material for metre-UV geometry (cached) */
export const T = (name, tile = 1, o = {}) => {
  const k = "T" + name + tile + JSON.stringify(o); if (cache.has(k)) return cache.get(k);
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({ ...(o.plain ? {} : { map: rep(load(name, "diff"), 1 / tile, o.rot || 0) }), normalMap: rep(load(name, "nor_gl"), 1 / tile, o.rot || 0), roughnessMap: rep(load(name, "rough"), 1 / tile, o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6, ...(o.phys || {}), ...(o.extra || {}) });
  m.normalScale.set(o.ns ?? 1, o.ns ?? 1); cache.set(k, m); return m;
};
/** a colour with a borrowed normal + roughness map (painted wood, dyed cloth, brushed metal) */
export const TN = (name, tile, color, o = {}) => T(name, tile, { ...o, color, plain: true });
/** a canvas print with a borrowed normal/roughness map (wrapping paper, printed card) */
export const TP = (tex, name, tile, o = {}) => { const m = T(name, tile, { ...o, plain: true, pk: tex.uuid }); if (!m.map) { m.map = tex; m.needsUpdate = true; } return m; };
export const S = (color, rough = 0.6, metal = 0, extra = {}) => { const k = "S" + color + rough + "|" + metal + JSON.stringify(extra); if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra })); return cache.get(k); };
export const PH = (color, extra = {}) => { const k = "P" + color + JSON.stringify(extra); if (!cache.has(k)) cache.set(k, new THREE.MeshPhysicalMaterial({ color, ...extra })); return cache.get(k); };
export const GL = (color, k = 1) => { const q = "G" + color + k; if (!cache.has(q)) cache.set(q, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), toneMapped: true })); return cache.get(q); };
export const BRASS = () => TN("Metal009", 0.25, "#C9A05A", { metal: 1, rough: 0.42, ns: 0.15, env: 1.5 });
export const STEEL = () => TN("Metal009", 0.25, "#D4D9E0", { metal: 1, rough: 0.4, ns: 0.15, env: 1.5 });

// ── geometry with metre UVs ────────────────────────────────────────────────────────────────────────────────────────────────
/** re-UV a geometry by box projection in metres (faces split by dominant normal axis) */
export const boxUV = (g0, sx = 1) => {
  const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, uv = new Float32Array(p.count * 2);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    const n = b.clone().sub(a).cross(c.clone().sub(a)), x = Math.abs(n.x), y = Math.abs(n.y), z = Math.abs(n.z);
    [a, b, c].forEach((v, j) => { const q = (i + j) * 2; if (x > y && x > z) { uv[q] = v.z; uv[q + 1] = v.y; } else if (y > z) { uv[q] = v.x; uv[q + 1] = v.z; } else { uv[q] = v.x; uv[q + 1] = v.y; } });
  }
  if (sx !== 1) for (let i = 0; i < uv.length; i++) uv[i] *= sx;
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g;
};
const gc = new Map(); const memo = (k, fn) => { if (!gc.has(k)) gc.set(k, fn()); return gc.get(k); };
/** a bevelled box w × h × d centred at the origin, metre UVs */
export const rb = (w, h, d, r = 0.004, seg = 2) => memo(`rb${w}|${h}|${d}|${r}|${seg}`, () => boxUV(new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.05, h / 2.05, d / 2.05))));
/** merged world boxes [cx, cy, cz, w, h, d] with world-metre UVs */
export const boxes = (list, r = 0) => { const g = mergeGeometries(list.map(([cx, cy, cz, w, h, d]) => { const b = r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.05, h / 2.05, d / 2.05)).toNonIndexed() : new THREE.BoxGeometry(w, h, d).toNonIndexed(); b.translate(cx, cy, cz); b.deleteAttribute("uv"); return b; })); return boxUV(g); };
export const cyl = (r0, r1, h, seg = 40) => memo(`cy${r0}|${r1}|${h}|${seg}`, () => { const g = new THREE.CylinderGeometry(r0, r1, h, seg); const uv = g.attributes.uv, C = 6.283 * Math.max(r0, r1); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * C, uv.getY(i) * h); return g; });
/** a lathe from [r, y] points with metre UVs */
export const lathe = (pts, seg = 64) => { const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(Math.max(x, 0.00001), y)), seg); const uv = g.attributes.uv; let L = 0, R = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); for (const p of pts) R = Math.max(R, p[0]); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6.283 * R, uv.getY(i) * L); return g; };
export const tube = (pts, r, seg = 40, rad = 8, closed = false) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed); const g = new THREE.TubeGeometry(c, seg, r, rad, closed); const L = c.getLength(), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L, uv.getY(i) * 6.283 * r); return g; };
export const at = (g, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => { const q = g.clone(); q.applyMatrix4(mat4(p, r, s)); return q; };
export const mat4 = (p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s));
export const merge = (l) => { const some = l.some((g) => !g.index); const q = l.map((g) => { const h = some && g.index ? g.toNonIndexed() : g; const o = new THREE.BufferGeometry(); for (const k of ["position", "normal", "uv"]) o.setAttribute(k, h.attributes[k]); if (h.index) o.setIndex(h.index); return o; }); return mergeGeometries(q); };
export const M = ({ g, m, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], ns = false, ...rest }) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} userData={ns ? { noShadow: true } : undefined} {...rest} />;
/** a static InstancedMesh from a list of matrices (and optional colours) */
export const Inst = ({ g, m, list, colors, ns = false }) => {
  const o = useMemo(() => { const im = new THREE.InstancedMesh(g, m, list.length); list.forEach((x, i) => im.setMatrixAt(i, x)); if (colors) colors.forEach((c, i) => im.setColorAt(i, new THREE.Color(c))); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; if (ns) im.userData.noShadow = true; return im; }, [g, m, list]);
  return <primitive object={o} />;
};

// ── signed-distance solids → surface nets ────────────────────────────────────────────────────────────────────────────────
export const sd = {
  ell: (p, c, r) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k0 = Math.hypot(x, y, z), k1 = Math.hypot(x / r[0], y / r[1], z / r[2]); return k0 < 1e-6 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1; },
  cap: (p, a, b, ra, rb2 = ra) => { const ba = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], pa = [p[0] - a[0], p[1] - a[1], p[2] - a[2]]; const h = Math.min(1, Math.max(0, (pa[0] * ba[0] + pa[1] * ba[1] + pa[2] * ba[2]) / (ba[0] ** 2 + ba[1] ** 2 + ba[2] ** 2))); return Math.hypot(pa[0] - ba[0] * h, pa[1] - ba[1] * h, pa[2] - ba[2] * h) - (ra + (rb2 - ra) * h); },
  smin: (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; },
};
export const sdfGeo = (fn, lo, hi, step) => {
  const n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / step) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[id(i, j, k)] = fn([lo[0] + i * step, lo[1] + j * step, lo[2] + k * step]);
  const vi = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  const E = []; for (let a = 0; a < 8; a++) for (const d of [1, 2, 4]) if (!(a & d)) E.push([a, a | d]);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let c = 0, x = 0, y = 0, z = 0; const v = []; for (let a = 0; a < 8; a++) v.push(V[id(i + (a & 1), j + ((a >> 1) & 1), k + ((a >> 2) & 1))]);
    for (const [a, b] of E) if (v[a] < 0 !== v[b] < 0) { const t = v[a] / (v[a] - v[b]); x += (a & 1) + t * ((b & 1) - (a & 1)); y += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1)); z += ((a >> 2) & 1) + t * (((b >> 2) & 1) - ((a >> 2) & 1)); c++; }
    if (c) { vi[id(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / c) * step, lo[1] + (j + y / c) * step, lo[2] + (k + z / c) * step); }
  }
  const q = (a, b, c, d, f) => { if (f) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = V[id(i, j, k)] < 0;
    if (s !== V[id(i + 1, j, k)] < 0) q(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], s);
    if (s !== V[id(i, j + 1, k)] < 0) q(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], s);
    if (s !== V[id(i, j, k + 1)] < 0) q(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], s);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return boxUV(g);
};

// ── print helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const say = (c, s, x, y, px, { w = 800, color = "#0B1F3A", align = "center", track = 0, maxW = 1e9 } = {}) => {
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`; c.font = `${w} ${px}px ${FIG}`; const mw = c.measureText(s).width; if (mw > maxW) c.font = `${w} ${(px * maxW) / mw}px ${FIG}`;
  c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x + (align === "center" ? track / 2 : 0), y); if ("letterSpacing" in c) c.letterSpacing = "0px";
};
export const grainPx = (c, w, h, seed, n = 6000, a = 0.05) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${rnd(seed + i) < 0.5 ? "70,55,35" : "255,255,255"},${a * rnd(seed + i * 1.7)})`; c.fillRect(rnd(seed + i * 3.1) * w, rnd(seed + i * 7.7) * h, 1 + 4 * rnd(i * 1.3), 1 + rnd(i * 2.1)); } };

// ── evergreen garland: needles on twigs along a curve ─────────────────────────────────────────────────────────────────────
const needleG = () => memo("needle", () => { const g = new THREE.ConeGeometry(0.0011, 0.034, 4, 1); g.translate(0, 0.017, 0); return g; });
export const greens = () => TN("sparse_grass", 0.05, "#FFFFFF", { rough: 0.75, env: 0.35, ns: 0.3 });
/** pts: the garland's line; r: its thickness; n needles; lights/berries/baubles per count. Lights are small emissive bulbs (constant). */
export const Garland = ({ pts, r = 0.05, n = 3600, seed = 1, lights = 14, berries = 18, baubles = 0, ballR = 0.022, len = 1, ballCols = ["#B3202C", "#C9A05A", "#1F4E8C"] }) => {
  const L = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), nd = [], cols = [], li = [], be = [], ba = [], Y = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < n; i++) {
      const twig = Math.floor(i / 22), t = (twig + 0.5 * rnd(seed + twig)) / (n / 22), P = c.getPointAt(Math.min(1, t)), T0 = c.getTangentAt(Math.min(1, t));
      const a = rnd(seed * 3 + twig * 1.9) * 6.283, b = Math.abs(T0.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : Y, N = b.clone().cross(T0).normalize(), Bn = T0.clone().cross(N), dir = N.clone().multiplyScalar(Math.cos(a)).add(Bn.multiplyScalar(Math.sin(a))).addScaledVector(T0, 0.7 * (rnd(twig + seed) < 0.5 ? 1 : -1)).normalize();
      const u = (i % 22) / 22, pos = P.clone().addScaledVector(dir, u * r * (0.8 + 0.5 * rnd(twig * 2.3)));
      const side = new THREE.Vector3(rnd(i * 1.1 + seed) - 0.5, rnd(i * 2.3 + seed) - 0.5, rnd(i * 3.7 + seed) - 0.5).normalize(), nd1 = dir.clone().multiplyScalar(0.75).addScaledVector(side, 0.9).normalize();
      const s = (0.7 + 0.6 * rnd(i * 5.1)) * len; nd.push(new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromUnitVectors(Y, nd1), new THREE.Vector3(s, s, s)));
      cols.push(["#1D4A2C", "#2B6038", "#163B25", "#3A7043", "#24522F"][Math.floor(rnd(twig * 7.7 + (i % 3)) * 5)]);
    }
    const spot = (i, k, m) => { const t = (i + 0.3 + 0.4 * rnd(seed + i * k)) / m, P = c.getPointAt(t), a = rnd(seed * k + i) * 3.1 - 0.4; return P.clone().add(new THREE.Vector3(0, Math.sin(a) * r * 0.75, Math.cos(a) * 0.3 * r + r * 0.7)); };
    for (let i = 0; i < lights; i++) li.push(new THREE.Matrix4().setPosition(spot(i, 5.3, lights)));
    for (let i = 0; i < berries * 3; i++) { const q = spot(Math.floor(i / 3), 9.1, berries); q.x += 0.012 * Math.cos(i * 2.1); q.y += 0.012 * Math.sin(i * 2.1); be.push(new THREE.Matrix4().setPosition(q)); }
    for (let i = 0; i < baubles; i++) { const q = spot(i, 13.7, baubles); q.y -= r * 0.9; q.z += ballR * 0.4; ba.push(q); }
    return { nd, cols, li, be, ba };
  }, []);
  return (
    <group>
      <Inst g={needleG()} m={greens()} list={L.nd} colors={L.cols} />
      {lights > 0 && <Inst g={memo("bulb", () => new THREE.SphereGeometry(0.0052, 12, 8).scale(1, 1.5, 1))} m={GL("#FFB65C", 1.5)} list={L.li} ns />}
      {lights > 0 && <Halos list={L.li} />}
      {berries > 0 && <Inst g={memo("berry", () => new THREE.SphereGeometry(0.0062, 14, 10))} m={PH("#A81522", { roughness: 0.25, clearcoat: 0.8 })} list={L.be} />}
      {L.ba.map((q, i) => <Bauble key={i} p={[q.x, q.y, q.z]} r={ballR} color={ballCols[i % ballCols.length]} />)}
    </group>
  );
};
export const Bauble = ({ p, r = 0.03, color = "#B3202C" }) => (
  <group position={p} scale={[r, r, r]}>
    <M g={memo("ball", () => new THREE.SphereGeometry(1, 40, 28))} m={PH(color, { roughness: 0.22, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.5 })} />
    <M g={memo("ballcap", () => new THREE.CylinderGeometry(0.24, 0.27, 0.24, 20))} m={BRASS()} p={[0, 1.06, 0]} />
    <M g={memo("ballring", () => new THREE.TorusGeometry(0.14, 0.03, 8, 20))} m={BRASS()} p={[0, 1.28, 0]} />
  </group>
);

// ── ribbon bow (two loops, two tails, a knot): satin, w across ──────────────────────────────────────────────────────────────
const strip = (pts, w) => {   // a ribbon: a strip of width w (along z) through pts [x, y]; double-sided material
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y, z = 0]) => new THREE.Vector3(x, y, z))), n = 36, P = [], U = [], I = [];
  for (let i = 0; i <= n; i++) { const q = c.getPoint(i / n); P.push(q.x, q.y, q.z - w / 2, q.x, q.y, q.z + w / 2); U.push(i / n * 0.2, 0, i / n * 0.2, w); if (i < n) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
const bowG = () => memo("bow", () => merge([
  strip([[0, 0.02], [0.25, 0.3], [0.62, 0.42], [0.8, 0.22], [0.55, 0.05], [0.15, 0.05], [0, 0.03]], 0.3), strip([[0, 0.02], [-0.25, 0.3], [-0.62, 0.42], [-0.8, 0.22], [-0.55, 0.05], [-0.15, 0.05], [0, 0.03]], 0.3),
  at(strip([[0, 0.03], [0.3, 0.1], [0.62, 0.03], [0.95, 0.02]], 0.26), [0, 0, 0], [0, -0.6, 0]), at(strip([[0, 0.03], [-0.3, 0.1], [-0.6, 0.03], [-0.92, 0.02]], 0.26), [0, 0, 0], [0, 0.7, 0]),
  at(new THREE.SphereGeometry(0.13, 20, 14), [0, 0.09, 0], [0, 0, 0], [1, 0.8, 1.35])]));
export const satin = (color) => TN("Fabric030", 0.08, color, { rough: 0.55, ns: 0.25, env: 0.9, extra: { side: THREE.DoubleSide } });
export const Bow = ({ p, r = [0, 0, 0], w = 0.1, color = "#B3202C" }) => <M g={bowG()} m={satin(color)} p={p} r={r} s={[w / 1.6, w / 1.6, w / 1.6]} />;
/** patterned wrapping papers (canvas, 0.16 m a tile) */
export const wrapTex = (kind) => { const t = canvasTex("c48_wrap_" + kind, 1024, 1024, (c, w, h) => {
  const P = { stars: ["#14386B", "#E9D9A6"], stripe: ["#F2EDE0", "#B3202C"], trees: ["#EFE8D8", "#24523A"], dots: ["#9E1C28", "#F6EFE2"], snow: ["#2C5C9A", "#F4F8FF"], plaid: ["#1F4A35", "#C9A05A"] }[kind];
  c.fillStyle = P[0]; c.fillRect(0, 0, w, h); c.fillStyle = P[1]; c.strokeStyle = P[1];
  const star = (x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.42 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); c.fill(); };
  if (kind === "stripe") for (let i = 0; i < 8; i++) { c.fillRect(i * 128, 0, 56, h); c.fillRect(i * 128 + 78, 0, 8, h); }
  else if (kind === "plaid") for (let i = 0; i < 4; i++) { c.globalAlpha = 0.35; c.fillRect(i * 256, 0, 70, h); c.fillRect(0, i * 256, w, 70); c.globalAlpha = 0.9; c.fillRect(i * 256 + 130, 0, 7, h); c.fillRect(0, i * 256 + 130, w, 7); c.globalAlpha = 1; }
  else for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const s = w / 6, x = (i + 0.5) * s, y = ((j + 0.5 + (i % 2) * 0.5) % 6) * s;
    if (kind === "stars") star(x, y, (i + j) % 2 ? 44 : 26); else if (kind === "dots") { c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); }
    else if (kind === "trees") { for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y - 62 + k * 26); c.lineTo(x + 24 + k * 9, y - 12 + k * 26); c.lineTo(x - 24 - k * 9, y - 12 + k * 26); c.fill(); } c.fillRect(x - 6, y + 38, 12, 18); }
    else { c.lineWidth = 7; c.lineCap = "round"; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, X = Math.cos(a), Y = Math.sin(a); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 46 * X, y + 46 * Y); c.moveTo(x + 28 * X, y + 28 * Y); c.lineTo(x + 42 * Math.cos(a + 0.4), y + 42 * Math.sin(a + 0.4)); c.moveTo(x + 28 * X, y + 28 * Y); c.lineTo(x + 42 * Math.cos(a - 0.4), y + 42 * Math.sin(a - 0.4)); c.stroke(); } } }
  grainPx(c, w, h, 5, 4000, 0.06);
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); return t; };
/** a wrapped present standing on p */
export const Gift = ({ p, s, kind = "stars", ribbon = "#B3202C", ry = 0, bow = true }) => {
  const [w, h, d] = s, rw = Math.min(0.028, w * 0.16), sm = satin(ribbon);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={rb(w, h, d, 0.004)} m={TP(wrapTex(kind), "rough_linen", 0.4, { rough: 0.55, ns: 0.12, env: 0.7 })} p={[0, h / 2, 0]} />
      <M g={rb(rw, h + 0.003, d + 0.003, 0.001)} m={sm} p={[0, h / 2, 0]} /><M g={rb(w + 0.003, h + 0.003, rw, 0.001)} m={sm} p={[0, h / 2, 0]} />
      {bow && <Bow p={[0, h + 0.002, 0]} w={Math.min(w, d) * 0.85} color={ribbon} r={[0, 0.5, 0]} />}
    </group>
  );
};

// ── fur: alpha-tested shells over a base geometry ──────────────────────────────────────────────────────────────────────────
const furA = () => { const t = canvasTex("c48_furA", 512, 512, (c, w, h) => { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const x = rnd(i * 1.3) * w, y = rnd(i * 2.9) * h, v = Math.floor(90 + 165 * rnd(i * 5.3)), r = 2.2 + 1.6 * rnd(i * 3.3); for (const [dx, dy] of [[0, 0], [w, 0], [0, h], [-w, 0], [0, -h]]) { const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); g.addColorStop(0, `rgb(${v},${v},${v})`); g.addColorStop(1, `rgba(${v},${v},${v},0)`); c.fillStyle = g; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } } }); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
export const Fur = ({ g, color, len = 0.007, shells = 7, tile = 0.09, name = "curly_teddy_natural" }) => {
  const L = useMemo(() => {
    const out = [], a = furA().clone(); a.repeat.set(1 / tile, 1 / tile); a.needsUpdate = true;
    for (let i = 1; i <= shells; i++) {
      const h = g.clone(), p = h.attributes.position, n = h.attributes.normal, k = (len * i) / shells;
      for (let j = 0; j < p.count; j++) p.setXYZ(j, p.getX(j) + n.getX(j) * k, p.getY(j) + n.getY(j) * k - 0.25 * k, p.getZ(j) + n.getZ(j) * k);
      const m = T(name, 0.22, { color, rough: 1, env: 0.35, sh: i + color + tile }); m.alphaMap = a; m.alphaTest = 0.12 + (0.62 * i) / shells; m.needsUpdate = true;
      const c = new THREE.Color(color).multiplyScalar(0.72 + (0.42 * i) / shells); m.color.copy(c); out.push([h, m]);
    }
    return out;
  }, []);
  return <group><M g={g} m={T(name, 0.22, { color, rough: 1, env: 0.3, ns: 1.4 })} />{L.map(([h, m], i) => <M key={i} g={h} m={m} ns receiveShadow />)}</group>;
};

// ── a candle: a wax pillar/taper with a burning flame. p = the foot of the wax ──────────────────────────────────────────────
const flameG = () => memo("flame", () => { const g = lathe([[0.0002, 0], [0.0034, 0.004], [0.0052, 0.010], [0.0048, 0.018], [0.0030, 0.028], [0.0012, 0.037], [0.0001, 0.043]], 24), y = g.attributes.position, col = []; for (let i = 0; i < y.count; i++) { const v = y.getY(i) / 0.043, c = new THREE.Color("#5C79C8").lerp(new THREE.Color("#FF9426"), Math.min(1, v * 4)).lerp(new THREE.Color("#FFDC7C"), Math.max(0, 1 - Math.abs(v - 0.42) * 2.4)); col.push(c.r, c.g, c.b); } g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return g; });
const flameM = () => { if (!cache.has("fl")) cache.set("fl", new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false })); return cache.get("fl"); };
export const Candle = ({ p, h = 0.18, r = 0.011, f = 0, seed = 0, color = "#F3EBDD" }) => {
  const w = 1 + 0.05 * Math.sin(f / 4.1 + seed) + 0.03 * Math.sin(f / 2.3 + 2 * seed), lean = 0.05 * Math.sin(f / 7.7 + seed);
  return (
    <group position={p}>
      <M g={memo("cd" + h + r, () => lathe([[0, 0], [r, 0], [r * 0.94, h * 0.6], [r * 0.9, h - 0.003], [r * 0.7, h], [r * 0.45, h - 0.003], [0, h - 0.004]], 32))} m={PH(color, { roughness: 0.45, emissive: "#FF9A3C", emissiveIntensity: 0.10, clearcoat: 0.3 })} />
      <M g={cyl(0.0009, 0.0009, 0.012, 8)} m={S("#1A120C", 1)} p={[0, h + 0.002, 0]} />
      <M g={flameG()} m={flameM()} p={[0, h + 0.004, 0]} r={[0, 0, lean]} s={[1, w, 1]} ns />
    </group>
  );
};

// ── a really woven oval wicker wall: stakes with willow strands passing in front of and behind them ─────────────────────────
//   half-axes a, b at the foot, flaring by `flare` to the rim, height h; returns { stakes, weave, rim } geometries
export const wicker = ({ a, b, h, flare = 1.08, rows = 16, stakes = 64, th = 0.0042 }) => {
  const el = (t, y, off) => { const k = 1 + (flare - 1) * (y / h), A = a * k + off, B = b * k + off; return [A * Math.cos(t), y, B * Math.sin(t)]; };
  const st = [], wv = [], rim = [];
  for (let i = 0; i < stakes; i++) { const t = (i / stakes) * 6.283185; st.push(tube([el(t, 0, 0), el(t, h * 0.5, 0), el(t, h, 0)], 0.0030, 3, 6)); }
  const N = stakes * 4;
  for (let r = 0; r < rows; r++) { const y = ((r + 0.5) / rows) * h, pts = []; for (let i = 0; i < N; i++) { const t = (i / N) * 6.283185, ph = (i / 4 + (r % 2)) * Math.PI; pts.push(el(t, y + 0.0008 * Math.sin(i * 0.7 + r * 3), 0.0058 * Math.cos(ph))); } wv.push(tube(pts, th * (0.92 + 0.16 * rnd(r * 3.3)), N, 6, true)); }
  for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i < 240; i++) { const t = (i / 240) * 6.283185, ph = t * 34 + (k * 6.283) / 3, q = el(t, h, 0.0085 * Math.cos(ph)); q[1] += 0.002 + 0.0085 * Math.sin(ph); pts.push(q); } rim.push(tube(pts, 0.0066, 720, 7, true)); }
  return { stakes: merge(st), weave: merge(wv), rim: merge(rim) };
};
// ── a soft contact shadow quad ─────────────────────────────────────────────────────────────────────────────────────────────
const blobT = () => canvasTex("c48_blob", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.5, "rgba(0,0,0,0.6)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const Blob = ({ p, w, d = w, k = 0.45, ry = 0 }) => { const m = useMemo(() => new THREE.MeshBasicMaterial({ map: blobT(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), []); m.opacity = k; return <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} material={m} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[w, d]} /></mesh>; };
// smooth helpers on the film clock
export const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
// the station's own environment level (three's scene.environmentIntensity), handed back when the camera is elsewhere or the station unmounts
const HOUSE_ENV = 0.55;
// one owner at a time: a station that is mounted early but far away never touches the level of the one on screen (V48: the shop jumped 10 % brighter at its end)
const ENV_OWNER = { o: null };
export const Env = ({ k }) => {
  const ref = React.useRef(null), v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ scene, camera }) => { const g = ref.current; if (!g) return; g.getWorldPosition(v); if (v.distanceTo(camera.position) > 100) { if (ENV_OWNER.o === ref) { ENV_OWNER.o = null; scene.environmentIntensity = HOUSE_ENV; } return; } ENV_OWNER.o = ref; scene.environmentIntensity = k; }, -2);
  const { scene } = useThree();
  React.useEffect(() => () => { if (ENV_OWNER.o === ref) { ENV_OWNER.o = null; scene.environmentIntensity = HOUSE_ENV; } }, []);
  return <group ref={ref} />;
};
/** a spot with its own target; cast = soft shadow map */
export const Spot = ({ p, to, i, color = "#FFD9A8", angle = 0.7, pen = 0.8, dist = 6, cast = false }) => {
  const o = useMemo(() => { const t = new THREE.Object3D(); t.position.set(...to); return t; }, []);
  return <><primitive object={o} /><spotLight position={p} target={o} intensity={i} color={color} angle={angle} penumbra={pen} distance={dist} decay={2} castShadow={cast} shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-camera-near={0.15} shadow-camera-far={dist} /></>;
};
/** clean fresh snow / white felt: white with a snow surface's normal map only (no grey veins at close range) */
export const snowM = (tile = 0.5, color = "#EEF4FD") => TN("snow_02", tile, color, { rough: 1, ns: 0.75, env: 0.7 });
/** small additive halos round fairy bulbs (one instanced draw, camera-facing) */
export const Halos = ({ list, size = 0.05, color = "#FFB765", k = 0.5 }) => {
  const o = useMemo(() => {
    const t = canvasTex("c48_halo", 64, 64, (c, w, h) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.42)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(list.flatMap((m) => { const e = m.elements; return [e[12], e[13], e[14]]; }), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ map: t, color, size, sizeAttenuation: true, transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); p.userData.noShadow = true; p.renderOrder = 4; p.frustumCulled = false; return p;
  }, []);
  return <primitive object={o} />;
};

// ── a snow-laden fir: whorls of real needled boughs round a trunk, a cushion of snow lying on each bough ────────────────────────
const boughG = () => memo("bough", () => { const l = []; for (let i = 0; i < 34; i++) { const u = (i + 1) / 35, s = i % 2 ? 1 : -1, g = new THREE.ConeGeometry(0.012, 0.30 * (1.05 - u * 0.75), 4, 1); g.translate(0, 0.15 * (1.05 - u * 0.75), 0); l.push(at(g, [u, -0.10 * u * u, 0], [s * 1.15 + 0.2 * (rnd(i) - 0.5), 0, -0.85 + 0.3 * rnd(i * 3)])); } l.push(at(new THREE.CylinderGeometry(0.008, 0.02, 1, 5), [0.5, -0.04, 0], [0, 0, -Math.PI / 2 - 0.1])); return merge(l); });
const cushG = () => memo("cush", () => { const g = new THREE.SphereGeometry(1, 14, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.16 * Math.sin(x * 7) * Math.cos(z * 6); p.setXYZ(i, x * 0.44 * n + 0.55, Math.max(y, -0.3) * 0.04 * n - 0.10 * Math.pow(x * 0.44 + 0.55, 2) + 0.045, z * 0.105 * n * (1.15 - 0.3 * x) * (1 + 0.35 * Math.sin(x * 11 + 1))); } g.computeVertexNormals(); return g; });
export const Fir = ({ p, h = 2, seed = 1 }) => {
  const L = useMemo(() => { const b = [], s = [], cols = [], W = Math.round(12 + h * 4.5); for (let w = 0; w < W; w++) { const t = w / (W - 1), y = h * (0.1 + 0.86 * t), R = h * 0.27 * (1.04 - t) , n = Math.max(5, Math.round(13 - 7 * t)); for (let k = 0; k < n; k++) { const i = seed * 100 + w * 17 + k, a = (k / n) * 6.283 + w * 0.7 + 0.4 * rnd(i), r = R * (0.85 + 0.3 * rnd(i * 3)), m = mat4([p[0], p[1] + y, p[2]], [0, a, 0], [r, r * 0.95, r * 0.95]).multiply(mat4([0, 0, 0], [0.2 * (rnd(i * 5) - 0.5), 0, -0.18 + 0.75 * t * t])); b.push(m); cols.push(["#24503A", "#1B4031", "#2E5E45"][k % 3]); if (rnd(i * 7) < 0.5) s.push(m); } } return { b, s, cols }; }, []);
  return <group><Inst g={boughG()} m={greens()} list={L.b} colors={L.cols} /><Inst g={cushG()} m={snowM(0.4, "#DCE7F7")} list={L.s} /><M g={cyl(0.01 * h, 0.03 * h, h, 10)} m={T("bark_brown_02", 0.6, {})} p={[p[0], p[1] + h / 2, p[2]]} /></group>;
};
