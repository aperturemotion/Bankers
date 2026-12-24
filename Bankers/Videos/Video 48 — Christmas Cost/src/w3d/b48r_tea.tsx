// @ts-nocheck
// ★ V48 revision 1, builder B — THE TEA SHELF: printed tea cartons (body, separate lid with its seam, gold foil edge, side panels, an illustrated
//   leaf-and-cup front) and round tins with a rolled lid, in four blends, stacked and faced the way a shop does it on a steel shelf with a price
//   rail and a clear front lip. The carton print is also used for the tea packets deeper in the aisle.
import React from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, S, once, inst, mtx, merge, at, lathe, fit, V3 } from "./b48_kit";
import { boxG } from "./req_kit";
import { twig, firM, balls, bulbs } from "./b48r_kit";

// id, name, ground, dark ground, foil, panel, accent (leaf / fruit)
const TEAS = {
  green: ["GREEN TEA", "#1E5B40", "#103A28", "#E3BE6A", "#F6EDD8", "#3F8A4E"],
  black: ["BLACK TEA", "#17386F", "#0B2146", "#E3BE6A", "#F6EDD8", "#A8692A"],
  mint: ["MINT TEA", "#CFE3DA", "#A5CBBB", "#B98A35", "#FFFFFF", "#2E8A66"],
  spice: ["SPICED TEA", "#8E1D2A", "#5C0F1A", "#E3BE6A", "#F6EDD8", "#C2541F"],
};
const leafShape = (c, x, y, l, a, col, vein) => {
  c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(-l * 0.25, 0, l * 0.25, 0); g.addColorStop(0, col); g.addColorStop(0.5, col); g.addColorStop(0.5, vein); g.addColorStop(1, col);
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.36, -l * 0.25, l * 0.3, -l * 0.72, 0, -l); c.bezierCurveTo(-l * 0.3, -l * 0.72, -l * 0.36, -l * 0.25, 0, 0); c.fill();
  c.fillStyle = "rgba(255,255,255,0.18)"; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.36, -l * 0.25, l * 0.3, -l * 0.72, 0, -l); c.closePath(); c.fill();
  c.strokeStyle = vein; c.lineWidth = l * 0.022; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -l * 0.93); for (let i = 1; i < 6; i++) for (const s of [-1, 1]) { c.moveTo(0, -l * (0.1 + i * 0.13)); c.quadraticCurveTo(s * l * 0.1, -l * (0.16 + i * 0.13), s * l * 0.2 * Math.sin((i + 1) * 0.5), -l * (0.24 + i * 0.13)); } c.stroke(); c.restore();
};
/** the picture: a glazed cup of tea on its saucer, steam, and a sprig of two leaves and a bud behind it; r = half its height */
const cup = (c, x, y, r, k) => {
  const [, bg, bg2, foil, , acc] = TEAS[k];
  leafShape(c, x - r * 0.18, y - r * 0.02, r * 1.0, -0.72, acc, "rgba(255,255,255,0.6)"); leafShape(c, x + r * 0.18, y - r * 0.02, r * 1.0, 0.72, acc, "rgba(255,255,255,0.6)"); leafShape(c, x, y - r * 0.3, r * 0.72, 0, acc, "rgba(255,255,255,0.7)");
  // saucer
  c.fillStyle = "rgba(60,40,20,0.22)"; c.beginPath(); c.ellipse(x, y + r * 0.83, r * 0.98, r * 0.13, 0, 0, 7); c.fill();
  c.fillStyle = foil; c.beginPath(); c.ellipse(x, y + r * 0.72, r * 0.92, r * 0.17, 0, 0, 7); c.fill(); c.fillStyle = "#FFFDF6"; c.beginPath(); c.ellipse(x, y + r * 0.7, r * 0.86, r * 0.14, 0, 0, 7); c.fill();
  // handle, bowl, tea
  c.strokeStyle = bg; c.lineWidth = r * 0.12; c.beginPath(); c.ellipse(x + r * 0.66, y + r * 0.22, r * 0.2, r * 0.21, 0.2, -1.6, 1.9); c.stroke();
  const g = c.createLinearGradient(x - r * 0.65, 0, x + r * 0.65, 0); g.addColorStop(0, bg2); g.addColorStop(0.3, bg); g.addColorStop(0.42, "#FFFFFF"); g.addColorStop(0.5, bg); g.addColorStop(1, bg2);
  c.fillStyle = g; c.beginPath(); c.moveTo(x - r * 0.66, y - r * 0.04); c.bezierCurveTo(x - r * 0.62, y + r * 0.5, x - r * 0.36, y + r * 0.68, x - r * 0.24, y + r * 0.7); c.lineTo(x + r * 0.24, y + r * 0.7); c.bezierCurveTo(x + r * 0.36, y + r * 0.68, x + r * 0.62, y + r * 0.5, x + r * 0.66, y - r * 0.04); c.closePath(); c.fill();
  c.fillStyle = foil; c.beginPath(); c.ellipse(x, y - r * 0.04, r * 0.67, r * 0.15, 0, 0, 7); c.fill(); c.fillStyle = "#FFFDF6"; c.beginPath(); c.ellipse(x, y - r * 0.04, r * 0.62, r * 0.125, 0, 0, 7); c.fill(); c.fillStyle = k === "mint" || k === "green" ? "#B79A35" : "#A4531A"; c.beginPath(); c.ellipse(x, y - r * 0.02, r * 0.55, r * 0.095, 0, 0, 7); c.fill();
};
const flourish = (c, x, y, s, sx, sy) => { c.save(); c.translate(x, y); c.scale(sx, sy); c.beginPath(); c.moveTo(0, s); c.quadraticCurveTo(0, 0, s, 0); c.moveTo(s * 0.18, s * 0.78); c.bezierCurveTo(s * 0.2, s * 0.3, s * 0.62, s * 0.62, s * 0.4, s * 0.38); c.moveTo(s * 0.78, s * 0.18); c.bezierCurveTo(s * 0.3, s * 0.2, s * 0.62, s * 0.62, s * 0.38, s * 0.4); c.stroke(); c.restore(); };
const ground = (c, k, W, H) => { const [, bg, bg2] = TEAS[k]; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg); g.addColorStop(1, bg2); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(255,255,255,0.075)"; c.lineWidth = 3; const s = 62; for (let i = -Math.ceil(H / s); i < W / s + 1; i++) { c.beginPath(); c.moveTo(i * s, 0); c.lineTo(i * s + H, H); c.moveTo(i * s + H, 0); c.lineTo(i * s, H); c.stroke(); } };
const inkOf = (k) => (k === "mint" ? "#0F3D32" : "#FFF3D8");
/** the front, drawn W × H */
const front = (c, k, W, H) => {
  const [name, , bg2, foil, pan] = TEAS[k], m = Math.min(W, H) * 0.045, tall = H > W * 0.9;
  ground(c, k, W, H); c.strokeStyle = foil; c.lineWidth = m * 0.34; c.strokeRect(m, m, W - 2 * m, H - 2 * m); c.lineWidth = m * 0.13; c.strokeRect(m * 1.7, m * 1.7, W - 3.4 * m, H - 3.4 * m);
  c.lineWidth = m * 0.16; for (const [x, y, a, b] of [[2.3 * m, 2.3 * m, 1, 1], [W - 2.3 * m, 2.3 * m, -1, 1], [2.3 * m, H - 2.3 * m, 1, -1], [W - 2.3 * m, H - 2.3 * m, -1, -1]]) flourish(c, x, y, m * 2.2, a, b);
  if (tall) {
    fit(c, "TEA", W / 2, H * 0.207, H * 0.19, W * 0.6, { color: inkOf(k), track: 0.04 });
    const x = W / 2, y = H * 0.553, rx = W * 0.36, ry = H * 0.258; c.fillStyle = foil; c.beginPath(); c.ellipse(x, y, rx * 1.05, ry * 1.04, 0, 0, 7); c.fill(); c.fillStyle = pan; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill();
    cup(c, x, y + ry * 0.12, Math.min(rx * 0.86, ry * 0.8), k);
    c.fillStyle = foil; c.fillRect(m * 2.4, H * 0.835, W - 4.8 * m, H * 0.092); fit(c, name, W / 2, H * 0.902, H * 0.072, W * 0.72, { color: bg2 === "#A5CBBB" ? "#FFFFFF" : bg2, track: 0.02 });
  } else {
    const x = W * 0.73, y = H * 0.5, r = H * 0.36; c.fillStyle = foil; c.beginPath(); c.arc(x, y, r * 1.05, 0, 7); c.fill(); c.fillStyle = pan; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); cup(c, x, y + r * 0.1, r * 0.74, k);
    fit(c, "TEA", W * 0.28, H * 0.55, H * 0.38, W * 0.36, { color: inkOf(k) }); fit(c, name, W * 0.28, H * 0.74, H * 0.11, W * 0.36, { color: foil, w: 700 });
  }
};
const side = (c, k, W, H) => {
  const [name, , , foil] = TEAS[k], m = W * 0.08; ground(c, k, W, H); c.strokeStyle = foil; c.lineWidth = m * 0.3; c.strokeRect(m, m, W - 2 * m, H - 2 * m);
  leafShape(c, W * 0.5, H * 0.4, H * 0.16, -0.6, foil, "rgba(0,0,0,0.35)"); leafShape(c, W * 0.5, H * 0.4, H * 0.16, 0.6, foil, "rgba(0,0,0,0.35)");
  fit(c, name, W / 2, H * 0.52, H * 0.08, W * 0.74, { color: inkOf(k) }); ["WHOLE LEAVES", "PICKED BY HAND", "STEEP IN HOT WATER"].forEach((s, i) => fit(c, s, W / 2, H * (0.63 + i * 0.075), H * 0.045, W * 0.74, { color: inkOf(k), w: 600 }));
};
/** one 2048² print: front (left half, full height), side (third quarter), lid top (last quarter) */
export const teaTex = (k, w, h, d) => canvasTex(`b48r_tea_${k}_${w}`, 2048, 1024, (c, W, H) => {
  const cell = (x0, cw, fw, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, cw, H); c.clip(); c.translate(x0, 0); c.scale(cw / fw, 1); fn(fw); c.restore(); };
  cell(0, W * 0.5, (H * w) / h, (fw) => front(c, k, fw, H)); cell(W * 0.5, W * 0.25, (H * d) / h, (fw) => side(c, k, fw, H));
  cell(W * 0.75, W * 0.25, (H * w) / d, (fw) => { ground(c, k, fw, H); c.strokeStyle = TEAS[k][3]; c.lineWidth = 16; c.strokeRect(50, 50, fw - 100, H - 100); fit(c, TEAS[k][0], fw / 2, H * 0.62, H * 0.32, fw * 0.8, { color: inkOf(k) }); });
});
// a printed box between y0 and y1 of a carton w × h × d: UVs read the carton's print by position
const slab = (w, h, d, y0, y1, grow, r) => {
  const g0 = r ? bevelBox(w + grow * 2, y1 - y0, d + grow * 2, r, 2) : new THREE.BoxGeometry(w + grow * 2, y1 - y0, d + grow * 2), g = (g0.index ? g0.toNonIndexed() : g0.clone()).translate(0, (y0 + y1) / 2, 0), p = g.attributes.position, uv = g.attributes.uv, a = V3(0, 0, 0), b = V3(0, 0, 0), q = V3(0, 0, 0);
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); q.fromBufferAttribute(p, i + 2).sub(a); b.cross(q); const X = Math.abs(b.x), Y = Math.abs(b.y), Z = Math.abs(b.z);
    const cl = (v) => Math.min(0.997, Math.max(0.003, v));
    for (let j = i; j < i + 3; j++) {
      const x = cl(p.getX(j) / (w + 2 * grow) + 0.5), y = cl(p.getY(j) / h), z = cl(p.getZ(j) / (d + 2 * grow) + 0.5);
      if (Z >= X && Z >= Y) uv.setXY(j, (b.z > 0 ? x : 1 - x) * 0.5, y); else if (X >= Y) uv.setXY(j, 0.5 + (b.x > 0 ? 1 - z : z) * 0.25, y); else uv.setXY(j, 0.75 + x * 0.25, 1 - z);
    }
  }
  return g;
};
const cartonG = (w, h, d, far) => once(`tc${w}|${h}|${far}`, () => merge([slab(w, h, d, 0, h * 0.735, 0, far ? 0 : 0.0016), slab(w, h, d, h * 0.75, h, 0.0011, far ? 0 : 0.0018)]));
const foilG = (w, h, d) => once(`tf${w}|${h}`, () => { const L = []; for (const s of [-1, 1]) L.push(at(boxG(w + 0.0036, 0.0032, 0.0012), [0, h * 0.752, s * (d / 2 + 0.0014)]), at(boxG(0.0012, 0.0032, d + 0.0036), [s * (w / 2 + 0.0014), h * 0.752, 0])); L.push(at(boxG(w - 0.002, h * 0.02, d - 0.002), [0, h * 0.7425, 0])); return merge(L); });
const gold = () => TN("Metal009", 0.12, "#DDB25A", { metal: 1, rough: 0.45, env: 1.4, ns: 0.4 });
/** cartons: list = [Matrix4 (base centre, facing +z)] of blend k, size w × h × d */
export const cartons = (key, k, [w, h, d], list, far = false) => once(`cart|${key}|${k}`, () => {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ map: teaTex(k, w, h, d), roughness: 0.44, clearcoat: 0.3, clearcoatRoughness: 0.4, normalMap: T("painted_plaster_wall", 1).normalMap, normalScale: new THREE.Vector2(0.08, 0.08), envMapIntensity: 0.8 });
  const tint = list.map((_, i) => { const v = Math.round(255 * (0.9 + 0.1 * rnd(i * 13 + key.length))); return `rgb(${v},${v},${v})`; });
  g.add(inst(`cb${key}${k}`, cartonG(w, h, d, far), m, list, tint)); g.add(inst(`cf${key}${k}`, foilG(w, h, d), gold(), list)); return g;
});
// ── tins: a lithographed cylinder, a stepped lid with a rolled bead and a knob ──────────────────────────────────────────────────────
const TIN = { r: 0.047, h: 0.118 };
const tinTex = (k) => canvasTex("b48r_tin_" + k, 2048, 682, (c, W, H) => { ground(c, k, W, H); const f = TEAS[k][3]; c.fillStyle = f; c.fillRect(0, 34, W, 16); c.fillRect(0, H - 50, W, 16); for (let i = 0; i < 2; i++) { const x = W * (0.25 + 0.5 * i), y = H * 0.44, r = H * 0.33; c.fillStyle = f; c.beginPath(); c.arc(x, y, r * 1.06, 0, 7); c.fill(); c.fillStyle = TEAS[k][4]; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); cup(c, x, y + r * 0.1, r * 0.74, k); fit(c, TEAS[k][0], x, H * 0.905, H * 0.115, W * 0.3, { color: inkOf(k) }); leafShape(c, x + W * 0.25, H * 0.62, H * 0.3, -0.5, f, "rgba(0,0,0,0.3)"); leafShape(c, x + W * 0.25, H * 0.62, H * 0.3, 0.5, f, "rgba(0,0,0,0.3)"); } });
const tins = (key, k, list) => once(`tins|${key}|${k}`, () => {
  const g = new THREE.Group(), { r, h } = TIN, b = new THREE.CylinderGeometry(r, r, h * 0.83, 48, 1, true); b.translate(0, h * 0.415, 0);
  g.add(inst(`tb${key}${k}`, once("tinB", () => b), new THREE.MeshPhysicalMaterial({ map: tinTex(k), roughness: 0.3, metalness: 0.25, clearcoat: 0.7, clearcoatRoughness: 0.2, envMapIntensity: 1 }), list.map((m) => m.clone().multiply(mtx([0, 0, 0], [0, -Math.PI / 2, 0])))));
  g.add(inst(`tl${key}${k}`, once("tinL", () => lathe([[r * 0.98, 0], [r * 1.03, 0.0012], [r * 1.03, 0.003], [r * 0.99, 0.0042], [r * 0.99, h * 0.81], [r * 1.035, h * 0.82], [r * 1.045, h * 0.835], [r * 1.035, h * 0.85], [r * 1.035, h * 0.94], [r * 1.0, h * 0.965], [r * 0.86, h * 0.972], [r * 0.82, h * 0.99], [r * 0.3, h * 1.0], [r * 0.12, h * 1.005], [r * 0.12, h * 1.03], [r * 0.24, h * 1.05], [r * 0.24, h * 1.085], [r * 0.12, h * 1.11], [0, h * 1.112]], 48)), gold(), list));
  return g;
});
// ── the display: the end of the right-hand gondola, shelves at y = 1.24 and 1.55 (x from the end panel's left edge) ─────────────────────────
const CW = 0.088, CH = 0.128, CD = 0.066, SZ = [CW, CH, CD];
// a fir garland along the top of this end cap, in the same make as the tree
const topper = (x0, w, z0) => once("teaTop", () => {
  const g = new THREE.Group(), cv = new THREE.CatmullRomCurve3([[x0 + 0.07, 1.915], [x0 + w * 0.3, 1.93], [x0 + w * 0.55, 1.925], [x0 + w * 0.8, 1.935], [x0 + w, 1.92]].map(([x, y]) => V3(x, y, z0 - 0.33))), M = [], C = [], z = V3(0, 0, 1), cols = ["#2F6B34", "#255A2E", "#3C7C3B", "#1E4A2A"], n = 230;
  for (let i = 0; i < n; i++) {
    const u = (i + rnd(i)) / n, p = cv.getPointAt(Math.min(1, u)), t = cv.getTangentAt(Math.min(1, u)), a = rnd(i * 3 + 1) * Math.PI * 1.6 - 0.9, d = V3(0, Math.sin(a), Math.cos(a)), end = u < 0.06 ? 1 : i % 2 ? 1 : -1, k = 0.4 + 0.6 * rnd(i * 5);
    M.push(new THREE.Matrix4().compose(p.clone().addScaledVector(d, 0.02 * k), new THREE.Quaternion().setFromUnitVectors(z, d.clone().multiplyScalar(0.75 * k + 0.2).addScaledVector(t, 0.85 * end).normalize()), V3(1, 1, 1).multiplyScalar(0.72 + 0.3 * rnd(i * 7)))); C.push("#" + new THREE.Color(cols[i % 4]).multiplyScalar(0.55 + 0.6 * k).getHexString());
  }
  g.add(inst("teaTopT", twig("tree", { L: 0.075, n: 21, nl: 0.034, nw: 0.0048, fold: false, tilt: 0.95, stem: 0.002 }), firM(), M, C));
  const q = (u, dy, dz) => { const p = cv.getPointAt(u); return [p.x, p.y + dy, p.z + dz]; };
  g.add(balls("teaTop", [["red", "gloss"], ["gold", "matte"], ["navy", "gloss"], ["cream", "gloss"], ["red", "glitter"], ["gold", "gloss"]].map(([col, fin], i) => ({ p: q(0.09 + i * 0.165, -0.022, 0.066), r: 0.025, col, fin })), 24));
  g.add(bulbs("teaTop", Array.from({ length: 9 }, (_, i) => ({ p: q(0.03 + i * 0.115, i % 2 ? 0.02 : -0.012, 0.058), d: [i % 3 ? 0.5 : -0.5, i % 2 ? 0.8 : -0.5, 0.6], s: 0.036 }))));
  return g;
});
export const TeaShelf = ({ x0, w, z0, ys, low = [] }) => {
  const o = once("teaShelf", () => {
    const g = new THREE.Group(), by = {}, tn = {}, j = (i, a) => (rnd(i * 17 + 3) - 0.5) * a;
    const box = (k, x, y, z, i) => (by[k] ??= []).push(mtx([x + j(i, 0.004), y, z + j(i + 50, 0.006)], [0, j(i + 90, 0.09), 0]));
    const tin = (k, x, y, z, i) => (tn[k] ??= []).push(mtx([x + j(i, 0.003), y, z], [0, j(i + 20, 0.35), 0]));
    let i = 0; const zf = z0 - 0.022 - CD / 2, st = CW + 0.0045;
    ys.forEach((y, s) => {
      const Y = y + 0.0125, blocks = s ? [["green", 3], ["T", 2], ["spice", 3], ["black", 1]] : [["black", 3], ["mint", 3], ["T", 2], ["green", 1]]; let u = x0 + 0.028;
      for (const [k, n] of blocks) {
        if (k === "T") { const q = s ? "black" : "spice", a = TIN.r * 2 + 0.008; for (let c = 0; c < n; c++) tin(q, u + TIN.r + c * a, Y, z0 - 0.022 - TIN.r, i++); tin(s ? "spice" : "green", u + a - 0.004, Y + TIN.h * 0.972 + 0.0015, z0 - 0.026 - TIN.r, i++); u += n * a + 0.012; continue; }
        for (let c = 0; c < n && u + CW < x0 + w - 0.02; c++, u += st) { const two = !(k === "spice" && c === 1); box(k, u + CW / 2, Y, zf, i++); if (two) box(k, u + CW / 2, Y + CH + 0.001, zf - 0.002, i++); box(k, u + CW / 2, Y, zf - CD - 0.012, i++); box(k, u + CW / 2, Y + CH + 0.001, zf - CD - 0.012, i++); }
        u += 0.014;
      }
    });
    // the lower shelves: the same four blends, faced in blocks, two high, one deep (plain-edged cartons: they are only seen past the scanner)
    const lo = {}; low.forEach((y, s) => { const order = ["mint", "spice", "green", "black"]; let u = x0 + 0.026; for (let c = 0; u + CW < x0 + w - 0.02; c++, u += st) { const k = order[(Math.floor(c / 3) + s * 2 + 1) % 4]; for (let q = 0; q < 2; q++) (lo[k] ??= []).push(mtx([u + CW / 2 + j(i, 0.004), y + 0.0125 + q * (CH + 0.001), zf + j(i + 50, 0.006)], [0, j(i++ + 90, 0.08), 0])); } });
    for (const k of Object.keys(lo)) g.add(cartons("low", k, SZ, lo[k], true));
    for (const k of Object.keys(by)) g.add(cartons("end", k, SZ, by[k])); for (const k of Object.keys(tn)) g.add(tins("end", k, tn[k]));
    return g;
  });
  return (
    <group>
      <primitive object={o} />
      <primitive object={topper(x0, w, z0)} />
      {[...low, ...ys].map((y) => (
        <group key={y}>
          {/* the shelf's own front: a rolled steel nose with a price rail, words only, and a clear lip that keeps the packets in */}
          <mesh geometry={bevelBox(w + 0.006, 0.05, 0.016, 0.004, 3)} material={TN("Metal009", 0.4, "#E4E9F0", { metal: 0.55, rough: 0.6, env: 0.9, ns: 0.5 })} position={[x0 + w / 2, y - 0.012, z0 + 0.012]} />
          <mesh position={[x0 + w / 2, y - 0.012, z0 + 0.0212]} geometry={once("teaRail", () => new THREE.PlaneGeometry(w - 0.02, 0.036))} material={once("teaRailM", () => new THREE.MeshStandardMaterial({ roughness: 0.4, map: canvasTex("b48r_teaRail", 4096, 168, (c, W, H) => { c.fillStyle = "#0F3A78"; c.fillRect(0, 0, W, H); c.fillStyle = "rgba(255,255,255,0.16)"; c.fillRect(0, 0, W, 10); c.fillStyle = "rgba(0,0,0,0.3)"; c.fillRect(0, H - 10, W, 10); ["WINTER TEA", "NEW", "GIFT TINS", "FRESH LEAF", "NEW", "WINTER TEA"].forEach((s, i) => { const x = 330 + i * 690, wd = s.length > 4 ? 420 : 210; c.fillStyle = s === "NEW" ? "#B3202C" : "#FBF7EC"; c.beginPath(); c.roundRect(x - wd / 2, 20, wd, H - 40, 12); c.fill(); fit(c, s, x, 114, 82, wd * 0.88, { color: s === "NEW" ? "#FFFFFF" : "#0F2E5E" }); }); }) }))} />
          <mesh position={[x0 + w / 2, y + 0.03, z0 + 0.006]} geometry={boxG(w - 0.01, 0.036, 0.0022)} material={once("lipM", () => new THREE.MeshPhysicalMaterial({ color: "#DCE9F8", transparent: true, opacity: 0.2, roughness: 0.05, clearcoat: 1, depthWrite: false, envMapIntensity: 1.4 }))} userData={{ noShadow: true }} />
        </group>
      ))}
    </group>
  );
};
