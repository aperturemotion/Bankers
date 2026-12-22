// @ts-nocheck
// ★ V47 HOOK (builder MAP) — THE EARTH AT NIGHT (continental scale), in the virtual tangent frame of meq_geo (metres, x east, y up, z south).
//   • the globe: a lat/lon mesh of the real sphere; NASA Black Marble (VIIRS 2016, GIBS) city lights — Atlanta's region at 430 m, the
//     continent at 1 km, the world at 10 km — over moonlit land shaded from real elevation (AWS Terrarium, relief exaggerated), water from
//     the same elevation + Natural Earth lakes, a moon glint on the sea, the limb hazing into the atmosphere.
//   • THE RED: every light within the front's great-circle reach of Atlanta turns red, a bright flash where the front passes; cities the
//     data arcs reach flip early around their landing point.
//   • the atmosphere: a thin blue shell glowing at the limb.  • the data arcs (great-circle arcs, screen-constant width) and their bursts.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { mapTex, useMeqInvalidate } from "./meq_tex";
import { R_E, BASIS, ecef, toLocal, CITIES, ATL, front, ss } from "./meq_geo";

const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
// local frame basis as a mat3 that maps an ECEF vector to local [x east, y up, z south]
const TO_LOCAL = new THREE.Matrix3().set(
  BASIS.E0[0], BASIS.E0[1], BASIS.E0[2],
  BASIS.U0[0], BASIS.U0[1], BASIS.U0[2],
  -BASIS.N0[0], -BASIS.N0[1], -BASIS.N0[2]);
export const MOON = new THREE.Vector3(-0.62, 0.42, 0.18).normalize();   // a low moon from the west-southwest (local frame), for relief

// ── the globe mesh: lat −50…88, lon −175…5, 0.4° (the hemisphere the camera can see) ──
const globeGeo = () => {
  const LON0 = -175, LON1 = 5, LAT0 = -50, LAT1 = 88, ST = 0.4;
  const nx = Math.round((LON1 - LON0) / ST), ny = Math.round((LAT1 - LAT0) / ST);
  const pos = new Float32Array((nx + 1) * (ny + 1) * 3), ll = new Float32Array((nx + 1) * (ny + 1) * 2), en = new Float32Array((nx + 1) * (ny + 1) * 3);
  let i = 0;
  for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) {
    const lat = LAT0 + y * ST, lon = LON0 + x * ST, p = toLocal(lat, lon, 0), e = ecef(lat, lon);
    pos.set(p, i * 3); ll.set([lon, lat], i * 2); en.set(e, i * 3); i++;
  }
  const idx = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = y * (nx + 1) + x, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("aLL", new THREE.BufferAttribute(ll, 2)); g.setAttribute("aE", new THREE.BufferAttribute(en, 3));
  g.setIndex(idx); g.computeBoundingSphere();
  return g;
};
const NC = CITIES.length;
const EARTH_VS = `
attribute vec2 aLL; attribute vec3 aE;
varying vec2 vLL; varying vec3 vE; varying vec3 vP;
void main(){ vLL = aLL; vE = aE; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const EARTH_FS = `
uniform sampler2D tUL, tULand, tGL, tGLand, tRL, tUS, tRoads;
uniform vec3 uAtl; uniform vec3 uCity[${NC}]; uniform float uCityR[${NC}]; uniform float uCityF[${NC}];
uniform float uHole; uniform float uFront, uFade, uLightGain, uRelief; uniform vec3 uCam, uMoon; uniform mat3 uToLocal;
varying vec2 vLL; varying vec3 vE; varying vec3 vP;
const float RE = ${R_E.toFixed(1)};
float gd(vec3 a, vec3 b){ return 2.0 * asin(min(1.0, length(a - b) * 0.5)) * RE; }
// bbox weight: 1 deep inside, 0 outside, soft over m degrees
float inBox(vec2 ll, vec4 b, float m){ return smoothstep(0.0, m, ll.x - b.x) * smoothstep(0.0, m, b.y - ll.x) * smoothstep(0.0, m, ll.y - b.z) * smoothstep(0.0, m, b.w - ll.y); }
void main(){
  vec3 e = normalize(vE);
  vec2 ll = vLL;
  // ── texture coordinates ──
  // (the textures load with flipY: v = 0 is the image's bottom row, i.e. the bbox's south edge)
  vec2 uvU = vec2((ll.x + 135.0) / 80.0, (ll.y - 18.0) / 38.0);
  vec2 uvG = vec2((ll.x + 180.0) / 360.0, (ll.y + 90.0) / 180.0);
  vec2 uvR = vec2((ll.x + 88.4) / 8.0, (ll.y - 29.75) / 8.0);
  float wU = inBox(ll, vec4(-135.0, -55.0, 18.0, 56.0), 1.5), wR = inBox(ll, vec4(-88.4, -80.4, 29.75, 37.75), 0.6);
  float L = mix(texture2D(tGL, uvG).r, texture2D(tUL, uvU).r, wU);
  L = mix(L, texture2D(tRL, uvR).r, wR);
  vec3 land = mix(texture2D(tGLand, uvG).rgb, texture2D(tULand, uvU).rgb, wU);
  // relief: the elevation's slope east / north (one US-map texel ≈ 1.1 km)
  vec2 du = vec2(1.0 / 4096.0, 0.0), dv = vec2(0.0, 1.0 / 1946.0);
  float hx = (texture2D(tULand, uvU + du).r - texture2D(tULand, uvU - du).r);
  float hy = (texture2D(tULand, uvU + dv).r - texture2D(tULand, uvU - dv).r);
  vec3 N = normalize(vP - vec3(0.0, -RE, 0.0));
  vec3 eastE = vec3(-sin(radians(ll.x)), cos(radians(ll.x)), 0.0);
  vec3 northE = vec3(-sin(radians(ll.y)) * cos(radians(ll.x)), -sin(radians(ll.y)) * sin(radians(ll.x)), cos(radians(ll.y)));
  vec3 Nr = normalize(N - uToLocal * (eastE * hx + northE * hy) * uRelief * wU);
  vec3 V = normalize(uCam - vP);
  float water = smoothstep(0.35, 0.65, land.b);
  float ndl = max(dot(Nr, uMoon), 0.0);
  // moonlit land in the Bankers navy (the night composite's own land shade, the real relief)
  vec3 landC = vec3(0.020, 0.036, 0.078) * (0.55 + 1.5 * clamp(land.g, 0.0, 0.55)) * (0.30 + 1.35 * ndl) * (0.85 + 0.5 * land.r);
  vec3 seaC = vec3(0.0045, 0.011, 0.028);
  float mu = max(dot(N, V), 0.0);
  float glint = pow(max(dot(reflect(-V, N), uMoon), 0.0), 18.0) * 0.10 + pow(1.0 - mu, 4.0) * 0.05;
  seaC += vec3(0.30, 0.45, 0.75) * glint;
  vec3 col = mix(landC, seaC, water);
  // ── the lights and THE RED ──
  float dA = gd(e, uAtl);
  float w = max(uFront * 0.05, 14000.0);
  float red = uFront > 0.0 ? smoothstep(uFront + 0.2 * w, uFront - w, dA) : 0.0;
  float band = uFront > 0.0 ? exp(-pow((dA - uFront) / (0.9 * w), 2.0)) : 0.0;
  float usM = texture2D(tUS, uvU).r * wU;   // the United States only: Canada and Mexico keep their own warm lights
  float cflash = 0.0;
  for (int i = 0; i < ${NC}; i++) {
    float di = gd(e, uCity[i]);
    float r = uCityR[i];
    if (r > 0.0) { red = max(red, smoothstep(r, r * 0.55, di)); cflash = max(cflash, uCityF[i] * exp(-di / 60000.0)); }
  }
  red *= usM; band *= usM; cflash *= usM;
  // ★ rev 3: a city at night from orbit is a WEB of lit streets, never a soft glow. (1) Within 60 km of the tower the light IS the metro
  //   map's own road raster (TIGER streets, mip-mapped): the same streets the metro layer drew, so the handover is seamless and real.
  //   (2) Elsewhere the satellite light map is broken into a street web (two octaves of Voronoi cell edges, 1.6 / 5 km), mean-preserving and
  //   band-limited: once a cell edge is under ~3 px the web blends to its average, so the continental views are unchanged, nothing twinkles.
  vec2 qkm = vec2(ll.x * cos(radians(ll.y)), ll.y) * 111.2;
  float webM = 1.0;
  for (int o = 0; o < 2; o++) {
    float cs = o == 0 ? 1.6 : 5.0; vec2 c = qkm / cs; vec2 ci = floor(c), cf = fract(c);
    float d1 = 8.0, d2 = 8.0;
    for (int j = 0; j < 9; j++) {
      vec2 oc = vec2(float(j - (j / 3) * 3 - 1), float(j / 3 - 1)); vec2 cc = ci + oc;
      vec2 r = oc + vec2(fract(sin(dot(cc, vec2(127.1, 311.7))) * 43758.5), fract(sin(dot(cc, vec2(269.5, 183.3))) * 43758.5)) * 0.8 + 0.1 - cf;
      float d = dot(r, r); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
    float e = sqrt(d2) - sqrt(d1); float fwc = length(fwidth(c));
    float wl = o == 0 ? 0.05 : 0.035;
    float line = exp(-pow(e / (wl + 0.5 * fwc), 2.0)) * min(1.0, wl / max(fwc * 0.5, 1e-4));
    float m = (line * 0.6 + 0.4) / (0.13 * 0.6 + 0.4);
    webM *= mix(m, 1.0, smoothstep(0.25, 0.55, fwc));
  }
  vec2 uvM = (vP.xz + 60000.0) / 120000.0;
  float wM = smoothstep(0.0, 0.08, uvM.x) * smoothstep(1.0, 0.92, uvM.x) * smoothstep(0.0, 0.08, uvM.y) * smoothstep(1.0, 0.92, uvM.y);
  float rdE = wM > 0.0 ? texture2D(tRoads, vec2(uvM.x, 1.0 - uvM.y)).r : 0.0;   // metro_roads_far: 4×4 MAX-pooled, so the streets stay lines when minified
  float Lweb = L * mix(1.0, webM, smoothstep(0.03, 0.15, L));
  L = mix(Lweb, clamp(pow(rdE, 1.6) * 1.2 + L * 0.06, 0.0, 1.0), wM);
  float Lc = pow(L, 1.15) * uLightGain;
  vec3 amber = vec3(1.0, 0.64, 0.30) * Lc * 2.3 + vec3(1.0, 0.93, 0.80) * smoothstep(0.75, 1.0, L) * 1.4 * uLightGain;
  vec3 redC = vec3(1.0, 0.06, 0.035) * Lc * 2.6 + vec3(1.0, 0.30, 0.22) * smoothstep(0.85, 1.0, L) * 0.5 * uLightGain;
  vec3 lights = mix(amber, redC, red);
  lights *= 1.0 + 2.6 * band + 2.0 * cflash;
  lights += vec3(1.0, 0.5, 0.42) * band * Lc * 2.0;
  // under the metro map (which draws Atlanta's own streets), the coarse satellite glow steps aside
  lights *= 1.0 - uHole * (1.0 - smoothstep(40000.0, 58000.0, length(vP.xz)));
  col += lights * (1.0 - 0.85 * water);
  // the front itself, faintly on the ground (the wave reads even over the dark country), and a red airglow over red cities
  col += vec3(0.55, 0.05, 0.03) * band * 0.06 * (1.0 - 0.6 * water);
  col += vec3(0.6, 0.035, 0.02) * red * smoothstep(0.004, 0.25, L) * 0.10 * (1.0 - water) * smoothstep(0.35, 0.8, uLightGain);   // only from far out: low down it washed the streets pink
  // atmosphere haze toward the limb
  col = mix(col, vec3(0.10, 0.22, 0.48), pow(1.0 - mu, 5.0) * 0.75);
  gl_FragColor = vec4(col, uFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const ATMO_VS = `varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normalize(position - vec3(0.0, ${(-R_E).toFixed(1)}, 0.0)); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const ATMO_FS = `uniform vec3 uCam; uniform float uFade, uTl; varying vec3 vP; varying vec3 vN;
void main(){ vec3 V = normalize(uCam - vP); float t = -dot(vN, V); float k = clamp(t / uTl, 0.0, 1.0);
  float g = pow(k, 2.6) * (1.0 - 0.35 * pow(k, 12.0));
  gl_FragColor = vec4(vec3(0.22, 0.48, 1.0) * g * 1.25 * uFade, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const ATMO_H = 110000;

// the flip radius around a city whose arc has landed (grows fast, then holds until the front passes)
export const cityFlip = (c, f) => (f < c.land ? 0 : 6000 + 70000 * ss(0, 1, (f - c.land) / 10));
export const cityFlash = (c, f) => (f < c.land ? 0 : Math.exp(-(f - c.land) / 5));

export const Earth = ({ f, fade, camV, hole = 0 }) => {
  useMeqInvalidate();
  const geo = useMemo(globeGeo, []);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: EARTH_VS, fragmentShader: EARTH_FS, transparent: true, depthWrite: true, fog: false,
    uniforms: {
      tUL: { value: mapTex("us_lights.jpg") }, tULand: { value: mapTex("us_land.png") }, tGL: { value: mapTex("glob_lights.jpg") },
      tGLand: { value: mapTex("glob_land.png") }, tRL: { value: mapTex("reg_lights.jpg") }, tRoads: { value: mapTex("metro_roads_far.jpg") }, tUS: { value: mapTex("us_mask.png") },
      uAtl: { value: v3(ecef(ATL[0], ATL[1])) }, uCity: { value: CITIES.map((c) => v3(ecef(c.ll[0], c.ll[1]))) },
      uCityR: { value: new Array(NC).fill(0) }, uCityF: { value: new Array(NC).fill(0) },
      uFront: { value: -1 }, uFade: { value: 1 }, uLightGain: { value: 1 }, uHole: { value: 0 }, uRelief: { value: 22 }, uCam: { value: new THREE.Vector3() },
      uMoon: { value: MOON }, uToLocal: { value: TO_LOCAL },
    },
  }), []);
  const atmoGeo = useMemo(() => { const g = new THREE.SphereGeometry(R_E + ATMO_H, 256, 128); g.translate(0, -R_E, 0); return g; }, []);
  const atmo = useMemo(() => new THREE.ShaderMaterial({ vertexShader: ATMO_VS, fragmentShader: ATMO_FS, side: THREE.BackSide, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, fog: false, uniforms: { uCam: { value: new THREE.Vector3() }, uFade: { value: 1 }, uTl: { value: Math.sqrt(1 - Math.pow(R_E / (R_E + ATMO_H), 2)) } } }), []);
  const u = mat.uniforms;
  const altE = Math.hypot(camV[0], camV[1] + R_E, camV[2]) - R_E;
  u.uLightGain.value = 0.26 + 0.74 * Math.pow(Math.min(1, Math.max(0, (altE - 150000) / 3500000)), 0.8); u.uHole.value = hole;
  u.uRelief.value = 9 + 13 * Math.min(1, Math.max(0, (altE - 400000) / 2600000));
  u.uFront.value = front(f); u.uFade.value = fade; u.uCam.value.set(camV[0], camV[1], camV[2]);
  u.uCityR.value = CITIES.map((c) => cityFlip(c, f)); u.uCityF.value = CITIES.map((c) => cityFlash(c, f));
  atmo.uniforms.uCam.value.set(camV[0], camV[1], camV[2]); atmo.uniforms.uFade.value = fade;
  return (
    <group>
      <mesh geometry={geo} material={mat} userData={{ noShadow: true }} frustumCulled={false} renderOrder={1} />
      <mesh geometry={atmoGeo} material={atmo} userData={{ noShadow: true }} frustumCulled={false} renderOrder={3} />
    </group>
  );
};

// ── THE DATA ARCS: Atlanta → each city on a great circle, lifted (height ∝ distance), drawn as a screen-constant ribbon (the vertex shader
//    widens each point by its distance to the camera), a white-hot head running out from Atlanta, a red trail, then a steady red line ──
const ARC_N = 120;
const arcCurve = (c) => {
  const a = ecef(ATL[0], ATL[1]), b = ecef(c.ll[0], c.ll[1]);
  const om = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), H = Math.min(0.2 * c.d, 520000);
  const pts = [];
  for (let i = 0; i <= ARC_N; i++) {
    const t = i / ARC_N, s0 = Math.sin((1 - t) * om) / Math.sin(om), s1 = Math.sin(t * om) / Math.sin(om);
    const p = [a[0] * s0 + b[0] * s1, a[1] * s0 + b[1] * s1, a[2] * s0 + b[2] * s1];
    const lat = Math.asin(p[2]) * 180 / Math.PI, lon = Math.atan2(p[1], p[0]) * 180 / Math.PI;
    pts.push(toLocal(lat, lon, H * Math.sin(Math.PI * t) + 2000));
  }
  return pts;
};
const ARC_VS = `
attribute vec3 aDir; attribute float aT; attribute float aSide; uniform float uPx, uPixAng;
varying float vT; varying float vSide;
void main(){
  vT = aT; vSide = aSide;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // widen across the screen: the side vector is the arc's tangent × the view direction, in view space
  vec3 tv = normalize((modelViewMatrix * vec4(aDir, 0.0)).xyz);
  vec3 sideV = normalize(cross(tv, normalize(mv.xyz)));
  mv.xyz += sideV * aSide * uPx * uPixAng * length(mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const ARC_FS = `
uniform float uHead, uLand, uF, uA; uniform vec3 uCore;
varying float vT; varying float vSide;
void main(){
  if (vT > uHead) discard;
  float across = 1.0 - abs(vSide);
  float core = smoothstep(0.35, 1.0, across), soft = pow(across, 2.2);
  float trail = exp(-(uHead - vT) * 9.0);
  float flow = 0.55 + 0.45 * sin(vT * 70.0 - uF * 0.9);
  float body = mix(0.28 + 0.9 * trail, 0.32 + 0.22 * flow, uLand);
  vec3 c = mix(vec3(1.0, 0.16, 0.10), vec3(1.0, 0.86, 0.78), trail * (1.0 - uLand) * core);
  float a = (core * 1.0 + soft * 0.45) * body * uA;
  gl_FragColor = vec4(c * a * 1.6, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const arcGeo = (pts) => {
  const n = pts.length, pos = [], dir = [], t = [], side = [], idx = [];
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[Math.min(n - 1, i + 1)], o = pts[Math.max(0, i - 1)];
    const d = [q[0] - o[0], q[1] - o[1], q[2] - o[2]], l = Math.hypot(d[0], d[1], d[2]) || 1;
    for (const s of [-1, 1]) { pos.push(p[0], p[1], p[2]); dir.push(d[0] / l, d[1] / l, d[2] / l); t.push(i / (n - 1)); side.push(s); }
    if (i < n - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aDir", new THREE.Float32BufferAttribute(dir, 3));
  g.setAttribute("aT", new THREE.Float32BufferAttribute(t, 1)); g.setAttribute("aSide", new THREE.Float32BufferAttribute(side, 1));
  g.setIndex(idx); g.computeBoundingSphere();
  return g;
};
export const Arcs = ({ f, fovDeg, fade = 1 }) => {
  const arcs = useMemo(() => CITIES.map((c) => {
    const g = arcGeo(arcCurve(c));
    const mk = (px, a) => new THREE.ShaderMaterial({ vertexShader: ARC_VS, fragmentShader: ARC_FS, transparent: true, side: THREE.DoubleSide, depthWrite: false, depthTest: true,
      blending: THREE.AdditiveBlending, fog: false, uniforms: { uHead: { value: 0 }, uLand: { value: 0 }, uF: { value: 0 }, uA: { value: a }, uPx: { value: px }, uPixAng: { value: 0.001 }, uCore: { value: new THREE.Vector3() } } });
    return { c, g, core: mk(2.4, 1), glow: mk(9, 0.22) };
  }), []);
  const pixAng = (2 * Math.tan((fovDeg * Math.PI / 180) / 2)) / 1920;
  return (
    <group>
      {arcs.map(({ c, g, core, glow }, i) => {
        if (f < c.t) return null;
        const head = Math.min(1, Math.pow(Math.max(0, (f - c.t) / c.dur), 0.85)), land = ss(c.land, c.land + 6, f);
        for (const m of [core, glow]) { m.uniforms.uHead.value = head; m.uniforms.uLand.value = land; m.uniforms.uF.value = f; m.uniforms.uPixAng.value = pixAng; }
        core.uniforms.uA.value = fade; glow.uniforms.uA.value = 0.22 * fade;
        return (<group key={i}><mesh geometry={g} material={glow} frustumCulled={false} renderOrder={4} userData={{ noShadow: true }} /><mesh geometry={g} material={core} frustumCulled={false} renderOrder={5} userData={{ noShadow: true }} /></group>);
      })}
    </group>
  );
};

// ── THE BURSTS: where an arc lands, a ring of light runs out over the ground and a flash blooms, then a steady red point ──
const BURST_VS = `attribute float aI; uniform float uPx[${NC}]; uniform float uRes; varying float vI; void main(){ vI = aI; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx[int(aI)] * uRes; }`;
const BURST_FS = `uniform float uK[${NC}]; uniform float uRing[${NC}]; varying float vI;
void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q); if (r > 1.0) discard; int i = int(vI);
  float k = uK[i], rg = uRing[i];
  float core = exp(-r * r * 18.0) * (0.6 + 2.2 * k), halo = exp(-r * r * 4.0) * 0.35 * (0.3 + k);
  float ring = rg > 0.0 ? exp(-pow((r - rg) / 0.06, 2.0)) * (1.0 - rg) * 1.4 : 0.0;
  vec3 c = vec3(1.0, 0.16, 0.10) * (halo + ring) + mix(vec3(1.0, 0.25, 0.18), vec3(1.0, 0.92, 0.86), k) * core;
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export const Bursts = ({ f, fade = 1 }) => {
  const { gl } = useThree();
  const m = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(CITIES.flatMap((c) => toLocal(c.ll[0], c.ll[1], 3000)), 3));
    g.setAttribute("aI", new THREE.Float32BufferAttribute(CITIES.map((_, i) => i), 1));
    const mat = new THREE.ShaderMaterial({ vertexShader: BURST_VS, fragmentShader: BURST_FS, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { uRes: { value: 1 }, uPx: { value: new Array(NC).fill(0) }, uK: { value: new Array(NC).fill(0) }, uRing: { value: new Array(NC).fill(0) } } });
    const p = new THREE.Points(g, mat); p.frustumCulled = false; p.renderOrder = 6; p.userData.noShadow = true;
    return p;
  }, []);
  const u = m.material.uniforms;
  u.uRes.value = gl.getDrawingBufferSize(new THREE.Vector2()).y / 1920;
  u.uPx.value = CITIES.map((c) => (f < c.land ? 0 : (34 + 60 * ss(0, 1, (f - c.land) / 12)) * fade));
  u.uK.value = CITIES.map((c) => (f < c.land ? 0 : Math.exp(-(f - c.land) / 4.5)));
  u.uRing.value = CITIES.map((c) => (f < c.land || f > c.land + 16 ? 0 : Math.pow((f - c.land) / 16, 0.7) * 0.95));
  return <primitive object={m} />;
};
