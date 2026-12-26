// @ts-nocheck
// ★ V49 builder E (build 2) — THE SEATING PLAN OF THE STADIUM FILM NIGHT (real metres, the middle of the grass = 0, the giant screen at −z). Pure arithmetic: the same list in Node
//   (scratchpad/e50_count.ts) and in the film.
//   The bowl's plan is a rounded rectangle; a row at offset d is the same shape with corner radius R0 + d. 38 bays run round it. As at real stadium screenings the bays that cannot see the
//   screen are closed: the end behind it and its corners. On the grass stand folding chairs in blocks with aisles.
//   THE CHART: every seat on sale is one of N; exactly 43 % of them carry a sold ticket, 43 % of the chairs on the grass and 43 % of the stands alike, counted off like a fan round the
//   screen's foot from the left.
export const LH = 52, WH = 34, R0 = 16, SP = 0.52;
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

export const FOOT = -38;                                                       // the screen stands here
export const closed = (bi) => { const b = BAYS[bi]; return b.k === "end" ? !!b.far : b.k === "cor" ? b.cz < 0 : false; };
const fan = (x, z, k) => Math.atan2(x, z - FOOT) + 0.006 * Math.sin(k * 12.9898);
/** folding chairs on the grass: { x, z, ry } in blocks; rows 1.33 m apart, chairs 0.76 m; aisles across and along. The field (chairs, people, tickets) is drawn CK times life size against the wall, as if the wall were
 *  a 30 m one: a person must read as a person at phone size. The guests' terrace stands in DECK. */
export const CK = 1.4, DECK = { x0: -4.1, x1: 9.5, z0: 26.6, z1: 36.4 };
export const AIS_X = [-20.4, -10.2, 0, 10.2, 20.4], AIS_Z = [-5.5, 14.5], CH = { x0: -26.6, x1: 26.6, z0: -22, z1: 36.5 };
const chairsRaw = (() => { const o = []; let k = 0; for (let z = CH.z0; z <= CH.z1; z += 1.33) { if (AIS_Z.some((a) => Math.abs(z - a) < 1.5)) continue; for (let x = CH.x0; x <= CH.x1; x += 0.76) { if (AIS_X.some((a) => Math.abs(x - a) < 1.0) || (x > DECK.x0 - 1.6 && x < DECK.x1 + 1.6 && z > DECK.z0 - 1.6)) continue; o.push({ x: x + 0.025 * Math.sin(k * 7.1), z: z + 0.03 * Math.sin(k * 3.7), ry: 0.05 * Math.sin(k * 5.3) - Math.atan2(x, z - FOOT + 30) * 0.12, k: k++ }); } } return o; })();
const raw = (() => { const o = []; let k = 0;
  BAYS.forEach((b, bi) => TIERS.forEach((T, t) => { if (t >= 2 && noUpper(bi)) return; for (let r = 0; r < T.rows; r++) { const d = T.d0 + r * T.dp + 0.42, L = bayLen(b, d), n = Math.floor((L - AISLE) / SP), y = rowY(t, r), v = VOMS.find((q) => q.bay === bi && q.t === t && r >= q.r0 && r <= q.r1);
    for (let i = 0; i < n; i++) { if (v && Math.abs(i - (n - 1) / 2) < v.n / 2 + 0.2) continue; const u = (L / 2 + (i - (n - 1) / 2) * SP) / L, p = at(b, d, u); o.push({ bi, t, r, i, n, u, d, y, x: p.x, z: p.z, k: k++ }); } } }));
  return o; })();
const cutTo = (l, m) => { const n = Math.floor(l.length / m) * m, drop = l.length - n, st = l.length / Math.max(1, drop), c = new Set(); for (let i = 0; i < drop; i++) c.add(Math.floor((i + 0.5) * st)); return l.filter((_, i) => !c.has(i)); };   // a few seats left out (camera decks, wheelchair places) so that 43 % is a whole number
const rank = (l) => l.slice().sort((a, b) => fan(a.x, a.z, a.k) - fan(b.x, b.z, b.k));
export const CHAIRS = rank(cutTo(chairsRaw, 100)), STAND = rank(cutTo(raw.filter((s) => !closed(s.bi)), 100)), SHUT = raw.filter((s) => closed(s.bi));
export const SEATS = CHAIRS.length + STAND.length, LIT = (CHAIRS.length * 43 + STAND.length * 43) / 100;
/** the moment (0…1 of all seats) at which seat i of a group of n is sold: 43 % of either group lies below 0.43 */
export const ordOf = (i, n) => (i + 0.5) / n;
