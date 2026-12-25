// @ts-nocheck
// ★ V49 HOOK v2 — THE GIANT PENNY and what it does to the street: the coin (our own penny, wet, with metal grain), the crushed track behind it, the spray and
//   the ring waves at its foot, flying grit, and the roof sign AVENGERS: / DOOMSDAY with the bulb counter that reaches $1,000,000,000.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { coinMats, Penny } from "./a49_coin";
import { Mesher, Lm, mats, rb, canvasTex, rnd, tx, softTex, smokeTex, addM, Add } from "./a49_kit";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GLYPH } from "./a51_glyphs";
import { FR } from "./a49_lay";
import { TM, G, SG, giant, track, counter2, lampK, HOLD, sst, cl } from "./a51_lay";

const mc = new Map(), once = (k, fn) => { if (!mc.has(k)) mc.set(k, fn()); return mc.get(k); }, merge = (l) => mergeGeometries(l.map((g) => (g.index ? g.toNonIndexed() : g)));
/** raised Figtree capitals: a bevelled solid, centred on x, baseline at y 0, back on z 0 */
export const letters = (s, em, depth, bevel = 0.0012, track = 0) => once(`KL${s}${em}${depth}${bevel}${track}`, () => {
  const G = []; let x = 0; const area = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i].x * q.y - q.x * p[i].y; } return a / 2; };
  for (const ch of s) { const g = GLYPH[ch]; const C = g.c.map((k) => { const o = []; for (let i = 0; i < k.length; i += 2) o.push(new THREE.Vector2(x + k[i] * em, k[i + 1] * em)); return o; }); if (C.length) { const big = C.map(area), sg = Math.sign(big.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0)); const sh = C.filter((_, i) => Math.sign(big[i]) === sg).map((o) => new THREE.Shape(o)); C.forEach((o, i) => { if (Math.sign(big[i]) !== sg) sh[0].holes.push(new THREE.Path(o)); }); G.push(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 4 })); } x += (g.w + track) * em; }
  const m = merge(G); m.translate(-(x - track * em) / 2, 0, 0); return m;
});
// ── the light the giant sees: a night street with the premiere's floodlights in front of it ──────────────────────────────────────────────
const _E = new WeakMap();
const nightEnv = (gl) => {
  if (_E.has(gl)) return _E.get(gl);
  const s = new THREE.Scene(), add = (c, k, p, w, h) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); q.position.set(...p); q.lookAt(0, 0, 0); s.add(q); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: "#1C2744", side: THREE.BackSide })));
  add("#FFE3BC", 7.2, [-7, 6.2, 8.5], 5.2, 3.4); add("#FFC78E", 3.6, [9, 3.6, -8.6], 8, 5.4); add("#FFDDB0", 7, [11, 6, -4.5], 2.6, 2.0); add("#FFD6A4", 5.2, [7.6, 4.4, 8.6], 3.2, 3.0); add("#FFCB92", 3.0, [10.5, 3.4, 1.8], 6.5, 3.6); add("#FFE0B8", 6.5, [11, 6.4, 4.5], 2.6, 1.6); add("#FFC890", 1.5, [0, 1.2, 12], 13, 3.2); add("#7FA6F2", 1.5, [0, 10, 5], 12, 5); add("#FF9A44", 5.5, [0, 3.2, -10], 9, 5); add("#6F98F0", 2.2, [-11, 3, -2], 2.4, 8); add("#FFB060", 2.4, [11, 2, -1], 2, 7); add("#2A1A12", 1, [0, -7, 0], 18, 18);
  const p = new THREE.PMREMGenerator(gl), t = p.fromScene(s, 0.012).texture; p.dispose(); _E.set(gl, t); return t;
};
let _mk = null;
const giantMats = (gl) => (_mk ??= (() => { const b = coinMats(gl), env = nightEnv(gl), gn = tx("Metal009", "nor_gl", 0.16), o = {};
  for (const k in b) { const m = b[k].clone(); m.envMap = env; m.envMapIntensity = k === "e" ? 1.0 : 1.22; m.userData = {};
    // metal grain, fine scratches and running rain on top of the relief: the size of a house shows its surface
    m.onBeforeCompile = (s) => { s.uniforms.tG = { value: gn }; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOb;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOb = position;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vOb; uniform sampler2D tG; float g51h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float g51n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(g51h(i), g51h(i + vec2(1., 0.)), f.x), mix(g51h(i + vec2(0., 1.)), g51h(i + vec2(1., 1.)), f.x), f.y); }`)
        .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>\n{ float a = g51n(vOb.xy * 5.0 + 3.0) * 0.6 + g51n(vOb.xy * 23.0) * 0.4; roughnessFactor = clamp(roughnessFactor * (0.72 + 0.5 * a), 0.1, 1.0); }`)
        .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n{ vec3 q = texture2D(tG, vOb.xy * 5.5).xyz * 2.0 - 1.0; vec2 sc = vec2(g51n(vec2(vOb.x * 9.0 + vOb.y * 240.0, vOb.y * 3.0)) - 0.5, g51n(vec2(vOb.y * 7.0 - vOb.x * 200.0, vOb.x * 2.0)) - 0.5); normal = normalize(normal + 0.10 * vec3(q.xy, 0.0) + 0.05 * vec3(sc, 0.0)); }`)
        .replace("#include <color_fragment>", `#include <color_fragment>\n{ float g = g51n(vOb.xy * 2.3 + 11.0) * 0.55 + g51n(vOb.xy * 11.0) * 0.45; diffuseColor.rgb *= 0.74 + 0.42 * g; }`); };
    m.customProgramCacheKey = () => "a51giant" + (k === "e" ? "e" : "f"); o[k] = m; }
  return o; })());
/** world matrix of the coin (units = radii): stands on its rim, heading h, leaning th toward its reverse side, rolled by `roll` */
export const giantMatrix = (q) => {
  const d = [Math.cos(q.h), 0, Math.sin(q.h)], n = [Math.sin(q.h), 0, -Math.cos(q.h)], s = Math.sin(q.th), c = Math.cos(q.th), N = new THREE.Vector3(n[0] * c, -s, n[2] * c), U = new THREE.Vector3(n[0] * s, c, n[2] * s), X = new THREE.Vector3(-d[0], 0, -d[2]);
  const m = new THREE.Matrix4().makeBasis(X, U, N).multiply(new THREE.Matrix4().makeRotationZ(q.roll)); m.scale(new THREE.Vector3(G.R, G.R, G.R)); m.setPosition(q.x + U.x * G.R, G.y0 + U.y * G.R + G.T * Math.abs(s) * 0.98, q.z + U.z * G.R); return m;
};
export const Giant = ({ f }) => {
  const gl = useThree((s) => s.gl), M = useMemo(() => giantMats(gl), [gl]), m = giantMatrix(giant(f));
  return <group matrixAutoUpdate={false} matrix={m}><Penny mats={M} order={3} /></group>;
};

// ── the crushed track: asphalt broken along the line the rim has run over ─────────────────────────────────────────────────────────────────
const crackTex = () => canvasTex("a51_crack", 1024, 4096, (c, w, h) => {
  c.clearRect(0, 0, w, h); const cx = w / 2;
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(8,9,14,0)"); g.addColorStop(0.36, "rgba(8,9,14,.55)"); g.addColorStop(0.5, "rgba(4,5,9,.96)"); g.addColorStop(0.64, "rgba(8,9,14,.55)"); g.addColorStop(1, "rgba(8,9,14,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const run = (x, y, a, L, wd, dep) => { let px = x, py = y; const seg = 9; for (let i = 0; i < seg; i++) { const t = i / seg, nx = px + Math.cos(a) * (L / seg), ny = py + Math.sin(a) * (L / seg); c.lineWidth = Math.max(1.2, wd * (1 - t)); c.strokeStyle = "rgba(3,4,8,.95)"; c.beginPath(); c.moveTo(px, py); c.lineTo(nx, ny); c.stroke(); c.lineWidth = Math.max(0.8, wd * 0.35 * (1 - t)); c.strokeStyle = "rgba(170,186,214,.5)"; c.beginPath(); c.moveTo(px + wd * 0.55, py + 1); c.lineTo(nx + wd * 0.5, ny + 1); c.stroke(); if (dep && rnd(x * 3 + y + i * 7.7) < 0.42) run(nx, ny, a + (rnd(i * 3.1 + y) - 0.5) * 2.1, L * 0.42, wd * 0.55, dep - 1); a += (rnd(i * 5.3 + x + y * 0.7) - 0.5) * 0.95; px = nx; py = ny; } };
  for (let i = 0; i < 74; i++) { const y = (i + rnd(i)) * (h / 74), s = i % 2 ? 1 : -1; run(cx + s * 40, y, s > 0 ? (rnd(i * 3) - 0.5) * 1.3 : Math.PI + (rnd(i * 3) - 0.5) * 1.3, 180 + 270 * rnd(i * 7), 6 + 9 * rnd(i * 5), 2); }
  for (let i = 0; i < 620; i++) { const u = (rnd(i * 1.7) + rnd(i * 2.9) - 1), x = cx + u * 260, y = rnd(i * 4.3) * h, r = 4 + 17 * rnd(i * 6.1); c.fillStyle = i % 3 ? "rgba(58,66,84,.95)" : "rgba(98,110,134,.9)"; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k * 1.047 + rnd(i + k), R = r * (0.6 + 0.6 * rnd(i * 9 + k)); c[k ? "lineTo" : "moveTo"](x + R * Math.cos(a), y + R * Math.sin(a) * 0.8); } c.closePath(); c.fill(); c.fillStyle = "rgba(0,0,0,.4)"; c.fillRect(x - r * 0.5, y + r * 0.55, r, 2); }
});
const TRK = (() => { const L = []; for (let f = -11; f <= 84; f += 1) { const q = giant(f); L.push([q.x, q.z, q.h, track(f)]); } return L; })();
export const Track = ({ f }) => {
  const o = useMemo(() => {
    const hw = 1.25, g = new THREE.BufferGeometry(), P = [], U = [], S = [], I = []; TRK.forEach(([x, z, h, s], i) => { const nx = Math.sin(h), nz = -Math.cos(h); for (const k of [-1, 1]) { P.push(x + nx * hw * k, 0, z + nz * hw * k); U.push(k < 0 ? 0 : 1, s / 10); S.push(s); } if (i) { const a = i * 2 - 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("aS", new THREE.Float32BufferAttribute(S, 1)); g.setAttribute("normal", new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(I);
    const t = crackTex(); t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; const u = { uS: { value: 0 } }, m = new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.62, polygonOffset: true, polygonOffsetFactor: -4, side: THREE.DoubleSide });
    m.onBeforeCompile = (s) => { s.uniforms.uS = u.uS; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aS; varying float vS5;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS5 = aS;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vS5; uniform float uS;").replace("#include <map_fragment>", "#include <map_fragment>\nfloat bh = uS + 0.25 - vS5, ed = abs(vMapUv.x - 0.5) * 2.0; diffuseColor.a *= smoothstep(0.0, 0.5, bh) * smoothstep(1.0, 0.82, ed) * (1.0 - smoothstep(0.35 + 0.65 * clamp(bh * 0.8, 0.0, 1.0), 0.42 + 0.7 * clamp(bh * 0.8, 0.0, 1.0), ed));"); };
    const e = new THREE.Mesh(g, m); e.position.y = FR.street + 0.007; e.renderOrder = 2; e.receiveShadow = true; e.frustumCulled = false; e.userData = { noMirror: true, noShadow: true }; return { e, u };
  }, []); o.u.uS.value = track(f); return <primitive object={o.e} />;
};

// ── what flies: chunks of asphalt (instanced stones), sheets of water, mist, ring waves ─────────────────────────────────────────────────────
const NS = 210, born = (i) => -8 + 84 * rnd(i * 3.17);
export const Grit = ({ f }) => {
  const o = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.72 + 0.5 * rnd(Math.round(p.getX(i) * 91 + p.getY(i) * 57 + p.getZ(i) * 23)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); } g.computeVertexNormals(); const e = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#5A6478", roughness: 0.72, flatShading: true }), NS); e.frustumCulled = false; e.castShadow = true; return e; }, []), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  for (let i = 0; i < NS; i++) { const b = born(i), t = (f - b) / 30, r = (k) => rnd(i * 13.7 + k * 3.1), q = giant(b), s = i % 2 ? 1 : -1, nx = Math.sin(q.h) * s, nz = -Math.cos(q.h) * s, v = 1.0 + 3.2 * r(1), vy = 1.6 + 3.6 * r(2), back = -0.6 - 1.6 * r(3), K = 0.018 + 0.05 * Math.pow(r(4), 2.4), T1 = (2 * vy) / 9.81, tt = Math.min(t, T1), slide = Math.max(0, Math.min(0.35, t - T1)) * 0.5;
    if (t < 0) { M.makeScale(0, 0, 0); o.setMatrixAt(i, M); continue; }
    const D = tt + slide; M.compose(new THREE.Vector3(q.x + nx * (0.3 + v * D) + Math.cos(q.h) * back * D, FR.street + K * 0.5 + Math.max(0, vy * tt - 4.905 * tt * tt), q.z + nz * (0.3 + v * D) + Math.sin(q.h) * back * D), Q.setFromEuler(E.set(r(5) * 6 + 9 * r(6) * D, r(7) * 6, 11 * r(8) * D)), new THREE.Vector3(K, K, K)); o.setMatrixAt(i, M); }
  o.instanceMatrix.needsUpdate = true; return <primitive object={o} />;
};
const NW = 420;
export const Spray = ({ f }) => {   // droplets thrown up both sides of the rim, each a short bright streak along its own path
  const o = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(NW * 12), 3)); const u = new Float32Array(NW * 8), c = new Float32Array(NW * 12), ix = []; for (let i = 0; i < NW; i++) { u.set([0, 0, 1, 0, 1, 1, 0, 1], i * 8); ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); } g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.setIndex(ix); const e = new THREE.Mesh(g, addM({ map: softTex(), vertexColors: true, color: "#FFFFFF", fog: true })); e.frustumCulled = false; e.renderOrder = 7; e.userData = { noShadow: true }; return { e, g }; }, []);
  const P = o.g.attributes.position.array, C = o.g.attributes.color.array, cam = useThree((s) => s.camera);
  for (let i = 0; i < NW; i++) { const life = 24 + 14 * rnd(i * 2.3), per = 40, k = Math.floor((f - i * 0.1905 * 0.5) / per), b = k * per + i * 0.1905 * 0.5, r = (n) => rnd(i * 7.7 + n * 3.3 + k * 17.1), v0 = Math.min(1, track(b) - track(b - 1) > 0 ? ((track(b) - track(b - 1)) * 30) / 6 : 0), t = (f - b) / 30; let a = 0;
    if (b > -11 && b < 80 && f - b < life && v0 > 0.05) { const q = giant(b), s = i % 2 ? 1 : -1, nx = Math.sin(q.h) * s, nz = -Math.cos(q.h) * s, v = (0.8 + 3.0 * r(1)) * v0, vy = (1.8 + 4.2 * r(2) * r(6)) * v0, fw = (0.5 - 2.2 * r(3)) * v0, pos = (tt) => [q.x + nx * (0.32 + v * tt) + Math.cos(q.h) * fw * tt, FR.street + 0.03 + vy * tt - 4.905 * tt * tt, q.z + nz * (0.32 + v * tt) + Math.sin(q.h) * fw * tt], p = pos(t), p0 = pos(Math.max(0, t - 0.028));
      if (p[1] > FR.street) { const dx = p[0] - p0[0], dy = p[1] - p0[1], dz = p[2] - p0[2], cx = p[0] - cam.position.x, cy = p[1] - cam.position.y, cz = p[2] - cam.position.z; let sx = dy * cz - dz * cy, sy = dz * cx - dx * cz, sz = dx * cy - dy * cx; const l = Math.hypot(sx, sy, sz) || 1, w = 0.012 + 0.03 * r(4); sx *= w / l; sy *= w / l; sz *= w / l; P.set([p0[0] - sx, p0[1] - sy, p0[2] - sz, p0[0] + sx, p0[1] + sy, p0[2] + sz, p[0] + sx, p[1] + sy, p[2] + sz, p[0] - sx, p[1] - sy, p[2] - sz], i * 12); a = 0.85 * sst(f - b, 0, 2) * (1 - sst(f - b, life * 0.5, life)); } }
    if (!a) P.fill(0, i * 12, i * 12 + 12); for (let k2 = 0; k2 < 4; k2++) { C[i * 12 + k2 * 3] = a; C[i * 12 + k2 * 3 + 1] = a * 0.86; C[i * 12 + k2 * 3 + 2] = a * 0.72; } }
  o.g.attributes.position.needsUpdate = o.g.attributes.color.needsUpdate = true; return <primitive object={o.e} />;
};
const ringTex = () => canvasTex("a51_ring", 512, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x - w / 2, y - h / 2) / (w / 2), v = Math.exp(-Math.pow((d - 0.9) * 26, 2)) + 0.5 * Math.exp(-Math.pow((d - 0.78) * 24, 2)) + 0.25 * Math.exp(-Math.pow((d - 0.66) * 22, 2)), k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * Math.min(1, v); } c.putImageData(im, 0, 0); });
export const Waves = ({ f }) => <>{Array.from({ length: 9 }, (_, i) => { const b = 2 + i * 9.5, t = f - b; if (t < 0 || t > 34) return null; const q = giant(b), r = 0.8 + 0.16 * t; return <Add key={i} p={[q.x, FR.street + 0.012, q.z]} r={[-Math.PI / 2, 0, 0]} s={[2 * r, 2 * r, 1]} map={ringTex()} color="#FFC890" o={0.26 * sst(t, 0, 3) * (1 - sst(t, 8, 34))} order={3} nm />; })}
  {Array.from({ length: 12 }, (_, i) => { const b = -10 + i * 7.2, t = f - b; if (t < 0 || t > 40) return null; const q = giant(b), s = i % 2 ? 1 : -1, u = t / 40, r = 1.2 + 3.4 * u; return <Add key={"m" + i} p={[q.x + Math.sin(q.h) * s * (0.5 + 1.1 * u), FR.street + 0.45 + 0.7 * u, q.z - Math.cos(q.h) * s * (0.5 + 1.1 * u)]} r={[0, 0, i * 1.7 + u]} s={[r, r * 0.72, 1]} map={smokeTex()} color="#B79A86" o={0.2 * sst(t, 0, 5) * (1 - sst(t, 14, 40))} order={6} />; })}</>;

// ── the roof sign ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const E = (color, k) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), fog: false }); m.userData = { cast: false, recv: false }; return m; };
const steel = () => { const m = new Mesher(), W = SG.w / 2 + 0.35, zb = SG.z - 1.0; for (let i = 0; i <= 8; i++) { const x = -W + (i * 2 * W) / 8; rb(m, "iron", [x, (16.3 + SG.y1) / 2, zb], [0.13, SG.y1 - 16.3 + 0.2, 0.13], "#5E6A80", { rad: 0.02 }); rb(m, "iron", [x, 17.9, zb - 1.2], [0.1, 0.1, 2.6], "#5E6A80"); if (i < 8) for (const [y0, y1] of [[17.0, 19.8], [19.8, 22.6], [22.6, 25.3]]) { const w = (2 * W) / 8, L = Math.hypot(w, y1 - y0), a = Math.atan2(y1 - y0, w) * (i % 2 ? 1 : -1); rb(m, "iron", [x + w / 2, (y0 + y1) / 2, zb - 0.03], [L, 0.06, 0.06], "#4C576B", { r: [0, 0, a] }); } }
  for (const y of [17.75, 19.78, 20.75, 23.0, 23.3, 25.45]) rb(m, "iron", [0, y, zb + 0.08], [2 * W + 0.3, 0.13, 0.13], "#5E6A80", { rad: 0.02 });
  rb(m, "iron", [0, 16.98, SG.z - 0.35], [2 * W, 0.05, 0.9], "#4C576B"); for (let i = 0; i < 40; i++) rb(m, "iron", [-W + (i + 0.5) * ((2 * W) / 40), 17.22, SG.z + 0.08], [0.03, 0.46, 0.03], "#5E6A80"); rb(m, "iron", [0, 17.46, SG.z + 0.08], [2 * W, 0.04, 0.04], "#5E6A80");
  rb(m, "navy", [0, SG.ct.y + 0.1, SG.z - 0.55], [SG.w + 0.5, SG.ct.h + 0.06, 0.34], "#FFFFFF", { rad: 0.05 }); for (const [x, y, w, h] of [[0, SG.ct.y + 0.1 + SG.ct.h / 2, SG.w + 0.7, 0.13], [0, SG.ct.y + 0.1 - SG.ct.h / 2, SG.w + 0.7, 0.13], [-(SG.w + 0.55) / 2, SG.ct.y + 0.1, 0.13, SG.ct.h], [(SG.w + 0.55) / 2, SG.ct.y + 0.1, 0.13, SG.ct.h]]) rb(m, "brass", [x, y, SG.z - 0.4], [w, h, 0.34], "#FFFFFF", { rad: 0.03 }); return m; };
const DIG = 1.55;   // em of the counter's figures
export const RoofSign = ({ f }) => {
  const o = useMemo(() => { const g = new THREE.Group(); g.add(steel().build(mats())); const side = new THREE.MeshStandardMaterial({ color: "#152A55", roughness: 0.42, metalness: 0.35 }), face = E("#FFE9C4", 1.5), rim = E("#FF9A3C", 0.9), dig = E("#FFC25E", 1.6), off = new THREE.MeshStandardMaterial({ color: "#23304C", roughness: 0.5 });
    for (const [s, y, tr] of [["AVENGERS:", SG.av, 0.03], ["DOOMSDAY", SG.dd, 0.045]]) { const b = new THREE.Mesh(letters(s, SG.em, 0.46, 0.05, tr), side); b.position.set(0, y, SG.z - 0.62); b.castShadow = true; g.add(b); const r = new THREE.Mesh(letters(s, SG.em, 0.03, 0.028, tr), rim); r.position.set(0, y, SG.z - 0.12); g.add(r); const l = new THREE.Mesh(letters(s, SG.em, 0.03, 0.0, tr), face); l.position.set(0, y, SG.z - 0.06); g.add(l); for (const q of [r, l]) q.userData = { noShadow: true }; }
    const cells = ["$", "1", ",", "0", "0", "0", ",", "0", "0", "0", ",", "0", "0", "0"], wd = (c) => (c === "," ? 0.46 : 1.02), tot = cells.reduce((a, c) => a + wd(c), 0), k = (SG.w - 0.2) / tot; let x = -(SG.w - 0.2) / 2; const D = cells.map((c, i) => { const w = wd(c) * k, q = { c, x: x + w / 2, i }; x += w; const e = new THREE.Mesh(letters(c, DIG, 0.05, 0, 0), dig); e.position.set(q.x, SG.ct.y + 0.1 - 0.35 * DIG, SG.z - 0.34); e.userData = { noShadow: true }; const u = new THREE.Mesh(letters(c === "," ? "," : "8", DIG, 0.02, 0, 0), off); u.position.set(q.x, SG.ct.y + 0.1 - 0.35 * DIG, SG.z - 0.37); u.userData = { noShadow: true }; g.add(e); return { ...q, e }; });
    return { g, D, face, dig, rim }; }, []);
  // the figures: ten places that roll; "$" sits before the first lit figure
  const v = Math.floor(counter2(f)), s = String(v).padStart(10, " "), full = v >= 1e9, pl = [1, 3, 4, 5, 7, 8, 9, 11, 12, 13], ch = Array(14).fill(null); pl.forEach((c, i) => { if (s[i] !== " ") ch[c] = s[i]; }); ch[6] = ch[10] = ","; if (full) { ch[2] = ","; ch[0] = "$"; } else ch[1] = "$";
  o.D.forEach((d, i) => { d.e.visible = !!ch[i]; if (ch[i]) d.e.geometry = letters(ch[i], DIG, 0.05, 0, 0); });
  const pop = full ? Math.exp(-(f - TM.billion) / 9) : 0, k = lampK(f); o.dig.color.set("#FFC25E").multiplyScalar(1.35 + (full ? 0.55 : 0) + 1.2 * pop); o.face.color.set("#FFE9C4").multiplyScalar(1.5 * (0.7 + 0.3 * k) + 0.35 * pop); o.rim.color.set("#FF9A3C").multiplyScalar(0.9 * k);
  return <group><primitive object={o.g} /><Add p={[0, 22.4, SG.z + 0.1]} s={[22, 11, 1]} map={softTex()} color="#FF9238" o={0.26 * k + 0.1 * pop} order={4} /><Add p={[0, SG.ct.y, SG.z + 0.12]} s={[20, 4.4, 1]} map={softTex()} color="#FFAE48" o={0.2 + 0.5 * pop} order={4} /></group>;
};
export { cl, HOLD };
