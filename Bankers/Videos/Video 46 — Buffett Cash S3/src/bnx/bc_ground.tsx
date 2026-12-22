// @ts-nocheck
// V46 S3 — THE GROUNDS (Timur, 2026-12-22, third note: "The color scheme from 558 frames onwards is just kind of fucked up. Change up the
// colors a bit in the background. Sometimes not black, never black. You can make it white too … the change of background can be like
// similar to the reference video where it's like a bubble and it changes the background color … for every single change of background
// color").
// ONE steady ground per section (no drifting, pulsing or side-switching light pools): the house navy with a calm light at the top centre,
// a brighter royal blue, or the white stage. Every change is a BUBBLE: the next ground grows as a circle out of a point of the picture
// (the stone, the clock, the train's nose …) on the glide ease, over the last one.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rGlide, rInOut } from "./anim";

export const GROUNDS = {
  blue: { light: 0, base: "#001E42", lift: "radial-gradient(1500px 1250px at 50% 4%, rgba(16,74,146,0.95) 0%, rgba(8,52,112,0.55) 38%, rgba(0,30,66,0) 74%)",
    foot: "linear-gradient(180deg, rgba(0,14,34,0) 62%, rgba(0,14,34,0.55) 100%)" },
  royal: { light: 0, base: "#0B3F84", lift: "radial-gradient(1500px 1300px at 50% 6%, rgba(66,134,214,0.9) 0%, rgba(30,96,180,0.5) 40%, rgba(11,63,132,0) 76%)",
    foot: "linear-gradient(180deg, rgba(4,30,70,0) 58%, rgba(4,30,70,0.6) 100%)" },
  white: { light: 1, base: "#EBF2FB", lift: "radial-gradient(1500px 1300px at 50% 8%, rgba(255,255,255,1) 0%, rgba(250,252,255,0.7) 40%, rgba(235,242,251,0) 76%)",
    foot: "linear-gradient(180deg, rgba(200,214,232,0) 60%, rgba(200,214,232,0.45) 100%)" }
};
const W = 1080, H = 1920;
const farthest = (x, y) => Math.max(Math.hypot(x, y), Math.hypot(W - x, y), Math.hypot(x, H - y), Math.hypot(W - x, H - y)) + 40;
/** list: [{ at, g }, { at, dur, g, x, y }, …] sorted; the first entry has no bubble */
export const groundAt = (list, f) => {
  let i = 0;
  while (i + 1 < list.length && f >= list[i + 1].at) i++;
  const cur = list[i], prev = list[i - 1];
  if (!prev || f >= cur.at + cur.dur) return { under: cur.g, over: null, r: 0, cur, light: GROUNDS[cur.g].light };
  if (cur.fade) {   // ★ 4th note: no circle — a soft, even cross-dissolve of the whole ground
    const k = rInOut(f, cur.at, cur.at + cur.dur);
    return { under: prev.g, over: cur.g, r: 0, k, cur, light: GROUNDS[prev.g].light + (GROUNDS[cur.g].light - GROUNDS[prev.g].light) * k };
  }
  const r = farthest(cur.x, cur.y) * rGlide(f, cur.at, cur.at + cur.dur);
  const k = rInOut(f, cur.at + cur.dur * 0.25, cur.at + cur.dur * 0.6);
  return { under: prev.g, over: cur.g, r, cur, light: GROUNDS[prev.g].light + (GROUNDS[cur.g].light - GROUNDS[prev.g].light) * k };
};
/** how far the incoming ground covers the point (x, y) of the frame: 0 … 1 over a short band at the bubble's edge */
export const coverAt = (gs, x, y) => {
  if (!gs.over) return GROUNDS[gs.under].light;
  if (gs.cur.fade) return gs.light;
  const d = Math.hypot(x - gs.cur.x, y - gs.cur.y);
  const c = clamp01((gs.r - d + 70) / 140);
  return GROUNDS[gs.under].light + (GROUNDS[gs.over].light - GROUNDS[gs.under].light) * c;
};
const Fill = ({ g, style }) => {
  const G = GROUNDS[g];
  return (
    <div style={{ position: "absolute", inset: 0, ...style }}>
      <div style={{ position: "absolute", inset: 0, background: G.base }} />
      <div style={{ position: "absolute", inset: 0, background: G.lift }} />
      <div style={{ position: "absolute", inset: 0, background: G.foot }} />
    </div>
  );
};
export const FilmGround = ({ list }) => {
  const f = useCurrentFrame();
  const gs = groundAt(list, f);
  if (gs.over && gs.cur.fade) return (
    <div data-probe="bg" style={{ position: "absolute", inset: 0 }}>
      <Fill g={gs.under} />
      {gs.k > 1e-3 && <Fill g={gs.over} style={{ opacity: gs.k }} />}
    </div>
  );
  // ★ 4th note: the two kept bubbles "look more like it's doing something": a soft edge that widens with the edge's speed (fake motion
  // blur, 12 px at rest → ~80 px mid-move), one mid-tint circle leading by 3 frames, and a thin glowing ring riding just ahead of the edge
  // that fades out over the last third (forum recipe: Sapphire WipeCircle border/glow, stacked offset circles, feathered iris)
  const { x, y, at, dur } = gs.cur;
  if (!gs.over) return <div data-probe="bg" style={{ position: "absolute", inset: 0 }}><Fill g={gs.under} /></div>;
  const R = farthest(x, y);
  const rad = (g) => R * rGlide(g, at, at + dur);
  const v = Math.abs(rad(f + 0.5) - rad(f - 0.5));
  const fe = Math.min(90, 12 + 0.55 * v);
  const r = gs.r + fe;                                    // the soft band ends where the hard edge used to be, plus the feather
  const mask = (rr, ff) => `radial-gradient(circle at ${x}px ${y}px, #000 0px, #000 ${Math.max(0, rr - ff).toFixed(1)}px, rgba(0,0,0,0) ${rr.toFixed(1)}px)`;
  const tR = (R + 90) * rGlide(f, at - 3, at + dur - 3);  // the mid-tint circle, 3 frames ahead
  const tOp = 1 - rInOut(f, at + dur * 0.55, at + dur);
  const t = clamp01((f - at) / dur);
  const ringOp = Math.sin(Math.PI * Math.min(1, t * 1.25)) * (1 - rInOut(f, at + dur * 0.66, at + dur));
  const lightUnder = GROUNDS[gs.under].light > 0.5;
  const rc = lightUnder ? "40,104,196" : "214,232,255";   // the ring reads on both sides of the edge: blue over white, pale over blue
  const ra = lightUnder ? 0.55 : 0.5;
  const rr = tR + 4;
  const ring = `radial-gradient(circle at ${x}px ${y}px, rgba(${rc},0) ${Math.max(0, rr - 34).toFixed(1)}px, rgba(${rc},${(ra * 0.28).toFixed(3)}) ${Math.max(0, rr - 8).toFixed(1)}px, rgba(${rc},${ra}) ${rr.toFixed(1)}px, rgba(${rc},${(ra * 0.3).toFixed(3)}) ${(rr + 10).toFixed(1)}px, rgba(${rc},0) ${(rr + 40).toFixed(1)}px)`;
  const MID = { "white>royal": "#6E9BDA", "royal>white": "#9DBDE8", "blue>white": "#7FA4D4", "white>blue": "#5C82BE", "blue>royal": "#063060", "royal>blue": "#073165" }[gs.under + ">" + gs.over] ?? GROUNDS[gs.over].base;
  return (
    <div data-probe="bg" style={{ position: "absolute", inset: 0 }}>
      <Fill g={gs.under} />
      {tR > 0.5 && tOp > 1e-3 && <div style={{ position: "absolute", inset: 0, background: MID, opacity: tOp, WebkitMaskImage: mask(tR + 30, 30 + fe * 0.6), maskImage: mask(tR + 30, 30 + fe * 0.6) }} />}
      {gs.r > 0.5 && <Fill g={gs.over} style={{ WebkitMaskImage: mask(r, fe * 2), maskImage: mask(r, fe * 2) }} />}
      {ringOp > 1e-3 && tR > 8 && <div style={{ position: "absolute", inset: 0, background: ring, opacity: ringOp }} />}
    </div>
  );
};
/** 0 … 1 … 0 over a kept bubble (for the stage's soft focus pulse) */
export const bubblePulse = (list, f) => {
  const gs = groundAt(list, f);
  if (!gs.over || gs.cur.fade) return 0;
  return Math.sin(Math.PI * clamp01((f - gs.cur.at) / gs.cur.dur));
};
