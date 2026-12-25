// @ts-nocheck
// ★ V49 builder E — shared helpers for THE FREIGHT DOCK (bo_dock) and THE STADIUM (bo_stadium).
//   pbr()/T()/TN()  CC0 PBR maps, loaded once, the frame held until every map of the batch is in (copied from d48_pbr.tsx, keys renamed)
//   mUV()           box-projected UVs in METRES on any geometry, so a texture keeps its real-world size
//   Batch           many real parts → one merged mesh per material (few draw calls, no per-frame state)
//   Place49         ONE owner of the scene's fog, background and environment while the station is on screen; handed back ON the cut
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree, useFrame } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
export const FIG = BODY;
export { mergeGeometries, rnd, canvasTex };

// ── PBR maps ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const loader = new THREE.TextureLoader();
let redraw = null;
export const Redraw49 = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const base = {}; let pending = 0; const held = [];
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
const load = (name, kind) => {
  const k = name + "/" + kind; if (base[k]) return base[k];
  held.push(delayRender("e49 pbr " + k, { timeoutInMilliseconds: 230000 })); pending++;
  const t = loader.load(staticFile(`tex/${name}/${name}_${kind}_1k.jpg`), () => { t.needsUpdate = true; settle(); }, undefined, () => { console.error("e49 pbr FAIL " + k); settle(); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (kind === "diff") t.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = t);
};
const rep = (t, r, rot = 0) => { const c = t.clone(); c.repeat.set(r, r); c.rotation = rot; c.needsUpdate = true; return c; };
const mc = new Map();
/** a CC0 PBR material for metre-UV geometry: one map repeat = `tile` metres */
export const T = (name, tile = 1, o = {}) => {
  const k = "T|" + name + "|" + tile + "|" + JSON.stringify(o); if (mc.has(k)) return mc.get(k);
  const m = new THREE.MeshStandardMaterial({ map: rep(load(name, "diff"), 1 / tile, o.rot || 0), normalMap: rep(load(name, "nor_gl"), 1 / tile, o.rot || 0), roughnessMap: rep(load(name, "rough"), 1 / tile, o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 1, side: o.side ?? THREE.FrontSide });
  m.normalScale.set(o.ns ?? 1, o.ns ?? 1); mc.set(k, m); return m;
};
/** a painted surface: its own colour (or canvas) with a borrowed grain (normal + roughness) */
export const TN = (name, tile, color, o = {}) => {
  const k = "N|" + name + "|" + tile + "|" + color + "|" + JSON.stringify({ ...o, map: o.map ? o.map.uuid : 0 }); if (mc.has(k)) return mc.get(k);
  const m = new THREE.MeshStandardMaterial({ color, map: o.map ?? null, roughness: o.rough ?? 0.8, metalness: o.metal ?? 0, normalMap: rep(load(name, "nor_gl"), 1 / tile), roughnessMap: o.noRough ? null : rep(load(name, "rough"), 1 / tile), envMapIntensity: o.env ?? 1, side: o.side ?? THREE.FrontSide });
  m.normalScale.set(o.ns ?? 1, o.ns ?? 1); mc.set(k, m); return m;
};
export const S = (color, rough = 0.6, metal = 0, extra = {}) => { const k = "S|" + color + "|" + rough + "|" + metal + "|" + JSON.stringify(extra); if (!mc.has(k)) mc.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra })); return mc.get(k); };
export const Glo = (color, k = 1) => { const key = "G|" + color + k; if (!mc.has(key)) mc.set(key, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), fog: true })); return mc.get(key); };

// ── geometry in metres ─────────────────────────────────────────────────────────────────────────────────────────────────────
export const mUV = (g0, sx = 1, sy = 1) => {
  const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i += 3) {
    const nx = Math.abs(n.getX(i) + n.getX(i + 1) + n.getX(i + 2)), ny = Math.abs(n.getY(i) + n.getY(i + 1) + n.getY(i + 2)), nz = Math.abs(n.getZ(i) + n.getZ(i + 1) + n.getZ(i + 2));
    for (let j = i; j < i + 3; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j); const [u, v] = nx >= ny && nx >= nz ? [z, y] : ny >= nz ? [x, z] : [x, y]; uv[j * 2] = u * sx; uv[j * 2 + 1] = v * sy; }
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g;
};
export const mat4 = (p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s));
const strip = (g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!["position", "normal", "uv"].includes(k)) q.deleteAttribute(k); return q; };
export class Batch {
  constructor() { this.m = new Map(); }
  add(key, g, m = null, uv = true) { let q = strip(g.clone()); if (uv) q = mUV(q); if (m) { q.applyMatrix4(m); } if (!this.m.has(key)) this.m.set(key, []); this.m.get(key).push(q); return this; }
  box(key, p, s, r = [0, 0, 0]) { return this.add(key, new THREE.BoxGeometry(...s), mat4(p, r)); }
  rbox(key, p, s, rad = 0.01, r = [0, 0, 0], seg = 2) { return this.add(key, new RoundedBoxGeometry(s[0], s[1], s[2], seg, Math.min(rad, Math.min(...s) / 2 - 1e-4)), mat4(p, r)); }
  cyl(key, p, r0, r1, h, r = [0, 0, 0], seg = 20) { return this.add(key, new THREE.CylinderGeometry(r0, r1, h, seg), mat4(p, r)); }
  /** a straight bar from a to b, w × d section */
  bar(key, a, b, w, d = w) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), v = B.clone().sub(A), L = v.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); return this.add(key, new THREE.BoxGeometry(w, L, d), new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))); }
  rod(key, a, b, r, seg = 10) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), v = B.clone().sub(A), L = v.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); return this.add(key, new THREE.CylinderGeometry(r, r, L, seg), new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))); }
  tube(key, pts, r, seg = 24, rad = 8) { return this.add(key, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, rad)); }
  /** a flat print: w × h, facing +z before the matrix; its texture 0..1 */
  print(key, p, w, h, r = [0, 0, 0]) { return this.add(key, new THREE.PlaneGeometry(w, h), mat4(p, r), false); }
  geos() { const o = {}; for (const [k, l] of this.m) o[k] = l.length === 1 ? l[0] : mergeGeometries(l); return o; }
  /** → a THREE.Group: one mesh a material; mats[key] */
  group(mats, { shadow = true } = {}) { const g = new THREE.Group(), G = this.geos(); for (const k of Object.keys(G)) { const m = mats[k]; if (!m) { console.error("e49 Batch: no material " + k); continue; } const e = new THREE.Mesh(G[k], m); if (m.transparent || m.isMeshBasicMaterial || !shadow) e.userData.noShadow = true; else { e.castShadow = e.receiveShadow = true; } if (m.transparent) e.renderOrder = 3; g.add(e); } return g; }
}
export const instanced = (geo, mat, list, { cast = true, colors = null } = {}) => { const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((x, i) => m.setMatrixAt(i, x)); if (colors) colors.forEach((c, i) => m.setColorAt(i, new THREE.Color(c))); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; m.castShadow = cast; m.receiveShadow = true; if (!cast) m.userData.noShadow = true; return m; };

// ── print ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const txt = (c, s, x, y, px, { w = 800, color = "#0B1F3A", align = "center", track = 0, maxW = 0 } = {}) => {
  c.textAlign = align; c.textBaseline = "alphabetic"; c.fillStyle = color; const set = (q) => { c.font = `${w} ${q}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = `${track * q}px`; };
  set(px); if (maxW) { const m = c.measureText(s).width; if (m > maxW) set((px *= maxW / m)); } c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; return px;
};
/** type of a given CAP HEIGHT (Figtree's capitals are 0.70 em), shrunk to maxW */
export const cap = (c, s, x, yBase, capPx, o = {}) => txt(c, s, x, yBase, capPx / 0.7, o);

// ── soft sprites ───────────────────────────────────────────────────────────────────────────────────────────────────────────
export const softT = () => canvasTex("e49_soft", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.14, "rgba(255,255,255,0.62)"); g.addColorStop(0.4, "rgba(255,255,255,0.17)"); g.addColorStop(0.7, "rgba(255,255,255,0.04)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const Halo = ({ p, s = 1, color = "#FFB060", k = 0.6, order = 5 }) => { const m = useMemo(() => new THREE.SpriteMaterial({ map: softT(), color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }), []); m.opacity = k; return <sprite position={p} scale={[s, s, 1]} material={m} renderOrder={order} />; };
const blobT = () => canvasTex("e49_blob", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.5, "rgba(0,0,0,0.6)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const Blob = ({ p, w, d = w, k = 0.5, ry = 0 }) => { const m = useMemo(() => new THREE.MeshBasicMaterial({ map: blobT(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), []); m.opacity = k; return <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} material={m} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[w, d]} /></mesh>; };
export const Spot49 = ({ p, to, i, color = "#FFB25E", angle = 0.7, pen = 0.8, dist = 8, cast = false, size = 1024 }) => {
  const o = useMemo(() => { const t = new THREE.Object3D(); t.position.set(...to); return t; }, []);
  return <><primitive object={o} /><spotLight position={p} target={o} intensity={i} color={color} angle={angle} penumbra={pen} distance={dist} decay={2} castShadow={cast} shadow-mapSize-width={size} shadow-mapSize-height={size} shadow-bias={-0.0005} shadow-normalBias={0.015} shadow-camera-near={0.2} shadow-camera-far={dist} /></>;
};

// ── the place's air: fog, background, environment — one owner, handed back on the cut ──────────────────────────────────────
const HOUSE_ENV = 0.55; const own = { o: null, env: null };
const envCache = {};
/** a small image-based light from a painted panorama: paint(ctx, w, h) equirect (512 × 256) */
const envOf = (gl, key, paint) => {
  if (envCache[key]) return envCache[key];
  const t = canvasTex("e49_env_" + key, 1024, 512, paint); const q = t.clone(); q.mapping = THREE.EquirectangularReflectionMapping; q.colorSpace = THREE.SRGBColorSpace; q.needsUpdate = true;
  const pm = new THREE.PMREMGenerator(gl); envCache[key] = pm.fromEquirectangular(q).texture; pm.dispose(); return envCache[key];
};
export const Place49 = ({ on, id, fog, density, sky, env = 0.6, paint }) => {
  const { gl } = useThree();
  const me = useMemo(() => ({ id }), []);
  const back = (scene) => { if (own.o === me) { own.o = null; scene.environmentIntensity = HOUSE_ENV; if (own.env) scene.environment = own.env; } };
  useFrame(({ scene }) => {
    if (!on) { back(scene); return; }
    if (own.o !== me) { if (!own.o) own.env = scene.environment; own.o = me; }
    scene.environment = envOf(gl, id, paint); scene.environmentIntensity = env;
    scene.fog = new THREE.FogExp2(fog, density); scene.background = new THREE.Color(sky ?? fog);
  }, -2);
  const { scene } = useThree();
  React.useEffect(() => () => back(scene), []);
  return null;
};
export const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
export const mix = (a, b, t) => a + (b - a) * t;
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
/** per-frame raw shots from a pose function (WORLD coordinates): the first is the cut; the engine's idle drift is taken out */
export const rawShots = (pose, a, e) => { const o = []; for (let f = a; f <= e + 1; f++) { const k = pose(f), d = DRIFT(f); o.push({ a: f === a ? f : f - 1, b: f, ...(f === a ? { cut: true } : {}), pos: [k.pos[0] - d[0], k.pos[1] - d[1], k.pos[2] - d[2]], target: k.target, fov: k.fov, roll: k.roll ?? 0, raw: true }); } return o; };
