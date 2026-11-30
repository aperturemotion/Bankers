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
import * as THREE from "three";
import { ease, Sky, canvasTex } from "./kit";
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
  const r = useMemo(ROLLS, []), t = useMemo(T, []), x = useMemo(EXIT, []);
  const roll = Object.fromEntries(Object.entries(r).map(([k, [a, b]]) => [k, ease(f, a, b)]));
  const g = ease(f, x.glow[0], x.glow[1]);
  return (
    <group>
      <FogAt origin={O} density={NDQ_FOG} extra={0.05 * ease(f, x.fog[0], x.fog[1])} />
      <Sky />
      <NasdaqSet roll={roll} crawl={(f - t.s0) * 0.07} f={f} />
      {/* the top band's light through the thickening haze (fog-free additive glows: they are what is left when the tower has gone) */}
      {g > 0.002 && <BandGlow size={10 + 46 * g} color="#8FBDF5" opacity={0.85 * g} />}
      {g > 0.002 && <BandGlow size={4 + 10 * g} color="#DCEBFF" opacity={0.45 * g} />}
    </group>
  );
};
// the band's bloom: an additive, fog-free light sprite drawn OVER the cornice (no depth test), so nothing cuts a dark edge into the glow
const glowTex = () => canvasTex("e_cost_glow", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.6)"); g.addColorStop(0.6, "rgba(255,255,255,0.15)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const BandGlow = ({ size, color, opacity }) => {
  const tex = useMemo(glowTex, []);
  return (
    <sprite position={BAND_FRONT()} scale={[size, size, size]} renderOrder={10}>
      <spriteMaterial map={tex} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} depthTest={false} fog={false} />
    </sprite>
  );
};
// a point round the cylinder's axis: azimuth θ (degrees, from +x toward +z; the screen's front is 45°), distance from the axis, height
const round = (th, d, y) => { const a = (th * Math.PI) / 180; return [AX[0] + d * Math.cos(a), y, AX[1] + d * Math.sin(a)]; };
// ★ rev 1 (Timur: "the tower disappears too fast … it fades away but then it just disappears … make sure the camera moves to the top of the
//   building and then slowly disappears without any fast movements"): the exit is now ONE slow rise past the top of the cylinder, looking
//   down onto the NASDAQ band, while the haze thickens over ~36 f (EXIT_FOG) and the band's light blooms (a soft glow, fog-free) until the
//   last frames are that glow — D lands on the "92" candles' glow. The station stays drawn to end + 8 (no unmount on screen).
export const EXIT = () => { const t = T(); return { rise: [t.tril + 8, t.end + 8], fog: [t.end - 30, t.end + 2], glow: [t.end - 34, t.end - 2] }; };
const BAND_FRONT = () => { const a = (33 * Math.PI) / 180; return [AX[0] + 7.7 * Math.cos(a), bandY("nasdaq"), AX[1] + 7.7 * Math.sin(a)]; };
const shots = () => {
  const t = T(), x = EXIT();
  const p0 = round(45, 70, 96);
  return [
    // the sky match: high over Times Square in the haze, looking out level-and-up toward the tower of 4 Times Square (fogged to navy)
    { a: t.s0, b: t.s0, cut: true, pos: Wp(p0), target: Wp([p0[0] - 36, p0[1] + 7, p0[2] - 36]), fov: 40 },
    // rev 1: one long crane down out of the haze to the STREET across the plaza — cabs, steam, lit storefronts at the foot of the frame, the
    // whole screen rising over them as the date rolls up on it
    { a: t.s0 + 1, b: t.apple + 4, pos: Wp(round(40, 55, 6)), target: Wp([AX[0], 19, AX[1]]), fov: 46 },
    // a slow glide round and in as APPLE, RECORD CLOSE and the figure roll up (the whole wrap and the street in frame)
    { a: t.apple - 8, b: t.tril + 14, pos: Wp(round(32, 46, 8)), target: Wp([AX[0], 19, AX[1]]), fov: 46 },
    // the exit: one slow rise up past the top of the screen, turning down onto the NASDAQ band as the haze takes the tower
    { a: x.rise[0], b: x.rise[1], pos: Wp(round(33, 27, 43.4)), target: Wp([BAND_FRONT()[0], BAND_FRONT()[1] - 0.6, BAND_FRONT()[2]]), fov: 44, raw: true },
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
