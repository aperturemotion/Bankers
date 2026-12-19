// @ts-nocheck
// ★ V46 rebuild (builder V) — FAIR (1658–1875): "He's still the richest person alive, by a long way: worth more than Jeff Bezos,
//   Mark Zuckerberg and Larry Page put together."   In the same vault: his money and theirs as cash to scale (Bloomberg, Dec 17, 2026).
//   Two loads of banded $100 bricks on pallets in front of the deposit-box wall, dim until their spotlights (a ceiling track) come on:
//   · cut in low on HIS load (the pallet, the bottom courses, its label ELON MUSK / $946 BILLION); his two spots warm up on "richest";
//   · one rise up the load to its top on "by a long way:" (settled);
//   · hard cut on "worth" to the foot of the second load, dim; its three sections light one by one ON the names — JEFF BEZOS (bottom),
//     MARK ZUCKERBERG, LARRY PAGE (top) — as the camera rises with them and draws back;
//   · "put together." both loads whole, his clearly taller (the gap ≈ $89 billion speaks for itself), the four labels readable.
import { WIN } from "./windows";
import { O_VAULT, Wv, LIGHT, VaultScene, T, HIS, THEIRS, FRONT_Z, HIS_TOP, labelY } from "./v46_plan";

const w0 = WIN().fair;
const shots = () => {
  const t = T(), hx = HIS.x, tx = THEIRS.x, fz = FRONT_Z, mid = (hx + tx) / 2;
  return [
    // the cut in: low on his load from its left front (the second load hidden behind it), the label centred above the caption
    { a: t.s0, b: t.s0, cut: true, pos: Wv([hx - 1.15, 0.36, fz + 3.25]), target: Wv([hx - 0.05, 1.02, fz]), fov: 34 },
    { a: t.s0 + 1, b: t.richest + 6, pos: Wv([hx - 1.1, 0.42, fz + 3.2]), target: Wv([hx - 0.05, 1.06, fz]), fov: 34 },
    // the rise up the load to its top (the top course and the air above it)
    { a: t.richest + 2, b: t.way + 8, pos: Wv([hx - 0.95, HIS_TOP + 0.36, fz + 2.85]), target: Wv([hx - 0.02, HIS_TOP - 0.4, fz]), fov: 34 },
    { a: t.way + 8, b: t.worth, pos: Wv([hx - 0.92, HIS_TOP + 0.38, fz + 2.83]), target: Wv([hx - 0.02, HIS_TOP - 0.4, fz]), fov: 34 },
    // the cut on "worth": the foot of the second load from its right front (his hidden behind it), dim
    { a: t.worth, b: t.worth, cut: true, pos: Wv([tx + 0.9, 0.7, fz + 2.25]), target: Wv([tx + 0.06, labelY(THEIRS, 0) + 0.04, fz]), fov: 34 },
    { a: t.worth + 1, b: t.jeff + 10, pos: Wv([tx + 0.86, 0.74, fz + 2.3]), target: Wv([tx + 0.06, labelY(THEIRS, 0) + 0.05, fz]), fov: 34 },
    // up the load with its names, drawing back
    { a: t.jeff + 2, b: t.mark + 8, pos: Wv([tx + 0.85, labelY(THEIRS, 1) - 0.1, fz + 2.9]), target: Wv([tx + 0.04, labelY(THEIRS, 1), fz]), fov: 34 },
    { a: t.mark + 4, b: t.larry + 6, pos: Wv([tx + 0.7, labelY(THEIRS, 2) - 0.3, fz + 4.7]), target: Wv([tx - 0.1, labelY(THEIRS, 2) - 0.22, fz]), fov: 34 },
    // "put together.": both loads whole
    { a: t.larry - 2, b: t.together + 10, pos: Wv([mid + 0.3, 1.62, fz + 9.1]), target: Wv([mid, 1.12, fz - 0.25]), fov: 34 },
    { a: t.together + 8, b: t.end + 12, pos: Wv([mid + 0.26, 1.66, fz + 9.35]), target: Wv([mid, 1.13, fz - 0.25]), fov: 34 },
  ];
};
export const ST = { id: "fair", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots, Scene: VaultScene, sfx: () => [] };
