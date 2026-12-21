// @ts-nocheck
// ★ V46 builder S — THE SCREEN CONTENTS for D's desk (REBUILD46.md "S"). Three components, each ONE flat plane (w × h metres, in its
//   local XY plane, facing +Z, centred on the origin) carrying an emissive canvas face drawn DETERMINISTICALLY from the film frame f:
//     <ChartFace f w h />  left monitor  — 2048×1280 (16:10)   ELON MUSK — NET WORTH, the real points only (straight segments, dots)
//     <QuoteFace f w h />  right monitor — 2048×1280 (16:10)   SPACEX / TESLA quote panels, then (from lessonD) the HOLDINGS panel
//     <PhoneFace f w h />  phone glass   — 1024×2220 (≈ 1:2.17, portrait) dark → wakes on "former" with the one post → dims again
//   Optional props: glow (0..1.2, default 1 = the face's own brightness), fog (default true).
//   Every timing comes from wAt() (the take), so a re-timed take moves the beats with it.
//   PRINT: these faces change per frame, so each component owns ONE canvas and redraws it only when its quantised state key changes,
//   through kit's fontSafeDraw (the same font-race guard canvasTex uses). canvasTex is not used for them because it caches every key
//   forever (hundreds of 2048-px states would be gigabytes). No state is carried between frames: the picture is a pure function of f.
import React, { useMemo } from "react";
import * as THREE from "three";
import { fontSafeDraw, rnd, clamp01, smoother } from "./kit";
import { BODY } from "./fonts3d";
import { wAt, WIN } from "./windows";

export const SCREEN_PX = { chart: [2048, 1280], quote: [2048, 1280], phone: [1024, 2220] };
// aspect each expects: chart 16:10 (w/h = 1.6), quote 16:10 (1.6), phone 1024:2220 (w/h ≈ 0.461)

// ── timing (film frames, from the take) ────────────────────────────────────────────────────────────────────────────────────────────
const safe = (fn, d) => { try { return fn(); } catch (e) { return d; } };
const LAND = 2;   // every figure lands with a real display transition that STARTS on its word's first frame and is complete 2 f later (REBUILD47: land 0–2 f after the word)
export const S46_T = (() => {
  // ★ V45 STORY REBUILD (REBUILD47, builder D owns this file now): re-timed to the new take. Frames ONLY from wAt().
  const and = wAt("and", 690), peak = wAt("$1.45 trillion.", 720), hit = wAt("hit", 650), high = wAt("high,", 670);
  const then = wAt("Then", 810), falling = wAt("falling.", 845);
  const jul24 = wAt("twenty-fourth,", 870), posted = wAt("posted", 900), former = wAt("Former", 950);
  const three = wAt("Three", 1000), b700 = wAt("$700 billion.", 1040);
  const climbed = wAt("climbed", 1460), three3 = wAt("three", 1495);
  const decStart = safe(() => WIN().dec4.start, 1563);
  const dec4 = wAt("December 4,", 1580), both = wAt("both", 1610), stocks = wAt("stocks", 1620), fell = wAt("fell", 1630);
  const and2 = wAt("and", 1675), more = wAt("more", 1680), b36 = wAt("$36 billion", 1690);
  const T = {
    jun16A: hit, jun16B: high + 8,                                     // ★ v5: the line climbs JUN 12 → JUN 16 on "hit its all-time high,"
    peak,                                                              // PEAK $1.45 TRILLION / FORBES, JUNE 16 rolls in on "$1.45 trillion."
    fallA: then + 4, fallB: falling,                                   // the line falls to JUN 25, under $1 TRILLION by "falling."
    fell: falling,
    wake: jul24,                                                       // the phone wakes on "twenty-fourth," with JUL 24, 2026 big
    post: posted,                                                      // the post card comes up on "posted"
    former,
    julA: three + 2, julB: b700 - 3,                                   // the line draws on to JUL 27
    jul700: b700,                                                      // BELOW $700 BILLION / FORBES, JULY 27 on "$700 billion."
    scroll: decStart,                                                  // the quote lines run from the cut into DEC4
    octA: climbed, octB: three3 - 3,                                   // the line climbs back through OCT 5–7 to OCT 8
    days3: three3,                                                     // ABOVE $1 TRILLION / OCTOBER 5–7 on "three"
    dec4,                                                              // the quote screen's date line
    spcx: both, tsla: stocks,                                          // SPACEX red on "both", TESLA red on "stocks"
    decA: fell + 2, decB: fell + 22,                                   // the line draws on to DEC 4
    panel: and2,                                                       // the one-day readout slides over the chart on "and"
    more, b36, oneDay: b36 + 4,                                        // MORE THAN … $36 BILLION … LOST IN ONE DAY / FORBES
    hold: 1e9, shares: 1e9, price: 1e9, value: 1e9, priceRoll: 1e9, valueRoll: 1e9,   // (the old HOLDINGS panel is not in this film)
  };
  T.phoneOff = three + 30;                                             // the phone dims after the camera has left it
  return T;
})();
const T = S46_T;

// ── the look ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const C = {
  ground0: "#061A38", ground1: "#030E22", panel: "#08214A", panel2: "#0A2856", edge: "#1A4174", grid: "#16365F", gridHi: "#7FA6D6",
  white: "#FFFFFF", ice: "#CFE3FA", light: "#93BDEB", mute: "#5F86B8", accent: "#55C2FF", accentDeep: "#1F7FD6", red: "#FF4F5E", redDeep: "#B5222F",
  hilite: "rgba(85,194,255,0.13)",
};
const F = (wt, px) => `${wt} ${px}px ${BODY}`;
const eIn = (f, a, d = LAND) => smoother((f - a) / d);                  // 0 before a, 1 at a + d
const q = (v, n = 1000) => Math.round(v * n) / n;

// type: one line, with optional tabular digits (each digit in a fixed cell, like a terminal) and tracking; returns its width
const isDig = (ch) => ch >= "0" && ch <= "9";
const layout = (ctx, s, tab, track) => {
  const cell = ctx.measureText("0").width;
  const xs = []; let x = 0;
  for (const ch of s) { xs.push(x); x += (tab && isDig(ch) ? cell : ctx.measureText(ch).width) + track; }
  return { xs, w: x - (s.length ? track : 0), cell };
};
export const txt = (ctx, s, x, y, { px = 40, wt = 600, color = C.white, align = "left", tab = false, track = 0, alpha = 1 } = {}) => {
  ctx.font = F(wt, px); ctx.textBaseline = "alphabetic"; ctx.fillStyle = color;
  const a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * alpha;
  let w;
  if (!tab && !track) { ctx.textAlign = align; ctx.fillText(s, x, y); w = ctx.measureText(s).width; }
  else {
    const L = layout(ctx, s, tab, track); w = L.w;
    const x0 = align === "left" ? x : align === "right" ? x - w : x - w / 2;
    ctx.textAlign = "left"; let i = 0;
    for (const ch of s) { const cw = tab && isDig(ch) ? L.cell : ctx.measureText(ch).width; ctx.fillText(ch, x0 + L.xs[i] + (tab && isDig(ch) ? (L.cell - ctx.measureText(ch).width) / 2 : 0), y); i++; }
  }
  ctx.globalAlpha = a0;
  return w;
};
export const width = (ctx, s, px, wt, tab = false, track = 0) => { ctx.font = F(wt, px); return tab || track ? layout(ctx, s, tab, track).w : ctx.measureText(s).width; };
// a figure that ROLLS from a to b (same length): each changed character rolls up in its own clipped cell, right to left, like a real
// rolling display; t in 0..1 (the whole roll), returns the width
const roll = (ctx, a, b, t, x, y, { px, wt = 800, color = C.white, align = "right", cap }) => {
  ctx.font = F(wt, px); ctx.textBaseline = "alphabetic"; ctx.textAlign = "left"; ctx.fillStyle = color;
  const La = layout(ctx, a, true, 0), Lb = layout(ctx, b, true, 0);
  const w = Lb.w, x0 = align === "left" ? x : align === "right" ? x - w : x - w / 2;
  const ch = cap * 1.55, n = b.length;
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - px * 0.1, y - cap - (ch - cap) / 2, w + px * 0.2, ch); ctx.clip();
  let i = 0;
  for (const cb of b) {
    const ca = a[i] ?? " ";
    const cx = x0 + Lb.xs[i] + (isDig(cb) ? (Lb.cell - ctx.measureText(cb).width) / 2 : 0);
    if (ca === cb) ctx.fillText(cb, cx, y);
    else {
      const lag = (n - 1 - i) * 0.07, u = smoother((t - lag) / Math.max(0.3, 1 - 0.07 * (n - 1)));
      const cxa = x0 + La.xs[i] + (isDig(ca) ? (La.cell - ctx.measureText(ca).width) / 2 : 0);
      ctx.globalAlpha = 1 - u; ctx.fillText(ca, cxa, y - u * ch);
      ctx.globalAlpha = u; ctx.fillText(cb, cx, y + (1 - u) * ch);
      ctx.globalAlpha = 1;
    }
    i++;
  }
  ctx.restore();
  return w;
};
export const rrect = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
const ground = (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, C.ground0); g.addColorStop(1, C.ground1);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // the panel's faint backlight falloff (an LCD is a touch brighter in the middle)
  const r = ctx.createRadialGradient(w * 0.5, h * 0.45, h * 0.1, w * 0.5, h * 0.5, w * 0.75); r.addColorStop(0, "rgba(40,90,160,0.10)"); r.addColorStop(1, "rgba(0,0,0,0.0)");
  ctx.fillStyle = r; ctx.fillRect(0, 0, w, h);
};
const tri = (ctx, x, y, s, up, color) => { ctx.fillStyle = color; ctx.beginPath(); if (up) { ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.62, y); ctx.lineTo(x - s * 0.62, y); } else { ctx.moveTo(x, y); ctx.lineTo(x + s * 0.62, y - s); ctx.lineTo(x - s * 0.62, y - s); } ctx.closePath(); ctx.fill(); };

// ── the live face: one canvas + texture per mounted component, redrawn only when the state key changes ─────────────────────────────
export const useFace = (id, W, H, key, draw, glow, fog) => {
  const st = useMemo(() => {
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.MeshBasicMaterial({ map: t, toneMapped: false, fog });
    return { c, t, m, key: null };
  }, [W, H, fog]);
  if (st.key !== key) {
    st.key = key;
    fontSafeDraw(id, st.c, (ctx, w, h) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; draw(ctx, w, h); }, () => { st.t.needsUpdate = true; });
    st.t.needsUpdate = true;
  }
  st.m.color.setScalar(glow);
  return st.m;
};
export const Face = ({ w, h, m }) => {
  const g = useMemo(() => new THREE.PlaneGeometry(w, h), [w, h]);
  return <mesh geometry={g} material={m} userData={{ noShadow: true }} />;
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// CHART — ELON MUSK — NET WORTH (left monitor)
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// days from JUN 1, 2026; values in $ trillions (FACTCHECK + REBUILD46 "Figures you may print")
const PTS = [
  { d: 11, v: 1.10 },     // JUN 12  $1.1 TRILLION (Bloomberg; Forbes)
  { d: 15, v: 1.45 },     // JUN 16  PEAK $1.45 TRILLION (Forbes)
  { d: 24, v: 0.962 },    // JUN 25  $962 BILLION (Forbes)
  { d: 56, v: 0.6957 },   // JUL 27  $695.7 BILLION — BELOW $700 BILLION (Forbes)
  { d: 126, v: 1.01 },    // OCT 5   just above $1 TRILLION (Bloomberg) — unlabelled
  { d: 127, v: 1.05 },    // OCT 6   $1.05 TRILLION (Bloomberg)
  { d: 129, v: 0.987 },   // OCT 8   $987 BILLION (Bloomberg)
  { d: 186, v: 0.862 },   // DEC 4   ABOUT $862 BILLION (Forbes)
];
const CW = 2048, CH = 1280;
const PX0 = 72, PX1 = 1640, PY0 = 590, PY1 = 1112, DAYS = 214, VMIN = 0.5, VMAX = 1.52;
const xd = (d) => PX0 + (d / DAYS) * (PX1 - PX0);
const yv = (v) => PY1 - ((v - VMIN) / (VMAX - VMIN)) * (PY1 - PY0);
const MONTHS = [["JUN", 0], ["JUL", 30], ["AUG", 61], ["SEP", 92], ["OCT", 122], ["NOV", 153], ["DEC", 183]];
const GRID = [[0.6, "$600 BILLION"], [0.8, "$800 BILLION"], [1.0, "$1 TRILLION"], [1.2, "$1.2 TRILLION"], [1.4, "$1.4 TRILLION"]];
const seg = (f, a, b, d0, d1) => d0 + (d1 - d0) * smoother((f - a) / (b - a));
const chartDay = (f) => {
  if (f < T.jun16A) return 11;
  if (f < T.fallA) return seg(f, T.jun16A, T.jun16B, 11, 15);
  if (f < T.julA) return seg(f, T.fallA, T.fallB, 15, 24);
  if (f < T.octA) return seg(f, T.julA, T.julB, 24, 56);
  if (f < T.decA) return seg(f, T.octA, T.octB, 56, 129);
  return seg(f, T.decA, T.decB, 129, 186);
};
const valAt = (d) => { for (let i = 1; i < PTS.length; i++) if (d <= PTS[i].d) { const a = PTS[i - 1], b = PTS[i]; return a.v + (b.v - a.v) * ((d - a.d) / (b.d - a.d)); } return PTS[PTS.length - 1].v; };
// THE READOUT (the terminal's header value box): the current labelled point, big; each new one rolls in on its word (6 f)
const READ = () => [
  { at: -999, d: 11, v: 1.10, kick: "", num: "$1.1", unit: "TRILLION", date: "JUNE 12", src: "BLOOMBERG AND FORBES" },
  { at: T.peak - 8, dur: 32, count: 1.10, d: 15, v: 1.45, kick: "PEAK", num: "$1.45", unit: "TRILLION", date: "JUNE 16", src: "FORBES" },
  { at: T.jul700, d: 56, v: 0.6957, kick: "BELOW", num: "$700", unit: "BILLION", date: "JULY 27", src: "FORBES" },
  { at: T.days3, d: 127, v: 1.05, kick: "ABOVE", num: "$1", unit: "TRILLION", date: "OCTOBER 5–7", src: "BLOOMBERG" },
];
// small source tags on the labelled points (they appear when the line reaches the point)
const TAGS = [
  { d: 15, v: 1.45, s: "FORBES", dx: 0, dy: -30 },
  { d: 24, v: 0.962, s: "FORBES", dx: -26, dy: 12, align: "right" },
  { d: 56, v: 0.6957, s: "FORBES", dx: 0, dy: 60 },
  { d: 127, v: 1.05, s: "BLOOMBERG", dx: 0, dy: -40 },
  { d: 186, v: 0.862, s: "FORBES", dx: 0, dy: 60 },
];
const NUMPX = 380, NUMCAP = 0.70 * NUMPX, UNITPX = 120;   // the figure: ≈ 245 px digit height on the 2048 face
const RB0 = 128, RB1 = 556;                                // the readout band
const readout = (ctx, r, u) => {   // u: -1..1 → the block's roll offset (0 = in place)
  const off = u * (RB1 - RB0) * 0.8, a = clamp01(1 - Math.abs(u) * (u < 0 ? 1.7 : 1));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  const yk = RB0 + 58 + off, yn = RB0 + 112 + NUMCAP + off;
  if (r.kick) txt(ctx, r.kick, PX0 + 4, yk, { px: 54, wt: 800, color: C.accent, track: 8 });
  const wn = txt(ctx, r.num, PX0, yn, { px: NUMPX, wt: 800, color: C.white });
  txt(ctx, r.unit, PX0 + wn + 28, yn, { px: UNITPX, wt: 700, color: C.white, track: 2 });
  // the right column: date, source
  txt(ctx, r.date, w0 - 60, yn - 112, { px: 76, wt: 800, color: C.white, align: "right", track: 3 });
  txt(ctx, r.src, w0 - 60, yn - 26, { px: 46, wt: 700, color: C.light, align: "right", track: 5 });
  ctx.restore();
};
const w0 = CW;
const chartState = (f) => {
  const D = chartDay(f), R = READ();
  let cur = 0; for (let i = 1; i < R.length; i++) if (f >= R[i].at) cur = i;
  const roll = cur > 0 ? q(clamp01((f - R[cur].at) / (R[cur].dur ?? LAND))) : 1;
  const band = q(clamp01((D - 126) / 3)), panel = q(smoother((f - T.panel) / 10));
  const pm = q(eIn(f, T.more)), p36 = q(eIn(f, T.b36)), p1 = q(eIn(f, T.oneDay));
  const tip = f >= T.jun16A && f < T.decB + 30 ? q(0.5 + 0.5 * Math.sin(f * 0.21), 20) : 0;
  return { D: q(D, 200), cur, roll: q(smoother(roll)), band, panel, pm, p36, p1, tip };
};
const drawChart = (ctx, s) => {
  const w = CW, h = CH;
  ground(ctx, w, h);
  // title bar
  txt(ctx, "ELON MUSK — NET WORTH", PX0, 86, { px: 56, wt: 800, color: C.white, track: 2 });
  txt(ctx, "US DOLLARS", w - 60, 84, { px: 34, wt: 700, color: C.light, align: "right", track: 5 });
  ctx.fillStyle = C.edge; ctx.fillRect(40, 118, w - 80, 2);
  // the readout band (clipped: a new value rolls up into place)
  ctx.fillStyle = "rgba(10,40,86,0.55)"; ctx.fillRect(40, RB0 + 10, w - 80, RB1 - RB0 - 20);
  ctx.save(); ctx.beginPath(); ctx.rect(40, RB0 + 10, w - 80, RB1 - RB0 - 20); ctx.clip();
  const R = READ();
  if (s.roll >= 1 || s.cur === 0) readout(ctx, R[s.cur], 0);
  else if (R[s.cur].count != null) {
    // ★ v7 (Timur 12/20, "1.1 to 1.45 is too fast … make it smoother"): the figure COUNTS up in place, $1.10 → $1.45 over ~1 s,
    //   the date and source switch halfway, the PEAK tag appears once the count has landed
    const r = R[s.cur], p = R[s.cur - 1], v = r.count + (r.v - r.count) * s.roll;
    readout(ctx, { ...(s.roll < 0.5 ? p : r), kick: "", num: "$" + v.toFixed(2), unit: r.unit }, 0);
  } else { readout(ctx, R[s.cur - 1], -s.roll); readout(ctx, R[s.cur], 1 - s.roll); }
  ctx.restore();
  ctx.fillStyle = C.edge; ctx.fillRect(40, RB1, w - 80, 2);
  // month bands + month ticks
  for (let i = 0; i < MONTHS.length; i++) {
    const [m, d0] = MONTHS[i], d1 = i + 1 < MONTHS.length ? MONTHS[i + 1][1] : DAYS, x0 = xd(d0), x1 = xd(d1);
    if (i % 2 === 1) { ctx.fillStyle = "rgba(60,110,180,0.05)"; ctx.fillRect(x0, PY0, x1 - x0, PY1 - PY0); }
    ctx.fillStyle = C.grid; ctx.fillRect(Math.round(x0) - 1, PY0, 2, PY1 - PY0 + 14);
    txt(ctx, m, (x0 + x1) / 2, PY1 + 58, { px: 38, wt: 700, color: C.light, align: "center", track: 4 });
  }
  ctx.fillStyle = C.grid; ctx.fillRect(Math.round(PX1) - 1, PY0, 2, PY1 - PY0 + 14);
  txt(ctx, "2026", PX1 + 30, PY1 + 58, { px: 38, wt: 700, color: C.light, track: 4 });
  // value gridlines (the $1 TRILLION one heavier), labels on the right axis
  for (const [v, lab] of GRID) {
    const y = Math.round(yv(v)), hi = v === 1.0;
    ctx.fillStyle = hi ? C.gridHi : C.grid; ctx.fillRect(PX0, y - (hi ? 2 : 1), PX1 - PX0, hi ? 4 : 2);
    txt(ctx, lab, PX1 + 30, y + 13, { px: hi ? 40 : 36, wt: hi ? 800 : 600, color: hi ? C.white : C.light, track: 1 });
  }
  ctx.fillStyle = C.edge; ctx.fillRect(PX0, PY1, PX1 - PX0, 2);
  // the OCT 5–7 span above $1 TRILLION
  if (s.band > 0) {
    const x0 = xd(126), x1 = xd(129), yt = yv(1.0);
    const gb = ctx.createLinearGradient(0, PY0, 0, yt); gb.addColorStop(0, `rgba(85,194,255,${0.06 * s.band})`); gb.addColorStop(1, `rgba(85,194,255,${0.42 * s.band})`);
    ctx.fillStyle = gb; ctx.fillRect(x0 - 6, PY0, x1 - x0 + 12, yt - PY0);
    ctx.fillStyle = `rgba(150,215,255,${0.8 * s.band})`; ctx.fillRect(x0 - 1, PY0, 2, yt - PY0); ctx.fillRect(x1 - 1, PY0, 2, yt - PY0);
  }
  // the line up to day D: area under it, a glow, the stroke, dots on the real points reached, the live tip
  const D = s.D, pts = [];
  for (const p of PTS) { if (p.d <= D) pts.push([xd(p.d), yv(p.v)]); }
  if (D > PTS[0].d && !PTS.some((p) => p.d === D)) pts.push([xd(D), yv(valAt(D))]);
  if (pts.length > 1) {
    const g = ctx.createLinearGradient(0, PY0, 0, PY1); g.addColorStop(0, "rgba(85,194,255,0.32)"); g.addColorStop(1, "rgba(85,194,255,0.0)");
    ctx.beginPath(); ctx.moveTo(pts[0][0], PY1); for (const p of pts) ctx.lineTo(p[0], p[1]); ctx.lineTo(pts[pts.length - 1][0], PY1); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.strokeStyle = "rgba(85,194,255,0.28)"; ctx.lineWidth = 22; ctx.stroke();
    ctx.strokeStyle = C.accent; ctx.lineWidth = 7; ctx.stroke();
  }
  const rc = READ()[s.cur];
  if (rc.d <= D + 1e-6 && s.panel < 1) {   // the terminal's crosshair on the point the readout shows
    const x = xd(rc.d), y = yv(rc.v), a = (s.cur === 0 ? 1 : s.roll) * (1 - s.panel);
    ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([8, 10]); ctx.strokeStyle = "rgba(150,215,255,0.55)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, PY0); ctx.lineTo(x, PY1); ctx.moveTo(PX0, y); ctx.lineTo(PX1, y); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  }
  for (const p of PTS) if (p.d <= D + 1e-6) {
    const x = xd(p.d), y = yv(p.v), hot = p.d === rc.d;
    if (hot) { ctx.fillStyle = `rgba(85,194,255,${0.22 * (s.cur === 0 ? 1 : s.roll)})`; ctx.beginPath(); ctx.arc(x, y, 40, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = C.ground1; ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = C.accent; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.stroke();
  }
  for (const t of TAGS) if (t.d <= D + 1e-6) txt(ctx, t.s, xd(t.d) + t.dx, yv(t.v) + t.dy, { px: 28, wt: 800, color: C.light, align: t.align || "center", track: 4 });
  if (s.tip > 0 && s.panel < 1) {
    const x = xd(D), y = yv(valAt(D));
    ctx.strokeStyle = `rgba(150,215,255,${0.55 * (1 - s.tip)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 18 + 16 * s.tip, 0, Math.PI * 2); ctx.stroke();
  }
  // the one-day readout (DECEMBER 4) slides up over the chart like a terminal's alert window
  if (s.panel > 0) {
    const pw = w - 80, ph = 1040, px = 40, py = 140 + (1 - s.panel) * 120;
    ctx.fillStyle = `rgba(1,6,16,${0.62 * s.panel})`; ctx.fillRect(0, 0, w, h);   // the window dims what is under it
    ctx.save(); ctx.globalAlpha = Math.min(1, 2 * s.panel);   // opaque early in its slide (no long see-through overlap)
    ctx.beginPath(); ctx.rect(0, 124, w, h - 124 - 58); ctx.clip();   // it slides up from behind the status strip, under the title bar
    ctx.fillStyle = "rgba(0,4,12,0.55)"; rrect(ctx, px + 10, py + 22, pw, ph, 26); ctx.fill();
    const g = ctx.createLinearGradient(0, py, 0, py + ph); g.addColorStop(0, "#0B2A58"); g.addColorStop(1, "#071C3E");
    ctx.fillStyle = g; rrect(ctx, px, py, pw, ph, 26); ctx.fill();
    ctx.strokeStyle = "rgba(255,79,94,0.75)"; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = C.red; rrect(ctx, px, py, 16, ph, 8); ctx.fill();
    txt(ctx, "DECEMBER 4, 2026", px + 90, py + 124, { px: 76, wt: 800, color: C.white, track: 3 });
    ctx.fillStyle = C.edge; ctx.fillRect(px + 90, py + 166, pw - 180, 3);
    txt(ctx, "MORE THAN", px + 94, py + 306, { px: 92, wt: 700, color: C.ice, track: 4, alpha: s.pm });
    if (s.p36 > 0) {
      ctx.save(); ctx.globalAlpha = s.panel * s.p36; const yy = py + 306 + 44 + 0.7 * 430 + (1 - s.p36) * 40;
      const wn = txt(ctx, "$36", px + 84, yy, { px: 430, wt: 800, color: C.red });
      txt(ctx, "BILLION", px + 84 + wn + 40, yy, { px: 176, wt: 800, color: C.red, track: 2 });
      ctx.restore();
    }
    txt(ctx, "LOST IN ONE DAY", px + 94, py + 900, { px: 92, wt: 700, color: C.white, track: 4, alpha: s.p1 });
    txt(ctx, "FORBES", px + pw - 90, py + 900, { px: 50, wt: 800, color: C.light, align: "right", track: 6, alpha: s.p1 });
    ctx.restore();
  }
  // status strip
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(0, h - 58, w, 58);
  txt(ctx, "SOURCES: FORBES, BLOOMBERG", PX0, h - 18, { px: 28, wt: 700, color: C.mute, track: 4 });
  txt(ctx, "NET WORTH  |  DAILY", w - 60, h - 18, { px: 28, wt: 700, color: C.mute, align: "right", track: 4 });
};
export const ChartFace = ({ f, w, h, glow = 1, fog = true }) => {
  const s = chartState(f);
  const m = useFace("s46chart", CW, CH, JSON.stringify(s), (ctx) => drawChart(ctx, s), glow, fog);
  return <Face w={w} h={h} m={m} />;
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// QUOTES (right monitor): SPACEX / TESLA panels → HOLDINGS
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// smooth deterministic noise (value noise, quintic-interpolated, three octaves)
const vn = (x, seed) => { const i = Math.floor(x), t = x - i, u = t * t * t * (t * (t * 6 - 15) + 10); return rnd(i * 13 + seed) * (1 - u) + rnd((i + 1) * 13 + seed) * u; };
const noise = (x, seed) => 0.55 * vn(x / 9, seed) + 0.3 * vn(x / 3.7, seed + 101) + 0.15 * vn(x / 1.3, seed + 211);
const N_SAMP = 120, NOW_X = 0.48;   // the line fills the first 48 % of the panel (the session so far); the price box sits right of it
const QUOTES = () => [
  { id: "spcx", name: "SPACEX", tick: "NASDAQ: SPCX", seed: 17, red: T.spcx, price: "$131.54", chg: "ABOUT −5%", fallA: T.dec4 + 8, drop: 0.36 },
  { id: "tsla", name: "TESLA", tick: "NASDAQ: TSLA", seed: 59, red: T.tsla, price: "$410.59", chg: "ABOUT −3%", fallA: T.dec4 + 14, drop: 0.24 },
];
const SPEED = 0.32;   // samples per frame once the screen "moves every day"
const scrollAt = (f, stop) => { const g = Math.min(f, stop); if (g <= T.scroll) return 0; const lin = (g - T.scroll) * SPEED; return lin; };
const quoteState = (f) => {
  if (f >= T.hold) {
    return { mode: "hold", sh: q(eIn(f, T.shares)), pr: q(eIn(f, T.price)), va: q(eIn(f, T.value)), prR: q(clamp01((f - T.priceRoll) / 6)), vaR: q(clamp01((f - T.valueRoll) / 6)),
      unch: q(smoother((f - T.valueRoll - 2) / 8)), on: q(smoother((f - T.hold) / 6)) };
  }
  return { mode: "quote", date: q(eIn(f, T.dec4)),
    p: QUOTES().map((Q) => { const stop = Q.red + LAND; return [q(scrollAt(f, stop), 100), q(smoother((f - Q.fallA) / (Q.red + 2 - Q.fallA)), 200), q(eIn(f, Q.red)), q(eIn(f, Q.red + 3))]; }),
    pulse: f >= T.scroll && f < T.tsla + 30 ? q(((f - T.scroll) % 24) / 24, 24) : 0 };
};
const QW = 2048, QH = 1280;
// Tesla's "T" badge: a thin arc over a curved, tapered crossbar and a stem narrowing to a point (cx = centre, top = y of the arc, h = height)
const teslaT = (ctx, cx, top, h, color) => {
  const u = h / 100;
  ctx.save(); ctx.fillStyle = color; ctx.translate(cx, top); ctx.scale(u, u);
  // the thin arc above
  ctx.beginPath(); ctx.moveTo(-46, 8); ctx.quadraticCurveTo(0, -6, 46, 8); ctx.quadraticCurveTo(0, -1, -46, 8); ctx.closePath(); ctx.fill();
  // the crossbar: thick in the middle, curved, tips turned down
  ctx.beginPath(); ctx.moveTo(-48, 16); ctx.quadraticCurveTo(0, 2, 48, 16); ctx.lineTo(44, 26); ctx.quadraticCurveTo(26, 19, 12, 20);
  ctx.lineTo(-12, 20); ctx.quadraticCurveTo(-26, 19, -44, 26); ctx.closePath(); ctx.fill();
  // the stem: from under the bar's middle down to a point
  ctx.beginPath(); ctx.moveTo(-10, 23); ctx.lineTo(10, 23); ctx.lineTo(5, 96); ctx.lineTo(0, 100); ctx.lineTo(-5, 96); ctx.closePath(); ctx.fill();
  ctx.restore();
};
const drawQuotePanel = (ctx, Q, x, y, w, h, [sc, fall, red, chgA], pulse) => {
  ctx.fillStyle = C.panel; rrect(ctx, x, y, w, h, 22); ctx.fill();
  ctx.strokeStyle = red > 0 ? `rgba(255,79,94,${0.25 + 0.5 * red})` : C.edge; ctx.lineWidth = 3; ctx.stroke();
  // the company's mark before its name (Tesla's "T", drawn as vector shapes; SpaceX's is its wordmark — the name itself)
  let nx = x + 52;
  if (Q.id === "tsla") { teslaT(ctx, nx + 44, y + 30, 92, C.white); nx += 112; }
  const wn = txt(ctx, Q.name, nx, y + 112, { px: 96, wt: 800, color: C.white, track: 2 });
  txt(ctx, "—  " + Q.tick, nx + wn + 30, y + 108, { px: 54, wt: 600, color: C.light, track: 3 });
  // chart area: faint unlabelled gridlines, the line (shape only, no numbers)
  const cx0 = x + 52, cx1 = x + w - 52, cy0 = y + 170, cy1 = y + h - 50, nowX = cx0 + (cx1 - cx0) * NOW_X;
  ctx.fillStyle = C.grid; for (let i = 0; i <= 4; i++) ctx.fillRect(cx0, Math.round(cy0 + (i * (cy1 - cy0)) / 4), cx1 - cx0, 2);
  ctx.setLineDash([10, 12]); ctx.strokeStyle = "rgba(127,166,214,0.35)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx0, cy0 + (cy1 - cy0) * 0.42); ctx.lineTo(cx1, cy0 + (cy1 - cy0) * 0.42); ctx.stroke(); ctx.setLineDash([]);
  const pts = [];
  for (let i = 0; i <= N_SAMP; i++) {
    const u = i / N_SAMP;
    let v = 0.18 + 0.64 * noise(i + sc, Q.seed);              // 0..1, 1 = top
    v -= fall * Q.drop * smoother((u - 0.55) / 0.45);           // the day's fall, at the end of the line
    pts.push([cx0 + (nowX - cx0) * u, cy1 - (cy1 - cy0) * clamp01(v)]);
  }
  const col = red > 0 ? C.red : C.accent, rgb = red > 0 ? "255,79,94" : "85,194,255";
  const g = ctx.createLinearGradient(0, cy0, 0, cy1); g.addColorStop(0, `rgba(${rgb},0.26)`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.beginPath(); ctx.moveTo(pts[0][0], cy1); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(nowX, cy1); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  if (red > 0 && red < 1) { ctx.strokeStyle = C.accent; ctx.lineWidth = 6; ctx.globalAlpha = 1 - red; ctx.stroke(); ctx.globalAlpha = red; ctx.strokeStyle = C.red; ctx.stroke(); ctx.globalAlpha = 1; }
  else { ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke(); }
  const tp = pts[pts.length - 1];
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(tp[0], tp[1], 11, 0, Math.PI * 2); ctx.fill();
  if (pulse > 0 && red < 1) { ctx.strokeStyle = `rgba(${rgb},${0.6 * (1 - pulse)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(tp[0], tp[1], 14 + 26 * pulse, 0, Math.PI * 2); ctx.stroke(); }
  ctx.setLineDash([4, 10]); ctx.strokeStyle = `rgba(${rgb},0.5)`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tp[0] + 16, tp[1]); ctx.lineTo(cx1, tp[1]); ctx.stroke(); ctx.setLineDash([]);
  // the price box lands on its word
  if (red > 0) {
    const bx = nowX + 44, bw = x + w - 30 - bx, by = y + 148, bh = h - 176, sl = (1 - red) * 30;
    ctx.save(); ctx.globalAlpha = red;
    ctx.fillStyle = "rgba(3,10,26,0.92)"; rrect(ctx, bx, by + sl, bw, bh, 16); ctx.fill();
    ctx.strokeStyle = "rgba(255,79,94,0.45)"; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, Q.price, x + w - 70, by + 196 + sl, { px: 220, wt: 800, color: C.red, align: "right" });
    ctx.globalAlpha = chgA;
    const wc = width(ctx, Q.chg, 86, 800, true, 2);
    txt(ctx, Q.chg, x + w - 70, by + 312, { px: 86, wt: 800, color: C.red, align: "right", tab: true, track: 2 });
    tri(ctx, x + w - 70 - wc - 52, by + 312, 60, false, C.red);
    ctx.restore();
  }
};
const drawQuotes = (ctx, s) => {
  const w = QW, h = QH;
  ground(ctx, w, h);
  txt(ctx, "WATCHLIST", 56, 92, { px: 48, wt: 800, color: C.ice, track: 8 });
  if (s.date > 0) {
    // the date line wipes in left to right
    const tw = width(ctx, "DECEMBER 4, 2026", 54, 800, true, 3);
    ctx.save(); ctx.beginPath(); ctx.rect(w - 56 - tw - 4, 30, (tw + 8) * s.date, 90); ctx.clip();
    txt(ctx, "DECEMBER 4, 2026", w - 56, 94, { px: 54, wt: 800, color: C.white, align: "right", tab: true, track: 3 });
    ctx.restore();
  }
  ctx.fillStyle = C.edge; ctx.fillRect(40, 130, w - 80, 2);
  const Qs = QUOTES();
  drawQuotePanel(ctx, Qs[0], 40, 158, w - 80, 534, s.p[0], s.pulse);
  drawQuotePanel(ctx, Qs[1], 40, 712, w - 80, 534, s.p[1], s.pulse);
};
// HOLDINGS: SPACEX SHARES × PRICE = VALUE — the three values are the biggest things
const drawHold = (ctx, s) => {
  const w = QW, h = QH;
  ground(ctx, w, h);
  ctx.save(); ctx.globalAlpha = s.on;
  txt(ctx, "HOLDINGS", 56, 92, { px: 48, wt: 800, color: C.ice, track: 8 });
  txt(ctx, "ELON MUSK", w - 56, 92, { px: 48, wt: 800, color: C.white, align: "right", track: 6 });
  ctx.fillStyle = C.edge; ctx.fillRect(40, 130, w - 80, 2);
  const rows = [
    { y: 158, op: "", lab: "SPACEX SHARES", sub: "FORBES", lit: s.sh },
    { y: 528, op: "×", lab: "PRICE", sub: null, lit: s.pr },
    { y: 898, op: "=", lab: "VALUE", sub: null, lit: s.va, total: true },
  ];
  const RH = 352, VX = w - 70, VBASE = 248;   // value baseline inside a row
  rows.forEach((r, i) => {
    ctx.fillStyle = r.total ? C.panel2 : C.panel; rrect(ctx, 40, r.y, w - 80, RH, 22); ctx.fill();
    ctx.strokeStyle = r.lit > 0 ? `rgba(85,194,255,${0.2 + 0.5 * r.lit})` : C.edge; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = `rgba(85,194,255,${r.lit})`; rrect(ctx, 40, r.y, 14, RH, 7); ctx.fill();
    if (r.op) txt(ctx, r.op, 104, r.y + 214, { px: 150, wt: 500, color: C.light, align: "center", alpha: 0.5 + 0.5 * r.lit });
    const la = 0.45 + 0.55 * r.lit;
    txt(ctx, r.lab, 180, r.y + 150, { px: 64, wt: 800, color: C.white, track: 4, alpha: la });
    if (i === 1) {
      // the price's date tag rolls with the price
      const t = s.prR;
      ctx.save(); ctx.beginPath(); ctx.rect(176, r.y + 175, 760, 70); ctx.clip();
      txt(ctx, "JUNE 12 CLOSE", 182, r.y + 228 - t * 70, { px: 46, wt: 700, color: C.light, track: 4, alpha: la * (1 - t) });
      txt(ctx, "DECEMBER 4 CLOSE", 182, r.y + 228 + (1 - t) * 70, { px: 46, wt: 700, color: C.light, track: 4, alpha: la * t });
      ctx.restore();
    } else if (r.sub) txt(ctx, r.sub, 182, r.y + 228, { px: 46, wt: 700, color: C.light, track: 4, alpha: la });
    if (i === 0 && s.unch > 0) {
      ctx.save(); ctx.globalAlpha = s.on * s.unch;
      const tw = width(ctx, "UNCHANGED", 38, 800, false, 5) + 44;
      ctx.strokeStyle = C.light; ctx.lineWidth = 3; rrect(ctx, 180, r.y + 262, tw, 60, 30); ctx.stroke();
      txt(ctx, "UNCHANGED", 202, r.y + 305, { px: 38, wt: 800, color: C.ice, track: 5 });
      ctx.restore();
    }
    if (r.lit <= 0) return;
    ctx.save(); ctx.globalAlpha = s.on * r.lit;
    const yb = r.y + VBASE + (1 - r.lit) * 34;
    if (i === 0) {
      const wu = txt(ctx, "BILLION", VX, yb, { px: 112, wt: 800, color: C.white, align: "right", track: 2 });
      const wn = txt(ctx, "4.8", VX - wu - 28, yb, { px: 260, wt: 800, color: C.white, align: "right", tab: true });
      txt(ctx, "ABOUT", VX - wu - 28 - wn - 30, yb, { px: 70, wt: 800, color: C.light, align: "right", track: 4 });
    } else if (i === 1) {
      if (s.prR <= 0) txt(ctx, "$160.95", VX, yb, { px: 260, wt: 800, color: C.white, align: "right", tab: true });
      else roll(ctx, "$160.95", "$131.54", s.prR, VX, yb, { px: 260, wt: 800, color: C.white, align: "right", cap: 0.7 * 260 });
    } else {
      const wu = txt(ctx, "BILLION", VX, yb, { px: 112, wt: 800, color: C.white, align: "right", track: 2 });
      const wn = s.vaR <= 0 ? txt(ctx, "$773", VX - wu - 28, yb, { px: 260, wt: 800, color: C.white, align: "right", tab: true })
        : roll(ctx, "$773", "$631", s.vaR, VX - wu - 28, yb, { px: 260, wt: 800, color: C.white, align: "right", cap: 0.7 * 260 });
      txt(ctx, "ABOUT", VX - wu - 28 - wn - 30, yb, { px: 70, wt: 800, color: C.light, align: "right", track: 4 });
    }
    ctx.restore();
  });
  ctx.restore();
};
export const QuoteFace = ({ f, w, h, glow = 1, fog = true }) => {
  const s = quoteState(f);
  const m = useFace("s46quote", QW, QH, JSON.stringify(s), (ctx) => (s.mode === "hold" ? drawHold(ctx, s) : drawQuotes(ctx, s)), glow, fog);
  return <Face w={w} h={h} m={m} />;
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// PHONE: black glass → wakes (6 f) on "former" with ONE post (name in plain type, no avatar, no platform mark) → dims (16 f)
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const PW = 1024, PH = 2220;
const phoneState = (f) => {
  // wakes on "twenty-fourth," (6 f) with the date; the post card comes up on "posted" (8 f); dims after the camera has left it
  const on = smoother((f - T.wake) / 6) * (1 - smoother((f - T.phoneOff) / 16));
  return { on: q(on, 100), card: q(smoother((f - T.post) / 8), 100) };
};
const drawPhone = (ctx, s) => {
  const w = PW, h = PH;
  ctx.fillStyle = "#020409"; ctx.fillRect(0, 0, w, h);
  if (s.on > 0) {
    ctx.save(); ctx.globalAlpha = s.on;
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#123E7E"); g.addColorStop(0.55, "#0A2654"); g.addColorStop(1, "#041026");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const r = ctx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.42, h * 0.55); r.addColorStop(0, "rgba(120,180,255,0.22)"); r.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = r; ctx.fillRect(0, 0, w, h);
    // the lock screen's date, big
    txt(ctx, "JUL 24, 2026", w / 2, 360, { px: 132, wt: 800, color: C.white, align: "center", tab: true });
    // the post card (a frosted card, the way a phone shows one post), coming up from below
    if (s.card > 0) {
      ctx.save(); ctx.globalAlpha = s.on * s.card; ctx.translate(0, (1 - s.card) * 90);
      const cx = 24, cy = 560, cw = w - 48, ch = 1120;
      ctx.fillStyle = "rgba(0,6,20,0.35)"; rrect(ctx, cx + 6, cy + 16, cw, ch, 54); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.13)"; rrect(ctx, cx, cy, cw, ch, 54); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.24)"; ctx.lineWidth = 3; ctx.stroke();
      txt(ctx, "ELON MUSK", cx + 60, cy + 120, { px: 64, wt: 800, color: C.white, track: 3 });
      ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(cx + 60, cy + 164, cw - 120, 3);
      // the post, as big as the card allows
      const inner = cw - 84;
      const big = Math.min(200, Math.floor(200 * inner / Math.max(width(ctx, "Trillionaire", 200, 800), width(ctx, "(Former)", 200, 800), 1)));
      txt(ctx, "(Former)", cx + 40, cy + 250 + big * 0.74, { px: big, wt: 800, color: C.white });
      txt(ctx, "Trillionaire", cx + 40, cy + 250 + big * 0.74 + big * 1.12, { px: big, wt: 800, color: C.white });
      txt(ctx, "JUL 24, 2026", cx + 60, cy + ch - 80, { px: 56, wt: 700, color: C.ice, track: 3, tab: true });
      ctx.restore();
    }
    // the hardware the screen shows: the front-camera punch hole, the gesture bar
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#000000"; ctx.beginPath(); ctx.arc(w / 2, 64, 24, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = s.on * 0.7; ctx.fillStyle = "#FFFFFF"; rrect(ctx, w / 2 - 150, h - 52, 300, 12, 6); ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = "#000000"; ctx.beginPath(); ctx.arc(w / 2, 64, 24, 0, Math.PI * 2); ctx.fill();
  }
  // the display's rounded corners (outside them the glass is black, like the bezel under it)
  ctx.save(); ctx.fillStyle = "#000000"; ctx.beginPath(); ctx.rect(0, 0, w, h);
  { const x = 6, y = 6, ww = w - 12, hh = h - 12, r = 118; ctx.moveTo(x + r, y); ctx.arcTo(x + ww, y, x + ww, y + hh, r); ctx.arcTo(x + ww, y + hh, x, y + hh, r); ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + ww, y, r); ctx.closePath(); }
  ctx.fill("evenodd"); ctx.restore();
};
export const PhoneFace = ({ f, w, h, glow = 1, fog = true }) => {
  const s = phoneState(f);
  const m = useFace("s46phone", PW, PH, JSON.stringify(s), (ctx) => drawPhone(ctx, s), glow, fog);
  return <Face w={w} h={h} m={m} />;
};
