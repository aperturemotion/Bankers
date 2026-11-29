// @ts-nocheck
// ★ V39 station VAULT (builder C): "When he died, he owned at least 95 stocks. The certificates in his safe deposit box stood about
//   5 inches high." (1108–1334; WSJ 19 Mar 2015). A bank vault (c_vault.tsx): the wall of brass safe-deposit doors and the viewing table.
//   ★ rev 2026-11-28 (Timur's cinematic rules, V38 → V39):
//   · ARRIVAL (cut: true at start): a match on paper — `shares` ends on his stack of certificates; we land on the estate's typed
//     inventory (SCHEDULE B — STOCKS AND BONDS) lying on the vault's viewing table at the same place in frame, the wall of brass doors
//     above it.
//   · "When he died,": the box's door swings open. "95 stocks.": the appraiser's pencil writes 95 in the inventory's count blank and
//     rings it (the figure on the object; the 2-D counter is gone). Then the box slides out of its slot along the table to just behind
//     the sheet; on "certificates" its steel shell turns to clear glass (the rim flashes, then holds faint) and shows the stack; on "box"
//     the steel rule slides in beside it; on "5 inches" the rule's own blue 5-inch line and its 5 IN plate light (no line drawn across).
//   · ONE slow glide in and right (0.95 → 0.68 m) from the inventory's count line to the box, the stack and the rule.
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease, easeOut } from "./kit";
import { VaultSet, TT, boxCentre, STACK_Z, STACK_H, FLOOR_T, rulerPos, INV } from "./c_vault";

export const VAULT_ORIGIN = [1800, 0, 0];
const O = VAULT_ORIGIN;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const T = () => {
  const w = WIN().vault;
  const died = wAt("died,", w.start), stocks = wAt("95 stocks.", w.start), certs = wAt("certificates", w.start), box = wAt("box", w.start), inches = wAt("5 inches", w.start);
  return { start: w.start, end: w.end, died, stocks, certs, box, inches,
    open: [died + 10, died + 34],               // the door swings open on "died,"
    write: [stocks, stocks + 24],               // the pencil writes 95 and rings it
    slide: [stocks + 20, certs - 6],            // the box slides out to the table (lands just before "certificates")
    glass: [certs, certs + 10], ruler: [box - 4, box + 26], level: [inches - 6, inches + 10] };
};
const state = (f) => {
  const t = T();
  return {
    open: ease(f, t.open[0], t.open[1]),
    write: ease(f, t.write[0], t.write[1]),
    slide: ease(f, t.slide[0], t.slide[1]),
    glass: ease(f, t.glass[0], t.glass[1]),
    flash: Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - t.glass[0]) / 16)))) * (f >= t.glass[0] ? 1 : 0),
    ruler: easeOut(f, t.ruler[0], t.ruler[1]),
    level: ease(f, t.level[0], t.level[1]),
  };
};
const Scene = ({ f }) => <VaultSet {...state(f)} />;
// a camera pose round a target: azimuth from +z toward +x, elevation above the horizontal, distance (degrees, metres)
const orb = (tg, az, el, D) => { const A = az * Math.PI / 180, E = el * Math.PI / 180; return [tg[0] + D * Math.cos(E) * Math.sin(A), tg[1] + D * Math.sin(E), tg[2] + D * Math.cos(E) * Math.cos(A)]; };
// the centre of the top certificate's name line (Stack: on the stack's top at the box's centre, the sheet turned a quarter so its name runs along −z)
// the low closing view's aim: between the stack (x ≈ 0.13) and the rule (x ≈ 0.27), at the stack's mid-height, on its front face
const LOWT = [0.16, TT + FLOOR_T + STACK_H * 0.55, -0.6];
const TOPNAME = (() => { const b = boxCentre(1); return [b[0] + 0.001, TT + FLOOR_T + STACK_H + 0.0006, b[2]]; })();   // (Stack is centred in the box)
const shots = () => {
  const t = T();
  return [
    // the inventory on the table (lower frame), the brass doors above it — the match on the certificates' stack
    { a: t.start, b: t.start, cut: true, pos: Wp(orb([0.45, 0.93, -0.47], 32, 31, 0.92)), target: Wp([0.45, 0.93, -0.47]), fov: 40 },
    // ★ rev 2026-11-29 (Timur, ~43 s: "lower the camera a bit towards the end of the scene, so the ruler is actually seen, and the 5 inches
    //   on the ruler … facing the ruler forwards and the stack of stocks also"): the end is a LOW, FRONT-ON view at the stack's mid-height,
    //   square to the steel rule standing at the stack's front-right edge, held through "5 inches high." One monotone glide (the distance
    //   only shrinks, no reversal), the shots overlapping 8 f:
    // 1. a slight drift on the inventory while 95 is written on its word, the box sliding out beyond it
    { a: t.start + 1, b: t.write[1] + 8, pos: Wp(orb([0.41, 0.95, -0.5], 26, 27, 0.9)), target: Wp([0.41, 0.95, -0.5]), fov: 40 },
    // 2. down to the stack's mid-height, front-on: the stack through the clear front and the rule beside it, its 5 IN level with the top
    { a: t.write[1], b: t.inches + 2, pos: Wp(orb(LOWT, 3, 6, 0.82)), target: Wp(LOWT), fov: 40 },
    // 3. held there through "5 inches high." with a slow, slight push (the lit 5-inch line and 5 IN plate readable to the cut)
    { a: t.inches - 6, b: t.end + 8, pos: Wp(orb([LOWT[0] + 0.035, LOWT[1] + 0.005, LOWT[2]], 2, 5, 0.62)), target: Wp([LOWT[0] + 0.035, LOWT[1] + 0.005, LOWT[2]]), fov: 40 },
  ];
};
const sfx = () => {
  const t = T();
  return ([
    cueAt("ee_click_click_01", t.open[0] - 2, 6, 0.25),                          // the guard and renter keys turn
    cueAt("ov_chalk", t.write[0], t.write[1] - t.write[0], 0.16),                  // the pencil writes 95 and rings it
    cueAt("ov_drawer", t.slide[0], t.slide[1] - t.slide[0], 0.3),                // the steel box slides out along the table
    cueAt("ee_click_click_01", t.ruler[1] - 6, 5, 0.16),                          // the rule's foot settles on the table
  ]).map((c) => ({ ...c, fade: 4 }));
};
export const ST = { id: "vault", origin: O, from: WIN().vault.start - 8, to: WIN().vault.end + 8, light: { target: [0.1, TT, -0.5], shadowBox: 1.4, keyI: 1.0, fillI: 0.3, rimI: 0.8 }, shots, Scene, sfx };
