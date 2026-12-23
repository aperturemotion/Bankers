// @ts-nocheck
// ★ V48 builder B — ONE camera move through both windows (no cut between them): off the hanging aisle sign, down to the basket on the belt, along
//   with it toward the register, past the scanner and in to the two receipts. Travelled at a designed image speed (b48_glide camGlide).
import { camGlide } from "./b48_glide";
import { O, TB, basketX, PX, PTOP, PZ } from "./b48_lay";
import { SIGN } from "./b48_store";
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
let _c = null;
export const move = () => {
  if (_c) return _c;
  const { A, C, la, lc, n13, p91 } = TB(), a = A.start, b = C.end + 9;
  const cy = PTOP + 0.06, prof = [[a, 8.5], [a + 0.15 * la, 14.5], [a + 0.34 * la, 10], [n13 + 0.13 * la, 9.4], [C.start - 0.13 * la, 25], [C.start + 0.12 * lc, 25], [p91 - 0.01 * lc, 3], [C.start + 0.46 * lc, 0.6], [b, 0.6]];
  // the frames keys 1 and 2 fall on follow from the profile; the camera's x at those keys is the basket's x there (a few fixed-point passes)
  let f1 = a + 0.3 * la, f2 = n13 + 0.2 * la, g = null;
  for (let it = 0; it < 6; it++) {
    const x1 = basketX(f1) + 0.03, x2 = basketX(f2) + 0.08, p0 = [x1 - 0.02, 1.38, 2.0], s = [SIGN.x, SIGN.y - 0.62, SIGN.z], d = Math.hypot(s[0] - p0[0], s[1] - p0[1], s[2] - p0[2]), k0 = 2.15 / d;
    const keys = [
      { pos: w(p0), target: w([p0[0] + (s[0] - p0[0]) * k0, p0[1] + (s[1] - p0[1]) * k0, p0[2] + (s[2] - p0[2]) * k0]), fov: 37 },   // the sign, centred
      { pos: w([x1, 1.32, 2.2]), target: w([x1, 1.125, 0]), fov: 38 },                             // the basket under the sign
      { pos: w([x2, 1.33, 2.14]), target: w([x2 + 0.01, 1.12, 0]), fov: 38 },                    // travelling with the basket
      { pos: w([PX - 0.02, cy + 0.02, PZ + 0.868]), target: w([PX, cy, PZ]), fov: 30 },            // the two receipts
      { pos: w([PX + 0.012, cy + 0.008, PZ + 0.835]), target: w([PX, cy - 0.001, PZ]), fov: 30 },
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
