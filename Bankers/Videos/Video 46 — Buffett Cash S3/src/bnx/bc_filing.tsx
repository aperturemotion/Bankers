// @ts-nocheck
// V46 S3 — FILING (sentence 3, "Berkshire Hathaway's filing for September 30 shows where the pile sits."), rebuilt 2026-12-21 late
// night in the CLEAN 3-D STORY look (Timur: "for the forms, instead of just using one piece of paper … it should be in a book and it
// should be this clean asset that is lying on a piece of white, just abyss, like the void. And then the piece of paper is laid on it,
// and then it smoothly animates into a new scene with some sort of effect, like the spider web in the old reference video").
//  · THE BOOK: a clean bound book in the one blue-steel material, lying on the PURE WHITE VOID (the whole frame white for this scene,
//    Composition's voidLight), seen from above at a slight three-quarter turn, a soft contact shadow under it. Its cover is embossed
//    BERKSHIRE HATHAWAY INC. / FORM 10-Q / QUARTERLY REPORT; real page edges on its block.
//  · THE PAGE: the real 10-Q cover page (SEC header, FORM 10-Q, the period, the registrant) floats down and settles on the cover on
//    "filing"; on "September 30" the period line lights (a logo-blue band wipes in, the date turns white); the camera eases in on it.
//  · THE WEB HAND-OVER (WebHandover, drawn by Composition over the stage): from the lit period line thin navy lines spread node to node
//    across the white like the flow reference's network draw (lines with small beads, ringed nodes), the book blurs out under it, the
//    white fades back to navy and the lines turn light blue, and ten of the web's nodes glide onto the split's ten bays (bc_split's
//    SPLIT_NODES), where the next scene builds in.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, mixHex, rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { Mesh, OnFace, pose, sen, slab, wf } from "./bc";
import { INKB, THREAD, txt } from "./bc_flow";
import { worldScr, xfApply, xfMul, xfRotX, xfRotY, xfTrans, scrPath } from "./tk_rig";
import { seeded } from "./common";
import { SHOUT } from "./fonts";
import * as SPLIT from "./bc_split";

// ── timing (word frames off the take) ──────────────────────────────────────────────────────────────────────────────
const T = (() => {
  const s = sen("filing", 0), sep = wf("filing", "September", 0), pile = wf("filing", "pile", 0), filing = wf("filing", "filing", 0);
  const where = wf("filing", "where", 0);
  return { s: s.at, sep, pile, filing, where, fall: { a: filing - 17, b: filing + 1 }, push: { a: filing + 6, b: sep + 26 }, web: where + 4 };
})();
export const filT = T;
/** the web hand-over's window (Composition's MV.filSplit uses it): starts just after "where", ends as the split builds in */
export const WEB = { at: T.web, dur: 52 };
/** the white void's light: up as the calendar dives into its paper, down as the web turns the field back to navy */
export const voidLight = (f, upAt) => rInOut(f, upAt, upAt + 14) * (1 - rInOut(f, WEB.at + 28, WEB.at + 38));

// ── the book (world units ≈ px at the pivot). It lies on its own floor y = BY, its centre on the rig's pivot. ──────────
const BY = 905;
const R = { cx: 540, cy: BY, persp: 2700, yaw: 0, pitch: -50 };
const BK = { W: 600, D: 800, T: 58, cov: 7, yaw: -9 };
const SH = { W: 470, D: 610, z: 70 };                 // the sheet: smaller than the cover, set toward its near edge
const PG = { w: 560, h: 726 };                        // the cover page's layout box (scaled onto the sheet)
const BOOKXF = pose(540, BY, 0, BK.yaw);
const BLUE = ["#0E2140", "#193460", "#28508A", "#6A8EC4", "#D3E0F3"];   // the one blue-steel clay
const PAPER = ["#7C8796", "#A9B4C2", "#D4DCE6", "#EEF2F7", "#FFFFFF"];
const parts = (() => {
  const { W, D, T: TH, cov } = BK;
  return {
    back: slab(W, cov, D, 2, 3, 0, -cov / 2),
    block: slab(W - 22, TH - 2 * cov, D - 22, 1, 2, 6, -TH / 2),
    front: slab(W, cov, D, 2, 3, 0, -TH + cov / 2),
    spine: slab(26, TH + 2, D + 2, 3, 12, -W / 2 + 10, -TH / 2)
  };
})();
// a plane lying on top of something at height h (its print reads toward the viewer)
const topXf = (base, h, u = 0, w = 0, yaw = 0) => xfMul(base, xfMul(xfTrans([u, -h, w]), xfMul(xfRotY(yaw), xfRotX(90))));

// ── the sheet's fall and the in-scene camera ────────────────────────────────────────────────────────────────────────
const sheetAt = (f) => {
  // the page slides in from the right just above the book (the reference's slide-in), then settles flat onto the cover — opaque
  // the whole way (a fading sheet over the cover read as a double image)
  const q = rInOut(f, T.fall.a, T.fall.b), e = 1 - q, h = 1 - rInOut(f, T.fall.a + 6, T.fall.b);
  return { lift: 110 * h + 0.8, yaw: 16 * e, du: 820 * e * e, dw: -40 * e, on: f >= T.fall.a - 1 ? 1 : 0 };
};
const sheetXf = (f) => {
  const s = sheetAt(f);
  return topXf(BOOKXF, BK.T + s.lift, s.du, SH.z + s.dw, s.yaw);
};
// the period band in sheet-page coordinates (page px) — the camera's focus and the web's first node
const BAND = { y: 330, h: 70, x0: 24, x1: PG.w - 24 };
const pageToWorld = (f, x, y) => {
  const k = SH.W / PG.w;
  return xfApply(sheetXf(f), [-SH.W / 2 + x * k, -SH.D / 2 + 16 + y * k, 0]);
};
const camOf = (f) => {
  const fc = worldScr(R, pageToWorld(T.push.b, PG.w / 2, BAND.y + BAND.h / 2));
  // a gentle push about the frame's centre line at the date's height: the whole book stays inside the frame (≥ 50 px margin)
  const q = rInOut(f, T.push.a, T.push.b), z = 1 + 0.09 * q + 0.02 * rInOut(f, T.push.b, WEB.at + 30);
  return { z, fx: 540, fy: fc[1], dy: -30 * q };
};
const camPt = (f, p) => {
  const c = camOf(f);
  return { x: c.fx + (p[0] - c.fx) * c.z, y: c.fy + (p[1] - c.fy) * c.z + c.dy };
};
/** the web's first node: the lit period line's right end, on screen (stage-local) */
export const filingAnchor = (f) => camPt(f, worldScr(R, pageToWorld(f, BAND.x1 - 6, BAND.y + BAND.h / 2)));

export const filingCamWindows = () => [{ a: T.push.a, b: T.push.b }];
export const filingSfx = () => [
  { job: "obj", a: T.fall.a, b: T.fall.b, k: "io", vol: 0.5 },
  { job: "land", a: T.fall.b - 6, b: T.fall.b + 1, vol: 0.3 },
  { job: "label", a: T.sep - 2, b: T.sep + 8, vol: 0.35 },
  { job: "data", a: WEB.at, b: WEB.at + 34, k: "io", vol: 0.45 }
];

// ── the 10-Q cover page (real text, laid out like the SEC form's cover) ───────────────────────────────────────────────
const NAVY = "#00244D", MID = "#28497A", FINE = "#4A5F7E";
const SMALL = (size = 12.5, col = FINE, o = {}) => ({ position: "absolute", fontFamily: txt(1, col).fontFamily, fontSize: size, lineHeight: 1.32, color: col, fontWeight: o.weight ?? 500, letterSpacing: o.track ?? 0.1, textAlign: o.align ?? "center", fontStyle: o.italic ? "italic" : undefined });
const CoverPage = ({ lit, wipe }) => {
  const W = PG.w;
  const c = (top, el) => <div style={{ position: "absolute", left: 0, width: W, top, textAlign: "center" }}>{el}</div>;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: PG.h }}>
      {c(30, <span style={txt(17, MID, { weight: 700, track: 3.5, extra: { position: "static" } })}>UNITED STATES</span>)}
      {c(54, <span style={txt(17, MID, { weight: 700, track: 1.6, extra: { position: "static" } })}>SECURITIES AND EXCHANGE COMMISSION</span>)}
      {c(80, <span style={txt(14, FINE, { weight: 500, track: 0.4, extra: { position: "static" } })}>Washington, D.C. 20549</span>)}
      <div style={{ position: "absolute", left: 60, right: 60, top: 110, height: 2, background: MID, opacity: 0.55 }} />
      {c(128, <span style={{ fontFamily: SHOUT, fontSize: 100, lineHeight: 1, color: NAVY, letterSpacing: 0 }}>FORM 10-Q</span>)}
      <div style={{ ...SMALL(12.5, FINE, { weight: 600 }), left: 54, width: W - 108, top: 246 }}>
        ☒ QUARTERLY REPORT PURSUANT TO SECTION 13 OR 15(d) OF THE SECURITIES EXCHANGE ACT OF 1934
      </div>
      {c(294, <span style={txt(17, MID, { weight: 700, track: 3, extra: { position: "static" } })}>FOR THE QUARTERLY PERIOD ENDED</span>)}
      <div style={{ position: "absolute", left: BAND.x0, width: (BAND.x1 - BAND.x0) * wipe, top: BAND.y, height: BAND.h, borderRadius: 6, background: INKB, opacity: wipe > 1e-3 ? 1 : 0 }} />
      {c(BAND.y + 9, <span style={{ fontFamily: SHOUT, fontSize: 56, lineHeight: 1, letterSpacing: 1, color: lit > 0.5 ? "#F4F8FD" : NAVY }}>SEPTEMBER 30, 2026</span>)}
      <div style={{ ...SMALL(12.5, FINE, { weight: 600 }), left: 54, width: W - 108, top: 418 }}>
        ☐ TRANSITION REPORT PURSUANT TO SECTION 13 OR 15(d) OF THE SECURITIES EXCHANGE ACT OF 1934
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 466, height: 1.5, background: MID, opacity: 0.4 }} />
      {c(486, <span style={{ fontFamily: SHOUT, fontSize: 44, lineHeight: 1, letterSpacing: 1.5, color: NAVY }}>BERKSHIRE HATHAWAY INC.</span>)}
      <div style={{ ...SMALL(12, FINE, { italic: true }), left: 40, width: W - 80, top: 540 }}>(Exact name of registrant as specified in its charter)</div>
      <div style={{ ...SMALL(15, MID, { weight: 600 }), left: 40, width: W - 80, top: 574 }}>Omaha, Nebraska</div>
      <div style={{ ...SMALL(12, FINE, { italic: true }), left: 40, width: W - 80, top: 596 }}>(Address of principal executive offices)</div>
      <div style={{ ...SMALL(11.5, FINE, { align: "left" }), left: 48, width: W - 96, top: 632 }}>
        Indicate by check mark whether the registrant (1) has filed all reports required to be filed by Section 13 or 15(d) of the Securities
        Exchange Act of 1934 during the preceding 12 months, and (2) has been subject to such filing requirements for the past 90 days.
        <span style={{ fontWeight: 700 }}>  Yes ☒  No ☐</span>
      </div>
      <div style={{ ...SMALL(11, FINE), left: 0, width: W, top: 704 }}>1</div>
    </div>
  );
};

// ── the soft shadows: a wide soft one on the void, a tight contact one at the book's foot ─────────────────────────────
const footprint = (xf, w, d, grow = 0, dx = 0, dz = 0) =>
  [[-w / 2 - grow, 0, -d / 2 - grow], [w / 2 + grow, 0, -d / 2 - grow], [w / 2 + grow, 0, d / 2 + grow], [-w / 2 - grow, 0, d / 2 + grow]]
    .map((q) => worldScr(R, xfApply(xf, [q[0] + dx, q[1], q[2] + dz])));
const EDGES = "repeating-linear-gradient(180deg, rgba(110,128,150,0.38) 0px, rgba(110,128,150,0.38) 1px, rgba(255,255,255,0) 1px, rgba(255,255,255,0) 4px)";

export const BcFiling: React.FC<any> = ({ at, end }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const { W, D, T: TH } = BK;
  const lit = rOut(f, T.sep - 4, T.sep + 8);
  const wipe = rInOut(f, T.sep - 4, T.sep + 10);
  const sh = sheetAt(f), sxf = sheetXf(f);
  const cam = camOf(f);
  const k = SH.W / PG.w;
  // the sheet's shadow on the cover: wide and faint while it hangs, tight as it lands
  const hgt = clamp01(sh.lift / 110);
  const shadowXf = topXf(BOOKXF, TH + 0.4, sh.du + 30 * hgt, SH.z + sh.dw + 40 * hgt, sh.yaw);
  return (
    <PlaceRoot>
      <div style={{ position: "absolute", inset: 0, transformOrigin: `${cam.fx}px ${cam.fy}px`, transform: `translate3d(0px, ${cam.dy.toFixed(2)}px, 0px) scale(${cam.z.toFixed(5)})` }}>
        <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={scrPath(footprint(BOOKXF, W, D, 30, 40, 40))} fill="#0A1E3C" opacity={0.16} style={{ filter: "blur(38px)" }} />
          <path d={scrPath(footprint(BOOKXF, W, D, 4, 8, 10))} fill="#0A1E3C" opacity={0.32} style={{ filter: "blur(10px)" }} />
        </svg>
        <div data-probe-object="the FORM 10-Q book" style={{ position: "absolute", inset: 0 }}>
          <Mesh rig={R} parts={[
            { xf: BOOKXF, faces: parts.back, ramp: BLUE, spec: 0.35 },
            { xf: BOOKXF, faces: parts.block, ramp: PAPER, spec: 0.2, layer: 1 },
            { xf: BOOKXF, faces: parts.front, ramp: BLUE, spec: 0.45, layer: 2 },
            { xf: BOOKXF, faces: parts.spine, ramp: BLUE, spec: 0.5, layer: 3 }
          ]} />
          {/* the page edges on the block's near end and its open side (real fine lines, the paper's leaves) */}
          <OnFace rig={R} xf={BOOKXF} u={-W / 2 + 17} v={-TH + BK.cov + 1} w={(D - 22) / 2 + 0.6} width={W - 22} height={TH - 2 * BK.cov - 2}>
            <div style={{ position: "absolute", inset: 0, background: EDGES }} />
          </OnFace>
          <OnFace rig={R} xf={xfMul(BOOKXF, xfRotY(90))} u={-(D - 22) / 2} v={-TH + BK.cov + 1} w={W / 2 - 11 + 6 + 0.6} width={D - 22} height={TH - 2 * BK.cov - 2}>
            <div style={{ position: "absolute", inset: 0, background: EDGES }} />
          </OnFace>
          {/* the cover's embossed lettering */}
          <OnFace rig={R} xf={topXf(BOOKXF, TH + 0.3)} u={-W / 2} v={-D / 2} w={0} width={W} height={D} probe="the book's cover">
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 90% 70% at 22% 12%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 60%), linear-gradient(160deg, rgba(0,0,0,0) 40%, rgba(4,16,40,0.14) 100%)" }} />
            <div style={{ position: "absolute", left: 34, right: 34, top: 34, bottom: 34, border: "2px solid rgba(190,210,238,0.45)", borderRadius: 4 }} />
            <div style={{ position: "absolute", left: 0, width: W, top: 66, textAlign: "center", fontFamily: SHOUT, fontSize: 40, letterSpacing: 4, color: "#C9DAF1", textShadow: "0 -1.5px 0 rgba(4,16,36,0.55)" }}>BERKSHIRE HATHAWAY INC.</div>
            <div style={{ position: "absolute", left: 0, width: W, top: 300, textAlign: "center", fontFamily: SHOUT, fontSize: 120, letterSpacing: 2, color: "#C9DAF1", textShadow: "0 -2px 0 rgba(4,16,36,0.55)" }}>FORM 10-Q</div>
            <div style={{ position: "absolute", left: 0, width: W, top: 452, textAlign: "center", fontFamily: SHOUT, fontSize: 30, letterSpacing: 6, color: "#A9C2E6" }}>QUARTERLY REPORT</div>
          </OnFace>
          {/* the sheet's shadow on the cover, then the sheet itself */}
          {sh.on > 1e-3 && (
            <OnFace rig={R} xf={shadowXf} u={-SH.W / 2} v={-SH.D / 2} w={0} width={SH.W} height={SH.D} op={sh.on * (0.55 - 0.3 * hgt)}>
              <div style={{ position: "absolute", inset: 0, background: "#04122A", borderRadius: 3, filter: `blur(${(3 + 26 * hgt).toFixed(1)}px)` }} />
            </OnFace>
          )}
          {sh.on > 1e-3 && (
            <OnFace rig={R} xf={sxf} u={-SH.W / 2} v={-SH.D / 2} w={0} width={SH.W} height={SH.D} op={sh.on} probe="the 10-Q cover page">
              <div style={{ position: "absolute", inset: 0, borderRadius: 3, background: "linear-gradient(170deg, #FFFFFF 0%, #F3F6FA 100%)", boxShadow: "inset 0 0 0 1px rgba(40,73,122,0.18)" }} />
              <div style={{ position: "absolute", left: 0, top: 16, width: PG.w, height: PG.h, transformOrigin: "0 0", transform: `scale(${k.toFixed(5)})` }}>
                <CoverPage lit={lit} wipe={wipe} />
              </div>
            </OnFace>
          )}
        </div>
      </div>
    </PlaceRoot>
  );
};

// ── THE WEB HAND-OVER ───────────────────────────────────────────────────────────────────────────────────────────────
// A honeycomb of thin lines (the flow reference's 43–47 s network: lines with small beads, ringed nodes), revealed node by node in
// hops from the anchor; then ten nodes glide onto the split's bays and the rest fades.
const FALLBACK_NODES = Array.from({ length: 10 }, (_, i) => ({ x: 180 + (i % 5) * 180, y: i < 5 ? 960 : 1170 }));
const targets = () => {
  const n = SPLIT.SPLIT_NODES;
  return Array.isArray(n) && n.length === 10 ? n : FALLBACK_NODES;
};
const WEBG = (() => {
  const L = 128, r = seeded(4646);
  const V = [], key = new Map(), E = new Set();
  const vid = (x, y) => {
    const k = `${Math.round(x / 4)}:${Math.round(y / 4)}`;
    if (!key.has(k)) { key.set(k, V.length); V.push({ x: x + (r() - 0.5) * 22, y: y + (r() - 0.5) * 22 }); }
    return key.get(k);
  };
  for (let c = -1; c <= 9; c++) for (let rr = -1; rr <= 9; rr++) {
    const cx = -60 + c * 1.5 * L, cy = 330 + rr * Math.sqrt(3) * L + (Math.abs(c) % 2 ? (Math.sqrt(3) / 2) * L : 0);
    const ids = Array.from({ length: 6 }, (_, k) => vid(cx + L * Math.cos((k * Math.PI) / 3), cy + L * Math.sin((k * Math.PI) / 3)));
    for (let k = 0; k < 6; k++) { const a = ids[k], b = ids[(k + 1) % 6]; E.add(a < b ? `${a}-${b}` : `${b}-${a}`); }
  }
  const inside = (p) => p.x > -40 && p.x < 1120 && p.y > 360 && p.y < 1540;
  const keep = V.map(inside);
  const edges = [...E].map((s) => s.split("-").map(Number)).filter(([a, b]) => keep[a] && keep[b]);
  const adj = V.map(() => []);
  edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
  return { V, edges, adj, keep };
})();
const webPlan = (anchor) => {
  const { V, adj, keep } = WEBG;
  let s = -1, best = 1e9;
  V.forEach((p, i) => { if (!keep[i]) return; const d = Math.hypot(p.x - anchor.x, p.y - anchor.y); if (d < best) { best = d; s = i; } });
  const hop = V.map(() => Infinity), from = V.map(() => -1);
  hop[s] = 0;
  const q = [s];
  while (q.length) { const a = q.shift(); for (const b of adj[a]) if (hop[b] === Infinity) { hop[b] = hop[a] + 1; from[b] = a; q.push(b); } }
  // ten nodes for the ten bays, nearest first, each used once
  const used = new Set(), pick = targets().map((t) => {
    let j = -1, bd = 1e9;
    V.forEach((p, i) => { if (!keep[i] || used.has(i) || hop[i] === Infinity) return; const d = Math.hypot(p.x - t.x, p.y - t.y); if (d < bd) { bd = d; j = i; } });
    used.add(j);
    return j;
  });
  return { s, hop, from, pick };
};
let PLAN = null;
const HOP = 2.1;
export const WebHandover: React.FC<any> = ({ voidOn = 1 }) => {
  const f = useCurrentFrame();
  const W0 = WEB.at;
  if (f < W0 - 1 || f > W0 + WEB.dur + 14) return null;
  if (!PLAN) PLAN = webPlan(filingAnchor(W0));
  const { V, edges } = WEBG, { s, hop, pick } = PLAN;
  const tg = targets();
  const tOf = (i) => W0 + 6 + hop[i] * HOP;
  const drift = -46 * rInOut(f, W0, W0 + 40);
  const conv = rInOut(f, W0 + 28, W0 + 46);
  const pos = (i) => {
    const p = { x: V[i].x + drift, y: V[i].y };
    const j = pick.indexOf(i);
    if (j < 0) return p;
    return { x: p.x + (tg[j].x - p.x) * conv, y: p.y + (tg[j].y - p.y) * conv };
  };
  const ink = mixHex("#7FB4F2", "#0D2D5C", clamp01(voidOn));
  const bead = mixHex("#BFD9F7", "#0D2D5C", clamp01(voidOn));
  const fadeRest = 1 - rInOut(f, W0 + 24, W0 + 40);
  const fadeAll = 1 - rInOut(f, W0 + 46, W0 + 62);
  const out = [];
  // the first stroke: from the lit period line's end to the nearest node
  const a0 = filingAnchor(Math.min(f, W0 + 2));
  const u0 = rInOut(f, W0, W0 + 6);
  const p0 = pos(s);
  out.push(<line key="a" x1={a0.x} y1={a0.y} x2={a0.x + (p0.x - a0.x) * u0} y2={a0.y + (p0.y - a0.y) * u0} stroke={ink} strokeWidth={2.2} strokeLinecap="round" opacity={fadeRest} />);
  edges.forEach(([a, b], k) => {
    const [i, j] = hop[a] <= hop[b] ? [a, b] : [b, a];
    if (hop[i] === Infinity) return;
    const t0 = tOf(i), t1 = Math.max(tOf(j), t0 + HOP);
    const u = rInOut(f, t0, t1 + 1.5);
    if (u <= 1e-3) return;
    const op = fadeRest * fadeAll;
    if (op <= 1e-3) return;
    const A = pos(i), B = pos(j), X = { x: A.x + (B.x - A.x) * u, y: A.y + (B.y - A.y) * u };
    out.push(<line key={`e${k}`} x1={A.x} y1={A.y} x2={X.x} y2={X.y} stroke={ink} strokeWidth={2} strokeLinecap="round" opacity={op} />);
    for (const m of [0.33, 0.66]) if (u > m) out.push(<circle key={`b${k}_${m}`} cx={A.x + (B.x - A.x) * m} cy={A.y + (B.y - A.y) * m} r={2.6} fill={bead} opacity={op} />);
  });
  V.forEach((_, i) => {
    if (!WEBG.keep[i] || hop[i] === Infinity) return;
    const on = rOut(f, tOf(i), tOf(i) + 4);
    if (on <= 1e-3) return;
    const j = pick.indexOf(i);
    const op = on * (j >= 0 ? (j === 9 ? 0.55 : 1) : fadeRest) * fadeAll;
    if (op <= 1e-3) return;
    const p = pos(i), big = j >= 0 ? 1 + 0.6 * conv : 1;
    out.push(
      <g key={`n${i}`} opacity={op}>
        {j >= 0 && conv > 0.01 && <circle cx={p.x} cy={p.y} r={26 * conv} fill={THREAD} opacity={0.22 * conv} style={{ filter: "blur(6px)" }} />}
        <circle cx={p.x} cy={p.y} r={8 * big} fill={voidOn > 0.5 ? "#FFFFFF" : "#0A2346"} stroke={ink} strokeWidth={2.2} />
        <circle cx={p.x} cy={p.y} r={3 * big} fill={ink} />
      </g>
    );
  });
  return (
    <svg data-probe-object="the web hand-over" width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {out}
    </svg>
  );
};
