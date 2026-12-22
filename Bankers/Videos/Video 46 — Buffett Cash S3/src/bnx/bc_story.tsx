// @ts-nocheck
// V46 S3 — THE STORY FLOW (sentences 8–14, frames 721 → 1477, ONE place with ONE camera):
//   "A Treasury bill is a short loan to the US government. You pay about $9,894 for a three-month bill. Three months later, the
//    government pays you $10,000. Berkshire does that with hundreds of billions. At the late-November bill rate, its pile earns about
//    $15 billion a year before tax. That's the $42 million a day. After tax, it's more than Berkshire earns from its own railroad, BNSF."
// ★ Timur, 2026-12-22 (second note, with ref/timur_flow_ref_wallet.png as the primary reference): "instead of … just slapping a Treasury
// bill onto the screen … explain like at the top, like the Bitcoin wallet, use a Treasury bill, a placeholder to show what it is. And then,
// it's a short loan. And then for the you pay, put that into the middle or the side … when something is following something, like if the
// money is moving down, I want you to zoom into that money … and move the camera and track the actual thing that's moving … Berkshire does
// that with hundreds of billions … make the actual lines animate out and in the big stack of cash to come up onto the screen, and the
// hundreds of billions use the same text animation as … the 352 billion … replace the stack of cash with this 3-month bill rate and make
// the 3-month bill rate look better than just a white … rectangle … a little bit more money is added on the side saying 15 billion …
// remove the BNSF railway … big text … make a railway track go from the bottom of … November 30th … moving the camera, tracking the
// railway, going down, turning right … track the train moving from that bill rate right onto the next screen, and then showing all the
// information about how much it earns after tax."
// ★ third note (Timur, 2026-12-22): no definition scene (it is a hero line in Composition now); the loop on the WHITE ground with REAL
// things — real $100 notes travelling, the real US Treasury building in Washington, mirrored coin nodes, the clock's dot running one
// full circle, YOU PAY / YOU GET in the $352B figure's light Figtree; a smoother rise for hundreds of billions; the rate digits without
// the glow boxes; a real locomotive on a side-on railway that eases (same time, a calmer, shorter run); the after-tax board in the
// minimal "Anthropic card" style on white.
// The world is a tall diagram on the blue ground (thin light lines, small caps labels, Anton figures); the CAMERA glides between its
// nodes (anim.ts GLIDE) and, while something travels, rides with it, zoomed in.
import React from "react";
import { cashRun } from "./cash_sfx";
import { useCurrentFrame } from "remotion";
import { clamp01, mixHex, rGlide, rInOut } from "./anim";
import { Img } from "remotion";
import { aud } from "./aud";
import { LOCO, LOCO_AR, LOCO_WHEEL, TREASURY, TREASURY_AR } from "./story_assets.gen";
import { PlaceRoot, useOwn } from "./shot";
import { FY, Straps, rigOf, sen, wf } from "./bc";
import { calmStraps } from "./bc_money";
import { SHOUT, VOICE } from "./fonts";
import { LetterRoll } from "./bc_behind";

// ── the words ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const W = (scene, word, n = 0) => wf(scene, word, n);
const T = (() => {
  const a0 = sen("tbill", 0).at;
  return {
    a0, bill: W("tbill", "bill"), short: W("tbill", "short"), loan: W("tbill", "loan"), gov: W("tbill", "government."),
    you: sen("counter", 0).at, pay: W("counter", "pay"), p9894: W("counter", "$9,894"), three: W("counter", "three-month"),
    later: W("counter2", "later,"), pays: W("counter2", "pays"), p10k: W("counter2", "$10,000."),
    brk: sen("stacks", 0).at, hundreds: W("stacks", "hundreds"), billions: W("stacks", "billions."),
    rate0: sen("rate", 0).at, late: W("rate", "late-November"), rateW: W("rate", "rate,"), earns: W("rate", "earns"), b15: W("rate", "$15 billion"),
    year: W("rate", "year"), before: W("rate", "before"),
    m42: W("day", "$42 million"), day: W("day", "day."),
    after: W("bnsf", "After"), more: W("bnsf", "more"), rail: W("bnsf", "railroad,"), bnsf: W("bnsf", "BNSF."), end: sen("bnsf", 0).end
  };
})();
// the moves (frames)
const M = {
  pay: { a: T.pay + 14, b: T.pay + 64 },          // the $9,894 travels down the left line into the Treasury
  ring: { a: T.three - 6, b: T.later - 2 },        // three months pass: the clock's dot runs one full circle
  back: { a: T.later + 2, b: T.later + 50 },       // the $10,000 travels back up the right line to you
  out: { a: T.brk + 4, b: T.brk + 24 },            // the lines draw back in
  rise: { a: T.hundreds - 14, b: T.hundreds + 30 }, // the big stack comes up onto the screen
  swap: { a: T.rate0 - 12, b: T.rate0 + 16 },      // the stack sinks away, the rate card takes its place
  roll: { a: T.late + 2, b: T.late + 34 },
  side: { a: T.earns - 8, b: T.b15 + 4 },          // money rises at the side
  track: { a: T.day - 2, b: T.day + 22 },          // the rail draws out of the card's foot
  train: { a: T.day + 2, b: T.more + 6 },          // the locomotive runs down the grade and on to the board
  info: { a: T.more + 6, b: T.more + 30 }
};
export const storyM = M;

// ── the world (px; the camera's centre lands at screen (540, CY)) ────────────────────────────────────────────────────────
const CY = 860, DROP = 110;   // the frame centre in the stage (the stage sits DROP 110 lower on screen)
// the loop is on the white ground: navy ink
const NAVY = "#0A1E3C", GREY = "#66768C", LINEW = "rgba(10,30,60,0.30)", BLUE = "#005DC8";
// the royal-blue section (the stack, the rate card)
const INK = "#FFFFFF", SOFT = "#C3D7F2", ACC = "#BFE0FF";
const YOU = { x: 540, y: 1130 }, CLOCK = { x: 540, y: 1590, r: 92 };
const TW = 840, TH = Math.round(TW * TREASURY_AR), TREAS = { x: 540, y: 2050 };   // ★ 3rd note: "a little bit bigger, space it out a bit"
const bez = (p0, p1, p2, p3) => (t) => {
  const u = 1 - t;
  return { x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x, y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y };
};
const dOf = (a, b, c, d) => `M ${a.x} ${a.y} C ${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`;
const mir = (p) => ({ x: 1080 - p.x, y: p.y });
// the left line leaves YOU and lands on the Treasury's left side; the right line is its exact mirror, run the other way
const LP = [{ x: 420, y: 1150 }, { x: 96, y: 1250 }, { x: 96, y: 1990 }, { x: TREAS.x - TW / 2 + 10, y: TREAS.y + 10 }];
const RP = [mir(LP[3]), mir(LP[2]), mir(LP[1]), mir(LP[0])];
const PL = bez(...LP), PR = bez(...RP);
// the stack / rate card
const STACK = { x: 540, y: 1960 };
const CARD = { x: 540, y: 1560, w: 760, h: 470 };
const SIDE = { x: 1215, y: 1860 };
// ── the railway, side-on: out of the card's foot, down a smooth grade, levelling out to the right (arc-length table) ──────────
const R0 = { x: 330, y: CARD.y + CARD.h / 2 + 70 };
const RB = bez(R0, { x: 650, y: R0.y + 190 }, { x: 900, y: 2450 }, { x: 1280, y: 2450 });
const RAILY = 2450, RAIL_X1 = 2700;
const RT = (() => {
  const pts = [];
  let L = 0, prev = RB(0);
  for (let i = 0; i <= 400; i++) { const p = RB(i / 400); L += Math.hypot(p.x - prev.x, p.y - prev.y); pts.push({ ...p, s: L }); prev = p; }
  return pts;
})();
const BEZ_LEN = RT[RT.length - 1].s;
const railPt = (s) => {
  if (s <= 0) { const a = RT[0], b = RT[1], ang = Math.atan2(b.y - a.y, b.x - a.x); return { x: a.x + Math.cos(ang) * s, y: a.y + Math.sin(ang) * s, a: (ang * 180) / Math.PI }; }
  if (s >= BEZ_LEN) return { x: 1280 + (s - BEZ_LEN), y: RAILY, a: 0 };
  let lo = 0, hi = RT.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (RT[m].s < s) lo = m; else hi = m; }
  const a = RT[lo], b = RT[hi], t = (s - a.s) / Math.max(1e-6, b.s - a.s);
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, a: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
};
const RAIL_LEN = BEZ_LEN + (RAIL_X1 - 1280);
const LOCO_W = 560, LOCO_H = Math.round(LOCO_W * LOCO_AR);
const S0 = LOCO_W + 40, STOP_S = BEZ_LEN + 760;    // the nose's arc position: at the start, and where it stops (under the board)
const BOARD = { x: 1690, y: 1880 };

// the travelling things
const payAt = (f) => PL(0.07 + 0.93 * rGlide(f, M.pay.a, M.pay.b));
const backAt = (f) => PR(0.93 * rGlide(f, M.back.a, M.back.b));
// ★ "the animation is a little bit too fast for the actual train … make it look like it's sped down a bit, but … the same amount of time":
// a shorter run on a sine ease (no hard pull-away, no hard braking), the camera riding it a little further out
const trainS = (f) => { const q = clamp01((f - M.train.a) / (M.train.b - M.train.a)); return S0 + (STOP_S - S0) * (0.5 - 0.5 * Math.cos(Math.PI * q)); };
const locoMid = (f) => { const s = trainS(f) - LOCO_W / 2, p = railPt(s); return { x: p.x, y: p.y - LOCO_H * 0.5 }; };

// ── THE CAMERA: glides between framings; while money or the train moves it rides with it, zoomed in ───────────────────────
const SHOTS = [
  { a: -9999, to: () => ({ x: 540, y: 1745, z: 0.88 }) },                                                // the whole loop
  { a: M.pay.a - 2, dur: 22, to: (f) => { const p = payAt(f); return { x: p.x + 90, y: p.y, z: 1.3 }; } },  // ride the $9,894
  { a: M.pay.b - 6, dur: 30, to: () => ({ x: 540, y: 1870, z: 1.0 }) },                                   // the Treasury and the clock
  { a: M.back.a - 2, dur: 22, to: (f) => { const p = backAt(f); return { x: p.x - 90, y: p.y, z: 1.3 }; } }, // ride the $10,000 back
  { a: M.back.b - 4, dur: 30, to: () => ({ x: 540, y: 1745, z: 0.88 }) },                                // the loop again
  { a: M.rise.a, dur: 44, to: () => ({ x: 540, y: 1500, z: 0.92 }) },                                     // the big stack
  { a: M.swap.a, dur: 34, to: () => ({ x: 540, y: CARD.y + 40, z: 1.0 }) },                               // the rate card
  { a: M.side.a, dur: 34, to: () => ({ x: 875, y: 1600, z: 0.74 }) },                                     // the card and the money beside it
  { a: M.track.a, dur: 30, to: () => ({ x: 640, y: 1980, z: 0.9 }) },                                     // down to the rail's start
  { a: M.train.a + 4, dur: 30, to: (f) => { const p = locoMid(f); return { x: p.x + 60, y: p.y - 40, z: 0.92 }; } }, // ride the train
  { a: M.info.a - 6, dur: 40, to: () => ({ x: BOARD.x - 40, y: 2120, z: 0.86 }) }                         // the after-tax board over the train
];
const camAt = (f) => {
  let c = SHOTS[0].to(f);
  for (let i = 1; i < SHOTS.length; i++) {
    const s = SHOTS[i], e = rGlide(f, s.a, s.a + s.dur);
    if (e <= 0) break;
    const t = s.to(f);
    c = { x: c.x + (t.x - c.x) * e, y: c.y + (t.y - c.y) * e, z: c.z + (t.z - c.z) * e };
  }
  return c;
};
const toScreen = (p, f) => { const c = camAt(f); return { x: Math.round(540 + (p.x - c.x) * c.z), y: Math.round(CY + DROP + (p.y - c.y) * c.z) }; };
/** the points the ground's bubbles grow out of (screen px): the clock, the stack's foot, the locomotive */
export const STORY_ORIGIN = {
  loop: toScreen(CLOCK, T.you - 12),
  stack: { x: 540, y: 1500 },
  train: toScreen(locoMid(M.info.a - 20), M.info.a - 20)
};
// one air whoosh per BIG glide only; the short rides are covered by the money's own sound
export const storyCamWindows = () => [5, 7, 9].map((i) => ({ a: SHOTS[i].a, b: SHOTS[i].a + SHOTS[i].dur }));
export const storySfx = () => [
  { job: "obj", a: M.pay.a, b: M.pay.b, k: "io", vol: 0.5 },
  { job: "coin", a: M.pay.b - 2, vol: 0.7 },
  { job: "process", a: M.ring.a, b: M.ring.b, k: "io", vol: 0.3 },
  { job: "obj", a: M.back.a, b: M.back.b, k: "io", vol: 0.5 },
  { job: "coin", a: M.back.b - 2, vol: 0.7 },
  { job: "process", a: M.rise.a, b: M.rise.b, k: "io", vol: 0.5 },
  { job: "cashland", s: "cashheavy", a: M.rise.a + 0.69 * (M.rise.b - M.rise.a), vol: 1 },
  { job: "data", a: M.roll.a, b: M.roll.b, k: "io", vol: 0.45 },
  ...cashRun(M.side.a + 11, M.side.b + 8, 6, 0.8),
  { job: "mech", a: M.train.a, b: M.train.b, vol: 0.4 },
  { job: "label", a: T.more - 2, b: T.more + 10, vol: 0.35 },
  { job: "label", a: T.rail - 2, b: T.rail + 10, vol: 0.35 }
];
export const storyT = T;

// ── pieces ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const settle = (f, a, d = 14) => { const p = rGlide(f, a, a + d); return { opacity: clamp01(p * 1.2), transform: `translate3d(0px, ${(10 * (1 - p)).toFixed(2)}px, 0px)` }; };
const Caps = ({ x, y, text, f, a, size = 26, color = GREY, w = 900, out = 1, weight = 700 }) => (
  <div style={{ position: "absolute", left: x - w / 2, width: w, top: y, textAlign: "center", fontFamily: VOICE, fontWeight: weight, fontSize: size, letterSpacing: size * 0.22,
    color, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, a), opacity: clamp01(rGlide(f, a, a + 14) * 1.2) * out }}>{text}</div>
);
// the $352B figure's face: light Figtree, tight, navy
const Fig = ({ x, y, text, f, a, size = 64, color = NAVY, w = 320, out = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, width: w, top: y, textAlign: "center", fontFamily: VOICE, fontWeight: 300, fontSize: size, letterSpacing: -1,
    color, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, a, 16), opacity: clamp01(rGlide(f, a, a + 16) * 1.2) * out }}>{text}</div>
);
// YOU (BERKSHIRE from "Berkshire does that"): a clean navy pill with the word in it
const YouPill = ({ f, a, out, label }) => {
  const p = rGlide(f, a, a + 16);
  if (p <= 0 || out <= 1e-3) return null;
  const k = rGlide(f, T.brk - 4, T.brk + 10), w = 190 + (380 - 190) * k;
  return (
    <div style={{ position: "absolute", left: YOU.x - w / 2, top: YOU.y - 40, width: w, height: 80, borderRadius: 40, background: NAVY, opacity: clamp01(p * 1.3) * out,
      transform: `scale(${(0.92 + 0.08 * p).toFixed(4)})`, boxShadow: "0 14px 30px rgba(10,30,60,0.18)" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 32,
        letterSpacing: 6, color: "#FFFFFF" }}>
        <span style={{ position: "absolute", opacity: 1 - k }}>YOU</span>
        <span style={{ position: "absolute", opacity: k }}>BERKSHIRE</span>
      </div>
    </div>
  );
};
// three months: a hairline ring; ONE dot runs the whole circle, drawing the blue arc behind it, and comes home to the top
const Clock = ({ f, a, out, fill }) => {
  const p = rGlide(f, a, a + 16), { x, y, r } = CLOCK, R = r - 12, C = 2 * Math.PI * R;
  if (p <= 0 || out <= 1e-3) return null;
  const th = -Math.PI / 2 + 2 * Math.PI * fill;
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: clamp01(p * 1.3) * out }}>
      <svg width={2 * r} height={2 * r} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <circle cx={r} cy={r} r={r} fill="#FFFFFF" stroke="rgba(10,30,60,0.14)" strokeWidth={2} style={{ filter: "drop-shadow(0 10px 22px rgba(10,30,60,0.12))" }} />
        <circle cx={r} cy={r} r={R} fill="none" stroke="rgba(0,93,200,0.14)" strokeWidth={6} />
        {fill > 1e-3 && <circle cx={r} cy={r} r={R} fill="none" stroke={BLUE} strokeWidth={6} strokeLinecap="butt" strokeDasharray={`${(C * fill).toFixed(2)} ${C}`} transform={`rotate(-90 ${r} ${r})`} />}
        <circle cx={r + R * Math.cos(th)} cy={r + R * Math.sin(th)} r={10} fill={BLUE} stroke="#FFFFFF" strokeWidth={3} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: r - 52, textAlign: "center", fontFamily: VOICE, fontWeight: 300, fontSize: 84, color: NAVY, lineHeight: 1, letterSpacing: -2 }}>3</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: r + 30, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 15, letterSpacing: 4, color: GREY }}>MONTHS</div>
    </div>
  );
};
// ★ the REAL US Treasury building (Washington, D.C.), cut out of its photo; set in depth: it tilts a little with the camera's height and
// casts a soft ground shadow, so it reads as a solid building on the page rather than a flat picture
const Treasury = ({ f, a, out, pulse, cam }) => {
  const p = rGlide(f, a, a + 22);
  if (p <= 0 || out <= 1e-3 || !TREASURY) return null;
  const tilt = Math.max(-7, Math.min(7, (cam.y - TREAS.y) * 0.012));
  const yaw = Math.max(-6, Math.min(6, (cam.x - TREAS.x) * -0.01));
  return (
    <div data-probe-object="the US Treasury building" style={{ position: "absolute", left: TREAS.x - TW / 2, top: TREAS.y - TH / 2, width: TW, height: TH + 120, opacity: clamp01(p * 1.3) * out }}>
      <div style={{ position: "absolute", left: TW * 0.04, width: TW * 0.92, top: TH - 26, height: 60, borderRadius: "50%",
        background: "radial-gradient(closest-side, rgba(10,30,60,0.28), rgba(10,30,60,0))" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: TW, height: TH, perspective: "1600px" }}>
        <Img src={TREASURY} style={{ position: "absolute", left: 0, top: 0, width: TW, height: TH, transformOrigin: "50% 100%",
          transform: `translate3d(0px, ${(18 * (1 - p)).toFixed(2)}px, 0px) rotateX(${tilt.toFixed(3)}deg) rotateY(${yaw.toFixed(3)}deg) scale(${(1 + 0.025 * pulse).toFixed(4)})`,
          filter: `drop-shadow(0 18px 26px rgba(10,30,60,0.22)) brightness(${(1 + 0.08 * pulse).toFixed(3)})` }} />
      </div>
      <div style={{ position: "absolute", left: -100, width: TW + 200, top: TH + 34, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 32, letterSpacing: 7, color: NAVY }}>THE US GOVERNMENT</div>
      <div style={{ position: "absolute", left: -100, width: TW + 200, top: TH + 82, textAlign: "center", fontFamily: VOICE, fontWeight: 600, fontSize: 18, letterSpacing: 4, color: GREY }}>U.S. TREASURY, WASHINGTON, D.C.</div>
    </div>
  );
};
// a bundle of REAL $100 notes (the note photo), banded like a bank strap; the thing that travels, with a soft trail along its path
const Packet = ({ p, v, op = 1 }) => {
  const w = 214, h = Math.round(214 * 379 / 900);
  const one = (dx, dy, o, k, shadow) => (
    <div key={k} style={{ position: "absolute", left: p.x - w / 2 + dx, top: p.y - h / 2 + dy, width: w, height: h, opacity: o * op }}>
      {[7, 3.5, 0].map((d) => (
        <div key={d} style={{ position: "absolute", left: d, top: -d, width: w, height: h, borderRadius: 3, overflow: "hidden",
          boxShadow: d === 7 && shadow ? "0 14px 26px rgba(10,30,60,0.28)" : "0 0 0 0.6px rgba(60,70,60,0.35)" }}>
          <Img src={aud("bill100.png")} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "sepia(0.22) hue-rotate(38deg) saturate(1.35) brightness(1.02)" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: w * 0.47, top: -9, width: 30, height: h + 9, background: "linear-gradient(90deg, #D9C27A, #EAD9A0 45%, #CDB264)",
        boxShadow: "0 0 0 0.6px rgba(120,96,40,0.6)" }} />
    </div>
  );
  const sp = Math.hypot(v.x, v.y);
  return <>{sp > 2 && [3, 2, 1].map((k) => one(-v.x * k * 0.45, -v.y * k * 0.45, 0.1 * (4 - k), `g${k}`, false))}{one(0, 0, 1, "m", true)}</>;
};
// the big stack (the hook's pile kind of $100 straps), drawn in its own stage whose floor is placed at (x, y) of the world
const BIG_R = rigOf({ eye: 1000, yaw: 8 });
const BIG = [
  { key: "k1", x: 390, z: -150, courses: 26, seed: 501 }, { key: "k2", x: 690, z: -150, courses: 30, seed: 502 },
  { key: "k3", x: 240, z: 150, courses: 18, seed: 503 }, { key: "k4", x: 540, z: 150, courses: 22, seed: 504 }, { key: "k5", x: 840, z: 150, courses: 18, seed: 505 }
].map((c) => ({ ...c, base: FY, h: 18, fly: 3 }));
const SIDE_COLS = [
  { key: "s1", x: 470, z: -90, courses: 12, seed: 521 }, { key: "s2", x: 610, z: -90, courses: 15, seed: 522 }, { key: "s3", x: 540, z: 90, courses: 9, seed: 523 }
].map((c, k) => ({ ...c, base: FY, h: 26, fly: 4, land: (i) => M.side.a + 10 + k * 3 + ((M.side.b - M.side.a - 6) * i) / (c.courses * 2) }));
const PileAt = ({ x, y, cols, f, id, k = 1 }) => (
  <div style={{ position: "absolute", left: x - 540, top: y - FY, width: 1080, height: 1920, transformOrigin: `540px ${FY}px`, transform: `scale(${k})` }}>
    <div style={{ position: "absolute", left: 540 - 520, top: FY - 70, width: 1040, height: 140, borderRadius: "50%",
      background: "radial-gradient(closest-side, rgba(0,6,24,0.55), rgba(0,6,24,0))" }} />
    <Straps id={id} rig={BIG_R} cols={cols.map((c) => ({ ...c, list: calmStraps(c, f) }))} />
  </div>
);
// the rate card: a deep glass slab; the figure rolls digit by digit like a drum counter (no glow on the digits: the glow drew a box
// round each drum window — Timur: "a little like highlight over 4 … and 3 and 1. Just remove that")
const Drum = ({ digit, size }) => {
  const H = size * 1.0, d = ((digit % 10) + 10) % 10;
  return (
    <span style={{ display: "inline-block", height: H, overflow: "hidden", verticalAlign: "top", lineHeight: `${H}px` }}>
      <span style={{ display: "block", transform: `translate3d(0px, ${(-d * H).toFixed(2)}px, 0px)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, i) => <span key={i} style={{ display: "block", height: H }}>{n}</span>)}
      </span>
    </span>
  );
};
// ★ 4th note (Timur: "for 4.31%, just use this, don't use that rectangle, make it look similar to … the Berkshire cash pile and the BNSF
// Railroad, that type of clean minimalist style"): no slab — the board's grammar on the royal ground: a small date label on a thin rule
// drawn by a dot, the name in clean caps, the rate counting up in the light figure face (the $352B face), a fine bar drawn under it
const RateCard = ({ f, a, out }) => {
  const p = rGlide(f, a - 4, a + 20);
  if (p <= 0 || out <= 1e-3) return null;
  const { x, y, w, h } = CARD;
  const X0 = x - w / 2 + 70, W0 = w - 200, Y0 = y - h / 2 + 20;   // clear of the frame edge and of the $15B pile beside it
  const r0 = rGlide(f, a - 4, a + 16);
  const v = (4.31 * rGlide(f, M.roll.a, M.roll.b)).toFixed(2);
  const e = rGlide(f, M.roll.a, M.roll.b);
  return (
    <div data-probe-object="the 3-month Treasury bill rate" style={{ position: "absolute", left: 0, top: 0, opacity: clamp01(p * 1.4) * out }}>
      <div style={{ position: "absolute", left: X0, top: Y0, fontFamily: VOICE, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: SOFT, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, a - 6, 12) }}>NOVEMBER 30, 2026</div>
      <div style={{ position: "absolute", left: X0, top: Y0 + 40, width: (W0 * r0).toFixed(1) + "px", height: 2, background: "rgba(195,215,242,0.45)" }} />
      {r0 > 0 && r0 < 1 && <div style={{ position: "absolute", left: X0 + W0 * r0 - 6, top: Y0 + 35, width: 12, height: 12, borderRadius: 6, background: ACC }} />}
      <div style={{ position: "absolute", left: X0, top: Y0 + 84, fontFamily: VOICE, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: INK, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, a + 2, 12) }}>3-MONTH TREASURY BILL RATE</div>
      <div style={{ position: "absolute", left: X0, width: W0, top: Y0 + 128, textAlign: "right", fontFamily: VOICE, fontWeight: 300, fontSize: 176, letterSpacing: -4, color: INK,
        lineHeight: 1, whiteSpace: "nowrap", ...settle(f, a + 4, 14) }}>{v}%</div>
      <div style={{ position: "absolute", left: X0, top: Y0 + 342, width: W0, height: 3, background: "rgba(195,215,242,0.16)", opacity: clamp01(p * 3) }} />
      <div style={{ position: "absolute", left: X0, top: Y0 + 339, width: (W0 * e).toFixed(1) + "px", height: 9, borderRadius: 5, background: ACC }} />
    </div>
  );
};
// the railway, side-on: ballast, sleepers seen end-on under the rail, the rail itself — drawn out from the card's foot as far as `len`
const Rail = ({ len, light }) => {
  if (len <= 1) return null;
  const pts = [];
  for (let s = 0; s <= len; s += 14) pts.push(railPt(s));
  pts.push(railPt(len));
  const off = (o) => pts.map((p, i) => { const r = (p.a * Math.PI) / 180, nx = -Math.sin(r), ny = Math.cos(r); return `${i ? "L" : "M"} ${(p.x + nx * o).toFixed(1)} ${(p.y + ny * o).toFixed(1)}`; }).join(" ");
  const ties = [];
  for (let s = 16; s < len; s += 44) {
    const p = railPt(s), r = (p.a * Math.PI) / 180, nx = -Math.sin(r), ny = Math.cos(r), tx = Math.cos(r), ty = Math.sin(r);
    const cx = p.x + nx * 15, cy = p.y + ny * 15;
    ties.push(<path key={s} d={`M ${(cx - tx * 15).toFixed(1)} ${(cy - ty * 15).toFixed(1)} l ${(tx * 30).toFixed(1)} ${(ty * 30).toFixed(1)}`} stroke={mixHex("#5C4A38", "#6E5A44", light)} strokeWidth={14} />);
  }
  const steel = mixHex("#C9D5E3", "#4A5A70", light), head = mixHex("#F4F8FC", "#8A99AC", light);
  return (
    <svg width={4000} height={3400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={off(30)} stroke={`rgba(${(90 * light).toFixed(1)},${(12 + 88 * light).toFixed(1)},${(36 + 84 * light).toFixed(1)},${(0.32 - 0.16 * light).toFixed(3)})`} strokeWidth={34} fill="none" strokeLinecap="round" />
      {ties}
      <path d={off(4)} stroke={steel} strokeWidth={9} fill="none" />
      <path d={off(-0.5)} stroke={head} strokeWidth={2.2} fill="none" />
    </svg>
  );
};
// ★ the train: a REAL locomotive (the photo, cut out), side-on, running on the rail and tilting with the grade
const Train = ({ s }) => {
  if (!LOCO) return null;
  const mid = railPt(s - LOCO_W / 2), back = railPt(s - LOCO_W), front = railPt(s);
  const ang = (Math.atan2(front.y - back.y, front.x - back.x) * 180) / Math.PI;
  return (
    <div data-probe-object="the locomotive" style={{ position: "absolute", left: mid.x, top: mid.y, width: 0, height: 0, transform: `rotate(${ang.toFixed(3)}deg)` }}>
      <div style={{ position: "absolute", left: -LOCO_W / 2, top: -LOCO_H * LOCO_WHEEL, width: LOCO_W, height: LOCO_H }}>
        <Img src={LOCO} style={{ position: "absolute", inset: 0, width: LOCO_W, height: LOCO_H, filter: "drop-shadow(0 10px 12px rgba(0,8,30,0.28))" }} />
      </div>
    </div>
  );
};
// ★ the after-tax board in the reference's minimal company-card style (Timur: "for the cash pile and BNSF railroad … that type of
// minimalist … style, just like the Anthropic"): a small grey label on a thin rule drawn by a dot, then each row built in place — the
// name in clean caps, the figure counting up in the light figure face, a fine bar to scale
const Board = ({ f }) => {
  const X0 = BOARD.x - 430, W0 = 860, Y0 = BOARD.y - 240;
  const r0 = rGlide(f, M.info.a - 4, M.info.a + 16);
  const row = (y, name, at, val, frac, col) => {
    const e = rGlide(f, at, at + 26), n = (val * e).toFixed(1);
    return (
      <>
        <div style={{ position: "absolute", left: X0, top: y, fontFamily: VOICE, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: NAVY, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, at - 4, 12) }}>{name}</div>
        <div style={{ position: "absolute", left: X0, width: W0, top: y + 44, textAlign: "right", fontFamily: VOICE, fontWeight: 300, fontSize: 150, letterSpacing: -3, color: NAVY,
          lineHeight: 1, ...settle(f, at - 2, 14) }}>${n}B</div>
        <div style={{ position: "absolute", left: X0, top: y + 212, width: W0, height: 3, background: "rgba(10,30,60,0.08)", opacity: clamp01(e * 3) }} />
        <div style={{ position: "absolute", left: X0, top: y + 209, width: (W0 * frac * e).toFixed(1) + "px", height: 9, borderRadius: 5, background: col }} />
      </>
    );
  };
  return (
    <div data-probe-object="after tax, a quarter: the pile vs BNSF">
      <div style={{ position: "absolute", left: X0, top: Y0, fontFamily: VOICE, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: GREY, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, M.info.a - 6, 12) }}>AFTER TAX, EACH QUARTER</div>
      <div style={{ position: "absolute", left: X0, top: Y0 + 40, width: (W0 * r0).toFixed(1) + "px", height: 2, background: "rgba(10,30,60,0.28)" }} />
      {r0 > 0 && r0 < 1 && <div style={{ position: "absolute", left: X0 + W0 * r0 - 6, top: Y0 + 35, width: 12, height: 12, borderRadius: 6, background: BLUE }} />}
      {row(Y0 + 84, "BERKSHIRE'S CASH PILE", T.more - 4, 3.0, 1, BLUE)}
      {row(Y0 + 330, "BNSF RAILROAD", T.rail - 4, 1.7, 1.7 / 3.0, "#8FA3BC")}
    </div>
  );
};

export const BcStory: React.FC<any> = ({ at, end, span, stage = 0 }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const cam = camAt(f);
  const xf = (c) => `translate(540px, ${CY}px) scale(${c.z.toFixed(5)}) translate(${(-c.x).toFixed(2)}px, ${(-c.y).toFixed(2)}px)`;
  // parallax: the far layer follows the camera at half its travel, about the frame the big figure settles
  const PAR = 0.5, ref = camAt(T.billions + 10);
  const camP = { x: ref.x + (cam.x - ref.x) * PAR, y: ref.y + (cam.y - ref.y) * PAR, z: ref.z + (cam.z - ref.z) * PAR };
  const loopOut = 1 - rGlide(f, M.out.a, M.out.b);                              // the lines draw back in on "Berkshire does that"
  const draw = rGlide(f, T.you - 4, T.you + 26) * loopOut;                      // the loop's lines draw out, then back in
  const pulseGov = rInOut(f, M.pay.b - 4, M.pay.b + 2) * (1 - rInOut(f, M.pay.b + 4, M.pay.b + 24));
  const stackIn = rGlide(f, M.rise.a, M.rise.b), stackOut = rGlide(f, M.swap.a, M.swap.b);
  const billionsOut = 1 - rGlide(f, M.swap.a - 2, M.swap.a + 18);
  const pv = (fn, g) => { const a = fn(g), b = fn(g - 1); return { x: a.x - b.x, y: a.y - b.y }; };
  const fig15 = rGlide(f, T.b15 - 4, T.b15 + 10), morph = rGlide(f, T.m42 - 8, T.m42 + 8);
  const COINS = [0.24, 0.5, 0.76];
  return (
    <PlaceRoot>
      {/* the far layer: HUNDREDS OF / BILLIONS behind the stack (the hook's $352B treatment) */}
      {f >= T.hundreds - 10 && billionsOut > 1e-3 && (
        <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: xf(camP), opacity: billionsOut }}>
          <div style={{ position: "absolute", left: STACK.x - 900, width: 1800, top: STACK.y - 885, textAlign: "center", fontFamily: SHOUT, fontSize: 60, letterSpacing: 10,
            color: SOFT, ...settle(f, T.hundreds - 8, 22) }}>HUNDREDS OF</div>
          <div style={{ position: "absolute", left: STACK.x - 900, width: 1800, top: STACK.y - 800, height: 300, overflow: "hidden", fontFamily: SHOUT, fontSize: 270, lineHeight: "270px",
            letterSpacing: 6, color: "#D3E3F8", WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 75%, rgba(0,0,0,0.55) 100%)" }}>
            <LetterRoll text="BILLIONS" f={f} a={T.hundreds - 2} H={270} step={2.8} dur={28} />
          </div>
        </div>
      )}
      {/* the caption band stays clear: the world fades out under it */}
      <div style={{ position: "absolute", inset: 0, WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)",
        maskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)" }}>
        <div data-probe-object="the Treasury bill flow" style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: "0 0", transform: xf(cam) }}>
          {/* ── 1. the loop on white: you → the US Treasury → three months → you ── */}
          {draw > 1e-3 && (
            <svg width={1080} height={2400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              {[[dOf(...LP), 0], [dOf(...RP), 4], [`M ${YOU.x} ${YOU.y + 52} L ${CLOCK.x} ${CLOCK.y - CLOCK.r - 12}`, 2], [`M ${CLOCK.x} ${CLOCK.y + CLOCK.r + 12} L ${TREAS.x} ${TREAS.y - TH / 2 - 6}`, 6]].map(([d, k]) => (
                <path key={k} d={d} pathLength={1} fill="none" stroke={LINEW} strokeWidth={3} strokeDasharray={`${clamp01(draw * 1.25 - k * 0.04).toFixed(4)} 1`} strokeLinecap="round" />
              ))}
              {COINS.map((t, k) => { const a = PL(t), b = PR(1 - t), o = clamp01(draw * 3 - 1.4 - k * 0.3); return (
                <g key={k} opacity={o}>
                  {[a, b].map((q, j) => (
                    <g key={j}>
                      <circle cx={q.x} cy={q.y} r={19} fill="#FFFFFF" stroke={BLUE} strokeWidth={2.5} />
                      <text x={q.x} y={q.y + 8} textAnchor="middle" fontFamily={VOICE} fontWeight={600} fontSize={22} fill={BLUE}>$</text>
                    </g>
                  ))}
                </g>
              ); })}
            </svg>
          )}
          <YouPill f={f} a={T.you - 2} out={1 - rGlide(f, M.rise.a - 6, M.rise.a + 10)} />
          <Clock f={f} a={T.you + 10} out={loopOut} fill={rGlide(f, M.ring.a, M.ring.b)} />
          <Treasury f={f} a={T.you + 6} out={loopOut} pulse={pulseGov} cam={cam} />
          {/* what you pay (left) and what you get back (right), level, in the $352B figure's face */}
          <Caps x={300} y={1530} text="YOU PAY" f={f} a={T.p9894 - 8} size={19} w={260} out={loopOut} />
          <Fig x={300} y={1562} text="$9,894" f={f} a={T.p9894 - 4} size={66} w={300} out={loopOut} />
          <Caps x={780} y={1530} text="YOU GET" f={f} a={T.pays - 4} size={19} w={260} out={loopOut} />
          <Fig x={780} y={1562} text="$10,000" f={f} a={T.p10k - 4} size={66} w={300} color={BLUE} out={loopOut} />
          {/* the money that travels (tracked by the camera) */}
          {f >= T.pay - 4 && f < M.pay.b + 4 && <Packet p={f < M.pay.a ? PL(0.07) : payAt(f)} v={pv(payAt, f)} op={rGlide(f, T.pay - 4, T.pay + 6) * (1 - rGlide(f, M.pay.b - 4, M.pay.b + 2))} />}
          {f >= M.back.a - 4 && f < M.back.b + 6 && <Packet p={f < M.back.a ? PR(0) : backAt(f)} v={pv(backAt, f)} op={rGlide(f, M.back.a - 4, M.back.a + 6) * (1 - rGlide(f, M.back.b - 4, M.back.b + 4))} />}
          {/* ── 2. hundreds of billions: the big stack glides up onto the screen, then sinks away for the rate card ── */}
          {stackIn > 1e-3 && stackOut < 1 && (
            <div style={{ position: "absolute", left: 0, top: 0, opacity: clamp01(stackIn * 2.2) * clamp01(1 - 1.4 * stackOut), transform: `translate3d(0px, ${(700 * (1 - stackIn) + 520 * stackOut).toFixed(2)}px, 0px)` }}>
              <PileAt x={STACK.x} y={STACK.y} cols={BIG} f={f} id="bigpile" />
            </div>
          )}
          {/* ── 3. the rate card in its place, the money at its side ── */}
          <RateCard f={f} a={M.swap.a + 14} out={1} />
          {f >= M.side.a && f < M.train.a + 44 && (
            <div style={{ opacity: 1 - rGlide(f, M.train.a + 14, M.train.a + 42) }}>
              <PileAt x={SIDE.x} y={SIDE.y} cols={SIDE_COLS} f={f} id="sidepile" k={1.15} />
              <div style={{ position: "absolute", left: SIDE.x - 300, width: 600, top: SIDE.y - 640, textAlign: "center", opacity: fig15 }}>
                <div style={{ fontFamily: SHOUT, fontSize: 130, color: INK, lineHeight: 1, height: 132, overflow: "hidden", position: "relative" }}>
                  <div style={{ transform: `translate3d(0px, ${(-132 * morph).toFixed(2)}px, 0px)` }}>
                    <div style={{ height: 132, opacity: 1 - morph }}>$15B</div>
                    <div style={{ height: 132, opacity: morph, color: ACC }}>$42M</div>
                  </div>
                </div>
                <div style={{ marginTop: 14, fontFamily: VOICE, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: SOFT, height: 34, position: "relative" }}>
                  <div style={{ position: "absolute", left: 0, right: 0, opacity: rGlide(f, T.year - 6, T.year + 6) * (1 - morph) }}>A YEAR, {f >= T.before - 4 ? "BEFORE TAX" : ""}</div>
                  <div style={{ position: "absolute", left: 0, right: 0, opacity: rGlide(f, T.day - 6, T.day + 6) }}>A DAY</div>
                </div>
              </div>
            </div>
          )}
          {/* ── 4. the railway out of the card's foot, the locomotive, the after-tax board ── */}
          <Rail len={RAIL_LEN * rGlide(f, M.track.a, M.train.a + 50)} light={stage} />
          {f >= M.track.b - 12 && <div style={{ opacity: rGlide(f, M.track.b - 12, M.track.b + 4) }}><Train s={trainS(f)} /></div>}
          {f >= M.info.a - 8 && <Board f={f} />}
        </div>
      </div>
    </PlaceRoot>
  );
};
