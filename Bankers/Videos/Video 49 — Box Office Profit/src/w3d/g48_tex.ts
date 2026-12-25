// @ts-nocheck
// ★ V48 rev 1, builder G — PROCEDURAL MAPS for the dinner table (linen weave, dough, ham, orange, iron, velvet …): colour, height and normal maps
//   computed per pixel from seeded noise (deterministic, no files, nothing to load), plus a per-material reflection level.
import React from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

const HT = new Float32Array(65536); { let s = 48271; for (let i = 0; i < 65536; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; HT[i] = ((s >>> 8) & 0xffff) / 65536; } }
const hs = (x, y) => HT[(((y * 57 + (x >> 5) * 131) & 255) << 8) | ((x + y * 37) & 255)];
const md = (a, n) => ((a % n) + n) % n;
/** periodic value noise 0…1 (period px, py lattice cells) */
export const vn = (x, y, px = 256, py = 256) => { const X = Math.floor(x), Y = Math.floor(y); let a = x - X, b = y - Y; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const x0 = md(X, px), x1 = md(X + 1, px), y0 = md(Y, py), y1 = md(Y + 1, py); const p = hs(x0, y0), q = hs(x1, y0), r = hs(x0, y1), s = hs(x1, y1); return p + (q - p) * a + (r - p) * b + (p - q - r + s) * a * b; };
export const fbm = (x, y, o = 4, px = 256, py = 256) => { let s = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { s += a * vn(x + i * 17, y + i * 31, px, py); n += a; x *= 2; y *= 2; px *= 2; py *= 2; a *= 0.5; } return s / n; };
/** Worley: [distance to the nearest point, to the second, id 0…1] */
export const wor = (x, y, px = 256, py = 256) => { const X = Math.floor(x), Y = Math.floor(y); let a = 9, b = 9, id = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = md(X + i, px), cy = md(Y + j, py), dx = X + i + hs(cx, cy) - x, dy = Y + j + hs(cx + 91, cy + 43) - y, d = dx * dx + dy * dy; if (d < a) { b = a; a = d; id = hs(cx + 7, cy + 19); } else if (d < b) b = d; } return [Math.sqrt(a), Math.sqrt(b), id]; };
export const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const tc = new Map(); export const memo = (k, fn) => { if (!tc.has(k)) tc.set(k, fn()); return tc.get(k); };
const finish = (t, srgb, rep) => { t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (rep) t.repeat.set(rep[0], rep[1]); t.needsUpdate = true; return t; };
/** a map from fn(u, v) → [r, g, b] (0…255); v runs up, as in the geometry's uv */
export const pxTex = (key, w, h, fn, { srgb = true, rep = null } = {}) => memo("px" + key, () => { const d = new Uint8Array(w * h * 4); for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k += 4) { const c = fn((x + 0.5) / w, (y + 0.5) / h); d[k] = cl(c[0], 0, 255); d[k + 1] = cl(c[1], 0, 255); d[k + 2] = cl(c[2], 0, 255); d[k + 3] = 255; } return finish(new THREE.DataTexture(d, w, h, THREE.RGBAFormat), srgb, rep); });
/** a grey map (roughness, bump) from fn(u, v) → 0…1 */
export const greyTex = (key, w, h, fn, o = {}) => pxTex(key, w, h, (u, v) => { const g = fn(u, v) * 255; return [g, g, g]; }, { srgb: false, ...o });
/** a tangent-space normal map from a tiling height fn(u, v); k = height in texels */
export const norTex = (key, w, h, fn, k = 4, o = {}) => memo("nx" + key, () => { const H = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) H[y * w + x] = fn((x + 0.5) / w, (y + 0.5) / h); const d = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (H[y * w + ((x + 1) % w)] - H[y * w + ((x + w - 1) % w)]) * k, dy = (H[((y + 1) % h) * w + x] - H[((y + h - 1) % h) * w + x]) * k, n = 1 / Math.hypot(dx, dy, 1), q = (y * w + x) * 4; d[q] = 127.5 - 127.5 * dx * n; d[q + 1] = 127.5 - 127.5 * dy * n; d[q + 2] = 127.5 + 127.5 * n; d[q + 3] = 255; } return finish(new THREE.DataTexture(d, w, h, THREE.RGBAFormat), false, o.rep); });

// ── a reflection level per material (three applies envMapIntensity only to a material's OWN envMap): refl(material, k) ─────────────────────
const reg = new Set();
export const refl = (m, k) => { m.envMapIntensity = k; reg.add(m); return m; };
export const Refl = () => { const { scene } = useThree(); useFrame(() => { const e = scene.environment; if (!e) return; for (const m of reg) if (m.envMap !== e) { m.envMap = e; m.needsUpdate = true; } }, -3); return null; };

// ── geometry ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** turn a closed (or bulging) surface's faces outwards, so it can be drawn single-sided (no dark back-face slivers on its silhouette) */
export const orient = (g) => { const p = g.attributes.position, q = g.index, n = q ? q.count : p.count, at = (i) => (q ? q.getX(i) : i); let cx = 0, cy = 0, cz = 0, s = 0; for (let i = 0; i < p.count; i++) { cx += p.getX(i); cy += p.getY(i); cz += p.getZ(i); } cx /= p.count; cy /= p.count; cz /= p.count;
  for (let i = 0; i < n; i += 3) { const a = at(i), b = at(i + 1), c = at(i + 2), ax = p.getX(a) - cx, ay = p.getY(a) - cy, az = p.getZ(a) - cz, bx = p.getX(b) - cx, by = p.getY(b) - cy, bz = p.getZ(b) - cz, dx = p.getX(c) - cx, dy = p.getY(c) - cy, dz = p.getZ(c) - cz; s += ax * (by * dz - bz * dy) + ay * (bz * dx - bx * dz) + az * (bx * dy - by * dx); }
  if (s < 0) { if (!q) throw new Error("orient: indexed geometry expected"); for (let i = 0; i < n; i += 3) { const b = q.getX(i + 1); q.setX(i + 1, q.getX(i + 2)); q.setX(i + 2, b); } const m = g.attributes.normal; for (let i = 0; i < m.count; i++) m.setXYZ(i, -m.getX(i), -m.getY(i), -m.getZ(i)); } return g; };
/** a grid surface: fn(u, v) → { p: [x, y, z], c?: [r, g, b] 0…255 sRGB, t?: [s, t] uv }; closed in v when wrapV (normals welded over the seam) */
export const surf = (nu, nv, fn, { wrapV = false, wrapU = false, flip = false, solid = false } = {}) => {
  const P = [], C = [], U = [], I = [], col = new THREE.Color(), at = (i, j) => i * (nv + 1) + j; let hasC = false;
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const q = fn(i / nu, j / nv); P.push(q.p[0], q.p[1], q.p[2]); const t = q.t || [i / nu, j / nv]; U.push(t[0], t[1]); if (q.c) { hasC = true; col.setRGB(q.c[0] / 255, q.c[1] / 255, q.c[2] / 255, THREE.SRGBColorSpace); C.push(col.r, col.g, col.b); } if (i < nu && j < nv) { const a = at(i, j), b = at(i, j + 1), c = at(i + 1, j), d = at(i + 1, j + 1); if (flip) I.push(a, c, b, b, c, d); else I.push(a, b, c, b, d, c); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); if (hasC) g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  const n = g.attributes.normal, weld = (a, b) => { const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); };
  if (wrapV) for (let i = 0; i <= nu; i++) weld(at(i, 0), at(i, nv)); if (wrapU) for (let j = 0; j <= nv; j++) weld(at(0, j), at(nu, j)); return solid ? orient(g) : g;
};
/** carved work in the XY plane: a rounded strip along pts [x, y], half-width r(t), half-depth z(t) */
export const strip2 = (pts, r, z, rad = 10, z0 = 0) => surf(pts.length - 1, rad, (u, v) => { const i = Math.round(u * (pts.length - 1)), a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, th = v * 6.283185, R = r(u) * Math.cos(th); return { p: [pts[i][0] + nx * R, pts[i][1] + ny * R, z0 + z(u) * Math.sin(th)], t: [u * 0.3, v * 0.03] }; }, { wrapV: true });
/** a plane curve from its curvature k(s), s 0…1, length L, start p, heading a */
export const curl = (k, L, p, a, n = 90) => { const o = [[p[0], p[1]]]; let x = p[0], y = p[1], h = a; for (let i = 0; i < n; i++) { h += k((i + 0.5) / n) / n; x += (Math.cos(h) * L) / n; y += (Math.sin(h) * L) / n; o.push([x, y]); } return o; };
/** join geometries that carry vertex colours */
export const mergeC = (l) => { let n = 0, m = 0; for (const g of l) { n += g.attributes.position.count; m += g.index.count; } const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3).fill(1), U = new Float32Array(n * 2), I = new Uint32Array(m); let a = 0, b = 0; for (const g of l) { P.set(g.attributes.position.array, a * 3); N.set(g.attributes.normal.array, a * 3); if (g.attributes.color) C.set(g.attributes.color.array, a * 3); U.set(g.attributes.uv.array, a * 2); const q = g.index.array; for (let i = 0; i < q.length; i++) I[b + i] = q[i] + a; a += g.attributes.position.count; b += q.length; } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3)); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
