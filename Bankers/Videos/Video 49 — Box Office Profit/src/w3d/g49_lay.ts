// @ts-nocheck
// ★ V49 builder G — THE LAYOUT AND THE CLOCK of the running track (metres, station-local; x to the right, −z down the straight; x = 0 is the middle of lane 7).
import { wAt, wEndAt, WIN } from "./windows";
import { ride, poseH } from "./g49_cam";
export const O = [6000, 0, 0];
export const LANE = 1.22, EDGE_R = 1.83, EDGE_L = -7.93;          // eight lanes: lane 8 is the outer one (right), lane 1 the inner one (left)
export const NEAR = { z: 0, legX: 2.42, w: 4.5, h: 2.45, y: 3.72, beam: 6.42 };       // the second board's gantry ($1B–$1.5B)
export const FAR = { z: -11, legX: 2.42, w: 3.7, h: 2.1, y: 2.62, beam: 4.98 };       // the first board's gantry ($2.5B)
export const TAPE = { x: 1.72, y: 1.2, dz: 0.42, w: 0.17 };       // the finish tape: posts at ±x, in front of the gantry's legs
export const STALL = { p: [3.55, 0, 2.6], ry: -0.22, w: 2.1 };
export const T = () => {
  const W = WIN().track, now = wAt("now,", W.start), far = wAt("far", now), lower = wAt("lower,", far), fig = wAt("$1 billion and $1.5 billion.", far), and = wAt("and", fig + 1), leaves = wAt("leaves", and), out = wAt("out", leaves), merch = wAt("merchandise.", out);
  return { a: W.start, e: W.end, now, far, lower, fig, figEnd: wEndAt("$1 billion and $1.5 billion.", far), and, leaves, out, merch };
};
let _P = null;
export const POSES = () => {
  if (_P) return _P;
  const t = T(), k = (f, v, p, r) => ({ f: Math.round(f), v, k: poseH(...p), r });
  const keys = [
    k(t.a, 2.6, [[0, 1.9, 4.0], 0, 780, 15]),
    k(t.far - 6, 4.7, [[0, 1.60, 7.2], -0.45, 1128, 18.3], 0.12),
    k(t.fig + 2, 3.7, [[0, 1.5, 13.1], -1.15, 1164, 24], 0.2),
    k(t.and - 16, 3.8, [[0.05, 1.68, 14.2], 1.5, 1138, 13.5], 0.3),
    k(t.out + 8, 2.6, [[1.31, 1.55, 9.0], 20.1, 1010, 6.6], 0.4),
    k(t.e + 9, 1.8, [[1.50, 1.5, 8.45], 20.3, 1010, 6.0], 0.4),
  ];
  return (_P = ride(keys));
};
export const poseAt = (f) => { const P = POSES(), a = T().a; return P[Math.max(0, Math.min(P.length - 1, Math.round(f) - a))]; };
