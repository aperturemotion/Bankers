// @ts-nocheck
// ★ V49 builder B (V50 pass) — the wet street of b49_floor.tsx, now for people who WALK. As before every lit sign, lantern row and shop front is mirrored in the
//   ground analytically and drops open rings on it. New: `people` = the crowd of b50_crowd.ts. Every frame each walker stands in the water as its own coloured figure
//   (two legs that swing with its real feet, coat, head, umbrella), and every footfall sends a ring out over the wet stone. Nothing is kept between frames.
import React, { useMemo } from "react";
import * as THREE from "three";
import { T } from "./c48_kit";
import { O, HW } from "./b49_lay";
import { rootAt, feetAt, fallsAt, umbAt } from "./b50_walk";

const NS = 34, NW = 14, NP = 14, NR = 16, RL = 26;
/** signs: [x, y, z, w, h, [r,g,b]] facing the lens; walls: [side, y, z, h, len, [r,g,b]] on the house fronts; people: the walkers */
export const Wet = ({ f, signs, walls, people, cam = [0, 1], size = [9, 34], at = [0, 0, -13.2] }) => {
  const { m, U } = useMemo(() => {
    const base = T("granite_tile", 1.35), a2 = T("rectangular_paving", 1.9), v4 = (n) => Array.from({ length: n }, () => new THREE.Vector4()), v3 = (n) => Array.from({ length: n }, () => new THREE.Vector3());
    const U = { uF: { value: 0 }, uO: { value: new THREE.Vector3(...O) }, sA: { value: v4(NS) }, sC: { value: v4(NS) }, wA: { value: v4(NW) }, wC: { value: v4(NW) }, pA: { value: v4(NP) }, pF: { value: v4(NP) }, pC: { value: v4(NP) }, pU: { value: v4(NP) }, rA: { value: v3(NR) }, nR: { value: 0 }, nS: { value: Math.min(NS, signs.length) }, nW: { value: Math.min(NW, walls.length) }, nP: { value: 0 } };
    signs.slice(0, NS).forEach(([x, y, z, w, h, c], i) => { U.sA.value[i].set(x, y, w / 2, h / 2); U.sC.value[i].set(c[0], c[1], c[2], z); });
    walls.slice(0, NW).forEach(([s, y, z, h, l, c], i) => { U.wA.value[i].set(z, y, l / 2, h / 2); U.wC.value[i].set(c[0], c[1], c[2], s * HW); });
    const m = new THREE.MeshStandardMaterial({ map: base.map, normalMap: base.normalMap, roughnessMap: base.roughnessMap, color: "#6F7284", roughness: 0.75, metalness: 0 }); m.normalScale.set(1.1, 1.1); m.userData.keep = a2;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWq;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWq = (modelMatrix * vec4(position, 1.0)).xyz;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 vWq; uniform float uF; uniform vec3 uO; uniform vec4 sA[${NS}]; uniform vec4 sC[${NS}]; uniform vec4 wA[${NW}]; uniform vec4 wC[${NW}]; uniform vec4 pA[${NP}]; uniform vec4 pF[${NP}]; uniform vec4 pC[${NP}]; uniform vec4 pU[${NP}]; uniform vec3 rA[${NR}]; uniform int nS; uniform int nW; uniform int nP; uniform int nR;
        float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
        float vn(vec2 p){ vec2 i = floor(p), q = fract(p); q = q*q*(3.0-2.0*q); return mix(mix(h21(i), h21(i+vec2(1,0)), q.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), q.x), q.y); }
        float sb(float d, float r, float b){ return smoothstep(-b, b, d + r) - smoothstep(-b, b, d - r); }
        vec2 steps(vec2 p){ vec2 o = vec2(0.0); for (int i = 0; i < nR; i++) { vec2 d = p - rA[i].xy; float l = length(d) + 1e-4, a = rA[i].z; if (l > 0.52) continue; float r = 0.06 + 0.42 * a, k = (l - r) / 0.030, e = exp(-k * k * 0.5) + 0.55 * exp(-pow((l - r * 0.55) / 0.026, 2.0) * 0.5); o += d / l * cos(k * 1.9) * e * (1.0 - a) * (1.0 - a) * smoothstep(0.0, 0.10, a); } return o; }
        vec2 rings(vec2 p, float cs, float seed){ vec2 g = p / cs, id0 = floor(g), o = vec2(0.0); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 id = id0 + vec2(float(i), float(j)); float a = h21(id + seed), b = h21(id * 1.7 + seed + 9.1), T0 = 20.0 + 10.0 * a, t = fract(uF / T0 + b), cyc = floor(uF / T0 + b); vec2 c = (id + 0.2 + 0.6 * vec2(h21(id + cyc * 3.1 + seed), h21(id + cyc * 5.3 + seed + 2.0))) * cs; vec2 d = p - c; float l = length(d) + 1e-4, r = t * cs * 0.85, k = (l - r) / (cs * 0.09); o += d / l * cos(k * 2.6) * exp(-k * k) * (1.0 - t); } return o; }`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        vec3 lp = vWq - uO; float pud = smoothstep(0.50, 0.66, 0.62 * vn(lp.xz * vec2(1.25, 0.8) + 3.7) + 0.38 * vn(lp.xz * vec2(4.1, 2.9) + 11.0)); diffuseColor.rgb *= mix(0.62, 0.34, pud); roughnessFactor = mix(roughnessFactor * 0.62, 0.12, pud);`)
      .replace("#include <opaque_fragment>", `
        { vec2 nm = texture2D(normalMap, vNormalMapUv).xy * 2.0 - 1.0; float dc = distance(vWq, cameraPosition), rk = smoothstep(11.0, 5.0, dc);
          vec2 pt = vec2(nm.x, -nm.y) * mix(0.085, 0.006, pud) + (vec2(vn(lp.xz * 7.0), vn(lp.xz * 7.0 + 40.0)) - 0.5) * mix(0.05, 0.022, pud);
          if (rk > 0.0) pt += rk * mix(0.035, 0.085, pud) * (rings(lp.xz, 0.21, 1.0) + rings(lp.xz + 7.3, 0.34, 5.0));
          if (nR > 0) pt += mix(0.10, 0.19, pud) * steps(lp.xz);
          vec3 V = normalize(vWq - cameraPosition), N2 = normalize(vec3(pt.x, 1.0, pt.y)), R = reflect(V, N2); R.y = abs(R.y) + 0.002;
          float sy = mix(0.42, 0.085, pud), sx = mix(0.055, 0.016, pud); vec3 acc = vec3(0.0);
          // the walkers: where the mirrored ray passes a person's plane it sees legs (each hangs from the hip to its own foot), coat, head or umbrella
          float occ = 0.0, oz = 100.0; vec3 oc = vec3(0.0); for (int i = 0; i < nP; i++) { vec4 q = pA[i]; float t = (q.y - lp.z) / min(R.z, -1e-3); if (t <= 0.0) continue; float y = R.y * t, x = lp.x + R.x * t, sf = 0.018 + mix(0.045, 0.014, pud) * t, yf = 0.03 + sy * t * 0.5; if (abs(x - q.x) > 0.9 + sf) continue; float H = q.w;
            float u = clamp(y / (0.48 * H), 0.0, 1.0), lg = smoothstep(0.50 * H + yf, 0.44 * H - yf, y); vec4 ft = pF[i]; float lA = sb(x - mix(ft.x, q.x - 0.09, u), 0.052 + 0.035 * u, sf) * smoothstep(ft.y - 0.02 - yf, ft.y + 0.02 + yf, y), lB = sb(x - mix(ft.z, q.x + 0.09, u), 0.052 + 0.035 * u, sf) * smoothstep(ft.w - 0.02 - yf, ft.w + 0.02 + yf, y);
            float co = sb(x - q.x, q.z, sf) * smoothstep(pC[i].w - yf, pC[i].w + yf, y) * smoothstep(0.83 * H + yf, 0.79 * H - yf, y), hd = sb(x - q.x, 0.10, sf) * smoothstep(0.80 * H - yf, 0.83 * H + yf, y) * smoothstep(1.0 * H + yf, 0.98 * H - yf, y);
            float um = pU[i].w > 0.0 ? sb(x - pU[i].x, 0.50, sf) * smoothstep(-yf, yf, y - pU[i].y + 0.30 * abs(x - pU[i].x) / 0.5 * 0.8 + 0.02) * smoothstep(yf, -yf, y - pU[i].y - 0.02 + 0.5 * pow(abs(x - pU[i].x), 2.0)) : 0.0;
            float legs = lg * max(lA, lB), a = max(max(legs, co), max(hd, um * pU[i].w)); if (a > 0.004) { vec3 c = mix(vec3(0.010, 0.011, 0.018), pC[i].rgb, clamp(co + 0.0 * hd, 0.0, 1.0)); if (um * pU[i].w > max(co, legs)) c = pC[i].rgb * 0.0 + vec3(pU[i].z); float dc2 = a * (1.0 - occ); oc += c * dc2; if (a > occ * 0.5) oz = min(oz, q.y); occ += dc2; if (occ > 0.985) break; } }
          for (int i = 0; i < nS; i++) { float t = (sC[i].w - lp.z) / min(R.z, -1e-3); if (t > 0.0) { float sg = sA[i].y > 2.4 ? mix(0.16, 0.05, pud) * sA[i].y : 0.0, a = sb(lp.x + R.x * t - sA[i].x, sA[i].z, 0.025 + sx * t) * sb(R.y * t - sA[i].y + sg, sA[i].w, 0.04 + sy * t + sg); acc += sC[i].rgb * a * (sC[i].w < oz ? 1.0 - 0.94 * occ : 1.0); } }
          for (int i = 0; i < nW; i++) { float t = (wC[i].w - lp.x) / (abs(R.x) < 1e-3 ? 1e-3 : R.x); if (t > 0.0) { float z = lp.z + R.z * t, a = sb(z - wA[i].x, wA[i].z, 0.05 + sx * 2.0 * t) * sb(R.y * t - wA[i].y, wA[i].w, 0.04 + sy * t); acc += wC[i].rgb * a * (z < oz ? 1.0 - 0.94 * occ : 1.0); } }
          float tz = (-23.0 - lp.z) / min(R.z, -1e-3), tx = (sign(R.x) * ${HW.toFixed(2)} - lp.x) / (abs(R.x) < 1e-3 ? 1e-3 : R.x), tt = min(tz, tx), yy = R.y * tt; vec3 sky = mix(vec3(0.40, 0.24, 0.46), vec3(0.12, 0.09, 0.26), clamp(R.y * 1.4, 0.0, 1.0));
          acc += mix(vec3(0.035, 0.024, 0.06), sky, smoothstep(8.6 - sy * tt * 0.8, 9.6 + sy * tt * 0.8, yy)) * (1.0 - 0.9 * occ) + oc;
          acc *= 1.0 / (1.0 + 0.16 * dot(acc, vec3(0.3, 0.55, 0.15))); float cs = clamp(dot(-V, N2), 0.0, 1.0), F = 0.045 + 0.955 * pow(1.0 - cs, 4.2); outgoingLight = outgoingLight * (1.0 - 0.6 * F) + acc * F * mix(1.9, 2.5, pud); }
        #include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => "b50wet"; return { m, U };
  }, []);
  U.uF.value = f;
  { // the nearest people in front of the lens, near → far (the first one hit hides the rest); their newest footfalls
    const z0 = cam[1], L = people.map((p) => ({ p, r: rootAt(p, f) })).filter((e) => e.r.z < z0 - 0.2).sort((a, b) => b.r.z - a.r.z).slice(0, NP), col = new THREE.Color();
    U.nP.value = L.length; L.forEach(({ p, r }, i) => { const k = p.k || 1, F = feetAt(p, f).sort((a, b) => a[0] - b[0]), um = umbAt(p, f); U.pA.value[i].set(r.x, r.z, 0.235 * k, 1.78 * k); U.pF.value[i].set(F[0][0], F[0][1], F[1][0], F[1][1]); col.set(p.cape || p.coat); const lit = 0.30 * (0.35 + 0.65 * Math.min(1, Math.max(0, (r.z + 24) / 24))); U.pC.value[i].set(col.r * lit, col.g * lit, col.b * lit, (p.cape ? 0.46 : 0.66) * k); if (um) U.pU.value[i].set(um.apex[0], um.apex[1], p.umb === "clear" ? 0.22 : 0.05, p.umb === "clear" ? 0.38 : 0.95); else U.pU.value[i].set(0, 0, 0, 0); });
    const R = []; for (const { p } of L) for (const e of fallsAt(p, f, RL)) R.push(e); R.sort((a, b) => b[1] - a[1]); U.nR.value = Math.min(NR, R.length); R.slice(0, NR).forEach((e, i) => U.rA.value[i].set(e[0], e[1], e[2] / RL)); }
  return <mesh material={m} position={at} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: false }} receiveShadow><planeGeometry args={[size[0], size[1], 1, 1]} attach="geometry" onUpdate={(g) => { if (g.userData.m) return; g.userData.m = 1; const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * size[0], u.getY(i) * size[1]); u.needsUpdate = true; }} /></mesh>;
};
