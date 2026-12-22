// @ts-nocheck
// ★ V47 HOOK (builder MAP) — METRO ATLANTA AT NIGHT (±60 km round the tower, the ground curving with the earth).
//   The lights are the REAL street network: every road of 35 metro counties from the US Census TIGER/Line 2023 files (interstates bright
//   and wide — I-75, I-85, I-20 and the I-285 perimeter loop read as rivers of light — arterials, then every local street), over the NASA
//   Black Marble glow of the same ground (it fills the few counties not drawn). The red runs out ALONG THE STREETS: a second map holds, for
//   every road pixel, its distance from the tower's kerb through the street network (Dijkstra over the TIGER graph,
//   scratchpad/meq/roads.py), so the wrong scores spread street by street, up the interstates first.
//   Above it, a thin night cloud deck (three sheets near 2.4 km) lit from below by the city — amber, then red where the red has spread.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mapTex, useMeqInvalidate } from "./meq_tex";
import { R_E, front } from "./meq_geo";

const HALF = 60000;
const patchGeo = (half, seg, yOff) => {
  const g = new THREE.PlaneGeometry(2 * half, 2 * half, seg, seg); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, yOff - (x * x + z * z) / (2 * R_E)); }
  g.computeBoundingSphere();
  return g;
};
const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 3.7); a *= 0.5; } return s; }`;
const METRO_VS = `varying vec3 vP; varying vec2 vXZ; void main(){ vP = position; vXZ = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const METRO_FS = `
uniform sampler2D tRoads, tBM, tDist, tLand; uniform float uFront, uFade, uHazeK; uniform vec3 uCam;
varying vec3 vP; varying vec2 vXZ;
${NOISE}
float dec(vec2 rg){ return (floor(rg.r * 255.0 + 0.5) * 256.0 + floor(rg.g * 255.0 + 0.5)) * 2.0; }
void main(){
  vec2 uv = (vXZ + ${HALF.toFixed(1)}) / ${(2 * HALF).toFixed(1)};
  float edge = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x) * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.86, uv.y);
  vec2 tuv = vec2(uv.x, 1.0 - uv.y);
  float rd = texture2D(tRoads, tuv).r, bm = texture2D(tBM, tuv).r;
  // network distance: 16-bit in RG, decoded per texel and interpolated by hand (bilinear on the decoded metres, no blocky edge)
  vec2 tp = tuv * 4096.0 - 0.5, i0 = floor(tp), fr = tp - i0;
  float d00 = dec(texture2D(tDist, (i0 + vec2(0.5, 0.5)) / 4096.0).rg), d10 = dec(texture2D(tDist, (i0 + vec2(1.5, 0.5)) / 4096.0).rg);
  float d01 = dec(texture2D(tDist, (i0 + vec2(0.5, 1.5)) / 4096.0).rg), d11 = dec(texture2D(tDist, (i0 + vec2(1.5, 1.5)) / 4096.0).rg);
  float dist = mix(mix(d00, d10, fr.x), mix(d01, d11, fr.x), fr.y);
  // the land (metro_land): moonlit relief, woodland canopy texture, open ground, water (the Chattahoochee, Lake Lanier, Allatoona)
  vec4 ld = texture2D(tLand, tuv);
  float hs = (ld.r - 0.5) * 2.0, water = smoothstep(0.25, 0.6, ld.g), wood = ld.b;
  float n = fbm(vXZ / 1800.0), n2 = fbm(vXZ / 260.0 + 7.0), n3 = fbm(vXZ / 70.0 + 3.0);
  vec3 open = vec3(0.016, 0.019, 0.026) * (0.75 + 0.5 * n);
  vec3 forest = vec3(0.010, 0.017, 0.016) * (0.55 + 0.6 * n2 + 0.45 * n3);
  vec3 ground = mix(open, forest, wood) * (1.0 + 1.6 * hs) + vec3(0.010, 0.016, 0.032) * max(hs, 0.0);
  vec3 wat = vec3(0.004, 0.009, 0.022) + vec3(0.05, 0.08, 0.14) * pow(max(0.0, 1.0 - abs(dot(normalize(uCam - vP), vec3(0.0, 1.0, 0.0)))), 4.0) * 0.6;
  ground = mix(ground, wat, water);
  float L = pow(rd, 1.6) * 0.8 + bm * 0.06 * (1.0 - rd);   // the street lights themselves (and the city's faint glow between them)
  float hw = smoothstep(0.82, 1.0, rd);   // the interstates (widest, brightest): whiter light
  vec3 amber = mix(vec3(1.0, 0.56, 0.22), vec3(1.0, 0.86, 0.66), hw) * L * 1.55;
  float w = max(uFront * 0.035, 60.0);
  float red = uFront > 0.0 ? smoothstep(uFront + 0.15 * w, uFront - w, dist) : 0.0;
  float band = uFront > 0.0 ? exp(-pow((dist - uFront) / (0.8 * w), 2.0)) : 0.0;
  vec3 redC = vec3(0.88, 0.11, 0.075) * pow(rd, 1.25) * (1.35 + 0.8 * hw);   // #E0281E, glowing; only the streets
  vec3 col = ground + mix(amber, redC, red) + vec3(1.0, 0.35, 0.25) * band * pow(rd, 1.2) * 1.6;
  // the air: haze with distance (thicker low down)
  float dc = length(uCam - vP);
  float hk = dc * uHazeK, hz = 1.0 - exp(-hk * hk);   // the same air as the city (meq_city haze)
  col = mix(col, vec3(0.035, 0.075, 0.15), hz);
  gl_FragColor = vec4(col, uFade * edge);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export const Metro = ({ f, fade, camV, alt, over = false, hazeK = 0 }) => {
  useMeqInvalidate();
  const geo = useMemo(() => patchGeo(HALF, 256, -0.6), []);
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: METRO_VS, fragmentShader: METRO_FS, transparent: true, depthWrite: true, fog: false,
    uniforms: { tRoads: { value: mapTex("metro_roads.jpg") }, tBM: { value: mapTex("metro_bm.jpg") }, tDist: { value: mapTex("metro_dist.png", { nearest: true }) }, tLand: { value: mapTex("metro_land.png") },
      uFront: { value: -1 }, uFade: { value: 1 }, uHazeK: { value: 0.0001 }, uCam: { value: new THREE.Vector3() } } }), []);
  const u = mat.uniforms;
  u.uFront.value = front(f); u.uFade.value = fade; u.uCam.value.set(camV[0], camV[1], camV[2]);
  mat.depthTest = !over;   // over the globe (which shares its surface) once the city is gone: drawn after it, no depth fight
  u.uHazeK.value = hazeK || 1 / (2600 + 9 * alt);
  return <mesh geometry={geo} material={mat} userData={{ noShadow: true }} frustumCulled={false} renderOrder={2} />;
};

// ── the night cloud deck ──
const CLOUD_FS = `
uniform sampler2D tBM, tDist; uniform float uFront, uFade, uSeed, uDens; uniform vec3 uCam;
varying vec3 vP; varying vec2 vXZ;
${NOISE}
void main(){
  vec2 q = vXZ / 5200.0 + vec2(uSeed, uSeed * 0.7);
  float d = fbm(q) * 0.75 + fbm(q * 3.1 + 11.0) * 0.35;
  float a = smoothstep(uDens, uDens + 0.28, d);
  vec2 uv = (vXZ + ${HALF.toFixed(1)}) / ${(2 * HALF).toFixed(1)};
  float edge = smoothstep(0.0, 0.25, uv.x) * smoothstep(1.0, 0.75, uv.x) * smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.75, uv.y);
  vec2 tuv = vec2(uv.x, 1.0 - uv.y);
  float glow = texture2D(tBM, tuv, 4.0).r;
  vec3 dd = texture2D(tDist, tuv).rgb; float dist = (floor(dd.r * 255.0 + 0.5) * 256.0 + floor(dd.g * 255.0 + 0.5)) * 2.0;
  float red = uFront > 0.0 ? smoothstep(uFront + 2000.0, uFront - 3000.0, dist) : 0.0;
  vec3 under = vec3(1.0, 0.72, 0.48) * glow * 0.18;
  vec3 top = vec3(0.16, 0.18, 0.22);
  vec3 col = top * (0.6 + 0.5 * fbm(q * 6.0)) + under * (0.5 + 0.5 * d);
  float dc = length(uCam - vP);
  float near = smoothstep(500.0, 2600.0, dc);          // the sheet the camera passes through is clear near it (no veil pop)
  gl_FragColor = vec4(col, a * edge * near * uFade * 0.36);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export const Clouds = ({ f, fade, camV }) => {
  const layers = useMemo(() => [2200, 2450, 2700].map((h, i) => {
    const g = patchGeo(HALF * 0.8, 96, h);
    const m = new THREE.ShaderMaterial({ vertexShader: METRO_VS, fragmentShader: CLOUD_FS, transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false,
      uniforms: { tBM: { value: mapTex("metro_bm.jpg") }, tDist: { value: mapTex("metro_dist.png", { nearest: true }) }, uFront: { value: -1 }, uFade: { value: 1 },
        uSeed: { value: i * 3.3 }, uDens: { value: 0.5 + i * 0.02 }, uCam: { value: new THREE.Vector3() } } });
    return { g, m };
  }), []);
  return (
    <group>
      {layers.map(({ g, m }, i) => {
        m.uniforms.uFront.value = front(f); m.uniforms.uFade.value = fade; m.uniforms.uCam.value.set(camV[0], camV[1], camV[2]);
        return <mesh key={i} geometry={g} material={m} userData={{ noShadow: true }} frustumCulled={false} renderOrder={7 + i} />;
      })}
    </group>
  );
};
