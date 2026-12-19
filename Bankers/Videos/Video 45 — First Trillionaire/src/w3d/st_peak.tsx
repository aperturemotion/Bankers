// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) station PEAK (builder L, origin [2400,0,0]) — "That was the top."
//   Hard cut in (774): the stack climbing high over the cloud deck, its plume bright under it against the darkening blue sky, the thin
//   warm line on the far horizon; the camera alongside and below, drifting slowly up with it (settled; the stack holds its place in the
//   frame while the deck falls away). Hard cut out at 814.
import { WIN } from "./windows";
import { PeakSet, L, PEAK_Y0 } from "./l46_set";

const W0 = () => WIN().peak;
const Scene = ({ f }) => <PeakSet f={f} f0={W0().start} />;
const shots = () => {
  const w = W0();
  return [
    { a: w.start, b: w.start, cut: true, pos: L(-150, 105, 460), target: L(0, PEAK_Y0 + 20, 0), fov: 34 },
    { a: w.start, b: w.end + 16, pos: L(-147, 125, 458), target: L(0, PEAK_Y0 + 44, 0), fov: 34 },
  ];
};
const sfx = () => [];
export const ST = { id: "peak", origin: [2400, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 160, 0], shadowBox: 80, keyI: 0.8, fillI: 0.55, rimI: 0.8, key: [-40, 30, 45] }, shots, Scene, sfx };
