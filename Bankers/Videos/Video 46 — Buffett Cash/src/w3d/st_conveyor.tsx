// @ts-nocheck
// ★ V46 builder C — CONVEYOR (1020–1110): "Berkshire does that with hundreds of billions."  (scale beat)
//   ★ v2 (2026-12-21, clean style; Timur liked this scene: "easy to see, understand, and visualize … clean and this minimalist style" — minus
//   the background's little dots and the odd vault). TWO shots, each ONE eased single-axis move (no combined forward-and-up, no swing):
//   · "Berkshire does that" — cut in, centred on the plain steel portal under the BERKSHIRE HATHAWAY plate: the two roller lines carry cash
//     bundles out of the vault toward us and round the curve; a slow push straight in along the view axis (the aim fixed);
//   · "with hundreds of billions." — a hard cut (between two settled framings) high over the bay, looking along the whole stream to the
//     U.S. TREASURY front at its far end; the camera RISES straight up (y only, the aim fixed) to show more of the hundreds of bundles.
import { WIN } from "./windows";
import { O_C, TL } from "./c47_set";
import { W, LIGHT, gatedScene } from "./c47_st";

const w0 = WIN().conveyor;
const shots = () => {
  const t = TL(), s0 = t.conv.start, end = t.conv.end, c2 = t.hundreds - 2;
  const T1 = [0, 1.7, -6.0], P1 = [0, 2.1, 7.2];
  // the push: 1.7 m straight along the view axis toward the portal
  const d = [T1[0] - P1[0], T1[1] - P1[1], T1[2] - P1[2]], n = Math.hypot(...d), k = 1.7 / n;
  const P1b = [P1[0] + d[0] * k, P1[1] + d[1] * k, P1[2] + d[2] * k];
  const T2 = [-24, 2.5, 7.0];   // aimed so the U.S. TREASURY frieze stays in frame through the rise
  return [
    { a: s0, b: s0, cut: true, pos: W(P1), target: W(T1), fov: 36 },
    { a: s0 + 1, b: c2 - 1, pos: W(P1b), target: W(T1), fov: 36 },
    { a: c2, b: c2, cut: true, pos: W([2.6, 6.0, 7.0]), target: W(T2), fov: 40 },
    { a: c2 + 1, b: end + 8, pos: W([2.6, 9.6, 7.0]), target: W(T2), fov: 40 },
  ];
};
export const ST = { id: "conveyor", origin: O_C, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots,
  Scene: gatedScene(w0.start - 8, w0.end + 8, -1e9), sfx: () => [] };
