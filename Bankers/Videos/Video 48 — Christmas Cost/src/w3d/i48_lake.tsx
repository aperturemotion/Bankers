// @ts-nocheck
// ★ V48 HOOK "THE CRACKING ICE" — the lake: a plate of black ice cut into pieces along its cracks (i48_lay.ts), the cracks as white sheets running through its
//   thickness, frozen bubbles, snow on top, the night sky; the water below. What is above the ice is drawn into a picture first; the underside of the ice, the broken
//   faces and the water's surface show that picture bent and tinted (LakePass). Everything is a pure function of f.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex, rnd } from "./a48_kit";
import { FOG } from "./kit";
import { PLATE, HT, LEVEL, REG, HEAP, T, sagAt, press } from "./i48_lay";
import { FALL, FALL_R, ORDER } from "./i48_fall";

// ── the two baked maps (SOURCES: ice photos ambientCG Ice003 / Ice004; waves made here) ─────────────────────────────────────
const loader = new THREE.TextureLoader(), _t = {}; let redraw = null;
const Redraw = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const tex = (n) => (_t[n] ??= (() => { const h = delayRender("ice map " + n, { timeoutInMilliseconds: 230000 }), go = () => requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} continueRender(h); }); const t = loader.load(staticFile("tex/i48_ice/" + n), () => { t.needsUpdate = true; go(); }, undefined, go); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; })());

// ── colours (linear) ────────────────────────────────────────────────────────────────────────────────────────────────────────
export const DEEP = "#07284F";                                                  // the water's own blue
const col = (h) => new THREE.Color(h);
export const U = { uF: { value: 0 }, uRes: { value: new THREE.Vector2(1080, 1920) }, tBack: { value: null }, tIce: { value: null }, tRip: { value: null }, uDeep: { value: col(DEEP) }, uHeap: { value: new THREE.Vector4(HEAP[0], 0.4, HEAP[1], 1) }, uOpen: { value: 0 } };
const COMMON = `
uniform float uF; uniform vec2 uRes; uniform sampler2D tBack, tIce, tRip; uniform vec3 uDeep; uniform vec4 uHeap; uniform float uOpen;
const vec3 WARM = vec3(1.0, 0.56, 0.20); const vec3 MOON = vec3(0.50, 0.72, 1.0);
float warmAt(vec3 w){ vec2 d = (w.xz - uHeap.xz) / vec2(1.0, 1.25); return exp(-dot(d, d) * 0.85) * uHeap.w; }
vec3 water(vec3 c, float d){ float k = 1.0 - exp(-pow(d * 0.17, 2.0)); return mix(c, uDeep, k); }
`;
const END = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;

// ── the pieces' poses ───────────────────────────────────────────────────────────────────────────────────────────────────────
const V = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1), AX = new THREE.Vector3(1, 0, 0), AZ = new THREE.Vector3(0, 0, 1);
const SLOT = {}; ORDER.forEach((id, i) => (SLOT[id] = i));
export const bakedPose = (f, slot) => { const o = FALL[Math.min(FALL.length - 1, Math.max(0, f - FALL_R))], k = slot * 7; return new THREE.Matrix4().compose(V.set(o[k], o[k + 1], o[k + 2]).clone(), Q.set(o[k + 3], o[k + 4], o[k + 5], o[k + 6]).clone(), ONE); };
/** cell i at frame f: its middle at (cx, HT/2, cz) while whole */
export const cellPose = (f, i) => { const c = PLATE().cells[i]; if (f >= FALL_R && SLOT[i] != null) return bakedPose(f, SLOT[i]); const s = sagAt(c.c[0], c.c[1], i, Math.min(f, FALL_R)); return new THREE.Matrix4().compose(V.set(c.c[0], HT / 2 + s.y, c.c[1]).clone(), Q.setFromAxisAngle(AX, s.rx).multiply(Q2.setFromAxisAngle(AZ, s.rz)).clone(), ONE); };
let _pf = null, _pc = null;
const poses = (f) => { if (_pf !== f) { _pf = f; _pc = PLATE().cells.map((c) => cellPose(f, c.i)); } return _pc; };

// ── merged geometry whose pieces are placed on the CPU each frame ───────────────────────────────────────────────────────────
class Pieces {
  constructor(attrs = {}) { this.p = []; this.n = []; this.id = []; this.ix = []; this.at = Object.fromEntries(Object.entries(attrs).map(([k, s]) => [k, { s, v: [] }])); }
  get count() { return this.id.length; }
  v(i, p, n, a = {}) { this.p.push(...p); this.n.push(...n); this.id.push(i); for (const k in this.at) { const x = a[k]; Array.isArray(x) ? this.at[k].v.push(...x) : this.at[k].v.push(x); } return this.id.length - 1; }
  tri(a, b, c) { this.ix.push(a, b, c); }
  build() { const g = new THREE.BufferGeometry(); this.P = new Float32Array(this.p); this.N = new Float32Array(this.n); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.p.length), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(this.n.length), 3)); for (const [k, a] of Object.entries(this.at)) g.setAttribute(k, new THREE.Float32BufferAttribute(a.v, a.s)); g.setIndex(this.ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 60); this.g = g; return this; }
  place(M) { const a = this.g.attributes.position.array, b = this.g.attributes.normal.array, { P, N, id } = this; for (let i = 0; i < id.length; i++) { const e = id[i] < 0 ? null : M[id[i]].elements, k = i * 3, x = P[k], y = P[k + 1], z = P[k + 2], u = N[k], v = N[k + 1], w = N[k + 2]; if (!e) { a[k] = x; a[k + 1] = y; a[k + 2] = z; b[k] = u; b[k + 1] = v; b[k + 2] = w; continue; } a[k] = e[0] * x + e[4] * y + e[8] * z + e[12]; a[k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; a[k + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; b[k] = e[0] * u + e[4] * v + e[8] * w; b[k + 1] = e[1] * u + e[5] * v + e[9] * w; b[k + 2] = e[2] * u + e[6] * v + e[10] * w; } this.g.attributes.position.needsUpdate = true; this.g.attributes.normal.needsUpdate = true; }
}
const outline = (c) => { const o = []; c.E.forEach((e) => e.pts.slice(0, -1).forEach((p) => o.push(p))); return o; };
const H2 = HT / 2, FAR = 17;
const OUTER = [[-FAR, REG.x0, -FAR, FAR], [REG.x1, FAR, -FAR, FAR], [REG.x0, REG.x1, -FAR, REG.z0], [REG.x0, REG.x1, REG.z1, FAR]];
/** the solid pieces: underside, broken sides, top */
const solid = () => { const B = new Pieces({ aR: 3, aK: 2 });                   // aR = where it was in the whole plate; aK = [side?, crack time]
  for (const c of PLATE().cells) { const [cx, cz] = c.c, L = outline(c), sh = L.map((p) => new THREE.Vector2(p[0], p[1])), F = THREE.ShapeUtils.triangulateShape(sh, []);
    for (const top of [0, 1]) { const y = top ? H2 : -H2, a0 = B.count; L.forEach((p) => B.v(c.i, [p[0] - cx, y, p[1] - cz], [0, top ? 1 : -1, 0], { aR: [p[0], top ? HT : 0, p[1]], aK: [0, p[2]] })); F.forEach(([a, b, d]) => B.tri(a0 + a, a0 + b, a0 + d)); }
    if (c.live) L.forEach((p, k) => { const q = L[(k + 1) % L.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let nx = (q[1] - p[1]) / l, nz = -(q[0] - p[0]) / l; if (nx * (p[0] - cx) + nz * (p[1] - cz) < 0) { nx = -nx; nz = -nz; } const i = [[p, -H2], [q, -H2], [q, H2], [p, H2]].map(([r, y]) => B.v(c.i, [r[0] - cx, y, r[1] - cz], [nx, 0, nz], { aR: [r[0], y + H2, r[1]], aK: [1, r[2]] })); B.tri(i[0], i[1], i[2]); B.tri(i[0], i[2], i[3]); }); }
  for (const [x0, x1, z0, z1] of OUTER) { const i = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => B.v(-1, [x, 0, z], [0, -1, 0], { aR: [x, 0, z], aK: [0, 1e4] })); B.tri(i[0], i[1], i[2]); B.tri(i[0], i[2], i[3]); }
  return B.build(); };
/** the snow lying on top (seen from below through the ice) */
const snowTop = () => { const B = new Pieces({ aR: 3 });
  for (const c of PLATE().cells) { const [cx, cz] = c.c, L = outline(c), F = THREE.ShapeUtils.triangulateShape(L.map((p) => new THREE.Vector2(p[0], p[1])), []), a0 = B.count; L.forEach((p) => B.v(c.i, [p[0] - cx, H2 + 0.004, p[1] - cz], [0, 1, 0], { aR: [p[0], HT, p[1]] })); F.forEach(([a, b, d]) => B.tri(a0 + a, a0 + b, a0 + d)); }
  for (const [x0, x1, z0, z1] of OUTER) { const i = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => B.v(-1, [x, HT + 0.004, z], [0, 1, 0], { aR: [x, HT, z] })); B.tri(i[0], i[1], i[2]); B.tri(i[0], i[2], i[3]); }
  return B.build(); };
/** the cracks: white sheets through the thickness (rough, not quite upright), drawn into the picture behind the ice */
const sheets = () => { const B = new Pieces({ aC: 4 });                         // aC = [time, along, up 0…1, strength]
  for (const c of PLATE().cells) { const [cx, cz] = c.c; for (const e of c.E) { if (e.j < 0 || e.j < c.i) continue; let s = rnd(c.i * 13 + e.j) * 5; const lean = 0.10 * (rnd(c.i * 17 + e.j * 3) - 0.5), NV = 4;
      const q0 = e.pts[0], q1 = e.pts[e.pts.length - 1], l = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1, nx = -(q1[1] - q0[1]) / l, nz = (q1[0] - q0[0]) / l, a0 = B.count, n = e.pts.length;
      e.pts.forEach((p, m) => { if (m) s += Math.hypot(p[0] - e.pts[m - 1][0], p[1] - e.pts[m - 1][1]); for (let v = 0; v <= NV; v++) { const u = v / NV, o = lean * u * Math.sin(Math.PI * m / Math.max(1, n - 1)) + 0.016 * (rnd(c.i * 7 + e.j * 11 + m * 5 + v) - 0.5) * u; B.v(c.i, [p[0] - cx + nx * o, -H2 + 0.002 + u * (HT - 0.006), p[1] - cz + nz * o], [nx, 0, nz], { aC: [p[2] + u * 2.5, s, u, 0.6 + 0.6 * rnd(c.i * 5 + e.j)] }); } });
      for (let m = 0; m < n - 1; m++) for (let v = 0; v < NV; v++) { const a = a0 + m * (NV + 1) + v, b = a + NV + 1; B.tri(a, b, a + 1); B.tri(b, b + 1, a + 1); } } }
  return B.build(); };
/** the same cracks where they reach the underside: a bright rough line with a frosted edge, on both pieces; plus hair cracks running into the pieces */
const lines = () => { const B = new Pieces({ aC: 4 });                          // aC = [time, along, across 0…1, strength]
  const Y = -H2 - 0.0012;
  for (const c of PLATE().cells) { const [cx, cz] = c.c, tag = c.i === 0;
    c.E.forEach((e, ei) => { if (e.j < 0) return; let s = rnd(Math.min(c.i, e.j) * 13 + Math.max(c.i, e.j)) * 9; const n = e.pts.length, a0 = B.count, W = tag ? 0.02 : 0.05, k = 0.7 + 0.5 * rnd(c.i * 3 + e.j * 3);
      e.pts.forEach((p, m) => { const a = e.pts[Math.max(0, m - 1)], b = e.pts[Math.min(n - 1, m + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; if (nx * (cx - p[0]) + nz * (cz - p[1]) < 0) { nx = -nx; nz = -nz; } const w = W * (0.55 + 0.9 * rnd(c.i * 29 + ei * 7 + m)) * (m === 0 || m === n - 1 ? 0.5 : 1); if (m) s += Math.hypot(p[0] - e.pts[m - 1][0], p[1] - e.pts[m - 1][1]); B.v(c.i, [p[0] - cx, Y, p[1] - cz], [0, -1, 0], { aC: [p[2], s, 0, k] }); B.v(c.i, [p[0] - cx + nx * w, Y, p[1] - cz + nz * w], [0, -1, 0], { aC: [p[2] + 1, s, w / 0.05, k] }); });
      for (let m = 0; m < n - 1; m++) { const a = a0 + m * 2; B.tri(a, a + 2, a + 1); B.tri(a + 1, a + 2, a + 3); } });
    if (tag) continue;
    const L = outline(c); for (let h = 0; h < 4; h++) { const st = L[Math.floor(rnd(c.i * 41 + h * 7) * L.length)]; if (!(st[2] < 1e3)) continue; let x = st[0], z = st[1], t = st[2] + 3; let dx = cx - x, dz = cz - z; const D = Math.hypot(dx, dz) || 1; let an = Math.atan2(dz, dx) + 1.1 * (rnd(c.i * 43 + h) - 0.5); const N = 4 + Math.floor(5 * rnd(c.i * 47 + h * 3)), a0 = B.count; if (D < 0.05) continue;
      for (let m = 0; m <= N; m++) { const w = 0.0042 * (1 - m / N) + 0.0008, px = -Math.sin(an) * w, pz = Math.cos(an) * w; B.v(c.i, [x - cx - px, Y, z - cz - pz], [0, -1, 0], { aC: [t, m * 0.03, -1, 0.8] }); B.v(c.i, [x - cx + px, Y, z - cz + pz], [0, -1, 0], { aC: [t, m * 0.03, -1, 0.8] }); an += 0.9 * (rnd(c.i * 53 + h * 11 + m) - 0.5); const st2 = 0.028; const nx = x + Math.cos(an) * st2, nz = z + Math.sin(an) * st2; if (Math.hypot(nx - cx, nz - cz) > D * 1.02) break; x = nx; z = nz; t += 1.1; }
      for (let v = a0; v + 3 < B.count; v += 2) { B.tri(v, v + 2, v + 1); B.tri(v + 1, v + 2, v + 3); } } }
  return B.build(); };

// ── materials ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const VERT = (at, vary) => `attribute ${at}; varying ${vary}; varying vec3 vW; varying vec3 vN; varying float vD; void main(){ VSET vec4 w = modelMatrix * vec4(position, 1.0); vW = position; vN = normalize(normal); vec4 m = viewMatrix * w; vD = -m.z; gl_Position = projectionMatrix * m; }`;
/** the ice seen from the water: the picture behind it bent by the waves of its underside, tinted, with the photographed white veins lit by moon and presents */
const iceM = () => new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, toneMapped: true,
  vertexShader: `attribute vec3 aR; attribute vec2 aK; varying vec3 vR; varying vec2 vK; varying vec3 vW; varying vec3 vWW; varying vec3 vN; varying float vD; void main(){ vR = aR; vK = aK; vec4 w = modelMatrix * vec4(position, 1.0); vW = position; vWW = w.xyz; vN = normalize(normal); vec4 m = viewMatrix * w; vD = -m.z; gl_Position = projectionMatrix * m; }`,
  fragmentShader: COMMON + `varying vec3 vR; varying vec2 vK; varying vec3 vW; varying vec3 vWW; varying vec3 vN; varying float vD;
void main(){ vec2 s = gl_FragCoord.xy / uRes; float side = vK.x; vec2 uv = side > 0.5 ? vec2(vR.x + vR.z * 0.7, vR.y * 1.4) : vR.xz;
  vec3 r1 = texture2D(tRip, uv * 0.42).xyz * 2.0 - 1.0, r2 = texture2D(tRip, uv * 1.35 + 0.37).xyz * 2.0 - 1.0; vec2 n = r1.xy * 0.8 + r2.xy * 0.30;
  vec3 V = normalize(cameraPosition - vWW); vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N; float ndv = clamp(dot(N, V), 0.0, 1.0);
  float tagK = 1.0 - smoothstep(0.42, 0.62, length(vR.xz / vec2(1.25, 0.85)));               // calm, clear ice over the tag: the number stays sharp
  float bend = mix(0.0125, 0.0016, tagK) * mix(1.0, 3.0, side); vec2 o = n * vec2(1.0, 0.35 + 0.65 * ndv) * bend / max(0.6, vD * 0.5);
  vec3 b0 = textureLod(tBack, s + o, side > 0.5 ? 2.0 : mix(0.5, 0.0, tagK)).rgb, b1 = textureLod(tBack, s + o * 2.0, 5.0).rgb;
  float a = texture2D(tIce, uv * 0.40 + 0.13).r, b = texture2D(tIce, uv.yx * 0.23 + 0.55).g; float vein = pow(a, 1.6) * 0.9 + pow(b, 2.2) * 0.55; vein *= mix(1.0, 0.16, tagK);
  float w = warmAt(vR); vec3 lit = MOON * (0.10 + 0.05 * r1.z) * mix(1.0, 1.25, uOpen) + WARM * w * mix(0.50, 0.12, uOpen) + b1 * mix(0.45, 0.12, uOpen) + vec3(0.0, 0.02, 0.05) * uOpen;
  vec3 c = b0 * vec3(0.90, 0.96, 1.0) * mix(0.95, 0.74, side) + vein * lit * mix(vec3(1.0), vec3(0.60, 0.90, 1.24), uOpen) * mix(1.0, 1.25, side) + b1 * mix(0.24, 0.08, tagK) * mix(1.0, 0.5, uOpen);
  float up = clamp(N.y * -0.5 + 0.5, 0.0, 1.0); c += side * (vec3(0.035, 0.085, 0.155) + WARM * w * 0.05) * (0.35 + 0.65 * vein);
  vec3 H = normalize(V + normalize(vec3(-0.35, -0.5, 0.45))); float sp = pow(max(0.0, dot(normalize(N + vec3(n.x, 0.0, n.y) * 0.5), H)), 60.0); c += MOON * sp * 0.22;
  float fr = pow(1.0 - ndv, 4.0); c = mix(c, uDeep * 1.25, fr * 0.55);
  gl_FragColor = vec4(water(c, vD), 1.0);` + END + `}` });
const waterM = () => new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
  vertexShader: `varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = position; vec4 m = viewMatrix * w; vD = -m.z; gl_Position = projectionMatrix * m; }`,
  fragmentShader: COMMON + `varying vec3 vW; varying float vD;
void main(){ vec2 s = gl_FragCoord.xy / uRes; float t = uF * 0.011; vec2 n = (texture2D(tRip, vW.xy * 0.75 + vec2(t, -t * 0.7)).xy + texture2D(tRip, vW.yx * 1.9 + vec2(-t * 1.6, t)).xy - 1.0);
  vec3 b0 = textureLod(tBack, s + n * 0.045, 1.6).rgb, b1 = textureLod(tBack, s + n * 0.09, 4.5).rgb; float g = smoothstep(0.10, 0.62, length(n));
  vec3 c = b0 * vec3(0.72, 0.92, 1.0) + b1 * 0.35 + MOON * (0.05 + 0.34 * g * g) + WARM * warmAt(vec3(vW.x, 0.0, -vW.y)) * (0.05 + 0.25 * g);
  gl_FragColor = vec4(water(c, vD), 1.0);` + END + `}` });
const crackV = `attribute vec4 aC; varying vec4 vC; varying vec3 vW; varying vec3 vN; varying float vD; void main(){ vC = aC; vec4 w = modelMatrix * vec4(position, 1.0); vW = position; vN = normal; vec4 m = viewMatrix * w; vD = -m.z; gl_Position = projectionMatrix * m; }`;
const sheetM = () => new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, transparent: true, depthWrite: false, vertexShader: crackV,
  fragmentShader: COMMON + `varying vec4 vC; varying vec3 vW; varying vec3 vN; varying float vD;
void main(){ float z = texture2D(tIce, vec2(vC.y * 0.8, vC.z * 0.17 + vC.w)).r, y = texture2D(tIce, vec2(vC.y * 2.3 + 0.3, vC.z * 0.5)).g; float age = uF - vC.x - (z - 0.4) * 3.0; float on = smoothstep(0.0, 2.0, age); if (on <= 0.001) discard;
  float a = on * vC.w * (0.05 + 0.52 * pow(z, 1.5) + 0.30 * y * y) * (0.75 + 0.5 * smoothstep(0.8, 1.0, vC.z) + 0.4 * smoothstep(0.12, 0.0, vC.z)) * (1.0 - 0.72 * uOpen) * (1.0 - 0.42 * warmAt(vW));
  float hot = exp(-max(0.0, age) / 5.0); vec3 c = MOON * (0.40 + 1.5 * hot) + vec3(0.10) + WARM * warmAt(vW) * 1.05;
  gl_FragColor = vec4(c, clamp(a, 0.0, 0.92));` + END + `}` });
const lineM = () => new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: crackV,
  fragmentShader: COMMON + `varying vec4 vC; varying vec3 vW; varying vec3 vN; varying float vD;
void main(){ float age = uF - vC.x; float on = smoothstep(0.0, 1.5, age); if (on <= 0.001) discard; float z = texture2D(tIce, vec2(vC.y * 0.9, vC.z * 0.10 + 0.2)).r, q = texture2D(tIce, vec2(vC.y * 3.1, 0.7 + vC.z * 0.2)).g;
  float hair = step(vC.z, -0.5), d = max(vC.z, 0.0); float core = hair > 0.5 ? 0.62 : 1.0 - smoothstep(0.05 + 0.06 * q, 0.13 + 0.07 * q, d); float frost = (1.0 - hair) * pow(max(0.0, 1.0 - d), 2.0) * (0.12 + 0.55 * z * z);
  float a = on * vC.w * max(core * 0.95, frost); float hot = exp(-max(0.0, age) / 5.0); float w = warmAt(vW);
  vec3 c = mix(vec3(0.52, 0.72, 0.98), vec3(0.95, 0.98, 1.0), core) * (0.62 + 1.5 * hot) + WARM * w * 0.55;
  gl_FragColor = vec4(water(c, vD * 0.8), clamp(a, 0.0, 1.0));` + END + `}` });
const snowM = () => new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, transparent: true, depthWrite: false,
  vertexShader: `attribute vec3 aR; varying vec3 vR; varying float vD; void main(){ vR = aR; vec4 m = viewMatrix * modelMatrix * vec4(position, 1.0); vD = -m.z; gl_Position = projectionMatrix * m; }`,
  fragmentShader: COMMON + `varying vec3 vR; varying float vD;
void main(){ float n = texture2D(tIce, vR.xz * 0.17 + 0.4).b, m = texture2D(tIce, vR.zx * 0.62 + 0.1).b, g = texture2D(tIce, vR.xz * 2.7).b; float open = max(1.0 - length((vR.xz - vec2(0.0, -1.0)) / vec2(1.25, 1.75)), 1.0 - length((vR.xz - vec2(0.05, 0.25)) / vec2(0.95, 0.85)));
  float h = n * 0.75 + m * 0.35 - 0.36 - open * 0.75; float a = smoothstep(0.0, 0.16, h); float w = warmAt(vR);
  vec3 c = MOON * (0.055 + 0.075 * (1.0 - smoothstep(0.0, 0.45, h))) * (0.75 + 0.5 * g) + WARM * w * 0.55 * (0.7 + 0.6 * g) * (1.0 - 0.94 * uOpen) + vec3(0.02, 0.05, 0.10) * uOpen;
  gl_FragColor = vec4(c, a * 0.96 * (1.0 - 0.62 * uOpen));   // under water the snow washes off` + END + `}` });

// ── frozen bubbles: stacks of flat white discs at many depths in the ice ────────────────────────────────────────────────────
const discs = () => { const o = []; const cells = PLATE().cells; for (let k = 0; k < 520; k++) { const x = -1.9 + 3.8 * rnd(k * 3 + 5), z = -3.1 + 4.3 * rnd(k * 7 + 3); if (Math.hypot(x / 1.25, z / 0.85) < 0.45) continue; let ci = 0, bd = 9; cells.forEach((c) => { const d = Math.hypot(c.c[0] - x, c.c[1] - z); if (d < bd) { bd = d; ci = c.i; } }); const r = 0.0035 + 0.0125 * Math.pow(rnd(k * 11), 2.2), n = 2 + Math.floor(6 * rnd(k * 13)); let y = 0.02 + 0.06 * rnd(k * 17); for (let j = 0; j < n && y < HT - 0.02; j++) { const q = r * (0.55 + 0.75 * rnd(k * 19 + j)); o.push({ i: ci, p: [x - cells[ci].c[0] + 0.006 * (rnd(k + j * 3) - 0.5), y - H2, z - cells[ci].c[1] + 0.006 * (rnd(k * 3 + j) - 0.5)], r: q, w: Math.exp(-((x * x) + ((z + 1.25) / 1.25) ** 2) * 0.85), a: 0.55 + 0.45 * rnd(k * 23 + j) }); y += 0.018 + 0.026 * rnd(k * 29 + j); } } return o; };
const discTex = () => canvasTex("i48_disc", 128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, "rgba(255,255,255,0.40)"); g.addColorStop(0.62, "rgba(255,255,255,0.50)"); g.addColorStop(0.84, "rgba(255,255,255,0.95)"); g.addColorStop(0.95, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
const Discs = ({ f }) => { const D = useMemo(discs, []); const o = useMemo(() => { const g = new THREE.PlaneGeometry(2, 2); g.rotateX(Math.PI / 2); const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: discTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.34, fog: false }), D.length); const C = new THREE.Color(); D.forEach((d, k) => m.setColorAt(k, C.setRGB(0.36 * d.a + 1.0 * d.w * d.a, 0.52 * d.a + 0.62 * d.w * d.a, 0.78 * d.a + 0.28 * d.w * d.a))); m.frustumCulled = false; m.userData.noShadow = true; m.renderOrder = 3; return m; }, []);
  const P = poses(f), L = new THREE.Matrix4(), M = new THREE.Matrix4(); D.forEach((d, k) => o.setMatrixAt(k, M.multiplyMatrices(P[d.i], L.makeScale(d.r, 1, d.r).setPosition(...d.p)))); o.instanceMatrix.needsUpdate = true; return <primitive object={o} />; };

// ── the night above, the water below ────────────────────────────────────────────────────────────────────────────────────────
const MOON_AT = new THREE.Vector3(-0.27, 0.90, -0.34).normalize();
const skyM = () => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { uM: { value: MOON_AT } }, vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform vec3 uM; varying vec3 vP; float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void main(){ vec3 d = normalize(vP); float e = clamp(d.y, 0.0, 1.0); vec3 c = mix(vec3(0.012, 0.046, 0.115), vec3(0.004, 0.013, 0.040), pow(e, 0.7)); float m = max(0.0, dot(d, uM)); c += vec3(0.42, 0.62, 0.95) * (0.60 * pow(m, 110.0) + 0.20 * pow(m, 12.0)); c += vec3(1.3, 1.4, 1.5) * smoothstep(0.99935, 0.9996, m);
  vec3 q = floor(d * 90.0), r = fract(d * 90.0) - 0.5; float s = h(q); c += vec3(0.8, 0.9, 1.0) * step(0.985, s) * smoothstep(0.32, 0.0, length(r)) * (0.4 + 1.2 * h(q + 3.0)); gl_FragColor = vec4(c, 1.0);` + END + `}` });
const deepM = () => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: COMMON + `varying vec3 vP; void main(){ vec3 d = normalize(vP); vec3 c = mix(uDeep, uDeep * 0.16, smoothstep(0.02, -0.75, d.y)); gl_FragColor = vec4(c, 1.0);` + END + `}` });

// ── light falling into the water: soft slanted shafts, stronger once the ice is open ────────────────────────────────────────
const shaftM = (c, k) => new THREE.ShaderMaterial({ uniforms: { ...U, uC: { value: col(c) }, uK: { value: k } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: COMMON + `uniform vec3 uC; uniform float uK; varying vec2 vU; void main(){ float x = abs(vU.x - 0.5) * 2.0, n = texture2D(tRip, vec2(vU.x * 0.35 + uK * 7.0 + uF * 0.0011, 0.3 + vU.y * 0.03)).z; float a = pow(max(0.0, 1.0 - x * x), 1.6) * pow(vU.y, 1.25) * smoothstep(1.0, 0.94, vU.y) * (0.35 + 1.3 * smoothstep(0.35, 0.75, n)); gl_FragColor = vec4(uC * a * uK * (0.6 + 3.4 * uOpen), a);` + END + `}` });
const SHAFTS = [[-0.95, 0.10, 0.55, 3.0, "#7FB4FF", 0.085, 0.10], [0.98, 0.30, 0.50, 3.2, "#7FB4FF", 0.075, -0.06], [-0.35, -0.95, 0.60, 2.6, "#FFB765", 0.11, 0.06], [0.42, -1.10, 0.55, 2.8, "#FFB765", 0.10, -0.08], [0.02, -1.75, 0.80, 2.8, "#FFB765", 0.09, 0.02], [0.12, 0.34, 0.62, 3.3, "#9CC8FF", 0.07, 0.03]];
const Shafts = () => { const L = useMemo(() => SHAFTS.map(([x, z, w, h, c, k, a]) => ({ g: new THREE.PlaneGeometry(w, h).translate(0, -h / 2, 0), m: shaftM(c, k), p: [x, 0.02, z], r: [0, 0, a] })), []); return L.map((s, i) => <mesh key={i} geometry={s.g} material={s.m} position={s.p} rotation={s.r} renderOrder={6} userData={{ noShadow: true }} frustumCulled={false} />); };

// ── the pass: the world above the ice → a picture the ice bends; the lake's own fog and room light ──────────────────────────
const LAKE_FOG = 0.17, HOUSE_ENV = 0.55;
export const lakeTex = tex;
export const LakePass = ({ on, above, below }) => {
  const rt = useMemo(() => { const r = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, samples: 4 }); return r; }, []);
  const own = React.useRef(false), size = useMemo(() => new THREE.Vector2(), []), { scene } = useThree();
  React.useEffect(() => () => { rt.dispose(); scene.environmentIntensity = HOUSE_ENV; }, []);
  useFrame(({ gl, scene, camera }) => {
    if (!on) { if (own.current) { own.current = false; scene.environmentIntensity = HOUSE_ENV; if (scene.fog) { scene.fog.color.set(FOG.color); scene.fog.density = FOG.density; } } return; }
    own.current = true; scene.environmentIntensity = 0.13; gl.getDrawingBufferSize(size); if (rt.width !== size.x || rt.height !== size.y) rt.setSize(size.x, size.y); U.uRes.value.copy(size); U.tIce.value = tex("veins.jpg"); U.tRip.value = tex("ripple.png"); U.tBack.value = null;
    const a = above.current, b = below.current; if (!a || !b) return; if (scene.fog) { scene.fog.color.set("#0A2140"); scene.fog.density = 0.03; }
    a.visible = true; b.visible = false; const pr = gl.getRenderTarget(); gl.setRenderTarget(rt); gl.clear(); gl.render(scene, camera); gl.setRenderTarget(pr); a.visible = false; b.visible = true; U.tBack.value = rt.texture;
    if (scene.fog) { scene.fog.color.set(DEEP); scene.fog.density = LAKE_FOG; }
  }, -0.5);
  return null;
};
const Placed = ({ make, mat, f, order = 0, ...rest }) => { const B = useMemo(make, []), m = useMemo(mat, []); B.place(poses(f)); return <mesh geometry={B.g} material={m} renderOrder={order} frustumCulled={false} userData={{ noShadow: true }} {...rest} />; };
export const Lake = ({ f, children, below: Below }) => {
  const above = React.useRef(null), below = React.useRef(null), sky = useMemo(skyM, []), deep = useMemo(deepM, []), wat = useMemo(waterM, []), dome = useMemo(() => new THREE.SphereGeometry(60, 48, 32), []), wg = useMemo(() => new THREE.PlaneGeometry(REG.x1 - REG.x0 + 2, REG.z1 - REG.z0 + 2), []);
  const { R } = T(), e = Math.max(0, Math.min(1, (f - R + 2) / 22)); U.uF.value = f; U.uOpen.value = e * e * (3 - 2 * e);
  return (<group>
    <Redraw /><LakePass on={f <= T().cut + 1} above={above} below={below} />
    <group ref={above}>
      <mesh geometry={dome} material={sky} renderOrder={-10} userData={{ noShadow: true }} />
      <Placed make={snowTop} mat={snowM} f={f} order={1} /><Placed make={sheets} mat={sheetM} f={f} order={2} /><Discs f={f} />
    </group>
    {children}
    <group ref={below} visible={false}>
      <mesh geometry={dome} material={deep} renderOrder={-10} userData={{ noShadow: true }} />
      <mesh geometry={wg} material={wat} rotation={[-Math.PI / 2, 0, 0]} position={[(REG.x0 + REG.x1) / 2, LEVEL, (REG.z0 + REG.z1) / 2]} userData={{ noShadow: true }} />
      <Placed make={solid} mat={iceM} f={f} /><Placed make={lines} mat={lineM} f={f} order={4} />
      <Shafts />
      {Below}
    </group>
  </group>);
};
