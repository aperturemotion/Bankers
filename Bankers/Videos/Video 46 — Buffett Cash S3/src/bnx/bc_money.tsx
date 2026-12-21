// @ts-nocheck
// V46 S3 rev "one flowing film" (builder MONEY, 2026-12-21 night) — shared helpers for the money places.
// Timur: "The money … You don't need it to be on a platform. It can just be a stack of money." So:
//  • calmStraps — bc.colStraps without the landing bounce: a strap eases down onto the course below (decelerating to rest,
//    fully opaque within 2 frames) and is then perfectly still. Nothing bounces, nothing pops.
//  • SoftContact — the soft contact shadow a stack standing on the plain ground casts (no plinth, no tray, no base).
//  • flat 2-D build-in-place pieces in the reference's grammar (a dot that draws a rule, a small caps label that settles,
//    a figure that counts, a progress bar that fills and ticks), in the Bankers palette.
import React from "react";
import { clamp01, rOut, rInOut } from "./anim";
import { worldScr } from "./tk_rig";
import { CB, FY, bundlesOf, cashFace } from "./bc";
import { CB_SLOT } from "./bc";
import { cashXf } from "./sales_cash";
import { SHOUT, VOICE } from "./fonts";

export const BLUE = { logo: "#005DC8", light: "#7FB4F2", soft: "#BFD8F5", ink: "#EFF5FB", steel: "#8FA9C8", navy: "#00244D", track: "rgba(127,180,242,0.22)" };

// ── calm $100 straps (same data shape as bc.colStraps, so bc.Straps / colCorners draw them) ───────────────────────────
const bMemo = new Map();
export const calmStraps = (c, g) => {
  const T = CB.H * (c.kh ?? 1), per = c.per ?? 2, n = per * c.courses;
  if (!bMemo.has(c.seed)) bMemo.set(c.seed, bundlesOf(400, c.seed));
  const B = bMemo.get(c.seed);
  const out = [];
  for (let i = 0; i < n; i++) {
    const b = B[i], course = Math.floor(i / per), z = c.z + (per === 2 ? (i % 2 ? CB_SLOT : -CB_SLOT) : 0) + b.dz;
    const rest = c.base - (course + 0.5) * T;
    const L = c.land ? c.land(i) : -1e4, fly = c.fly ?? 14;
    if (g < L - fly) continue;
    let y = rest, yaw = b.yaw, tx = 0, tz = 0, op = 1;
    const landed = g >= L;
    if (!landed) {
      // u: 1 at the start of the descent → 0 at rest; eased so it glides in and settles (no impact, no rebound)
      const u = 1 - rInOut(g, L - fly, L);
      y = rest - (c.h ?? 70) * u;
      yaw += 0.5 * b.turn * u;
      tx = 0.5 * b.tx * u;
      tz = 0.5 * b.tz * u;
      op = rOut(g, L - fly, L - fly + Math.min(2, fly)); // opaque within 2 f: crisp in any still
    }
    out.push({ key: `${c.key}_${i}`, i, course, x: cashXf([c.x + b.dx, y, z], yaw + (c.yaw ?? 0), c.kh ?? 1, tx, tz), landed, op, b, kh: c.kh ?? 1, L, rest });
  }
  for (const s of out) {
    const up = out.find((q) => q.i === s.i + per && q.landed && g - q.L >= 6);
    s.face = !up;
    const un = out.find((q) => q.i === s.i - per);
    s.under = un && un.landed ? un.x : undefined;
    if (!s.landed) s.surf = un && un.landed ? { y: Math.min(...cashFace(un.x, true).map((q) => q[1])), clip: cashFace(un.x, true) } : undefined;
  }
  return out;
};

/** a soft elliptical contact shadow on the ground under a footprint (world x0..x1 at z0..z1), no base */
export const SoftContact: React.FC<any> = ({ rig, x0, x1, z0 = -120, z1 = 120, y = FY, on = 1, k = 1, id }) => {
  if (on <= 1e-3) return null;
  const a = worldScr(rig, [x0, y, (z0 + z1) / 2]), b = worldScr(rig, [x1, y, (z0 + z1) / 2]);
  const f = worldScr(rig, [(x0 + x1) / 2, y, z1]), bk = worldScr(rig, [(x0 + x1) / 2, y, z0]);
  const cx = (a[0] + b[0]) / 2, cy = (f[1] + bk[1]) / 2, rx = Math.abs(b[0] - a[0]) / 2 + 40, ry = Math.max(14, Math.abs(f[1] - bk[1]) / 2 + 12);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: on }}>
      <defs>
        <radialGradient id={`${id}sc`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000814" stopOpacity={0.55 * k} />
          <stop offset="0.6" stopColor="#000814" stopOpacity={0.28 * k} />
          <stop offset="1" stopColor="#000814" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy + 4} rx={rx} ry={ry} fill={`url(#${id}sc)`} />
    </svg>
  );
};

// ── 2-D type ───────────────────────────────────────────────────────────────────────────────────────────────────────────
export const capsLabel = (size, color = BLUE.light) => ({
  fontFamily: VOICE, fontWeight: 700, fontSize: size, letterSpacing: size * 0.16, color, whiteSpace: "nowrap", lineHeight: 1, textTransform: "uppercase"
});
export const bigFig = (size, color = BLUE.ink) => ({ fontFamily: SHOUT, fontWeight: 400, fontSize: size, letterSpacing: 1, color, whiteSpace: "nowrap", lineHeight: 1 });
export const money = (v) => "$" + Math.round(v).toLocaleString("en-US");

/** a dot travels from x0 to x1 and draws a thin rule behind it (the reference's 20 s opener) */
export const DrawRule: React.FC<any> = ({ x0, x1, y, p, color = BLUE.light, w = 2, on = 1 }) => {
  if (on <= 1e-3 || p <= 1e-3) return null;
  const x = x0 + (x1 - x0) * clamp01(p);
  const dot = 1 - rInOut(p, 0.82, 1);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: on }}>
      <line x1={x0} y1={y} x2={x} y2={y} stroke={color} strokeWidth={w} strokeLinecap="round" />
      {dot > 1e-3 && (
        <>
          <circle cx={x} cy={y} r={14} fill={color} opacity={0.18 * dot} />
          <circle cx={x} cy={y} r={6} fill="#FFFFFF" opacity={dot} />
        </>
      )}
    </svg>
  );
};
/** a small caps label that settles onto its line (fade + 10 px rise) */
export const Settle: React.FC<any> = ({ x, y, on, align = "left", width = 760, style, children }) => {
  if (on <= 1e-3) return null;
  const left = align === "center" ? x - width / 2 : align === "right" ? x - width : x;
  return (
    <div style={{ position: "absolute", left, top: y + 10 * (1 - on), width, textAlign: align, opacity: clamp01(on), ...style }}>{children}</div>
  );
};
/** a tick in a light-blue ring, drawn on */
export const Tick: React.FC<any> = ({ cx, cy, r = 22, p }) => {
  if (p <= 1e-3) return null;
  const ring = clamp01(p * 1.6), mark = clamp01((p - 0.35) / 0.65);
  const C = 2 * Math.PI * r, L = 34;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <circle cx={cx} cy={cy} r={r} fill={BLUE.logo} fillOpacity={0.35 * ring} stroke={BLUE.light} strokeWidth={2.5} strokeDasharray={`${C * ring} ${C}`} transform={`rotate(-90 ${cx} ${cy})`} />
      <path d={`M ${cx - 9} ${cy + 1} L ${cx - 2} ${cy + 8} L ${cx + 10} ${cy - 7}`} fill="none" stroke="#FFFFFF" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L * mark} ${L}`} />
    </svg>
  );
};
