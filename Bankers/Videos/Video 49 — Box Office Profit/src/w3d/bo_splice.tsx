// @ts-nocheck
// ★ V49 builder B — SPLICE: "But theaters generally keep about half."
//   Macro on a film-splicing bench. A strip of 35 mm film (six pictures of the empty wet street) lies over a cast-iron guillotine splicer between two
//   engraved brass plates, THEATERS and STUDIO. The arm is raised; on "half." the blade comes down and cuts the strip into two EQUAL lengths, the gap
//   opens, and at the end the studio's half is pulled away to the right. 1 unit = 100 mm.
import React from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { DustMotes } from "./mx";
import { C48Redraw, Spot, Blob } from "./c48_kit";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { Bench, BenchRedraw, Splicer, Half, Reel, TapeRoll, Grease, Gloves, Lamp } from "./b49_bench";

export const O = [1000, 0, 400]; const W0 = () => WIN().splice, ENV = 0.55;
const cl = (t) => Math.max(0, Math.min(1, t)), s3 = (t) => { const x = cl(t); return x * x * (3 - 2 * x); };
const cut = () => wAt("half.", W0().start);
// ── motion: every value from f alone ────────────────────────────────────────────────────────────────────────────────────────────────
/** the arm: raised, a small lift before the stroke (the hand's wind-up), down in 5 frames, a 1-frame rest, then the spring lifts it back */
export const armAt = (f) => { const c = cut() + 1, A = 0.56, W = 0.66; if (f <= c - 5) return A + (W - A) * s3((f - (c - 15)) / 10); if (f < c) { const t = (f - (c - 5)) / 5; return W * (1 - t * t); } return 0.56 * s3((f - c - 1) / 8); };
/** each half moves away from the cut by the same amount; then the studio half is pulled off to the right */
export const gapAt = (f) => { const c = cut() + 1; return 0.080 * s3((f - c) / 8); };
export const pullAt = (f) => { const e = W0().end, q = Math.max(0, f - (e - 7)); return 0.0100 * q * q; };
const KEY = (az, pitch, d, tx, tz, fov = 34) => { const a = (az * Math.PI) / 180, b = (pitch * Math.PI) / 180, t = [O[0] + tx, 0.2, O[2] + tz]; return { pos: [t[0] + d * Math.sin(a) * Math.cos(b), t[1] + d * Math.sin(b), t[2] + d * Math.cos(a) * Math.cos(b)], target: t, fov }; };
export const KEYS = () => [KEY(-10, 50, 3.12, 0.0, 0.24), KEY(-4, 47, 3.4, 0.0, 0.23), KEY(3, 44, 3.62, 0.03, 0.23)];
let _s = null; export const shots = () => (_s ??= glide(KEYS(), { a: W0().start, e: W0().end + 8, v0: 5, ramp: [0.3, 0.45] }));
const Air = ({ on }) => { const { scene } = useThree(); const own = React.useRef(false);
  useFrame(() => { if (!on) { if (own.current) { own.current = false; scene.environmentIntensity = ENV; } return; } own.current = true; if (scene.fog) { scene.fog.density = 0.055; scene.fog.color.set("#120A07"); } if (scene.background?.isColor) scene.background.set("#120A07"); scene.environmentIntensity = 0.17; }, -2);
  React.useEffect(() => () => { if (own.current) scene.environmentIntensity = ENV; }, []); return null; };
const Scene = ({ f }) => {
  const { start, end } = W0(), on = f > start && f <= end, g = gapAt(f), p = pullAt(f), lift = 0.022 * s3(g / 0.03);
  return (
    <group>
      <C48Redraw /><BenchRedraw /><Air on={on} />
      {on && <group>
        <Spot p={[-0.62, 2.35, -0.25]} to={[0.05, 0.2, 0.12]} i={30} color="#FFBE7C" angle={0.50} pen={1} dist={7} cast />
        <pointLight position={[1.7, 1.0, 1.3]} color="#6E8CC8" intensity={0.9} distance={4} decay={1.6} /><pointLight position={[-1.0, 1.35, -0.7]} color="#FFB066" intensity={1.6} distance={3.4} decay={1.6} />
      </group>}
      <Bench /><Splicer arm={armAt(f)} />
      <Half dir={-1} x={-g} y={lift} /><Half dir={1} x={g + p} y={lift + 0.02 * s3(p / 0.05)} />
      <Lamp p={[-1.45, 0, -1.5]} ry={-0.35} />
      <Reel p={[0.78, 0, -1.62]} r={0.9} ry={0.3} /><Reel p={[-1.35, 0, -2.6]} r={0.9} ry={1.1} fill={0.55} />
      <Gloves p={[-0.50, 0, -1.22]} ry={0.55} /><Grease p={[-0.10, 0.042, 0.86]} ry={0.16} /><TapeRoll p={[0.44, 0, 1.22]} r={0.22} />
      <Blob p={[0, 0.006, 0.02]} w={2.2} d={1.7} k={0.75} /><Blob p={[-0.45, 0.006, -1.2]} w={1.1} d={1.2} k={0.5} /><Blob p={[0.44, 0.006, 1.22]} w={0.7} k={0.6} />
      <DustMotes f={f} n={60} box={[1.6, 1.0, 1.4]} position={[-0.1, 0.9, 0.1]} size={0.006} color="#FFD9A0" opacity={0.35} />
    </group>
  );
};
export const ST = {
  id: "splice", origin: O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [0, 0.2, 0.1], shadowBox: 2.0, keyPos: [-2.6, 5.4, 1.6], keyI: 0.36, keyColor: "#FFC890", fillI: 0.10, rimI: 0.18 },
  shots: () => shots(), Scene,
  sfx: () => { const c = cut(); return [{ s: "n49_blade", at: c - 2, dur: 22, vol: 0.9 }, { s: "n49_pull", at: W0().end - 8, dur: 16, vol: 0.55 }]; },
};
