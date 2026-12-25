// @ts-nocheck
// ★ V49 builder A — THE PREMIERE CROWD: the approved cast (Rocketbox, MIT) posed and baked offline (scratchpad/a49_bake.ts: arms thrown up, a phone held up,
//   arms hanging; every hand passed handcheck), instanced behind the rope lines, seen from behind and the side only. Plain coats in many colours; many wear a
//   plain homemade cloth cape (no emblem, no hood, no mask) that flies toward the lens; phones show the lit theater. They jump, surge in, and stop on "six".
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex, rnd, tx, P as PB, txt } from "./a49_kit";
import { makeSkinMaterial, makeClothMaterial, makeHairMaterials } from "../people/human.js";
import { makeCast } from "../people/cast.js";
import { PHONE, M5 } from "./a49_who";
import { FR, TM, wild, surge, crowdT, sst, SHOTS } from "./a49_lay";

let _B = null, _P = null; const DIR = "a49_people/";
const load = () => (_P ??= (async () => {
  const [J, buf] = await Promise.all([fetch(staticFile(DIR + "figures.json")).then((r) => r.json()), fetch(staticFile(DIR + "figures.bin")).then((r) => r.arrayBuffer())]);
  const C = makeCast(""), L = new THREE.TextureLoader(), jobs = [], T = {}, tex = (n, srgb) => { if (!T[n]) { let ok, no; jobs.push(new Promise((a, b) => { ok = a; no = b; })); const t = L.load(staticFile(DIR + n), ok, undefined, () => no(new Error("map " + n))); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; T[n] = t; } return T[n]; };
  const mats = {}; for (const k of M5) { const c = C[k], H = c.headFrom || c; mats[k] = { head: makeSkinMaterial({ map: tex(H.head.map, true), normalMap: tex(H.head.normal), specMap: tex(H.head.spec) }), body: makeClothMaterial({ map: tex(c.body.map, true), normalMap: tex(c.body.normal), specMap: tex(c.body.spec), ...(c.cloth || {}) }), hair: H.hair ? makeHairMaterials({ map: tex(H.hair, true), tint: H.hairTint || [1, 1, 1] })[0] : null }; }
  await Promise.all(jobs); const out = {};
  for (const [key, q] of Object.entries(J)) out[key] = { ...q, parts: q.parts.map((p) => { const g = new THREE.BufferGeometry(), A = (Ty, o, n, sz, nr) => new THREE.BufferAttribute(new Ty(buf, o, n * sz), sz, nr), I = new Int16Array(buf, p.pos, p.n * 3), F = new Float32Array(p.n * 3); for (let i = 0; i < F.length; i++) F[i] = I[i] / 10000;
    g.setAttribute("position", new THREE.BufferAttribute(F, 3)); g.setAttribute("normal", A(Int16Array, p.nor, p.n, 3, true)); g.setAttribute("uv", A(Float32Array, p.uv, p.n, 2, false)); g.setAttribute("aCoat", A(Float32Array, p.coat, p.n, 1, false)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.idx, p.ni), 1)); return { g, mat: mats[q.model][p.kind], kind: p.kind }; }) };
  _B = out; return out;
})());

const COATS = ["#2B4F8C", "#7A2F3C", "#C98F3A", "#2F6F68", "#8A8F98", "#4A3B6B", "#A65A3A", "#3C4A5E", "#6E7F4A", "#B7A58C", "#22314F", "#93506E"], PANTS = ["#39414E", "#6E7788", "#2A2F3A", "#7E7768"];
const CAPES = ["#B8690F", "#0F6F69", "#53379A", "#B98A12", "#9E3258", "#235FAE", "#B9AE96", "#5C7F2A", "#8E431F", "#3B86A2", "#7D2A70", "#B58A66"];   // plain bed-sheet colours
// only fans the lens ever sees are built (their body, arms and cape inside the picture at some frame of the race)
const EYE = SHOTS().filter((q) => q.b <= TM.it - 2 && q.b % 3 === 0).map((q) => [q.pos[0], q.pos[2], Math.tan((q.fov * Math.PI) / 360) * 0.5625]);
const SEEN = (o) => EYE.some(([x, z, t]) => { const d = z - o.z - 0.2; return d > 0.5 && Math.abs(o.x - x) - 0.75 < d * t; });
// who stands where: rows behind the ropes on both sides; the first row is the fullest
export const FANS = (() => {
  const K = ["student_up2", "banker_phone", "secretary_up1", "diner_regular_up1", "elder_up2", "student_phone", "secretary_up2", "banker_up2", "elder_phone", "student_up1", "banker_up1", "diner_regular_phone", "secretary_hang", "student_hang", "elder_hang"], L = []; let n = 0;
  for (const s of [-1, 1]) [[1.42, 7.3, 0.92, 26], [2.1, 7.1, 1.18, 20], [2.85, 7.6, 1.6, 11], [3.6, 7.4, 2.3, 6]].forEach(([x, z0, dz, c], r) => { for (let i = 0; i < c; i++) { n++; const q = (k) => rnd(n * 17.3 + k * 5.1); if (s === 1 && ((r === 0 && i >= 23) || (r === 1 && i >= 18))) continue;   // nobody may reach into the title in the first frames
 const key = r > 1 ? K[Math.floor(q(1) * 11)] : K[(n * 7 + Math.floor(q(1) * 3)) % (i % 5 === 4 ? 15 : 12)];
    L.push({ key, s, r, x: s * (x + 0.16 * (q(2) - 0.5)), z: z0 + i * dz + 0.34 * (q(3) - 0.5) + (s > 0 ? 0.4 : 0), k: 0.95 + 0.1 * q(4), t: -s * (0.1 + 0.34 * q(5)) + (q(6) - 0.5) * 0.3, coat: COATS[Math.floor(q(7) * COATS.length)], pants: PANTS[Math.floor(q(8) * 4)], ph: q(9) * 6.283, hz: 0.86 + 0.3 * q(10), hop: 0.03 + 0.09 * q(11) * (r < 2 ? 1 : 0.7), cape: q(12) < (r === 0 ? 0.74 : 0.5) ? CAPES[(n * 5) % CAPES.length] : null, L: 0.92 + 0.25 * q(13), n }); } });
  return L.filter(SEEN);
})();
/** a fan's place at frame f: jumping, leaning, surging toward the doors and the rope */
const place = (o, f, T) => { const w = wild(f), g = surge(f), j = Math.abs(Math.sin(T * 0.21 * o.hz + o.ph)), y = o.hop * w * Math.pow(j, 1.15); return { x: o.x - o.s * g * (0.17 + 0.05 * o.r), y: FR.street + y, z: o.z - g * (0.35 + 0.25 * rnd(o.n)), ry: Math.PI + o.t + 0.05 * w * Math.sin(T * 0.13 + o.ph), rz: 0.035 * w * Math.sin(T * 0.105 * o.hz + o.ph * 2), rx: 0.03 + 0.05 * g }; };
const dressed = (base) => {   // per-fan coat and trouser colour through instance attributes
  const m = base.clone(), was = base.onBeforeCompile; m.map = base.map; m.userData = {}; m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh, r) => { was(sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCoat; attribute vec3 iCoat; attribute vec3 iPants; varying float vCt; varying vec3 vOb; varying vec3 vCo; varying vec3 vPa;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCt = aCoat; vOb = position; vCo = iCoat; vPa = iPants;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vCt; varying vec3 vOb; varying vec3 vCo; varying vec3 vPa;").replace("#include <color_fragment>", `#include <color_fragment>
      { float ck = smoothstep(0.42, 0.55, vCt), lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); float weave = 0.9 + 0.1 * sin(vOb.x * 700.0) * sin(vOb.y * 700.0); vec3 ct = vCo * (0.55 + 0.6 * smoothstep(0.02, 0.5, lm)) * weave; vec3 pt = mix(diffuseColor.rgb * vPa * 1.7, diffuseColor.rgb, gSkin); gSkin *= 1.0 - ck; diffuseColor.rgb = mix(pt, ct, ck); }`); };
  m.customProgramCacheKey = () => "a49coat" + base.customProgramCacheKey(); return m;
};
const phoneTex = () => canvasTex("a49_phone", 512, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A1734"); g.addColorStop(1, "#1B130E"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#C9A878"; c.fillRect(70, 170, 372, 560); c.fillStyle = "#7A5A34"; for (let i = 0; i < 6; i++) c.fillRect(90 + i * 64, 180, 14, 540); c.fillStyle = "#14294F"; c.fillRect(224, 90, 64, 300); c.fillStyle = "#FFF6E0"; c.fillRect(96, 420, 320, 130); txt(c, "AVENGERS:", 256, 478, 52, { color: "#101114" }); txt(c, "DOOMSDAY", 256, 534, 52, { color: "#101114" }); c.fillStyle = "#FFC46A"; for (let i = 0; i < 15; i++) { c.fillRect(98 + i * 22, 404, 10, 10); c.fillRect(98 + i * 22, 556, 10, 10); } c.fillStyle = "#FFB347"; c.fillRect(214, 610, 84, 120); c.fillStyle = "rgba(255,190,110,0.35)"; c.fillRect(120, 740, 270, 170); c.fillStyle = "rgba(0,0,0,0.5)"; c.fillRect(0, 900, w, 124); c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(256, 962, 40, 0, 7); c.fill(); c.fillStyle = "#E23B3B"; c.beginPath(); c.arc(256, 962, 32, 0, 7); c.fill(); c.fillStyle = "#fff"; txt(c, "REC", 90, 60, 40, { color: "#FFFFFF" }); });
const CU = 25, CV = 17;
const build = (B) => {
  const g = new THREE.Group(), groups = {}; FANS.forEach((o, i) => (groups[o.key] ??= []).push(i)); const ims = [], C = new THREE.Color();
  for (const [key, ids] of Object.entries(groups)) for (const p of B[key].parts) { const geo = p.g.clone(); if (p.kind === "body") { const a = new Float32Array(ids.length * 3), b = new Float32Array(ids.length * 3); ids.forEach((id, j) => { C.set(FANS[id].coat); a.set([C.r, C.g, C.b], j * 3); C.set(FANS[id].pants); b.set([C.r, C.g, C.b], j * 3); }); geo.setAttribute("iCoat", new THREE.InstancedBufferAttribute(a, 3)); geo.setAttribute("iPants", new THREE.InstancedBufferAttribute(b, 3)); } const im = new THREE.InstancedMesh(geo, p.kind === "body" ? dressed(p.mat) : p.mat, ids.length); im.frustumCulled = false; g.add(im); ims.push([im, ids]); }
  // phones
  const ph = FANS.map((o, i) => [o, i]).filter(([o]) => B[o.key].phone), pb = new THREE.InstancedMesh(new THREE.BoxGeometry(PHONE.w, PHONE.h, PHONE.t), new THREE.MeshStandardMaterial({ color: "#15171C", roughness: 0.35, metalness: 0.4 }), ph.length), sg = new THREE.PlaneGeometry(PHONE.w - 0.005, PHONE.h - 0.006); sg.translate(0, 0, PHONE.t / 2 + 0.0008); const ps = new THREE.InstancedMesh(sg, new THREE.MeshBasicMaterial({ map: phoneTex(), color: new THREE.Color(1.15, 1.15, 1.15) }), ph.length); pb.frustumCulled = ps.frustumCulled = false; g.add(pb, ps);
  // capes: one cloth sheet each, all in one buffer, both faces drawn
  const cp = FANS.map((o, i) => [o, i]).filter(([o]) => o.cape), nv = CU * CV, cg = new THREE.BufferGeometry(), col = new Float32Array(cp.length * nv * 3), uv = new Float32Array(cp.length * nv * 2), ix = [];
  cp.forEach(([o], k) => { C.set(o.cape); for (let j = 0; j < CV; j++) for (let i = 0; i < CU; i++) { const q = k * nv + j * CU + i, sh = j === 0 || j === CV - 1 || i === 0 || i === CU - 1 ? 0.72 : 1; col.set([C.r * sh, C.g * sh, C.b * sh], q * 3); uv.set([(i / (CU - 1)) * 2.4, (j / (CV - 1)) * 3], q * 2); if (i < CU - 1 && j < CV - 1) ix.push(q, q + 1, q + CU, q + 1, q + CU + 1, q + CU); } });
  cg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(cp.length * nv * 3), 3)); cg.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(cp.length * nv * 3), 3)); cg.setAttribute("color", new THREE.BufferAttribute(col, 3)); cg.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); cg.setIndex(ix);
  const cm = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.92, normalMap: tx("rough_linen", "nor_gl", 1), roughnessMap: null }); cm.normalScale.setScalar(0.8);
  // cloth lets light through: the marquee behind it makes a cape glow a little in its own colour
  cm.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "totalEmissiveRadiance = diffuseColor.rgb * 0.05;"); }; const cape = new THREE.Mesh(cg, cm); cape.frustumCulled = false; g.add(cape);
  // contact shadows on the wet street
  const bt = canvasTex("a49_blob", 128, 128, (q) => { const r = q.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(0,2,8,0.8)"); r.addColorStop(0.5, "rgba(0,2,8,0.4)"); r.addColorStop(1, "rgba(0,2,8,0)"); q.fillStyle = r; q.fillRect(0, 0, 128, 128); }), bg = new THREE.PlaneGeometry(0.85, 0.62); bg.rotateX(-Math.PI / 2); const bl = new THREE.InstancedMesh(bg, new THREE.MeshBasicMaterial({ map: bt, transparent: true, depthWrite: false }), FANS.length); bl.frustumCulled = false; bl.userData = { noShadow: true, noMirror: true }; bl.renderOrder = 1; g.add(bl);
  return { g, ims, ph, pb, ps, cp, cg, cape, bl, B };
};
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3();
const pose = (S, f) => {
  const T = crowdT(f), M = FANS.map((o) => { const p = place(o, f, T); _e.set(p.rx, p.ry, p.rz, "YXZ"); return { p, m: new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y, p.z), new THREE.Quaternion().setFromEuler(_e), new THREE.Vector3(o.k, o.k, o.k)) }; });
  for (const [im, ids] of S.ims) { ids.forEach((id, j) => im.setMatrixAt(j, M[id].m)); im.instanceMatrix.needsUpdate = true; }
  S.ph.forEach(([o, id], j) => { const q = S.B[o.key].phone; _m.compose(_v.set(...q.p), _q.set(...q.q), new THREE.Vector3(1, 1, 1)).premultiply(M[id].m); S.pb.setMatrixAt(j, _m); S.ps.setMatrixAt(j, _m); }); S.pb.instanceMatrix.needsUpdate = S.ps.instanceMatrix.needsUpdate = true;
  FANS.forEach((o, i) => { const p = M[i].p, k = 1 - 2.2 * (p.y - FR.street); S.bl.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, FR.street + 0.009, p.z).scale(new THREE.Vector3(k, 1, k))); }); S.bl.instanceMatrix.needsUpdate = true;
  // capes: tied at the neck and shoulders, flying back and up on the wind of the crowd; they sink and hang when everything stops
  const w = Math.max(0.16, wild(f)), P = S.cg.attributes.position.array, nv = CU * CV;
  S.cp.forEach(([o, id], k) => { const b = S.B[o.key], yT = b.neck[1] - 0.035, zT = b.back - 0.012, sw = 0.17, L = o.L, lift = (0.22 + 0.5 * rnd(o.n * 3.7)) * w, tw = T * 0.17 * o.hz + o.ph, a = M[id].m.elements;
    const nP = 2.6 + 1.3 * rnd(o.n * 9.1), dl = L / (CV - 1), base0 = 0.10 + lift * 1.15, flap = 0.62 * w;   // the sheet is walked down from the neck: every column bends in travelling waves
    for (let i = 0; i < CU; i++) { const u = (i / (CU - 1)) * 2 - 1; let y = yT - 0.055 * u * u, z = zT + 0.045 * u * u; for (let j = 0; j < CV; j++) { const v = j / (CV - 1);
      if (j) { const an = base0 * sst(v, -0.1, 0.55) + flap * Math.pow(v, 0.7) * Math.sin(v * 5.6 - tw * 1.9 + u * 0.7) + 0.12 * w * Math.sin(v * 11 - tw * 3.1 - u * 1.6); y -= dl * Math.cos(an); z -= dl * Math.sin(an); }
      const pl = Math.cos(u * Math.PI * nP + o.ph + 0.8 * v + 0.35 * Math.sin(tw * 0.7)), am = 0.012 + 0.062 * Math.pow(v, 0.8), wd = 0.17 + (0.23 + 0.05 * w) * Math.pow(v, 0.75), x = u * wd + 0.028 * v * Math.sin(u * Math.PI * nP * 2 + o.ph) + 0.09 * v * w * Math.sin(tw * 0.9 + v * 2.4 + o.ph), zz = Math.min(z - am * (pl + 0.35 * Math.cos(u * 17 + o.ph * 2)), zT + 0.045 * u * u - 0.10 * sst(v, 0.02, 0.4) - 0.018 * (1 - pl) * v); /* never through the coat */ const q = (k * nv + j * CU + i) * 3;
      P[q] = a[0] * x + a[4] * y + a[8] * zz + a[12]; P[q + 1] = Math.max(FR.street + 0.02, a[1] * x + a[5] * y + a[9] * zz + a[13]); P[q + 2] = a[2] * x + a[6] * y + a[10] * zz + a[14]; } } });
  S.cg.attributes.position.needsUpdate = true; S.cg.computeVertexNormals();
};
let _S = null;
export const Crowd = ({ f }) => {
  const [ok, setOk] = useState(!!_B), advance = useThree((s) => s.advance);
  useEffect(() => { if (_B) return undefined; const h = delayRender("a49: the crowd loads", { timeoutInMilliseconds: 230000 }); load().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("a49 crowd", e); continueRender(h); }); return undefined; }, []);
  const S = useMemo(() => (ok ? (_S ??= build(_B)) : null), [ok]); if (!S) return null; pose(S, f); return <primitive object={S.g} />;
};
