// @ts-nocheck
// ★ V46 builder C — FILL (1110–1279): "At the late-November bill rate, its pile earns about $15 billion a year before tax." (the ONE fill)
//   ★ v2 (2026-12-21, clean style): cut to the cash silo, framed low and centred on its sight glass; from "late-November" bundles pour in —
//   through the glass each one falls, spins, lands on its course, bounces twice and settles (c47_silo bundlePose, a pure function of f);
//   the camera RISES straight up with the level (y only, the same aim offset: no push, no swing) to the silo's top, where the return line's
//   bundles arc off the incline into the hopper; "$15 billion" (1189): the plate $15B A YEAR pops in; "before" (1243): BEFORE TAX under it.
import { WIN } from "./windows";
import { O_C, TL, CAMY, CAMD } from "./c47_set";
import { SILO } from "./c47_path";
import { W, LIGHT, gatedScene } from "./c47_st";

const w0 = WIN().fill, wc = WIN().conveyor;
const sx = SILO.x, sz = SILO.z;
const shots = () => {
  const t = TL(), s0 = t.fill.start;
  const at = (y) => ({ pos: W([sx, y, sz + CAMD]), target: W([sx, y, sz]), fov: 32 });
  return [
    { a: s0, b: s0, cut: true, ...at(CAMY.low) },
    { a: t.late + 4, b: t.b15 + 2, ...at(CAMY.top) },
    { a: t.b15 + 3, b: t.fill.end + 6, ...at(CAMY.top) },
  ];
};
export const ST = { id: "fill", origin: O_C, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots,
  Scene: gatedScene(w0.start - 8, w0.end + 8, wc.end + 8), sfx: () => [] };
