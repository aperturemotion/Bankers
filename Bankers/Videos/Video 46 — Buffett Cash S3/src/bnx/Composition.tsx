// @ts-nocheck
// V46 S3 "Buffett Cash" — the Style 3 rebuild, revised 2026-12-21 night as ONE FLOWING FILM (Timur: "It needs to really look more like
// one whole video is smoothly flowing instead of just the same animation happening again and again"; the 100bps flow reference).
// Video 35's composition with the hand-overs replaced by bc_flow's moves (slide / pullpan / push / pullBlur / pushBlur / pull — see MV,
// never the same move twice in a row, no vertical crane, no LightBreak or lens-flare flashes), the light-blue THREAD carried across
// hand-overs (FlowThread), flat cards for the calendar, the 10-Q, the name card and the rate card. Hero cards, the question as tracking
// text and the BANKER$ close are kept. The voice, its word timings and the figures are V46's (FACTCHECK.md).
import React from "react";
import { AbsoluteFill, Audio, Sequence, useCurrentFrame } from "remotion";
import { aud } from "./aud";
import { clamp01, drift2, rIn, rInOut, rLin, rOut } from "./anim";
import { theme } from "./theme";
import { PlaceLight } from "./world";
import { FlowShot, INKB, PIV, StageSvg, THREAD, ThreadDot, ThreadPath, camApply, cut as cutPts, flowWindow, flowLights, mapPt, placePose, poseXf, sCurve, SLIDE } from "./bc_flow";
import { Plx } from "./backdrops";
import { BANNER_END, HEROES, LAST_WORD_END, SCENES, SENTENCES, TICKER, TOTAL_FRAMES, VO_LEAD, heroAt } from "./captions";
import { BcHook, hookCamWindows, hookSfx } from "./bc_hook";
import { BcCalendar, CAL_DIVE, calendarCamWindows, calendarSfx } from "./bc_calendar";
import { BcFiling, WEB, WebHandover, filingCamWindows, filingSfx, voidLight } from "./bc_filing";
import { BcSplit, splitCamWindows, splitSfx } from "./bc_split";
import { BcAbel, abelCamWindows, abelSfx } from "./bc_abel";
import { BcBill, billCamWindows, billSfx } from "./bc_bill";
import { BcStacks, stacksCamWindows, stacksSfx } from "./bc_stacks";
import { BcRate, rateCamWindows, rateSfx } from "./bc_rate";
import { BcRail, railCamWindows, railSfx } from "./bc_rail";
import { BcBalance, balanceCamWindows, balanceSfx } from "./bc_balance";
import { BrandClose, Watermark } from "./close";
import { TrackText } from "./track";
import { Q, QUESTION, Q_WORDS } from "./question";
import { ONSET_OF, SfxLayer, cueAt, hold, within } from "./SfxLayer";
import { Probe } from "./Probe";
import { HeroSentence, WordCaption } from "./text";

export const WIDTH = 1080;
export const HEIGHT = 1920;

const HAS_VO = true;
const HAS_MUSIC = true;
const HAS_SFX = true;
// the bed: V46's own (Video 38's 711.mp3) at V46's one volume, from where its drop lands on "The US government pays"
const BED_FILE = "711.mp3";
const BED_START = 3382;
const MUSIC_VOL = 0.18;
const HERO_ACCENT = [
  { scene: "nobody", word: "understands.", tone: "white" },
  { scene: "honest", word: "honest", tone: "white" },
  { scene: "close", word: "honest.", tone: "white" }
];
const isPunch = (h) => h.scene === "nobody";
const accentOf = (h) => {
  const a = HERO_ACCENT.find((x) => x.scene === h.scene && h.words.some((w2) => w2.word === x.word));
  return a ? { i: h.words.findIndex((w2) => w2.word === a.word), tone: a.tone } : undefined;
};
const sen = (scene, n) => SENTENCES.filter((s) => s.scene === scene)[n];
const LEAD = 0;
const cut = (scene, n) => sen(scene, n).at - LEAD;
const heroPaint = (scene, n = 0) => HEROES.filter((h) => h.scene === scene)[n].paint;
const heroEnd = (scene, n = 0) => HEROES.filter((h) => h.scene === scene)[n].end;
const P = {
  hook: { at: 0, end: cut("hook", 1) },
  hook2: { at: cut("hook", 1), end: cut("calendar", 0) },
  calendar: { at: cut("calendar", 0), end: cut("filing", 0) },
  filing: { at: cut("filing", 0), end: cut("split", 0) },
  split: { at: cut("split", 0), end: cut("abel", 0) },
  abel: { at: cut("abel", 0), end: heroPaint("nobody") },
  tbill: { at: cut("tbill", 0), end: cut("counter", 0) },
  counter: { at: cut("counter", 0), end: cut("counter2", 0) },
  counter2: { at: cut("counter2", 0), end: cut("stacks", 0) },
  stacks: { at: cut("stacks", 0), end: cut("rate", 0) },
  rate: { at: cut("rate", 0), end: cut("day", 0) },
  day: { at: cut("day", 0), end: cut("bnsf", 0) },
  bnsf: { at: cut("bnsf", 0), end: heroPaint("honest") },
  powder: { at: cut("powder", 0), end: cut("critics", 0) },
  critics: { at: cut("critics", 0), end: heroPaint("close") },
  close: { at: cut("close", 1), end: LAST_WORD_END.close + 4 },
  brand: { at: LAST_WORD_END.close + 4, end: TOTAL_FRAMES }
};
// the constructions that run over more than one place (own hand-overs): ONE Turn and ONE camera across the span
const SPAN = {
  hook: { at: P.hook.at, end: P.hook2.end },
  bill: { at: P.tbill.at, end: P.counter2.end },
  rate: { at: P.rate.at, end: P.day.end },
  balance: { at: P.powder.at, end: P.critics.end }
};
const CAPTION_WORDS = TICKER.filter((t) => t.at >= BANNER_END - 2).filter((t) => t.at < Q.at - 3);
const CAPTION_ACCENT = [
  { scene: "calendar", word: "died" },
  { scene: "filing", word: "filing" },
  { scene: "split", word: "Treasury" },
  { scene: "abel", word: "decides" },
  { scene: "tbill", word: "loan" },
  { scene: "counter2", word: "later," },
  { scene: "stacks", word: "hundreds" },
  { scene: "rate", word: "earns" },
  { scene: "bnsf", word: "railroad," },
  { scene: "powder", word: "dry" },
  { scene: "critics", word: "owning" }
];
const CAPTION_ACCENT_AT = new Set(CAPTION_ACCENT.flatMap(({ scene, word, occ = 1 }) => {
  const sc = SCENES.find((s) => s.id === scene);
  const hits = CAPTION_WORDS.flatMap((t) => t.parts ?? []).filter((p) => p.at >= sc.startFrame && p.at < sc.endFrame && p.word === word);
  if (hits.length < occ) throw new Error(`CAPTION_ACCENT: "${word}" (#${occ}) is not in the ${scene} captions`);
  return [hits[occ - 1].at];
}));
// ★ ONE FLOWING FILM (Timur, 2026-12-21 night) in THE CLEAN 3-D STORY's hand-overs (late night, the private-equity reference):
// blur-out + fade-in (the reference's bars → process row), a sideways slide / travel, a slide-in from the side, a pull-pan beside —
// chosen for the two scenes they join, never the same move twice in a row, no vertical crane, no white flash. The filing is the one
// exception, as Timur asked: the calendar dives into its own white paper (the white void), and the book hands over through the WEB.
// A hand-over object is SHARED by the outgoing place's exit and the incoming place's enter (bc_flow.flowPose). dir +1: next lies right.
const MV = {
  hookCal: { k: "blur", at: P.hook2.end - 16, dur: 26 },                    // 1 the rack blurs out, the calendar card sharpens in where it stands
  calFil: { k: "whiteout", fx: 540, fy: 800, at: CAL_DIVE, dur: 22 },          // 2 a dive into the card's white paper: the paper becomes the white void, the book rises on it
  filSplit: { k: "web", at: WEB.at, dur: WEB.dur },                         // 3 THE WEB: lines spread node to node from the page, white → navy, ten nodes land on the bays
  splitAbel: { k: "pullpan", dir: 1, at: P.abel.at - 14, dur: 36 },         // 4 pull back and pan right: the name card beside the rack
  abelHero: { k: "pullBlur", at: P.abel.end - 12, dur: 50 },                // 5 a slow pull-back blur under the hero card
  heroBill: { k: "slide", dir: 1, at: heroEnd("nobody") - 21, dur: 30 },    // 6 the hero line slides out left, the process row slides in from the right
  billStacks: { k: "blur", at: P.counter2.end - 14, dur: 28 },              // 7 the row blurs out, the racks fade in sharp (the reference's own move)
  stacksRate: { k: "slide", dir: -1, at: P.rate.at - 14, dur: 30 },         // 8 the stacks slide out right, the register slides in from the left
  rateRail: { k: "pullpan", dir: 1, at: P.day.end - 15, dur: 36 },          // 9 pull back and pan right to BNSF
  railHero: { k: "pushBlur", at: P.bnsf.end - 10, dur: 44 },                // 10 a slow push-blur under the hero card
  heroBal: { k: "slide", dir: -1, at: heroEnd("honest") - 19, dur: 30 },    // 11 the hero line slides out right, the balance in from the left
  balClose: { k: "pull", at: P.critics.end - 15, dur: 40 }                  // 12 the balance pulls away as the close's white stage rises
};
const VOID_UP = MV.calFil.at + 4;
const HO = (() => {
  const own = { k: "own" };
  return {
    hook: { enter: own, exit: own },
    hook2: { enter: own, exit: MV.hookCal },
    calendar: { enter: MV.hookCal, exit: MV.calFil },
    filing: { enter: MV.calFil, exit: MV.filSplit },
    split: { enter: MV.filSplit, exit: MV.splitAbel },
    abel: { enter: MV.splitAbel, exit: MV.abelHero },
    tbill: { enter: MV.heroBill, exit: own },
    counter: { enter: own, exit: own },
    counter2: { enter: own, exit: MV.billStacks },
    stacks: { enter: MV.billStacks, exit: MV.stacksRate },
    rate: { enter: MV.stacksRate, exit: own },
    day: { enter: own, exit: MV.rateRail },
    bnsf: { enter: MV.rateRail, exit: MV.railHero },
    powder: { enter: MV.heroBal, exit: own },
    critics: { enter: own, exit: MV.balClose },
    close: { enter: { k: "approach", at: P.close.at + 2, dur: 36 }, exit: own }
  };
})();
const PLACE_IDS = ["hook", "hook2", "calendar", "filing", "split", "abel", "tbill", "counter", "counter2", "stacks", "rate", "day", "bnsf", "powder", "critics", "close"];
const PLACES = [
  ...PLACE_IDS.map((id) => ({ id, ...P[id], ...HO[id] })),
  { id: "brand", ...P.brand, enter: { k: "own" }, exit: { k: "own" } }
];
const DROP = 110;
const LIGHT_WINDOWS = [
  // the house close (the filing's white void is voidLight, below; the split is on navy now)
  { a: P.close.at - 40, b: P.brand.at + 10, inF: 20, outF: 26 }
];
const SCN = [
  { id: "hook", span: SPAN.hook, exit: "hook2", cams: hookCamWindows(), ev: hookSfx() },
  { id: "calendar", span: P.calendar, exit: "calendar", cams: calendarCamWindows(), ev: calendarSfx() },
  { id: "filing", span: P.filing, exit: "filing", cams: filingCamWindows(), ev: filingSfx() },
  { id: "split", span: P.split, exit: "split", cams: splitCamWindows(), ev: splitSfx() },
  { id: "abel", span: P.abel, exit: "abel", cams: abelCamWindows(), ev: abelSfx() },
  { id: "tbill", span: SPAN.bill, exit: "counter2", cams: billCamWindows(), ev: billSfx() },
  { id: "stacks", span: P.stacks, exit: "stacks", cams: stacksCamWindows(), ev: stacksSfx() },
  { id: "rate", span: SPAN.rate, exit: "day", cams: rateCamWindows(), ev: rateSfx() },
  { id: "bnsf", span: P.bnsf, exit: "bnsf", cams: railCamWindows(), ev: railSfx() },
  { id: "powder", span: SPAN.balance, exit: "critics", cams: balanceCamWindows(), ev: balanceSfx() }
];
const span = (s, visFrom, visTo, vol = 1) => within({ at: visFrom - 30, end: visTo + 12 })(s, visFrom, visTo, vol);
const EASE = {
  io: { v10: 0.033, peak: 0.391, p90: 0.689 },
  rise: { v10: 0.043, peak: 0.293, p90: 0.645 },
  out: { v10: 0, peak: 0, p90: 0.403 },
  in: { v10: 0.433, peak: 1, p90: 0.979 }
};
const FILE_PEAK = {
  airwoosh: 21, whooshsoft: 8, whooshlong: 12,
  ee_whoosh_fast_small_whoosh_01: 14, ee_whoosh_medium_whoosh_01: 25, ee_whoosh_large_whoosh_01: 33, ee_whoosh_low_fast_whoosh: 12
};
const EE = {
  travel: "ee_whoosh_large_whoosh_01",
  handover: "ee_whoosh_medium_whoosh_01",
  label: "ee_whoosh_fast_small_whoosh_01",
  flash: "ee_whoosh_low_fast_whoosh",
  verdict: "ee_impact_dramatic_bass_hit",
  tear: "ee_paper_paper_tear_01"
};
const startOf = (a, b, k = "io") => Math.round(a + EASE[k].v10 * (b - a));
const whooshOn = (s, a, b, k = "io") => Math.round(a + EASE[k].peak * (b - a) - ((FILE_PEAK[s] ?? ONSET_OF(s)) - ONSET_OF(s)));
const landOf = (a, b, k = "io") => Math.round(a + EASE[k].p90 * (b - a));
const whoosh = (beat, fam, a, b, vol, k = "io") => {
  const on = whooshOn(fam, a, b, k);
  return beat ? within(beat)(fam, on, b, vol) : span(fam, on, b, vol);
};
const TRAVEL_TRIM = 1.41;
const moveCue = (m, vol) => {
  if (m.k === "own" || m.k === "approach") return [];
  const fam = /^slide|^pullpan|^tilt/.test(m.k) ? EE.travel : EE.handover;
  return [whoosh(null, fam, m.at, m.at + m.dur, vol * TRAVEL_TRIM, m.k === "approach" ? "out" : "io")];
};
const camCue = (beat, k, vol = 0.36) => whoosh(beat, "airwoosh", k.a, k.a + k.dur, vol * TRAVEL_TRIM);
const RISER_PEAK = 80;
const riserCue = (m, vol) => {
  if (m.k === "own" || !/^pullpan|^tilt/.test(m.k)) return [];
  const fast = Math.round(m.at + EASE.io.peak * m.dur);
  const skip = Math.max(0, RISER_PEAK - (fast - m.at));
  return [{ s: "riserwhoosh", at: fast - (RISER_PEAK - skip), dur: 84 - skip, skip, fadeIn: 3, fade: 2, vol }];
};
// ★ NO click, double-click, tick or ping anywhere (Timur, 2026-12-08): those jobs are not in this table
const evCues = (beat, evs) => evs.flatMap((e) => {
  const v = e.vol ?? 1;
  switch (e.job) {
    case "move":
      return [camCue(beat, { a: e.a, dur: e.b - e.a }, 0.27 * v)];
    case "obj": {
      const c = whoosh(beat, "whooshsoft", e.a, e.b, 0.55 * v, e.k ?? "io");
      if ((e.k ?? "io") !== "in") return [c];
      const dur = Math.max(3, Math.min(27, Math.round(beat.end) - c.at));
      return [{ ...c, dur, fade: dur < 27 ? Math.max(5, Math.round(dur / 3)) : 0, to: undefined }];
    }
    case "land":
      return [within(beat)("sub", landOf(e.a, e.b, e.k ?? "io"), undefined, 0.8 * v)];
    case "process":
      return hold(beat)("chain", startOf(e.a, e.b, e.k ?? "io"), e.b, 0.42 * v);
    case "mech":
      return e.b - e.a > 30 ? hold(beat)("chain", e.a, e.b, 0.5 * v) : [within(beat)("chainshort", e.a, e.b, 0.75 * v)];
    case "data":
      return hold(beat)("data", startOf(e.a, e.b, e.k ?? "io"), e.b, 0.6 * v);
    case "label":
      return [whoosh(beat, EE.label, e.a, e.b, 0.5 * v, e.k ?? "out")];
    case "verdict": {
      const f0 = landOf(e.a, e.b, e.k ?? "io");
      return [within({ at: f0 - 10, end: f0 + 60 })(EE.verdict, f0, undefined, 0.62 * v)];
    }
    case "coin":
      return [within(beat)("coin", e.a, undefined, 0.62 * v)];
    case "flick":
      return [within(beat)(EE.tear, e.a, undefined, 0.45 * v)];
    case "thud":
      return [within(beat)("thud", e.a, undefined, 0.75 * v)];
    default:
      return [];
  }
});
const CUES_RAW = [
  cueAt("whooshlong", 0, 40, 0.35),
  ...SCN.flatMap((x) => {
    const pl = x.span, ho = HO[x.exit];
    return [
      ...evCues({ at: pl.at - 20, end: pl.end }, x.ev),
      ...x.cams.map((k) => camCue(pl, { a: k.a, dur: k.b - k.a }, 0.27)),
      ...moveCue(ho.exit, 0.4),
      ...riserCue(ho.exit, 0.31)
    ];
  }),
  ...moveCue(HO.tbill.enter, 0.36),
  ...moveCue(HO.powder.enter, 0.36),
  ...QUESTION.map((ln) => {
    const at = Q_WORDS[ln.idx[0]].at;
    return whoosh(P.close, "whooshsoft", at - 8, at + 20, ln.accent ? 0.5 : 0.35);
  }),
  span("whooshlong", P.close.end - 12, P.brand.at + 18, 0.5)
];
const FLAM = 3;
const CUES = CUES_RAW.filter((c, i) => c.s !== "airwoosh"
  ? c.grp !== undefined || !CUES_RAW.some((d, j) => j !== i && d.s === c.s && d.grp === undefined && Math.abs(d.at - c.at) <= FLAM && ((d.vol ?? 1) > (c.vol ?? 1) || ((d.vol ?? 1) === (c.vol ?? 1) && j < i)))
  : !CUES_RAW.some((d, j) => j !== i && d.s === "airwoosh" && Math.abs(d.at - c.at) <= 10 && ((d.vol ?? 1) > (c.vol ?? 1) || ((d.vol ?? 1) === (c.vol ?? 1) && j < i))));


// the hero lines leave as half of ONE sideways travel: the line slides out one way while the next place slides in from the other
const HeroSlide = ({ scene, children }) => {
  const f = useCurrentFrame();
  const m = scene === "nobody" ? MV.heroBill : scene === "honest" ? MV.heroBal : null;
  if (!m) return children;
  const q = rInOut(f, m.at, m.at + m.dur);
  return <div style={{ position: "absolute", inset: 0, transform: `translate3d(${(-m.dir * SLIDE * q).toFixed(2)}px, 0px, 0px)` }}>{children}</div>;
};
export const BuffettCash = ({ solo, probe, dumpCues }) => {
  const f = useCurrentFrame();
  if (dumpCues && f === 0) console.log("CUES" + JSON.stringify(CUES));
  if (dumpCues && f === 0) console.log("MOVES" + JSON.stringify({
    places: PLACES,
    cams: SCN.flatMap((x) => x.cams.map((k) => ({ id: x.id, ...k }))),
    lights: []
  }));
  // solo "picture" mounts no audio at all (the GPU picture-only path); solo "audio" draws no picture
  const play = (k) => solo !== "picture" && (!solo || solo === "audio" || solo === k);
  const drawPicture = solo !== "audio";
  const sc = SCENES.find((s) => f >= s.startFrame && f < s.endFrame) ?? SCENES[SCENES.length - 1];
  const fieldLight = LIGHT_WINDOWS.reduce((acc, lw) => {
    const up = lw.inF ? rInOut(f, lw.a, lw.a + lw.inF) : f >= lw.a ? 1 : 0;
    const down = lw.outF ? rInOut(f, lw.b - lw.outF, lw.b) : f >= lw.b ? 1 : 0;
    return Math.max(acc, clamp01(up - down));
  }, voidLight(f, VOID_UP));
  const voidL = voidLight(f, VOID_UP);
  const lights = flowLights(f, PLACES);
  // the captions turn dark as the dive's white paper covers the frame (before the void itself is up), and back as the web turns navy
  const diveCap = rInOut(f, CAL_DIVE + 1, CAL_DIVE + 4) * (1 - rInOut(f, WEB.at + 32, WEB.at + 34));
  const capLight = Math.max(fieldLight >= 0.5 && !(f > WEB.at && f < P.close.at - 60) ? 1 : 0, diveCap);
  const p = rInOut(f, sc.startFrame, sc.endFrame);
  const zig = sc.index % 2 === 0 ? 1 + 0.035 * p : 1.035 - 0.035 * p;
  const z = zig + 0.015 * rLin(f, 0, TOTAL_FRAMES);
  const dx = drift2(f, 231, 97, 6);
  const dy = drift2(f, 173, 79, 4);
  const hero = heroAt(f);
  const F_IN = 20, F_OUT = 18;
  // the stage clears as the next place slides in under the leaving hero line (not after it)
  const HERO_OUT = { nobody: MV.heroBill.at + 2, honest: MV.heroBal.at + 2 };
  const raw = HEROES.map((h) => ({ a: h.paint, b: HERO_OUT[h.scene] ?? h.end })).sort((x, y) => x.a - y.a);
  const FOCUS_WINDOWS = [];
  for (const fw of raw) {
    const last = FOCUS_WINDOWS[FOCUS_WINDOWS.length - 1];
    if (last && fw.a - last.b < F_IN + F_OUT) last.b = Math.max(last.b, fw.b);
    else FOCUS_WINDOWS.push({ ...fw });
  }
  const focusOff = clamp01(FOCUS_WINDOWS.reduce((acc, fw) => acc + rInOut(f, fw.a, fw.a + F_IN) * (1 - rInOut(f, fw.b, fw.b + F_OUT)), 0));
  const stageFilter = focusOff > 0.02 ? `blur(${(14 * focusOff).toFixed(2)}px) brightness(${(1 - 0.22 * focusOff).toFixed(3)})` : undefined;
  const on = (bw) => f >= bw.at - 2 && f < bw.end + 2;
  const shot = (id, el) => {
    const bw = P[id], ho = HO[id];
    const wnd = flowWindow(bw.at, bw.end, ho.exit, ho.enter);
    if (f < wnd.from || f >= wnd.to) return null;
    return <FlowShot key={id} id={id} exit={ho.exit} enter={ho.enter}>{el}</FlowShot>;
  };
  const pl = (id) => ({ ...P[id], stage: fieldLight });
  return (
    <AbsoluteFill id="bnx-root" style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      {HAS_VO && play("vo") && <Sequence from={VO_LEAD}><Audio src={aud("vo_trimmed.mp3")} volume={1} /></Sequence>}
      {HAS_SFX && play("sfx") && <SfxLayer cues={CUES} total={TOTAL_FRAMES} />}
      {HAS_MUSIC && play("music") && <Audio src={aud(BED_FILE)} startFrom={BED_START} volume={MUSIC_VOL} />}
      {drawPicture && (
        <>
          <div data-probe="bg" style={{ position: "absolute", inset: 0 }}>
            <div style={{ position: "absolute", inset: 0, background: theme.bg }} />
            {lights.map((l) => <PlaceLight key={`d${l.i}`} layer="dark" {...l} white={fieldLight} />)}
            {fieldLight > 1e-3 && <div style={{ position: "absolute", inset: 0, background: theme.bgLight, opacity: fieldLight }} />}
            {lights.map((l) => <PlaceLight key={`w${l.i}`} layer="white" {...l} white={fieldLight} />)}
            {/* the filing's PURE WHITE VOID (no tint, no pools: an abyss of white) */}
            {voidL > 1e-3 && <div style={{ position: "absolute", inset: 0, opacity: voidL, background: "radial-gradient(ellipse 80% 60% at 50% 48%, #FFFFFF 0%, #FFFFFF 62%, #F3F5F8 100%)" }} />}
          </div>
          <Plx z={z} dx={dx} dy={dy} depth={1}>
            <div style={{ position: "absolute", inset: 0, filter: stageFilter }}>
              <div style={{ position: "absolute", inset: 0, transform: `translateY(${DROP}px)` }}>
                {shot("hook", <BcHook {...pl("hook")} span={SPAN.hook} />)}
                {shot("hook2", <BcHook {...pl("hook2")} span={SPAN.hook} />)}
                {shot("calendar", <BcCalendar {...pl("calendar")} span={P.calendar} />)}
                {shot("filing", <BcFiling {...pl("filing")} span={P.filing} />)}
                {shot("split", <BcSplit {...pl("split")} span={P.split} />)}
                {shot("abel", <BcAbel {...pl("abel")} span={P.abel} />)}
                {shot("tbill", <BcBill {...pl("tbill")} span={SPAN.bill} />)}
                {shot("counter", <BcBill {...pl("counter")} span={SPAN.bill} />)}
                {shot("counter2", <BcBill {...pl("counter2")} span={SPAN.bill} />)}
                {shot("stacks", <BcStacks {...pl("stacks")} span={P.stacks} />)}
                {shot("rate", <BcRate {...pl("rate")} span={SPAN.rate} exitAt={MV.rateRail.at} />)}
                {shot("day", <BcRate {...pl("day")} span={SPAN.rate} exitAt={MV.rateRail.at} />)}
                {shot("bnsf", <BcRail {...pl("bnsf")} span={P.bnsf} />)}
                {shot("powder", <BcBalance {...pl("powder")} span={SPAN.balance} />)}
                {shot("critics", <BcBalance {...pl("critics")} span={SPAN.balance} />)}
                <WebHandover voidOn={voidL} />
              </div>
              {on(P.brand) && <BrandClose at={P.brand.at + 22} y={960} />}
            </div>
          </Plx>
          {!hero && <WordCaption words={CAPTION_WORDS} onLight={capLight} accentAt={CAPTION_ACCENT_AT} />}
          {HEROES.map((h, i) => (
            <HeroSlide key={i} scene={h.scene}><HeroSentence key={i} words={h.words} end={h.scene === "close" ? Math.min(h.end, Q.at - 2) : h.end} paint={h.paint} y={880}
              size={isPunch(h) ? 74 : h.words.length > 7 ? 54 : 64} onLight={capLight} display={isPunch(h)} emph={[]} accent={accentOf(h)} /></HeroSlide>
          ))}
          {f >= Q.at - 6 && f < P.brand.at + 40 && (
            <div data-probe-group="hero" style={{ position: "absolute", inset: 0 }}>
              <TrackText words={Q_WORDS} lines={QUESTION} y={900}
                dolly={240 * rInOut(f, Q.at, P.brand.at) + 220 * rIn(f, P.brand.at - 4, P.brand.at + 28)}
                hold={rInOut(f, Q.at, P.brand.at + 4)} end={P.brand.at + 40}
                lift={1800 * rInOut(f, P.brand.at - 6, P.brand.at + 40)} ink={fieldLight} />
            </div>
          )}
          <Watermark lit={fieldLight} outAt={P.brand.at} />
          {probe === true && <Probe />}
        </>
      )}
    </AbsoluteFill>
  );
};
