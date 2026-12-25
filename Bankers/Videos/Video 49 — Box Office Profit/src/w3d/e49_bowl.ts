// @ts-nocheck
// ★ V49 builder E — THE BOWL'S SEATING PLAN (real metres, pitch centre = 0, the scoreboard at −z). Pure arithmetic: the same list in Node and in the film.
//   The bowl's plan is a rounded rectangle; a row at offset d behind the touchline wall is the same shape with corner radius R0 + d. 38 bays run round it in SWEEP order:
//   from the middle of the scoreboard end down the left side to the near end, then up the right side back. A seat's place in `order` is the moment it lights.
//   THE CHART: 40,000 seats; exactly the first 17,200 of the order light = 43 %. The 17,200th is the hero seat, number 43.
export const LH = 60, WH = 42, R0 = 24, SP = 0.52, SEATS = 40000, LIT = 17200;
export const D2 = Math.PI / 180;
export const TIERS = [
  { id: 0, d0: 0.9, rows: 22, y0: 1.35, dy: (r) => 0.28 + 0.0065 * r, dp: 0.8 },
  { id: 1, d0: 14.7, rows: 14, y0: 12.0, dy: () => 0.50, dp: 0.8 },
  { id: 2, d0: 24.4, rows: 7, y0: 21.6, dy: () => 0.55, dp: 0.8 },       // the upper tier's front block
  { id: 3, d0: 32.4, rows: 11, y0: 26.75, dy: () => 0.60, dp: 0.8 },     // behind the cross gangway
];
export const rowY = (t, r) => { let y = TIERS[t].y0; for (let i = 0; i < r; i++) y += TIERS[t].dy(i); return y; };
export const GANG = { d0: 24.4 + 7 * 0.8, d1: 32.4, y: rowY(2, 6) };       // the walkway at the last front row's own level
export const OUT_D = 43.0;
// bays: straight ones 12 m, corner ones 18°
export const BAYS = (() => { const b = []; const end = (x0, x1, far) => b.push({ k: "end", a: x0, b: x1, far }), side = (z0, z1, left) => b.push({ k: "side", a: z0, b: z1, left }), cor = (cx, cz, a0, a1) => b.push({ k: "cor", cx, cz, a: a0, b: a1 });
  end(6, -6, 1); end(-6, -18, 1); for (let i = 0; i < 5; i++) cor(-18, -36, 180 + 90 - 0 + i * 18, 180 + 90 + (i + 1) * 18);     // angle measured so that (sin, cos) → see at()
  for (let i = 0; i < 6; i++) side(-36 + i * 12, -24 + i * 12, 1); for (let i = 0; i < 5; i++) cor(-18, 36, i * 18, (i + 1) * 18);
  end(-18, -6, 0); end(-6, 6, 0); end(6, 18, 0); for (let i = 0; i < 5; i++) cor(18, 36, 90 + i * 18, 90 + (i + 1) * 18);
  for (let i = 0; i < 6; i++) side(36 - i * 12, 24 - i * 12, 0); for (let i = 0; i < 5; i++) cor(18, -36, 180 + i * 18, 180 + (i + 1) * 18); end(18, 6, 1);
  return b; })();
export const noUpper = (i) => [0, 1, 2, 3, 35, 36, 37].includes(i);           // the upper tier is open behind the scoreboard
/** the point of bay b at offset d, u ∈ [0, 1] along the sweep: { x, z, ox, oz } (o = the outward direction) */
export const at = (b, d, u) => {
  const v = b.a + (b.b - b.a) * u;
  if (b.k === "end") return b.far ? { x: v, z: -LH - d, ox: 0, oz: -1 } : { x: v, z: LH + d, ox: 0, oz: 1 };
  if (b.k === "side") return b.left ? { x: -WH - d, z: v, ox: -1, oz: 0 } : { x: WH + d, z: v, ox: 1, oz: 0 };
  const a = v * D2, ox = -Math.cos(a), oz = Math.sin(a); return { x: b.cx + ox * (R0 + d), z: b.cz + oz * (R0 + d), ox, oz };
};
export const bayLen = (b, d) => (b.k === "cor" ? Math.abs(b.b - b.a) * D2 * (R0 + d) : Math.abs(b.b - b.a));
export const AISLE = 1.24;
/** vomitories: the opening's bay, tier and rows (seats left out round it) */
export const VOMS = (() => { const v = []; BAYS.forEach((b, i) => { if (i % 2 === 0) v.push({ bay: i, t: 0, r0: 9, r1: 13, n: 6 }); else v.push({ bay: i, t: 1, r0: 3, r1: 6, n: 6 }); }); return v; })();
export const HERO = { bay: 16, t: 3, r: 10 };   // the top row: nothing behind it but the rim walkway, so the camera can come down over the wall
export const SEATLIST = (() => {
  const raw = [];
  BAYS.forEach((b, bi) => TIERS.forEach((T, t) => { if (t >= 2 && noUpper(bi)) return; for (let r = 0; r < T.rows; r++) { const d = T.d0 + r * T.dp + 0.42, L = bayLen(b, d), n = Math.floor((L - AISLE) / SP), y = rowY(t, r), v = VOMS.find((q) => q.bay === bi && q.t === t && r >= q.r0 && r <= q.r1);
    for (let i = 0; i < n; i++) { if (v && Math.abs(i - (n - 1) / 2) < v.n / 2 + 0.2) continue; raw.push({ bi, t, r, i, n, u: (L / 2 + (i - (n - 1) / 2) * SP) / L, d, y }); } } }));
  // the hero sits a little past the middle of its row; seats are left out (hatches and camera decks at the back of the lower tier) until he is no. 17,200 of 40,000
  const hi = raw.findIndex((s) => s.bi === HERO.bay && s.t === HERO.t && s.r === HERO.r && s.i === Math.round(s.n * 0.55));
  const before = hi - (LIT - 1), after = raw.length - hi - 1 - (SEATS - LIT);
  const cut = new Set(), take = (list, k) => { const step = list.length / Math.max(1, k); for (let i = 0; i < k; i++) cut.add(list[Math.floor(i * step)]); };
  const pool = (lo, hi2) => { const o = []; for (let i = lo; i < hi2; i++) { const s = raw[i]; if (s.t === 0 && s.r >= 19) o.push(i); } return o; };
  if (before > 0) take(pool(0, hi), before); if (after > 0) take(pool(hi + 1, raw.length), after);
  const list = raw.filter((_, i) => !cut.has(i));
  return { list, before, after, raw: raw.length, hero: list.findIndex((s) => s === raw[hi]) };
})();
