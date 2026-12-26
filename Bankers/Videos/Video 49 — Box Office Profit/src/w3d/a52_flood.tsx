// @ts-nocheck
// ★ V49 HOOK v3 — THE FLOOD: thousands of $100 bills through the torn screen, the gold light behind them, the hall's lights of release night.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Add, softTex, rnd } from "./a49_kit";
import { img, FRedraw } from "./f49_kit";
import { Screen } from "./a52_screen";
import { House } from "./a52_people";
import { S, RC, BILL, BILLS, NB, billAt, blast, leak, push, BURST, TM, IN0, camFlood, sst, sm, cl, CNT } from "./a52_lay";
const O0 = new THREE.Object3D();
const billMat = () => { const m = new THREE.MeshStandardMaterial({ map: img("bill100.png"), roughness: 0.82, side: THREE.DoubleSide, color: "#DFEFDB", envMapIntensity: 1.6, emissive: "#FFFFFF", emissiveIntensity: 0 });
  m.onBeforeCompile = (s) => { s.uniforms.uF = m.userData.uF; s.uniforms.uG = m.userData.uG; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aB; uniform float uF; varying vec3 vWb;")
      .replace("#include <beginnormal_vertex>", `float bx = position.x * ${(2 / BILL.w).toFixed(3)}, by = position.y * ${(2 / BILL.h).toFixed(3)}, w1 = uF * aB.z + aB.y; float bend = aB.x + 0.34 * sin(w1), rip = 0.10 * sin(bx * 3.4 + w1 * 1.7) , curl = aB.w;
        float bz = ${(BILL.w * 0.5).toFixed(4)} * (bend * bx * bx * 0.62 + rip * bx * 0.6 + curl * by * bx * 0.22), dz = bend * bx * 1.24 + 0.06 * sin(bx * 3.4 + w1 * 1.7) + 0.204 * bx * cos(bx * 3.4 + w1 * 1.7) + curl * by * 0.22;
        vec3 objectNormal = normalize(vec3(-dz, -curl * bx * 0.5, 1.0));`)
      .replace("#include <begin_vertex>", "vec3 transformed = vec3(position.x * (1.0 - 0.16 * bend * bend), position.y, bz);").replace("#include <project_vertex>", "#include <project_vertex>\nvWb = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;");
    // both sides show the face the right way round; paper glows a little when the light stands behind it
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uG; varying vec3 vWb;").replace("#include <map_fragment>", "vec4 tx = texture2D(map, gl_FrontFacing ? vMapUv : vec2(1.0 - vMapUv.x, vMapUv.y)); diffuseColor *= vec4(tx.rgb, 1.0);").replace("#include <emissivemap_fragment>", `{ vec3 Lg = vec3(${RC[0].toFixed(2)}, ${RC[1].toFixed(2)}, ${(S.z - 1).toFixed(2)}) - vWb; float d2 = dot(Lg, Lg), k = abs(dot(normalize(cross(dFdx(vWb), dFdy(vWb))), normalize(Lg))); totalEmissiveRadiance = diffuseColor.rgb * vec3(1.0, 0.84, 0.58) * uG * (0.25 + 0.75 * k) * (0.05 + 12.0 / (12.0 + d2)) + diffuseColor.rgb * vec3(0.13, 0.14, 0.14); }`); };
  m.userData = { uF: { value: 0 }, uG: { value: 0 } }; return m; };
let _I = null;
const inst = () => (_I ??= (() => { const g = new THREE.PlaneGeometry(BILL.w, BILL.h, 9, 2), b = new Float32Array(NB * 4); BILLS.forEach((o, i) => { b[i * 4] = 0.55 * o.b; b[i * 4 + 1] = o.ph; b[i * 4 + 2] = 0.22 + 0.25 * rnd(i * 4.1); b[i * 4 + 3] = (rnd(i * 6.3) - 0.5) * 1.6; }); g.setAttribute("aB", new THREE.InstancedBufferAttribute(b, 4)); const im = new THREE.InstancedMesh(g, billMat(), NB), C = new THREE.Color(); BILLS.forEach((o, i) => { const v = 0.86 + 0.2 * rnd(i * 8.9); im.setColorAt(i, C.setRGB(v, v * (0.98 + 0.03 * rnd(i)), v * (0.94 + 0.06 * rnd(i * 2.2)))); }); im.frustumCulled = false; im.userData = { noShadow: true, noMirror: true }; const ax = BILLS.map((o) => new THREE.Vector3(...o.ax).normalize()), q0 = BILLS.map((o, i) => new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(i * 1.7) * 6.28, rnd(i * 2.9) * 6.28, rnd(i * 5.1) * 6.28))); return { im, ax, q0 }; })());
const _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();
export const Bills = ({ f }) => {
  const I = useMemo(inst, []), cam = camFlood(f), cp = cam.pos; let n = 0; I.im.material.userData.uF.value = f; I.im.material.userData.uG.value = 0.9 * blast(f);
  BILLS.forEach((o, i) => { const p = billAt(o, f); let s = o.s; if (!p || p.z > cp[2] - 0.12) s = 0; else { const d = Math.hypot(p.x - cp[0], p.y - cp[1], p.z - cp[2]); if (d < 0.42) s = 0; } if (!s) { _m.makeScale(0, 0, 0); I.im.setMatrixAt(i, _m); return; } n++; const w = o.near ? 0.45 : 1; _q.setFromAxisAngle(I.ax[i], o.ph + p.t * o.w * w).multiply(I.q0[i]); I.im.setMatrixAt(i, _m.compose(_p.set(p.x, p.y, p.z), _q, _s.set(s, s, s))); });
  I.im.instanceMatrix.needsUpdate = true; return n ? <primitive object={I.im} /> : null;
};
/** what is behind the cloth: a room packed with cash, lit from its heart */
const Vault = ({ f }) => { const m = useMemo(() => new THREE.ShaderMaterial({ uniforms: { t: { value: img("bill100.png") }, f: { value: 0 }, b: { value: 0 } }, vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: `uniform sampler2D t; uniform float f; uniform float b; varying vec2 vP; float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  vec3 lay(vec2 p, float sc, float sd, out float on){ vec2 g = p / sc, i = floor(g), q = fract(g) - 0.5; float a = 6.283 * h1(i + sd), ca = cos(a), sa = sin(a); q += 0.25 * (vec2(h1(i + sd + 3.1), h1(i + sd + 7.7)) - 0.5); q = mat2(ca, -sa, sa, ca) * q; vec2 u = q / vec2(0.86, 0.363) + 0.5; on = step(0.0, u.x) * step(u.x, 1.0) * step(0.0, u.y) * step(u.y, 1.0); return texture2D(t, u, -1.0).rgb * (0.55 + 0.45 * h1(i + sd + 5.0)); }
  void main(){ vec2 c = vP - vec2(${RC[0].toFixed(2)}, ${(RC[1] - S.y).toFixed(2)}); float r = length(c * vec2(0.75, 1.0)); vec3 col = vec3(0.10, 0.07, 0.03); for (int i = 0; i < 4; i++) { float on; vec2 o = vec2(float(i) * 0.37 + 0.013 * f * (float(i) - 1.5), float(i) * 0.21 - 0.02 * f); vec3 l = lay(vP + o, 0.62 + 0.14 * float(i), float(i) * 13.7, on); col = mix(col, l * (0.35 + 0.22 * float(i)), on); }
    vec3 G = vec3(1.0, 0.74, 0.40); col *= mix(vec3(1.0), G, 0.6) * (0.30 + 1.3 * exp(-r * r / 7.0)) * b * 1.4; col += (vec3(1.0, 0.88, 0.64) * 1.3 * exp(-r * r / 1.2) + G * 0.30 * exp(-r * r / 7.0)) * b; gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` }), []); m.uniforms.f.value = f; m.uniforms.b.value = blast(f); return f < BURST - 1 ? null : <mesh position={[0, S.y, S.z - 0.27]} material={m} userData={{ noShadow: true }}><planeGeometry args={[S.w + 0.1, S.h + 0.1]} /></mesh>; };
const Spot = ({ p, t, ...o }) => { const g = useMemo(() => { const q = new THREE.Object3D(); q.position.set(...t); return q; }, []); return <><primitive object={g} /><spotLight position={p} target={g} {...o} /></>; };
export const Flood = ({ f }) => {
  const b = blast(f), pre = f < BURST - 1, beat = CNT.reduce((a, c) => a + (f >= c.at ? Math.exp(-(f - c.at) / 4) : 0), 0), out = 1 - sst(f, BURST - 1, BURST + 5);
  return (<group><FRedraw /><Vault f={f} /><Screen f={f} /><House f={f} /><Bills f={f} />
    {/* the picture's cool light over the heads until it bursts, then the gold from behind; a warm house light behind us shows coats and hair */}
    <Spot p={[0, 5.6, -34.5]} t={[0, -1.4, -14]} angle={1.05} penumbra={1} intensity={(760 + 160 * beat) * out + 1500 * b} distance={60} decay={1.5} color={pre ? "#9CC4FF" : "#FFD49A"} />
    <Spot p={[0, 6.4, -7.2]} t={[0, -1.6, -20]} angle={1.12} penumbra={1} intensity={280} distance={46} decay={1.35} color="#FFE0C0" />
    <Spot p={[0, -1.2, -30.5]} t={[0, 7.5, -35]} angle={1.35} penumbra={1} intensity={300 + 420 * b} distance={34} decay={1.4} color="#FFB060" />
    <Add p={[RC[0], RC[1], S.z + 4.2]} s={[26, 19, 1]} map={softTex()} color="#FFB450" o={0.04 + 0.03 * leak(f) * (pre ? 1 : 0) + 0.26 * b} order={6} />
    <Add p={[RC[0], RC[1], S.z + 1.2]} s={[9, 7, 1]} map={softTex()} color="#FFE0A0" o={pre ? 0 : 0.34 * b} order={6} />
  </group>);
};
