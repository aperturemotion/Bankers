// @ts-nocheck
// ★ V45 builder B — station DAY (THE OPENING BELL): the one schedule every part reads (frames come ONLY from the take's words).
//   "On June 12, SpaceX started trading on the Nasdaq. That day, Bloomberg and Forbes put Musk at about $1.1 trillion."
import { WIN, wAt, wEndAt } from "./windows";

let _t = null;
export const T45 = () => {
  if (_t) return _t;
  const w = WIN().day, s0 = w.start;
  const june = wAt("June 12,", s0), spacex = wAt("SpaceX", s0), started = wAt("started", s0), trading = wAt("trading", s0), nasdaq = wAt("Nasdaq.", s0);
  const that = wAt("That", nasdaq), bloom = wAt("Bloomberg", s0), forbes = wAt("Forbes", s0), tril = wAt("$1.1 trillion.", s0), trilE = wEndAt("$1.1 trillion.", s0);
  _t = {
    s0, end: w.end, june, spacex, started, trading, nasdaq, that, bloom, forbes, tril, trilE,
    K: started,                 // the hammer meets the bell ON "started"
    drop: started - 4,          // the cam's step lets the follower go: 4 frames of spring-driven flight
    // the calendar: THURSDAY JUNE 11 is almost down on the back board at the cut (180) and pats down as "June 12," starts — the cut never
    // lands on the leaf standing on edge (in the first render its white back stood over the page for four frames and dropped in two)
    flip: [june - 21, june + 2],
    // the last flap of each row lands on (just after the first frame of) its word
    // ★ upgrade: BOTH figure rows finish inside "$1.1 trillion." + 0…2 f (v1 landed the second row 7 f late)
    land: { spacex: spacex + 1, nasdaq: nasdaq + 2, bloom: bloom + 1, forbes: forbes + 2, fig1: tril + 1, fig2: tril + 2 },
    // ★ upgrade: a row runs for RUN frames only (first card let go → last card down), so the board is still — and silent — between rows
    run: { spacex: 24, nasdaq: 25, bloom: 24, forbes: 19, fig1: 26, fig2: 26 },
    tape0: started + 2,         // the first ticker tape is let go as the bell is struck
  };
  return _t;
};

// ── the striker's kinematics (pure functions of the frame; angles in radians) ─────────────────────────────────────────────────
export const D2R = Math.PI / 180;
const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
// ★ upgrade: the cam picks the follower up LATER (190° past its step, was 100°): the hammer stands at rest until ≈ 28 f before the release and
//   is drawn back over ≈ 25 f — the wind-up now happens IN the settled bell framing instead of during the move from the calendar
export const STRIKE = { rest: 5 * D2R, max: 24 * D2R, camRate: 6, pick: 190, hang: 0.9 };
/** the cam's angle in DEGREES past its step (0 = the step is at the follower): 6°/frame, then it runs out and locks 48° past the step */
export const camDeg = (f) => {
  const t = T45(), s = f - t.drop;
  if (s <= 2) return 360 + STRIKE.camRate * s;                       // (360 = the step)
  const x = Math.min(1, (s - 2) / 12);
  return 360 + STRIKE.camRate * (2 + 12 * (x - (Math.pow(x, 6) - 3 * Math.pow(x, 5) + 2.5 * Math.pow(x, 4))));
};
/** the follower's lift for a cam angle (degrees within one turn, 0…360): rest until the cam picks it up at 100°, an eased lift, a short hang */
export const liftOf = (deg) => {
  const d = ((deg % 360) + 360) % 360;
  if (d < STRIKE.pick) return STRIKE.rest;
  return STRIKE.rest + (STRIKE.max - STRIKE.rest) * sm((d - STRIKE.pick) / ((360 - STRIKE.pick) * STRIKE.hang));
};
/** the hammer's angle away from the bell (0 = its ball on the sound bow) */
export const hammerAng = (f) => {
  const t = T45();
  if (f <= t.drop) return liftOf(camDeg(f) - 1e-6);
  if (f <= t.K) { const u = (f - t.drop) / (t.K - t.drop); return STRIKE.max * (1 - u * u); }
  const s = f - t.K;
  return STRIKE.rest * (1 - Math.exp(-s / 1.5)) + 6 * D2R * Math.exp(-0.22 * s) * Math.sin((2 * Math.PI * s) / 10);
};
/** the bell's swing about its pin (radians; negative = its mouth pushed away from the hammer): a damped pendulum, period 34 f */
/** ★ upgrade: 4.2° (its return swing stays 7 mm clear of the resting hammer) and a longer ring-down (τ 85 f), so the bell is still dying away under the settled board at the end of the scene */
export const bellAng = (f) => { const s = f - T45().K; return s <= 0 ? 0 : -4.2 * D2R * Math.exp(-s / 85) * Math.sin((2 * Math.PI * s) / 34); };
/** the first frame a row's first card is let go (the row's sound starts here) */
export const rowStart = (id) => { const t = T45(); return t.land[id] - t.run[id]; };
