// @ts-nocheck
// ★ V49 build 2, builder H — the files of the BUDGET corridor: carved height fields, their maps, the carpet, the CC0 cleaning bottles. Everything is loaded once per
//   process behind one delayRender; `useH50()` gives the set, or null until it is in (the frame is held until then and drawn again).
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const D = "tex/h50/", TEX = {   // name → [srgb, repeat, nearest]
  ...Object.fromEntries(["door", "casing", "wains", "wainn", "lock", "kick"].flatMap((n) => [["diff", 1], ["nor", 0], ["rough", 0]].map(([k, s]) => [`${n}_${k}`, [s, 0]]))),
  ...Object.fromEntries(["damask", "mould"].flatMap((n) => [["diff", 1], ["nor", 0], ["rough", 0]].map(([k, s]) => [`${n}_${k}`, [s, 1]]))),
  tuft_h: [0, 1], tuft_nor: [0, 1], paper_nor: [0, 1], "carpet.png": [1, 0, 1],
};
const MODELS = ["all_purpose_cleaner", "bleach_bottle", "multi_cleaner_bottle", "multi_cleaner_5_litre", "drain_cleaner", "plastic_bottle_gallon", "plastic_broom", "WetFloorSign_01"];
let _A = null, _p = null;
const loadAll = () => (_p ??= (async () => {
  const L = new THREE.TextureLoader(), G = new GLTFLoader(), tex = {}, model = {}, grid = {};
  const dim = await fetch(staticFile(D + "grids.json")).then((r) => r.json());
  await Promise.all([
    ...Object.entries(TEX).map(([n, [srgb, rep, near]]) => L.loadAsync(staticFile(D + (n.includes(".") ? n : n + ".jpg"))).then((t) => { t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; if (near) { t.magFilter = THREE.NearestFilter; t.premultiplyAlpha = false; } t.needsUpdate = true; tex[n.replace(".png", "")] = t; })),
    ...Object.entries(dim).filter(([n]) => n !== "mould").map(([n, d]) => fetch(staticFile(D + n + ".i16")).then((r) => r.arrayBuffer()).then((b) => { grid[n] = { n: d[0], m: d[1], h: new Int16Array(b) }; })),
    ...MODELS.map((n) => G.loadAsync(staticFile(`m50/${n}/${n}.gltf`)).then((g) => { g.scene.updateMatrixWorld(true); model[n] = g.scene; })),
  ]);
  return (_A = { tex, model, grid });
})());
export const useH50 = () => {
  const [ok, setOk] = useState(!!_A), advance = useThree((s) => s.advance);
  useEffect(() => { if (_A) return undefined; const h = delayRender("h50 corridor files", { timeoutInMilliseconds: 230000 });
    loadAll().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("h50 files", e); continueRender(h); }); return undefined; }, []);
  return ok ? _A : null;
};
/** a carved field as a mesh: width w and height h (m), its foot on y = 0, front toward +z; the relief comes from the baked heights, all the shading from the normal map (the
 *  vertex normals stay flat). dec = keep every dec-th point; skirt = how far the rim is carried back (m); hole(x, y) = leave these triangles out */
export const relief = (G, w, h, { dec = 1, skirt = 0, hole = null } = {}) => {
  const pick = (n) => { const l = []; for (let i = 0; i < n - 1; i += dec) l.push(i); l.push(n - 1); return l; }, R = pick(G.n), C = pick(G.m), a = R.length, b = C.length, P = [], N = [], U = [], I = [];
  for (const r of R) for (const c of C) { P.push((c / (G.m - 1) - 0.5) * w, (1 - r / (G.n - 1)) * h, G.h[r * G.m + c] / 1e5); N.push(0, 0, 1); U.push(c / (G.m - 1), 1 - r / (G.n - 1)); }
  for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { const k = i * b + j; if (hole) { const x = (P[k * 3] + P[(k + b + 1) * 3]) / 2, y = (P[k * 3 + 1] + P[(k + b + 1) * 3 + 1]) / 2; if (hole(x, y)) continue; } I.push(k, k + b, k + 1, k + 1, k + b, k + b + 1); }
  if (skirt) { const rim = [...Array.from({ length: b }, (_, j) => [j, 0, 1]), ...Array.from({ length: a }, (_, i) => [i * b + b - 1, 1, 0]), ...Array.from({ length: b }, (_, j) => [(a - 1) * b + b - 1 - j, 0, -1]), ...Array.from({ length: a }, (_, i) => [(a - 1 - i) * b, -1, 0])]; const s = P.length / 3; rim.forEach(([k, nx, ny]) => { for (const z of [0, 1]) { P.push(P[k * 3], P[k * 3 + 1], z ? -skirt : P[k * 3 + 2]); N.push(nx, ny, 0); const q = z ? skirt * 0.33 : 0; U.push(U[k * 2] - (nx * q) / w, U[k * 2 + 1] - (ny * q) / h); } }); /* the picture runs a little way back in: the grain stays upright on the rim */ for (let i = 0; i < rim.length - 1; i++) { const k = s + i * 2; I.push(k, k + 2, k + 1, k + 2, k + 3, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
};
const _m = {};
/** the material of one baked set: diff + nor + rough */
export const setMat = (A, n, o = {}, key = "") => (_m[n + key] ??= new (o.phys === false ? THREE.MeshStandardMaterial : THREE.MeshPhysicalMaterial)({ map: A.tex[n + "_diff"], normalMap: A.tex[n + "_nor"], roughnessMap: A.tex[n + "_rough"], roughness: 1, metalness: 0, envMapIntensity: 0.8, ...Object.fromEntries(Object.entries(o).filter(([k]) => k !== "phys")) }));
/** a set that repeats every w × h metres over a metre-UV geometry */
export const tileMat = (A, n, w, h, o = {}, key = "") => (_m["t" + n + key] ??= (() => { const c = (k) => { const t = A.tex[`${n}_${k}`].clone(); t.repeat.set(1 / w, 1 / h); t.needsUpdate = true; return t; }; return new THREE.MeshStandardMaterial({ map: c("diff"), normalMap: c("nor"), roughnessMap: c("rough"), roughness: 1, envMapIntensity: 0.6, ...o }); })());
/** a copy of a loaded model whose materials are ours to tune: tune(material, name) */
export const model = (A, n, tune) => { const g = A.model[n].clone(true); g.traverse((q) => { if (q.isMesh) { q.material = q.material.clone(); q.castShadow = q.receiveShadow = true; tune?.(q.material, q.name); } }); return g; };
/** the corridor's key light: one spot with a fine shadow map, so that a sheet of paper has its shadow */
export const Key = ({ p, to, i, color, angle, pen, dist }) => { const o = useMemo(() => { const t = new THREE.Object3D(); t.position.set(...to); return t; }, []); return <><primitive object={o} /><spotLight position={p} target={o} intensity={i} color={color} angle={angle} penumbra={pen} distance={dist} decay={2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.00012} shadow-normalBias={0.0016} shadow-radius={2.2} shadow-camera-near={0.6} shadow-camera-far={5} /></>; };
