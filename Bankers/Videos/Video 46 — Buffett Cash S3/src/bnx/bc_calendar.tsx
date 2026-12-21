// @ts-nocheck
// V46 S3 — CALENDAR (sentence 2, "Buffett died on December 1."). Timur, 2026-12-21 night: "use a different calendar … more modern
// looking. Don't make it a 3D calendar … a little more high quality." A FLAT month page like a clean planner / app card: DECEMBER 2026,
// the weekday row and the real December 2026 grid (Dec 1 2026 is a Tuesday), built in place — the header settles, the weekday row, the
// cells in a quick diagonal wave; a dot draws the rule under the first week and stops under the 1; on "December 1" the 1 is
// filled in logo blue and a fine light-blue ring draws round it. No stand, no tilt; a soft shadow; the card's slow push and float come
// from bc_flow's IDLE (shared with the thread so the rule stays on the card).
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { sen, wf } from "./bc";
import { FlatCard, INKB, THREAD, settle, txt } from "./bc_flow";

// ── geometry (stage-local px). The thread runs under the first week at yT, the same height as the 10-Q's rule. ──
export const CAL = (() => {
  const w = 800, h = 800, x = 540, yT = 700;
  const gx = 40, colW = (w - 2 * gx) / 7, gy = 196, rowH = 112;
  const y = yT - (gy + rowH);
  return { w, h, x, y, left: x - w / 2, gx, colW, gy, rowH, yT };
})();
const T = (() => {
  const s = sen("calendar", 0), dec = wf("calendar", "December", 0);
  return { s: s.at, dec };
})();
export const calT = T;
// the real December 2026: the 1st is a Tuesday (column 2), 31 days; November 29–30 and January 1–2 fill the first and last weeks
const CELLS = Array.from({ length: 35 }, (_, i) => {
  const day = i - 1, r = Math.floor(i / 7), c = i % 7;
  if (day < 1) return { r, c, n: 29 + i, other: true };
  if (day > 31) return { r, c, n: day - 31, other: true };
  return { r, c, n: day, other: false };
});
export const DEC1 = { x: CAL.left + CAL.gx + 2.5 * CAL.colW, y: CAL.y + CAL.gy + CAL.rowH / 2 };
const WEEK = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
// the build: header, weekday row and the cells' wave as the push lands; the 1 on its word
export const CAL_BUILD = { head: T.s - 14, week: T.s - 11, wave: T.s - 9, ring: T.dec };
/** the dive into the card's white paper (Composition's MV.calFil): the print fades first, so only the paper grows into the white void */
export const CAL_DIVE = T.dec + 17;
export const calendarCamWindows = () => [];
export const calendarSfx = () => [
  { job: "label", a: T.dec - 2, b: T.dec + 8, vol: 0.35 }
];
export const BcCalendar: React.FC<any> = ({ at, end }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const C = CAL;
  const fill = rOut(f, T.dec - 3, T.dec + 7);
  const ring = rInOut(f, T.dec + 1, T.dec + 17);
  const R1 = 42, R2 = 53;
  const cx = DEC1.x - C.left, cy = DEC1.y - C.y;
  const rule = rInOut(f, CAL_BUILD.wave + 2, T.dec - 2), ry = C.gy + C.rowH, rx = cx * rule;
  return (
    <PlaceRoot>
      <div data-probe-object="the December 2026 calendar card" style={{ position: "absolute", inset: 0 }}>
        <FlatCard x={C.x} y={C.y} w={C.w} h={C.h} r={34} bg="linear-gradient(180deg, #FFFFFF 0%, #F2F6FB 100%)">
          <div style={{ position: "absolute", inset: 0, opacity: 1 - rInOut(f, CAL_DIVE - 1, CAL_DIVE + 5) }}>
          <div style={{ ...txt(64, "#00244D", { weight: 800, track: 1 }), left: 48, top: 58, ...settle(f, CAL_BUILD.head, 10, 12) }}>
            DECEMBER <span style={{ fontWeight: 300, color: INKB }}>2026</span>
          </div>
          {WEEK.map((w, c) => (
            <div key={w} style={{ ...txt(21, c === 0 || c === 6 ? "#9AA9BE" : "#6F819B", { weight: 700, track: 2.5, align: "center" }), left: C.gx + c * C.colW, width: C.colW, top: 156, ...settle(f, CAL_BUILD.week + c * 0.7, 9, 8) }}>{w}</div>
          ))}
          {CELLS.map((k, i) => {
            const t = CAL_BUILD.wave + (k.r + k.c) * 1.1;
            const col = k.other ? "#C3CDDA" : k.c === 0 || k.c === 6 ? "#5E7391" : "#14335C";
            return (
              <div key={i} style={{ position: "absolute", left: C.gx + k.c * C.colW, top: C.gy + k.r * C.rowH, width: C.colW, height: C.rowH, ...settle(f, t, 9, 9) }}>
                {k.r > 1 && <div style={{ position: "absolute", left: 10, right: 10, top: 0, height: 1.5, background: "#E3EAF3" }} />}
                <div style={{ ...txt(38, col, { weight: 500, align: "center" }), left: 0, width: C.colW, top: C.rowH / 2 - 19 }}>{k.n}</div>
              </div>
            );
          })}
          <svg width={C.w} height={C.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs>
              <radialGradient id="calShine" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.3} />
                <stop offset="60%" stopColor="#ffffff" stopOpacity={0} />
              </radialGradient>
            </defs>
            {fill > 1e-3 && (
              <g opacity={clamp01(fill)} transform={`translate(${cx} ${cy}) scale(${(0.86 + 0.14 * fill).toFixed(4)})`}>
                <circle r={R1} fill={INKB} />
                <circle r={R1} fill="url(#calShine)" />
              </g>
            )}
            {/* the rule under the first week, drawn by a travelling dot that stops under the 1 (was the stage thread) */}
            {rule > 1e-3 && <line x1={0} y1={ry} x2={rx} y2={ry} stroke={INKB} strokeWidth={2.6} strokeLinecap="round" opacity={0.85} />}
            {rule > 1e-3 && rule < 1 - 1e-3 && <circle cx={rx} cy={ry} r={6} fill={INKB} />}
            {ring > 1e-3 && (
              <circle cx={cx} cy={cy} r={R2} fill="none" stroke={THREAD} strokeWidth={3} pathLength={1} strokeDasharray="1 1"
                strokeDashoffset={1 - ring} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
            )}
          </svg>
          {fill > 1e-3 && <div style={{ ...txt(38, "#FFFFFF", { weight: 700, align: "center" }), left: cx - 50, width: 100, top: cy - 19, opacity: clamp01(fill) }}>1</div>}
          </div>
        </FlatCard>
      </div>
    </PlaceRoot>
  );
};
