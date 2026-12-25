// @ts-nocheck
// ★ V47 builder D — MIRROR-ONLY stand-ins for the neighbours' first cuts (street at 454, ratesheet at 1120), so smoothCam treats D's
//   windows exactly as in the integrated film (a hard cut there keeps the 30 f before it raw). Nothing is drawn. NOT for the integrated list.
import { WIN } from "./windows";
const stub = (id, origin) => {
  const w = WIN()[id];
  return { id, origin, from: w.start - 8, to: w.start + 40, light: { target: [0, 0, 0], shadowBox: 4, keyI: 0, fillI: 0, rimI: 0 },
    shots: () => [{ a: w.start, b: w.start, cut: true, pos: [origin[0], 2, origin[2] + 6], target: [origin[0], 1, origin[2]], fov: 40 }], Scene: () => null, sfx: () => [] };
};
export const STUB_STREET = stub("street", [1600, 0, 0]);
export const STUB_RATE = stub("ratesheet", [3200, 0, 0]);
