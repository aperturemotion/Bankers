// @ts-nocheck
import { SHOTS, TM, JOIN, COIN_AT, FR, MQ, HL } from "../src/w3d/a49_lay";
import { imgStep } from "../src/w3d/cameq_glide";
const S = SHOTS({ report: true }), D = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const K = {}; for (const s of S) K[s.b] = { pos: s.pos.map((v, i) => v + D(s.b)[i]), target: s.target, fov: s.fov };
const pj = (k, p) => { const sub = (a, b) => a.map((v, i) => v - b[i]), n = (a) => Math.hypot(...a), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), cr = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; let fw = sub(k.target, k.pos); fw = fw.map(v => v / n(fw)); let r = cr(fw, [0,1,0]); r = r.map(v => v / n(r)); const u = cr(r, fw), q = sub(p, k.pos), z = dot(q, fw), t = Math.tan(k.fov * Math.PI / 360); return [540 + 540 * dot(q, r) / (z * t * 0.5625), 960 - 960 * dot(q, u) / (z * t), z]; };
console.log("times", JSON.stringify(TM), "join", JOIN);
const R = (a) => a[2] < 0.05 ? "  --  " : `${a[0].toFixed(0)},${a[1].toFixed(0)}`;
let prev; for (let f = 0; f <= TM.e + 8; f++) { const k = K[f]; const v = prev ? imgStep(prev, k) : 0; const v2 = K[f + 1] ? imgStep(k, K[f + 1]) : 0; prev = k;
  if (f % 6 === 0 || (f > 112 && f < 156 && f % 2 === 0)) console.log(String(f).padStart(3), "v", v2.toFixed(1).padStart(5), "pos", k.pos.map((x) => x.toFixed(3)).join(" "), "fov", k.fov.toFixed(1),
    f < 128 ? `title ${R(pj(k, [-2.6, 6.9, 3]))} ${R(pj(k, [2.6, 5.2, 3]))} ctr ${R(pj(k, [-2.4, 4.55, 3]))} ${R(pj(k, [2.4, 4.0, 3]))} door ${R(pj(k, [-1.4, 3.1, -0.5]))} ${R(pj(k, [1.4, 0, -0.5]))}` : "",
    f > 116 ? `scr ${R(pj(k, [-5.8, 6.4, -38]))} ${R(pj(k, [5.8, -0.3, -38]))} coin ${R(pj(k, [-0.0095, 1.02 + 0.019, -4.6]))} ${R(pj(k, [0.0095, 1.02, -4.6]))}` : ""); }
