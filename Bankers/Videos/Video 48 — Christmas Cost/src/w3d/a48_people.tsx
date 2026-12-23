// @ts-nocheck
// ★ V48 builder A — THE TRAVELERS IN THE DEPARTURES HALL (hall units = metres; they queue toward the desks, −z, so the camera sees their backs).
//   The approved Bankers cast (Rocketbox, MIT): banker, student, secretary, diner_regular, elder. scratchpad/a48_bake.ts poses each with the hand
//   library (hands.js: both arms hanging `relaxed`, or the right palm over the bar of their own suitcase), sweeps the hands (handcheck.js) and BAKES
//   static figures into public/a48_people/ (figures.bin + .json, 1k maps, the licence), so the film loads no FBX and poses nothing. Each traveler is one
//   baked figure with their own coat (torso and sleeves pushed out 2 cm along the normal, recoloured), trousers, and a knit hat, a scarf, a hood or a
//   backpack fitted to that figure's head, neck and back. They stand still. The frame is held until figures and maps are all in.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex, mats48, built, rb, Lm } from "./a48_kit";
import { makeSkinMaterial, makeClothMaterial, makeHairMaterials } from "../people/human.js";
import { makeCast } from "../people/cast.js";
import { BAR, M5, PEOPLE } from "./a48_who";

/** true where a lane slot must stay free of loose bags */
export const taken = (x, z) => PEOPLE.some((p) => Math.abs(p[0] + 0.15 - x) < 0.95 && Math.abs(p[1] - z) < 0.66);
/** the suitcase of a "bar" traveler in hall coordinates: { p, ry, h, ext } (its bar lies exactly under the hand) */
export const OWN = PEOPLE.filter((p) => p[3] === "bar").map((p, i) => { const [x, z, , , , , s, t] = p, ry = Math.PI + t, h = 0.6, lz = BAR.z + h * 0.38 * 0.3 * -1, lx = -BAR.x, c = Math.cos(ry), sn = Math.sin(ry); return { p: [x + s * (lx * c + lz * sn), 0, z + s * (-lx * sn + lz * c)], ry: t, h, ext: BAR.y - 0.09 - h, s, i }; });

// ── the baked figures and their maps (once) ────────────────────────────────────────────────────────────────────────────────────
let _B = null, _P = null; const DIR = "a48_people/";
const load = () => (_P ??= (async () => {
  const [J, buf] = await Promise.all([fetch(staticFile(DIR + "figures.json")).then((r) => r.json()), fetch(staticFile(DIR + "figures.bin")).then((r) => r.arrayBuffer())]);
  const C = makeCast(""), L = new THREE.TextureLoader(), jobs = [], T = {}, tex = (n, srgb) => { if (!T[n]) { let ok, no; jobs.push(new Promise((a, b) => { ok = a; no = b; })); const t = L.load(staticFile(DIR + n), ok, undefined, () => no(new Error("map " + n))); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; T[n] = t; } return T[n]; };
  const mats = {}; for (const k of M5) { const c = C[k], H = c.headFrom || c; mats[k] = {
    head: makeSkinMaterial({ map: tex(H.head.map, true), normalMap: tex(H.head.normal), specMap: tex(H.head.spec) }),
    body: makeClothMaterial({ map: tex(c.body.map, true), normalMap: tex(c.body.normal), specMap: tex(c.body.spec), ...(c.cloth || {}) }),
    hair: H.hair ? makeHairMaterials({ map: tex(H.hair, true), tint: H.hairTint || [1, 1, 1] })[0] : null }; }
  await Promise.all(jobs); const out = {};
  for (const [key, q] of Object.entries(J)) out[key] = { ...q, parts: q.parts.map((p) => { const g = new THREE.BufferGeometry(), A = (Ty, o, n, sz, nr) => new THREE.BufferAttribute(new Ty(buf, o, n * sz), sz, nr);
    const P = new Int16Array(buf, p.pos, p.n * 3), F = new Float32Array(p.n * 3); for (let i = 0; i < F.length; i++) F[i] = P[i] / 10000; g.setAttribute("position", new THREE.BufferAttribute(F, 3));
    g.setAttribute("normal", A(Int16Array, p.nor, p.n, 3, true)); g.setAttribute("uv", A(Float32Array, p.uv, p.n, 2, false)); g.setAttribute("aCoat", A(Float32Array, p.coat, p.n, 1, false)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.idx, p.ni), 1)); g.computeBoundingSphere(); return { g, mat: mats[q.model][p.kind], kind: p.kind }; }) };
  _B = out; return out;
})());

const coatMat = (base, coat, pants, quilt) => {
  const m = base.clone(), was = base.onBeforeCompile; m.map = base.map; m.userData = {}; m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh, r) => {
    was(sh, r); sh.uniforms.uCoat = { value: new THREE.Color(coat) }; sh.uniforms.uPants = { value: new THREE.Color(pants) }; sh.uniforms.uQ = { value: quilt ? 1 : 0 };
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCoat; varying float vCt; varying vec3 vOb;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCt = aCoat; vOb = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vCt; varying vec3 vOb; uniform vec3 uCoat; uniform vec3 uPants; uniform float uQ;")
      .replace("#include <color_fragment>", `#include <color_fragment>
      { float ck = smoothstep(0.42, 0.55, vCt), lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), q = abs(fract(vOb.y * 9.0) - 0.5) * 2.0;
        float weave = 0.93 + 0.07 * sin(vOb.x * 900.0) * sin(vOb.y * 900.0);
        vec3 ct = uCoat * (0.62 + 0.55 * smoothstep(0.02, 0.5, lm)) * weave * mix(1.0, 0.52 + 0.5 * smoothstep(0.0, 0.35, 1.0 - q), uQ);
        vec3 pt = mix(diffuseColor.rgb * uPants * 1.7, diffuseColor.rgb, gSkin); gSkin *= 1.0 - ck; diffuseColor.rgb = mix(pt, ct, ck); }`);
  };
  m.customProgramCacheKey = () => "a48coat" + base.customProgramCacheKey(); return m;
};
let _K = null; const knitM = () => { if (!_K) { _K = mats48().knit.clone(); _K.map = null; _K.roughness = 0.9; } return _K; };   // plain yarn: the colour is the garment's own
/** knitwear and bags for one figure, in its own frame (facing +z, back = −z) */
const gear = (b, o, coat, seed) => built((m) => {
  const [hx, hy, hz] = b.head.c, [sx, , sz] = b.head.s, [nx, ny, nz] = b.neck, top = b.head.top;
  if (o.hat) {   // a ribbed beanie: a dome down to the ears, a turned cuff, a pom-pom
    const rx = sx / 2 + 0.014, rz = sz / 2 + 0.012, cy = top - 0.115, prof = [[1.0, 0], [1.02, 0.25], [0.95, 0.55], [0.76, 0.8], [0.45, 0.96], [0, 1]].map(([r, y]) => new THREE.Vector2(r, y));
    m.add("knit", new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(9), 20), Lm([hx, cy, hz], [rx, 0.145, rz], [-0.1, 0, 0]), o.hat, {}); const cu = new THREE.TorusGeometry(1, 0.13, 6, 24); cu.rotateX(Math.PI / 2); m.add("knit", cu, Lm([hx, cy + 0.012, hz], [rx * 0.99, 0.24, rz * 0.99], [-0.1, 0, 0]), o.hat, {});
    m.ico("snowS", [hx, top + 0.055, hz - 0.012], 0.034, "#F3EFE6");
  }
  if (o.scarf) { const t = new THREE.TorusGeometry(1, 0.42, 8, 22); t.rotateX(Math.PI / 2); for (const [dy, k, a] of [[0.012, 1, 0.12], [0.055, 0.93, -0.08]]) m.add("knit", t, Lm([nx, ny + dy, nz + 0.012], [0.088 * k, 0.075, 0.09 * k], [0.16, 0, a]), o.scarf, {}); rb(m, "knit", [nx - 0.045, ny - 0.16, b.back - 0.036], [0.12, 0.34, 0.024], o.scarf, { rad: 0.01, r: [0.07, 0, 0.09] }); for (let i = 0; i < 6; i++) rb(m, "knit", [nx - 0.078 + i * 0.018, ny - 0.345, b.back - 0.044], [0.009, 0.05, 0.012], o.scarf, { rad: 0.003, seg: 1 }); }
  else { const t = new THREE.TorusGeometry(1, 0.34, 7, 20); t.rotateX(Math.PI / 2); m.add("knit", t, Lm([nx, ny - 0.0, nz + 0.012], [0.09, 0.07, 0.092], [0.16, 0, 0]), coat, {}); }   // the coat's collar
  if (o.hood) m.sph("knit", [nx, ny - 0.03, b.back + 0.016], [0.16, 0.1, 0.06], "#" + new THREE.Color(coat).multiplyScalar(0.62).getHexString(), { seg: 16, r: [0.45, 0, 0] });
  if (o.pack) { const y = b.sp[1] - 0.075, z = b.back - 0.1; rb(m, "knit", [0, y, z], [0.31, 0.44, 0.16], o.pack, { rad: 0.06, seg: 3 }); rb(m, "knit", [0, y - 0.09, z - 0.085], [0.24, 0.2, 0.06], o.pack, { rad: 0.025, seg: 2 }); B1(m, [0, y + 0.02, z - 0.118], [0.2, 0.006, 0.006]); m.add("rubber", new THREE.TorusGeometry(0.035, 0.007, 6, 14, Math.PI), Lm([0, y + 0.215, z]), "#1A1E25"); for (const s of [-1, 1]) rb(m, "rubber", [s * 0.115, y + 0.2, z + 0.09], [0.05, 0.05, 0.12], "#1A1E25", { rad: 0.012, r: [0.5, 0, 0] }); }
}, { knit: knitM() });
const B1 = (m, p, s) => rb(m, "rubber", p, s, "#0E1116", { rad: 0.002, seg: 1 });
const figures = (B) => PEOPLE.map(([x, z, mi, v, coat, pants, s, t, o], i) => {
  const b = B[M5[mi] + "_" + v], g = new THREE.Group(); g.position.set(x, 0.002, z); g.rotation.y = Math.PI + t; g.scale.setScalar(s);
  for (const p of b.parts) { const mt = p.kind === "body" ? coatMat(p.mat, coat, pants, o.quilt) : p.mat; const e = new THREE.Mesh(p.g, mt); e.castShadow = e.receiveShadow = true; g.add(e); }
  g.add(gear(b, o, coat, i));
  const c = canvasTex("a48_contact", 128, 128, (q) => { const r = q.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(6,8,12,0.75)"); r.addColorStop(0.5, "rgba(6,8,12,0.38)"); r.addColorStop(1, "rgba(6,8,12,0)"); q.fillStyle = r; q.fillRect(0, 0, 128, 128); });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.62), new THREE.MeshBasicMaterial({ map: c, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.016; sh.userData.noShadow = true; g.add(sh);
  return g;
});
let _F = null;
export const Travelers = () => {
  const [ok, setOk] = useState(!!_B), advance = useThree((s) => s.advance);
  useEffect(() => { if (_B) return undefined; const h = delayRender("a48: the travelers load", { timeoutInMilliseconds: 230000 }); load().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("a48 travelers", e); continueRender(h); }); return undefined; }, []);
  const F = useMemo(() => (ok ? (_F ??= figures(_B)) : []), [ok]);
  return <group>{F.map((g, i) => <primitive key={i} object={g} />)}</group>;
};
