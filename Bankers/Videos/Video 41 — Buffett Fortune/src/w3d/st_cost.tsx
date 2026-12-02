// @ts-nocheck
// ★ V40 station COST (builder E): "On November 27, 2026, Apple closed at a record: $5.2 trillion."   (window 1471–1678)
//   The Nasdaq MarketSite tower on Times Square at night (e_nasdaq.tsx): the seven-storey LED cylinder on the corner of 4 Times Square.
//   · rev 2 ARRIVAL (Timur: "the transitions with the text or with the papers with the zoom in are great"; never from the sky): D's exit
//     pushes into a pale paper at the mailbox → a CUT onto the front page of an evening paper in a newsstand's rack on the plaza across
//     the street (e_newsstand.tsx: masthead, FRIDAY, NOVEMBER 27, 2026, APPLE CLOSES AT A RECORD / $5.2 TRILLION) filling the frame,
//     then one eased pull-back off the stand to the street and the MarketSite as the date rolls up on its wrap.
//   · The figures live ON the wrap, in its own LED type: NOV 27, 2026 on "…2026,", APPLE on "Apple", RECORD CLOSE on "record:",
//     $5.2 TRILLION on "$5.2 trillion." — while the camera drifts slowly round the corner.
//   · rev 2 EXIT (Timur: "show the whole tower as you did before when you went up … and make it somehow disappear after … more smooth,
//     without the white lightning"): the slow rise that shows the WHOLE tower top to bottom, ending level with it in a calm framing that
//     keeps easing back while the night haze thickens over it (the tower recedes into the blue fog, never to blank); no glow, no sky.
//     The last frames are that settled framing — the integrator wires a hard cut / short cross-dissolve to D's ending.
import React, { useMemo } from "react";
import { ease, Sky } from "./kit";
import { WIN, wAt, wEndAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { NasdaqSet, FogAt, AX, NDQ_FOG } from "./e_nasdaq";
import { Newsstand, slotPose, SLOTS, HERO, RACK_TILT } from "./e_newsstand";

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
// a point round the cylinder's axis: azimuth θ (degrees, from +x toward +z; the screen's front is 45°), distance from the axis, height
const round = (th, d, y) => { const a = (th * Math.PI) / 180; return [AX[0] + d * Math.cos(a), y, AX[1] + d * Math.sin(a)]; };
// the newsstand: on the plaza corner diagonally across from the tower, its front (and its rack) facing away from the tower, so the pull-back
// off its front page opens onto the street and the MarketSite behind it
const NS_AZ = 42, NS_D = 42;
const NS = { pos: round(NS_AZ, NS_D, 0.16), ry: ((90 - NS_AZ) * Math.PI) / 180 };
const toWorld = (p) => { const c = Math.cos(NS.ry), s = Math.sin(NS.ry); return [NS.pos[0] + p[0] * c + p[2] * s, NS.pos[1] + p[1], NS.pos[2] - p[0] * s + p[2] * c]; };
const dirWorld = (v) => { const c = Math.cos(NS.ry), s = Math.sin(NS.ry); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; };
export const PAPER = () => { const p = slotPose(SLOTS[HERO]); return { face: toWorld(p.face), n: dirWorld(p.n) }; };
// rev 2 exit: the haze over the set thickens by EXIT_FOG over the last ~50 f (the tower recedes into the blue night; the frame never blanks)
const EXIT_FOG = 0.0065;
export const EXIT = () => { const t = T(); return { rise: [t.tril + 6, t.end - 20], back: [t.end - 26, t.end + 22], fog: [t.end - 50, t.end + 4] }; };

const Scene = ({ f }) => {
  const r = useMemo(ROLLS, []), t = useMemo(T, []), x = useMemo(EXIT, []);
  const roll = Object.fromEntries(Object.entries(r).map(([k, [a, b]]) => [k, ease(f, a, b)]));
  return (
    <group>
      <FogAt origin={O} density={NDQ_FOG} extra={EXIT_FOG * ease(f, x.fog[0], x.fog[1])} />
      <Sky />
      <NasdaqSet roll={roll} crawl={(f - t.s0) * 0.07} f={f} />
      <Newsstand position={NS.pos} ry={NS.ry} />
    </group>
  );
};
const shots = () => {
  const t = T(), x = EXIT(), P = PAPER();
  const D = 0.55, up = [0, Math.cos(RACK_TILT), -Math.sin(RACK_TILT)];
  const aim0 = P.face.map((v, i) => v + dirWorld(up)[i] * 0.02);   // aimed a hair above the page centre: the page fills the frame top to bottom
  const cam0 = aim0.map((v, i) => v + P.n[i] * D);
  const TW = (y) => Wp([AX[0], y, AX[1]]);
  return [
    // the paper match: the evening paper's front page filling the frame (masthead, dateline, APPLE CLOSES AT A RECORD / $5.2 TRILLION)
    { a: t.s0, b: t.s0, cut: true, pos: Wp(cam0), target: Wp(aim0), fov: 40 },
    // one eased pull-back straight off the page to the whole stand (its NEWS sign, the rack, the magazines), the MarketSite behind it
    { a: t.s0 + 1, b: t.s0 + 44, pos: Wp(toWorld([SLOTS[HERO], 1.75, 0.9 + 6.6])), target: Wp(toWorld([SLOTS[HERO], 1.7, 0.9])), fov: 46, raw: true },
    // (raw: smoothed in aim space, the aim's swing from the stand to the tower dragged the camera forward and back)
    // …continuing back and craning up a little, tilting up over the stand's roof to the whole tower as the date rolls up on its wrap
    { a: t.s0 + 36, b: t.dateEnd + 4, pos: Wp(round(41, 57, 3.4)), target: TW(17.6), fov: 52, raw: true },
    // a slow drift round the corner as APPLE, RECORD CLOSE and the figure roll up (the whole wrap, the street, the stand's roof)
    { a: t.dateEnd - 8, b: t.tril + 12, pos: Wp(round(37.5, 57, 6)), target: TW(20), fov: 50 },
    // the slow rise that shows the WHOLE tower top to bottom, easing back a little, ending level with its middle
    { a: x.rise[0], b: x.rise[1], pos: Wp(round(35, 61, 25)), target: TW(22.5), fov: 52 },
    // the settled framing keeps easing back while the haze takes the tower (still moving gently through end + 8)
    { a: x.back[0], b: x.back[1], pos: Wp(round(34, 66, 26.5)), target: TW(22.5), fov: 52 },
  ];
};
const Overlay = () => null;   // rule 6/10/11: no 2-D labels — every figure is on the LED wrap / the printed page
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
