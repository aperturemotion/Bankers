// @ts-nocheck
import { glidePath, glide } from "../src/w3d/dq_cam";
import { phPt } from "../src/w3d/ieq_living";
const op = (d, el, az = 0, du = 0, dv = 0.04) => { const t = phPt(du, dv); return { target: t, pos: [t[0] + d * Math.cos(el) * Math.sin(az), t[1] + d * Math.sin(el), t[2] + d * Math.cos(el) * Math.cos(az)] }; };
const P0s = [[[0.45, 1.0, 1.1], [0.0, 0.62, -0.9], 40], [[0.45, 1.0, 1.1], [0.0, 0.62, -0.9], 36], [[0.4, 1.05, 0.85], [0.0, 0.62, -1.0], 40], [[0.38, 1.12, 0.95], [0.02, 0.58, -0.9], 38]];
for (const [el, d] of [[1.0, 0.34], [0.95, 0.36], [1.05, 0.32]]) for (const [p, t, fv] of P0s) {
  glidePath([{ pos: p, target: t, fov: fv }, { ...op(d, el, 0.08, 0, 0.18), fov: 34 }], [[0, 0], [10, 1], [20, 0]], { from: 0, to: 1 });
  console.log(el, d, JSON.stringify(p), fv, glide.last.L);
}
