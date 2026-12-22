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
import { clamp01, rGlide, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { sen, wf } from "./bc";
import { SERIF, VOICE } from "./fonts";

// ── geometry (stage-local px; the stage sits 110 px lower than the frame) ──
export const CAL = (() => {
  const w = 880, h = 900, x = 540, y = 380;
  const gx = 34, colW = (w - 2 * gx) / 7, gy = 300, rowH = 112;
  return { w, h, x, y, left: x - w / 2, gx, colW, gy, rowH, yT: y + gy + rowH };
})();
const T = (() => {
  const s = sen("calendar", 0), dec = wf("calendar", "December", 0);
  // ★ 5th note (Timur, 2026-12-22): "the RIP should stay up for a little bit longer, and the animation plays too long … it should stay
  // until 316": the ground breaks on "died" (258), the stone is up and settled by ≈ 298, then everything HOLDS still until STONE_HOLD
  const d = wf("calendar", "died", 0);
  return { s: s.at, dec, died: d, shake: { a: d, b: d + 38 }, crack: { a: d, b: d + 9 }, burst: { a: d + 3, b: d + 28 },
    mound: { a: d + 2, b: d + 18 }, rise: { a: d + 5, b: d + 40 }, bloom: { a: d + 30, b: d + 43 } };   // ★ 7th note: "a little bit longer"
})();
export const calT = T;
export const STONE_HOLD = 316;   // Timur: the scene stands until frame 316; only then does the hand-over start
const CAM1Y = 790;   // where the 1's cell lands in the stage (≈ y 900 on screen: the white bubble grows out of the stone there)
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
export const calendarCamWindows = () => [];   // the page is static (Timur, 2nd Dec 22 note): no camera move, no whoosh
export const calendarSfx = () => [
  { job: "unearth", a: T.shake.a, vol: 1 }   // ★ 5th note: "more of an out the ground sound instead of like that ding, the bell": earth breaking and the stone pushing up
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

// ★ Timur, 2026-12-22 (second note, with ref/timur_rip_ref.png): "a darker color of gray for that rip … It should look like this … more of
// uneven circular edge at the top … more of a design … bigger … come out of the calendar … just come out of the ground … some crumbling
// sound effect. It should shake a little bit. The ground should shake, and then dirt should come out, and then it should come out."
// A granite headstone: dark speckled grey, an uneven rounded top, a carved bevel, R.I.P. cut in a serif; a dirt mound at its foot with
// a few white daisies, as in his picture.
// ★ 7th note (Timur, 2026-12-22): "level and completely on the number 1 section … over the number 1, not to the right of it … covers the 1
// completely": the stone is CENTRED in the 1's cell, upright, and fills it, with full shoulders so its corner hides the numeral
const STONE = { w: 106, h: 104, top: 4 };
const Stone = ({ w, h }) => {
  const r = h * 0.3;
  // the top: a level, even arch with full shoulders (the numeral sits in the cell's top-left corner) and two small chips
  const top = `M 0 ${h} L 0 ${r} C 0 ${r * 0.24} ${w * 0.17} 0 ${w * 0.46} 0 L ${w * 0.5} 1.2 L ${w * 0.54} 0 C ${w * 0.83} 0 ${w} ${r * 0.24} ${w} ${r} L ${w - 1.2} ${r + 7} L ${w} ${r + 13} L ${w} ${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="gsBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6E7378" />
          <stop offset="45%" stopColor="#555A5F" />
          <stop offset="100%" stopColor="#3A3E42" />
        </linearGradient>
        <filter id="gsGrain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.13  0 0 0 0 0.14  0 0 0 -1.6 1.05" result="dark" />
          <feComposite in="dark" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="gsFleck" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="3" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.86  0 0 0 0 0.88  0 0 0 0 0.9  0 0 0 -9 5.2" result="light" />
          <feComposite in="light" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="gsCut"><feOffset dx="-1.4" dy="-1.6" in="SourceAlpha" result="o" /><feFlood floodColor="#1E2124" /><feComposite in2="o" operator="in" result="s" /><feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <path d={top} fill="url(#gsBody)" />
      <path d={top} fill="#000" filter="url(#gsGrain)" opacity={0.55} />
      <path d={top} fill="#fff" filter="url(#gsFleck)" opacity={0.35} />
      {/* the carved bevel: a lit upper-left edge, a shaded right side */}
      <path d={top} fill="none" stroke="#B8BDC2" strokeWidth={3} opacity={0.5} transform={`translate(2 2) scale(${(w - 4) / w} ${(h - 2) / h})`} />
      <rect x={w - 14} y={r} width={14} height={h - r} fill="#2F3337" opacity={0.35} />
      <text x={w / 2} y={h * 0.45} textAnchor="middle" fontFamily={SERIF} fontSize={w * 0.27} letterSpacing={w * 0.012} fill="#2C3034" filter="url(#gsCut)">R.I.P.</text>
    </svg>
  );
};
// a deterministic dirt clump cloud: thrown up out of the crack, falling back under gravity
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const CLUMPS = Array.from({ length: 34 }, (_, i) => ({ t0: rnd(i, 1) * 0.7, x0: (rnd(i, 2) - 0.5) * 60, vx: (rnd(i, 3) - 0.5) * 5, vy: -(4 + rnd(i, 4) * 7), s: 2.5 + rnd(i, 5) * 5,
  c: ["#3A2716", "#4E3520", "#5E432A", "#2C1E12"][i % 4] }));
const Dirt = ({ f, cx, gy }) => {
  const d = T.burst.b - T.burst.a;
  return (
    <svg width={880} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      {CLUMPS.map((c, i) => {
        const t = f - (T.burst.a + c.t0 * d);
        if (t < 0) return null;
        const x = cx + c.x0 + c.vx * t, y = gy + c.vy * t + 0.42 * t * t;
        if (y > gy + 6) return null;
        return <ellipse key={i} cx={x} cy={y} rx={c.s * 0.6} ry={c.s * 0.48} transform={`rotate(${(i * 37) % 180} ${x} ${y})`} fill={c.c} />;
      })}
    </svg>
  );
};
const Mound = ({ w, p }) => (
  <svg width={w} height={90} viewBox={`0 0 ${w} 90`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <radialGradient id="mdG" cx="50%" cy="20%" r="80%"><stop offset="0%" stopColor="#5C4029" /><stop offset="60%" stopColor="#3B2818" /><stop offset="100%" stopColor="#24180E" /></radialGradient>
      <filter id="mdN" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="11" /><feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.06  0 0 0 0 0.03  0 0 0 -2 1.2" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    </defs>
    <g transform={`translate(${w / 2} 90) scale(${(0.35 + 0.65 * p).toFixed(3)} ${p.toFixed(3)}) translate(${-w / 2} -90)`}>
      <path d={`M 0 90 C ${w * 0.08} 52 ${w * 0.22} 30 ${w * 0.36} 26 C ${w * 0.46} 18 ${w * 0.58} 22 ${w * 0.66} 28 C ${w * 0.8} 34 ${w * 0.92} 56 ${w} 90 Z`} fill="url(#mdG)" />
      <path d={`M 0 90 C ${w * 0.08} 52 ${w * 0.22} 30 ${w * 0.36} 26 C ${w * 0.46} 18 ${w * 0.58} 22 ${w * 0.66} 28 C ${w * 0.8} 34 ${w * 0.92} 56 ${w} 90 Z`} fill="#000" filter="url(#mdN)" opacity={0.6} />
    </g>
  </svg>
);
const Daisy = ({ x, y, s, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({ length: 10 }, (_, k) => <ellipse key={k} cx={0} cy={-9} rx={3.2} ry={8} fill="#FBFBF8" stroke="#D8D8D0" strokeWidth={0.6} transform={`rotate(${k * 36})`} />)}
    <circle r={4.6} fill="#E8B923" />
  </g>
);
const Flowers = ({ w, p }) => p <= 1e-3 ? null : (
  <svg width={w} height={90} viewBox={`0 0 ${w} 90`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${w / 2} 60) scale(${p.toFixed(3)}) translate(${-w / 2} -60)`}>
      {[[-46, 40, -30], [-28, 30, -12], [-6, 36, 8], [16, 28, 20], [34, 38, 34], [-16, 50, -4], [8, 52, 14]].map(([dx, dy, a], k) => (
        <path key={k} d={`M ${w / 2 + dx * 0.3} 70 Q ${w / 2 + dx * 0.6} ${dy + 14} ${w / 2 + dx} ${dy}`} stroke="#3E7A2C" strokeWidth={3} fill="none" />
      ))}
      {[[-30, 58, -40], [30, 60, 40], [-8, 62, -10], [12, 54, 25]].map(([dx, dy, a], k) => (
        <ellipse key={k} cx={w / 2 + dx} cy={dy} rx={12} ry={5} fill="#4C8C34" transform={`rotate(${a} ${w / 2 + dx} ${dy})`} />
      ))}
      <Daisy x={w / 2 - 46} y={40} s={1.15} rot={10} />
      <Daisy x={w / 2 - 6} y={34} s={1.3} rot={-8} />
      <Daisy x={w / 2 + 34} y={38} s={1.1} rot={22} />
      <Daisy x={w / 2 + 14} y={52} s={0.95} rot={4} />
      <circle cx={w / 2 - 24} cy={50} r={4} fill="#F2C430" /><circle cx={w / 2 + 48} cy={50} r={3.6} fill="#F2C430" />
    </g>
  </svg>
);

export const BcCalendar: React.FC<any> = ({ at, end }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const C = CAL;
  // ★ the page holds ONE place the whole scene (Timur: "it shouldn't be like that. It should just be at a certain location")
  const K = 0.86, PT = 470;
  // ★ 3rd note: "zoom in to number 1 a little bit closer, like the actual camera zooms in": ONE glide of the camera in onto the 1's cell
  // (the page itself stays where it is), landing with the cell a little above the frame's centre
  const PX = 540 + (DEC1.x - CAL.left - C.w / 2) * K, PY = PT + (DEC1.y - CAL.y) * K;
  const zq = rGlide(f, T.died - 1, T.died + 42), Z = 1 + 0.45 * zq;
  const QX = PX + (540 - PX) * zq, QY = PY + (CAM1Y - PY) * zq;
  // the ground shake: a quick tremor that dies away, then a small bump as the stone lands
  const amp = 5 * (1 - rGlide(f, T.shake.a, T.shake.b)) * (f >= T.shake.a ? 1 : 0) + 3 * (1 - rGlide(f, T.rise.b, T.rise.b + 8)) * (f >= T.rise.b ? 1 : 0);
  const sx = amp * Math.sin(f * 2.1), sy = amp * 0.6 * Math.cos(f * 2.9);
  const tint = rInOut(f, T.died, T.died + 10);
  const cellX = C.gx + C1.c * C.colW, cellY = C.gy + C1.r * C.rowH;
  const cx = cellX + C.colW / 2, gy = cellY + C.rowH - 2;     // the "ground": the cell's own bottom line, dead centre of the 1's cell
  const rise = rGlide(f, T.rise.a, T.rise.b);
  const wob = (1 - rise) * (f >= T.rise.a ? 1 : 0) * 2.2 * Math.sin(f * 3.3);
  const mound = rGlide(f, T.mound.a, T.mound.b);
  const crack = rGlide(f, T.crack.a, T.crack.b);
  const MW = C.colW + 6, FW = 150;   // the mound is as wide as the cell; the flowers keep their drawing size
  return (
    <PlaceRoot>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0px 0px", transform: `translate(${QX.toFixed(2)}px, ${QY.toFixed(2)}px) scale(${Z.toFixed(5)}) translate(${(-PX).toFixed(2)}px, ${(-PY).toFixed(2)}px)` }}>
      <div data-probe-object="the December 2026 wall calendar" style={{ position: "absolute", left: 540 - C.w / 2, top: PT, width: C.w, height: C.h, transformOrigin: "50% 0%",
        transform: `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0px) scale(${K})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: C.w, height: C.h, borderRadius: 6, background: "#FFFFFF",
          boxShadow: "0 30px 70px rgba(0,8,24,0.45), 0 6px 16px rgba(0,8,24,0.3)" }}>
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
            {/* the paper cracks under the 1 before the ground breaks */}
            {crack > 0 && [[-48, -30], [-20, -52], [14, -46], [44, -26], [60, -6], [-62, -8]].map(([dx, dy], k) => (
              <path key={k} d={`M ${cx} ${gy} l ${(dx * 0.45 * crack).toFixed(1)} ${(dy * 0.4 * crack).toFixed(1)} l ${(dx * 0.55 * crack).toFixed(1)} ${(dy * 0.6 * crack).toFixed(1)}`}
                stroke="#3A2A1C" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.8} />
            ))}
          </svg>
          {CELLS.map((k, i) => (
            <div key={i} style={{ position: "absolute", left: C.gx + k.c * C.colW + 14, top: C.gy + k.r * C.rowH + 12, fontFamily: VOICE, fontWeight: 700,
              fontSize: 44, lineHeight: 1, letterSpacing: -1, color: k.other ? "#C4C4C4" : k.c === 0 ? RED : INK }}>{k.n}</div>
          ))}
          <div style={{ position: "absolute", inset: 0, borderRadius: 6, pointerEvents: "none",
            background: "linear-gradient(118deg, rgba(0,20,50,0) 52%, rgba(0,20,50,0.07) 62%, rgba(0,20,50,0) 70%, rgba(0,20,50,0.05) 82%, rgba(0,20,50,0) 90%)" }} />
          <Binding w={C.w} />
        </div>
        {/* the grave, out of the page: the stone pushes up from behind the mound (clipped at the ground line), the mound and flowers in front */}
        <div style={{ position: "absolute", left: cx - STONE.w / 2 - 20, top: cellY + STONE.top - 40, width: STONE.w + 40, height: gy - cellY - STONE.top + 40, overflow: "hidden" }}>
          {rise > 1e-3 && (
            <div style={{ position: "absolute", left: 20 + wob, top: 40 + (STONE.h + 10) * (1 - rise), width: STONE.w, height: STONE.h,
              filter: "drop-shadow(0 10px 14px rgba(0,8,24,0.35))" }}>
              <Stone w={STONE.w} h={STONE.h} />
            </div>
          )}
        </div>
        {mound > 1e-3 && <div style={{ position: "absolute", left: cx - MW / 2, top: gy + 2 - 90, width: MW, height: 90, transformOrigin: "50% 100%", transform: "scale(1, 0.5)" }}><Mound w={MW} p={mound} /></div>}
        <div style={{ position: "absolute", left: cx - FW / 2, top: gy + 14 - 90, width: FW, height: 90, transformOrigin: "50% 75%", transform: "scale(0.55)" }}><Flowers w={FW} p={rGlide(f, T.bloom.a, T.bloom.b)} /></div>
        <Dirt f={f} cx={cx} gy={gy + 8} />
      </div>
      </div>
    </PlaceRoot>
  );
};
