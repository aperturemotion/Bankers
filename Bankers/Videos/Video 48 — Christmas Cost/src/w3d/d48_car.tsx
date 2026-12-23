// @ts-nocheck
// ★ V48 builder D — GENERIC MODERN CARS for the two roads and the filling station (no make, no badges): sedan, SUV, pickup, minivan and a
//   tractor-trailer. Each body is a stack of plan outlines (sill → shoulder) closed by a crowned hood/deck surface, the glasshouse a second
//   stack; lamps, grille, plate, shut lines and handles are patches laid on the same surface, so nothing floats. Wheel arches are cut in the
//   sill line. One merged geometry per material → instanced: a whole river of cars costs ~10 draws a kind.
//   Local frame: ground y 0, the car's middle at 0, its NOSE toward −z, right side +x. Two detail levels, fixed per car (no swaps, no pops).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

const lerp = (a, b, t) => a + (b - a) * t;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const spl = (pts) => (x) => {
  const n = pts.length; if (x <= pts[0][0]) return pts[0][1]; if (x >= pts[n - 1][0]) return pts[n - 1][1];
  let i = 0; while (x > pts[i + 1][0]) i++;
  const t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]), a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n - 1, i + 2)];
  const h = c[0] - b[0], m0 = i > 0 ? ((c[1] - a[1]) / (c[0] - a[0])) * h : c[1] - b[1], m1 = i < n - 2 ? ((d[1] - b[1]) / (d[0] - b[0])) * h : c[1] - b[1];
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[1] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * c[1] + (t3 - t2) * m1;
};
// s ∈ [0,1]: 0 rear centre · 0.125 rear corner begins · 0.25 the side begins · 0.72 the front corner · 0.86 the nose's flat · 1 front centre
const S1 = 0.125, S2 = 0.25, S3 = 0.72, S4 = 0.86;
const outline = (s, q) => {
  const { xr, xf, w, R, F } = q;
  if (s <= S1) { const z = (s / S1) * (w - R.rc); return [xr + R.bow * (z / w) ** 2, z]; }
  if (s <= S2) { const a = ((s - S1) / (S2 - S1)) * Math.PI / 2, z = w - R.rc + R.rc * Math.sin(a); return [xr + R.bow * (z / w) ** 2 + R.dc * (1 - Math.cos(a)), z]; }
  const xA = xr + R.bow + R.dc, xB = xf - F.bow - F.dc;
  if (s <= S3) return [lerp(xA, xB, (s - S2) / (S3 - S2)), w];
  if (s <= S4) { const a = ((S4 - s) / (S4 - S3)) * Math.PI / 2, z = w - F.rc + F.rc * Math.sin(a); return [xf - F.bow * (z / w) ** 2 - F.dc * (1 - Math.cos(a)), z]; }
  const z = ((1 - s) / (1 - S4)) * (w - F.rc); return [xf - F.bow * (z / w) ** 2, z];
};
const K = {
  sedan: { L: 4.85, W: 1.86, WB: 2.82, r: 0.335, xo: 0.04, sill: 0.2, clad: 0.05, R: { rc: 0.3, bow: 0.1, dc: 0.2 }, F: { rc: 0.5, bow: 0.22, dc: 0.42 },
    S: [[-2.43, 0.99], [-1.6, 0.99], [-0.6, 0.95], [0.9, 0.93], [1.5, 0.87], [2.1, 0.77], [2.43, 0.68]], crown: 0.05,
    rin: [[0, 0.12], [0.12, 0.03], [0.4, 0], [0.5, 0.012], [0.56, 0.05], [0.8, 0.055], [0.95, 0.04], [1, 0.08]], fin: [[0, 0.12], [0.15, 0.03], [0.4, 0], [0.65, 0.03], [0.88, 0.1], [1, 0.2]],
    gh: { xrb: -1.95, xrt: -0.98, xfb: 1.12, xft: 0.12, wb: 0.79, wt: 0.58, top: 1.40, R: { rc: 0.2, bow: 0.05, dc: 0.13 }, F: { rc: 0.17, bow: 0.12, dc: 0.12 } },
    tail: [{ s: [0.045, 0.285], q: [0.7, 0.86], qe: [0.74, 0.86] }], bar: [0, 0.05, 0.765, 0.8], plateQ: 0.62, plate: "SNOWDAY" },
  suv: { L: 4.72, W: 1.92, WB: 2.75, r: 0.365, xo: 0.02, sill: 0.26, clad: 0.15, R: { rc: 0.26, bow: 0.08, dc: 0.18 }, F: { rc: 0.42, bow: 0.16, dc: 0.34 },
    S: [[-2.36, 1.08], [-0.6, 1.06], [0.9, 1.04], [1.5, 1.0], [2.05, 0.93], [2.36, 0.86]], crown: 0.05,
    rin: [[0, 0.12], [0.1, 0.02], [0.32, 0], [0.4, 0.05], [0.7, 0.06], [1, 0.09]], fin: [[0, 0.12], [0.15, 0.03], [0.4, 0], [0.7, 0.03], [0.9, 0.08], [1, 0.17]],
    gh: { xrb: -2.24, xrt: -1.86, xfb: 1.05, xft: 0.3, wb: 0.86, wt: 0.68, top: 1.66, R: { rc: 0.17, bow: 0.05, dc: 0.12 }, F: { rc: 0.17, bow: 0.12, dc: 0.12 } },
    tail: [{ s: [0.07, 0.3], q: [0.78, 0.95], qe: [0.84, 0.95] }], plateQ: 0.56, plate: "HOMEFOR", rails: true, spoiler: true },
  pickup: { L: 5.85, W: 2.02, WB: 3.65, r: 0.405, xo: 0.06, sill: 0.34, clad: 0.08, R: { rc: 0.12, bow: 0.02, dc: 0.08 }, F: { rc: 0.3, bow: 0.12, dc: 0.24 },
    S: [[-2.92, 1.3], [-0.9, 1.3], [0.7, 1.28], [1.3, 1.24], [2.3, 1.18], [2.92, 1.1]], crown: 0.05,
    rin: [[0, 0.06], [0.05, 0], [0.24, 0], [0.27, 0.12], [0.6, 0.12], [1, 0.13]], fin: [[0, 0.08], [0.1, 0], [0.3, 0], [0.36, 0.05], [0.9, 0.07], [1, 0.14]],
    gh: { xrb: -0.92, xrt: -0.84, xfb: 1.42, xft: 0.72, wb: 0.9, wt: 0.72, top: 1.9, R: { rc: 0.12, bow: 0.02, dc: 0.09 }, F: { rc: 0.17, bow: 0.1, dc: 0.12 } },
    tail: [{ s: [0.112, 0.262], q: [0.55, 0.95], qe: [0.55, 0.95] }], plateQ: 0.16, plate: "ROADTRP", bed: true },
  van: { L: 5.12, W: 1.99, WB: 3.03, r: 0.355, xo: 0.02, sill: 0.22, clad: 0.06, R: { rc: 0.22, bow: 0.07, dc: 0.16 }, F: { rc: 0.46, bow: 0.22, dc: 0.4 },
    S: [[-2.56, 1.08], [-0.6, 1.05], [1.0, 1.02], [1.6, 0.95], [2.2, 0.84], [2.56, 0.74]], crown: 0.05,
    rin: [[0, 0.1], [0.1, 0.02], [0.32, 0], [0.4, 0.05], [0.7, 0.05], [1, 0.07]], fin: [[0, 0.12], [0.15, 0.03], [0.4, 0], [0.7, 0.03], [0.9, 0.1], [1, 0.2]],
    gh: { xrb: -2.47, xrt: -2.26, xfb: 1.5, xft: 0.55, wb: 0.9, wt: 0.74, top: 1.74, R: { rc: 0.17, bow: 0.05, dc: 0.12 }, F: { rc: 0.18, bow: 0.14, dc: 0.12 } },
    tail: [{ s: [0.115, 0.275], q: [0.6, 0.99], qe: [0.64, 0.99] }], plateQ: 0.6, plate: "JINGLE", spoiler: true, rails: true },
};
const plateTex = () => canvasTex("d48_plates", 1024, 512, (c, w, h) => {
  ["SNOWDAY", "HOMEFOR", "ROADTRP", "JINGLE"].forEach((s, i) => {
    const x = (i % 2) * 512, y = i > 1 ? 256 : 0;
    c.fillStyle = "#E9EEF4"; c.fillRect(x, y, 512, 256); c.strokeStyle = "#1C3F74"; c.lineWidth = 8; c.strokeRect(x + 12, y + 12, 488, 232);
    c.fillStyle = "#1F57A4"; c.fillRect(x + 16, y + 16, 480, 44); c.fillStyle = "#FFFFFF"; c.font = `700 32px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("WINTER STATE", x + 256, y + 40);
    c.fillStyle = "#12294D"; c.font = `800 100px ${BODY}`; c.fillText(s, x + 256, y + 152);
  });
});
const grilleTex = () => canvasTex("d48_grille", 256, 128, (c, w, h) => {
  c.fillStyle = "#07090C"; c.fillRect(0, 0, w, h); c.strokeStyle = "#4A525E"; c.lineWidth = 4;
  for (let y = 8; y < h; y += 20) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.lineWidth = 2; c.strokeStyle = "#2B313A"; for (let x = 6; x < w; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
});
const uniq = (a) => [...new Set(a.map((v) => Math.round(v * 1e5) / 1e5))].sort((x, y) => x - y);
const lin = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n));

const geoOf = (kind, hi) => {
  const D = K[kind], XR = -D.L / 2, XF = D.L / 2, HWd = D.W / 2, ax = D.WB / 2, AR = D.r + 0.065, xo = D.xo;
  const Sx = spl(D.S), rin = spl(D.rin), fin = spl(D.fin), win = spl([[0, 0.07], [0.18, 0.02], [0.5, 0], [0.64, 0], [0.72, 0.012], [0.92, 0.028], [1, 0.07]]);
  const yb0 = (x) => D.sill + 0.09 * cl((Math.abs(x) - (D.L / 2 - 0.55)) / 0.55) ** 2;
  const arch = (x, z) => { if (z < HWd - 0.2) return -1; for (const a of [ax + xo, -ax + xo]) { const d = x - a; if (Math.abs(d) < AR) return D.r + Math.sqrt(AR * AR - d * d); } return -1; };
  const P = (s, q) => {
    const [x, z] = outline(s, { xr: XR + rin(q), xf: XF - fin(q), w: HWd - win(q), R: D.R, F: D.F });
    const yb = Math.max(yb0(x), arch(x, z)); return [x, yb + q * (Sx(x) - yb), z];
  };
  const G = D.gh, gq = (h) => { const e = Math.pow(h, 0.86); return { xr: lerp(G.xrb, G.xrt, h), xf: lerp(G.xfb, G.xft, h), w: lerp(G.wb, G.wt, e), R: G.R, F: G.F }; };
  const crownY = (x, z) => Sx(x) + D.crown * (1 - (z / HWd) ** 2);
  const Q = (s, h) => { const [x, z] = outline(s, gq(h)); return [x, lerp(crownY(x, z) - 0.03, G.top - 0.03 * ((x - 0.2) / 1.6) ** 2, h), z]; };
  // ── buckets
  const bk = {}; const add = (m, pos, uv, idx) => (bk[m] ??= []).push({ pos, uv, idx });
  const addG = (m, g) => { const ng = g.index ? g.toNonIndexed() : g; (bk["_" + m] ??= []).push(ng); };
  // a half grid (rows j, columns i), mirrored to both sides; classify(i, j) → bucket
  const grid = (rows, cols, pt, cls) => {
    const by = {};
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) (by[cls(i, j)] ??= []).push([i, j]);
    // smooth normals over the WHOLE grid, then split by material
    const V = [], N = cols * rows, nr = Array.from({ length: N }, () => new THREE.Vector3());
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) V.push(new THREE.Vector3(...pt(i, j)));
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    const tri = (p, q, r) => { a.subVectors(V[q], V[p]); b.subVectors(V[r], V[p]); const n = a.clone().cross(b); nr[p].add(n); nr[q].add(n); nr[r].add(n); };
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) { const p = j * cols + i; tri(p, p + 1, p + cols); tri(p + 1, p + cols + 1, p + cols); }
    for (let k = 0; k < N; k++) { if (V[k].z < 1e-4) nr[k].z = 0; if (nr[k].lengthSq() < 1e-14) nr[k].set(0, 1, 0); nr[k].normalize(); }
    // which way is out: the vertices' normals should point away from the car's middle
    let sg = 0; for (let k = 0; k < N; k += 3) sg += Math.sign(nr[k].x * V[k].x * 0.4 + nr[k].y * (V[k].y - 0.8) + nr[k].z * V[k].z); const flip = sg < 0;
    if (flip) nr.forEach((n) => n.negate());
    for (const m of Object.keys(by)) {
      if (m === "skip") continue;
      const pos = [], nor = [], uv = [];
      const put = (k, side) => { pos.push(V[k].x, V[k].y, V[k].z * side); nor.push(nr[k].x, nr[k].y, nr[k].z * side); uv.push(V[k].x * 0.5, V[k].y * 0.5 + V[k].z * 0.5); };
      for (const [i, j] of by[m]) { const p = j * cols + i, T = [[p, p + 1, p + cols], [p + 1, p + cols + 1, p + cols]]; for (const [x, y, z] of T) { const A = flip ? [x, z, y] : [x, y, z]; A.forEach((k) => put(k, 1)); [A[0], A[2], A[1]].forEach((k) => put(k, -1)); } }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      (bk["_" + m] ??= []).push(g);
    }
  };
  // ── the body
  const n = hi ? 1 : 0.45, N = (k) => Math.max(2, Math.round(k * n));
  const sOfX = (x, q = 0.5) => { let a = S2, b = S3; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (P(m, q)[0] < x) a = m; else b = m; } return (a + b) / 2; };
  const sc = [...lin(0, S1, N(6)), ...lin(S1, S2, N(12)), ...lin(S2, S3, N(30)), ...lin(S3, S4, N(12)), ...lin(S4, 1, N(8))];
  for (const a of [ax + xo, -ax + xo]) for (const e of lin(-1, 1, N(22))) sc.push(sOfX(a + e * AR)); for (const a of [ax + xo, -ax + xo]) for (const e of [-1.004, 1.004]) sc.push(sOfX(a + e * AR));
  const SC = uniq(sc), QR = uniq([0, D.clad, ...lin(D.clad, 0.9, N(14)), 0.95, 0.985, 1, 0.27, 0.4, 0.5]), RR = lin(0, 1, N(8)).slice(1);
  const rows = QR.length + RR.length;
  grid(rows, SC.length, (i, j) => {
    if (j < QR.length) return P(SC[i], QR[j]);
    const r = RR[j - QR.length], [x, y, z] = P(SC[i], 1); return [x, y + D.crown * (1 - (1 - r) ** 2) * cl(z / 0.3), z * (1 - r)];
  }, (i, j) => (j < QR.length && QR[j] < D.clad - 1e-6 ? "black" : "paint"));
  // ── the glasshouse: glass between the pillars, painted corners and roof
  const HR = uniq([0, 0.1, ...lin(0.1, 0.9, N(8)), 0.95, 1]), CS = uniq([...lin(0, S1, N(5)), ...lin(S1, S2, N(8)), 0.27, ...lin(0.27, 0.7, N(16)), 0.7, ...lin(S3, S4, N(8)), ...lin(S4, 1, N(6))]);
  const RC = lin(0, 1, N(8)).slice(1), bp = [0.455, 0.475];
  grid(HR.length + RC.length, CS.length, (i, j) => {
    if (j < HR.length) return Q(CS[i], HR[j]);
    const r = RC[j - HR.length], [x, y, z] = Q(CS[i], 1); return [x, y + 0.045 * (1 - (1 - r) ** 2) * cl(z / 0.25), z * (1 - r)];
  }, (i, j) => {
    const h = HR[j], s = CS[i]; if (j >= HR.length - 1 || h < 0.1 - 1e-6 || h >= 0.9 - 1e-6) return "paint";
    if (s < S1 - 1e-6 || s >= S4 - 1e-6) return "glass"; if (s >= 0.27 - 1e-6 && s < 0.7 - 1e-6) return "glass"; return "paint";
  });
  // ── patches on a surface: s0…s1 × q0…q1, `off` metres proud
  const OK = hi ? 1 : 3.6;   // far cars: patches stand further off the skin (depth precision)
  const patch = (m, fn, s0, s1, q0, q1, off0, ns = 6, nq = 2, uvb = [0, 0, 1, 1], qe = null, both = true) => {
    const off = off0 * OK; for (const side of both ? [1, -1] : [1]) {
      const pos = [], uv = [], idx = [];
      for (let j = 0; j <= nq; j++) for (let i = 0; i <= ns; i++) {
        const t = i / ns, s = lerp(s0, s1, t), qa = qe ? lerp(q0, qe[0], t * t) : q0, qb = qe ? lerp(q1, qe[1], t * t) : q1, q = lerp(qa, qb, j / nq);
        const p = fn(s, q), a = fn(Math.max(0, s - 0.002), q), b = fn(Math.min(1, s + 0.002), q), c = fn(s, Math.max(0, q - 0.01)), d = fn(s, Math.min(1, q + 0.01));
        const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
        let nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...nn) || 1; nn = nn.map((k) => k / l);
        if (nn[0] * p[0] * 0.4 + nn[2] * p[2] + nn[1] * 0.2 < 0) nn = nn.map((k) => -k);
        pos.push(p[0] + nn[0] * off, p[1] + nn[1] * off, (p[2] + nn[2] * off) * side); uv.push(lerp(uvb[0], uvb[2], t), lerp(uvb[1], uvb[3], j / nq));
      }
      const g = new THREE.BufferGeometry();
      for (let j = 0; j < nq; j++) for (let i = 0; i < ns; i++) { const a = j * (ns + 1) + i, b = a + 1, c = a + ns + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      // face outward
      const pa = g.attributes.position, na = g.attributes.normal; let k = 0; for (let i = 0; i < pa.count; i++) k += na.getX(i) * pa.getX(i) * 0.4 + na.getZ(i) * pa.getZ(i) + na.getY(i) * 0.2;
      if (k < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.computeVertexNormals(); }
      addG(m, g);
    }
  };
  const box = (m, w, h, d, x, y, z, r = 0, ry = 0, rz = 0) => { const g = r ? new RoundedBoxGeometry(w, h, d, hi ? 3 : 1, r) : new THREE.BoxGeometry(w, h, d); g.rotateZ(rz); g.rotateY(ry); g.translate(x, y, z); addG(m, g); };
  // tail lamps: a dark red housing with the lit lens inside it; the reverse lamp strip under
  for (const t of D.tail) {
    patch("lens", P, t.s[0], t.s[1], t.q[0], t.q[1], 0.007, hi ? 16 : 7, 2, [0, 0, 1, 1], t.qe);
    const dq = (t.q[1] - t.q[0]) * 0.2;
    patch("tail", P, t.s[0] + 0.006, t.s[1] - 0.012, t.q[0] + dq, t.q[1] - dq, 0.014, hi ? 16 : 7, 2, [0, 0, 1, 1], [t.qe[0] + dq, t.qe[1] - dq]);
  }
  if (D.bar) patch("tail", P, 0, D.bar[1], D.bar[2], D.bar[3], 0.01, 4, 1);
  patch("tail", (s, h) => Q(s, h), 0, 0.022, 0.915, 0.945, 0.012, 3, 1);          // the high stop lamp over the rear glass
  // plate + its recess, the bumper's lower valance and reflectors, the trunk/tailgate shut line
  const pi = ["SNOWDAY", "HOMEFOR", "ROADTRP", "JINGLE"].indexOf(D.plate), [px, py] = P(0, D.plateQ), ux = (pi % 2) * 0.5, uy = pi > 1 ? 0 : 0.5;
  box("black", 0.012, 0.2, 0.38, px - 0.004, py, 0); { const g = new THREE.PlaneGeometry(0.305, 0.152); const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, ux + uv.getX(i) * 0.5, uy + uv.getY(i) * 0.5); g.rotateY(-Math.PI / 2); g.translate(px - 0.01 - 0.007 * OK, py, 0); addG("plate", g); }
  const bq = kind === "sedan" ? 0.5 : kind === "pickup" ? 0.26 : 0.36;
  patch("black", P, 0, 0.24, bq - 0.012, bq + 0.012, 0.008, 24, 1);
  patch("black", P, 0, 0.235, D.clad - 0.02, 0.19, 0.014, 28, 4); patch("lens", P, 0.09, 0.14, 0.23, 0.27, 0.008, 5, 1);
  // head lamps, grille, lower intake
  patch("black", P, 0.735, 0.885, 0.6, 0.8, 0.007, 12, 2, [0, 0, 1, 1], [0.62, 0.78]);
  patch("head", P, 0.75, 0.872, 0.65, 0.76, 0.014, 12, 1);
  patch("grille", P, 0.893, 1, 0.42, 0.76, 0.008, 8, 3, [0, 0, 2, 1]); patch("grille", P, 0.86, 1, 0.14, 0.32, 0.008, 8, 2, [0, 0, 3, 1]);
  patch("chrome", P, 0.89, 1, 0.76, 0.785, 0.012, 8, 1);
  if (hi) {
    // door shut lines, handles, the chrome window line
    const door = kind === "pickup" ? [1.35, 0.35, -0.75] : kind === "van" ? [1.35, 0.35, -1.1] : [1.0, 0.0, -1.05];
    for (const x of door) { const s = sOfX(x, 0.8); patch("black", P, s - 0.0014, s + 0.0014, D.clad + 0.02, 0.985, 0.008, 1, 16); }
    for (const x of door.slice(1)) { const s = sOfX(x + 0.13, 0.86); patch("chrome", P, s - 0.011, s + 0.011, 0.84, 0.865, 0.02, 3, 1); }
    patch("chrome", Q, 0.265, 0.705, 0.085, 0.105, 0.008, 20, 1);
  }
  // mirrors, wipers, roof rails, spoiler, exhaust
  for (const sd of [1, -1]) {
    const [mx, my, mz] = Q(0.67, 0.12); const g = new THREE.SphereGeometry(1, hi ? 20 : 8, hi ? 12 : 6); g.scale(0.08, 0.075, 0.12); g.translate(mx, my + 0.07, sd * (mz + 0.17)); addG("paint", g);
    box("black", 0.06, 0.03, 0.12, mx, my + 0.03, sd * (mz + 0.06));
    if (D.rails) box("chrome", 1.7, 0.025, 0.03, -0.75, G.top + 0.05, sd * (G.wt - 0.05), 0.01);
    
  }
  if (D.spoiler) box("paint", 0.24, 0.035, G.wt * 1.75, G.xrt - 0.06, G.top - 0.03, 0, 0.015);
  if (D.bed) { box("black", 1.86, 0.035, 1.66, -1.87, 1.345, 0, 0.012); box("chrome", 0.16, 0.17, 1.84, XR + 0.03, 0.56, 0, 0.03); }
  // the underbody and the wheel wells
  box("black", D.L - 0.7, 0.32, D.W - 0.56, 0, D.sill + 0.2, 0);
  for (const a of [ax + xo, -ax + xo]) for (const sd of [1, -1]) { const g = new THREE.CylinderGeometry(AR - 0.004, AR - 0.004, 0.32, hi ? 28 : 12, 1, true, -Math.PI / 2, Math.PI); g.rotateX(-Math.PI / 2); g.translate(a, D.r, sd * (HWd - 0.19)); addG("well", g); }
  // snow left on the roof (3–4 cm, thinning at the edges) and a rim of it along the cowl
  { const cs = lin(0, 1, hi ? 40 : 16), rs = lin(0, 1, hi ? 10 : 4), save = D.crown;
    grid(rs.length, cs.length, (i, j) => { const r = rs[j], [x0, y, z] = Q(cs[i], 1); const mid = (G.xrt + G.xft) / 2, x = mid + (x0 - mid) * 0.94, th = 0.055 * Math.pow(cl(r / 0.25), 0.5) * (0.8 + 0.3 * Math.sin(x * 5 + z * 3)); return [x, y + 0.002 + 0.045 * (1 - (1 - r) ** 2) * cl(z / 0.25) + th * cl(z / 0.2 + (cs[i] > 0.1 && cs[i] < 0.9 ? 0.4 : 0)), z * 0.95 * (1 - r)]; }, () => "snow"); }
  if (D.bed) box("snow", 1.78, 0.07, 1.58, -1.87, 1.39, 0, 0.03);
  const out = {}; for (const k of Object.keys(bk)) { const g = mergeGeometries(bk[k].map((q) => { const o = q; for (const a of Object.keys(o.attributes)) if (!["position", "normal", "uv"].includes(a)) o.deleteAttribute(a); return o; })); g.rotateY(Math.PI / 2); out[k.slice(1)] = g; }
  return { geo: out, wheels: [[ax + xo, 1], [ax + xo, -1], [-ax + xo, 1], [-ax + xo, -1]].map(([x, s]) => [s * (HWd - 0.13), D.r, -x]), r: D.r, L: D.L, tails: D.tail, W: D.W, tailY: P(D.tail[0].s[0] + 0.03, (D.tail[0].q[0] + D.tail[0].q[1]) / 2)[1], tailX: HWd - 0.26 };
};
// ── the tractor-trailer: a box van trailer (corrugated sides, rear doors with lock rods, red/white tape) and a conventional tractor
const semiGeo = () => {
  const bk = {}; const addG = (m, g) => { const q = g.index ? g.toNonIndexed() : g; (bk[m] ??= []).push(q); };
  const box = (m, w, h, d, x, y, z, r = 0, rx = 0) => { const g = r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d); if (!r) { const uv = g.attributes.uv, sp = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) uv.setXY(f * 4 + i, uv.getX(f * 4 + i) * sp[f][0], uv.getY(f * 4 + i) * sp[f][1]); } g.rotateX(rx); g.translate(x, y, z); addG(m, g); };
  // z: nose at −, tail at +. trailer from z −3 to +10
  box("side", 2.56, 2.78, 13, 0, 2.66, 3.5); box("snow", 2.4, 0.09, 12.7, 0, 4.1, 3.5, 0.04); box("black", 1.0, 0.24, 12.6, 0, 1.13, 3.5);
  for (const s of [1, -1]) {
    box("paint", 1.22, 2.6, 0.03, s * 0.625, 2.64, 10.02); for (const x of [0.24, 0.98]) { box("chrome", 0.03, 2.62, 0.03, s * x, 2.62, 10.06); box("chrome", 0.16, 0.04, 0.05, s * x + 0.08, 1.95, 10.075); }
    for (const y of [1.6, 2.6, 3.7]) box("chrome", 0.16, 0.07, 0.03, s * 1.16, y, 10.05);
    box("lens", 0.36, 0.13, 0.03, s * 1.02, 1.17, 10.03); box("tail", 0.3, 0.09, 0.03, s * 1.02, 1.17, 10.045); box("chrome", 0.07, 0.62, 0.09, s * 0.6, 0.78, 10.0);
    for (let k = 0; k < 4; k++) box(k % 2 ? "white" : "tail2", 0.29, 0.055, 0.012, s * (0.16 + k * 0.3), 0.55, 10.09);
    for (let k = 0; k < 16; k++) box(k % 2 ? "white" : "tail2", 0.012, 0.055, 0.5, s * 1.288, 1.24, -2.4 + k * 0.8);
    box("black", 0.6, 0.62, 0.02, s * 0.95, 0.58, 9.35);
    for (const x of [0, 0.18]) box("tail", 0.07, 0.035, 0.02, s * x, 4.0, 10.045);
    // landing gear, side skirt, tank, stacks, mirrors
    box("black", 0.12, 0.8, 0.12, s * 0.8, 0.75, -0.3); box("white", 0.03, 0.6, 5, s * 1.26, 0.85, 3); box("chrome", 0.6, 0.6, 1.4, s * 0.95, 0.75, -5.6, 0.2); box("chrome", 0.13, 2.3, 0.13, s * 1.08, 2.7, -3.9, 0.05);
    box("black", 0.2, 0.42, 0.12, s * 1.42, 2.55, -7.05, 0.04); box("black", 0.24, 0.03, 0.03, s * 1.25, 2.7, -7.0);
    box("head", 0.3, 0.2, 0.05, s * 0.88, 1.12, -8.93, 0.02); box("black", 0.4, 0.3, 0.05, s * 0.86, 1.12, -8.9, 0.02); box("paint", 0.42, 0.5, 1.3, s * 1.0, 0.98, -8.2, 0.16);
    box("glass", 0.012, 0.62, 0.95, s * 1.156, 2.42, -6.45);
  }
  box("chrome", 2.3, 0.11, 0.1, 0, 0.55, 10.05); box("paint", 2.3, 2.2, 2.3, 0, 2.3, -5.6, 0.14); box("paint", 2.24, 0.62, 1.9, 0, 3.55, -5.35, 0.25);
  box("glass", 1.92, 0.72, 0.03, 0, 2.52, -6.78, 0, 0.12); box("black", 0.05, 0.72, 0.04, 0, 2.52, -6.8, 0, 0.12); box("paint", 1.55, 1.05, 2.2, 0, 1.55, -7.75, 0.18); box("grille", 1.05, 0.95, 0.04, 0, 1.42, -8.87); box("chrome", 1.17, 0.06, 0.05, 0, 1.93, -8.87); box("chrome", 0.06, 0.95, 0.05, 0.56, 1.42, -8.87); box("chrome", 0.06, 0.95, 0.05, -0.56, 1.42, -8.87);
  box("chrome", 2.4, 0.36, 0.2, 0, 0.6, -8.95, 0.06); box("black", 1.0, 0.3, 6.5, 0, 0.85, -5.6); for (const x of [-0.8, -0.4, 0, 0.4, 0.8]) box("amber", 0.12, 0.05, 0.06, x, 3.9, -6.2);
  const out = {}; for (const k of Object.keys(bk)) out[k] = mergeGeometries(bk[k]);
  const wh = []; for (const s of [1, -1]) { for (const z of [8.2, 7.0, -3.6, -4.8]) { wh.push([s * 1.1, 0.5, z]); } wh.push([s * 1.02, 0.5, -8.15]); }
  return { geo: out, wheels: wh, r: 0.5, L: 19, zc: 0.5, W: 2.56, tailY: 1.17, tailX: 1.02 };
};
export const LEN = { sedan: 4.85, suv: 4.72, pickup: 5.85, van: 5.12, semi: 19 };
const _G = {}; export const carGeo = (kind, hi = true) => (_G[kind + hi] ??= kind === "semi" ? semiGeo() : geoOf(kind, hi));

// a wheel: tyre with rounded shoulders and tread grooves, a ten-spoke alloy, its brake disc (radius 1 unit → scaled; axis = x)
const wheelGeo = (hi) => {
  const seg = hi ? 40 : 14, w = 0.33, ty = [[0.66, -w], [0.72, -w - 0.02], [0.92, -w], [0.985, -w + 0.06], [1, -w + 0.12], [1, -0.12], [0.975, -0.11], [0.975, -0.08], [1, -0.07], [1, 0.07], [0.975, 0.08], [0.975, 0.11], [1, 0.12], [1, w - 0.12], [0.985, w - 0.06], [0.92, w], [0.72, w + 0.02], [0.66, w]];
  const tyre = new THREE.LatheGeometry(ty.map(([r, y]) => new THREE.Vector2(r, y)), seg).toNonIndexed(); tyre.rotateZ(Math.PI / 2);
  const parts = [], lip = new THREE.LatheGeometry([[0.6, -w + 0.02], [0.67, -w], [0.67, w], [0.6, w - 0.02]].map(([r, y]) => new THREE.Vector2(r, y)), seg).toNonIndexed(); lip.rotateZ(Math.PI / 2); parts.push(lip);
  for (const s of [1, -1]) {
    for (let k = 0; k < 10; k++) { const g = new THREE.BoxGeometry(0.05, 0.56, 0.1).toNonIndexed(); g.translate(s * (w - 0.08), 0.34, 0); g.rotateX((k / 10) * Math.PI * 2 + (k % 2 ? 0.1 : -0.1)); parts.push(g); }
    const h = new THREE.CylinderGeometry(0.14, 0.16, 0.1, 16).toNonIndexed(); h.rotateZ(Math.PI / 2); h.translate(s * (w - 0.06), 0, 0); parts.push(h);
  }
  const disc = new THREE.CylinderGeometry(0.6, 0.6, 0.2, seg).toNonIndexed(); disc.rotateZ(Math.PI / 2);
  return { tyre, rim: mergeGeometries(parts), disc };
};
let _W = {}; const wheels = (hi) => (_W[hi] ??= wheelGeo(hi));

const corrTex = () => { const t = canvasTex("d48_trailer", 512, 512, (c, w, h) => { c.fillStyle = "#E3E8EE"; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { c.fillStyle = "rgba(60,75,95,0.35)"; c.fillRect(x, 0, 4, h); c.fillStyle = "rgba(255,255,255,0.7)"; c.fillRect(x + 5, 0, 5, h); c.fillStyle = "rgba(60,75,95,0.55)"; for (let y = 16; y < h; y += 32) c.fillRect(x + 14, y, 4, 4); } for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(80,85,95,${0.03 + 0.08 * rnd(i)})`; c.fillRect(rnd(i + 9) * w, h * (0.55 + 0.45 * rnd(i + 3)), 3 + rnd(i) * 26, 30 + rnd(i + 5) * 120); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
export const carMats = (night, snowM) => {
  const S = (color, r, m = 0, x = {}) => new THREE.MeshStandardMaterial({ color, roughness: r, metalness: m, ...x });
  // road film: the paint's grain (salt spray up the lower body) is a low-contrast map in the body's own metres
  const film = canvasTex("d48_saltfilm", 512, 512, (c, w, h) => { c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const y = rnd(i * 3 + 1); c.fillStyle = `rgba(${120 + 60 * rnd(i)},${130 + 60 * rnd(i)},${145 + 60 * rnd(i)},${0.05 + 0.22 * y * y})`; c.fillRect(rnd(i * 3) * w, y * h, 1 + 2 * rnd(i + 2), 1 + 7 * rnd(i + 4)); } }); film.wrapS = film.wrapT = THREE.RepeatWrapping;
  return {
    paint: S("#FFFFFF", 0.34, 0.35, { map: film }), glass: S(night ? "#080D15" : "#16222F", 0.16, 0.0), black: S("#0D1014", 0.62, 0.1, { map: film }), well: S("#06070A", 0.95, 0, { side: THREE.DoubleSide }),
    lens: S("#5A0A0E", 0.2, 0.1, { emissive: "#A00808", emissiveIntensity: night ? 0.55 : 0.12 }), tail: S("#A5121A", 0.3, 0, { emissive: "#FF1A10", emissiveIntensity: night ? 2.6 : 0.55 }), tail2: S("#B01C22", 0.5, 0, { emissive: "#7A0808", emissiveIntensity: night ? 0.5 : 0 }),
    head: S("#F2F6FF", 0.2, 0.1, { emissive: "#E6EEFF", emissiveIntensity: night ? 3 : 1.1 }), amber: S("#D88A20", 0.4, 0, { emissive: "#FF9A20", emissiveIntensity: night ? 1.5 : 0.5 }),
    plate: S("#FFFFFF", 0.5, 0, { map: plateTex(), emissive: "#FFFFFF", emissiveMap: plateTex(), emissiveIntensity: night ? 0.35 : 0 }), grille: S("#FFFFFF", 0.4, 0.4, { map: (() => { const t = grilleTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })() }), chrome: S("#C9D2DE", 0.22, 0.9), white: S("#E9EDF2", 0.5), side: S("#FFFFFF", 0.45, 0.25, { map: corrTex() }),
    snow: snowM, tyre: S("#15171B", 0.9), rim: S("#A9B2BE", 0.3, 0.8), disc: S("#23272D", 0.6, 0.4),
  };
};
export const PAINTS = ["#D9DEE5", "#B9C0C9", "#12151A", "#5E6671", "#1D3B66", "#F0F2F5", "#2B3038", "#7F8A97", "#23456F", "#5B1A22", "#8C97A5", "#0E2747", "#CBD2DA", "#3C4A3F", "#6E8FB5"];
const _E = new THREE.Euler(), _Qt = new THREE.Quaternion(), _s1 = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3();
/** cars: [{ k, hi, c (paint hex), snow (bool) }]; pose(i) → { p: [x, y, z], ry, rx, roll (metres travelled, spins the wheels) } for THIS frame */
export const Fleet = ({ cars, pose, mats, shadow = true }) => {
  const sets = useMemo(() => {
    const by = {}; cars.forEach((c, i) => (by[c.k + "|" + !!c.hi] ??= []).push(i));
    const out = [];
    for (const key of Object.keys(by)) {
      const [k, h] = key.split("|"), hi = h === "true", G = carGeo(k, hi), ids = by[key];
      for (const m of Object.keys(G.geo)) {
        const use = m === "snow" ? ids.filter((i) => cars[i].snow !== false) : ids; if (!use.length) continue;
        const im = new THREE.InstancedMesh(G.geo[m], mats[m], use.length); im.frustumCulled = false; if (!shadow) im.userData.noShadow = true;
        if (m === "paint") use.forEach((i, j) => im.setColorAt(j, new THREE.Color(cars[i].c))); out.push({ im, ids: use, kind: "body" });
      }
    }
    for (const hi of [true, false]) {
      const list = []; cars.forEach((c, i) => { if (!!c.hi === hi) carGeo(c.k, hi).wheels.forEach((w) => list.push({ i, w, r: carGeo(c.k, hi).r })); }); if (!list.length) continue;
      const W = wheels(hi); for (const m of ["tyre", "rim", "disc"]) { const im = new THREE.InstancedMesh(W[m], mats[m], list.length); im.frustumCulled = false; if (!shadow) im.userData.noShadow = true; out.push({ im, list, kind: "wheel" }); }
    }
    return out;
  }, []);
  const M = cars.map((_, i) => { const q = pose(i); return { m: new THREE.Matrix4().compose(_p.set(...q.p), _Qt.setFromEuler(_E.set(q.rx ?? 0, q.ry ?? 0, 0, "YXZ")), _s1), roll: q.roll ?? 0 }; });
  const wm = new THREE.Matrix4(), wq = new THREE.Quaternion(), sv = new THREE.Vector3();
  for (const s of sets) {
    if (s.kind === "body") s.ids.forEach((i, j) => s.im.setMatrixAt(j, M[i].m));
    else s.list.forEach(({ i, w, r }, j) => { wm.compose(_p.set(...w), wq.setFromEuler(_E.set(-M[i].roll / r, 0, 0, "XYZ")), sv.set(r * 0.98, r, r)); s.im.setMatrixAt(j, wm.premultiply(M[i].m)); });
    s.im.instanceMatrix.needsUpdate = true;
  }
  return <group>{sets.map((s, i) => <primitive key={i} object={s.im} />)}</group>;
};
