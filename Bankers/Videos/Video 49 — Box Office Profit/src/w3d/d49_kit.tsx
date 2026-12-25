// @ts-nocheck
// ★ V49 builder D — shared kit for the effects soundstage and the rooftop: one owner for fog / background / environment (handed back on the
//   cut), PBR materials for merged geometry (vertex-tinted, made on first use), the baked people (scratchpad/d49_bake.ts → public/d49_people),
//   the camera pose of a glide per frame, small geometry helpers.
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Mesher, Lm } from "./town_parts";
import { T, TN, D48Redraw, txt, FIG } from "./d48_pbr";
import { canvasTex, rnd, lerp, clamp01, smoother } from "./kit";
import { makeSkinMaterial, makeClothMaterial, makeHairMaterials } from "../people/human.js";
import { makeCast } from "../people/cast.js";
export { Mesher, Lm, T, TN, D48Redraw, txt, FIG, canvasTex, rnd, lerp, clamp01, smoother };
export const sm = (t) => { const x = clamp01(t); return x * x * (3 - 2 * x); };

// ── fog, sky colour and environment: owned while the camera stands at this place, handed back on the cut ─────────────────────────────
const HOUSE_I = 0.55; const _env = {};
const houseEnv = (gl) => { if (!_env.house) { const pm = new THREE.PMREMGenerator(gl); _env.house = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); } return _env.house; };
export const Air = ({ id, fog, density, sky, envI = 0.6, envScene, f, from, to }) => {
  const { gl } = useThree();
  const mine = useMemo(() => { if (!_env[id]) { const pm = new THREE.PMREMGenerator(gl); _env[id] = pm.fromScene(envScene(), 0.03).texture; pm.dispose(); } return _env[id]; }, []);
  const live = useRef(f); live.current = f;
  // the picture of a cut at `from` is first seen on from + 1 and last on `to` (the next station's cut frame still shows this place)
  useFrame(({ scene }) => {
    const g = live.current;
    if (g > from && g <= to) { scene.fog = new THREE.FogExp2(fog, density); scene.background = new THREE.Color(sky); scene.environment = mine; scene.environmentIntensity = envI; }
    else if (scene.environment === mine) { scene.environment = houseEnv(gl); scene.environmentIntensity = HOUSE_I; }
  }, -2);
  const { scene } = useThree();
  useEffect(() => () => { if (scene.environment === mine) { scene.environment = houseEnv(gl); scene.environmentIntensity = HOUSE_I; } }, []);
  return null;
};
/** a room of flat emitters for the environment map: [[pos, size, colour, intensity]] */
export const envRoom = (list) => () => { const s = new THREE.Scene(), g = new THREE.BoxGeometry(1, 1, 1); for (const [p, z, c, k] of list) { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); m.scale.set(...z); s.add(m); } return s; };

// ── materials for merged geometry (made when first used, so a station loads only its own maps) ─────────────────────────────────────
const V = { vertexColors: true };
const P = (n, tile, o = {}) => T(n, tile, { ...o, extra: { ...V, ...(o.extra || {}) } });
const N = (n, tile, o = {}) => { const m = TN(n, tile, "#FFFFFF", { ...o, _: "d49" }).clone(); m.vertexColors = true; return m; };
const DEF = {
  brickR: () => P("red_brick_03", 1.25, { ns: 1.3 }), brickD: () => P("brown_brick_02", 1.3, { ns: 1.2 }), brickK: () => P("dark_brick_wall", 1.3, { ns: 1.2 }),
  conc: () => P("concrete_floor_worn_001", 2.4, { rough: 1.05 }), concS: () => P("painted_plaster_wall", 2.0, { ns: 1.3 }), stone: () => P("sandstone_blocks_04", 2.2), slab: () => P("painted_plaster_wall", 1.3, { ns: 1.4 }),
  mbrickR: () => P("red_brick_03", 5.2, { ns: 1.5 }), mbrickD: () => P("brown_brick_02", 5.6, { ns: 1.4 }), mbrickK: () => P("dark_brick_wall", 5.2, { ns: 1.4 }), mstone: () => P("sandstone_blocks_04", 9, { ns: 1.3 }), mconc: () => P("painted_plaster_wall", 9, { ns: 1.2 }), mroof: () => P("gravel_floor_02", 7, { ns: 1 }),
  asphalt: () => P("asphalt_02", 9), gravel: () => P("gravel_floor_02", 1.5, { ns: 1.6 }), tar: () => P("clean_asphalt", 1.6, { rough: 0.7, ns: 1.4, env: 1 }),
  ply: () => P("wood_table_001", 1.4, { rough: 0.9 }), plank: () => P("rough_wood", 1.0, { ns: 1.4 }), wood: () => P("grey_oak_veneer_01", 0.7, { rough: 0.8 }),
  cast: () => N("concrete_floor_02", 0.8, { rough: 0.95, ns: 1.3 }),
  paint: () => N("painted_plaster_wall", 0.9, { rough: 0.6, ns: 0.5 }), iron: () => N("painted_plaster_wall", 0.5, { rough: 0.55, metal: 0.35, ns: 0.35 }), rust: () => N("concrete_floor_02", 0.6, { rough: 0.9, metal: 0.2, ns: 0.9 }),
  alu: () => N("Metal009", 0.5, { rough: 0.42, metal: 0.8, ns: 0.4, env: 1.2 }), galv: () => N("concrete_floor_02", 0.8, { rough: 0.55, metal: 0.7, ns: 0.25, env: 1 }), plate: () => P("DiamondPlate008A", 0.6, { metal: 0.6, rough: 0.7 }),
  shutter: () => P("painted_metal_shutter", 1.4, { metal: 0.3 }), corr: () => N("box_profile_metal_sheet", 1.6, { rough: 0.6, metal: 0.4 }),
  fabric: () => N("rough_linen", 0.35, { rough: 1, ns: 1.2 }), vinyl: () => N("brown_leather", 0.7, { rough: 0.55, ns: 0.8 }),
  rubber: () => new THREE.MeshStandardMaterial({ ...V, roughness: 0.85 }), gloss: () => new THREE.MeshPhysicalMaterial({ ...V, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
  glass: () => new THREE.MeshStandardMaterial({ ...V, roughness: 0.1, metalness: 0.55, envMapIntensity: 1.5 }),
  lamp: () => { const m = new THREE.MeshBasicMaterial({ ...V, toneMapped: false, fog: false }); m.userData.cast = false; return m; },
};
const _M = {};
export const mats = new Proxy(DEF, { get: (_, k) => (_M[k] ??= (DEF[k] ? DEF[k]() : undefined)) });
export const built = (fn, extra) => { const m = new Mesher(); fn(m); const o = extra ? new Proxy({}, { get: (_, k) => extra[k] ?? mats[k] }) : mats; const g = m.build(o); g.traverse((q) => { if (q.isMesh && q.material.isMeshBasicMaterial) q.userData.noShadow = true; }); return g; };
const M_ = { metric: true };
export const bx = (m, mat, p, s, c = "#FFFFFF", o = {}) => m.box(mat, p, s, c, { ...M_, ...o });
const _rb = {};
export const rbox = (m, mat, p, s, c = "#FFFFFF", o = {}) => { const r = o.rad ?? 0.01, k = [...s, r, o.seg ?? 2].join("|"); const g = (_rb[k] ??= new RoundedBoxGeometry(s[0], s[1], s[2], o.seg ?? 2, Math.min(r, s[0] / 2.2, s[1] / 2.2, s[2] / 2.2))); return m.add(mat, g, Lm(p, [1, 1, 1], o.r ?? [0, o.ry ?? 0, 0]), c, { ...M_, ...o }); };
const _Y = new THREE.Vector3(0, 1, 0);
/** a round bar from a to b */
const _cy = {};
export const bar = (m, mat, a, b, r, c = "#FFFFFF", seg = 8) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(); const g = (_cy[seg] ??= new THREE.CylinderGeometry(1, 1, 1, seg, 1)); const M = new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(_Y, d.normalize()), new THREE.Vector3(r, L, r)); return m.add(mat, g, M, c, {}); };
export const tube = (pts, r, seg = 40, rad = 6, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), seg, r, rad, closed);
export const inst = (g, m, list, colors) => { const o = new THREE.InstancedMesh(g, m, list.length), c = new THREE.Color(); list.forEach((q, i) => { o.setMatrixAt(i, q); if (colors) o.setColorAt(i, c.set(colors[i])); }); o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; o.castShadow = o.receiveShadow = !m.isMeshBasicMaterial; o.frustumCulled = false; if (m.isMeshBasicMaterial || m.transparent) o.userData.noShadow = true; return o; };
export const glowT = () => canvasTex("d49_glow", 128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.14, "rgba(255,255,255,0.6)"); g.addColorStop(0.45, "rgba(255,255,255,0.13)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
/** additive halos: [x, y, z, colour] all of one size */
export const halos = (list, size, k = 0.6) => { const g = new THREE.BufferGeometry(), C = new THREE.Color(); g.setAttribute("position", new THREE.Float32BufferAttribute(list.flatMap((q) => q.slice(0, 3)), 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(list.flatMap((q) => { C.set(q[3] ?? "#FFFFFF"); return [C.r, C.g, C.b]; }), 3)); const o = new THREE.Points(g, new THREE.PointsMaterial({ map: glowT(), size, vertexColors: true, transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); o.userData.noShadow = true; o.renderOrder = 6; o.frustumCulled = false; return o; };

// ── the camera pose of a glide at frame f, in the station's own coordinates ─────────────────────────────────────────────────────────
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const poseAt = (shots, O, f) => { const a = shots[0].a, i = Math.max(0, Math.min(shots.length - 1, Math.round(f) - a)), s = shots[i], d = DRIFT(a + i); return { pos: s.pos.map((v, j) => v + d[j] - O[j]), target: s.target.map((v, j) => v - O[j]), fov: s.fov }; };
export const camMatrix = (k) => { const m = new THREE.Matrix4().lookAt(new THREE.Vector3(...k.pos), new THREE.Vector3(...k.target), _Y); return m.setPosition(...k.pos); };

// ── the baked people ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const DIR = "d49_people/", TDIR = "a48_people/"; let _B = null, _P = null;
const loadPeople = () => (_P ??= (async () => {
  const [J, buf] = await Promise.all([fetch(staticFile(DIR + "figures.json")).then((r) => r.json()), fetch(staticFile(DIR + "figures.bin")).then((r) => r.arrayBuffer())]);
  const C = makeCast(""), L = new THREE.TextureLoader(), jobs = [], X = {}, tex = (n, srgb) => { if (!X[n]) { let ok, no; jobs.push(new Promise((a, b) => { ok = a; no = b; })); const t = L.load(staticFile(TDIR + n), ok, undefined, () => no(new Error("map " + n))); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; X[n] = t; } return X[n]; };
  const mt = {}; for (const k of [...new Set(Object.values(J).map((q) => q.model))]) { const c = C[k], H = c.headFrom || c; mt[k] = {
    head: makeSkinMaterial({ map: tex(H.head.map, true), normalMap: tex(H.head.normal), specMap: tex(H.head.spec) }), body: makeClothMaterial({ map: tex(c.body.map, true), normalMap: tex(c.body.normal), specMap: tex(c.body.spec), ...(c.cloth || {}) }), hair: H.hair ? makeHairMaterials({ map: tex(H.hair, true), tint: H.hairTint || [1, 1, 1] })[0] : null }; }
  await Promise.all(jobs); const out = {};
  for (const [key, q] of Object.entries(J)) out[key] = { ...q, parts: q.parts.map((p) => {
    const K = q.keys, pos = new Float32Array(p.n * 3 * K), nor = new Float32Array(p.n * 3 * K), a = new Int16Array(buf, p.pos, p.n * 3 * K), b = new Int16Array(buf, p.nor, p.n * 3 * K); for (let i = 0; i < a.length; i++) { pos[i] = a[i] / 10000; nor[i] = b[i] / 32767; }
    const g = new THREE.BufferGeometry(), A = (o, sz) => new THREE.BufferAttribute(new Float32Array(buf, o, p.n * sz), sz);
    g.setAttribute("position", new THREE.BufferAttribute(pos.slice(0, p.n * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor.slice(0, p.n * 3), 3)); g.setAttribute("uv", A(p.uv, 2)); g.setAttribute("aCls", A(p.cls, 1)); g.setAttribute("aMask", A(p.mask, 1)); g.setAttribute("aRest", A(p.rest, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.idx, p.ni), 1)); g.computeBoundingSphere();
    return { kind: p.kind, g, pos, nor, n: p.n, mat: mt[q.model][p.kind] }; }) };
  _B = out; return out;
})());
/** the baked figures, or null until they are in (the frame is held until then) */
export const usePeople = () => {
  const [ok, setOk] = useState(!!_B), advance = useThree((s) => s.advance);
  useEffect(() => { if (_B) return undefined; const h = delayRender("d49 people", { timeoutInMilliseconds: 230000 }); loadPeople().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("d49 people", e); continueRender(h); }); return undefined; }, []);
  return ok ? _B : null;
};
/** work clothes: every cloth texel is taken to its folds only and dyed (coat above the hips, trousers below, gloves, boots); skin stays skin */
export const workMat = (base, { top, legs, glove, boots = "#1B1D21", band = null }) => {
  const m = base.clone(), was = base.onBeforeCompile; m.userData = {}; m.side = THREE.DoubleSide; const c3 = (h) => new THREE.Color(h);
  m.onBeforeCompile = (sh, r) => {
    was(sh, r); Object.assign(sh.uniforms, { uTop: { value: c3(top) }, uLegs: { value: c3(legs) }, uGlove: { value: c3(glove || "#000000") }, uGl: { value: glove ? 1 : 0 }, uBoot: { value: c3(boots) }, uBand: { value: c3(band || "#000000") }, uBd: { value: band ? 1 : 0 } });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCls; attribute vec3 aRest; varying vec4 vPart; varying vec3 vRs;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvRs = aRest; vPart = vec4(aCls > 2.5 && aCls < 4.5 ? 1.0 : 0.0, aCls > 5.5 && aCls < 6.5 ? 1.0 : 0.0, aCls > 6.5 && aCls < 7.5 ? 1.0 : 0.0, 0.0);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vPart; varying vec3 vRs; uniform vec3 uTop, uLegs, uGlove, uBoot, uBand; uniform float uGl, uBd;")
      .replace("#include <color_fragment>", `#include <color_fragment>
      { float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), sk = gSkin; vec3 c = mix(uTop, uLegs, smoothstep(0.4, 0.6, vPart.x)); c = mix(c, uBoot, step(0.5, vPart.z));
        float bd = uBd * (1.0 - step(0.5, vPart.x)) * (1.0 - step(0.012, abs(vRs.y - 1.24) - 0.022)); c = mix(c, uBand, bd);
        c *= 0.55 + 1.15 * smoothstep(0.0, 0.42, lm); vec3 hand = mix(diffuseColor.rgb, uGlove * (0.6 + 0.9 * lm), uGl); float h = step(0.5, vPart.y);
        gSkin = mix(sk * step(0.35, sk), sk * (1.0 - uGl), h) ; diffuseColor.rgb = mix(mix(c, diffuseColor.rgb, h < 0.5 ? step(0.6, sk) : 0.0), hand, h); }`);
  };
  m.customProgramCacheKey = () => "d49work" + base.customProgramCacheKey(); return m;
};
/** a still figure facing +z, feet on y = 0 */
export const person = (B, key, dye) => { const g = new THREE.Group(); for (const p of B[key].parts) { const e = new THREE.Mesh(p.g, p.kind === "body" && dye ? workMat(p.mat, dye) : p.mat); e.castShadow = e.receiveShadow = true; e.frustumCulled = false; g.add(e); } return g; };
