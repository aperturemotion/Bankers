// @ts-nocheck
// ★ V41 station MATH (builder D) — THE HOURGLASS: "That's about $156 billion in about 8 years. Roughly $19 billion a year."   (window 943–1137)
//   A tall brass-and-glass hourglass on a dark marble plinth in a quiet foundation hall at night (d_hourglass.tsx, d_hgroom.tsx). The sand
//   runs at one constant rate the whole time (the upper charge sinks, the stream falls, the lower pile grows).
//   · ARRIVAL (boundary 4, hard cut from C's settled time-lock dial): a settled 3/4 framing of the whole hourglass on its plinth, then one slow
//     glide down onto the base: "$156 billion" = the base plate's engraved plaque $156 BILLION · 2026 — 2034 lights (its inlay glows warm).
//   · "in about 8 years." = the camera rises along the lower bulb; the eight etched year rings (equal-volume heights: each holds one year of
//     the sand) light one after another from 2027 up, the last as "years." ends.
//   · "Roughly $19 billion a year." = the other rings fall back, ring 2027 keeps glowing as the growing pile reaches it, and the clip-on brass
//     tag on it (≈ $19 BILLION / A YEAR) lights; the camera glides in to the ring, its year and the tag and keeps drifting gently to the end
//     (B opens with a hard cut on the release sheet).
import React, { useMemo } from "react";
import * as THREE from "three";
import { ease, clamp01 } from "./kit";
import { WIN, wAt, wEndAt } from "./windows";
import { Hourglass, PTS, FRAC } from "./d_hourglass";
import { HgRoom, D41_KEY } from "./d_hgroom";
import { cueAt } from "../bnx/SfxLayer";
import { KeyShadowTune } from "./d_envfix";

export const O_MATH = [1200, 0, 0];
const O = O_MATH;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const T = () => {
  const w = WIN().math, s0 = w.start;
  const b156 = wAt("$156 billion", s0), in8 = wAt("in", b156), y8 = wAt("8 years.", s0), y8e = wEndAt("8 years.", s0);
  const rough = wAt("roughly", s0), b19 = wAt("$19 billion", s0), year = wEndAt("year.", b19);
  return { s0, end: w.end, b156, in8, y8, y8e, rough, b19, year };
};
// the sand runs at ONE constant rate: the pile holds one year (1/8 of the charge, ring 2027's height) a little after "$19 billion"
export const sandFrac = (f) => { const t = T(), at = t.b19 + 18, rate = 0.095 / (at - t.s0); return Math.max(FRAC[0], Math.min(FRAC[1], 0.125 + (f - at) * rate)); };
export const ACT = () => {
  const t = T();
  const step = Math.max(3, Math.floor((t.y8e - 4 - t.in8) / 8));
  return {
    plaque: [t.b156 - 3, t.b156 + 9],
    rings: Array.from({ length: 8 }, (_, k) => [t.in8 + k * step, t.in8 + k * step + 7]),
    fall: [t.rough, t.rough + 16],           // rings 2028 … 2034 fall back to a faint light
    tag: [t.b19 - 3, t.b19 + 9],
    lid: [t.b19 - 7, t.b19 + 3],            // the tag's cover swings open (its engraving shows on the word)
  };
};
// the cover: drops out and down about its bottom hinge, swings a little and settles hanging below the tag (open = 2.55 rad)
const lidAngle = (f, [a, b]) => { const e = ease(f, a, b), late = Math.max(0, f - b); return 2.55 * e + (f > b ? 0.1 * Math.exp(-late / 5) * Math.sin(late * 0.9) : 0); };
const Scene = ({ f }) => {
  const a = useMemo(ACT, []);
  const rimT = useMemo(() => new THREE.Object3D(), []);
  const fall = ease(f, a.fall[0], a.fall[1]);
  const lit = a.rings.map(([p, q], k) => { const on = ease(f, p, q); return k === 0 ? on * (1 + 0.25 * ease(f, a.tag[0], a.tag[1])) : on * (1 - 0.8 * fall); });
  return (
    <group>
      <KeyShadowTune />
      <HgRoom />
      <Hourglass fr={sandFrac(f)} lit={lit} plaqueGlow={ease(f, a.plaque[0], a.plaque[1])} tagGlow={ease(f, a.tag[0], a.tag[1])} lid={lidAngle(f, a.lid)} f={f} />
      {/* a warm practical bounce from the left sconce side onto the brass, and a cool top light on the glass (no shadows: the key casts) */}
      {/* the rim: a narrow spot from behind and to the right on the hourglass (the house rim is kept low so it never fills the key's shadows) */}
      <primitive object={rimT} position={[0, 1.65, 0]} />
      <spotLight position={[1.25, 3.0, -2.3]} target={rimT} angle={0.36} penumbra={0.6} intensity={9} distance={7} decay={1.6} color="#BBD6FF" />
      <pointLight position={[-1.2, 2.3, 0.9]} intensity={0.6} distance={4} decay={2} color="#FFC889" />
    </group>
  );
};
// the camera (world): from the right of front, so the key from the upper left models the brass and the glass
const shots = () => {
  const t = T(), P = PTS;
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wp([0.88, 1.66, 3.75]), target: Wp([0, 1.5, 0]), fov: 34 },
    // one slow glide down and in to the base's plaque ($156 BILLION lands as it arrives)
    { a: t.s0 + 1, b: t.in8 - 4, pos: Wp([0.5, 1.25, 2.12]), target: Wp([0.0, P.plaque[1] + 0.06, 0.12]), fov: 32 },
    // rising along the lower bulb as the year rings light (and up over it: from here the plaque sits below the subtitle band)
    { a: t.in8 - 12, b: t.y8e + 2, pos: Wp([0.5, 1.8, 1.7]), target: Wp([0.0, 1.40, 0.05]), fov: 32 },
    // in to ring 2027, its year and its tag
    { a: t.y8e - 6, b: t.b19 + 40, pos: Wp([0.42, 1.72, 1.22]), target: Wp([0.03, P.ring1[1] + 0.09, 0.16]), fov: 30 },
    // a gentle drift on to the end (B's hard cut)
    { a: t.b19 + 34, b: t.end + 10, pos: Wp([0.355, 1.68, 1.08]), target: Wp([0.03, P.ring1[1] + 0.09, 0.16]), fov: 30 },
  ];
};
const Overlay = () => null;
// sound: the sand's soft hiss, the whole time it is seen running (it starts with the cut and stops with the cut out)
const sfx = () => {
  const t = T(), from = t.s0 + 1, to = t.end;
  const a = ACT();
  return [{ s: "d41_sandhiss", at: from, dur: to - from, fadeIn: 6, fade: 8, vol: 0.22 },
    cueAt("ee_click_click_01", a.lid[0], 6, 0.14),        // the cover's catch lets go
    cueAt("ee_click_click_01", a.lid[1], 6, 0.1)];        // it swings to its stop
};
const w0 = WIN().math;
export const ST = { id: "math", origin: O, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.25, 0], shadowBox: 1.2, keyI: 3.2, fillI: 0.3, rimI: 0.45, key: D41_KEY }, shots, Scene, Overlay, sfx };
