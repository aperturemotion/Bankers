// @ts-nocheck
// ★ V48 rev 1, builder G — THE PLACE SETTING: a real cloth napkin (chambray linen woven thread by thread, folded hem with a saddle stitch, a woven border
//   with cross-stitched Nordic stars, gathered folds that keep the cloth's true length, two plies with thickness) drawn through a brass ring with beaded
//   edges and a chased laurel; china with a printed cobalt-and-gold border. Metres; each stands on y = 0 of its own group. Nothing green.
import React from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { M, Inst, Blob, PH, lathe, mat4 } from "./c48_kit";
import { orient, memo, vn, fbm, ss, cl, norTex, surf, refl, hex, mix3 } from "./g48_tex";

// ── linen: 64 × 64 threads a tile (0.72 mm a thread), each thread with its own width, tone and slubs ────────────────────────────────────
const TH = 64, TILE = 0.041;
const weave = (u, v) => {   // → [height, which thread is on top (0 warp, 1 weft), the thread's tone, shade across it]
  const x = u * TH, y = v * TH, i = Math.floor(x), j = Math.floor(y);
  const wx = 0.40 + 0.09 * rnd(i * 3.1) + 0.10 * (vn(i * 5.3, v * 9, 256, 9) - 0.5), wy = 0.40 + 0.09 * rnd(j * 4.7 + 9) + 0.12 * (vn(u * 9, j * 7.1, 9, 256) - 0.5);
  const ax = (x - i - 0.5) / wx, ay = (y - j - 0.5) / wy, px = Math.abs(ax) < 1 ? Math.sqrt(1 - ax * ax) : -0.9, py = Math.abs(ay) < 1 ? Math.sqrt(1 - ay * ay) : -0.9;
  const c = Math.cos(Math.PI * (y - 0.5 + (i % 2))), d = -Math.cos(Math.PI * (x - 0.5 + (j % 2))), zx = 0.5 * px + 0.42 * c, zy = 0.5 * py + 0.42 * d;
  return zx > zy ? [cl(0.5 + 0.5 * zx), 0, rnd(i * 7.7 + 1), px] : [cl(0.5 + 0.5 * zy), 1, rnd(j * 5.9 + 3), py];
};
const weaveN = () => norTex("linenN", 1024, 1024, (u, v) => weave(u, v)[0], 2.6, { rep: [1 / TILE, 1 / TILE] });
const DYE = { blue: ["#16407F", "#3C6BB0"], cream: ["#EFE6D2", "#FBF6E8"], red: ["#8E1524", "#B8303C"], wine: ["#6E1420", "#9A2A35"] };
const tileC = (k) => memo("wt" + k, () => { const n = 512, c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d"), im = x.createImageData(n, n), a = hex(DYE[k][0]), b = hex(DYE[k][1]); for (let j = 0, q = 0; j < n; j++) for (let i = 0; i < n; i++, q += 4) { const [h, w, t, s] = weave((i + 0.5) / n, (j + 0.5) / n), m = (0.50 + 0.62 * Math.max(0, h - 0.18)) * (0.84 + 0.30 * t), C = w ? b : a; im.data[q] = cl(C[0] * m, 0, 255); im.data[q + 1] = cl(C[1] * m, 0, 255); im.data[q + 2] = cl(C[2] * m, 0, 255); im.data[q + 3] = 255; } x.putImageData(im, 0, 0); return c; });
// the cloth's print: L × W metres, px/m = 512 / TILE
const CL = 0.224, CW = 0.196, PM = 512 / TILE;
const STAR = ["0000010000000", "0001011101000", "0011011101100", "0111101011110", "0011110111100", "1101111111011", "0110111110110"];   // half a Nordic star, mirrored downwards
const clothT = (base, k = 1) => memo("cloth" + base + k, () => {
  const S = PM * k, w = Math.round(CL * S), h = Math.round(CW * S), c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"), mm = S / 1000;
  const pat = (n) => { const p = x.createPattern(tileC(n), "repeat"); p.setTransform(new DOMMatrix().scale(k)); return p; };
  x.fillStyle = pat(base); x.fillRect(0, 0, w, h);
  // uneven dye and wear along the cloth
  for (let i = 0; i < 90; i++) { const X = rnd(i * 1.7) * w, Y = rnd(i * 3.3) * h, r = (10 + 26 * rnd(i * 5)) * mm, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, rnd(i * 9) < 0.5 ? "rgba(255,255,255,0.055)" : "rgba(0,8,30,0.09)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(X - r, Y - r, 2 * r, 2 * r); }
  const ends = (f) => { f((d, t) => [d * mm, 0, t * mm, h]); f((d, t) => [w - (d + t) * mm, 0, t * mm, h]); };
  ends((R) => {
    for (const [d, t, n] of [[13, 1.6, "cream"], [16.2, 0.9, "red"], [18.6, 14.4, "cream"], [34.5, 0.9, "red"], [36.9, 1.6, "cream"]]) { x.fillStyle = pat(n); x.fillRect(...R(d, t)); const q = R(d, t); x.fillStyle = "rgba(0,10,40,0.22)"; x.fillRect(q[0] - 0.12 * mm, 0, 0.24 * mm, h); x.fillRect(q[0] + q[2] - 0.12 * mm, 0, 0.24 * mm, h); }
    // cross-stitched stars, alternating blue and red, a small diamond between
    const q = R(18.6, 14.4), p = 1.0 * mm, cx = q[0] + q[2] / 2, st = 17.4 * mm, col = base === "blue" ? ["#1B4487", "#B0202E"] : ["#8E1524", "#1B4487"];
    const X = (a, b, C) => { for (const [s, o] of [[1, 0.9], [-1, 1]]) { x.strokeStyle = "rgba(20,14,10,0.28)"; x.lineWidth = p * 0.42; x.lineCap = "round"; x.beginPath(); x.moveTo(a - 0.36 * p, b - 0.30 * p * s); x.lineTo(a + 0.40 * p, b + 0.42 * p * s); x.stroke(); x.strokeStyle = C; x.globalAlpha = o; x.lineWidth = p * 0.36; x.beginPath(); x.moveTo(a - 0.38 * p, b - 0.38 * p * s); x.lineTo(a + 0.38 * p, b + 0.38 * p * s); x.stroke(); x.globalAlpha = 1; } };
    for (let i = -1; i * st < h + st; i++) { const cy = (i + 0.5) * st; for (let r = -6; r <= 6; r++) { const row = STAR[Math.abs(r) === 0 ? 6 : 6 - Math.abs(r)]; for (let k2 = 0; k2 < 13; k2++) if (row[k2] === "1") X(cx + (k2 - 6) * p, cy + r * p, col[((i % 2) + 2) % 2]); } for (const [a, b] of [[0, -1], [0, 1], [-1, 0], [1, 0], [0, 0]]) for (const e of [-1, 1]) X(cx + (a + e * 5) * p, cy + st / 2 + b * p, col[((i + 1) % 2 + 2) % 2]); }
  });
  // the hem: folded over 9 mm, its ridge, and a saddle stitch in cream thread
  const hem = 8.6 * mm; for (const [a, b, c2, d] of [[0, 0, hem, h], [w - hem, 0, hem, h], [0, 0, w, hem], [0, h - hem, w, hem]]) { x.fillStyle = "rgba(255,255,255,0.05)"; x.fillRect(a, b, c2, d); }
  const line = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; x.lineCap = "round"; x.strokeStyle = "rgba(0,8,30,0.42)"; x.lineWidth = 0.42 * mm; x.beginPath(); x.moveTo(x0 + uy * 1.5 * mm, y0 + ux * 1.5 * mm); x.lineTo(x1 + uy * 1.5 * mm, y1 + ux * 1.5 * mm); x.stroke(); for (let s = 0; s < L; s += 3.4 * mm) { const a = [x0 + ux * s, y0 + uy * s], b = [x0 + ux * (s + 2.3 * mm), y0 + uy * (s + 2.3 * mm)]; x.strokeStyle = "rgba(0,6,24,0.5)"; x.lineWidth = 0.85 * mm; x.beginPath(); x.moveTo(a[0] + 0.15 * mm, a[1] + 0.22 * mm); x.lineTo(b[0] + 0.15 * mm, b[1] + 0.22 * mm); x.stroke(); x.strokeStyle = "#F4ECD8"; x.lineWidth = 0.62 * mm; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); } };
  const e = 7.2 * mm; line(e, e, w - e, e); line(e, h - e, w - e, h - e); line(e, e, e, h - e); line(w - e, e, w - e, h - e);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 12; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
});
const clothM = (base, k = 1) => memo("clothM" + base + k, () => { const m = new THREE.MeshPhysicalMaterial({ map: clothT(base, k), normalMap: weaveN(), roughness: 0.92, sheen: 0.55, sheenRoughness: 0.55, sheenColor: new THREE.Color(base === "blue" ? "#7FA4DC" : "#D88088"), side: THREE.DoubleSide }); m.normalScale.set(0.85, 0.85); return m; });

// ── the gathered cloth: across the napkin the cloth is a meander of constant length; its span opens from the ring to the ends ──────────────
const J0 = (() => { const t = []; for (let i = 0; i <= 260; i++) { let s = 0; for (let k = 0; k < 200; k++) s += Math.cos((i / 100) * Math.sin((k + 0.5) * 0.0314159)); t.push(s / 200); } return t; })();
const thOf = (r) => { let i = 0; while (i < 239 && J0[i] > r) i++; return i / 100; };
export const plateY = (r, R = 0.128) => (r < R * 0.64 ? 0.0065 : r < R * 0.72 ? 0.0065 + (0.006 * (r - R * 0.64)) / (R * 0.08) : 0.0125 + (0.0073 * (r - R * 0.72)) / (R * 0.265));
const HALF = CL / 2;
const ply = (nu, nv, NF, ph, off, grow, seed) => {
  const rows = []; let prev = 1.6;
  for (let i = 0; i <= nu; i++) {
    const u = (i / nu) * 2 - 1, au = Math.abs(u), sd = u < 0 ? 0 : 7, op = Math.pow(ss(0.05, 1.05, au), 0.85), W = 0.025 + 0.088 * op, th = thOf(W / CW), m = [], h = [];
    let a = 0, b = 0; for (let j = 0; j <= nv; j++) { const v = j / nv, tuck = Math.sin(Math.PI * v), s = 6.283185 * NF * (v + tuck * (0.022 * Math.sin(v * 9 + seed + sd) + 0.010 * Math.sin(u * 3 + v * 14 + seed))) + 1.5708 + ph * tuck, T = th * (1 + 0.16 * Math.sin(v * 11.3 + seed * 2 + sd + u * 0.8)) * Math.sin(s) + 0.14 * au * tuck * Math.sin(v * 23 + seed + sd); m.push(a); h.push(b); a += Math.cos(T) / nv; b += Math.sin(T) / nv; }
    // take out the drift, centre, scale to the span
    const e0 = h[0], e1 = h[nv]; for (let j = 0; j <= nv; j++) h[j] -= e0 + ((e1 - e0) * j) / nv; let lo = 1e9, hi = -1e9, ml = 1e9, mh = -1e9; for (let j = 0; j <= nv; j++) { lo = Math.min(lo, h[j]); hi = Math.max(hi, h[j]); ml = Math.min(ml, m[j]); mh = Math.max(mh, m[j]); }
    const H = 0.0205 + (Math.min(0.0175, (hi - lo) * CW) - 0.0205) * ss(0.08, 0.5, au), q = [];
    for (let j = 0; j <= nv; j++) {
      const v = j / nv, k = (m[j] - ml) / (mh - ml) - 0.5, y = (h[j] - lo) / (hi - lo);
      // inside the ring the bundle is round; outside, the folds lie down on the plate and the ends spring up a little
      const round = 1 - ss(0.10, 0.34, au), env = Math.sqrt(Math.max(0.05, 1 - 4 * k * k * 0.92)), yy = (y - 0.5) * (1 + (env - 1) * round);
      const crease = 0.0007 * (fbm(v * 46 + seed, u * 3 + 9, 3) - 0.5) * (1 - 0.6 * au), x = u * HALF * grow * (1 - 0.15 * Math.pow(2 * k, 2) * op) + 0.0022 * Math.sin(v * 12 + seed) * op, z = k * W;
      const c0 = 0.0218, floor = plateY(Math.hypot(x, z)) + 0.0014, cy = c0 + (floor + 0.5 * H - c0) * Math.pow(ss(0.10, 0.78, au), 0.8);
      q.push([x, cy + yy * H + crease + 0.0035 * ss(0.72, 1, au) * y, z]);
    }
    rows.push(q);
  }
  const N = (i, j) => { const a = rows[Math.max(0, i - 1)][j], b = rows[Math.min(nu, i + 1)][j], c = rows[i][Math.max(0, j - 1)], d = rows[i][Math.min(nv, j + 1)], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = [f[1] * e[2] - f[2] * e[1], f[2] * e[0] - f[0] * e[2], f[0] * e[1] - f[1] * e[0]], l = Math.hypot(...n) || 1; return [n[0] / l, n[1] / l, n[2] / l]; };
  const uv = (i, j) => [i / nu, j / nv], thick = (i, j) => { const e = Math.min((i / nu) * CL, (1 - i / nu) * CL, (j / nv) * CW, (1 - j / nv) * CW); return 0.00055 + 0.00055 * (1 - ss(0.0078, 0.0092, e)); };
  const side = (s) => surf(nu, nv, (u, v) => { const i = Math.round(u * nu), j = Math.round(v * nv), p = rows[i][j], n = N(i, j), t = off + s * thick(i, j); return { p: [p[0] + n[0] * t, p[1] + n[1] * t, p[2] + n[2] * t], t: uv(i, j) }; }, { flip: s < 0 });
  const rim = (n, at) => surf(n, 6, (u, v) => { const [i, j, dx, dz] = at(Math.round(u * n)), p = rows[i][j], nn = N(i, j), a = (v - 0.5) * Math.PI, t = off + thick(i, j) * Math.sin(a), o = thick(i, j) * Math.cos(a) * 1.1; return { p: [p[0] + nn[0] * t + dx * o, p[1] + nn[1] * t, p[2] + nn[2] * t + dz * o], t: uv(i, j) }; });
  return [side(1), side(-1), rim(nv, (k) => [0, k, -1, 0]), rim(nv, (k) => [nu, k, 1, 0]), rim(nu, (k) => [k, 0, 0, -1]), rim(nu, (k) => [k, nv, 0, 1])];
};
// ── the ring: a chased band between two rows of beads ───────────────────────────────────────────────────────────────────────────────
const RR = 0.0150, RW = 0.0225;
const ringM = () => memo("ringM", () => { const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, color: "#FFFFFF", metalness: 1, roughness: 0.27 }); return refl(m, 0.95); });
const ringG = () => memo("ringG", () => { const gold = hex("#D9AE5F"), dk = hex("#6B4718");
  return surf(300, 44, (u, v) => {
    const a = u * 6.283185, w = v * 2 - 1, aw = Math.abs(w); let h = 0, d = 0;
    // laurel: pairs of leaves along a stem, all round
    const n = 18, y = aw / 0.60, s = u * n - 0.66 * y, t = s - Math.floor(s) - 0.5, wd = 0.30 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, y * 1.04))), 0.7), leaf = 1 - Math.pow(t / Math.max(0.01, wd), 2); if (y < 0.97 && leaf > 0) { h = 0.00105 * Math.sqrt(leaf); d = 0.55 * Math.exp(-Math.pow(t / 0.035, 2)); } else d = 1 - ss(0.60, 0.68, aw); if (aw < 0.055) { h = 0.0008; d = 0; }
    const lip = 0.0011 * Math.exp(-Math.pow((aw - 0.97) / 0.06, 2)) + 0.0006 * Math.exp(-Math.pow((aw - 0.68) / 0.035, 2)), R = RR + 0.0008 + h + lip - 0.0004 * d;
    const q = 0.88 + 0.2 * vn(u * 60, v * 9); return { p: [(w * RW) / 2, R * Math.cos(a), R * Math.sin(a)], c: mix3(gold.map((x) => x * q), dk, 0.86 * d + 0.35 * Math.exp(-Math.pow((aw - 0.83) / 0.05, 2))), t: [u, v] };
  }, { wrapU: true, solid: true });
});
const inner = () => memo("ringI", () => surf(80, 2, (u, v) => ({ p: [(v * 2 - 1) * RW * 0.5, (RR + 0.0006) * Math.cos(u * 6.283185), (RR + 0.0006) * Math.sin(u * 6.283185)], c: [176, 136, 70] }), { wrapU: true, flip: true }));
export const Ring = () => <group><M g={ringG()} m={ringM()} /><M g={inner()} m={memo("ringMi", () => { const m = ringM().clone(); m.side = THREE.DoubleSide; return refl(m, 0.8); })} />
  <Inst g={memo("rbead", () => { const g = new THREE.SphereGeometry(0.00098, 12, 8), n = g.attributes.position.count, c = new Float32Array(n * 3), k = new THREE.Color("#E6BE72"); for (let i = 0; i < n; i++) c.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g; })} m={ringM()} list={memo("rbeads", () => { const l = []; for (const s of [-1, 1]) for (let i = 0; i < 54; i++) { const a = (i / 54) * 6.283185; l.push(mat4([s * RW * 0.415, (RR + 0.0013) * Math.cos(a), (RR + 0.0013) * Math.sin(a)])); } return l; })} /></group>;
/** the folded napkin through its ring; lies along x on a plate whose foot is at p. fine: the near one */
export const Napkin = ({ p, ry = 0, color = "blue", fine = true }) => {
  const k = fine ? 1 : 0.25, a = memo("ply" + fine, () => (fine ? ply(92, 160, 4.5, 0, 0.0008, 1, 1.3) : ply(44, 90, 4.5, 0, 0.0008, 1, 1.3))), b = memo("ply2" + fine, () => (fine ? ply(64, 120, 4.5, 0.22, -0.0014, 1.045, 1.3) : null));
  return <group position={[p[0], p[1] + 0.0006, p[2]]} rotation={[0, ry, 0]} scale={0.915}>{a.map((g, i) => <M key={i} g={g} m={clothM(color, k)} />)}{b && b.map((g, i) => <M key={"b" + i} g={g} m={clothM(color, k)} />)}<group position={[0, 0.0226, 0]}><Ring /></group><Blob p={[0, 0.0072, 0.004]} w={0.23} d={0.13} k={0.42} /></group>;
};

// ── the table linen: white damask, stars and laurel wreaths woven in satin (tone on tone), a fine weave under them ─────────────────────────
export const damask = () => memo("damask", () => { const n = 1024, mk = (f, srgb) => { const c = document.createElement("canvas"); c.width = c.height = n; f(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 0.15, 1 / 0.15); t.anisotropy = 12; return t; };
  const figure = (x, ink) => { x.fillStyle = ink; x.strokeStyle = ink; for (const [X, Y] of [[256, 256], [768, 768]]) { for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, r = k % 2 ? 74 : 104; x.beginPath(); x.moveTo(X + r * Math.cos(a), Y + r * Math.sin(a)); x.lineTo(X + 30 * Math.cos(a + 0.39), Y + 30 * Math.sin(a + 0.39)); x.lineTo(X, Y); x.lineTo(X + 30 * Math.cos(a - 0.39), Y + 30 * Math.sin(a - 0.39)); x.fill(); } x.lineWidth = 5; x.beginPath(); x.arc(X, Y, 168, 0, 7); x.stroke(); for (let k = 0; k < 28; k++) for (const e of [-1, 1]) { const a = (k / 28) * 6.283185; x.save(); x.translate(X + 168 * Math.cos(a), Y + 168 * Math.sin(a)); x.rotate(a + Math.PI / 2 + e * 0.75); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(20, -13, 44, 0); x.quadraticCurveTo(20, 13, 0, 0); x.fill(); x.restore(); } } for (const [X, Y] of [[256, 768], [768, 256]]) for (let k = 0; k < 4; k++) { x.save(); x.translate(X, Y); x.rotate((k * Math.PI) / 2); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(26, -34, 0, -86); x.quadraticCurveTo(-26, -34, 0, 0); x.fill(); x.restore(); } };
  const map = mk((x) => { x.fillStyle = "#CDC4B2"; x.fillRect(0, 0, n, n); figure(x, "#EFE9DD"); for (let i = 0; i < n; i += 4) { x.fillStyle = `rgba(120,104,80,${0.05 + 0.05 * rnd(i)})`; x.fillRect(i, 0, 1.6, n); x.fillStyle = `rgba(120,104,80,${0.05 + 0.05 * rnd(i + 9)})`; x.fillRect(0, i, n, 1.6); } }, true), ro = mk((x) => { x.fillStyle = "#F4F4F4"; x.fillRect(0, 0, n, n); figure(x, "#707070"); }, false);
  const m = new THREE.MeshPhysicalMaterial({ map, roughnessMap: ro, roughness: 1, normalMap: weaveN(), sheen: 0.25, sheenRoughness: 0.5, sheenColor: new THREE.Color("#FFFFFF") }); m.normalScale.set(0.25, 0.25); return refl(m, 0.3); });

// ── china ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const china = () => memo("china", () => refl(new THREE.MeshPhysicalMaterial({ color: "#F8F5EC", roughness: 0.20, clearcoat: 1, clearcoatRoughness: 0.04 }), 0.5));
export const goldM = () => memo("goldline", () => refl(new THREE.MeshPhysicalMaterial({ color: "#D2A552", metalness: 1, roughness: 0.24, side: THREE.DoubleSide }), 0.85));
/** the printed border: cobalt with white laurel sprays, eight-point stars and dots; repeats n times round */
const borderT = (n) => memo("border" + n, () => { const w = 1024, h = 192, c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#123A78"); g.addColorStop(0.5, "#1C4F98"); g.addColorStop(1, "#123A78"); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${rnd(i) < 0.5 ? "8,24,66" : "90,140,214"},0.10)`; x.fillRect(rnd(i * 1.3) * w, rnd(i * 2.9) * h, 3 + 14 * rnd(i * 7), 2 + 6 * rnd(i * 3)); }
  x.fillStyle = "#F3F0E6"; x.strokeStyle = "#F3F0E6"; for (let i = 0; i < 32; i++) for (const y of [16, h - 16]) { x.beginPath(); x.arc((i + 0.5) * 32, y, 6, 0, 7); x.fill(); }
  const star = (X, Y, R) => { for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, r = k % 2 ? R * 0.72 : R; x.beginPath(); x.moveTo(X + r * Math.cos(a), Y + r * Math.sin(a)); x.lineTo(X + R * 0.30 * Math.cos(a + 0.39), Y + R * 0.30 * Math.sin(a + 0.39)); x.lineTo(X, Y); x.lineTo(X + R * 0.30 * Math.cos(a - 0.39), Y + R * 0.30 * Math.sin(a - 0.39)); x.closePath(); x.fill(); } };
  for (let q = 0; q < 2; q++) { const X = 256 + q * 512; star(X, h / 2, 54); for (const s of [-1, 1]) { x.lineWidth = 5; x.beginPath(); x.moveTo(X + s * 66, h / 2); x.bezierCurveTo(X + s * 120, h / 2 - 26, X + s * 180, h / 2 + 26, X + s * 226, h / 2); x.stroke(); for (let k = 0; k < 7; k++) for (const e of [-1, 1]) { const u = 82 + k * 21, y0 = h / 2 - 14 * Math.sin(((u - 66) / 160) * 6.283); x.save(); x.translate(X + s * u, y0); x.rotate(s * (e * 0.85)); x.scale(s, 1); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(14, -10, 32, 0); x.quadraticCurveTo(14, 10, 0, 0); x.fill(); x.restore(); } } x.beginPath(); x.arc(X + 256, h / 2, 11, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(n, 1); t.anisotropy = 12; return t; });
export const borderM = (n) => memo("borderM" + n, () => refl(new THREE.MeshPhysicalMaterial({ map: borderT(n), roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide }), 0.5));
export const band = (k, [r0, y0], [r1, y1], sz = 1) => memo("bd" + k, () => surf(160, 3, (u, v) => { const a = u * 6.283185, r = r0 + (r1 - r0) * v; return { p: [r * Math.cos(a), y0 + (y1 - y0) * v, r * Math.sin(a) * sz], t: [u, v] }; }, { wrapU: true }));
export const Plate = ({ p, r = 0.128, shade = 0.5 }) => { const y = (q) => plateY(q, r) + 0.0004 + 0.00045; return <group position={p}>
  <M g={memo("pl" + r, () => orient(lathe([[0, 0.001], [r * 0.6, 0.001], [r * 0.62, 0], [r * 0.66, 0.003], [r * 0.72, 0.009], [r * 0.98, 0.017], [r * 0.997, 0.0182], [r, 0.0190], [r * 0.996, 0.0198], [r * 0.985, 0.0198], [r * 0.72, 0.0125], [r * 0.64, 0.0065], [0, 0.006]], 128)))} m={china()} />
  <M g={band("pb" + r, [r * 0.845, y(r * 0.845)], [r * 0.962, y(r * 0.962)])} m={borderM(8)} /><M g={band("pg" + r, [r * 0.826, y(r * 0.826)], [r * 0.838, y(r * 0.838)])} m={goldM()} /><M g={band("ph" + r, [r * 0.968, y(r * 0.968) + 0.0001], [r * 0.988, y(r * 0.982) + 0.0003])} m={goldM()} />
  <Blob p={[0, 0.0008, 0]} w={r * 2.35} k={shade} /></group>; };
const bowlY = (r, h) => [[0, 0.003], [r * 0.45, 0.003], [r * 0.46, 0], [r * 0.5, 0], [r * 0.52, 0.006], [r * 0.66, h * 0.18], [r * 0.82, h * 0.44], [r * 0.93, h * 0.75], [r * 0.985, h * 0.96], [r * 0.99, h], [r * 0.975, h * 1.012], [r * 0.955, h * 0.99], [r * 0.89, h * 0.74], [r * 0.78, h * 0.46], [r * 0.6, h * 0.22], [0, h * 0.16]];
export const Bowl = ({ r = 0.075, h = 0.055, n = 5 }) => { const rr = (v) => [r * (0.905 + 0.075 * v) + 0.0007, h * (0.66 + 0.27 * v)]; return <group><M g={memo(`bw${r}|${h}`, () => orient(lathe(bowlY(r, h), 112)))} m={china()} />
  <M g={memo(`bwb${r}|${h}`, () => surf(160, 6, (u, v) => { const a = u * 6.283185, y = h * (0.62 + 0.27 * v), k = y / h, q = k < 0.75 ? 0.82 + (0.11 * (k - 0.44)) / 0.31 : 0.93 + (0.055 * (k - 0.75)) / 0.21; return { p: [(r * q + 0.0006) * Math.cos(a), y, (r * q + 0.0006) * Math.sin(a)], t: [u, v] }; }, { wrapU: true }))} m={borderM(n)} />
  <M g={memo(`bwg${r}|${h}`, () => lathe([[r * 0.982 + 0.0006, h * 0.945], [r * 0.990 + 0.0007, h * 0.995], [r * 0.984 + 0.0003, h * 1.008 + 0.0006], [r * 0.974, h * 1.012 + 0.0007], [r * 0.962, h * 1.0 + 0.0006]], 112))} m={goldM()} /><M g={band(`bwf${r}|${h}`, [r * 0.525, 0.0062], [r * 0.545, 0.0075])} m={goldM()} /><Blob p={[0, 0.0008, 0]} w={r * 2.6} k={0.5} /></group>; };
