// @ts-nocheck
// ★ V48 revision 1, builder F — THE SUITCASE CLOSING (pure functions of the frame, timed from the words): the lid's one continuous fall, how far it presses the
//   packed clothes, the two latches, the scarf's free end, and the pan's answer.
//   LID: a minimum-jerk curve (position, speed AND acceleration are continuous) through the poses a heavy hinged lid takes: a slow start at 101°, over the top, falling
//   under its own weight, slowing as it meets the heap (≈ 18°), pressing it down, the rim touching on the seat (0.45° = the scarf's thickness), one tiny rebound of 1.1°,
//   rest. Nodes every 2 frames: [angle °, speed °/f, acceleration °/f²]. Solved offline as a least-squares problem on the third derivative.
import { clamp01 } from "./kit";
import { theta2 } from "./f48_balst";
const D = Math.PI / 180;
const N = [[101, 0, 0], [100.885, -0.1731, -0.162], [100.165, -0.5634, -0.2111], [98.625, -0.9673, -0.1847], [96.353, -1.288, -0.1368], [93.524, -1.5357, -0.1195], [90.2, -1.7983, -0.1496], [86.268, -2.1533, -0.2085], [81.5, -2.6378, -0.2758], [75.632, -3.2489, -0.3321], [68.445, -3.9476, -0.3606], [59.831, -4.6621, -0.3453], [49.854, -5.2887, -0.2692], [38.834, -5.6722, -0.0921], [27.5, -5.5479, 0.2493], [17.214, -4.5844, 0.6962], [9.568, -3.0501, 0.7305], [4.72, -1.9099, 0.4117], [1.65, -1.1435, 0.4562], [0.45, 0, 0.6004], [1.227, 0.4788, -0.2263], [1.457, -0.2249, -0.2109], [0.832, -0.2991, 0.0893], [0.47, -0.0578, 0.1031], [0.45, 0, 0]];
const H = 2, MEET = 30, SEAT = 38;                                          // frames from the start: it meets the heap; its rim touches
export const SHUT = 0.45 * D;
/** the closing's beats: it meets the clothes just after "jumps," and is latched as the beam goes on "drags" */
export const closing = (T) => { const a = T.jump + 2 - MEET; return { a, meet: a + MEET, seat: a + SEAT, latch: [a + SEAT + 6, a + SEAT + 10] }; };
export const lidAt = (f, T) => {
  const t = (f - closing(T).a) / H; if (t <= 0) return N[0][0] * D; if (t >= N.length - 1) return SHUT;
  const i = Math.floor(t), u = t - i, [p0, v0, a0] = N[i], [p1, v1, a1] = N[i + 1];
  const c0 = p0, c1 = v0 * H, c2 = a0 * H * H / 2, d = p1 - c0 - c1 - c2, e = v1 * H - c1 - 2 * c2, g = a1 * H * H - 2 * c2;
  const c3 = 10 * d - 4 * e + g / 2, c4 = -15 * d + 7 * e - g, c5 = 6 * d - 3 * e + g / 2;
  return (c0 + u * (c1 + u * (c2 + u * (c3 + u * (c4 + u * c5))))) * D;
};
/** softplus: a contact that comes on over ≈ 3 w instead of in one frame */
export const soft = (x, w) => (x > 20 * w ? x : w * Math.log(1 + Math.exp(x / w)));
/** latch i: 1 = thrown back against the lid, 0 = down over its keeper (flips in 7 frames, snaps, one small bounce) */
export const latchAt = (f, T, i) => { const x = (f - closing(T).latch[i]) / 7; if (x <= 0) return 1; if (x < 1) return 1 - x * x * (1.9 - 0.9 * x); const b = f - closing(T).latch[i] - 7; return b < 4 ? 0.035 * Math.sin(Math.PI * b / 4) : 0; };
// a push that comes on smoothly and dies away: 0 before t = 0, no jump in value or speed
const swing = (t, tau, om, on = 4) => (t <= 0 ? 0 : (1 - Math.exp(-(t * t) / (on * on))) * Math.exp(-t / tau) * Math.sin(om * t));
/** the scarf's hanging end (m, outward): the shut lid's puff of air, the pan's landing */
export const scarfSwing = (f, T) => 0.017 * swing(f - closing(T).seat + 3, 9, 0.3) + 0.012 * swing(f - T.up, 8, 0.33);
/** the beam: theta2 (tips on "drags", grounds on "up.") + the pan's answer to the lid's weight coming down; gone before the pan grounds */
export const theta2r = (f, T) => { const s = closing(T).seat, k = 1 - clamp01((f - T.drag) / (T.up - T.drag)); return theta2(f, T) + 0.95 * D * swing(f - s + 1, 7, 0.36) * k * k * (3 - 2 * k); };
