// @ts-nocheck
// ★ V46 builder C — FILL (1110–1279): "At the late-November bill rate, its pile earns about $15 billion a year before tax." (the ONE fill)
//   · cut to the return side of the bay: the stream coming BACK from the Treasury rides the cleated incline up into the cash silo;
//   · from "late-November" (1118) bricks pour into the silo — through its sight glass they fall and land, course by course; the camera
//     pushes in to the glass and RISES with the level (full by ≈ 1205);
//   · "$15 billion" (1189): the brass sign at the top reads $15B A YEAR (engraved, 6-f fade); "before tax." (1259): BEFORE TAX.
import { WIN } from "./windows";
import { O_C, TL } from "./c47_set";
import { SILO } from "./c47_path";
import { W, LIGHT, gatedScene } from "./c47_st";

const w0 = WIN().fill, wc = WIN().conveyor;
const sx = SILO.x, sz = SILO.z;
const shots = () => {
  const t = TL(), s0 = t.fill.start;
  return [
    // the return side of the bay: the silo, the incline bringing the stream back up into its hopper
    { a: s0, b: s0, cut: true, pos: W([-3.0, 3.0, 25.5]), target: W([3.0, 5.0, sz]), fov: 38 },
    // one long ease in to the glass and up with the level, arriving under the sign for "$15 billion"
    { a: s0 + 1, b: t.b15 - 2, pos: W([sx - 0.55, 8.5, sz + 8.4]), target: W([sx - 0.05, 8.75, sz + 1.5]), fov: 36 },
    { a: t.b15 - 2, b: t.fill.end + 6, pos: W([sx - 0.6, 8.7, sz + 8.9]), target: W([sx - 0.05, 8.8, sz + 1.5]), fov: 36 },
  ];
};
export const ST = { id: "fill", origin: O_C, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots,
  Scene: gatedScene(w0.start - 8, w0.end + 8, wc.end + 8), sfx: () => [] };
