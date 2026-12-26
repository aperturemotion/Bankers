// @ts-nocheck
// ★ V49 HOOK v3 — THE PACKED HOUSE: one guest in every seat the lens sees, from behind. The approved cast (Rocketbox, MIT) with captured motion (scratchpad/a52_bake.ts): they sit,
//   some clap along with the count, they jump up when the cloth gives, and cheer with their arms up. Skinned on the graphics card: every guest has a row of bone matrices a frame.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { makeSkinMaterial, makeClothMaterial, makeHairMaterials } from "../people/human.js";
import { makeCast } from "../people/cast.js";
import { VARS, MORE } from "./a52_who";
import { HL, rnd, camFlood, TM, IN0 } from "./a52_lay";
const DIR = "a52_people/", MAPS = "a49_people/"; let _B = null, _P = null;
const load = () => (_P ??= (async () => {
  const [J, buf] = await Promise.all([fetch(staticFile(DIR + "cast.json")).then((r) => r.json()), fetch(staticFile(DIR + "cast.bin")).then((r) => r.arrayBuffer())]);
  const C = { ...makeCast(""), ...MORE }, L = new THREE.TextureLoader(), jobs = [], T = {}, tx = (dir, n, srgb) => { if (!T[n]) { let ok, no; jobs.push(new Promise((a, b) => { ok = a; no = b; })); const t = L.load(staticFile(dir + n), ok, undefined, () => no(new Error("map " + n))); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; T[n] = t; } return T[n]; };
  const mats = {}; for (const k of Object.keys(J.models)) { const c = C[k], H = c.headFrom || c, tex = (n, srgb) => tx(c.own ? DIR : MAPS, n, srgb); mats[k] = { head: makeSkinMaterial({ map: tex(H.head.map, true), normalMap: tex(H.head.normal), specMap: tex(H.head.spec) }), body: makeClothMaterial({ map: tex(c.body.map, true), normalMap: tex(c.body.normal), specMap: tex(c.body.spec), ...(c.cloth || {}) }), hair: H.hair ? makeHairMaterials({ map: tex(H.hair, true), tint: H.hairTint || [1, 1, 1] })[0] : null }; }
  await Promise.all(jobs); const { nf, nb } = J, nv = J.vars.length, A = new Float32Array(nb * 3 * nf * nv * 4); J.vars.forEach((v, i) => A.set(new Float32Array(buf, v.pal, nf * nb * 12), i * nf * nb * 12));
  const pal = new THREE.DataTexture(A, nb * 3, nf * nv, THREE.RGBAFormat, THREE.FloatType); pal.minFilter = pal.magFilter = THREE.NearestFilter; pal.generateMipmaps = false; pal.needsUpdate = true;
  const models = {}; for (const [k, m] of Object.entries(J.models)) models[k] = m.parts.map((p) => { const g = new THREE.BufferGeometry(), I = new Int16Array(buf, p.pos, p.n * 3); g.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(I, (x) => x / 10000), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Int16Array(buf, p.nor, p.n * 3), 3, true)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(buf, p.uv, p.n * 2), 2)); g.setAttribute("aCoat", new THREE.BufferAttribute(new Uint8Array(buf, p.coat, p.n), 1, true)); g.setAttribute("aSi", new THREE.BufferAttribute(Float32Array.from(new Uint8Array(buf, p.si, p.n * 4)), 4)); g.setAttribute("aSw", new THREE.BufferAttribute(new Uint16Array(buf, p.sw, p.n * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.idx, p.ni), 1)); return { g, kind: p.kind, mat: mats[k][p.kind] }; });
  _B = { J, pal, models }; return _B;
})());
const COATS = ["#1E2C48", "#2B2E35", "#5A1C28", "#3C4A34", "#4A3A2C", "#24485A", "#6E6A62", "#141A2A", "#7A5230", "#35304E", "#8C8578", "#2E4A6E", "#4C2230", "#B9B0A0", "#1C3A36", "#3A3D44"], PANTS = ["#39414E", "#6E7788", "#2A2F3A", "#7E7768"];
const HAIRS = [[1.1, 1.0, 0.92], [1.9, 1.35, 0.95], [2.8, 1.9, 1.2], [5.2, 3.5, 1.9], [1.3, 1.1, 0.95], [3.2, 1.7, 0.95], [2.0, 1.5, 1.15], [6.2, 4.7, 2.8]];   // black, dark brown, brown, blond …
/** skinned instances: bones from the palette texture, row = performance and frame; each guest's own coat and trouser colour */
const skinned = (base, pal, nb, body) => {
  const m = base.clone(), was = base.onBeforeCompile; m.map = base.map; m.userData = {}; if (body) m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh, r) => { was && was.call(m, sh, r); sh.uniforms.pal = { value: pal };
    sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>
      uniform highp sampler2D pal; attribute vec4 aSi; attribute vec4 aSw; attribute float iRow; attribute float aCoat; attribute vec3 iHair; varying vec3 vHr; varying float vCt;${body ? " attribute vec3 iCoat; attribute vec3 iPants; varying vec3 vCo; varying vec3 vPa;" : ""}
      mat4 bone(float b){ int c = int(b + 0.5) * 3, r = int(iRow + 0.5); vec4 x = texelFetch(pal, ivec2(c, r), 0), y = texelFetch(pal, ivec2(c + 1, r), 0), z = texelFetch(pal, ivec2(c + 2, r), 0); return mat4(x.x, y.x, z.x, 0.0, x.y, y.y, z.y, 0.0, x.z, y.z, z.z, 0.0, x.w, y.w, z.w, 1.0); }
      mat4 gB;`)
      .replace("#include <beginnormal_vertex>", "gB = bone(aSi.x) * aSw.x + bone(aSi.y) * aSw.y + bone(aSi.z) * aSw.z + bone(aSi.w) * aSw.w;\n#include <beginnormal_vertex>\nobjectNormal = normalize(mat3(gB) * objectNormal);")
      .replace("#include <begin_vertex>", `#include <begin_vertex>\ntransformed = (gB * vec4(transformed, 1.0)).xyz; vCt = aCoat; vHr = iHair;${body ? " vCo = iCoat; vPa = iPants;" : ""}`);
    if (!body) sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vHr;").replace("#include <map_fragment>", "#include <map_fragment>\n{ float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), hm = smoothstep(0.16, 0.07, lm); diffuseColor.rgb = mix(diffuseColor.rgb, lm * vHr, hm * 0.9); }");
    if (body) sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vCt; varying vec3 vCo; varying vec3 vPa;").replace("#include <color_fragment>", `#include <color_fragment>
      { float ck = smoothstep(0.42, 0.55, vCt), lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); vec3 ct = vCo * (0.55 + 0.6 * smoothstep(0.02, 0.5, lm)); vec3 pt = mix(diffuseColor.rgb * vPa * 1.7, diffuseColor.rgb, gSkin); gSkin *= 1.0 - ck; diffuseColor.rgb = mix(pt, ct, ck); }`); };
  m.customProgramCacheKey = () => "a52" + (body ? "b" : "s") + (base.customProgramCacheKey?.() ?? ""); return m;
};
/** who sits where: every seat of the rows in front of the lens that is ever inside the picture */
export const GUESTS = (() => {
  const L = [], C = [TM.a, 40, 80, IN0].map(camFlood);
  for (let r = 0; r < 27; r++) { const z = -6.2 - r * 0.98; for (let i = 0; i < 36; i++) { const x = (i - 17) * 0.565; if (Math.abs(Math.abs(x) - 3.6) < 0.72) continue; const n = r * 41 + i, q = (k) => rnd(n * 7.13 + k * 3.7); if (q(9) < 0.025) continue;
    const zz = z + 0.0016 * x * x - 0.27; if (!C.some((c) => { const d = c.pos[2] - zz - 0.1; return d > 0.35 && Math.abs(x - c.pos[0]) < d * 0.277 + 0.55; })) continue;
    // neighbours never share a performance: a walk through the list with a prime step a row
    const v = (i * 7 + r * 4 + Math.floor(q(1) * 2)) % VARS.length, early = q(2) < 0.22 ? 9 : 0, dt = Math.round((q(3) - 0.5) * 15) + early;
    L.push({ x, y: HL.floorY(z), z: zz, v, dt, k: 0.95 + 0.09 * q(4), ry: Math.PI + 0.10 * (q(5) - 0.5) - x * 0.012, hair: HAIRS[Math.floor(q(10) * HAIRS.length)], coat: COATS[Math.floor(q(6) * COATS.length)], pants: PANTS[Math.floor(q(7) * 4)], mir: q(8) < 0.5 }); } }
  return L;
})();
let _S = null;
const build = (B) => {
  const G = new THREE.Group(), groups = {}, C = new THREE.Color(), ims = [], up = new THREE.Vector3(0, 1, 0); GUESTS.forEach((o, i) => (groups[VARS[o.v].model] ??= []).push(i));
  for (const [model, ids] of Object.entries(groups)) for (const p of B.models[model]) {
    const g = p.g.clone(), row = new THREE.InstancedBufferAttribute(new Float32Array(ids.length), 1); g.setAttribute("iRow", row);
    { const a = new Float32Array(ids.length * 3); ids.forEach((id, j) => { const n = VARS[GUESTS[id].v].model, h = GUESTS[id].hair; a.set(n === "elder" || n === "diner_regular" ? [1, 1, 1] : n === "afro" || n === "black" ? [1.25, 1.08, 0.96] : h, j * 3); }); g.setAttribute("iHair", new THREE.InstancedBufferAttribute(a, 3)); }
    if (p.kind === "body") { const a = new Float32Array(ids.length * 3), b = new Float32Array(ids.length * 3); ids.forEach((id, j) => { C.set(GUESTS[id].coat); a.set([C.r, C.g, C.b], j * 3); C.set(GUESTS[id].pants); b.set([C.r, C.g, C.b], j * 3); }); g.setAttribute("iCoat", new THREE.InstancedBufferAttribute(a, 3)); g.setAttribute("iPants", new THREE.InstancedBufferAttribute(b, 3)); }
    const im = new THREE.InstancedMesh(g, skinned(p.mat, B.pal, B.J.nb, p.kind === "body"), ids.length); ids.forEach((id, j) => { const o = GUESTS[id]; im.setMatrixAt(j, new THREE.Matrix4().compose(new THREE.Vector3(o.x, o.y, o.z), new THREE.Quaternion().setFromAxisAngle(up, o.ry), new THREE.Vector3(o.k, o.k, o.k))); });
    im.frustumCulled = false; im.castShadow = im.receiveShadow = false; im.userData = { noShadow: true, noMirror: true }; G.add(im); ims.push([row, ids]);
  }
  return { G, ims, B };
};
export const House = ({ f }) => {
  const [ok, setOk] = useState(!!_B), advance = useThree((s) => s.advance);
  useEffect(() => { if (_B) { setOk(true); return undefined; } const h = delayRender("a52: the audience loads", { timeoutInMilliseconds: 230000 }); load().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("a52 cast", e); continueRender(h); }); return undefined; }, []);
  const S = useMemo(() => (ok && _B ? (_S ??= build(_B)) : null), [ok]); if (!S) return null;
  const { nf, f0 } = S.B.J; for (const [row, ids] of S.ims) { ids.forEach((id, j) => { const o = GUESTS[id]; row.array[j] = o.v * nf + Math.max(0, Math.min(nf - 1, Math.round(f) + o.dt - f0)); }); row.needsUpdate = true; }
  return <primitive object={S.G} />;
};
