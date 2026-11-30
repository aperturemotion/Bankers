// @ts-nocheck
// ★ V40 station COST (builder E): "On November 27, 2026, Apple closed at a record: $5.2 trillion."   (window 1471–1678)
//   The Nasdaq MarketSite tower on Times Square at night (e_nasdaq.tsx): the seven-storey LED cylinder on the corner of 4 Times Square.
//   · ARRIVAL (boundary 9, from D's exit craning up into the sky): a CUT in the navy sky HIGH over Times Square (the frame is sky and fog:
//     the tower of 4 Times Square only a haze in it), then one long crane DOWN that tilts onto the tower's top as the date is spoken.
//   · The figures live ON the wrap, in its own LED type: the date band rolls to NOV 27, 2026 on "…2026,", APPLE on "Apple", RECORD CLOSE
//     on "record:", and $5.2 TRILLION on "$5.2 trillion." — while one slow glide sinks down the screen from the date to the figure.
//   · EXIT (boundary 10, into D's ending): the camera rises and tilts up past the tower into the night sky; its last frames are navy sky
//     and fog (the tower of 4 Times Square fogged out above the screen).
import React, { useMemo } from "react";
import { ease, Sky } from "./kit";
import { WIN, wAt, wEndAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { NasdaqSet, FogAt, AX, NDQ_FOG, bandY } from "./e_nasdaq";

export const O_COST = [2200, 0, 0];
const O = O_COST;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const T = () => {
  const w = WIN().cost, s0 = w.start;
  return { s0, end: w.end, date: wAt("November 27, 2026,", s0), dateEnd: wEndAt("November 27, 2026,", s0), apple: wAt("apple", s0), rec: wAt("record:", s0), tril: wAt("$5.2 trillion.", s0) };
};
// each band's roll [from, to] (12 f: the copy scrolls up through its band, landing on its word)
export const ROLLS = () => {
  const t = T();
  return { date: [t.dateEnd - 22, t.dateEnd - 10], apple: [t.apple - 4, t.apple + 8], record: [t.rec - 4, t.rec + 8], trillion: [t.tril - 5, t.tril + 7] };
};
const Scene = ({ f }) => {
  const r = useMemo(ROLLS, []), t = useMemo(T, []);
  const roll = Object.fromEntries(Object.entries(r).map(([k, [a, b]]) => [k, ease(f, a, b)]));
  return (
    <group>
      <FogAt origin={O} density={NDQ_FOG} />
      <Sky />
      <NasdaqSet roll={roll} crawl={(f - t.s0) * 0.07} />
    </group>
  );
};
// a point round the cylinder's axis: azimuth θ (degrees, from +x toward +z; the screen's front is 45°), distance from the axis, height
const round = (th, d, y) => { const a = (th * Math.PI) / 180; return [AX[0] + d * Math.cos(a), y, AX[1] + d * Math.sin(a)]; };
const shots = () => {
  const t = T();
  const p0 = round(45, 70, 96);
  return [
    // the sky match: high over Times Square in the haze, looking out level-and-up toward the tower of 4 Times Square (fogged to navy)
    { a: t.s0, b: t.s0, cut: true, pos: Wp(p0), target: Wp([p0[0] - 36, p0[1] + 7, p0[2] - 36]), fov: 40 },
    // one long crane down out of the haze, tilting onto the whole screen as the date rolls up on it
    { a: t.s0 + 1, b: t.apple - 2, pos: Wp(round(42, 54, 31)), target: Wp([AX[0], 27, AX[1]]), fov: 42 },
    // it keeps sinking, slowly, down the screen — APPLE, RECORD CLOSE — to the figure as it rolls up (the whole wrap in frame)
    { a: t.apple - 10, b: t.tril + 12, pos: Wp(round(35, 47, 17)), target: Wp([AX[0], 21.5, AX[1]]), fov: 42 },
    // on the figure: a gentle creep in
    { a: t.tril + 4, b: t.tril + 30, pos: Wp(round(31, 42, 15)), target: Wp([AX[0], 19, AX[1]]), fov: 42 },
    // the exit: a crane UP the screen (the figure sinks out of the frame's foot), past the roof, tilting up into the haze and the night sky
    { a: t.tril + 22, b: t.end - 18, pos: Wp(round(30, 47, 40)), target: Wp([AX[0], 40, AX[1]]), fov: 42, raw: true },
    { a: t.end - 40, b: t.end + 8, pos: Wp(round(29, 54, 68)), target: Wp(round(29, -20, 108)), fov: 42, raw: true },
  ];
};
const Overlay = () => null;   // rule 6/10/11: no 2-D labels — every figure is on the LED wrap
// sound (rules 14/16/18): one soft LED click as each band rolls its copy in (start of each roll), nothing else
const sfx = () => {
  const r = ROLLS();
  return [
    cueAt("ee_click_click_01", r.date[0], 8, 0.16),
    cueAt("ee_click_click_01", r.apple[0], 8, 0.18),
    cueAt("ee_click_click_01", r.record[0], 8, 0.16),
    cueAt("ee_click_click_01", r.trillion[0], 8, 0.24),
  ];
};
const w0 = WIN().cost;
export const ST = { id: "cost", origin: O, from: w0.start - 8, to: w0.end + 8,
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.95, fillI: 0.42, rimI: 1.0, key: [-8, 34, 30] }, shots, Scene, Overlay, sfx };
