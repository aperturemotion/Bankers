// @ts-nocheck
// ★ V49 builder B — the shop signs of the street: acrylic light boxes, neon tubes on black panels, paper lanterns, cloth curtains. Words only from the
//   approved list (Noto Sans JP subset): 映画館 寿司 薬局 カラオケ 書店 喫茶 居酒屋 焼肉 ラーメン 花店 時計 電気 駅 十字路. Vertical setting turns the long-vowel mark.
import React from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { JP } from "../bnx/fonts";
import { T, TN, S, rb, tube, merge, at, M } from "./c48_kit";

const mc = new Map(); export const memo = (k, fn) => { if (!mc.has(k)) mc.set(k, fn()); return mc.get(k); };
export const BM = (map, k = 1, extra = {}) => memo("BM" + (map?.uuid ?? "") + k + JSON.stringify(extra), () => new THREE.MeshBasicMaterial({ map, color: new THREE.Color(k, k, k), ...extra }));
export const GLOW = (color, k = 1) => memo("GL" + color + k, () => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) }));
/** one glyph, turned if it is the long-vowel mark in a vertical line */
export const glyph = (c, ch, x, y, px, color, { w = 900, vertical = true, stroke = null } = {}) => {
  c.save(); c.translate(x, y); if (ch === "ー" && vertical) { c.rotate(Math.PI / 2); c.scale(1, -1); } c.font = `${w} ${px}px "${JP}"`; c.textAlign = "center"; c.textBaseline = "middle";
  if (stroke) { c.lineJoin = "round"; c.strokeStyle = stroke[0]; c.lineWidth = stroke[1]; c.strokeText(ch, 0, px * 0.04); } c.fillStyle = color; c.fillText(ch, 0, px * 0.04); c.restore();
};
/** a light box face: the word down (or along) the acrylic, tube bands behind it, a rim, dirt and drips */
export const boxTex = (word, { bg = "#FFF4DC", fg = "#C0202A", rim = null, top = null, vertical = true, W = 512, H = 1536, stroke = null, seed = 1, foot = null }) => canvasTex(`b49_box_${word}_${bg}_${fg}_${W}_${H}_${rim}_${seed}`, W, H, (c, w, h) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  const n = vertical ? 2 : 3; for (let i = 0; i < n; i++) { const g = vertical ? c.createLinearGradient(w * i / n, 0, w * (i + 1) / n, 0) : c.createLinearGradient(0, h * i / n, 0, h * (i + 1) / n); g.addColorStop(0, "rgba(0,0,0,0.20)"); g.addColorStop(0.5, "rgba(255,255,255,0.28)"); g.addColorStop(1, "rgba(0,0,0,0.20)"); c.fillStyle = g; if (vertical) c.fillRect(w * i / n, 0, w / n, h); else c.fillRect(0, h * i / n, w, h / n); }
  const pad = 0.05 * Math.min(w, h); let y0 = pad, y1 = h - pad; const cs = [...word];
  if (top) { c.fillStyle = top; c.fillRect(0, 0, w, h * 0.10); c.fillRect(0, h * 0.90, w, h * 0.10); y0 = h * 0.11; y1 = h * 0.89; }
  if (vertical) { const st = (y1 - y0) / cs.length, px = Math.min(w * 0.82, st * 0.94); cs.forEach((ch, i) => glyph(c, ch, w / 2, y0 + st * (i + 0.5), px, fg, { stroke })); }
  else { const st = (w - 2 * pad) / cs.length, px = Math.min(h * 0.80, st * 0.96); cs.forEach((ch, i) => glyph(c, ch, pad + st * (i + 0.5), h / 2, px, fg, { vertical: false, stroke })); }
  if (rim) { c.strokeStyle = rim; c.lineWidth = 0.035 * Math.min(w, h); c.strokeRect(c.lineWidth * 0.9, c.lineWidth * 0.9, w - c.lineWidth * 1.8, h - c.lineWidth * 1.8); }
  for (let i = 0; i < 70; i++) { const x = rnd(seed * 3 + i) * w, y = rnd(seed * 5 + i * 2.1) * h * 0.5, L = h * (0.05 + 0.25 * rnd(i * 3.3 + seed)); const g = c.createLinearGradient(0, y, 0, y + L); g.addColorStop(0, "rgba(40,30,24,0)"); g.addColorStop(0.3, `rgba(40,30,24,${0.05 + 0.09 * rnd(i)})`); g.addColorStop(1, "rgba(40,30,24,0)"); c.fillStyle = g; c.fillRect(x, y, 1.5 + 5 * rnd(i * 1.7), L); }
  const e = c.createLinearGradient(0, h * 0.94, 0, h); e.addColorStop(0, "rgba(30,20,16,0)"); e.addColorStop(1, "rgba(30,20,16,0.5)"); c.fillStyle = e; c.fillRect(0, h * 0.94, w, h * 0.06);
});
const steelM = () => TN("rusty_painted_metal", 0.8, "#3A3C46", { rough: 0.7, metal: 0.4, ns: 0.6 });
const frameG = (w, h, d, t = 0.035) => memo(`fr${w}|${h}|${d}|${t}`, () => { const g = [rb(t, h, d, 0.006), rb(w, t, d, 0.006)]; return merge([at(g[0], [-w / 2 + t / 2, 0, 0]), at(g[0], [w / 2 - t / 2, 0, 0]), at(g[1], [0, h / 2 - t / 2, 0]), at(g[1], [0, -h / 2 + t / 2, 0]), at(rb(w - 0.01, h - 0.01, d * 0.7, 0.004), [0, 0, 0])]); });
/** a projecting light box: centre p, faces ±z, on two arms back to the wall (side −1 left wall, 1 right wall) */
export const BladeBox = ({ p, w = 0.7, h = 2.6, d = 0.24, tex, k = 1.25, side = 1, ry = 0, hw = 2.1 }) => {
  const gap = hw - Math.abs(p[0]) - w / 2, G = memo(`pl${w}|${h}`, () => new THREE.PlaneGeometry(w - 0.075, h - 0.075));
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={frameG(w, h, d)} material={steelM()} />
      <mesh geometry={G} material={BM(tex, k)} position={[0, 0, d / 2 - 0.004 + 0.0]} />
      {[-1, 1].map((q) => <mesh key={q} geometry={rb(Math.max(0.05, gap + 0.06), 0.045, 0.045, 0.004)} material={steelM()} position={[side * (w / 2 + gap / 2), q * (h / 2 - 0.22), 0]} />)}
      {gap > 0.12 && <mesh geometry={memo(`cb${gap}`, () => tube([[0, 0, 0], [side * gap * 0.5, -0.10, 0], [side * gap, 0.03, 0]], 0.011, 14, 6))} material={S("#15151B", 0.7)} position={[side * w / 2, -h / 2 + 0.12, 0.03]} />}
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
  const cs = [...word], w = cell + 0.18, h = cs.length * cell + 0.24, gap = hw - Math.abs(p[0]) - w / 2;
  const B = memo("nb" + word + cell, () => { const L = [], st = []; cs.forEach((ch, i) => (K[ch] || []).forEach((q) => { L.push(poly(q.map(([x, y]) => [(x - 0.5) * cell * 0.94, h / 2 - 0.12 - (i + y) * cell, 0]), 0.0145)); [q[0], q[q.length - 1]].forEach(([x, y]) => { const g = new THREE.CylinderGeometry(0.008, 0.008, 0.05, 8); g.rotateX(Math.PI / 2); g.translate((x - 0.5) * cell * 0.94, h / 2 - 0.12 - (i + y) * cell, -0.026); st.push(g); }); }));
    const a = w / 2 - 0.045, b = h / 2 - 0.045; return { t: merge(L), s: merge(st), b: poly([[-a, -b, 0], [a, -b, 0], [a, b, 0], [-a, b, 0], [-a, -b, 0]], 0.0115) }; });
  const back = canvasTex("b49_nb" + word, 512, Math.round(512 * h / w), (c, W, H) => { c.fillStyle = "#0B0A12"; c.fillRect(0, 0, W, H); const m = W / w; for (const [bl, a] of [[70, 0.9], [26, 1]]) { c.save(); c.shadowColor = color; c.shadowBlur = bl; c.strokeStyle = color; c.globalAlpha = 0.5 * a; c.lineWidth = 9; c.lineCap = "round"; c.lineJoin = "round"; cs.forEach((ch, i) => (K[ch] || []).forEach((q) => { c.beginPath(); q.forEach(([x, y], j) => { const X = W / 2 + (x - 0.5) * cell * 0.94 * m, Y = (0.12 + (i + y) * cell) * m; j ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); })); c.shadowColor = border; c.strokeStyle = border; c.lineWidth = 6; c.strokeRect(0.045 * m, 0.045 * m, W - 0.09 * m, H - 0.09 * m); c.restore(); } for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(120,120,150,${0.05 * rnd(i)})`; c.fillRect(rnd(i * 2) * W, 0, 1 + 2 * rnd(i * 3), H); } });
  return (
    <group position={p}>
      <mesh geometry={rb(w, h, 0.16, 0.01)} material={S("#14131B", 0.45, 0.6)} />
      <mesh position={[0, 0, 0.086]} material={BM(back, 1.15)}><planeGeometry args={[w - 0.012, h - 0.012]} /></mesh>
      <mesh geometry={B.t} material={neonM(color)} position={[0, 0, 0.142]} userData={{ noShadow: true }} /><mesh geometry={B.b} material={neonM(border)} position={[0, 0, 0.128]} userData={{ noShadow: true }} /><mesh geometry={B.s} material={S("#C9D2DC", 0.3)} position={[0, 0, 0.142]} userData={{ noShadow: true }} />
      {[-1, 0.2].map((q) => <mesh key={q} geometry={rb(Math.max(0.05, gap + 0.06), 0.045, 0.045, 0.004)} material={steelM()} position={[side * (w / 2 + gap / 2), -q * (h / 2 - 0.25), 0]} />)}
    </group>
  );
};
export const neonM = (color) => memo("nm" + color, () => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).lerp(new THREE.Color("#FFFFFF"), 0.45).multiplyScalar(1.9) }));
// ── a red paper lantern: ribbed paper over bamboo hoops, black caps, a word down its belly, lit from inside ─────────────────────────────────
const lanG = () => memo("lanG", () => { const P = [], N = 60, H = 0.5; for (let i = 0; i <= N; i++) { const t = i / N, y = (t - 0.5) * H, r = 0.165 * Math.pow(1 - Math.pow(Math.abs(2 * t - 1), 3.2) * 0.55, 1) * (1 + 0.014 * Math.cos(t * N * 0.5 * Math.PI)); P.push(new THREE.Vector2(r, y)); } return new THREE.LatheGeometry(P, 40, Math.PI); });
export const lanTex = (word, bg = "#D3221C", fg = "#1A0F0E") => canvasTex("b49_lan" + word + bg, 1024, 768, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, new THREE.Color(bg).multiplyScalar(0.55).getStyle()); g.addColorStop(0.42, new THREE.Color(bg).lerp(new THREE.Color("#FF9A4A"), 0.38).getStyle()); g.addColorStop(0.7, bg); g.addColorStop(1, new THREE.Color(bg).multiplyScalar(0.45).getStyle()); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { c.fillStyle = "rgba(70,6,4,0.30)"; c.fillRect(0, (i + 0.5) * h / 30 - 1.5, w, 3); c.fillStyle = "rgba(255,200,150,0.10)"; c.fillRect(0, (i + 0.9) * h / 30, w, 5); }
  const cs = [...word]; for (const cx of [0.25, 0.75]) { const st = h * 0.86 / cs.length, px = Math.min(w * 0.17, st * 1.0); cs.forEach((ch, i) => glyph(c, ch, w * cx, h * 0.07 + st * (i + 0.5), px, fg)); } });
export const Lantern = ({ p, word = "居酒屋", s = 1, f = 0, seed = 0, bg, k = 1.2 }) => (
  <group position={p} rotation={[0.018 * Math.sin(f / 19 + seed), 0.3 * Math.sin(seed * 3.1), 0.03 * Math.sin(f / 23 + seed * 2)]} scale={s}>
    <mesh geometry={lanG()} material={BM(lanTex(word, bg), k)} position={[0, -0.36, 0]} />
    {[-0.105, -0.615].map((y) => <mesh key={y} geometry={memo("lanC", () => new THREE.CylinderGeometry(0.088, 0.088, 0.03, 28))} material={S("#120D0E", 0.45)} position={[0, y, 0]} />)}
    <mesh geometry={memo("lanH", () => tube([[0, 0.02, 0], [0, -0.05, 0], [0, -0.1, 0]], 0.004, 6, 6))} material={S("#15151B", 0.6)} />
    <mesh geometry={memo("lanT", () => { const g = new THREE.ConeGeometry(0.022, 0.09, 12); return g; })} material={S("#7E1410", 0.8)} position={[0, -0.675, 0]} />
  </group>
);
// ── a shop curtain (noren): cloth strips on a bamboo rod, folds, a word printed one letter to a strip ─────────────────────────────────────────
export const Noren = ({ p, ry = 0, w = 1.6, h = 0.56, word = "寿司", bg = "#1D3A74", fg = "#F6EEDC", f = 0 }) => {
  const n = [...word].length, tex = canvasTex("b49_nor" + word + bg, 1536, Math.round(1536 * h / w), (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},0.05)`; c.fillRect(rnd(i * 1.7) * W, rnd(i * 2.9) * H, 2, 14 * rnd(i * 3.7)); } [...word].forEach((ch, i) => glyph(c, ch, W * (i + 0.5) / n, H * 0.53, Math.min(H * 0.74, W / n * 0.86), fg, { vertical: false })); c.fillStyle = fg; c.globalAlpha = 0.8; c.fillRect(0, H * 0.94, W, H * 0.02); c.globalAlpha = 1; });
  const G = memo(`norG${w}|${h}|${n}`, () => { const L = []; for (let i = 0; i < n; i++) { const x0 = -w / 2 + w * i / n + 0.008, x1 = -w / 2 + w * (i + 1) / n - 0.008, g = new THREE.PlaneGeometry(x1 - x0, h, 18, 10); const P = g.attributes.position, uv = g.attributes.uv; for (let j = 0; j < P.count; j++) { const x = P.getX(j) + (x0 + x1) / 2, y = P.getY(j), t = 0.5 - y / h; P.setXYZ(j, x, y, 0.022 * t * Math.sin(x * 26 + i * 2) + 0.03 * t * t * Math.sin(i * 2.4)); uv.setXY(j, x / w + 0.5, y / h + 0.5); } g.computeVertexNormals(); L.push(g); } return merge(L); });
  return <group position={p} rotation={[0, ry, 0]}><mesh geometry={G} material={memo("norM" + tex.uuid, () => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide, emissive: "#FFFFFF", emissiveMap: tex, emissiveIntensity: 0.32 }))} position={[0, -h / 2, 0]} rotation={[0.02 * Math.sin(f / 17), 0, 0]} /><mesh geometry={memo("norR" + w, () => { const g = new THREE.CylinderGeometry(0.014, 0.014, w + 0.16, 12); g.rotateZ(Math.PI / 2); return g; })} material={T("plank_flooring_04", 0.4)} /></group>;
};
