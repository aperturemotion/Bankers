// @ts-nocheck
// ★ V45 builder C — THE CHART RECORDER's clock: the chart's real points, the paper feed and the pen as pure functions of the film frame.
//   THE LINE PASSES ONLY THROUGH THE REAL POINTS (FACTCHECK): JUN 12 $1.1T → JUN 16 $1.45T (Forbes, intraday peak) → JUN 25 $962B →
//   JUL 27 $695.7B, monotone between them (a shape-preserving cubic: no invented peaks or dips). One day of paper = DAY metres.
import { WIN, wAt, wEndAt } from "./windows";

export const DAY = 0.012;                                             // metres of paper per day (45 days = 0.54 m)
export const DAYS = [0, 4, 13, 45];                                   // JUN 12, JUN 16, JUN 25, JUL 27 (days after June 12, 2026)
export const VALS = [1.1, 1.45, 0.962, 0.6957];                       // $ trillion
export const TICKS = [[0, "JUN 12"], [4, "JUN 16"], [13, "JUN 25"], [42, "JUL 24"], [45, "JUL 27"]];
// the value axis on the paper: $0.5T at y 0.06 m … $1.5T at y 0.56 m (0.5 m per $ trillion)
export const Y = (v) => 0.06 + (v - 0.5) * 0.5;

// a monotone cubic Hermite (Fritsch–Carlson) through (xs, ys); m0/m1: forced end slopes (undefined = the secant)
export const pchip = (xs, ys, m0, m1) => {
  const n = xs.length, d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = m0 ?? d[0]; m[n - 1] = m1 ?? d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else { const h0 = xs[i] - xs[i - 1], h1 = xs[i + 1] - xs[i], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
};
// the fortune by date (days after JUN 12): rises quickly and rounds into the peak, falls away, then the long slow decline
export const VAL = pchip(DAYS, VALS, 0.13, -0.0083);
// the day the line crosses $700 BILLION (just before JUL 27's $695.7B)
export const D700 = (() => { let a = 13, b = 45; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (VAL(c) > 0.7) a = c; else b = c; } return (a + b) / 2; })();
export const D1T = (() => { let a = 4, b = 13; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (VAL(c) > 1.0) a = c; else b = c; } return (a + b) / 2; })();

let _T = null;
export const T = () => {
  if (_T) return _T;
  const wt = WIN().top, ws = WIN().slide, s0 = wt.start, s1 = ws.start, end = ws.end;
  const four = wAt("four", s0), highest = wAt("highest,", s0), forbes = wAt("forbes", s0), about = wAt("about", forbes), peak = wAt("$1.45 trillion.", s0);
  const then = wAt("then", s1), fell = wAt("fell.", s1), he = wAt("he", fell), former = wAt("former", s1), tril = wAt("trillionaire.", former);
  const by = wAt("by", tril), jul = wAt("July 27,", by), below = wAt("below", by), b700 = wAt("$700 billion.", by);
  // the paper feed's key frames → the date under the pen. It runs JUN 12 → JUN 16 on "Four days later, at its highest,", waits at the
  // peak, runs on to JUN 25 on "Then SpaceX shares fell." and to JUL 24 (the day of the post) as the stamp falls, waits, then creeps
  // JUL 24 → JUL 27 so that the pen crosses the $700 BILLION line exactly ON "$700 billion." and comes to rest on $695.7B just after.
  // UPGRADE: the fall to JUN 25 is complete 10 f before "fell." (it was 4), so the line crosses under $1 TRILLION while the pen is still
  // well inside the frame — the camera now leaves for the card earlier
  const kf = [[four - 1, 0], [highest + 6, 4], [then - 1, 4], [fell - 10, 13], [former - 1, 42], [by - 2, 42], [b700, D700], [b700 + 10, 45]];
  const date = pchip(kf.map((k) => k[0]), kf.map((k) => k[1]), 0, 0);
  _T = { s0, s1, end, four, highest, forbes, about, peak, then, fell, he, former, tril, by, jul, below, b700, kf, date,
    flag1: peak,                // UPGRADE: the PEAK flag meets its stop ON "$1.45 trillion." (it was 1 f late); it starts 10 f earlier, after a wind-up
    flag2: b700,                // UPGRADE: the BELOW $700 BILLION flag meets its stop ON "$700 billion." (it was 2 f late), as the pen crosses the line
    hit: former,                // the stamp's die meets the card
  };
  return _T;
};
export const dateAt = (f) => T().date(f);
export const feedAt = (f) => DAY * dateAt(f);                         // metres of paper past the pen
export const penY = (f) => Y(VAL(dateAt(f)));                         // the nib's height on the paper
export const dragY = (f) => Y(VAL(Math.min(dateAt(f), 4)));           // the drag pointer keeps the highest value the pen reached
// a hinged flag thrown by its spring: a latch wind-up (−back), a 10-frame swing 0 → 1 that meets its stop at `hit`, then it chatters on
// the stop (rebounds that die away) — never through the stop
export const flagOpen = (f, hit, back = 0.03) => {
  const a = hit - 10;
  if (f <= a - 6) return 0;
  if (f <= a) { const t = (f - (a - 6)) / 6; return -back * Math.sin(Math.PI * t * 0.5) ** 2; }
  if (f < hit) { const t = (f - a) / 10; return -back + (1 + back) * (0.4 * t + 0.6 * t * t); }
  const u = f - hit; return 1 - 0.085 * Math.exp(-0.2 * u) * Math.abs(Math.sin((Math.PI * u) / 5.5));
};
// the stamp arm's opening angle (rad): at rest REST, a wind-up, the fall to contact ON `hit`, the squash (negative = the rubber die
// compressed), the release, and the spring carrying it back up with an overshoot and a settle
export const REST = (78 * Math.PI) / 180;
export const armAngle = (f) => {
  const h = T().hit, up = REST + 0.14;
  const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
  if (f <= h - 14) return REST;
  if (f <= h - 7) return REST + 0.14 * sm((f - (h - 14)) / 7);
  if (f <= h) { const t = (f - (h - 7)) / 7; return up * (1 - Math.pow(t, 2.4)); }
  if (f <= h + 2) return -0.022 * Math.sin((Math.PI / 2) * ((f - h) / 2));          // squash: 3.2 mm of the 8-mm rubber
  if (f <= h + 4) return -0.022 * (1 - sm((f - h - 2) / 2));                         // the rubber lets go (UPGRADE: a frame sooner — "(FORMER)" shows by hit + 8)
  const u = f - (h + 4); const w = (2 * Math.PI) / 17, d = 0.22;
  return REST * (1 - Math.exp(-d * u) * (Math.cos(w * u) + (d / w) * Math.sin(w * u)));
};
