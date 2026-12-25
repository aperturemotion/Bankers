// @ts-nocheck
// ★ V49 builder G — TRACK: an outdoor running track at golden hour. Two sentences of equal light, weight and calm.
//   1. "Other estimates put break-even far lower, between $1 billion and $1.5 billion.": the finish tape stands under the board BREAK-EVEN $2.5B
//      (FORBES EST.); from "far lower" its wheeled posts run down the lanes toward us and stop under a nearer board, BREAK-EVEN $1B–$1.5B (OTHER EST.).
//      The first board stays where it was, smaller, behind it.
//   2. "And the Forbes figure leaves out merchandise.": one pan to a toy stall under a blue-striped awning, sign MERCH / NOT COUNTED.
//   Out: a length of the tape blows across the lens, its sunlit side, then its shadow side.
//   Files: g49_lay (layout, clock, camera keys), g49_cam (the ride), g49_kit (air, sky, ground, trees), g49_track (place), g49_gantry (boards, tape), g49_stall.
import React from "react";
import * as THREE from "three";
import { C48Redraw, T as PBR } from "./c48_kit";
import { memo } from "./c48r_kit";
import { O, T, POSES, poseAt } from "./g49_lay";
import { rawShots } from "./g49_cam";
import { Air, Sky, SUN } from "./g49_kit";
import { Place } from "./g49_track";
import { Gantries, FinishTape, stripGeo } from "./g49_gantry";
import { Stall } from "./g49_stall";
import { WIN, wAt } from "./windows";
const W0 = WIN().lobby;

// the way out: a length of finish tape carried across the lens by the wind, 15 cm in front of it. Its sunlit side goes by first, then, where the cloth
//   has turned over, the side in shadow, which fills the last frame (the next picture is the penny in the dark).
const WIPE = 13;
const Wipe = ({ f }) => {
  const a = W0.end - WIPE; if (f <= a) return null;
  const t = f - a, k = poseAt(f), m = new THREE.Matrix4().lookAt(new THREE.Vector3(...k.pos), new THREE.Vector3(...k.target), new THREE.Vector3(0, 1, 0)); m.setPosition(...k.pos);
  const tip = -0.040 + 0.0062 * t + 0.00092 * t * t, L = 0.62, w = 0.155, C = [];
  const g = stripGeo(150, (u, j) => { const s = u * L, x = tip - s, tw = 0.55 * Math.exp(-s / 0.035) * Math.sin(1.1 + t * 0.22) + 0.10 * Math.sin(s * 34 - t * 0.35), ww = w * (0.86 + 0.14 * Math.min(1, s / 0.06)); const q = j - 0.5; return [x + 0.10 * q * w * Math.exp(-s / 0.05), q * ww * Math.cos(tw) - 0.05 * s + 0.004 * Math.sin(s * 26 + t * 0.3), -0.150 + q * ww * Math.sin(tw) * 0.5 + 0.011 * Math.sin(s * 41 - t * 0.42) * Math.min(1, s / 0.02), s / 0.05]; });
  for (let i = 0; i <= 150; i++) for (let j = 0; j <= 4; j++) { const s = (i / 150) * L, d = Math.min(1, Math.max(0, (s - 0.085 - 0.010 * (j - 2)) / 0.055)), q = d * d * (3 - 2 * d), l = 1.0 - 0.985 * q, sh = 1 - 0.16 * (0.5 + 0.5 * Math.sin(s * 41 - t * 0.42 + 1.2)); C.push(l * sh, l * sh * (1 - 0.02 * q), l * sh * (1 + 0.10 * q)); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  return <group matrixAutoUpdate={false} matrix={m}><mesh geometry={g} material={wipeMat()} frustumCulled={false} userData={{ noShadow: true }} renderOrder={20} /></group>;
};
const wipeMat = () => memo("g49_wipeM", () => { const m = PBR("rough_linen", 1.0, { color: "#FFFFFF", rough: 0.9, ns: 0.5, env: 0.5, k: "g49w" }).clone(); m.color.setRGB(2.15, 2.10, 2.0, THREE.LinearSRGBColorSpace); m.vertexColors = true; m.side = THREE.DoubleSide;
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", "").replace("#include <opaque_fragment>", "outgoingLight = mix(vec3(0.0045, 0.0075, 0.0160) * (0.35 + 2.2 * dot(diffuseColor.rgb, vec3(0.33))), outgoingLight * 1.12, vColor.r);\n#include <opaque_fragment>"); };   // the side out of the sun: only a little blue sky on the weave
  m.customProgramCacheKey = () => "g49wipe"; return m; });
export const ST = {
  id: "lobby", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [1.2, 1.5, -2], shadowBox: 15, keyPos: SUN.map((v) => v * 42), keyI: 4.6, keyColor: "#FFD0A0", fillI: 0.10, rim: [6, 7, -10], rimI: 0.25 },
  shots: () => rawShots(POSES(), W0.start, O),
  Scene: ({ f }) => <group><C48Redraw /><Air on={f > W0.start && f <= W0.end} /><Sky f={f} /><Place f={f} /><Gantries /><FinishTape f={f} /><Stall f={f} /><Wipe f={f} /></group>,
  sfx: () => { const t = T(); return [
    { s: "e45_wheels", at: t.far - 5, dur: t.fig + 1 - (t.far - 5), rate: 45 / (t.fig + 6 - t.far), fadeIn: 14, fade: 12, vol: 0.55 },   // the wheeled posts run down the lanes and stop
    { s: "n49_tape", at: t.far - 5, dur: t.fig + 3 - (t.far - 5), rate: 46 / (t.fig + 8 - t.far), vol: 0.9 },                              // the cloth in the wind of it, louder as it nears, gone as it stops
    { s: "chainshort", at: t.leaves, dur: 26, fadeIn: 5, fade: 10, vol: 0.4 },                                                             // the hanging sign sways on its chains
    { s: "ee_whoosh_low_fast_whoosh", at: t.e - WIPE - 1, dur: WIPE + 1, rate: 1.6, fade: 4, vol: 0.376 }];                                   // the loose tape goes across the lens; loudest as it fills the frame
  },
};
