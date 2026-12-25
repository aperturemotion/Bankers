// @ts-nocheck
// ★ V49 builder A — QUESTION "So be honest. Did you think a billion dollars meant a profit? Tell us below."
//   The same penny, a macro: it still spins on the polished rail, slower now, in the edge of the one projector beam, so its two faces read for moments; the lens
//   drifts round it in one slow arc while the empty hall turns behind it as soft discs of light. World scaled × 100 (1 unit = 1 cm); the hall itself is drawn in
//   metres into a small picture, blurred by a round aperture, and stands behind the coin (real parallax, a real shallow focus). Moves to the film's last frame.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { WIN, wAt } from "./windows";
import { Redraw, softTex, smokeTex, Add, addM } from "./q49_kit";
import { HL, COIN, COIN_AT, coinPose, sst, cl } from "./q49_lay";
import { Penny, poseMatrix } from "./q49_coin";
import { hallGroup, rail, railMats, beamGeo, beamMat, Motes } from "./q49_hall";
import { mats } from "./q49_kit";
const O = [0, 0, 0], W0 = WIN().question, K = 100, R = COIN.R * K;
const Q = (() => { const so = wAt("so", W0.start), honest = wAt("honest.", so), profit = wAt("profit?", honest), tell = wAt("tell", profit); return { so, honest, profit, tell }; })();
// the spin: slower than in the hook and easing on, never stopping; phase set so that ONE CENT looks at the lens on "honest."
const RATE = (x) => 0.09 - 0.024 * sst(x, W0.start, W0.end);
const AZ = (f) => ((-41 + 86 * ((f - W0.start) / (W0.end + 9 - W0.start))) * Math.PI) / 180;   // the lens's angle round the coin, one even slow arc
const SPIN = { f0: W0.start - 10, rate: RATE, end: Q.honest + 3, endPsi: AZ(Q.honest + 3) + 0.12, tilt: [9.5, 2.8] };
const DR = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const camAt = (f) => { const a = AZ(f), u = (f - W0.start) / (W0.end + 9 - W0.start), d = 10.9 - 0.75 * u, y = 1.55 + 0.55 * u, d3 = DR(f); return { pos: [d * Math.sin(a) - d3[0], y - d3[1], d * Math.cos(a) - d3[2]], target: [0.04, R - 0.1, 0], fov: 26 }; };

// ── the hall behind, out of focus ───────────────────────────────────────────────────────────────────────────────────────────
const BW = 324, BH = 576;
const Back = ({ f }) => {
  const { gl, camera } = useThree();
  const o = useMemo(() => {
    const s = new THREE.Scene(); s.fog = new THREE.FogExp2("#0A1B3C", 0.014); s.background = new THREE.Color("#040915");
    const sp = (p, t, c, i, a, d) => { const l = new THREE.SpotLight(c, i, 70, a, 1, d); l.position.set(...p); l.target.position.set(...t); s.add(l, l.target); };
    sp([0, 6.2, -33], [0, -1.2, -9], "#7FAEFF", 620, 0.95, 1.55); sp([0, 4.4, -5.6], [0, -1.4, -13], "#E0804A", 95, 1.2, 1.5); sp([0, 3, -3], [0, 4, -40], "#FF8A48", 62, 1.3, 1.1); s.add(new THREE.HemisphereLight("#5470B0", "#301018", 0.7));
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(HL.screen.w, HL.screen.h), new THREE.MeshBasicMaterial({ color: new THREE.Color("#2C58B0").multiplyScalar(0.34), fog: false })); sc.position.set(0, HL.screen.y, HL.screen.z); s.add(sc);
    const gw = new THREE.Mesh(new THREE.PlaneGeometry(27, 17), addM({ map: softTex(), color: "#4A7ED8", opacity: 0.42 })); gw.position.set(0, HL.screen.y, HL.screen.z + 0.6); s.add(gw);
    const bm = [[1, 0.07], [0.72, 0.07], [0.42, 0.08]].map(([k, q]) => { const m = beamMat(q), e = new THREE.Mesh(beamGeo(k), m); e.frustumCulled = false; s.add(e); return m; });
    const cam = new THREE.PerspectiveCamera(), mk = (mip) => new THREE.WebGLRenderTarget(BW, BH, { type: THREE.HalfFloatType, generateMipmaps: mip, minFilter: mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const A = mk(true), B = mk(false), q = new THREE.Scene(), ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: A.texture } }, vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
      fragmentShader: "varying vec2 v; uniform sampler2D t; void main(){ vec3 a = vec3(0.0); float w = 0.0; for (int i = 0; i < 96; i++) { float r = sqrt((float(i) + 0.5) / 96.0), g = float(i) * 2.399963; vec2 o = r * vec2(cos(g) * 1.7778, sin(g)) * 0.026; vec3 c = min(textureLod(t, v + o, 0.6).rgb, vec3(9.0)); float l = max(c.r, max(c.g, c.b)), k = 1.0 + 5.0 * smoothstep(0.6, 3.0, l); a += c * k; w += k; } gl_FragColor = vec4(a / w, 1.0); }" });
    q.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)); return { s, cam, A, B, q, ortho, bm };
  }, []);
  useFrame(({ scene }) => {
    const g = hallGroup(); if (g.parent !== o.s) o.s.add(g); o.bm.forEach((m) => { m.uniforms.f.value = f; });
    camera.updateMatrixWorld(true); const c = o.cam; c.position.copy(camera.position).multiplyScalar(1 / K).add(new THREE.Vector3(...COIN_AT)); c.quaternion.copy(camera.quaternion); c.fov = camera.fov; c.aspect = camera.aspect; c.near = 0.4; c.far = 90; c.updateProjectionMatrix(); c.updateMatrixWorld(true);
    const was = gl.getRenderTarget(), au = gl.shadowMap.autoUpdate; gl.shadowMap.autoUpdate = false; gl.setRenderTarget(o.A); gl.clear(); gl.render(o.s, c); gl.setRenderTarget(o.B); gl.render(o.q, o.ortho); gl.setRenderTarget(was); gl.shadowMap.autoUpdate = au;
  }, -0.5);
  const scene = useThree((s) => s.scene), on = f > W0.start, air = () => { if (on) { scene.background = o.B.texture; scene.fog = null; scene.environmentIntensity = 0.16; } }; air(); useFrame(air, -2);   // only on its own frames: it is mounted 8 frames early, over the track
  React.useEffect(() => () => { scene.environmentIntensity = 0.55; const g = hallGroup(); if (g.parent === o.s) o.s.remove(g); }, [scene]);
  return null;
};
const Scene = ({ f }) => {
  const rg = useMemo(() => { const M = { ...mats(), ...railMats(K, COIN_AT, 0.17) }; M.railW.vertexColors = M.railB.vertexColors = true; const g = rail().build(M); const q = new THREE.Group(); q.add(g); q.scale.setScalar(K); q.position.set(-COIN_AT[0] * K, -COIN_AT[1] * K, -COIN_AT[2] * K); return q; }, []);
  const tg = useMemo(() => new THREE.Object3D(), []), p = coinPose(f, SPIN), up = sst(f, W0.start - 1, W0.start + 24), az = AZ(f);   // the beam's edge finds the coin after the dark
  return (<group>
    <Redraw /><Back f={f} />
    <primitive object={rg} /><primitive object={tg} />
    <group matrixAutoUpdate={false} matrix={poseMatrix(p, [0, 0, 0], K, COIN.R, true)}><Penny order={2} ghost={0.26} /></group>
    <group matrixAutoUpdate={false} matrix={poseMatrix(p, [0, 0, 0], K)}><Penny order={3} /></group>
    <spotLight position={[-19, 31, 27]} target={tg} angle={0.125} penumbra={0.9} intensity={5200 * (0.12 + 0.88 * up)} distance={0} decay={2} color="#FFE3BE" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-camera-near={30} shadow-camera-far={62} />
    <spotLight position={[24, 9, -26]} target={tg} angle={0.3} penumbra={1} intensity={620 * (0.35 + 0.65 * up)} distance={0} decay={2} color="#86B2FF" />
    {/* the beam's own edge, a soft shaft from the upper left that passes behind the coin, and its dust */}
    <group rotation={[0, az, 0]}><Add p={[-3.4, 4.6, -7]} r={[0, 0, 0.62]} s={[4.6, 26, 1]} map={softTex()} color="#7C9CD8" o={0.5 * (0.2 + 0.8 * up)} order={1} /></group>
    <Motes f={f} p={[0, 1.7, -0.5]} box={[9, 4.4, 9]} n={190} size={0.07} o={0.95 * (0.2 + 0.8 * up)} seed={21} color="#FFE8CC" />
    <Motes f={f} p={[0, 2, 0]} box={[14, 6, 14]} n={44} size={0.36} o={0.2 * (0.2 + 0.8 * up)} seed={33} color="#FFE0B8" />
  </group>);
};
export const ST = {
  id: "question", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 1, 0], shadowBox: 5, keyPos: [-8, 13, 11], keyI: 0.02, fillI: 0.1, rimI: 0.05 },
  shots: () => { const L = [{ a: W0.start, b: W0.start, cut: true, raw: true, ...camAt(W0.start) }]; for (let f = W0.start + 1; f <= W0.end + 9; f++) L.push({ a: f - 1, b: f, raw: true, ...camAt(f) }); return L; },
  Scene, sfx: () => [{ s: "n49_coin2", at: W0.start + 2, dur: Math.min(200, W0.end - W0.start - 4), vol: 0.26, fadeIn: 16, fade: 40 }],
};
