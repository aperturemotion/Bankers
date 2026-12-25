// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) builder L — THE LAUNCH'S FIRE AND SMOKE (deterministic from f; nothing carried between frames).
//   · Smoke: ≤ 360 soft billboards in ONE instanced mesh (one draw), each puff's birth, heading and growth fixed by its index; the ground
//     cloud rolls out from under the mount in every direction, a smaller part boils up round the booster's base; each puff is lit by the
//     flame (warm, falling off with distance) over the dusk's blue-grey; sorted back to front every frame (one mesh, so nothing else sorts).
//   · Flame: the 33 engines' merged exhaust column (two additive cones: a white-hot core and an orange sheath), the glow at the nozzles
//     and where the exhaust strikes the deflector plate, and the warm light it throws (a point light).
//   · Plume (peak): the long, widening plume of a stack climbing at altitude.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { rnd, clamp01, Glow } from "./kit";
import { puffTex, flameTex } from "./l46_tex";

// ── the smoke ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const N = 360;
const vtx = `
attribute vec3 iPos; attribute float iSize; attribute vec3 iCol; attribute float iAlpha; attribute float iRot;
varying vec2 vUv; varying vec3 vCol; varying float vA; varying float vFog;
uniform float fogDensity;
void main() {
  vUv = uv; vCol = iCol; vA = iAlpha;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  float c = cos(iRot), s = sin(iRot);
  vec2 p = vec2(c * position.x - s * position.y, s * position.x + c * position.y) * iSize;
  mv.xy += p;
  float d = -mv.z;
  vFog = 1.0 - exp(-fogDensity * fogDensity * d * d);
  gl_Position = projectionMatrix * mv;
}`;
const frg = `
uniform sampler2D map; uniform vec3 fogColor;
varying vec2 vUv; varying vec3 vCol; varying float vA; varying float vFog;
void main() {
  vec4 t = texture2D(map, vUv);
  vec3 col = t.rgb * vCol;
  col = mix(col, fogColor, vFog);
  gl_FragColor = vec4(col, t.a * vA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const puff = (i) => {
  const up = rnd(i * 13 + 5) < 0.24;
  return {
    up, th: rnd(i * 13 + 1) * Math.PI * 2, r1: rnd(i * 13 + 2), r2: rnd(i * 13 + 3), r3: rnd(i * 13 + 4),
    b: 2 + 46 * Math.pow(i / N, 1.25), rot: rnd(i * 13 + 6) * Math.PI * 2, spin: (rnd(i * 13 + 7) - 0.5) * 0.01,
  };
};
const P = Array.from({ length: N }, (_, i) => puff(i));
// a puff's state at frame t after ignition: position (local), size, alpha; null before its birth
const puffAt = (p, t) => {
  const age = t - p.b;
  if (age < 0) return null;
  let x, y, z, size;
  if (!p.up) {
    const reach = 38 + 62 * p.r1;
    const d = 6 + reach * (1 - Math.exp(-age / (9 + 8 * p.r2)));
    y = 2 + d * (0.16 + 0.26 * p.r3) + age * 0.08;
    x = Math.sin(p.th) * d; z = Math.cos(p.th) * d;
    size = 7 + 0.55 * d + 0.08 * age;
  } else {
    const d = 6 + 9 * p.r1 * (1 - Math.exp(-age / 24));
    y = 8 + age * (0.28 + 0.35 * p.r2);
    x = Math.sin(p.th) * d; z = Math.cos(p.th) * d;
    size = 9 + 0.3 * age + 5 * p.r3;
  }
  const alpha = 0.78 * clamp01(age / 6) * (1 - 0.35 * clamp01((age - 30) / 60));
  return { x, y, z, size, alpha };
};
const smokeGeo = () => {
  const g = new THREE.InstancedBufferGeometry();
  const base = new THREE.PlaneGeometry(1, 1);
  g.index = base.index; g.attributes.position = base.attributes.position; g.attributes.uv = base.attributes.uv;
  g.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3));
  g.setAttribute("iSize", new THREE.InstancedBufferAttribute(new Float32Array(N), 1));
  g.setAttribute("iCol", new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3));
  g.setAttribute("iAlpha", new THREE.InstancedBufferAttribute(new Float32Array(N), 1));
  g.setAttribute("iRot", new THREE.InstancedBufferAttribute(new Float32Array(N), 1));
  g.instanceCount = 0;
  return g;
};
// f: the frame; ign: ignition frame; flame(f) 0..1; origin: the station origin (to bring the camera into local coords); fogDensity
export const Smoke = ({ f, ign, flame, origin, fogDensity }) => {
  const { camera, scene } = useThree();
  const { geo, mat } = useMemo(() => {
    const geo = smokeGeo();
    const mat = new THREE.ShaderMaterial({
      vertexShader: vtx, fragmentShader: frg, transparent: true, depthWrite: false,
      uniforms: { map: { value: puffTex() }, fogColor: { value: new THREE.Color("#0C3060") }, fogDensity: { value: 0.002 } },
    });
    return { geo, mat };
  }, []);
  const t = f - ign;
  const cam = [camera.position.x - origin[0], camera.position.y - origin[1], camera.position.z - origin[2]];
  const live = [];
  if (t >= 0) for (let i = 0; i < N; i++) { const s = puffAt(P[i], t); if (s) live.push([i, s, (s.x - cam[0]) ** 2 + (s.y - cam[1]) ** 2 + (s.z - cam[2]) ** 2]); }
  live.sort((a, b) => b[2] - a[2]);   // far → near
  const A = geo.attributes, fl = flame;
  live.forEach(([i, s], k) => {
    const p = P[i];
    A.iPos.setXYZ(k, s.x, s.y, s.z); A.iSize.setX(k, s.size); A.iAlpha.setX(k, s.alpha); A.iRot.setX(k, p.rot + p.spin * (t - p.b));
    // light: the flame at the deflector (0, 2, 0) — warm, falling off with distance; the dusk sky — cool, more on the higher puffs
    const dd = Math.hypot(s.x, s.y - 4, s.z), L = fl * Math.exp(-dd / 32) * 2.4;
    const sky = 0.3 + 0.18 * clamp01(s.y / 40) + 0.06 * p.r3;
    A.iCol.setXYZ(k, Math.min(1.6, sky * 0.9 + L * 1.0), Math.min(1.4, sky * 1.0 + L * 0.55), Math.min(1.3, sky * 1.18 + L * 0.22));
  });
  for (const k of ["iPos", "iSize", "iAlpha", "iRot", "iCol"]) A[k].needsUpdate = true;
  geo.instanceCount = live.length;
  mat.uniforms.fogDensity.value = fogDensity;
  if (scene.fog) mat.uniforms.fogColor.value.copy(scene.fog.color);
  return <mesh geometry={geo} material={mat} frustumCulled={false} renderOrder={10} userData={{ noShadow: true }} />;
};

// ── the flame column under the booster (launch) ──────────────────────────────────────────────────────────────────────────
// an additive exhaust surface whose edges melt away (the brightness falls with the grazing angle, so a cone reads as a soft volume)
const fvs = `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const ffs = `uniform sampler2D map; uniform vec3 color; uniform float opacity; uniform float edge;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() { vec4 t = texture2D(map, vUv); float soft = pow(abs(dot(normalize(vN), normalize(vV))), edge);
  gl_FragColor = vec4(t.rgb * color * t.a * opacity * soft, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const addMat = (tex, color, k, edge = 1.6) => new THREE.ShaderMaterial({ vertexShader: fvs, fragmentShader: ffs, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { map: { value: tex }, color: { value: new THREE.Color(color).multiplyScalar(k) }, opacity: { value: 1 }, edge: { value: edge } } });
const cone = (rTop, rBot) => { const g = new THREE.CylinderGeometry(rTop, rBot, 1, 64, 1, true); g.translate(0, -0.5, 0); return g; };
// y: the booster's base height; s: strength 0..1; ground: true while the exhaust still strikes the plate
export const Flame = ({ y, s, f }) => {
  const M = useMemo(() => ({ core: addMat(flameTex("core"), "#FFFFFF", 1.6, 1.2), sheath: addMat(flameTex("sheath"), "#FFFFFF", 1.1, 2.2) }), []);
  const G = useMemo(() => ({ core: cone(1, 0.7), sheath: cone(1, 1.9) }), []);
  if (s <= 0.001) return null;
  const top = y - 1.6;                 // the nozzle exits
  const len = Math.max(4, Math.min(top - 0.3, 80));
  const flick = 1 + 0.04 * Math.sin(f * 2.1) + 0.03 * Math.sin(f * 3.7 + 1);
  M.core.uniforms.opacity.value = s; M.sheath.uniforms.opacity.value = 0.9 * s;
  const coreLen = Math.min(len, 24) * flick;
  return (
    <group>
      <mesh geometry={G.core} material={M.core} position={[0, top, 0]} scale={[3.9, coreLen, 3.9]} renderOrder={11} userData={{ noShadow: true }} />
      <mesh geometry={G.sheath} material={M.sheath} position={[0, top + 0.2, 0]} scale={[4.6, len * 1.02, 4.6]} renderOrder={12} userData={{ noShadow: true }} />
      <Glow position={[0, top - 3, 0]} size={34 * s} color="#FFD7A0" opacity={0.95 * s} />
      {top < 50 && <Glow position={[0, 4, 0]} size={70 * s * (1 - clamp01((top - 20) / 30) * 0.6)} color="#FFA868" opacity={0.85 * s} />}
      <pointLight position={[0, Math.max(3, top - 6), 0]} intensity={320 * s} distance={240} decay={1.1} color="#FFB679" />
    </group>
  );
};

// ── the plume at altitude (peak): wider, longer, softer ─────────────────────────────────────────────────────────────────────
export const Plume = ({ y, f }) => {
  const M = useMemo(() => ({ core: addMat(flameTex("core"), "#FFFFFF", 1.7, 1.1), sheath: addMat(flameTex("sheath"), "#FFFFFF", 1.0, 2.0), trail: addMat(flameTex("sheath"), "#A9BCDD", 0.35, 2.4) }), []);
  const G = useMemo(() => ({ core: cone(1, 0.62), flare: cone(1, 3.2), trail: cone(1, 2.2) }), []);
  const top = y - 1.6, fl = 1 + 0.03 * Math.sin(f * 2.3) + 0.025 * Math.sin(f * 3.1 + 2);
  return (
    <group>
      <mesh geometry={G.core} material={M.core} position={[0, top, 0]} scale={[4.0 * fl, 26 * fl, 4.0 * fl]} renderOrder={11} userData={{ noShadow: true }} />
      <mesh geometry={G.flare} material={M.sheath} position={[0, top + 0.3, 0]} scale={[4.8, 70, 4.8]} renderOrder={12} userData={{ noShadow: true }} />
      <mesh geometry={G.trail} material={M.trail} position={[0, top - 40, 0]} scale={[12, 150, 12]} renderOrder={13} userData={{ noShadow: true }} />
      <Glow position={[0, top - 4, 0]} size={40} color="#FFD9A8" opacity={0.95} />
      <Glow position={[0, top - 18, 0]} size={64} color="#FF9E62" opacity={0.4} />
      <pointLight position={[0, top - 8, 0]} intensity={160} distance={260} decay={1.1} color="#FFB679" />
    </group>
  );
};

// ── the cloud tops over the deck (peak): ≤ 140 static soft billboards, lit by the dusk (a warm cast toward the −z horizon) ─────────
const NC = 140;
const CT = Array.from({ length: NC }, (_, i) => {
  const x = -520 + rnd(i * 17 + 1) * 900, z = -560 + rnd(i * 17 + 2) * 900;
  return { x, z, y: 6 + rnd(i * 17 + 3) * 16, size: 50 + rnd(i * 17 + 4) * 70, rot: rnd(i * 17 + 5) * 6.28, r: rnd(i * 17 + 6) };
});
export const CloudTops = ({ deck, origin, fogDensity }) => {
  const { camera, scene } = useThree();
  const { geo, mat } = useMemo(() => {
    const geo = smokeGeo();
    const mat = new THREE.ShaderMaterial({ vertexShader: vtx, fragmentShader: frg, transparent: true, depthWrite: false,
      uniforms: { map: { value: puffTex() }, fogColor: { value: new THREE.Color("#0C3060") }, fogDensity: { value: 0.001 } } });
    return { geo, mat };
  }, []);
  const cam = [camera.position.x - origin[0], camera.position.y - origin[1], camera.position.z - origin[2]];
  const live = CT.map((c, i) => [i, (c.x - cam[0]) ** 2 + (deck + c.y - cam[1]) ** 2 + (c.z - cam[2]) ** 2]).sort((a, b) => b[1] - a[1]);
  const A = geo.attributes;
  live.forEach(([i], k) => {
    const c = CT[i], warm = Math.max(0, -c.z / 560) * 0.25;
    A.iPos.setXYZ(k, c.x, deck + c.y, c.z); A.iSize.setX(k, c.size); A.iAlpha.setX(k, 0.75 + 0.25 * c.r); A.iRot.setX(k, c.rot);
    A.iCol.setXYZ(k, 0.9 + warm * 1.1, 0.94 + warm * 0.55, 1.05 + warm * 0.1);
  });
  for (const k of ["iPos", "iSize", "iAlpha", "iRot", "iCol"]) A[k].needsUpdate = true;
  geo.instanceCount = NC;
  mat.uniforms.fogDensity.value = fogDensity;
  if (scene.fog) mat.uniforms.fogColor.value.copy(scene.fog.color);
  return <mesh geometry={geo} material={mat} frustumCulled={false} renderOrder={9} userData={{ noShadow: true }} />;
};
