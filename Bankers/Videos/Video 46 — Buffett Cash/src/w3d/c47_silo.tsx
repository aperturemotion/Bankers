// @ts-nocheck
// ★ V46 builder C — THE CASH SILO (the film's ONE fill). ★ v2 (2026-12-21, clean style, Timur: "the animations of the cash falling in at 39
//   seconds at the very top near the silo-looking thing can be improved. Have some, ragdoll effect on that. And the $15 billion a year and the
//   golden plate can definitely be changed. But overall, this type of animation style looks good."):
//   · the tank in plain brushed steel (clean palette): a closed shell with ONE tall sight glass in a plain dark-steel frame, flat roof, the
//     receiving hopper; no rivets, no brass scale, no yellow rail, no blue paint;
//   · every bundle TUMBLES PHYSICALLY and deterministically from the frame number (no state between frames — the film renders in chunks):
//     a closed-form ballistic fall (constant horizontal velocity, gravity G) with a constant spin, contact on its course, TWO damped bounces
//     (restitution E), a damped rocking that settles flat, then rest;
//   · the figure on the ONE plate style (clean46 Plate, ink with paper print, Plus Jakarta Sans): "$15B A YEAR" on "$15 billion", then
//     "BEFORE TAX" on "before" — each pops in (expoOut scale, 9 f) and then holds still. No gold.
//   Local frame: the silo's axis at x 0, z 0; the glass faces +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, clamp01, ease, canvasTex } from "./kit";
import { bevelBox } from "./mx";
import { BRK, brickMats } from "./c47_tex";
import { brickGeo } from "./c47_conv";
import { Plate, PAL, expoOut } from "./clean46";

export const SL = { r: 1.5, h: 9.0, g0: 0.75, g1: 8.4, gw: 0.76, zf: 1.52, floor: 0.62 };
export const HOP = { x: -0.6, r: 0.62, h: 0.42 };   // the receiving hopper (a square funnel; r = its top's corner radius), rim at h + 0.5
const HALF = Math.asin((SL.gw / 2 + 0.04) / SL.r);   // the shell's opening half-angle behind the front panel
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    shell: new THREE.MeshStandardMaterial({ color: "#b4b9bf", metalness: 0.55, roughness: 0.4 }),
    ring: new THREE.MeshStandardMaterial({ color: "#9aa0a7", metalness: 0.6, roughness: 0.38 }),
    panel: new THREE.MeshStandardMaterial({ color: PAL.STEEL_DK, metalness: 0.5, roughness: 0.42 }),
    frame: new THREE.MeshStandardMaterial({ color: "#c9ced4", metalness: 0.7, roughness: 0.3 }),
    concrete: new THREE.MeshStandardMaterial({ color: "#9b9fa4", roughness: 0.85 }),
    inner: new THREE.MeshStandardMaterial({ color: "#2a2f35", roughness: 0.95, side: THREE.DoubleSide }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#eef3f7", transparent: true, opacity: 0.1, roughness: 0.05, metalness: 0, envMapIntensity: 1.0, depthWrite: false }),
  };
  return M;
};

// ── the pour. The silo already holds most of the pile (courses below K0 stand there from the start: "its pile"); what the pile EARNS
//    pours in on top, course by course, 2 bundles a course in two lanes 0.34 m apart (wider than a bundle at its largest yaw, so two lanes
//    never touch). Each drops nearly straight down from the throat over its lane and tumbles mostly toward the camera (about x), so a
//    lane's neighbours never cross; the contact frame comes from the fill curve.
const CH = BRK.h + 0.002, NC = Math.floor((SL.g1 - 0.05 - SL.floor) / CH);
export const K0 = Math.floor((5.0 - SL.floor) / CH);   // the level when the pour starts (≈ 5.0 m)
const SLOTS = [];
for (let k = 0; k < NC; k++) for (let j = 0; j < 2; j++) {
  const id = k * 3 + j, odd = k % 2;
  const x = (j - 0.5) * 0.34 + (odd ? 0.02 : -0.02) + (rnd(id * 3.1) - 0.5) * 0.012;
  const z = 1.30 + (rnd(id * 5.7) - 0.5) * 0.02;
  const sgn = (q) => (rnd(q) < 0.5 ? -1 : 1);
  SLOTS.push({
    k, id, x, z, y: SL.floor + k * CH + BRK.h / 2,
    yaw: (rnd(id * 7.3) - 0.5) * 0.12,
    // where it leaves the throat (over its lane, a little behind), its spin rates (rad/f), its tilt at contact, its slide on the bounce
    x0: x + (rnd(id * 1.7) - 0.5) * 0.04, z0: 1.0 + rnd(id * 2.3) * 0.15,
    wx: sgn(id * 4.1) * (0.10 + 0.08 * rnd(id * 6.1)), wz: sgn(id * 4.9) * (0.006 + 0.01 * rnd(id * 8.3)), wy: (rnd(id * 9.7) - 0.5) * 0.012,
    cx: sgn(id * 3.3) * (0.10 + 0.12 * rnd(id * 5.1)), cz: sgn(id * 3.9) * (0.02 + 0.03 * rnd(id * 7.7)),
    slide: (rnd(id * 8.8) - 0.5) * 0.03,
  });
}
const G = 0.0109;           // gravity in m/f² (9.8 m/s² at 30 fps)
const E = 0.15;             // restitution of a bundle landing on bundles (two bounces: hop heights E²·H ≤ 9 cm, E⁴·H); a bundle landing on a still-bouncing one rides on it
const Y0 = SL.h - 0.15;     // the drop's start: under the roof, behind the steel above the glass
const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
// a box tilted by rx (about x) and rz (about z) touches down on its low corner: its centre stands this much higher than when flat
const tiltLift = (rx, rz) => 0.5 * BRK.d * Math.abs(Math.sin(rx)) + 0.5 * BRK.w * Math.abs(Math.sin(rz)) - 0.5 * BRK.h * (1 - Math.cos(rx) * Math.cos(rz));
/** the bundle's pose at frame f (pure function of f): { x, y, z, rx, ry, rz, lift } or null before it leaves the hopper.
 *  base = how far the bundle under it (same lane, course below) is above its own rest right now (it is still bouncing): this one rides on it. */
export const bundlePose = (s, tc, f, base = 0) => {
  const H = Y0 - s.y, T = Math.sqrt((2 * H) / G), t0 = tc - T;
  if (f < t0) return null;
  const v1 = G * T, vb1 = E * v1, d1 = (2 * vb1) / G, vb2 = E * vb1, d2 = (2 * vb2) / G, D = d1 + d2;
  const xc = s.x + s.slide, zc = s.z;   // where it first touches (it then slides `slide` back to its slot while bouncing)
  if (f < tc) {
    // ballistic: constant horizontal velocity from the throat to the contact point, free fall, constant spin
    const u = (f - t0) / T, rem = tc - f;
    const rx = s.cx + s.wx * rem, rz = s.cz + s.wz * rem;
    return { x: s.x0 + (xc - s.x0) * u, z: s.z0 + (zc - s.z0) * u, y: Math.max(Y0 - 0.5 * G * (f - t0) * (f - t0), s.y + base + tiltLift(rx, rz)),
      rx, ry: s.yaw + s.wy * rem, rz, lift: 0 };
  }
  const u = f - tc;
  let y = s.y;
  if (u < d1) y = s.y + vb1 * u - 0.5 * G * u * u;
  else if (u < D) { const w = u - d1; y = s.y + vb2 * w - 0.5 * G * w * w; }
  // the rocking: the contact tilt swings through flat and back, damped, and is gone when the bounces end
  const damp = 1 - smooth(u / (D + 6));
  const rock = Math.cos((Math.PI * u) / Math.max(2, d1)) * damp;
  const rx = s.cx * rock, rz = s.cz * rock, y1 = y + base + tiltLift(rx, rz);
  return { x: xc - s.slide * smooth(u / (D + 4)), z: zc, y: y1, rx, ry: s.yaw, rz, lift: y1 - s.y };
};
let PM = null;
const pileMat = () => (PM ??= new THREE.MeshStandardMaterial({ map: pileTex(), roughness: 0.85, color: "#c9d0c6" }));
// the pile's face: brick ends and long sides in courses, seen through the gaps of the front row
const pileTex = () => { const t = canvasTex("c47_pile", 512, 512, (c, w, h) => {
  c.fillStyle = "#3E4741"; c.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let i = -1; i < 6; i++) {
    const x = i * 100 + (r % 2) * 50 + rnd(r * 13 + i) * 20, y = r * 64;
    c.fillStyle = rnd(r * 7 + i) < 0.5 ? "#D6DECF" : "#C8D2C0"; c.fillRect(x + 3, y + 3, 92 + rnd(i + r) * 20, 58);
    c.fillStyle = "rgba(40,50,45,0.45)"; for (let k = 1; k < 10; k++) c.fillRect(x + 3, y + 3 + k * 5.8, 92, 1);
  }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.25, 1); return t; };
/** the fill curve: frame → the share of courses landed (0 → 1) */
export const fillShare = (f, F0, F1) => ease(f, F0, F1);
export const SiloFill = ({ f, F0, F1 }) => {
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(brickGeo(), brickMats(), SLOTS.length);
    m.frustumCulled = false;
    const col = new THREE.Color();
    SLOTS.forEach((s, i) => { col.setRGB(1, 1, 1).multiplyScalar(0.88 + 0.12 * rnd(s.id + 400)); m.setColorAt(i, col); });
    m.instanceColor.needsUpdate = true;
    return m;
  }, []);
  // contact frames: course k touches down when the curve passes (k + 1)/NC, each bundle ±2 f
  const landOf = useMemo(() => {
    const out = new Array(NC).fill(F1 + 1000);
    for (let k = 0; k < K0; k++) out[k] = -1e9;   // already in the silo
    let k = K0;
    for (let g = F0 - 2; g <= F1 + 2 && k < NC; g += 0.25) { while (k < NC && fillShare(g, F0, F1) >= (k + 1 - K0) / (NC - K0)) { out[k] = g; k++; } }
    return out;
  }, [F0, F1]);
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  let n = 0;
  const lift = [0, 0];   // per lane: how far the bundle just placed (the course below) stands above its rest this frame
  for (const s of SLOTS) {   // SLOTS run course by course upward, so the course below is always placed first
    const j = s.id % 3;
    const p = s.k < K0 ? { x: s.x, y: s.y, z: s.z, rx: 0, ry: s.yaw, rz: 0, lift: 0 } : bundlePose(s, landOf[s.k] + (rnd(s.id * 4.4) - 0.5) * 2, f, lift[j]);
    lift[j] = p && p.lift > 0 ? p.lift : 0;
    if (!p) { mesh.setMatrixAt(n++, zero.clone()); continue; }
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(p.rx, p.ry, p.rz, "YXZ"));
    mesh.setMatrixAt(n++, new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y, p.z), q, new THREE.Vector3(1, 1, 1)));
  }
  mesh.count = n; mesh.instanceMatrix.needsUpdate = true;
  // the pile behind the front row: a brick-faced block whose top follows the landed courses (a continuous rise, never a pop)
  const lvl = SL.floor + K0 * CH + (NC - K0) * CH * fillShare(f - 3, F0, F1);
  pileMat().map.repeat.set(1.25, (lvl - SL.floor) / 0.89);
  return (
    <group>
      <primitive object={mesh} />
      <mesh material={pileMat()} position={[0, SL.floor + (lvl - SL.floor) / 2, 0.55]} scale={[1, lvl - SL.floor, 1]} userData={{ noShadow: true }}><boxGeometry args={[2.0, 1, 1.0]} /></mesh>
    </group>
  );
};

// the figure: two plates of the ONE plate style on a slim steel sign frame standing on the roof (above the incline's head drum, so the
// bundles arcing into the hopper stay in view under it)
export const SIGN = { w: 2.4, y1: SL.h + 3.05, h1: 0.64, y2: SL.h + 2.42, h2: 0.44, z: 0.68 };
const popAt = (f, at, dur = 9) => (f < at ? 0 : expoOut((f - at) / dur));
const Sign = ({ f, at1, at2 }) => {
  const K = mats();
  const s1 = popAt(f, at1), s2 = popAt(f, at2);
  const top = SIGN.y1;
  return (
    <group>
      {/* one slim centred post behind the plates (clear of the hopper and the arc at x ≈ −0.6 … −1.25) */}
      <mesh material={K.panel} position={[0, (SL.h + top) / 2, SIGN.z - 0.07]} geometry={bevelBox(0.08, top - SL.h, 0.08, 0.008, 2)} />
      {s1 > 0.002 && <group position={[0, SIGN.y1, SIGN.z]} scale={[s1, s1, s1]}>
        <Plate id="c49_15b" dark size={[SIGN.w, SIGN.h1]} lines={[{ t: "$15B A YEAR", px: 560, weight: 800, track: 6 }]} />
      </group>}
      {s2 > 0.002 && <group position={[0, SIGN.y2, SIGN.z]} scale={[s2, s2, s2]}>
        <Plate id="c49_btax" dark size={[SIGN.w, SIGN.h2]} lines={[{ t: "BEFORE TAX", px: 520, weight: 700, track: 40 }]} />
      </group>}
    </group>
  );
};

export const Silo = ({ f, F0, F1, at1 = 1e9, at2 = 1e9 }) => {
  const K = mats();
  const geo = useMemo(() => {
    const shell = new THREE.CylinderGeometry(SL.r, SL.r, SL.h - 0.3, 128, 1, true, HALF, Math.PI * 2 - 2 * HALF);
    const inner = new THREE.CylinderGeometry(SL.r - 0.03, SL.r - 0.03, SL.h - 0.3, 96, 1, true, HALF, Math.PI * 2 - 2 * HALF);
    // the seams stop at the front panel (a full ring would cross the glass): gap of ±0.5 rad centred on +z
    const ring = new THREE.TorusGeometry(SL.r + 0.012, 0.022, 10, 128, Math.PI * 2 - 1.0); ring.rotateX(Math.PI / 2); ring.rotateY(-0.5 - Math.PI / 2);
    return { shell, inner, ring };
  }, []);
  const zs = SL.zf, pw = SL.gw / 2 + 0.34;   // the front panel's half width
  return (
    <group>
      {/* the concrete plinth */}
      <mesh material={K.concrete} position={[0, 0.15, 0]}><cylinderGeometry args={[SL.r + 0.3, SL.r + 0.34, 0.3, 96]} /></mesh>
      {/* the shell (open only behind the front panel), its dark inside, three plain seams, the flat roof */}
      <mesh geometry={geo.shell} material={K.shell} position={[0, 0.3 + (SL.h - 0.3) / 2, 0]} />
      <mesh geometry={geo.inner} material={K.inner} position={[0, 0.3 + (SL.h - 0.3) / 2, 0]} userData={{ noShadow: true }} />
      <mesh material={K.inner} position={[0, SL.floor - 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[SL.r - 0.04, 64]} /></mesh>
      {[2.75, 5.2, 7.65].map((y) => <mesh key={y} geometry={geo.ring} material={K.ring} position={[0, y, 0]} />)}
      <mesh material={K.shell} position={[0, SL.h + 0.04, 0]}><cylinderGeometry args={[SL.r + 0.04, SL.r + 0.04, 0.08, 128]} /></mesh>
      {/* the receiving hopper on the roof (under the incline's head drum): a plain square funnel */}
      <group position={[HOP.x, SL.h + 0.08 + HOP.h / 2, 0]}>
        <mesh material={K.panel}><cylinderGeometry args={[HOP.r, HOP.r * 0.62, HOP.h, 4, 1, true, Math.PI / 4]} /></mesh>
        <mesh material={K.inner}><cylinderGeometry args={[HOP.r - 0.02, HOP.r * 0.62 - 0.02, HOP.h - 0.01, 4, 1, true, Math.PI / 4]} /></mesh>
      </group>
      {/* the front panel: two plain dark-steel stiles the full height, a head above the glass and a sill below it */}
      {[-1, 1].map((k) => <mesh key={k} material={K.panel} position={[k * (SL.gw / 2 + 0.17), (0.3 + SL.h) / 2, zs - 0.11]} geometry={bevelBox(0.34, SL.h - 0.3, 0.22, 0.012, 2)} />)}
      <mesh material={K.panel} position={[0, (SL.g1 + SL.h) / 2, zs - 0.11]} geometry={bevelBox(SL.gw + 0.02, SL.h - SL.g1, 0.22, 0.012, 2)} />
      <mesh material={K.panel} position={[0, (0.3 + SL.g0) / 2, zs - 0.11]} geometry={bevelBox(SL.gw + 0.02, SL.g0 - 0.3, 0.22, 0.012, 2)} />
      {/* the glass's light steel bead (proud of the panel) */}
      {[-1, 1].map((k) => <mesh key={"b" + k} material={K.frame} position={[k * (SL.gw / 2 + 0.02), (SL.g0 + SL.g1) / 2, zs + 0.012]} geometry={bevelBox(0.05, SL.g1 - SL.g0 + 0.08, 0.03, 0.008, 2)} />)}
      {[SL.g0 - 0.02, SL.g1 + 0.02].map((y) => <mesh key={"h" + y} material={K.frame} position={[0, y, zs + 0.012]} geometry={bevelBox(SL.gw + 0.09, 0.05, 0.03, 0.008, 2)} />)}
      {/* the glass */}
      <mesh material={K.glass} position={[0, (SL.g0 + SL.g1) / 2, zs - 0.01]} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[SL.gw, SL.g1 - SL.g0 + 0.04]} /></mesh>
      {/* the pour behind it, and two neutral inspection lamps inside (light the bundles through the glass; constant all scene) */}
      <SiloFill f={f} F0={F0} F1={F1} />
      <pointLight position={[0, SL.g1 - 0.2, 1.0]} color="#fff6ea" intensity={4} distance={9} decay={1.4} />
      <pointLight position={[0, SL.g0 + 2.4, 1.0]} color="#fff6ea" intensity={2.6} distance={6} decay={1.4} />
      <Sign f={f} at1={at1} at2={at2} />
    </group>
  );
};
