// @ts-nocheck
// ★ V46 builder B — HONEST2 (1633–1754): "Critics say it's too much money earning bill rates instead of owning businesses."
//   Same place, same light, equal weight to side 1:
//   · cut to the open vault's left half from the plaza (the loads inside, the door's collar and the wall), a slow truck left;
//   · "earning bill rates" (1675–1704): the truck brings the cast-bronze plaque beside the vault to the centre: EARNING / BILL RATES
//     (landing on "bill" 1684);
//   · "instead of owning businesses." (1704–1754): the camera dollies straight back to the row of four business models under the plaque — a store,
//     a factory, an office tower, a rail depot — and one after another their buildings grow taller (new storeys rising out of the
//     board, 9 f apart). The vault beside them does not change.
import { WIN } from "./windows";
import { HonestScene, O_H, Wh, T2, LIGHT } from "./b47_honest";

const Scene = ({ f }) => <HonestScene f={f} who={2} />;
const shots = () => {
  const t = T2();
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wh([-4.4, 3.4, 9.8]), target: Wh([-2.4, 3.4, -0.4]), fov: 44 },
    // one slow truck left along the wall: the plaque arrives at the centre on "bill"
    { a: t.s0 + 1, b: t.bill + 2, pos: Wh([-7.8, 3.5, 9.2]), target: Wh([-8.0, 3.65, 0]), fov: 44 },
    { a: t.bill + 2, b: t.instead, pos: Wh([-7.9, 3.45, 9.6]), target: Wh([-8.0, 3.55, 0]), fov: 44 },
    // the pull-back onto the row, held while the four grow; the plaque above them
    { a: t.instead - 6, b: t.biz + 10, pos: Wh([-7.8, 2.8, 12.9]), target: Wh([-7.9, 2.7, 1.5]), fov: 56 },
    { a: t.biz + 8, b: t.end + 8, pos: Wh([-7.85, 2.8, 13.25]), target: Wh([-7.9, 2.7, 1.5]), fov: 56 },
  ];
};
const w0 = WIN().honest2;
export const ST = { id: "honest2", origin: O_H, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots, Scene, sfx: () => [] };
