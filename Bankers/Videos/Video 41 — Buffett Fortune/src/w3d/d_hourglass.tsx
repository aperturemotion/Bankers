// @ts-nocheck
// ★ V41 builder D — THE HOURGLASS (station math, origin [1200,0,0]). A tall brass-and-glass hourglass (1.24 m over its finial) standing on a
//   dark veined-marble plinth. Local metres, y up, the plinth's top at PL.h; the hourglass's glass bottom at HG.y0.
//   · the brass frame: a stepped square base (rounded corners, bevelled) on four bun feet, a matching top plate with a turned finial, four
//     bead-turned columns, spun brass cups round both mouths of the glass;
//   · the glass: one blown double bulb (a lathe of the real profile), MeshPhysical transmission (refraction of the sand and the room behind),
//     a white fresnel rim, the key's specular — it casts no shadow-map shadow itself (real glass throws a faint one: a soft fake on the plinth);
//   · the sand: it really runs at one constant rate — the upper charge sinks with a crater, a falling stream, the lower pile grows as a cone at
//     its angle of repose. 96 precomputed states per bulb (no per-frame geometry rebuild), conserving the volume between the bulbs;
//   · eight etched year rings on the lower bulb at EQUAL-VOLUME heights (each holds one year of the sand: closer where the bulb is wide),
//     the frosted year numbers 2027 … 2034 over them; each ring can light (the Bankers light blue); a clip-on brass tag on ring 2027
//     engraved ≈ $19 BILLION / A YEAR;
//   · the base's front plaque, engraved $156 BILLION over 2026 — 2034 (its inlay lights on the word).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01 } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { useEnvFix } from "./d_envfix";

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
const NS = 96;
const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(0, r), y)), seg);
let SAND = null;
const sandStates = () => {
  if (SAND) return SAND;
  const lower = [], upper = [], peaks = [], craters = [];
  for (let i = 0; i < NS; i++) {
    const fr = FRAC[0] + ((FRAC[1] - FRAC[0]) * i) / (NS - 1);
    // lower: peak P so the pile holds fr of the charge
    const P = solve(lowerAt, fr * V_TOT, YB + 0.002, NECK - 0.02), { ys } = lowerAt(P);
    const pl = [[0, YB]]; for (let y = YB + 0.002; y < ys; y += 0.004) pl.push([rIn(y), y]); pl.push([rIn(ys), ys]);
    for (let k = 1; k <= 10; k++) { const r = rIn(ys) * (1 - k / 10); pl.push([r, P - K_LO * r - (k === 10 ? 0 : 0.0015 * Math.sin(k * 1.7))]); }
    lower.push(lathe(pl)); peaks.push(P);
    // upper: crater bottom L so the charge holds 1 − fr
    const L = solve(upperAt, (1 - fr) * V_TOT, NECK + 0.01, HG.G - 0.02), { top } = upperAt(L);
    const pu = [[0, NECK - 0.004]]; for (let y = NECK; y < top; y += 0.004) pu.push([rIn(y), y]); pu.push([rIn(top), top]);
    for (let k = 1; k <= 12; k++) { const r = rIn(top) * (1 - k / 12); pu.push([r, L + K_UP * r]); }
    upper.push(lathe(pu)); craters.push(L);
  }
  SAND = { lower, upper, peaks, craters };
  return SAND;
};
export const sandState = (fr) => { const S = sandStates(); const i = Math.max(0, Math.min(NS - 1, Math.round(((fr - FRAC[0]) / (FRAC[1] - FRAC[0])) * (NS - 1)))); return { lower: S.lower[i], upper: S.upper[i], peak: S.peaks[i], crater: S.craters[i] }; };

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const grainTex = () => canvasTex("d41_grain", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70000; i++) { const k = rnd(i); c.fillStyle = k < 0.5 ? `rgba(0,0,0,${0.15 + rnd(i + 1) * 0.3})` : `rgba(255,255,255,${0.15 + rnd(i + 1) * 0.35})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 1.5, 1 + rnd(i + 5) * 1.5); }
});
const streamTex = () => canvasTex("d41_stream", 64, 512, (c, w, h) => {
  c.fillStyle = "#C9B48A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = rnd(i) < 0.5 ? `rgba(70,55,30,${0.2 + rnd(i + 1) * 0.4})` : `rgba(255,248,230,${0.2 + rnd(i + 1) * 0.5})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2 + rnd(i + 4) * 3, 4 + rnd(i + 5) * 14); }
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
const plaqueDraw = (glow) => (c, w, h) => {
  if (glow) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); } else brushed(c, w, h);
  if (!glow) { c.strokeStyle = "#5A3E12"; c.lineWidth = 5; c.strokeRect(18, 18, w - 36, h - 36); c.strokeStyle = "rgba(255,238,200,0.5)"; c.lineWidth = 2; c.strokeRect(26, 26, w - 52, h - 52); }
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
  const st = streamTex(); st.wrapS = st.wrapT = THREE.RepeatWrapping;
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
    stream: new THREE.MeshStandardMaterial({ map: st, color: "#E6D3AC", roughness: 0.9, emissive: new THREE.Color("#3A2E18"), emissiveIntensity: 0.25 }),
    ring: new THREE.MeshStandardMaterial({ color: "#E8F0FA", roughness: 0.55, metalness: 0, transparent: true, opacity: 0.7, depthWrite: false, emissive: new THREE.Color("#8FC2FF"), emissiveIntensity: 0 }),
    halo: new THREE.MeshBasicMaterial({ color: "#7FB4F2", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }),
    year: (yr) => new THREE.MeshBasicMaterial({ map: yearTex(yr), color: "#DCE8F6", transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide }),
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
  const fin = turned([[0.001, 0], [0.06, 0], [0.06, 0.012], [0.035, 0.022], [0.022, 0.04], [0.04, 0.07], [0.044, 0.09], [0.034, 0.112], [0.012, 0.126], [0.016, 0.136], [0.001, 0.15]], 40);
  const foot = new THREE.SphereGeometry(0.036, 28, 16); foot.scale(1, HG.feet / 0.036 * 0.62, 1);
  const plaque = plate(PLAQ.w, PLAQ.h, 0.004, 0.01), tag = plate(TAG.w, TAG.h, 0.0024, 0.006), lid = plate(TAG.w + 0.004, TAG.h + 0.003, 0.0022, 0.007);
  // the plinth: base, shaft, cap (each rounded and bevelled), a fillet moulding under the cap and over the base
  const pl = { base: slab(PL.base, PL.base, 0.11, 0, 0.02, 0.014), shaft: slab(PL.w, PL.w, PL.h - 0.11 - 0.075 + 0.006, 0.107, 0.012, 0.006),
    mouldB: slab(PL.w + 0.05, PL.w + 0.05, 0.03, 0.108, 0.016, 0.008), mouldT: slab(PL.w + 0.12, PL.w + 0.12, 0.04, PL.h - 0.075 - 0.036, 0.02, 0.012), cap: slab(PL.cap, PL.cap, 0.075, PL.h - 0.075, 0.02, 0.014) };
  // the stream: a unit cylinder (top at 0, bottom at −1), scaled per frame
  const stream = new THREE.CylinderGeometry(0.0026, 0.0021, 1, 12, 1, true); stream.translate(0, -0.5, 0);
  GEO = { glass, cup, col, base1, base2, top1, top2, fin, foot, plaque, tag, lid, pl, stream };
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
  M.stream.map.offset.y = (f * 0.11) % 1;
  // the tag clipped on ring 2027, tangent to the glass at angle TAG_A (to the right of the year), tilted with the bulb's slope
  const R0 = RINGS[0].y, rr = rOut(R0), slope = (rOut(R0 + 0.004) - rOut(R0 - 0.004)) / 0.008;
  const tagTilt = -0.35;   // it leans back on its clip to face up toward the camera (it stands off the glass, which widens above it)
  const sx = 1, y0 = HG.y0;
  const cols = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => [a * 0.252, b * 0.252]);
  const streamLen = Math.max(0.002, NECK - S.peak - 0.004);
  return (
    <group>
      {/* the plinth */}
      {Object.entries(Gm.pl).map(([k, g]) => <mesh key={k} geometry={g} material={M.marble} />)}
      {/* the frame */}
      <mesh geometry={Gm.base1} material={M.satin} />
      <mesh geometry={Gm.base2} material={M.satin} />
      <mesh geometry={Gm.top1} material={M.brass} />
      <mesh geometry={Gm.top2} material={M.brassD} />
      <mesh geometry={Gm.fin} material={M.brass} position={[0, HG.yTop + HG.topH, 0]} />
      {cols.map(([x, z], i) => <mesh key={"f" + i} geometry={Gm.foot} material={M.brassD} position={[x * 1.06, PL.h + HG.feet * 0.55, z * 1.06]} />)}
      {cols.map(([x, z], i) => <mesh key={"c" + i} geometry={Gm.col} material={M.brass} position={[x, y0, z]} />)}
      <mesh geometry={Gm.cup} material={M.brass} position={[0, y0, 0]} />
      <mesh geometry={Gm.cup} material={M.brass} position={[0, HG.yTop, 0]} rotation={[Math.PI, 0, 0]} />
      {/* the plaque on the base's front face (4 mm proud of the face) */}
      <mesh geometry={Gm.plaque} material={M.plaque} position={[0, PL.h + HG.feet + 0.03 + (HG.baseH - 0.03) / 2, HG.plate / 2 + 0.0021]} />
      {/* the sand */}
      <group position={[0, y0, 0]}>
        <mesh geometry={S.lower} material={M.sand} />
        <mesh geometry={S.upper} material={M.sand} />
        <mesh geometry={Gm.stream} material={M.stream} position={[0, NECK + 0.004, 0]} scale={[1, streamLen, 1]} userData={{ noShadow: true }} />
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
