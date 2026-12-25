// @ts-nocheck
// ★ V49 builder A — THE WET STREET in front of the theater: asphalt with puddles and real mirror images (a half-size mirror pass of the lit scene, smeared
//   by the wet film), kerb and wet paving, old brick neighbours with shops and fire escapes, lamp posts, brass posts with velvet ropes, drizzle, steam, night
//   sky with two slow premiere searchlights.
import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Mesher, Lm, mats, rb, mould, txt, canvasTex, rnd, tx, softTex, smokeTex, addM, Add } from "./a49_kit";
import { FR, TM, bulbK, sst } from "./a49_lay";

// ── the mirror pass ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const RT = { t: null, m: new THREE.Matrix4() };
const rt = () => (RT.t ??= (() => { const t = new THREE.WebGLRenderTarget(540, 960, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); return t; })());
/** draws the scene from under the street (camera mirrored about y = h) into a texture before every frame; shadows are drawn once per frame, here */
export const Mirror = ({ on, h = FR.street }) => {
  const { gl, scene, camera } = useThree(), vc = useMemo(() => new THREE.PerspectiveCamera(), []);
  useFrame(() => {
    gl.shadowMap.autoUpdate = true; if (!on) return;
    camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements, p = new THREE.Vector3(e[12], e[13], e[14]), d = new THREE.Vector3(-e[8], -e[9], -e[10]);
    vc.fov = camera.fov; vc.aspect = camera.aspect; vc.near = 0.05; vc.far = 400; vc.updateProjectionMatrix(); vc.position.set(p.x, 2 * h - p.y, p.z); vc.up.set(0, -1, 0); vc.lookAt(p.x + d.x, 2 * h - p.y - d.y, p.z + d.z); vc.updateMatrixWorld(true);
    RT.m.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    const hid = []; scene.traverse((o) => { if (o.userData?.noMirror && o.visible) { hid.push(o); o.visible = false; } });
    const was = gl.getRenderTarget(); gl.setRenderTarget(rt()); gl.clear(); gl.render(scene, vc); gl.setRenderTarget(was); hid.forEach((o) => { o.visible = true; });
    gl.shadowMap.autoUpdate = false;   // the main draw of this frame uses the shadow maps just made
  }, -0.5);
  useLayoutEffect(() => () => { gl.shadowMap.autoUpdate = true; }, [gl]);
  return null;
};
const NOISE = `
float a49h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float a49n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(a49h(i), a49h(i + vec2(1.0, 0.0)), f.x), mix(a49h(i + vec2(0.0, 1.0)), a49h(i + vec2(1.0, 1.0)), f.x), f.y); }
vec2 a49rip(vec2 p, float t){ vec2 o = vec2(0.0); for (int k = 0; k < 2; k++) { vec2 q = p * (k == 0 ? 3.1 : 4.7) + float(k) * 17.3, c = floor(q); float h = a49h(c + 3.7), u = fract(t * 0.032 + h); vec2 w = q - c - vec2(0.3 + 0.4 * a49h(c + 9.1), 0.3 + 0.4 * a49h(c + 5.3)); float d = length(w), r = u * 0.42; o += (w / max(d, 0.02)) * sin((d - r) * 60.0) * exp(-pow((d - r) * 16.0, 2.0)) * (1.0 - u) * step(0.25, h); } return o; }`;
/** wet ground: the PBR map darkened by water, puddles by noise, mirror image sharp in puddles and smeared upright on the rough film */
const wetMat = (name, tile, o = {}) => {
  const m = new THREE.MeshStandardMaterial({ map: tx(name, "diff", tile), normalMap: tx(name, "nor_gl", tile), roughnessMap: tx(name, "rough", tile), color: o.color ?? "#FFFFFF", roughness: 0.7, metalness: 0 }); m.normalScale.setScalar(o.ns ?? 1);
  const u = (m.userData.u = { tRef: { value: rt().texture }, uRm: { value: RT.m }, uT: { value: 0 }, uPud: { value: o.pud ?? 0.5 }, uGain: { value: o.gain ?? 1 } });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <project_vertex>", "#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vWp; uniform sampler2D tRef; uniform mat4 uRm; uniform float uT; uniform float uPud; uniform float uGain; float gPud;${NOISE}`)
      .replace("#include <color_fragment>", "#include <color_fragment>\n{ vec2 q = vWp.xz; float n = 0.62 * a49n(q * vec2(0.55, 0.33)) + 0.26 * a49n(q * 1.7 + 7.1) + 0.12 * a49n(q * 5.3); gPud = smoothstep(uPud, uPud + 0.14, n); diffuseColor.rgb *= mix(0.42, 0.2, gPud); }")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor * 0.62, 0.06, gPud);")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize(vNormal), gPud * 0.97));")
      .replace("#include <opaque_fragment>", `{ vec3 nW = inverseTransformDirection(normal, viewMatrix), V = normalize(cameraPosition - vWp); vec4 rp = uRm * vec4(vWp, 1.0); vec2 r = rp.xy / rp.w; float dist = length(cameraPosition - vWp);
        vec2 rip = a49rip(vWp.xz, uT) * smoothstep(13.0, 3.0, dist); r += vec2(nW.x, nW.z * 0.6) * mix(0.042, 0.007, gPud) + rip * mix(0.004, 0.016, gPud);
        float fr = 0.10 + 0.90 * pow(1.0 - clamp(V.y, 0.0, 1.0), 2.6), sp = mix(0.060, 0.008, gPud), lod = mix(1.7, 0.0, gPud); vec3 acc = vec3(0.0); float ws = 0.0;
        for (int i = -5; i <= 5; i++) { float t = float(i) / 5.0, w = 1.0 - 0.75 * t * t; vec3 c = textureLod(tRef, r + vec2(0.004 * sin(float(i) * 2.4) * (1.0 - gPud), t * sp), lod).rgb; acc += min(c, vec3(5.0)) * w; ws += w; } acc /= ws;
        outgoingLight = outgoingLight * (1.0 - 0.6 * fr) + acc * fr * mix(1.45, 1.6, gPud) * uGain; }\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => "a49wet"; return m;
};
const flat = (w, d) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w, u.getY(i) * d); return g; };
export const Ground = ({ f }) => {
  const o = useMemo(() => { const a = wetMat("asphalt_02", 3.1, { ns: 1.5, pud: 0.44, color: "#9FB0CC" }), p = wetMat("concrete_pavement", 1.7, { ns: 1.3, pud: 0.62, color: "#B9AFA6", gain: 0.85 }); return { a, p, ga: flat(30, 44), gp: flat(30, 6.1), ge: flat(6.6, 0.9) }; }, []);
  o.a.userData.u.uT.value = f; o.p.userData.u.uT.value = f; const nm = { noMirror: true };
  const k = useMemo(() => { const m = new Mesher(); rb(m, "granite", [0, FR.street / 2 - 0.005, FR.curb - 0.08], [30, 0.15, 0.17], "#B8C0CE", { rad: 0.02 }); for (let i = 0; i < 17; i++) m.box("rubber", [-14 + i * 1.75, FR.street / 2, FR.curb - 0.08], [0.012, 0.152, 0.174], "#1A1E26");
    // a cast manhole cover and a gutter grate, both real relief
    const mh = [1.05, FR.street + 0.004, 19.4]; m.cyl("iron", mh, 0.36, 0.012, "#8A929E", { seg: 30 }); for (let r = 1; r < 5; r++) m.add("iron", new THREE.TorusGeometry(r * 0.075, 0.009, 5, 30), Lm([mh[0], mh[1] + 0.008, mh[2]], [1, 1, 1], [Math.PI / 2, 0, 0]), "#A7AFBA"); for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; m.box("iron", [mh[0] + 0.2 * Math.cos(a), mh[1] + 0.008, mh[2] + 0.2 * Math.sin(a)], [0.24, 0.012, 0.016], "#A7AFBA", { ry: -a }); }
    for (let i = 0; i < 9; i++) m.box("iron", [-0.82 + i * 0.045, FR.street + 0.006, FR.curb + 0.24], [0.02, 0.012, 0.36], "#7A828E"); return m.build(mats()); }, []);
  // the lane's old centre line and a worn crossing, painted on the asphalt (6 mm up)
  const paint = useMemo(() => canvasTex("a49_paint", 512, 2048, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 6; i++) { c.fillStyle = "rgba(226,214,184,0.8)"; c.fillRect(w * 0.42, i * (h / 6) + 40, w * 0.16, h / 12); } c.globalCompositeOperation = "destination-out"; for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(0,0,0,${0.3 + 0.6 * rnd(i)})`; const r = 1 + 6 * rnd(i * 3); c.beginPath(); c.ellipse(rnd(i * 5) * w, rnd(i * 7) * h, r, r * (0.5 + rnd(i * 9)), 0, 0, 7); c.fill(); } }), []);
  const pm = useMemo(() => new THREE.MeshStandardMaterial({ map: paint, transparent: true, depthWrite: false, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }), []);
  return (<group>
    <mesh geometry={o.ga} material={o.a} position={[0, FR.street, FR.curb + 22]} receiveShadow userData={nm} /><mesh geometry={o.gp} material={o.p} position={[0, 0, FR.curb - 3.05 - 0.17]} receiveShadow userData={nm} /><mesh geometry={o.ge} material={o.p} position={[0, 0.001, -0.4]} userData={nm} />
    <mesh geometry={useMemo(() => flat(1, 1), [])} scale={[0.95, 1, 24]} position={[0.0, FR.street + 0.004, 22]} material={pm} userData={{ ...nm, noShadow: true }} renderOrder={1} />
    <primitive object={k} />
  </group>);
};

// ── the neighbours, lamp posts, rope line ─────────────────────────────────────────────────────────────────────────────────────
const winTex = () => canvasTex("a49_wins", 2048, 1024, (c, w, h) => { for (let i = 0; i < 8; i++) { const X = i * 256, on = i < 4; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, on ? ["#B9823F", "#D29A50", "#9A6A34", "#C78A4A"][i] : "#0C1626"); g.addColorStop(1, on ? "#7A4C22" : "#152339"); c.fillStyle = g; c.fillRect(X, 0, 256, h); if (on) { c.fillStyle = "rgba(60,28,12,0.6)"; for (let k = 0; k < 6; k++) { c.fillRect(X + k * 11, 0, 7, h); c.fillRect(X + 249 - k * 11, 0, 7, h); } c.fillStyle = "rgba(30,16,8,0.75)"; if (i % 2) { c.fillRect(X + 90, 640, 80, 384); c.beginPath(); c.arc(X + 130, 600, 40, 0, 7); c.fill(); } else { c.fillRect(X + 70, 780, 130, 18); c.fillRect(X + 120, 560, 14, 230); c.beginPath(); c.moveTo(X + 80, 580); c.lineTo(X + 175, 580); c.lineTo(X + 150, 480); c.lineTo(X + 105, 480); c.fill(); } } else { c.fillStyle = "rgba(120,160,220,0.10)"; c.beginPath(); c.moveTo(X, 0); c.lineTo(X + 170, 0); c.lineTo(X, 640); c.fill(); c.fillStyle = "rgba(200,190,170,0.16)"; c.fillRect(X, 0, 256, 200 + 260 * rnd(i * 7)); } } });
const shopTex = () => canvasTex("a49_shops", 2048, 1024, (c, w, h) => { ["BAKERY", "BOOKS"].forEach((s, k) => { const X = k * 1024; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#F0C27E"); g.addColorStop(1, "#9A6230"); c.fillStyle = g; c.fillRect(X, 0, 1024, h); for (let r = 0; r < 4; r++) { c.fillStyle = "#4A2A14"; c.fillRect(X + 40, 330 + r * 180, 944, 18); for (let i = 0; i < 26; i++) { const x = X + 50 + i * 36, q = rnd(i * 3 + r * 31 + k * 77), hh = k ? 90 + 40 * q : 40 + 34 * q; c.fillStyle = k ? ["#1F4E79", "#7C2E2A", "#C8A24A", "#2E5E4A", "#5A3A66", "#D8D0BE"][Math.floor(q * 6)] : ["#B9772E", "#D69A4C", "#8A5220", "#E0B06A"][Math.floor(q * 4)]; if (k) c.fillRect(x, 330 + r * 180 - hh, 28, hh); else { c.beginPath(); c.ellipse(x + 16, 330 + r * 180 - hh / 2, 22, hh / 2, 0, 0, 7); c.fill(); } } } txt(c, s, X + 512, 170, 150, { w: 800, color: "#5A1F14" }); }); });
/** one lamp post at (lx, lz); lit = its globes glow */
export const lampPost = (m, lx, lz, lit = true) => { const y = FR.street; m.cyl("iron", [lx, y + 0.18, lz], 0.2, 0.36, "#8A97AC", { seg: 12, rt: 0.7 }); m.cyl("iron", [lx, y + 0.42, lz], 0.13, 0.14, "#8A97AC", { seg: 12 }); m.cyl("iron", [lx, y + 2.1, lz], 0.07, 3.4, "#8A97AC", { seg: 12, rt: 0.75 }); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; m.cyl("iron", [lx + 0.066 * Math.cos(a), y + 1.2, lz + 0.066 * Math.sin(a)], 0.012, 1.5, "#8A97AC", { seg: 5 }); } m.sph("iron", [lx, y + 3.82, lz], 0.1, "#8A97AC", { seg: 10 }); rb(m, "iron", [lx, y + 3.9, lz], [0.9, 0.05, 0.05], "#8A97AC"); for (const o of [-0.45, 0.45]) { m.cyl("iron", [lx + o, y + 4.0, lz], 0.05, 0.16, "#8A97AC", { seg: 10 }); m.sph(lit ? "lit" : "glass", [lx + o, y + 4.24, lz], 0.17, "#FFDFA8", { seg: 16 }); m.sph("iron", [lx + o, y + 4.43, lz], [0.08, 0.05, 0.08], "#8A97AC", { seg: 8 }); } };
const town = () => {
  const m = new Mesher();
  for (const s of [-1, 1]) {
    const x0 = 5.42, W = 7, z = 0.9, H = s < 0 ? 13.5 : 15.2, mt = s < 0 ? "brick" : "brickD", cx = s * (x0 + W / 2);
    m.box(mt, [cx, H / 2 + 1.7, z - 0.4], [W, H - 3.4, 0.8], "#FFFFFF", { metric: true }); m.box(mt, [s * (x0 + 0.15), H / 2, z / 2 - 0.1], [0.3, H, z + 0.2], "#D8D0C8", { metric: true });
    mould(m, "terra", s < 0 ? -x0 - W : x0, s < 0 ? -x0 : x0 + W, H, z, [[0, 0.2, 0.2], [0.2, 0.44, 0.42], [0.44, 0.56, 0.5]], "#C7B49A"); for (let i = 0; i < 22; i++) rb(m, "terra", [s * (x0 + 0.2 + i * 0.32), H - 0.16, z + 0.14], [0.14, 0.24, 0.26], "#C7B49A", { rad: 0.02 });
    for (let fl = 0; fl < 4; fl++) for (let i = 0; i < 4; i++) { const x = s * (x0 + 0.86 + i * 1.62), y = 5.6 + fl * 2.45, q = rnd(fl * 7 + i * 3 + (s < 0 ? 0 : 50)), cell = q < 0.45 ? Math.floor(q * 8.8) : 4 + Math.floor(q * 3.99); if (y > H - 1.4) continue;
      m.quad("wins", [x, y, z + 0.012], 0.92, 1.62, "#FFFFFF", [cell / 8, 0, (cell + 1) / 8, 1]); for (const [a, b, c, d] of [[0, 0.86, 1.16, 0.2], [0, -0.88, 1.2, 0.12]]) rb(m, "terra", [x + a, y + b, z + 0.06], [c, d, 0.2], "#C7B49A", { rad: 0.02 }); for (const o of [-0.47, 0.47]) rb(m, "iron", [x + o, y, z + 0.04], [0.06, 1.64, 0.08], "#D9CFBD"); rb(m, "iron", [x, y, z + 0.05], [0.94, 0.06, 0.07], "#D9CFBD"); rb(m, "iron", [x, y + 0.4, z + 0.04], [0.03, 0.8, 0.04], "#D9CFBD"); }
    // shop front with awning
    m.quad("shops", [s * (x0 + 1.75), 1.75, z + 0.02], 2.9, 2.3, "#FFFFFF", s < 0 ? [0, 0, 0.5, 1] : [0.5, 0, 1, 1]); rb(m, "wood", [s * (x0 + 1.75), 0.3, z + 0.06], [3.2, 0.6, 0.2], "#FFFFFF"); for (const o of [-1.52, -0.5, 0.5, 1.52]) rb(m, "wood", [s * (x0 + 1.75) + o, 1.7, z + 0.08], [0.1, 2.6, 0.16], "#FFFFFF"); rb(m, "navy", [cx, 3.3, z + 0.1], [W, 0.56, 0.24], "#FFFFFF");
    for (let i = 0; i < 16; i++) m.box("velvet", [s * (x0 + 0.2) + s * i * 0.21, 2.78, z + 0.66], [0.205, 0.04, 1.2], i % 2 ? "#E9E2D2" : "#24549A", { r: [0.42, 0, 0], metric: true });
    // the rest of the ground floor: brick piers, a boarded service door, a rolled shutter in its frame, a wall lamp, a drain pipe foot
    m.box(mt, [s * (x0 + 5.2), 1.55, z - 0.4], [3.6, 3.1, 0.8], "#E6DDD4", { metric: true }); rb(m, "granite", [s * (x0 + 5.2), 0.22, z + 0.04], [3.6, 0.44, 0.14], "#A9B2C0", { rad: 0.02 });
    rb(m, "terra", [s * (x0 + 4.55), 2.66, z + 0.06], [1.7, 0.16, 0.22], "#C7B49A", { rad: 0.02 }); for (let i = 0; i < 24; i++) rb(m, "iron", [s * (x0 + 4.55), 0.5 + i * 0.09, z + 0.03 + 0.012 * (i % 2)], [1.44, 0.084, 0.05], "#8C98AC", { rad: 0.012 }); for (const o of [-0.76, 0.76]) rb(m, "iron", [s * (x0 + 4.55) + o, 1.5, z + 0.06], [0.08, 2.24, 0.14], "#6E7A90");
    rb(m, "wood", [s * (x0 + 6.2), 1.25, z + 0.03], [0.92, 2.1, 0.08], "#FFFFFF", { rad: 0.01 }); for (const [a, b] of [[0.72, 0.62], [1.72, 0.86]]) rb(m, "wood", [s * (x0 + 6.2), a, z + 0.08], [0.62, b, 0.03], "#C8B8A8", { rad: 0.01 }); for (const o of [-0.52, 0.52]) rb(m, "terra", [s * (x0 + 6.2) + o, 1.3, z + 0.07], [0.12, 2.24, 0.18], "#C7B49A", { rad: 0.02 }); rb(m, "terra", [s * (x0 + 6.2), 2.46, z + 0.08], [1.2, 0.16, 0.22], "#C7B49A", { rad: 0.02 });
    m.cyl("iron", [s * (x0 + 5.5), 2.3, z + 0.2], 0.03, 0.34, "#8A97AC", { r: [Math.PI / 2, 0, 0], seg: 8 }); m.sph("lit", [s * (x0 + 5.5), 2.2, z + 0.36], 0.1, "#FFDFA8", { seg: 12 });
    // a fire escape: platforms, rails, a zig-zag ladder
    const fx = s * (x0 + 1.67); for (const y of [6.6, 9.05, 11.5]) { if (y > H - 1) continue; rb(m, "iron", [fx, y, z + 0.5], [2.5, 0.05, 0.9]); for (let i = 0; i < 13; i++) rb(m, "iron", [fx - 1.2 + i * 0.2, y + 0.45, z + 0.94], [0.02, 0.86, 0.02]); for (const h of [0.45, 0.88]) rb(m, "iron", [fx, y + h, z + 0.94], [2.5, 0.035, 0.035]); for (const o of [-0.22, 0.22]) rb(m, "iron", [fx + 0.1 * s + o, y - 1.2, z + 0.55], [0.04, 2.9, 0.05], "#FFFFFF", { r: [0, 0, 0.5 * (y > 7 && y < 10 ? -1 : 1)] }); }
    m.cyl("iron", [s * (x0 + 0.1), H / 2, z + 0.12], 0.06, H - 0.6, "#5C6470", { seg: 10 });
    // lamp posts at the kerb
    for (const [lx, lz] of [[s * 4.15, 6.1], [s * 4.35, 15.5]]) { if (s > 0 && lz > 10) continue; lampPost(m, lx, lz); } 
  }
  return m;
};
export const ROPE = { x: 0.98, z0: 6.7, dz: 1.55, n: 5 };
const ropes = () => {
  const m = new Mesher(), y = FR.street; for (const s of [-1, 1]) for (let i = 0; i < ROPE.n; i++) { const z = ROPE.z0 + i * ROPE.dz, x = s * ROPE.x; m.cyl("brass", [x, y + 0.015, z], 0.16, 0.03, "#FFFFFF", { seg: 20 }); m.cyl("brass", [x, y + 0.045, z], 0.1, 0.035, "#FFFFFF", { seg: 18, rt: 0.5 }); m.cyl("brass", [x, y + 0.49, z], 0.024, 0.92, "#FFFFFF", { seg: 12 }); m.cyl("brass", [x, y + 0.93, z], 0.036, 0.06, "#FFFFFF", { seg: 12 }); m.sph("giltS", [x, y + 1.0, z], 0.043, "#FFFFFF", { seg: 12 });
    if (i < ROPE.n - 1) { const pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push(new THREE.Vector3(x, y + 0.92 - 0.26 * 4 * t * (1 - t), z + 0.04 + t * (ROPE.dz - 0.08))); } m.add("velvet", new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.021, 8), new THREE.Matrix4(), "#2A56B8", { metric: true }); } }
  return m;
};
export const Town = () => { const g = useMemo(() => { const M = { ...mats() }; const mk = (t) => { const q = new THREE.MeshBasicMaterial({ map: t, vertexColors: true, color: new THREE.Color("#FFFFFF").multiplyScalar(0.7) }); q.userData = { cast: false, recv: false }; return q; }; M.wins = mk(winTex()); M.shops = mk(shopTex()); const a = town().build(M), b = ropes().build(M); const q = new THREE.Group(); q.add(a, b); return q; }, []);
  return <><primitive object={g} />{[-1, 1].flatMap((s) => [[s * 4.15, 6.1], [s * 4.35, 15.5]].filter(([x, z]) => !(x > 0 && z > 10)).map(([x, z], i) => <Add key={s + "_" + i} p={[x, 4.1, z + 0.1]} s={[2.6, 2.2, 1]} map={softTex()} color="#FFB868" o={0.5} order={5} />))}</>; };

// ── sky, searchlights, drizzle, steam ───────────────────────────────────────────────────────────────────────────────────────
const skyTex = () => canvasTex("a49_sky", 2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#02050E"); g.addColorStop(0.32, "#071230"); g.addColorStop(0.47, "#15264E"); g.addColorStop(0.5, "#22335A"); g.addColorStop(1, "#0A1428"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const x = rnd(i * 3.3) * w, y = h * (0.16 + 0.33 * Math.pow(rnd(i * 5.1), 0.7)), r = 30 + 130 * rnd(i * 7.7), k = rnd(i * 2.1); for (const o of [-w, 0, w]) { const q = c.createRadialGradient(x + o, y, 0, x + o, y, r); q.addColorStop(0, k > 0.5 ? "rgba(58,76,120,0.10)" : "rgba(6,10,24,0.16)"); q.addColorStop(1, "rgba(40,56,96,0)"); c.fillStyle = q; c.save(); c.translate(0, y * 0.55); c.scale(1, 0.45); c.fillRect(x + o - r, y - r, 2 * r, 2 * r); c.restore(); } } });
const beamTex = () => canvasTex("a49_beam", 128, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, u = Math.abs(x / w - 0.5) * 2, g = Math.pow(1 - u, 1.7) * Math.pow(v, 1.5), k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * g; } c.putImageData(im, 0, 0); });
export const Sky = ({ f }) => { const m = useMemo(() => new THREE.MeshBasicMaterial({ map: skyTex(), side: THREE.BackSide, fog: false, depthWrite: false }), []), bg = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-0.4, 0, 0, 0.4, 0, 0, 5.5, 60, 0, -5.5, 60, 0], 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; }, []), bm = useMemo(() => addM({ map: beamTex(), color: "#8FB4F2", opacity: 0.3 }), []);
  return <group><mesh material={m} scale={[-1, 1, 1]} userData={{ noShadow: true }}><sphereGeometry args={[260, 40, 24]} /></mesh>{[-1, 1].map((s) => <mesh key={s} geometry={bg} material={bm} position={[s * 4.6, 13, -9]} rotation={[-0.15, 0, -s * (0.16 + 0.12 * Math.sin(f / 46 + s))]} userData={{ noShadow: true }} renderOrder={1} />)}</group>; };
const RN = 1500;
export const Rain = ({ f }) => {   // drizzle: short soft streaks falling at 7 m/s, each on its own loop, thin and faint, denser in the marquee's light
  const o = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(RN * 12), 3)); const u = new Float32Array(RN * 8), ix = []; for (let i = 0; i < RN; i++) { u.set([0, 0, 1, 0, 1, 1, 0, 1], i * 8); ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); } g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); g.setIndex(ix); const t = canvasTex("a49_drop", 16, 128, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * Math.sin((Math.PI * (x + 0.5)) / w) * Math.sin((Math.PI * (y + 0.5)) / h); } c.putImageData(im, 0, 0); }); const m = addM({ map: t, color: "#B9CCEE", opacity: 0.2, fog: true }); const e = new THREE.Mesh(g, m); e.frustumCulled = false; e.renderOrder = 6; e.userData = { noShadow: true, noMirror: true }; return { e, g }; }, []);
  const P = o.g.attributes.position.array; for (let i = 0; i < RN; i++) { const x = (rnd(i * 3.1) - 0.5) * 13, z = 3.6 + rnd(i * 5.3) * 27, H = 11, v = 0.21 + 0.05 * rnd(i * 9.9), y = ((((rnd(i * 7.7) * H - f * v) % H) + H) % H) - 0.1, L = 0.17, w = 0.0045, dx = 0.03; P.set([x - w, y, z, x + w, y, z, x + w + dx, y + L, z, x - w + dx, y + L, z], i * 12); }
  o.g.attributes.position.needsUpdate = true; return <primitive object={o.e} />;
};
export const Steam = ({ f }) => { const t = smokeTex(); return <>{[[1.05, 19.4, 0], [-3.6, 8.3, 40], [3.7, 10.6, 77], [-3.2, 24, 25]].flatMap(([x, z, o], j) => [0, 1, 2, 3].map((i) => { const u = (((f + o + i * 34) % 136) + 136) % 136 / 136, r = 0.7 + 2.4 * u; return <Add key={j + "_" + i} p={[x + 0.35 * Math.sin(u * 3 + j) * u * 2, FR.street + 0.2 + 3.4 * u, z]} r={[0, 0, u * 0.9 + i * 1.7 + j]} s={[r, r * 1.15, 1]} map={t} color={j % 2 ? "#D08A4C" : "#B09A8C"} o={0.15 * Math.sin(Math.PI * Math.pow(u, 0.7))} order={6} />; }))}</>; };
export { town as _town, ropes as _ropes };
