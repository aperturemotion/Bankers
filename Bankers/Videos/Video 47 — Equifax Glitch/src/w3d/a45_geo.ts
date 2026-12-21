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
  // the FORTUNE drum counter — upgrade: FOUR wheels (thousands … units; the thousands wheel is a blank shutter below 1,000)
  hubX: -0.425, hubDY: -0.75, hubZ: 0.3, hubR: 0.4, wheelR: 0.36, wheelW: 0.115, wheelX: [-0.5635, -0.442, -0.3205, -0.199], wheelP: 0.1215,
  // upgrade: the plaque 0.34 tall and the prism 0.44 a side (was 0.30 / 0.40) so the key lettering is ≥ 5 % of the frame; the prism 4 cm up to clear it
  tubeY: 6.022, tubeR: 0.022, tubeZ: -0.3, beamY: 6.12, plaqueY: 6.85, plaqueH: 0.34, plaqueW: 1.7, plaqueZ: -0.33,
  prismY: 7.3, prismZ: -0.36, prismS: 0.44,
  // upgrade: the month drum hangs from the yoke on the right of the rocket (clear of the plume, above the caption zone), radius 0.14
  mdX: 0.46, mdDY: -1.02, mdZ: 0.235, mdR: 0.14,
  // the price tag (LINE): tied round the rocket's tail, hanging under it
  tagW: 0.935, tagH: 0.58, tagZ: 0.5, tagTieDY: -1.05, tagHoleDY: -1.29,
  segX: [[-0.98, -0.66], [-0.66, -0.22], [-0.22, 0.22], [0.22, 0.66], [0.66, 0.98]],   // the line's five tubes (between the clips)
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
// THE LINE reacts to the approach (upgrade): its five tubes glow brighter as the pointer nears and PULSE, the pulse quickening
// (a phase integrated from the proximity — never random), flare on the crossing, burn steady while he is above it, and on
// "he isn't one." go out tube by tube from the ends inward — the centre one last, on "one." — down to an ember.
export const EMBER = 0.12;
let _ph = null;
const pulsePhase = (f) => {
  if (!_ph) { _ph = []; let p = 0; for (let i = 0; i <= 200 * 4; i++) { _ph.push(p); const x = i / 4, prox = clamp01(1 - (Y_LINE - hookNose(x)) / 1.0); p += (0.22 + 0.5 * prox * prox) / 4; } }
  const x = Math.max(0, Math.min(_ph.length - 1.001, f * 4)), i = Math.floor(x); return _ph[i] + (_ph[i + 1] - _ph[i]) * (x - i);
};
export const hookGlow = (f) => {
  const t = T45(), c = hookCross(), prox = clamp01(1 - (Y_LINE - hookNose(Math.min(f, c))) / 1.0), pre = 1 - ease(f, c - 1, c + 4);
  const pulse = (0.08 + 0.3 * prox * prox) * (0.5 - 0.5 * Math.cos(pulsePhase(f)));
  return (0.4 + 0.42 * prox * prox + pulse) * pre + (1 - pre) * 1.05 + 1.8 * ease(f, c - 2, c + 3) * (1 - 0.85 * ease(f, c + 6, c + 40));
};
const SEG_ORDER = [0, 1, 2, 1, 0];
export const hookSegs = (f) => { const t = T45(), g = hookGlow(f); return SEG_ORDER.map((k) => { const a = t.isnt + k * 3.5, d = ease(f, a, a + 4); return g * (1 - d) + EMBER * d; }); };
export const segAvg = (s) => s.reduce((a, b) => a + b, 0) / s.length;
// the engine's warm practical: follows the burn (eased with it, never flickering)
export const hookWarm = (f) => hookFlame(f);
// the hall's sconces answer the crossing once: a soft swell and back
export const hookSconce = (f) => { const c = hookCross(); return 1 + 0.9 * ease(f, c, c + 7) * (1 - ease(f, c + 10, c + 44)); };

// THE FORTUNE COUNTER IN THE HOOK (upgrade, the integrator's note): the four wheels read the pointer's own scale value in $ billions —
// 800 at frame 0, racing up through the 900s, 1,000 as the nose crosses the line, 1,100 by "history.", held, and down to 946 on the
// drop. The value is the nose height itself (so the counter and the pointer cannot disagree); it is eased onto the exact figures
// once the carriage has all but settled. The wheels are real odometer wheels (each carries during the last step of the wheel to its
// right) but never turn faster than 0.8 digit = 28.8° a frame: a wheel asked for more free-wheels at that rate in the direction of
// travel and then runs on to its digit; every stop ends in a small detent wobble.
export const hookValue = (f) => {
  const t = T45(), k = fall(), kc = k.fd + k.tc, v = (hookNose(f) - 1.0) / 0.005;
  if (f <= k.fd) { const w = ease(f, t.hist - 18, t.hist - 4); return v + (1100 - v) * w; }
  const v0 = (k.y0 - 1.0) / 0.005, w = ease(f, kc + 0.5, kc + 5);
  return (v + (1100 - v0) * (1 - ease(f, k.fd, k.fd + 5))) * (1 - w) + 946 * w;
};
const carry = (x, n) => { const fl = Math.floor(x), fr = x - fl, a = 1 - 1 / n; return fl + (fr > a ? smoother((fr - a) * n) : 0); };
const truePos = (v) => [carry(v / 1000, 1000), carry(v / 100, 100), carry(v / 10, 10), v];
let _cnt = null;
const F0 = -40, SUB = 4, VMAX = 0.8;
const cntTable = () => {
  if (_cnt) return _cnt;
  const n = (230 - F0) * SUB, q = truePos(hookValue(F0)).slice(), dir = [1, 1, 1, 1], rows = [], ev = [[], [], [], []], moving = [0, 0, 0, 0];
  for (let i = 0; i <= n; i++) {
    const f = F0 + i / SUB, p = truePos(hookValue(f)), pa = truePos(hookValue(f - 0.5)), pb = truePos(hookValue(f + 0.5));
    for (let w = 0; w < 4; w++) {
      const rate = pb[w] - pa[w], before = q[w];
      if (Math.abs(rate) > 0.02) dir[w] = Math.sign(rate);
      if (Math.abs(rate) > VMAX) q[w] += (dir[w] * VMAX) / SUB;
      else {
        const near = ((((p[w] - q[w] + 5) % 10) + 10) % 10) - 5;   // the nearest equivalent digit position
        const d = Math.abs(near) <= 3 ? near : dir[w] * ((((p[w] - q[w]) * dir[w]) % 10 + 10) % 10);
        q[w] += Math.max(-VMAX / SUB, Math.min(VMAX / SUB, d));
      }
      const sp = Math.abs(q[w] - before) * SUB;
      if (sp > 0.3) moving[w] = dir[w]; else if (sp < 0.03 && moving[w]) { ev[w].push([f, moving[w]]); moving[w] = 0; }
    }
    rows.push(q.slice());
  }
  return (_cnt = { rows, ev });
};
/** the four wheels' positions (in digits) at frame f of the hook */
const rowAt = (f) => { const { rows } = cntTable(), x = Math.max(0, Math.min(rows.length - 1.001, (f - F0) * SUB)), i = Math.floor(x), k = x - i; return [0, 1, 2, 3].map((w) => rows[i][w] + (rows[i + 1][w] - rows[i][w]) * k); };
// the drop: the tens and units wheels cannot follow 150 billions in 16 frames at 28.8° a frame, so they run a PLANNED spin from the
// frame the pawl lets go — up to speed in 2 f, a steady 0.8 / 0.67 digit a frame, braking over 3 f — and land one after the other on
// "4" (≈ 175.6) and "6" (≈ 176.6), after the hundreds wheel has stepped 1 → 0 → 9 with the fall
const trap = (t, T, travel, a = 2, d = 3) => { const vp = travel / (T - (a + d) / 2); return t <= 0 ? 0 : t < a ? (vp * t * t) / (2 * a) : t < T - d ? vp * (t - a / 2) : t < T ? travel - (vp * (T - t) * (T - t)) / (2 * d) : travel; };
export const hookWheels = (f) => {
  const { ev } = cntTable(), k = fall(), kc = k.fd + k.tc, q = rowAt(f), q0 = f > k.fd ? rowAt(k.fd) : null;
  return [0, 1, 2, 3].map((w) => {
    let v = q[w];
    if (q0 && w >= 2) {
      const digit = w === 2 ? 4 : 6, T = (w === 2 ? kc + 7.0 : kc + 8.0) - k.fd, base = ((((q0[w] - digit) % 10) + 10) % 10), travel = base + 10 * Math.floor((0.8 * (T - 2.5) - base) / 10);
      v = q0[w] - trap(f - k.fd, T, travel) - wobble(f, k.fd + T, 0.07, 6, 0.42);
    }
    for (const [t0, d] of ev[w]) if (!(w >= 2 && t0 > k.fd)) v += d * wobble(f, t0, 0.07, 6, 0.42);
    return v;
  });
};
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
  const t = T45(), S = t.had - 4, L = t.d946 - 6 + i * 3, last = t.d946;
  // each wheel lands with its own detent wobble; the last one's landing sends a small carry ripple back through the others
  return DIG[i] - ROLL[i] * (1 - ease(f, S, L)) + wobble(f, L, 0.07, 7, 0.4) + (i < 2 ? wobble(f, last + 1 + (1 - i) * 2, 0.025, 6, 0.45) : 0);
};
/** NOW's four wheels: the thousands wheel stays on its blank shutter */
export const nowWheels = (f) => [0, wheelVal(f, 0), wheelVal(f, 1), wheelVal(f, 2)];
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
// the tag hangs under the rocket on its string from the cut, turned three-quarters AWAY (its ruled back and reinforced hole show: a tag,
// not a sliver); "lost": it winds a hair further, then spins round to the lens — TODAY'S PRICE square on "price" — overshoots and
// settles, swinging on its string, damped
export const TAG_IDLE = 2.2;
export const lineTag = (f) => {
  const t = T45();
  const turn = anticipate(f, t.lost + 1, t.price, 0.07, 0.07);
  const idle = TAG_IDLE + 0.035 * breathe(f, 3);
  return { twist: idle * (1 - turn) + 0.015 * breathe(f, 7) * clamp01(turn), swing: wobble(f, t.lost + 4, 0.045, 23, 0.045) + 0.005 * breathe(f, 1) };
};
// the plaque catching the light on "a trillion dollars.": a glint that travels across it once (−1 … 1 = left … right; null = none)
export const lineGlint = (f) => { const t = T45(), a = t.tdol - 2, b = t.dollars + 12; return f < a || f > b ? null : { x: -1 + 2 * smoother((f - a) / (b - a)), k: Math.sin(Math.PI * clamp01((f - a) / (b - a))) }; };
