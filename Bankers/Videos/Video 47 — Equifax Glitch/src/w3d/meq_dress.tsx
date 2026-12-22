// @ts-nocheck
// ★ V47 HOOK (builder MAP) — Midtown's street furniture and architecture details (integrator notes A1–A3), all instanced, all lit by the
//   REAL street-light pools (the baked city_light map, coloured amber → red by the surge like the lamps themselves):
//   • parked cars in the surface car parks (20 k), street trees along the sidewalks and trees in the parks (dark foliage lit from below);
//   • on the roofs: setbacks are in the building mesh; here the crowns (four-sided spires, some flood-lit gold like Atlanta's pointed
//     crowns), rooftop plant, water tanks, masts with aviation lights;
//   • the Equifax tower's dressing: a dark roof with a glass parapet and plant, the plaza's planters, the drive-in loop, the lit entrance.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { mapTex } from "./meq_tex";
import { texFile } from "./heq_pbr";
import { front } from "./meq_geo";
import BX from "./meq_bldx.json";

const LIT = `
uniform sampler2D tLight, tDist; uniform float uFront, uHazeK, uInvS; uniform vec3 uHaze;
float haze(float dv){ float k = dv * uHazeK; return 1.0 - exp(-k * k); }
float dec(vec2 rg){ return (floor(rg.r * 255.0 + 0.5) * 256.0 + floor(rg.g * 255.0 + 0.5)) * 2.0; }
float netDist(vec2 xz){ vec2 uv = (xz + 60000.0) / 120000.0; return dec(texture2D(tDist, vec2(uv.x, 1.0 - uv.y)).rg); }
float redOf(float d){ if (uFront <= 0.0) return 0.0; float w = max(uFront * 0.05, 9.0); return smoothstep(uFront + 0.15 * w, uFront - w, d); }
vec3 lampAt(vec2 xz){ vec2 c = vec2((xz.x + 1700.0) / 3400.0, 1.0 - (xz.y + 1700.0) / 3400.0); vec3 L = texture2D(tLight, c).rgb;
  return mix(vec3(1.0, 0.62, 0.28), vec3(1.0, 0.07, 0.04), redOf(netDist(xz))) * (L.r * 1.2 + L.g * 0.45); }`;
const VS = `
attribute vec3 aCol; varying vec3 vW; varying vec3 vN; varying vec3 vLoc; varying vec3 vCol; varying float vDv; varying vec3 vV;
uniform float uInvS;
void main(){ vLoc = position; vCol = aCol; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vW = (instanceMatrix * vec4(position, 1.0)).xyz; vN = normalize(mat3(instanceMatrix) * normal);
  vec4 mv = viewMatrix * w; vDv = length(mv.xyz) * uInvS; vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
// parked cars: body paint (lit by the pools from above), dark glass band, a moonlit sheen on the roof
const CAR_FS = `${LIT}
varying vec3 vW; varying vec3 vN; varying vec3 vLoc; varying vec3 vCol; varying float vDv; varying vec3 vV;
void main(){ vec3 lamp = lampAt(vW.xz);
  float glass = step(0.62, vLoc.y + 0.5) * step(abs(vLoc.z), 0.32);
  vec3 paint = mix(vCol, vec3(0.02, 0.025, 0.035), glass);
  float top = max(vN.y, 0.0);
  vec3 col = paint * (vec3(0.03, 0.045, 0.08) + lamp * (0.35 + 0.65 * top)) + lamp * top * 0.12 * (1.0 - glass) + vec3(0.05, 0.08, 0.14) * top * 0.05;
  col = mix(col, uHaze, haze(vDv)); gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
// trees: clustered canopies — many small leaf masses (smooth normals: no low-poly facets), leaf-scale light/dark break-up filtered by its
//   screen size, deep green, a warm amber underside from the lamp pools, a cool moonlit crown, light through the gaps at the rim
const TREE_FS = `${LIT}
varying vec3 vW; varying vec3 vN; varying vec3 vLoc; varying vec3 vCol; varying float vDv; varying vec3 vV;
float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 ambLamp(vec2 xz){ vec2 c = vec2((xz.x + 1700.0) / 3400.0, 1.0 - (xz.y + 1700.0) / 3400.0); vec3 L = texture2D(tLight, c).rgb;
  return vec3(1.0, 0.64, 0.30) * (0.30 + L.r * 1.2 + L.g * 0.7); }
void main(){ vec3 lamp = ambLamp(vW.xz); vec3 n = normalize(vN);
  vec3 q = vLoc * 9.0 + floor(vCol.x * 50.0);
  float fw = length(fwidth(q));
  float leaf = mix(n3(q) * 0.65 + n3(q * 2.3) * 0.35, 0.5, smoothstep(0.35, 0.9, fw));      // leaf masses → their average when tiny
  float under = clamp(-n.y * 0.8 + 0.35, 0.0, 1.0), top = max(n.y, 0.0);
  vec3 green = mix(vec3(0.035, 0.085, 0.030), vec3(0.10, 0.19, 0.06), leaf);
  float rim = pow(1.0 - max(dot(n, vV), 0.0), 2.5);
  vec3 col = green * (vec3(0.34, 0.42, 0.52) * (0.3 + 1.0 * top)) + green * lamp * top * 0.7
           + green * lamp * under * (1.6 + 1.6 * leaf)
           + vec3(0.12, 0.16, 0.24) * rim * top * 0.35 * leaf + vec3(0.95, 0.62, 0.30) * rim * under * 0.06;
  col *= 0.55 + 0.6 * smoothstep(0.25, 0.75, leaf);                                         // gaps between the masses read darker
  col = mix(col, uHaze, haze(vDv)); gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
// a canopy: N smooth leaf masses scattered in a crown-shaped ellipsoid, each vertex pushed a little by a hash (deterministic)
const canopyGeo = (det = 1, nb = 7, seed = 1) => {
  const pos = [], nor = [];
  const hh = (x, y, z) => { const v = Math.sin(x * 12.99 + y * 78.23 + z * 37.71) * 43758.55; return v - Math.floor(v); };
  const blobs = [];
  for (let i = 0; i < nb; i++) {
    const a = hh(i, seed, 1) * Math.PI * 2, r = Math.sqrt(hh(i, seed, 2)) * 0.62, y = (hh(i, seed, 3) - 0.35) * 0.75;
    blobs.push([Math.cos(a) * r, y + (0.62 - r) * 0.35, Math.sin(a) * r, (nb > 8 ? 0.30 : 0.48) + hh(i, seed, 4) * (nb > 8 ? 0.16 : 0.22)]);
  }
  for (const [bx, by, bz, br] of blobs) {
    const g = new THREE.IcosahedronGeometry(1, det).toNonIndexed(); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = br * (0.86 + 0.28 * hh(Math.round(x * 7) + bx * 9, Math.round(y * 7), Math.round(z * 7)));
      pos.push(bx + x * k, by + y * k * 0.85, bz + z * k); const l = Math.hypot(x, y * 0.85, z); nor.push(x / l, y / 0.85 / l * 0.85, z / l); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); return g;
};
const PAINT = [[0.55, 0.56, 0.58], [0.06, 0.06, 0.07], [0.32, 0.34, 0.37], [0.42, 0.05, 0.04], [0.06, 0.12, 0.28], [0.75, 0.74, 0.70]].map((c) => c.map((v) => v * 0.45));
const uni = () => ({ tLight: { value: mapTex("city_light.png") }, tDist: { value: mapTex("metro_dist.png", { nearest: true }) },
  uFront: { value: -1 }, uHazeK: { value: 0.001 }, uInvS: { value: 1 }, uHaze: { value: new THREE.Color() } });
const inst = (geo, fs, list, put, colOf) => {
  const g = new THREE.InstancedBufferGeometry().copy(geo);
  g.setAttribute("aCol", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(colOf)), 3));
  const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, fog: false, uniforms: uni() });
  const im = new THREE.InstancedMesh(g, m, list.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3();
  list.forEach((it, i) => { put(it, P, q, S, y); m4.compose(P, q, S); im.setMatrixAt(i, m4); });
  im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; im.userData.noShadow = true;
  return im;
};
const carGeo = () => { const b = new THREE.BoxGeometry(1, 1, 1, 1, 2, 2); const p = b.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i); if (y > 0.4) { p.setZ(i, z * 0.6); p.setX(i, p.getX(i) * 0.88); } }   // the cabin narrows
  b.computeVertexNormals(); b.translate(0, 0.5, 0); return b; };

export const Dress = ({ f, s, hazeK, hazeC, flat = 1, carsOn = true }) => {
  const { gl } = useThree();
  const res = gl.getDrawingBufferSize(new THREE.Vector2()).y / 1920;
  const M = useMemo(() => {
    const cars = inst(carGeo(), CAR_FS, BX.cars, (c, P, q, S, y) => { P.set(c[0], 0.06, c[1]); q.setFromAxisAngle(y, -c[2]); S.set(1.8, 1.45, 4.5); }, (c) => PAINT[c[3]]);
    const ico = canopyGeo(1);
    { const p = ico.attributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); const k = 1 + 0.18 * Math.sin(v.x * 9 + v.y * 7) * Math.sin(v.z * 8); p.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k); } ico.computeVertexNormals(); }
    const trees = inst(ico, TREE_FS, BX.trees, (t, P, q, S) => { P.set(t[0], t[3] - t[2] * 0.6, t[1]); q.identity(); S.set(t[2], t[2], t[2]); }, (t) => [((t[0] * 0.13) % 1 + 1) % 1, 0, 0]);
    const trunkG = new THREE.CylinderGeometry(0.12, 0.2, 1, 5).translate(0, 0.5, 0);
    const trunkM = new THREE.MeshStandardMaterial({ color: "#1C1712", roughness: 0.9 });
    const trunks = new THREE.InstancedMesh(trunkG, trunkM, BX.trees.length);
    BX.trees.forEach((t, i) => trunks.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(t[0], 0, t[1]), new THREE.Quaternion(), new THREE.Vector3(1, t[3] - t[2] * 0.9, 1))));
    trunks.userData.noShadow = true; trunks.frustumCulled = false;
    // crowns: four-sided spires; type 0 flood-lit gold (the city's lit crowns), type 1 dark glass with a cool glow
    const cg = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1); cg.rotateY(Math.PI / 4); cg.translate(0, 0.5, 0);
    const crowns = BX.crowns.map((c) => c);
    const mkCrown = (gold) => new THREE.MeshStandardMaterial({ color: gold ? "#5A4526" : "#0B1220", metalness: 0.85, roughness: gold ? 0.35 : 0.18,
      emissive: gold ? "#FFB45A" : "#5B7FB8", emissiveIntensity: gold ? 0.42 : 0.07 });
    const crownIM = [0, 1].map((t) => {
      const L = crowns.filter((c) => c[6] === t), im = new THREE.InstancedMesh(cg, mkCrown(t === 0), L.length);
      L.forEach((c, i) => im.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(c[0], c[5], c[1]), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -c[4]), new THREE.Vector3(c[2], c[3], c[2]))));
      im.userData.noShadow = true; im.frustumCulled = false; return im;
    });
    // rooftop plant, tanks, masts
    const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const plantM = new THREE.MeshStandardMaterial({ color: "#3A3F46", roughness: 0.7, metalness: 0.4 });
    const hvac = new THREE.InstancedMesh(box, plantM, BX.hvac.length);
    BX.hvac.forEach((h, i) => hvac.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(h[0], h[1], h[2]), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -h[6]), new THREE.Vector3(h[3], h[4], h[5]))));
    const tg = new THREE.CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0);
    const tanks = new THREE.InstancedMesh(tg, new THREE.MeshStandardMaterial({ color: "#2B2622", roughness: 0.85 }), BX.tanks.length);
    BX.tanks.forEach((t, i) => tanks.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(t[0], t[1] + 2.2, t[2]), new THREE.Quaternion(), new THREE.Vector3(t[3], t[4], t[3]))));
    const mg = new THREE.CylinderGeometry(0.15, 0.3, 1, 5).translate(0, 0.5, 0);
    const masts = new THREE.InstancedMesh(mg, new THREE.MeshStandardMaterial({ color: "#454B53", roughness: 0.5, metalness: 0.7 }), BX.masts.length);
    BX.masts.forEach((m, i) => masts.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(m[0], m[1], m[2]), new THREE.Quaternion(), new THREE.Vector3(1, m[3], 1))));
    for (const o of [hvac, tanks, masts]) { o.userData.noShadow = true; o.frustumCulled = false; }
    // the masts' aviation lights (steady, small)
    const ag = new THREE.BufferGeometry(); ag.setAttribute("position", new THREE.Float32BufferAttribute(BX.masts.flatMap((m) => [m[0], m[1] + m[3], m[2]]), 3));
    const am = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { uRes: { value: 1 } },
      vertexShader: `uniform float uRes; void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = 5.0 * uRes; }`,
      fragmentShader: `void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; gl_FragColor = vec4(vec3(1.0, 0.18, 0.12) * exp(-r * 4.0) * 0.8, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    const aviation = new THREE.Points(ag, am); aviation.frustumCulled = false; aviation.userData.noShadow = true;
    return { cars, trees, trunks, crownIM, hvac, tanks, masts, aviation, am };
  }, []);
  const fr = front(f);
  for (const im of [M.cars, M.trees]) { const u = im.material.uniforms; u.uFront.value = fr; u.uHazeK.value = hazeK; u.uInvS.value = 1 / s; u.uHaze.value.copy(hazeC); }
  M.am.uniforms.uRes.value = res;
  const k = Math.max(0.01, flat);
  return (
    <group>
      {carsOn && <primitive object={M.cars} />}
      <primitive object={M.trees} />
      <primitive object={M.trunks} />
      <group scale={[1, k, 1]}>
        {M.crownIM.map((im, i) => <primitive key={i} object={im} />)}
        <primitive object={M.hvac} /><primitive object={M.tanks} /><primitive object={M.masts} /><primitive object={M.aviation} />
      </group>
    </group>
  );
};

// ── the Equifax tower's dressing (heq_tower's Tower is imported unchanged; this sits on and around it) ──
//    roof: a dark membrane over the crown box's top, a glass parapet, plant and a mast; plaza: granite planters with trees, the drive-in
//    loop off the street, the lit entrance canopy spilling warm light onto the wet paving.
const UNIT_VS = `varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
// rooftop plant: galvanised panels with seams, louvre banks on the sides, fan grilles on top; cool moon from above, warm crown spill
const UNIT_FS = `uniform vec3 uSize; varying vec3 vP; varying vec3 vN;
float h2(vec2 p){ return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec3 n = normalize(vN); vec3 hs = uSize * 0.5; vec3 base = vec3(0.30, 0.32, 0.34); float k = 1.0;
  if (n.y > 0.5) {
    vec2 q = vP.xz; float fr = min(hs.x, hs.z) * 0.42; vec2 c = vec2(hs.x > hs.z ? (q.x > 0.0 ? hs.x * 0.5 : -hs.x * 0.5) : 0.0, hs.x > hs.z ? 0.0 : (q.y > 0.0 ? hs.z * 0.5 : -hs.z * 0.5));
    vec2 d = q - c; float r = length(d);
    if (r < fr) { float ring = smoothstep(0.35, 0.5, abs(fract(r * 5.0) - 0.5)); float a = atan(d.y, d.x); float sp = smoothstep(0.42, 0.5, abs(fract(a / 6.2832 * 7.0) - 0.5));
      base = vec3(0.05, 0.055, 0.06) + vec3(0.22) * max(ring, sp) * (1.0 - smoothstep(fr * 0.25, fr * 0.3, r) * 0.0); k = 0.9; if (r < fr * 0.2) base = vec3(0.2); }
    else if (abs(r - fr) < 0.08) base *= 1.5;
    vec2 sm = abs(fract(q / 1.2) - 0.5); base *= 1.0 - 0.45 * smoothstep(0.47, 0.5, max(sm.x, sm.y));
    base *= 0.6 + 0.4 * 1.0; k *= 1.05;
  } else {
    float u = abs(n.x) > 0.5 ? vP.z : vP.x; float y = vP.y + hs.y;
    float seam = smoothstep(0.46, 0.5, abs(fract(u / 1.2) - 0.5)) + smoothstep(0.46, 0.5, abs(fract(y / 1.1) - 0.5));
    base *= 1.0 - 0.5 * clamp(seam, 0.0, 1.0);
    float lv = step(0.15, y) * step(y, uSize.y * 0.62) * step(abs(u), (abs(n.x) > 0.5 ? hs.z : hs.x) * 0.8);
    if (lv > 0.5) { float sl = fract(y * 7.0); base = mix(vec3(0.04), vec3(0.36, 0.38, 0.40), smoothstep(0.1, 0.45, sl) * (1.0 - smoothstep(0.55, 0.9, sl))); }
    base *= 0.85 + 0.15 * h2(vec2(u * 0.8, y * 0.9));
    if (y > uSize.y - 0.06) base *= 1.6;   // the lit top edge
  }
  vec3 moon = vec3(0.30, 0.36, 0.48) * (0.35 + 0.65 * max(n.y, 0.0));
  vec3 warm = vec3(1.0, 0.7, 0.42) * 0.35 * max(n.z, 0.0);   // the crown sign's spill on the front faces
  gl_FragColor = vec4(base * k * (moon + warm), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
// the roof membrane: grey single-ply with heat-welded seams every 2 m, laps, walkway pads, a faint warm sheen off the crown sign
const MEMB_FS = `varying vec3 vP; varying vec3 vN;
float h2(vec2 p){ return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
void main(){ vec2 q = vP.xy; vec3 c = vec3(0.16, 0.165, 0.17) * (0.8 + 0.3 * vn(q * 0.7) + 0.1 * vn(q * 6.0));
  float sx = smoothstep(0.47, 0.5, abs(fract(q.x / 2.0) - 0.5)); float sy = smoothstep(0.485, 0.5, abs(fract(q.y / 9.0) - 0.5));
  c = mix(c, vec3(0.26, 0.265, 0.27), max(sx, sy) * 0.8);
  float pad = step(abs(q.x - 1.5), 0.6) * step(0.3, fract(q.y / 1.0)) ; c = mix(c, vec3(0.30, 0.29, 0.27), pad * 0.7);   // a walkway of pads to the plant
  c += vec3(1.0, 0.72, 0.45) * 0.10 * exp(-(q.y + 14.2) / 5.0) + vec3(0.05, 0.08, 0.13) * 0.25;
  gl_FragColor = vec4(c * 0.9, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
// the fountain: dark water mirroring the lit lobby and the plaza lamps, a ring of underwater uplights at the rim
const WATER_FS = `varying vec3 vP; varying vec3 vN;
float h2(vec2 p){ return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec2 q = vP.xy; float r = length(q);
  float rip = 0.5 + 0.5 * sin(r * 6.0 + sin(q.x * 1.7) * 0.8) * sin(q.y * 2.3 + q.x * 0.6);
  vec3 c = vec3(0.012, 0.03, 0.045) + vec3(0.05, 0.08, 0.12) * 0.4 * rip;
  c += vec3(1.0, 0.68, 0.36) * exp(-q.x * q.x / 6.0) * smoothstep(-4.0, 6.0, q.y) * (0.35 + 0.45 * rip);   // the lobby's reflection
  vec2 g = q * 3.0; float sp = step(0.93, h2(g)) * smoothstep(0.3, 0.0, length(fract(g) - 0.5)); c += vec3(1.0, 0.8, 0.55) * sp * 0.9 * rip;
  c += vec3(0.95, 0.78, 0.55) * smoothstep(4.6, 6.4, r) * 0.45;   // the rim uplights
  c += vec3(0.8, 0.9, 1.0) * 0.6 * exp(-r * r / 1.2);             // foam round the jet
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const SHADOW_FS = `varying vec3 vP; varying vec3 vN; void main(){ float r = length(vP.xy); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.55 * (1.0 - smoothstep(0.2, 1.0, r))); }`;
const smat = (fs, extra = {}) => new THREE.ShaderMaterial({ vertexShader: UNIT_VS, fragmentShader: fs, fog: false, ...extra });

export const TowerDress = () => {
  const M = useMemo(() => {
    const glass = new THREE.MeshStandardMaterial({ color: "#0A1220", roughness: 0.12, metalness: 0.9, transparent: true, opacity: 0.85, emissive: "#203450", emissiveIntensity: 0.25 });
    const plant = new THREE.MeshStandardMaterial({ color: "#3B4047", roughness: 0.6, metalness: 0.5 });
    const gran = new THREE.MeshStandardMaterial({ color: "#6A6F76", roughness: 0.45, metalness: 0.1, map: texFile("granite_tile", "diff"), emissive: "#4A3520", emissiveIntensity: 0.3 });
    const rimM = new THREE.MeshStandardMaterial({ color: "#A8ACB2", roughness: 0.35, metalness: 0.1, emissive: "#6A5030", emissiveIntensity: 0.45 });
    const soil = new THREE.MeshStandardMaterial({ color: "#1A140E", roughness: 1 });
    const bark = new THREE.MeshStandardMaterial({ color: "#5A4A3C", roughness: 0.9, emissive: "#3A2410", emissiveIntensity: 0.5 });
    const shrub = new THREE.MeshStandardMaterial({ color: "#2E5A24", roughness: 0.85, emissive: "#4A3A14", emissiveIntensity: 0.55 });
    const canopy = new THREE.MeshStandardMaterial({ color: "#1A1F26", roughness: 0.3, metalness: 0.8, emissive: "#FFD9A0", emissiveIntensity: 0.0 });
    const glow = new THREE.MeshBasicMaterial({ color: "#FFB866", transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false });
    const jet = new THREE.MeshBasicMaterial({ color: "#CFE4FF", transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const asph = new THREE.MeshStandardMaterial({ color: "#2A2D33", roughness: 0.35, metalness: 0.0, map: texFile("asphalt_02", "diff") });
    const memb = smat(MEMB_FS), water = smat(WATER_FS), shadow = smat(SHADOW_FS, { transparent: true, depthWrite: false });
    const unit = (w, h, d) => { const m = smat(UNIT_FS); m.uniforms = { uSize: { value: new THREE.Vector3(w, h, d) } }; return m; };
    return { glass, plant, gran, rimM, soil, bark, shrub, canopy, glow, jet, asph, memb, water, shadow, unit };
  }, []);
  const T = 67.53;   // on heq_tower's roof slab (crown + 0.5)
  const planters = [[-24, 24], [-24, 36], [24, 24], [24, 36], [-12, 44], [12, 44]];
  // roof units: two jackets over heq_tower's own plant boxes, three more
  const units = [[-7, -5, 8.3, 3.5, 6.3], [8, -6, 5.3, 4.3, 5.3], [3, -7, 4, 1.8, 5], [10, 4, 5, 2.6, 4], [-4, 6, 7, 1.6, 3]];
  const trees = useMemo(() => inst(canopyGeo(2, 18, 3), TREE_FS, planters.map(([x, z], i) => [x, z, i]),
    (t, P, q, S) => { P.set(t[0], 5.3, t[1]); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t[2] * 1.7); S.set(3.0, 2.5, 3.0); }, (t) => [t[2] * 0.17, 0, 0]), []);
  const cover = useMemo(() => inst(canopyGeo(1, 22, 9), TREE_FS, planters.map(([x, z], i) => [x, z, i]),
    (t, P, q, S) => { P.set(t[0], 1.05, t[1]); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t[2] * 2.3); S.set(2.15, 0.45, 2.15); }, (t) => [t[2] * 0.11 + 0.5, 0, 0]), []);
  return (
    <group userData={{ noShadow: true }}>
      {/* roof */}
      <mesh material={M.memb} position={[0, T, 0]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><planeGeometry args={[34.4, 28.4]} /></mesh>
      {[[0, 14.2, 34.4, 0.12], [0, -14.2, 34.4, 0.12], [17.2, 0, 0.12, 28.4], [-17.2, 0, 0.12, 28.4]].map(([x, z, w, d], i) => (
        <mesh key={i} material={M.glass} position={[x, T + 0.75, z]} userData={{ noShadow: true }}><boxGeometry args={[w, 1.5, d]} /></mesh>))}
      {units.map(([x, z, w, h, d], i) => (
        <mesh key={"u" + i} material={M.unit(w, h, d)} position={[x, T + h / 2, z]} userData={{ noShadow: true }}><boxGeometry args={[w, h, d]} /></mesh>))}
      <mesh material={M.plant} position={[12, T + 7, -9]} userData={{ noShadow: true }}><cylinderGeometry args={[0.12, 0.25, 14, 6]} /></mesh>
      {/* plaza: lit stone planters with clustered trees and their contact shadows */}
      {planters.map(([x, z], i) => (
        <group key={"pl" + i} position={[x, 0, z]}>
          <mesh material={M.shadow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]} scale={[5.2, 5.2, 1]} userData={{ noShadow: true }}><circleGeometry args={[1, 32]} /></mesh>
          <mesh material={M.gran} position={[0, 0.45, 0]} userData={{ noShadow: true }}><boxGeometry args={[5, 0.9, 5]} /></mesh>
          {[[0, 2.45, 5.2, 0.3], [0, -2.45, 5.2, 0.3], [2.45, 0, 0.3, 4.6], [-2.45, 0, 0.3, 4.6]].map(([rx, rz, w, d], j) => (
            <mesh key={j} material={M.rimM} position={[rx, 0.96, rz]} userData={{ noShadow: true }}><boxGeometry args={[w, 0.12, d]} /></mesh>))}
          <mesh material={M.soil} position={[0, 0.91, 0]} userData={{ noShadow: true }}><boxGeometry args={[4.6, 0.04, 4.6]} /></mesh>
          <mesh material={M.bark} position={[0, 2.5, 0]} userData={{ noShadow: true }}><cylinderGeometry args={[0.13, 0.2, 3.2, 10]} /></mesh>
          {[0, 2.1, 4.2].map((r, j) => (
            <mesh key={"b" + j} material={M.bark} position={[Math.cos(r) * 0.35, 3.8, Math.sin(r) * 0.35]} rotation={[Math.sin(r) * 0.5, 0, -Math.cos(r) * 0.5]} userData={{ noShadow: true }}><cylinderGeometry args={[0.05, 0.09, 1.4, 6]} /></mesh>))}

        </group>))}
      <primitive object={trees} />
      <primitive object={cover} />
      {/* the drive-in loop round a fountain: granite basin, lit rim, water mirroring the lobby, a jet */}
      <mesh material={M.asph} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 30]} userData={{ noShadow: true }}><ringGeometry args={[7, 13, 48, 1, Math.PI, Math.PI]} /></mesh>
      <mesh material={M.gran} position={[0, 0.3, 30]} userData={{ noShadow: true }}><cylinderGeometry args={[6.8, 6.9, 0.6, 48]} /></mesh>
      <mesh material={M.rimM} position={[0, 0.62, 30]} rotation={[Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><torusGeometry args={[6.65, 0.2, 8, 64]} /></mesh>
      <mesh material={M.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.56, 30]} userData={{ noShadow: true }}><circleGeometry args={[6.5, 64]} /></mesh>
      <mesh material={M.gran} position={[0, 0.85, 30]} userData={{ noShadow: true }}><cylinderGeometry args={[1.5, 1.1, 0.7, 32]} /></mesh>
      <mesh material={M.jet} position={[0, 2.1, 30]} userData={{ noShadow: true }}><cylinderGeometry args={[0.06, 0.3, 2.6, 16, 1, true]} /></mesh>
      <mesh material={M.canopy} position={[0, 4.6, 17.5]} userData={{ noShadow: true }}><boxGeometry args={[14, 0.35, 5]} /></mesh>
      <mesh material={M.glow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 21]} userData={{ noShadow: true }}><circleGeometry args={[9, 40]} /></mesh>
      <mesh material={M.glow} position={[0, 2.2, 15.2]} userData={{ noShadow: true }}><planeGeometry args={[12, 4.2]} /></mesh>
    </group>
  );
};
