// @ts-nocheck
// ★ V48 builder B — ONE camera move through both windows (no cut between them): off the hanging aisle sign, down to the basket on the belt, along
//   with it toward the register, past the scanner and in to the two receipts. Travelled at a designed image speed (b48_glide camGlide).
import { camGlide } from "./b48_glide";
import { O, TB, basketX, PX, PTOP, PZ } from "./b48_lay";
import { SIGN } from "./b48_store";
import { wAt } from "./windows";
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
let _c = null;
export const move = () => {
  if (_c) return _c;
  const { A, C, la, lc, n13, p91 } = TB(), a = A.start, b = C.end + 9;
  // the sign stays whole while the voice is on it (to about "government's"), then the camera trucks along the lane and pushes in to the pair
  const cy = PTOP + 0.06, go = wAt("government's", A.start), P = globalThis.__b48prof || {};
  const prof = [[a, 7], [a + 0.15 * la, P.p1 ?? 11], [a + 0.34 * la, P.p2 ?? 8], [go - 0.02 * la, P.p3 ?? 7.6], [go + 0.19 * la, P.p4 ?? 27], [C.start + 0.19 * lc, P.p5 ?? 27], [p91 - 0.01 * lc, 3], [C.start + 0.46 * lc, 0.6], [b, 0.6]];
  // the frames keys 1 and 2 fall on follow from the profile; the camera's x at those keys is the basket's x there (a few fixed-point passes)
  let f1 = a + 0.3 * la, f2 = go, g = null;
  for (let it = 0; it < 8; it++) {
    const x1 = basketX(f1) + 0.03, x2 = basketX(f2) + 0.05, p0 = [x1 - 0.02, 1.38, 2.0], s = [SIGN.x, SIGN.y - 0.62, SIGN.z], d = Math.hypot(s[0] - p0[0], s[1] - p0[1], s[2] - p0[2]), k0 = 2.15 / d;
    const keys = [
      { pos: w(p0), target: w([p0[0] + (s[0] - p0[0]) * k0, p0[1] + (s[1] - p0[1]) * k0, p0[2] + (s[2] - p0[2]) * k0]), fov: 37 },   // the sign, centred
      { pos: w([x1, 1.32, 2.2]), target: w([x1, 1.125, 0]), fov: 38 },                             // the basket under the sign
      { pos: w([x2, 1.33, 2.16]), target: w([x2, 1.12, 0]), fov: 38 },                             // travelling with the basket
      { pos: w([P.mx ?? 0.36, 1.2, P.mz ?? 1.62]), target: w([(P.mx ?? 0.36) + 0.02, 1.07, 0.02]), fov: 34.5 },   // both printers already in the frame
      { pos: w([PX, cy + 0.02, PZ + 0.862]), target: w([PX, cy, PZ]), fov: 30 },                   // the two receipts, centred as a pair
      { pos: w([PX, cy + 0.012, PZ + 0.838]), target: w([PX, cy - 0.001, PZ]), fov: 30 },
    ];
    g = camGlide({ keys, a, b, prof }); f1 = g.info.keyAt[1]; f2 = g.info.keyAt[2];
  }
  globalThis.__b48dbg && console.error("b48 cam", JSON.stringify(g.info), basketX(f1), basketX(f2));
  return (_c = g);
};
export const shotsIn = (which) => {
  const { A, C } = TB(), g = move();
  const cut = { a: A.start, b: A.start, cut: true, raw: true, ...g.first };
  return which === "aisle" ? [cut, ...g.shots.filter((s) => s.a < C.start)] : g.shots.filter((s) => s.a >= C.start);
};
