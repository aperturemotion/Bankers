// @ts-nocheck
// ★ V49 builder B, enriched by builder C (rev 2) — the shop signs of the street, built the way sign makers build them: acrylic light boxes in screwed frames with raised letters, rain caps,
//   wall plates, braces and guy wires; bent neon glass on stand-offs with painted-out returns, porcelain electrode housings, cable loops and a transformer; ribbed paper lanterns; woven curtains that move. Words only from the
//   approved list (Noto Sans JP subset): 映画館 寿司 薬局 カラオケ 書店 喫茶 居酒屋 焼肉 ラーメン 花店 時計 電気 駅 十字路. Vertical setting turns the long-vowel mark.
import React from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { JP } from "../bnx/fonts";
import { T, TN, S, rb, tube, merge, at, M, Inst, mat4, cyl, lathe } from "./c48_kit";
import { raised, neonTube, shine, mk, rbx, Screws, ENVT, once, rept, beadN } from "./c50_kit";

const mc = new Map(); export const memo = (k, fn) => { if (!mc.has(k)) mc.set(k, fn()); return mc.get(k); };
export const BM = (map, k = 1, extra = {}) => memo("BM" + (map?.uuid ?? "") + k + JSON.stringify(extra), () => new THREE.MeshBasicMaterial({ map, color: new THREE.Color(k, k, k), ...extra }));
export const GLOW = (color, k = 1) => memo("GL" + color + k, () => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) }));
/** one glyph, turned if it is the long-vowel mark in a vertical line */
export const glyph = (c, ch, x, y, px, color, { w = 900, vertical = true, stroke = null } = {}) => {
  c.save(); c.translate(x, y); if (ch === "ー" && vertical) { c.rotate(Math.PI / 2); c.scale(1, -1); } c.font = `${w} ${px}px "${JP}"`; c.textAlign = "center"; c.textBaseline = "middle";
  if (stroke) { c.lineJoin = "round"; c.strokeStyle = stroke[0]; c.lineWidth = stroke[1]; c.strokeText(ch, 0, px * 0.04); } c.fillStyle = color; c.fillText(ch, 0, px * 0.04); c.restore();
};
/** where the letters of a light box stand (the flat print and the raised letters share it) */
export const letters = (c, w, h, word, { vertical = true, top = null, stroke = null } = {}, color = "#FFFFFF") => {
  const pad = 0.05 * Math.min(w, h), cs = [...word]; let y0 = pad, y1 = h - pad; if (top) { y0 = h * 0.11; y1 = h * 0.89; }
  if (vertical) { const st = (y1 - y0) / cs.length, px = Math.min(w * 0.82, st * 0.94); cs.forEach((ch, i) => glyph(c, ch, w / 2, y0 + st * (i + 0.5), px, color, { stroke })); }
  else { const st = (w - 2 * pad) / cs.length, px = Math.min(h * 0.80, st * 0.96); cs.forEach((ch, i) => glyph(c, ch, pad + st * (i + 0.5), h / 2, px, color, { vertical: false, stroke })); }
};
/** a light box face: the word down (or along) the acrylic, tube bands behind it, a rim, dirt and drips */
export const boxTex = (word, { bg = "#FFF4DC", fg = "#C0202A", rim = null, top = null, vertical = true, W = 512, H = 1536, stroke = null, seed = 1, foot = null }) => canvasTex(`b49_box_${word}_${bg}_${fg}_${W}_${H}_${rim}_${seed}`, W, H, (c, w, h) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  const n = vertical ? 2 : 3; for (let i = 0; i < n; i++) { const g = vertical ? c.createLinearGradient(w * i / n, 0, w * (i + 1) / n, 0) : c.createLinearGradient(0, h * i / n, 0, h * (i + 1) / n); g.addColorStop(0, "rgba(0,0,0,0.20)"); g.addColorStop(0.5, "rgba(255,255,255,0.28)"); g.addColorStop(1, "rgba(0,0,0,0.20)"); c.fillStyle = g; if (vertical) c.fillRect(w * i / n, 0, w / n, h); else c.fillRect(0, h * i / n, w, h / n); }
  if (top) { c.fillStyle = top; c.fillRect(0, 0, w, h * 0.10); c.fillRect(0, h * 0.90, w, h * 0.10); c.fillStyle = bg; c.fillRect(w * 0.06, h * 0.082, w * 0.88, h * 0.006); c.fillRect(w * 0.06, h * 0.912, w * 0.88, h * 0.006); }
  // the tubes behind the acrylic: their ends are darker, the sheet is brightest over the glass
  if (vertical) for (const y of [0, h]) { const g = c.createLinearGradient(0, y, 0, y ? h * 0.90 : h * 0.10); g.addColorStop(0, "rgba(60,30,20,0.42)"); g.addColorStop(1, "rgba(60,30,20,0)"); c.fillStyle = g; c.fillRect(0, y ? h * 0.9 : 0, w, h * 0.1); }
  c.save(); c.shadowColor = "rgba(40,14,10,0.62)"; c.shadowBlur = Math.min(w, h) * 0.035; c.shadowOffsetX = Math.min(w, h) * 0.012; c.shadowOffsetY = Math.min(w, h) * 0.022; letters(c, w, h, word, { vertical, top, stroke }, fg); c.restore();
  if (rim) { c.strokeStyle = rim; c.lineWidth = 0.035 * Math.min(w, h); c.strokeRect(c.lineWidth * 0.9, c.lineWidth * 0.9, w - c.lineWidth * 1.8, h - c.lineWidth * 1.8); const q = c.lineWidth; c.lineWidth = q * 0.22; c.strokeRect(q * 2.0, q * 2.0, w - q * 4, h - q * 4); }
  for (let i = 0; i < 26; i++) { const x = rnd(seed * 7 + i * 3.1) * w, y = h - h * 0.10 * rnd(i * 1.9) ** 2; c.fillStyle = `rgba(30,20,18,${0.5 * rnd(i * 2 + seed)})`; c.beginPath(); c.ellipse(x, y, 2 + 3 * rnd(i), 1.6, 0, 0, 7); c.fill(); }
  for (let i = 0; i < 70; i++) { const x = rnd(seed * 3 + i) * w, y = rnd(seed * 5 + i * 2.1) * h * 0.5, L = h * (0.05 + 0.25 * rnd(i * 3.3 + seed)); const g = c.createLinearGradient(0, y, 0, y + L); g.addColorStop(0, "rgba(40,30,24,0)"); g.addColorStop(0.3, `rgba(40,30,24,${0.05 + 0.09 * rnd(i)})`); g.addColorStop(1, "rgba(40,30,24,0)"); c.fillStyle = g; c.fillRect(x, y, 1.5 + 5 * rnd(i * 1.7), L); }
  const e = c.createLinearGradient(0, h * 0.94, 0, h); e.addColorStop(0, "rgba(30,20,16,0)"); e.addColorStop(1, "rgba(30,20,16,0.5)"); c.fillStyle = e; c.fillRect(0, h * 0.94, w, h * 0.06);
});
const steelM = () => shine(TN("rusty_painted_metal", 0.8, "#4A4C58", { rough: 0.62, metal: 0.45, ns: 0.7 }), 1.1);
const aluM = () => shine(TN("Metal009", 0.3, "#A9B0BE", { metal: 1, rough: 0.6, ns: 0.25 }), 1.5);
const rodBetween = (a, b, r, n = 8) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), n); g.applyMatrix4(new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); return g; };
/** what every hanging sign needs: case, lips, corner plates, a folded rain cap, two arms with wall plates and braces, guy wires with turnbuckles, a feed cable to a junction box.
 *  side = which way the wall is; gap = clear space between the case and the wall */
const signBody = (w, h, d, side, gap, joints, low = null) => once(`sb${w}|${h}|${d}|${side}|${gap}|${joints.join()}|${low}`, () => {
  const c = [], a = [], k = [], sc = [], bo = [], X = side * (w / 2 + gap); c.push(rbx(w - 0.012, h - 0.012, d * 0.80, 0.010));
  for (const z of [-1, 1]) { const Z = z * (d / 2 - 0.012); c.push(rbx(0.034, h, 0.030, 0.005, [-w / 2 + 0.017, 0, Z]), rbx(0.034, h, 0.030, 0.005, [w / 2 - 0.017, 0, Z]), rbx(w, 0.034, 0.030, 0.005, [0, h / 2 - 0.017, Z]), rbx(w, 0.034, 0.030, 0.005, [0, -h / 2 + 0.017, Z])); }
  const zf = d / 2 + 0.003; for (const y of joints) { a.push(rbx(w - 0.066, 0.014, 0.007, 0.002, [0, y, d / 2 + 0.001])); for (const q of [-0.4, 0, 0.4]) sc.push(mat4([q * w, y, d / 2 + 0.0044], [0, 0, q * 5], [0.9, 0.9, 0.9])); }
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { a.push(rbx(0.085, 0.030, 0.004, 0.0015, [x * (w / 2 - 0.0435), y * (h / 2 - 0.017), zf + 0.002]), rbx(0.030, 0.085, 0.004, 0.0015, [x * (w / 2 - 0.017), y * (h / 2 - 0.0435), zf + 0.002])); for (const [u, v] of [[0.017, 0.017], [0.070, 0.017], [0.017, 0.070]]) sc.push(mat4([x * (w / 2 - u), y * (h / 2 - v), zf + 0.004], [0, 0, x + y], [1.1, 1.1, 1.1])); }
  // side ribs and the vents under the cap
  for (const x of [-1, 1]) for (let y = -h / 2 + 0.3; y < h / 2 - 0.1; y += 0.42) c.push(rbx(0.010, 0.030, d * 0.76, 0.003, [x * (w / 2 - 0.002), y, 0]));
  c.push(rbx(w + 0.075, 0.012, d + 0.09, 0.004, [0, h / 2 + 0.030, 0]), rbx(w + 0.075, 0.030, 0.006, 0.002, [0, h / 2 + 0.020, d / 2 + 0.045]), rbx(w + 0.075, 0.030, 0.006, 0.002, [0, h / 2 + 0.020, -d / 2 - 0.045]), rbx(0.03, 0.03, d * 0.7, 0.004, [-w * 0.36, h / 2 + 0.010, 0]), rbx(0.03, 0.03, d * 0.7, 0.004, [w * 0.36, h / 2 + 0.010, 0]));
  if (gap > 0.04) for (const q of [-1, 1]) { const y = q < 0 && low !== null ? low : q * (h / 2 - 0.22); k.push(rbx(gap + 0.05, 0.045, 0.045, 0.004, [side * (w / 2 + gap / 2 - 0.01), y, 0]), rbx(0.012, 0.17, 0.15, 0.003, [X - side * 0.008, y, 0]), rbx(0.012, 0.10, 0.10, 0.003, [side * (w / 2 + 0.006), y, 0]), rodBetween([side * (w / 2 + gap * 0.25), y - 0.02, 0], [X - side * 0.012, y - Math.min(0.20, gap + 0.05), 0], 0.010)); for (const u of [-1, 1]) for (const v of [-1, 1]) bo.push(mat4([X - side * 0.014, y + v * 0.06, u * 0.05], [0, -side * Math.PI / 2, 0], [0.9, 0.9, 0.9])); }
  // two guy wires from the outer top corner back to the wall, a turnbuckle on each
  for (const z of [-1, 1]) { const A = [-side * w * 0.42, h / 2 + 0.035, z * d * 0.3], B = [X, h / 2 + 0.55, z * 0.30]; k.push(rodBetween(A, B, 0.0042, 6)); const m = (t) => A.map((v, i) => v + (B[i] - v) * t); k.push(rodBetween(m(0.42), m(0.50), 0.010, 8)); }
  const jy = low === null ? -h / 2 + 0.06 : h / 2 - 0.22 - low < 0.5 ? h / 2 - 0.055 : low + 0.20, j = [X - side * 0.035, jy, 0.02]; k.push(rbx(0.07, 0.13, 0.11, 0.008, j));
  const feed = low !== null ? [[side * (w / 2 - 0.004), jy, 0.03], [side * (w / 2 + gap * 0.35), jy - 0.04, 0.05], [X - side * 0.07, jy - 0.02, 0.03], j] : [[side * w * 0.44, -h / 2 + 0.01, 0.03], [side * (w / 2 + gap * 0.3), -h / 2 - 0.10, 0.05], [X - side * 0.07, -h / 2 - 0.05, 0.03], j];
  const cab = [tube(feed, 0.0085, 22, 7), tube([j, [j[0], j[1] + 0.4, 0.05], [j[0] + side * 0.015, j[1] + h * 0.6, 0.04], [j[0] + side * 0.015, j[1] + h + 0.8, 0.05]], 0.0085, 22, 7)];
  return { c: merge(c), a: a.length ? merge(a) : null, k: merge(k), cab: merge(cab), sc, bo };
});
const jointsOf = (word, h, top) => { const n = [...word].length, y0 = top ? 0.11 : 0.05, L = []; if (n < 2 || h < 1.4) return L; for (let i = 1; i < n; i++) L.push(h / 2 - 0.0375 - (h - 0.075) * (y0 + (1 - 2 * y0) * i / n)); return L; };
/** a projecting light box: centre p, faces ±z, on two arms back to the wall (side −1 left wall, 1 right wall). bulbs: a run of warm lamps round the lip */
export const BladeBox = ({ p, w = 0.7, h = 2.6, d = 0.24, word, o = {}, k = 1.25, side = 1, ry = 0, hw = 2.1, bulbs = false, rw = 448, low = null }) => {
  const gap = hw - Math.abs(p[0]) - w / 2, fw = w - 0.066, fh = h - 0.066, H = Math.round(rw * h / w), B = signBody(w, h, d, side, gap, jointsOf(word, h, o.top), low === null ? null : low - p[1]), tex = boxTex(word, { ...o, W: rw, H }), R = raised(`bl${word}${w}${h}${o.fg}`, { w: fw, h: fh, th: 0.020, n: 7, W: rw, H, draw: (c, a, b) => letters(c, a, b, word, o), top: o.fg ?? "#C0202A", k: k * 0.96, side: 0.34 });
  const bl = bulbs ? once(`bb${w}|${h}`, () => { const L = [], nx = Math.round(w / 0.115), ny = Math.round(h / 0.115); for (let i = 0; i <= nx; i++) for (const y of [-1, 1]) L.push([-w / 2 + 0.017 + (w - 0.034) * i / nx, y * (h / 2 - 0.017)]); for (let i = 1; i < ny; i++) for (const x of [-1, 1]) L.push([x * (w / 2 - 0.017), -h / 2 + 0.017 + (h - 0.034) * i / ny]); return { b: L.map(([x, y]) => mat4([x, y, d / 2 + 0.026])), s: L.map(([x, y]) => mat4([x, y, d / 2 + 0.012], [Math.PI / 2, 0, 0])) }; }) : null;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={B.c} material={steelM()} />{B.a && <mesh geometry={B.a} material={aluM()} />}<mesh geometry={B.k} material={steelM()} /><mesh geometry={B.cab} material={S("#15151B", 0.7)} /><Screws list={B.sc} />{gap > 0.04 && <Screws list={B.bo} bolt />}
      <mesh geometry={memo(`pl${w}|${h}`, () => new THREE.PlaneGeometry(fw, fh))} material={BM(tex, k)} position={[0, 0, d / 2 - 0.007]} /><mesh geometry={R.g} material={R.m} position={[0, 0, d / 2 - 0.0066]} userData={{ noShadow: true }} />
      {bl && <Inst g={memo("bsoc", () => new THREE.CylinderGeometry(0.013, 0.016, 0.016, 10))} m={aluM()} list={bl.s} />}{bl && <Inst g={memo("bbul", () => new THREE.SphereGeometry(0.0135, 10, 8))} m={GLOW("#FFDFA0", 2.1)} list={bl.b} ns />}
    </group>
  );
};
// ── neon tubes: katakana written as bent glass (stroke centre lines in a unit square, y down) ─────────────────────────────────────────
const K = {
  "カ": [[[0.12, 0.30], [0.86, 0.30], [0.81, 0.80], [0.74, 0.92], [0.58, 0.88]], [[0.47, 0.06], [0.45, 0.42], [0.34, 0.70], [0.12, 0.94]]],
  "ラ": [[[0.2, 0.12], [0.8, 0.12]], [[0.12, 0.38], [0.88, 0.38], [0.79, 0.64], [0.60, 0.84], [0.34, 0.95]]],
  "オ": [[[0.1, 0.30], [0.9, 0.30]], [[0.60, 0.06], [0.60, 0.80], [0.56, 0.92], [0.44, 0.90]], [[0.57, 0.33], [0.38, 0.62], [0.10, 0.82]]],
  "ケ": [[[0.34, 0.06], [0.26, 0.30], [0.10, 0.52]], [[0.27, 0.29], [0.92, 0.29]], [[0.63, 0.30], [0.57, 0.64], [0.32, 0.94]]],
  "メ": [[[0.78, 0.08], [0.60, 0.52], [0.14, 0.92]], [[0.26, 0.34], [0.56, 0.56], [0.86, 0.82]]],
  "ン": [[[0.14, 0.16], [0.40, 0.33]], [[0.14, 0.90], [0.52, 0.76], [0.88, 0.28]]],
  "ー": [[[0.52, 0.08], [0.50, 0.92]]],
};
const poly = (pts, r) => { const G = []; for (let i = 0; i < pts.length - 1; i++) { const a = new THREE.Vector3(...pts[i]), b = new THREE.Vector3(...pts[i + 1]), d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), 10, 1, true); g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); G.push(g); } for (const p of pts) { const s = new THREE.SphereGeometry(r, 10, 8); s.translate(...p); G.push(s); } return merge(G); };
export const NeonBlade = ({ p, word = "カラオケ", cell = 0.62, color = "#FF3FA4", border = "#35E0FF", side = 1, hw = 2.1 }) => {
  const cs = [...word], w = cell + 0.20, h = cs.length * cell + 0.26, gap = hw - Math.abs(p[0]) - w / 2, X = (x) => (x - 0.5) * cell * 0.92, Y = (i, y) => h / 2 - 0.13 - (i + 0.03 + y * 0.94) * cell;
  // glass at z = 0; every stroke turns back into the panel at both ends: black-painted return, porcelain housing; a clear stand-off holds long runs in the middle
  const B = memo("nb5" + word + cell, () => { const L = [], bk = [], po = [], gs = [], hv = []; cs.forEach((ch, i) => (K[ch] || []).forEach((q) => { const P = q.map(([x, y]) => [X(x), Y(i, y), 0]); L.push(poly(P, 0.0125)); L.push(poly(P.map(([x, y]) => [x + 0.030, y - 0.022, -0.004]), 0.0085));
      [P[0], P[P.length - 1]].forEach(([x, y]) => { const g = new THREE.CylinderGeometry(0.0132, 0.0132, 0.048, 10); g.rotateX(Math.PI / 2); g.translate(x, y, -0.026); bk.push(g); const s = new THREE.SphereGeometry(0.0140, 10, 8); s.translate(x, y, -0.001); bk.push(s); const c = new THREE.CylinderGeometry(0.019, 0.022, 0.026, 14); c.rotateX(Math.PI / 2); c.translate(x, y, -0.046); po.push(c); });
      for (let n = 0; n < P.length - 1; n++) { const A = P[n], C = P[n + 1]; if (Math.hypot(C[0] - A[0], C[1] - A[1]) > cell * 0.3) { const g = new THREE.CylinderGeometry(0.0045, 0.0075, 0.045, 8); g.rotateX(Math.PI / 2); g.translate((A[0] + C[0]) / 2, (A[1] + C[1]) / 2, -0.034); gs.push(g); } }
      const e = P[P.length - 1]; hv.push(tube([[e[0], e[1], -0.036], [e[0] * 0.6 - side * 0.05, e[1] - 0.06, -0.040], [side * (w / 2 - 0.085), e[1] - 0.10, -0.044]], 0.0046, 10, 5)); }));
    hv.push(tube([[side * (w / 2 - 0.085), h / 2 - 0.2, -0.044], [side * (w / 2 - 0.082), 0, -0.043], [side * (w / 2 - 0.085), -h / 2 + 0.12, -0.044]], 0.0062, 14, 6));
    const a = w / 2 - 0.045, b = h / 2 - 0.045, r = 0.05, C = []; for (const [x, y, t] of [[a - r, b - r, 0], [-a + r, b - r, 1], [-a + r, -b + r, 2], [a - r, -b + r, 3]]) for (let i = 0; i <= 5; i++) { const u = (t + i / 5) * Math.PI / 2; C.push([x + r * Math.cos(u), y + r * Math.sin(u), 0]); } C.push(C[0]);
    const lip = merge([rbx(0.030, h + 0.02, 0.05, 0.006, [-w / 2, 0, 0.092]), rbx(0.030, h + 0.02, 0.05, 0.006, [w / 2, 0, 0.092]), rbx(w + 0.02, 0.030, 0.05, 0.006, [0, h / 2, 0.092]), rbx(w + 0.02, 0.030, 0.05, 0.006, [0, -h / 2, 0.092]), rbx(w + 0.10, 0.012, 0.30, 0.004, [0, h / 2 + 0.045, 0.02])]);
    // the transformer on the wall side, ribbed, with its bushings
    const tr = [rbx(0.15, 0.24, 0.16, 0.008, [0, 0, 0])]; for (let i = 0; i < 7; i++) tr.push(rbx(0.156, 0.010, 0.168, 0.002, [0, -0.09 + i * 0.03, 0])); const bu = [-0.04, 0.04].map((x) => at(lathe([[0.016, 0], [0.018, 0.01], [0.011, 0.016], [0.016, 0.024], [0.010, 0.032], [0.013, 0.040], [0, 0.044]], 14), [x, 0.12, 0]));
    return { t: merge(L), bk: merge(bk), po: merge(po), gs: merge(gs), hv: merge(hv), b: poly(C, 0.0100), lip, tr: merge(tr), bu: merge(bu) }; });
  const back = canvasTex("b50_nb" + word, 512, Math.round(512 * h / w), (c, W, H) => { c.fillStyle = "#100E1A"; c.fillRect(0, 0, W, H); const m = W / w, CX = (x) => W / 2 + X(x) * m, CY = (i, y) => (h / 2 - Y(i, y)) * m;
    // painted under the glass: the word again in dull enamel, so the sign still reads when it is off; seams and rivets of the sheet; rust below the fixings
    for (let y = 0; y < H; y += H / (cs.length * 2)) { c.fillStyle = "rgba(0,0,0,0.6)"; c.fillRect(0, y, W, 2); c.fillStyle = "rgba(160,160,190,0.12)"; c.fillRect(0, y + 2, W, 1.5); for (let x = 20; x < W; x += 47) { c.fillStyle = "rgba(170,170,200,0.28)"; c.beginPath(); c.arc(x, y + 12, 3, 0, 7); c.fill(); } }
    const st = (lw, col) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round"; c.lineJoin = "round"; cs.forEach((ch, i) => (K[ch] || []).forEach((q) => { c.beginPath(); q.forEach(([x, y], j) => { j ? c.lineTo(CX(x), CY(i, y)) : c.moveTo(CX(x), CY(i, y)); }); c.stroke(); })); }; st(cell * m * 0.150, "rgba(255,240,226,0.16)"); st(cell * m * 0.125, new THREE.Color(color).multiplyScalar(0.22).getStyle());
    for (const [bl, a] of [[70, 0.85], [26, 0.9]]) { c.save(); c.shadowColor = color; c.shadowBlur = bl; c.globalAlpha = 0.42 * a; st(9, color); c.shadowColor = border; c.strokeStyle = border; c.lineWidth = 6; c.strokeRect(0.045 * m, 0.045 * m, W - 0.09 * m, H - 0.09 * m); c.restore(); }
    for (let i = 0; i < 60; i++) { const x = rnd(i * 2) * W, y = rnd(i * 3.3) * H, L = 30 + 160 * rnd(i * 5), g = c.createLinearGradient(0, y, 0, y + L); g.addColorStop(0, `rgba(150,84,50,${0.35 * rnd(i)})`); g.addColorStop(1, "rgba(150,84,50,0)"); c.fillStyle = g; c.fillRect(x, y, 2 + 3 * rnd(i * 3), L); } });
  return (
    <group position={p}>
      <mesh geometry={memo("nbx" + word + cell, () => rbx(w, h, 0.16, 0.012))} material={shine(S("#1A1824", 0.42, 0.6), 1.1)} /><mesh geometry={B.lip} material={steelM()} />
      <mesh position={[0, 0, 0.0815]} material={BM(back, 1.15)}><planeGeometry args={[w - 0.012, h - 0.012]} /></mesh>
      <group position={[0, 0, 0.140]}><mesh geometry={B.t} material={neonTube(color)} userData={{ noShadow: true }} /><mesh geometry={B.bk} material={S("#0C0B10", 0.35)} /><mesh geometry={B.po} material={shine(S("#E9E6DE", 0.25), 1)} /><mesh geometry={B.gs} material={shine(S("#C9DCE6", 0.08), 2)} /><mesh geometry={B.hv} material={S("#0D0C11", 0.6)} /></group>
      <mesh geometry={B.b} material={neonTube(border)} position={[0, 0, 0.126]} userData={{ noShadow: true }} />
      {gap > 0.17 && <group position={[side * (w / 2 + 0.085), -h * 0.26, 0]}><mesh geometry={B.tr} material={steelM()} /><mesh geometry={B.bu} material={shine(S("#E9E6DE", 0.25), 1)} /></group>}
      {[-1, 0.2].map((q) => <mesh key={q} geometry={rb(Math.max(0.05, gap + 0.06), 0.045, 0.045, 0.004)} material={steelM()} position={[side * (w / 2 + gap / 2), -q * (h / 2 - 0.25), 0]} />)}
    </group>
  );
};
export const neonM = (color) => memo("nm" + color, () => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).lerp(new THREE.Color("#FFFFFF"), 0.45).multiplyScalar(1.9) }));
// ── a red paper lantern: washi drawn tight over bamboo hoops (the paper sinks between them), lacquered caps with a brass ring, a wire bail, a silk tassel, a word down its belly ──────
const HOOPS = 17, LH = 0.52, lanR = (t) => 0.168 * (1 - Math.pow(Math.abs(2 * t - 1), 3.0) * 0.52);
const lanG = (lo) => memo("lanG5" + lo, () => { const P = [], N = HOOPS * (lo ? 4 : 6); for (let i = 0; i <= N; i++) { const t = i / N, u = (t * HOOPS) % 1; P.push(new THREE.Vector2(lanR(t) - 0.0062 * Math.sin(Math.PI * u) ** 0.8, (t - 0.5) * LH)); } return new THREE.LatheGeometry(P, lo ? 24 : 40, Math.PI * 1.5); });   // the painted word faces ±z, down the street
const lanHoops = (lo) => memo("lanHp" + lo, () => merge(Array.from({ length: HOOPS - 1 }, (_, i) => { const t = (i + 1) / HOOPS, g = new THREE.TorusGeometry(lanR(t) + 0.0006, 0.0017, lo ? 3 : 4, lo ? 22 : 36); g.rotateX(Math.PI / 2); g.translate(0, (t - 0.5) * LH, 0); return g; })));
export const lanTex = (word, bg = "#D3221C", fg = "#1A0F0E") => canvasTex("b50_lan" + word + bg, 1536, 1024, (c, w, h) => {
  const B = new THREE.Color(bg), hot = B.clone().lerp(new THREE.Color("#FFB25A"), 0.55); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, B.clone().multiplyScalar(0.42).getStyle()); g.addColorStop(0.20, B.clone().multiplyScalar(0.85).getStyle()); g.addColorStop(0.46, hot.getStyle()); g.addColorStop(0.72, B.getStyle()); g.addColorStop(1, B.clone().multiplyScalar(0.36).getStyle()); c.fillStyle = g; c.fillRect(0, 0, w, h);
  // the paper: long fibres, clouds of pulp, glued seams, two mended spots, old water marks
  for (let i = 0; i < 90; i++) { const x = rnd(i * 3.1) * w, y = rnd(i * 5.7) * h, r = 40 + 130 * rnd(i * 2.3), q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, i % 2 ? "rgba(255,190,120,0.10)" : "rgba(80,4,0,0.12)"); q.addColorStop(1, "rgba(80,4,0,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 1700; i++) { const x = rnd(i * 1.7) * w, y = rnd(i * 2.9) * h, L = 14 + 60 * rnd(i * 4.3), t = (rnd(i * 6.1) - 0.5) * 1.6; c.strokeStyle = i % 3 ? `rgba(255,205,150,${0.05 + 0.13 * rnd(i)})` : `rgba(90,8,0,${0.05 + 0.12 * rnd(i)})`; c.lineWidth = 0.8 + 1.2 * rnd(i * 9); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L / 2, y + t * L * 0.4, x + L, y + t * L * 0.3); c.stroke(); }
  for (let i = 0; i < 8; i++) { c.fillStyle = "rgba(70,6,0,0.22)"; c.fillRect((i + 0.5) * w / 8, 0, 7, h); c.fillStyle = "rgba(255,200,150,0.16)"; c.fillRect((i + 0.5) * w / 8 + 7, 0, 3, h); }
  for (let i = 0; i < 26; i++) { const x = rnd(i * 13) * w, L = h * (0.15 + 0.4 * rnd(i * 3)), q = c.createLinearGradient(0, 0, 0, L); q.addColorStop(0, `rgba(60,10,4,${0.35 * rnd(i)})`); q.addColorStop(1, "rgba(60,10,4,0)"); c.fillStyle = q; c.fillRect(x, 0, 6 + 22 * rnd(i * 7), L); }
  const cs = [...word]; for (const cx of [0.25, 0.75]) { const st = h * 0.80 / cs.length, px = Math.min(w * 0.17, st * 1.0); c.save(); c.shadowColor = "rgba(40,0,0,0.6)"; c.shadowBlur = 7; cs.forEach((ch, i) => glyph(c, ch, w * cx, h * 0.10 + st * (i + 0.5), px, fg)); c.restore(); }
  c.globalAlpha = 0.9; for (const y of [0.030, 0.945]) { c.fillStyle = "#1A0F0E"; c.fillRect(0, h * y, w, h * 0.024); c.fillStyle = "#D9A441"; c.fillRect(0, h * (y + (y < 0.5 ? 0.030 : -0.012)), w, h * 0.006); } c.globalAlpha = 1;
  for (let i = 0; i < HOOPS; i++) { const y = h * i / HOOPS; const q = c.createLinearGradient(0, y - 9, 0, y + 9); q.addColorStop(0, "rgba(60,4,0,0)"); q.addColorStop(0.5, "rgba(60,4,0,0.50)"); q.addColorStop(1, "rgba(60,4,0,0)"); c.fillStyle = q; c.fillRect(0, y - 9, w, 18); c.fillStyle = "rgba(255,214,160,0.13)"; c.fillRect(0, y + h / HOOPS * 0.32, w, h / HOOPS * 0.34); } });
export const Lantern = ({ p, word = "居酒屋", s = 1, f = 0, seed = 0, bg, k = 1.2 }) => {
  const t = lanTex(word, bg), m = memo("lanM" + t.uuid + k, () => new THREE.MeshStandardMaterial({ map: t, color: "#8A7A74", roughness: 0.7, emissive: new THREE.Color(k * 0.92, k * 0.92, k * 0.92), emissiveMap: t }));
  return (
    <group position={p} rotation={[0.022 * Math.sin(f / 19 + seed), 0.3 * Math.sin(seed * 3.1) + 0.05 * Math.sin(f / 31 + seed), 0.034 * Math.sin(f / 23 + seed * 2)]} scale={s}>
      <mesh geometry={lanG(p[2] < -6)} material={m} position={[0, -0.375, 0]} userData={{ noShadow: false }} /><mesh geometry={lanHoops(p[2] < -6)} material={S("#5E1A10", 0.7)} position={[0, -0.375, 0]} />
      <mesh geometry={memo("lanCp", () => merge([-0.110, -0.640].map((y, i) => at(lathe([[0.070, -0.022], [0.088, -0.020], [0.092, -0.012], [0.088, -0.004], [0.090, 0.006], [0.084, 0.016], [0.058, 0.020], [0.050, 0.014]], 30), [0, y, 0], [i ? Math.PI : 0, 0, 0]))))} material={mk("lac", { color: "#15100F", roughness: 0.2, clearcoat: 1 })} />
      <mesh geometry={memo("lanBr", () => merge([-0.112, -0.638].map((y) => { const g = new THREE.TorusGeometry(0.0915, 0.0032, 6, 36); g.rotateX(Math.PI / 2); g.translate(0, y, 0); return g; }).concat([tube([[-0.080, -0.10, 0], [-0.070, -0.045, 0], [0, -0.018, 0], [0.070, -0.045, 0], [0.080, -0.10, 0]], 0.0028, 20, 6), tube([[0, 0.022, 0], [0.008, 0.008, 0], [0.004, -0.010, 0], [0, -0.018, 0]], 0.0030, 10, 6)])))} material={mk("lanBrass", { color: "#C99A45", metalness: 1, roughness: 0.3, envMapIntensity: 1.6 }, false)} />
      <mesh geometry={memo("lanTs", () => { const L = [at(cyl(0.0035, 0.0035, 0.05, 6), [0, -0.685, 0]), at(new THREE.SphereGeometry(0.013, 12, 8), [0, -0.712, 0])]; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = 0.012; L.push(tube([[r * 0.6 * Math.cos(a), -0.718, r * 0.6 * Math.sin(a)], [r * Math.cos(a), -0.76, r * Math.sin(a)], [r * 1.35 * Math.cos(a), -0.80 - 0.006 * rnd(i), r * 1.35 * Math.sin(a)]], 0.0026, 4, 4)); } return merge(L); })} material={S("#9E1C18", 0.75)} />
    </group>
  );
};
// ── a shop curtain (noren): hemmed cloth strips on a bamboo rod by loops, a word one letter to a strip. The strips swing and ripple in the wind (positions from f alone) ──────────────
export const Noren = ({ p, ry = 0, w = 1.6, h = 0.56, word = "寿司", bg = "#1D3A74", fg = "#F6EEDC", f = 0 }) => {
  const n = [...word].length, NX = 14, NY = 12, tex = canvasTex("b50_nor" + word + bg, 1536, Math.round(1536 * h / w), (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); for (let i = 0; i < W; i += 3) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${0.03 + 0.05 * rnd(i * 3)})`; c.fillRect(i, 0, 1.5, H); } for (let i = 0; i < H; i += 3) { c.fillStyle = `rgba(${rnd(i * 5) < 0.5 ? "0,0,0" : "255,255,255"},${0.03 + 0.05 * rnd(i * 7)})`; c.fillRect(0, i, W, 1.5); }
    const v = c.createLinearGradient(0, 0, 0, H); v.addColorStop(0, "rgba(0,0,0,0.30)"); v.addColorStop(0.25, "rgba(0,0,0,0)"); v.addColorStop(0.8, "rgba(255,255,255,0.05)"); v.addColorStop(1, "rgba(0,0,0,0.28)"); c.fillStyle = v; c.fillRect(0, 0, W, H);
    c.fillStyle = fg; c.globalAlpha = 0.92; c.fillRect(0, H * 0.105, W, H * 0.014); c.fillRect(0, H * 0.865, W, H * 0.040); c.fillRect(0, H * 0.925, W, H * 0.012); c.globalAlpha = 1; [...word].forEach((ch, i) => glyph(c, ch, W * (i + 0.5) / n, H * 0.49, Math.min(H * 0.70, W / n * 0.84), fg, { vertical: false }));
    c.strokeStyle = "rgba(255,255,255,0.30)"; c.lineWidth = 2; c.setLineDash([9, 7]); for (let i = 0; i < n; i++) c.strokeRect(W * i / n + 14, 6, W / n - 28, H - 16); c.setLineDash([]); });
  const G = memo(`nor5${w}|${h}|${n}|${word}`, () => { const L = []; for (let i = 0; i < n; i++) { const a = -w / 2 + w * i / n + 0.007, b = -w / 2 + w * (i + 1) / n - 0.007, g = new THREE.PlaneGeometry(b - a, h, NX, NY); g.translate((a + b) / 2, -h / 2, 0); const P = g.attributes.position, U = g.attributes.uv; for (let j = 0; j < P.count; j++) U.setXY(j, P.getX(j) / w + 0.5, 1 + P.getY(j) / h); L.push(g); } const g = merge(L), q = g.attributes.position, u1 = new Float32Array(q.count * 2); for (let j = 0; j < q.count; j++) { u1[j * 2] = q.getX(j); u1[j * 2 + 1] = q.getY(j); } g.setAttribute("uv1", new THREE.BufferAttribute(u1, 2)); g.userData.r = q.array.slice(); return g; });
  const per = (NX + 1) * (NY + 1), P = G.attributes.position, R = G.userData.r, T0 = f / 30; for (let j = 0; j < P.count; j++) { const i = Math.floor(j / per), x = R[j * 3], y = R[j * 3 + 1], t = -y / h, gust = 0.55 + 0.45 * Math.sin(T0 * 0.9 + p[2] * 0.7), sw = (0.075 + 0.055 * Math.sin(T0 * 1.7 + i * 0.9 + p[2])) * gust; P.setXYZ(j, x + 0.010 * t * Math.sin(T0 * 1.3 + i * 2), y + 0.10 * sw * t, (0.012 + 0.020 * t) * Math.sin(x * 24 + i * 2.1 - T0 * 2.2) * Math.min(1, t * 3) + sw * t * t + 0.012 * t * Math.sin(t * 7 - T0 * 4.6 + i)); } P.needsUpdate = true; G.computeVertexNormals();
  return <group position={p} rotation={[0, ry, 0]}><mesh geometry={G} frustumCulled={false} material={memo("norM5" + tex.uuid, () => { const m = T("rough_linen", 0.16, { plain: true, pk: "nor" + tex.uuid, ns: 0.8 }); m.map = tex; m.normalMap.channel = 1; m.roughnessMap = null; m.roughness = 0.92; m.side = THREE.DoubleSide; m.emissive = new THREE.Color("#FFFFFF"); m.emissiveMap = tex; m.emissiveIntensity = 0.30; m.needsUpdate = true; return m; })} />
    <mesh geometry={memo("nor5R" + w + n, () => { const L = [], g = new THREE.CylinderGeometry(0.0135, 0.0145, w + 0.22, 14); g.rotateZ(Math.PI / 2); g.translate(0, 0.022, 0); L.push(g); for (let x = -w / 2 - 0.02; x < w / 2 + 0.05; x += 0.31) { const k = new THREE.TorusGeometry(0.0145, 0.0026, 6, 16); k.rotateY(Math.PI / 2); k.translate(x, 0.022, 0); L.push(k); } for (const q of [-1, 1]) { const s = new THREE.SphereGeometry(0.021, 12, 8); s.translate(q * (w / 2 + 0.115), 0.022, 0); L.push(s); } return merge(L); })} material={T("plank_flooring_04", 0.4, { color: "#E0B878" })} />
    <mesh geometry={memo("nor5L" + w + n, () => { const L = []; for (let i = 0; i < n * 3; i++) { const x = -w / 2 + w * (i + 0.5) / (n * 3), g = new THREE.CylinderGeometry(0.0175, 0.0175, 0.05, 14, 1, true); g.rotateZ(Math.PI / 2); g.translate(x, 0.020, 0); L.push(g); } return merge(L); })} material={memo("norLm" + bg, () => new THREE.MeshStandardMaterial({ color: bg, roughness: 0.9, side: THREE.DoubleSide }))} /></group>;
};
