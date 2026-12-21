// @ts-nocheck
// ★ V46 builder C — CONVEYOR (1020–1110): "Berkshire does that with hundreds of billions."  (scale beat)
//   · cut in on the vault from the bay floor: Berkshire's round door (V's shared VaultDoor47) standing open in the vault wall, and two
//     roller conveyors carrying Treasury-sealed bricks OUT of the vault toward us and round the curve; a slow push;
//   · "with hundreds of billions." (1046–1105): the camera RISES to ≈ 10 m and turns to look down the whole stream — hundreds of bricks
//     running along the bay into the blue fog to the US TREASURY front at its far end.
import { WIN } from "./windows";
import { O_C, TL } from "./c47_set";
import { W, LIGHT, gatedScene } from "./c47_st";

const w0 = WIN().conveyor;
const shots = () => {
  const t = TL(), s0 = t.conv.start, end = t.conv.end;
  return [
    { a: s0, b: s0, cut: true, pos: W([1.6, 2.5, 9.6]), target: W([-1.5, 3.2, -6.0]), fov: 38 },
    { a: s0 + 1, b: t.hundreds - 14, pos: W([1.6, 2.55, 8.8]), target: W([-1.6, 3.2, -6.0]), fov: 38 },
    { a: t.hundreds - 24, b: t.billions + 30, pos: W([2.4, 10.4, 1.6]), target: W([-26, 0.4, 7.2]), fov: 40 },
    { a: t.billions + 24, b: end + 12, pos: W([2.3, 10.7, 1.3]), target: W([-27, 0.4, 7.2]), fov: 39 },
  ];
};
export const ST = { id: "conveyor", origin: O_C, from: w0.start - 8, to: w0.end + 8, light: LIGHT, lightGain: () => 1.5,   /* V46 integrator: the aisle read dim and flat */ shots,
  Scene: gatedScene(w0.start - 8, w0.end + 8, -1e9), sfx: () => [] };
