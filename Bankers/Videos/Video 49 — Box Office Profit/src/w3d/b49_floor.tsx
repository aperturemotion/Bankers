// @ts-nocheck
// ★ V49 builder B — the wet street: stone setts under a film of water. Every lit sign, lantern row and shop front is mirrored in the ground analytically
//   (the reflected ray meets the sign's plane; rough stone smears it into the long vertical streaks of a wet night street, a puddle keeps it sharp),
//   drops open rings on it, people stand in it as dark shapes. No second render of the scene. Also: the falling rain.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { T } from "./c48_kit";
import { O, HW } from "./b49_lay";

const NS = 34, NW = 14, NP = 18;
/** signs: [x, y, z, w, h, [r,g,b]] facing the lens; walls: [side, y, z, h, len, [r,g,b]] on the house fronts; feet: [x, z] */
export const Wet = ({ f, signs, walls, feet, size = [9, 34], at = [0, 0, -13.2] }) => {
  const { m, U } = useMemo(() => {
    const base = T("granite_tile", 1.35), a2 = T("rectangular_paving", 1.9), v4 = (n) => Array.from({ length: n }, () => new THREE.Vector4()), v3 = (n) => Array.from({ length: n }, () => new THREE.Vector3());
    const U = { uF: { value: 0 }, uO: { value: new THREE.Vector3(...O) }, sA: { value: v4(NS) }, sC: { value: v4(NS) }, wA: { value: v4(NW) }, wC: { value: v4(NW) }, pA: { value: v3(NP) }, nS: { value: Math.min(NS, signs.length) }, nW: { value: Math.min(NW, walls.length) }, nP: { value: Math.min(NP, feet.length) } };
    signs.slice(0, NS).forEach(([x, y, z, w, h, c], i) => { U.sA.value[i].set(x, y, w / 2, h / 2); U.sC.value[i].set(c[0], c[1], c[2], z); });
    walls.slice(0, NW).forEach(([s, y, z, h, l, c], i) => { U.wA.value[i].set(z, y, l / 2, h / 2); U.wC.value[i].set(c[0], c[1], c[2], s * HW); });
    feet.slice(0, NP).forEach(([x, z], i) => U.pA.value[i].set(x, z, 0.24));
    const m = new THREE.MeshStandardMaterial({ map: base.map, normalMap: base.normalMap, roughnessMap: base.roughnessMap, color: "#6F7284", roughness: 0.75, metalness: 0 }); m.normalScale.set(1.1, 1.1); m.userData.keep = a2;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWq;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWq = (modelMatrix * vec4(position, 1.0)).xyz;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 vWq; uniform float uF; uniform vec3 uO; uniform vec4 sA[${NS}]; uniform vec4 sC[${NS}]; uniform vec4 wA[${NW}]; uniform vec4 wC[${NW}]; uniform vec3 pA[${NP}]; uniform int nS; uniform int nW; uniform int nP;
        float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
        float vn(vec2 p){ vec2 i = floor(p), q = fract(p); q = q*q*(3.0-2.0*q); return mix(mix(h21(i), h21(i+vec2(1,0)), q.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), q.x), q.y); }
        float sb(float d, float r, float b){ return smoothstep(-b, b, d + r) - smoothstep(-b, b, d - r); }
        vec2 rings(vec2 p, float cs, float seed){ vec2 g = p / cs, id0 = floor(g), o = vec2(0.0); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 id = id0 + vec2(float(i), float(j)); float a = h21(id + seed), b = h21(id * 1.7 + seed + 9.1), T0 = 20.0 + 10.0 * a, t = fract(uF / T0 + b), cyc = floor(uF / T0 + b); vec2 c = (id + 0.2 + 0.6 * vec2(h21(id + cyc * 3.1 + seed), h21(id + cyc * 5.3 + seed + 2.0))) * cs; vec2 d = p - c; float l = length(d) + 1e-4, r = t * cs * 0.85, k = (l - r) / (cs * 0.09); o += d / l * cos(k * 2.6) * exp(-k * k) * (1.0 - t); } return o; }`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        vec3 lp = vWq - uO; float pud = smoothstep(0.50, 0.66, 0.62 * vn(lp.xz * vec2(1.25, 0.8) + 3.7) + 0.38 * vn(lp.xz * vec2(4.1, 2.9) + 11.0)); diffuseColor.rgb *= mix(0.62, 0.34, pud); roughnessFactor = mix(roughnessFactor * 0.62, 0.12, pud);`)
      .replace("#include <opaque_fragment>", `
        { vec2 nm = texture2D(normalMap, vNormalMapUv).xy * 2.0 - 1.0; float dc = distance(vWq, cameraPosition), rk = smoothstep(11.0, 5.0, dc);
          vec2 pt = vec2(nm.x, -nm.y) * mix(0.085, 0.006, pud) + (vec2(vn(lp.xz * 7.0), vn(lp.xz * 7.0 + 40.0)) - 0.5) * mix(0.05, 0.022, pud);
          if (rk > 0.0) pt += rk * mix(0.035, 0.085, pud) * (rings(lp.xz, 0.21, 1.0) + rings(lp.xz + 7.3, 0.34, 5.0));
          vec3 V = normalize(vWq - cameraPosition), N2 = normalize(vec3(pt.x, 1.0, pt.y)), R = reflect(V, N2); R.y = abs(R.y) + 0.002;
          float sy = mix(0.42, 0.085, pud), sx = mix(0.055, 0.016, pud); vec3 acc = vec3(0.0);
          float occ = 0.0, oz = 100.0; for (int i = 0; i < nP; i++) { vec3 q = pA[i]; float t = (q.y - lp.z) / min(R.z, -1e-3); if (t > 0.0) { float y = R.y * t, x = lp.x + R.x * t - q.x; float a = sb(x, q.z, 0.05 + 0.03 * t) * smoothstep(1.95 + sy * t, 1.45 - sy * t, y); if (a > occ) { occ = a; oz = q.y; } } }
          for (int i = 0; i < nS; i++) { float t = (sC[i].w - lp.z) / min(R.z, -1e-3); if (t > 0.0) { float sg = sA[i].y > 2.4 ? mix(0.16, 0.05, pud) * sA[i].y : 0.0, a = sb(lp.x + R.x * t - sA[i].x, sA[i].z, 0.025 + sx * t) * sb(R.y * t - sA[i].y + sg, sA[i].w, 0.04 + sy * t + sg); acc += sC[i].rgb * a * (sC[i].w < oz ? 1.0 - 0.9 * occ : 1.0); } }
          for (int i = 0; i < nW; i++) { float t = (wC[i].w - lp.x) / (abs(R.x) < 1e-3 ? 1e-3 : R.x); if (t > 0.0) { float z = lp.z + R.z * t, a = sb(z - wA[i].x, wA[i].z, 0.05 + sx * 2.0 * t) * sb(R.y * t - wA[i].y, wA[i].w, 0.04 + sy * t); acc += wC[i].rgb * a * (z < oz ? 1.0 - 0.9 * occ : 1.0); } }
          float tz = (-23.0 - lp.z) / min(R.z, -1e-3), tx = (sign(R.x) * ${HW.toFixed(2)} - lp.x) / (abs(R.x) < 1e-3 ? 1e-3 : R.x), tt = min(tz, tx), yy = R.y * tt; vec3 sky = mix(vec3(0.40, 0.24, 0.46), vec3(0.12, 0.09, 0.26), clamp(R.y * 1.4, 0.0, 1.0));
          acc += mix(vec3(0.035, 0.024, 0.06), sky, smoothstep(8.6 - sy * tt * 0.8, 9.6 + sy * tt * 0.8, yy)) * (1.0 - 0.85 * occ);
          acc *= 1.0 / (1.0 + 0.16 * dot(acc, vec3(0.3, 0.55, 0.15))); float cs = clamp(dot(-V, N2), 0.0, 1.0), F = 0.045 + 0.955 * pow(1.0 - cs, 4.2); outgoingLight = outgoingLight * (1.0 - 0.6 * F) + acc * F * mix(1.9, 2.5, pud); }
        #include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => "b49wet"; return { m, U };
  }, []);
  U.uF.value = f;
  return <mesh material={m} position={at} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: false }} receiveShadow><planeGeometry args={[size[0], size[1], 1, 1]} attach="geometry" onUpdate={(g) => { if (g.userData.m) return; g.userData.m = 1; const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * size[0], u.getY(i) * size[1]); u.needsUpdate = true; }} /></mesh>;
};
/** steady rain: thin streaks falling through a box in front of the lens, tinted by the neon on their side */
export const Rain = ({ f, n = 1000, box = [4.1, 5.2, 9.5], at = [0, 0, -4.2], fall = 0.27, len = 0.17, w = 0.0032, seed = 1, a = 0.5, tint = ["#FF8AD0", "#CFE0FF", "#7FEFF5"] }) => {
  const { g, m } = useMemo(() => {
    const P = new Float32Array(n * 12), S = new Float32Array(n * 16), I = []; for (let i = 0; i < n; i++) { const r = [rnd(seed + i * 1.3), rnd(seed + i * 2.7), rnd(seed + i * 5.9), rnd(seed + i * 8.3)]; [[-1, 0], [1, 0], [1, 1], [-1, 1]].forEach(([x, y], k) => { P.set([x, y, 0], (i * 4 + k) * 3); S.set(r, (i * 4 + k) * 4); }); const q = i * 4; I.push(q, q + 1, q + 2, q, q + 2, q + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("aS", new THREE.BufferAttribute(S, 4)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uF: { value: 0 }, uB: { value: new THREE.Vector3(...box) }, uP: { value: new THREE.Vector4(fall, len, w, a) }, c0: { value: new THREE.Color(tint[0]) }, c1: { value: new THREE.Color(tint[1]) }, c2: { value: new THREE.Color(tint[2]) } },
      vertexShader: `attribute vec4 aS; uniform float uF; uniform vec3 uB; uniform vec4 uP; varying float vA; varying float vX; varying vec2 vQ;
        void main(){ float sp = uP.x * (0.85 + 0.3 * aS.w); float y = uB.y * fract(aS.y - uF * sp / uB.y); vec3 c = vec3((aS.x - 0.5) * uB.x + y * 0.035, y, (aS.z - 0.5) * uB.z); vec4 mv = modelViewMatrix * vec4(c, 1.0), mt = modelViewMatrix * vec4(c + vec3(0.035 * uP.y, uP.y * (0.7 + 0.6 * aS.w), 0.0), 1.0);
          vec4 q = mix(mv, mt, position.y); float d = -q.z; q.x += position.x * max(uP.z, 0.00072 * d) * 0.5; vQ = position.xy; vX = (aS.x - 0.5) * 2.0; vA = smoothstep(0.55, 1.1, d) * smoothstep(9.0, 4.0, d) * step(0.02, y); gl_Position = projectionMatrix * q; }`,
      fragmentShader: `uniform vec4 uP; uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; varying float vA; varying float vX; varying vec2 vQ; void main(){ vec3 c = vX < 0.0 ? mix(c1, c0, -vX) : mix(c1, c2, vX); float e = (1.0 - vQ.x * vQ.x) * smoothstep(0.0, 0.25, vQ.y) * smoothstep(1.0, 0.55, vQ.y); gl_FragColor = vec4(c, uP.w * vA * e); }` });
    return { g, m };
  }, []);
  m.uniforms.uF.value = f;
  return <mesh geometry={g} material={m} position={at} renderOrder={8} frustumCulled={false} userData={{ noShadow: true }} />;
};
