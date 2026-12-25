// @ts-nocheck
// ★ V47 builder H — a keyframed camera path as per-frame shots. keys: [{ f, pos, target, fov, v0? }] sorted by f. Between keys the pose
//   follows a cubic Hermite in TIME (Catmull-Rom tangents from the neighbours, using the frame numbers as knots), so speed is continuous
//   through every key (no stop-and-go, no kink); the first and last keys start/end at rest unless `move` gives them a velocity.
//   makeCam then hits every sample exactly (one shot per frame, eased over one frame = the sample at that integer frame).
//   raw: true marks the samples as authored (smoothCam leaves them alone) — for a path that threads an opening.
const H = (p0, p1, m0, m1, t, dt) => {
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * dt * m0 + (-2 * t3 + 3 * t2) * p1 + (t3 - t2) * dt * m1;
};
const vec = (k) => [...k.pos, ...k.target, k.fov ?? 40];
export const keyPath = (keys, { raw = false, from = null, to = null } = {}) => {
  const n = keys.length, V = keys.map(vec), F = keys.map((k) => k.f), D = V[0].length;
  const M = keys.map((k, i) => {
    if (k.v) return k.v;   // an explicit velocity (per frame) for [pos3, target3, fov]
    if (i === 0 || i === n - 1) return new Array(D).fill(0);
    return V[i].map((_, j) => (V[i + 1][j] - V[i - 1][j]) / (F[i + 1] - F[i - 1]));
  });
  const at = (f) => {
    if (f <= F[0]) return V[0];
    if (f >= F[n - 1]) return V[n - 1];
    let i = 0; while (f > F[i + 1]) i++;
    const dt = F[i + 1] - F[i], t = (f - F[i]) / dt;
    return V[i].map((_, j) => H(V[i][j], V[i + 1][j], M[i][j], M[i + 1][j], t, dt));
  };
  const a0 = from ?? F[0], a1 = to ?? F[n - 1];
  const out = [];
  for (let f = a0; f <= a1; f++) {
    const v = at(f);
    out.push({ a: f - 1, b: f, pos: [v[0], v[1], v[2]], target: [v[3], v[4], v[5]], fov: v[6], ...(raw ? { raw: true } : {}) });
  }
  return out;
};
