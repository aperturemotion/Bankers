// @ts-nocheck
// ★ V49 builder E (build 2) — THE BRASS TRAY'S SHAPE AND THE BILL'S PATH. Pure arithmetic (metres, counter top = 0, the customer at +z): the same numbers in Node (scratchpad/e50_paper.ts
//   checks every frame) and in the film.
//   H(x,z)    one height function for the whole piece of brass: flange on the marble, rolled lip, a real 17 mm dip (22 mm from the lip's crest), a flat floor, the raised rim of the STUDIO slot.
//   SLIDE     the bill as a strip of 74 paper nodes pushed by two fingertips: it hangs over the lip, bends down the slope, its front edge runs out over the floor, it settles.
//   TEARS     three rips that RUN: a rough line, a tip that jumps in little sticks, the free flap swinging about the tip with the cone paper really makes ahead of it.
export const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t), sm = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); }, smr = (t) => { t = clamp01(t); return t * t * t * (t * (t * 6 - 15) + 10); }, lerp = (a, b, t) => a + (b - a) * t;
// ── the brass ──
export const TX = 0.02, TZ = 0.055, OX = 0.186, OZ = 0.122, FLG = 0.0022, LIPH = 0.0026, LIPD = 0.0225, LIPW = 0.0105, SLOPE = 0.042, DEP = 0.017, RAD = 0.03;
export const SX = 0.1125, SW = 0.0045, SLZ = TZ - 0.0082, SZ = 0.0288, SLOT_L = SX - SW;   // the slot
/** inward distance from the brass plate's outer edge (a rounded rectangle) */
export const inD = (x, z) => { const qx = Math.abs(x - TX) - (OX - RAD), qz = Math.abs(z - TZ) - (OZ - RAD), ox = Math.max(qx, 0), oz = Math.max(qz, 0); return -(Math.hypot(ox, oz) + Math.min(Math.max(qx, qz), 0) - RAD); };
export const RIM = (x, z) => 0.0014 * sm((0.0165 - Math.abs(x - SX)) / 0.0065) * sm((SZ + 0.0125 - Math.abs(z - SLZ)) / 0.0065);
export const H = (x, z) => { const d = inD(x, z); let y = d <= 0 ? 0 : FLG * sm(d / 0.0022 + 0.02); const l = (d - LIPD) / LIPW; if (Math.abs(l) < 1) y += LIPH * (1 - l * l) ** 1.5; const s = (d - LIPD - LIPW * 0.35) / SLOPE; if (s > 0) y -= (DEP + FLG) * sm(s); return y + (d > LIPD + SLOPE ? RIM(x, z) : 0); };
export const FLOOR = -DEP;
export const nrmH = (x, z, e = 0.0005) => { const a = H(x - e, z) - H(x + e, z), b = H(x, z - e) - H(x, z + e), l = Math.hypot(a, 2 * e, b); return [a / l, (2 * e) / l, b / l]; };
// ── the bill ──
export const BW = 0.156, BH = 0.0657, TH = 0.00035, NS = 74, FING = 0.0135;     // FING = the fingertips' place, from the back edge
export const Z_START = -0.155, Z_END = TZ;                                        // the bill's middle before and after
/** where the fingers push the bill to, t 0…1: a gentle start, an even push, a soft stop */
export const push = (t) => { t = clamp01(t); const a = 0.26, b = 0.40, v = 1 / (1 - a / 2 - b / 2); return t < a ? (v * t * t) / (2 * a) : t < 1 - b ? v * (t - a / 2) : 1 - (v * (1 - t) ** 2) / (2 * b); };
/** the strip's shape at every frame of a slide of n frames plus `tail`: Float32Array rows of NS+1 (z, y) pairs */
export const slide = (n, tail) => {
  const L = BH / NS, z = new Float64Array(NS + 1), y = new Float64Array(NS + 1), pz = new Float64Array(NS + 1), py = new Float64Array(NS + 1), vz = new Float64Array(NS + 1), vy = new Float64Array(NS + 1), out = [], fi = Math.round(FING / L), SUB = 40, dt = 1 / 30 / SUB, h = (q) => H(0, q) + TH;
  for (let i = 0; i <= NS; i++) { z[i] = Z_START - BH / 2 + i * L; y[i] = h(z[i]); }
  const dir = 1, snap = () => { const a = new Float32Array((NS + 1) * 2); for (let i = 0; i <= NS; i++) { a[i * 2] = z[i]; a[i * 2 + 1] = y[i]; } out.push(a); };
  snap(); const zf0 = z[fi], span = Z_END - Z_START; let rel = 0;
  // the fingers follow the brass by arc length, so the push is even on the slope as well
  const S = [0], Zs = [zf0]; { let a = zf0, s = 0; while (a < zf0 + span + 0.04) { const b = a + 0.0002; s += Math.hypot(b - a, h(b) - h(a)); a = b; S.push(s); Zs.push(a); } }
  const zAt = (s) => { let lo = 0, hi = S.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; } return Zs[lo] + ((Zs[hi] - Zs[lo]) * (s - S[lo])) / (S[hi] - S[lo] || 1); };
  let sEnd = 0; { const target = Z_END - BH / 2 + fi * L; let i = 0; while (Zs[i] < target) i++; sEnd = S[i]; }
  for (let f = 1; f <= n + tail; f++) {
    for (let k = 1; k <= SUB; k++) {
      const t = (f - 1 + k / SUB) / n, on = t < 1.06, zf = zAt(sEnd * push(t)), yf = h(zf);
      for (let i = 0; i <= NS; i++) { vy[i] -= 9.81 * dt; const damp = 1 - 3.2 * dt; vz[i] *= damp; vy[i] *= 1 - 7 * dt; pz[i] = z[i]; py[i] = y[i]; z[i] += vz[i] * dt; y[i] += vy[i] * dt; }
      for (let it = 0; it < 26; it++) {
        if (on) for (let q = -1; q <= 1; q++) { const a = Math.atan2(h(zf + 0.0005) - h(zf - 0.0005), 0.001); z[fi + q] = zf + q * L * Math.cos(a); y[fi + q] = Math.max(h(z[fi + q]), yf + q * L * Math.sin(a)); }
        // bending: each node pulled a little to the middle of its neighbours (over 1 and over 5: paper's stiffness is long-range)
        for (const [g, w] of [[1, 0.30], [5, 0.10]]) for (let i = g; i <= NS - g; i++) { const ez = ((z[i - g] + z[i + g]) / 2 - z[i]) * w, ey = ((y[i - g] + y[i + g]) / 2 - y[i]) * w; z[i] += ez; y[i] += ey; z[i - g] -= ez / 2; y[i - g] -= ey / 2; z[i + g] -= ez / 2; y[i + g] -= ey / 2; }
        for (let p = 0; p < 2; p++) for (let i = p; i < NS; i++) { const dz = z[i + 1] - z[i], dy = y[i + 1] - y[i], d = Math.hypot(dz, dy) || 1e-9, c = ((d - L) / d) * 0.5; z[i] += dz * c; y[i] += dy * c; z[i + 1] -= dz * c; y[i + 1] -= dy * c; }
        for (let i = 0; i <= NS; i++) { const g = h(z[i]) - y[i]; if (g > 0) { const e = 0.0004, sl = (h(z[i] + e) - h(z[i] - e)) / (2 * e), m = Math.hypot(1, sl), nz = -sl / m, ny = 1 / m, c = g * ny; z[i] += nz * c; y[i] += ny * c; /* friction */ const dz = z[i] - pz[i], dy = y[i] - py[i], tz = ny, ty = -nz, sT = dz * tz + dy * ty, mu = on ? 0.02 : 0.10, fr = Math.max(-mu * 3 * Math.abs(c), Math.min(mu * 3 * Math.abs(c), sT)); z[i] -= tz * fr; y[i] -= ty * fr; } }
      }
      for (let i = 0; i <= NS; i++) { const g = h(z[i]); if (y[i] < g) y[i] = g; vz[i] = (z[i] - pz[i]) / dt; vy[i] = (y[i] - py[i]) / dt; }
    }
    snap();
  }
  return out;
};
/** the strip at s (metres from the back edge): [z, y, slope angle] */
export const strip = (a, s) => { const q = Math.max(0, Math.min(NS - 1e-6, (s / BH) * NS)), i = Math.floor(q), t = q - i, z0 = a[i * 2], y0 = a[i * 2 + 1], z1 = a[i * 2 + 2], y1 = a[i * 2 + 3]; const o = [z0 + (z1 - z0) * t, y0 + (y1 - y0) * t, Math.atan2(y1 - y0, z1 - z0)]; return o; };
/** the paper's own unevenness: it is a used note (never below the brass) */
export const wave = (u, v) => 0.00022 * (1 + Math.sin(u * 71 + 0.8) * Math.cos(v * 88 + 0.4)) + 0.0021 * Math.max(0, (Math.abs(u) - 0.056) / 0.022) ** 2 * (0.75 + 0.25 * Math.sin(v * 60 + (u > 0 ? 1 : 0)));

// ── the tears: material coordinates (u along the bill, v across it; v + = the customer's side) ──
// a tear's line: its middle + three slow waves (the fine jaggedness is in the baked edge strip, scratchpad/e50_tear.py)
export const TEAR = [
  { ax: "u", at: -0.0415, w: [[0.0017, 74, 0.6], [0.0009, 171, 2.1], [0.00045, 402, 4.0]], len: BH },
  { ax: "u", at: 0.0410, w: [[0.0015, 81, 3.6], [0.0010, 158, 0.3], [0.00045, 377, 1.2]], len: BH },
  { ax: "v", at: 0.0158, w: [[0.0014, 66, 1.4], [0.0008, 149, 5.2], [0.00040, 390, 2.6]], len: BW },
];
export const cur = (k, q) => TEAR[k].at + TEAR[k].w.reduce((a, [A, w, p]) => a + A * Math.sin(q * w + p), 0);
/** tear run 0…1 → how far the tip has come: it holds, gives, holds again */
export const run = (t) => { t = clamp01(t); const b = t * t * (1.7 - 0.7 * t); return clamp01(b + 0.018 * Math.sin(b * 6.2832 * 5) * (1 - b) * Math.min(1, b * 8)); };
/** one flap, material point (u,v) → [x, z, lift] in the bill's own plane. tip = the tear's tip (material), ahead = unit vector the tear runs in, side = unit vector to the flap,
 *  phi = how far it has swung open, k = 0 while it hangs on … 1 when it is free and goes flat again */
export const flap = (u, v, tip, ahead, side, phi, k) => {
  const ru = u - tip[0], rv = v - tip[1], a = ru * ahead[0] + rv * ahead[1], b = ru * side[0] + rv * side[1], r = Math.hypot(a, b); if (r < 1e-7) return [u, v, 0];
  const th = Math.max(0, Math.atan2(b, a)), g = lerp(sm(th / 2.9), 1, k), t2 = th - phi * g + Math.min(0, Math.atan2(b, a)); const h0 = Math.sqrt((4 * Math.max(0, phi)) / Math.PI) * r * Math.sin(Math.min(Math.PI, th)) ** 2 * (1 - k);
  return [tip[0] + r * (Math.cos(t2) * ahead[0] + Math.sin(t2) * side[0]), tip[1] + r * (Math.cos(t2) * ahead[1] + Math.sin(t2) * side[1]), 0.0075 * Math.tanh(h0 / 0.0075)];
};

/** how far a hand must tip its wrist up (radians) so that nothing but its fingertips comes within `gap` of the brass. low = [x,y,z…] of its underside, tip at (px,py,pz), pointing along ry */
export const tilt = (low, px, py, pz, ry, gap = 0.0016, a0 = 0) => { const c = Math.cos(ry), s = Math.sin(ry); let a = a0; for (let it = 0; it < 3; it++) { let need = a0; const ca = Math.cos(a), sa = Math.sin(a); for (let i = 0; i < low.length; i += 3) { const x = low[i], y = low[i + 1], z = low[i + 2]; if (z > -0.011) continue; const zz = z * ca + y * sa, wx = px + x * c + zz * s, wz = pz - x * s + zz * c, h = H(wx, wz) + gap - py; const R = Math.hypot(y, z), t0 = Math.atan2(y, -z), q = Math.max(-0.99, Math.min(0.99, h / R)); need = Math.max(need, Math.asin(q) - t0); } a = need; } return a; };
