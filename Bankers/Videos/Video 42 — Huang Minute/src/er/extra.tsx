// @ts-nocheck
// Video 42 additions to the editorial kit: the 30-day grid, the two-point price drop, the rank list. Same rules as kit.tsx:
// f = frames since the beat started, everything enters fast and settles, nothing sits fully still.
import React from "react";
import { C, W } from "./theme";
import { ramp, lin, OUT } from "./kit";
import { VOICE, SHOUT } from "../bnx/fonts";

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
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SHOUT, fontSize: 52, color: k > 0.5 ? C.navy : "rgba(255,255,255,0.45)" }}>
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
      <div style={{ position: "absolute", left: ax, top: top - 150, fontFamily: VOICE, fontWeight: 800, fontSize: 40, letterSpacing: "0.12em", color: C.marker }}>NVIDIA · SHARE PRICE</div>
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
      <div style={{ position: "absolute", left: p0.x - 60, top: p0.y - 150, fontFamily: SHOUT, fontSize: 84, color: ink, opacity: ramp(f, 0, 5) }}>$204.64</div>
      <div style={{ position: "absolute", left: p0.x - 60, top: base + 26, fontFamily: VOICE, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em", color: ink, opacity: 0.8 * ramp(f, 0, 5) }}>OCT 30</div>
      <div style={{ position: "absolute", left: p1.x - 200, top: p1.y - 150, width: 260, textAlign: "right", fontFamily: SHOUT, fontSize: 84, color: ink, opacity: ramp(f, drawAt + drawLen - 6, drawAt + drawLen) }}>$152.55</div>
      <div style={{ position: "absolute", left: p1.x - 200, top: base + 26, width: 260, textAlign: "right", fontFamily: VOICE, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em", color: ink, opacity: 0.8 * ramp(f, drawAt + drawLen - 6, drawAt + drawLen) }}>NOV 30</div>
      {showPct && (
        <div style={{ position: "absolute", left: 0, right: 0, top: base + 120, textAlign: "center", fontFamily: SHOUT, fontSize: 150, color: C.white, opacity: ramp(f, drawAt + drawLen, drawAt + drawLen + 6), transform: f < drawAt + drawLen + 6 ? `scale(${1.12 - 0.12 * ramp(f, drawAt + drawLen, drawAt + drawLen + 6)})` : "none" }}>
          <span style={{ background: C.red, padding: "0 28px", borderRadius: 8 }}>−25%</span>
        </div>
      )}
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
        <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 34, letterSpacing: "0.14em", color: C.blue }}>RICHEST PEOPLE · FORBES</div>
        <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em", color: C.ink }}>DEC 3, 2026</div>
      </div>
      <div style={{ position: "absolute", left: x0, top: py - 150, width: tot, height: 3, background: C.ink, opacity: 0.85 * ramp(f, 0, 6) }} />
      {/* the TOP 10 bracket */}
      <div style={{ position: "absolute", left: x0, top: py - 92, width: (xi(9) + box - x0) * kl, height: 24, borderTop: `5px solid ${C.blue}`, borderLeft: `5px solid ${C.blue}`, borderRight: kl > 0.98 ? `5px solid ${C.blue}` : "none", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: x0, width: xi(9) + box - x0, top: py - 140, textAlign: "center", fontFamily: SHOUT, fontSize: 40, letterSpacing: "0.08em", color: C.blue, opacity: kl }}>TOP 10</div>
      {Array.from({ length: n }, (_, i) => {
        const k = ramp(f, i * 1.2, i * 1.2 + 6);
        const top10 = i < 10, me = i === 12;
        return (
          <div key={i} style={{ position: "absolute", left: xi(i), top: py, width: box, height: box, borderRadius: 10, boxSizing: "border-box",
            background: top10 ? C.ink : me ? `rgba(0,93,200,${0.12 + 0.88 * kh})` : "transparent",
            border: top10 ? "none" : `3px solid ${me && kh > 0.5 ? C.blue : "rgba(0,28,60,0.45)"}`,
            boxShadow: me && kh > 0 ? `0 0 ${30 * kh}px rgba(0,93,200,0.6)` : top10 ? "0 6px 14px rgba(0,20,50,0.25)" : "none",
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SHOUT, fontSize: 36, color: top10 || (me && kh > 0.5) ? C.white : C.ink,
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
            <div style={{ fontFamily: SHOUT, fontSize: 150, lineHeight: 0.9, color: C.blue }}>#13</div>
            <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 26, letterSpacing: "0.12em", color: C.red }}>OUT OF THE TOP 10</div>
          </div>
          <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 56, letterSpacing: "0.02em", color: C.ink, marginTop: 10 }}>JENSEN HUANG</div>
          <div style={{ fontFamily: VOICE, fontWeight: 700, fontSize: 30, letterSpacing: "0.06em", color: "#3B4C66", marginTop: 6 }}>NET WORTH <span style={{ fontFamily: SHOUT, fontSize: 44, color: C.ink, letterSpacing: "0.02em" }}>$131.9B</span></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: x0, top: py + box + 104 + 350, fontFamily: VOICE, fontWeight: 700, fontSize: 19, letterSpacing: "0.08em", color: "rgba(0,28,60,0.55)", opacity: kh }}>SOURCE: FORBES REAL-TIME BILLIONAIRES LIST, DEC 3, 2026</div>
    </>
  );
};
