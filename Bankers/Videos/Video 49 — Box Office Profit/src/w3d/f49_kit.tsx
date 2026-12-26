// @ts-nocheck
// ★ V49 builder F — shared helpers for THE TICKET BOOTH and THE COMIC SHOP: the PBR loader (copied from d48_pbr.tsx, own keys, any file name), metre-UV
//   geometry, merging, instancing, raised Figtree letters, contact shadows. Everything is cached at module level and never edited after its first use.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd, clamp01 } from "./kit";
import { VOICE } from "../bnx/fonts";
import { GLYPH } from "./f49_glyphs";
export const FIG = VOICE;
const loader = new THREE.TextureLoader();
let redraw = null, pending = 0; const held = [], base = {};
/** mounted inside each F station: when the last map is in, the canvas is drawn once more before the frame is released */
export const FRedraw = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
export const hold = (label) => { held.push(delayRender("f49 " + label, { timeoutInMilliseconds: 230000 })); pending++; return settle; };
/** any image under public/, loaded once, the frame held until it is in */
export const img = (path, { srgb = true, repeat = false } = {}) => {
  const k = path + srgb + repeat; if (base[k]) return base[k]; const done = hold(path);
  const t = loader.load(staticFile(path), () => { t.needsUpdate = true; done(); }, undefined, () => { console.error("f49 image FAIL " + path); done(); });
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 12; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return (base[k] = t);
};
// file names differ between the sets already in public/tex
const SHORT = new Set(["marble014", "marble016", "marble020", "marble023", "white_plaster_02", "white_oak_veneer", "plank_flooring_02", "herringbone_parquet"]), LONG = new Set(["MetalPlates003", "Terrazzo013", "concrete_slab_wall"]);
const file = (n, kind) => (SHORT.has(n) ? `tex/${n}/${{ diff: "diff", nor_gl: "nor", rough: "rough" }[kind]}.jpg` : LONG.has(n) ? `tex/${n}/${{ diff: "color", nor_gl: "normal", rough: "rough" }[kind]}.jpg` : `tex/${n}/${n}_${kind}_1k.jpg`);
const map = (n, kind) => img(file(n, kind), { srgb: kind === "diff", repeat: true });
const rep = (t, r, rot = 0) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(r, r); c.rotation = rot; c.needsUpdate = true; return c; };
const mc = new Map(); export const once = (k, fn) => { if (!mc.has(k)) mc.set(k, fn()); return mc.get(k); };
/** a full PBR material for metre-UV geometry, one repeat = tile metres. o: color, ns, rough, metal, env, rot, phys {…}, noMap (colour only from `color`) */
export const T = (name, tile = 1, o = {}) => once("T" + name + tile + JSON.stringify(o), () => {
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({ color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6, map: o.noMap ? null : rep(map(name, "diff"), 1 / tile, o.rot), normalMap: rep(map(name, "nor_gl"), 1 / tile, o.rot), roughnessMap: o.noRough ? null : rep(map(name, "rough"), 1 / tile, o.rot), ...(o.phys || {}), ...(o.extra || {}) });
  m.normalScale.set(o.ns ?? 1, o.ns ?? 1); if (o.gain) m.color.multiplyScalar(o.gain); return m;
});
export const TN = (name, tile, color, o = {}) => T(name, tile, { ...o, color, noMap: true });
export const S = (color, rough = 0.6, metal = 0, extra = {}) => once("S" + color + rough + "|" + metal + JSON.stringify(extra), () => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra }));
/** a canvas-printed material */
export const P = (key, tex, rough = 0.7, extra = {}) => once("P" + key, () => new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0, ...extra }));

// ── geometry ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const _e = new THREE.Euler();
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const mtx = (p, r = [0, 0, 0], s = [1, 1, 1]) => new THREE.Matrix4().compose(V3(...p), new THREE.Quaternion().setFromEuler(_e.set(...r)), V3(...(Array.isArray(s) ? s : [s, s, s])));
export const at = (g, p, r, s) => g.clone().applyMatrix4(mtx(p, r, s));
export const merge = (l) => mergeGeometries(l.map((g) => { const h = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(h.attributes)) if (!["position", "normal", "uv"].includes(k)) h.deleteAttribute(k); return h; }));
/** a bevelled box with metre UVs on every face (r = edge radius) */
export const box = (w, h, d, r = 0) => once(`b${w}|${h}|${d}|${r}`, () => {
  let g; r = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
  if (!r) g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); else { const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.moveTo(-a, -h / 2 + 0); g = roundBox(w, h, d, r); }
  return metre(g);
});
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const roundBox = (w, h, d, r) => { const g = new RoundedBoxGeometry(w, h, d, 3, r); return g.index ? g.toNonIndexed() : g; };
/** box-projected UVs in metres (by each vertex's normal) */
export const metre = (g) => { const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const f = i - (i % 3), nx = Math.abs(n.getX(f)) + Math.abs(n.getX(f + 1)) + Math.abs(n.getX(f + 2)), ny = Math.abs(n.getY(f)) + Math.abs(n.getY(f + 1)) + Math.abs(n.getY(f + 2)), nz = Math.abs(n.getZ(f)) + Math.abs(n.getZ(f + 1)) + Math.abs(n.getZ(f + 2)), x = p.getX(i), y = p.getY(i), z = p.getZ(i); const q = ny >= nx && ny >= nz ? [x, -z] : nx >= nz ? [z, y] : [x, y]; u[i * 2] = q[0]; u[i * 2 + 1] = q[1]; } g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); return g; };
export const plane = (w, h, sx = 1, sy = 1) => { const g = new THREE.PlaneGeometry(w, h, sx, sy); return g; };
export const cyl = (r0, r1, h, seg = 40, open = false) => once(`c${r0}|${r1}|${h}|${seg}|${open}`, () => { const g = new THREE.CylinderGeometry(r0, r1, h, seg, 1, open), u = g.attributes.uv, C = 2 * Math.PI * Math.max(r0, r1); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * C, u.getY(i) * h); return g; });
export const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg);
export const tube = (pts, r, seg = 40, rad = 10) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), seg, r, rad);
export const B = ({ p = [0, 0, 0], s, m, r = [0, 0, 0], b = 0.003 }) => <mesh position={p} rotation={r} geometry={box(s[0], s[1], s[2], b)} material={m} />;
export const M = ({ g, m, p = [0, 0, 0], r = [0, 0, 0], s = 1, ro = 0, ns }) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} renderOrder={ro} userData={ns ? { noShadow: true } : undefined} />;
/** a static InstancedMesh, cached by key */
export const inst = (key, geo, mat, list, cols = null) => once("inst" + key, () => { const o = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length)); list.forEach((m, i) => o.setMatrixAt(i, m)); o.count = list.length; if (cols) { const c = new THREE.Color(); cols.forEach((v, i) => o.setColorAt(i, c.set(v))); } o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere(); return o; });
/** raised Figtree capitals: a bevelled solid, centred on x, baseline at y 0, back on z 0; px = em size in metres */
export const letters = (s, em, depth, bevel = 0.0012, track = 0) => once(`L${s}${em}${depth}${bevel}${track}`, () => {
  const G = []; let x = 0; const area = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i].x * q.y - q.x * p[i].y; } return a / 2; };
  for (const ch of s) { const g = GLYPH[ch]; const C = g.c.map((k) => { const o = []; for (let i = 0; i < k.length; i += 2) o.push(new THREE.Vector2(x + k[i] * em, k[i + 1] * em)); return o; }); if (C.length) { const big = C.map(area), sg = Math.sign(big.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0)); const sh = C.filter((_, i) => Math.sign(big[i]) === sg).map((o) => new THREE.Shape(o)); C.forEach((o, i) => { if (Math.sign(big[i]) !== sg) sh[0].holes.push(new THREE.Path(o)); }); G.push(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 4 })); } x += (g.w + track) * em; }
  const m = merge(G); m.translate(-(x - track * em) / 2, 0, 0); return m;
});
// ── a soft contact shadow lying on a surface ──
const blobT = () => canvasTex("f49_blob", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.45, "rgba(0,0,0,.62)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const boxShT = () => canvasTex("f49_blobbox", 256, 256, (c, w, h) => { c.filter = "blur(22px)"; c.fillStyle = "#000"; c.fillRect(48, 48, w - 96, h - 96); c.filter = "none"; });
export const Blob = ({ p, w, d, k = 0.45, ry = 0, sq = false }) => { const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: sq ? boxShT() : blobT(), transparent: true, opacity: k, depthWrite: false, color: "#0A0F1C" }), [k, sq]); return <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} geometry={once("blobplane", () => plane(1, 1))} scale={[w, d, 1]} material={mat} userData={{ noShadow: true }} renderOrder={2} />; };
// ── print ──
export const fit = (c, s, x, y, px, maxW, { w = 800, color = "#0B1F3A", align = "center", track = 0 } = {}) => {
  const set = (p) => { c.font = `${w} ${p}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = `${track * p}px`; };
  set(px); const m = c.measureText(s).width; if (m > maxW) { px = (px * maxW) / m; set(px); } c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; return px;
};
export { canvasTex, rnd };
// ── light and reflections ──
/** the daylight street all round, as reflections for enamel, brass and glass */
export const envDay = () => once("envDay", () => { const t = img("tex/f49_street/env.jpg"); t.mapping = THREE.EquirectangularReflectionMapping; t.wrapS = THREE.RepeatWrapping; return t; });
/** what brass on the counter sees: the booth's own cream and red front behind it, the bright street ahead */
export const envBrass = () => once("envBrass", () => { const t = img("tex/f49_street/env_brass.jpg"); t.mapping = THREE.EquirectangularReflectionMapping; t.wrapS = THREE.RepeatWrapping; return t; });
/** one sun with a fine shadow map (the house key's 2 cm normal bias swallows a hand's contact shadow) */
export const Sun = ({ p, t = [0, 0, 0], i = 3, c = "#FFF3DF", box = 1, map = 2048, near = 0.2, far = 12, nb = 0.0012, bias = -0.00012, radius = 2.2 }) => {
  const o = useMemo(() => { const q = new THREE.Object3D(); q.position.set(...t); return q; }, []);
  return (<><primitive object={o} /><directionalLight castShadow position={p} target={o} intensity={i} color={c} shadow-mapSize-width={map} shadow-mapSize-height={map} shadow-bias={bias} shadow-normalBias={nb} shadow-radius={radius} shadow-camera-left={-box} shadow-camera-right={box} shadow-camera-top={box} shadow-camera-bottom={-box} shadow-camera-near={near} shadow-camera-far={far} /></>);
};
// ── the baked hands (scratchpad/f49_bake.ts: approved cast, posed by hands.js, passed by handcheck.js) ──
let HD = null, HB = null; const waiters = [];
const loadHands = () => { if (HD !== null) return; HD = false; const done = hold("hands"); Promise.all([fetch(staticFile("f49_hands/hands.json")).then((r) => r.json()), fetch(staticFile("f49_hands/hands.bin")).then((r) => r.arrayBuffer())]).then(([j, b]) => { HB = b; HD = j; waiters.splice(0).forEach((w) => w()); setTimeout(done, 60); }).catch((e) => { console.error("f49 hands FAIL " + e); done(); }); };
export const handInfo = (k) => HD && HD[k];
import { makeSkinMaterial } from "../people/human.js";
const handGeo = (k, s0) => once("hand" + k + s0, () => { const h = HD[k], g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(HB, h.pos, h.n * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(HB, h.nor, h.n * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(HB, h.uv, h.n * 2), 2)); 
  // the arm ends inside its sleeve: drop what lies deeper than 26 mm past the cuff, so the cut edge can never poke through the cloth
  const P0 = g.attributes.position.array, I = new Uint32Array(HB, h.idx, h.ni), A = V3(...h.elbow).sub(V3(...h.wrist)).normalize(), deep = (v) => (P0[v * 3] - h.wrist[0]) * A.x + (P0[v * 3 + 1] - h.wrist[1]) * A.y + (P0[v * 3 + 2] - h.wrist[2]) * A.z > s0 + 0.026, K = []; for (let i = 0; i < I.length; i += 3) if (!deep(I[i]) && !deep(I[i + 1]) && !deep(I[i + 2])) K.push(I[i], I[i + 1], I[i + 2]);
  g.setIndex(K); g.computeBoundingSphere(); return g; });
const handMat = (k) => once("handm" + k, () => { const m = makeSkinMaterial({ map: img(`f49_hands/${k}_color.jpg`), normalMap: img(`f49_hands/${k}_normal.jpg`, { srgb: false }), specMap: img(`f49_hands/${k}_spec.jpg`, { srgb: false }), normalScale: 0.8, specular: 0.5, roughHi: 0.66, roughLo: 0.42 }); m.side = THREE.DoubleSide; return m; });
/** a wrinkled cloth sleeve along the forearm, in the hand's own frame, fitted to the baked wrist: it starts `s0` metres past the wrist.
 *  style "shirt" = a white shirt cuff showing under a jacket sleeve, "knit" = a ribbed band, "plain" = a stitched cuff */
const sleeveGeo = (k, s0, len, r1, style) => once(`sl${k}${s0}|${len}|${r1}|${style}`, () => {
  const h = HD[k], w = V3(...h.wrist), e = V3(...h.elbow), A = e.clone().sub(w); A.normalize(); const X = V3(1, 0, 0).addScaledVector(A, -A.x).normalize(), Y = new THREE.Vector3().crossVectors(A, X).normalize(); if (Y.y < 0) Y.negate();
  const P0 = new Float32Array(HB, h.pos, h.n * 3), b = [9, -9, 9, -9], q = V3(0, 0, 0); for (let i = 0; i < h.n; i++) { q.set(P0[i * 3], P0[i * 3 + 1], P0[i * 3 + 2]).sub(w); const s = q.dot(A); if (s > s0 - 0.004 && s < s0 + 0.014) { const x = q.dot(X), y = q.dot(Y); b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x); b[2] = Math.min(b[2], y); b[3] = Math.max(b[3], y); } }
  const cx = (b[0] + b[1]) / 2, cy = (b[2] + b[3]) / 2, hx = (b[1] - b[0]) / 2, hy = (b[3] - b[2]) / 2, sd = k.length * 1.7, m = 72;
  const skin = (n, fn) => { const pos = [], uv = [], ix = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const a = (i / m) * Math.PI * 2, [s, c] = fn(j / n, a), t = clamp01((s - s0) / 0.2), g = t * t * (3 - 2 * t), rx = hx + (r1 * 1.05 - hx) * g + c, ry = hy + (r1 * 0.95 - hy) * g + c; const o = w.clone().addScaledVector(A, s).addScaledVector(X, cx * (1 - g) + Math.cos(a) * rx).addScaledVector(Y, cy * (1 - g) + Math.sin(a) * ry); pos.push(o.x, o.y, o.z); uv.push((i / m) * 2 * Math.PI * r1, s); }
    for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const p = j * (m + 1) + i, z = p + m + 1; ix.push(p, z, p + 1, p + 1, z, z + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  // cloth on an arm wrinkles in slanting creases that cross and die out, never in rings
  const cr = (x) => { const q = 0.5 + 0.5 * Math.sin(x); return q * q * q; }, fold = (s, a, t) => { const z = 0.30 + 0.70 * Math.min(1, t * 3), u = 0.55 + 0.45 * Math.cos(a - 0.9 + sd), v = 0.55 - 0.45 * Math.cos(a - 0.9 + sd); return z * (0.0040 * u * cr(s * 74 + a + 1.3 * Math.sin(a * 2 + sd) + sd * 2) + 0.0036 * v * cr(s * 61 - a + 1.1 * Math.sin(2 * a + 2.2) + sd) + 0.0014 * Math.sin(s * 33 + 2 * a + sd) + 0.0007 * Math.sin(s * 170 + 3 * a + 2 * Math.sin(a + s * 40)) - 0.0016); };
  // a tube with a rolled lip: inside wall → the lip → outside
  const lip = (from, c0, th, L, n, f = () => 0) => skin(n, (t, a) => (t < 0.06 ? [from + 0.02 * (1 - t / 0.06), c0] : t < 0.14 ? [from - th * 0.5 * Math.sin(((t - 0.06) / 0.08) * Math.PI), c0 + th * (0.5 - 0.5 * Math.cos(((t - 0.06) / 0.08) * Math.PI))] : [from + ((t - 0.14) / 0.86) * L, c0 + th + f(from + ((t - 0.14) / 0.86) * L, a, (t - 0.14) / 0.86)]));
  if (style === "shirt") return { cuff: lip(s0 - 0.013, 0.0014, 0.0018, 0.05, 40, (s, a) => 0.0005 * Math.sin(2 * a + sd)), main: lip(s0, 0.0042, 0.0024, len, 110, fold) };
  if (style === "knit") return { cuff: lip(s0, 0.001, 0.003, 0.046, 44, (s, a) => 0.0011 * Math.cos(36 * a) * Math.min(1, (s - s0) * 300)), main: skin(100, (t, a) => { const s = s0 + 0.04 + (len - 0.04) * t; return [s, 0.0015 + 0.0075 * Math.min(1, t * 14) + 1.25 * fold(s, a, t)]; }) };
  return { cuff: lip(s0, 0.0012, 0.0026, 0.036, 48, (s) => -0.0055 * clamp01((s - s0 - 0.0305) / 0.0045) + (Math.abs(s - s0 - 0.029) < 0.0012 || Math.abs(s - s0 - 0.004) < 0.001 ? -0.0006 : 0)), main: skin(100, (t, a) => { const s = s0 + 0.03 + (len - 0.03) * t; return [s, 0.0014 + 0.0045 * Math.min(1, t * 9) + fold(s, a, t) * clamp01(t * 6 - 0.15)]; }) };
});
/** hand + sleeve, fingertips at p, fingers pointing along (sin ry, cos ry) */
export const Hand = ({ k, p, ry = 0, rx = 0, cloth, cuffMat, s0 = 0.03, len = 0.44, r1 = 0.05, style = "plain" }) => {
  loadHands(); const [, up] = React.useState(0); React.useEffect(() => { if (!HD) waiters.push(() => up((n) => n + 1)); }, []);
  if (!HD) return null; const s = sleeveGeo(k, s0, len, r1, style);
  return (<group position={p} rotation={[rx, ry, 0, "YXZ"]}><mesh geometry={handGeo(k, s0)} material={handMat(k)} /><mesh geometry={s.main} material={cloth} /><mesh geometry={s.cuff} material={cuffMat || cloth} /></group>);
};
