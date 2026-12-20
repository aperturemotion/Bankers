// @ts-nocheck
// ★ V45 v5 station OPEN (builder D, 1320–1428) — "So every morning the market opens, his fortune gets a new price."  A DIFFERENT room from
//   the desk and the window: an empty trading floor at blue dawn under the world-clock wall (d46_open). NEW YORK reaches 9:30 on "opens,",
//   the floor's screens come on row by row, the quote screen rolls SPCX $160.95 (CLOSE JUNE 12, 2026) → $152.41 (CLOSE DECEMBER 17, 2026).
import React from "react";
import { WIN } from "./windows";
import { T46 } from "./d46_lay";
import { OpenScene46, shotsOpen, O46O } from "./d46_open";

const W0 = () => WIN().open;
const Scene = ({ f }) => { const w = W0(); return <OpenScene46 f={f} lit={f >= w.start && f <= w.end} />; };
const sfx = () => { const t = T46(); return [{ s: "ee_clock_clock_ticking_01", at: t.opens - 30, dur: 40, vol: 0.2 }]; };
export const ST = { id: "open", origin: O46O, get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 2.2, -6], shadowBox: 12, keyI: 0.75, fillI: 0.55, rimI: 0.7, key: [-9, 9, 6], rim: [6, 6, -14], keyColor: "#BFD4F2" }, shots: shotsOpen, Scene, sfx };
