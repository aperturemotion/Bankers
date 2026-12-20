// @ts-nocheck
// ★ V46 story rebuild (builder V) — CAR (1281–1320, 1.3 s): "and a car company."
//   A red Tesla Model S parked at the kerb on a wet street at night (v46_car). The film cuts in settled, low on its nose from the front
//   three-quarter; one slow push in; the chrome "T" badge on the nose reads clearly on "car" (1302). Hard cut out at 1320.
import React from "react";
import { WIN, wAt } from "./windows";
import { O_VAULT } from "./v46_plan";
import { Street } from "./v46_car";
import { useEnvFix } from "./e45_envfix";
import { ENV_MATS } from "./v46_cash";

export const CSET = [30, 0, -30];
const Wc = (p) => [p[0] + CSET[0] + O_VAULT[0], p[1] + CSET[1] + O_VAULT[1], p[2] + CSET[2] + O_VAULT[2]];
const EnvFix = () => { useEnvFix([...ENV_MATS]); return null; };
const Scene = () => (<group><EnvFix /><group position={CSET}><Street /></group></group>);
const shots = () => {
  const w = WIN().car, car = wAt("car", w.start);
  return [
    { a: w.start, b: w.start, cut: true, pos: Wc([8.35, 0.92, 2.6]), target: Wc([1.9, 0.78, 0.0]), fov: 30 },
    { a: w.start + 1, b: w.end + 12, pos: Wc([7.55, 0.88, 2.3]), target: Wc([1.95, 0.76, 0.0]), fov: 30 },
  ];
};
const w0 = WIN().car;
export const ST = { id: "car", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [CSET[0], 0.6, CSET[2]], shadowBox: 4.5, keyI: 0.55, fillI: 0.16, rimI: 0.9, key: [-6, 9, 5] }, shots, Scene, sfx: () => [] };
