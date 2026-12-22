// @ts-nocheck
// V46 S3 — FLOW (Timur, 2026-12-21 night: "It needs to really look more like one whole video is smoothly flowing instead of just the same
// animation happening again and again", with the 100bps flow reference). The hand-over engine of the "one take" pass:
//  · flowPose / FlowShot: a place's pose in a hand-over — slide (the outgoing card slides off one side while the next draws in from the
//    other, ONE sideways travel), pullpan (the camera pulls back and pans, revealing the next place beside the first, then pushes in),
//    push (a dolly through), tilt (the film's ONE vertical move), pullBlur / pushBlur (into a hero card), pull (into the close).
//    The places themselves are untouched: FlowShot wraps the house Shot (so useOwn() keeps working) with a neutral "flow" kind.
//  · flowLights: the ground's light pools ride the same poses at 0.4 depth (the ground parallax).
//  · the THREAD: a thin light-blue (#7FB4F2) rule drawn by a travelling dot, carried across hand-overs (the reference's gold fibre).
//  · FlatCard: the flat, sharp, modern card the calendar, the filing, the name card and the rate card are built on (no stands).
import React from "react";
import { useCurrentFrame } from "remotion";
import { alpha, clamp01, rIn, rInOut, rOut, rFeather, feather, rGlide } from "./anim";
import { Shot } from "./shot";
import { VOICE } from "./fonts";

export const PIV = { x: 540, y: 850 };            // the frame centre in the stage's local coordinates (the stage sits DROP = 110 lower)
export const SLIDE = 1300;                         // a slide's travel (a frame width and a little)
export const PANW = 1500;                          // the world distance between two places joined by a pull-pan
export const TILT = 1700;                          // the one vertical hand-over
export const THREAD = "#7FB4F2";
export const INKB = "#005DC8";

const bump = (q) => Math.sin(Math.PI * clamp01(q));
export const flowPose = (f, exit, enter) => {
  let tx = 0, ty = 0, s = 1, op = 1, blur = 0;
  if (enter.k !== "own") {
    const E = enter, q = rInOut(f, E.at, E.at + E.dur);
    switch (E.k) {
      case "slide": tx += E.dir * SLIDE * (1 - q); s *= 1 - 0.045 * bump(q); break;
      case "pullpan": { const z = 1 - 0.34 * bump(q); tx += (E.dir * PANW - E.dir * PANW * q) * z; ty += (E.dy ?? 0) * (1 - q) * z; s *= z; break; }
      case "tilt": ty += TILT * (1 - q); break;
      // ★ third note: ONE continuous camera glide (the reference's ease) — the next place travels in as the last one travels out
      case "glide": { const g = rGlide(f, E.at, E.at + E.dur); ty += (E.dy ?? 0) * (1 - g); tx += (E.dx ?? 0) * (1 - g); s *= 1 + (E.zoom ?? 0) * (1 - g); break; }
      // ★ 5th note ("slower and just more smooth"): a calm dissolve in one slow camera drift; the old place fades first, the next one settles in
      case "calm": { const g = rGlide(f, E.at + E.dur * 0.2, E.at + E.dur * 1.25); op *= rInOut(f, E.at + E.dur * 0.36, E.at + E.dur * 0.95); ty += (E.dy ?? 0) * (1 - g); break; }
      case "push": { s *= 0.7 + 0.3 * rOut(f, E.at + E.dur * 0.25, E.at + E.dur); op *= rInOut(f, E.at + E.dur * 0.4, E.at + E.dur * 0.82); break; }
      case "fall": {
        // ★ the abrupt change, then the camera lands like a feather: nothing before the cut; from the cut the camera is still travelling
        // (down = the place rises into frame, or in = it settles from a closer framing) at full speed and spends the rest landing
        if (f < E.cut) { op = 0; break; }
        const u = rFeather(f, E.cut, E.cut + E.land);
        ty += (E.dyIn ?? 240) * (1 - u); s *= 1 + (E.zoomIn ?? 0) * (1 - u); tx += (E.dxIn ?? 0) * (1 - u);
        break;
      }
      default: break;
    }
  }
  if (exit.k !== "own") {
    const X = exit, q = rInOut(f, X.at, X.at + X.dur);
    switch (X.k) {
      case "slide": tx -= X.dir * SLIDE * q; s *= 1 - 0.045 * bump(q); break;
      case "pullpan": { const z = 1 - 0.34 * bump(q); tx += -X.dir * PANW * q * z; ty += -(X.dy ?? 0) * q * z; s *= z; break; }
      case "tilt": ty -= TILT * q; break;
      case "glide": { const g = rGlide(f, X.at, X.at + X.dur); ty -= (X.dy ?? 0) * g; tx -= (X.dx ?? 0) * g; s *= 1 - (X.zoomOut ?? 0) * g; op *= 1 - rInOut(f, X.at + X.dur * 0.12, X.at + X.dur * 0.55); break; }
      case "calm": { const g = rInOut(f, X.at, X.at + X.dur); op *= 1 - rInOut(f, X.at, X.at + X.dur * 0.62); ty -= (X.dy ?? 0) * 0.6 * g; s *= 1 - 0.05 * g; break; }
      case "push": {
        // a dolly into a focus point (fx, fy): scaling about it, so the focus stays put and nothing above it is swept upward into the caption
        const k = 1.5 * rInOut(f, X.at, X.at + X.dur * 0.8);
        s *= 1 + k; tx -= k * ((X.fx ?? PIV.x) - PIV.x); ty -= k * ((X.fy ?? PIV.y) - PIV.y);
        op *= 1 - rInOut(f, X.at + X.dur * 0.1, X.at + X.dur * 0.5); break;
      }
      case "pullBlur": { s *= 1 - 0.16 * rInOut(f, X.at, X.at + X.dur); op *= 1 - rInOut(f, X.at + X.dur * 0.45, X.at + X.dur); break; }
      case "pushBlur": { s *= 1 + 0.2 * rInOut(f, X.at, X.at + X.dur); op *= 1 - rInOut(f, X.at + X.dur * 0.45, X.at + X.dur); break; }
      case "pull": { s *= 1 - 0.3 * rInOut(f, X.at, X.at + X.dur); op *= 1 - rInOut(f, X.at + X.dur * 0.3, X.at + X.dur); break; }
      case "fall": {
        // ★ leaving: the camera drifts slowly down through the scene's last second or so (the place rises a little), then the cut
        if (f >= X.cut) { op = 0; break; }
        const q = clamp01((f - X.at) / Math.max(1, X.cut - X.at));
        ty -= (X.drift ?? 70) * (0.55 * q + 0.45 * q * q);
        if (X.fadeOut) op *= 1 - rInOut(f, X.cut - X.fadeOut, X.cut);
        break;
      }
      default: break;
    }
  }
  return { tx, ty, s, op, blur };
};
// the flat cards' own slow life: a gentle push across the scene and a few px of float (applied to the card AND to its thread)
export const IDLE = {
  // (the float is gone: the assets are stationary; the calendar's slow push-in on the 1 is its own camera, bc_calendar)

};
export const idleOf = (id, f) => {
  const k = IDLE[id];
  if (!k) return { s: 1, dy: 0 };
  return { s: 1 + k.s * rInOut(f, k.a, k.b), dy: k.fl * Math.sin(((f - k.a) / 96) * Math.PI * 2) };
};
export const placePose = (f, id, exit, enter) => {
  const p = flowPose(f, exit, enter), i = idleOf(id, f);
  // idle about the pivot first, then the hand-over
  return { ...p, s: p.s * i.s, ty: p.ty + p.s * i.dy };
};
export const mapPt = (p, x, y) => ({ x: PIV.x + p.s * (x - PIV.x) + p.tx, y: PIV.y + p.s * (y - PIV.y) + p.ty });
export const poseXf = (p) => `translate(${(PIV.x + p.tx).toFixed(2)} ${(PIV.y + p.ty).toFixed(2)}) scale(${p.s.toFixed(5)}) translate(${-PIV.x} ${-PIV.y})`;
export const flowWindow = (at, end, exit, enter) => ({
  from: enter.k === "own" ? at - 2 : Math.min(at - 2, enter.at),
  to: exit.k === "own" ? end + 2 : Math.max(end + 2, exit.at + exit.dur + 1)
});
const ctxOf = (m) => (m.k === "own" ? m : { k: "flow", at: m.at, dur: m.dur });
export const FlowShot = ({ id, exit, enter, children }) => {
  const f = useCurrentFrame();
  const p = placePose(f, id, exit, enter);
  if (p.op <= 1e-3) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: clamp01(p.op), transformOrigin: `${PIV.x}px ${PIV.y}px`,
      transform: `translate3d(${p.tx.toFixed(2)}px, ${p.ty.toFixed(2)}px, 0px) scale(${p.s.toFixed(5)})` }}>
      <Shot exit={ctxOf(exit)} enter={ctxOf(enter)}>{children}</Shot>
    </div>
  );
};
// the ground's light pools follow the poses at 0.4 depth (the house LIGHT_DEPTH)
const enterSpan = (p) => (p.enter.k === "own" ? { a: p.at - 2, d: 24 } : { a: p.enter.at, d: p.enter.dur });
const exitEnd = (p) => (p.exit.k === "own" ? p.end + 2 : p.exit.at + p.exit.dur);
export const flowLights = (f, places) => {
  const out = [];
  places.forEach((p, i) => {
    const q = places[i + 1];
    const { a, d } = enterSpan(p);
    const life = q ? Math.max(exitEnd(p), enterSpan(q).a + enterSpan(q).d) : Infinity;
    if (f < a - 1 || f > life + 1) return;
    const pose = flowPose(Math.min(f, exitEnd(p)), p.exit, p.enter);
    const k = 0.4;
    let op = rInOut(f, a, a + d * 0.6);
    if (q) { const qs = enterSpan(q); op *= 1 - rInOut(f, qs.a + qs.d * 0.3, qs.a + qs.d); }
    if (op > 4e-3) out.push({ i, tx: k * pose.tx, ty: k * pose.ty, s: 1 + k * (pose.s - 1), ox: PIV.x, oy: PIV.y + 110, op });
  });
  return out;
};

// ── THE THREAD ──────────────────────────────────────────────────────────────────────────────────────────────────────
// A polyline drawn up to a length; the travelling dot sits at the tip. Geometry is in the stage's local coordinates.
const plen = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); return L; };
export const cut = (pts, u) => {
  const L = plen(pts) * clamp01(u);
  const out = [pts[0]];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], l = Math.hypot(b.x - a.x, b.y - a.y);
    if (acc + l >= L) { const t = l > 0 ? (L - acc) / l : 0; out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }); return out; }
    acc += l; out.push(b);
  }
  return out;
};
/** an S-curve from a to b leaving and arriving horizontally (the fibre's bend between two places) */
export const sCurve = (a, b, n = 36) => {
  const k = Math.max(60, Math.abs(b.x - a.x) * 0.5), sx = Math.sign(b.x - a.x) || 1;
  const c1 = { x: a.x + sx * k, y: a.y }, c2 = { x: b.x - sx * k, y: b.y };
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, m = 1 - t;
    return { x: m * m * m * a.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t * t * t * b.x, y: m * m * m * a.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t * t * t * b.y };
  });
};
const d = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
/** the line itself: a crisp 3-px core over a soft glow (stroke widths are in the drawing's own units) */
export const ThreadPath = ({ pts, op = 1, color = THREAD, w = 3, glow = 0.35 }) => {
  if (op <= 1e-3 || pts.length < 2) return null;
  return (
    <g opacity={clamp01(op)}>
      {glow > 0 && <path d={d(pts)} fill="none" stroke={color} strokeOpacity={glow * 0.5} strokeWidth={w * 4} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "blur(4px)" }} />}
      <path d={d(pts)} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
export const ThreadDot = ({ p, op = 1, r = 7, color = THREAD }) => {
  if (!p || op <= 1e-3) return null;
  return (
    <g opacity={clamp01(op)}>
      <circle cx={p.x} cy={p.y} r={r * 3.4} fill={color} fillOpacity={0.16} style={{ filter: "blur(6px)" }} />
      <circle cx={p.x} cy={p.y} r={r * 1.7} fill={color} fillOpacity={0.35} />
      <circle cx={p.x} cy={p.y} r={r} fill="#F4F9FF" />
    </g>
  );
};
/** a full-stage SVG in the stage's local coordinates */
export const StageSvg = ({ children, style }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>{children}</svg>
);

// ── the flat card (no stand, no tilt): paper or blue, sharp corners rounded like an app card, a soft shadow and a float ──────
export const FlatCard = ({ x, y, w, h, r = 28, bg = "#FAFCFF", shadow = 1, children, style }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: h, borderRadius: r, background: bg, overflow: "hidden",
    boxShadow: `0 ${(34 * shadow).toFixed(1)}px ${(70 * shadow).toFixed(1)}px rgba(0,8,24,${(0.5 * shadow).toFixed(3)}), 0 ${(6 * shadow).toFixed(1)}px ${(14 * shadow).toFixed(1)}px rgba(0,8,24,${(0.35 * shadow).toFixed(3)})`,
    ...style }}>{children}</div>
);
export const txt = (size, color, o = {}) => ({
  position: "absolute", fontFamily: o.font ?? VOICE, fontWeight: o.weight ?? 600, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap",
  letterSpacing: o.track ?? 0, textAlign: o.align ?? "left", textTransform: o.upper ? "uppercase" : undefined, ...(o.extra ?? {})
});
/** an element that settles where it stands: fades up and rises a few px, eased, no bounce */
// ★ Timur, 2026-12-22: the assets stay where they stand — a settle is a fade (fast start, feather tail) with at most 2 px of rise
export const settle = (f, a, dur = 10, rise = 10) => {
  const p = rFeather(f, a, a + dur * 1.1);
  return { opacity: clamp01(p * 1.15), transform: `translate3d(0px, ${((1 - p) * Math.min(2, rise)).toFixed(2)}px, 0px)` };
};
export { alpha };
/** a place-local point through a CamFn camera ({x, y, z} from actionCam): CamFn scales about (540, 883.2) after translating by (x, y) */
export const camApply = (cam, x, y) => ({ x: 540 + cam.z * (x - 540 + cam.x), y: 883.2 + cam.z * (y - 883.2 + cam.y) });
