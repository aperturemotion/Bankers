// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) station ROCKET (builder L, origin [2400,0,0]) — "a rocket company,"
//   Hard cut in (1254) on a settled, close framing of Starship on the pad at dusk (the stack waiting, frost on the booster below):
//   the SPACEX wordmark in black running down the ship's steel reads clearly from the cut and on "rocket" (1265); one slow push in.
//   Hard cut out at 1281.
import { WIN } from "./windows";
import { PadSet, L } from "./l46_set";

const W0 = () => WIN().rocket;
const Scene = ({ f }) => <PadSet f={f} lift={false} />;
const shots = () => {
  const w = W0();
  return [
    { a: w.start, b: w.start, cut: true, pos: L(-36.5, 106, 43.5), target: L(0, 113, 0), fov: 38 },
    { a: w.start, b: w.end + 16, pos: L(-33.5, 106.5, 40), target: L(0, 113, 0), fov: 38 },
  ];
};
const sfx = () => [];
export const ST = { id: "rocket", origin: [2400, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 100, 0], shadowBox: 80, keyI: 0.75, fillI: 0.55, rimI: 0.7, key: [-40, 30, 45] }, shots, Scene, sfx };
