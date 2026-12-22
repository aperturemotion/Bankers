// @ts-nocheck
// V46 S3 — CALENDAR (sentence 2, "Buffett died on December 1."). Timur, 2026-12-22, with a photo of a spiral wall calendar
// (ref/timur_calendar_ref.png): "use this type of calendar for the video. And then on the first, put like a RIP … grave that emerges out
// of the number 1 and has some … bell sound … And you can zoom in a little bit on the first of December."
// A white spiral wall calendar page, front-on: the wire hanger and the ring binding at the top, "December" bold with "2026" light beside
// it, the dark weekday bar with Sun in red, the real December 2026 grid (the 1st is a Tuesday; Sundays in red; November 29–30 and January
// 1–2 greyed), thin grid lines, a soft window shadow across the page. The page is still; the CAMERA pushes in on the 1 (feather ease) as
// "December 1" is said, and a small RIP headstone rises out of the 1's cell like out of the ground; the bell tolls as it lands.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rFeather, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { sen, wf } from "./bc";
import { VOICE } from "./fonts";

// ── geometry (stage-local px; the stage sits 110 px lower than the frame) ──
export const CAL = (() => {
  const w = 880, h = 900, x = 540, y = 380;
  const gx = 34, colW = (w - 2 * gx) / 7, gy = 300, rowH = 112;
  return { w, h, x, y, left: x - w / 2, gx, colW, gy, rowH, yT: y + gy + rowH };
})();
const T = (() => {
  const s = sen("calendar", 0), dec = wf("calendar", "December", 0);
  return { s: s.at, dec, rise: { a: dec + 8, b: dec + 22 } };
})();
export const calT = T;
// the real December 2026: the 1st is a Tuesday (column 2), 31 days → 5 weeks
const CELLS = Array.from({ length: 35 }, (_, i) => {
  const day = i - 1, r = Math.floor(i / 7), c = i % 7;
  if (day < 1) return { r, c, n: 29 + i, other: true };
  if (day > 31) return { r, c, n: day - 31, other: true };
  return { r, c, n: day, other: false };
});
const C1 = { r: 0, c: 2 };
export const DEC1 = { x: CAL.left + CAL.gx + (C1.c + 0.5) * CAL.colW, y: CAL.y + CAL.gy + (C1.r + 0.5) * CAL.rowH };
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const CAL_BUILD = { head: T.s - 14, week: T.s - 11, wave: T.s - 9, ring: T.dec };
export const calendarCamWindows = () => [{ a: T.dec - 4, b: T.dec + 30 }];
export const calendarSfx = () => [
  { job: "bell", a: T.rise.b - 1, vol: 1 }   // the toll lands with the stone
];
const RED = "#D9343B", INK = "#161616", GRID = "#D6D6D6";
const RINGS = 24;

const Binding = ({ w }) => {
  // the wire hanger, then a row of double-loop rings through punched holes along the top edge
  const pitch = (w - 120) / (RINGS - 1);
  const rings = Array.from({ length: RINGS }, (_, i) => 60 + i * pitch).filter((x) => Math.abs(x - w / 2) > 34);
  return (
    <svg width={w} height={120} viewBox={`0 0 ${w} 120`} style={{ position: "absolute", left: 0, top: -64, overflow: "visible" }}>
      {/* the hanger: a wire triangle from the binding to a nail above the centre */}
      <path d={`M ${w / 2 - 58} 66 L ${w / 2} 6 L ${w / 2 + 58} 66`} fill="none" stroke="#1A1A1A" strokeWidth={4} strokeLinejoin="round" />
      <circle cx={w / 2} cy={6} r={6} fill="#3A3A3A" />
      <path d={`M ${w / 2 - 40} 66 Q ${w / 2} 40 ${w / 2 + 40} 66`} fill="none" stroke="#1A1A1A" strokeWidth={4} />
      {rings.map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={88} rx={6.5} ry={5} fill="#0D0D0D" opacity={0.85} />
          <path d={`M ${x - 4} 89 C ${x - 6} 62, ${x + 9} 52, ${x + 6} 74`} fill="none" stroke="#151515" strokeWidth={4.2} strokeLinecap="round" />
          <path d={`M ${x - 3.4} 86 C ${x - 4.8} 66, ${x + 6} 58, ${x + 4.6} 72`} fill="none" stroke="#8C8C8C" strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
        </g>
      ))}
    </svg>
  );
};

// the headstone: rounded top, a darker engraved RIP and a thin ground line of grass at its foot
const Stone = ({ w, h }) => (
  <svg width={w} height={h + 14} viewBox={`0 0 ${w} ${h + 14}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <linearGradient id="calStone" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B9BEC4" />
        <stop offset="55%" stopColor="#8E949B" />
        <stop offset="100%" stopColor="#6B7178" />
      </linearGradient>
    </defs>
    <path d={`M 0 ${h} L 0 ${w * 0.48} A ${w / 2} ${w * 0.48} 0 0 1 ${w} ${w * 0.48} L ${w} ${h} Z`} fill="url(#calStone)" stroke="#5B6066" strokeWidth={2} />
    <path d={`M 6 ${h - 2} L 6 ${w * 0.5} A ${w / 2 - 6} ${w * 0.44} 0 0 1 ${w - 6} ${w * 0.5}`} fill="none" stroke="#D4D8DC" strokeWidth={1.4} opacity={0.6} />
    <text x={w / 2} y={h * 0.6} textAnchor="middle" fontFamily={VOICE} fontWeight={800} fontSize={w * 0.34} fill="#4A4F55" letterSpacing={1}>RIP</text>
    <text x={w / 2} y={h * 0.6 + 1.5} textAnchor="middle" fontFamily={VOICE} fontWeight={800} fontSize={w * 0.34} fill="#D7DBDF" opacity={0.35} letterSpacing={1}>RIP</text>
  </svg>
);

export const BcCalendar: React.FC<any> = ({ at, end }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const C = CAL;
  // the camera's push-in on the 1 (the page itself never moves): fast start, feather landing
  const push = rFeather(f, T.dec - 4, T.dec + 34);
  const Z = 1 + 0.21 * push;  // "zoom in a little bit on the first of December" (the page stays whole across the frame)
  const fx = 540, fy = DEC1.y;   // about the centre line, at the first week
  const rise = rFeather(f, T.rise.a, T.rise.b);
  const tint = rInOut(f, T.dec - 2, T.dec + 8);
  const cellX = C.gx + C1.c * C.colW, cellY = C.gy + C1.r * C.rowH;
  const SW = 74, SH = 88;
  return (
    <PlaceRoot>
      <div data-probe-object="the December 2026 wall calendar" style={{ position: "absolute", inset: 0, transformOrigin: `${fx}px ${fy}px`,
        transform: `translate3d(0px, ${((860 - fy) * 0.3 * push).toFixed(2)}px, 0px) scale(${Z.toFixed(5)})` }}>
        <div style={{ position: "absolute", left: C.left, top: C.y, width: C.w, height: C.h, borderRadius: 6, background: "#FFFFFF",
          boxShadow: "0 30px 70px rgba(0,8,24,0.45), 0 6px 16px rgba(0,8,24,0.3)" }}>
          {/* the page */}
          <div style={{ position: "absolute", left: 46, top: 108, fontFamily: VOICE, fontWeight: 800, fontSize: 112, lineHeight: 1, letterSpacing: -2, color: INK }}>December</div>
          <div style={{ position: "absolute", right: 50, top: 126, fontFamily: VOICE, fontWeight: 400, fontSize: 88, lineHeight: 1, letterSpacing: -1, color: "#5A5A5A" }}>2026</div>
          <div style={{ position: "absolute", left: C.gx, top: C.gy - 66, width: C.w - 2 * C.gx, height: 62, background: "#2A2A2A", borderRadius: 3 }} />
          {WEEK.map((w, c) => (
            <div key={w} style={{ position: "absolute", left: C.gx + c * C.colW, width: C.colW, top: C.gy - 50, textAlign: "center", fontFamily: VOICE, fontWeight: 700,
              fontSize: 30, lineHeight: 1, color: c === 0 ? "#FF5A5F" : "#F2F2F2" }}>{w}</div>
          ))}
          <svg width={C.w} height={C.h} style={{ position: "absolute", left: 0, top: 0 }}>
            {Array.from({ length: 6 }, (_, r) => <line key={`h${r}`} x1={C.gx} x2={C.w - C.gx} y1={C.gy + r * C.rowH} y2={C.gy + r * C.rowH} stroke={GRID} strokeWidth={2} />)}
            {Array.from({ length: 8 }, (_, c) => <line key={`v${c}`} y1={C.gy} y2={C.gy + 5 * C.rowH} x1={C.gx + c * C.colW} x2={C.gx + c * C.colW} stroke={GRID} strokeWidth={2} />)}
            <rect x={cellX + 1} y={cellY + 1} width={C.colW - 2} height={C.rowH - 2} fill="#E9EEF5" opacity={tint} />
          </svg>
          {CELLS.map((k, i) => (
            <div key={i} style={{ position: "absolute", left: C.gx + k.c * C.colW + 14, top: C.gy + k.r * C.rowH + 12, fontFamily: VOICE, fontWeight: 700,
              fontSize: 44, lineHeight: 1, letterSpacing: -1, color: k.other ? "#C4C4C4" : k.c === 0 ? RED : INK }}>{k.n}</div>
          ))}
          {/* the headstone rising out of the 1's cell, clipped at the cell's floor (a thin strip of grass) */}
          <div style={{ position: "absolute", left: cellX + 1, top: cellY + 1, width: C.colW - 2, height: C.rowH - 4, overflow: "hidden" }}>
            {rise > 1e-3 && (
              <div style={{ position: "absolute", left: C.colW - SW - 6, top: C.rowH - 8 - SH + (SH + 6) * (1 - rise), width: SW, height: SH }}>
                <Stone w={SW} h={SH} />
              </div>
            )}
            <div style={{ position: "absolute", left: C.colW - SW - 16, width: SW + 22, bottom: 0, height: 9, borderRadius: "10px 10px 0 0", opacity: clamp01(rise * 3),
              background: "linear-gradient(180deg, #5E8B47 0%, #3E6A2E 100%)" }} />
          </div>
          {/* a soft window shadow across the page (no motion) */}
          <div style={{ position: "absolute", inset: 0, borderRadius: 6, pointerEvents: "none",
            background: "linear-gradient(118deg, rgba(0,20,50,0) 52%, rgba(0,20,50,0.07) 62%, rgba(0,20,50,0) 70%, rgba(0,20,50,0.05) 82%, rgba(0,20,50,0) 90%)" }} />
          <Binding w={C.w} />
        </div>
      </div>
    </PlaceRoot>
  );
};
