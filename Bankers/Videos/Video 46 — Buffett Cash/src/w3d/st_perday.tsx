// @ts-nocheck
// ★ V46 builder C — PERDAY (1279–1333): "That's the $42 million a day."
//   A glide (no cut) sideways and a little down from the silo's sign to beside the full column: the split-flap cash counter on its posts
//   rolls $00M → $11M → $22M → $32M → $42M, its last flap landing on "$42 million" (1295), PER DAY engraved under it; settled to 1333.
import { WIN } from "./windows";
import { O_C, TL, COUNTER_AT } from "./c47_set";
import { SILO } from "./c47_path";
import { W, LIGHT, gatedScene } from "./c47_st";

const w0 = WIN().perday, wf = WIN().fill;
const shots = () => {
  const t = TL(), s0 = t.perday.start, sx = SILO.x, cz = COUNTER_AT.z, y = COUNTER_AT.y;
  return [
    { a: s0 - 10, b: t.m42 - 4, pos: W([sx + 2.6, y + 0.2, cz + 11.3]), target: W([sx + 2.7, y - 0.05, cz]), fov: 34 },
    { a: t.m42 - 4, b: t.perday.end + 12, pos: W([sx + 2.5, y + 0.15, cz + 10.9]), target: W([sx + 2.55, y - 0.05, cz]), fov: 34 },
  ];
};
export const ST = { id: "perday", origin: O_C, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots,
  Scene: gatedScene(w0.start - 8, w0.end + 8, wf.end + 8), sfx: () => [] };
