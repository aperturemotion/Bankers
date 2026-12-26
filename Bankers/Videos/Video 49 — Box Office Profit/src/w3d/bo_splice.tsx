// @ts-nocheck
// ★ V49 builder B — SPLICE: "But theaters generally keep about half."
//   Macro on a film-splicing bench (round 3: the whole machine carved, s51_kit.tsx). A strip of 35 mm film (six pictures of the movie) lies in a brass
//   gate on an antique cast-iron guillotine splicer: green enamel, gilt acanthus and laurel; under it two carved brass plaques, THEATERS and STUDIO. The arm is raised; on "half." the blade comes down and cuts the strip into two EQUAL lengths, the gap
//   opens, and at the end the studio's half is pulled away to the right. 1 unit = 100 mm.
import React from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { DustMotes } from "./mx";
import { C48Redraw, Spot, Blob } from "./c48_kit";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { Bench, BenchEdge, BenchRedraw, Half, Reel, TapeRoll, Grease, Gloves, Cement, Rule } from "./b49_bench";
import { S51Room, Splicer51, Chips, Glint, bladeTip, LIFT, YF } from "./s51_kit";

export const O = [1000, 0, 400]; const W0 = () => WIN().splice, ENV = 0.55;
const cl = (t) => Math.max(0, Math.min(1, t)), s3 = (t) => { const x = cl(t); return x * x * (3 - 2 * x); };
const cut = () => wAt("half.", W0().start);
// ── motion: every value from f alone ────────────────────────────────────────────────────────────────────────────────────────────────
/** the arm: raised, a small lift before the stroke (the hand's wind-up), down in 5 frames, a 1-frame rest, then the spring lifts it back */
export const armAt = (f) => { const c = cut() + 1, A = 0.56, W = 0.66; if (f <= c - 5) return A + (W - A) * s3((f - (c - 15)) / 10); if (f < c) { const t = (f - (c - 5)) / 5; return W * (1 - t * t); } return 0.56 * s3((f - c - 1) / 8); };
/** each half moves away from the cut by the same amount; then the studio half is pulled off to the right */
export const gapAt = (f) => { const c = cut() + 1; return 0.080 * s3((f - c) / 8); };
/** the film jumps off its pins the moment it is cut; its fresh ends spring up, swing twice and settle a little raised */
export const kickAt = (f) => { const q = f - (cut() + 1); return q <= 0 ? 0 : Math.min(1, 0.62 * q); };
export const curlAt = (f, k = 0) => { const q = f - (cut() + 1); if (q <= 0) return 0; return 0.030 * (1 - Math.exp(-q / 1.3)) + 0.040 * Math.exp(-q / 4.6) * Math.sin(q * 0.92 + k * 0.5) * Math.min(1, q / 1.5); };
export const pullAt = (f) => { const e = W0().end, q = Math.max(0, f - (e - 7)); return 0.0100 * q * q; };
const KEY = (az, pitch, d, tx, tz, fov = 34) => { const a = (az * Math.PI) / 180, b = (pitch * Math.PI) / 180, t = [O[0] + tx, 0.28, O[2] + tz]; return { pos: [t[0] + d * Math.sin(a) * Math.cos(b), t[1] + d * Math.sin(b), t[2] + d * Math.cos(a) * Math.cos(b)], target: t, fov }; };
export const KEYS = () => [KEY(-10, 50.5, 3.56, 0.031, 0.30), KEY(-4, 48, 3.545, 0.012, 0.295), KEY(3, 45.5, 3.575, -0.013, 0.29)];
let _s = null; export const shots = () => (_s ??= glide(KEYS(), { a: W0().start, e: W0().end + 8, v0: 5, ramp: [0.3, 0.45] }));
const Air = ({ on }) => { const { scene } = useThree(); const own = React.useRef(false);
  useFrame(() => { if (!on) { if (own.current) { own.current = false; scene.environmentIntensity = ENV; } return; } own.current = true; if (scene.fog) { scene.fog.density = 0.055; scene.fog.color.set("#120A07"); } if (scene.background?.isColor) scene.background.set("#120A07"); scene.environmentIntensity = 0.17; }, -2);
  React.useEffect(() => () => { if (own.current) scene.environmentIntensity = ENV; }, []); return null; };
const Scene = ({ f }) => {
  const { start, end } = W0(), on = f > start && f <= end, g = gapAt(f), p = pullAt(f), kick = kickAt(f), q = f - (cut() + 1), lift = 0.0235 * kick, lr = lift + 0.006 * s3(p / 0.05), sp = (h) => Math.asin(Math.min(0.9, h / 0.047)), hit = Math.max(0, 1 - Math.abs(q - 0.4) / 2.2), slide = Math.max(0, Math.min(1, (q - 5) / 6)), run = Math.sin(slide * Math.PI);
  return (
    <group>
      <C48Redraw /><BenchRedraw /><Air on={on} />
      {on && <group>
        <Rake p={[-2.05, 1.95, 1.05]} to={[0.05, 0.26, 0.16]} i={92} />
        <pointLight position={[1.9, 1.15, -0.9]} color="#7FA6EE" intensity={4.0} distance={5} decay={1.7} /><pointLight position={[-0.2, 1.7, 1.9]} color="#FFDDB8" intensity={1.7} distance={4.5} decay={1.6} /><pointLight position={[-0.35, 0.50, 1.95]} color="#FFCB94" intensity={1.5} distance={3.2} decay={1.5} />
      </group>}
      <Bench /><BenchEdge />
      <group position={[0, LIFT, 0]}>
        <Splicer51 arm={armAt(f)} clips={[sp(lift), sp(lr)]} />
        <Half dir={-1} x={-g} y={lift} curl={curlAt(f)} cut={q > 0} /><Half dir={1} x={g + p} y={lr} curl={curlAt(f, 1)} cut={q > 0} />
        <Chips q={q} /><Glint p={[-0.052, YF + 0.045, 0.2235]} w={0.26 + 0.08 * hit} k={hit * hit} /><Glint p={bladeTip(armAt(f), -0.158 + 0.17 * slide)} w={0.26} k={0.9 * run} rot={0.05} />
      </group>
      <Reel p={[0.96, 0, -1.86]} r={0.9} ry={0.3} /><Reel p={[-1.45, 0, -2.6]} r={0.9} ry={1.1} fill={0.55} />
      <Gloves p={[-0.80, 0, -1.72]} ry={0.55} /><Cement p={[-0.40, 0, -1.14]} ry={0.18} /><TapeRoll p={[0.36, 0, -0.86]} r={0.17} /><Rule p={[-0.57, 0, 1.00]} ry={0.02} L={0.9} /><Grease p={[0.82, 0.042, 1.045]} ry={-0.035} />
      <Blob p={[0, 0.006, 0.02]} w={2.4} d={1.9} k={0.75} /><Blob p={[-0.6, 0.006, -1.4]} w={1.1} d={1.2} k={0.5} /><Blob p={[0.36, 0.006, -0.86]} w={0.55} k={0.6} /><Blob p={[-0.40, 0.006, -1.14]} w={0.5} k={0.6} />
      <DustMotes f={f} n={60} box={[1.6, 1.0, 1.4]} position={[-0.1, 0.9, 0.1]} size={0.006} color="#FFD9A0" opacity={0.35} />
      <S51Room />
    </group>
  );
};
/** the work lamp: low from the left, so that every relief throws its own small shadow */
const Rake = ({ p, to, i }) => { const o = React.useMemo(() => { const t = new THREE.Object3D(); t.position.set(...to); return t; }, []); return <><primitive object={o} /><spotLight position={p} target={o} intensity={i} color="#FFD2A2" angle={0.44} penumbra={0.75} distance={9} decay={2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0003} shadow-normalBias={0.004} shadow-camera-near={0.8} shadow-camera-far={5} /></>; };
export const ST = {
  id: "splice", origin: O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [0, 0.2, 0.1], shadowBox: 2.0, keyPos: [-2.6, 5.4, 1.6], keyI: 0.36, keyColor: "#FFC890", fillI: 0.10, rimI: 0.18 },
  shots: () => shots(), Scene,
  sfx: () => { const c = cut(); return [{ s: "n49_blade", at: c - 2, dur: 22, vol: 0.9 }, { s: "n49_pull", at: W0().end - 8, dur: 16, vol: 0.55 }]; },
};
