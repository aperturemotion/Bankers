// @ts-nocheck
// ★ V49 builder E (build 2) — THE GUESTS NEAR THE LENS: three rows of film-goers seen from behind on a scaffold terrace over the control desk, because this is a film night and somebody is watching.
//   The approved cast (Rocketbox, MIT), seated offline (scratchpad/e50_bake.ts, hands checked), instanced: some with a tub of popcorn, one pointing at the wall, some turned to a friend, two cheering. Seen
//   from behind and above only. The terrace's seats are guests' seats: they are not on sale and not part of the 43 %. Real metres; the people are CK times life size like the whole field (e49_bowl.ts).
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex, cap, rnd, mat4, S as Std } from "./e49_kit";
import { img } from "./f49_kit";
import { makeSkinMaterial, makeClothMaterial, makeHairMaterials } from "../people/human.js";
import { makeCast } from "../people/cast.js";
import { M5, TUB } from "./e50_who";
import { CK, DECK } from "./e49_bowl";
import { T_43 } from "./e49_stadcam";
const K = CK, HIP = 0.52;                                                      // the seat's height at life size, as baked (hipY)
export const ROWS = [{ y: 15.4, z: 31.3, n: 11, x0: -2.7 }, { y: 16.2, z: 33.2, n: 12, x0: -3.1 }, { y: 17.0, z: 35.1, n: 11, x0: -2.5 }], PITCH = 1.06, YF = 14.6;
const POSE = ["student_tub", "banker_sit", "secretary_turn", "diner_regular_sit", "elder_sit", "secretary_tub", "student_point", "diner_regular_turn", "banker_tub", "elder_sit", "student_cheer", "banker_sit", "secretary_tub"];
const COATS = ["#3E6FC4", "#B23A48", "#E0A040", "#3E9A8C", "#B9C0CC", "#7A5FB0", "#CE6E44", "#54729A", "#93AA5C", "#E2CDA8", "#3A5290", "#BE6A90"], PANTS = ["#39414E", "#6E7788", "#2A2F3A", "#7E7768"];
export const GUESTS = ROWS.flatMap((R, r) => Array.from({ length: R.n }, (_, i) => { const n = r * 17 + i + 1, q = (k) => rnd(n * 13.7 + k * 3.3); return { key: POSE[(i * 5 + r * 4) % POSE.length], x: R.x0 + i * PITCH + 0.06 * (q(1) - 0.5), y: R.y, z: R.z, k: K * (0.96 + 0.08 * q(2)), t: 0.10 * (q(3) - 0.5) + 0.02 * (i - 4), coat: COATS[(n * 5 + Math.floor(q(4) * 3)) % COATS.length], pants: PANTS[Math.floor(q(5) * 4)], ph: q(6) * 6.283, hz: 0.8 + 0.5 * q(7) }; }));
/** the monitors of the control desk: the film's picture, a sound meter, a row of faders */
export const monT = () => canvasTex("e50_mon", 1024, 512, (c, w, h) => { c.fillStyle = "#0B1526"; c.fillRect(0, 0, w, h); const g = c.createLinearGradient(0, 40, 0, 330); g.addColorStop(0, "#8A5A9A"); g.addColorStop(1, "#F08A4A"); c.fillStyle = g; c.fillRect(40, 40, 560, 330); cap(c, "AVENGERS:", 320, 196, 52, { color: "#FFF6E6", w: 800, track: 0.05, maxW: 500 }); cap(c, "DOOMSDAY", 320, 280, 52, { color: "#FFF6E6", w: 800, track: 0.05, maxW: 500 });
  for (let i = 0; i < 14; i++) { const v = 0.35 + 0.6 * rnd(i * 3 + 1); for (let j = 0; j < 14; j++) { c.fillStyle = j / 14 < v ? (j > 11 ? "#FF6A4A" : j > 8 ? "#FFD060" : "#59E08A") : "#1C2B44"; c.fillRect(640 + i * 25, 356 - j * 23, 18, 16); } } for (let i = 0; i < 22; i++) { c.fillStyle = "#22385C"; c.fillRect(52 + i * 42, 400, 10, 86); c.fillStyle = "#9FD0FF"; c.fillRect(42 + i * 42, 410 + 56 * rnd(i * 7), 30, 14); } });
/** the drape across the terrace's back: a dark red theater curtain with a gold braid; no words, because the captions pass over it */
export const bannerT = () => canvasTex("e50_banner", 3072, 512, (c, w, h) => { for (let x = 0; x < w; x += 4) { const q = 0.5 + 0.5 * Math.sin(x / 19 + 1.2 * Math.sin(x / 150)), k = 0.35 + 0.65 * q * q; c.fillStyle = `rgb(${Math.round(112 * k)},${Math.round(16 * k)},${Math.round(30 * k)})`; c.fillRect(x, 0, 5, h); } c.fillStyle = "#C9963F"; c.fillRect(0, 0, w, 20); c.fillRect(0, h - 58, w, 14); for (let x = 0; x < w; x += 12) { c.fillStyle = x % 24 ? "#B07C2C" : "#E2B45C"; c.fillRect(x, h - 44, 8, 44); } });
/** the terrace itself, into the film night's batches (B) and lamps (glow) */
export const terrace = (B, glow) => {
  const { x0, x1, z0, z1 } = DECK, xs = [x0 + 0.2, x0 + 4.6, x1 - 4.6, x1 - 0.2], zs = [z0 + 0.2, z0 + 3.4, z1 - 3.2, z1 - 0.2];
  for (const x of xs) for (const z of zs) { B.rod("alu", [x, 0.17, z], [x, YF - 0.2, z], 0.07, 6); B.box("deck", [x, 0.2, z], [0.7, 0.08, 0.7]); }
  for (let l = 0; l < 5; l++) { const y = 2.4 + l * 2.6; for (const z of zs) B.rod("alu", [xs[0], y, z], [xs[3], y, z], 0.05, 5); for (const x of xs) B.rod("alu", [x, y, zs[0]], [x, y, zs[3]], 0.05, 5); for (let i = 0; i < 3; i++) { const u = (i + l) % 2; for (const z of [zs[0], zs[3]]) B.rod("alu", [xs[u ? i + 1 : i], y - 2.3, z], [xs[u ? i : i + 1], y, z], 0.04, 4); for (const x of [xs[0], xs[3]]) B.rod("alu", [x, y - 2.3, zs[u ? i + 1 : i]], [x, y, zs[u ? i : i + 1]], 0.04, 4); } }
  const X = (x0 + x1) / 2, W = x1 - x0; B.box("plank", [X, YF - 0.1, (z0 + 30.2) / 2], [W, 0.2, 30.2 - z0]); ROWS.forEach((R, r) => { const a = 30.2 + r * 1.9, b = r === 2 ? z1 : a + 1.9; B.box("plank", [X, (YF + R.y) / 2 - 0.1, (a + b) / 2], [W, R.y - YF + 0.2, b - a]); for (let i = 0; i < 12; i++) glow.push([x0 + 0.6 + (i * (W - 1.2)) / 11, R.y - 0.12, a - 0.05]); });
  B.print("banner", [X, (YF + ROWS[2].y) / 2 - 0.12, z1 + 0.05], W - 0.3, 2.16);
  GUESTS.forEach((o) => { const h = o.y + (HIP - 0.10) * K; B.rbox("velvet", [o.x, h - 0.10, o.z - 0.14], [0.90, 0.22, 0.80], 0.08); B.rbox("velvet", [o.x, h + 0.42, o.z + 0.375], [0.90, 1.02, 0.14], 0.06, [0.05, 0, 0]); B.box("black", [o.x, (o.y + h - 0.2) / 2, o.z - 0.05], [0.16, h - 0.2 - o.y, 0.5]); });
  // rails at the sides and the back, a lamp every metre
  const rail = (a, b) => { for (const q of [0.55, 1.15]) B.rod("alu", [a[0], a[1] + q, a[2]], [b[0], b[1] + q, b[2]], 0.035, 6); const L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.round(L / 1.15)); for (let i = 0; i <= n; i++) { const t = i / n, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; B.rod("alu", p, [p[0], p[1] + 1.15, p[2]], 0.03, 5); glow.push([p[0], p[1] + 1.30, p[2]]); } };
  for (const x of [x0 + 0.1, x1 - 0.1]) { rail([x, YF, z0 + 0.1], [x, YF, 30.1]); ROWS.forEach((R, r) => rail([x, R.y, 30.25 + r * 1.9], [x, R.y, r === 2 ? z1 - 0.1 : 32.05 + r * 1.9])); } rail([x0 + 0.1, YF, z0 + 0.1], [x1 - 0.1, YF, z0 + 0.1]); rail([x0 + 0.1, ROWS[2].y, z1 - 0.1], [x1 - 0.1, ROWS[2].y, z1 - 0.1]);
  // the control desk: a long console, four monitors leaning back toward the lens, flight cases beside it
  B.rbox("case", [X, YF + 0.55, 28.2], [8.6, 1.1, 1.5], 0.06); for (let i = 0; i < 4; i++) { const x = X - 3.15 + i * 2.1; B.rbox("black", [x, YF + 1.72, 27.90], [1.98, 1.06, 0.10], 0.03, [-0.42, 0, 0]); B.print("mon", [x, YF + 1.745, 27.96], 1.86, 0.93, [-0.42, 0, 0]); B.rod("alu", [x, YF + 1.08, 27.86], [x, YF + 1.5, 27.86], 0.05, 6); }
  for (const s of [-1, 1]) for (let j = 0; j < 2; j++) B.rbox("case", [X + s * 5.5, YF + 0.48 + j * 0.98, 28.1], [1.5, 0.94, 1.3], 0.06);
};
let _B = null, _P = null; const MAPS = "a49_people/", DIR = "e50_people/";
/** the cast's figures and materials, loaded once a process */
export const load = () => (_P ??= (async () => {
  const [J, buf] = await Promise.all([fetch(staticFile(DIR + "figures.json")).then((r) => r.json()), fetch(staticFile(DIR + "figures.bin")).then((r) => r.arrayBuffer())]);
  const C = makeCast(""), L = new THREE.TextureLoader(), jobs = [], T = {}, tex = (n, srgb) => { if (!T[n]) { let ok, no; jobs.push(new Promise((a, b) => { ok = a; no = b; })); const t = L.load(staticFile(MAPS + n), ok, undefined, () => no(new Error("map " + n))); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; T[n] = t; } return T[n]; };
  const mats = {}; for (const k of M5) { const c = C[k], H = c.headFrom || c; mats[k] = { head: makeSkinMaterial({ map: tex(H.head.map, true), normalMap: tex(H.head.normal), specMap: tex(H.head.spec) }), body: makeClothMaterial({ map: tex(c.body.map, true), normalMap: tex(c.body.normal), specMap: tex(c.body.spec), ...(c.cloth || {}) }), hair: H.hair ? makeHairMaterials({ map: tex(H.hair, true), tint: H.hairTint || [1, 1, 1] })[0] : null }; }
  await Promise.all(jobs); const out = {};
  for (const [key, q] of Object.entries(J)) out[key] = { ...q, parts: q.parts.map((p) => { const g = new THREE.BufferGeometry(), A = (Ty, o, n, sz, nr) => new THREE.BufferAttribute(new Ty(buf, o, n * sz), sz, nr), I = new Int16Array(buf, p.pos, p.n * 3), F = new Float32Array(p.n * 3); for (let i = 0; i < F.length; i++) F[i] = I[i] / 10000;
    g.setAttribute("position", new THREE.BufferAttribute(F, 3)); g.setAttribute("normal", A(Int16Array, p.nor, p.n, 3, true)); g.setAttribute("uv", A(Float32Array, p.uv, p.n, 2, false)); g.setAttribute("aCoat", A(Float32Array, p.coat, p.n, 1, false)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.idx, p.ni), 1)); return { g, mat: mats[q.model][p.kind], kind: p.kind }; }) };
  _B = out; return out;
})());
const dressed = (base) => {   // each one's own coat and trouser colour, through instance attributes (as in A's crowd)
  const m = base.clone(), was = base.onBeforeCompile; m.map = base.map; m.userData = {}; m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh, r) => { was(sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCoat; attribute vec3 iCoat; attribute vec3 iPants; varying float vCt; varying vec3 vCo; varying vec3 vPa;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCt = aCoat; vCo = iCoat; vPa = iPants;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vCt; varying vec3 vCo; varying vec3 vPa;").replace("#include <color_fragment>", `#include <color_fragment>
      { float ck = smoothstep(0.42, 0.55, vCt), lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); vec3 ct = vCo * (0.55 + 0.6 * smoothstep(0.02, 0.5, lm)); vec3 pt = mix(diffuseColor.rgb * vPa * 1.7, diffuseColor.rgb, gSkin); gSkin *= 1.0 - ck; diffuseColor.rgb = mix(pt, ct, ck); }`); };
  m.customProgramCacheKey = () => "e50coat" + base.customProgramCacheKey(); return m;
};
const tubT = () => canvasTex("e50_tub", 1024, 512, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? "#FFF4E2" : "#C4202C"; c.fillRect((i * w) / 16, 0, w / 16 + 1, h); } for (const x of [0.25, 0.75]) { c.fillStyle = "#FFF4E2"; c.beginPath(); c.ellipse(x * w, h * 0.55, 190, 84, 0, 0, 7); c.fill(); cap(c, "POPCORN", x * w, h * 0.55 + 30, 60, { color: "#A3141F", w: 900, track: 0.03, maxW: 330 }); } });
const cornG = () => { const g = new THREE.IcosahedronGeometry(TUB.r1 * 0.97, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i), n = v.clone().normalize(), b = 1 + 0.10 * Math.sin(n.x * 17 + 1) * Math.sin(n.y * 19 + 2) * Math.sin(n.z * 18); v.multiplyScalar(b); v.y *= 0.62; p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
const build = (B) => {
  const g = new THREE.Group(), groups = {}, ims = [], C = new THREE.Color(); GUESTS.forEach((o, i) => (groups[o.key] ??= []).push(i));
  for (const [key, ids] of Object.entries(groups)) for (const p of B[key].parts) { const geo = p.g.clone(); if (p.kind === "body") { const a = new Float32Array(ids.length * 3), b = new Float32Array(ids.length * 3); ids.forEach((id, j) => { C.set(GUESTS[id].coat); a.set([C.r, C.g, C.b], j * 3); C.set(GUESTS[id].pants); b.set([C.r, C.g, C.b], j * 3); }); geo.setAttribute("iCoat", new THREE.InstancedBufferAttribute(a, 3)); geo.setAttribute("iPants", new THREE.InstancedBufferAttribute(b, 3)); } const im = new THREE.InstancedMesh(geo, p.kind === "body" ? dressed(p.mat) : p.mat, ids.length); im.frustumCulled = false; im.castShadow = im.receiveShadow = false; im.userData.noShadow = true; g.add(im); ims.push([im, ids]); }
  const tb = GUESTS.map((o, i) => [o, i]).filter(([o]) => B[o.key].tub), cup = new THREE.InstancedMesh(new THREE.CylinderGeometry(TUB.r1, TUB.r0, TUB.h, 24, 1, true), new THREE.MeshStandardMaterial({ map: tubT(), roughness: 0.6, side: THREE.DoubleSide }), tb.length), corn = new THREE.InstancedMesh(cornG(), Std("#FFE7A6", 0.8), tb.length); cup.frustumCulled = corn.frustumCulled = false; cup.userData.noShadow = corn.userData.noShadow = true; g.add(cup, corn);
  return { g, ims, tb, cup, corn, B };
};
/** where a guest is at frame f: breathing, leaning a little, the cheering two up and down, the pointing arm nodding at the wall */
const place = (o, f) => { const a = Math.sin(f * 0.055 * o.hz + o.ph), b = Math.sin(f * 0.037 * o.hz + o.ph * 2), ch = o.key.endsWith("cheer") ? 1 : 0, pt = o.key.endsWith("point") ? 1 : 0; const e = new THREE.Euler(-0.010 + 0.012 * a - 0.03 * pt * Math.abs(Math.sin(f * 0.10)), Math.PI + o.t + 0.05 * b, 0.014 * b + 0.05 * ch * Math.sin(f * 0.19 + o.ph), "YXZ"); const y = 0.05 * ch * Math.abs(Math.sin(f * 0.19 + o.ph)); return new THREE.Matrix4().compose(new THREE.Vector3(o.x, o.y + 0.01 + y, o.z), new THREE.Quaternion().setFromEuler(e), new THREE.Vector3(o.k, o.k, o.k)); };
const pose = (S, f) => { const M = GUESTS.map((o) => place(o, f)); for (const [im, ids] of S.ims) { ids.forEach((id, j) => im.setMatrixAt(j, M[id])); im.instanceMatrix.needsUpdate = true; } S.tb.forEach(([o, id], j) => { const t = S.B[o.key].tub; S.cup.setMatrixAt(j, M[id].clone().multiply(mat4(t))); S.corn.setMatrixAt(j, M[id].clone().multiply(mat4([t[0], t[1] + TUB.h / 2 - 0.012, t[2]]))); }); S.cup.instanceMatrix.needsUpdate = S.corn.instanceMatrix.needsUpdate = true; };
let _S = null;
/** mounts children(figures) as soon as the figures are there; the frame waits for them */
export const useCast = () => {
  const [ok, setOk] = useState(!!_B), advance = useThree((s) => s.advance);
  useEffect(() => { if (_B) { setOk(true); return undefined; } const h = delayRender("e50: the cast loads", { timeoutInMilliseconds: 230000 }); load().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("e50 cast", e); continueRender(h); }); return undefined; }, []);
  return ok ? _B : null;
};
export const Guests = ({ f }) => { const B = useCast(), S = useMemo(() => (B ? (_S ??= build(B)) : null), [B]); if (!S || f > T_43 + 24) return null; pose(S, f); return <primitive object={S.g} />; };
