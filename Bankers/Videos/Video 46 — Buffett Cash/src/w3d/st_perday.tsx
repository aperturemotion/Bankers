// @ts-nocheck
// ★ V46 builder C — PERDAY (1279–1333): "That's the $42 million a day."
//   ★ v2 (2026-12-21, clean style; Timur: "The 41 million per day, also disgusting, could be changed completely"): no flip board. A glide (no
//   cut) straight ACROSS (x only, the same height and aim offset) from the silo's $15B plate to the shared floating figure (clean46
//   FigureFloat, the same as the inflow's): $0M counts up and lands on $42M on "$42 million" (1295), PER DAY under it; then still to 1333.
import { WIN } from "./windows";
import { O_C, TL, FIG, CAMY, CAMD } from "./c47_set";
import { SILO } from "./c47_path";
import { W, LIGHT, gatedScene } from "./c47_st";

const w0 = WIN().perday, wf = WIN().fill;
const shots = () => {
  const t = TL(), s0 = t.perday.start, sz = SILO.z;
  const at = { pos: W([FIG.x, CAMY.top, sz + CAMD]), target: W([FIG.x, CAMY.top, sz]), fov: 32 };
  return [
    { a: s0 - 6, b: t.m42 - 2, ...at },
    { a: t.m42 - 1, b: t.perday.end + 12, ...at },
  ];
};
export const ST = { id: "perday", origin: O_C, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots,
  Scene: gatedScene(w0.start - 8, w0.end + 8, wf.end + 8), sfx: () => [] };
