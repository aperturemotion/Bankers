// @ts-nocheck
// ★ V47 rev 2 builder I1 — OFFICE (809–945): "Here's what almost nobody understands. / Your credit score isn't / a fact about you."
//   809 cut in on the home office at evening, wide: the desk, the lamp, the painting, the window onto the dusk street (one slow push to the
//   laptop through "understands"); by "Your" (875) the camera is on the dashboard's score card — the score counts up 300 → 742 on its gauge
//   while the history line draws and the factor bars fill, landing on "score" (887); the cursor glides to "How is my score calculated?" and
//   clicks; on "isn't" (897) the code editor opens out of the link and the camera pushes straight into the screen: at 945 the SHARED code
//   column (drawCode) fills the frame exactly — D2's datacenter opens on the same code.
//   The camera is authored as one eased key path (kit.makeCam, no drift) sampled per frame with the engine's idle drift SUBTRACTED, so the
//   close framings land exactly (the drift is ±6 cm, half the code column's width at 0.34 m).
import React from "react";
import { WIN, wAt } from "./windows";
import { makeCam } from "./kit";
import { glide } from "./cameq_glide";
import { OfficeSet, dispPt, LID_N, COL_C, COL_HM, CARD_C } from "./ieq_office";

export const O_OFFICE = [2400, 0, 0];
const w0 = WIN().office;
const W = (p) => [p[0] + O_OFFICE[0], p[1] + O_OFFICE[1], p[2] + O_OFFICE[2]];
const add = (p, n, d) => [p[0] + n[0] * d, p[1] + n[1] * d, p[2] + n[2] * d];
// the engine's idle drift (kit.makeCam, drift 1) — subtracted from every authored position
export const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
/** sample an eased key path per frame (drift removed) from a to b; the first frame is a cut */
export const perFrame = (keys, a, b, toWorld) => {
  const cam = makeCam(keys, 0), out = [];
  for (let f = a; f <= b; f++) {
    const k = cam(f), d = DRIFT(f), p = toWorld(k.pos), t = toWorld(k.target);
    out.push({ a: f === a ? f : f - 1, b: f, ...(f === a ? { cut: true } : {}), pos: [p[0] - d[0], p[1] - d[1], p[2] - d[2]], target: t, fov: k.fov });
  }
  return out;
};
// ★ rev 3 (CAM, Timur: "one smooth movement … not too fast"): ONE glide (cameq_glide) — one swell from the wide room in to the score card,
//   landing on it on "Your", then a steady slow push (no stop) straight into the screen until the code column fills the frame exactly at
//   945 (the match cut). The old makeCam legs stopped on the card (dip to 10 px/f) and raced into the screen at 31 px/f.
const shots = () => {
  const fYour = wAt("your", 860);
  const card = dispPt(CARD_C[0], CARD_C[1]), col = dispPt(COL_C[0], COL_C[1]);
  const dEnd = COL_HM / 2 / Math.tan((34 / 2) * Math.PI / 180);        // the code column exactly fills the 34° frame
  return glide([
    { pos: W([0.6, 1.34, 0.7]), target: W([-0.07, 1.08, -1.18]), fov: 42 },
    { pos: W(add(card, LID_N, 0.5)), target: W(card), fov: 34 },
    { pos: W(add(col, LID_N, dEnd)), target: W(col), fov: 34 },
  ], { a: w0.start, e: w0.end, settle: { k: 1, f: fYour + 15 }, v0: 0.5, ramp: [0.25, 0.4] });
};
const Scene = ({ f }) => <OfficeSet f={f} />;
export const ST = {
  id: "office", origin: O_OFFICE, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.0, -1.0], shadowBox: 3, keyI: 0.9, fillI: 0.34, rimI: 0.55, key: [-2.2, 3.0, 2.6] },
  shots, Scene, sfx: () => [],
};
