// @ts-nocheck
// ★ V45 v6 builder L — A WHITE TESLA MODEL 3 (Pearl White Multi-Coat), replacing the v5 red "Model S" (Timur: "the car is awful … it should be
//   white, and it should be really, really copied off of how a real Tesla car looks like").
//   Real size: 4.694 × 1.849 × 1.443 m, wheelbase 2.875 m, track 1.58 m, 18" Aero wheels on 235/45 R18 tyres (Ø 0.668 m).
//   THE BODY is one smooth loft: at every station x along the car a section (sill → flank → shoulder → hood/deck crown) between the under
//   line yb(x) and the top line yt(x), its half-width hw(x) rounding in plan at the nose (the low, smooth, grille-less Model 3 face) and
//   squared off at the tail; over each wheel the section's bottom rises to the arch circle, so the arches are real openings in side view.
//   Its paint map (drawn per surface point, from the same parametrisation) carries every panel gap (the frunk lid, both doors, the B-pillar
//   split, the trunk lid, the bumper seams), the thin swept headlamps (smoked lens, the LED signature lit), the lower intake slot, the
//   wrap-around tail lamps, the flush door handles, the side-repeater cameras.
//   THE GLASSHOUSE is a second loft in black glass (windscreen, the one-piece glass roof, side glass, the rear window) with the
//   body-colour C-pillar sails, the satin-black window surround, A- and B-pillar trim; body-colour mirrors on black bases; the chrome T.
//   WHEELS: a lathed tyre (bead, sidewall bulge, shoulder, tread), the silver-grey aero cover (ten vents, the T centre cap), the brake disc
//   and the black caliper behind it, dark arch liners. Local frame: the wheelbase centre on the ground at [0,0,0], nose +x, left side +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";
import { skyTex } from "./l46_tex";

export const M3 = { L: 4.694, W: 1.849, H: 1.443, WB: 2.875, R: 0.334, XF: 2.305, XR: -2.389, TRACK: 1.58 };
const XA = M3.WB / 2;
const ARCH_R = 0.392;
// ── Catmull-Rom through points (uniform in index) ───────────────────────────────────────────────────────────────────
const crs = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); };
const spl = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return (x) => {
  if (x <= xs[0]) return ys[0]; if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
  let i = 0; while (x > xs[i + 1]) i++;
  const t = (x - xs[i]) / (xs[i + 1] - xs[i]);
  return crs(ys[Math.max(0, i - 1)], ys[i], ys[i + 1], ys[Math.min(ys.length - 1, i + 2)], t);
}; };
const crPts = (P, u) => {   // P: [[z, y]…], u ∈ [0,1] over the whole polyline
  const n = P.length - 1, s = Math.min(n - 1e-9, Math.max(0, u * n)), i = Math.floor(s), t = s - i;
  const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)];
  return [crs(a[0], b[0], c[0], d[0], t), crs(a[1], b[1], c[1], d[1], t)];
};
// ── the lines (metres) ─────────────────────────────────────────────────────────────────────────────────────────────
// the top line: tail face → the little ducktail lip → the short deck → (under the glass) the waist → the cowl → the long low hood → nose
export const YT = spl([[-2.389, 0.80], [-2.375, 0.93], [-2.34, 0.99], [-2.26, 1.015], [-2.0, 1.012], [-1.6, 0.995], [-1.0, 0.975], [0.0, 0.952],
  [0.95, 0.912], [1.35, 0.862], [1.75, 0.792], [2.0, 0.742], [2.15, 0.705], [2.24, 0.665], [2.285, 0.605], [2.305, 0.52]]);
// the under line (the bumpers' lower edges, the sill)
const YB0 = spl([[-2.389, 0.46], [-2.37, 0.36], [-2.3, 0.30], [-2.1, 0.265], [-1.8, 0.2], [-1.0, 0.165], [1.0, 0.165], [1.75, 0.19], [2.05, 0.21],
  [2.22, 0.235], [2.29, 0.27], [2.305, 0.31]]);
const archTop = (x) => { for (const ax of [XA, -XA]) { const dx = x - ax; if (Math.abs(dx) < ARCH_R) return M3.R + Math.sqrt(ARCH_R * ARCH_R - dx * dx); } return -1; };
export const YB = (x) => Math.max(YB0(x), archTop(x));
// plan half-width: 0.9245 through the middle, the nose rounding off in plan, the tail nearly square
export const HW = (x) => {
  const W = 0.9245;
  if (x > 1.5) { const t = Math.min(1, (x - 1.5) / (M3.XF - 1.5)); return W * Math.pow(Math.max(0, 1 - Math.pow(t, 2.6)), 1 / 2.6); }
  if (x < -1.85) { const t = Math.min(1, (-1.85 - x) / (-1.85 - M3.XR)); return W * Math.pow(Math.max(0, 1 - Math.pow(t, 5.5)), 1 / 5.5); }
  return W * (1 - 0.01 * Math.exp(-Math.pow((x + 0.3) / 0.6, 2)));
};
// the fenders stand a little proud of the hood and the deck (the Model 3's front wheel "peaks" and its rear haunches)
const bump = (x) => 0.042 * Math.exp(-Math.pow((x - XA + 0.05) / 0.42, 2)) + 0.018 * Math.exp(-Math.pow((x + XA) / 0.5, 2));
const crown = (x) => (x > 1.15 ? -0.008 : x > 0.95 ? 0.012 : x < -1.95 ? 0.016 : 0.02);
/** the half section at station x (bodyHalf), t ∈ [0,1] from the bottom centre round the flank to the top centre → [z ≥ 0, y] */
export const bodyHalf = (x, t) => crPts(sectionPts(x), t);
const sectionPts = (x) => {
  const yb = YB(x), yt = YT(x), hw = HW(x), b = bump(x), cr = crown(x);
  const ys = Math.max(yb + 0.02, yt - 0.075 + b * 0.6);
  const P = [
    [0, yb], [0.82 * hw, yb], [0.955 * hw, yb + 0.03],
    [hw, yb + 0.45 * (ys - yb)], [0.988 * hw, ys - 0.02 * (ys - yb > 0.12 ? 1 : 0)],
    [0.94 * hw, yt - 0.012 + b], [0.80 * hw, yt + 0.006 + b * 0.75], [0.45 * hw, yt + cr * 0.85 + b * 0.1], [0, yt + cr],
  ];
  return P;
};
// the arch walls: at each opening's front and back edge, the section's outline below the arch's start, as a flat dark plate
const archWallGeo = () => {
  const gs = [];
  for (const ax of [XA, -XA]) for (const e of [-1, 1]) {
    const x = ax + e * ARCH_R, P = [];
    for (let k = 0; k <= 40; k++) { const [z, y] = bodyHalf(x, k / 40); if (y > M3.R + 0.03) break; P.push([z * 0.995, y]); }
    const top = M3.R + 0.03;
    const sh = new THREE.Shape(); sh.moveTo(0, top); P.forEach(([z, y]) => sh.lineTo(z, y)); P.slice().reverse().forEach(([z, y]) => sh.lineTo(-z, y)); sh.lineTo(0, top);
    const g = new THREE.ShapeGeometry(sh).rotateY(Math.PI / 2).translate(x, 0, 0);
    gs.push(g);
  }
  return gs;
};
const xSamples = () => {
  const xs = [];
  const N = 300;
  for (let i = 0; i <= N; i++) { const u = i / N; const s = 0.55 * u + 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * u)); xs.push(M3.XR + (M3.XF - M3.XR) * s); }
  // the arch openings' vertical edges: stations either side of each
  for (const ax of [XA, -XA]) for (const e of [-1, 1]) for (const d of [0, -0.0001, -0.002, 0.003]) xs.push(ax + e * (ARCH_R + d));
  for (const ax of [XA, -XA]) for (let k = -40; k <= 40; k++) xs.push(ax + (k / 40) * ARCH_R);
  for (let k = 0; k <= 160; k++) { xs.push(1.95 + ((M3.XF - 1.95) * k) / 160); xs.push(M3.XR + (0.3 * k) / 160); }
  return [...new Set(xs.map((v) => Math.round(v * 1e5) / 1e5))].sort((a, b) => a - b);
};
// the paint map's u runs faster near the nose and the tail (their faces are short in x but wide across), so the lamps, the intake and the
//   shut lines there get as many texels as the doors
const sU = (u) => u - (0.75 * Math.sin(2 * Math.PI * u)) / (2 * Math.PI);
const xOfU = (u) => M3.XR + (M3.XF - M3.XR) * sU(u);
const uOfX = (x) => { const s = (x - M3.XR) / (M3.XF - M3.XR); let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (sU(m) < s) a = m; else b = m; } return (a + b) / 2; };
const MS_ = 64;   // section points per half
const bodyGeo = () => {
  const xs = xSamples(), R = 2 * MS_ + 1;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i];
    const ux = uOfX(x);
    for (let j = 0; j < R; j++) {
      const left = j > MS_, t = left ? (2 * MS_ - j) / MS_ : j / MS_;
      const [z, y] = bodyHalf(x, t);
      pos.push(x, y, left ? z : -z);
      uv.push(ux, j / (2 * MS_));
    }
  }
  // the loft is split at the arch openings' edges (no skin across the step from the sill to the arch): dark walls close the step
  for (let i = 0; i < xs.length - 1; i++) {
    if ((archTop(xs[i]) < 0) !== (archTop(xs[i + 1]) < 0)) continue;
    for (let j = 0; j < R - 1; j++) { const a = i * R + j, b = a + R; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
// ── the glasshouse ─────────────────────────────────────────────────────────────────────────────────────────────────
export const XW0 = 0.985, XG1 = -1.985;   // the windscreen's foot, the rear window's foot (the trunk lid's front edge)
const YTOP = spl([[XG1, 1.0], [-1.8, 1.075], [-1.5, 1.2], [-1.15, 1.325], [-0.8, 1.41], [-0.45, 1.443], [-0.15, 1.432], [0.1, 1.385], [0.4, 1.255],
  [0.7, 1.1], [XW0, 0.925]]);
const beltY = (x) => YT(x) - 0.012;
const beltZ = (x) => 0.81 * HW(x);
/** the glass half section at x, s ∈ [0,1] from the belt (0) to the roof centre (1) → [z ≥ 0, y] */
export const glassHalf = (x, s) => {
  const yb = beltY(x), yt = Math.max(yb, YTOP(x)), hb = beltZ(x);
  const k = Math.min(1, Math.max(0, (yt - yb) / 0.42));
  const hr = hb + (0.6 - hb) * k;
  const P = [[hb, yb], [hb + (hr - hb) * 0.62, yb + (yt - yb) * 0.55], [hr, yt - 0.04 * k], [hr * 0.86, yt - 0.016 * k], [hr * 0.45, yt - 0.003], [0, yt]];
  return crPts(P, s);
};
const GS = 48;
const glassGeoOf = (xa, xb, sa, sb, nx, ns, off = 0, fn = glassHalf) => {
  // a patch of the glass (or body) surface: x ∈ [xa(s), xb(s)], s ∈ [sa, sb], both sides; `off` metres along the outward normal
  const pos = [], idx = [], uv = [];
  for (const side of [-1, 1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= ns; i++) {
      const s = sa + ((sb - sa) * i) / ns;
      for (let k = 0; k <= nx; k++) {
        const x0 = typeof xa === "function" ? xa(s) : xa, x1 = typeof xb === "function" ? xb(s) : xb;
        const x = x0 + ((x1 - x0) * k) / nx;
        const [z, y] = fn(x, s);
        let n = [0, 0, 0];
        if (off) {
          const e = 0.002, [z1, y1] = fn(x, Math.min(1, s + e)), [z0, y0] = fn(x, Math.max(0, s - e)), [zx1, yx1] = fn(x + e, s), [zx0, yx0] = fn(x - e, s);
          const ds = [0, y1 - y0, z1 - z0], dx = [2 * e, yx1 - yx0, zx1 - zx0];
          n = [ds[1] * dx[2] - ds[2] * dx[1], ds[2] * dx[0] - ds[0] * dx[2], ds[0] * dx[1] - ds[1] * dx[0]];
          const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
          if (n[2] * 1 + n[1] * 0.3 < 0) n = n.map((v) => -v);   // outward (computed on the +z half)
        }
        pos.push(x + n[0] * off, y + n[1] * off, side * (z + n[2] * off));
        uv.push(k / nx, i / ns);
      }
    }
    for (let i = 0; i < ns; i++) for (let k = 0; k < nx; k++) {
      const a = base + i * (nx + 1) + k, b = a + nx + 1;
      if (side > 0) idx.push(a, a + 1, b, a + 1, b + 1, b); else idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
const glassGeo = () => {
  const xs = []; const N = 160;
  for (let i = 0; i <= N; i++) xs.push(XG1 + ((XW0 - XG1) * i) / N);
  const R = 2 * GS + 1, pos = [], idx = [];
  for (const x of xs) for (let j = 0; j < R; j++) {
    const left = j > GS, s = left ? (2 * GS - j) / GS : j / GS;
    const [z, y] = glassHalf(x, s);
    pos.push(x, y, left ? z : -z);
  }
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < R - 1; j++) { const a = i * R + j, b = a + R; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
// the side window's opening on the glass: s from the belt to the roof rail; the roof rail at s ≈ 0.36
const S_RAIL = 0.34;
// the C-pillar sail (body colour): between the rear door glass's back edge and the rear window's side edge
const sailA = (s) => -1.30 + 0.62 * (s / S_RAIL) * (s / S_RAIL) * 0.55 + 0.12 * (s / S_RAIL);
const sailB = (s) => XG1 + 0.01 + 1.55 * (s / S_RAIL) * 0.62;

// ── the paint map: every feature drawn per surface point from the same parametrisation (u = along the car, v = round the section) ──
const PW = 3072, PH = 1024;
const forCells = (c, w, h, fn) => {
  const img = c.createImageData(w, h), d = img.data;
  const cols = [];
  for (let cx = 0; cx < w; cx++) { const x = xOfU((cx + 0.5) / w); cols.push([x, sectionPts(x)]); }
  for (let ry = 0; ry < h; ry++) {
    const v = 1 - (ry + 0.5) / h, left = v > 0.5, t = left ? (1 - v) * 2 : v * 2;
    for (let cx = 0; cx < w; cx++) {
      const x = cols[cx][0];
      const [z, y] = crPts(cols[cx][1], t);
      const col = fn(x, y, z, t, left ? 1 : -1);
      const o = (ry * w + cx) * 4;
      d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
    }
  }
  c.putImageData(img, 0, 0);
};
const segD = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy; let k = l2 ? ((px - ax) * vx + (py - ay) * vy) / l2 : 0; k = Math.max(0, Math.min(1, k)); return Math.hypot(px - ax - vx * k, py - ay - vy * k); };
const polyD = (px, py, P) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) m = Math.min(m, segD(px, py, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1])); return m; };
const arcPts = (cx, cy, r, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
// the panel-gap lines on the flank (x, y), both sides
const REAR_CUT_R = 0.47;
const FLANK_GAPS = [
  [[0.962, 0.915], [0.955, 0.7], [0.948, 0.45], [0.944, 0.27]],                                      // the front door's leading edge
  [[-0.30, 0.93], [-0.302, 0.6], [-0.304, 0.27]],                                                   // the B-pillar split
  [[-1.29, 0.95], [-1.289, 0.78], ...arcPts(-XA, M3.R, REAR_CUT_R, Math.asin((0.78 - M3.R) / REAR_CUT_R), -Math.asin((M3.R - 0.27) / REAR_CUT_R), 18)],   // rear door's back edge round the arch
  [[0.944, 0.27], [-0.98, 0.27]],                                                                   // the doors' bottom edges
  [[-2.05, 1.0], [-2.08, 0.9], [-2.2, 0.82]],                                                       // the rear quarter / bumper seam over the tail lamp
];
// the frunk lid's outline in plan (x, |z|) and the trunk lid's front edge
const HOOD = [[0.99, 0.745], [1.3, 0.735], [1.65, 0.70], [1.92, 0.625], [2.09, 0.52], [2.19, 0.36], [2.235, 0.18], [2.247, 0]];
const TRUNK = [[-1.99, 0], [-1.99, 0.62], [-2.02, 0.74], [-2.12, 0.80], [-2.26, 0.83]];
// the headlamp in front view (|z|, y): a thin swept shape, the inner end low by the frunk line, the outer end high on the fender
const lampS = (z) => (z - 0.43) / 0.44;
const lampC = (s) => 0.618 + 0.108 * Math.pow(Math.max(0, s), 0.9);
const lampH = (s) => 0.036 * Math.min(1, Math.max(0, s) / 0.14) * (1 - 0.42 * s);
const lampHi = (s) => lampC(s) + lampH(s);
const lampLo = (s) => lampC(s) - lampH(s) * 1.15;
const inLamp = (x, y, z) => {
  if (x < 1.83) return 0;
  const s = lampS(z); if (s < 0 || s > 1) return 0;
  const hi = lampHi(s), lo = lampLo(s);
  if (s > 0.94 && Math.hypot((s - 0.94) * 0.44, (y - (hi + lo) / 2) * 0.8) > (hi - lo) / 2) return 0;   // the rounded outer end
  if (y > hi || y < lo) return 0;
  if (y > hi - 0.009 && y < hi - 0.003 && s > 0.06 && s < 0.97) return 2;   // the LED signature strip along the top edge
  for (const sc of [0.36, 0.62]) { const zc = 0.43 + 0.44 * sc, yc = lampC(sc) - 0.004; const r = Math.hypot(z - zc, y - yc); if (r < 0.019) return r > 0.013 ? 3 : 4; }   // the two projector lenses
  return 1;
};
const paintDraw = (lit) => (c, w, h) => forCells(c, w, h, (x, y, z, t, side) => {
  const W = lit ? [0, 0, 0] : [236, 237, 234];
  const top = y > YT(x) - 0.05 && t > 0.72;
  // underside and the arch insides (never seen lit)
  if (t < 0.09) return lit ? W : [26, 27, 29];
  // headlamps
  const L = inLamp(x, y, z);
  if (L) { if (lit) return L === 2 ? [255, 246, 232] : [0, 0, 0]; return L === 2 ? [250, 250, 248] : L === 3 ? [120, 126, 134] : L === 4 ? [44, 50, 60] : [20, 23, 27]; }
  if (lit) return W;
  // the lower intake slot across the nose, the two corner air curtains
  if (x > 1.95 && y > 0.2 && y < 0.3 && t < 0.5) { const zr = 0.6 - 0.04 * (y - 0.2) / 0.1; if (z < zr) return y < 0.21 || y > 0.29 || z > zr - 0.01 ? [62, 64, 67] : [14, 15, 17]; }
  // tail lamps: wrap-round, on the quarters and on the trunk lid
  if (x < -2.1 && y > 0.79 && y < 0.93 && z > 0.36 && t < 0.92) {
    const e = y > 0.915 || y < 0.80;
    return e ? [80, 18, 22] : (y > 0.86 ? [128, 16, 22] : [92, 10, 16]);
  }
  // the rear diffuser panel
  if (x < -2.15 && y < 0.36 && t < 0.4) return [34, 35, 38];
  // flush door handles (black)
  if (z > 0.6 && t < 0.75 && y > 0.838 && y < 0.868 && ((x > -0.21 && x < -0.03) || (x > -1.13 && x < -0.97))) return y > 0.86 ? [90, 92, 96] : [28, 29, 31];
  // the side-repeater camera on the front fender
  if (z > 0.6 && t < 0.8 && Math.hypot(x - 1.22, y - 0.79) < 0.017) return [20, 21, 23];
  // gaps: 3.5 mm dark line with a soft shadow either side
  let d = 1e9;
  if (z > 0.55 && t < 0.86) for (const G of FLANK_GAPS) d = Math.min(d, polyD(x, y, G));
  if (top || (x > 2.0 && y > 0.6)) d = Math.min(d, polyD(x, z, HOOD));
  if (x < -1.9 && y > 0.85) d = Math.min(d, polyD(x, z, TRUNK));
  // antialiased: the dark core, a soft shadow edge, then the paint
  if (d < 0.006) { const k = Math.min(1, Math.max(0, (d - 0.0012) / 0.0045)); const core = [70, 72, 76]; return W.map((w, i) => Math.round(core[i] + (w - core[i]) * (k * k * (3 - 2 * k)))); }
  return W;
});
const noMip = (t) => { if (t.generateMipmaps) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } return t; };
export const teslaPaint = () => noMip(canvasTex("l46_m3paint", PW, PH, paintDraw(false)));
export const teslaLit = () => noMip(canvasTex("l46_m3lit", PW, PH, paintDraw(true)));
// the aero wheel cover: silver-grey, ten vents near the rim, the T centre cap
const aeroTex = () => canvasTex("l46_m3aero", 1024, 1024, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2;
  c.clearRect(0, 0, w, h);
  // rim lip (machined) and the cover's face (a soft radial dish)
  c.fillStyle = "#B9BEC5"; c.beginPath(); c.arc(cx, cy, R * 0.995, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#4C5056"; c.beginPath(); c.arc(cx, cy, R * 0.955, 0, Math.PI * 2); c.fill();
  const g = c.createRadialGradient(cx - R * 0.15, cy - R * 0.2, R * 0.1, cx, cy, R * 0.94);
  g.addColorStop(0, "#C9CDD2"); g.addColorStop(0.55, "#A9AEB5"); g.addColorStop(1, "#8D9299");
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 0.94, 0, Math.PI * 2); c.fill();
  // the ten vents (dark slots) between the outer ring and the face
  for (let k = 0; k < 10; k++) {
    const a0 = (k * 2 * Math.PI) / 10 + 0.08, a1 = a0 + 0.4;
    c.fillStyle = "#121315"; c.beginPath(); c.arc(cx, cy, R * 0.9, a0, a1); c.arc(cx, cy, R * 0.72, a1 - 0.05, a0 + 0.05, true); c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R * 0.72, a0 + 0.05, a1 - 0.05); c.stroke();
  }
  // the dark accent ring and the five shallow spokes' shading
  c.strokeStyle = "#5A5F66"; c.lineWidth = R * 0.02; c.beginPath(); c.arc(cx, cy, R * 0.66, 0, Math.PI * 2); c.stroke();
  for (let k = 0; k < 5; k++) { const a = (k * 2 * Math.PI) / 5; c.save(); c.translate(cx, cy); c.rotate(a);
    const gg = c.createLinearGradient(0, -R * 0.06, 0, R * 0.06); gg.addColorStop(0, "rgba(0,0,0,0)"); gg.addColorStop(0.5, "rgba(0,0,0,0.18)"); gg.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = gg; c.fillRect(R * 0.22, -R * 0.06, R * 0.44, R * 0.12); c.restore(); }
  // the centre cap and its T, five lug covers
  c.fillStyle = "#24262A"; c.beginPath(); c.arc(cx, cy, R * 0.17, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#9CA2AA"; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, R * 0.17, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#C9CED4";
  c.beginPath(); c.moveTo(cx - R * 0.09, cy - R * 0.06); c.quadraticCurveTo(cx, cy - R * 0.095, cx + R * 0.09, cy - R * 0.06); c.lineTo(cx + R * 0.085, cy - R * 0.045);
  c.quadraticCurveTo(cx + R * 0.03, cy - R * 0.06, cx + R * 0.012, cy - R * 0.058); c.lineTo(cx + R * 0.006, cy + R * 0.1); c.lineTo(cx - R * 0.006, cy + R * 0.1);
  c.lineTo(cx - R * 0.012, cy - R * 0.058); c.quadraticCurveTo(cx - R * 0.03, cy - R * 0.06, cx - R * 0.085, cy - R * 0.045); c.closePath(); c.fill();
  for (let k = 0; k < 5; k++) { const a = (k * 2 * Math.PI) / 5 + Math.PI / 5; c.fillStyle = "#6F757D"; c.beginPath(); c.arc(cx + Math.cos(a) * R * 0.28, cy + Math.sin(a) * R * 0.28, R * 0.035, 0, Math.PI * 2); c.fill(); }
});
// the tyre's sidewall: rubber with the moulded lettering band (just texture, no legible text) and the bead ring
const tyreTex = () => canvasTex("l46_m3tyre", 1024, 64, (c, w, h) => {
  c.fillStyle = "#26272A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { const v = 30 + rnd(i) * 20; c.fillStyle = `rgba(${v},${v},${v + 2},0.5)`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 3 + 2) * h, 2, 1); }
  // the tread blocks (on the crown band, the middle of v)
  c.fillStyle = "#131416";
  for (let k = 0; k < 140; k++) { const x = (k / 140) * w; c.fillRect(x, h * 0.42, 2.2, h * 0.16); }
  c.fillRect(0, h * 0.455, w, 1.4); c.fillRect(0, h * 0.545, w, 1.4);
});
// the T (Tesla's mark: the arched bar over the stem)
const tShape = (s) => {
  const p = new THREE.Shape();
  p.moveTo(-0.5 * s, 0.36 * s); p.quadraticCurveTo(0, 0.52 * s, 0.5 * s, 0.36 * s); p.lineTo(0.47 * s, 0.30 * s);
  p.quadraticCurveTo(0.2 * s, 0.38 * s, 0.07 * s, 0.37 * s); p.lineTo(0.035 * s, -0.5 * s); p.lineTo(-0.035 * s, -0.5 * s);
  p.lineTo(-0.07 * s, 0.37 * s); p.quadraticCurveTo(-0.2 * s, 0.38 * s, -0.47 * s, 0.30 * s); p.closePath();
  const top = new THREE.Shape();
  top.moveTo(-0.5 * s, 0.44 * s); top.quadraticCurveTo(0, 0.61 * s, 0.5 * s, 0.44 * s); top.lineTo(0.5 * s, 0.47 * s); top.quadraticCurveTo(0, 0.645 * s, -0.5 * s, 0.47 * s); top.closePath();
  return [p, top];
};

// the paint's reflections: the same dusk sky, over the lit asphalt and grass round the car (not the pad env's near-black ground, which the
//   clearcoat mirrored as black bands on every panel turning away from the camera)
const carEnvCache = new Map();
const useCarEnv = () => {
  const { gl } = useThree();
  return useMemo(() => {
    if (carEnvCache.get(gl)) return carEnvCache.get(gl);
    const sc = new THREE.Scene();
    sc.add(new THREE.Mesh(new THREE.SphereGeometry(100, 64, 32), new THREE.MeshBasicMaterial({ map: skyTex("pad"), side: THREE.BackSide, toneMapped: false })));
    const gr = new THREE.Mesh(new THREE.CircleGeometry(99, 64), new THREE.MeshBasicMaterial({ color: "#46505E" }));
    gr.rotation.x = -Math.PI / 2; gr.position.y = -2.5; sc.add(gr);
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(sc, 0.02).texture;
    pm.dispose(); carEnvCache.set(gl, tex);
    return tex;
  }, [gl]);
};
export const useTeslaMats = (env) => useMemo(() => {
  const e = env ? { envMap: env } : {};
  return {
    // Pearl White Multi-Coat: a white base under a deep clearcoat (the sky reads in it), a faint pearl sheen
    paint: new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", map: teslaPaint(), emissive: "#FFFFFF", emissiveMap: teslaLit(), emissiveIntensity: 1.8,
      roughness: 0.34, metalness: 0.0, clearcoat: 0.85, clearcoatRoughness: 0.04, sheen: 0.2, sheenColor: "#F4EEE6", sheenRoughness: 0.4, envMapIntensity: 0.9, ...e }),
    paintPlain: new THREE.MeshPhysicalMaterial({ color: "#ECEDEA", roughness: 0.34, metalness: 0, clearcoat: 0.85, clearcoatRoughness: 0.04, sheen: 0.2, sheenColor: "#F4EEE6", envMapIntensity: 0.9, ...e }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#050608", roughness: 0.03, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.5, ...e }),
    trim: new THREE.MeshStandardMaterial({ color: "#121316", roughness: 0.42, metalness: 0.2, envMapIntensity: 0.6, ...e }),
    chrome: new THREE.MeshStandardMaterial({ color: "#E8ECF1", roughness: 0.1, metalness: 1, envMapIntensity: 1.6, ...e }),
    tyre: new THREE.MeshStandardMaterial({ color: "#FFFFFF", map: tyreTex(), roughness: 0.78, metalness: 0, envMapIntensity: 0.4, side: THREE.DoubleSide, ...e }),
    aero: new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", map: aeroTex(), roughness: 0.3, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.1, envMapIntensity: 1.2, ...e }),
    rim: new THREE.MeshStandardMaterial({ color: "#A8AEB6", roughness: 0.25, metalness: 0.9, envMapIntensity: 1.2, ...e }),
    rotor: new THREE.MeshStandardMaterial({ color: "#7D8187", roughness: 0.45, metalness: 0.85, ...e }),
    caliper: new THREE.MeshStandardMaterial({ color: "#1A1B1E", roughness: 0.5, metalness: 0.3, ...e }),
    liner: new THREE.MeshStandardMaterial({ color: "#0B0C0D", roughness: 0.95, metalness: 0, side: THREE.DoubleSide }),
    floor: new THREE.MeshStandardMaterial({ color: "#121315", roughness: 0.9, metalness: 0.1 }),
    mirrorGlass: new THREE.MeshStandardMaterial({ color: "#1C2430", roughness: 0.04, metalness: 1, ...e }),
  };
}, [env]);

const Wheel = ({ x, side, steer = 0, M, G }) => (
  <group position={[x, M3.R, side * (M3.TRACK / 2)]} rotation={[0, steer, 0]}>
    <group rotation={[0, side > 0 ? 0 : Math.PI, 0]}>
      <mesh geometry={G.tyre} material={M.tyre} />
      <mesh geometry={G.rimLip} material={M.rim} />
      <mesh geometry={G.cover} material={M.aero} position={[0, 0, 0.085]} />
      <mesh geometry={G.barrel} material={M.caliper} />
      <mesh geometry={G.rotor} material={M.rotor} position={[0, 0, 0.0]} />
      <mesh geometry={G.caliperG} material={M.caliper} position={[0, 0, 0.02]} rotation={[0, 0, x > 0 ? 2.4 : 0.8]} />
    </group>
  </group>
);

export const Tesla3 = ({ dbg = 0 }) => {
  const env = useCarEnv();
  const M0 = useTeslaMats(env);
  const M = dbg === 1 ? { ...M0, paint: new THREE.MeshPhysicalMaterial({ color: "#EEEEEE", roughness: 0.34, clearcoat: 0.85, clearcoatRoughness: 0.04, sheen: 0.2, envMap: env, envMapIntensity: 0.9 }) }
    : dbg === 2 ? { ...M0, paint: new THREE.MeshStandardMaterial({ map: teslaPaint(), roughness: 0.4, envMap: env }) } : M0;
  const G = useMemo(() => {
    // the tyre: 235/45 R18 lathed about the axle (z): bead, the sidewall bulge, rounded shoulders, a flat crown
    const W2 = 0.1175, R = M3.R, Ri = 0.2286;
    const prof = [[Ri + 0.004, -W2 + 0.012], [Ri + 0.02, -W2 - 0.002], [Ri + 0.06, -W2 - 0.008], [R - 0.045, -W2 - 0.01], [R - 0.016, -W2 + 0.002], [R - 0.003, -W2 + 0.022],
      [R, -W2 + 0.04], [R, W2 - 0.04], [R - 0.003, W2 - 0.022], [R - 0.016, W2 - 0.002], [R - 0.045, W2 + 0.01], [Ri + 0.06, W2 + 0.008], [Ri + 0.02, W2 + 0.002], [Ri + 0.004, W2 - 0.012]];
    const tyre = new THREE.LatheGeometry(prof.map(([r, z]) => new THREE.Vector2(r, z)), 96).rotateX(Math.PI / 2);
    // the lathe's u runs round the wheel, v across the profile: the tread band is the texture's middle rows
    const rimLip = new THREE.TorusGeometry(Ri + 0.004, 0.009, 12, 96).translate(0, 0, 0.088);
    const cover = new THREE.CircleGeometry(Ri - 0.002, 96);
    { const p = cover.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)) / Ri; p.setZ(i, 0.012 * (1 - r * r)); } cover.computeVertexNormals(); }
    const barrel = new THREE.CylinderGeometry(Ri, Ri, 0.18, 64, 1, true).rotateX(Math.PI / 2);
    const rotor = new THREE.CylinderGeometry(0.17, 0.17, 0.026, 48).rotateX(Math.PI / 2);
    const caliperG = new THREE.BoxGeometry(0.06, 0.15, 0.07).translate(0.14, 0, 0);
    const body = bodyGeo(), glass = glassGeo();
    // the body-colour C-pillar sails, offset 3 mm out from the glass
    const sail = glassGeoOf(sailB, sailA, 0.0, S_RAIL * 0.98, 24, 16, 0.003);
    // satin-black trim: the belt line, the roof rail over the side glass, the A-pillar foot to the roof, the B-pillar
    const belt = glassGeoOf(XG1 + 0.02, XW0 - 0.02, 0.0, 0.022, 120, 2, 0.002);
    const rail = glassGeoOf((s) => -1.0, 0.42, S_RAIL - 0.02, S_RAIL + 0.012, 80, 2, 0.002);
    const bpil = glassGeoOf(-0.355, -0.255, 0.0, S_RAIL, 4, 12, 0.0025);
    const apil = glassGeoOf((s) => 0.92 - (s / S_RAIL) * 0.62, (s) => 0.975 - (s / S_RAIL) * 0.6, 0.0, S_RAIL + 0.01, 4, 16, 0.0025);
    const header = glassGeoOf(0.12, 0.22, S_RAIL, 1.0, 4, 16, 0.002);
    const [tp, tt] = tShape(0.095);
    const badge = new THREE.ExtrudeGeometry([tp, tt], { depth: 0.005, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 16 });
    const liner = new THREE.CylinderGeometry(ARCH_R - 0.01, ARCH_R - 0.01, 0.36, 48, 1, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2);
    const mirCap = new THREE.SphereGeometry(1, 32, 20);
    const walls = archWallGeo();
    return { tyre, rimLip, cover, barrel, rotor, caliperG, body, glass, sail, belt, rail, bpil, apil, header, badge, liner, mirCap, walls };
  }, []);
  // the T on the nose's centre line, just under the frunk lid's edge (y ≈ 0.585), turned to the surface
  const badge = useMemo(() => {
    let best = null;
    for (let x = 2.2; x <= M3.XF; x += 0.0004) { const [, y] = bodyHalf(x, 1); if (!best || Math.abs(y - 0.585) < Math.abs(best[1] - 0.585)) best = [x, y]; }
    const [, ya] = bodyHalf(best[0] - 0.004, 1), [, yb] = bodyHalf(best[0] + 0.004, 1);
    const tilt = Math.atan2(0.008, ya - yb);   // the face's lean back from vertical
    return { p: best, tilt };
  }, []);
  const mx = 0.80, mzy = bodyHalf(mx, 0.62), mBelt = [beltZ(mx), beltY(mx)];
  return (
    <group>
      <mesh geometry={G.body} material={M.paint} />
      {dbg === 2 && <mesh position={[0, 2.6, 0]} rotation={[0, 1.0, 0]}><planeGeometry args={[4, 2]} /><meshBasicMaterial map={teslaPaint()} toneMapped={false} /></mesh>}
      <mesh geometry={G.glass} material={M.glass} />
      {G.walls.map((g, i) => <mesh key={"w" + i} geometry={g} material={M.liner} />)}
      <mesh geometry={G.sail} material={M.paintPlain} />
      {[G.belt, G.rail, G.bpil, G.apil, G.header].map((g, i) => <mesh key={i} geometry={g} material={M.trim} />)}
      {/* the floor pan */}
      <mesh material={M.floor} position={[0, 0.2, 0]}><boxGeometry args={[3.6, 0.08, 1.5]} /></mesh>
      {/* the T on the nose, 3 mm proud of the paint */}
      <group position={[badge.p[0] + 0.003, badge.p[1], 0]} rotation={[0, Math.PI / 2, 0]}>
        <group rotation={[-badge.tilt, 0, 0]}><mesh geometry={G.badge} material={M.chrome} /></group>
      </group>
      {/* the mirrors: body-colour caps on black bases at the front corner of the door glass */}
      {[1, -1].map((s) => (
        <group key={s} position={[mx, mBelt[1] + 0.02, s * mBelt[0]]}>
          <mesh material={M.trim} position={[0.0, 0.025, s * 0.05]}><boxGeometry args={[0.13, 0.05, 0.11]} /></mesh>
          <mesh geometry={G.mirCap} material={M.paintPlain} scale={[0.062, 0.05, 0.1]} position={[0.0, 0.08, s * 0.14]} rotation={[0, 0, -0.1]} />
          <mesh geometry={G.mirCap} material={M.mirrorGlass} scale={[0.01, 0.042, 0.088]} position={[-0.055, 0.08, s * 0.14]} />
          <mesh material={M.trim} position={[-0.049, 0.08, s * 0.14]} scale={[0.009, 0.046, 0.095]}><sphereGeometry args={[1, 24, 16]} /></mesh>
        </group>
      ))}
      {/* the wheels (a parked car: the fronts turned a touch toward the kerb) and the arch liners */}
      {[1, -1].map((s) => (
        <React.Fragment key={s}>
          <Wheel x={XA} side={s} steer={0.06} M={M} G={G} />
          <Wheel x={-XA} side={s} M={M} G={G} />
          <mesh geometry={G.liner} material={M.liner} position={[XA, M3.R, s * 0.74]} />
          <mesh geometry={G.liner} material={M.liner} position={[-XA, M3.R, s * 0.74]} />
        </React.Fragment>
      ))}
    </group>
  );
};
