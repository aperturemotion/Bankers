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
// The world is a tall diagram on the blue ground (thin light lines, small caps labels, Anton figures); the CAMERA glides between its
// nodes (anim.ts GLIDE) and, while something travels, rides with it, zoomed in.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rGlide, rInOut } from "./anim";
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
  pay: { a: T.pay + 14, b: T.pay + 64 },          // the $9,894 travels down the left line into the government
  ring: { a: T.three - 6, b: T.later - 2 },        // three months pass on the centre node
  back: { a: T.later + 2, b: T.later + 50 },       // the $10,000 travels back up the right line to you
  out: { a: T.brk + 4, b: T.brk + 24 },            // the lines draw back in
  rise: { a: T.hundreds - 8, b: T.hundreds + 22 }, // the big stack comes up onto the screen
  swap: { a: T.rate0 - 8, b: T.rate0 + 10 },       // the stack sinks away, the rate card takes its place
  roll: { a: T.late + 2, b: T.late + 34 },
  side: { a: T.earns - 8, b: T.b15 + 4 },          // money rises at the side
  track: { a: T.day - 2, b: T.day + 16 },          // the rail draws down out of the card
  train: { a: T.day + 2, b: T.more + 6 },          // the train runs the rail, down, round the bend, right (a train: pulls away, runs, brakes)
  info: { a: T.more + 6, b: T.more + 30 }
};

// ── the world (px; the camera's centre lands at screen (540, CY)) ────────────────────────────────────────────────────────
const CY = 860;   // the frame centre in the stage (the stage sits DROP 110 lower on screen)
const INK = "#FFFFFF", SOFT = "#9DBBE3", LINE = "rgba(196,220,250,0.75)", ACC = "#7FB4F2", NODE = "#0B2E5C";
const YOU = { x: 540, y: 1180 }, GOV = { x: 540, y: 1880, w: 470, h: 160 }, CLOCK = { x: 540, y: 1545, r: 88 };
const bez = (p0, p1, p2, p3) => (t) => {
  const u = 1 - t;
  return { x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x, y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y };
};
const dOf = (a, b, c, d) => `M ${a.x} ${a.y} C ${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`;
const LP = [{ x: 470, y: 1215 }, { x: 140, y: 1330 }, { x: 140, y: 1760 }, { x: 330, y: 1860 }];
const RP = [{ x: 750, y: 1860 }, { x: 940, y: 1760 }, { x: 940, y: 1330 }, { x: 610, y: 1215 }];
const PL = bez(...LP), PR = bez(...RP);
// the stack / rate card / rail
const STACK = { x: 540, y: 1960 };                                // the stack's floor in the world
const CARD = { x: 540, y: 1560, w: 760, h: 470 };
const SIDE = { x: 1215, y: 1860 };                                // the $15B money at the side
const R0 = { x: 540, y: CARD.y + CARD.h / 2 + 30 }, RAD = 340;    // the rail leaves the card's foot
const RAILY = 2900, RAIL_X1 = 3500;
const railPt = (s) => {
  // arc length along: down, a quarter turn to the right, then right
  const L1 = RAILY - RAD - R0.y, L2 = (Math.PI / 2) * RAD;
  if (s <= L1) return { x: R0.x, y: R0.y + s, a: 90 };
  if (s <= L1 + L2) { const th = (s - L1) / RAD; return { x: R0.x + RAD - RAD * Math.cos(th), y: RAILY - RAD + RAD * Math.sin(th), a: 90 - (th * 180) / Math.PI }; }
  return { x: R0.x + RAD + (s - L1 - L2), y: RAILY, a: 0 };
};
const RAIL_LEN = RAILY - RAD - R0.y + (Math.PI / 2) * RAD + (RAIL_X1 - R0.x - RAD);
const STOP_S = 3010;                                               // where the train stops: under the middle of the after-tax board
const INFO = { x: 2450, y: 2420 };

// the travelling things
const payAt = (f) => PL(0.07 + 0.93 * rGlide(f, M.pay.a, M.pay.b));
const backAt = (f) => PR(0.93 * rGlide(f, M.back.a, M.back.b));
const trainS = (f) => STOP_S * rInOut(f, M.train.a, M.train.b);

// ── THE CAMERA: glides between framings; while money or the train moves it rides with it, zoomed in ───────────────────────
const SHOTS = [
  { a: -9999, to: () => ({ x: 540, y: 640, z: 1 }) },                                                    // the definition
  { a: T.you - 12, dur: 34, to: () => ({ x: 540, y: 1520, z: 0.8 }) },                                    // the whole loop
  { a: M.pay.a - 2, dur: 22, to: (f) => { const p = payAt(f); return { x: p.x + 90, y: p.y, z: 1.38 }; } }, // ride the $9,894
  { a: M.pay.b - 6, dur: 30, to: () => ({ x: 540, y: 1700, z: 1.0 }) },                                   // the government and the clock
  { a: M.back.a - 2, dur: 22, to: (f) => { const p = backAt(f); return { x: p.x - 90, y: p.y, z: 1.38 }; } }, // ride the $10,000 back
  { a: M.back.b - 4, dur: 30, to: () => ({ x: 540, y: 1520, z: 0.8 }) },                                  // the loop again
  { a: M.rise.a, dur: 34, to: () => ({ x: 540, y: 1500, z: 0.92 }) },                                     // the big stack
  { a: M.swap.a, dur: 30, to: () => ({ x: 540, y: CARD.y + 40, z: 1.0 }) },                               // the rate card
  { a: M.side.a, dur: 34, to: () => ({ x: 875, y: 1600, z: 0.74 }) },                                     // the card and the money beside it
  { a: M.track.a, dur: 26, to: () => ({ x: 540, y: R0.y + 120, z: 1.0 }) },                               // down to the rail's start
  { a: M.train.a, dur: 20, to: (f) => { const p = railPt(trainS(f)); return { x: p.x, y: p.y - 60, z: 1.15 }; } }, // ride the train
  { a: M.info.a, dur: 34, to: () => ({ x: INFO.x, y: INFO.y + 170, z: 0.98 }) }                           // the after-tax board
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
// one air whoosh per BIG glide only (the overview, the stack, the pan to the side money, the train ride); the short rides are covered by the money's own sound
export const storyCamWindows = () => [1, 6, 8, 10].map((i) => ({ a: SHOTS[i].a, b: SHOTS[i].a + SHOTS[i].dur }));
export const storySfx = () => [
  { job: "label", a: T.loan - 4, b: T.loan + 8, vol: 0.4 },
  { job: "obj", a: M.pay.a, b: M.pay.b, k: "io", vol: 0.5 },
  { job: "coin", a: M.pay.b - 2, vol: 0.7 },
  { job: "process", a: M.ring.a, b: M.ring.b, k: "io", vol: 0.3 },
  { job: "obj", a: M.back.a, b: M.back.b, k: "io", vol: 0.5 },
  { job: "coin", a: M.back.b - 2, vol: 0.7 },
  { job: "process", a: M.rise.a, b: M.rise.b, k: "io", vol: 0.5 },
  { job: "land", a: M.rise.b - 6, b: M.rise.b + 1, vol: 0.4 },
  { job: "data", a: M.roll.a, b: M.roll.b, k: "io", vol: 0.45 },
  { job: "process", a: M.side.a + 8, b: M.side.b, k: "io", vol: 0.4 },
  { job: "mech", a: M.train.a, b: M.train.b, vol: 0.45 },
  { job: "label", a: T.more - 2, b: T.more + 10, vol: 0.35 },
  { job: "label", a: T.rail - 2, b: T.rail + 10, vol: 0.35 }
];
export const storyT = T;

// ── pieces ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const settle = (f, a, d = 14) => { const p = rGlide(f, a, a + d); return { opacity: clamp01(p * 1.2), transform: `translate3d(0px, ${(10 * (1 - p)).toFixed(2)}px, 0px)` }; };
const Caps = ({ x, y, text, f, a, size = 26, color = SOFT, w = 900, out = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, width: w, top: y, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: size, letterSpacing: size * 0.24,
    color, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, a), opacity: clamp01(rGlide(f, a, a + 14) * 1.2) * out }}>{text}</div>
);
const Big = ({ x, y, text, f, a, size = 120, color = INK, w = 1000, out = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, width: w, top: y, textAlign: "center", fontFamily: SHOUT, fontSize: size, letterSpacing: size / 60,
    color, lineHeight: 1, whiteSpace: "nowrap", ...settle(f, a, 16), opacity: clamp01(rGlide(f, a, a + 16) * 1.2) * out }}>{text}</div>
);
// a Treasury bill, drawn as the placeholder the wallet icon is in the reference: a small certificate with its real wording
const BillIcon = ({ x, y, f, a, out }) => {
  const w = 400, h = 214, p = rGlide(f, a, a + 18);
  if (p <= 0) return null;
  return (
    <div data-probe-object="a Treasury bill" style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: h, opacity: clamp01(p * 1.3) * out,
      transform: `translate3d(0px, ${(14 * (1 - p)).toFixed(2)}px, 0px) scale(${(0.94 + 0.06 * p).toFixed(4)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "linear-gradient(160deg, #F4F1E6 0%, #E6E1CF 100%)", boxShadow: "0 18px 40px rgba(0,8,30,0.45)" }} />
      <div style={{ position: "absolute", inset: 9, borderRadius: 6, border: "2px solid #2E5A47", outline: "1px solid rgba(46,90,71,0.45)", outlineOffset: 3,
        background: "repeating-linear-gradient(45deg, rgba(46,90,71,0.07) 0 2px, rgba(0,0,0,0) 2px 7px)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 24, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 13, letterSpacing: 3, color: "#2E5A47" }}>THE UNITED STATES OF AMERICA</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 48, textAlign: "center", fontFamily: SHOUT, fontSize: 46, letterSpacing: 2, color: "#1F3E31", lineHeight: 1 }}>TREASURY BILL</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontFamily: VOICE, fontWeight: 600, fontSize: 12, letterSpacing: 1.5, color: "#3D5E50" }}>PAYABLE AT MATURITY TO THE HOLDER</div>
      <div style={{ position: "absolute", left: 26, bottom: 26, fontFamily: VOICE, fontWeight: 800, fontSize: 18, letterSpacing: 2, color: "#2E5A47" }}>13-WEEK</div>
      <div style={{ position: "absolute", right: 26, bottom: 20, fontFamily: SHOUT, fontSize: 40, color: "#1F3E31", lineHeight: 1 }}>$10,000</div>
      <div style={{ position: "absolute", left: w / 2 - 26, bottom: 18, width: 52, height: 52, borderRadius: 26, border: "2px solid #2E5A47",
        background: "radial-gradient(circle, rgba(46,90,71,0.18) 0%, rgba(46,90,71,0.05) 70%)" }} />
    </div>
  );
};
// a person node (YOU, later BERKSHIRE)
const PersonNode = ({ x, y, f, a, out, label }) => {
  const p = rGlide(f, a, a + 16);
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 74, top: y - 74, width: 148, height: 148, opacity: clamp01(p * 1.3) * out, transform: `scale(${(0.9 + 0.1 * p).toFixed(4)})` }}>
      <svg width={148} height={148} viewBox="0 0 148 148" style={{ position: "absolute", inset: 0 }}>
        <circle cx={74} cy={74} r={70} fill={NODE} stroke={ACC} strokeWidth={3} />
        <circle cx={74} cy={58} r={20} fill="none" stroke={INK} strokeWidth={5} />
        <path d="M 38 112 C 42 88 56 82 74 82 C 92 82 106 88 110 112" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: -200, width: 548, top: 160, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: INK }}>{label}</div>
    </div>
  );
};
const Clock = ({ f, a, out, fill }) => {
  const p = rGlide(f, a, a + 16), { x, y, r } = CLOCK, C = 2 * Math.PI * (r - 10);
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: clamp01(p * 1.3) * out }}>
      <svg width={2 * r} height={2 * r} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <circle cx={r} cy={r} r={r} fill={NODE} stroke="rgba(127,180,242,0.55)" strokeWidth={2} />
        <circle cx={r} cy={r} r={r - 10} fill="none" stroke="rgba(127,180,242,0.18)" strokeWidth={8} />
        <circle cx={r} cy={r} r={r - 10} fill="none" stroke={ACC} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${(C * fill).toFixed(2)} ${C}`} transform={`rotate(-90 ${r} ${r})`} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: r - 44, textAlign: "center", fontFamily: SHOUT, fontSize: 62, color: INK, lineHeight: 1 }}>3</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: r + 22, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 17, letterSpacing: 3, color: SOFT }}>MONTHS</div>
    </div>
  );
};
const GovBox = ({ f, a, out, pulse }) => {
  const p = rGlide(f, a, a + 16), { x, y, w, h } = GOV;
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: clamp01(p * 1.3) * out,
      transform: `scale(${(0.95 + 0.05 * p + 0.03 * pulse).toFixed(4)})`, borderRadius: 18, background: `linear-gradient(180deg, #0E3C78 0%, ${NODE} 100%)`,
      border: `2px solid ${ACC}`, boxShadow: `0 20px 50px rgba(0,6,24,0.5), 0 0 ${(40 * pulse).toFixed(1)}px rgba(127,180,242,${(0.6 * pulse).toFixed(3)})` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 18, letterSpacing: 5, color: SOFT }}>U.S. TREASURY</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 62, textAlign: "center", fontFamily: SHOUT, fontSize: 64, letterSpacing: 2, color: INK, lineHeight: 1 }}>US GOVERNMENT</div>
    </div>
  );
};
// a bundle of $100 notes seen flat, the thing that travels (with a soft motion trail along its path)
const Packet = ({ p, v, label, op = 1 }) => {
  const w = 170, h = 78;
  const one = (dx, dy, o, k) => (
    <div key={k} style={{ position: "absolute", left: p.x - w / 2 + dx, top: p.y - h / 2 + dy, width: w, height: h, opacity: o * op }}>
      {[6, 3, 0].map((d) => (
        <div key={d} style={{ position: "absolute", left: d, top: -d, width: w, height: h, borderRadius: 5, background: "linear-gradient(160deg, #DCE9D3 0%, #A9C69E 100%)",
          border: "1.5px solid #6F8F66", boxShadow: d ? undefined : "0 10px 22px rgba(0,8,30,0.45)" }}>
          {!d && <>
            <div style={{ position: "absolute", left: w / 2 - 22, top: 13, width: 44, height: 52, borderRadius: 22, border: "2px solid #55704E", background: "rgba(85,112,78,0.16)" }} />
            <div style={{ position: "absolute", left: 9, top: 6, fontFamily: SHOUT, fontSize: 18, color: "#3F5A39" }}>100</div>
            <div style={{ position: "absolute", right: 9, bottom: 5, fontFamily: SHOUT, fontSize: 18, color: "#3F5A39" }}>100</div>
            <div style={{ position: "absolute", left: 30, top: 0, width: 26, height: h, background: "linear-gradient(90deg, #E8D9A8, #D2BE7E)", borderLeft: "1px solid #A8945A", borderRight: "1px solid #A8945A" }} />
          </>}
        </div>
      ))}
    </div>
  );
  const sp = Math.hypot(v.x, v.y);
  return (
    <>
      {sp > 2 && [3, 2, 1].map((k) => one(-v.x * k * 0.45, -v.y * k * 0.45, 0.12 * (4 - k), `g${k}`))}
      {one(0, 0, 1, "m")}
      {label && (
        <div style={{ position: "absolute", left: p.x - 200, width: 400, top: p.y + h / 2 + 18, textAlign: "center", fontFamily: SHOUT, fontSize: 56, color: INK, lineHeight: 1, opacity: op,
          textShadow: "0 4px 18px rgba(0,8,30,0.6)" }}>{label}</div>
      )}
    </>
  );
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
// the rate card: a deep glass slab; the figure rolls digit by digit like a drum counter
const Drum = ({ digit, size }) => {
  // digit: a real number (e.g. 4.3 → between 4 and 5)
  const H = size * 1.0, d = ((digit % 10) + 10) % 10;
  return (
    <span style={{ display: "inline-block", height: H, overflow: "hidden", verticalAlign: "top", lineHeight: `${H}px` }}>
      <span style={{ display: "block", transform: `translate3d(0px, ${(-d * H).toFixed(2)}px, 0px)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, i) => <span key={i} style={{ display: "block", height: H }}>{n}</span>)}
      </span>
    </span>
  );
};
const RateCard = ({ f, a, out }) => {
  const p = rGlide(f, a, a + 22), { x, y, w, h } = CARD;
  if (p <= 0 || out <= 1e-3) return null;
  const r = rGlide(f, M.roll.a, M.roll.b);
  const v = 431 * r;                                   // hundredths of a percent, 0 → 431
  // the drums: each digit eases toward its value, the leading ones arriving last (a counter's carry)
  // an odometer: the last drum turns smoothly, each drum to its left turns only while the one to its right passes 9 → 0
  const carry = (x, m) => Math.max(0, (x % m) - (m - 1));
  const d2 = v, d1 = Math.floor(v / 10) + carry(v, 10), d0 = Math.floor(v / 100) + carry(v, 100);
  const SZ = 230;
  const glow = rInOut(f, T.rateW - 4, T.rateW + 10) * (1 - rInOut(f, T.rateW + 24, T.rateW + 44));
  return (
    <div data-probe-object="the 3-month Treasury bill rate" style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: clamp01(p * 1.3) * out,
      transform: `translate3d(0px, ${(40 * (1 - p)).toFixed(2)}px, 0px) scale(${(0.96 + 0.04 * p).toFixed(4)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: "linear-gradient(165deg, rgba(40,96,170,0.55) 0%, rgba(8,36,84,0.85) 55%, rgba(3,20,52,0.95) 100%)",
        border: "1.5px solid rgba(170,206,250,0.55)", boxShadow: "0 40px 90px rgba(0,6,24,0.6), inset 0 1px 0 rgba(255,255,255,0.35)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: "linear-gradient(115deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 38%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 44, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 25, letterSpacing: 6, color: SOFT }}>3-MONTH TREASURY BILL RATE</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontFamily: SHOUT, fontSize: SZ, color: INK, lineHeight: 1, height: SZ, whiteSpace: "nowrap",
        textShadow: `0 0 ${(30 + 40 * glow).toFixed(1)}px rgba(127,180,242,${(0.35 + 0.4 * glow).toFixed(3)})` }}>
        <Drum digit={d0} size={SZ} /><span>.</span><Drum digit={d1} size={SZ} /><Drum digit={d2} size={SZ} /><span style={{ fontSize: SZ * 0.62, verticalAlign: "top", lineHeight: `${SZ * 1.05}px` }}>%</span>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 360, height: 1.5, background: "rgba(170,206,250,0.45)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 384, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: INK }}>NOVEMBER 30, 2026</div>
    </div>
  );
};
// the rail: two steel rails on sleepers, drawn out from the card's foot as far as `len`
const Rail = ({ len }) => {
  if (len <= 1) return null;
  const pts = [];
  for (let s = 0; s <= len; s += 18) pts.push(railPt(s));
  pts.push(railPt(len));
  const off = (o) => pts.map((p, i) => { const r = (p.a * Math.PI) / 180, nx = -Math.sin(r), ny = Math.cos(r); return `${i ? "L" : "M"} ${(p.x + nx * o).toFixed(1)} ${(p.y + ny * o).toFixed(1)}`; }).join(" ");
  const ties = [];
  for (let s = 10; s < len; s += 34) {
    const p = railPt(s), r = (p.a * Math.PI) / 180, nx = -Math.sin(r), ny = Math.cos(r);
    ties.push(<line key={s} x1={p.x + nx * 34} y1={p.y + ny * 34} x2={p.x - nx * 34} y2={p.y - ny * 34} stroke="#4A3A2C" strokeWidth={11} strokeLinecap="round" />);
  }
  return (
    <svg width={4000} height={3400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={off(0)} stroke="rgba(10,24,48,0.55)" strokeWidth={90} fill="none" strokeLinecap="round" />
      {ties}
      <path d={off(20)} stroke="#B8C6D6" strokeWidth={6} fill="none" />
      <path d={off(-20)} stroke="#B8C6D6" strokeWidth={6} fill="none" />
      <path d={off(21.5)} stroke="#F2F6FA" strokeWidth={1.6} fill="none" />
      <path d={off(-18.5)} stroke="#F2F6FA" strokeWidth={1.6} fill="none" />
    </svg>
  );
};
// the train seen from above (it turns with the rail): a BNSF locomotive hauling a flatcar of the pile's after-tax cash
const Train = ({ s, f }) => {
  const car = (ds, el) => { const p = railPt(Math.max(0, s - ds)); return (
    <div style={{ position: "absolute", left: p.x, top: p.y, width: 0, height: 0, transform: `rotate(${p.a.toFixed(2)}deg)` }}>{el}</div>
  ); };
  const tag = rGlide(f, T.after - 6, T.after + 8);
  return (
    <>
      {car(250, (
        <div style={{ position: "absolute", left: -110, top: -40, width: 220, height: 80, borderRadius: 8, background: "linear-gradient(180deg, #3C4652 0%, #262E38 100%)", boxShadow: "0 10px 24px rgba(0,6,24,0.5)" }}>
          {[0, 1, 2, 3].map((k) => (
            <div key={k} style={{ position: "absolute", left: 14 + k * 50, top: 12, width: 44, height: 56, borderRadius: 3, background: "linear-gradient(160deg, #DCE9D3 0%, #A9C69E 100%)", border: "1.5px solid #6F8F66" }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 22, height: 12, background: "linear-gradient(180deg, #E8D9A8, #D2BE7E)" }} />
            </div>
          ))}
          {tag > 0 && (
            <div style={{ position: "absolute", left: 0, width: 220, top: -64, textAlign: "center", opacity: tag }}>
              <span style={{ display: "inline-block", padding: "8px 16px", borderRadius: 8, background: "#FFFFFF", fontFamily: VOICE, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: NODE }}>AFTER TAX</span>
            </div>
          )}
        </div>
      ))}
      {car(0, (
        <div style={{ position: "absolute", left: -125, top: -44, width: 250, height: 88, borderRadius: "10px 40px 40px 10px", background: "linear-gradient(180deg, #2F5F9E 0%, #173B6E 100%)",
          border: "2px solid #0B2347", boxShadow: "0 12px 26px rgba(0,6,24,0.55)" }}>
          <div style={{ position: "absolute", left: 18, top: 16, width: 120, height: 56, borderRadius: 6, background: "linear-gradient(180deg, #24508A, #1A3D6C)", border: "1px solid rgba(255,255,255,0.2)" }} />
          <div style={{ position: "absolute", left: 30, top: 22, fontFamily: SHOUT, fontSize: 40, letterSpacing: 3, color: "#FFFFFF", lineHeight: 1 }}>BNSF</div>
          <div style={{ position: "absolute", right: 18, top: 18, width: 52, height: 52, borderRadius: 26, background: "linear-gradient(160deg, #6E8FBF, #2A4D80)", border: "1px solid rgba(255,255,255,0.3)" }} />
          <div style={{ position: "absolute", right: -6, top: 30, width: 10, height: 28, borderRadius: 4, background: "#FFF3C8", boxShadow: "0 0 18px 6px rgba(255,236,170,0.6)" }} />
        </div>
      ))}
    </>
  );
};
// the after-tax board: two quarters side by side as bars
const Board = ({ f }) => {
  const a1 = M.info.a, b1 = rGlide(f, T.more - 2, T.more + 26), b2 = rGlide(f, T.rail - 4, T.rail + 24), f2 = rGlide(f, T.bnsf - 6, T.bnsf + 10);
  const L = 640, X0 = INFO.x - 450;
  const bar = (y, k, w, col) => <div style={{ position: "absolute", left: X0, top: y, width: (w * k).toFixed(1) + "px", height: 70, borderRadius: 10, background: col, boxShadow: "0 12px 30px rgba(0,6,24,0.4)" }} />;
  return (
    <div data-probe-object="after tax, a quarter: the pile vs BNSF">
      <Caps x={INFO.x} y={INFO.y - 240} text="AFTER TAX, EACH QUARTER" f={f} a={a1} size={30} color={INK} w={1200} />
      <Caps x={X0 + 180} y={INFO.y - 110} text="THE CASH PILE" f={f} a={T.more - 6} size={24} w={360} />
      {bar(INFO.y - 66, b1, L, "linear-gradient(90deg, #7FB4F2 0%, #CFE3FB 100%)")}
      <div style={{ position: "absolute", left: X0 + L * b1 + 22, top: INFO.y - 82, fontFamily: SHOUT, fontSize: 96, color: INK, lineHeight: 1, opacity: clamp01(b1 * 1.5) }}>$3.0B</div>
      <Caps x={X0 + 180} y={INFO.y + 70} text="BNSF RAILROAD" f={f} a={T.rail - 6} size={24} w={360} />
      {bar(INFO.y + 114, b2, (L * 1.73) / 3.0, "linear-gradient(90deg, #3E6AA6 0%, #6F95C8 100%)")}
      <div style={{ position: "absolute", left: X0 + ((L * 1.73) / 3.0) * b2 + 22, top: INFO.y + 98, fontFamily: SHOUT, fontSize: 96, color: SOFT, lineHeight: 1, opacity: f2 }}>$1.7B</div>
    </div>
  );
};

export const BcStory: React.FC<any> = ({ at, end, span }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const cam = camAt(f);
  const xf = (c) => `translate(540px, ${CY}px) scale(${c.z.toFixed(5)}) translate(${(-c.x).toFixed(2)}px, ${(-c.y).toFixed(2)}px)`;
  // parallax: the far layer follows the camera at half its travel, about the frame the big figure settles
  const PAR = 0.5, ref = camAt(T.billions + 10);
  const camP = { x: ref.x + (cam.x - ref.x) * PAR, y: ref.y + (cam.y - ref.y) * PAR, z: ref.z + (cam.z - ref.z) * PAR };
  // what is on
  const defOut = 1 - rGlide(f, T.you - 14, T.you + 4);                         // the definition leaves as the camera goes down
  const loopOut = 1 - rGlide(f, M.out.a, M.out.b);                              // the lines draw back in on "Berkshire does that"
  const draw = rGlide(f, T.you - 4, T.you + 24) * loopOut;                      // the loop's lines draw out, then back in
  const pulseGov = rInOut(f, M.pay.b - 4, M.pay.b + 2) * (1 - rInOut(f, M.pay.b + 4, M.pay.b + 20));
  const stackIn = rGlide(f, M.rise.a, M.rise.b), stackOut = rGlide(f, M.swap.a, M.swap.b);
  const billionsOut = 1 - rGlide(f, M.swap.a - 4, M.swap.a + 10);
  const cardOut = 1;                                                            // the card stays; the camera leaves it
  const sideOut = 1 - rGlide(f, M.train.a + 10, M.train.a + 30) * 0;
  const pv = (fn, g) => { const a = fn(g), b = fn(g - 1); return { x: a.x - b.x, y: a.y - b.y }; };
  const fig15 = rGlide(f, T.b15 - 4, T.b15 + 10), morph = rGlide(f, T.m42 - 8, T.m42 + 8);
  return (
    <PlaceRoot>
      {/* the far layer: HUNDREDS OF / BILLIONS behind the stack (the hook's $352B treatment) */}
      {f >= T.hundreds - 6 && billionsOut > 1e-3 && (
        <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: xf(camP), opacity: billionsOut }}>
          <div style={{ position: "absolute", left: STACK.x - 900, width: 1800, top: STACK.y - 885, textAlign: "center", fontFamily: SHOUT, fontSize: 60, letterSpacing: 10,
            color: "#9DBBE3", opacity: rGlide(f, T.hundreds - 4, T.hundreds + 10) }}>HUNDREDS OF</div>
          <div style={{ position: "absolute", left: STACK.x - 900, width: 1800, top: STACK.y - 800, height: 300, overflow: "hidden", fontFamily: SHOUT, fontSize: 270, lineHeight: "270px",
            letterSpacing: 6, color: "#C9DBF2", WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 75%, rgba(0,0,0,0.55) 100%)" }}>
            <LetterRoll text="BILLIONS" f={f} a={T.hundreds + 2} H={270} />
          </div>
        </div>
      )}
      {/* the caption band stays clear: the world fades out under it */}
      <div style={{ position: "absolute", inset: 0, WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)",
        maskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)" }}>
        <div data-probe-object="the Treasury bill flow" style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: "0 0", transform: xf(cam) }}>
          {/* ── 1. the definition ── */}
          {defOut > 1e-3 && <>
            <Caps x={540} y={330} text="A TREASURY BILL" f={f} a={T.a0 + 1} out={defOut} />
            <BillIcon x={540} y={390} f={f} a={T.bill - 6} out={defOut} />
            <Caps x={540} y={652} text="IS A" f={f} a={T.short - 8} out={defOut} size={22} />
            <Big x={540} y={690} text="SHORT LOAN" f={f} a={T.loan - 4} size={150} color={ACC} out={defOut} />
            <Caps x={540} y={866} text="TO THE US GOVERNMENT" f={f} a={T.gov - 8} out={defOut} />
          </>}
          {/* ── 2. the loop: you → the government → three months → you ── */}
          {draw > 1e-3 && (
            <svg width={1080} height={2200} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              {[[dOf(...LP), 0], [dOf(...RP), 4], [`M ${YOU.x} ${YOU.y + 126} L ${CLOCK.x} ${CLOCK.y - CLOCK.r}`, 2], [`M ${CLOCK.x} ${CLOCK.y + CLOCK.r} L ${GOV.x} ${GOV.y - GOV.h / 2}`, 6]].map(([d, k]) => (
                <path key={k} d={d} pathLength={1} fill="none" stroke={LINE} strokeWidth={3} strokeDasharray={`${clamp01(draw * 1.25 - k * 0.04).toFixed(4)} 1`} strokeLinecap="round" />
              ))}
              {[0.3, 0.55, 0.8].map((t, k) => { const a = PL(t), b = PR(t), o = clamp01(draw * 3 - 1.4 - k * 0.3); return (
                <g key={k} opacity={o}>
                  <circle cx={a.x} cy={a.y} r={17} fill={NODE} stroke={ACC} strokeWidth={2} /><text x={a.x} y={a.y + 7} textAnchor="middle" fontFamily={SHOUT} fontSize={20} fill={INK}>$</text>
                  <circle cx={b.x} cy={b.y} r={17} fill={NODE} stroke={ACC} strokeWidth={2} /><text x={b.x} y={b.y + 7} textAnchor="middle" fontFamily={SHOUT} fontSize={20} fill={INK}>$</text>
                </g>
              ); })}
            </svg>
          )}
          <PersonNode x={YOU.x} y={YOU.y} f={f} a={T.you - 2} out={1 - rGlide(f, M.rise.a - 6, M.rise.a + 10)} label={f < T.brk ? "YOU" : "BERKSHIRE"} />
          <Clock f={f} a={T.you + 10} out={loopOut} fill={rGlide(f, M.ring.a, M.ring.b)} />
          <GovBox f={f} a={T.you + 6} out={loopOut} pulse={pulseGov} />
          {/* the side labels: what you pay (left, in the loop) and what you get back (right) */}
          <Caps x={336} y={1478} text="YOU PAY" f={f} a={T.p9894 - 8} size={20} w={240} out={loopOut} />
          <Big x={336} y={1508} text="$9,894" f={f} a={T.p9894 - 4} size={66} w={240} out={loopOut} />
          <Caps x={746} y={1478} text="YOU GET" f={f} a={T.pays - 4} size={20} w={240} out={loopOut} />
          <Big x={746} y={1508} text="$10,000" f={f} a={T.p10k - 4} size={66} w={240} color={ACC} out={loopOut} />
          {/* the money that travels (tracked by the camera) */}
          {f >= T.pay - 4 && f < M.pay.b + 4 && <Packet p={f < M.pay.a ? PL(0.07) : payAt(f)} v={pv(payAt, f)} op={rGlide(f, T.pay - 4, T.pay + 6) * (1 - rGlide(f, M.pay.b - 4, M.pay.b + 2))} />}
          {f >= M.back.a - 4 && f < M.back.b + 6 && <Packet p={f < M.back.a ? PR(0) : backAt(f)} v={pv(backAt, f)} op={rGlide(f, M.back.a - 4, M.back.a + 6) * (1 - rGlide(f, M.back.b - 4, M.back.b + 4))} />}
          {/* ── 3. hundreds of billions: the big stack comes up onto the screen, then sinks away for the rate card ── */}
          {stackIn > 1e-3 && stackOut < 1 && (
            <div style={{ position: "absolute", left: 0, top: 0, opacity: clamp01(1 - 1.8 * stackOut), transform: `translate3d(0px, ${(900 * (1 - stackIn) + 500 * stackOut).toFixed(2)}px, 0px)` }}>
              <PileAt x={STACK.x} y={STACK.y} cols={BIG} f={f} id="bigpile" />
            </div>
          )}
          {/* ── 4. the rate card in its place, the money at its side ── */}
          <RateCard f={f} a={M.swap.a + 4} out={cardOut} />
          {f >= M.side.a && (
            <div style={{ opacity: sideOut }}>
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
          {/* ── 5. the railway out of the card's foot, the train, the after-tax board ── */}
          <Rail len={RAIL_LEN * rGlide(f, M.track.a, M.train.a + 40)} />
          {f >= M.track.b - 6 && <div style={{ opacity: rGlide(f, M.track.b - 6, M.track.b + 4) }}><Train s={trainS(f)} f={f} /></div>}
          {f >= M.info.a - 2 && <Board f={f} />}
        </div>
      </div>
    </PlaceRoot>
  );
};
