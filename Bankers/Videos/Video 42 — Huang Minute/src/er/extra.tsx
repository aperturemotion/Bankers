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
  const push = 1 + 0.05 * lin(f, 0, len);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${push})`, transformOrigin: "50% 50%" }}>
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
        <div style={{ position: "absolute", left: 0, right: 0, top: base + 120, textAlign: "center", fontFamily: SHOUT, fontSize: 150, color: C.white, opacity: ramp(f, drawAt + drawLen, drawAt + drawLen + 5), transform: `scale(${1.25 - 0.25 * ramp(f, drawAt + drawLen, drawAt + drawLen + 5)})` }}>
          <span style={{ background: C.red, padding: "0 28px", borderRadius: 8 }}>−25%</span>
        </div>
      )}
    </div>
  );
};

/** THE LIST: ranks 8–13 drop in one by one; the line under 10 draws; rank 13 lights as Huang's (Forbes real-time, Dec 3, 2026). */
export const RankList = ({ f, y = 960, rowH = 128, lineAt = 10, litAt = 18 }) => {
  const ranks = [8, 9, 10, 11, 12, 13];
  const y0 = y - (ranks.length * rowH) / 2;
  const kl = ramp(f, lineAt, lineAt + 6);
  const kh = ramp(f, litAt, litAt + 6);
  return (
    <>
      <div style={{ position: "absolute", left: 140, top: y0 - 110, fontFamily: VOICE, fontWeight: 800, fontSize: 40, letterSpacing: "0.14em", color: C.blue, opacity: ramp(f, 0, 5) }}>FORBES · RICHEST PEOPLE</div>
      {ranks.map((r, i) => {
        const at = i * 1.6;
        const k = ramp(f, at, at + 5);
        const me = r === 13;
        const yy = y0 + i * rowH + (r > 10 ? 40 : 0);
        return (
          <div key={r} style={{ position: "absolute", left: 140, width: 800, top: yy, height: rowH - 18, display: "flex", alignItems: "center", gap: 36, opacity: k * (r > 10 && !me ? 0.55 : 1), transform: `translateX(${(1 - k) * 80}px)` }}>
            <div style={{ fontFamily: SHOUT, fontSize: 96, width: 140, color: me && kh > 0 ? C.blue : C.ink, textAlign: "right" }}>{r}</div>
            <div style={{ flex: 1, height: 64, borderRadius: 8, background: me ? `rgba(0,93,200,${0.15 + 0.85 * kh})` : "rgba(0,28,60,0.12)", display: "flex", alignItems: "center", paddingLeft: 28, fontFamily: VOICE, fontWeight: 800, fontSize: 40, letterSpacing: "0.04em", color: C.white }}>
              {me && <span style={{ opacity: kh }}>JENSEN HUANG</span>}
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 120, top: y0 + 3 * rowH + 2, width: 840 * kl, height: 6, background: C.red }} />
      <div style={{ position: "absolute", right: 130, top: y0 + 3 * rowH - 52, fontFamily: VOICE, fontWeight: 800, fontSize: 32, letterSpacing: "0.12em", color: C.red, opacity: kl }}>TOP 10</div>
    </>
  );
};
