// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) station LAUNCH (builder L, origin [2400,0,0]) — STARBASE, BOCA CHICA, AT BLUE DUSK.
//   "Four days later, the stock hit its all-time high,"
//   · cut in (613) low and wide on the grass flats: the whole stack on the mount beside the tower, the thin warm line on the horizon;
//     "Four days later, the stock" the camera rises slowly;
//   · LIFT-OFF on "hit" (656): the 33 engines light (a 7-frame ramp), the exhaust strikes the deflector and the steam/smoke rolls out
//     from under the mount; hold-down release 7 f later; the stack climbs and clears the tower on "all-time high," (666–692), the camera
//     tilting up after it. Nothing on screen but the real thing; no numbers.
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { PadSet, L, LT } from "./l46_set";

const Scene = ({ f }) => <PadSet f={f} lift />;
const shots = () => {
  const w = WIN().launch, t = LT();
  return [
    { a: w.start, b: w.start, cut: true, pos: L(40, 4, 316), target: L(0, 56, 0), fov: 40 },
    { a: w.start, b: t.ign, pos: L(37, 9, 311), target: L(0, 59, 0), fov: 40 },
    { a: t.ign + 4, b: w.end + 8, pos: L(34, 12, 306), target: L(0, 90, 0), fov: 40 },
  ];
};
// the engines' roar as they light: one low rumble, faded in with the flame and out under the cut
const sfx = () => { const t = LT(), w = WIN().launch; return [{ ...cueAt("a45_rumble", t.ign, w.end - t.ign + 4, 0.34), fadeIn: 5, fade: 10 }]; };
const W0 = () => WIN().launch;
export const ST = { id: "launch", origin: [2400, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 60, 0], shadowBox: 80, keyI: 0.75, fillI: 0.55, rimI: 0.7, key: [-40, 30, 45] }, shots, Scene, sfx };
