// @ts-nocheck
// ★ V47 EquifaxGlitch, builder H — FUND (147–235) rev 2: "Equifax agreed to pay $100 million."  Timur: "the visual of $100 million, it's great,
//   we keep it, but overall the scene is weird … the 100 million should be in the Equifax building … something to connect it to Equifax …
//   make everything really textured … the floor … more detail to the background visuals."
//   Its own place now (the hook is being redesigned): the EQUIFAX HEADQUARTERS LOBBY (h2eq_lobby). Opens on the cut at 147, already moving:
//   high on the reception wall's brushed-stainless EQUIFAX letters ("Equifax agreed", 151) over the top of the cash, the camera cranes down
//   and in to the $100M pallet on its dark inlay inside the stanchions, settling by ≈ 176 with the $100M band and the pedestal sign's
//   $100,000,000 readable from "$100 million." (179) to the end, the wordmark still over it; a slow push to 243.
import React from "react";
import { WIN } from "./windows";
import { keyPath } from "./heq_cam";
import { Lobby, LobbyLights, LobbyAir } from "./h2eq_lobby";
export const O_F = [0, 0, 600];
const w0 = WIN().fund;
export const LIGHT_F = { target: [0, 1, -1], shadowBox: 7, keyI: 1.25, fillI: 0.55, rimI: 0.9, key: [-6, 9, 9] };
const F_SET = 194;   // ★ F1: the crane lands a little later (a softer landing), the band readable from "$100 million." (179)
// ★ F1: the settled aim is a touch lower (1.02 → 0.62 at the wall), so the whole pallet sits higher in the frame, clear of the caption
//   shade (under it the lower half of the load read as a dim reflection in the floor)
const K_SET = { pos: [0.1, 1.42, 5.15], target: [0.0, 0.62, -9], fov: 40 };
const K_END = { pos: [0.06, 1.4, 4.6], target: [0.0, 0.62, -9], fov: 40 };
const vEnd = [...K_END.pos, ...K_END.target, K_END.fov].map((v, j) => (v - [...K_SET.pos, ...K_SET.target, K_SET.fov][j]) / (w0.end + 8 - F_SET));
const KEYS = [
  // ★ F1: the opening is higher and tilted up onto the wordmark, so the pallet (its $100M band and placard) is below the frame until the
  //   crane comes down; the band enters at ≈ 178 and settles readable on "$100 million." (179), not before.
  { f: w0.start, pos: [0.42, 3.95, 8.0], target: [0.0, 5.25, -9], fov: 42, v: [-0.004, -0.012, -0.04, 0, -0.02, 0, -0.03] },
  { f: 173, pos: [0.3, 3.3, 6.85], target: [0.0, 4.2, -9], fov: 41, v: [-0.006, -0.085, -0.075, 0, -0.16, 0, -0.04] },
  { f: F_SET, ...K_SET, v: vEnd },
  { f: w0.end + 8, ...K_END, v: vEnd },
];
const W3 = (p) => [p[0] + O_F[0], p[1] + O_F[1], p[2] + O_F[2]];   // shots are in WORLD coords
const shots = () => keyPath(KEYS, { raw: true, from: w0.start }).map((s, i) => ({ ...s, pos: W3(s.pos), target: W3(s.target), ...(i === 0 ? { a: w0.start, b: w0.start, cut: true } : {}) }));
const Scene = ({ f }) => (<group><LobbyAir /><Lobby /><LobbyLights /></group>);
export const ST = { id: "fund", origin: O_F, from: w0.start - 8, to: w0.end + 8, light: LIGHT_F, shots, Scene, sfx: () => [] };
