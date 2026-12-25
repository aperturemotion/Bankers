// @ts-nocheck
// ★ V49 builder C (rev 2) — shared helpers for the ticket machine, the signs and the shop fronts of the street:
//   ENVT()      a picture of this very street wrapped round the metal (neon, violet sky, lit shops), so steel, enamel and glass have something to mirror
//   carved()    a relief cut from a drawing: distance field → rounded height → displaced sheet + normal map + gilding and dirt in the recesses
//   raised()    letters with real thickness (stacked cut sheets, dark flanks) · neonTube() glass that is white in the middle and coloured at the rim
//   Models      Poly Haven CC0 glTF, loaded once per tab behind delayRender · screws, bolts, rain beads
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { T, TN, Inst, mat4, boxUV } from "./c48_kit";

const mc = new Map(); export const once = (k, fn) => { if (!mc.has(k)) mc.set(k, fn()); return mc.get(k); };
export const sst = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// ── the street in the steel ─────────────────────────────────────────────────────────────────────────────────────────────────────────
export const ENVT = () => once("env50", () => {
  const W = 1024, H = 512, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, H); [[0, "#2A2058"], [0.30, "#5C3A84"], [0.46, "#A05A92"], [0.50, "#3A2338"], [0.56, "#1B1420"], [1, "#0A0810"]].forEach(([a, b]) => g.addColorStop(a, b)); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // azimuth u: 0 = −x (left houses), .25 = −z (down the street), .5 = +x (right houses), .75 = +z (behind the lens)
  const box = (u, y0, y1, w, col, a = 1) => { x.save(); x.globalAlpha = a; x.shadowColor = col; x.shadowBlur = 16; x.fillStyle = col; x.fillRect(u * W - w / 2, y0 * H, w, (y1 - y0) * H); x.restore(); };
  for (const [u, y0, y1, w] of [[0.02, 0.05, 0.49, 150], [0.5, 0.05, 0.49, 170], [0.98, 0.05, 0.49, 150]]) box(u, y0, y1, w, "#1D1630", 0.95);
  [[0.13, 0.20, 0.40, 16, "#FFD257"], [0.17, 0.26, 0.41, 12, "#C8FFE0"], [0.20, 0.22, 0.44, 9, "#FF4FB0"], [0.235, 0.33, 0.47, 40, "#FF9A6A"], [0.28, 0.24, 0.44, 11, "#FF4A44"], [0.31, 0.22, 0.42, 14, "#FFFFFF"], [0.35, 0.2, 0.42, 16, "#FFF2D8"], [0.40, 0.42, 0.53, 34, "#EAF4FF"], [0.45, 0.42, 0.53, 34, "#FFD8D0"],
    [0.53, 0.40, 0.53, 60, "#7A1420"], [0.60, 0.22, 0.46, 22, "#38E0F0"], [0.66, 0.28, 0.47, 14, "#FFFFFF"], [0.71, 0.18, 0.45, 18, "#FF52B4"], [0.76, 0.36, 0.47, 60, "#FFD9A4"], [0.82, 0.2, 0.44, 20, "#58D8FF"], [0.87, 0.3, 0.46, 26, "#FFF0D8"], [0.92, 0.22, 0.42, 14, "#FF7A3A"]].forEach((q) => box(...q));
  for (let i = 0; i < 60; i++) box(rnd(i * 3.1), 0.36 + 0.12 * rnd(i * 7.7), 0.38 + 0.12 * rnd(i * 7.7) + 0.02, 3 + 7 * rnd(i * 2), ["#FFE7B8", "#FF9CD0", "#A8F0FF", "#FFFFFF"][i % 4], 0.9);
  for (let i = 0; i < 40; i++) box(rnd(i * 5.1), 0.53, 0.6 + 0.2 * rnd(i), 4 + 14 * rnd(i * 3), ["#FF6FB8", "#6FE4F4", "#FFC98A", "#FF7A6A"][i % 4], 0.22);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; return t;
});
/** a material that mirrors the street: any of c48's materials, cloned once, with the street env */
export const shine = (m, k = 1.4) => once("sh" + m.uuid + k, () => { const c = m.clone(); c.envMap = ENVT(); c.envMapIntensity = k; if (m.map && !m.map.image) c.map = m.map; return c; });
export const mk = (key, o, phys = true) => once("mk" + key, () => new (phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ envMap: ENVT(), envMapIntensity: 1.3, ...o }));
// ── heights and normals ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
export const nrm = (H, w, h, k, wrap = true) => { const c = cv(w, h), x = c.getContext("2d"), id = x.createImageData(w, h), d = id.data, at = (i, j) => H[(wrap ? (j + h) % h : Math.max(0, Math.min(h - 1, j))) * w + (wrap ? (i + w) % w : Math.max(0, Math.min(w - 1, i)))];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const dx = (at(i - 1, j) - at(i + 1, j)) * k, dy = (at(i, j + 1) - at(i, j - 1)) * k, l = 1 / Math.hypot(dx, dy, 1), q = (j * w + i) * 4; d[q] = 127.5 + 127.5 * dx * l; d[q + 1] = 127.5 + 127.5 * dy * l; d[q + 2] = 127.5 + 127.5 * l; d[q + 3] = 255; }
  x.putImageData(id, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
const red = (w, h, draw) => { const c = cv(w, h), x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, w, h); draw(x, w, h); const d = x.getImageData(0, 0, w, h).data, o = new Float32Array(w * h); for (let i = 0; i < o.length; i++) o[i] = d[i * 4] / 255; return o; };
export const heightOf = red;
/** rain on enamel: orange peel, beads and runs → a tiling normal map */
export const beadN = () => once("beadN", () => { const w = 1024, h = 1024, H = red(w, h, (x) => {
  for (let i = 0; i < 1500; i++) { const r = 1.5 + 8 * rnd(i * 7.7) ** 3, X = rnd(i * 3.3) * w, Y = rnd(i * 5.9) * h, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.6, "rgba(230,230,230,0.7)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.beginPath(); x.ellipse(X, Y, r, r * 1.2, 0, 0, 7); x.fill(); }
  for (let i = 0; i < 26; i++) { const X = rnd(i * 13.3) * w, Y = rnd(i * 8.9) * h * 0.6, L = 120 + 300 * rnd(i * 2.2), a = 2 + 3 * rnd(i); x.strokeStyle = "rgba(190,190,190,0.55)"; x.lineWidth = a; x.lineCap = "round"; x.beginPath(); x.moveTo(X, Y); let q = X; for (let s = 1; s <= 8; s++) { q += (rnd(i * 9 + s) - 0.5) * 7; x.lineTo(q, Y + L * s / 8); } x.stroke(); x.fillStyle = "rgba(255,255,255,0.9)"; x.beginPath(); x.ellipse(q, Y + L, a * 1.6, a * 2.4, 0, 0, 7); x.fill(); } });
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) H[j * w + i] += 0.012 * (Math.sin(i * 0.31 + 2 * Math.sin(j * 0.11)) * Math.sin(j * 0.27 + 2 * Math.sin(i * 0.13))); return nrm(H, w, h, 1.6); });
/** a copy of a tiling map with its own repeat */
export const rept = (t, a, b = a) => once("rp" + t.uuid + a + "|" + b, () => { const c = t.clone(); c.repeat.set(a, b); c.needsUpdate = true; return c; });
// ── carving ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const dt1 = (f, n, d, v, z) => { let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let q = 1; q < n; q++) { let s; do { const r = v[k]; s = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; d[q] = (q - r) * (q - r) + f[r]; } };
/** the distance of every white pixel to the nearest black one */
const edt = (M, w, h) => { const n = Math.max(w, h), f = new Float64Array(n), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), o = new Float32Array(w * h); for (let i = 0; i < o.length; i++) o[i] = M[i] > 0.5 ? 1e8 : 0; for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) f[y] = o[y * w + x]; dt1(f, h, d, v, z); for (let y = 0; y < h; y++) o[y * w + x] = d[y]; } for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) f[x] = o[y * w + x]; dt1(f, w, d, v, z); for (let x = 0; x < w; x++) o[y * w + x] = Math.sqrt(d[x]); } return o; };
const blur = (A, w, h, r) => { const o = new Float32Array(A.length), t = new Float32Array(A.length), n = 2 * r + 1; for (let y = 0; y < h; y++) { let s = 0; for (let k = -r; k <= r; k++) s += A[y * w + Math.max(0, Math.min(w - 1, k))]; for (let x = 0; x < w; x++) { t[y * w + x] = s / n; s += A[y * w + Math.min(w - 1, x + r + 1)] - A[y * w + Math.max(0, x - r)]; } } for (let x = 0; x < w; x++) { let s = 0; for (let k = -r; k <= r; k++) s += t[Math.max(0, Math.min(h - 1, k)) * w + x]; for (let y = 0; y < h; y++) { o[y * w + x] = s / n; s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } } return o; };
/** layers: [{ draw(ctx, w, h) white on black, bevel px, amp 0…1, gild 0/1 }] laid over one another (the higher wins) → { g, m }: a sheet w × h metres, `depth` proud */
export const carved = (key, { w, h, depth = 0.02, W = 1024, H = 256, sx = 260, sy = 64, layers, wood = "#6B3A20", gold = "#D9A441", ground = null, cut = false, rough = 0.62, env = 1.3 }) => once("cv" + key, () => {
  const n = W * H, Z = new Float32Array(n), G = new Float32Array(n), A = cut ? new Float32Array(n) : null;
  for (const L of layers) { const M = red(W, H, L.draw), D = edt(M, W, H), b = L.bevel ?? 8; for (let i = 0; i < n; i++) if (M[i] > 0.5) { const t = Math.min(1, D[i] / b), q = (L.base ?? 0) + (L.amp ?? 1) * Math.sqrt(1 - (1 - t) * (1 - t)); if (q > Z[i]) { Z[i] = q; G[i] = L.gild ?? 1; } if (A && L.solid !== false) A[i] = 1; } }
  const zs = blur(Z, W, H, 1), wide = blur(blur(Z, W, H, 7), W, H, 7), c = cv(W, H), x = c.getContext("2d"), id = x.createImageData(W, H), o = cv(W, H), y = o.getContext("2d"), od = y.createImageData(W, H), col = (s) => { const q = new THREE.Color(s).convertLinearToSRGB(); return [q.r, q.g, q.b]; }, wd = col(wood), gd = col(gold), gr = col(ground ?? wood);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i, q = k * 4, cav = Math.max(0, wide[k] - zs[k]), hi = Math.max(0, zs[k] - wide[k]), gn = 0.5 + 0.5 * Math.sin(j * 0.55 + 3.5 * Math.sin(i * 0.006 + j * 0.02) + 0.9 * rnd(Math.floor(i / 60) + j * 3.1)), sp = rnd(i * 0.7 + j * 131.1), worn = hi > 0.16 && rnd(Math.floor(i / 5) * 7 + Math.floor(j / 4) * 91) > 0.80 ? 0.7 : 0;
    const ao = Math.max(0.16, 1 - 1.9 * cav) * (0.9 + 0.22 * Math.min(1, hi * 2)), g2 = G[k] * (Z[k] > 0.02 ? 1 : 0) * (1 - worn); const base = Z[k] > 0.02 ? wd : gr; for (let p = 0; p < 3; p++) { const wv = base[p] * (0.72 + 0.34 * gn + 0.10 * (sp - 0.5)), gv = gd[p] * (0.86 + 0.20 * (sp - 0.5)); id.data[q + p] = 255 * Math.min(1, (wv * (1 - g2) + gv * g2) * ao); } id.data[q + 3] = 255;
    od.data[q] = 255 * ao; od.data[q + 1] = 255 * Math.min(1, g2 * (0.34 + 0.5 * cav) + (1 - g2) * rough); od.data[q + 2] = 255 * g2; od.data[q + 3] = 255; }
  x.putImageData(id, 0, 0); y.putImageData(od, 0, 0); const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; const orm = new THREE.CanvasTexture(o); orm.anisotropy = 4;
  if (cut) {   // pierced work: contour slices of the relief, each a little smaller than the one below it, so the sides are cut wood and not stretched texture
    const N = 16, ac = cv(W, H), ax = ac.getContext("2d"), ad = ax.createImageData(W, H); for (let i = 0; i < n; i++) { ad.data[i * 4] = ad.data[i * 4 + 1] = ad.data[i * 4 + 2] = 255 * Math.min(1, zs[i]) * (A[i] || zs[i] > 0.05 ? 1 : 0); ad.data[i * 4 + 3] = 255; } ax.putImageData(ad, 0, 0); const am = new THREE.CanvasTexture(ac); am.anisotropy = 8;
    const p = [], u = [], nr = [], cl = [], ix = []; for (let i = 0; i < N; i++) { const t = 0.05 + 0.87 * i / (N - 1), s = 0.42 + 0.58 * i / (N - 1); [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => { p.push(a * w / 2, b * h / 2, t * depth); u.push((a + 1) / 2, (b + 1) / 2); nr.push(0, 0, 1); cl.push(s, s, s, 0.5 / t); }); const o = i * 4; ix.push(o, o + 2, o + 1, o + 2, o + 3, o + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nr, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 4)); g.setIndex(ix);
    return { g, m: new THREE.MeshStandardMaterial({ map, alphaMap: am, alphaTest: 0.5, alphaToCoverage: true, vertexColors: true, normalMap: nrm(zs, W, H, (depth / (w / W)) * 0.55, false), roughnessMap: orm, metalnessMap: orm, metalness: 1, roughness: 1.15, envMap: ENVT(), envMapIntensity: env }) };
  }
  const g = new THREE.PlaneGeometry(w, h, sx, sy), P = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < P.count; i++) { const a = Math.min(W - 1, Math.round(uv.getX(i) * (W - 1))), b = Math.min(H - 1, Math.round((1 - uv.getY(i)) * (H - 1))); P.setZ(i, zs[b * W + a] * depth); } g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ map, normalMap: nrm(zs, W, H, (depth / (w / W)) * 0.55, false), roughnessMap: orm, metalnessMap: orm, metalness: 1, roughness: 1, envMap: ENVT(), envMapIntensity: env, side: THREE.FrontSide }); return { g, m };
});
/** karakusa: running scrolls with leaves along a band, w × h px, a film reel in the middle if asked */
export const vines = (c, w, h, { n = 6, t = 0.10, reel = false, seed = 1 } = {}) => { c.strokeStyle = "#FFF"; c.fillStyle = "#FFF"; c.lineCap = "round"; c.lineJoin = "round"; const st = w / n, m = h / 2;
  c.lineWidth = h * t; c.beginPath(); for (let i = 0; i <= n * 24; i++) { const x = i * st / 24, y = m + h * 0.27 * Math.sin((x / st) * Math.PI); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  const leaf = (x, y, a, L, B) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.4, -B, L, 0); c.quadraticCurveTo(L * 0.4, B, 0, 0); c.fill(); c.restore(); };
  for (let i = 0; i < n; i++) { const X = (i + 0.5) * st, s = i % 2 ? 1 : -1, cy = m - s * h * 0.06; if (reel && Math.abs(X - w / 2) < st * 0.9) continue; c.lineWidth = h * t * 0.85; c.beginPath(); for (let k = 0; k <= 60; k++) { const a = k / 60 * 4.4 * Math.PI, r = h * 0.30 * (1 - 0.86 * k / 60), px = X + r * Math.cos(a + (s > 0 ? 0.5 : 3.6)), py = cy + s * r * Math.sin(a + (s > 0 ? 0.5 : 3.6)); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
    for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283 + rnd(seed + i * 3 + k), r = h * 0.29; leaf(X + r * Math.cos(a), cy + r * Math.sin(a), a + 0.7 * s, h * 0.17, h * 0.055); } c.beginPath(); c.arc(X, cy, h * 0.075, 0, 7); c.fill(); }
  if (reel) film(c, w / 2, m, h * 0.42); };
/** a film reel: rim, hub, five windows */
export const film = (c, x, y, r) => { c.save(); c.fillStyle = "#FFF"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = "#000"; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; c.beginPath(); c.arc(x + Math.cos(a) * r * 0.57, y + Math.sin(a) * r * 0.57, r * 0.235, 0, 7); c.fill(); } c.beginPath(); c.arc(x, y, r * 0.13, 0, 7); c.fill(); c.restore(); };
/** a frame band: a rope or a row of beads between two ribs */
export const beadRow = (c, w, h, n) => { c.fillStyle = "#FFF"; c.fillRect(0, 0, w, h * 0.16); c.fillRect(0, h * 0.84, w, h * 0.16); for (let i = 0; i < n; i++) { c.beginPath(); c.arc((i + 0.5) * w / n, h / 2, Math.min(h * 0.25, w / n * 0.42), 0, 7); c.fill(); } };
// ── raised letters: N cut sheets, dark flanks, a clean top ───────────────────────────────────────────────────────────────────────────────
export const raised = (key, { w, h, th = 0.012, n = 7, W, H, draw, top = "#C0202A", side = 0.42, k = 1, lit = true, ...mat }) => once("rs" + key, () => {
  const G = [], C = [], base = new THREE.Color(top); for (let i = 1; i <= n; i++) { const p = new THREE.PlaneGeometry(w, h); p.translate(0, 0, th * i / n); G.push(p); const q = i === n ? 1 : side * (0.7 + 0.5 * i / n); C.push(q, q, q, q, q, q, q, q, q, q, q, q); }
  const g = new THREE.BufferGeometry(), P = [], N = [], U = [], I = []; G.forEach((p, j) => { P.push(...p.attributes.position.array); N.push(...p.attributes.normal.array); U.push(...p.attributes.uv.array); I.push(...[...p.index.array].map((v) => v + j * 4)); }); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
  const a = canvasTex("rs50_" + key, W, H, (c, ww, hh) => { c.fillStyle = "#000"; c.fillRect(0, 0, ww, hh); draw(c, ww, hh); }); a.colorSpace = THREE.NoColorSpace; a.anisotropy = 16;
  const o = { alphaMap: a, alphaTest: 0.5, alphaToCoverage: true, vertexColors: true, color: base.clone().multiplyScalar(k), side: THREE.FrontSide }; const m = lit ? new THREE.MeshBasicMaterial(o) : new THREE.MeshStandardMaterial({ ...o, roughness: 0.35, metalness: 0, envMap: ENVT(), envMapIntensity: 1.2, ...mat }); return { g, m };
});
// ── neon glass: the gas is white-hot through the middle of the tube, its colour shows at the rim ──────────────────────────────────────────────
export const neonTube = (color, k = 1.9) => once("nt" + color + k, () => { const m = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", roughness: 0.15, metalness: 0 }), e = new THREE.Color(color), w = e.clone().lerp(new THREE.Color("#FFFFFF"), 0.72); m.onBeforeCompile = (s) => { s.uniforms.uE = { value: e.multiplyScalar(k * 0.92) }; s.uniforms.uW = { value: w.multiplyScalar(k * 1.15) }; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uE; uniform vec3 uW;").replace("#include <emissivemap_fragment>", "{ float nv = abs(dot(normalize(vNormal), normalize(vViewPosition))); totalEmissiveRadiance = mix(uE, uW, smoothstep(0.45, 0.96, nv)); }"); }; m.customProgramCacheKey = () => "nt50"; return m; });
// ── small metal: vertex-coloured heads, so one mesh carries steel and the dark of its slot ─────────────────────────────────────────────────────
export const tint = (g0, c) => { const g = g0.index ? g0.toNonIndexed() : g0.clone(), q = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
export const mergeC = (l) => { let n = 0; l.forEach((g) => { n += g.attributes.position.count; }); const o = new THREE.BufferGeometry(); for (const [k, s] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) { const a = new Float32Array(n * s); let q = 0; l.forEach((g) => { a.set(g.attributes[k].array, q); q += g.attributes[k].array.length; }); o.setAttribute(k, new THREE.BufferAttribute(a, s)); } return o; };
const mv = (g, p, r = [0, 0, 0], s = [1, 1, 1]) => { g.applyMatrix4(mat4(p, r, s)); return g; };
/** a pan-head cross screw, axis +z, 12 mm across at scale 1 */
export const screwG = () => once("screw", () => mergeC([tint(mv(new THREE.CylinderGeometry(0.0045, 0.0060, 0.0022, 16), [0, 0, 0.0011], [Math.PI / 2, 0, 0]), "#FFFFFF"), tint(mv(new THREE.BoxGeometry(0.0062, 0.0013, 0.0006), [0, 0, 0.0022]), "#0A0A0C"), tint(mv(new THREE.BoxGeometry(0.0013, 0.0062, 0.0006), [0, 0, 0.00215]), "#0A0A0C")]));
/** a hex bolt on its washer, axis +z, 24 mm across at scale 1 */
export const boltG = () => once("bolt", () => mergeC([tint(mv(new THREE.CylinderGeometry(0.013, 0.013, 0.0022, 18), [0, 0, 0.0011], [Math.PI / 2, 0, 0]), "#9A9CA6"), tint(mv(new THREE.CylinderGeometry(0.0082, 0.0090, 0.0075, 6), [0, 0, 0.0058], [Math.PI / 2, 0.3, 0]), "#FFFFFF")]));
export const steelV = () => mk("steelV", { color: "#C4CAD6", metalness: 1, roughness: 0.32, vertexColors: true, envMapIntensity: 1.5 }, false);
export const Screws = ({ list, bolt = false, m }) => <Inst g={bolt ? boltG() : screwG()} m={m ?? steelV()} list={list} />;
// ── rain beads that stand on a surface: flat drops of clear water, some running ───────────────────────────────────────────────────────────────
const beadM = () => mk("bead", { color: "#DCE6FF", transparent: true, opacity: 0.42, roughness: 0.02, metalness: 0, depthWrite: false, envMapIntensity: 2.6, clearcoat: 1 });
/** patches: [origin, u (m), v (m, downhill last), count, size] ; normal = u × v */
export const Beads = ({ k, patches }) => { const list = useMemo(() => { const L = [], a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), M = new THREE.Matrix4(); patches.forEach(([o, u, v, c, sz = 0.0034], q) => { a.set(...u); b.set(...v); n.crossVectors(a, b).normalize(); const X = a.clone().normalize(), Y = b.clone().normalize(); for (let i = 0; i < c; i++) { const r = sz * (0.35 + 1.5 * rnd(q * 91 + i * 7.7) ** 3), run = Math.abs(Y.y) > 0.7 && rnd(i * 3.9 + q) > 0.90 ? 3 + 4 * rnd(i) : 1.15, p = new THREE.Vector3(...o).addScaledVector(a, rnd(q * 17 + i * 1.3)).addScaledVector(b, rnd(q * 23 + i * 2.9)); M.makeBasis(X.clone().multiplyScalar(r), Y.clone().multiplyScalar(r * run), n.clone().multiplyScalar(r * 0.55)).setPosition(p); L.push(M.clone()); } }); return L; }, [k]); return <Inst g={once("beadG", () => new THREE.SphereGeometry(1, 9, 6))} m={beadM()} list={list} ns />; };
// ── Poly Haven models (CC0), one load per tab ────────────────────────────────────────────────────────────────────────────────────────────────
const G3 = {}; let hot = 0;
const TUNE = {
  industrial_pipe_lamp: (m) => { m.emissiveIntensity = 0; if (m.name.includes("glass")) { m.transparent = false; m.opacity = 1; m.emissive.set("#FFC98A"); m.emissiveMap = null; m.emissiveIntensity = 2.6; m.color.set("#FFE9C8"); m.map = null; } else { m.color.set("#B9C6D8"); } },
  industrial_wall_lamp: (m) => { m.emissiveIntensity = 0; if (m.name.includes("glass")) { m.transmission = 0; m.transparent = false; m.opacity = 1; m.emissive = new THREE.Color("#FFD9A0"); m.emissiveIntensity = 1.5; } },
  exterior_aircon_unit: (m) => { m.color.set("#C8CCDA"); }, security_camera_01: () => {}, utility_box_01: () => {},
};
const load3 = (id) => (G3[id] ??= (() => { const r = { ok: false, parts: [] }; r.p = new GLTFLoader().loadAsync(staticFile(`m50/${id}/${id}_1k.gltf`)).then((q) => { q.scene.updateMatrixWorld(true); q.scene.traverse((o) => { if (!o.isMesh) return; const m = o.material.clone(); m.envMap = ENVT(); m.envMapIntensity = 0.9; m.side = THREE.FrontSide; if (m.name.endsWith("_02") && id.startsWith("ext")) { m.transparent = false; m.alphaTest = 0.4; m.side = THREE.DoubleSide; } (TUNE[id] ?? (() => {}))(m); let a = o; const names = []; while (a) { names.push(a.name); a = a.parent; } r.parts.push({ g: o.geometry.clone().applyMatrix4(o.matrixWorld), m, name: names.join("/") }); }); r.ok = true; return r; }); return r; })());
/** list: matrices; pick: only parts whose name holds this word (or a function) */
export const Model = ({ id, list, pick, m }) => {
  const [ok, set] = useState(() => load3(id).ok), advance = useThree((s) => s.advance);
  useEffect(() => { if (load3(id).ok) { set(true); return undefined; } const h = delayRender("c50 model " + id, { timeoutInMilliseconds: 230000 }); load3(id).p.then(() => { set(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("c50 model " + id, e); continueRender(h); }); return undefined; }, []);
  if (!ok) return null; return <group>{G3[id].parts.filter((p) => !pick || (typeof pick === "function" ? pick(p.name) : p.name.includes(pick))).map((p, i) => <Inst key={i} g={p.g} m={m ?? p.m} list={list} />)}</group>;
};
// ── geometry helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const rr = (P, x, y, w, h, r) => { P.moveTo(x + r, y); P.lineTo(x + w - r, y); P.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); P.lineTo(x + w, y + h - r); P.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); P.lineTo(x + r, y + h); P.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); P.lineTo(x, y + r); P.absarc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); return P; };
/** a sheet x0…x1 × y0…y1 with rounded corners and holes [x0, x1, y0, y1, r], its face at z = z1, d thick, a soft bevel; uv: planar over `span` [x0, y0, w, h] or metres */
export const plate = (key, [x0, x1, y0, y1, r = 0.008], { z1 = 0, d = 0.006, b = 0.0015, holes = [], span = null } = {}) => once("pl50" + key, () => {
  const s = rr(new THREE.Shape(), x0 + b, y0 + b, x1 - x0 - 2 * b, y1 - y0 - 2 * b, r); holes.forEach(([a0, a1, b0, b1, q = 0.006]) => s.holes.push(rr(new THREE.Path(), a0 - b, b0 - b, a1 - a0 + 2 * b, b1 - b0 + 2 * b, q)));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.0004, d - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 8 }); g.translate(0, 0, z1 - d + b); const P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { if (span) U.setXY(i, (P.getX(i) - span[0]) / span[2], (P.getY(i) - span[1]) / span[3]); else U.setXY(i, P.getX(i) + 0.31 * P.getZ(i), P.getY(i) + P.getZ(i)); } return g;
});
/** a box with softened edges; one bevel step (108 triangles) with smooth normals, more only where the lens is close */
export const rbx = (w, h, d, r = 0.004, p = [0, 0, 0], seg = 1) => { const g = new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.05, h / 2.05, d / 2.05)).toNonIndexed(); g.translate(...p); return boxUV(g); };
export { T, TN };
