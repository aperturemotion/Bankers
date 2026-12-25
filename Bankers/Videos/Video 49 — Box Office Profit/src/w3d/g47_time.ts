// @ts-nocheck
// ★ V46 builder G — the counting room's clock (filing + grid): every action keyed to its word (windows.wAt), film frames.
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { STACK_TOP, STACK_Y0 } from "./g47_room";
export const GT = () => {
  const wf = WIN().filing, wg = WIN().grid;
  const berk = wAt("berkshire", wf.start), filing = wAt("filing", berk), sept = wAt("september 30", filing), shows = wAt("shows", sept),
    where = wAt("where", shows), pile = wAt("pile", where), sits = wAt("sits.", pile);
  const about = wAt("about", wg.start), nine = wAt("9 of every 10 dollars", about), treas = wAt("treasury", nine), bills = wAt("bills.", treas);
  return { fs: wf.start, fe: wf.end, gs: wg.start, ge: wg.end, berk, filing, sept, shows, where, pile, sits, about, nine, treas, bills };
};
// the three carts on the floor rail: each rolls out of the gate on its own and stops behind the one before (z of its centre)
export const CARTS = [
  { id: 0, kind: "tbill", z0: -3.6, z1: 1.1, a: 336, b: 416 },
  { id: 1, kind: "tbill", z0: -3.6, z1: 0.12, a: 372, b: 428 },
  { id: 2, kind: "cash", z0: -3.6, z1: -0.86, a: 398, b: 440 },
];
export const cartsAt = (f) => CARTS.map((c) => ({ id: c.id, kind: c.kind, z: c.z0 + (c.z1 - c.z0) * ease(f, c.a, c.b) }));
// the grid: stack i (0..8) turns 5 f after the one before it, from "9 of every 10 dollars"; a 6-f eased wipe top to bottom; stack 9 stays cash
export const TURN = { gap: 5, dur: 6 };
export const wipeAt = (f) => {
  const t = GT();
  return Array.from({ length: 10 }, (_, i) => {
    if (i === 9) return 99;
    const a = t.nine + i * TURN.gap;
    if (f < a) return 99;
    return (STACK_TOP + 0.08) + (STACK_Y0 - 0.08 - (STACK_TOP + 0.08)) * ease(f, a, a + TURN.dur);
  });
};
// each plate's letters light in a 6-f eased ramp starting the frame before its word (half lit 2 f after the word's first frame)
export const glows = (f) => { const t = GT(); return { sep: ease(f, t.sept - 1, t.sept + 5), big: ease(f, t.treas - 1, t.treas + 5), lab: ease(f, t.bills - 1, t.bills + 5) }; };
// the station light, the same for both stations (they share the room; Main cross-fades their gains → the sum stays 1)
export const LIGHT = { target: [0.2, 1.2, -1.0], shadowBox: 7.5, keyI: 1.5, fillI: 0.3, rimI: 0.55, key: [-5, 8, 7] };
