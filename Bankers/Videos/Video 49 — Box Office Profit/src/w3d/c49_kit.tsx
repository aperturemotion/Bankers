// @ts-nocheck
// ★ V49 builder C — shared helpers for THE STUDIO GATE (backlot) and THE BUDGET DOOR (corridor). Copied from c48_kit.tsx (V48 C) and d48_land.tsx
//   (V48 D) with the keys renamed; new here: IMG() (a plain picture through the same loader), txtArc() (letters along an arc).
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
export const C49Redraw = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const SHORT = new Set(["herringbone_parquet", "white_oak_veneer", "white_plaster_02", "marble016", "marble014", "marble020", "marble023", "plank_flooring_02"]);
const file = (n, k) => SHORT.has(n) ? `tex/${n}/${k === "nor_gl" ? "nor" : k}.jpg` : `tex/${n}/${n}_${k}_1k.jpg`;
const base = {}; let pending = 0; const held = [];
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
/** a picture from public/tex/c49 (sky, paintings), held and redrawn with the PBR maps */
export const IMG = (name, srgb = true) => {
  const k = "img/" + name; if (base[k]) return base[k].t;
  const h = delayRender("c49k img " + name, { timeoutInMilliseconds: 230000 }); held.push(h); pending++;
  const rec = { t: null, ok: false, clones: [] };
  rec.t = loader.load(staticFile(`tex/c49/${name}`), () => { rec.ok = true; rec.t.needsUpdate = true; settle(); }, undefined, () => { console.error("c49k img FAIL " + name); settle(); });
  rec.t.anisotropy = 8; if (srgb) rec.t.colorSpace = THREE.SRGBColorSpace; base[k] = rec; return rec.t;
};
const load = (name, kind) => {
  const k = name + "/" + kind; if (base[k]) return base[k];
  const h = delayRender("c49k pbr " + k, { timeoutInMilliseconds: 230000 }); held.push(h); pending++;
  const rec = { t: null, ok: false, clones: [] };
  rec.t = loader.load(staticFile(file(name, kind)), () => { rec.ok = true; rec.t.needsUpdate = true; rec.clones.forEach((c) => { c.needsUpdate = true; }); rec.clones.length = 0; settle(); }, undefined, () => { console.error("c49k pbr FAIL " + k); settle(); });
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
  if (o.gain) m.color.multiplyScalar(o.gain); m.normalScale.set(o.ns ?? 1, o.ns ?? 1); cache.set(k, m); return m;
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
const gc = new Map(); export const memo = (k, fn) => { if (!gc.has(k)) gc.set(k, fn()); return gc.get(k); };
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

const blobT = () => canvasTex("c49k_blob", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.5, "rgba(0,0,0,0.6)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const Blob = ({ p, w, d = w, k = 0.45, ry = 0 }) => { const m = useMemo(() => new THREE.MeshBasicMaterial({ map: blobT(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), []); m.opacity = k; return <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} material={m} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[w, d]} /></mesh>; };
export const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
export const Spot = ({ p, to, i, color = "#FFD9A8", angle = 0.7, pen = 0.8, dist = 6, cast = false }) => {
  const o = useMemo(() => { const t = new THREE.Object3D(); t.position.set(...to); return t; }, []);
  return <><primitive object={o} /><spotLight position={p} target={o} intensity={i} color={color} angle={angle} penumbra={pen} distance={dist} decay={2} castShadow={cast} shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-camera-near={0.15} shadow-camera-far={dist} /></>;
};
export const Halos = ({ list, size = 0.05, color = "#FFB765", k = 0.5 }) => {
  const o = useMemo(() => {
    const t = canvasTex("c49k_halo", 64, 64, (c, w, h) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.42)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(list.flatMap((m) => { const e = m.elements; return [e[12], e[13], e[14]]; }), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ map: t, color, size, sizeAttenuation: true, transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); p.userData.noShadow = true; p.renderOrder = 4; p.frustumCulled = false; return p;
  }, []);
  return <primitive object={o} />;
};
// tiling value noise (deterministic), 0…1
const vn = (x, y, p, s) => { const h = (i, j) => rnd(((i % p) + p) % p * 57 + (((j % p) + p) % p) * 131 + s * 977); const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
export const fbmT = (x, y, p, s = 0, oct = 4) => { let t = 0, a = 0.5, n = 0; for (let o = 0; o < oct; o++) { t += a * vn(x * (1 << o), y * (1 << o), p << o, s + o); n += a; a *= 0.5; } return t / n; };
const HOUSE_ENV = 0.55;
export const Air = ({ on, density, color, env }) => {
  const { scene } = useThree();
  useFrame(() => {
    if (!on) { if (scene.environmentIntensity === env) scene.environmentIntensity = HOUSE_ENV; return; }
    if (scene.fog) { scene.fog.density = density; scene.fog.color.set(color); }
    if (scene.background?.isColor) scene.background.set(color);
    scene.environmentIntensity = env;
  }, -2);
  React.useEffect(() => () => { if (scene.environmentIntensity === env) scene.environmentIntensity = HOUSE_ENV; }, []);
  return null;
};
export const SkyDome = ({ id, top, mid, foot, cloud, cloudA = 0.5, sun = null, stars = 0, r = 420, glow = null }) => {
  const tex = useMemo(() => canvasTex("c49k_sky_" + id, 2048, 1024, (c, w, h) => {
    const C = (x) => new THREE.Color(x).convertLinearToSRGB(), a = C(top), b = C(mid), d = C(foot), cl = C(cloud), im = c.createImageData(w, h), D = im.data, t = new THREE.Color();
    const ss = (p, q, x) => { const k = Math.min(1, Math.max(0, (x - p) / (q - p))); return k * k * (3 - 2 * k); };
    for (let y = 0; y < h; y++) {
      const el = 1 - y / (h / 2);                          // 1 zenith … 0 horizon … −1
      for (let x = 0; x < w; x++) {
        const e = Math.max(0, el); if (e < 0.32) t.copy(d).lerp(b, ss(0.03, 0.32, e)); else t.copy(b).lerp(a, ss(0.32, 0.95, e));
        if (el > 0.02) { const k = 1 / (0.12 + e), n = fbmT((x / w) * 24, y / h * 7 * (0.6 + k * 0.25), 24, 7, 5), m = ss(0.42, 0.7, n) * ss(0.03, 0.16, el) * cloudA; t.lerp(cl, m); }
        if (sun) { const dx = (x / w - sun[0]) * 6.283, dy = el * 1.57 - sun[1], g = Math.exp(-(dx * dx + dy * dy * 2.2) / sun[2]); t.lerp(C(sun[3]), g * sun[4]); }
        if (glow) { const dx = (x / w - glow[0]) * 6.283, g = Math.exp(-dx * dx / glow[1]) * Math.exp(-Math.max(0, el) / 0.09); t.lerp(C(glow[2]), g * glow[3]); }
        const o = (y * w + x) * 4, dn = (rnd(x * 1.3 + y * 7.7) - 0.5) * 1.6; D[o] = t.r * 255 + dn; D[o + 1] = t.g * 255 + dn; D[o + 2] = t.b * 255 + dn; D[o + 3] = 255;
      }
    }
    c.putImageData(im, 0, 0);
    for (let i = 0; i < stars; i++) { c.fillStyle = `rgba(220,232,255,${0.2 + 0.6 * rnd(i)})`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 5 + 2) * h * 0.4, 1.4, 1.4); }
  }), []);
  return <mesh scale={[-1, 1, 1]} userData={{ noShadow: true }} renderOrder={-10}><sphereGeometry args={[r, 64, 40]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} /></mesh>;
};

/** letters along an arc: centre (cx, cy), baseline radius r (px); smile = the text runs under the centre, letters upright */
export const txtArc = (c, s, cx, cy, r, px, { w = 800, color = "#FFFFFF", track = 0, smile = true } = {}) => {
  c.font = `${w} ${px}px ${FIG}`; c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "alphabetic";
  const ws = [...s].map((ch) => c.measureText(ch).width + track), tot = ws.reduce((a, b) => a + b, 0); let x = -tot / 2; const rm = smile ? r - px * 0.35 : r + px * 0.35;
  [...s].forEach((ch, i) => { const a = (x + ws[i] / 2) / rm; x += ws[i]; c.save(); c.translate(cx + r * Math.sin(a), smile ? cy + r * Math.cos(a) : cy - r * Math.cos(a)); c.rotate(smile ? -a : a); c.fillText(ch, 0, 0); c.restore(); });
};
/** planar UVs from local x, y: u = (x - x0) / w, v = (y - y0) / h */
export const uvXY = (g, x0, y0, w, h) => { const p = g.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) - x0) / w; uv[i * 2 + 1] = (p.getY(i) - y0) / h; } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g; };
/** a ribbon of width w along z through [x, y] points: u along the length in metres, v across 0…1 */
export const ribbon = (pts, w, n = 40, uLen = 1) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))), L = c.getLength(), P = [], U = [], I = []; for (let i = 0; i <= n; i++) { const q = c.getPointAt(i / n); P.push(q.x, q.y, -w / 2, q.x, q.y, w / 2); U.push((i / n) * L / uLen, 0, (i / n) * L / uLen, 1); if (i < n) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
