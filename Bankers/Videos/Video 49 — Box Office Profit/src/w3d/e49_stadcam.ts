// @ts-nocheck
// ★ V49 builder E (build 2) — the film night's clockwork: the camera, how many tickets are sold, the pages on the giant screen, the dive into it. Everything keyed to the words.
//   Real metres inside a group of scale SC (so 2 km of city fit in front of the far plane and the depth buffer keeps its steps small).
import { WIN, wAt } from "./windows";
import { FOOT } from "./e49_bowl";
import { PLATE_K } from "./e50_cut";
export const O = [4000, 0, 600], SC = 0.25;
const W0 = WIN().stadium; export const A = W0.start, E = W0.end, LEN = E - A;
export const T_SOLD = wAt("numbers", A), T_FILL = wAt("it", T_SOLD), T_NEEDS = wAt("$2.5 billion", A), T_43 = wAt("in", T_NEEDS), T_TICKET = wAt("ticket", T_NEEDS), T_BREAK = wAt("break", T_43);
export const T_FLIP = Math.max(T_43 + 28, E - 31);                                           // the 43 % stands until here; then the film cuts to the booth, cabinet by cabinet, from the edges in
export const SCR = { w: 42, h: 42 / 1.43, y: 4.8 + 42 / 1.43 / 2, z: FOOT };               // the screen's picture: 42 × 29.4 m, 1.43 : 1
const D2 = Math.PI / 180; export const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
const mix = (a, b, t) => a + (b - a) * t;
/** the share of seats sold at frame f: 0 before "it needs", an even run with a soft start and stop, exactly 0.43 from T_43 on */
export const lit = (f) => { const t = Math.max(0, Math.min(1, (f - T_FILL) / (T_43 - T_FILL))), e = t < 0.14 ? (t * t) / 0.28 : t <= 0.86 ? t - 0.07 : 0.86 - ((1 - t) * (1 - t)) / 0.28; return Math.min(0.43, (0.43 * e) / 0.86); };
export const FPXOF = (fov) => 960 / Math.tan((fov / 2) * D2), FOV = 50, FPX = FPXOF(FOV);
export const D_CUT = (FPX * SCR.h) / (1920 * PLATE_K);                                       // from here the picture's middle fills the frame exactly as the booth's first frame does
// distance to the screen: a stately approach over the near stand at R0 a frame, then the approach itself swells into the dive and is still under way at the cut (its rate is solved from the window's length)
const D_A = 133, RA = 0.0056, F1 = T_43 - 4, F2 = T_43 + (E - T_43) * 0.62, RB = RA + (Math.log(D_A / D_CUT) - RA * (E + 1 - A)) / ((F2 - F1) / 2 + (E + 1 - F2));   // D_CUT is reached at E + 1: the plate IS the booth's first frame (E + 1), so arriving at E showed one view twice (a one-frame stop, v1–v2)
const swell = (f) => { if (f <= F1) return 0; const L = F2 - F1, x = Math.min(1, (f - F1) / L); return L * (x * x * x - (x * x * x * x) / 2) + Math.max(0, f - F2); };   // ∫ smoothstep
export const distAt = (f) => D_A * Math.exp(-(RA * (f - A) + (RB - RA) * swell(f)));
/** camera in REAL metres */
export const poseM = (f) => {
  const d = distAt(f), ld = Math.log(d), t = (a, b) => sm((ld - Math.log(a)) / (Math.log(b) - Math.log(a)));
  const el = (2.6 * t(29, 90) + 8.6 * t(62, 145)) * D2, az = -7.5 * t(52, 145) * D2;             // from over the near stand; straight on the axis for the dive
  const fov = FOV + 12 * t(66, 148), fp = FPXOF(fov);
  const pos = [Math.sin(az) * Math.cos(el) * d, SCR.y + Math.sin(el) * d, SCR.z + Math.cos(az) * Math.cos(el) * d];
  const yb = mix(960, mix(640, 660, t(80, 135)), t(D_CUT * 1.02, 88));                              // the screen's middle: in the upper half of the frame, then dead centre
  const pitch = Math.atan2(SCR.y - pos[1], Math.hypot(pos[0], SCR.z - pos[2])) - Math.atan((960 - yb) / fp), yaw = Math.atan2(-pos[0], pos[2] - SCR.z);
  const dir = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
  return { pos, dir, d, fov, target: [pos[0] + dir[0] * d, pos[1] + dir[1] * d, pos[2] + dir[2] * d] };
};
export const pose = (f) => { const k = poseM(f), w = (p) => [O[0] + p[0] * SC, O[1] + p[1] * SC, O[2] + p[2] * SC]; return { pos: w(k.pos), target: w(k.target), fov: k.fov }; };
/** the frame at which the seat with place `o` in the count is sold (the inverse of lit) */
export const saleAt = (o) => { let a = T_FILL, b = T_43; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (lit(m) < o) a = m; else b = m; } return (a + b) / 2; };
// ── what the lens ever sees: a thing no frame of the shot has in the picture is not drawn (it is counted all the same) ──
const EYES = (() => { const o = []; for (let f = A; f <= E - 6; f += 5) { const k = poseM(f), d = k.dir, l = Math.hypot(d[0], d[2]), r = [-d[2] / l, 0, d[0] / l], u = [r[1] * d[2] - r[2] * d[1], r[2] * d[0] - r[0] * d[2], r[0] * d[1] - r[1] * d[0]], t = Math.tan((k.fov / 2) * D2); o.push([k.pos, d, r, u, t * 1.10, t * (9 / 16) * 1.16]); } return o; })();
export const seen = (x, y, z) => EYES.some(([p, d, r, u, tv, th]) => { const a = x - p[0], b = y - p[1], c = z - p[2], w = a * d[0] + b * d[1] + c * d[2]; return w > 0.5 && Math.abs(a * r[0] + b * r[1] + c * r[2]) < th * w + 1.2 && Math.abs(a * u[0] + b * u[1] + c * u[2]) < tv * w + 1.6; });
