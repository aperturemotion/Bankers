// @ts-nocheck
// ★ V41 builder D — THE HOURGLASS (station math, origin [1200,0,0]). A tall brass-and-glass hourglass (1.24 m over its finial) standing on a
//   dark veined-marble plinth. Local metres, y up, the plinth's top at PL.h; the hourglass's glass bottom at HG.y0.
//   · the brass frame: a stepped square base (rounded corners, bevelled) on four bun feet, a matching top plate with a turned finial, four
//     bead-turned columns, spun brass cups round both mouths of the glass;
//   · the glass: one blown double bulb (a lathe of the real profile), MeshPhysical transmission (refraction of the sand and the room behind),
//     a white fresnel rim, the key's specular — it casts no shadow-map shadow itself (real glass throws a faint one: a soft fake on the plinth);
//   · the sand: it really runs at one constant rate — the upper charge sinks with a crater, a falling stream, the lower pile grows as a cone at
//     its angle of repose. 96 precomputed states per bulb of one topology, blended per frame (rev 1: no stepping), conserving the volume;
//     the stream is ~2400 falling grains ending IN the pile's apex every frame (rev 1);
//   · eight etched year rings on the lower bulb at EQUAL-VOLUME heights (each holds one year of the sand: closer where the bulb is wide),
//     the frosted year numbers 2027 … 2034 over them; each ring can light (the Bankers light blue); a clip-on brass tag on ring 2027
//     engraved ≈ $19 BILLION / A YEAR;
//   · the base's front plaque, engraved $156 BILLION over 2026 — 2034 (its inlay lights on the word).
//   · rev 1 ornament: an engraved base top (Greek key, laurel chain, fleurons), a gadrooned skirt, gadrooned cup rings, egg-and-dart over a
//     bead row and a reeded cap on the top plate, a turned urn finial and four corner finials, ball feet, bezel-framed plaque + side cartouches.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01 } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { useEnvFix } from "./d_envfix";
import { rframe, perim, lobes, place } from "./d_mould";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const PL = { w: 0.8, h: 0.95, cap: 1.08, base: 1.0 };            // the plinth: shaft width, height, cap and base widths
export const HG = { feet: 0.03, baseH: 0.14, plate: 0.62, G: 0.96, topH: 0.085 };
HG.y0 = PL.h + HG.feet + HG.baseH;                                           // 1.10: the glass's bottom (= the base plate's top)
HG.yTop = HG.y0 + HG.G;                                                      // 2.06: the glass's top (= the top plate's underside)
const NECK = HG.G / 2;

// ── the glass profile (lower half; the upper half mirrors it), glass-local y from the bottom of the glass ───────────────────────────
const PROF = [[0.0, 0.001], [0.002, 0.06], [0.012, 0.1], [0.035, 0.14], [0.07, 0.175], [0.12, 0.198], [0.17, 0.205], [0.22, 0.198], [0.27, 0.175],
  [0.32, 0.14], [0.365, 0.1], [0.405, 0.062], [0.44, 0.035], [0.465, 0.022], [0.48, 0.018]];
const lin = (y) => { if (y <= 0) return PROF[0][1]; for (let i = 1; i < PROF.length; i++) if (y <= PROF[i][0]) { const [y0, r0] = PROF[i - 1], [y1, r1] = PROF[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return PROF[PROF.length - 1][1]; };
// a smooth version (a centred moving average of the piecewise-linear profile) so the lathe has no kinks
const smoothR = (() => { const N = 961, T = new Float32Array(N); for (let i = 0; i < N; i++) { const y = (i / (N - 1)) * NECK; let s = 0, n = 0; for (let k = -12; k <= 12; k++) { const yy = y + k * 0.0012; if (yy < 0 || yy > NECK) continue; s += lin(yy); n++; } T[i] = s / n; } T[0] = 0.001; return (y) => { const u = clamp01(y / NECK) * (N - 1), i = Math.floor(u), t = u - i; return i >= N - 1 ? T[N - 1] : T[i] * (1 - t) + T[i + 1] * t; }; })();
/** the glass's outer radius at glass-local height y (0 … G) */
export const rOut = (y) => smoothR(y <= NECK ? y : HG.G - y);
const rIn = (y) => Math.max(0.004, rOut(y) - 0.006);                        // the sand's reach inside (glass 4 mm + a margin)

// ── the sand: volumes, the eight equal-volume year rings, the two bulbs' states ─────────────────────────────────────────────────────
const DY = 0.0005, YB = 0.006;
const area = (y) => Math.PI * rIn(y) ** 2;
const volFlat = (a, b) => { let v = 0; for (let y = a; y < b; y += DY) v += area(y + DY / 2) * DY; return v; };
export const V_TOT = volFlat(YB, 0.34);                                      // the whole charge = the lower bulb filled flat to 0.34
const flatH = (v) => { let s = 0, y = YB; while (s < v && y < NECK) { s += area(y + DY / 2) * DY; y += DY; } return y; };
export const RINGS = Array.from({ length: 8 }, (_, k) => ({ year: 2027 + k, y: flatH(((k + 1) / 8) * V_TOT) }));   // glass-local heights
const K_LO = 0.52, K_UP = 0.42;                                              // the pile's and the crater's slopes
// the lower pile with its peak at P: full discs up to where the cone meets the wall, then the cone
const lowerAt = (P) => {
  let ys = YB; while (ys < P && ys < NECK && ys < P - K_LO * rIn(ys)) ys += DY;
  let v = volFlat(YB, ys); for (let y = ys; y < P; y += DY) { const rc = Math.min(rIn(y), (P - y) / K_LO); v += Math.PI * rc * rc * DY; }
  return { ys, v };
};
// the upper charge with its crater bottom at L (glass-local): full discs up to L, then an annulus out to the wall
const upperAt = (L) => {
  let v = volFlat(NECK, L), y = L, top = L;
  for (; y < HG.G - 0.01; y += DY) { const ri = rIn(y), r0 = (y - L) / K_UP; if (r0 >= ri) break; v += Math.PI * (ri * ri - r0 * r0) * DY; top = y; }
  return { top, v };
};
const solve = (fn, v, lo, hi) => { for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (fn(m).v < v) lo = m; else hi = m; } return (lo + hi) / 2; };
export const FRAC = [0.015, 0.2];                                            // the share of the charge that has run down, over the station
// ★ rev 1 (Timur: "make the sand drop more smooth, and the fill itself more smooth"): every state has the SAME topology (a fixed count of
//   profile points), so the frame's sand is a linear blend of the two nearest precomputed states (no stepping between states). The pile ends
//   in a soft rounded apex; the upper charge's crater has a little funnel dimple over the neck.
const NS = 96, NW = 44, NC = 22, NU = 24, SEG = 72;
const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(0, r), y)), seg);
const APEX = 0.0045, DIMPLE = [0.0045, 0.0075];                              // the apex's rounding radius; the dimple's depth and width
let SAND = null;
const sandStates = () => {
  if (SAND) return SAND;
  const lower = [], upper = [], peaks = [], craters = [];
  for (let i = 0; i < NS; i++) {
    const fr = FRAC[0] + ((FRAC[1] - FRAC[0]) * i) / (NS - 1);
    // lower: peak P so the pile holds fr of the charge
    const P = solve(lowerAt, fr * V_TOT, YB + 0.002, NECK - 0.02), { ys } = lowerAt(P);
    const pl = [[0, YB]];
    for (let k = 0; k < NW; k++) { const y = YB + 0.0005 + ((ys - YB - 0.0005) * k) / (NW - 1); pl.push([rIn(y), y]); }
    const rw = rIn(ys), den = Math.sqrt(rw * rw + APEX * APEX) - APEX;
    for (let k = 1; k <= NC; k++) { const r = rw * (1 - k / NC) ** 1.15; pl.push([r, P - (P - ys) * (Math.sqrt(r * r + APEX * APEX) - APEX) / den]); }
    lower.push(pl); peaks.push(P);
    // upper: crater bottom L so the charge holds 1 − fr
    const L = solve(upperAt, (1 - fr) * V_TOT, NECK + 0.01, HG.G - 0.02), { top } = upperAt(L);
    const pu = [[0, NECK - 0.004]];
    for (let k = 0; k < NW; k++) { const y = NECK + ((top - NECK) * k) / (NW - 1); pu.push([rIn(y), y]); }
    const rt = rIn(top);
    for (let k = 1; k <= NU; k++) { const r = rt * (1 - k / NU) ** 1.2; pu.push([r, L + K_UP * r - DIMPLE[0] * Math.exp(-((r / DIMPLE[1]) ** 2)) + DIMPLE[0] * Math.exp(-((rt / DIMPLE[1]) ** 2)) * (r / rt)]); }
    upper.push(pu); craters.push(L);
  }
  // each state's lathe positions and normals (same vertex count in every state)
  const arr = (L) => L.map((pts) => { const g = lathe(pts, SEG); return { p: g.attributes.position.array.slice(), n: g.attributes.normal.array.slice(), g }; });
  const lo = arr(lower), up = arr(upper);
  const live = (A) => { const g = A[A.length - 1].g.clone(); g.computeBoundingSphere(); return g; };
  SAND = { lo, up, peaks, craters, gLo: live(lo), gUp: live(up) };
  return SAND;
};
const blend = (g, A, i, t) => {
  const P = g.attributes.position.array, N = g.attributes.normal.array, a = A[i], b = A[Math.min(A.length - 1, i + 1)];
  for (let k = 0; k < P.length; k++) { P[k] = a.p[k] + (b.p[k] - a.p[k]) * t; N[k] = a.n[k] + (b.n[k] - a.n[k]) * t; }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
};
/** the sand at a run-down share fr: the two live geometries blended to it (call once per frame), the pile's apex and the crater's floor */
export const sandState = (fr) => {
  const S = sandStates(); const u = Math.max(0, Math.min(NS - 1, ((fr - FRAC[0]) / (FRAC[1] - FRAC[0])) * (NS - 1))), i = Math.min(NS - 2, Math.floor(u)), t = u - i;
  blend(S.gLo, S.lo, i, t); blend(S.gUp, S.up, i, t);
  return { lower: S.gLo, upper: S.gUp, peak: S.peaks[i] + (S.peaks[i + 1] - S.peaks[i]) * t, crater: S.craters[i] + (S.craters[i + 1] - S.craters[i]) * t };
};

// ── the falling stream (rev 1: "make it more realistic, right now it looks like just a tube going down"; "make sure it actually connects to the
//   pile"): ~2400 single grains (instanced, lit like the sand), each falling from the neck with gravity (slow at the neck, fast near the pile),
//   a narrow irregular column that loosens a little as it falls, a few strays, each grain stretched a touch by its speed; the column's bottom
//   is the pile's apex every frame (grains vanish into the apex). Opaque (it shows through the glass's transmission pass). No shadow.
const NG = 2400, G_TRIP = 13;                                                  // grains; frames for one grain's fall
export const streamMesh = (mat) => {
  const g = new THREE.OctahedronGeometry(0.00042, 0); g.scale(1, 1.6, 1);
  const ig = new THREE.InstancedBufferGeometry(); ig.index = g.index; ig.attributes.position = g.attributes.position; ig.attributes.normal = g.attributes.normal; ig.attributes.uv = g.attributes.uv;
  const seed = new Float32Array(NG * 4), col = new Float32Array(NG * 3);
  for (let i = 0; i < NG; i++) {
    const stray = rnd(i * 7 + 3) < 0.06;
    seed[i * 4] = rnd(i * 7 + 1);                                                 // phase
    seed[i * 4 + 1] = rnd(i * 7 + 2) * Math.PI * 2;                               // angle round the column
    seed[i * 4 + 2] = stray ? 0.0011 + rnd(i * 7 + 4) * 0.0012 : 0.00085 * Math.sqrt(rnd(i * 7 + 4));   // radial offset
    seed[i * 4 + 3] = 0.85 + rnd(i * 7 + 5) * 0.3;                                // its own speed
    const k = 0.78 + rnd(i * 7 + 6) * 0.4; col[i * 3] = k; col[i * 3 + 1] = k * 0.97; col[i * 3 + 2] = k * 0.9;
  }
  ig.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seed, 4)); ig.setAttribute("aTint", new THREE.InstancedBufferAttribute(col, 3));
  ig.instanceCount = NG;
  const U = { uF: { value: 0 }, uTop: { value: 0.48 }, uBot: { value: 0.1 } };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>
uniform float uF; uniform float uTop; uniform float uBot; attribute vec4 aSeed; attribute vec3 aTint; varying vec3 vTint;`).replace("#include <begin_vertex>", `
  float u = fract(aSeed.x + uF * aSeed.w / ${G_TRIP.toFixed(1)});
  float len = max(0.0, uTop - uBot);
  float y = uTop - len * u * u;
  float sp = 0.4 + 1.6 * u;                                   // the speed (it stretches the grain along its fall)
  float a = aSeed.y + uF * 0.37 * (aSeed.w - 0.85);
  float rr = aSeed.z * (0.75 + 0.6 * u);
  float sway = 0.00022 * sin(y * 210.0 + uF * 1.7) + 0.00012 * sin(y * 530.0 - uF * 2.3);
  vec3 transformed = vec3(position.x, position.y * sp, position.z) + vec3(cos(a) * rr + sway, y, sin(a) * rr);
  vTint = aTint;`).replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vTint;").replace("#include <color_fragment>", "#include <color_fragment>\n  diffuseColor.rgb *= vTint;");
  };
  mat.customProgramCacheKey = () => "d41_stream_v2";
  const m = new THREE.Mesh(ig, mat); m.frustumCulled = false; m.userData.noShadow = true;
  return { mesh: m, U };
};

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const grainTex = () => canvasTex("d41_grain", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70000; i++) { const k = rnd(i); c.fillStyle = k < 0.5 ? `rgba(0,0,0,${0.15 + rnd(i + 1) * 0.3})` : `rgba(255,255,255,${0.15 + rnd(i + 1) * 0.35})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 1.5, 1 + rnd(i + 5) * 1.5); }
});
// brushed brass with a fine engraved border (the plaque and the tag share it)
const brushed = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#C9A75C"); g.addColorStop(0.5, "#DDBE76"); g.addColorStop(1, "#B8944A");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "90,60,20" : "255,240,200"},${0.04 + rnd(i + 1) * 0.08})`; c.fillRect(0, rnd(i + 2) * h, w, 1); }
};
const engrave = (c, s, x, y, font, track = 0) => {   // a cut letter: a dark fill with a bright lower lip (the light catching the cut's far wall)
  c.font = font; c.textAlign = "center"; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillStyle = "rgba(255,236,190,0.55)"; c.fillText(s, x + 1, y + 3);
  c.fillStyle = "#2A1A06"; c.fillText(s, x, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
const PLAQ = { w: 0.5, h: 0.076 };
// ★ rev 1 ("add more detail, more texture to the bottom and the top of it — some carvings"): the base's top is ENGRAVED — a spun (turned) finish,
//   a Greek-key meander band round its edge between engraved rules, a beaded circle and a laurel chain round the glass's cup, fleurons on the
//   diagonals. One canvas drives the colour and the bump (the cuts read as cuts under the key).
const cut = (c, draw, lw) => { c.lineWidth = lw; c.strokeStyle = "rgba(255,238,196,0.55)"; c.save(); c.translate(1.5, 2.2); draw(); c.restore(); c.strokeStyle = "#3A2508"; draw(); };
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
const leaf = (c, x, y, ang, L, W) => { c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.5, -W, L, 0); c.quadraticCurveTo(L * 0.5, W, 0, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); };
const capDraw = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#C8A458"); g.addColorStop(0.5, "#D9B96E"); g.addColorStop(1, "#B9954A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  // the spun finish: fine concentric rings
  for (let r = 8; r < w * 0.72; r += 3) { c.strokeStyle = `rgba(${rnd(r) < 0.5 ? "90,60,20" : "255,240,200"},${0.04 + rnd(r + 1) * 0.07})`; c.lineWidth = 1; c.beginPath(); c.arc(w / 2, h / 2, r, 0, Math.PI * 2); c.stroke(); }
  const px = w / 0.62;                                                       // px per metre
  // the border: an outer rule, the Greek key, an inner rule (rounded like the plate)
  const b0 = 0.012 * px, b1 = 0.036 * px, R = 0.05 * px;
  cut(c, () => { rr(c, b0, b0, w - 2 * b0, h - 2 * b0, R - b0); c.stroke(); }, 5);
  cut(c, () => { rr(c, b1, b1, w - 2 * b1, h - 2 * b1, Math.max(8, R - b1)); c.stroke(); }, 5);
  cut(c, () => { rr(c, b1 + 14, b1 + 14, w - 2 * b1 - 28, h - 2 * b1 - 28, Math.max(6, R - b1 - 14)); c.stroke(); }, 2);
  // the meander along each straight side (a running Greek key between the rules)
  const m = (b1 - b0), u = m / 5, y0 = b0 + u * 0.6;
  const keyRun = () => {
    c.beginPath();
    for (let x = R + 10; x + 4 * u < w - R - 10; x += 4.4 * u) {
      c.moveTo(x, y0 + 3.8 * u); c.lineTo(x, y0); c.lineTo(x + 3 * u, y0); c.lineTo(x + 3 * u, y0 + 2.6 * u); c.lineTo(x + 1.2 * u, y0 + 2.6 * u); c.lineTo(x + 1.2 * u, y0 + 1.3 * u);
      c.moveTo(x, y0 + 3.8 * u); c.lineTo(x + 4.4 * u, y0 + 3.8 * u);
    }
    c.stroke();
  };
  for (let k = 0; k < 4; k++) { c.save(); c.translate(w / 2, h / 2); c.rotate((k * Math.PI) / 2); c.translate(-w / 2, -h / 2); cut(c, keyRun, 4); c.restore(); }
  // corner rosettes in the border
  for (const [x, y] of [[b0 + m / 2 + 30, b0 + m / 2 + 30], [w - b0 - m / 2 - 30, b0 + m / 2 + 30], [b0 + m / 2 + 30, h - b0 - m / 2 - 30], [w - b0 - m / 2 - 30, h - b0 - m / 2 - 30]]) {
    cut(c, () => { c.beginPath(); c.arc(x, y, m * 0.32, 0, Math.PI * 2); c.stroke(); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; c.beginPath(); c.moveTo(x + Math.cos(a) * m * 0.1, y + Math.sin(a) * m * 0.1); c.lineTo(x + Math.cos(a) * m * 0.3, y + Math.sin(a) * m * 0.3); c.stroke(); } }, 3);
  }
  // round the cup: two rules with a laurel chain between, a bead circle outside
  const r0 = 0.182 * px, r1 = 0.214 * px;
  cut(c, () => { c.beginPath(); c.arc(w / 2, h / 2, r0, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(w / 2, h / 2, r1, 0, Math.PI * 2); c.stroke(); }, 4);
  c.fillStyle = "rgba(58,37,8,0.75)"; c.strokeStyle = "rgba(255,238,196,0.35)"; c.lineWidth = 1.5;
  const nL = 64; for (let k = 0; k < nL; k++) { const a = (k / nL) * Math.PI * 2, rm = (r0 + r1) / 2; const x = w / 2 + Math.cos(a) * rm, y = h / 2 + Math.sin(a) * rm;
    leaf(c, x, y, a + Math.PI / 2 + 0.5, 0.017 * px, 0.0045 * px); leaf(c, x, y, a + Math.PI / 2 - 0.5 + Math.PI, -0.017 * px, 0.0045 * px); }
  c.fillStyle = "#3A2508"; for (let k = 0; k < 120; k++) { const a = (k / 120) * Math.PI * 2, rb = r1 + 0.009 * px; c.beginPath(); c.arc(w / 2 + Math.cos(a) * rb, h / 2 + Math.sin(a) * rb, 4.5, 0, Math.PI * 2); c.fill(); }
  // fleurons on the diagonals (between the cup's chain and the columns)
  for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2, rf = 0.262 * px; const x = w / 2 + Math.cos(a) * rf, y = h / 2 + Math.sin(a) * rf;
    c.fillStyle = "rgba(58,37,8,0.8)"; c.strokeStyle = "rgba(255,238,196,0.4)"; for (const d of [-0.7, 0, 0.7]) leaf(c, x - Math.cos(a) * 0.02 * px, y - Math.sin(a) * 0.02 * px, a + d, 0.03 * px, 0.007 * px); }
};
// the side panels of the base (no text): an engraved cartouche — a framed field with a central rosette and acanthus-like scrolls
const sideDraw = (c, w, h) => {
  brushed(c, w, h);
  cut(c, () => { c.strokeRect(22, 22, w - 44, h - 44); }, 6); cut(c, () => { c.strokeRect(36, 36, w - 72, h - 72); }, 2);
  const cx = w / 2, cy = h / 2;
  cut(c, () => { c.beginPath(); c.arc(cx, cy, h * 0.26, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(cx, cy, h * 0.1, 0, Math.PI * 2); c.stroke(); }, 4);
  c.fillStyle = "rgba(58,37,8,0.8)"; c.strokeStyle = "rgba(255,238,196,0.45)"; c.lineWidth = 1.5;
  for (let k = 0; k < 12; k++) leaf(c, cx, cy, (k * Math.PI) / 6, h * 0.24, h * 0.05);
  for (const s of [-1, 1]) {
    cut(c, () => { c.beginPath(); c.moveTo(cx + s * h * 0.3, cy); for (let t = 0; t <= 1.001; t += 0.02) { const x = cx + s * (h * 0.3 + t * w * 0.36), y = cy + Math.sin(t * Math.PI * 3) * h * 0.18 * (1 - t * 0.5); c.lineTo(x, y); } c.stroke(); }, 4);
    for (let t = 0.08; t < 1; t += 0.085) { const x = cx + s * (h * 0.3 + t * w * 0.36), y = cy + Math.sin(t * Math.PI * 3) * h * 0.18 * (1 - t * 0.5), dy = Math.cos(t * Math.PI * 3);
      leaf(c, x, y, (s > 0 ? 0 : Math.PI) + (dy > 0 ? -1.0 : 1.0), h * 0.15, h * 0.04); }
    c.fillStyle = "#3A2508"; c.beginPath(); c.arc(cx + s * (w / 2 - 70), cy, 12, 0, Math.PI * 2); c.fill(); c.fillStyle = "rgba(58,37,8,0.8)";
  }
};
const plaqueDraw = (glow) => (c, w, h) => {
  if (glow) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); } else brushed(c, w, h);
  if (!glow) {
    // rev 1: an engraved double border with a bead row between, and laurel sprigs flanking the figure
    cut(c, () => c.strokeRect(14, 14, w - 28, h - 28), 5); cut(c, () => c.strokeRect(40, 40, w - 80, h - 80), 3);
    c.fillStyle = "#3A2508"; for (let x = 54; x < w - 40; x += 18) { c.beginPath(); c.arc(x, 27, 3.2, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(x, h - 27, 3.2, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = "rgba(58,37,8,0.82)"; c.strokeStyle = "rgba(255,238,196,0.45)"; c.lineWidth = 1.5;
    for (const sd of [-1, 1]) {
      const x0 = w / 2 + sd * 560, y0 = h * 0.5;
      cut(c, () => { c.beginPath(); c.moveTo(x0, y0 + 40); c.quadraticCurveTo(x0 + sd * 140, y0 + 30, x0 + sd * 290, y0 - 40); c.stroke(); }, 4);
      for (let k = 0; k < 8; k++) { const t = k / 8, x = x0 + sd * (20 + t * 260), y = y0 + 36 - t * 70 - Math.sin(t * Math.PI) * 6;
        leaf(c, x, y, sd > 0 ? -0.35 - 0.9 : Math.PI + 0.35 + 0.9, 52, 12); leaf(c, x, y, sd > 0 ? -0.35 + 0.8 : Math.PI + 0.35 - 0.8, 48, 11); }
    }
  }
  const F1 = `400 ${Math.round(h * 0.5)}px ${FIGURE}`, F2 = `700 ${Math.round(h * 0.17)}px ${BODY}`;
  if (glow) {
    c.textAlign = "center"; c.fillStyle = "#FFFFFF"; c.font = F1; if ("letterSpacing" in c) c.letterSpacing = "4px"; c.fillText("$156 BILLION", w / 2, h * 0.6);
    c.font = F2; if ("letterSpacing" in c) c.letterSpacing = "10px"; c.fillText("2026 — 2034", w / 2, h * 0.86); if ("letterSpacing" in c) c.letterSpacing = "0px";
  } else {
    engrave(c, "$156 BILLION", w / 2, h * 0.6, F1, 4);
    engrave(c, "2026 — 2034", w / 2, h * 0.86, F2, 10);
    // small rosettes in the corners
    c.fillStyle = "#4A320C"; for (const [x, y] of [[60, h / 2], [w - 60, h / 2]]) { c.beginPath(); c.arc(x, y, 14, 0, Math.PI * 2); c.fill(); c.fillStyle = "rgba(255,236,190,0.6)"; c.beginPath(); c.arc(x - 3, y - 3, 5, 0, Math.PI * 2); c.fill(); c.fillStyle = "#4A320C"; }
  }
};
const TAG = { w: 0.1, h: 0.042 };
const tagDraw = (glow) => (c, w, h) => {
  if (glow) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); } else { brushed(c, w, h); c.strokeStyle = "#5A3E12"; c.lineWidth = 4; c.strokeRect(12, 12, w - 24, h - 24); }
  const F1 = `400 ${Math.round(h * 0.44)}px ${FIGURE}`, F2 = `700 ${Math.round(h * 0.16)}px ${BODY}`;
  if (glow) { // the glow layer is set with the SAME tracking as the engraving, so the two register exactly
    c.textAlign = "center"; c.fillStyle = "#FFF"; const ls = (v) => { if ("letterSpacing" in c) c.letterSpacing = v; };
    c.font = F1; ls("2px"); c.fillText("≈ $19 BILLION", w / 2, h * 0.56); c.font = F2; ls("8px"); c.fillText("A YEAR", w / 2, h * 0.84); ls("0px"); }
  else { engrave(c, "≈ $19 BILLION", w / 2, h * 0.56, F1, 2); engrave(c, "A YEAR", w / 2, h * 0.84, F2, 8); }
};
// the frosted year numbers on the glass (white, alpha)
const yearTex = (yr) => canvasTex("d41_yr" + yr, 512, 128, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.fillStyle = "rgba(255,255,255,1)"; c.textAlign = "center"; c.font = `600 ${Math.round(h * 0.78)}px ${BODY}`;
  if ("letterSpacing" in c) c.letterSpacing = "6px"; c.fillText(String(yr), w / 2, h * 0.82); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const marbleTex = () => canvasTex("d41_marble", 1024, 1024, (c, w, h) => {
  // a cool grey Bardiglio-type marble: a pale ground, soft cloudy drifts, a few long blurred grey veins with finer branches
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7F8A9C"); g.addColorStop(1, "#6E798B"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { const x = rnd(i + 7) * w, y = rnd(i + 8) * h, r = 60 + rnd(i + 9) * 160; const q = c.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, rnd(i) < 0.5 ? "rgba(60,70,88,0.16)" : "rgba(235,240,248,0.14)"); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 26000; i++) { const k = rnd(i); c.fillStyle = k < 0.6 ? `rgba(40,48,62,${0.04 + rnd(i + 1) * 0.08})` : `rgba(255,255,255,${0.04 + rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.lineCap = "round";
  for (let v = 0; v < 14; v++) {
    const main = v < 4;
    c.shadowColor = "rgba(40,50,66,0.6)"; c.shadowBlur = main ? 6 : 3;
    c.strokeStyle = main ? `rgba(58,68,86,${0.45 + rnd(v) * 0.2})` : `rgba(70,80,98,${0.18 + rnd(v) * 0.15})`; c.lineWidth = main ? 2 + rnd(v + 3) * 2.5 : 0.8 + rnd(v + 3) * 1.2;
    c.beginPath(); let x = rnd(v + 40) * w, y = 0; c.moveTo(x, y); const a = 0.9 + rnd(v + 9) * 0.9;
    for (let q = 0; q < 60; q++) { x += Math.cos(a + (rnd(v * 31 + q) - 0.5) * 1.2) * 22; y += Math.sin(a + (rnd(v * 17 + q) - 0.5) * 1.2) * 22; c.lineTo(x, y); }
    c.stroke();
  }
  c.shadowBlur = 0;
});

// ── geometry helpers ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const rrect = (w, d, r) => { const s = new THREE.Shape(), x = -w / 2, y = -d / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
/** a rounded, bevelled slab: footprint w × d, height h, standing on y0 */
const slab = (w, d, h, y0, r = 0.04, bev = 0.008) => {
  const g = new THREE.ExtrudeGeometry(rrect(w - 2 * bev, d - 2 * bev, Math.max(0.002, r - bev)), { depth: h - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 3, curveSegments: 10 });
  g.rotateX(-Math.PI / 2); g.translate(0, y0 + bev, 0); g.computeVertexNormals(); return g;
};
/** a thin plate facing +z with planar UVs over its face (the print reads on the front) */
const plate = (w, h, t, r) => {
  const bev = Math.min(0.0015, t / 3);
  const g = new THREE.ExtrudeGeometry(rrect(w - 2 * bev, h - 2 * bev, Math.max(0.001, r - bev)), { depth: t - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -t / 2 + bev);
  const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
  g.computeVertexNormals(); return g;
};
const turned = (pts, seg = 40) => lathe(pts, seg);

let MT = null;
const mats = () => {
  if (MT) return MT;
  const gr = grainTex(); gr.wrapS = gr.wrapT = THREE.RepeatWrapping; gr.repeat.set(6, 3);
  const mb = marbleTex(); mb.wrapS = mb.wrapT = THREE.RepeatWrapping;
  const pq = canvasTex("d41_plaque", 2048, 312, plaqueDraw(false)), pqG = canvasTex("d41_plaqueG", 2048, 312, plaqueDraw(true));
  const tg = canvasTex("d41_tag", 1024, 440, tagDraw(false)), tgG = canvasTex("d41_tagG", 1024, 440, tagDraw(true));
  MT = {
    brass: new THREE.MeshStandardMaterial({ color: "#C7A050", roughness: 0.26, metalness: 0.95, envMapIntensity: 1.3 }),
    satin: new THREE.MeshStandardMaterial({ color: "#C29A4E", roughness: 0.44, metalness: 0.9, envMapIntensity: 0.85 }),
    brassD: new THREE.MeshStandardMaterial({ color: "#A27E3A", roughness: 0.36, metalness: 0.92, envMapIntensity: 1.1 }),
    plaque: new THREE.MeshStandardMaterial({ map: pq, bumpMap: pq, bumpScale: 0.6, emissiveMap: pqG, emissive: new THREE.Color("#FFD9A0"), emissiveIntensity: 0, roughness: 0.34, metalness: 0.85, envMapIntensity: 1.1 }),
    tag: new THREE.MeshStandardMaterial({ map: tg, bumpMap: tg, bumpScale: 0.5, emissiveMap: tgG, emissive: new THREE.Color("#FFD9A0"), emissiveIntensity: 0, roughness: 0.32, metalness: 0.85, envMapIntensity: 1.1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#F2F8FF", metalness: 0, roughness: 0.03, transmission: 1, thickness: 0.012, ior: 1.5, envMapIntensity: 0.6,
      specularIntensity: 1, clearcoat: 0, clearcoatRoughness: 0.02, attenuationColor: new THREE.Color("#CFE3F7"), attenuationDistance: 0.6 }),
    glassBack: new THREE.MeshStandardMaterial({ color: "#B9D2F0", transparent: true, opacity: 0.06, roughness: 0.05, metalness: 0.2, envMapIntensity: 1.2, side: THREE.BackSide, depthWrite: false }),
    rim: new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
      uniforms: { k: { value: 0.45 }, col: { value: new THREE.Color("#E3EEFF") } },
      vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform float k;\nuniform vec3 col;\nvarying vec3 vN;\nvarying vec3 vV;\nvoid main(){\n float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 3.0);\n gl_FragColor = vec4(col * f * k, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"
    }),
    sand: new THREE.MeshStandardMaterial({ color: "#E2C795", map: gr, bumpMap: gr, bumpScale: 0.8, roughness: 0.95, metalness: 0, envMapIntensity: 0.45 }),
    grain: new THREE.MeshStandardMaterial({ color: "#E9D3A2", roughness: 0.85, metalness: 0, emissive: new THREE.Color("#4A3B20"), emissiveIntensity: 0.4, envMapIntensity: 0.5 }),
    ring: new THREE.MeshStandardMaterial({ color: "#E8F0FA", roughness: 0.55, metalness: 0, transparent: true, opacity: 0.7, depthWrite: false, emissive: new THREE.Color("#8FC2FF"), emissiveIntensity: 0 }),
    halo: new THREE.MeshBasicMaterial({ color: "#7FB4F2", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }),
    year: (yr) => new THREE.MeshBasicMaterial({ map: yearTex(yr), color: "#DCE8F6", transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide }),
    capE: (() => { const t = canvasTex("d41_capE", 2048, 2048, capDraw); t.repeat.set(1 / HG.plate, 1 / HG.plate); t.offset.set(0.5, 0.5); t.anisotropy = 8;
      return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 0.9, color: "#FFFFFF", roughness: 0.4, metalness: 0.9, envMapIntensity: 0.85 }); })(),
    sideE: (() => { const t = canvasTex("d41_sideE", 2048, 312, sideDraw); t.anisotropy = 8; return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 0.6, roughness: 0.34, metalness: 0.85, envMapIntensity: 1.1 }); })(),
    marble: new THREE.MeshPhysicalMaterial({ map: mb, roughness: 0.24, metalness: 0.0, clearcoat: 0.5, clearcoatRoughness: 0.14, envMapIntensity: 0.35 }),
  };
  return MT;
};

let GEO = null;
const geos = () => {
  if (GEO) return GEO;
  // the glass: the outer profile, closed at both ends, 128 segments round
  const gp = []; for (let i = 0; i <= 160; i++) { const y = (i / 160) * HG.G; gp.push([rOut(y), y]); }
  const glass = lathe(gp, 128);
  // the brass cups round each mouth: a spun collar hugging the glass, with a rolled lip
  const cup = turned([[0.001, -0.004], [0.13, -0.004], [0.155, 0.0], [0.17, 0.008], [rOut(0.022) + 0.009, 0.02], [rOut(0.03) + 0.008, 0.029], [rOut(0.03) + 0.002, 0.032], [rOut(0.024) + 0.002, 0.024], [0.12, 0.004], [0.001, 0.004]], 96);
  // a column: bead-turned, 0 … G long
  const G = HG.G, mid = G / 2, sh = 0.0125;
  const bead = (yc, dir) => [[sh, yc - 0.05 * dir], [0.019, yc - 0.035 * dir], [0.024, yc - 0.012 * dir], [0.026, yc], [0.024, yc + 0.012 * dir], [0.019, yc + 0.035 * dir], [sh, yc + 0.05 * dir]];
  const col = turned([[0.001, 0], [0.025, 0], [0.025, 0.012], [0.018, 0.02], [0.022, 0.034], [0.016, 0.046], [sh, 0.06],
    ...bead(mid, 1), [sh, G - 0.06], [0.016, G - 0.046], [0.022, G - 0.034], [0.018, G - 0.02], [0.025, G - 0.012], [0.025, G], [0.001, G]], 28);
  // the base: a stepped plate (a wide skirt under the main slab), the top plate (slab + a thinner cap step), the finial
  const P = HG.plate, y0 = PL.h + HG.feet;
  const base1 = slab(P + 0.04, P + 0.04, 0.032, y0, 0.06, 0.008), base2 = slab(P, P, HG.baseH - 0.03, y0 + 0.03, 0.05, 0.012);
  const top1 = slab(P, P, HG.topH - 0.03, HG.yTop, 0.05, 0.012), top2 = slab(P - 0.08, P - 0.08, 0.034, HG.yTop + HG.topH - 0.032, 0.04, 0.01);
  // rev 1: a turned urn finial (pedestal, stem, a gadrooned urn, a neck ring, a ball and a spire)
  const finProf = [[0.001, 0], [0.07, 0], [0.07, 0.008], [0.064, 0.012], [0.066, 0.018], [0.054, 0.024], [0.034, 0.029], [0.025, 0.035], [0.029, 0.041], [0.022, 0.048],
    [0.026, 0.054], [0.038, 0.062], [0.047, 0.072], [0.05, 0.084], [0.046, 0.097], [0.036, 0.106], [0.024, 0.111], [0.03, 0.116], [0.03, 0.121], [0.022, 0.126],
    [0.013, 0.131], [0.011, 0.137], [0.019, 0.145], [0.024, 0.155], [0.022, 0.166], [0.013, 0.174], [0.007, 0.181], [0.009, 0.186], [0.0055, 0.192], [0.0025, 0.204], [0.001, 0.21]];
  const lobe = new THREE.SphereGeometry(1, 14, 10);
  const finGad = lobes(lobe, Array.from({ length: 22 }, (_, k) => { const a = (k / 22) * Math.PI * 2; return place(Math.sin(a) * 0.046, 0.083, Math.cos(a) * 0.046, Math.sin(a), Math.cos(a), 0.0068, 0.0165, 0.0042); }));
  const fin = mergeGeometries([turned(finProf, 48).toNonIndexed(), finGad.toNonIndexed()]);
  // small corner finials on the top plate's corners (over the columns)
  const cfin = turned([[0.001, 0], [0.019, 0], [0.019, 0.006], [0.013, 0.01], [0.011, 0.016], [0.017, 0.026], [0.019, 0.034], [0.015, 0.042], [0.007, 0.048], [0.006, 0.054],
    [0.0095, 0.058], [0.0105, 0.064], [0.007, 0.07], [0.0025, 0.078], [0.001, 0.081]], 32);
  // rev 1: ball feet (a turned ball under a collar) in place of the squashed buns
  const foot = mergeGeometries([new THREE.SphereGeometry(0.0158, 28, 18).translate(0, 0.0158, 0).toNonIndexed(),
    turned([[0.001, 0.024], [0.016, 0.024], [0.021, 0.027], [0.022, 0.031], [0.019, 0.034], [0.001, 0.034]], 32).toNonIndexed()]);
  // rev 1 ornament (each set merged into one static mesh):
  //  · gadroons: twisted lobes all round the base's skirt;
  const a1 = (P + 0.04) / 2;
  const gadroon = lobes(lobe, perim(a1, 0.06, 190).map(([x, z, nx, nz]) => place(x + nx * 0.0012, y0 + 0.016, z + nz * 0.0012, nx, nz, 0.0058, 0.0092, 0.0036, 0.38)));
  //  · egg-and-dart over a bead row round the top plate's side;
  const tY = HG.yTop;
  const eggs = lobes(lobe, perim(P / 2, 0.05, 110).map(([x, z, nx, nz]) => place(x + nx * 0.0008, tY + 0.031, z + nz * 0.0008, nx, nz, 0.0068, 0.0098, 0.0042)));
  const dartG = new THREE.ConeGeometry(1, 1, 6); dartG.rotateX(Math.PI); 
  const darts = lobes(dartG, perim(P / 2, 0.05, 110, 0.5).map(([x, z, nx, nz]) => place(x + nx * 0.0006, tY + 0.029, z + nz * 0.0006, nx, nz, 0.0019, 0.015, 0.0026)));
  const beads = lobes(new THREE.SphereGeometry(1, 8, 6), perim(P / 2, 0.05, 420).map(([x, z, nx, nz]) => place(x + nx * 0.0006, tY + 0.0165, z + nz * 0.0006, nx, nz, 0.0023, 0.0023, 0.0023)));
  //  · reeding round the top cap's side;
  const reedG = new THREE.CylinderGeometry(1, 1, 1, 8, 1, false);
  const reeds = lobes(reedG, perim((P - 0.08) / 2, 0.04, 380).map(([x, z, nx, nz]) => place(x + nx * 0.0004, tY + 0.07, z + nz * 0.0004, nx, nz, 0.0019, 0.0125, 0.0019)));
  //  · a gadrooned ring round the spun cup (both mouths) on its flare.
  const cupRing = lobes(lobe, Array.from({ length: 44 }, (_, k) => {
    const a = (k / 44) * Math.PI * 2, d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), up = new THREE.Vector3(0, 1, 0);
    const sl = d.clone().multiplyScalar(-0.041).addScaledVector(up, 0.012).normalize(), n = d.clone().multiplyScalar(0.012).addScaledVector(up, 0.041).normalize();
    const tg = new THREE.Vector3().crossVectors(sl, n);
    const m = new THREE.Matrix4().makeBasis(tg, sl, n); m.scale(new THREE.Vector3(0.0062, 0.0175, 0.0042));
    const c = d.clone().multiplyScalar(0.151); c.y = 0.0135; m.setPosition(c); return m; }));
  const cupFull = mergeGeometries([cup.toNonIndexed(), cupRing.toNonIndexed()]);
  //  · the plaque's raised bezel (a mitred moulded frame) and the side panels' (one shape)
  const bezel = rframe(PLAQ.w + 0.014, PLAQ.h + 0.01, [[0, 0], [0, 0.0028], [0.0012, 0.0052], [0.0028, 0.0068], [0.0044, 0.0062], [0.0056, 0.005], [0.0062, 0.0041], [0.0062, 0.0031]]);
  const screw = new THREE.SphereGeometry(0.0042, 16, 10); screw.scale(1, 1, 0.45);
  const plaque = plate(PLAQ.w, PLAQ.h, 0.004, 0.01), tag = plate(TAG.w, TAG.h, 0.0024, 0.006), lid = plate(TAG.w + 0.004, TAG.h + 0.003, 0.0022, 0.007);
  // the plinth: base, shaft, cap (each rounded and bevelled), a fillet moulding under the cap and over the base
  const pl = { base: slab(PL.base, PL.base, 0.11, 0, 0.02, 0.014), shaft: slab(PL.w, PL.w, PL.h - 0.11 - 0.075 + 0.006, 0.107, 0.012, 0.006),
    mouldB: slab(PL.w + 0.05, PL.w + 0.05, 0.03, 0.108, 0.016, 0.008), mouldT: slab(PL.w + 0.12, PL.w + 0.12, 0.04, PL.h - 0.075 - 0.036, 0.02, 0.012), cap: slab(PL.cap, PL.cap, 0.075, PL.h - 0.075, 0.02, 0.014) };
  GEO = { glass, cup: cupFull, col, base1, base2, top1, top2, fin, cfin, foot, plaque, tag, lid, pl, gadroon, eggs, darts, beads, reeds, bezel, screw };
  return GEO;
};

/** <Hourglass fr={share run down} lit={[8 ring lights 0..1]} plaqueGlow tagGlow f /> — the hourglass and its plinth, at the local origin */
export const Hourglass = ({ fr, lit, plaqueGlow = 0, tagGlow = 0, lid = 0, f = 0 }) => {
  const M = mats(), Gm = geos();
  useEnvFix([M.marble, M.brass, M.brassD, M.satin, M.plaque, M.tag, M.glass, M.sand]);
  const S = sandState(fr);
  const rings = useMemo(() => RINGS.map(({ year, y }) => {
    const r = rOut(y);
    const ring = new THREE.TorusGeometry(r + 0.0006, 0.0013, 8, 160); ring.rotateX(Math.PI / 2);
    const halo = new THREE.TorusGeometry(r + 0.0018, 0.0028, 8, 200); halo.rotateX(Math.PI / 2);
    // the year: a conical strip just outside the glass over the ring (front, a little left of centre)
    const yb = y + 0.006, yt = y + 0.026;
    const strip = new THREE.CylinderGeometry(rOut(yt) + 0.0016, rOut(yb) + 0.0016, yt - yb, 24, 1, true, -0.32, 0.4); strip.translate(0, (yb + yt) / 2, 0);
    const mat = M.year(year), ringM = M.ring.clone(), haloM = M.halo.clone();
    return { year, y, ring, halo, strip, mat, ringM, haloM };
  }), []);
  rings.forEach((R, i) => { const k = lit[i] ?? 0; R.ringM.emissiveIntensity = 2.6 * k; R.ringM.opacity = 0.7 + 0.3 * k; R.haloM.opacity = 0.32 * k; R.mat.opacity = 0.62 + 0.38 * k; R.mat.color.set(k > 0.02 ? "#FFFFFF" : "#DCE8F6"); });
  M.plaque.emissiveIntensity = 0.6 * plaqueGlow; M.tag.emissiveIntensity = 1.0 * tagGlow;
  const ST = useMemo(() => streamMesh(M.grain), []);
  ST.U.uF.value = f; ST.U.uTop.value = NECK - 0.002; ST.U.uBot.value = S.peak - 0.0012;   // the column ends IN the apex (no gap)
  // the tag clipped on ring 2027, tangent to the glass at angle TAG_A (to the right of the year), tilted with the bulb's slope
  const R0 = RINGS[0].y, rr = rOut(R0), slope = (rOut(R0 + 0.004) - rOut(R0 - 0.004)) / 0.008;
  const tagTilt = -0.35;   // it leans back on its clip to face up toward the camera (it stands off the glass, which widens above it)
  const sx = 1, y0 = HG.y0;
  const cols = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [a * 0.252, b * 0.252]);
  return (
    <group>
      {/* the plinth */}
      {Object.entries(Gm.pl).map(([k, g]) => <mesh key={k} geometry={g} material={M.marble} />)}
      {/* the frame */}
      <mesh geometry={Gm.base1} material={M.satin} />
      <mesh geometry={Gm.base2} material={[M.capE, M.satin]} />
      <mesh geometry={Gm.top1} material={[M.capE, M.brass]} />
      <mesh geometry={Gm.top2} material={M.brassD} />
      <mesh geometry={Gm.fin} material={M.brass} position={[0, HG.yTop + HG.topH, 0]} />
      {cols.map(([x, z], i) => <mesh key={"cf" + i} geometry={Gm.cfin} material={M.brass} position={[Math.sign(x) * 0.278, HG.yTop + HG.topH - 0.03, Math.sign(z) * 0.278]} />)}
      {/* rev 1 ornament: gadrooned skirt, egg-and-dart over a bead row, reeded cap */}
      <mesh geometry={Gm.gadroon} material={M.brass} />
      <mesh geometry={Gm.eggs} material={M.brass} />
      <mesh geometry={Gm.darts} material={M.brassD} />
      <mesh geometry={Gm.beads} material={M.brass} />
      <mesh geometry={Gm.reeds} material={M.brass} />
      {/* the plaque's bezel and its two screws; the three side panels (engraved cartouches) in matching bezels */}
      <group position={[0, PTS.plaque[1], HG.plate / 2 + 0.0008]}>
        <mesh geometry={Gm.bezel} material={M.brass} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={Gm.screw} material={M.brassD} position={[sd * (PLAQ.w / 2 - 0.0147), 0, 0.0034]} />)}
      </group>
      {[Math.PI / 2, Math.PI, -Math.PI / 2].map((ry) => (
        <group key={ry} rotation={[0, ry, 0]}>
          <mesh geometry={Gm.plaque} material={M.sideE} position={[0, PTS.plaque[1], HG.plate / 2 + 0.0021]} />
          <group position={[0, PTS.plaque[1], HG.plate / 2 + 0.0008]}><mesh geometry={Gm.bezel} material={M.brass} /></group>
        </group>
      ))}
      {cols.map(([x, z], i) => <mesh key={"f" + i} geometry={Gm.foot} material={M.brassD} position={[x * 1.06, PL.h + 0.0004, z * 1.06]} />)}
      {cols.map(([x, z], i) => <mesh key={"c" + i} geometry={Gm.col} material={M.brass} position={[x, y0, z]} />)}
      <mesh geometry={Gm.cup} material={M.brass} position={[0, y0, 0]} />
      <mesh geometry={Gm.cup} material={M.brass} position={[0, HG.yTop, 0]} rotation={[Math.PI, 0, 0]} />
      {/* the plaque on the base's front face (4 mm proud of the face) */}
      <mesh geometry={Gm.plaque} material={M.plaque} position={[0, PL.h + HG.feet + 0.03 + (HG.baseH - 0.03) / 2, HG.plate / 2 + 0.0021]} />
      {/* the sand */}
      <group position={[0, y0, 0]}>
        <mesh geometry={S.lower} material={M.sand} frustumCulled={false} />
        <mesh geometry={S.upper} material={M.sand} frustumCulled={false} />
        <primitive object={ST.mesh} />
        {/* the glass (no shadow-map shadow of its own), its faint inner face and its fresnel rim */}
        <mesh geometry={Gm.glass} material={M.glass} userData={{ noShadow: true }} renderOrder={2} />
        <mesh geometry={Gm.glass} material={M.glassBack} userData={{ noShadow: true }} renderOrder={1} />
        <mesh geometry={Gm.glass} material={M.rim} userData={{ noShadow: true }} renderOrder={5} scale={[1.002, 1, 1.002]} />
        {/* the eight etched year rings, their numbers, their light */}
        {rings.map((R) => (
          <group key={R.year}>
            <mesh geometry={R.ring} material={R.ringM} position={[0, R.y, 0]} renderOrder={6} userData={{ noShadow: true }} />
            <mesh geometry={R.halo} material={R.haloM} position={[0, R.y, 0]} renderOrder={7} userData={{ noShadow: true }} />
            <mesh geometry={R.strip} material={R.mat} renderOrder={6} userData={{ noShadow: true }} />
          </group>
        ))}
        {/* the clip-on brass tag on ring 2027 */}
        <group rotation={[0, TAG_A, 0]}>
          <group position={[0, R0, rr + TAG_OFF]} rotation={[tagTilt, 0, 0]}>
            <mesh geometry={Gm.tag} material={M.tag} />
            {/* the hinged cover over the engraving (plain brass, a hinge barrel along its BOTTOM edge): on "$19 billion" it drops open, out
                and down, and hangs below the tag (it never covers the engraving from the camera above) */}
            <mesh material={M.brassD} position={[0, -TAG.h / 2 - 0.0015, 0.0042]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.0026, 0.0026, TAG.w * 0.7, 14]} /></mesh>
            <group position={[0, -TAG.h / 2 - 0.0015, 0.0042]} rotation={[lid, 0, 0]}>
              <mesh geometry={Gm.lid} material={M.brass} position={[0, TAG.h / 2 + 0.0015, 0]} />
              <mesh material={M.brassD} position={[0, TAG.h + 0.0005, 0.0018]}><sphereGeometry args={[0.0028, 12, 8]} /></mesh>
            </group>
            {/* the clip over the ring (a bent brass strap) */}
            <mesh material={M.brassD} position={[0, 0.0, -TAG_OFF / 2]}><boxGeometry args={[0.012, 0.006, TAG_OFF]} /></mesh>
            <mesh material={M.brassD} position={[0, 0, -0.0022]}><boxGeometry args={[0.014, TAG.h + 0.006, 0.0016]} /></mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
export const TAG_A = 0.4;
const TAG_OFF = 0.024;   // the tag's angle round the bulb from +z (toward +x)
/** world-local points the camera frames */
export const PTS = {
  plaque: [0, PL.h + HG.feet + 0.03 + (HG.baseH - 0.03) / 2, HG.plate / 2],
  ring1: [0, HG.y0 + RINGS[0].y, 0],
  rings: [0, HG.y0 + (RINGS[0].y + RINGS[7].y) / 2, 0],
  tag: [Math.sin(0.4) * (rOut(RINGS[0].y) + 0.024), HG.y0 + RINGS[0].y, Math.cos(0.4) * (rOut(RINGS[0].y) + 0.024)],
  mid: [0, HG.y0 + HG.G / 2, 0],
};
