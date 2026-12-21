// @ts-nocheck
// ★ V46 v2 (2026-12-21), builder V — DEC1 (253–307): "Buffett died on December 1."
//   A hard cut onto the same round door, CLOSED, whole and centred in its plain steel wall; the date DEC 1, 2026 rises out of the steel below
//   the wheel (extruded Plus Jakarta) on "December 1." (276). One slow straight push (z only). Soft even light (the same key as the hall).
import React from "react";
import { WIN } from "./windows";
import { VScene, V } from "./v49_world";
import { straightMove } from "./v49_cam";
import { O_VAULT, LIGHT_OPEN } from "./st_hook";
const w0 = WIN().dec1;
const T = [0, V.CY - 0.5, 0];
const shots = () => [
  { a: w0.start, b: w0.start, cut: true, pos: [0, V.CY - 0.5, 19.5], target: T, fov: 32 },
  ...straightMove(w0.start + 1, w0.end - 2, [0, V.CY - 0.5, 19.5], [0, V.CY - 0.5, 17.4], T, 32, { k: 3, step: 8, bLast: w0.end + 10 }),
];
// drawn only while it is the picture, so its fill light never touches the neighbouring stations in their overlap frames
const Scene = ({ f }) => (f > w0.start && f <= w0.end ? <VScene f={f} mode="dec1" /> : null);
const lightGain = (f) => (f > w0.start ? (f <= WIN().inflow.end + 8 ? 2 : 1) : 0);
export const ST = { id: "dec1", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: { ...LIGHT_OPEN, target: [0, 1.5, 0] }, lightGain, shots, Scene, sfx: () => [] };
