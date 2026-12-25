// @ts-nocheck
// ★ V48 builder B — shared helpers for THE STORE (stations aisle + checkout): instancing, tubes, canvas print, evergreen garland, bows.
//   Every geometry / material is cached at module level and never edited after its first use. PBR maps come through req_kit (T / TN).
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { T, TN, S, FIG } from "./req_kit";

const memo = new Map();
export const once = (k, fn) => { if (!memo.has(k)) memo.set(k, fn()); return memo.get(k); };
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const _e = new THREE.Euler();
export const mtx = (p, r = [0, 0, 0], s = [1, 1, 1]) => new THREE.Matrix4().compose(V3(...p), new THREE.Quaternion().setFromEuler(_e.set(...r)), V3(...(Array.isArray(s) ? s : [s, s, s])));
/** a static InstancedMesh, cached by key: list = [Matrix4 …], cols = optional [css colour …] */
export const inst = (key, geo, mat, list, cols = null) => once("inst|" + key, () => {
  const o = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
  list.forEach((m, i) => o.setMatrixAt(i, m));
  o.count = list.length;
  if (cols) { const c = new THREE.Color(); cols.forEach((v, i) => o.setColorAt(i, c.set(v))); }
  o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere();
  return o;
});
/** a tube along points (Vector3) with a given "out" vector per point; closed or open, metre UVs (u along, v round) */
export const tube = (P, N, r, rad = 6, closed = true, rf = null) => {
  const n = P.length, pos = [], uv = [], nor = [], idx = [], m = closed ? n + 1 : n; let L = 0;
  const t = V3(0, 0, 0), b = V3(0, 0, 0), q = V3(0, 0, 0), nn = V3(0, 0, 0);
  for (let i = 0; i < m; i++) {
    const a = P[i % n], p0 = closed ? P[(i - 1 + n) % n] : P[Math.max(0, i - 1)], p1 = closed ? P[(i + 1) % n] : P[Math.min(n - 1, i + 1)];
    if (i > 0) L += a.distanceTo(P[(i - 1) % n]);
    t.subVectors(p1, p0).normalize(); nn.copy(N[i % n]).addScaledVector(t, -N[i % n].dot(t)).normalize(); b.crossVectors(t, nn);
    const R = rf ? rf(i / (m - 1)) * r : r;
    for (let j = 0; j <= rad; j++) {
      const th = (j / rad) * Math.PI * 2; q.copy(nn).multiplyScalar(Math.cos(th)).addScaledVector(b, Math.sin(th));
      pos.push(a.x + q.x * R, a.y + q.y * R, a.z + q.z * R); nor.push(q.x, q.y, q.z); uv.push(L, (j / rad) * 2 * Math.PI * r);
    }
  }
  const w = rad + 1;
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < rad; j++) { const a = i * w + j; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
};
/** a tube through a smooth curve of plain points */
export const curveTube = (pts, r, seg = 40, rad = 10, rf = null) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), P = c.getPoints(seg), N = P.map(() => V3(0.13, 0.21, 0.97).normalize());
  return tube(P, N, r, rad, false, rf);
};
export const merge = (l) => mergeGeometries(l.map((g) => { const h = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(h.attributes)) if (!["position", "normal", "uv"].includes(k)) h.deleteAttribute(k); return h; }));
export const at = (g, p, r = [0, 0, 0], s = [1, 1, 1]) => g.clone().applyMatrix4(mtx(p, r, s));
export const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg);

// ── canvas print ──────────────────────────────────────────────────────────────────────────────────────────────────────────
/** text fitted inside maxW: size px is the wish, never wider than maxW. Baseline y. Returns the font px used. */
export const fit = (c, s, x, y, px, maxW, { w = 800, color = "#0B1F3A", align = "center", track = 0 } = {}) => {
  const set = (p) => { c.font = `${w} ${p}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = `${track * p}px`; };
  set(px); const m = c.measureText(s).width; if (m > maxW) { px = (px * maxW) / m; set(px); }
  c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return px;
};
export const CAP = 0.7;   // Figtree cap height / font size
export const flake = (c, x, y, r, col, lw = r * 0.12) => {
  c.save(); c.translate(x, y); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round";
  for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r); c.moveTo(0, -r * 0.55); c.lineTo(r * 0.26, -r * 0.8); c.moveTo(0, -r * 0.55); c.lineTo(-r * 0.26, -r * 0.8); c.stroke(); }
  c.restore();
};
export const fir = (c, x, y, h, col) => {   // a fir tree, base at y
  c.fillStyle = col;
  for (let i = 0; i < 4; i++) { const y0 = y - h * (0.12 + i * 0.2), w = h * (0.36 - i * 0.075); c.beginPath(); c.moveTo(x - w, y0); c.lineTo(x + w, y0); c.lineTo(x, y0 - h * 0.34); c.fill(); }
  c.fillRect(x - h * 0.035, y - h * 0.13, h * 0.07, h * 0.13);
};

// ── evergreen: one needle spray (a twig with 14 needles) instanced along curves ─────────────────────────────────────────────
const sprayGeo = () => once("spray", () => {
  const L = [];
  for (let i = 0; i < 16; i++) {
    const t = i / 16, a = i * 2.39996, g = new THREE.ConeGeometry(0.0021, 0.036, 3, 1, true); g.rotateX(Math.PI / 2); g.translate(0, 0, 0.018);
    L.push(at(g, [0, 0, t * 0.05], [Math.sin(a) * 0.75, Math.cos(a) * 0.75, 0]));
  }
  return merge(L);
});
/** a lit warm bulb: white-gold heart, amber rim (a matcap: its light never changes with the room). One material for every string light in the store */
export const bulbGlow = () => once("bulbGlow", () => new THREE.MeshMatcapMaterial({ color: "#FFFFFF", toneMapped: false, matcap: canvasTex("b48r_c7", 256, 256, (c, w) => { const q = c.createRadialGradient(w * 0.5, w * 0.5, 0, w * 0.5, w * 0.5, w * 0.5); q.addColorStop(0, "#FFF7DC"); q.addColorStop(0.4, "#FFE29A"); q.addColorStop(0.72, "#FFB341"); q.addColorStop(1, "#C8640E"); c.fillStyle = "#C8640E"; c.fillRect(0, 0, w, w); c.fillStyle = q; c.fillRect(0, 0, w, w); }) }));
const GREENS = ["#24482E", "#2F5A3A", "#3A6B43", "#1D3B27", "#456F4C"];
/** garland along curves: curves = [[ [x,y,z] … ] …]; R = body radius; dens = sprays per metre */
export const garland = (key, curves, { R = 0.055, dens = 95, s = 1.25, bulbEvery = 0.16, bulbR = 0.009 } = {}) => once("gar|" + key, () => {
  const M = [], C = [], BU = [], core = []; let k = 0;
  curves.forEach((pts, ci) => {
    const cv = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), L = cv.getLength(), n = Math.round(L * dens);
    core.push(tube(cv.getPoints(24), new Array(25).fill(V3(0.1, 0.2, 0.97).normalize()), R * 0.15, 6, false));
    const z = V3(0, 0, 1), d = V3(0, 0, 0);
    for (let i = 0; i < n; i++, k++) {
      const u = (i + rnd(k)) / n, p = cv.getPointAt(Math.min(1, u)), t = cv.getTangentAt(Math.min(1, u)), a = rnd(k * 3 + 1) * Math.PI * 2;
      const o = V3(-t.z, 0.0001, t.x).normalize(), up = V3(0, 0, 0).crossVectors(t, o).normalize();
      d.copy(o).multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
      const base = p.clone().addScaledVector(d, R * 0.12);
      const dir = d.clone().addScaledVector(t, 0.9 * (rnd(k * 7) > 0.5 ? 1 : -1)).normalize();
      const sc = s * (0.8 + 0.5 * rnd(k * 5)) * (R / 0.055);
      M.push(new THREE.Matrix4().compose(base, new THREE.Quaternion().setFromUnitVectors(z, dir), V3(sc, sc, sc))); C.push(GREENS[Math.floor(rnd(k * 11) * GREENS.length)]);
    }
    const nb = Math.round(L / bulbEvery);
    for (let i = 0; i < nb; i++) { const p = cv.getPointAt((i + 0.5) / nb), a = i * 2.2 + ci; BU.push(mtx([p.x + Math.cos(a) * R * 0.75, p.y + Math.sin(a) * R * 0.6, p.z + R * 0.85], [0, 0, 0], bulbR / 0.009)); }
  });
  const grp = new THREE.Group();
  grp.add(inst("g" + key, sprayGeo(), once("needleM", () => new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.72, side: THREE.DoubleSide })), M, C));
  grp.add(new THREE.Mesh(merge(core), S("#2A2A1C", 0.95)));
  if (BU.length) grp.add(inst("gb" + key, once("bulbG", () => new THREE.SphereGeometry(0.009, 12, 8)), bulbGlow(), BU));
  return grp;
});
/** a velvet bow, ≈ 0.2 m across at s = 1, facing +z */
export const velvet = (col = "#94141F") => once("vel" + col, () => new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.7, sheen: 0.45, sheenColor: new THREE.Color("#E06A78"), sheenRoughness: 0.45, normalMap: T("Fabric030", 0.05).normalMap, normalScale: new THREE.Vector2(0.4, 0.4), side: THREE.DoubleSide }));
export const bowGeo = () => once("bowG", () => {
  const L = [];
  // a loop = a ribbon strip bent into a teardrop, 36 mm wide
  const loop = (sd) => {
    const g = new THREE.PlaneGeometry(1, 0.044, 40, 6), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = p.getX(i) + 0.5, v = p.getY(i), a = t * Math.PI * 2, pinch = Math.sin(Math.PI * t);
      const x = sd * (0.052 * (1 - Math.cos(a))), y = 0.02 * Math.sin(a) * (0.6 + 0.4 * pinch);
      p.setXYZ(i, x, y + v * (0.35 + 0.75 * pinch) + 0.014 * pinch, 0.012 * Math.sin(a) + 0.006 * Math.cos(v * 90) * pinch);
    }
    g.computeVertexNormals(); return g;
  };
  L.push(loop(1), loop(-1));
  const k = new THREE.SphereGeometry(0.014, 20, 14); L.push(at(k, [0, 0, 0.008], [0, 0, 0], [1, 1.25, 0.8]));
  for (const sd of [-1, 1]) {
    const g = new THREE.PlaneGeometry(0.036, 0.13, 6, 16), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) - 0.065; const notch = y < -0.125 ? 0.016 * (1 - Math.abs(x) / 0.018) : 0; p.setXYZ(i, x + sd * (-y) * 0.42, y + notch, 0.004 + 0.007 * Math.sin(y * 60 + sd)); }
    g.computeVertexNormals(); L.push(g);
  }
  return merge(L);
});
export const Bow = ({ p, s = 1, r = [0, 0, 0], col }) => <mesh geometry={bowGeo()} material={velvet(col)} position={p} rotation={r} scale={s} />;
export { T, TN, S, FIG };
