// @ts-nocheck
// ★ V49 builder C (rev 2) — THE TICKET MACHINE ON PAPER (numbers only): it stands at the wall turned 18° toward the lens, its printer mouth exactly under the strip's
//   first metre. Local metres: x = the customer's right (the far side), y up, z = out of the front; the origin is the strip's own axis (SLOT) on the ground.
import { SLOT } from "./b49_lay";
export const PHI = (18 * Math.PI) / 180, SN = Math.sin(PHI), CS = Math.cos(PHI);
/** the body: x0 near end … x1 far end, zf front sheet, zb back */
export const KB = { x0: -0.50, x1: 0.19, y0: 0.10, y1: 1.705, zf: -0.085, zb: -0.42 };
/** the printer housing that stands out of the front, and its mouth: the paper leaves the steel at y = TEAR */
export const PR = { x0: -0.186, x1: 0.186, y0: 0.94, y1: 1.145, z1: 0.072 }, LIP = 1.158, TEAR = 1.196, HALF = 0.152;
export const HEAD = { x0: -0.515, x1: 0.205, y0: 1.72, y1: 1.872, z1: -0.028 }, HOOD = { x0: -0.55, x1: 0.235, y0: 1.90, y1: 1.985, z1: 0.012 };
export const toW = ([x, y, z]) => [SLOT.x + x * SN + z * CS, y, -x * CS + z * SN];
export const toL = ([X, y, Z]) => { const a = X - SLOT.x; return [a * SN - Z * CS, y, a * CS + Z * SN]; };
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * x * (x * (x * 6 - 15) + 10); };
/** how far the paper is turned with the machine at length s from the mouth (radians), and how free it is to move */
export const yawAt = (s) => PHI * (1 - sm((s - 0.19) / 0.46));
export const freeAt = (s) => sm((s - (TEAR - SLOT.y) - 0.004) / 0.30);
/** everything solid the paper could meet, local boxes [x0, x1, y0, y1, z0, z1] */
export const SOLIDS = [
  ["body", KB.x0, KB.x1, KB.y0, KB.y1, KB.zb, KB.zf], ["front fittings", KB.x0, KB.x1, 1.17, KB.y1, KB.zf, -0.050],
  ["header", HEAD.x0, HEAD.x1, HEAD.y0, HEAD.y1, KB.zb, HEAD.z1 + 0.022], ["hood", HOOD.x0, HOOD.x1, HOOD.y0 - 0.03, HOOD.y1 + 0.02, KB.zb, HOOD.z1 + 0.01],
  ["mouth back", -0.2, 0.2, LIP, TEAR + 0.004, -0.045, -0.0012], ["mouth front", -0.2, 0.2, LIP, TEAR - 0.004, 0.0012, 0.04], ["mouth ends", -0.2, -HALF + 0.0, LIP, TEAR, -0.03, 0.03], ["mouth ends", HALF, 0.2, LIP, TEAR, -0.03, 0.03],
  ["housing deck", PR.x0, PR.x1, LIP - 0.02, LIP - 0.001, -0.085, -0.004], ["housing deck", PR.x0, PR.x1, LIP - 0.02, LIP - 0.001, 0.004, PR.z1],
];
