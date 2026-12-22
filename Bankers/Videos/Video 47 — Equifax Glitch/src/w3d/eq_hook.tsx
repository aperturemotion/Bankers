// @ts-nocheck
// ★ V47 EquifaxGlitch — HOOK (0–147), builder MAP, rebuilt 2026-12-22: "THE NIGHT MAP FROM ATLANTA" (Timur picked it).
//   "A computer glitch sent wrong credit scores and data on about 4 million Americans."
//   0–14   already moving: a fast low aerial up W Peachtree St, Midtown Atlanta at night (the real street grid, lit towers, sodium street
//          lights, traffic streaks, wet asphalt, haze) toward the Equifax tower's lit EQUIFAX crown.
//   14–18  "glitch": the crown wordmark and the tower's floors stutter (an electrical flicker, 4 f).
//   25→    "sent": a red surge leaves the tower's kerb and races out along the real streets (a fibre glowing red through the asphalt, the
//          street lights flipping red in a running chain), while the camera cranes up and back, tilting down over the city.
//   34–60  "wrong credit scores": one continuous powers-of-ten rise — Midtown → the whole street grid of metro Atlanta (every TIGER road)
//          → I-75 / I-85 / I-20 and the I-285 loop as rivers of light, the red running out along them past the loop, through a thin
//          night cloud deck lit from below.
//   60–94  "and data on about": the night side of the earth (NASA Black Marble lights, real relief, the blue atmosphere at the curved
//          limb): the red front spreads city by city from Atlanta; data arcs leap to 16 cities and land with a burst (64–94).
//   94–147 "4 million Americans": 4,000,000 / SCORES lands over the limb on "4 million"; the lower 48 all red by "Americans" (117);
//          the camera settles into a slow drift to the cut (fund opens on a cut at 147).
//   ONE virtual world (meq_geo): the scene group is scaled by s(f) about the tower so the world camera stays DREF units from its aim
//   at every altitude (see meq_geo). Main's camera = these per-frame raw shots exactly (smoothCam keeps raw shots as authored).
import React, { useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { WIN } from "./windows";
import { Tower } from "./heq_tower";
import { vPose, sAt, altAt, ss, R_E } from "./meq_geo";
import { City } from "./meq_city";
import { Metro, Clouds } from "./meq_metro";
import { Earth, Arcs, Bursts } from "./meq_earth";
import { Counter } from "./meq_count";
import { Dress, TowerDress } from "./meq_dress";
import { pbr } from "./heq_pbr";

export const O_H = [0, 0, 0];
const w0 = WIN().hook;
export const HOOK_TO = w0.end + 8;
// a dim moonlight key (the night is lit by its own practicals), a navy fill
export const LIGHT_H = { target: [0, 0, 0], shadowBox: 30, keyI: 0.32, fillI: 0.3, rimI: 0.22, key: [-30, 40, 20] };

// ── the camera: one raw shot per frame from the virtual path, scaled into the world ──
const worldPose = (f) => { const p = vPose(f), s = sAt(f); return { pos: p.pos.map((v) => v * s), target: p.target.map((v) => v * s), fov: p.fov }; };
export const shotsHook = () => {
  const out = [];
  const p0 = worldPose(-10);
  out.push({ a: -10, b: -10, cut: true, pos: p0.pos, target: p0.target, fov: p0.fov, raw: true });
  for (let f = -9; f <= HOOK_TO; f++) { const p = worldPose(f); out.push({ a: f - 1, b: f, pos: p.pos, target: p.target, fov: p.fov, raw: true }); }
  return out;
};

// ── the air: haze (virtual metres) by altitude; the scene fog (for the tower's own materials) matched to it in world units ──
const HAZE_C = new THREE.Color(0.035, 0.075, 0.15);
const hazeKAt = (alt) => 1 / (1500 + 3.2 * alt);
const Air = ({ f }) => {
  useFrame(({ scene }) => {
    if (f > w0.end) return;   // after the cut the lobby sets its own air
    const s = sAt(f), k = hazeKAt(altAt(f));
    if (scene.fog) { scene.fog.density = k / s; scene.fog.color.copy(HAZE_C); }
    if (scene.background?.isColor) scene.background.copy(HAZE_C);
  }, -2);
  return null;
};

// ── the sky: a dome round the camera (world units, inside the far plane) — the city's hazy navy low down, the black of space above;
//    stars once the camera is in space ──
const SKY_VS = `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const SKY_FS = `uniform vec3 uUp, uHaze; uniform float uSpace; varying vec3 vD;
void main(){ float e = dot(normalize(vD), uUp);
  vec3 low = mix(uHaze * 1.15, vec3(0.006, 0.016, 0.040), smoothstep(-0.02, 0.45, e));
  vec3 sp = vec3(0.0015, 0.003, 0.008);
  gl_FragColor = vec4(mix(low, sp, uSpace), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const STAR_VS = `attribute float aB; uniform float uRes, uSpace; varying float vB; void main(){ vB = aB * uSpace; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = (1.2 + 1.8 * aB) * uRes; }`;
const STAR_FS = `varying float vB; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; gl_FragColor = vec4(vec3(0.75, 0.82, 1.0) * vB * exp(-r * 3.0) * 0.9, 1.0); }`;
const Sky = ({ f }) => {
  const { camera, gl } = useThree();
  const m = useMemo(() => {
    const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 48, 24), new THREE.ShaderMaterial({ vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { uUp: { value: new THREE.Vector3(0, 1, 0) }, uHaze: { value: HAZE_C }, uSpace: { value: 0 } } }));
    sky.renderOrder = -10; sky.frustumCulled = false; sky.userData.noShadow = true;
    const n = 2600, pos = new Float32Array(n * 3), b = new Float32Array(n);
    let sd = 4711; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) { const z = r() * 2 - 1, t = r() * Math.PI * 2, q = Math.sqrt(1 - z * z); pos.set([q * Math.cos(t) * 500, z * 500, q * Math.sin(t) * 500], i * 3); b[i] = Math.pow(r(), 3.2); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("aB", new THREE.BufferAttribute(b, 1));
    const stars = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: STAR_VS, fragmentShader: STAR_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { uRes: { value: 1 }, uSpace: { value: 0 } } }));
    stars.renderOrder = -9; stars.frustumCulled = false; stars.userData.noShadow = true;
    return { sky, stars };
  }, []);
  const alt = altAt(f), sp = ss(30000, 400000, alt);
  const vp = vPose(f).pos, up = new THREE.Vector3(vp[0], vp[1] + R_E, vp[2]).normalize();
  m.sky.material.uniforms.uUp.value.copy(up); m.sky.material.uniforms.uSpace.value = sp;
  m.stars.material.uniforms.uSpace.value = sp; m.stars.material.uniforms.uRes.value = gl.getDrawingBufferSize(new THREE.Vector2()).y / 1920;
  m.sky.position.copy(camera.position); m.stars.position.copy(camera.position);
  return (<><primitive object={m.sky} /><primitive object={m.stars} /></>);
};

// ── "glitch" (14): the crown wordmark and the floors stutter — an electrical flicker of the tower's own lights (4 frames) ──
const CROWN = { 14: 0.08, 15: 1.0, 16: 0.0, 17: 0.55, 18: 1.15 };
const GLASS = { 14: 0.35, 15: 0.85, 16: 0.18, 17: 0.7, 18: 0.9 };
const TowerLights = ({ f, root }) => {
  useFrame(() => {
    const g = root.current; if (!g) return;
    g.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      if (!m || Array.isArray(m)) return;
      if (o.geometry?.type === "TextGeometry") {
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        const bb = o.geometry.boundingBox;
        if (bb.max.x - bb.min.x > 8) { const k = CROWN[f] ?? 1; m.emissiveIntensity = 1.25 * k; m.color.setScalar(k < 0.3 ? 0.3 : 1); }
      } else if (m.userData?.meqGlass || (m.emissiveMap && Math.abs(m.emissiveIntensity - 0.95) < 1e-6)) {
        m.userData.meqGlass = true; m.emissiveIntensity = 0.95 * (GLASS[f] ?? 1);
      }
    });
  }, -1);
  return null;
};
// a few floors go fully dark for the flicker's worst frames (dark film just outside the front glass)
const DarkFloors = ({ f }) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: "#02050B", transparent: true, opacity: 0.88, fog: true }), []);
  if (!(f === 14 || f === 16 || f === 17)) return null;
  const floors = f === 17 ? [7, 8] : [3, 4, 7, 8, 11];
  return (<group>{floors.map((k) => <mesh key={k} material={m} position={[0, 8 + k * 4 + 2.2, 15.06]} userData={{ noShadow: true }}><planeGeometry args={[35.8, 3.0]} /></mesh>)}</group>);
};
const Plaza = () => {
  const mats = useMemo(() => ({ pave: pbr("concrete_pavement", { tile: 2.4, world: true, tint: "#7E8691", wet: 0.35 }), gran: pbr("granite_tile", { tile: 1.4, world: true, tint: "#8C929B" }) }), []);
  return (
    <group>
      <mesh material={mats.pave} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 11]} userData={{ noShadow: true }}><planeGeometry args={[60, 74]} /></mesh>
      {[[0, 48, 60, 0.35], [0, -26, 60, 0.35]].map(([x, z, w, d], i) => <mesh key={i} material={mats.gran} position={[x, 0.12, z]} userData={{ noShadow: true }}><boxGeometry args={[w, 0.16, d]} /></mesh>)}
      {[[-30, 11], [30, 11]].map(([x, z], i) => <mesh key={"s" + i} material={mats.gran} position={[x, 0.12, z]} userData={{ noShadow: true }}><boxGeometry args={[0.35, 0.16, 74]} /></mesh>)}
    </group>
  );
};

const Scene = ({ f }) => {
  const root = React.useRef();
  if (f > w0.end) return null;   // fund opens on its cut at 147 (its first new picture is 148)
  const s = sAt(f), p = vPose(f), alt = altAt(f);
  const camV = p.pos, hk = hazeKAt(alt);
  // what draws at this altitude
  const cityOn = alt < 9000, metroOn = alt > 150 && alt < 520000, earthOn = alt > 9000;
  const lampOp = 1 - ss(2500, 7000, alt), groundOp = 1 - ss(1800, 5000, alt);
  const metroFade = 1 - ss(70000, 190000, alt);   // rev 3: the metro map hands over before it minifies into a glow
  return (
    <group>
      <Air f={f} />
      <Sky f={f} />
      <group scale={[s, s, s]}>
        {cityOn && (
          <group ref={root}>
            <Tower mode="night" />
            <TowerDress />
            <DarkFloors f={f} />
            <TowerLights f={f} root={root} />
            <City f={f} s={s} fov={p.fov} hazeK={hk} hazeC={HAZE_C} lampOp={lampOp} groundOp={groundOp} flat={1 - ss(4500, 9000, alt)} fib={1 - ss(450, 1300, alt)} />
            {alt < 6000 && <Dress f={f} s={s} hazeK={hk} hazeC={HAZE_C} flat={1 - ss(4500, 9000, alt)} carsOn={alt < 3000} />}
          </group>
        )}
        {metroOn && <Metro f={f} fade={metroFade} camV={camV} alt={alt} over={!cityOn} hazeK={hk} />}
        {alt > 900 && alt < 90000 && <Clouds f={f} fade={ss(900, 2500, alt) * (1 - ss(16000, 40000, alt))} camV={camV} />}
        {earthOn && <Earth f={f} fade={1} camV={camV} hole={metroOn ? metroFade : 0} />}
        {f >= 64 && <Arcs f={f} fovDeg={p.fov} fade={1} />}
        {f >= 70 && <Bursts f={f} fade={1} />}
      </group>
      <Counter f={f} />
    </group>
  );
};
const lightGain = () => 1;
export const ST = { id: "hook", origin: O_H, from: w0.start - 8, to: HOOK_TO, light: LIGHT_H, lightGain, shots: shotsHook, Scene, sfx: () => [{ s: "meq_surge", at: 14, dur: 22, fade: 6 }, { s: "meq_rise", at: 25, dur: 60, fadeIn: 8, fade: 20 }] };
