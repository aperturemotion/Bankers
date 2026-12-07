// @ts-nocheck
// Video 42 additions to the editorial kit: the 30-day grid, the two-point price drop, the rank list. Same rules as kit.tsx:
// f = frames since the beat started, everything enters fast and settles, nothing sits fully still.
import React from "react";
import { C, W } from "./theme";
import { ramp, lin, OUT } from "./kit";
import { VOICE, SHOUT, SHOUT_W } from "../bnx/fonts";

/** THE MONTH: 30 day cells (6 × 5) that light one after another from `from` over `dur` frames; `red` turns them to the loss colour at `redAt`. */
export const DayGrid = ({ f, from = 0, dur = 24, y = 980, cell = 128, gapPx = 18, redAt = null, label = "NOVEMBER" }) => {
  const cols = 6, rows = 5;
  const tw = cols * cell + (cols - 1) * gapPx, th = rows * cell + (rows - 1) * gapPx;
  const x0 = (W - tw) / 2, y0 = y - th / 2;
  const kr = redAt == null ? 0 : ramp(f, redAt, redAt + 6);
  return (
    <>
      <div style={{ position: "absolute", left: x0, top: y0 - 96, fontFamily: VOICE, fontWeight: 800, fontSize: 44, letterSpacing: "0.16em", color: C.marker, opacity: ramp(f, 0, 5) }}>{label}</div>
      {Array.from({ length: 30 }, (_, i) => {
        const at = from + (dur * i) / 29;
        const k = ramp(f, at, at + 4);
        const c = i % cols, r = Math.floor(i / cols);
        const appear = ramp(f, i * 0.4, i * 0.4 + 5);
        return (
          <div key={i} style={{ position: "absolute", left: x0 + c * (cell + gapPx), top: y0 + r * (cell + gapPx), width: cell, height: cell, borderRadius: 10, opacity: appear,
            background: kr > 0 ? `rgba(215,38,61,${0.25 + 0.7 * kr * k})` : `rgba(127,180,242,${0.08 + 0.82 * k})`,
            border: `2px solid ${k > 0.5 ? "rgba(255,255,255,0.9)" : "rgba(127,180,242,0.35)"}`,
            transform: `scale(${1 + 0.12 * k * (1 - lin(f, at + 4, at + 10))})`, boxShadow: k > 0.5 ? `0 0 24px rgba(127,180,242,${0.5 * (1 - kr)})` : "none",
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 42, color: k > 0.5 ? C.navy : "rgba(255,255,255,0.45)" }}>
            {i + 1}
          </div>
        );
      })}
    </>
  );
};

/**
 * THE PRICE DROP: the two real closes only (Oct 30 $204.64 → Nov 30 $152.55), drawn as two points and the straight fall between them,
 * on a $0-based axis (no invented intermediate data). The line draws from `drawAt` over `drawLen` frames.
 */
export const PriceDrop = ({ f, len, drawAt = 4, drawLen = 22, y = 930, dark = false, showPct = true }) => {
  const ax = 150, aw = 780, top = y - 380, base = y + 360; // the axis box
  const yv = (v) => base - (v / 240) * (base - top);
  const p0 = { x: ax + 60, y: yv(204.64) }, p1 = { x: ax + aw - 60, y: yv(152.55) };
  const k = ramp(f, drawAt, drawAt + drawLen, OUT);
  const px = p0.x + (p1.x - p0.x) * k, py = p0.y + (p1.y - p0.y) * k;
  const ink = dark ? C.ink : C.white;
  // rev 1 (Timur: "on the 30s second on the graph the numbers and the caption shake a lot"): the chart no longer scales over the beat
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: ax, top: top - 150, fontFamily: VOICE, fontWeight: 800, fontSize: 40, letterSpacing: "0.12em", color: C.marker }}>NVIDIA SHARE PRICE</div>
      <svg width={W} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v} opacity={0.35 * ramp(f, 0, 6)}>
            <line x1={ax} x2={ax + aw} y1={yv(v)} y2={yv(v)} stroke={ink} strokeWidth={v === 0 ? 3 : 1} strokeDasharray={v === 0 ? "" : "6 10"} />
            <text x={ax - 16} y={yv(v) + 10} fill={ink} textAnchor="end" fontFamily={VOICE} fontWeight={700} fontSize={28}>${v}</text>
          </g>
        ))}
        <polygon points={`${p0.x},${base} ${p0.x},${p0.y} ${px},${py} ${px},${base}`} fill="rgba(127,180,242,0.18)" />
        <line x1={p0.x} y1={p0.y} x2={px} y2={py} stroke={C.marker} strokeWidth={10} strokeLinecap="round" />
        <circle cx={p0.x} cy={p0.y} r={16 * ramp(f, 0, 5)} fill={C.white} stroke={C.blue} strokeWidth={6} />
        <circle cx={px} cy={py} r={(f >= drawAt ? 16 : 0) * (0.6 + 0.4 * k)} fill={C.white} stroke={C.blue} strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: p0.x - 60, top: p0.y - 150, fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 67, color: ink, opacity: ramp(f, 0, 5) }}>$204.64</div>
      <div style={{ position: "absolute", left: p0.x - 60, top: base + 26, fontFamily: VOICE, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em", color: ink, opacity: 0.8 * ramp(f, 0, 5) }}>OCT 30</div>
      <div style={{ position: "absolute", left: p1.x - 200, top: p1.y - 150, width: 260, textAlign: "right", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 67, color: ink, opacity: ramp(f, drawAt + drawLen - 6, drawAt + drawLen) }}>$152.55</div>
      <div style={{ position: "absolute", left: p1.x - 200, top: base + 26, width: 260, textAlign: "right", fontFamily: VOICE, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em", color: ink, opacity: 0.8 * ramp(f, drawAt + drawLen - 6, drawAt + drawLen) }}>NOV 30</div>
      {showPct && (
        <div style={{ position: "absolute", left: 0, right: 0, top: base + 120, textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 120, color: C.white, opacity: ramp(f, drawAt + drawLen, drawAt + drawLen + 6), transform: f < drawAt + drawLen + 6 ? `scale(${1.12 - 0.12 * ramp(f, drawAt + drawLen, drawAt + drawLen + 6)})` : "none" }}>
          <span style={{ background: C.red, padding: "0 28px", borderRadius: 8 }}>−25%</span>
        </div>
      )}
    </div>
  );
};

/**
 * THE FORTUNE BARS, rev 5 (Timur, 2026-12-04: "for 16 seconds … a bar chart in there in the front, with the same style as the line chart";
 * "on the second 21 … the same bar chart decreasing to $133 billion"). The PriceDrop chart's look (the marker-blue label, dashed $ grid, the
 * light-blue ink) as two bars on a $0-based axis: OCT 30 ($177B) and DEC 1 ($133B), the only two figures in FACTCHECK.md. The same chart sits in
 * the same place in both beats: `stage` 1 grows the OCT 30 bar (DEC 1 waits as a dim slot); `stage` 2 shows OCT 30 settled and lowers the DEC 1
 * bar from $177B to $133B, the lost part left as a dashed outline. Bars move only while they grow or fall, then everything holds still.
 */
export const FortuneBars = ({ f, stage = 1, at = 2, dur = 30, top = 840, base = 1430 }) => {
  const ax = 190, aw = 740, vmax = 200;
  const yv = (v) => base - (v / vmax) * (base - top);
  const bw = 230, cx = [ax + aw * 0.3, ax + aw * 0.72];
  const k = ramp(f, at, at + dur, OUT);
  const a0 = ramp(f, 0, 6);
  const v0 = stage === 1 ? 177 * k : 177;
  const v1 = stage === 1 ? 0 : 177 - 44 * k;
  const ink = C.white;
  const fill = "linear-gradient(180deg, #FFFFFF 0%, #7FB4F2 22%, rgba(127,180,242,0.62) 100%)";
  const bar = (x, v, op = 1) => (
    <div style={{ position: "absolute", left: x - bw / 2, top: yv(v), width: bw, height: base - yv(v), background: fill, borderRadius: "10px 10px 0 0", opacity: op,
      boxShadow: "0 0 44px rgba(127,180,242,0.45), 0 18px 40px rgba(0,10,30,0.35)" }} />
  );
  const val = (x, y, text, op) => (
    <div style={{ position: "absolute", left: x - 200, top: y, width: 400, textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 64, color: ink, opacity: op,
      textShadow: "0 4px 20px rgba(0,8,24,0.75)" }}>{text}</div>
  );
  const date = (x, text, op) => (
    <div style={{ position: "absolute", left: x - 160, width: 320, top: base + 22, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 36, letterSpacing: "0.08em", color: ink, opacity: op,
      textShadow: "0 3px 14px rgba(0,8,24,0.8)" }}>{text}</div>
  );
  const land0 = stage === 1 ? ramp(f, at + dur - 6, at + dur) : a0;
  const land1 = stage === 1 ? 0 : ramp(f, at + dur - 6, at + dur);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: ax, top: top - 112, fontFamily: VOICE, fontWeight: 800, fontSize: 40, letterSpacing: "0.12em", color: C.marker, opacity: a0, textShadow: "0 3px 14px rgba(0,8,24,0.8)" }}>JENSEN HUANG'S FORTUNE</div>
      <svg width={W} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v} opacity={0.4 * a0}>
            <line x1={ax} x2={ax + aw} y1={yv(v)} y2={yv(v)} stroke={ink} strokeWidth={v === 0 ? 3 : 1} strokeDasharray={v === 0 ? "" : "6 10"} />
            <text x={ax - 16} y={yv(v) + 10} fill={ink} textAnchor="end" fontFamily={VOICE} fontWeight={700} fontSize={28}>{v === 0 ? "$0" : `$${v}B`}</text>
          </g>
        ))}
        {stage === 2 && (
          <rect x={cx[1] - bw / 2} y={yv(177)} width={bw} height={Math.max(0, yv(v1) - yv(177))} rx={10} fill="rgba(127,180,242,0.10)" stroke={C.marker} strokeWidth={4} strokeDasharray="12 10" opacity={ramp(f, at, at + 6)} />
        )}
      </svg>
      {v0 > 0.5 && bar(cx[0], v0, stage === 2 ? 0.6 : 1)}
      {stage === 2 && bar(cx[1], v1)}
      {val(cx[0], yv(177) - 82, "$177B", land0)}
      {stage === 2 && val(cx[1], yv(133) - 82, "$133B", land1)}
      {date(cx[0], "OCT 30", 0.9 * a0)}
      {date(cx[1], "DEC 1", stage === 1 ? 0.45 * a0 : 0.9 * a0)}
    </div>
  );
};

/**
 * SLICE IT DOWN, rev 6 (Timur, 2026-12-04: "on second 24, and on 26 … 44 billion gone in 1 month, then 1.5 billion a day … connect them with
 * like some kind of visuals … maybe some also charts"). One block in FortuneBars' ink, in ONE place across three lines of the voice:
 *  stage A ("$44B gone in one month"): the block grows in from the left, "ONE MONTH" under it;
 *  stage B ("$1.5B a day"): gaps open and it becomes 30 day slices ("30 DAYS"); one slice lifts and lights ("1 DAY"), the rest dim;
 *  stage C ("$61M an hour"): the view zooms into that slice until it fills the block, which opens into 24 hour slices ("24 HOURS"); one lights.
 * Equal slices are the AVERAGE (the voice says "about"); no daily data is drawn. Every part is still once its step lands.
 * Times are beat frames: aGrow, aLabel, bSplit, bLift, cZoom, cSplit, cLift.
 */
export const SliceDown = ({ f, t, x0 = 120, bw = 840, top = 1010, h = 250 }) => {
  const sm = (x) => { const q = Math.min(1, Math.max(0, x)); return q * q * q * (q * (q * 6 - 15) + 10); };
  const fill = "linear-gradient(180deg, #FFFFFF 0%, #7FB4F2 24%, rgba(127,180,242,0.62) 100%)";
  const glow = "0 0 40px rgba(127,180,242,0.45), 0 18px 40px rgba(0,10,30,0.35)";
  const ND = 30, LD = 14, NH = 24, LH = 11;
  const grow = sm((f - t.aGrow) / 12);
  const gD = 6 * sm((f - t.bSplit) / 10);                 // the day gaps open from a solid block
  const lift = sm((f - t.bLift) / 8);
  const z = sm((f - t.cZoom) / 16);                       // the zoom into the lit day
  const gH = 8 * sm((f - t.cSplit) / 8);                  // the hour gaps open
  const liftH = sm((f - t.cLift) / 8);
  const swD = (bw - (ND - 1) * gD) / ND;
  const Send = bw / ((bw - (ND - 1) * 6) / ND);
  const S = Math.exp(Math.log(Send) * z);
  const pz = Send > 1 ? (S - 1) / (Send - 1) : 0;
  const Li = x0 + LD * (swD + gD);
  const A = Li + (x0 - Li) * pz;
  const X = (x) => A + (x - Li) * S;
  const label = (text, op, y = top + h + 26) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 44, letterSpacing: "0.1em", color: C.white, opacity: op, textShadow: "0 3px 14px rgba(0,8,24,0.8)" }}>{text}</div>
  );
  const tag = (text, cx, y, op) => (
    <div style={{ position: "absolute", left: cx - 150, width: 300, top: y, textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 44, color: C.marker, opacity: op, textShadow: "0 3px 14px rgba(0,8,24,0.8)" }}>{text}</div>
  );
  const els = [];
  if (f < t.cSplit) {
    // the month block → 30 days → (zoom) one day
    if (f < t.bSplit) {
      els.push(<div key="m" style={{ position: "absolute", left: x0, top, width: bw * grow, height: h, background: fill, borderRadius: 10, boxShadow: glow, opacity: grow > 0 ? 1 : 0 }} />);
    } else {
      for (let i = 0; i < ND; i++) {
        const xl = X(x0 + i * (swD + gD)), wd = swD * S;
        if (xl > 1200 || xl + wd < -120) continue;
        const lit = i === LD;
        const dy = lit ? -40 * lift * (1 - z) : 0;
        els.push(<div key={i} style={{ position: "absolute", left: xl, top: top + dy, width: wd, height: h, background: fill, borderRadius: Math.min(10, wd / 3),
          opacity: lit ? 1 : 1 - 0.55 * lift, boxShadow: lit && lift > 0 ? `0 0 ${36 * lift}px rgba(127,180,242,0.7)` : "none" }} />);
      }
    }
  } else {
    // the day block → 24 hours
    const swH = (bw - (NH - 1) * gH) / NH;
    for (let i = 0; i < NH; i++) {
      const lit = i === LH;
      els.push(<div key={i} style={{ position: "absolute", left: x0 + i * (swH + gH), top: top + (lit ? -40 * liftH : 0), width: swH, height: h, background: fill, borderRadius: 8,
        opacity: lit ? 1 : 1 - 0.55 * liftH, boxShadow: lit && liftH > 0 ? `0 0 ${36 * liftH}px rgba(127,180,242,0.7)` : "none" }} />);
    }
  }
  const swH = (bw - (NH - 1) * 8) / NH;
  const outB = 1 - sm((f - t.cZoom) / 6);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {els}
      {label("ONE MONTH", f < t.bSplit ? sm((f - t.aLabel) / 6) : 1 - sm((f - t.bSplit) / 5))}
      {label("30 DAYS", f < t.cZoom ? sm((f - t.bSplit - 4) / 6) : outB)}
      {f < t.cZoom + 6 && tag("1 DAY", x0 + LD * (swD + gD) + swD / 2, top - 40 - 62, sm((f - t.bLift - 4) / 6) * outB)}
      {label("24 HOURS", sm((f - t.cSplit - 2) / 6))}
      {tag("1 HOUR", x0 + LH * (swH + 8) + swH / 2, top - 40 - 62, sm((f - t.cLift - 4) / 6))}
    </div>
  );
};

/**
 * THE LIST, rev 1 (Timur, 2026-12-04: "make the scene on sec 48 more detailed"): a ladder of the 13 places of the Forbes real-time list
 * (Dec 3, 2026) — places 1–10 inside the TOP 10 bracket, the red cut-off line after 10, 11 and 12 outlined, 13 lit — and Huang's own
 * rank card under it (#13 · JENSEN HUANG · $131.9B · photo). No other names or figures are shown: only what FACTCHECK.md holds.
 */
export const RankList = ({ f, y = 960, lineAt = 10, litAt = 18, photo = null }) => {
  const n = 13, box = 64, gap = 10, tot = n * box + (n - 1) * gap + 26;
  const x0 = (W - tot) / 2, py = y - 330;
  const kl = ramp(f, lineAt, lineAt + 8);
  const kh = ramp(f, litAt, litAt + 8);
  const xi = (i) => x0 + i * (box + gap) + (i >= 10 ? 26 : 0);
  return (
    <>
      <div style={{ position: "absolute", left: x0, top: py - 210, width: tot, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: ramp(f, 0, 6) }}>
        <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 34, letterSpacing: "0.14em", color: C.blue }}>FORBES RICHEST PEOPLE</div>
        <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em", color: C.ink }}>DEC 3, 2026</div>
      </div>
      <div style={{ position: "absolute", left: x0, top: py - 150, width: tot, height: 3, background: C.ink, opacity: 0.85 * ramp(f, 0, 6) }} />
      {/* the TOP 10 bracket */}
      <div style={{ position: "absolute", left: x0, top: py - 92, width: (xi(9) + box - x0) * kl, height: 24, borderTop: `5px solid ${C.blue}`, borderLeft: `5px solid ${C.blue}`, borderRight: kl > 0.98 ? `5px solid ${C.blue}` : "none", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: x0, width: xi(9) + box - x0, top: py - 140, textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 32, letterSpacing: "0.08em", color: C.blue, opacity: kl }}>TOP 10</div>
      {Array.from({ length: n }, (_, i) => {
        const k = ramp(f, i * 1.2, i * 1.2 + 6);
        const top10 = i < 10, me = i === 12;
        return (
          <div key={i} style={{ position: "absolute", left: xi(i), top: py, width: box, height: box, borderRadius: 10, boxSizing: "border-box",
            background: top10 ? C.ink : me ? `rgba(0,93,200,${0.12 + 0.88 * kh})` : "transparent",
            border: top10 ? "none" : `3px solid ${me && kh > 0.5 ? C.blue : "rgba(0,28,60,0.45)"}`,
            boxShadow: me && kh > 0 ? `0 0 ${30 * kh}px rgba(0,93,200,0.6)` : top10 ? "0 6px 14px rgba(0,20,50,0.25)" : "none",
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 29, color: top10 || (me && kh > 0.5) ? C.white : C.ink,
            opacity: k, transform: k < 1 ? `translateY(${(1 - k) * 30}px)` : "none" }}>{i + 1}</div>
        );
      })}
      {/* the cut-off line between 10 and 11 */}
      <div style={{ position: "absolute", left: xi(10) - 18, top: py - 36, width: 6, height: (box + 72) * kl, background: C.red, borderRadius: 3 }} />
      <div style={{ position: "absolute", left: xi(10) - 70, top: py + box + 44, width: 110, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 20, letterSpacing: "0.1em", color: C.red, opacity: kl }}>CUT-OFF</div>
      {/* the pointer from 13 down to his card */}
      <div style={{ position: "absolute", left: xi(12) + box / 2 - 2, top: py + box + 8, width: 4, height: 96 * kh, background: C.blue }} />
      {/* Huang's rank card */}
      <div style={{ position: "absolute", left: x0, width: tot, top: py + box + 104, height: 330, borderRadius: 18, background: "linear-gradient(180deg,#FFFFFF 0%, #EEF4FC 100%)",
        boxShadow: "0 30px 70px rgba(0,28,60,0.28), 0 6px 14px rgba(0,28,60,0.18)", borderLeft: `14px solid ${C.blue}`, boxSizing: "border-box",
        opacity: kh, transform: kh < 1 ? `translateY(${(1 - kh) * 50}px)` : "none", display: "flex", alignItems: "center", gap: 34, padding: "0 40px" }}>
        {photo && <div style={{ width: 210, height: 250, borderRadius: 12, overflow: "hidden", flexShrink: 0, boxShadow: "0 10px 24px rgba(0,28,60,0.35)", outline: `5px solid ${C.white}` }}>
          <img src={photo} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%", filter: "grayscale(1) contrast(1.15)" }} />
        </div>}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
            <div style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 120, lineHeight: 0.9, color: C.blue }}>#13</div>
            <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 26, letterSpacing: "0.12em", color: C.red }}>OUT OF THE TOP 10</div>
          </div>
          <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 56, letterSpacing: "0.02em", color: C.ink, marginTop: 10 }}>JENSEN HUANG</div>
          <div style={{ fontFamily: VOICE, fontWeight: 700, fontSize: 30, letterSpacing: "0.06em", color: "#3B4C66", marginTop: 6 }}>NET WORTH <span style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 35, color: C.ink, letterSpacing: "0.02em" }}>$131.9B</span></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: x0, top: py + box + 104 + 350, fontFamily: VOICE, fontWeight: 700, fontSize: 19, letterSpacing: "0.08em", color: "rgba(0,28,60,0.55)", opacity: kh }}>SOURCE: FORBES REAL-TIME BILLIONAIRES LIST, DEC 3, 2026</div>
    </>
  );
};

/**
 * REV 4 — THE CALENDAR PAGE (Timur, 2026-12-04: "on the scenes when there's a date … include some kind of calendar … don't forget to use the
 * background also"). A real month page of 2026 (`first` = weekday of the 1st, 0 = Sunday): two binder rings, the month band in the logo blue,
 * the weekday row, the dates; on `markAt` the named date is ringed in blue (the stroke draws in 8 f, then fills) and turns white. It lands in
 * 8 f (a 40 px rise) and then HOLDS STILL over the moving footage behind it.
 */
export const CalPage = ({ f, month, year = 2026, first, days, mark, x = 540, y = 760, w = 620, at = 0, markAt = 10 }) => {
  if (f < at) return null;
  const t = Math.min(1, Math.max(0, (f - at) / 8));
  const k = t * t * t * (t * (t * 6 - 15) + 10);
  const pad = 30, cell = (w - 2 * pad) / 7;
  const rows = Math.ceil((first + days) / 7);
  const band = 128, wk = 52;
  const hgt = band + wk + rows * cell + pad;
  const md = ramp(f, at + markAt, at + markAt + 8);
  const fill = ramp(f, at + markAt + 6, at + markAt + 10);
  const r = cell * 0.42, circ = 2 * Math.PI * r;
  const ink = "#14243C";
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - hgt / 2, width: w, height: hgt, opacity: k, transform: k < 1 ? `translateY(${(1 - k) * 40}px)` : "none" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden", background: "linear-gradient(180deg,#FFFFFF 0%, #F1F6FC 100%)",
        boxShadow: "0 40px 90px rgba(0,10,30,0.45), 0 8px 20px rgba(0,10,30,0.3)" }}>
        <div style={{ height: band, background: `linear-gradient(180deg, ${C.blue} 0%, #004AA2 100%)`, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 34px 22px", boxSizing: "border-box" }}>
          <div style={{ fontFamily: VOICE, fontWeight: 900, fontSize: 56, letterSpacing: "0.04em", color: C.white, lineHeight: 1 }}>{month}</div>
          <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 36, letterSpacing: "0.06em", color: C.hot, lineHeight: 1 }}>{year}</div>
        </div>
        <div style={{ display: "flex", padding: `0 ${pad}px`, height: wk, alignItems: "center", borderBottom: "2px solid rgba(20,36,60,0.12)" }}>
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} style={{ width: cell, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 22, letterSpacing: "0.1em", color: i === 0 ? C.blue : "#6B7A90" }}>{d}</div>)}
        </div>
        {Array.from({ length: days }, (_, i) => {
          const n = i + 1, p = first + i, c = p % 7, rr = Math.floor(p / 7);
          const me = n === mark;
          return (
            <div key={n} style={{ position: "absolute", left: pad + c * cell, top: band + wk + rr * cell + 4, width: cell, height: cell, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {me && <svg width={cell} height={cell} style={{ position: "absolute", left: 0, top: 0 }}>
                <circle cx={cell / 2} cy={cell / 2} r={r} fill={C.blue} opacity={fill} />
                <circle cx={cell / 2} cy={cell / 2} r={r} fill="none" stroke={C.blue} strokeWidth={6} strokeDasharray={circ} strokeDashoffset={circ * (1 - md)} transform={`rotate(-90 ${cell / 2} ${cell / 2})`} />
              </svg>}
              <div style={{ position: "relative", fontFamily: VOICE, fontWeight: me ? 900 : 700, fontSize: 30, color: me && fill > 0.5 ? C.white : n > mark ? "rgba(20,36,60,0.42)" : ink }}>{n}</div>
            </div>
          );
        })}
      </div>
      {/* the two binder rings over the top edge */}
      {[0.25, 0.75].map((q, i) => (
        <div key={i} style={{ position: "absolute", left: w * q - 13, top: -26, width: 26, height: 58, borderRadius: 13, border: "6px solid #C9D3E0", boxSizing: "border-box",
          background: "linear-gradient(90deg, rgba(255,255,255,0.0), rgba(255,255,255,0.35))", boxShadow: "0 4px 8px rgba(0,10,30,0.35)" }} />
      ))}
    </div>
  );
};

/** REV 4: the ranking on a paper panel OVER moving footage (Timur: "at some points you don't have the background at all"). */
export const RankPanel = (p) => (
  <>
    <div style={{ position: "absolute", left: 66, width: 948, top: (p.y ?? 960) - 520, height: 770, borderRadius: 28, background: "linear-gradient(180deg,#F8FBFE 0%, #EAF1FA 100%)",
      boxShadow: "0 50px 110px rgba(0,10,30,0.5), 0 10px 24px rgba(0,10,30,0.3)" /* rev 10: on the cut frame, no fade (a 6-f fade after the white card read as a dip) */ }} />
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.88)", transformOrigin: `540px ${p.y ?? 960}px` }}><RankList {...p} /></div>
  </>
);
