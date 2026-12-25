// @ts-nocheck
// ★ V49 builder A, round 2 — kit of the grand theater's carvings: relief materials (maps baked by scratchpad/a50_bake.py: gold leaf, red bole, dirt, height),
//   their own raking lamps (worked out in the material, so the rail and the penny keep exactly their light), a grid builder and strips that follow an opening.
import * as THREE from "three";
import { own, tx, canvasTex, rnd, softTex } from "./a49_kit";
import { Mesher, Lm } from "./a49_kit";
export const I4 = new THREE.Matrix4();
export const T = (name, kind) => { const t = own(`tex/a50/${name}_${kind}.jpg`, kind === "diff"); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
// lamps that only the hall's ornament sees: [position, colour, strength, reach]
export const HOLD = { stage: 0.42, wall: 0.45, ceil: 0.28, drape: 0.45, seat: 0.85 };   // how much of the station's own lights each group keeps
export const LAMP = {
  stage: [[[-10.5, 11.6, -31.6], "#FFCB90", 1.7, 11], [[0, -0.9, -32.2], "#FF9A48", 1.5, 5.5], [[7.5, 4.0, -29.0], "#6F97F0", 0.42, 9]],
  wall: [[[-9.5, 12.6, -30.8], "#FFD09A", 2.0, 12], [[0, 9.9, -24], "#FFBE7C", 2.0, 9]],
  ceil: [[[0, 10.4, -24], "#FFC180", 3.4, 8.5], [[-9.0, 11.4, -31], "#8FB4FF", 0.9, 12], [[-3.4, 3.75, -1.6], "#FFC084", 2.7, 4.2], [[4.2, 3.7, -6.6], "#FFB26A", 1.6, 4.2]],
  drape: [[[-8.5, 10.5, -31.0], "#FFD0A4", 1.7, 11], [[0, -0.9, -32.4], "#FF8E40", 1.25, 5], [[0, 3.0, -34.4], "#86ACFF", 0.45, 5]],
  seat: [[[0, 9.4, -24], "#FFC58E", 1.7, 11], [[0, 4.2, -5.0], "#FFB98A", 0.55, 6]],
};
/** adds the lamps of `set` to a standard material; sheen: a pile's pale edge (velvet); spec: how much of the station's own highlights stay */
export const rake = (m, set, { sheen = null, spec = 1 } = {}) => {
  const L = LAMP[set], v3 = (a) => `vec3(${a.map((v) => v.toFixed(4)).join(", ")})`, col = (c, k) => { const q = new THREE.Color(c); return v3([q.r * k, q.g * k, q.b * k]); };
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW50;").replace("#include <project_vertex>", "#include <project_vertex>\n{ vec4 w50 = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nw50 = instanceMatrix * w50;\n#endif\nvW50 = (modelMatrix * w50).xyz; }");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vW50;").replace("#include <lights_fragment_begin>", "#include <lights_fragment_begin>\nreflectedLight.directDiffuse *= " + HOLD[set].toFixed(2) + "; reflectedLight.directSpecular *= " + (HOLD[set] * spec).toFixed(3) + ";\n" + L.map(([p, c, k, r]) => `{ vec3 d = ${v3(p)} - vW50; float l = length(d); IncidentLight q; q.visible = true; q.direction = normalize((viewMatrix * vec4(d / l, 0.0)).xyz); q.color = ${col(c, k * 3.14159)} / (1.0 + l * l / ${(r * r).toFixed(1)}); RE_Direct(q, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }`).join("\n"))
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n" + (sheen ? `{ float e = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.2); reflectedLight.directDiffuse += ${v3(sheen)} * e * dot(reflectedLight.directDiffuse, vec3(0.9, 0.5, 0.5)); }` : ""));
  };
  m.customProgramCacheKey = () => "a50" + set + spec + (sheen ? sheen.join() : ""); return m;
};
export const GOLDS = [];   // they get the hall's reflection as soon as the renderer is known
export const relief = (name, depth, o = {}) => {
  const arm = T(name, "arm"), m = new THREE.MeshStandardMaterial({ map: T(name, "diff"), normalMap: T(name, "nor"), roughnessMap: arm, metalnessMap: arm, roughness: 1, metalness: o.metal ?? 0.78, color: o.color ?? "#FFFFFF", vertexColors: true, side: o.side ?? THREE.FrontSide, envMapIntensity: o.env ?? 0.72 });
  if (depth) { m.displacementMap = T(name, "hgt"); m.displacementScale = depth; } if (o.alpha) { m.alphaMap = T(name, "hgt"); m.alphaTest = 0.5; m.alphaToCoverage = true; } m.normalScale.setScalar(o.ns ?? 1); m.shadowSide = o.alpha ? THREE.DoubleSide : THREE.FrontSide; GOLDS.push(m); return rake(m, o.lamps ?? "stage");
};
/** what the gold sees: a dark blue hall, the warm lamps, the pale screen, the red seats below */
const _E = new WeakMap();
export const hallEnv = (gl) => {
  if (_E.has(gl)) return _E.get(gl);
  const mk = (base, list, blur) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: base, side: THREE.BackSide }))); for (const [c, k, p, w, h] of list) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); q.position.set(...p); q.lookAt(0, 0, 0); s.add(q); } const g = new THREE.PMREMGenerator(gl), t = g.fromScene(s, blur).texture; g.dispose(); return t; };
  const gold = mk("#1E2740", [["#FFD8A4", 7, [-9, 8, 7], 6, 4], ["#FFC288", 2.4, [0, 9, 6], 9, 4], ["#FF9A48", 1.7, [0, -8, 6], 12, 5], ["#8FB6FF", 1.8, [9, 3, 7], 4, 9], ["#7A1C22", 0.7, [0, -3, 11], 18, 6], ["#FFE6C0", 5, [6, 9, 3], 2, 2]], 0.03);
  const L = []; for (let i = 0; i < 90; i++) { const a = rnd(i * 3.3) * 6.283, y = rnd(i * 5.1) * 1.9 - 0.95, r = Math.sqrt(1 - y * y), w = 0.5 + 1.5 * rnd(i * 9.7); L.push([i % 3 ? (i % 5 ? "#FFE2B8" : "#FFFFFF") : "#8DB4FF", 6 + 22 * rnd(i * 2.9), [11 * r * Math.cos(a), 11 * y, 11 * r * Math.sin(a)], w, w * 0.6]); }
  const cry = mk("#7C88A8", L, 0); const o = { gold, cry }; _E.set(gl, o); return o;
};
/** a grid nu × nv from P(u, v) → [x, y, z], U(u, v, p) → [u, v]; the face looks along dP/du × dP/dv; C(u, v) → grey for the vertex colour */
export const grid = (nu, nv, P, U = (u, v) => [u, v], C = null) => {
  const n = (nu + 1) * (nv + 1), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), ix = [], e = 1e-3, a = new THREE.Vector3(), b = new THREE.Vector3(), col = C ? new Float32Array(n * 3) : null; let k = 0;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, k++) { const u = i / nu, v = j / nv, p = P(u, v), u0 = Math.max(0, u - e), u1 = Math.min(1, u + e), v0 = Math.max(0, v - e), v1 = Math.min(1, v + e), pu0 = P(u0, v), pu1 = P(u1, v), pv0 = P(u, v0), pv1 = P(u, v1);
    a.set(pu1[0] - pu0[0], pu1[1] - pu0[1], pu1[2] - pu0[2]); b.set(pv1[0] - pv0[0], pv1[1] - pv0[1], pv1[2] - pv0[2]); a.cross(b).normalize(); pos.set(p, k * 3); nor.set([a.x, a.y, a.z], k * 3); uv.set(U(u, v, p), k * 2); if (C) { const c = C(u, v); col.set(Array.isArray(c) ? c : [c, c, c], k * 3); }
    if (i < nu && j < nv) { const q = k + nu + 1; ix.push(k, k + 1, q + 1, k, q + 1, q); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); if (col) g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setIndex(ix); return g;
};
/** merge several geometries that carry their own vertex colours */
export const join = (L) => { let n = 0, m = 0; for (const g of L) { n += g.attributes.position.count; m += g.index.count; } const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), C = new Float32Array(n * 3).fill(1), I = new Uint32Array(m); let a = 0, b = 0; for (const g of L) { P.set(g.attributes.position.array, a * 3); N.set(g.attributes.normal.array, a * 3); U.set(g.attributes.uv.array, a * 2); if (g.attributes.color) C.set(g.attributes.color.array, a * 3); for (let i = 0; i < g.index.count; i++) I[b + i] = a + g.index.array[i]; a += g.attributes.position.count; b += g.index.count; } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
export const moved = (g, p, r = [0, 0, 0], s = [1, 1, 1]) => { const q = g.clone(); q.applyMatrix4(Lm(p, s, r)); return q; };
/** a carved band round a rectangular opening (both jambs and the head, mitred): offsets o0…o1 outward, height z(v), the tile's size in metres; head: false = jambs only */
export const surround = (m, mat, { x0, top, bot, o0, o1, z, tile, step = 0.04, nv = 8, head = true, jambs = true, headX = null, color = "#FFFFFF" }) => {
  const O = (v) => o0 + (o1 - o0) * v, zz = typeof z === "function" ? z : () => z, vt = (v) => v;
  if (head) { const X = (v) => headX ?? x0 + O(v), n = Math.round((2 * X(1)) / step); for (const s of [-1, 1]) m.add(mat, grid(Math.round(n / 2), nv, (u, v) => [s < 0 ? -X(v) * (1 - u) : X(v) * u, top + O(v), zz(v)], (u, v, p) => [Math.abs(p[0]) / tile, vt(v)]), I4, color); }   // mirrored about the middle
  if (jambs) { const n = Math.round((top + o1 - bot) / step); for (const s of [-1, 1]) m.add(mat, grid(n, nv, (u, v) => { const H = top + (headX ? o0 : O(v)), y = s < 0 ? bot + (H - bot) * u : H - (H - bot) * u; return [s * (x0 + O(v)), y, zz(v)]; }, (u, v, p) => [(p[1] - bot) / tile, vt(v)]), I4, color); }
};
/** one straight carved band: from a to b (its length), across w along the unit vector `up`, bent by z(v) along the normal */
export const band = (m, mat, a, b, up, w, tile, { nv = 6, step = 0.05, prof = null, color = "#FFFFFF", o = {}, u0 = 0 } = {}) => {
  const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(), V = new THREE.Vector3(...up), N = D.clone().normalize().cross(V).normalize(); m.add(mat, grid(Math.max(1, Math.round(L / step)), nv, (u, v) => { const q = prof ? prof(v) : 0; return [A.x + D.x * u + V.x * w * v + N.x * q, A.y + D.y * u + V.y * w * v + N.y * q, A.z + D.z * u + V.z * w * v + N.z * q]; }, (u, v) => [u0 + (u * L) / tile, v]), I4, color, o);
};
/** a cut-out carving w × h centred at p */
export const plaque = (m, mat, p, w, h, n, r = [0, 0, 0], color = "#FFFFFF", rect = [0, 0, 1, 1]) => m.add(mat, grid(n, Math.max(2, Math.round((n * h) / w)), (u, v) => [(u - 0.5) * w, (v - 0.5) * h, 0], (u, v) => [rect[0] + u * (rect[2] - rect[0]), rect[1] + v * (rect[3] - rect[1])]), Lm(p, [1, 1, 1], r), color);
export const lathe = (pts, seg = 24) => { const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg); return g; };
export { Mesher, Lm, tx, canvasTex, rnd, softTex };
