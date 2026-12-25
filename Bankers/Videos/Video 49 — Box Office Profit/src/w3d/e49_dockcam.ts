// @ts-nocheck
// ★ V49 builder E — the dock's clockwork: where the lead case is, how high the door hangs, where the camera is. Everything in fractions of the window.
import { WIN, wAt } from "./windows";
export const O = [4000, 0, 0];
const W0 = WIN().dock; export const A = W0.start, E = W0.end, LEN = E - A;
export const CY = 0.50, XT = 1.72, BED = 0.45;                // roller tops, the truck's sill (x), its bed over the platform
export const nOf = (f) => (f - A) / LEN;
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
// the case: a steady ride, then the gravity track inside the truck takes it a little faster
export const caseX = (f) => { const n = nOf(f), v = 2.12, n1 = 0.74; const q = Math.max(0, n - n1); return 0.20 + v * n + 6.5 * q * q; };
export const caseY = (f) => { const x = caseX(f); return CY - 0.0 * sm((x - XT) / 0.4); };
// the door: let go at DOOR0, a real fall (it is pulled off its catch with a jerk), shut at DOOR1, one short rebound
export const DOOR1 = Math.round(A + LEN * 0.962), DOOR0 = DOOR1 - 15, H0 = 2.16;
export const doorH = (f) => { if (f <= DOOR0) return H0; if (f >= DOOR1) { const t = f - DOOR1; return 0.028 * Math.max(0, Math.sin((Math.PI * t) / 5)) * (t < 5 ? 1 : 0); } const t = (f - DOOR0) / (DOOR1 - DOOR0); return H0 * (1 - (0.38 * t + 0.62 * t * t)); };
// the camera (local): level beside the case, falling back behind it as it goes into the truck
export const pose = (f) => {
  const n = nOf(f), e = Math.pow(Math.max(0, n), 2.0), cx = caseX(Math.min(f, A + LEN * 1.0));
  const nn = n;
  const px = -0.42 + 0.62 * nn + 0.40 * e, py = 0.93 + 0.06 * e, pz = 1.42 - 0.62 * e;
  const tx = cx + 0.05 - 0.10 * n - 0.35 * sm((n - 0.72) / 0.35), ty = 0.665 + 0.24 * sm((n - 0.45) / 0.6), tz = 0.08 * (1 - n) + 0.05 * e;
  return { pos: [O[0] + px, py, O[2] + pz], target: [O[0] + tx, ty, O[2] + tz], fov: 50 };
};
