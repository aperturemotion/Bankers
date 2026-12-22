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
import { clamp01, drift2, rGlide, rIn, rInOut, rLin, rOut } from "./anim";
import { theme } from "./theme";
import { PlaceLight } from "./world";
import { FlowShot, INKB, PIV, StageSvg, THREAD, ThreadDot, ThreadPath, camApply, cut as cutPts, flowWindow, flowLights, mapPt, placePose, poseXf, sCurve, SLIDE } from "./bc_flow";
import { Plx } from "./backdrops";
import { BANNER_END, HEROES as HEROES0, LAST_WORD_END, SCENES, SENTENCES, TICKER, TOTAL_FRAMES, VO_LEAD, WORDS } from "./captions";
import { bubblePulse, FilmGround, coverAt, groundAt } from "./bc_ground";
import { BcHook, hookCamWindows, hookSfx } from "./bc_hook";
import { BcCalendar, STONE_HOLD, CAL, DEC1, calendarCamWindows, calendarSfx } from "./bc_calendar";
import { BcFiling, PAGE, filingCamWindows, filingSfx } from "./bc_filing";
import { BcSplit, splitCamWindows, splitSfx } from "./bc_split";
import { BcAbel, abelCamWindows, abelSfx } from "./bc_abel";
import { BcBill, billCamWindows, billSfx } from "./bc_bill";
import { BcStory, storyCamWindows, storySfx, storyM, storyT, STORY_ORIGIN } from "./bc_story";
import { BcStacks, stacksCamWindows, stacksSfx } from "./bc_stacks";
import { BcRate, RATE_LINE, rateCam, rateCamWindows, rateDot, rateSfx } from "./bc_rate";
import { BcRail, railCamWindows, railSfx } from "./bc_rail";
import { BcBalance, balanceCamWindows, balanceSfx } from "./bc_balance";
import { BrandCloseBlue, Watermark } from "./close";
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
// ★ Timur, 2026-12-22 (sixth note): every scene that is only on-screen text has at least one word in the serif italic
const HERO_ACCENT = [
  { scene: "nobody", word: "nobody", tone: "white" },
  { scene: "tbill", word: "loan", tone: "white" },
  { scene: "honest", word: "honest", tone: "white" },
  { scene: "close", word: "honest.", tone: "white" }
];
// ★ Timur, 2nd Dec 22 note: "Here's what almost nobody understands" back to the plain look: blue ground, the caption font, one colour
const isPunch = (h) => false;
const accentOf = (h) => {
  const a = HERO_ACCENT.find((x) => x.scene === h.scene && h.words.some((w2) => w2.word === x.word));
  return a ? { i: h.words.findIndex((w2) => w2.word === a.word), tone: a.tone } : undefined;
};
const sen = (scene, n) => SENTENCES.filter((s) => s.scene === scene)[n];
// ★ third note: "for the scene … talking about it's a short loan for the US government, instead of using a scene, just copy the same style of
// animation for here's what almost nobody understands … zoom out from that … the text … in the same exact style … in the centre": the
// definition is a HERO LINE now. "Here's what almost nobody understands" recedes (the camera pulls back: it shrinks and blurs away), the
// T-bill line arrives in its place like words floating in depth, holds, then recedes the same way over the blurred ground, and the film
// goes straight to the loop.
const TB = SENTENCES.filter((x) => x.scene === "tbill")[0];
const HEROES = [
  ...HEROES0.map((h) => (h.scene === "nobody" ? { ...h, end: TB.at + 17 } : h)),
  { scene: "tbill", start: TB.at, paint: TB.at - 3, end: TB.end + 8, words: WORDS.filter((w) => w.at >= TB.at && w.at <= TB.end) }
].sort((a, b) => a.paint - b.paint);
for (const h of HEROES) if (!accentOf(h)) throw new Error(`HERO_ACCENT: the text-only line of "${h.scene}" has no serif italic word`);
const heroAt = (f) => HEROES.find((h) => f >= h.paint && f < h.end);
const HZ = {
  nobody: { back: { a: TB.at - 9, b: TB.at + 15 } },
  tbill: { come: { a: TB.at - 4, b: TB.at + 46 }, back: { a: TB.end - 12, b: TB.end + 8 } }
};
// a hero line in depth: it arrives a little close and tilted (settling back as the camera pulls away), and leaves by receding — shrinking
// toward the centre, blurring, fading — never sliding
const HeroDepth = ({ scene, children }) => {
  const f = useCurrentFrame();
  const z = HZ[scene];
  if (!z) return children;
  const come = z.come ? rGlide(f, z.come.a, z.come.b) : 1;
  const back = rGlide(f, z.back.a, z.back.b);
  if (back >= 0.999) return null;
  const sc = (1 + 0.16 * (1 - come)) * (1 - 0.44 * back);
  const tilt = 9 * (1 - come);
  const blur = 18 * back;
  return (
    <div style={{ position: "absolute", inset: 0, perspective: "1400px", perspectiveOrigin: "50% 46%" }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 880px", transform: `rotateX(${tilt.toFixed(3)}deg) scale(${sc.toFixed(5)})`,
        filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined, opacity: 1 - rInOut(f, z.back.a + 4, z.back.b) }}>{children}</div>
    </div>
  );
};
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
  balance: { at: P.powder.at, end: P.critics.end },
  story: { at: P.tbill.at, end: P.bnsf.end }   // ★ 2nd Dec 22 note: the T-bill flow → the stack → the rate card → the railway, ONE place, ONE camera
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
// ★ ONE FLOWING FILM (Timur, 2026-12-21 night): every hand-over is chosen for the two scenes it joins, never the same move twice in a
// row, no vertical crane chain (no vertical move at all now), no white flash. A hand-over object is SHARED by the outgoing place's exit
// and the incoming place's enter, so both travel as one camera move (bc_flow.flowPose). dir +1: the next place lies to the right.
// ★ Timur, 2026-12-22: "move the video with the actual camera … when animating out, the camera can move down slowly, and then the
// animation can be quite abrupt and change … a speed up in the beginning, and then very slow, subtle falling down like feathers."
// Every hand-over is now a FALL: the camera drifts slowly down through the scene's last second, the change is a hard cut on the next
// sentence, and the camera lands on the new place at full speed then slowly (bc_flow "fall"). The landings vary: down onto the place
// (dyIn), in onto it (zoomIn), or both. (balClose keeps the house close.)
const fall = (cut, o = {}) => ({ k: "fall", cut, drift: 70, land: 46, dyIn: 240, zoomIn: 0, ...o, at: cut - (o.dur0 ?? 34), dur: (o.dur0 ?? 34) + (o.land ?? 46) });
const MV = {
  hookCal: { k: "glide", at: P.calendar.at - 16, dur: 32, dy: 1500 },   // ★ 3rd note: ONE smooth camera glide down from the pile onto the calendar       // ★ the calendar is simply THERE, still (Timur, 2nd Dec 22 note)     // 1 the pile drifts up, cut: in onto the calendar
  calFil: { k: "calm", at: STONE_HOLD, dur: 34, dy: 90 },   // ★ 5th note: the headstone holds until 316, then ONE slow, smooth dissolve into the filing
  filSplit: fall(P.split.at, { dyIn: 220, zoomIn: 0.06, dur0: 20, drift: 50 }),                // 3 down onto the nine-in-ten
  splitAbel: fall(P.abel.at, { dyIn: 90, zoomIn: 0.12, fadeOut: 10 }),                 // 4 in onto Greg Abel's portrait
  abelHero: fall(P.abel.end, { land: 0 }),                                // 5 the drift, then the black hero line
  heroBill: fall(P.tbill.at, { dyIn: 0, land: 0 }),                              // 6 the hero line drifts up, cut: down onto the bill
  billStacks: fall(P.stacks.at, { dyIn: 120, zoomIn: 0.12 }),             // 7 in onto the climbing stacks
  stacksRate: fall(P.rate.at, { dyIn: 260 }),                             // 8 down onto the rate card
  rateRail: fall(P.bnsf.at, { dyIn: 200, zoomIn: 0.05 }),                 // 9 down onto BNSF
  railHero: fall(P.bnsf.end, { land: 0 }),                                // 10 the drift under the hero card
  heroBal: fall(P.powder.at, { dyIn: 240 }),                              // 11 down onto the balance
  balClose: { k: "pull", at: P.critics.end - 15, dur: 40 }                // 12 the balance pulls away as the close's white stage rises
};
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
    counter2: { enter: own, exit: own },
    stacks: { enter: own, exit: own },
    rate: { enter: own, exit: own },
    day: { enter: own, exit: own },
    bnsf: { enter: own, exit: MV.railHero },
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
// ★ the grounds (bc_ground): one steady ground per section, every change a bubble out of a point of the picture (screen px)
const BUB = 24;
// ★ 4th note (Timur, 2026-12-22: "scratch that circle animation … forget about that circle changing colors. Although keep that animation for
// the scene at 1026 frames up until 1054 frames … the same for 1,354 frames up until 1,380"): every other change is a soft cross-dissolve
// (fade: true); the two kept bubbles carry a sound and a soft, blurred, glowing edge (bc_ground)
const FADE = 20;
const GROUND_LIST = [
  { at: -9999, g: "blue" },
  { at: STONE_HOLD, dur: 32, g: "white", fade: true },                         // into the filing
  { at: P.abel.at - 14, dur: FADE, g: "blue", fade: true },                            // Greg Abel's portrait
  { at: storyT.you - 12, dur: FADE, g: "white", fade: true },                          // the loop on white
  { at: storyM.out.a + 2, dur: BUB, g: "royal", ...STORY_ORIGIN.stack },               // ★ KEPT BUBBLE 1: hundreds of billions, royal blue
  { at: storyM.info.a - 20, dur: BUB, g: "white", ...STORY_ORIGIN.train },              // ★ KEPT BUBBLE 2: out of the train's nose, the board on white
  { at: heroPaint("honest") - 6, dur: FADE, g: "blue", fade: true },                   // the honest line, the balance: the house blue
  { at: P.close.at - 40, dur: FADE, g: "white", fade: true }                           // the close stays white to the end (no blue brand bubble)
];
export const KEPT_BUBBLES = GROUND_LIST.filter((g) => g.x !== undefined && !g.fade).map((g) => ({ at: g.at, dur: g.dur }));
const SCN = [
  { id: "hook", span: SPAN.hook, exit: "hook2", cams: hookCamWindows(), ev: hookSfx() },
  { id: "calendar", span: P.calendar, exit: "calendar", cams: calendarCamWindows(), ev: calendarSfx() },
  { id: "filing", span: P.filing, exit: "filing", cams: filingCamWindows(), ev: filingSfx() },
  { id: "split", span: P.split, exit: "split", cams: splitCamWindows(), ev: splitSfx() },
  { id: "abel", span: P.abel, exit: "abel", cams: abelCamWindows(), ev: abelSfx() },
  { id: "story", span: SPAN.story, exit: "bnsf", cams: storyCamWindows(), ev: storySfx() },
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
  if (m.k === "fall") return [whoosh(null, EE.handover, m.cut - 9, m.cut + 13, vol * TRAVEL_TRIM, "io")];
  if (m.k === "calm") return [whoosh(null, EE.handover, m.at, m.at + m.dur, vol * TRAVEL_TRIM * 0.6, "io")];   // a soft one under a slow move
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
    case "crumble":
      return [within({ at: e.a - 10, end: e.a + 60 })("crumble", e.a, undefined, v)];
    case "cashland":
      return [within({ at: e.a - 4, end: e.a + 16 })(e.s, Math.round(e.a), undefined, v)];
    case "unearth":
      return [within({ at: e.a - 10, end: e.a + 80 })("unearth", e.a, undefined, v)];
    case "bell":
      return [within({ at: e.a - 10, end: e.a + 150 })("belltoll", e.a, undefined, v)];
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
  span("whooshlong", P.close.end - 12, P.brand.at + 18, 0.5),
  // ★ 4th note: "add some sound effect for these 2 circle animations that make it sound like something's actually happening": a short riser
  // into the edge's fastest moment, the large whoosh peaking on it, and a soft low bloom as the new ground closes the frame
  ...KEPT_BUBBLES.flatMap((b) => {
    const fast = b.at + 5;
    return [
      { s: "riserwhoosh", at: fast - 18, dur: 24, skip: 62, fadeIn: 4, fade: 3, vol: 0.32 },
      whoosh(null, EE.travel, b.at - 2, b.at + b.dur, 0.5, "rise"),
      { s: "sub", at: b.at + b.dur - 4, vol: 0.45 }
    ];
  })
];
const FLAM = 3;
const CUES = CUES_RAW.filter((c, i) => c.s !== "airwoosh"
  ? c.grp !== undefined || !CUES_RAW.some((d, j) => j !== i && d.s === c.s && d.grp === undefined && Math.abs(d.at - c.at) <= FLAM && ((d.vol ?? 1) > (c.vol ?? 1) || ((d.vol ?? 1) === (c.vol ?? 1) && j < i)))
  : !CUES_RAW.some((d, j) => j !== i && d.s === "airwoosh" && Math.abs(d.at - c.at) <= 10 && ((d.vol ?? 1) > (c.vol ?? 1) || ((d.vol ?? 1) === (c.vol ?? 1) && j < i))));


// the hero lines leave as half of ONE sideways travel: the line slides out one way while the next place slides in from the other
const HeroSlide = ({ scene, children }) => {
  const f = useCurrentFrame();
  const m = scene === "honest" ? MV.heroBal : null;
  if (!m) return children;
  if (f >= m.cut) return null;
  const q = clamp01((f - m.at) / Math.max(1, m.cut - m.at));
  return <div style={{ position: "absolute", inset: 0, transform: `translate3d(0px, ${(-(m.drift ?? 70) * (0.55 * q + 0.45 * q * q)).toFixed(2)}px, 0px)` }}>{children}</div>;
};
// ── THE THREAD (the carried element): a thin light-blue rule drawn by a travelling dot, carried across hand-overs ──────────────
// Chain 1: under the calendar's first week (the dot stops under the 1) → one sideways slide → the 10-Q's rule under its SEC header
// → pull back and pan left → the baseline the nine-in-ten stacks stand on. Chain 2 (drawn inside bc_rate): the timeline under the rate
// card that the column stands on → pull back and pan right → the ground line under BNSF's after-tax column.
// Everything is in the stage's local coordinates; a place's piece rides its pose (placePose), a connector joins two posed anchors.
const poseOf = (id, f) => placePose(f, id, HO[id].exit, HO[id].enter);
const Y1 = CAL.yT;                         // = PAGE.yT: the calendar's and the 10-Q's thread height
const SPLIT_Y = 1238, SPLIT_X = 110;       // the split's front-row foot line (measured on stills) and where the dot rests
const RAIL_X = 370;                        // under BNSF's after-tax column
const railY = (f) => 1250 + 110 * rInOut(f, 1340, 1392);   // the rail place's camera rides up the column: its foot line sinks
const T1 = {
  cal: { a: P.calendar.at + 2, b: P.calendar.at + 18, out: MV.calFil.at },
  calFil: { a: MV.calFil.at + 8, b: MV.calFil.at + 22 },
  fil: { a: MV.calFil.at + 22, b: MV.calFil.at + 32 },
  filSplit: { a: MV.filSplit.at + 3, b: MV.filSplit.at + 24 },
  split: { a: MV.filSplit.at + 24, b: MV.filSplit.at + 40, fade: MV.filSplit.at + 44 },
  rail: { a: MV.rateRail.at + 8, b: MV.rateRail.at + 26, c: MV.rateRail.at + 38, fade: MV.rateRail.at + 46 }
};
const CardInk = ({ id, rect, pts, pose }) => (
  <g>
    <clipPath id={`ink_${id}`} clipPathUnits="userSpaceOnUse"><rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} rx={rect.r ?? 0} /></clipPath>
    <g clipPath={`url(#ink_${id})`}><ThreadPath pts={pts} color={INKB} glow={0} w={2.6} /></g>
  </g>
);
const FlowThread = ({ stage }) => {
  const f = useCurrentFrame();
  const col = stage > 0.5 ? INKB : THREAD;
  const out = [];
  const seg = (key, pose, pts, op = 1, ink) => out.push(
    <g key={key} transform={poseXf(pose)}>
      <ThreadPath pts={pts} op={op} color={col} />
      {ink && op > 1e-3 && <CardInk id={key} rect={ink} pts={pts} pose={pose} />}
    </g>
  );
  let dot = null, dotOp = 0;
  const calRect = { x: CAL.left, y: CAL.y, w: CAL.w, h: CAL.h, r: 34 };
  const pageRect = { x: PAGE.left, y: PAGE.y, w: PAGE.w, h: PAGE.h, r: 10 };
  // ── chain 1 ──
  if (f >= T1.cal.a - 4 && f < MV.calFil.at + MV.calFil.dur + 2) {
    const pc = poseOf("calendar", f);
    const x = f < T1.cal.out ? -140 + (DEC1.x + 140) * rInOut(f, T1.cal.a, T1.cal.b) : DEC1.x + (1080 - DEC1.x) * rInOut(f, T1.cal.out, T1.calFil.a);
    seg("cal", pc, [{ x: -140, y: Y1 }, { x, y: Y1 }], 1, calRect);
    if (f < T1.calFil.a) { dot = mapPt(pc, x, Y1 + 0); dotOp = rOut(f, T1.cal.a - 4, T1.cal.a + 2); }
  }
  if (f >= T1.calFil.a && f < MV.calFil.at + MV.calFil.dur + 14) {
    const A = mapPt(poseOf("calendar", Math.min(f, MV.calFil.at + MV.calFil.dur)), 1080, Y1), B = mapPt(poseOf("filing", f), 0, Y1);
    const pts = cutPts(sCurve(A, B), rInOut(f, T1.calFil.a, T1.calFil.b));
    out.push(<ThreadPath key="c1" pts={pts} op={1 - rInOut(f, MV.calFil.at + MV.calFil.dur, MV.calFil.at + MV.calFil.dur + 12)} color={col} />);
    if (f < T1.calFil.b) { dot = pts[pts.length - 1]; dotOp = 1; }
  }
  if (f >= T1.fil.a && f < MV.filSplit.at + MV.filSplit.dur + 2) {
    const pf = poseOf("filing", f), rest = PAGE.left + PAGE.w - 24;
    const x = rest * rInOut(f, T1.fil.a, T1.fil.b);
    seg("fil", pf, [{ x: 0, y: Y1 }, { x: Math.max(1, x), y: Y1 }], 1, pageRect);
    if (f < MV.filSplit.at + 6) { dot = mapPt(pf, x, Y1); dotOp = 1 - rInOut(f, MV.filSplit.at - 2, MV.filSplit.at + 6); }
  }
  if (f >= T1.filSplit.a && f < T1.split.fade + 16) {
    const A = mapPt(poseOf("filing", Math.min(f, MV.filSplit.at + MV.filSplit.dur)), 0, Y1), B = mapPt(poseOf("split", f), 1080, SPLIT_Y);
    const pts = cutPts(sCurve(A, B), rInOut(f, T1.filSplit.a, T1.filSplit.b));
    out.push(<ThreadPath key="c2" pts={pts} op={1 - rInOut(f, MV.filSplit.at + MV.filSplit.dur - 6, MV.filSplit.at + MV.filSplit.dur + 6)} color={col} />);
    if (f < T1.filSplit.b) { dot = pts[pts.length - 1]; dotOp = rOut(f, T1.filSplit.a, T1.filSplit.a + 4); }
  }
  if (f >= T1.split.a && f < T1.split.fade + 16) {
    const ps = poseOf("split", f);
    const x = 1080 - (1080 - SPLIT_X) * rInOut(f, T1.split.a, T1.split.b);
    const op = 1 - rInOut(f, T1.split.fade, T1.split.fade + 14);
    seg("split", ps, [{ x: 1080, y: SPLIT_Y }, { x, y: SPLIT_Y }], op);
    dot = mapPt(ps, x, SPLIT_Y); dotOp = op;
  }
  // ── chain 2: the connector out of the rate card's timeline (its own part is drawn in bc_rate) into BNSF ──
  const RR = MV.rateRail;
  if (f >= T1.rail.a && f < T1.rail.fade + 16) {
    const fr = Math.min(f, RR.at + RR.dur);
    const a0 = camApply(rateCam(fr), RATE_LINE.x1, RATE_LINE.y);
    const A = mapPt(poseOf("day", fr), a0.x, a0.y), pb = poseOf("bnsf", f), B = mapPt(pb, 0, railY(f));
    const pts = cutPts(sCurve(A, B), rInOut(f, T1.rail.a, T1.rail.b));
    out.push(<ThreadPath key="c3" pts={pts} op={1 - rInOut(f, RR.at + RR.dur - 4, RR.at + RR.dur + 8)} color={col} />);
    if (f < T1.rail.b) { dot = pts[pts.length - 1]; dotOp = 1; }
    if (f >= T1.rail.b) {
      const x = RAIL_X * rInOut(f, T1.rail.b, T1.rail.c);
      const op = 1 - rInOut(f, T1.rail.fade, T1.rail.fade + 14);
      seg("rail", pb, [{ x: 0, y: railY(f) }, { x: Math.max(1, x), y: railY(f) }], op);
      dot = mapPt(pb, x, railY(f)); dotOp = op;
    }
  }
  if (!out.length && !dot) return null;
  return (
    <StageSvg>
      {out}
      <ThreadDot p={dot} op={dotOp} />
    </StageSvg>
  );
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
  const gs = groundAt(GROUND_LIST, f);
  const fieldLight = gs.light;
  // ★ the film's ONE black ground (Timur, 2026-12-22: "very rarely … some black, with blue text or white text, proving a big point"):
  // "Here's what almost nobody understands." — switched on the cuts, like the white section
  const darkK = 0;   // no black ground (Timur, 2nd Dec 22 note: the 719→722 black-to-blue cut was harsh)
  const capLight = coverAt(gs, 540, 292) >= 0.5 ? 1 : 0;
  const heroLight = coverAt(gs, 540, 880) >= 0.5 ? 1 : 0;
  const p = rInOut(f, sc.startFrame, sc.endFrame);
  // ★ no per-scene zoom in/out any more (Timur: the calendar "starts big … gets smaller … zooms back in"): one imperceptible push
  const z = 1 + 0.015 * rLin(f, 0, TOTAL_FRAMES);
  const dx = drift2(f, 231, 97, 6);
  const dy = drift2(f, 173, 79, 4);
  const hero = heroAt(f);
  const F_IN = 20, F_OUT = 18;
  // the stage clears as the next place slides in under the leaving hero line (not after it)
  const HERO_OUT = { honest: MV.heroBal.at + 2 };
  const raw = HEROES.map((h) => ({ a: h.paint, b: HERO_OUT[h.scene] ?? h.end })).sort((x, y) => x.a - y.a);
  const FOCUS_WINDOWS = [];
  for (const fw of raw) {
    const last = FOCUS_WINDOWS[FOCUS_WINDOWS.length - 1];
    if (last && fw.a - last.b < F_IN + F_OUT) last.b = Math.max(last.b, fw.b);
    else FOCUS_WINDOWS.push({ ...fw });
  }
  const focusOff = clamp01(FOCUS_WINDOWS.reduce((acc, fw) => acc + rInOut(f, fw.a, fw.a + F_IN) * (1 - rInOut(f, fw.b, fw.b + F_OUT)), 0));
  // ★ 4th note: under a kept bubble the stage softens a touch and breathes (blur ≤ 2.5 px, scale −1.5 %) as the new ground sweeps past
  const bp = bubblePulse(GROUND_LIST, f);
  const blurPx = 14 * focusOff + 2.5 * bp;
  const stageFilter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)${focusOff > 0.02 ? ` brightness(${(1 - 0.22 * focusOff).toFixed(3)})` : ""}` : undefined;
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
          <FilmGround list={GROUND_LIST} />
          <Plx z={z} dx={dx} dy={dy} depth={1}>
            <div style={{ position: "absolute", inset: 0, filter: stageFilter, transform: bp > 1e-3 ? `scale(${(1 - 0.015 * bp).toFixed(4)})` : undefined }}>
              <div style={{ position: "absolute", inset: 0, transform: `translateY(${DROP}px)` }}>
                {shot("hook", <BcHook {...pl("hook")} span={SPAN.hook} />)}
                {shot("hook2", <BcHook {...pl("hook2")} span={SPAN.hook} />)}
                {shot("calendar", <BcCalendar {...pl("calendar")} span={P.calendar} />)}
                {shot("filing", <BcFiling {...pl("filing")} span={P.filing} />)}
                {shot("split", <BcSplit {...pl("split")} span={P.split} />)}
                {shot("abel", <BcAbel {...pl("abel")} span={P.abel} />)}
                {shot("tbill", <BcStory {...pl("tbill")} span={SPAN.story} />)}
                {shot("counter", <BcStory {...pl("counter")} span={SPAN.story} />)}
                {shot("counter2", <BcStory {...pl("counter2")} span={SPAN.story} />)}
                {shot("stacks", <BcStory {...pl("stacks")} span={SPAN.story} />)}
                {shot("rate", <BcStory {...pl("rate")} span={SPAN.story} />)}
                {shot("day", <BcStory {...pl("day")} span={SPAN.story} />)}
                {shot("bnsf", <BcStory {...pl("bnsf")} span={SPAN.story} />)}
                {shot("powder", <BcBalance {...pl("powder")} span={SPAN.balance} />)}
                {shot("critics", <BcBalance {...pl("critics")} span={SPAN.balance} />)}
                {/* the carried thread (borrowed from a reference reel) is off: Timur, Dec 22 — notes without references */}
              </div>
              
            </div>
          </Plx>
          {!hero && <WordCaption words={CAPTION_WORDS} onLight={capLight} accentAt={CAPTION_ACCENT_AT} />}
          {HEROES.map((h, i) => (
            <HeroSlide key={i} scene={h.scene}><HeroDepth scene={h.scene}><HeroSentence key={i} words={h.words} end={h.scene === "close" ? Math.min(h.end, Q.at - 2) : h.end} paint={h.paint} y={880}
              size={isPunch(h) ? 74 : h.words.length > 7 ? 54 : 64} onLight={heroLight} display={isPunch(h)} emph={[]} accent={accentOf(h)} /></HeroDepth></HeroSlide>
          ))}
          {f >= Q.at - 6 && f < P.brand.at + 40 && (
            <div data-probe-group="hero" style={{ position: "absolute", inset: 0 }}>
              <TrackText words={Q_WORDS} lines={QUESTION} y={900}
                dolly={240 * rInOut(f, Q.at, P.brand.at) + 220 * rIn(f, P.brand.at - 4, P.brand.at + 28)}
                hold={rInOut(f, Q.at, P.brand.at + 4)} end={P.brand.at + 40}
                lift={1800 * rInOut(f, P.brand.at - 6, P.brand.at + 40)} ink={fieldLight} />
            </div>
          )}
          {f >= P.brand.at - 6 && <BrandCloseBlue at={P.brand.at - 2} y={960} />}
          <Watermark lit={coverAt(gs, 540, 1745)} outAt={P.brand.at} />
          {probe === true && <Probe />}
        </>
      )}
    </AbsoluteFill>
  );
};
