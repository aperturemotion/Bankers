// @ts-nocheck
// ★ V48 station CHECKOUT (builder B) — "From November to November, it rose 9.1%, while overall inflation was 3.7%."
//   The same move goes on from the basket on the belt past the scanner to two receipt printers. Both print NOV 2025 TO NOV 2026; the CHRISTMAS
//   receipt runs out to 9.1 units of paper on "9.1%,", ALL PRICES to 3.7 units on "3.7%." (one scale: b48_lay UNIT).
//   The store itself is drawn by the AISLE station through this window (one mount, one light: nothing can pop), so this one is never mounted.
import { cueAt } from "../bnx/SfxLayer";
import { O, TB } from "./b48_lay";
import { shotsIn } from "./b48_cam";
export const ST = { id: "checkout", origin: O, from: 1e9, to: 1e9, light: { target: [0, 0, 0] }, shots: () => shotsIn("checkout"), Scene: () => null, 
  sfx: () => { const { p91, p37 } = TB(); return [cueAt("d46_buzz", p91 - 19, 19, 0.95), cueAt("d46_buzz", p37 - 19, 19, 0.95)]; } };   // each print head's last run of paper
