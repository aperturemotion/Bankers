// @ts-nocheck
import { POSES, T, COL, Y, STAND, HALL, KEYS } from "../src/w3d/g50_lay";
import { imgStep } from "../src/w3d/cameq_glide";
const p = POSES(), t = T(); console.log(JSON.stringify(t)); console.log((p as any).report);
const pr = (k, q) => { const s = (a, b) => a.map((x, i) => x - b[i]), n = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); }, c = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d = (a, b) => a.reduce((z, x, i) => z + x * b[i], 0); const f = n(s(k.target, k.pos)), r = n(c(f, [0, 1, 0])), u = c(r, f), e = s(q, k.pos), z = d(e, f), K = 960 / Math.tan((k.fov * Math.PI) / 360); return z < 0.05 ? "behind" : `${Math.round(540 + (K * d(e, r)) / z)},${Math.round(960 - (K * d(e, u)) / z)}`; };
const S = (x, y, z) => { const c = Math.cos(STAND.ry), s = Math.sin(STAND.ry); return [STAND.p[0] + x * c + z * s, y, STAND.p[2] - x * s + z * c]; };
const Q = { L25: [0, Y.forbes, HALL.zf + .4], f2lo: [0, 8, HALL.zf + .4], hi: [0, 6, HALL.zf + .4], lo: [0, 4, HALL.zf + .4], band3: [2.4, 5, HALL.zf + .4], crown: [COL.x, Y.sold, COL.z], plate: [0, 3.5, COL.z + .85], base: [0, 0, COL.z + .85], signT: S(0, 3.2, .3), signB: S(0, 2.65, .3), signL: S(-.72, 2.92, .3), signR: S(.72, 2.92, .3), counter: S(0, 1, .4) };
for (let f = t.a; f <= t.e; f += 10) { const k = p[f - t.a], n = p[f - t.a + 1]; console.log(f, "h" + k.pos[1].toFixed(2), "v" + imgStep(k, n).toFixed(1), Object.entries(Q).map(([a, q]) => a + ":" + pr(k, q)).join(" ")); }
let mx = 0, mf = 0; for (let i = 1; i < p.length; i++) { const v = imgStep(p[i - 1], p[i]); if (v > mx) { mx = v; mf = i + t.a; } } console.log("peak", mx.toFixed(1), mf);
