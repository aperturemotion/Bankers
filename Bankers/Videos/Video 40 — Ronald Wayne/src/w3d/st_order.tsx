// @ts-nocheck
// ★ V40 station ORDER (builder C): "Then came a big order: 50 computers. Jobs borrowed $15,000 for parts." (820–996)
//   The Byte Shop at night (c_byteshop.tsx): a small 1970s computer store — the counter, the sign THE BYTE SHOP / COMPUTER STORE (plain
//   type) on the panelled back wall over a low back counter (a terminal glowing, boxed kits), shelves of kits and manuals.
//   · ARRIVAL (cut at start, the boundary mark → order): B pushes into the APPLE-1 manual's cover paper; we land top-down on THE PURCHASE
//     ORDER lying on the counter, the paper filling the frame (its letterhead THE BYTE SHOP / PURCHASE ORDER legible), and rise slowly.
//   · "50 computers." — the order line WRITES ON in ballpoint (c_byteshop Ink): 50 · Apple-1 computers · $500.00 · assembled — pay on
//     delivery (FACTCHECK: 50 assembled Apple-1s at $500 each, paid on delivery).
//   · then the camera pulls back and up: the whole counter, the shop, the sign.
//   · "Jobs borrowed $15,000 for parts." — on "$15,000" the parts invoice slides onto the counter beside the order (AMOUNT DUE $15,000.00),
//     and the camera's one final move pushes down onto it until it fills the frame at 996 (the boundary order → debt: the same slip,
//     pinned in the garage, at the same size and tilt).
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease, easeOut } from "./kit";
import { ShopSet, onPO, onSlip, KEY } from "./c_byteshop";
import { SLIP_D, SLIP_V } from "./st_debt";
import { toW, orb, undrift } from "./c_cam";

export const SHOP_O = [1100, 0, 0];
const O = SHOP_O, Wp = toW(O);
export const T = () => { const w = WIN().order; return { start: w.start, end: w.end, fifty: wAt("50 computers.", w.start), money: wAt("$15,000", w.start) }; };
// the ink schedule (frames the ballpoint writes): "50" on the word, then the description, the price, the terms line
export const INK_T = () => { const t = T(), a = t.fifty; return { qty: [a, a + 7], desc: [a + 6, a + 20], price: [a + 19, a + 27], each: [a + 26, a + 38] }; };
export const SLIP_T = () => { const t = T(); return [t.money, t.money + 16]; };
const Scene = ({ f }) => {
  const k = INK_T(), s = SLIP_T();
  const ink = Object.fromEntries(Object.entries(k).map(([id, [a, b]]) => [id, ease(f, a, b)]));
  return <ShopSet origin={O} ink={ink} slip={f < s[0] ? 0 : easeOut(f, s[0], s[1])} />;
};
const shots = () => {
  const t = T();
  const p0 = onPO(0.5, 0.5), p1 = onPO(0.5, 0.47), sl = onSlip(0.5, SLIP_V);   // the slip framed on its AMOUNT DUE (clear of the captions)
  // the slip close-up is near top-down: the pose subtracts makeCam's idle drift at the frame it must match (c_cam.undrift)
  const slipPose = (D, f) => undrift([sl[0], sl[1] + D * 0.995, sl[2] + D * 0.1], f);
  return [
    { a: t.start, b: t.start, cut: true, pos: Wp(undrift([p0[0], p0[1] + 0.418, p0[2] + 0.05], t.start + 1)), target: Wp(p0), fov: 40 },
    // a slow rise off the paper while the order line writes itself (the whole form stays legible)
    { a: t.start + 1, b: t.fifty + 16, pos: Wp(orb(p1, 0, 72, 0.53)), target: Wp(p1), fov: 40 },
    // pull back and up: the counter, the shop, its sign THE BYTE SHOP
    { a: t.fifty + 14, b: t.money - 1, pos: Wp([0.05, 1.62, 1.75]), target: Wp([0.03, 1.28, -1.4]), fov: 50 },
    // "$15,000": the slip slides in; the one final move pushes down onto it (fills the frame at the cut into `debt`)
    { a: t.money + 1, b: t.money + 46, pos: Wp(orb(sl, 0, 54, 0.72)), target: Wp(sl), fov: 42, zoom: false, raw: true },   // the aim reaches the slip first …
    { a: t.money + 38, b: t.end - 1, pos: Wp(slipPose(SLIP_D, t.end - 1)), target: Wp(sl), fov: 40, zoom: false, raw: true },
    { a: t.end - 1, b: t.end + 20, pos: Wp(slipPose(0.27, t.end + 4)), target: Wp(sl), fov: 40 },
  ];
};
const sfx = () => {
  const k = INK_T(), s = SLIP_T();
  return [
    cueAt("ov_chalk", k.qty[0], k.each[1] - k.qty[0], 0.16),        // the ballpoint writing the order line (starts and ends with the ink)
    cueAt("ov_paper_flutter", s[0], s[1] - s[0], 0.22),               // the invoice sliding onto the counter
  ].map((c) => ({ ...c, fade: 4 }));
};
export const ST = { id: "order", origin: O, from: WIN().order.start - 8, to: WIN().order.end + 8,
  light: { target: [0, 0.9, -0.6], key: KEY, keyColor: "#C8DAF6", shadowBox: 3.2, keyI: 1.5, fillI: 0.32, rimI: 0.8 }, shots, Scene, sfx };
