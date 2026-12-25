// @ts-nocheck
// ★ V49 builder B — THE WAITING FANS: the approved Bankers cast (Rocketbox, MIT) seen from behind, posed offline (scratchpad/b49_bake.ts: hands `relaxed`
//   or `cupGrip` round an umbrella handle, all PASS in handcheck.js) and baked to public/b49_people/figures.{bin,json}; their maps are the ones already
//   in public/a48_people/. Raincoats with skirts and hoods, two plain cloth capes, clear and coloured umbrellas with ribs, stretchers and drops.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex, rnd } from "./kit";
import { S, PH, TN, merge, tube, rb } from "./c48_kit";
import { makeSkinMaterial, makeClothMaterial, makeHairMaterials } from "../people/human.js";
import { makeCast } from "../people/cast.js";
import { M5, SHAFT } from "./b49_who";
import { memo } from "./b49_signs";

// x, z, model, pose, coat, trousers, turn, { hood, skirt, cape, umb: "clear" | colour, pack }
export const FANS = [
  [-1.02, -1.62, 1, "umb", "#F7C62B", "#4C5568", 0.10, { hood: 1, skirt: 1, umb: "clear" }],
  [-0.56, -2.75, 2, "hang", "#1F6F6A", "#2B2F3E", -0.12, { cape: "#1C6C66" }],
  [1.02, -2.15, 0, "umb", "#2A3E6E", "#3A4150", 0.06, { skirt: 1, umb: "#C22A33" }],
  [-1.18, -3.25, 4, "umb", "#5A6274", "#3E434F", -0.05, { umb: "clear", skirt: 1 }],
  [0.74, -3.35, 3, "hang", "#8FA9CC", "#3F4656", 0.14, { hood: 1, skirt: 1, pack: "#B8472E" }],
  [1.32, -3.95, 1, "umb", "#6D3A7C", "#3B4252", -0.10, { umb: "#2C62C9", skirt: 1, hood: 1 }],
  [-0.64, -4.35, 0, "hang", "#C48A1E", "#38404F", 0.05, { cape: "#BF851C" }],
  [-1.22, -5.05, 2, "umb", "#B5343C", "#343A48", 0.0, { umb: "clear", skirt: 1 }],
  [0.72, -5.1, 4, "umb", "#33604A", "#444A56", 0.08, { umb: "#E9B92E", skirt: 1 }],
  [-0.72, -6.2, 3, "umb", "#3E4C66", "#4A4F5A", -0.1, { umb: "#1D8C8C", skirt: 1 }],
  [1.22, -6.1, 1, "umb", "#C95F2A", "#3D4350", 0.1, { umb: "clear", skirt: 1, hood: 1 }],
  [0.64, -7.3, 2, "umb", "#2F5C6E", "#333947", 0.06, { umb: "#C2447E", skirt: 1 }],
  [-1.18, -7.3, 0, "umb", "#4A4458", "#3B404C", -0.04, { umb: "#D9DDE8", skirt: 1 }],
  [-0.62, -8.6, 1, "hang", "#A73E3E", "#444B58", 0.08, { hood: 1, skirt: 1 }],
  [0.80, -9.2, 4, "umb", "#545C6C", "#3A3F4A", -0.08, { umb: "clear", skirt: 1 }],
  [-0.95, -10.4, 2, "umb", "#7A5A34", "#373C48", 0.02, { umb: "#B7323A", skirt: 1 }],
  [1.10, -11.0, 0, "umb", "#2B4470", "#3E4450", 0.04, { umb: "clear", skirt: 1 }],
  [-0.60, -12.8, 3, "umb", "#5D6E82", "#3E434E", -0.06, { umb: "#2F6E4C", skirt: 1 }],
  [0.62, -14.5, 1, "umb", "#8A3B5E", "#3E434E", 0.05, { umb: "#E0A53A", skirt: 1 }],
  [-0.20, -17.2, 2, "hang", "#3E5C8A", "#3E434E", 0.0, { skirt: 1 }],
];
export const FEET = () => FANS.map((p) => [p[0], p[1]]);

let _B = null, _P = null;
const load = () => (_P ??= (async () => {
  const D = "b49_people/", TX = "a48_people/";
  const [J, buf] = await Promise.all([fetch(staticFile(D + "figures.json")).then((r) => r.json()), fetch(staticFile(D + "figures.bin")).then((r) => r.arrayBuffer())]);
  const C = makeCast(""), L = new THREE.TextureLoader(), jobs = [], T = {}, tex = (n, srgb) => { if (!T[n]) { let ok, no; jobs.push(new Promise((a, b) => { ok = a; no = b; })); const t = L.load(staticFile(TX + n), ok, undefined, () => no(new Error("map " + n))); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; T[n] = t; } return T[n]; };
  const mats = {}; for (const k of M5) { const c = C[k], H = c.headFrom || c; mats[k] = { head: makeSkinMaterial({ map: tex(H.head.map, true), normalMap: tex(H.head.normal), specMap: tex(H.head.spec) }), body: makeClothMaterial({ map: tex(c.body.map, true), normalMap: tex(c.body.normal), specMap: tex(c.body.spec), ...(c.cloth || {}) }), hair: H.hair ? makeHairMaterials({ map: tex(H.hair, true), tint: H.hairTint || [1, 1, 1] })[0] : null }; }
  await Promise.all(jobs); const out = {};
  for (const [key, q] of Object.entries(J)) out[key] = { ...q, parts: q.parts.map((p) => { const g = new THREE.BufferGeometry(), A = (Ty, o, n, sz, nr) => new THREE.BufferAttribute(new Ty(buf, o, n * sz), sz, nr);
    const P = new Int16Array(buf, p.pos, p.n * 3), F = new Float32Array(p.n * 3); for (let i = 0; i < F.length; i++) F[i] = P[i] / 10000; g.setAttribute("position", new THREE.BufferAttribute(F, 3));
    g.setAttribute("normal", A(Int16Array, p.nor, p.n, 3, true)); g.setAttribute("uv", A(Float32Array, p.uv, p.n, 2, false)); g.setAttribute("aCoat", A(Float32Array, p.coat, p.n, 1, false)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.idx, p.ni), 1)); g.computeBoundingSphere(); return { g, mat: mats[q.model][p.kind], kind: p.kind }; }) };
  _B = out; return out;
})());
/** wet proofed cloth: soft creases, and rain standing on it in beads that catch the signs (object space, so nothing swims) */
export const WET = `
  float wH(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float wN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(wH(i), wH(i + vec3(1,0,0)), f.x), mix(wH(i + vec3(0,1,0)), wH(i + vec3(1,1,0)), f.x), f.y), mix(mix(wH(i + vec3(0,0,1)), wH(i + vec3(1,0,1)), f.x), mix(wH(i + vec3(0,1,1)), wH(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float wCrease(vec3 p) { vec3 q = p + 0.05 * vec3(wN(p * 7.0), wN(p * 7.0 + 9.0), 0.0); float a = abs(wN(q * vec3(17.0, 9.0, 17.0)) - 0.5) * 2.0, b = abs(wN(q.yxz * vec3(12.0, 30.0, 12.0) + 4.0) - 0.5) * 2.0; return 0.0046 * a * (1.6 - 0.6 * a) + 0.0018 * b; }
  float wDrop(vec3 p, out float m) { vec2 u = vec2(p.x + p.z * 0.6, p.y) * 84.0; float fw = max(length(fwidth(u)), length(fwidth(vec2(p.z, p.y))) * 60.0), vis = smoothstep(0.36, 0.15, fw); float s = sign(p.z) * 7.0; m = 0.0; float h = 0.0; for (int k = 0; k < 2; k++) { vec2 cc = floor(u * (k == 0 ? 1.0 : 0.5)), ff = fract(u * (k == 0 ? 1.0 : 0.5)); float r = wH(vec3(cc, s + float(k) * 3.0)); vec2 o = 0.3 + 0.4 * vec2(wH(vec3(cc, s + 1.0)), wH(vec3(cc, s + 2.0))); float R = 0.27 * r * step(k == 0 ? 0.62 : 0.74, r), d = length((ff - o) * vec2(1.0, 0.8)); float e = 1.0 - smoothstep(R * 0.7, R, d); if (R > 0.0) { h += 0.0010 * sqrt(max(0.0, 1.0 - d * d / (R * R))) * (k == 0 ? 1.0 : 1.7); m = max(m, e); } } m *= vis; return h * vis; }
  vec3 wBump(vec3 sp, vec3 n, float h) { vec3 sx = dFdx(sp), sy = dFdy(sp), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1); return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }`;
/** the figure's own clothes under a wet raincoat: torso and sleeves take the coat's colour and a wet gloss, the trousers their own tint */
const coatMat = (base, coat, pants) => {
  const m = base.clone(), was = base.onBeforeCompile; m.map = base.map; m.userData = {}; m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh, r) => {
    was(sh, r); sh.uniforms.uCoat = { value: new THREE.Color(coat) }; sh.uniforms.uPants = { value: new THREE.Color(pants) };
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCoat; varying float vCt; varying vec3 vOb;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCt = aCoat; vOb = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vCt; varying vec3 vOb; uniform vec3 uCoat; uniform vec3 uPants;\nfloat gCk = 0.0; float gDr = 0.0;" + WET)
      .replace("#include <color_fragment>", `#include <color_fragment>
      { gCk = smoothstep(0.42, 0.55, vCt); float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); float seam = 1.0 - 0.45 * smoothstep(0.004, 0.0015, abs(vOb.x)) * step(vOb.z, 0.0);
        vec3 ct = uCoat * (0.72 + 0.32 * smoothstep(0.02, 0.5, lm)) * seam; vec3 pt = mix(diffuseColor.rgb * uPants * 1.5, diffuseColor.rgb, gSkin); gSkin *= 1.0 - gCk; diffuseColor.rgb = mix(pt, ct, gCk); }`)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n { float hD = wDrop(vOb, gDr); gDr *= gCk; normal = wBump(-vViewPosition, normal, gCk * (wCrease(vOb) * 1.4 + hD)); }")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n roughnessFactor = mix(roughnessFactor * 0.8, 0.34, gCk);")
      .replace("#include <lights_physical_fragment>", "diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.12 + 0.02, gDr); roughnessFactor = mix(roughnessFactor, 0.07, gDr);\n#include <lights_physical_fragment>");
  };
  m.customProgramCacheKey = () => "b49coat" + base.customProgramCacheKey(); return m;
};
// ── tailoring: rings [centre, rx, rz] lofted; the ring starts at the front (+z) ─────────────────────────────────────────────────────
const loft = (rings, { seg = 56, a0 = 0, a1 = 6.2832, fold = 0, nf = 9, ph = 0 } = {}) => {
  const P = [], U = [], I = [], n = rings.length; rings.forEach(([c, rx, rz, k = 0], i) => { for (let j = 0; j <= seg; j++) { const t = a0 + (a1 - a0) * j / seg, q = 1 + fold * k * (0.6 * Math.sin(nf * t + ph) + 0.4 * Math.sin((nf * 1.7 + 0.3) * t + ph * 2.1)); P.push(c[0] + rx * q * Math.sin(t), c[1], c[2] + rz * q * Math.cos(t)); U.push(rx * (t - a0), c[1]); } });
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
const vinyl = (color) => memo("vin" + color, () => { const m = TN("rough_linen", 0.12, color, { rough: 0.55, ns: 0.25, phys: { clearcoat: 0.55, clearcoatRoughness: 0.22 } }).clone(); m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOb;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOb = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vOb; float gDr = 0.0;" + WET).replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n { float hD = wDrop(vOb, gDr); normal = wBump(-vViewPosition, normal, wCrease(vOb) * 1.4 + hD); }").replace("#include <lights_physical_fragment>", "diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.12 + 0.02, gDr); roughnessFactor = mix(roughnessFactor, 0.07, gDr);\n#include <lights_physical_fragment>"); }; m.customProgramCacheKey = () => "b49vinyl"; return m; });
const wool = (color) => memo("woo" + color, () => { const m = TN("Fabric030", 0.16, color, { rough: 0.95, ns: 1.3 }).clone(); m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOb;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOb = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vOb; float gDr = 0.0; float gWt = 0.0;" + WET)
      .replace("#include <color_fragment>", `#include <color_fragment>
        { gWt = smoothstep(1.05, 1.42, vOb.y + 0.16 * (wN(vOb * vec3(14.0, 5.0, 14.0)) - 0.5)); gWt = max(gWt, smoothstep(0.62, 0.42, vOb.y + 0.10 * wN(vOb * vec3(18.0, 4.0, 18.0)))); float weave = 0.88 + 0.24 * wN(vOb * vec3(420.0, 160.0, 420.0)); float hem = smoothstep(0.0022, 0.0012, abs(vOb.y - 0.425)) + smoothstep(0.0022, 0.0012, abs(vOb.x - 0.006)) * step(vOb.z, 0.0); hem *= step(0.35, fract((vOb.y + vOb.x * 1.7) * 70.0)); diffuseColor.rgb *= weave * mix(1.12, 0.62, gWt) * (1.0 + 0.8 * hem); }`)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n { float hD = wDrop(vOb, gDr) * gWt; gDr *= gWt; normal = wBump(-vViewPosition, normal, wCrease(vOb * vec3(1.0, 0.45, 1.0)) * 1.2 + hD); }")
      .replace("#include <lights_physical_fragment>", "diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.3 + 0.03, gDr); roughnessFactor = mix(mix(roughnessFactor, 0.5, gWt), 0.07, gDr);\n#include <lights_physical_fragment>"); }; m.customProgramCacheKey = () => "b49wool"; return m; });
const gear = (b, o, coat, seed) => {
  const G = new THREE.Group(), add = (g, m) => { const e = new THREE.Mesh(g, m); e.castShadow = e.receiveShadow = true; G.add(e); }, [nx, ny, nz] = b.neck, h = b.head, ph = seed * 1.7;
  if (o.skirt && !o.cape) { add(loft([[[0, 1.10, -0.015], 0.178, 0.142], [[0, 1.02, -0.012], 0.198, 0.158, 0.2], [[0, 0.92, -0.008], 0.214, 0.170, 0.5], [[0, 0.78, -0.004], 0.232, 0.186, 0.9], [[0, 0.62, 0], 0.252, 0.204, 1.2], [[0, 0.60, 0], 0.246, 0.198, 1.2]], { fold: 0.055, nf: 7, ph }), vinyl(coat)); add(loft([[[0, 1.085, -0.015], 0.186, 0.150], [[0, 1.05, -0.015], 0.196, 0.158]], {}), vinyl("#" + new THREE.Color(coat).multiplyScalar(0.55).getHexString())); }
  if (o.hood) {   // a soft hood: round over the skull, a little peak at the back, gathered at the neck into a short yoke
    const [hx, hy, hz] = h.c, rx = h.s[0] / 2 + 0.022, rz = h.s[2] / 2 + 0.018, up = h.top + 0.026 - hy, R = [[[nx, ny - 0.105, nz - 0.012], 0.176, 0.126, 0.3], [[nx, ny - 0.06, nz - 0.01], 0.142, 0.112, 0.5], [[nx, ny - 0.012, nz], 0.104, 0.098, 0.8], [[nx, ny + 0.03, nz + 0.012], 0.098, 0.100, 0.9]];
    for (let i = 0; i <= 12; i++) { const q = (-38 + 128 * i / 12) * Math.PI / 180, c = Math.max(0.004, Math.cos(q)), y = q < 0 ? hy + Math.sin(q) * 0.135 : hy + Math.sin(q) * up; R.push([[hx * (i / 12) + nx * (1 - i / 12), y, hz - 0.010 - 0.016 * Math.sin(Math.max(0, q))], rx * Math.pow(c, 0.86), rz * Math.pow(c, 0.86), 0.45 * (1 - i / 12)]); }
    add(loft(R, { a0: 0.72, a1: 6.2832 - 0.72, seg: 72, fold: 0.045, nf: 11, ph }), vinyl(coat)); add(tube([[hx, h.top + 0.026, hz - 0.02], [hx, hy + 0.07, hz - rz * 0.80 - 0.020], [hx, hy - 0.0, hz - rz - 0.012], [hx, hy - 0.09, hz - rz * 0.86], [nx, ny + 0.02, nz - 0.10]], 0.0035, 30, 6), vinyl("#" + new THREE.Color(coat).multiplyScalar(0.8).getHexString()));
  }
  if (o.cape) { const m = wool(o.cape), R = [[[nx, ny + 0.015, nz], 0.082, 0.082, 0], [[nx, ny - 0.03, nz - 0.005], 0.105, 0.100, 0.1], [[0, ny - 0.07, nz - 0.015], 0.180, 0.128, 0.1], [[0, ny - 0.125, nz - 0.018], 0.243, 0.158, 0.25], [[0, ny - 0.26, nz - 0.022], 0.272, 0.186, 0.6], [[0, 1.0, nz - 0.035], 0.296, 0.220, 1.0], [[0, 0.7, nz - 0.055], 0.325, 0.255, 1.3], [[0, 0.40, nz - 0.08], 0.355, 0.292, 1.6], [[0, 0.385, nz - 0.08], 0.350, 0.288, 1.6]]; add(loft(R, { a0: 0.62, a1: 6.2832 - 0.62, seg: 120, fold: 0.085, nf: 11, ph }), m); add(loft([[[nx, ny + 0.055, nz + 0.004], 0.088, 0.088], [[nx, ny + 0.005, nz], 0.098, 0.096]], { a0: 0.5, a1: 5.78 }), m); }
  if (o.pack) { const m = TN("rough_linen", 0.08, o.pack, { rough: 0.7, ns: 0.8 }), y = b.sp[1] - 0.06, z = b.back - 0.09; const bx = (w, hh, d, r, p) => { const e = new THREE.Mesh(rb(w, hh, d, r, 3), m); e.position.set(...p); G.add(e); }; bx(0.31, 0.44, 0.15, 0.055, [0, y, z]); bx(0.23, 0.19, 0.06, 0.025, [0, y - 0.09, z - 0.085]); for (const s of [-1, 1]) { const e = new THREE.Mesh(rb(0.05, 0.3, 0.02, 0.008), S("#1B2130", 0.8)); e.position.set(s * 0.105, y + 0.11, z + 0.082); G.add(e); } const zp = new THREE.Mesh(rb(0.2, 0.006, 0.006, 0.002), S("#B9C2D0", 0.3, 0.9)); zp.position.set(0, y - 0.02, z - 0.117); G.add(zp); }
  return G;
};
// ── umbrellas ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const RU = 0.53, PH_M = 1.02, prof = (t) => [RU * Math.sin(t * PH_M) / Math.sin(PH_M), -RU * (1 - Math.cos(t * PH_M)) / Math.sin(PH_M)];
const canopyG = () => memo("canG", () => { const NR = 14, NA = 96, P = [], U = [], I = []; for (let i = 0; i <= NR; i++) { const t = i / NR; for (let j = 0; j <= NA; j++) { const a = j / NA * 6.28318, c = Math.abs(Math.sin(4 * a)), [r0, y0] = prof(t), r = r0 * (1 - 0.075 * c * t * t), y = y0 + 0.030 * c * Math.sin(t * 2.4) * t - 0.0 + 0.018 * c * t ** 4; P.push(r * Math.cos(a), y, r * Math.sin(a)); U.push(0.5 + 0.5 * t * Math.cos(a), 0.5 + 0.5 * t * Math.sin(a)); } } for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + NA + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; });
const ribsG = () => memo("ribG", () => { const L = []; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28318, c = Math.cos(a), s = Math.sin(a), at = (t, d = 0.006) => { const [r, y] = prof(t); return [r * c, y - d, r * s]; }; L.push(tube([at(0.03), at(0.3), at(0.6), at(0.85), at(1.0, 0.004)], 0.0022, 14, 5)); L.push(tube([[0.014 * c, -0.27, 0.014 * s], at(0.52, 0.01)], 0.0020, 3, 5)); const e = new THREE.SphereGeometry(0.006, 8, 6); e.translate(...at(1.012, 0.004)); L.push(e); } return merge(L); });
const dropsT = (kind) => canvasTex("b49_drops" + kind, 1024, 1024, (c, w, h) => { const clear = kind === "clear"; c.clearRect(0, 0, w, h); c.fillStyle = clear ? "rgba(214,228,246,0.20)" : kind; c.fillRect(0, 0, w, h); c.translate(w / 2, h / 2);
  for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * 6.283; if (!clear) { const g = c.createRadialGradient(0, 0, 0, 0, 0, w / 2); g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(1, "rgba(0,0,0,0.16)"); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, w / 2, a - 0.2, a + 0.2); c.fill(); } const b = k / 8 * 6.283; c.strokeStyle = clear ? "rgba(255,255,255,0.75)" : "rgba(0,0,0,0.35)"; c.lineWidth = clear ? 5 : 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(b) * w / 2, Math.sin(b) * h / 2); c.stroke(); }
  if (clear) { c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 12; for (let k = 0; k < 8; k++) { c.beginPath(); for (let i = 0; i <= 12; i++) { const a = (k + i / 12) / 8 * 6.283; const r = w / 2 - 7; i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); } }
  for (let i = 0; i < 700; i++) { const a = rnd(i * 1.7) * 6.283, r = Math.sqrt(rnd(i * 2.9)) * w * 0.49, x = Math.cos(a) * r, y = Math.sin(a) * r, s = 2 + 6 * rnd(i * 5.3) ** 3; c.fillStyle = clear ? "rgba(235,244,255,0.62)" : "rgba(255,255,255,0.30)"; c.beginPath(); c.ellipse(x, y, s, s * (1 + rnd(i)), a, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.95)"; c.beginPath(); c.arc(x - s * 0.3, y - s * 0.3, s * 0.28, 0, 7); c.fill(); if (rnd(i * 7.1) < 0.2) { c.strokeStyle = clear ? "rgba(235,244,255,0.35)" : "rgba(255,255,255,0.16)"; c.lineWidth = s * 0.7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 60 * rnd(i * 3), y + Math.sin(a) * 60 * rnd(i * 3)); c.stroke(); } }
});
const canopyM = (kind) => memo("canM" + kind, () => kind === "clear" ? new THREE.MeshPhysicalMaterial({ map: dropsT("clear"), transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 }) : new THREE.MeshPhysicalMaterial({ map: dropsT(kind), side: THREE.DoubleSide, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3, sheen: 0.3 }));
export const umbrella = (kind) => {   // apex at the origin, the shaft runs down −y
  const G = new THREE.Group(), L = 1.0, add = (g, m, o = {}) => { const e = new THREE.Mesh(g, m); Object.assign(e, o); G.add(e); return e; }, chrome = S("#D5DBE4", 0.25, 1), white = S("#EEF2F8", 0.4);
  add(canopyG(), canopyM(kind), kind === "clear" ? { renderOrder: 4 } : {}); add(ribsG(), kind === "clear" ? white : chrome); add(memo("shaftG", () => { const g = new THREE.CylinderGeometry(0.0048, 0.0048, L - 0.06, 10); g.translate(0, -(L - 0.06) / 2 + 0.045, 0); const r = new THREE.CylinderGeometry(0.014, 0.012, 0.05, 12); r.translate(0, -0.27, 0); const c = new THREE.CylinderGeometry(0.004, 0.012, 0.055, 12); c.translate(0, 0.035, 0); return merge([g, r, c]); }), chrome);
  add(memo("hookG", () => tube([[0, -L + 0.12, 0], [0, -L + 0.02, 0], [0, -L - 0.05, 0], [0.012, -L - 0.085, 0], [0.04, -L - 0.10, 0], [0.066, -L - 0.083, 0], [0.072, -L - 0.05, 0]], SHAFT.r, 28, 12)), kind === "clear" ? PH("#F4F6FA", { roughness: 0.25, clearcoat: 1 }) : S("#2A1A12", 0.45));
  return G;
};
const Up = new THREE.Vector3(0, 1, 0);
const build = (B) => FANS.map(([x, z, mi, v, coat, pants, t, o], i) => {
  const b = B[M5[mi] + "_" + v], g = new THREE.Group();
  for (const p of b.parts) { if (o.hood && p.kind === "hair") continue; const e = new THREE.Mesh(p.g, p.kind === "body" ? coatMat(p.mat, coat, pants) : p.mat); e.castShadow = e.receiveShadow = true; g.add(e); }
  g.add(gear(b, o, coat, i));
  if (o.umb) { const A = new THREE.Vector3(-SHAFT.a[0], SHAFT.a[1], SHAFT.a[2]), E = new THREE.Vector3(-SHAFT.b[0], SHAFT.b[1], SHAFT.b[2]), d = E.clone().sub(A).normalize(), u = umbrella(o.umb); u.position.copy(A).addScaledVector(d, 1.0); u.quaternion.setFromUnitVectors(Up, d); g.add(u); }
  const c = canvasTex("b49_contact", 128, 128, (q) => { const r = q.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(4,4,10,0.8)"); r.addColorStop(0.5, "rgba(4,4,10,0.4)"); r.addColorStop(1, "rgba(4,4,10,0)"); q.fillStyle = r; q.fillRect(0, 0, 128, 128); });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: c, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.012; sh.userData.noShadow = true; sh.renderOrder = 1; g.add(sh);
  return g;
});
let _F = null;
export const Fans = ({ f }) => {
  const [ok, setOk] = useState(!!_B), advance = useThree((s) => s.advance);
  useEffect(() => { if (_B) return undefined; const h = delayRender("b49: the fans load", { timeoutInMilliseconds: 230000 }); load().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("b49 fans", e); continueRender(h); }); return undefined; }, []);
  const F = useMemo(() => (ok ? (_F ??= build(_B)) : []), [ok]);
  // they shift their weight a little; nobody walks
  return <group>{F.map((g, i) => <group key={i} position={[FANS[i][0], 0.004, FANS[i][1]]} rotation={[0.006 * Math.sin(f / 21 + i * 2), Math.PI + FANS[i][6] + 0.02 * Math.sin(f / 33 + i), 0.010 * Math.sin(f / 27 + i * 1.3)]}><primitive object={g} /></group>)}</group>;
};
