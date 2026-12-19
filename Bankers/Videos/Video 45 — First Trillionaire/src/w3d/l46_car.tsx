// @ts-nocheck
// ★ V45 v5 builder L — A RED TESLA MODEL S (2021+ "Palladium"), rebuilt from cross-sections (REBUILD48 L: "make it a lot more detailed,
//   a lot more realistic and more closer to the real Tesla car").
//   Real size: 4.970 × 1.964 × 1.431 m, wheelbase 2.960 m, 19" Tempest aero wheels on 245/45 R19 tyres (Ø 0.703 m).
//   The BODY is ONE smooth loft: at every station x along the car a superellipse section (exponent 3, tumblehome above the waist, tuck
//   under below it) between the sill line yb(x) and the shoulder/hood/deck line yt(x), its half-width hw(x) rounding in plan at the nose
//   and the tail; the wheel arches are cut by lifting the section's lower points to the arch circle. UV: u = along the car, v = round the
//   section, so the paint texture (l46CarPaint) carries the door shut lines, the hood and tailgate shut lines, the slim swept headlamps
//   with their LED signature, the lower intake, the flush handles, the tail-light bar — drawn in the car's own surface coordinates.
//   The GLASSHOUSE (windscreen, the long glass roof, side glass, the fastback) is a second loft in black glass with the chrome window
//   surround; mirrors on the doors; the chrome "T" on the nose; wheels = tyre (lathe) + aero face (alpha-cut spokes) + brake disc + red
//   caliper; dark arch liners. Local frame: the wheelbase centre on the ground at [0,0,0], the nose toward +x, the left side toward +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";

export const MS = { L: 4.97, W: 1.964, H: 1.431, WB: 2.96, R: 0.3515, XF: 2.43, XR: -2.54, TRACK: 1.68 };
const XA = MS.WB / 2;              // axle x (±)
const N_SEC = 3;                    // section exponent
// ── the lines (metres) ───────────────────────────────────────────────────────────────────────────────────────────────
const spl = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return (x) => {
  if (x <= xs[0]) return ys[0]; if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
  let i = 0; while (x > xs[i + 1]) i++;
  // Catmull-Rom through the points (uniform in index)
  const p0 = ys[Math.max(0, i - 1)], p1 = ys[i], p2 = ys[i + 1], p3 = ys[Math.min(ys.length - 1, i + 2)];
  const t = (x - xs[i]) / (xs[i + 1] - xs[i]), t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}; };
// the top line: rear face → ducktail → deck → (under the glass) waist → cowl → hood → the nose's round-over → the face
const YT = spl([[-2.54, 0.80], [-2.50, 0.90], [-2.40, 0.975], [-2.2, 0.99], [-1.6, 0.975], [-0.6, 0.955], [0.4, 0.935], [0.95, 0.905],
  [1.5, 0.84], [1.95, 0.785], [2.2, 0.755], [2.32, 0.735], [2.38, 0.705], [2.41, 0.62], [2.43, 0.50]]);
// the sill / under line
const YB = spl([[-2.54, 0.40], [-2.45, 0.31], [-2.2, 0.25], [-1.85, 0.2], [-1.0, 0.165], [1.0, 0.165], [1.85, 0.2], [2.1, 0.235], [2.34, 0.27], [2.43, 0.31]]);
// plan half-width: full 0.982 through the middle, rounding off at the nose (superellipse in plan) and the tail
const HW = (x) => {
  const W = 0.982;
  if (x > 1.72) { const t = Math.min(1, (x - 1.72) / (MS.XF - 1.72)); return W * Math.pow(Math.max(0, 1 - Math.pow(t, 4.2)), 1 / 4.2) * (1 - 0.05 * t); }
  if (x < -2.05) { const t = Math.min(1, (-2.05 - x) / (-2.05 - MS.XR)); return W * Math.pow(Math.max(0, 1 - Math.pow(t, 4)), 1 / 4) * (1 - 0.05 * t); }
  // the hips over the rear wheels are a touch fuller than the doors
  return W * (1 - 0.012 * Math.exp(-Math.pow((x + 0.2) / 0.7, 2)));
};
const ARCH_R = 0.405;
const arch = (x) => {
  for (const xc of [XA, -XA]) { const d = x - xc; if (Math.abs(d) < ARCH_R) return MS.R + Math.sqrt(ARCH_R * ARCH_R - d * d); }
  return -1;
};
// a point of the body: x, θ ∈ [0, 2π) (0 = top centre, π/2 = the left (+z) side's waist, π = the bottom centre)
export const bodyP = (x, th) => {
  const yt = YT(x), yb = YB(x), hw = HW(x);
  const yc = yb + (yt - yb) * 0.46, hhU = yt - yc, hhL = yc - yb;
  const s = Math.sin(th), c = Math.cos(th);
  // the upper half is squarer (exponent 5: a crisp shoulder under the glass), the lower half rounder (3.2)
  const nU = 5, nL = 3.2, up = c >= 0, n = up ? nU : nL;
  let z = hw * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
  const cy = Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
  let y = up ? yc + hhU * cy : yc + hhL * cy;
  // tumblehome above the waist, the tuck under below it
  if (up) z *= 1 - 0.06 * cy * cy;
  else z *= 1 - 0.08 * cy * cy;
  // the character line along the doors: a 7 mm ridge at y ≈ 0.70 from the front arch to the tail-light
  if (x > -2.3 && x < 1.9 && up) { const r = (y - 0.70) / 0.028; z += Math.sign(z) * 0.007 * Math.exp(-r * r) * Math.min(1, (1.9 - x) / 0.3, (x + 2.3) / 0.3); }
  // the wheel arches: the lower part of the side lifts to the arch circle (|z| near the side only, so the underfloor stays)
  const a = arch(x);
  if (a > 0 && y < a) y = a;
  return [x, y, z];
};
const NX = 360, NT = 256;
const xAt = (i) => {          // denser stations near the nose, the tail and the arches
  const t = i / NX;
  return MS.XR + (MS.XF - MS.XR) * (0.5 - 0.5 * Math.cos(Math.PI * t)) * 0.35 + (MS.XF - MS.XR) * t * 0.65;
};
let _body = null;
const bodyGeo = () => {
  if (_body) return _body;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= NX; i++) {
    const x = xAt(i);
    for (let j = 0; j <= NT; j++) {
      const th = (j / NT) * Math.PI * 2;
      const p = bodyP(x, th);
      pos.push(...p); uv.push((x - MS.XR) / (MS.XF - MS.XR), j / NT);
    }
  }
  const row = NT + 1;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NT; j++) {
    const a = i * row + j, b = a + row, c = b + 1, d = a + 1;
    idx.push(a, d, b, b, d, c);
  }
  // end caps (the tip and the tail close to a vertical line; cap them with a fan to their centre so no slit is left)
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // the seam at θ = 0/2π: average the normals of the duplicated column
  const n = g.attributes.normal;
  for (let i = 0; i <= NX; i++) {
    const a = i * row, b = i * row + NT;
    const v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize();
    n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z);
  }
  return (_body = g);
};
// ── the glasshouse ──────────────────────────────────────────────────────────────────────────────────────────────────────
const GX0 = 0.93, GX1 = -2.33;     // windscreen base … the fastback's end at the ducktail
const ROOF = spl([[-2.33, 0.99], [-1.95, 1.075], [-1.45, 1.19], [-0.95, 1.28], [-0.45, 1.33], [0.0, 1.335], [0.32, 1.295], [0.6, 1.17], [0.82, 1.03], [0.93, 0.92]]);
const BELT = (x) => YT(x) - 0.03;
// the body's half-width at height y on station x (the upper half: search θ ∈ [0, π/2])
const zAt = (x, y) => { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 28; i++) { const m = (lo + hi) / 2; if (bodyP(x, m)[1] > y) lo = m; else hi = m; } return Math.abs(bodyP(x, (lo + hi) / 2)[2]); };
const wCache = new Map();
const beltW = (x) => { const k = Math.round(x * 2000); if (!wCache.has(k)) wCache.set(k, zAt(x, BELT(x))); return wCache.get(k); };
export const glassP = (x, s) => {   // s ∈ [−1, 1]: −1 right waist, 0 roof centre, +1 left waist
  const yb = BELT(x), H = Math.max(0.002, ROOF(x) - yb);
  const th = s * Math.PI / 2;
  const sn = Math.sin(th), cs = Math.cos(th);
  const ww = beltW(x) * 0.985;
  const k = Math.pow(Math.abs(cs), 2 / 4.6);   // a flat roof with a tight radius into the side glass
  const y = yb + H * k;
  // the side glass leans in (≈ 24°), the roof crowns
  const lean = Math.min(1, (y - yb) / 0.42);
  const z = Math.sign(sn) * Math.pow(Math.abs(sn), 2 / 3.2) * ww * (1 - 0.26 * lean * lean);
  return [x, y, z];
};
let _glass = null;
const glassGeo = () => {
  if (_glass) return _glass;
  const NXg = 200, NS = 72, pos = [], idx = [];
  for (let i = 0; i <= NXg; i++) { const x = GX1 + ((GX0 - GX1) * i) / NXg; for (let j = 0; j <= NS; j++) pos.push(...glassP(x, -1 + (2 * j) / NS)); }
  const row = NS + 1;
  for (let i = 0; i < NXg; i++) for (let j = 0; j < NS; j++) { const a = i * row + j, b = a + row; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return (_glass = g);
};
// the chrome window surround (the DLO): along the waist from the A-pillar foot to the quarter glass's tail, up and over just under the roof
const dloCurve = (side) => {
  const pts = [];
  const sTop = 0.62;
  for (let x = 0.80; x >= -1.92; x -= 0.04) pts.push(glassP(x, side * 0.985));   // the waist strip
  for (let k = 0; k <= 12; k++) { const t = k / 12; const x = -1.92 + 0.1 * t; pts.push(glassP(x, side * (0.985 - (0.985 - sTop) * t))); }
  for (let x = -1.82; x <= 0.62; x += 0.04) pts.push(glassP(x, side * sTop));
  for (let k = 0; k <= 10; k++) { const t = k / 10; const x = 0.62 + 0.18 * t; pts.push(glassP(x, side * (sTop + (0.985 - sTop) * t))); }
  return new THREE.CatmullRomCurve3(pts.map((p) => { const v = new THREE.Vector3(...p); v.z += Math.sign(v.z) * 0.006; return v; }), true);
};
// ── the paint texture (in the body's own u/v): shut lines, lamps, intake, handles, tail-light bar ──────────────────────────
const TW = 4096, TH = 1024;
const ux = (x) => ((x - MS.XR) / (MS.XF - MS.XR)) * TW;
const vy = (th) => (th / (Math.PI * 2)) * TH;           // θ in radians → pixels
const D = Math.PI / 180;
// draw on both sides: θ and 2π − θ
const both = (c, fn) => { fn((th) => vy(th)); fn((th) => vy(Math.PI * 2 - th)); };
const paintDraw = (lit) => (c, w, h) => {
  c.fillStyle = lit ? "#000000" : "#FFFFFF"; c.fillRect(0, 0, w, h);
  const line = (pts, wpx, col) => { c.strokeStyle = col; c.lineWidth = wpx; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
  if (!lit) {
    // the underside (θ 150°–210°) is the black floor pan
    c.fillStyle = "#2A2B2F"; c.fillRect(0, vy(166 * D), w, vy(28 * D));
    // FRONT-FACE features, defined in 3-D (the face is where the loft's parameters crowd): sample the nose finely, paint each texel
    // whose surface point lies in the feature — the lower intake (a wide black opening with its mesh), the two air-curtain slots
    const feat = (x, th) => {
      const P = bodyP(x, th), a = bodyP(x + 0.002, th), b = bodyP(x, th + 0.004);
      const du = [a[0] - P[0], a[1] - P[1], a[2] - P[2]], dv = [b[0] - P[0], b[1] - P[1], b[2] - P[2]];
      let n = [du[1] * dv[2] - du[2] * dv[1], du[2] * dv[0] - du[0] * dv[2], du[0] * dv[1] - du[1] * dv[0]];
      const L = Math.hypot(...n) || 1; n = n.map((v) => v / L);
      if (n[0] * (P[0] - 0) + n[1] * (P[1] - 0.55) + n[2] * P[2] < 0) n = n.map((v) => -v);
      const y = P[1], az = Math.abs(P[2]);
      if (n[0] < 0.3) return 0;
      if (az < 0.6 && y > 0.235 && y < 0.395 - 0.06 * Math.pow(az / 0.6, 4)) return (Math.round(y * 160) % 2 === 0 || Math.round(az * 160) % 3 === 0) ? 2 : 1;
      if (az > 0.665 && az < 0.745 && y > 0.27 && y < 0.47 - 0.25 * (az - 0.665)) return 1;
      return 0;
    };
    const NXs = 900, NTs = 700;
    for (let i = 0; i < NXs; i++) {
      const x = 1.95 + ((MS.XF - 1.95) * i) / NXs, x1 = 1.95 + ((MS.XF - 1.95) * (i + 1)) / NXs;
      for (let j = 0; j < NTs; j++) {
        const th = (Math.PI * j) / NTs;
        const k = feat(x, th);
        if (!k) continue;
        c.fillStyle = k === 2 ? "#2A2D31" : "#0C0D0F";
        const px = ux(x), pw = Math.max(1, ux(x1) - ux(x) + 0.6), ph = vy(Math.PI / NTs) + 0.6;
        c.fillRect(px, vy(th), pw, ph); c.fillRect(px, vy(Math.PI * 2 - th) - ph, pw, ph);
      }
    }
  }
  both(c, (V) => {
    const dark = "#18191C", seam = lit ? "#000" : "rgba(28,10,12,0.92)";
    if (!lit) {
      // door shut lines: front door (A-pillar foot → sill), B-pillar, the rear door's rear edge (curving over the wheel arch)
      line([[ux(0.93), V(64 * D)], [ux(0.95), V(80 * D)], [ux(0.98), V(100 * D)], [ux(1.0), V(126 * D)]], 5.5, seam);
      line([[ux(-0.22), V(62 * D)], [ux(-0.22), V(126 * D)]], 5.5, seam);
      line([[ux(-1.30), V(60 * D)], [ux(-1.24), V(84 * D)], [ux(-1.07), V(104 * D)], [ux(-1.0), V(126 * D)]], 5.5, seam);
      // the hood shut line (wrapping the nose's shoulders) and the tailgate's
      line([[ux(0.98), V(2 * D)], [ux(1.0), V(28 * D)], [ux(1.3), V(50 * D)], [ux(1.95), V(60 * D)], [ux(2.32), V(62 * D)]], 5.0, seam);
      line([[ux(-2.33), V(2 * D)], [ux(-2.33), V(40 * D)], [ux(-2.36), V(58 * D)], [ux(-2.50), V(66 * D)]], 5.0, seam);
      // the flush door handles (satin chrome, a shadow line under each)
      for (const x of [0.36, -0.86]) {
        c.fillStyle = "rgba(20,8,10,0.9)"; c.fillRect(ux(x - 0.155), V(55.5 * D) - 2, ux(x + 0.155) - ux(x - 0.155), 15);
        c.fillStyle = "#D9DEE5"; c.fillRect(ux(x - 0.145), V(55.5 * D), ux(x + 0.145) - ux(x - 0.145), 10);
      }
      // the charge-port door outline at the left tail-light (left side only draws the same — harmless on the right)
      // the side rocker's black lower strip
      c.fillStyle = "rgba(24,24,28,0.85)"; c.fillRect(ux(-1.05), V(132 * D) - 4, ux(1.05) - ux(-1.05), 8);
    }
    // the headlamp: a slim swept housing on the nose's shoulder — a satin bezel, the dark smoked lens, two projector cups, and the
    //   LED daytime strip set INSIDE the lens along its upper edge
    const lampO = [[ux(1.97), V(47 * D)], [ux(2.16), V(44.5 * D)], [ux(2.31), V(51 * D)], [ux(2.385), V(63 * D)], [ux(2.41), V(79 * D)], [ux(2.405), V(93 * D)],
      [ux(2.355), V(90 * D)], [ux(2.25), V(75 * D)], [ux(2.09), V(63 * D)], [ux(1.97), V(57 * D)]];
    const lampI = [[ux(1.985), V(48.6 * D)], [ux(2.16), V(46.3 * D)], [ux(2.30), V(52.6 * D)], [ux(2.372), V(64 * D)], [ux(2.398), V(79 * D)], [ux(2.393), V(90 * D)],
      [ux(2.355), V(87.5 * D)], [ux(2.255), V(73.5 * D)], [ux(2.095), V(61.5 * D)], [ux(1.985), V(55.6 * D)]];
    if (!lit) {
      poly(lampO, "#5E646C");
      poly(lampI, "#06080B");
      for (const [x, t] of [[2.27, 66], [2.35, 76]]) {
        c.fillStyle = "#2A2F36"; c.beginPath(); c.ellipse(ux(x), V(t * D), 34, 16, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#8B939E"; c.beginPath(); c.ellipse(ux(x), V(t * D), 20, 9, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#E6ECF3"; c.beginPath(); c.ellipse(ux(x), V(t * D), 8, 4, 0, 0, Math.PI * 2); c.fill();
      }
    } else poly(lampI, "#020304");
    // the LED strip: inside the lens, 2–3 mm, a little in from the upper edge, hooking down at the outer end
    line([[ux(2.01), V(51 * D)], [ux(2.16), V(49 * D)], [ux(2.285), V(54.5 * D)], [ux(2.36), V(65 * D)], [ux(2.385), V(78 * D)]], 7, lit ? "#DDEBFF" : "#F4F8FF");
    // the tail-light: a slim red bar wrapping the rear corner
    const tl = [[ux(-2.36), V(44 * D)], [ux(-2.36), V(60 * D)], [ux(-2.47), V(72 * D)], [ux(-2.53), V(82 * D)], [ux(-2.53), V(74 * D)], [ux(-2.45), V(62 * D)], [ux(-2.39), V(44 * D)]];
    poly(tl, lit ? "#8A0A0A" : "#5A0507");
    line([[ux(-2.375), V(46 * D)], [ux(-2.375), V(58 * D)], [ux(-2.47), V(69 * D)], [ux(-2.52), V(78 * D)]], 3, lit ? "#FF2A1E" : "#C0141A");
  });
};
export const paintTex = () => canvasTex("l46_carpaint", TW, TH, paintDraw(false));
export const paintLit = () => canvasTex("l46_carlit", TW, TH, paintDraw(true));
// ── the wheel face: 19" Tempest — a dark aero face with ten silver twin spokes, the window between them cut out (alpha) ─────────
const wheelTex = () => canvasTex("l46_wheel", 1024, 1024, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2;
  c.clearRect(0, 0, w, h);
  // the rim lip (silver) and the dark face
  c.fillStyle = "#C3C8CF"; c.beginPath(); c.arc(cx, cy, R * 0.99, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#2A2D32"; c.beginPath(); c.arc(cx, cy, R * 0.93, 0, Math.PI * 2); c.fill();
  // cut windows between the five spoke pairs
  c.globalCompositeOperation = "destination-out";
  for (let k = 0; k < 5; k++) {
    const a0 = (k * 2 * Math.PI) / 5 + 0.18, a1 = a0 + 0.62;
    c.beginPath(); c.arc(cx, cy, R * 0.86, a0, a1); c.arc(cx, cy, R * 0.42, a1 - 0.06, a0 + 0.06, true); c.closePath(); c.fill();
  }
  c.globalCompositeOperation = "source-over";
  // the silver twin spokes (machined faces)
  for (let k = 0; k < 5; k++) {
    const a = (k * 2 * Math.PI) / 5 + 0.18 - 0.31 + 0.0;
    for (const o of [-0.075, 0.075]) {
      const t = a + o;
      c.save(); c.translate(cx, cy); c.rotate(t);
      const g = c.createLinearGradient(0, 0, R, 0); g.addColorStop(0, "#9EA5AE"); g.addColorStop(1, "#DDE2E8");
      c.fillStyle = g; c.beginPath(); c.moveTo(R * 0.30, -R * 0.03); c.lineTo(R * 0.92, -R * 0.045); c.lineTo(R * 0.92, R * 0.045); c.lineTo(R * 0.30, R * 0.03); c.closePath(); c.fill();
      c.restore();
    }
  }
  // the centre cap with the T
  c.fillStyle = "#1C1E22"; c.beginPath(); c.arc(cx, cy, R * 0.2, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#B8BEC6"; c.beginPath(); c.arc(cx, cy, R * 0.2, 0, Math.PI * 2); c.lineWidth = 6; c.strokeStyle = "#8D949C"; c.stroke();
  c.fillStyle = "#D7DCE2"; c.font = `700 ${Math.round(R * 0.22)}px sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("T", cx, cy + 2);
  // five lug nuts
  for (let k = 0; k < 5; k++) { const a = (k * 2 * Math.PI) / 5; c.fillStyle = "#7E858E"; c.beginPath(); c.arc(cx + Math.cos(a) * R * 0.29, cy + Math.sin(a) * R * 0.29, R * 0.028, 0, Math.PI * 2); c.fill(); }
});
// a disc's brake rotor texture: ground steel with the cross-drill pattern and the hat
const rotorTex = () => canvasTex("l46_rotor", 512, 512, (c, w, h) => {
  const cx = w / 2, cy = h / 2;
  c.clearRect(0, 0, w, h);
  c.fillStyle = "#8A8E94"; c.beginPath(); c.arc(cx, cy, w / 2, 0, Math.PI * 2); c.fill();
  for (let r = 0; r < 60; r++) { c.strokeStyle = `rgba(${rnd(r) > 0.5 ? 255 : 30},${rnd(r) > 0.5 ? 255 : 30},${rnd(r) > 0.5 ? 255 : 30},0.08)`; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, w * 0.3 + r * 1.6, 0, Math.PI * 2); c.stroke(); }
  c.fillStyle = "#4A4D52"; c.beginPath(); c.arc(cx, cy, w * 0.29, 0, Math.PI * 2); c.fill();
});
// ── the T badge (Tesla's mark: the arched bar over the stem), as an outline to extrude ──────────────────────────────────────
const tShape = (s) => {
  const p = new THREE.Shape();
  // the bar: an arc band
  p.moveTo(-0.5 * s, 0.36 * s);
  p.quadraticCurveTo(0, 0.52 * s, 0.5 * s, 0.36 * s);
  p.lineTo(0.47 * s, 0.30 * s);
  p.quadraticCurveTo(0.2 * s, 0.38 * s, 0.07 * s, 0.37 * s);
  // the stem, narrowing to a point at the bottom
  p.lineTo(0.035 * s, -0.5 * s);
  p.lineTo(-0.035 * s, -0.5 * s);
  p.lineTo(-0.07 * s, 0.37 * s);
  p.quadraticCurveTo(-0.2 * s, 0.38 * s, -0.47 * s, 0.30 * s);
  p.closePath();
  const top = new THREE.Shape();   // the thin arc above the bar
  top.moveTo(-0.5 * s, 0.44 * s); top.quadraticCurveTo(0, 0.61 * s, 0.5 * s, 0.44 * s); top.lineTo(0.5 * s, 0.47 * s); top.quadraticCurveTo(0, 0.645 * s, -0.5 * s, 0.47 * s); top.closePath();
  return [p, top];
};

// ── materials (env = the dusk PMREM so the paint and glass reflect the sky) ───────────────────────────────────────────────
export const useCarMats = (env) => useMemo(() => {
  const e = env ? { envMap: env } : {};
  return {
    paint: new THREE.MeshPhysicalMaterial({ color: "#8E1016", map: paintTex(), emissive: "#FFFFFF", emissiveMap: paintLit(), emissiveIntensity: 1.6,
      roughness: 0.3, metalness: 0.6, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.25, ...e }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#07090C", roughness: 0.04, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6, ...e }),
    chrome: new THREE.MeshStandardMaterial({ color: "#E4E8EE", roughness: 0.12, metalness: 1, envMapIntensity: 1.5, ...e }),
    satin: new THREE.MeshStandardMaterial({ color: "#9EA5AE", roughness: 0.3, metalness: 0.9, envMapIntensity: 1.0, ...e }),
    tyre: new THREE.MeshPhysicalMaterial({ color: "#2C2C30", roughness: 0.62, metalness: 0, sheen: 0.4, sheenColor: "#55565C", sheenRoughness: 0.5, ...e }),
    wheel: new THREE.MeshStandardMaterial({ map: wheelTex(), alphaTest: 0.5, roughness: 0.26, metalness: 0.55, envMapIntensity: 1.5, side: THREE.DoubleSide, ...e }),
    rotor: new THREE.MeshStandardMaterial({ map: rotorTex(), alphaTest: 0.5, roughness: 0.4, metalness: 0.8, ...e }),
    caliper: new THREE.MeshStandardMaterial({ color: "#B01016", roughness: 0.35, metalness: 0.2, ...e }),
    liner: new THREE.MeshStandardMaterial({ color: "#0D0E10", roughness: 0.95, metalness: 0, side: THREE.DoubleSide }),
    mirrorGlass: new THREE.MeshStandardMaterial({ color: "#1B2330", roughness: 0.05, metalness: 1, ...e }),
  };
}, [env]);

const Wheel = ({ x, side, steer = 0, M, G }) => (
  <group position={[x, MS.R, side * (MS.TRACK / 2)]} rotation={[0, steer, 0]}>
    <group rotation={[side > 0 ? 0 : Math.PI, 0, 0]}>
      <mesh geometry={G.tyre} material={M.tyre} />
      <mesh geometry={G.face} material={M.wheel} position={[0, 0, 0.098]} />
      <mesh geometry={G.barrel} material={M.satin} />
      <mesh geometry={G.rotor} material={M.rotor} position={[0, 0, -0.02]} />
      <mesh geometry={G.caliper} material={M.caliper} position={[0, 0.0, -0.005]} rotation={[0, 0, x > 0 ? 2.2 : 0.95]} />
    </group>
  </group>
);

export const ModelS = ({ env }) => {
  const M = useCarMats(env);
  const G = useMemo(() => {
    // the tyre: a lathe about the axle (z), rounded shoulders, sidewall bulge
    const W2 = 0.1225, R = MS.R, Ri = 0.2413;   // 19" bead seat radius
    const prof = [[Ri, -W2 + 0.01], [Ri + 0.03, -W2 - 0.002], [R - 0.05, -W2 - 0.008], [R - 0.012, -W2 + 0.01], [R, -W2 + 0.04], [R, W2 - 0.04], [R - 0.012, W2 - 0.01], [R - 0.05, W2 + 0.008], [Ri + 0.03, W2 + 0.002], [Ri, W2 - 0.01]];
    const tyre = new THREE.LatheGeometry(prof.map(([r, z]) => new THREE.Vector2(r, z)), 72).rotateX(Math.PI / 2);
    const face = new THREE.CircleGeometry(Ri + 0.004, 72);
    const barrel = new THREE.CylinderGeometry(Ri, Ri, 0.2, 64, 1, true).rotateX(Math.PI / 2);
    const rotor = new THREE.CircleGeometry(0.178, 64);
    const caliper = new THREE.BoxGeometry(0.07, 0.17, 0.06).translate(0.15, 0, 0);
    const body = bodyGeo(), glass = glassGeo();
    const dloL = new THREE.TubeGeometry(dloCurve(1), 400, 0.011, 8, true), dloR = new THREE.TubeGeometry(dloCurve(-1), 400, 0.011, 8, true);
    const [tp, tt] = tShape(0.105);
    const badge = new THREE.ExtrudeGeometry([tp, tt], { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0015, bevelSegments: 2, curveSegments: 16 });
    // the arch liners: half cylinders over each wheel
    const liner = new THREE.CylinderGeometry(ARCH_R - 0.012, ARCH_R - 0.012, 0.34, 48, 1, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2);   // the UPPER half: the liner stays inside the arch, above the axle
    // the mirror: a squashed teardrop housing
    const mir = new THREE.SphereGeometry(1, 32, 16);
    return { tyre, face, barrel, rotor, caliper, body, glass, dloL, dloR, badge, liner, mir };
  }, []);
  // the badge: on the nose's centre line where the face is at y 0.60, turned to the surface
  const badge = useMemo(() => {
    let best = null;
    for (let x = 2.30; x <= MS.XF; x += 0.0005) { const p = bodyP(x, 0); if (!best || Math.abs(p[1] - 0.615) < Math.abs(best[1] - 0.615)) best = p; }
    const a = bodyP(best[0] - 0.004, 0), b = bodyP(best[0] + 0.004, 0);
    const tilt = Math.atan2(b[0] - a[0], -(b[1] - a[1]));   // face lean back from vertical
    return { p: best, tilt };
  }, []);
  return (
    <group>
      <mesh geometry={G.body} material={M.paint} />
      <mesh geometry={G.glass} material={M.glass} />
      <mesh geometry={G.dloL} material={M.chrome} />
      <mesh geometry={G.dloR} material={M.chrome} />
      {/* the T on the nose, standing 4 mm proud of the paint */}
      <group position={[badge.p[0] + 0.004, badge.p[1], 0]} rotation={[0, Math.PI / 2, 0]}>
        <group rotation={[-badge.tilt, 0, 0]}><mesh geometry={G.badge} material={M.chrome} /></group>
      </group>
      {/* mirrors on the doors, just behind the A-pillar foot */}
      {[1, -1].map((s) => (
        <group key={s} position={[0.70, BELT(0.70) + 0.01, s * (beltW(0.70) - 0.01)]}>
          <mesh geometry={G.mir} material={M.paint} scale={[0.075, 0.062, 0.115]} position={[0, 0.06, s * 0.1]} />
          <mesh geometry={G.mir} material={M.mirrorGlass} scale={[0.012, 0.05, 0.1]} position={[-0.068, 0.06, s * 0.1]} />
          <mesh material={M.paint} position={[0.01, 0.02, s * 0.03]}><boxGeometry args={[0.07, 0.04, 0.07]} /></mesh>
        </group>
      ))}
      {/* wheels, the front pair turned a little (a parked car) */}
      {[1, -1].map((s) => (
        <React.Fragment key={s}>
          <Wheel x={XA} side={s} steer={0} M={M} G={G} />
          <Wheel x={-XA} side={s} M={M} G={G} />
          <mesh geometry={G.liner} material={M.liner} position={[XA, MS.R, s * 0.72]} />
          <mesh geometry={G.liner} material={M.liner} position={[-XA, MS.R, s * 0.72]} />
        </React.Fragment>
      ))}
    </group>
  );
};
