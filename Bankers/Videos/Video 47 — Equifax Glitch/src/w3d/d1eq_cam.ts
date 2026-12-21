// @ts-nocheck
// ★ V47 rev 2 builder D1 — the designed raw camera path of the dive (laptop → the lifted tile → along the tray → up the blue cable into the
//   dark grommet). Two centripetal Catmull-Rom curves (positions, aim points) with the SAME key count, walked by one parameter u(f) that is a
//   monotone cubic (Fritsch–Carlson) through the key frames: no stop between keys, a soft start from the laptop hold. Local coords.
//   Clearances (checked by scratchpad/d1_clear.mjs): through the 0.6-m opening at its centre, between pedestal lines, past pedestal
//   (0.9, −6.6)/(0.9, −7.2) at their midline, up the 0.23-m grommet's axis with the blue cable 70 mm to the side.
import * as THREE from "three";

const KEYS = (t) => {
  const f0 = t.dive, fe = t.branch - 1;    // 362 … 401
  const F = (k) => f0 + k;                 // key frames as offsets from the laptop hold
  return [
    { f: F(0), p: [-0.29, 1.24, -5.063], a: [-0.29, 1.096, -5.458] },  // the notification close (the glide's end)
    { f: F(8), p: [-0.02, 1.33, -4.950], a: [0.2, 0.75, -5.850] },       // up and right off the laptop, the opening comes into view
    { f: F(15), p: [0.4, 1.0, -5.600], a: [0.62, -0.1, -6.550] },         // over the opening, the caution A-frame beyond
    { f: F(20), p: [0.6, 0.25, -6.150], a: [0.7, -0.4, -7] },        // dropping into it
    { f: F(24), p: [0.72, -0.17, -6.600], a: [0.95, -0.38, -7.900] },     // under the tiles, the tray ahead-right
    { f: F(28), p: [1.08, -0.24, -7.250], a: [1.2, -0.3, -8.900] },     // across between pedestals (0.9, −6.6)/(0.9, −7.2) onto the tray's line
    { f: F(33), p: [1.2, -0.24, -8.500], a: [1.2, 0.0, -9.350] },       // along the tray: the blue cable peels off and climbs ahead
    { f: F(36), p: [1.2, -0.17, -9.150], a: [1.2, 0.7, -9.450] },      // tilting up with it
    { f: fe, p: [1.2, 0.04, -9.300], a: [1.2, 1.4, -9.550] },           // inside the black collar: dark
  ];
};
// Fritsch–Carlson monotone cubic through (x_i, y_i); slope at the first key forced to 0 (leave the hold from rest)
const monotone = (xs, ys) => {
  const n = xs.length, d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  m[0] = 0; m[n - 1] = d[n - 2] * 0.7;
  return (x) => {
    if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], s = (x - xs[i]) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * ys[i] + (s3 - 2 * s2 + s) * h * m[i] + (-2 * s3 + 3 * s2) * ys[i + 1] + (s3 - s2) * h * m[i + 1];
  };
};
// kit.makeCam adds a slow idle drift to every shot's position; the dive threads openings, so its poses are pre-compensated
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
// THE IMAGE-FLOW METRIC of scratchpad/camflow.py (what camjerk measures): the median screen motion (px at 1080 × 1920) of a cloud of
// points around the aim, scaled by the aim distance. A path is walked at a designed SPEED IN PX/F, so its acceleration is bounded.
const CLOUD = Array.from({ length: 40 }, (_, i) => [0, 1, 2].map((j) => 2 * (((Math.sin((i * 3 + j) * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1) - 1));
const proj = (P, A, fov, pts) => {
  const fwd = new THREE.Vector3(...A).sub(new THREE.Vector3(...P)).normalize(), right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
  const up = new THREE.Vector3().crossVectors(right, fwd), th = Math.tan((fov * Math.PI) / 360), asp = 1080 / 1920;
  return pts.map((q) => { const r = new THREE.Vector3(q[0] - P[0], q[1] - P[1], q[2] - P[2]); const z = r.dot(fwd); return [(r.dot(right) / (z * th * asp)) * 540, -(r.dot(up) / (z * th)) * 960, z]; });
};
const med = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };
const flowPx = (k0, k1) => {
  const d = Math.hypot(k0.p[0] - k0.a[0], k0.p[1] - k0.a[1], k0.p[2] - k0.a[2]);
  const pts = CLOUD.map((c) => [k0.a[0] + c[0] * d * 0.35, k0.a[1] + c[1] * d * 0.35, k0.a[2] + c[2] * d * 0.35]);
  const a = proj(k0.p, k0.a, k0.fov, pts), b = proj(k1.p, k1.a, k1.fov, pts), dx = [], dy = [];
  a.forEach((u, i) => { if (u[2] > 0.05 && b[i][2] > 0.05) { dx.push(b[i][0] - u[0]); dy.push(b[i][1] - u[1]); } });
  return Math.hypot(med(dx), med(dy));
};
/** walk(keys, ramp): keys [{f,p,a,fov}] (first and last frames from keys), ramp(k, n) = the speed cap at step k of n (px/f); the
 *  cruise speed is solved so the caps' sum walks the whole curve. Returns [{f, p, a, fov}] for f0+1 … fe. */
const walk = (K, ramp, loom = 250) => {
  const N = K.length, f0 = K[0].f, fe = K[N - 1].f, n = fe - f0;
  const P = new THREE.CatmullRomCurve3(K.map((k) => new THREE.Vector3(...k.p)), false, "centripetal");
  const A = new THREE.CatmullRomCurve3(K.map((k) => new THREE.Vector3(...k.a)), false, "centripetal");
  const fovAt = (v) => { const x = v * (N - 1), i = Math.min(N - 2, Math.floor(x)), q = x - i; return K[i].fov + (K[i + 1].fov - K[i].fov) * q; };
  const at = (v) => { const p = P.getPoint(v), a = A.getPoint(v); return { p: [p.x, p.y, p.z], a: [a.x, a.y, a.z], fov: fovAt(v) }; };
  const S = 3000, cum = [0]; let prev = at(0);
  // + LOOMING: the cloud metric is blind to travel along the view, but the racks and pedestals a metre away stream past — 250 px per metre
  for (let i = 1; i <= S; i++) { const k = at(i / S); cum.push(cum[i - 1] + flowPx(prev, k) + loom * Math.hypot(k.p[0] - prev.p[0], k.p[1] - prev.p[1], k.p[2] - prev.p[2])); prev = k; }
  const L = cum[S];
  const sumFor = (V) => { let s = 0; for (let k = 1; k <= n; k++) s += Math.min(V, ramp(k - 0.5, n)); return s; };
  let lo = 0, hi = 5000; for (let it = 0; it < 60; it++) { const mid = (lo + hi) / 2; if (sumFor(mid) < L) lo = mid; else hi = mid; }
  if (typeof globalThis !== 'undefined') (globalThis.__d1walk ||= []).push({ L, V: hi, n, max: sumFor(1e9) });
  const V = hi, vAt = (c) => { let a = 0, b = S; while (b - a > 1) { const m = (a + b) >> 1; if (cum[m] < c) a = m; else b = m; } const q = (c - cum[a]) / Math.max(1e-9, cum[b] - cum[a]); return (a + q) / S; };
  const out = []; let s = 0;
  for (let k = 1; k <= n; k++) { s += Math.min(V, ramp(k - 0.5, n)); out.push({ f: f0 + k, ...at(vAt(Math.min(L, s))), V }); }
  return out;
};
// a smooth acceleration-limited cap: rises at `acc` px/f² with eased corners
const capIn = (k, acc, soft = 4) => { const e = Math.min(1, k / soft); return acc * Math.max(0, k - soft / 2 + (soft / 2) * (1 - e) * (1 - e)); };
let _g = null;
/** THE GLIDE (dates → cables, one move): off the calendar, down cold aisle 1, onto the laptop's notification framing */
export const glidePath = (t) => {
  if (_g) return _g;
  const f0 = t.turn, fe = t.issue - 2;
  const K = [
    { f: f0, p: [0.4, 1.32, 1.12], a: [0.74, 1.06, -0.52], fov: 36 },
    { f: 0, p: [0.12, 1.42, 0.4], a: [-0.1, 1.15, -3.0], fov: 38 },
    { f: 0, p: [-0.25, 1.45, -1.4], a: [-0.27, 1.1, -4.5], fov: 41 },
    { f: fe, p: [-0.3, 1.33, -4.2], a: [-0.3, 1.05, -5.44], fov: 40 },   // the laptop framed whole (the notification slides in)
  ];
  return (_g = walk(K, (k, n) => Math.min(capIn(k, 4.9, 8), capIn(n - k, 5, 10)), 120));
};
let _c = null;
export const camPath = (t) => {
  if (_c) return _c;
  const K = KEYS(t).map((k, i, arr) => ({ ...k, fov: 40 + 10 * Math.min(1, i / 3) }));
  const f0 = K[0].f;
  // speed cap: 4.5 px/f² for the first 10 frames (outside the cut's raw stretch), then up to 30 px/f²
  const w = walk(K, (k) => (k <= 9 ? capIn(k, 4.5) : capIn(9, 4.5) + 22 * (k - 9)));
  return (_c = w.map((k) => { const c = Math.min(1, (k.f - f0) / 12), e = c * c * (3 - 2 * c), dr = drift(k.f); return { f: k.f, pos: k.p.map((x, j) => x - dr[j] * e), target: k.a, fov: k.fov }; }));
};
