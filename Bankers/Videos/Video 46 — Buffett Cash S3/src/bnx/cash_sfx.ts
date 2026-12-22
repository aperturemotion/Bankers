// @ts-nocheck
// ★ Timur, 2026-12-22 (fifth note): "make sure there's sound effects of the stacks of cash sort of landing on each other, and anywhere else
// where it's applicable." One landing sound per stack that lands (real wads of notes thrown down, two takes + a heavier one), on the
// frame it lands; the takes alternate and the level wanders a little so a run never sounds like a machine.
const WANDER = [1, 0.8, 0.92, 0.74, 0.96, 0.84];
/** frames: the landing frames, in order; the last one is the heavy one unless soft */
export const cashLandings = (frames, vol = 1, soft = false) =>
  frames.map((a, k) => ({ job: "cashland", a, s: !soft && k === frames.length - 1 ? "cashheavy" : k % 2 ? "cashland2" : "cashland1", vol: vol * (k === frames.length - 1 ? 1 : WANDER[k % WANDER.length]) }));
/** n landings spread evenly from a to b (a pile that streams in too fast to give each strap its own) */
export const cashRun = (a, b, n, vol = 1) => cashLandings(Array.from({ length: n }, (_, k) => a + ((b - a) * k) / (n - 1)), vol);
