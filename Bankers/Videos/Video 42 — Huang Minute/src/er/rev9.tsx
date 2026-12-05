// @ts-nocheck
// V42 rev 9 (Timur, 2026-12-05: "we need to change the idea for the hook scene make something more interesting eye catching a with anticipation";
// he picked "Mystery fortune"). THE MYSTERY FORTUNE: a live net-worth panel is on screen from frame 0, its owner blacked out (a "?" avatar and two
// redaction bars). The figure starts at his $177,000,000,000 (FACTCHECK row 3, Oct 30) and loses $1,000,000 a tick — on "lost", then one tick
// every 6 f on "Every minute." — while a log stacks "MINUTE n  −$1,000,000" rows; on "For thirty days" it time-lapses through all 43,200 minutes
// (30 × 1,440, the voice's own arithmetic) to $133,800,000,000 on "straight.", the 30-day bar filling. Who it is stays hidden until "That's Jensen
// Huang", where the same black bars wipe off his name (RevealName, the WHO beat). Type never moves once it lands; only digits roll.
import React from "react";
import { C } from "./theme";
import { VOICE, SHOUT, SHOUT_W, SHOUT_K } from "../bnx/fonts";

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => { const t = clamp01(x); return t * t * t * (t * (t * 6 - 15) + 10); };
const fmt = (n) => Math.round(n).toLocaleString("en-US");

export const START = 177_000_000_000;
export const TOTAL_MIN = 43_200;

/**
 * The tick schedule, in hook frames: `ticks` = the frames a whole minute lands on (one roll each), then a time-lapse from `lapseA` to `lapseB`
 * that runs the minute count to 43,200 (eased in, so it accelerates).
 */
export const schedule = (w) => {
  const ticks = [w(4), w(8), ...Array.from({ length: 5 }, (_, i) => w(9) + 6 * i)]; // "lost", "dollars.", then "Every minute." every 6 f
  return { ticks, lapseA: w(11), lapseB: w(14) + 8 };
};

/** minutes lost by hook frame f (fractional during a 5-f roll) */
const minutesAt = (f, S) => {
  if (f >= S.lapseA) {
    const base = S.ticks.length;
    const q = clamp01((f - S.lapseA) / (S.lapseB - S.lapseA));
    return base + (TOTAL_MIN - base) * Math.pow(q, 2.4);
  }
  let m = 0;
  for (const t of S.ticks) m += clamp01((f - t) / 5);
  return m;
};

const Redact = ({ w, h = 44 }) => (
  <div style={{ width: w, height: h, borderRadius: 6, background: "linear-gradient(180deg, #05080F 0%, #000 55%, #0A0F1A 100%)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.10), 0 2px 8px rgba(0,0,0,0.5)" }} />
);

// ── rev 10 (Timur, 2026-12-05: "make the hook a lot more eye-catching"): the figure is a MECHANICAL DRUM COUNTER (each digit a tile whose drum
// really rolls; the tiles that turn light up while they roll), the panel is GLASS over the moving footage (the press and the RTX shots now show
// through it), a light sweep crosses it on frame 0 and again when it lands, and four light-blue corners lock onto the final figure on "straight.".
const DW = 60, DH = 112, DG = 4;
/** digit drum position of decimal place p (in millions) for a value V in millions: the place rolls only while every lower place is passing 9 → 0 */
const drumPos = (V, p) => {
  const q = Math.pow(10, p), whole = Math.floor(V / q);
  const lower = V - whole * q;
  return (whole % 10) + (lower > q - 1 ? lower - (q - 1) : 0);
};
const Drum = ({ pos, glow = 0, color = C.white }) => {
  const p = ((pos % 10) + 10) % 10;
  return (
    <div style={{ position: "relative", width: DW, height: DH, overflow: "hidden", borderRadius: 9, flexShrink: 0,
      background: "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 47%, rgba(0,6,20,0.45) 50%, rgba(255,255,255,0.06) 53%, rgba(255,255,255,0.02) 100%)",
      boxShadow: `inset 0 0 0 1.5px rgba(127,180,242,${0.3 + 0.6 * glow}), inset 0 14px 16px rgba(0,6,20,0.45), inset 0 -14px 16px rgba(0,6,20,0.45), 0 0 ${22 * glow}px rgba(127,180,242,${0.55 * glow})` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -p * DH }}>
        {Array.from({ length: 11 }, (_, d) => (
          <div key={d} style={{ height: DH, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 88, lineHeight: 1, color }}>{d % 10}</div>
        ))}
      </div>
    </div>
  );
};
const Sep = ({ t, w = 22 }) => <div style={{ width: w, flexShrink: 0, textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: t === "$" ? 84 : 70, color: C.white, alignSelf: t === "," ? "flex-end" : "center", lineHeight: t === "," ? 1.2 : 1 }}>{t}</div>;
/** the whole figure as drums: V in millions → $ ddd,ddd,000,000 (the last six places are fixed drums at 0) */
export const DrumFigure = ({ V, glow = false, color = C.white }) => {
  const places = [5, 4, 3, 2, 1, 0];
  const d = (p) => { const pos = drumPos(V, p), fr = pos - Math.floor(pos); return <Drum key={p} pos={pos} glow={glow ? Math.sin(Math.PI * fr) : 0} color={color} />; };
  const z = (i) => <Drum key={`z${i}`} pos={0} color={color} />;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: DG }}>
      <Sep t="$" w={52} />{places.slice(0, 3).map(d)}<Sep t="," />{places.slice(3).map(d)}<Sep t="," />{[0, 1, 2].map(z)}<Sep t="," />{[3, 4, 5].map(z)}
    </div>
  );
};
const Glint = ({ f, at, dur = 20 }) => {
  if (f < at || f > at + dur) return null;
  const q = smooth((f - at) / dur);
  return <div style={{ position: "absolute", top: 0, bottom: 0, left: `${-45 + 160 * q}%`, width: "38%", pointerEvents: "none",
    background: "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(200,225,255,0.20) 50%, rgba(255,255,255,0) 100%)" }} />;
};
const Corners = ({ k, pad = 14 }) => {
  if (k <= 0) return null;
  const o = pad + 26 * (1 - k), L = 34, T = 5, col = C.marker;
  const c = (st) => <div style={{ position: "absolute", width: L, height: L, opacity: k, ...st }} />;
  return <>
    {c({ left: -o, top: -o, borderLeft: `${T}px solid ${col}`, borderTop: `${T}px solid ${col}` })}
    {c({ right: -o, top: -o, borderRight: `${T}px solid ${col}`, borderTop: `${T}px solid ${col}` })}
    {c({ left: -o, bottom: -o, borderLeft: `${T}px solid ${col}`, borderBottom: `${T}px solid ${col}` })}
    {c({ right: -o, bottom: -o, borderRight: `${T}px solid ${col}`, borderBottom: `${T}px solid ${col}` })}
  </>;
};
const GLASS = { borderRadius: 30, overflow: "hidden", background: "linear-gradient(170deg, rgba(8,30,66,0.58) 0%, rgba(0,14,36,0.70) 100%)", backdropFilter: "blur(18px) saturate(1.25)",
  border: "2px solid rgba(127,180,242,0.6)", boxShadow: "0 40px 100px rgba(0,6,20,0.6), inset 0 1px 0 rgba(255,255,255,0.14)" };
const Pill = ({ t }) => (
  <div style={{ marginLeft: "auto", alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 10, padding: "8px 16px", borderRadius: 20,
    border: "2px solid rgba(127,180,242,0.6)", fontFamily: VOICE, fontWeight: 800, fontSize: 28, letterSpacing: "0.12em", color: C.white, whiteSpace: "nowrap" }}>
    <span style={{ width: 12, height: 12, borderRadius: 6, background: C.marker, display: "inline-block" }} />{t}
  </div>
);

export const FortunePanel = ({ f, w }) => {
  const S = schedule(w);
  const k = smooth(f / 8);
  const mins = minutesAt(f, S);
  const shown = Math.floor(mins + 1e-6);
  const V = START / 1e6 - mins; // in millions: the drums roll a whole million per tick, and run with the minutes in the time-lapse
  const lapse = f >= S.lapseA;
  // the tiles light up while a single tick rolls them (sin of the roll fraction); not in the time-lapse, where every low drum spins
  // log rows: each landed minute is a row; the newest slides in at the top over 4 f
  const landed = S.ticks.filter((t) => f >= t);
  let rows, slide;
  if (!lapse) {
    rows = landed.map((_, i) => i + 1).reverse().slice(0, 3);
    const last = landed.length ? landed[landed.length - 1] : -99;
    slide = clamp01((f - last) / 4);
  } else {
    // a new row every 3 f during the time-lapse: the log scrolls on with the minute reached at that frame and the two before it
    const step = Math.floor((f - S.lapseA) / 3);
    const m = f >= S.lapseB ? TOTAL_MIN : Math.max(S.ticks.length + 1, Math.floor(minutesAt(S.lapseA + 3 * step, S)));
    rows = [m, m - 1, m - 2];
    slide = f >= S.lapseB ? 1 : clamp01((f - (S.lapseA + 3 * step)) / 2);
  }
  const day = Math.min(30, Math.max(1, Math.ceil((lapse ? mins : 1) / 1440)));
  const done = f >= S.lapseB;
  const pw = 980, left = (1080 - pw) / 2, top = 450;
  const ROW = 74;
  return (
    <div style={{ position: "absolute", left, top, width: pw, opacity: 0.55 + 0.45 * k, transform: k < 1 ? `scale(${0.95 + 0.05 * k})` : "none", transformOrigin: "50% 40%" }}>
      <div style={{ position: "relative", padding: "34px 40px 30px", ...GLASS }}>
        {/* header: the hidden owner */}
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ width: 112, height: 112, borderRadius: 56, background: "radial-gradient(circle at 40% 35%, #0D1626 0%, #000 75%)", border: `3px solid ${C.marker}`,
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 70, color: C.marker, lineHeight: 1 }}>?</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 30, letterSpacing: "0.14em", color: C.marker }}>OWNER</div>
            <div style={{ display: "flex", gap: 14 }}><Redact w={250} h={50} /><Redact w={300} h={50} /></div>
          </div>
          <Pill t="NOV 2026" />
        </div>
        {/* the figure: the drum counter */}
        <div style={{ marginTop: 30, fontFamily: VOICE, fontWeight: 800, fontSize: 32, letterSpacing: "0.16em", color: C.marker }}>NET WORTH</div>
        <div style={{ position: "relative", marginTop: 12, alignSelf: "flex-start", display: "inline-block" }}>
          <DrumFigure V={V} glow={!lapse} />
          <Corners k={smooth((f - S.lapseB) / 8)} />
        </div>
        {/* the minute log */}
        <div style={{ position: "relative", height: ROW * 3, marginTop: 24, overflow: "hidden", borderTop: "2px solid rgba(127,180,242,0.25)" }}>
          {rows.map((m, i) => {
            const y = (i - (1 - slide)) * ROW;
            const o = i === 0 ? slide : i === 2 ? 1 - 0.5 * slide : 1;
            return (
              <div key={`${m}-${i}`} style={{ position: "absolute", left: 0, right: 0, top: y, height: ROW, display: "flex", alignItems: "center", justifyContent: "space-between",
                borderBottom: "2px solid rgba(127,180,242,0.14)", opacity: o * (i === 0 ? 1 : i === 1 ? 0.85 : 0.6) }}>
                <span style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 40, letterSpacing: "0.06em", color: C.white, fontVariantNumeric: "tabular-nums" }}>MINUTE {fmt(m)}</span>
                <span style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 46, color: C.marker, fontVariantNumeric: "tabular-nums" }}>−$1,000,000</span>
              </div>
            );
          })}
        </div>
        {/* the 30-day bar */}
        <div style={{ marginTop: 26, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 32, letterSpacing: "0.12em", color: C.white }}>DAY {day} OF 30</span>
          <span style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 32, letterSpacing: "0.12em", color: done ? C.marker : "rgba(255,255,255,0.6)", fontVariantNumeric: "tabular-nums" }}>{fmt(Math.min(TOTAL_MIN, shown))} {shown === 1 ? "MINUTE" : "MINUTES"}</span>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 5 }}>
          {Array.from({ length: 30 }, (_, i) => {
            const lit = lapse ? clamp01(mins / 1440 - i) : i === 0 ? 1 : 0;
            return <div key={i} style={{ flex: 1, height: 22, borderRadius: 4, background: `rgba(127,180,242,${0.18 + 0.82 * lit})`, boxShadow: lit > 0.5 ? "0 0 10px rgba(127,180,242,0.45)" : "none" }} />;
          })}
        </div>
        <Glint f={f} at={2} dur={22} />
        <Glint f={f} at={S.lapseB} dur={20} />
      </div>
    </div>
  );
};

/** rev 10 — THE CALL-BACK (R1's matched composition): the hook's panel comes back on "And he's still worth about", the owner now shown — his photo
 *  in the avatar, his name where the black bars were — the drums on $133,000,000,000 (Forbes, Dec 1) and his Forbes rank (#13, Dec 3). */
export const FortuneReveal = ({ f, photo, y = 1040, value = 133000, rankAt = 12 }) => {
  const k = smooth(f / 7);
  const kr = smooth((f - rankAt) / 6);
  const pw = 980, left = (1080 - pw) / 2;
  return (
    <div style={{ position: "absolute", left, top: y, width: pw, opacity: k, transform: k < 1 ? `translateY(${40 * (1 - k)}px)` : "none" }}>
      <div style={{ position: "relative", padding: "30px 40px 28px", ...GLASS }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ width: 112, height: 112, borderRadius: 56, overflow: "hidden", border: `3px solid ${C.marker}`, flexShrink: 0 }}>
            <img src={photo} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 22%" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 30, letterSpacing: "0.14em", color: C.marker }}>OWNER</div>
            <div style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 58, letterSpacing: "0.02em", color: C.white, lineHeight: 1 }}>JENSEN HUANG</div>
          </div>
          <Pill t="DEC 2026" />
        </div>
        <div style={{ marginTop: 26, fontFamily: VOICE, fontWeight: 800, fontSize: 32, letterSpacing: "0.16em", color: C.marker }}>NET WORTH</div>
        <div style={{ marginTop: 12 }}><DrumFigure V={value} /></div>
        <div style={{ marginTop: 22, paddingTop: 16, borderTop: "2px solid rgba(127,180,242,0.25)", display: "flex", justifyContent: "space-between", alignItems: "center", opacity: kr }}>
          <span style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 36, letterSpacing: "0.08em", color: C.white }}>FORBES RANK, DEC 3</span>
          <span style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 56, color: C.marker }}>#13</span>
        </div>
        <Glint f={f} at={1} dur={20} />
      </div>
    </div>
  );
};

/** THE REVEAL (WHO beat): the name under the hook's black bars; each bar wipes off (right to left, 7 f) on its word. */
export const RevealName = ({ f, words, y = 1300, size = 170, lineH = 1.0 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: size * SHOUT_K * (lineH - 0.78) }}>
    {words.map((wd, i) => {
      const q = smooth((f - wd.at) / 7);
      return (
        <div key={i} style={{ position: "relative", display: "inline-block", lineHeight: 0.9 }}>
          <span style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: size * SHOUT_K, letterSpacing: "0.04em", textTransform: "uppercase", color: wd.color ?? C.white,
            textShadow: "0 6px 30px rgba(0,8,24,0.75)", opacity: f >= wd.at ? 1 : 0 }}>{wd.t}</span>
          {q < 1 && <div style={{ position: "absolute", left: -14, right: -14, top: -6, bottom: -4, borderRadius: 8, transformOrigin: "100% 50%", transform: `scaleX(${1 - q})`,
            background: "linear-gradient(180deg, #05080F 0%, #000 55%, #0A0F1A 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.10), 0 4px 14px rgba(0,0,0,0.55)" }} />}
        </div>
      );
    })}
  </div>
);
