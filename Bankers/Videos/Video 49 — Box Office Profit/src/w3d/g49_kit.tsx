// @ts-nocheck
// ★ V49 builder G — golden-hour air, sky, ground shaders and shared parts of the running track (textures and helpers come from c48_kit).
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";
import { T, TN, S, PH, rb, cyl, at, merge, mat4, M, Inst, say, boxUV } from "./c48_kit";
import { memo } from "./c48r_kit";
import { fbmT } from "./d48_land";
export const FOG = "#D9B79E", DENS = 0.0064, ENV_K = 0.72;
export const SUN = [-0.72, 0.40, 0.57];                         // toward the sun: low, left, a little behind the camera
export const v3 = (a) => new THREE.Vector3(...a);

// ── tiling noise (four channels: four independent fbm fields) ─────────────────────────────────────────────────────────────────────────────
export const noise4 = () => memo("g49_noise", () => { const n = 256, D = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let k = 0; k < 4; k++) D[(y * n + x) * 4 + k] = 255 * Math.min(1, Math.max(0, (fbmT((x / n) * 8, (y / n) * 8, 8, 3 + k * 11, 5) - 0.5) * 1.8 + 0.5)); const t = new THREE.DataTexture(D, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t; });

// ── the air: fog, background and the image light of a low sun (owned only while this station's pictures are on, handed back on the cut) ────
const envOf = (gl) => {
  const g = new THREE.SphereGeometry(20, 48, 32), p = g.attributes.position, c = [], sun = v3(SUN).normalize(), d = new THREE.Vector3(), C = (h) => new THREE.Color(h), zen = C("#3F73B8"), mid = C("#8FB2DA"), hor = C("#F2C49A"), gnd = C("#7A4030"), warm = C("#FFB066"), q = new THREE.Color();
  for (let i = 0; i < p.count; i++) { d.fromBufferAttribute(p, i).normalize(); const e = d.y; if (e > 0) q.copy(hor).lerp(mid, Math.min(1, e / 0.3)).lerp(zen, Math.max(0, Math.min(1, (e - 0.25) / 0.6))); else q.copy(hor).lerp(gnd, Math.min(1, -e / 0.12)); const s = Math.max(0, d.dot(sun)); q.lerp(warm, 0.55 * Math.pow(s, 3)); const k = 1 + 14 * Math.pow(s, 90) + 1.2 * Math.pow(s, 6); c.push(q.r * k, q.g * k, q.b * k); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  const sc = new THREE.Scene(); sc.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, toneMapped: false })));
  const pm = new THREE.PMREMGenerator(gl), t = pm.fromScene(sc, 0.02).texture; pm.dispose(); return t;
};
export const Air = ({ on }) => {
  const { scene, gl } = useThree(), env = useMemo(() => envOf(gl), [gl]), keep = React.useRef(null);
  const back = () => { if (scene.environment === env) { scene.environment = keep.current?.e ?? scene.environment; scene.environmentIntensity = keep.current?.k ?? 0.55; keep.current = null; } };
  useFrame(() => {
    if (!on) return back();
    if (scene.environment !== env) { keep.current = { e: scene.environment, k: scene.environmentIntensity }; scene.environment = env; }
    scene.environmentIntensity = ENV_K;
    if (scene.fog) { scene.fog.density = DENS; scene.fog.color.set(FOG); }
    if (scene.background?.isColor) scene.background.set(FOG);
  }, -2);
  React.useEffect(() => back, []);
  return null;
};

// ── the sky: blue away from the sun, peach at the foot, broken cloud lit from the left (computed per pixel, so it stays sharp) ─────────────
const hex = (h) => { const c = parseInt(h.slice(1), 16); return `vec3(${((c >> 16) / 255).toFixed(4)},${(((c >> 8) & 255) / 255).toFixed(4)},${((c & 255) / 255).toFixed(4)})`; };
export const Sky = ({ f }) => {
  const m = useMemo(() => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: { tN: { value: noise4() }, uF: { value: 0 } },
    vertexShader: "varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `uniform sampler2D tN; uniform float uF; varying vec3 vD;
      float tx(vec2 p, int k){ p *= 256.0; vec2 i = floor(p - 0.5), w = fract(p - 0.5); w = w*w*w*(w*(w*6.0-15.0)+10.0); vec4 v = textureLod(tN, (i + 1.0 + w - 0.5 + 0.0) / 256.0, 0.0); return k==0 ? v.r : v.g; }
      float den(vec2 p){ vec2 q = p + 0.018*vec2(tx(p*2.1,1), tx(p*2.1+0.37,1)); float a = tx(q*0.55,0)*0.50 + tx(q*1.45+0.3,1)*0.27 + tx(q*3.7+0.1,0)*0.14 + tx(q*9.0,1)*0.07 + tx(q*21.0,0)*0.035; return smoothstep(0.50, 0.70, a); }
      void main(){ vec3 d = normalize(vD); float e = max(0.0, d.y);
        vec3 c = mix(${hex(FOG)}, ${hex("#F1CBA6")}, smoothstep(0.0, 0.05, e)); c = mix(c, ${hex("#C3C6D2")}, smoothstep(0.04, 0.17, e)); c = mix(c, ${hex("#86AAD6")}, smoothstep(0.13, 0.33, e)); c = mix(c, ${hex("#4B80C2")}, smoothstep(0.30, 0.75, e));
        vec2 p = d.xz / (d.y + 0.16) * 0.105 + vec2(0.17 + uF * 0.00002, 0.41);
        float a = den(p), b = den(p + vec2(-0.010, 0.006)), s = clamp(0.62 + (a - b) * 1.5, 0.0, 1.0);
        vec3 cl = mix(${hex("#A9A6BE")}, ${hex("#FFE9CF")}, s); cl = mix(${hex("#F3CDAA")}, cl, smoothstep(0.03, 0.22, e));
        c = mix(c, cl, a * 0.86 * smoothstep(0.02, 0.12, e));
        float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; gl_FragColor = vec4(c + g / 255.0, 1.0); }` }), []);
  m.uniforms.uF.value = f;
  return <mesh material={m} renderOrder={-10} userData={{ noShadow: true }} frustumCulled={false}><sphereGeometry args={[430, 48, 32]} /></mesh>;
};

// ── the ground: straight + bend share one parametrisation: o = metres to the right of lane 7's middle, s = metres down the straight ────────
export const Z1 = -64, CX = -7.93 - 36.5;                       // where the bend begins; the bend's centre
export const onTrack = (o, s) => { if (s <= -Z1) return [o, -s]; const a = (s + Z1) / 40, r = o - CX; return [CX + r * Math.cos(a), Z1 - r * Math.sin(a)]; };
export const ribbon = (o0, o1, s0, s1, nu, step, y) => {
  const P = [], U = [], N = [], I = [], nv = Math.ceil((s1 - s0) / step);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const o = o0 + ((o1 - o0) * i) / nu, s = s0 + ((s1 - s0) * j) / nv, [x, z] = onTrack(o, s); P.push(x, y, z); U.push(o, s); N.push(0, 1, 0); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
};
const digits = () => { const t = canvasTex("g49_lanes", 2048, 384, (c, w, h) => { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) say(c, String(i + 1), 256 * i + 128, 330, 400, { w: 800, color: "#FFFFFF" }); }); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 16; return t; };
/** the rubber: real scan, terracotta, darker running lines, sun-bleached patches, coarse granules; the paint (lane lines, lines across, lane
 *  numbers) is in the same surface, filtered by the pixel's own size, so it can neither float, fight nor shimmer */
export const trackMat = () => memo("g49_trackM", () => {
  const m = T("rubberized_track", 1.6, { rough: 1, ns: 1.5, env: 0.5, k: "g49a" }).clone(); m.color = new THREE.Color().setRGB(3.9, 5.0, 3.3, THREE.LinearSRGBColorSpace);
  m.onBeforeCompile = (s) => {
    s.uniforms.tNo = { value: noise4() }; s.uniforms.tDi = { value: digits() };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vMt;").replace("#include <uv_vertex>", "#include <uv_vertex>\nvMt = uv;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      uniform sampler2D tNo; uniform sampler2D tDi; varying vec2 vMt; float gP; float gGr;
      float band(float x, float w, float fw){ float h = 0.5*w, a = max(fw, 1e-4); return clamp((min(x + 0.5*a, h) - max(x - 0.5*a, -h)) / a, 0.0, 1.0); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
        vec2 fw = fwidth(vMt); vec4 n0 = texture2D(tNo, vMt * vec2(0.071, 0.043)), n1 = texture2D(tNo, vMt * vec2(0.43, 0.21)), n2 = texture2D(tNo, vMt * 3.1), n3 = texture2D(tNo, vMt * 17.0);
        float lane = fract((vMt.x - ${(1.83).toFixed(2)}) / 1.22 + 8.0), mid = exp(-pow((lane - 0.5) * 3.4, 2.0));
        gGr = n3.r * 0.6 + n3.g * 0.4;
        diffuseColor.rgb *= (0.90 + 0.18 * n0.r) * (0.95 + 0.10 * n1.g) * (0.72 + 0.56 * gGr) * (1.0 - 0.13 * mid * (0.4 + n1.b));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.45, 0.35, 0.2))) * vec3(1.25, 0.92, 0.80), 0.10 + 0.08 * smoothstep(0.5, 0.8, n0.g));
        // paint: nine lane lines, the two lines across at the gantries, the exchange ticks, the lane numbers
        float dl = (fract((vMt.x - 1.83) / 1.22 + 0.5) - 0.5) * 1.22, P = (vMt.x > -7.99 && vMt.x < 1.89) ? band(dl, 0.05, fw.x) : 0.0;
        P = max(P, band(vMt.y - 0.0, 0.05, fw.y)); P = max(P, band(vMt.y - 11.0, 0.05, fw.y)); P = max(P, band(vMt.y - 40.0, 0.05, fw.y)); P = max(P, band(vMt.y - 10.0, 0.05, fw.y) * step(abs(dl), 0.28));
        float li = floor((vMt.x - 1.83) / 1.22 + 8.0); for (int k = 0; k < 2; k++) { float s0 = k == 0 ? 2.1 : 13.6; vec2 q = vec2((lane - 0.5) * 1.22 / 0.62 + 0.5, (vMt.y - s0) / 0.95); if (q.x > 0.02 && q.x < 0.98 && q.y > 0.0 && q.y < 1.0 && li >= 0.0 && li < 8.0) P = max(P, texture2D(tDi, vec2((li + q.x) / 8.0, q.y)).r); }
        float wear = smoothstep(0.16, 0.40, n2.g * 0.55 + n1.r * 0.45 + 0.10) * (0.80 + 0.20 * smoothstep(0.25, 0.5, gGr));
        gP = P * mix(wear, 0.86, clamp(fw.y * 6.0, 0.0, 1.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.78, 0.74) * (0.84 + 0.22 * n1.a), gP);`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(clamp(0.72 + 0.35 * gGr, 0.0, 1.0), 0.62, gP);")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { float g1 = texture2D(tNo, vMt * 17.0 + vec2(0.0035, 0.0)).r - texture2D(tNo, vMt * 17.0 - vec2(0.0035, 0.0)).r, g2 = texture2D(tNo, vMt * 17.0 + vec2(0.0, 0.0035)).r - texture2D(tNo, vMt * 17.0 - vec2(0.0, 0.0035)).r; float k = 1.1 * (1.0 - clamp(fw.y * 14.0, 0.0, 1.0)); normal = normalize(normal + k * (g1 * normalize(vec3(viewMatrix[0][0], viewMatrix[0][1], viewMatrix[0][2])) + g2 * normalize(vec3(viewMatrix[2][0], viewMatrix[2][1], viewMatrix[2][2])))); }`);
  };
  m.customProgramCacheKey = () => "g49track"; return m;
});
/** grass seen as a surface: the scan, greened and sun-warmed, with mown bands on the infield */
export const grassMat = () => memo("g49_grassM", () => {
  const m = T("leafy_grass", 1.7, { rough: 1, ns: 1.1, env: 0.35, k: "g49b" }).clone();
  m.onBeforeCompile = (s) => {
    s.uniforms.tNo = { value: noise4() };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vMt;").replace("#include <uv_vertex>", "#include <uv_vertex>\nvMt = uv;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D tNo; varying vec2 vMt;").replace("#include <map_fragment>", `#include <map_fragment>
      vec4 a = texture2D(tNo, vMt * 0.037), b = texture2D(tNo, vMt * 0.31); float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
      float mow = vMt.x < -8.0 ? smoothstep(-0.12, 0.12, sin(vMt.x * 1.15)) : 0.5;
      diffuseColor.rgb = mix(vec3(0.130, 0.205, 0.040), vec3(0.330, 0.400, 0.095), clamp(l * 2.6 + (b.r - 0.5) * 0.5, 0.0, 1.0)) * (0.72 + 0.5 * a.r) * (0.84 + 0.32 * mow); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.255, 0.10) * (0.6 + 0.6 * b.g), 0.34 * smoothstep(0.55, 0.8, a.g));`);
  };
  m.customProgramCacheKey = () => "g49grass"; return m;
});
export const Flat = ({ g, m }) => <mesh geometry={g} material={m} receiveShadow castShadow={false} userData={{ noShadow: true }} frustumCulled={false} />;

/** grass blades: instanced tufts, dark at the root and gold-green at the tip, leaning in a slow wind. list: [x, z, height scale] */
export const Blades = ({ list, f, y = -0.03 }) => {
  const o = useMemo(() => {
    const P = [], C = [], N = [], K = [];
    for (let b = 0; b < 7; b++) { const a = rnd(b * 3.1) * 6.283, r = 0.045 * rnd(b * 7.7), h = 0.055 + 0.05 * rnd(b * 5.3), w = 0.0034 + 0.002 * rnd(b), l = 0.02 + 0.035 * rnd(b * 9.1), ca = Math.cos(a), sa = Math.sin(a), x0 = r * Math.cos(b * 2.4), z0 = r * Math.sin(b * 2.4), wx = -sa * w, wz = ca * w;
      const pt = (t, s) => [x0 + ca * l * t * t + wx * s * (1 - t * 0.9), h * t * (1 - 0.18 * t), z0 + sa * l * t * t + wz * s * (1 - t * 0.9)];
      for (const [t, s] of [[0, -1], [0, 1], [0.55, -1], [0, 1], [0.55, 1], [0.55, -1], [0.55, -1], [0.55, 1], [1, 0]]) { P.push(...pt(t, s)); N.push(0.25 * ca, 1, 0.25 * sa); K.push(t); const g = 0.52 + 0.75 * t, d = rnd(b * 11.3); C.push((0.36 + 0.24 * d) * g, (0.46 + 0.12 * d) * g, 0.11 * g); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setAttribute("aK", new THREE.Float32BufferAttribute(K, 1));
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75, envMapIntensity: 0.5 }), u = { value: 0 }; m.userData.u = u;
    m.onBeforeCompile = (s) => { s.uniforms.uF = u; s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal = normalize(vNormal);"); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aK; uniform float uF;").replace("#include <begin_vertex>", "#include <begin_vertex>\n{ float px = instanceMatrix[3][0], pz = instanceMatrix[3][2]; float w = sin(uF * 0.085 + px * 1.7 + pz * 0.9) + 0.5 * sin(uF * 0.19 + px * 4.0); transformed.x += aK * aK * (0.010 + 0.008 * w); }").replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(normal);"); };
    m.customProgramCacheKey = () => "g49blades2";
    const im = new THREE.InstancedMesh(g, m, list.length); list.forEach(([x, z, h], i) => { im.setMatrixAt(i, mat4([x, y, z], [0, rnd(i * 1.7) * 6.283, 0], [0.8 + 0.5 * h, h, 0.8 + 0.5 * h])); const c = 0.75 + 0.5 * rnd(i * 2.3), d = rnd(i * 3.9) > 0.9 ? 0.12 : 0; im.setColorAt(i, new THREE.Color(c + d, c, c * 0.9)); });
    im.frustumCulled = false; im.userData.noShadow = true; im.receiveShadow = true; im.castShadow = false; return im;
  }, []);
  o.material.userData.u.value = f; return <primitive object={o} />;
};

// ── broadleaf trees: a forked trunk, boughs, and sprays of real leaves (alpha cards) with soft crown shading; three shapes, instanced ────
const sprayT = () => canvasTex("g49_spray", 1024, 1024, (c, w, h) => {
  c.clearRect(0, 0, w, h); const leaf = (x, y, a, L, v) => { c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgb(${62 + 60 * v},${88 + 46 * v},${26 + 18 * v})`); g.addColorStop(1, `rgb(${104 + 74 * v},${128 + 50 * v},${40 + 22 * v})`); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * 0.3, -L * 0.34, L * 0.75, -L * 0.26, L, 0); c.bezierCurveTo(L * 0.75, L * 0.26, L * 0.3, L * 0.34, 0, 0); c.fill(); c.strokeStyle = "rgba(210,215,140,0.5)"; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(L * 0.92, 0); c.stroke(); c.restore(); };
  c.lineCap = "round"; for (let k = 0; k < 9; k++) { const a = (k / 9) * 6.283 + 0.4 * rnd(k), R = w * (0.34 + 0.12 * rnd(k * 3)); c.strokeStyle = "#6E6A34"; c.lineWidth = 5; c.beginPath(); c.moveTo(w / 2, h / 2); const ex = w / 2 + R * Math.cos(a), ey = h / 2 + R * Math.sin(a); c.lineTo(ex, ey); c.stroke();
    for (let i = 0; i < 19; i++) { const t = 0.12 + (0.88 * i) / 18, x = w / 2 + (ex - w / 2) * t, y = h / 2 + (ey - h / 2) * t; for (const s of [-1, 1]) leaf(x, y, a + s * (0.55 + 0.7 * rnd(k * 40 + i * 3 + s)), 62 + 44 * rnd(k * 17 + i + s), rnd(k * 71 + i * 5 + s)); } leaf(ex, ey, a, 80, 0.8); }
});
const treeG = (v) => memo("g49_tree" + v, () => {
  const wood = [], P = [], N = [], U = [], C = [], R = (i) => rnd(v * 1000 + i), limb = (a, b, r0, r1) => { const d = v3(b).sub(v3(a)), g = new THREE.CylinderGeometry(r1, r0, d.length(), 9, 1); g.translate(0, d.length() / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v3([0, 1, 0]), d.clone().normalize())); g.translate(...a); wood.push(boxUV(g)); };
  // height 1; crown lobes
  const lobes = []; for (let i = 0; i < 9; i++) { const a = i * 2.4 + v, r = 0.05 + 0.20 * R(i), y = 0.42 + 0.40 * R(i * 3 + 1) * (1 - r); lobes.push([r * Math.cos(a), y, r * Math.sin(a), 0.13 + 0.07 * R(i * 5 + 2)]); } lobes.push([0, 0.80, 0, 0.16], [0.02, 0.58, 0, 0.22]);
  limb([0, -0.01, 0], [0.012, 0.26, 0.006], 0.030, 0.021); limb([0.012, 0.25, 0.006], [0, 0.60, 0], 0.021, 0.008); lobes.forEach((l, i) => limb([0.008, 0.24 + 0.022 * i, 0.004], [l[0], l[1], l[2]], 0.011, 0.003));
  let n = 0; for (const [lx, ly, lz, lr] of lobes) { const k = Math.round(2100 * lr * lr + 14); for (let i = 0; i < k; i++) { n++; const y = 1 - (2 * (i + 0.5)) / k, a = i * 2.39996 + n, q = Math.sqrt(1 - y * y), r = lr * (0.62 + 0.42 * R(n)), d = v3([q * Math.cos(a), y, q * Math.sin(a)]), c0 = [lx + d.x * r, ly + d.y * r * 0.86, lz + d.z * r], s = 0.050 + 0.026 * R(n * 3);
    const e = new THREE.Euler(R(n * 5) * 6.28, R(n * 7) * 6.28, R(n * 9) * 6.28), ax = v3([s, 0, 0]).applyEuler(e), ay = v3([0, s, 0]).applyEuler(e), out = v3([c0[0], (c0[1] - 0.55) * 1.0, c0[2]]).normalize().lerp(d, 0.55).normalize(), sh = (0.55 + 0.45 * Math.min(1, (c0[1] - 0.3) / 0.5)) * (0.72 + 0.5 * R(n * 11));
    for (const [u, w] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { P.push(c0[0] + ax.x * (u - 0.5) * 2 + ay.x * (w - 0.5) * 2, c0[1] + ax.y * (u - 0.5) * 2 + ay.y * (w - 0.5) * 2, c0[2] + ax.z * (u - 0.5) * 2 + ay.z * (w - 0.5) * 2); N.push(out.x, out.y, out.z); U.push(u, w); C.push(sh * 1.06, sh, sh * 0.86); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); return { leaf: g, wood: merge(wood) };
});
/** list: [x, z, height, turn] */
export const Trees = ({ list }) => {
  const objs = useMemo(() => {
    const lm = new THREE.MeshStandardMaterial({ map: sprayT(), alphaTest: 0.42, side: THREE.DoubleSide, vertexColors: true, roughness: 0.85, envMapIntensity: 0.6 }), out = [];
    lm.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal = normalize(vNormal);"); }; lm.customProgramCacheKey = () => "g49leaf";   // both faces of a card take the crown's light
    const bark = T("bark_brown_02", 0.12, { color: "#B9A48E" });
    for (let v = 0; v < 3; v++) { const L = list.filter((_, i) => i % 3 === v); if (!L.length) continue; const G = treeG(v); for (const [g, m] of [[G.leaf, lm], [G.wood, bark]]) { const im = new THREE.InstancedMesh(g, m, L.length); im.frustumCulled = false; im.userData.noShadow = true; im.receiveShadow = false; L.forEach(([x, z, h, r, dy = -0.04], i) => { im.setMatrixAt(i, mat4([x, dy, z], [0, r, 0], [h * (0.95 + 0.25 * rnd(i + v)), h, h * (0.95 + 0.25 * rnd(i + v))])); const c = 0.86 + 0.3 * rnd(i * 5 + v); im.setColorAt(i, m === lm ? new THREE.Color(c * (0.80 + 0.20 * rnd(i * 9 + v)), c, c * 0.95) : new THREE.Color(1, 1, 1)); }); out.push(im); } }
    return out;
  }, []);
  return <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
};
/** wooded hills in the haze */
export const Hills = () => {
  const g = useMemo(() => { const gs = []; for (const [R, h, sd] of [[210, 13, 1], [300, 27, 5]]) { const n = 260, P = [], U = [], I = []; for (let i = 0; i <= n; i++) { const a = -2.4 + (i / n) * 1.9, y = h * (0.45 + 0.75 * fbmT(i * 0.045, sd, 64, sd, 3)) + 2.6 * fbmT(i * 0.55, sd, 200, sd + 4, 3); for (let j = 0; j <= 3; j++) { const t = j / 3; P.push(Math.cos(a) * (R + 22 * t), -2 + y * Math.sin(t * 1.571), Math.sin(a) * (R + 22 * t)); U.push(a * R, t * 24); } } for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const a = i * 4 + j, b = a + 1, c = a + 4, d = c + 1; I.push(a, b, c, b, d, c); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); q.setIndex(I); q.computeVertexNormals(); gs.push(q); } return gs; }, []);
  const m = useMemo(() => { const q = T("leafy_grass", 9, { color: "#8FA06A", k: "g49c" }).clone(); q.side = THREE.DoubleSide; return q; }, []);
  return <group>{g.map((q, i) => <Flat key={i} g={q} m={m} />)}</group>;
};
/** a straight round bar between two points (merged into trusses, frames, rails) */
export const bar = (a, b, r, seg = 10) => { const d = v3(b).sub(v3(a)), L = d.length(), g = new THREE.CylinderGeometry(r, r, L, seg, 1); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v3([0, 1, 0]), d.normalize())); g.translate(...a); return g; };
/** a square box truss along +y from (x, y0, z) to y1: four chords, lacing on every side, a frame at each end */
export const truss = (L, w, pitch = w, r = 0.024) => { const h = w / 2 - r, c = [[-h, -h], [h, -h], [h, h], [-h, h]], n = Math.max(1, Math.round(L / pitch)), out = c.map(([x, z]) => bar([x, 0, z], [x, L, z], r, 14)); for (let i = 0; i < n; i++) { const y0 = (L * i) / n, y1 = (L * (i + 1)) / n; for (let k = 0; k < 4; k++) { const [a, b] = [c[k], c[(k + 1) % 4]], s = i % 2; out.push(bar([(s ? b : a)[0], y0, (s ? b : a)[1]], [(s ? a : b)[0], y1, (s ? a : b)[1]], r * 0.45, 7)); } } for (const y of [0.012, L / 2, L - 0.012]) for (let k = 0; k < 4; k++) out.push(bar([c[k][0], y, c[k][1]], [c[(k + 1) % 4][0], y, c[(k + 1) % 4][1]], r * 0.55, 8)); return merge(out.map((g) => boxUV(g))); };
/** a scan brightened or tinted past white (dark scans read as pale pine, light concrete …) */
export const TB = (name, tile, k, o = {}) => memo("g49tb" + name + tile + k + JSON.stringify(o), () => { const m = T(name, tile, { rough: 0.85, ...o, k: "g49tb" + k }).clone(); m.color = new THREE.Color().setRGB(k[0], k[1], k[2], THREE.LinearSRGBColorSpace); return m; });
export const concrete = (tile = 1.2) => TB("concrete_floor_worn_001", tile, [4.6, 4.3, 3.9], { rough: 1, ns: 1.4 });
export const ALU = () => TN("Metal009", 0.3, "#C9CED6", { metal: 0.92, rough: 0.55, ns: 0.25, env: 1.25 });
export const DARKST = () => TN("Metal009", 0.3, "#3A4048", { metal: 0.85, rough: 0.6, ns: 0.3, env: 1.1 });
export const paint = (c, o = {}) => TN("painted_metal_shutter", 0.9, c, { rough: 0.62, ns: 0.12, env: 0.9, ...o });
