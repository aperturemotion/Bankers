// @ts-nocheck
// ★ V47 HOOK (builder MAP) — MIDTOWN ATLANTA AT NIGHT, 3-D, round the Equifax tower (±1.7 km).
//   The streets are the REAL ones (US Census TIGER/Line 2023, Fulton County: W Peachtree St, Spring St, 16th St, the Downtown Connector …),
//   modelled as wet asphalt ribbons with kerbs and sidewalks, lane paint, sodium-amber street lights every 32 m on both kerbs (their pools
//   on the asphalt), and traffic light-streaks running the avenues. 5,279 buildings packed into the real blocks, each aligned to its
//   street, with real-proportioned facades: floors, bays, lit and dark offices, curtain wall or punched windows, lit shopfronts, roofs.
//   THE SURGE (from "sent", 25): every street carries its distance from the tower's kerb through the network; where the front has passed,
//   a fibre under the asphalt glows red through it, the street lights flip to red in a running chain, a white-hot band marks the front.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { texFile } from "./heq_pbr";
import { useMeqInvalidate, mapTex } from "./meq_tex";
import BX from "./meq_bldx.json";
import { front } from "./meq_geo";
import ROADS from "./meq_roads.json";
import BLDG from "./meq_bldg.json";

const WID = { 0: 34, 1: 21, 2: 12 }, SIDE = 4.5, LAMP_GAP = 32;
const RS = ROADS.map((r) => {
  const p = r.p, cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  return { ...r, cum, len: cum[cum.length - 1] };
}).filter((r) => r.len > 4);
const at = (r, s) => {   // point, direction and network distance at arc length s
  let i = 1; while (i < r.cum.length - 1 && r.cum[i] < s) i++;
  const a = r.p[i - 1], b = r.p[i], L = r.cum[i] - r.cum[i - 1] || 1, t = Math.max(0, Math.min(1, (s - r.cum[i - 1]) / L));
  return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, dx: (b[0] - a[0]) / L, dz: (b[1] - a[1]) / L, d: r.d[i - 1] + (r.d[i] - r.d[i - 1]) * t };
};

// ── shared GLSL: haze (exp², in virtual metres), the red front, the lamp light ──
const COMMON = `
uniform float uFront, uHazeK, uInvS, uF; uniform vec3 uHaze;
float haze(float dv){ float k = dv * uHazeK; return 1.0 - exp(-k * k); }
float redOf(float d){ if (uFront <= 0.0) return 0.0; float w = max(uFront * 0.05, 9.0); return smoothstep(uFront + 0.15 * w, uFront - w, d); }
float bandOf(float d){ if (uFront <= 0.0) return 0.0; float w = max(uFront * 0.05, 9.0); return exp(-pow((d - uFront) / (0.9 * w), 2.0)); }
vec3 lampCol(float d){ return mix(vec3(1.0, 0.62, 0.28), vec3(1.0, 0.07, 0.04), redOf(d)) * (1.0 + 2.5 * bandOf(d)); }`;

// ── the street ribbons: asphalt (or sidewalk concrete), lamp pools along the kerbs, wet sheen, lane paint, the red fibre ──
const ribbon = (kind) => {
  const pos = [], uv = [], dist = [], acr = [], alg = [], hw = [], idx = [];
  let base = 0;
  for (const r of RS) {
    const W = WID[r.c] / 2, p = r.p, n = p.length;
    for (let i = 0; i < n; i++) {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      const nx = -dz, nz = dx;
      const sides = kind === "road" ? [[-W, -1], [W, 1]] : [[-W - SIDE, -1], [-W, -1], [W, 1], [W + SIDE, 1]];
      for (const [o, s] of sides) {
        pos.push(p[i][0] + nx * o, kind === "road" ? 0.02 : 0.14, p[i][1] + nz * o);
        uv.push(r.cum[i] / 6, o / 6); dist.push(r.d[i]); acr.push(o / W); alg.push(r.cum[i]); hw.push(W + (r.c === 0 ? 100 : r.c === 1 ? 50 : 0));
      }
      if (i < n - 1) {
        if (kind === "road") { const k = base + i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
        else { const k = base + i * 4; idx.push(k, k + 4, k + 1, k + 1, k + 4, k + 5, k + 2, k + 6, k + 3, k + 3, k + 6, k + 7); }
      }
    }
    base += n * (kind === "road" ? 2 : 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("aDist", new THREE.Float32BufferAttribute(dist, 1)); g.setAttribute("aAcross", new THREE.Float32BufferAttribute(acr, 1));
  g.setAttribute("aAlong", new THREE.Float32BufferAttribute(alg, 1)); g.setAttribute("aHW", new THREE.Float32BufferAttribute(hw, 1));
  g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere();
  return g;
};
const ROAD_VS = `
attribute float aDist, aAcross, aAlong, aHW; varying float vDist, vAcross, vAlong, vHW; varying vec2 vUv; varying vec3 vV; varying float vDv;
uniform float uInvS;
void main(){ vDist = aDist; vAcross = aAcross; vAlong = aAlong; vHW = aHW; vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = normalize(-mv.xyz); vDv = length(mv.xyz) * uInvS; gl_Position = projectionMatrix * mv; }`;
const ROAD_FS = `
uniform sampler2D tCol, tRough; uniform float uSide, uFadeLamps, uFib;
varying float vDist, vAcross, vAlong, vHW; varying vec2 vUv; varying vec3 vV; varying float vDv;
${COMMON}
void main(){
  vec3 alb = texture2D(tCol, vUv).rgb; float rg = texture2D(tRough, vUv).g;
  float cls = vHW > 90.0 ? 0.0 : vHW > 40.0 ? 1.0 : 2.0; float hw = vHW - (cls == 0.0 ? 100.0 : cls == 1.0 ? 50.0 : 0.0);
  float ax = abs(vAcross);
  // lamps every ${LAMP_GAP} m on each kerb (the far kerb offset by half a gap), pools on the ground
  float lat = uSide > 0.5 ? max(0.0, (ax - 1.0)) * hw : (1.0 - ax) * hw;
  float ph = vAlong / ${LAMP_GAP}.0 + (vAcross > 0.0 ? 0.5 : 0.0);
  float dl = abs(fract(ph) - 0.5) * ${LAMP_GAP}.0; dl = ${LAMP_GAP / 2}.0 - dl;
  float pool = exp(-(dl * dl + lat * lat) / 70.0) + 0.35 * exp(-(dl * dl + lat * lat) / 260.0);
  float poolX = exp(-pow(((1.0 - ax) * hw) - hw * 2.0, 2.0) / 200.0) * 0.0;
  vec3 lc = lampCol(vDist);
  vec3 amb = vec3(0.05, 0.06, 0.085);
  vec3 col = alb * (amb + lc * pool * 1.15 * uFadeLamps);
  // the wet sheen: the pools glint on the low-roughness patches, strongest at grazing view
  float graz = pow(1.0 - clamp(vV.y, 0.0, 1.0), 3.0);
  col += lc * pool * (1.0 - rg) * (0.16 + 0.75 * graz) * uFadeLamps;   // wet asphalt mirrors the lamps (and, after the front, their red)
  col += vec3(0.05, 0.09, 0.16) * (1.0 - rg) * graz * 0.35;
  if (uSide < 0.5) {
    // lane paint: a dashed centre line on avenues, solid edge lines (worn)
    float along = vAlong;
    float fw = fwidth(ax * hw) + 0.02;
    float centre = (cls < 2.0) ? (1.0 - smoothstep(0.09, 0.09 + fw, abs(ax * hw - 0.0))) * step(0.5, fract(along / 9.0)) : 0.0;
    float edge = 1.0 - smoothstep(0.08, 0.08 + fw, abs(ax * hw - (hw - 0.9)));
    float paint = max(centre, edge * 0.8) * (0.55 + 0.45 * texture2D(tRough, vUv * 3.0).g);
    col = mix(col, vec3(0.75, 0.74, 0.70) * (amb * 4.0 + lc * pool * 0.9), paint * 0.85);
    // THE FIBRE under the asphalt: two lines along the lanes glowing red through it once the front has passed, the front a white-hot band
    float r = redOf(vDist), b = bandOf(vDist);
    float fl = exp(-pow((ax - 0.5) / max(0.05, fw / hw * 1.5), 2.0));
    float fk = cls < 1.0 ? mix(0.6, 1.0, uFib) : cls < 2.0 ? mix(0.25, 1.0, uFib) : uFib;   // the side-street fibre hands over to the metro map's roads as we rise
    col += (vec3(0.88, 0.08, 0.05) * (fl * 0.22 + 0.035 + 0.25 * pool) * r + vec3(1.0, 0.45, 0.35) * b * (0.25 + 0.6 * fl + 0.8 * pool)) * fk;
  }
  col = mix(col, uHaze, haze(vDv));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ── the ground between (blocks: paving, parking, lawns) ──
const GROUND_FS = `
uniform sampler2D tCol, tAsph, tLight, tLots, tDist; varying vec2 vUv; varying vec3 vV; varying float vDv; varying vec2 vXZ; uniform float uOp;
${COMMON}
float h2(vec2 p){ return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
float dec(vec2 rg){ return (floor(rg.r * 255.0 + 0.5) * 256.0 + floor(rg.g * 255.0 + 0.5)) * 2.0; }
float netDist(vec2 xz){ vec2 uv = (xz + 60000.0) / 120000.0; vec2 t = vec2(uv.x, 1.0 - uv.y) * 4096.0 - 0.5, i0 = floor(t), fr = t - i0;
  float a = dec(texture2D(tDist, (i0 + vec2(0.5, 0.5)) / 4096.0).rg), b = dec(texture2D(tDist, (i0 + vec2(1.5, 0.5)) / 4096.0).rg);
  float c = dec(texture2D(tDist, (i0 + vec2(0.5, 1.5)) / 4096.0).rg), d = dec(texture2D(tDist, (i0 + vec2(1.5, 1.5)) / 4096.0).rg);
  return mix(mix(a, b, fr.x), mix(c, d, fr.x), fr.y); }
void main(){
  vec2 cuv = vec2((vXZ.x + 1700.0) / 3400.0, 1.0 - (vXZ.y + 1700.0) / 3400.0);
  vec3 L = texture2D(tLight, cuv).rgb; vec4 lot = texture2D(tLots, cuv);
  float ty = lot.r, hd = lot.g * 3.14159;
  float dist = netDist(vXZ);
  vec3 lcA = vec3(1.0, 0.62, 0.28);   // the sodium/LED amber spill: plazas, lots, lawns keep it
  float core = smoothstep(0.45, 0.95, L.r);
  vec3 lc = mix(lcA, lampCol(dist), 0.25 * core);   // the surge's red stays a tight pool right under the lamp head
  float pool = L.r * 1.35 + L.g * 0.16;
  vec2 q = vec2(cos(hd) * vXZ.x + sin(hd) * vXZ.y, -sin(hd) * vXZ.x + cos(hd) * vXZ.y);   // the block's street-aligned frame
  vec3 alb; float wet;
  if (ty < 0.17) {            // plaza paving: concrete slabs in a joint grid
    alb = texture2D(tCol, q / 3.0).rgb * 0.85;
    vec2 jf = abs(fract(q / 1.5) - 0.5); float jt = smoothstep(0.47, 0.5, max(jf.x, jf.y));
    vec2 bf = abs(fract(q / 7.5) - 0.5); float band = smoothstep(0.42, 0.46, max(bf.x, bf.y));   // granite bands every 7.5 m
    alb *= (1.0 - 0.3 * jt) * (0.75 + 0.5 * vn(q / 7.5 + 3.0)); alb = mix(alb, vec3(0.16, 0.17, 0.19), band * 0.8); wet = 0.45;
  } else if (ty < 0.5) {      // a surface car park: asphalt, painted stalls, the odd oil stain
    alb = texture2D(tAsph, q / 5.0).rgb * 0.62;
    vec2 st = vec2(fract(q.x / 2.6), fract(q.y / 12.4));
    float fwx = fwidth(q.x / 2.6) + 0.01;
    float line = (1.0 - smoothstep(0.035, 0.035 + fwx, min(st.x, 1.0 - st.x))) * step(0.06, abs(st.y - 0.5)) * step(abs(st.y - 0.5), 0.47);
    alb = mix(alb, vec3(0.62, 0.62, 0.58), line * 0.75);
    alb *= 0.8 + 0.25 * vn(vXZ / 1.7); wet = 0.6;
  } else {                    // lawns and parks: dark grass, mown stripes, paths in the parks
    float n = vn(vXZ / 0.9) * 0.5 + vn(vXZ / 4.0) * 0.35 + vn(vXZ / 17.0) * 0.4;
    alb = vec3(0.055, 0.085, 0.040) * (0.55 + 0.8 * n);
    alb *= 0.92 + 0.08 * step(0.5, fract(q.x / 3.0));
    if (ty > 0.83) { float path = 1.0 - smoothstep(0.9, 1.3, abs(sin(q.x / 23.0 + sin(q.y / 31.0) * 2.0) * 9.0)); alb = mix(alb, texture2D(tCol, q / 2.0).rgb * 0.6, path); }
    wet = 0.05;
  }
  vec3 amb = vec3(0.34, 0.33, 0.36);   // the city's own sodium sky-glow and the moon: the paving reads at night
  vec3 col = alb * (amb + lc * pool * 1.1);
  float graz = pow(1.0 - clamp(vV.y, 0.0, 1.0), 3.0);
  col += lc * pool * wet * (0.06 + 0.4 * graz);
  col += vec3(0.05, 0.09, 0.16) * wet * graz * 0.25;
  col = mix(col, uHaze, haze(vDv) * 0.6);
  gl_FragColor = vec4(col, uOp * (1.0 - smoothstep(1250.0, 1650.0, length(vXZ))));   // soft round edge: the metro map below shows through
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const GROUND_VS = `varying vec2 vUv; varying vec3 vV; varying float vDv; varying vec2 vXZ; uniform float uInvS;
void main(){ vXZ = position.xz; vUv = position.xz / 8.0; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); vDv = length(mv.xyz) * uInvS; gl_Position = projectionMatrix * mv; }`;

// ── buildings: one instanced unit box (base at y 0), a facade shader with floors, bays, lit/dark offices, filtered at distance ──
const BLD_VS = `
attribute vec4 aB; attribute vec2 aS; // aB: w, h, d, seed ; aS: style, unused
varying vec3 vL; varying vec3 vN; varying vec4 vB; varying float vStyle; varying float vDv; varying vec3 vV; varying float vY0;
uniform float uInvS;
void main(){
  vB = aB; vStyle = aS.x; vY0 = aS.y; vL = position * vec3(aB.x, aB.y, aB.z); vN = normal;
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vDv = length(mv.xyz) * uInvS; vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const BLD_FS = `
varying vec3 vL; varying vec3 vN; varying vec4 vB; varying float vStyle; varying float vDv; varying vec3 vV; varying float vY0;
uniform float uGlitch; uniform float uDim;
${COMMON}
// ★ rev 3 (Timur: "the background buildings are really low quality … glitchy, blinking … the windows are shaking"): five facade systems,
//   every feature BAND-LIMITED: each line/aperture is box-filtered by its screen footprint (fwidth) and thin lines lose contrast as they go
//   sub-pixel; the whole window pattern blends to its exact average as a bay drops from 8 px to 3 px. Nothing depends on the frame: a
//   window is lit or dark for the whole film (only the Equifax tower's own scripted 14–18 flicker blinks, in heq_tower).
float hsh(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float vn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hsh(vec3(i, 1.0)), hsh(vec3(i + vec2(1.0, 0.0), 1.0)), f.x), mix(hsh(vec3(i + vec2(0.0, 1.0), 1.0)), hsh(vec3(i + vec2(1.0, 1.0), 1.0)), f.x), f.y); }
// box-filtered band [a, b] of a coordinate x (filter width w); thin bands fade to their coverage instead of aliasing
float band(float x, float a, float b, float w){ w = max(w, 1e-4);
  float c = clamp((min(x + w * 0.5, b) - max(x - w * 0.5, a)) / w, 0.0, 1.0); return c; }
void main(){
  // the seed arrives through an INTERPOLATED varying: tiny per-pixel float jitter through the hash = per-pixel noise (the 'sparkle' Timur saw).
  // Snap it (and the style) back to exact values first.
  float seed = mod(floor(vB.w), 997.0) + 0.5, st = floor(vStyle + 0.5); vec3 n = normalize(vN);
  float r0 = hsh(vec3(seed, 1.0, 7.0)), r1 = hsh(vec3(seed, 3.0, 2.0)), r2 = hsh(vec3(seed, 5.0, 9.0)), r3 = hsh(vec3(seed, 8.0, 4.0));
  float H = vB.y + vY0;
  if (n.y > 0.5) {   // the roof: membrane in smooth noise (no blocky hash: it shimmered), a lit parapet edge, the plant's warm spill
    vec2 q = vL.xz; float e = min(vB.x * 0.5 - abs(q.x), vB.z * 0.5 - abs(q.y));
    vec3 col = vec3(0.035, 0.038, 0.045) * (0.8 + 0.35 * vn2(q / 4.0 + seed));
    float pw = fwidth(e) + 1e-3; col += vec3(0.09, 0.095, 0.105) * clamp((0.7 - e) / pw, 0.0, 1.0);
    col += vec3(0.8, 0.5, 0.25) * 0.02 * vn2(q / 9.0 + seed * 3.0);
    col = mix(col, uHaze, haze(vDv)); gl_FragColor = vec4(col * uDim, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return;
  }
  float face = abs(n.x) > 0.5 ? (n.x > 0.0 ? 1.0 : 2.0) : (n.z > 0.0 ? 3.0 : 4.0);
  float u = abs(n.x) > 0.5 ? vL.z : vL.x;
  float y = vL.y + vY0;
  // the facade system: 0 glass curtain wall, 1 punched masonry, 2 precast concrete fins, 3 ribbon windows, 4 stone piers (deco/postmodern)
  float S = st < 0.5 ? (r1 > 0.72 ? 3.0 : 0.0) : st < 1.5 ? (r1 > 0.55 ? 4.0 : 1.0) : (r1 > 0.5 ? 3.0 : 2.0);
  float fh = S < 0.5 ? 4.0 : S < 1.5 ? 3.5 : S < 2.5 ? 3.8 : S < 3.5 ? 3.9 : 3.6;
  float bw = S < 0.5 ? 1.5 : S < 1.5 ? 2.4 : S < 2.5 ? 3.0 : S < 3.5 ? 1.6 : 1.9;
  vec2 wmin = S < 0.5 ? vec2(0.035, 0.30) : S < 1.5 ? vec2(0.22, 0.24) : S < 2.5 ? vec2(0.17, 0.30) : S < 3.5 ? vec2(0.02, 0.42) : vec2(0.30, 0.10);
  vec2 wmax = S < 0.5 ? vec2(0.965, 0.97) : S < 1.5 ? vec2(0.78, 0.80) : S < 2.5 ? vec2(0.83, 0.90) : S < 3.5 ? vec2(0.98, 0.92) : vec2(0.70, 0.93);
  vec2 g = vec2(u / bw, y / fh); vec2 cell = floor(g), fr = fract(g); vec2 fw = fwidth(g);
  float win = band(fr.x, wmin.x, wmax.x, fw.x) * band(fr.y, wmin.y, wmax.y, fw.y);
  // ── lighting on the facade: cool moon/sky from above, the face toward the moon a little brighter, the streets' warm glow from below ──
  float faceK = face < 1.5 ? 0.95 : face < 2.5 ? 0.55 : face < 3.5 ? 0.8 : 0.65;
  vec3 Lf = vec3(0.10, 0.12, 0.17) * faceK + vec3(1.0, 0.6, 0.3) * 0.28 * exp(-y / 16.0) + vec3(0.35, 0.22, 0.14) * 0.05;
  // ── the wall's own material ──
  vec3 alb = S < 0.5 ? vec3(0.30, 0.32, 0.36)                                            // aluminium mullions
           : S < 1.5 ? mix(vec3(0.42, 0.27, 0.20), vec3(0.58, 0.53, 0.45), step(0.5, r2))  // brick / limestone
           : S < 2.5 ? vec3(0.46, 0.45, 0.43)                                            // precast concrete
           : S < 3.5 ? mix(vec3(0.26, 0.29, 0.33), vec3(0.50, 0.49, 0.46), step(0.5, r2))  // metal panel / white concrete bands
           :           mix(vec3(0.50, 0.38, 0.34), vec3(0.56, 0.52, 0.47), step(0.6, r2)); // pink granite / limestone piers
  alb *= 0.85 + 0.3 * r3;
  alb *= 0.92 + 0.16 * vn2(vec2(u, y) / 6.0 + seed);                                     // weathering, low frequency only
  // depth cues on the wall, all filtered: a lit slab edge / sill under each window, the head's shadow over it, fins' lit and dark sides
  float sill = S > 0.5 && S < 1.5 ? band(fr.y, wmin.y - 0.05, wmin.y, fw.y) * band(fr.x, wmin.x - 0.04, wmax.x + 0.04, fw.x) : 0.0;
  float slab = S < 0.5 || S > 2.5 ? band(fr.y, 0.0, 0.05, fw.y) : 0.0;
  float finL = S > 1.5 && S < 2.5 ? band(fr.x, 0.0, wmin.x, fw.x) : S > 3.5 ? band(fr.x, 0.0, wmin.x, fw.x) : 0.0;
  vec3 wall = alb * Lf * (1.0 + 0.9 * sill + 0.6 * slab) * (1.0 - 0.35 * finL * step(2.5, face));
  // the spandrel of a curtain wall is opaque dark glass in the building's tint; a ribbon's spandrel is the panel band
  vec3 tint = r2 < 0.3 ? vec3(0.55, 0.75, 1.0) : r2 < 0.55 ? vec3(0.55, 0.85, 0.80) : r2 < 0.8 ? vec3(0.95, 0.78, 0.55) : vec3(0.80, 0.84, 0.90);
  float sky = pow(1.0 - clamp(abs(vV.y), 0.0, 1.0), 2.0);
  float fres = 0.25 + 0.75 * pow(1.0 - clamp(dot(n, vV), 0.0, 1.0), 4.0);
  vec3 refl = mix(vec3(0.010, 0.020, 0.040), vec3(0.06, 0.09, 0.15), clamp(y / max(H, 1.0), 0.0, 1.0)) * (0.6 + 0.8 * sky);
  refl += vec3(0.9, 0.62, 0.35) * 0.045 * smoothstep(0.55, 0.95, vn2(vec2(u / 9.0, y / 12.0) + seed * 1.7));   // a lit neighbour, mirrored (soft)
  vec3 glassDark = refl * tint * fres * 1.4 + vec3(0.004, 0.006, 0.010);
  if (S < 0.5) {
    float mulHi = band(fr.x, 0.0, 0.018, fw.x) + band(fr.x, 0.982, 1.0, fw.x);
    wall = mix(glassDark * 0.8 + alb * Lf * 0.15, wall, slab);
    wall = mix(wall, alb * Lf * 2.2, mulHi);
  }
  // ── the offices: lit in clusters (a firm's floor), the rest dark glass; colour temperature per building; blinds part-drawn ──
  float litFrac = 0.10 + 0.30 * r0 * r0;
  // lit by the TENANCY (a run of 5 bays on one floor), never by scattered single cells: real night towers, and no salt-and-pepper speckle
  float cl = floor(cell.x / 5.0);
  float litCl = step(hsh(vec3(cl, cell.y, seed + face * 17.0)), litFrac * 1.15);
  litCl = max(litCl, step(hsh(vec3(cell.y, seed, face)), 0.03) * step(S, 0.5));   // a whole floor lit, now and then (curtain walls)
  float lit = litCl * step(0.1, hsh(vec3(cell, seed + face * 17.0)));
  float warmB = step(0.5, r3);
  float warmCl = mix(warmB, step(0.75, hsh(vec3(cl + 3.0, cell.y, seed))), 0.35);
  float kCl = 0.36 + 0.18 * hsh(vec3(cl + 7.0, cell.y, seed));
  vec3 litC = mix(vec3(0.80, 0.86, 0.98), vec3(1.0, 0.72, 0.44), warmCl) * kCl * (0.92 + 0.16 * hsh(vec3(cell + 7.0, seed)));
  float blind = hsh(vec3(cell + 11.0, seed)) * 0.55;
  float wy = clamp((fr.y - wmin.y) / (wmax.y - wmin.y), 0.0, 1.0);
  litC *= mix(1.0, 0.45, step(1.0 - blind, wy)) * (0.8 + 0.3 * wy);   // blinds over the top; brighter near the ceiling
  litC *= 0.55 + 0.45 * smoothstep(0.0, 0.12, (wmax.y - fr.y) / (wmax.y - wmin.y) * 1.0 + 0.0);  // the head's shadow (reveal depth)
  // a dark office still reads through the glass: the ceiling grid's faint glow, exit lights, a monitor left on (static per bay)
  vec3 dimIn = vec3(0.10, 0.12, 0.16) * (0.08 + 0.10 * hsh(vec3(cell + 13.0, seed))) * (0.6 + 0.4 * wy);
  vec3 winC = mix(glassDark + dimIn, litC, lit);
  vec3 detail = mix(wall, winC, win);
  // base: two stone storeys (dark granite under glass), lit lobbies and shopfronts at street level
  float lobby = 1.0 - smoothstep(4.8, 5.2, y);
  vec3 baseC = (S < 0.5 ? vec3(0.10, 0.10, 0.11) : vec3(0.30, 0.27, 0.24)) * Lf * 2.2;
  if (y >= 5.0 && y < 9.0) detail = mix(detail, baseC, 0.85 * (1.0 - smoothstep(8.6, 9.0, y)));
  float shop = band(fract(u / 3.0), 0.06, 0.94, fwidth(u / 3.0)) * band(y, 0.3, 4.4, fwidth(y));
  vec3 lobC = mix(vec3(0.05, 0.047, 0.043), vec3(1.0, 0.74, 0.46) * (0.45 + 0.35 * hsh(vec3(floor(u / 3.0), seed, 2.0))), shop * step(0.2, r1 + 0.3));
  detail = mix(detail, lobC, lobby);
  // the parapet / cornice: a lit band at the top; a floodlit crown on some towers
  float top = band(y, H - 1.1, H, fwidth(y));
  detail = mix(detail, alb * Lf * 1.8, top * 0.8);
  detail += vec3(1.0, 0.75, 0.45) * 0.10 * step(0.72, r3) * smoothstep(H - 14.0, H, y) * step(40.0, H) * (1.0 - win * 0.6);
  // ── the exact-ish average of all that, for bays under 8 px: never a sub-pixel window popping on and off ──
  float wa = (wmax.x - wmin.x) * (wmax.y - wmin.y);
  vec3 litAvg = mix(vec3(0.80, 0.86, 0.98), vec3(1.0, 0.72, 0.44), mix(warmB, 0.25, 0.35)) * 0.45 * 0.80 * 0.9;
  float lfE = (litFrac * 1.15 + 0.03 * step(S, 0.5)) * 0.9;
  vec3 wallAvg = S < 0.5 ? mix(glassDark * 0.8 + alb * Lf * 0.15, alb * Lf * 1.6, 0.05) : alb * Lf * (1.0 + 0.04);
  vec3 avg = mix(wallAvg, mix(glassDark + vec3(0.10, 0.12, 0.16) * 0.11, litAvg, lfE), wa);
  if (y < 5.0) avg = mix(vec3(0.05, 0.047, 0.043), vec3(1.0, 0.74, 0.46) * 0.6, 0.6 * step(0.2, r1 + 0.3));
  // the middle level: bays under 12 px read as each tenancy's lit strip on its floor (the floor band still filtered by its own size)
  vec3 litMid = mix(vec3(0.80, 0.86, 0.98), vec3(1.0, 0.72, 0.44), warmCl) * kCl * 0.80;
  float wx = wmax.x - wmin.x, wyB = band(fr.y, wmin.y, wmax.y, fw.y);
  vec3 midWin = mix(glassDark + vec3(0.10, 0.12, 0.16) * 0.11, litMid, litCl * 0.9);
  vec3 mid = mix(wallAvg, midWin, wx * wyB);
  if (y < 9.0) mid = mix(mid, detail, 0.0);
  float tBay = smoothstep(0.08, 0.22, fw.x);
  float far = smoothstep(0.12, 0.33, max(fw.y, fw.x / 5.0));
  vec3 col = mix(mix(detail, mid, tBay * step(9.0, y) * (1.0 - lobby)), avg, far) * uDim;
  col = mix(col, uHaze, haze(vDv));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const ALLB = [...BLDG.map((b) => [...b, 0]), ...BX.sets];
const buildingsMesh = () => {
  const n = ALLB.length, box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0);
  const g = new THREE.InstancedBufferGeometry().copy(box);
  const aB = new Float32Array(n * 4), aS = new Float32Array(n * 2);
  const mat = new THREE.ShaderMaterial({ vertexShader: BLD_VS, fragmentShader: BLD_FS, fog: false, extensions: { derivatives: true },
    uniforms: { uFront: { value: -1 }, uHazeK: { value: 0.001 }, uInvS: { value: 1 }, uF: { value: 0 }, uHaze: { value: new THREE.Color() }, uGlitch: { value: 0 }, uDim: { value: 1 } } });
  const im = new THREE.InstancedMesh(g, mat, n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  ALLB.forEach((b, i) => {
    const [x, z, w, d, h, ang, style, seed, y0] = b;
    e.set(0, -ang, 0); q.setFromEuler(e);
    m4.compose(new THREE.Vector3(x, y0, z), q, new THREE.Vector3(w, h, d)); im.setMatrixAt(i, m4);
    aB.set([w, h, d, (seed % 9973) + 0.5], i * 4); aS.set([style, y0], i * 2);
  });
  g.setAttribute("aB", new THREE.InstancedBufferAttribute(aB, 4)); g.setAttribute("aS", new THREE.InstancedBufferAttribute(aS, 2));
  im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; im.userData.noShadow = true;
  return im;
};

// ── street lights: poles (instanced) + their heads' glow (points), amber → red as the front passes, a flash at the front ──
const lampList = () => {
  const out = [];
  for (const r of RS) {
    const W = WID[r.c] / 2 + 0.8;
    for (const side of [-1, 1]) {
      for (let s = (side > 0 ? 0.5 : 0) * LAMP_GAP; s < r.len; s += LAMP_GAP) {
        const p = at(r, s), nx = -p.dz, nz = p.dx;
        out.push([p.x + nx * W * side, p.z + nz * W * side, p.d, -nx * side, -nz * side]);
      }
    }
  }
  return out;
};
const LAMP_VS = `attribute float aDist; uniform float uPx, uRes, uPixAng; varying float vDist; varying float vA;
${COMMON}
void main(){ vDist = aDist; vec4 mv = modelViewMatrix * vec4(position, 1.0); float dv = length(mv.xyz) * uInvS;
  gl_Position = projectionMatrix * mv; float sz = uPx / (max(dv, 1.0) * uPixAng); vA = clamp(sz / 3.0, 0.0, 1.0) * clamp(sz / 3.0, 0.0, 1.0) * (1.0 - haze(dv));
  gl_PointSize = clamp(sz, 3.0, 44.0) * uRes * (1.0 + 1.2 * bandOf(aDist)); }`;
const LAMP_FS = `varying float vDist; varying float vA; uniform float uOp;
${COMMON}
void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard;
  float c = exp(-r * 10.0) * 1.0 + exp(-r * 2.5) * 0.22; vec3 col = lampCol(vDist) * c * vA * uOp * 0.9;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ── traffic: light streaks on the avenues (white headlights one way, amber the other), moving with the frame ──
const STREAK_VS = `attribute float aKind; varying vec2 vUv; varying float vKind; varying float vDv; uniform float uInvS;
void main(){ vUv = uv; vKind = aKind; vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vDv = length(mv.xyz) * uInvS; gl_Position = projectionMatrix * mv; }`;
const STREAK_FS = `varying vec2 vUv; varying float vKind; varying float vDv; uniform float uOp;
${COMMON}
void main(){ float across = 1.0 - abs(vUv.y * 2.0 - 1.0); float a = pow(vUv.x, 1.6) * pow(across, 1.5);
  vec3 c = vKind > 0.5 ? vec3(1.0, 0.93, 0.80) : vec3(1.0, 0.55, 0.22);
  gl_FragColor = vec4(c * a * 2.2 * uOp * (1.0 - haze(vDv)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const streakSetup = () => {
  const cars = [];
  let k = 0;
  for (const r of RS) {
    if (r.c === 2 && r.len < 150) continue;
    const per = r.c === 0 ? 70 : r.c === 1 ? 55 : 220;   // metres per car (each direction)
    const nCar = Math.floor(r.len / per);
    const lanes = r.c === 0 ? 3 : r.c === 1 ? 2 : 1, W = WID[r.c] / 2;
    for (let i = 0; i < nCar; i++) for (const dir of [1, -1]) {
      k++;
      const lane = (k * 7) % lanes, off = dir * (1.8 + lane * 3.2) * (W > 8 ? 1 : 0.6);
      cars.push({ r, s0: (i + ((k * 0.618) % 1)) * per, v: (r.c === 0 ? 1.0 : 0.55) * (0.8 + ((k * 0.37) % 0.4)) * dir, off, kind: dir > 0 ? 1 : 0, L: r.c === 0 ? 16 : 10 });
    }
  }
  const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); g.translate(0.5, 0, 0);
  // uv.x along (0 tail → 1 head), uv.y across
  const ig = new THREE.InstancedBufferGeometry().copy(g);
  ig.setAttribute("aKind", new THREE.InstancedBufferAttribute(new Float32Array(cars.map((c) => c.kind)), 1));
  const mat = new THREE.ShaderMaterial({ vertexShader: STREAK_VS, fragmentShader: STREAK_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uFront: { value: -1 }, uHazeK: { value: 0.001 }, uInvS: { value: 1 }, uF: { value: 0 }, uHaze: { value: new THREE.Color() }, uOp: { value: 1 } } });
  const im = new THREE.InstancedMesh(ig, mat, cars.length); im.frustumCulled = false; im.userData.noShadow = true; im.renderOrder = 3;
  return { im, cars };
};
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), yAx = new THREE.Vector3(0, 1, 0), vS = new THREE.Vector3(), vP = new THREE.Vector3();
const placeStreaks = (st, f) => {
  st.cars.forEach((c, i) => {
    const r = c.r; let s = (c.s0 + c.v * f * 1.0) % r.len; if (s < 0) s += r.len;
    const p = at(r, s), nx = -p.dz, nz = p.dx;
    const hx = p.dx * c.v > 0 || c.v > 0 ? p.dx : -p.dx, hz = c.v > 0 ? p.dz : -p.dz;
    const ang = Math.atan2(-hz, c.v > 0 ? p.dx : -p.dx);
    qq.setFromAxisAngle(yAx, ang);
    // the streak trails BEHIND the car: its origin at the tail
    vP.set(p.x + nx * c.off - (c.v > 0 ? p.dx : -p.dx) * c.L, 0.7, p.z + nz * c.off - (c.v > 0 ? p.dz : -p.dz) * c.L);
    vS.set(c.L, 1, 1.5);
    m4.compose(vP, qq, vS); st.im.setMatrixAt(i, m4);
  });
  st.im.instanceMatrix.needsUpdate = true;
};

export const COMMON_UNI = () => ({ uFront: { value: -1 }, uHazeK: { value: 0.001 }, uInvS: { value: 1 }, uF: { value: 0 }, uHaze: { value: new THREE.Color() } });
export const City = ({ f, s, fov = 40, hazeK, hazeC, lampOp = 1, groundOp = 1, dim = 1, flat = 1, fib = 1 }) => {
  useMeqInvalidate();
  const { gl } = useThree();
  const res = useMemo(() => gl.getDrawingBufferSize(new THREE.Vector2()).y / 1920, [gl]);
  const road = useMemo(() => {
    const mk = (side, tex) => new THREE.ShaderMaterial({ vertexShader: ROAD_VS, fragmentShader: ROAD_FS, fog: false, side: THREE.DoubleSide, extensions: { derivatives: true },
      uniforms: { ...COMMON_UNI(), tCol: { value: texFile(tex, "diff") }, tRough: { value: texFile(tex, "rough") }, uSide: { value: side }, uFadeLamps: { value: 1 }, uFib: { value: 1 } } });
    return { g: ribbon("road"), gs: ribbon("side"), m: mk(0, "asphalt_02"), ms: mk(1, "concrete_pavement") };
  }, []);
  const ground = useMemo(() => {
    const g = new THREE.PlaneGeometry(3400, 3400, 1, 1); g.rotateX(-Math.PI / 2);
    const m = new THREE.ShaderMaterial({ vertexShader: GROUND_VS, fragmentShader: GROUND_FS, fog: false, side: THREE.DoubleSide, transparent: true, depthWrite: false, extensions: { derivatives: true },
      uniforms: { ...COMMON_UNI(), tCol: { value: texFile("concrete_pavement", "diff") }, tAsph: { value: texFile("asphalt_02", "diff") }, tLight: { value: mapTex("city_light.png") },
        tLots: { value: mapTex("city_lots.png", { nearest: true }) }, tDist: { value: mapTex("metro_dist.png", { nearest: true }) }, uOp: { value: 1 } } });
    return { g, m };
  }, []);
  const bld = useMemo(buildingsMesh, []);
  const lamps = useMemo(() => {
    const L = lampList();
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(L.flatMap((l) => [l[0], 8.6, l[1]]), 3));
    g.setAttribute("aDist", new THREE.Float32BufferAttribute(L.map((l) => l[2]), 1));
    const m = new THREE.ShaderMaterial({ vertexShader: LAMP_VS, fragmentShader: LAMP_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { ...COMMON_UNI(), uPx: { value: 1 }, uRes: { value: 1 }, uOp: { value: 1 }, uPixAng: { value: 0.0004 } } });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 4; pts.userData.noShadow = true;
    // poles + arms (instanced, dark painted steel)
    const pg = new THREE.CylinderGeometry(0.09, 0.13, 8.6, 6); pg.translate(0, 4.3, 0);
    const pm = new THREE.MeshStandardMaterial({ color: "#2A313B", roughness: 0.6, metalness: 0.6 });
    const poles = new THREE.InstancedMesh(pg, pm, L.length);
    const am = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6, 0.12, 0.35).translate(0.8, 8.55, 0), new THREE.MeshStandardMaterial({ color: "#2A313B", roughness: 0.6, metalness: 0.6 }), L.length);
    L.forEach((l, i) => {
      const mm = new THREE.Matrix4().makeTranslation(l[0], 0, l[1]); poles.setMatrixAt(i, mm);
      const a = Math.atan2(-l[4], l[3]); am.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(l[0], 0, l[1]), new THREE.Quaternion().setFromAxisAngle(yAx, a), new THREE.Vector3(1, 1, 1)));
    });
    poles.userData.noShadow = true; am.userData.noShadow = true; poles.frustumCulled = false; am.frustumCulled = false;
    // the heads sit at the arm's end: move the glow points there
    const P = g.attributes.position; L.forEach((l, i) => P.setXYZ(i, l[0] + l[3] * 1.5, 8.45, l[1] + l[4] * 1.5));
    return { pts, poles, am, m };
  }, []);
  const streaks = useMemo(streakSetup, []);
  placeStreaks(streaks, f);
  const fr = front(f);
  for (const m of [road.m, road.ms, ground.m, bld.material, lamps.m, streaks.im.material]) {
    m.uniforms.uFront.value = fr; m.uniforms.uHazeK.value = hazeK; m.uniforms.uInvS.value = 1 / s; m.uniforms.uF.value = f; m.uniforms.uHaze.value.copy(hazeC);
  }
  lamps.m.uniforms.uRes.value = res; lamps.m.uniforms.uOp.value = lampOp; lamps.m.uniforms.uPx.value = 2.6; lamps.m.uniforms.uPixAng.value = 2 * Math.tan((fov * Math.PI / 180) / 2) / 1920;
  road.m.uniforms.uFadeLamps.value = lampOp; road.ms.uniforms.uFadeLamps.value = lampOp; road.m.uniforms.uFib.value = fib; road.ms.uniforms.uFib.value = fib;
  streaks.im.material.uniforms.uOp.value = lampOp; ground.m.uniforms.uOp.value = groundOp; bld.material.uniforms.uDim.value = dim;
  bld.scale.set(1, Math.max(0.01, flat), 1);   // high up, the blocks settle into the map before the city hands over to it
  return (
    <group>
      <mesh geometry={ground.g} material={ground.m} userData={{ noShadow: true }} renderOrder={2.5} />
      <mesh geometry={road.gs} material={road.ms} userData={{ noShadow: true }} frustumCulled={false} />
      <mesh geometry={road.g} material={road.m} userData={{ noShadow: true }} frustumCulled={false} />
      <primitive object={bld} />
      <primitive object={lamps.poles} />
      <primitive object={lamps.am} />
      <primitive object={lamps.pts} />
      <primitive object={streaks.im} />
    </group>
  );
};
