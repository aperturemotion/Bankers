// @ts-nocheck
// ★ V45 v5, builder W — FAIR (1958–2125), ONE CONTINUOUS SCENE, no cut: "He's still the richest person alive, worth more than Jeff Bezos,
//   Mark Zuckerberg and Larry Page put together."  (Bloomberg, December 17, 2026)  — a marble bank hall at night (w46_hall).
//   · cut in (start + 1) low on HIS column of banded $100 bricks on its pallet; on "richest" (1975) the ceiling spots warm up on its
//     tag: ELON MUSK / NET WORTH / $946 BILLION / BLOOMBERG, DECEMBER 17, 2026;
//   · "alive, worth more than": the camera glides right, past the gap, to the foot of the second column — one column of three
//     sections on one pallet, a brass sign totem beside it;
//   · "Jeff" (2032): the amazon lightbox beside the bottom section comes on: JEFF BEZOS / $368 BILLION;
//   · the camera rises with the column (one crane move): "Mark" (2062) the Meta sign beside the middle section: MARK ZUCKERBERG /
//     $248 BILLION; "Larry" (2086) the Google sign beside the top section: LARRY PAGE / $241 BILLION;
//   · "put together." (2102 / 2110): the camera pulls back and settles on the two towers side by side, both whole — his and the three
//     stacked as one — and the totem's top sign comes on: TOGETHER / $857 BILLION. Settled for 2125; a gentle drift to end + 8.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { FairHall, HIS, THREE3, FRONT_Z, HIS_TAG_Y, TOTEM, SIGN_Y } from "./w46_hall";

export const O_FAIR = [3240, 0, 0];
const Wf = (p) => [p[0] + O_FAIR[0], p[1] + O_FAIR[1], p[2] + O_FAIR[2]];
export const T = () => {
  const w = WIN().fair, s0 = w.start;
  const richest = wAt("richest", s0), alive = wAt("alive,", richest), worth = wAt("worth", alive), jeff = wAt("jeff", worth), mark = wAt("mark", jeff);
  const larry = wAt("larry", mark), page = wAt("page", larry), put = wAt("put", page), together = wAt("together.", put);
  return { s0, end: w.end, richest, alive, worth, jeff, mark, larry, page, put, together };
};
// a backlit sign: its lamps reach full over 6 f from the name's own frame; the spots warm over 8 f
const lamp = (f, a, n = 6) => ease(f, a, a + n);
export const lightsAt = (f) => {
  const t = T();
  return { hisOn: lamp(f, t.richest - 1, 8), threeOn: lamp(f, t.worth, 14), signsOn: [lamp(f, t.jeff), lamp(f, t.mark), lamp(f, t.larry), lamp(f, t.together)] };
};
const Scene = ({ f }) => <FairHall f={f} {...lightsAt(f)} />;
const shots = () => {
  const t = T(), hx = HIS.x, sx = TOTEM.x, fz = FRONT_Z, ys = SIGN_Y();
  const sz = fz + 2.75;   // the sign framings' distance
  const sign = (y) => ({ pos: Wf([sx - 0.32, y + 0.12, sz]), target: Wf([sx - 0.2, y - 0.06, TOTEM.z]) });
  const mid = (hx - 0.47 + sx + 0.41) / 2;
  return [
    // the cut in: low on his column, the (still dark) tag centred above the caption
    { a: t.s0, b: t.s0, cut: true, pos: Wf([hx - 0.55, 0.95, fz + 2.55]), target: Wf([hx - 0.02, 1.02, fz]), fov: 34 },
    { a: t.s0 + 1, b: t.richest + 6, pos: Wf([hx - 0.42, 0.97, fz + 2.3]), target: Wf([hx - 0.01, 1.03, fz]), fov: 34 },
    // "alive, worth more than": the glide right to the foot of the second column and its first sign
    { a: t.richest + 2, b: t.jeff - 1, ...sign(ys[0]), fov: 34 },
    // the crane up the column: Mark, then Larry
    { a: t.jeff + 8, b: t.mark - 1, ...sign(ys[1]), fov: 34 },
    { a: t.mark + 1, b: t.larry + 1, ...sign(ys[2]), fov: 34 },
    // "put together.": the pull back to both towers, whole, side by side; settled for the end
    { a: t.larry + 6, b: t.together + 13, pos: Wf([mid - 0.25, 1.3, fz + 8.6]), target: Wf([mid - 0.05, 1.55, 0]), fov: 40 },
    { a: t.together + 13, b: t.end + 16, pos: Wf([mid - 0.28, 1.3, fz + 8.35]), target: Wf([mid - 0.05, 1.55, 0]), fov: 40 },
  ];
};
// the hall's house light is low until "richest": his spots and the house light come up together (a real lamp's 7-f rise), so the tag's
// print is not read before its word
const lightGain = (f) => { const t = T(); return 0.12 + 0.88 * ease(f, t.richest - 1, t.richest + 6); };
const w0 = WIN().fair;
export const ST = { id: "fair", origin: O_FAIR, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0.2, 1.4, 0], shadowBox: 5, keyI: 1.1, keyColor: "#CFE0FA", fillI: 0.32, rimI: 0.55, key: [-5, 9, 6] }, lightGain, shots, Scene, sfx: () => [] };
