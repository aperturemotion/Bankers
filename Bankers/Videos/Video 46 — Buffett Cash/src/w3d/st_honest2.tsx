// @ts-nocheck
// ★ V46 v2 builder B (2026-12-21) — HONEST2 (1633–1754): "Critics say it's too much money earning bill rates instead of owning businesses."
//   The same place and framing as honest1's settled frame (the cut lands on the identical pose, so the argument turns in one picture):
//   · "Critics" (1637): the DRY POWDER label leaves; "earning" (1675): EARNING BILL RATES lands in the same place, the same plate;
//   · "instead of owning businesses." (1702–1732): ONE straight slide right (x only) to the three business models on their base;
//     OWNING BUSINESSES lands over them on "owning" and the store, the factory and the tower rise one after another (7 f apart).
import { WIN } from "./windows";
import { HonestPlace, O_H, Wh, T2, LIGHT, WALL_Z, BIZ } from "./b49_honest";
import { CAM_Z, FOV, Y_CASH, AIM } from "./st_honest1";

const Scene = ({ f }) => <HonestPlace f={f} who={2} />;
const shots = () => {
  const t = T2();
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wh([0, Y_CASH, CAM_Z]), target: Wh([0, Y_CASH + AIM, WALL_Z]), fov: FOV },
    { a: t.instead - 2, b: t.owning + 12, pos: Wh([BIZ.x, Y_CASH, CAM_Z]), target: Wh([BIZ.x, Y_CASH + AIM, WALL_Z]), fov: FOV },
  ];
};
const w0 = WIN().honest2;
export const ST = { id: "honest2", origin: O_H, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots, Scene, sfx: () => [] };
