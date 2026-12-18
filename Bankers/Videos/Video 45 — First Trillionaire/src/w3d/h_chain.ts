// @ts-nocheck
// ★ V41 builder H — THE DOMINO LINE (the new hook, 0–210): the path, the blocks' rest poses and dates, and the domino-wave PHYSICS.
//   Pure maths (no three.js, no React): the station, the renderers and the numeric checks (scratchpad/h_check.mjs) all read this.
//
//   THE LINE (1 unit = 1 m; the station's local frame; the first block stands at the origin and the line runs away along −z):
//     · the LANE: straight for 12.5 m, then three gentle S-bends (arcs R 8 m) swinging LEFT only (x ∈ [−0.97, 0]) — it snakes away into
//       the blue fog to z ≈ −50; a quarter turn right (R 1.2 m) into
//     · the FIELD: 32 long rows across the hall (x 1.2 … 25.4 m, 1.4 m apart, U-turns R 0.7 m) that come back toward the camera, the last
//       row (z ≈ −7.8) turning toward the camera (R 0.6 m) to end beside the lane at the GOLD block on its plinth: DEC 31 · 2034.
//     · 2,951 blocks: DEC 3, 2026 (block 0) … DEC 31, 2034 (block 2950 = the gold one) — one block a day, 2,950 days + 1.
//   THE BLOCK: a brick of $100 notes standing on its end, H 0.60 × W 0.256 (the note's 2.34 : 1) × T 0.11, a gold paper strap 2 mm proud
//   round its middle. Spacing d = 0.30 m (pivot to pivot).
//
//   THE PHYSICS (a 2-D side-view solver; Stronge & Shu's constrained-chain model):
//     · each block pivots about its FRONT bottom edge (no sliding): θ = 0 upright, θ > 0 toppling forward along the line;
//       its collision hull is the body + the strap (T_C = T + 4 mm), so a leaning corner rests ON the strap, never in it;
//     · free fall: the falling block j carries the whole leaning train behind it. Each block k < j rests its front-top edge on the back
//       face of block k+1, which fixes its angle: θ_k = C(θ_{k+1}) = θ_{k+1} + asin((d·cos θ_{k+1} − T_C) / H)  (the contact constraint).
//       The one coordinate φ = θ_j obeys Lagrange's equation  I_eff(φ)·φ'' + ½·I_eff'(φ)·φ'² = −V'(φ)  with
//       I_eff = Σ I·(∂θ_k/∂φ)², V = Σ m·g·y_cm(θ_k), y_cm = (H cos θ + T_C sin θ)/2, I = m(H² + T_C²)/3 (24 blocks behind; the rest are
//       at rest to 1e-6). RK4 at 1/2400 s.
//     · impact: when φ reaches θ_c = asin((d − T_C)/H) (the top edge meets the next block's back face) the next block joins: a perfectly
//       inelastic constraint impulse — the velocity is projected onto the new constraint in the kinetic-energy metric:
//       ω_new = C'(0)·I_eff,old·ω_old / (I + C'(0)²·I_eff,old)  (energy is lost at every clack, as in a real chain);
//     · the wave accelerates from rest and settles to a steady ≈ 4.4 m/s (≈ 0.5 block a frame); the fallen train comes to rest leaning
//       at θ* = acos(T_C/d) ≈ 67.7°;
//     · a small REBOUND on every impact: the striking block kicks back ≤ 0.55° for ~4 frames (away from the block it hit, never into it)
//       and settles back onto it;
//     · the anticipation (frames 0 → REL): block 0 trembles (≤ 0.12°, never backward) and tips onto its front edge to 8° (θ ∝ t^3.3), then
//       hands over to the solver with the same angular velocity: it teeters over its balance point (10.7°) on "give" and goes.
//   The solver runs once at module load into a table θ[frame][block] (frames 0 … 232, every block the wave reaches); pose(i, f) is pure.

export const BLK = { H: 0.6, W: 0.256, T: 0.11, ts: 0.002, d: 0.3, r: 0.006 };
export const T_C = BLK.T + 2 * BLK.ts;            // the collision hull's thickness (body + strap on both faces)
export const STRAP = { h: 0.13, y: 0.3 };         // the strap's height and its centre height on the block
export const N_DAYS = 2950;                         // DEC 3, 2026 + 2950 days = DEC 31, 2034
export const N_BLOCKS = N_DAYS + 1;                 // 2951 (the last = the gold block)
export const GOLD = N_DAYS;
export const GOLD_BLK = { H: 0.72, W: 0.31, T: 0.13, plinthH: 0.3, plinthW: 0.62, plinthD: 0.5 };

// ── the dates ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export const dateOf = (i) => {
  const t = Date.UTC(2026, 11, 3) + i * 86400000, d = new Date(t);
  return { m: MON[d.getUTCMonth()], d: d.getUTCDate(), y: d.getUTCFullYear(), label: `${MON[d.getUTCMonth()]} ${d.getUTCDate()} · ${d.getUTCFullYear()}` };
};

// ── the path (a turtle of straights and arcs; exact arc-length sampling) ──────────────────────────────────────────────────────
// heading h = (hx, hz); left of h = (hz, −hx), right = (−hz, hx) (facing −z, +x is on the right)
const SEG = [];
const st = (len) => SEG.push({ k: "s", len });
const arc = (R, a, side) => SEG.push({ k: "a", R, a, side, len: R * a });   // side +1 = left, −1 = right
const SN = { R: 8, a: 0.35 };
st(12.5);
for (let p = 0; p < 3; p++) { arc(SN.R, SN.a, +1); arc(SN.R, SN.a, -1); arc(SN.R, SN.a, -1); arc(SN.R, SN.a, +1); }
st(4.8);
export const FIELD = { R1: 1.2, rowGap: 1.4, Ru: 0.7, rows: 32, x0: 1.6, Rl: 0.6 };
arc(FIELD.R1, Math.PI / 2, -1);
// the rows: the row length is solved so the 2951st block lands exactly one straight block after the last turn
const sumLen = () => SEG.reduce((a, s) => a + s.len, 0);
{
  const lane = sumLen(), x1 = (N_DAYS * BLK.d - lane - (FIELD.rows - 1) * Math.PI * FIELD.Ru - (Math.PI / 2) * FIELD.Rl - BLK.d + FIELD.R1 + (FIELD.rows - 1) * FIELD.x0) / FIELD.rows;
  FIELD.x1 = x1;
  for (let r = 0; r < FIELD.rows; r++) {
    st(r === 0 ? x1 - FIELD.R1 : x1 - FIELD.x0);
    if (r < FIELD.rows - 1) arc(FIELD.Ru, Math.PI, r % 2 === 0 ? -1 : +1);
  }
  arc(FIELD.Rl, Math.PI / 2, +1);
  st(BLK.d + 0.5);
}
export const PATH_LEN = sumLen();
/** the path at arc length s → { x, z, hx, hz, k (signed curvature, + = turning left) } */
export const pathAt = (s) => {
  let x = 0, z = 0, hx = 0, hz = -1, rem = s;
  for (const g of SEG) {
    const u = Math.min(rem, g.len);
    if (g.k === "s") { x += hx * u; z += hz * u; if (rem <= g.len) return { x, z, hx, hz, k: 0 }; }
    else {
      const th = u / g.R, sx = g.side > 0 ? hz : -hz, sz = g.side > 0 ? -hx : hx;   // the side vector
      const c = Math.cos(th), sn = Math.sin(th);
      x += g.R * (sn * hx + (1 - c) * sx); z += g.R * (sn * hz + (1 - c) * sz);
      const nhx = hx * c + sx * sn, nhz = hz * c + sz * sn; hx = nhx; hz = nhz;
      if (rem <= g.len) return { x, z, hx, hz, k: g.side / g.R };
    }
    rem -= g.len;
  }
  return { x, z, hx, hz, k: 0 };
};
// every block's rest pose: base centre (x, z), heading, yaw (three.js rotation-y that turns the block's local −z onto the heading)
export const REST = (() => {
  const out = new Float32Array(N_BLOCKS * 5);
  for (let i = 0; i < N_BLOCKS; i++) {
    const p = pathAt(i * BLK.d);
    out[i * 5] = p.x; out[i * 5 + 1] = p.z; out[i * 5 + 2] = Math.atan2(-p.hx, -p.hz); out[i * 5 + 3] = p.hx; out[i * 5 + 4] = p.hz;
  }
  return out;
})();
export const rest = (i) => ({ x: REST[i * 5], z: REST[i * 5 + 1], yaw: REST[i * 5 + 2], hx: REST[i * 5 + 3], hz: REST[i * 5 + 4] });
// the pivot spacing used by the solver for pair (k, k+1): the chord between the two front edges, shortened on a bend by the inner side's
// share (W/2·κ), so a leaning block on a curve rests on its INNER corner and never reaches into the next block (h_check.mjs proves it)
export const spacing = (k) => {
  const a = rest(k), b = rest(k + 1), ax = a.x + a.hx * T_C / 2, az = a.z + a.hz * T_C / 2, bx = b.x + b.hx * T_C / 2, bz = b.z + b.hz * T_C / 2;
  const km = Math.max(Math.abs(pathAt(k * BLK.d).k), Math.abs(pathAt((k + 0.5) * BLK.d).k), Math.abs(pathAt((k + 1) * BLK.d).k));
  return Math.hypot(bx - ax, bz - az) * (1 - km * BLK.W / 2) - (km > 0 ? 0.002 : 0);
};

// ── the solver ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const G = 9.81, Hh = BLK.H, I1 = (Hh * Hh + T_C * T_C) / 3, KB = 24;
const Cf = (phi, d) => phi + Math.asin((d * Math.cos(phi) - T_C) / Hh);
const Cp = (phi, d) => { const a = (d * Math.cos(phi) - T_C) / Hh; return 1 - (d * Math.sin(phi) / Hh) / Math.sqrt(1 - a * a); };
const ycmP = (t) => -Hh / 2 * Math.sin(t) + T_C / 2 * Math.cos(t);
export const thetaC = (d) => Math.asin((d - T_C) / Hh);
export const thetaStar = (d) => Math.acos(T_C / d);
/** the leaning train behind front block j at angle phi: angles of j, j−1, … (≤ KB+1) and their ∂θ/∂φ */
const train = (j, phi) => {
  const th = [phi], J = [1];
  for (let k = j - 1, n = 1; k >= 0 && n <= KB; k--, n++) { const d = spacing(k), p = th[n - 1]; th.push(Cf(p, d)); J.push(J[n - 1] * Cp(p, d)); }
  return { th, J };
};
const Ieff = (j, phi) => { const { J } = train(j, phi); let s = 0; for (const x of J) s += x * x; return I1 * s; };
const acc = (j, phi, w) => {
  const { th, J } = train(j, phi);
  let dV = 0, Ie = 0; for (let n = 0; n < th.length; n++) { dV += G * ycmP(th[n]) * J[n]; Ie += J[n] * J[n]; } Ie *= I1;
  const e = 1e-5, Ip = (Ieff(j, phi + e) - Ieff(j, phi - e)) / (2 * e);
  return (-dV - 0.5 * Ip * w * w) / Ie;
};
export const FPS = 30;
export const SIM = { REL: 60, lean: (8 * Math.PI) / 180, p: 4.5, frames: 232 };
SIM.w0 = (SIM.p * SIM.lean / SIM.REL) * FPS;      // rad/s at the hand-over (matches the anticipation's end velocity)
export const BOUNCE = { amp: (0.55 * Math.PI) / 180, dur: 4.5 };
// the table: for every frame, the front block, its angle, and the impact frames
const run = () => {
  const dt = 1 / 2400, sub = Math.round(1 / FPS / dt);
  const front = new Int32Array(SIM.frames + 1), phiF = new Float32Array(SIM.frames + 1);
  const hits = [];                       // hits[k] = the (fractional) film frame block k struck block k+1
  let j = 0, phi = SIM.lean, w = SIM.w0, t = SIM.REL;
  for (let f = 0; f <= SIM.frames; f++) {
    if (f < SIM.REL) { front[f] = 0; phiF[f] = NaN; continue; }
    while (t < f - 1e-9) {
      for (let s = 0; s < sub && t < f - 1e-9; s++) {
        const k1p = w, k1w = acc(j, phi, w);
        const k2p = w + dt / 2 * k1w, k2w = acc(j, phi + dt / 2 * k1p, w + dt / 2 * k1w);
        const k3p = w + dt / 2 * k2w, k3w = acc(j, phi + dt / 2 * k2p, w + dt / 2 * k2w);
        const k4p = w + dt * k3w, k4w = acc(j, phi + dt * k3p, w + dt * k3w);
        phi += dt / 6 * (k1p + 2 * k2p + 2 * k3p + k4p); w += dt / 6 * (k1w + 2 * k2w + 2 * k3w + k4w); t += dt * FPS;
        const d = spacing(j), tc = thetaC(d);
        if (phi >= tc) {
          const cp = Cp(0, d), Io = Ieff(j, tc);
          w = cp * Io * w / (I1 + cp * cp * Io);
          hits[j] = t; j++; phi = 0;
        }
      }
    }
    front[f] = j; phiF[f] = phi;
  }
  return { front, phiF, hits };
};
export const TAB = run();
// the anticipation: a tremble (never backward) on a slow tip onto the front edge
const tremble = (f) => (0.12 * Math.PI / 180) * (0.5 + 0.5 * Math.sin(f * 1.9 + 0.7 * Math.sin(f * 0.53))) * (0.35 + 0.65 * Math.min(1, f / 40));
const anticip = (f) => SIM.lean * Math.pow(Math.max(0, f) / SIM.REL, SIM.p) + tremble(f) * (1 - Math.min(1, Math.max(0, (f - 48) / 10)));
/** the rebound of striking block k at film frame f (≥ 0, subtracted from its angle) */
const bounce = (k, f) => {
  const th = TAB.hits[k]; if (th === undefined || f <= th) return 0;
  const u = (f - th) / BOUNCE.dur; if (u >= 1) return 0;
  return BOUNCE.amp * Math.sin(Math.PI * u) * (1 - u) * 1.6;
};
/** all block angles at film frame f (fractional frames interpolate the solver at sub-steps): an array θ[0 … front] (others 0) */
const angleCache = new Map();
export const anglesAt = (f) => {
  const key = Math.round(f * 1000);
  if (angleCache.has(key)) return angleCache.get(key);
  let out;
  if (f < SIM.REL) out = [Math.max(0, anticip(f))];
  else {
    const F = Math.min(SIM.frames, Math.floor(f)), F1 = Math.min(SIM.frames, F + 1), u = f - F;
    // the front block and its angle: interpolate within one frame unless an impact happened in between (then take the later frame)
    let j = TAB.front[F], phi = TAB.phiF[F];
    if (u > 0 && F1 !== F) { if (TAB.front[F1] === j) phi = phi + (TAB.phiF[F1] - phi) * u; else if (u > 0.5) { j = TAB.front[F1]; phi = TAB.phiF[F1]; } }
    out = new Array(j + 1).fill(0);
    out[j] = phi;
    for (let k = j - 1; k >= 0; k--) {
      const c = Cf(out[k + 1], spacing(k));
      out[k] = Math.max(0, c - bounce(k, f));
    }
  }
  if (angleCache.size > 4000) angleCache.clear();
  angleCache.set(key, out);
  return out;
};
export const thetaOf = (i, f) => { const a = anglesAt(f); return i < a.length ? a[i] : 0; };
export const frontAt = (f) => anglesAt(f).length - 1;
export const hitFrame = (k) => TAB.hits[k];    // block k strikes k+1 at this film frame (fractional)

// ── the block's world transform (column-major 4×4, three.js order) and corners (for the checks and the fake shadows) ────────────
// local block frame: x across (W), y up, z back (+z) / front (−z); geometry centred at (0, H/2, 0). Pivot: the hull's front-bottom
// edge (y 0, z −T_C/2). World = Tr(base) · Ry(yaw) · Tr(0,0,−T_C/2) · Rx(−θ) · Tr(0,0,+T_C/2).
export const blockMatrix = (i, th, out = new Float32Array(16)) => {
  const r = rest(i), cy = Math.cos(r.yaw), sy = Math.sin(r.yaw), ct = Math.cos(-th), stt = Math.sin(-th), p = T_C / 2;
  // Rx(a): y' = y c − z s ; z' = y s + z c
  // local point (x, y, z) → rotate about pivot (0,0,−p): (x, y c − (z+p) s, y s + (z+p) c − p) → Ry → + base
  // columns: images of the unit axes and the origin
  const col = (x, y, z, w) => {
    const yy = y * ct - (z + (w ? p : 0)) * stt, zz = y * stt + (z + (w ? p : 0)) * ct - (w ? p : 0);
    const X = x * cy + zz * sy, Z = -x * sy + zz * cy;
    return [X + (w ? r.x : 0), yy, Z + (w ? r.z : 0)];
  };
  const a = col(1, 0, 0, 0), b = col(0, 1, 0, 0), c = col(0, 0, 1, 0), o = col(0, 0, 0, 1);
  out[0] = a[0]; out[1] = a[1]; out[2] = a[2]; out[3] = 0;
  out[4] = b[0]; out[5] = b[1]; out[6] = b[2]; out[7] = 0;
  out[8] = c[0]; out[9] = c[1]; out[10] = c[2]; out[11] = 0;
  out[12] = o[0]; out[13] = o[1]; out[14] = o[2]; out[15] = 1;
  return out;
};
export const applyM = (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
