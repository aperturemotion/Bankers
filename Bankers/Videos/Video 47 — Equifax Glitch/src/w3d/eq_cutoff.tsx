// @ts-nocheck
// ★ V47 rev 2 builder I2 — CUTOFF (1729–1856): "But for a borrower near a lender's cutoff, a few points can decide the rate."
//   (side 2 of the honest part — calm overcast daylight, equal weight to the tower's honest1)
//   · 1729 (cut, moving): the loan officer's glass office in a lender's open-plan floor — over the pushed-back mesh chair to the desk,
//     the 27-inch monitor, keyboard, phone, papers; the open plan, the window wall and the city beyond. One push to the screen.
//   · "borrower near" (1747–1765): on the underwriting app (Lender Portal › Credit review) the applicant's score marker slides along the
//     pricing-tier bar and stops at 678, just under the dashed CUTOFF 680 line (status chip "Below cutoff", Rate offered 7.40%).
//   · "a lender's cutoff," (1766–1800): the camera has settled close on the card: CUTOFF 680, the two tiers (Rate 7.40% / Rate 7.15%).
//   · "a few points" (1804–1818): the marker moves up a few points to 683 and crosses the line; the chip turns "Meets cutoff", the Rate
//     offered re-prints 7.15% and the payment $2,702 (both from FACTCHECK). Meanwhile the arrow cursor glides to the Approve button.
//   · "can decide the rate." (1828): the cursor clicks Approve (the button darkens) and the decision row turns APPROVED (Rate 7.15%,
//     locked), readable to 1856.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease, lerp } from "./kit";
import { CutoffOffice, MON, sxy } from "./ceq_cutoff";
import { sx, BTN_APPROVE } from "./i2eq_print";

export const O_CUT = [3200, 0, 300];
const W = (p) => [p[0] + O_CUT[0], p[1] + O_CUT[1], p[2] + O_CUT[2]];
const SP = (cx, cy, dz = 0) => { const [x, y] = sxy(cx, cy); return [MON.x + x, MON.y + y, MON.z + dz]; };
export const TU = () => {
  const w = WIN().cutoff, s0 = w.start;
  const but = wAt("but", s0 - 6), borrower = wAt("borrower", but), near = wAt("near", borrower), cutoff = wAt("cutoff", near);
  const few = wAt("few", cutoff), points = wAt("points", few), decide = wAt("decide", points), rate = wAt("rate", decide);
  return { s0, end: w.end, but, borrower, near, cutoff, few, points, decide, rate };
};
/** the applicant's score through the station (continuous; the bubble prints its rounded value) */
export const scoreAt = (f, t) => lerp(lerp(665, 678, ease(f, t.borrower - 2, t.borrower + 18)), 683, ease(f, t.points - 2, t.points + 14));
export const stateAt = (f, t) => {
  const s = scoreAt(f, t);
  const cross = t.points + 6;                                  // ≈ the frame the marker passes 680
  // the cursor: resting over the pricing panel, one eased glide to the Approve button, a click, and it stays
  const c0 = [1780, 1000], c1 = [BTN_APPROVE.x + BTN_APPROVE.w * 0.55, BTN_APPROVE.y + BTN_APPROVE.h * 0.52];
  const m = ease(f, t.few - 4, t.decide - 3);
  const arc = Math.sin(Math.PI * m) * 30;                      // a hand's path bows slightly
  const click = t.decide;
  return {
    markerX: sx(s), markerV: Math.round(s),
    price: ease(f, cross, cross + 6),
    // after the click the hand eases the pointer off the decision text, to the empty margin under it
    curX: lerp(lerp(c0[0], c1[0], m) + arc * 0.3, 1650, ease(f, click + 4, click + 17)), curY: lerp(lerp(c0[1], c1[1], m) - arc, 1318, ease(f, click + 4, click + 17)),
    cur: 1,
    press: ease(f, click - 3, click) * (1 - ease(f, click + 3, click + 7)),
    badge: ease(f, click + 2, click + 8),
  };
};
const Scene = ({ f }) => <CutoffOffice st={stateAt(f, TU())} />;
const shots = () => {
  const t = TU();
  const aim = SP(1370, 880);
  return [
    // over the officer's pushed-back chair: the desk, the monitor, the glass office and the open plan beyond
    { a: t.s0, b: t.s0, cut: true, pos: W([1.05, 1.52, 1.75]), target: W([-0.12, 0.98, -0.8]), fov: 40 },
    // one push to the screen, landing square on the score card as the marker settles under the line
    { a: t.s0 + 1, b: t.cutoff - 2, pos: W([aim[0] + 0.04, aim[1] + 0.05, MON.z + 0.86]), target: W([aim[0], aim[1] - 0.01, aim[2]]), fov: 36 },
    // a slow settle in through the rest of the line
    { a: t.cutoff - 8, b: t.end + 10, pos: W([aim[0] + 0.015, aim[1] + 0.03, MON.z + 0.76]), target: W([aim[0], aim[1] - 0.005, aim[2]]), fov: 36 },
  ];
};
const w0 = WIN().cutoff;
export const ST = {
  id: "cutoff", origin: O_CUT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.9, -0.4], shadowBox: 3.5, keyI: 1.0, fillI: 0.55, rimI: 0.4, key: [-5, 7, 3] },
  shots, Scene, sfx: () => [],
};
