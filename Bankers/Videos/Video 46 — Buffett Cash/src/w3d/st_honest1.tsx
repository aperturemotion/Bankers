// @ts-nocheck
// ★ V46 v2 builder B (2026-12-21) — HONEST1 (1473–1633): "Now, the honest part. Supporters call the cash dry powder, ready for a giant deal."
//   The clean place of b49_honest (no vault, no blue): steel wall, the BERKSHIRE / HATHAWAY wordmark centred, the cash below it.
//   · the cut (1473) opens ON the wordmark, centred ("Now, the honest part.");
//   · "Supporters call the cash" (1519–1552): ONE straight descent (y only, same z, same aim direction) from the wordmark to the cash;
//   · "dry powder," (1552): the wall label DRY POWDER lands over the cash; "ready for a giant deal." holds the settled frame.
import { WIN } from "./windows";
import { HonestPlace, O_H, Wh, T1, LIGHT, WALL_Z } from "./b49_honest";

export const CAM_Z = 6.4, FOV = 42, Y_CASH = 1.1, AIM = 0.2, Y_TOP = Y_CASH + 1.45;   // AIM: the aim sits 0.2 m above the lens (a slight up-look)
const Scene = ({ f }) => <HonestPlace f={f} who={1} />;
const shots = () => {
  const t = T1();
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wh([0, Y_TOP, CAM_Z]), target: Wh([0, Y_TOP + AIM, WALL_Z]), fov: FOV },
    { a: t.sup - 4, b: t.cash + 8, pos: Wh([0, Y_CASH, CAM_Z]), target: Wh([0, Y_CASH + AIM, WALL_Z]), fov: FOV },
  ];
};
const w0 = WIN().honest1;
export const ST = { id: "honest1", origin: O_H, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots, Scene, sfx: () => [] };
