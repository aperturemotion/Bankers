// @ts-nocheck
// ★ V45 REBUILD station TOP (builder D, 423–573) — "Four days later, at its highest, Forbes had him at about $1.45 trillion."
//   Cut in settled on the calendar (FRIDAY JUNE 12). From "Four" its leaves turn over the rings one by one (13, 14, 15) and TUESDAY JUNE 16
//   is down by ≈ 448; on "at its highest," the camera glides up to the left monitor, where S's NET WORTH chart draws JUN 12 → JUN 16 and
//   PEAK $1.45 TRILLION / FORBES, JUNE 16 lands on "$1.45 trillion." (520). Settled on the monitor.
import { station46 } from "./d46_station";
import { shotsTop } from "./d46_cam";
import { T46 } from "./d46_lay";
import { cueAt } from "../bnx/SfxLayer";
const sfx = () => { const t = T46(); const a = t.flipsTop[0][0], b = t.flipsTop[3][1]; return [{ ...cueAt("ov_paper_flutter", a, b - a + 2, 0.22), fade: 6 }]; };
export const ST = station46("top", shotsTop, sfx);
