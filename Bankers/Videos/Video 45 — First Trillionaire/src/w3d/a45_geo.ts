// @ts-nocheck
// ★ V45 builder A — THE TRILLION LINE: dimensions and the word-keyed timelines of the gauge tower (pure functions of the frame).
//   Local frame = the station origin [0,0,0]; the tower faces +z (the camera side); 1 unit = 1 m.
//   SCALE: y = 1.0 + $billions × 0.005  (5 m per $1 TRILLION): $0 at 1.0, THE LINE ($1,000B) at 6.0, $1.5 TRILLION at 8.5.
//   The carriage's datum is the rocket's NOSE TIP = the top edge of the brass yoke bar (the pointer): nose(f) below.
import { ease, clamp01, smoother } from "./kit";
import { spring, anticipate, wobble, breathe } from "./mx";
import { WIN, wAt } from "./windows";

export const yOf = (B) => 1.0 + B * 0.005;
export const Y_LINE = yOf(1000), Y946 = yOf(946), Y1100 = yOf(1100);
export const D = {
  colX: 1.22, colW: 0.4, colD: 0.4, inner: 1.02, colTop: 9.0, plinth: 0.7,
  rackP: (2 * Math.PI * 0.18) / 27, pinR: 0.18, pinN: 27, pinX: 1.02 - 0.011 - 0.18,   // rack pitch 41.9 mm, pinion pitch radius, its centre x
  rocketZ: 0.42, rocketS: 1.2,            // the rocket's axis and scale (1.2 m tall)
  crossDY: -1.44,                         // the cross-head's centre below the nose
  hubX: -0.425, hubDY: -0.75, hubZ: 0.3, hubR: 0.4, wheelR: 0.36, wheelW: 0.135, wheelX: [-0.5, -0.358, -0.216],   // the FORTUNE drum counter
  tubeY: 6.022, tubeR: 0.022, tubeZ: -0.3, beamY: 6.12, plaqueY: 6.85, plaqueH: 0.3, plaqueW: 1.7, plaqueZ: -0.33,
  prismY: 7.26, prismZ: -0.36, prismS: 0.4,
  calX: 0.52, calHingeX: 1.3, calZ: 0.14,
};
const W = (w, after) => { try { return wAt(w, after); } catch (e) { return wAt(w.replace(/'/g, ""), after); } };
let _t = null;
export const T45 = () => (_t ??= (() => {
  const Wn = WIN();
  return {
    hook: Wn.hook, now: Wn.now, line: Wn.line,
    first: W("first", 0), tril: W("trillionaire", 0), hist: W("history.", 0), six: W("six", 100), later: W("later,", 100), he: W("he", 150), isnt: W("isn't", 150), one: W("one.", 150),
    dec17: W("December 17,", 1190), bloom: W("Bloomberg", 1200), had: W("had", 1200), d946: W("$946 billion.", 1200), about2: W("about", 1300), d54: W("$54 billion", 1300), short: W("short.", 1300),
    tdol: W("trillion", 1870), dollars: W("dollars.", 1870), lost: W("lost", 1930), price: W("price", 1930),
  };
})());

// ── HOOK: the climb, the crossing, the hang, the drop ──────────────────────────────────────────────────────────────────────────
// the creep toward the line: 15.5 mm/f at frame 0, slowing to 6 mm/f just under the line (the wait), dying out as the surge takes over
let _creep = null;
const creep = (f) => {
  const t = T45(), sA = t.first - 2;
  if (!_creep) {
    const v = (x) => 0.0155 - 0.0095 * ease(x, sA - 40, sA - 2) - 0.006 * ease(x, sA - 2, sA + 16);
    const a = []; let y = 0; const N = 8;
    for (let i = -30 * N; i <= 300 * N; i++) { a.push(y); y += v(i / N + 0.5 / N) / N; }
    const at0 = a[30 * N];
    _creep = { a: a.map((q) => q - at0 + 5.0), N };
  }
  const { a, N } = _creep, x = Math.max(0, Math.min(a.length - 1.001, (f + 30) * N)), i = Math.floor(x);
  return a[i] + (a[i + 1] - a[i]) * (x - i);
};
const SAG = 0.012;
const fall = () => { const t = T45(), a = 0.0062, fd = t.he - 5, y0 = Y1100 - SAG, tc = Math.sqrt((2 * (y0 - Y946)) / a); return { a, fd, y0, tc }; };
export const hookCatch = () => { const k = fall(); return k.fd + k.tc; };
export const hookNose = (f) => {
  const t = T45(), sA = t.first - 2, amp = Y1100 - creep(290);
  let y = creep(f) + amp * spring(f, sA, 46, 0.08) - SAG * spring(f, t.six + 2, 12, 0.25);
  const k = fall();
  if (f > k.fd) {
    const tt = f - k.fd;
    if (tt < k.tc) y = k.y0 - 0.5 * k.a * tt * tt;
    else { const v = k.a * k.tc, w = (2 * Math.PI) / 7, tau = tt - k.tc; y = Y946 - (v / w) * Math.exp(-0.35 * tau) * Math.sin(w * tau); }
  }
  return y;
};
export const hookCross = () => T45().first + 4;                       // the frame the nose passes the line
export const hookFlame = (f) => { const t = T45(); return (0.8 + 0.2 * ease(f, t.first - 10, t.first)) * (1 - ease(f, t.six, t.six + 11)); };
export const hookGlow = (f) => { const t = T45(), c = hookCross(); return (0.78 + 0.22 * ease(f, t.first - 40, t.first - 2) + 1.7 * ease(f, c - 3, c + 3) * (1 - 0.8 * ease(f, c + 6, c + 40))) * (1 - 0.4 * ease(f, t.he - 2, t.one + 1)); };
// the headline prism: face A (ONE TRILLION DOLLARS) → B (FIRST TRILLIONAIRE) on the crossing, back to A on "isn't"
const TH = (2 * Math.PI) / 3;
export const hookPrism = (f) => { const t = T45(), c = hookCross(); return TH * (spring(f, c + 1, 18, 0.26) - ease(f, t.isnt - 1, t.isnt + 9)) + wobble(f, t.isnt + 9, 0.05, 10, 0.25); };
export const hookPlate = (f) => { const t = T45(), c = hookCross(); return ease(f, c + 4, c + 12) * (1 - ease(f, t.isnt - 1, t.isnt + 4)); };
// the month drum: six steps JUN → DEC across "Six months later,"
export const hookMonth = (f) => { const t = T45(); let m = 0; for (let k = 0; k < 6; k++) { const a = t.six + 1 + k * 4; m += ease(f, a, a + 3.4) + wobble(f, a + 3.4, 0.05, 5, 0.6); } return m; };
// the pawl: lifted clear for the drop (wind-up just before it), back in on the catch
export const hookPawl = (f) => { const k = fall(); return ease(f, k.fd - 6, k.fd - 1) * (1 - ease(f, k.fd + k.tc - 2.5, k.fd + k.tc)); };

// ── NOW ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const nowPrism = (f) => -TH * spring(f, T45().dec17 - 2, 18, 0.26);
export const nowDate = (f) => ease(f, T45().dec17 + 2, T45().dec17 + 11);
export const nowBloom = (f) => ease(f, T45().bloom, T45().bloom + 9);
export const nowShutter = (f) => { const t = T45(); return clamp01(anticipate(f, t.had - 2, t.had + 12, 0.05, 0.02)); };
const DIG = [9, 4, 6], ROLL = [4, 5, 6];
export const wheelVal = (f, i, settled = false) => {
  if (settled) return DIG[i];
  const t = T45(), S = t.had - 4, L = t.d946 - 6 + i * 3;
  return DIG[i] - ROLL[i] * (1 - ease(f, S, L)) + wobble(f, L, 0.07, 7, 0.4);
};
export const nowFig = (f) => ease(f, T45().d946, T45().d946 + 9);
// the caliper: swing (π parked → 0 measuring), the seat up against the tube, the jaw running down onto the pointer
export const nowCal = (f) => {
  const t = T45(), c0 = t.about2 - 21;
  const swing = Math.PI * (1 - anticipate(f, c0, c0 + 20, 0.05, 0.005));
  const seat = ease(f, c0 + 19, c0 + 24);
  const j0 = t.d54 - 7, s = clamp01((f - j0) / (t.d54 - j0));
  const tau = f - t.d54;
  const jaw = tau < 0 ? smoother(s * 0.8) / smoother(0.8) : 1 - 0.05 * Math.exp(-0.45 * tau) * Math.abs(Math.sin(0.9 * tau));
  return { swing, seat, jaw, glow: ease(f, t.d54, t.d54 + 9) };
};

// ── LINE ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const linePlaque = (f) => 0.85 * ease(f, T45().tdol - 2, T45().dollars + 6);
export const lineTag = (f) => {
  const t = T45();
  const turn = anticipate(f, t.lost + 3, t.price, 0.09, 0.1);
  const idle = 1.36 + 0.05 * breathe(f, 3);
  return { twist: idle * (1 - turn) + 0.02 * breathe(f, 7) * clamp01(turn), swing: wobble(f, t.lost + 5, 0.05, 23, 0.045) + 0.006 * breathe(f, 1) };
};
