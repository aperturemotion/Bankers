// @ts-nocheck
// ★ V48 builder F — the balance's motion for scale1 / scale2 (pure functions of the frame, every time from wAt): the beam's angle, the plate, the lid.
import { wAt, WIN } from "./windows";
import { clamp01 } from "./kit";
import { BL } from "./f48_balance";
export const O_STUDY = [5000, 0, 0];
const D = Math.PI / 180;
const ring = (t, tau, om) => (t <= 0 ? 0 : 1 - Math.exp(-t / tau) * (Math.cos(om * t) + (1 / (tau * om)) * Math.sin(om * t)));   // a damped step 0 → 1
export const s1 = () => { const a = WIN().scale1.start; return ["understands", "A", "price", "index", "isn't", "a", "simple", "average", "prices"].reduce((o, w) => { o.push(wAt(w, o.length ? o[o.length - 1] + 1 : a)); return o; }, []); };
export const theta1 = (f, L = s1()) => { let t = -4.4; L.forEach((l) => { t += 0.17 * ring(f - l, 9, 0.36) + (f > l ? 0.32 * Math.exp(-(f - l) / 8) * Math.sin(0.36 * (f - l)) : 0); }); return t * D; };
export const s2 = () => { const a = WIN().scale2.start, one = wAt("one", a), big = wAt("big", a), part = wAt("part", a), hol = wAt("holiday", a), jump = wAt("jumps", a), drag = wAt("drags", a), up = wAt("up", a); return { land: [one, big, part, hol], jump, drag, up }; };
export const theta2 = (f, T = s2()) => {
  let t = -3; T.land.forEach((l) => { t += 0.3 * ring(f - l, 9, 0.36) + (f > l ? 0.5 * Math.exp(-(f - l) / 8) * Math.sin(0.36 * (f - l)) : 0); });
  // the lid's blow starts it down; past "drags" it falls away faster and faster; the pan grounds on the felt on "up."
  const j = T.jump, d = T.drag, u = T.up, max = BL.max / D;
  if (f <= j) return t * D;
  const A = 3.4, k = clamp01((f - j) / (d - j)), ta = t + A * k * k * (3 - 2 * k) * 0.55;
  if (f <= d) return ta * D;
  const x = clamp01((f - d) / (u - d)), t0 = t + A * 0.55;
  if (f <= u) return (t0 + (max - t0) * Math.pow(x, 1.9)) * D;
  const b = f - u, h = b < 9 ? 1.1 * Math.sin(Math.PI * b / 9) : b < 14 ? 0.3 * Math.sin(Math.PI * (b - 9) / 5) : 0;   // two small bounces on the felt
  return (max - h) * D;
};
export const flag2 = (f, T = s2()) => { const x = (f - (T.up - 4)) / 6; if (x <= 0) return 0; if (x < 1) return x * x * (2.6 - 1.6 * x); const b = f - T.up - 2; return 1 - 0.04 * Math.exp(-b / 1.6) * Math.abs(Math.sin(b * 0.9)); };
const OPEN = 101 * D, SHUT = 15.5 * D;
export const lid2 = (f, T = s2()) => { const n = 11, u = T.jump - f; if (u >= n) return { open: OPEN, bulge: 0 }; if (u > 0) { const x = 1 - u / n; return { open: OPEN + (SHUT - OPEN) * Math.pow(x, 2.1), bulge: 0 }; } const b = -u; return { open: SHUT + (b < 7 ? 3.2 * D * Math.sin(Math.PI * b / 7) : b < 11 ? 0.9 * D * Math.sin(Math.PI * (b - 7) / 4) : 0), bulge: ring(b + 1, 5, 0.55) }; };
