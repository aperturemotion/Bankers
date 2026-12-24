// @ts-nocheck
// ★ V48 revision 1, builder F — WHAT ELSE STANDS ON THE CONSOLE'S LOWER SHELF beside the slippers (Timur: "add more visuals/things to the lower shelf near the shoes"):
//   a small willow basket (really woven: every weaver goes in front of one stake and behind the next, a plaited rim, two loop handles) with a folded green cable-knit throw and a
//   pair of red knitted mittens; a child's winter boots (lugged rubber sole, rubber foot, leather shaft, eyelets, red laces tied in a bow, a shearling cuff).
//   Local: y 0 = the shelf, the front +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { Parts, worldUV } from "./ceq_kit";
import { pbr, grain, plain, tileTex } from "./f48_pbr";
import { canvasTex } from "./kit";
import { brassM } from "./f48_balance";
import { wool } from "./f48_suitcase";
import { Stitches, Tufts, tuftTube, tube } from "./f48r_geo";

// ── the basket ─────────────────────────────────────────────────────────────
const BW = 0.084, BD = 0.092, BH = 0.098, NSK = 30;
const sq = (a, e = 0.62) => [Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), e), Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), e)];
// even steps round the rounded square
const RING = (() => { const P = []; for (let i = 0; i <= 2000; i++) { const [x, z] = sq(i / 2000 * 2 * Math.PI); P.push([x * BW, z * BD]); } const L = [0]; for (let i = 1; i <= 2000; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return (u) => { const t = (((u % 1) + 1) % 1) * L[2000]; let lo = 0, hi = 2000; while (hi - lo > 1) { const m = (lo + hi) >> 1; L[m] <= t ? (lo = m) : (hi = m); } const k = (t - L[lo]) / Math.max(1e-9, L[hi] - L[lo]); return [P[lo][0] + (P[hi][0] - P[lo][0]) * k, P[lo][1] + (P[hi][1] - P[lo][1]) * k]; }; })();
const flare = (y) => 0.86 + 0.14 * Math.pow(y / BH, 0.8), at = (u, y, off) => { const [x, z] = RING(u), [x1, z1] = RING(u + 0.004), n = [z1 - z, -(x1 - x)], l = Math.hypot(...n) || 1, k = flare(y); return [x * k + n[0] / l * off, y, z * k + n[1] / l * off]; };
export const Basket = () => {
  const G = useMemo(() => {
    const P = new Parts(), S = NSK * 6, rows = 13, dy = (BH - 0.012) / rows;
    for (let r = 0; r < rows; r++) { const pts = []; for (let i = 0; i < S; i++) { const u = i / S; pts.push(at(u, 0.008 + (r + 0.5) * dy + 0.0006 * Math.sin(u * 25 + r * 2), 0.0034 * Math.cos(Math.PI * (NSK * u + r)))); } P.geo(["a", "b", "c", "a", "c"][r % 5], tube(pts, dy * 0.53, S * 1.5, 7, true)); }
    for (let i = 0; i < NSK; i++) { const u = i / NSK, a = at(u, 0.002, 0), b = at(u, BH, 0); P.geo(i % 3 ? "b" : "a", tube([a, at(u, BH * 0.5, 0), b], 0.0027, 8, 7)); }
    for (let s = 0; s < 3; s++) { const pts = [], n = 240; for (let i = 0; i < n; i++) { const u = i / n, q = u * 6.283 * 26 + s * 2.094, c = at(u, BH + 0.002 + 0.0042 * Math.sin(q), 0.0046 * Math.cos(q)); pts.push(c); } P.geo(["a", "b", "c"][s], tube(pts, 0.0034, 520, 7, true)); }
    for (const q of [-1, 1]) for (let s = 0; s < 2; s++) { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = Math.PI * t, w = t * 6.283 * 5 + s * Math.PI; pts.push([q * (BW + 0.003 + 0.016 * Math.sin(a)) + 0.0026 * Math.cos(w), BH - 0.012 + 0.036 * Math.sin(a) + 0.0026 * Math.sin(w), -0.03 * Math.cos(a)]); } P.geo(s ? "a" : "c", tube(pts, 0.0032, 110, 7)); }
    const f = []; for (let i = 0; i < 60; i++) { const [x, z] = RING(i / 60); f.push(new THREE.Vector2(x * 0.86, -z * 0.86)); } const g = new THREE.ExtrudeGeometry(new THREE.Shape(f), { depth: 0.006, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, 0.001, 0); P.geo("b", worldUV(g));
    return P.build();
  }, []);
  const M = { a: grain("fine_grained_wood", 0.035, { color: "#C08E54", rough: 0.75, ns: 0.9, env: 0.35 }), b: grain("fine_grained_wood", 0.035, { color: "#9C6A38", rough: 0.75, ns: 0.9, env: 0.35 }), c: grain("fine_grained_wood", 0.035, { color: "#D2A268", rough: 0.75, ns: 0.9, env: 0.35 }) };
  return (<group>{Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}<Throw /><group position={[-0.02, 0.1545, 0.012]} rotation={[0.1, 0.5, 0.03]}><Mitten s={1} /></group><group position={[0.027, 0.1665, 0.03]} rotation={[0.12, -0.42, -0.06]}><Mitten s={-1} /></group></group>);
};
/** the throw: a thick cable-knit blanket folded in four, its folds at the front, a fringe hanging over the basket's rim */
const Throw = () => {
  const G = useMemo(() => {
    const P = new Parts(), w = 0.146, d = 0.158;
    for (let i = 0; i < 3; i++) { const y = 0.075 + i * 0.026, hh = 0.0135, pos = [], uv = [], idx = [], nu = 40, nv = 72; let L = 0, L0 = 0;
      for (let j = 0; j <= nv; j++) { const t = j / nv, a = t * 6.2832 - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a), z = Math.sign(ca) * Math.pow(Math.abs(ca), 0.22) * d / 2 + (i % 2 ? -0.004 : 0.002), yy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.55) * hh;   // a soft slab: one fold of the throw
        const pz = j ? pos[pos.length - 1] : z, py = j ? L0 : yy; if (j) L += Math.hypot(z - pz, yy - py); L0 = yy; for (let k = 0; k <= nu; k++) { const u = k / nu * 2 - 1, e = Math.pow(Math.abs(u), 6); pos.push(u * (w / 2 - 0.003 * (i % 2)), y + yy * (1 - 0.6 * e) + 0.0018 * Math.sin(u * 7 + i * 2 + z * 30) + (i === 2 && yy > 0 ? -0.0105 * u * u : 0), z); uv.push(u * w / 2, L); } }
      for (let j = 0; j < nv; j++) for (let k = 0; k < nu; k++) { const a = j * (nu + 1) + k, b = a + nu + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      // below the rim the cloth gives way to the basket: no corner of a fold goes through the wicker
      for (let q = 0; q < pos.length; q += 3) { const x = pos[q], yq = pos[q + 1], z = pos[q + 2], r = Math.pow(Math.pow(Math.abs(x) / BW, 3.226) + Math.pow(Math.abs(z) / BD, 3.226), 1 / 3.226), t = Math.min(1, Math.max(0, (yq - 0.1085) / 0.008)), lim = (flare(Math.min(yq, BH)) - 0.1) * (1 - t) + 1.08 * t; if (r > lim) { pos[q] = x * lim / r; pos[q + 2] = z * lim / r; } }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); P.geo("m", g); }
    return P.build().m;
  }, []);
  const m = useMemo(() => { const q = grain("knitted_fleece", 0.09, { color: "#FFFFFF", rough: 1, ns: 1.4, env: 0.22 }).clone(); q.side = THREE.DoubleSide; q.map = tileTex("cable", 1024, 0.072, cable); return q; }, []);
  return <mesh geometry={G} material={m} />;
};
// a cable-knit drawing: two twisted ropes between columns of plain stitches (tiles)
const cable = (c, N) => { c.fillStyle = "#1E4A36"; c.fillRect(0, 0, N, N); const st = (x, y, a, w, h, lo, hi) => { c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, lo); g.addColorStop(0.45, hi); g.addColorStop(1, lo); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, w, h, 0, 0, 7); c.fill(); c.restore(); };
  for (let q = 0; q < 2; q++) { const X = q * N / 2; for (let j = -1; j < 17; j++) for (const x of [36, 92, 420, 476]) for (const s of [-1, 1]) st(X + x + s * 13, j * 64 + 32, s * -0.5, 13, 38, "#16402D", "#4C8A6B"); c.fillStyle = "#123524"; c.fillRect(X + 128, 0, 256, N); for (let j = -1; j < 5; j++) for (let k = 0; k < 9; k++) { const t = k / 8, y = j * N / 4 + t * N / 4; for (let w = -2; w <= 2; w++) { st(X + 256 - 62 * Math.cos(Math.PI * t) + w * 21, y, 0.62 * Math.sin(Math.PI * t), 12, 26, "#1A4632", "#57977A"); } } for (let j = -1; j < 5; j++) for (let k = 0; k < 9; k++) { const t = k / 8, y = j * N / 4 + t * N / 4; for (let w = -2; w <= 2; w++) st(X + 256 + 62 * Math.cos(Math.PI * t) + w * 21, y, -0.62 * Math.sin(Math.PI * t), 12, 26, "#1E4D38", "#62A586"); } } };
// ── a mitten, lying on its palm: hand + thumb in one soft piece, knitted snow star, ribbed cream cuff ──
const mitTex = () => canvasTex("f48r_mitten", 1024, 1024, (c, w, h) => { const n = 26, s = w / n; const star = (i, j) => { const x = i - 12.5, y = j - 10.5, a = Math.abs(x), b = Math.abs(y), r = Math.hypot(x, y); return (r < 7.4 && (a < 0.6 || b < 0.6 || Math.abs(a - b) < 0.6)) || (a + b > 5.4 && a + b < 6.6 && Math.min(a, b) > 0.9 && Math.min(a, b) < 2.6) || j === 20 || j === 24 || (j === 22 && i % 2 === 0); };
  c.fillStyle = "#5B0F17"; c.fillRect(0, 0, w, h); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const on = star(i, j), hi = on ? "#FFFDF4" : "#C93A42", mid = on ? "#EDE4D0" : "#A2212B"; for (const q of [-1, 1]) { c.save(); c.translate((i + 0.5 + q * 0.23) * s, (j + 0.5) * s); c.rotate(q * -0.48); const g = c.createLinearGradient(-s * 0.2, 0, s * 0.2, 0); g.addColorStop(0, mid); g.addColorStop(0.5, hi); g.addColorStop(1, mid); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, s * 0.215, s * 0.62, 0, 0, 7); c.fill(); c.restore(); } } });
let MIT = null;
const mitG = () => (MIT ??= (() => { const s = new THREE.Shape(), b = 0.0075; s.moveTo(-0.0165, 0); s.bezierCurveTo(-0.0215, 0.018, -0.0225, 0.03, -0.0225, 0.045); s.bezierCurveTo(-0.0225, 0.068, -0.012, 0.0765, 0.001, 0.0765); s.bezierCurveTo(0.014, 0.0765, 0.0215, 0.066, 0.0215, 0.046); s.lineTo(0.0212, 0.037); s.bezierCurveTo(0.027, 0.046, 0.0335, 0.055, 0.0375, 0.0535); s.bezierCurveTo(0.0425, 0.051, 0.038, 0.037, 0.0325, 0.027); s.bezierCurveTo(0.028, 0.017, 0.02, 0.011, 0.0165, 0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.001, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.9, bevelSegments: 7, curveSegments: 18 }); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI); g.translate(0, b, 0); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { uv.setXY(i, 0.5 - p.getX(i) / 0.066, 0.12 + p.getZ(i) / 0.1); } g.computeVertexNormals();
  const cf = new Parts(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, q = new THREE.CapsuleGeometry(0.0052, 0.022, 4, 10); q.rotateX(Math.PI / 2); q.translate(Math.cos(a) * 0.0165, 0.0085 + Math.sin(a) * 0.0058, -0.0125); cf.geo("m", worldUV(q)); } return { g, cf: cf.build().m }; })());
const Mitten = ({ s }) => { const { g, cf } = mitG(), m = useMemo(() => { const q = grain("Fabric030", 0.05, { color: "#FFFFFF", rough: 1, ns: 1, env: 0.22 }).clone(); q.map = mitTex(); q.side = THREE.DoubleSide; return q; }, []); return <group scale={[s, 1, 1]}><mesh geometry={g} material={m} /><mesh geometry={cf} material={wool("cream")} /></group>; };

// ── the winter boots: a child's pair, 20 cm long, 15 cm high ──
const BO = [[0, -0.098], [-0.019, -0.093], [-0.029, -0.076], [-0.031, -0.046], [-0.029, -0.014], [-0.033, 0.018], [-0.037, 0.048], [-0.036, 0.074], [-0.025, 0.093], [-0.002, 0.1], [0.021, 0.094], [0.036, 0.077], [0.039, 0.05], [0.037, 0.018], [0.033, -0.014], [0.032, -0.046], [0.029, -0.076], [0.019, -0.093]];
const AZ = -0.047, NB = 120, TOP = 0.142;
const bootBuild = (sd) => {
  const cv = new THREE.CatmullRomCurve3(BO.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, "centripetal"), P = cv.getSpacedPoints(NB).slice(0, NB);
  const O = P.map((p, i) => { const a = P[(i + 1) % NB], b = P[(i + NB - 1) % NB], t = new THREE.Vector2(a.x - b.x, a.z - b.z).normalize(); let n = [-t.y, t.x]; if (n[0] * p.x + n[1] * (p.z - 0.005) < 0) n = [-n[0], -n[1]]; return [p.x * sd, p.z, n[0] * sd, n[1], Math.atan2(p.x * sd, p.z - AZ)]; });
  const slab = (e, y0, y1, b) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(O.map(([x, z, nx, nz]) => new THREE.Vector2(x + nx * (e - b), -(z + nz * (e - b))))), { depth: y1 - y0 - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3 }); g.rotateX(-Math.PI / 2); g.translate(0, y0 + b, 0); return worldUV(g); };
  // v 0…1: the foot from the welt up to the ankle; 1…2: the shaft up to the cuff. a = the direction round the ankle (0 = the toe)
  const bez = (a, b, c, d, t) => { const q = 1 - t; return q * q * q * a + 3 * q * q * t * b + 3 * q * t * t * c + t * t * t * d; };
  const ell = (a, rx, rz) => { const r = 1 / Math.sqrt((Math.sin(a) / rx) ** 2 + (Math.cos(a) / rz) ** 2); return [Math.sin(a) * r, Math.cos(a) * r]; };
  const S = (i, v, out = 0) => { const [ox, oz, nx, nz, a] = O[((i % NB) + NB) % NB], toe = Math.pow(Math.max(0, Math.cos(a)), 5), [ex, ez] = ell(a, 0.0285, 0.036), M = [ex, 0.074 + 0.012 * Math.cos(a), AZ + 0.004 + ez], L = Math.hypot(ox - ex, oz - M[2]), ux = (ox - ex) / L, uz = (oz - M[2]) / L, un = [Math.sin(a), Math.cos(a)];
    if (v <= 1) { const y0 = 0.0175; return [bez(ox - nx * 0.001, ox + nx * 0.0025, ex + ux * 0.4 * L * (0.5 + 0.5 * toe), ex, v) + nx * out, bez(y0, y0 + 0.02 + 0.016 * toe, M[1] - 0.012 - 0.004 * toe, M[1], v) + out * 0.5, bez(oz - nz * 0.001, oz + nz * 0.0025, M[2] + uz * 0.4 * L * (0.5 + 0.5 * toe), M[2], v) + nz * out]; }
    const q = v - 1, [tx, tz] = ell(a, 0.0325 - 0.003 * Math.sin(q * 3), 0.0385), y = M[1] + (TOP - M[1]) * q; return [ex + (tx - ex) * q + un[0] * out, y, M[2] + (AZ - 0.002 + tz - M[2]) * (q * q * (3 - 2 * q)) + un[1] * out]; };
  const shell = (v0, v1, n, out = 0, pick = null) => { const pos = [], uv = [], idx = []; for (let i = 0; i <= NB; i++) for (let j = 0; j <= n; j++) { const lo = typeof v0 === "function" ? v0(O[i % NB][4]) : v0, hi = typeof v1 === "function" ? v1(O[i % NB][4]) : v1, p = S(i, lo + (hi - lo) * j / n, out); pos.push(...p); uv.push(i / NB * 0.42, (lo + (hi - lo) * j / n) * 0.075); } for (let i = 0; i < NB; i++) { if (pick && !pick(O[i][4])) continue; for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; sd < 0 ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const N = g.attributes.normal; for (let j = 0; j <= n; j++) { const b = NB * (n + 1) + j, w = new THREE.Vector3(N.getX(j) + N.getX(b), N.getY(j) + N.getY(b), N.getZ(j) + N.getZ(b)).normalize(); N.setXYZ(j, w.x, w.y, w.z); N.setXYZ(b, w.x, w.y, w.z); } return g; };
  const iAt = (a) => { let b = 0, d = 9; O.forEach((o, i) => { const e = Math.abs(o[4] - a); if (e < d) { d = e; b = i; } }); return b; };
  const edge = (a) => 0.34 + 0.2 * Math.pow(Math.max(0, Math.cos(a)), 4);   // the rubber's upper edge: higher over the toe
  const P2 = new Parts(), lace = [], V = [0.7, 0.9, 1.12, 1.38, 1.64], w = 0.3;
  V.forEach((v) => { for (const q of [-1, 1]) { const p = S(iAt(q * w * (v > 1 ? 1.35 : 0.62)), v, 0.0012), e = new THREE.TorusGeometry(0.0026, 0.0009, 8, 18); const n = new THREE.Vector3(Math.sin(q * w), v > 1 ? 0.12 : 0.8, Math.cos(q * w)).normalize(); e.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n)); e.translate(...p); P2.geo("eye", worldUV(e)); } });
  const eye = (k, q, o = 0.003) => S(iAt(q * w * (V[k] > 1 ? 1.35 : 0.62)), V[k], o);
  for (let k = 0; k < V.length; k++) { const a = eye(k, -1), b = eye(k, 1), m = S(iAt(0), V[k] + 0.02, 0.0075); if (k === 0) P2.geo("lace", tube([a, m, b], 0.0017, 20, 7)); if (k < V.length - 1) for (const q of [-1, 1]) { const c = eye(k, q), d = eye(k + 1, -q), mm = S(iAt(0), (V[k] + V[k + 1]) / 2, 0.0068 + q * 0.0012); P2.geo("lace", tube([c, mm, d], 0.0017, 20, 7)); } }
  const K = S(iAt(0), 1.72, 0.0085); { const k = new THREE.SphereGeometry(0.0036, 12, 10); k.translate(...K); P2.geo("lace", worldUV(k)); } for (const q of [-1, 1]) { P2.geo("lace", tube([eye(4, q), [K[0] + q * 0.006, K[1] - 0.001, K[2] - 0.002], K], 0.0017, 14, 7)); P2.geo("lace", tube([K, [K[0] + q * 0.016, K[1] + 0.006, K[2] + 0.007], [K[0] + q * 0.03, K[1] - 0.004, K[2] + 0.006], [K[0] + q * 0.022, K[1] - 0.012, K[2] + 0.007], K], 0.0017, 30, 7)); P2.geo("lace", tube([K, [K[0] + q * 0.007, K[1] - 0.012, K[2] + 0.007], [K[0] + q * 0.013, K[1] - 0.031, K[2] + 0.009]], 0.0017, 18, 7)); }
  for (let i = 0; i < NB; i += 4) { const [x, z, nx, nz] = O[i], g = new THREE.BoxGeometry(0.0062, 0.009, 0.0036); g.rotateY(Math.atan2(nx, nz)); g.translate(x + nx * 0.0032, 0.0046, z + nz * 0.0032); P2.geo("sole", worldUV(g)); }
  const line = (v, o, st = 3) => O.map((q, i) => [i, q]).filter(([i]) => i % st === 0).map(([i, q]) => S(i, typeof v === "function" ? v(q[4]) : v, o)), nrmAt = (p) => [p.x, 0.02, p.z - AZ];
  const cuff = line(1.98, 0.001, 5);
  P2.geo("sole", slab(0.0022, 0, 0.0095, 0.0012)); P2.geo("sole", slab(0.0044, 0.009, 0.0185, 0.0018));
  return { P: P2.build(), rub: shell(0, edge, 14, 0.0014), rib2: tube(line(0.13, 0.0022), 0.0009, 240, 6, true), rib: tube(line(edge, 0.0018), 0.0016, 240, 8, true), lea: shell((a) => edge(a) - 0.006, 2, 34), lin: shell(1.5, 2, 6, -0.004), tongue: null, tufts: tuftTube(cuff, 0.0066, { closed: true, step: 0.0042, n: 8, size: 0.0044 }), seams: [{ pts: line((a) => edge(a) + 0.045, 0.0003), closed: true, n: nrmAt }, ...[-1, 1].map((q) => ({ pts: [0.75, 0.95, 1.1, 1.3, 1.5, 1.7, 1.86].map((v) => S(iAt(q * w * (v > 1 ? 1.9 : 1.05)), v, 0.0006)), n: (p) => [p.x, 0.1, p.z - AZ] }))] };
};
const BG = {};
const Boot = ({ side }) => {
  const g = (BG[side] ??= bootBuild(side));
  const rub = grain("brown_leather", 0.09, { color: "#16305C", rough: 0.6, ns: 0.18, env: 0.6, phys: { clearcoat: 0.25, clearcoatRoughness: 0.45 } }), sole = grain("brown_leather", 0.05, { color: "#231B16", rough: 0.95, ns: 0.35, env: 0.35 }), lea = pbr("brown_leather", 0.1, { color: "#FFC48C", gain: 2.2, rough: 0.9, ns: 0.9, env: 0.45, two: true }), flc = pbr("curly_teddy_natural", 0.11, { color: "#FFF6E8", gain: 1.2, ns: 1.8, env: 0.2, two: true });
  return (<group><mesh geometry={g.P.sole} material={sole} /><mesh geometry={g.rub} material={rub} /><mesh geometry={g.rib} material={rub} /><mesh geometry={g.rib2} material={rub} /><mesh geometry={g.lea} material={lea} /><mesh geometry={g.lin} material={flc} /><mesh geometry={g.P.eye} material={brassM()} /><mesh geometry={g.P.lace} material={grain("Fabric030", 0.02, { color: "#B3222E", rough: 0.95, ns: 0.8, env: 0.25 })} />
    <mesh position={[0, 0.112, AZ - 0.002]} rotation-x={-Math.PI / 2} material={flc}><circleGeometry args={[0.031, 32]} /></mesh>
    <Tufts list={g.tufts} color="#F6ECDA" /><Stitches seams={g.seams} L={0.0032} pitch={0.0052} r={0.0004} color="#F0DDB6" /></group>);
};
export const Boots = () => (<group><group position={[-0.045, 0, 0.004]} rotation-y={-0.12}><Boot side={-1} /></group><group position={[0.046, 0, -0.006]} rotation-y={0.2}><Boot side={1} /></group></group>);
