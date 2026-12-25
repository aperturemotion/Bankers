// @ts-nocheck
// ★ V48 HOOK "THE CRACKING ICE" (Timur picked it 2026-12-24) — the one clock and layout: the broken plate of lake ice, when each crack gets where, the presents
//   standing on it, how the ice sags before it goes. Pure maths (no three.js), shared by the pictures (i48_lake / i48_gifts), the camera and the
//   offline physics (scratchpad/i48_sim.mjs → i48_fall.ts).
//   Lake units: metres, the UNDERSIDE of the ice is y = 0, its top y = HT; the camera is in the water below (y < 0) and looks up and along −z. The tag is at the origin.
import { WIN, wAt } from "./windows";
export const T = () => { const h = WIN().hook, year = Math.round(wAt("year")); return { a: h.start, nine: Math.round(wAt("9.1%")), more: Math.round(wAt("more")), year, R: Math.round(wAt("The", year)) - 8, main: Math.round(wAt("main", year)), cut: h.end, end: h.end }; };   // cut = the lake's last frame (the store is drawn from the next one)
export const HT = 0.24, LEVEL = 0.19;                                           // ice thickness; the water's own surface inside the holes
export const TAG = { w: 0.66, h: 0.66 / 1.608, y: 0.105, tilt: 0.10 };           // frozen flat in the ice, leaning a little to the camera
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };

// ── what stands on the ice (x, z = the middle of its base) ──────────────────────────────────────────────────────────────────
export const GIFTS = [
  { w: 0.50, h: 0.40, d: 0.42, x: -0.37, z: -0.74, yaw: 0.22, paper: "plaid", rib: "#EADBB6", bow: "top" },
  { w: 0.42, h: 0.52, d: 0.38, x: 0.40, z: -0.82, yaw: -0.25, paper: "stars", rib: "#C9252F", bow: "top" },
  { w: 0.38, h: 0.30, d: 0.36, x: 0.03, z: -1.28, yaw: 0.10, paper: "gold", rib: "#A81F2A", bow: "top" },
  { w: 0.48, h: 0.34, d: 0.42, x: -0.62, z: -1.42, yaw: -0.18, paper: "candy", rib: "#F1ECE0", bow: "top" },
  { w: 0.40, h: 0.60, d: 0.38, x: 0.66, z: -1.50, yaw: 0.16, paper: "stripe", rib: "#1F5A3E", bow: "top" },
  { w: 0.54, h: 0.30, d: 0.44, x: 0.02, z: -1.98, yaw: -0.08, paper: "holly", rib: "#A81F2A", bow: "top" },
  { w: 0.36, h: 0.48, d: 0.36, x: -0.62, z: -2.14, yaw: 0.30, paper: "goldred", rib: "#C9252F", bow: "top" },
  { w: 0.42, h: 0.38, d: 0.40, x: 0.62, z: -2.22, yaw: -0.2, paper: "winter", rib: "#D9DEE6", bow: "top" },
  { w: 0.28, h: 0.24, d: 0.26, x: -0.84, z: -0.36, yaw: -0.35, paper: "dots", rib: "#1F5A3E", bow: "top" },
  { w: 0.26, h: 0.28, d: 0.26, x: 0.83, z: -0.34, yaw: 0.4, paper: "pines", rib: "#A81F2A", bow: "top" },
  { w: 0.46, h: 0.40, d: 0.44, x: 0.12, z: 0.47, yaw: 0.32, paper: "hero", rib: "#C9821C", bow: "top", hero: true },
];
/** ★ rev 3 (Timur: "more accent on the gift, like drowning under the ice"): the big present stands alone over the tag, goes through first and sinks before the lens */
export const HERO = GIFTS.length - 1;
export const HEAP = [0, -1.25];                                                 // the middle of the presents

// ── the plate: a Voronoi net with rough edges ───────────────────────────────────────────────────────────────────────────────
export const REG = { x0: -2.7, x1: 2.7, z0: -4.0, z1: 1.9 };
const sites = (() => {
  const S = [[0, 0]], far = (x, z, d) => S.every((q) => Math.hypot(q[0] - x, q[1] - z) > d);
  // a ring of pieces round the tag's own block (its half-sizes ≈ 0.40 × 0.27)
  for (const [x, z] of [[-0.84, 0.05], [-0.62, 0.42], [-0.16, 0.56], [0.27, 0.54], [0.66, 0.40], [0.83, -0.06], [0.52, -0.48], [0.12, -0.55], [-0.27, -0.56], [-0.64, -0.42]]) S.push([x + 0.05 * (rnd(S.length * 3) - 0.5), z + 0.05 * (rnd(S.length * 5) - 0.5)]);
  for (let k = 0, n = 0; k < 9000 && n < 104; k++) { const x = REG.x0 + rnd(k * 3 + 1) * (REG.x1 - REG.x0), z = REG.z0 + rnd(k * 3 + 2) * (REG.z1 - REG.z0), r = Math.hypot(x / 1.1, (z + 0.9) / 1.6), d = 0.27 + 0.16 * Math.max(0, r - 0.7); if (Math.hypot(x / 1.45, z) < 0.62) continue; if (far(x, z, d)) { S.push([x, z]); n++; } }
  return S;
})();
const clip = (P, nx, nz, c, j) => { const o = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], da = nx * a.x + nz * a.z - c, db = nx * b.x + nz * b.z - c; if (da <= 0) o.push(a); if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const t = da / (da - db); o.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, j: da < 0 ? j : a.j }); } } return o; };   // p.j = the neighbour across the edge that STARTS at p
let _P = null;
/** cells: { c:[x,z] centre, V:[{x,z,j,n}] corners, E:[{ j, pts:[[x,z,t]] }] rough edges with the frame a crack reaches each point, live } */
export const PLATE = () => {
  if (_P) return _P;
  const nodes = [], node = (x, z) => { let i = nodes.findIndex((q) => Math.abs(q[0] - x) + Math.abs(q[1] - z) < 2e-5); if (i < 0) { i = nodes.length; nodes.push([x, z]); } return i; };
  const cells = sites.map((s, i) => {
    let P = [{ x: REG.x0, z: REG.z0, j: -1 }, { x: REG.x1, z: REG.z0, j: -1 }, { x: REG.x1, z: REG.z1, j: -1 }, { x: REG.x0, z: REG.z1, j: -1 }];
    sites.forEach((q, j) => { if (j === i) return; const nx = q[0] - s[0], nz = q[1] - s[1], c = (q[0] * q[0] + q[1] * q[1] - s[0] * s[0] - s[1] * s[1]) / 2; P = clip(P, nx, nz, c, j); });
    P = P.filter((p, k) => { const q = P[(k + 1) % P.length]; return Math.hypot(p.x - q.x, p.z - q.z) > 1e-4; });
    P.forEach((p) => { p.n = node(p.x, p.z); }); let A = 0, cx = 0, cz = 0; P.forEach((p, k) => { const q = P[(k + 1) % P.length], w = p.x * q.z - q.x * p.z; A += w; cx += (p.x + q.x) * w; cz += (p.z + q.z) * w; });
    return { i, c: [cx / (3 * A), cz / (3 * A)], area: Math.abs(A / 2), V: P };
  });
  // the crack net: how far (weighted) each corner is from the far presents; it runs fast down the corridor to the tag and slowly to the sides
  const adj = nodes.map(() => []);
  cells.forEach((c) => c.V.forEach((p, k) => { const q = c.V[(k + 1) % c.V.length]; if (p.j < 0 || p.j < c.i) return; const L = Math.hypot(p.x - q.x, p.z - q.z), mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2, run = mz > -2.4 && mz < 0.1 && Math.abs(mx + 0.08 - 0.10 * Math.sin(mz * 3)) < 0.24; const w = L * (run ? 0.5 : 1.25 + 1.0 * rnd(c.i * 31 + p.j)); adj[p.n].push([q.n, w]); adj[q.n].push([p.n, w]); }));
  const D = nodes.map(() => 1e9), done = nodes.map(() => false); let s0 = 0; nodes.forEach((q, i) => { if (Math.hypot(q[0] + 0.05, q[1] + 2.25) < Math.hypot(nodes[s0][0] + 0.05, nodes[s0][1] + 2.25)) s0 = i; }); D[s0] = 0;
  for (;;) { let u = -1; D.forEach((d, i) => { if (!done[i] && d < 1e8 && (u < 0 || d < D[u])) u = i; }); if (u < 0) break; done[u] = true; for (const [v, w] of adj[u]) if (D[u] + w < D[v]) D[v] = D[u] + w; }
  const { nine, R } = T(), ring = cells[0].V.map((p) => D[p.n]), D0 = Math.min(...ring), D1 = Math.max(...ring), DM = Math.max(...D.filter((d) => d < 1e8));
  // frame 0 already has cracks; the first one reaches the tag's block 2 f before "9.1%", creeps round it while the number is read, then the whole plate goes in pulses
  const time = (d) => { if (d <= D0) return -26 + (nine - 2 + 26) * Math.pow(d / D0, 0.85); if (d <= D1) return nine - 2 + 34 * Math.pow((d - D0) / (D1 - D0), 0.9); const t = nine + 32 + (R - 6 - nine - 32) * Math.pow(Math.min(1, (d - D1) / (DM - D1)), 0.75); return t + 2.6 * Math.sin((t / 19) * Math.PI * 2); };
  cells.forEach((c) => { c.E = c.V.map((p, k) => { const q = c.V[(k + 1) % c.V.length], L = Math.hypot(q.x - p.x, q.z - p.z), fw = p.n < q.n, a = fw ? p : q, b = fw ? q : p, id = Math.min(p.n, q.n) * 911 + Math.max(p.n, q.n) * 17, n = Math.max(1, Math.round(L / 0.05)), am = p.j < 0 ? 0 : Math.min(0.022, 0.10 * L), ux = (b.x - a.x) / L, uz = (b.z - a.z) / L, da = D[a.n], db = D[b.n];
      const pts = []; for (let m = 0; m <= n; m++) { const t = m / n, o = m === 0 || m === n ? 0 : am * (1.5 * (rnd(id + 7) - 0.5) * Math.sin(t * Math.PI) + 1.3 * (rnd(id + m * 13) - 0.5)); const w = Math.abs(db - da) + L * 0.35, d = Math.min(da + t * w, db + (1 - t) * w); pts.push([a.x + ux * t * L - uz * o, a.z + uz * t * L + ux * o, p.j < 0 ? 1e4 : time(d)]); }
      if (!fw) pts.reverse(); return { j: p.j, pts }; });
    const [x, z] = c.c; c.live = c.V.every((p) => p.j >= 0) && Math.hypot(x / 1.5, (z + 0.85) / 2.05) < 1; });
  return (_P = { cells, live: cells.filter((c) => c.live).map((c) => c.i), time, D0, D1, DM });
};

// ── before it goes: the plate bows under the weight, every piece a stiff tile ───────────────────────────────────────────────
const bowl = (x, z) => { const a = Math.exp(-((x * x) / 0.55 + ((z - 0.32) * (z - 0.32)) / 0.42)), b = Math.exp(-((x * x) / 1.1 + ((z + 1.1) * (z + 1.1)) / 1.3)); return 0.105 * a + 0.058 * b; };
/** the plate gives three times before it goes, on "costs … more … year" (GIVES), each a short drop that settles; then it runs away. 0 → 1 */
export const GIVES = () => { const { more, year } = T(); return [44, more, year - 2]; };
const give = (t) => { if (t <= 0) return 0; const u = Math.min(1, t / 4), v = Math.max(0, Math.min(1, (t - 3) / 7)); return u * u * (3 - 2 * u) + 0.13 * Math.sin(Math.PI * v) * (1 - v); };
export const press = (f) => { const { R } = T(), G = GIVES(), u = Math.max(0, Math.min(1, (f - G[0]) / (R - G[0]))), w = Math.max(0, Math.min(1, (f - (R - 11)) / 11)); return 0.09 * give(f - G[0]) + 0.16 * give(f - G[1]) + 0.21 * give(f - G[2]) + 0.14 * Math.pow(u, 1.5) + 0.40 * w * w; };
const grad = (x, z) => { const e = 0.03; return [(bowl(x + e, z) - bowl(x - e, z)) / (2 * e), (bowl(x, z + e) - bowl(x, z - e)) / (2 * e)]; };
/** a tile's drop and tilt (about x and z) at frame f */
export const sagAt = (x, z, k, f) => { const s = press(f), g = grad(x, z); return { y: -s * bowl(x, z), rx: -s * g[1] * 0.9 + s * 0.02 * (rnd(k * 7 + 1) - 0.5), rz: s * g[0] * 0.9 + s * 0.02 * (rnd(k * 7 + 2) - 0.5) }; };
