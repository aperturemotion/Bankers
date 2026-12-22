// @ts-nocheck
// ★ V47 rev 3 builder DQ — ONE SMOOTH MOVE (Timur, 2026-12-22: "camera movements should be smooth without any shakiness and too fast
//   movements … one smooth movement, not moves by point"). A shot is authored as a few key POSES on one spatial spline, and the camera
//   travels along it at a designed IMAGE SPEED (px/f at 1080×1920, measured exactly as scratchpad/camsmooth.py measures it: the median
//   image motion of a cloud of points round the aim). The speed is one C1 curve through the keys (ease-in from the first key, a glide,
//   an ease-out into the last), and each segment's area equals its measured visual length, so the camera passes every key pose exactly
//   on its frame (the beats land on the words) without ever slowing down at a key.
//   glidePath(poses, speed, { from, to, cutAt }) → per-frame shots (raw: smoothCam leaves them as authored; smooth by construction).
const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
// makeCam's idle drift (kit.makeCam adds it to every pose) — subtracted so the authored path is what the lens sees
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
// ── the image-speed metric (camflow.proj + camsmooth's cloud test) ───────────────────────────────────────────────────────────
// camsmooth's own cloud: numpy default_rng(1).uniform(-1, 1, (40, 3)), copied so the authored speed IS the measured speed
const CLOUD = [[0.023643,0.900927,-0.711681],[0.897299,-0.376337,-0.153347],[0.655405,-0.181602,0.099187],[-0.944882,0.507026,0.076287],[-0.340537,0.576857,-0.393610],[-0.093004,-0.731917,-0.193774],[-0.593090,-0.475373,0.500729],[-0.439182,-0.029618,0.961474],[0.923314,0.449580,0.082454],[-0.446218,-0.678696,0.939851],[0.032137,-0.768269,0.246980],[0.553366,0.226007,0.834595],[-0.920814,0.057179,-0.081328],[-0.875301,0.282656,0.705266],[0.185882,-0.479805,0.679763],[0.018992,0.021778,0.506060],[-0.704156,0.639253,0.366574],[0.574194,-0.616767,0.604728],[-0.617352,-0.836895,0.710454],[0.722567,0.753074,-0.056181],[-0.451903,-0.985816,0.291442],[0.439819,0.671138,-0.436244],[-0.569564,0.278663,0.610110],[0.927342,-0.698950,-0.035575],[0.789432,-0.154566,0.179004],[-0.951019,0.346920,0.838177],[0.653651,0.771041,0.320711],[-0.508895,0.537034,-0.576651],[0.662550,-0.874564,0.650976],[-0.670985,-0.249706,-0.366524],[0.382674,-0.642856,-0.207488],[-0.988351,-0.475011,-0.157622],[-0.788158,0.266320,-0.239151],[0.450588,0.307732,-0.137547],[0.734641,0.264270,0.620549],[-0.316411,0.087339,-0.607406],[0.992282,-0.513569,-0.486265],[-0.853620,-0.484394,0.526257],[0.395787,-0.742654,-0.247523],[-0.158157,0.329968,-0.088142]];
const basis = (k) => {
  const P = k.pos, A = k.target; let f = [A[0] - P[0], A[1] - P[1], A[2] - P[2]]; const n = Math.hypot(...f); f = f.map((x) => x / n);
  let r = [f[1] * 0 - f[2] * 1, f[2] * 0 - f[0] * 0, f[0] * 1 - f[1] * 0]; const rn = Math.hypot(...r); r = r.map((x) => x / rn);   // fwd × (0,1,0)
  const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  return { P, f, r, u, th: Math.tan((k.fov * Math.PI) / 360) };
};
const proj = (B, p) => {
  const q = [p[0] - B.P[0], p[1] - B.P[1], p[2] - B.P[2]];
  const z = q[0] * B.f[0] + q[1] * B.f[1] + q[2] * B.f[2], x = q[0] * B.r[0] + q[1] * B.r[1] + q[2] * B.r[2], y = q[0] * B.u[0] + q[1] * B.u[1] + q[2] * B.u[2];
  return [(x / (z * B.th * (1080 / 1920))) * 540 + 540, 960 - (y / (z * B.th)) * 960, z];
};
export const imgStep = (k0, k1) => {
  const d = Math.hypot(k0.pos[0] - k0.target[0], k0.pos[1] - k0.target[1], k0.pos[2] - k0.target[2]);
  const B0 = basis(k0), B1 = basis(k1), m = [];
  for (const c of CLOUD) {
    const p = [k0.target[0] + c[0] * d * 0.35, k0.target[1] + c[1] * d * 0.35, k0.target[2] + c[2] * d * 0.35];
    const a = proj(B0, p), b = proj(B1, p);
    if (a[2] > 0.05 && b[2] > 0.05) m.push(Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  if (m.length < 5) return 0;
  m.sort((x, y) => x - y); return m.length % 2 ? m[(m.length - 1) / 2] : (m[m.length / 2 - 1] + m[m.length / 2]) / 2;
};
// ── the spatial spline: a Catmull-Rom (uniform) through the key poses, in [pos, target, fov] ────────────────────────────────────
const vecOf = (k) => [...k.pos, ...k.target, k.fov ?? 40];
const poseOf = (v) => ({ pos: [v[0], v[1], v[2]], target: [v[3], v[4], v[5]], fov: v[6] });
const H = (p0, p1, m0, m1, t) => { const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * p1 + (t3 - t2) * m1; };
export const glide = { last: null };   // the last glidePath's report (visual length, the frame each key pose is passed, the peak px/f)
// ── PATH + PROFILE mode: the key poses give the path only (no frames); `speed` gives the SHAPE of the image speed over time as
//   [frame, relative speed] points (a monotone C1 cubic through them — no overshoot, so a profile that only rises then only falls
//   can never dip), scaled so its area is the path's whole visual length. One move, one ease-in, one ease-out, nothing in between.
const monotone = (P) => {
  const n = P.length, x = P.map((p) => p[0]), y = P.map((p) => p[1]), d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (3 * (x[i + 1] - x[i - 1])) / ((2 * x[i + 1] - x[i] - x[i - 1]) / d[i - 1] + (x[i + 1] + x[i] - 2 * x[i - 1]) / d[i]);
  return (t) => {
    if (t <= x[0]) return y[0]; if (t >= x[n - 1]) return y[n - 1];
    let i = 0; while (t > x[i + 1]) i++;
    const h = x[i + 1] - x[i], s = (t - x[i]) / h;
    return H(y[i], y[i + 1], m[i] * h, m[i + 1] * h, s);
  };
};
export const glidePath = (poses, speed, { from, to, cutAt = null, tension = 0.5, S = 900 } = {}) => {
  const n = poses.length, V = poses.map(vecOf);
  // chordal Catmull-Rom: each key's tangent DIRECTION from its neighbours, its length scaled per segment by that segment's chord, so a
  // long move next to a short one never overshoots into a loop (the direction is continuous through every key)
  const ch = (a, b) => Math.hypot(...a.slice(0, 6).map((x, j) => x - b[j]), (a[6] - b[6]) * 0.02);
  const dd = V.slice(0, -1).map((v, i) => Math.max(1e-6, ch(V[i + 1], v)));
  const T = V.map((_, i) => V[i].map((_, j) => i === 0 ? (V[1][j] - V[0][j]) / dd[0] : i === n - 1 ? (V[n - 1][j] - V[n - 2][j]) / dd[n - 2] : (V[i + 1][j] - V[i - 1][j]) / (dd[i - 1] + dd[i])));
  const curve = (u) => { const i = Math.min(n - 2, Math.floor(u)), t = u - i; return poseOf(V[i].map((_, j) => H(V[i][j], V[i + 1][j], T[i][j] * dd[i] * tension * 2, T[i + 1][j] * dd[i] * tension * 2, t))); };
  const N = S * (n - 1), cum = [0]; let prev = curve(0);
  for (let s = 1; s <= N; s++) { const k = curve(s / S); cum.push(cum[s - 1] + imgStep(prev, k)); prev = k; }
  const L = cum[N], w = monotone(speed), f0 = speed[0][0], f1 = speed[speed.length - 1][0];
  // the cumulative relative distance at each frame (16 sub-steps a frame, midpoint rule)
  const U = new Map(); let acc = 0; U.set(f0, 0);
  for (let f = f0; f < f1; f++) { for (let k = 0; k < 16; k++) acc += w(f + (k + 0.5) / 16) / 16; U.set(f + 1, acc); }
  const scale = L / acc;
  const at = (f) => {
    const g = Math.min(f1, Math.max(f0, f)), target = U.get(g) * scale;
    let lo = 0, hi = N; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] < target) lo = mid; else hi = mid; }
    return curve((lo + (cum[hi] > cum[lo] ? Math.min(1, (target - cum[lo]) / (cum[hi] - cum[lo])) : 0)) / S);
  };
  const out = [];
  for (let f = from; f <= to; f++) {
    const k = at(f), d = drift(f), pos = [k.pos[0] - d[0], k.pos[1] - d[1], k.pos[2] - d[2]];
    if (cutAt != null && f === cutAt + 1) out.push({ a: cutAt, b: cutAt, cut: true, raw: true, pos, target: k.target, fov: k.fov });
    else out.push({ a: f - 1, b: f, raw: true, pos, target: k.target, fov: k.fov });
  }
  // where each key pose is passed (frame), and the peak speed
  const keyF = poses.map((_, i) => { const c = cum[i * S]; for (let f = f0; f <= f1; f++) if (U.get(f) * scale >= c - 1e-6) return f; return f1; });
  let peak = 0; for (let f = f0; f < f1; f++) peak = Math.max(peak, (U.get(f + 1) - U.get(f)) * scale);
  glide.last = { L: Math.round(L), keyF, peak: +peak.toFixed(1) };
  return out;
};
