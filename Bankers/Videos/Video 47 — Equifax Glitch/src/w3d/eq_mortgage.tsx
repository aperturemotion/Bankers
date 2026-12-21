// @ts-nocheck
// ★ V47 builder I — MORTGAGE (1189–1366): "On a $400,000 mortgage, / a rate a quarter point higher / costs about $68 a month."
//   Cut in (1189) close over the tri-folded MORTGAGE STATEMENT on the night kitchen's marble island, framed on its header and loan row;
//   $400,000 lands on its word (1198). Second movement: a slow glide down the page to the rate and payment rows by "a rate" (1251), where
//   7.15% and $2,702 print; 7.15% re-prints to 7.40% on "a quarter point higher"; on "$68" (1312) the payment re-prints to $2,770 and a
//   sticky note +$68 / A MONTH lands beside it; the camera eases onto the note and payment and keeps drifting to 1374.
import React from "react";
import { WIN, wAt } from "./windows";
import { KitchenSet, stPt, ROW, NOTE_PX } from "./ieq_kitchen";

export const O_KITCHEN = [2400, 0, 150];
const w0 = WIN().mortgage;
const W = (p) => [p[0] + O_KITCHEN[0], p[1] + O_KITCHEN[1], p[2] + O_KITCHEN[2]];
// a camera d metres from a statement point, el radians above the page, az radians round (0 = from +z, the reader's side)
const look = (px, py, d, el = 0.88, az = 0.1) => { const t = stPt(px, py); return { target: W(t), pos: W([t[0] + d * Math.cos(el) * Math.sin(az), t[1] + d * Math.sin(el), t[2] + d * Math.cos(el) * Math.cos(az)]) }; };
const shots = () => {
  const fRate = wAt("rate", 1245), f68 = wAt("$68", 1300);
  return [
    { a: w0.start, b: w0.start, cut: true, ...look(700, 470, 0.53, 0.86, 0.12), fov: 34 },
    { a: w0.start + 1, b: fRate - 16, ...look(700, 560, 0.52, 0.88, 0.1), fov: 34 },
    { a: fRate - 22, b: fRate + 8, ...look(770, 1000, 0.6, 0.9, 0.06), fov: 34 },
    { a: f68 - 22, b: f68 + 4, ...look(780, 1060, 0.58, 0.92, 0.04), fov: 34 },
    { a: f68 + 4, b: w0.end + 12, ...look(780, 1070, 0.55, 0.93, 0.02), fov: 34 },
  ];
};
const Scene = ({ f }) => <KitchenSet f={f} />;
export const ST = {
  id: "mortgage", origin: O_KITCHEN, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.92, -0.1], shadowBox: 2.5, keyI: 0.55, fillI: 0.3, rimI: 0.45, key: [-1.6, 3.2, 1.8] },
  shots, Scene, sfx: () => [],
};
