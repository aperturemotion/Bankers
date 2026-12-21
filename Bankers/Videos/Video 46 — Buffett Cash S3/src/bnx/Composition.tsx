// @ts-nocheck
// V46 S3 "Buffett Cash" — the Style 3 rebuild (Timur, 2026-12-21: "go back to the style … similar to 100 basis points … videos 30 to
// 34 … for this video specifically"; then: "the almost 2D style with the plain background, with the plain blue background, not 3D, not
// fully 3D at least"). Video 35's composition (the recovered engine), re-planned for the V46 take: ONE object at a time, front-on, on the
// plain blue ground, with V35's in-place action cameras, own / crane / pushLight hand-overs, two flares, two LightBreaks, three hero
// cards, the question as tracking text and the BANKER$ close. The voice, its word timings and the figures are V46's (FACTCHECK.md).
import React from "react";
import { AbsoluteFill, Audio, Sequence, useCurrentFrame } from "remotion";
import { aud } from "./aud";
import { clamp01, drift2, rIn, rInOut, rLin } from "./anim";
import { theme } from "./theme";
import { Shot, shotWindow } from "./shot";
import { PlaceLight, placeLights } from "./world";
import { Plx } from "./backdrops";
import { LightBreak } from "./s3";
import { BANNER_END, HEROES, LAST_WORD_END, SCENES, SENTENCES, TICKER, TOTAL_FRAMES, VO_LEAD, heroAt } from "./captions";
import { BcHook, hookCamWindows, hookSfx } from "./bc_hook";
import { BcCalendar, calendarCamWindows, calendarSfx } from "./bc_calendar";
import { BcFiling, filingCamWindows, filingSfx } from "./bc_filing";
import { BcSplit, splitCamWindows, splitSfx } from "./bc_split";
import { BcAbel, abelCamWindows, abelSfx } from "./bc_abel";
import { BcBill, billCamWindows, billSfx } from "./bc_bill";
import { BcStacks, stacksCamWindows, stacksSfx } from "./bc_stacks";
import { BcRate, rateCamWindows, rateSfx } from "./bc_rate";
import { BcRail, railCamWindows, railSfx } from "./bc_rail";
import { BcBalance, balanceCamWindows, balanceSfx } from "./bc_balance";
import { FLARE_T, LensFlare, flareLevel } from "./flare";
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
const BREAKS = [sen("nobody", 0).at - 2, sen("honest", 0).at - 2];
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
const HO = (() => {
  const crane = (B) => ({ at: B - 20, dur: 40 });
  const before = (E, dur) => ({ at: E + 2 - dur, dur });
  const own = { k: "own" };
  return {
    hook: { enter: own, exit: own },
    hook2: { enter: own, exit: { k: "pushLight", ...before(P.hook2.end, 20) } },
    calendar: { enter: { k: "approach", at: P.calendar.at + 2, dur: 36 }, exit: { k: "craneDown", ...crane(P.calendar.end) } },
    filing: { enter: { k: "fromBelow", ...crane(P.filing.at) }, exit: { k: "craneDown", ...crane(P.filing.end) } },
    split: { enter: { k: "fromBelow", ...crane(P.split.at) }, exit: { k: "craneDown", ...crane(P.split.end) } },
    abel: { enter: { k: "fromBelow", ...crane(P.abel.at) }, exit: { k: "pushLight", ...before(P.abel.end, 22) } },
    // the punch card alone; the bill rises from below under its end
    tbill: { enter: { k: "fromBelow", at: heroEnd("nobody") - 17, dur: 44 }, exit: own },
    counter: { enter: own, exit: own },
    counter2: { enter: own, exit: { k: "craneDown", ...crane(P.counter2.end) } },
    stacks: { enter: { k: "fromBelow", ...crane(P.stacks.at) }, exit: { k: "craneDown", ...crane(P.stacks.end) } },
    rate: { enter: { k: "fromBelow", ...crane(P.rate.at) }, exit: own },
    day: { enter: own, exit: { k: "craneDown", ...crane(P.day.end) } },
    bnsf: { enter: { k: "fromBelow", ...crane(P.bnsf.at) }, exit: { k: "pushLight", ...before(P.bnsf.end, 22) } },
    powder: { enter: { k: "fromBelow", at: heroEnd("honest") - 17, dur: 44 }, exit: own },
    critics: { enter: own, exit: { k: "pushLight", ...before(P.critics.end, 22) } },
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
  // the ONE light frame: the nine-in-ten split on the white stage — plus the house close
  { a: P.split.at - 10, b: P.split.end, inF: 20, outF: 22 },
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
const FLARES = [
  // out of the pile's lit top, into the calendar
  { peak: P.hook2.end - 2, from: { x: 540, y: 640 }, to: { x: 320, y: 820 }, ghost: 2.2, grow: 24, hold: 2, recede: 16 },
  // the balance's lit beam, into the closing hero
  { peak: P.critics.end - 1, from: { x: 560, y: 760 }, to: { x: 480, y: 960 }, grow: 26 }
];
const ft = (fl) => ({ grow: fl.grow ?? FLARE_T.grow, hold: fl.hold ?? FLARE_T.hold, recede: fl.recede ?? FLARE_T.recede });
const flash = (f0) => ({ at: f0 - 30, end: f0 + 21 });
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
  if (m.k === "own" || m.k === "pushLight") return [];
  const fam = /^pan|^crane|^from/.test(m.k) ? EE.travel : EE.handover;
  return [whoosh(null, fam, m.at, m.at + m.dur, vol * TRAVEL_TRIM, m.k === "approach" ? "out" : "io")];
};
const camCue = (beat, k, vol = 0.36) => whoosh(beat, "airwoosh", k.a, k.a + k.dur, vol * TRAVEL_TRIM);
const RISER_PEAK = 80;
const riserCue = (m, vol) => {
  if (m.k === "own" || !/^pan|^crane|^from|^pull/.test(m.k)) return [];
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
const BRKS = BREAKS.map(flash);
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
  ...moveCue(HO.calendar.enter, 0.38),
  ...moveCue(HO.tbill.enter, 0.4),
  ...riserCue(HO.tbill.enter, 0.31),
  ...moveCue(HO.powder.enter, 0.4),
  ...riserCue(HO.powder.enter, 0.31),
  within(BRKS[0])(EE.flash, BREAKS[0] - 11, BRKS[0].end, 0.6),
  within(BRKS[1])(EE.flash, BREAKS[1] - 11, BRKS[1].end, 0.6),
  span("whooshsoft", heroEnd("nobody") - 26, heroEnd("nobody") - 6, 0.35),
  ...FLARES.map((fl) => {
    const T = ft(fl);
    return within({ at: fl.peak - T.grow, end: fl.peak + T.hold + T.recede })(EE.flash, fl.peak - Math.round(0.55 * T.grow), fl.peak + T.hold + T.recede, 0.6);
  }),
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

export const BuffettCash = ({ solo, probe, dumpCues }) => {
  const f = useCurrentFrame();
  if (dumpCues && f === 0) console.log("CUES" + JSON.stringify(CUES));
  if (dumpCues && f === 0) console.log("MOVES" + JSON.stringify({
    places: PLACES,
    cams: SCN.flatMap((x) => x.cams.map((k) => ({ id: x.id, ...k }))),
    lights: [...FLARES.map((fl) => { const T = ft(fl); return { a: fl.peak - T.grow, b: fl.peak + T.hold + T.recede }; }), ...BREAKS.map((b) => ({ a: b - 11, b: b + 21 }))]
  }));
  // solo "picture" mounts no audio at all (the GPU picture-only path); solo "audio" draws no picture
  const play = (k) => solo !== "picture" && (!solo || solo === "audio" || solo === k);
  const drawPicture = solo !== "audio";
  const sc = SCENES.find((s) => f >= s.startFrame && f < s.endFrame) ?? SCENES[SCENES.length - 1];
  const fieldLight = LIGHT_WINDOWS.reduce((acc, lw) => {
    const up = lw.inF ? rInOut(f, lw.a, lw.a + lw.inF) : f >= lw.a ? 1 : 0;
    const down = lw.outF ? rInOut(f, lw.b - lw.outF, lw.b) : f >= lw.b ? 1 : 0;
    return Math.max(acc, clamp01(up - down));
  }, 0);
  const lights = placeLights(f, PLACES);
  const brk = BREAKS.reduce((a, b) => Math.max(a, f < b + 5 ? rInOut(f, b - 11, b) : 1 - rInOut(f, b + 5, b + 21)), 0);
  const flr = FLARES.reduce((a, fl) => { const T = ft(fl); return Math.max(a, flareLevel(f, fl.peak, T.grow, T.hold, T.recede)); }, 0);
  const capLight = Math.max(brk >= 0.5 ? 1 : 0, 1 - (1 - fieldLight) * (1 - flr) >= 0.5 ? 1 : 0);
  const p = rInOut(f, sc.startFrame, sc.endFrame);
  const zig = sc.index % 2 === 0 ? 1 + 0.035 * p : 1.035 - 0.035 * p;
  const z = zig + 0.015 * rLin(f, 0, TOTAL_FRAMES);
  const dx = drift2(f, 231, 97, 6);
  const dy = drift2(f, 173, 79, 4);
  const hero = heroAt(f);
  const F_IN = 20, F_OUT = 18;
  const raw = HEROES.map((h) => ({ a: h.paint, b: h.end })).sort((x, y) => x.a - y.a);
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
    const wnd = shotWindow(bw.at, bw.end, ho.exit, ho.enter);
    const brk2 = BREAKS.find((b) => b > bw.at - 2 && b <= bw.at + 2);
    if (f < Math.max(wnd.from, brk2 ?? -Infinity) || f >= wnd.to) return null;
    return <Shot key={id} exit={ho.exit} enter={ho.enter}>{el}</Shot>;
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
                {shot("rate", <BcRate {...pl("rate")} span={SPAN.rate} />)}
                {shot("day", <BcRate {...pl("day")} span={SPAN.rate} />)}
                {shot("bnsf", <BcRail {...pl("bnsf")} span={P.bnsf} />)}
                {shot("powder", <BcBalance {...pl("powder")} span={SPAN.balance} />)}
                {shot("critics", <BcBalance {...pl("critics")} span={SPAN.balance} />)}
              </div>
              {on(P.brand) && <BrandClose at={P.brand.at + 22} y={960} />}
            </div>
          </Plx>
          {FLARES.map((fl, i) => <LensFlare key={i} {...fl} stage={fieldLight} />)}
          {BREAKS.map((b, i) => <LightBreak key={i} at={b} hold={5} />)}
          {!hero && <WordCaption words={CAPTION_WORDS} onLight={capLight} accentAt={CAPTION_ACCENT_AT} />}
          {HEROES.map((h, i) => (
            <HeroSentence key={i} words={h.words} end={h.scene === "close" ? Math.min(h.end, Q.at - 2) : h.end} paint={h.paint} y={880}
              size={isPunch(h) ? 74 : h.words.length > 7 ? 54 : 64} onLight={capLight} display={isPunch(h)} emph={[]} accent={accentOf(h)} />
          ))}
          {f >= Q.at - 6 && f < P.brand.at + 40 && (
            <div data-probe-group="hero" style={{ position: "absolute", inset: 0 }}>
              <TrackText words={Q_WORDS} lines={QUESTION} y={900}
                dolly={240 * rInOut(f, Q.at, P.brand.at) + 220 * rIn(f, P.brand.at - 4, P.brand.at + 28)}
                hold={rInOut(f, Q.at, P.brand.at + 4)} end={P.brand.at + 40}
                lift={1800 * rInOut(f, P.brand.at - 6, P.brand.at + 40)} ink={fieldLight} />
            </div>
          )}
          <Watermark lit={1 - (1 - fieldLight) * (1 - Math.max(flr, brk))} outAt={P.brand.at} />
          {probe === true && <Probe />}
        </>
      )}
    </AbsoluteFill>
  );
};
