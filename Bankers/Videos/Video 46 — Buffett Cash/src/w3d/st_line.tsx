// @ts-nocheck
// ★ V46 rebuild (builder V) — LINE (1875–1932): "He didn't lose a trillion dollars."
//   Back to the pile of cash, from above this time (high over its right front corner, the polished floor round it),
//   one slow glide. Settled for the cut out. FAIR (same vault, same origin) is still mounted until 1883: it draws the set until then.
import React from "react";
import { WIN } from "./windows";
import { O_VAULT, Wv, LIGHT, VaultScene } from "./v46_plan";

const w0 = WIN().line, fairTo = () => WIN().fair.end + 8;
const Scene = ({ f }) => (f > fairTo() ? <VaultScene f={f} /> : null);
const shots = () => {
  const s = w0.start, e = w0.end;
  return [
    { a: s, b: s, cut: true, pos: Wv([1.876, 3.771, 2.212]), target: Wv([-0.06, 0.24, -0.12]), fov: 40 },
    { a: s + 1, b: e + 16, pos: Wv([1.35, 3.89, 2.72]), target: Wv([-0.08, 0.24, -0.14]), fov: 40 },
  ];
};
export const ST = { id: "line", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots, Scene, sfx: () => [] };
