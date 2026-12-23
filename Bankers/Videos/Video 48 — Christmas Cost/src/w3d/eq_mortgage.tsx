// @ts-nocheck
// ★ V47 I1 — MORTGAGE (1189–1366): "On a $400,000 mortgage, / a rate a quarter point higher / costs about $68 a month."
//   Cut in (1189) over the MORTGAGE STATEMENT lying on the oak-topped kitchen island, framed on its summary panel; $400,000 prints on its
//   word. A slow, eased glide down the page to the rate and payment rows by "rate"; 7.15% re-prints to 7.40% on "quarter"; on "$68" the
//   payment re-prints to $2,770 with the breakdown, and a +$68 / A MONTH sticky note lands beside it; the camera settles on payment + note
//   and drifts to 1374. Camera is sampled per frame with the engine drift removed (perFrame) so the framing lands exactly.
import React from "react";
import { WIN, wAt } from "./windows";
import { KitchenSet, stPt } from "./ieq_kitchen";
import { perFrame } from "./eq_office";

export const O_KITCHEN = [2400, 0, 150];
const w0 = WIN().mortgage;
const W = (p) => [p[0] + O_KITCHEN[0], p[1] + O_KITCHEN[1], p[2] + O_KITCHEN[2]];
// a camera d metres from a statement point (canvas px on the 2048×2650 page), el radians above the page, az round (0 = reader's side)
const look = (px, py, d, el, az, fov = 34) => {
  const t = stPt(px, py);
  return { target: t, pos: [t[0] + d * Math.cos(el) * Math.sin(az), t[1] + d * Math.sin(el), t[2] + d * Math.cos(el) * Math.cos(az)], fov };
};
const shots = () => {
  const fRate = wAt("rate", 1245), f68 = wAt("$68", 1300);
  // makeCam keys: each key EASES from the previous pose over [a, b]
  const keys = [
    { a: w0.start, b: w0.start, ...look(1010, 1000, 0.6, 1.2, 0.03) },             // summary panel, $400,000
    { a: w0.start, b: fRate + 6, ...look(1010, 1230, 0.57, 1.22, 0.01) },            // a slow glide to the rate + payment rows
    { a: fRate + 8, b: f68 + 4, ...look(1030, 1400, 0.56, 1.24, 0.0) },              // payment + note
    { a: f68 + 4, b: w0.end + 8, ...look(1035, 1410, 0.54, 1.25, -0.01) },
  ];
  return perFrame(keys, w0.start, w0.end + 8, W);
};
const Scene = ({ f }) => <KitchenSet f={f} />;
export const ST = {
  id: "mortgage", origin: O_KITCHEN, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.92, -0.1], shadowBox: 2.5, keyI: 0.55, fillI: 0.3, rimI: 0.45, key: [-1.6, 3.2, 1.8] },
  shots, Scene, sfx: () => [],
};
