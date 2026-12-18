// @ts-nocheck
// ★ V45 builder E — the multiplying machine's gear train, as pure numbers (no three.js): tooth counts, centres, the mesh law, the tooth
//   outline, and the numerical proof that no tooth ever enters another wheel (gearCheck, run by scratchpad/e45_check.mjs).
//   Crank pinion A(8) → B(20) [module 10.8 mm] · B′(16) → C(28) · C′(14) → D(28) · D′(14) → E(21) [module 7.2 mm]: 2.5 × 1.75 × 2 × 1.5 = 13.125 : 1.
//   The first stage is coarse on purpose: at the crank's top speed (≈ 14°/frame) the 8-tooth pinion passes 0.31 teeth a frame — no strobing.
// ★ upgrade round: two more meshes, so the train fills the window — E′(12) → F(24) [module 6 mm] carries the reduction on toward the
//   register (26.25 : 1 at F), and a 9-tooth follower G rides the big wheel B from below (a branch: its driver is B itself, `noA`).
//   Every stage names its shafts (`from` → `to`), so a branch is just another row; the mesh law is the same for all of them.
export const STAGES = [   // driver teeth, driven teeth, module, direction of the line of centres (degrees), the stage's layer (z)
  { from: 0, to: 1, n1: 8, n2: 20, m: 0.0108, al: 165, z: 0.15 }, { from: 1, to: 2, n1: 16, n2: 28, m: 0.0072, al: 200, z: 0.13 },
  { from: 2, to: 3, n1: 14, n2: 28, m: 0.0072, al: 160, z: 0.11 }, { from: 3, to: 4, n1: 14, n2: 21, m: 0.0072, al: 205, z: 0.09 },
  { from: 4, to: 5, n1: 12, n2: 24, m: 0.006, al: 150, z: 0.17 },
  { from: 1, to: 6, n1: 20, n2: 9, m: 0.0108, al: 290, z: 0.15, noA: true },
];
export const NSHAFT = 7;
export const SHAFTS = (() => {
  const p = [[0.345, 0.655]];
  STAGES.forEach((s) => { const d = (s.m * (s.n1 + s.n2)) / 2, a = (s.al * Math.PI) / 180; p[s.to] = [p[s.from][0] + d * Math.cos(a), p[s.from][1] + d * Math.sin(a)]; });
  return p;
})();
export const RATIO = STAGES.slice(0, 4).reduce((k, s) => (k * s.n2) / s.n1, 1);
/** the shafts' angles for a crank angle phi: every pair stays in mesh (a tooth of the driver on the line of centres ↔ a gap of the
 *  driven wheel); the ratio and the sense of rotation follow from the tooth counts */
export const train = (phi) => {
  const th = [phi];
  STAGES.forEach((s) => {
    const al = (s.al * Math.PI) / 180, u = ((al - th[s.from]) * s.n1) / (2 * Math.PI);
    th[s.to] = al + Math.PI - ((2 * Math.PI) / s.n2) * (0.5 - u);
  });
  return th;
};
// tooth outline (tooth 0 centred on angle 0). The flanks follow a cycloid-like taper: root, pitch, shoulder, tip. Teeth are thinner than
// the gaps (TH of the pitch at the pitch circle), so there is real backlash for the settle.
export const TOOTH = { add: 0.8, ded: 1.15, root: 0.3, pitch: 0.215, sh: 0.15, tip: 0.055 };
export const toothPts = (N, m, T = TOOTH) => {
  const r = (m * N) / 2, ra = r + T.add * m, rs = r + 0.5 * T.add * m, rr = r - T.ded * m, p = (2 * Math.PI) / N, out = [];
  for (let k = 0; k < N; k++) {
    const c = k * p;
    for (const [rad, da] of [[rr, -T.root], [r, -T.pitch], [rs, -T.sh], [ra, -T.tip], [ra, T.tip], [rs, T.sh], [r, T.pitch], [rr, T.root]]) out.push([rad * Math.cos(c + da * p), rad * Math.sin(c + da * p)]);
  }
  return out;
};
const inPoly = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < ((b[0] - a[0]) * (pt[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const segHit = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
/** over a whole run of the crank: does any tooth edge of a driver cross an edge of its driven wheel? (0 hits = a clean mesh) */
export const gearCheck = (T = TOOTH, wob = []) => {
  const hits = STAGES.map(() => 0); let n = 0;
  for (let q = 0; q <= 900; q++) {
    const th = train(-0.45 + (q / 900) * 7.2).map((t, i) => t + (wob[i] ?? 0));
    STAGES.forEach((s, i) => {
      const [ax, ay] = SHAFTS[s.from], [bx, by] = SHAFTS[s.to];
      const Wd = (P, t, x, y) => P.map(([px, py]) => [x + px * Math.cos(t) - py * Math.sin(t), y + px * Math.sin(t) + py * Math.cos(t)]);
      const Aw = Wd(toothPts(s.n1, s.m, T), th[s.from], ax, ay), Bw = Wd(toothPts(s.n2, s.m, T), th[s.to], bx, by);
      // only the teeth near the line of centres can touch
      const mx = (ax + bx) / 2, my = (ay + by) / 2, near = (P) => P.map((p, k) => [p, P[(k + 1) % P.length]]).filter(([p]) => Math.hypot(p[0] - mx, p[1] - my) < 4 * s.m);
      const ea = near(Aw), eb = near(Bw);
      for (const [a, b] of ea) for (const [c, d] of eb) { n++; if (segHit(a, b, c, d)) hits[i]++; }
      for (const [a] of ea) if (inPoly(a, Bw)) hits[i]++;
    });
  }
  return { hits, n, ratio: RATIO, shafts: SHAFTS.map((p) => p.map((v) => +v.toFixed(4))) };
};
