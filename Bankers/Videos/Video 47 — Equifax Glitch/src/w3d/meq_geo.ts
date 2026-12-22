// @ts-nocheck
// ★ V47 HOOK (builder MAP) — the shared maths of "the night map from Atlanta".
//   ONE virtual world in metres on the local tangent plane at the Equifax tower (x east, y up, z SOUTH, the earth's centre at (0, −R, 0)),
//   from the 3-D street set (metres) out to the continental US (thousands of km). The camera path is authored in that virtual world
//   (vPose); the station hands Main a WORLD camera that is the virtual one scaled by s(f) = DREF / (camera–aim distance), and the scene
//   group is scaled by the same s(f) about the tower — so the picture is exactly the virtual one, while the world camera stays ~60 units
//   from its aim (near/far 0.05/600 then always span 1/1200 … 10 × the aim distance: no clipping, no depth fighting at any altitude).
export const R_E = 6371000;
export const PIV = { lat: 33.7887, lon: -84.38825 };   // the tower (Midtown, west of W Peachtree St; scratchpad/meq/pivot.json)
export const DREF = 30;
const rad = Math.PI / 180;
export const ecef = (lat, lon) => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)];
const U0 = ecef(PIV.lat, PIV.lon), E0 = [-Math.sin(PIV.lon * rad), Math.cos(PIV.lon * rad), 0];
const N0 = [U0[1] * E0[2] - U0[2] * E0[1], U0[2] * E0[0] - U0[0] * E0[2], U0[0] * E0[1] - U0[1] * E0[0]];
export const BASIS = { U0, E0, N0 };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** lat/lon (+ height h, metres) → virtual local [x east, y up, z south] */
export const toLocal = (lat, lon, h = 0) => {
  const n = ecef(lat, lon), v = [(R_E + h) * n[0] - R_E * U0[0], (R_E + h) * n[1] - R_E * U0[1], (R_E + h) * n[2] - R_E * U0[2]];
  return [dot(v, E0), dot(v, U0), -dot(v, N0)];
};
/** great-circle distance in metres */
export const gdist = (a, b) => { const p = ecef(a[0], a[1]), q = ecef(b[0], b[1]); const c = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); return 2 * Math.asin(Math.min(1, c / 2)) * R_E; };

// ── monotone cubic (Fritsch–Carlson) through [x, y] keys ──
export const mono = (K) => {
  const n = K.length, X = K.map((k) => k[0]), Y = K.map((k) => k[1]);
  const d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return (x) => {
    if (x <= X[0]) return Y[0] + m[0] * (x - X[0]) * 0;
    if (x >= X[n - 1]) return Y[n - 1];
    let i = 0; while (x > X[i + 1]) i++;
    const h = X[i + 1] - X[i], t = (x - X[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
};

// ── THE WORDS (first frame of each word) ──
export const W = { glitch: 14, sent: 25, wrong: 34, credit: 44, scores: 53, and: 64, data: 71, on: 79, about: 87, million: 94, americans: 117 };
export const HOOK_END = 147;

// ── THE RED FRONT: how far (metres, along the streets in the city, over the ground beyond) the wrong scores have spread at frame f ──
//   it leaves the tower's kerb on "sent" (25), runs the Midtown streets on "wrong" (34), past the I-285 loop on "scores" (53), across the
//   South on "and data", and over the whole lower 48 by "Americans" (117).
const FK = mono([[24, 0.3], [25, 1.3], [28, 2.05], [31, 2.45], [34, 2.72], [37, 2.9], [40, 3.03], [44, 3.12], [50, 3.3], [53, 3.45], [56, 3.75], [58, 4.0], [60, 4.3],
  [62, 4.5], [64, 4.66], [66, 4.85], [70, 5.25], [75, 5.7], [80, 5.97], [90, 6.3], [100, 6.47], [110, 6.57], [117, 6.63], [130, 6.7], [170, 6.76]]);
export const front = (f) => (f < 24 ? -1 : Math.pow(10, FK(f)));

// ── THE CITIES the data arcs reach (real coordinates), launch frame; each lands with a burst and flips its city red ahead of the front ──
export const ATL = [33.749, -84.388];
export const CITIES = [
  { n: "New York", ll: [40.713, -74.006], t: 64 }, { n: "Chicago", ll: [41.878, -87.63], t: 65 }, { n: "Dallas", ll: [32.777, -96.797], t: 66 },
  { n: "Los Angeles", ll: [34.052, -118.244], t: 67 }, { n: "Miami", ll: [25.762, -80.192], t: 68 }, { n: "Seattle", ll: [47.606, -122.332], t: 69 },
  { n: "Denver", ll: [39.739, -104.99], t: 70 }, { n: "Washington", ll: [38.907, -77.037], t: 71 }, { n: "Houston", ll: [29.76, -95.37], t: 72 },
  { n: "Phoenix", ll: [33.448, -112.074], t: 73 }, { n: "Boston", ll: [42.36, -71.059], t: 73 }, { n: "Minneapolis", ll: [44.978, -93.265], t: 74 },
  { n: "San Francisco", ll: [37.775, -122.419], t: 75 }, { n: "Detroit", ll: [42.331, -83.046], t: 75 }, { n: "St. Louis", ll: [38.627, -90.199], t: 76 },
  { n: "Salt Lake City", ll: [40.761, -111.891], t: 77 },
].map((c) => { const d = gdist(ATL, c.ll); return { ...c, d, dur: Math.round(9 + d / 360000) }; });   // flight: 9 f + 1 f per 360 km (≈ 18 f coast to coast)
CITIES.forEach((c) => { c.land = c.t + c.dur; });

// ── THE CAMERA (virtual metres). Keys as pose (pos, target, fov); interpolated in a camera-shaped space: the aim's offset from the tower IN
//   UNITS OF THE AIM DISTANCE (k), log distance, heading, pitch, fov — each by a monotone cubic over the frame, so the powers-of-ten rise
//   is one continuous, accelerating then settling move with no overshoot.
const KEYS = [
  // the low aerial up W Peachtree St toward the crown (already moving at 0), a breath on "glitch" (14)
  { f: -12, pos: [34, 70, 330], target: [0, 61, 14], fov: 40 },
  { f: 0, pos: [31, 69, 258], target: [0, 61, 14], fov: 40 },
  { f: 8, pos: [24, 68, 172], target: [0, 60, 14], fov: 40 },
  { f: 15, pos: [18.5, 70, 146], target: [0, 55, 12], fov: 40.6 },
  // the crane up and back, tilting down onto the base, the street grid, the city (the surge leaves the kerb on "sent", 25)
  { f: 22, pos: [16, 84, 132], target: [1, 44, 6], fov: 42 },
  { f: 30, pos: [13, 135, 150], target: [1, 16, -8], fov: 44 },
  // the rise, given directly as aim offset k (× aim distance), aim distance d, heading az and pitch (degrees): k moves ONE way only, so
  // the tower drifts from the frame centre to where Atlanta sits in the final continental framing, never back and forth
  { f: 38, k: [0.0, 0.0, -0.035], d: 440, az: -2.5, pitch: 47, fov: 46 },
  { f: 46, k: [-0.008, -0.001, -0.045], d: 1800, az: -4, pitch: 54, fov: 48 },
  { f: 54, k: [-0.028, -0.004, -0.057], d: 10800, az: -9, pitch: 59.5, fov: 50 },
  { f: 62, k: [-0.058, -0.009, -0.066], d: 34000, az: -17, pitch: 63, fov: 52 },
  { f: 70, k: [-0.09, -0.015, -0.072], d: 280000, az: -28, pitch: 66.5, fov: 53 },
  { f: 80, k: [-0.122, -0.020, -0.077], d: 2000000, az: -38.5, pitch: 71.5, fov: 54 },
  { f: 94, pos: [231000, 6000000, 631000], target: [-780000, -150000, -560000], fov: 58 },
  { f: 160, pos: [150000, 6080000, 560000], target: [-840000, -150000, -580000], fov: 58 },
];
const toP = (k) => {
  if (k.k) return [k.k[0], k.k[1], k.k[2], Math.log(k.d), k.az * Math.PI / 180, k.pitch * Math.PI / 180, k.fov];
  const dx = k.target[0] - k.pos[0], dy = k.target[1] - k.pos[1], dz = k.target[2] - k.pos[2], d = Math.hypot(dx, dy, dz);
  const pitch = Math.asin(-dy / d), az = Math.atan2(dx / d, -dz / d);
  return [k.target[0] / d, k.target[1] / d, k.target[2] / d, Math.log(d), az, pitch, k.fov];
};
const PK = KEYS.map(toP);
for (let i = 1; i < PK.length; i++) { while (PK[i][4] - PK[i - 1][4] > Math.PI) PK[i][4] -= 2 * Math.PI; while (PK[i][4] - PK[i - 1][4] < -Math.PI) PK[i][4] += 2 * Math.PI; }
const CH = [0, 1, 2, 3, 4, 5, 6].map((j) => mono(KEYS.map((k, i) => [k.f, PK[i][j]])));
// ★ rev 3 (camera law: one continuous eased move, ≤ 30 px/f): the key path is kept, but TIME is re-mapped so the image speed follows ONE
//   profile — already gliding at 0 (22 px/f), easing up to 27.5 px/f by 10, one steady glide through the glitch (no hold at 13), then one
//   long ease-out into the counter at 94. WARP[f] = the key-path frame shown at film frame f (0..94; made by scratchpad/meq/warp.py from
//   the measured image speed of the key path); before 0 the slope at 0 carries on, after 94 time runs 1:1.
const WARP = [15.0, 15.62618, 16.17919, 16.66816, 17.15133, 17.60616, 18.0646, 18.53587, 19.01965, 19.51157, 20.00641, 20.49834, 20.98097, 21.44349, 21.88655, 22.30175, 22.67936, 23.03308, 23.3699, 23.6944, 24.00942, 24.31762, 24.62107, 24.92149, 25.22038, 25.51908, 25.81882, 26.12082, 26.42628, 26.73647, 27.05271, 27.37633, 27.708, 28.04932, 28.4047, 28.78207, 29.18265, 29.61134, 30.08794, 30.59174, 31.14061, 31.74886, 32.42574, 33.19483, 34.10114, 35.25428, 37.10957, 39.35453, 42.52471, 45.50301, 47.93188, 50.07787, 52.16323, 54.19531, 56.05298, 57.71231, 59.26028, 60.75066, 62.17901, 63.46256, 64.61976, 65.71064, 66.76368, 67.7986, 68.838, 69.90723, 70.96865, 71.95657, 72.88961, 73.78475, 74.65699, 75.52062, 76.39967, 77.32261, 78.30026, 79.55302, 81.08882, 82.45744, 83.70024, 84.76024, 85.72395, 86.6136, 87.45348, 88.23451, 88.95517, 89.61971, 90.23127, 90.79226, 91.30449, 91.76915, 92.19103, 92.57888, 92.95139, 93.34944, 94.0];
const warp = (f) => { if (f <= 0) return WARP[0] + f * (WARP[1] - WARP[0]); if (f >= 94) return f; const i = Math.floor(f), t = f - i; return WARP[i] + (WARP[i + 1] - WARP[i]) * t; };
export const vPoseKey = (f) => {
  const v = CH.map((c) => c(f)), d = Math.exp(v[3]), az = v[4], pt = v[5];
  const target = [v[0] * d, v[1] * d, v[2] * d];
  const look = [Math.sin(az) * Math.cos(pt), -Math.sin(pt), -Math.cos(az) * Math.cos(pt)];
  return { pos: [target[0] - look[0] * d, target[1] - look[1] * d, target[2] - look[2] * d], target, fov: v[6], d };
};
/** the virtual camera at frame f: { pos, target, fov, d } */
export const vPose = (f) => vPoseKey(warp(f));
/** the scene scale at frame f (virtual metres → world units) */
// rev 3: the scale as a function of aim distance (DREF units from the camera to its aim)
export const sOfD = (d) => DREF / d;
export const sAt = (f) => sOfD(vPose(f).d);
/** the virtual camera's altitude above the ground (metres, sphere) */
export const altAt = (f) => { const p = vPose(f).pos; return Math.hypot(p[0], p[1] + R_E, p[2]) - R_E; };
export const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
