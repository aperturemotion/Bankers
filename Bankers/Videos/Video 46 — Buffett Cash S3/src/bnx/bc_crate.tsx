// @ts-nocheck
// V46 "CLEAN 3-D STORY" (builder CRATE, 2026-12-21 late night) — THE STEEL SHELF RACK OF CRATES (the reference's 0–9 s rack:
// Resources/ref-clean3d/f_1, f_3). One monochrome blue-steel material for every part, toy-clean boxes with just enough detail
// (perforated uprights, step beams, a glass shelf with a light line, white label tabs), soft contact shadow, the figure printed on
// the rack's top beam. Two bays × five levels = TEN crates, each filled with banded $100 straps (stacks of thin notes with a white band).
// Used by bc_hook (the $352B pile + the $42M crate on the floor rails), bc_split (nine of ten crates lit TREASURY BILLS) and
// bc_stacks (the rack repeating sideways into the fog).
//
// Painter's order (one SVG painter, layers first, then view depth): the back posts/beams; the levels ABOVE the eye from the top down
// (crates, then the deck under them); the levels BELOW the eye from the floor up (deck, then its crates); the front posts; the sign.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, mixHex, rInOut, rOut } from "./anim";
import { CB, FY, Mesh, OnFace, Straps, pose, tone } from "./bc";
import { calmStraps } from "./bc_money";
import { Mono } from "./bc_rowkit";
import { worldScr, worldView, wound, xfApply, xfMul, xfScale, xfTrans } from "./tk_rig";
import { SHOUT, VOICE } from "./fonts";

// ── one material family: blue steel (ramps dark → light) ─────────────────────────────────────────────────────────────
export const RM = {
  rack: ["#0E1D33", "#1B3256", "#30578C", "#7AA1D3", "#E2ECF8"],
  crate: ["#09121F", "#132238", "#20375A", "#55739E", "#BFD0E6"],
  lit: ["#13243D", "#24406A", "#3D66A0", "#9DBBE2", "#F4F8FD"],
  note: ["#1A2A42", "#33496B", "#5F7DA6", "#A9BFDC", "#EEF4FB"],
  band: ["#46597A", "#7D93B6", "#B4C6DF", "#E4ECF7", "#FFFFFF"],
  deck: ["#0A1525", "#132542", "#22406B", "#5E83B5", "#CCDCF0"]
};
export const FOG = "#082043";

// ── dimensions (world px; the rack's local origin is its floor centre, v up is negative, +w toward the camera) ──────────
export const RK = (() => {
  const W = 900, D = 300, POST = 34, N = 5;
  const LV = [-70, -280, -490, -700, -910]; // deck tops
  const TOP0 = -1110, TOP1 = -1280; // the top beam (sign), bottom/top
  const BAY = (W - 3 * POST) / 2;
  const BX = [-(BAY / 2 + POST / 2), BAY / 2 + POST / 2];
  return { W, D, POST, N, LV, TOP0, TOP1, BAY, BX, CW: 350, CH: 150, CD: 240, FH: 62, SH: 12.5, NMAX: 9 };
})();
/** the slot index of crate (level, bay): level 0 is the floor level */
export const slot = (lv, bay) => lv * 2 + bay;
/** a crate's centre in the rack's local frame (front face centre, half height) */
export const crateFront = (i) => [RK.BX[i % 2], RK.LV[Math.floor(i / 2)] - RK.CH / 2, RK.CD / 2 - 10];

// a plain six-face box (u0..u1, v0..v1, w0..w1)
const boxMemo = new Map();
export const box6 = (u0, u1, v0, v1, w0, w1) => {
  const k = [u0, u1, v0, v1, w0, w1].map((x) => x.toFixed(2)).join(":");
  if (boxMemo.has(k)) return boxMemo.get(k);
  const P = (u, v, w) => [u, v, w];
  const F = [
    { pts: [P(u0, v0, w1), P(u1, v0, w1), P(u1, v1, w1), P(u0, v1, w1)], n: [0, 0, 1] },
    { pts: [P(u1, v0, w0), P(u0, v0, w0), P(u0, v1, w0), P(u1, v1, w0)], n: [0, 0, -1] },
    { pts: [P(u0, v0, w0), P(u1, v0, w0), P(u1, v0, w1), P(u0, v0, w1)], n: [0, -1, 0] },
    { pts: [P(u0, v1, w1), P(u1, v1, w1), P(u1, v1, w0), P(u0, v1, w0)], n: [0, 1, 0] },
    { pts: [P(u0, v0, w0), P(u0, v0, w1), P(u0, v1, w1), P(u0, v1, w0)], n: [-1, 0, 0] },
    { pts: [P(u1, v0, w1), P(u1, v0, w0), P(u1, v1, w0), P(u1, v1, w1)], n: [1, 0, 0] }
  ].map((f) => ({ ...f, pass: 1, mat: 0 }));
  const out = wound(F);
  boxMemo.set(k, out);
  return out;
};
/** a bin's side wall: full height at the back, sloping down to the low front (u0..u1 thick) */
const sideMemo = new Map();
export const sideWall = (u0, u1, CH, FH, CD) => {
  const k = [u0, u1, CH, FH, CD].join(":");
  if (sideMemo.has(k)) return sideMemo.get(k);
  const prof = [[-CD / 2, 0], [CD / 2, 0], [CD / 2, -FH], [CD / 2 - 40, -FH - 6], [-CD / 2 + 30, -CH], [-CD / 2, -CH]]; // (w, v)
  const F = [];
  F.push({ pts: prof.map(([w, v]) => [u1, v, w]), n: [1, 0, 0] });
  F.push({ pts: [...prof].reverse().map(([w, v]) => [u0, v, w]), n: [-1, 0, 0] });
  for (let i = 0; i < prof.length; i++) {
    const [wa, va] = prof[i], [wb, vb] = prof[(i + 1) % prof.length];
    const dw = wb - wa, dv = vb - va, l = Math.hypot(dw, dv) || 1;
    F.push({ pts: [[u0, va, wa], [u1, va, wa], [u1, vb, wb], [u0, vb, wb]], n: [0, dw / l, -dv / l] });
  }
  const out = wound(F.map((f) => ({ ...f, pass: 1, mat: 0 })));
  sideMemo.set(k, out);
  return out;
};
/** a flat quad facing +w at depth w (a groove, a tab, a glow) */
export const quadW = (u0, u1, v0, v1, w) => wound([{ pts: [[u0, v0, w], [u1, v0, w], [u1, v1, w], [u0, v1, w]], n: [0, 0, 1], pass: 1, mat: 0 }]);
/** a flat quad facing up (−v) at height v (a deck panel, a top face print) */
export const quadV = (u0, u1, w0, w1, v) => wound([{ pts: [[u0, v, w0], [u1, v, w0], [u1, v, w1], [u0, v, w1]], n: [0, -1, 0], pass: 1, mat: 0 }]);

const fogFill = (ramp, dim, fog, extra = 0) => (dw) => mixHex(tone(ramp, dw, dim), FOG, fog + extra);
const flat = (c, fog = 0) => () => mixHex(c, FOG, fog);

// ── the crate (a bin with a low front, open top) and its straps ────────────────────────────────────────────────────────
/** parts of ONE crate posed at xf (crate local origin = bottom centre), filled to n straps per stack (0..NMAX, fractional = a strap
 *  still gliding down into place). near: +1 when the camera sees its right wall from outside, −1 its left. below: the eye is below it. */
export const crateParts = ({ xf, n = RK.NMAX, base, lit = 0, dim = 0, fog = 0, near = 1, below = false, tab = true, fh, skey, land }) => {
  const { CW, CH, CD, SH } = RK;
  const FH = fh ?? RK.FH;
  const T = 7, ramp = lit > 0.5 ? RM.lit : RM.crate;
  const shell = fogFill(ramp, dim, fog, lit > 0.5 ? 0 : 0);
  const P = [];
  const L = (k) => base + k;
  P.push({ xf, faces: box6(-CW / 2, CW / 2, -T, 0, -CD / 2, CD / 2), fill: shell, layer: L(below ? 2.8 : 1), spec: 0.3 });
  P.push({ xf, faces: box6(-CW / 2, CW / 2, -CH, 0, -CD / 2, -CD / 2 + T), fill: shell, layer: L(1), spec: 0.3 });
  const wallL = sideWall(-CW / 2, -CW / 2 + T, CH, FH, CD), wallR = sideWall(CW / 2 - T, CW / 2, CH, FH, CD);
  P.push({ xf, faces: wallL, fill: shell, layer: L(near < 0 ? 3 : 1), spec: 0.3 });
  P.push({ xf, faces: wallR, fill: shell, layer: L(near > 0 ? 3 : 1), spec: 0.3 });
  // the straps: the film's photo $100 straps (bc.Straps, toned MONO like ROW's), painted between the shell and the front wall
  P.push({ layer: L(2), straps: { xf, n, dim, fog, lit, key: skey ?? "c", land, T } });
  P.push({ xf, faces: box6(-CW / 2, CW / 2, -FH, 0, CD / 2 - T, CD / 2), fill: shell, layer: L(3), spec: 0.35 });
  // the front lip and the white label tab (the reference's white tabs)
  P.push({ xf, faces: box6(-CW / 2 - 2, CW / 2 + 2, -FH - 6, -FH, CD / 2 - T - 2, CD / 2 + 2), fill: fogFill(ramp, dim - 0.1, fog), layer: L(3.1), spec: 0.6 });
  if (tab) P.push({ xf, faces: quadW(-60, 60, -FH + 10, -FH + 44, CD / 2 + 0.6), fill: flat(mixHex(lit > 0.5 ? "#FFFFFF" : "#DCE6F2", "#5A6E8C", dim), fog), layer: L(3.2) });
  return P;
};

// ── the photo straps inside a crate, and the painter that interleaves them with the mesh ───────────────────────────────
export const NC = 7, SK = 0.85; // courses per crate (two straps a course, front and back), the straps' scale inside the crate
const hashKey = (k) => { let h = 7; for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) % 100000; return 600 + (h % 9000); };
/** the strap list of one crate marker at frame g (world space) */
export const crateStraps = (m, g) => {
  const o = xfApply(m.xf, [0, -m.T, 0]);
  const nC = Math.max(0, Math.min(NC, Math.round((m.n / RK.NMAX) * NC)));
  const col = { key: m.key, x: o[0], z: o[2], base: o[1], courses: m.land ? NC : nC, per: 2, seed: hashKey(m.key), h: 48, fly: 12, land: m.land };
  const S = xfMul(xfTrans(o), xfMul(xfScale(SK), xfTrans([-o[0], -o[1], -o[2]])));
  const raw = calmStraps(col, g);
  const map = new Map(raw.map((s) => [s.x, xfMul(S, s.x)]));
  return raw.map((s) => ({ ...s, x: map.get(s.x), under: s.under ? map.get(s.under) ?? xfMul(S, s.under) : undefined }));
};
export const PaintParts: React.FC<any> = ({ rig, parts, probe }) => {
  const f = useCurrentFrame();
  const sorted = [...parts].sort((a, b) => (a.layer ?? 0) - (b.layer ?? 0));
  const out = [];
  let seg = [];
  const flush = () => { if (seg.length) out.push(<Mesh key={`m${out.length}`} rig={rig} parts={seg} />); seg = []; };
  for (const p of sorted) {
    if (!p.straps) { seg.push(p); continue; }
    flush();
    const m = p.straps;
    const list = crateStraps(m, f);
    if (list.length) out.push(
      <Mono key={`s${out.length}`} op={1 - m.fog}>
        <Straps id={`cs${m.key}`} rig={rig} cols={[{ key: m.key, x: 0, z: 0, list, dim: (m.dim ?? 0) * 0.9 - 0.12 * (m.lit ?? 0) }]} probe="$100 straps in a crate" />
      </Mono>
    );
  }
  flush();
  return <div data-probe-object={probe} style={{ position: "absolute", inset: 0 }}>{out}</div>;
};

// ── the rack ───────────────────────────────────────────────────────────────────────────────────────────────────────────
/** crates: ten states { n, lit, dim, on } (slot order: level 0 left, level 0 right, level 1 left …); a missing/off slot is empty */
export const rackParts = ({ rig, xf, crates = [], fog = 0, glass = 2, deckDim = 0, skeyBase = "r" }) => {
  const { W, D, POST, N, LV, TOP0, TOP1 } = RK;
  const eyeY = rig.cy;
  const rf = fogFill(RM.rack, deckDim, fog);
  const df = fogFill(RM.deck, deckDim, fog);
  const P = [];
  const postX = [-W / 2 + POST / 2, 0, W / 2 - POST / 2];
  // back posts, back beams (layer 0)
  for (const x of postX) P.push({ xf, faces: box6(x - POST / 2, x + POST / 2, TOP0, 0, -D / 2, -D / 2 + POST), fill: rf, layer: 0, spec: 0.5 });
  for (const v of [...LV, TOP0 + 30]) P.push({ xf, faces: box6(-W / 2, W / 2, v, v + 26, -D / 2, -D / 2 + 18), fill: rf, layer: 0.5, spec: 0.5 });
  // the end frames' side rails (seen from outside at the two ends)
  for (const s of [-1, 1]) for (const v of [...LV, TOP0 + 30]) P.push({ xf, faces: box6(s * W / 2 - (s > 0 ? 14 : 0), s * W / 2 + (s < 0 ? 14 : 0), v, v + 22, -D / 2, D / 2), fill: rf, layer: 0.6, spec: 0.5 });
  // the level order (see the file head)
  const worldY = (v) => xfApply(xf, [0, v, 0])[1];
  const levels = [...LV.map((v, k) => ({ k, v })), { k: N, v: TOP0 }];
  const above = levels.filter((l) => worldY(l.v) < eyeY).sort((a, b) => b.k - a.k);
  const belowL = levels.filter((l) => worldY(l.v) >= eyeY).sort((a, b) => a.k - b.k);
  let base = 10;
  const deck = (l, layer) => {
    const v = l.v, isGlass = l.k === glass;
    // the step beams front and back, the deck panel between (a glass panel on the glass level)
    P.push({ xf, faces: box6(-W / 2, W / 2, v, v + 30, D / 2 - 20, D / 2), fill: rf, layer: layer + 0.2, spec: 0.7 });
    if (l.k < N) P.push({ xf, faces: box6(-W / 2 + 6, W / 2 - 6, v, v + 6, -D / 2 + 10, D / 2 - 20), fill: isGlass ? () => `rgba(150,190,240,${(0.2 * (1 - fog)).toFixed(3)})` : df, layer, spec: 0.3 });
    else P.push({ xf, faces: box6(-W / 2, W / 2, v, v + 8, -D / 2, D / 2 - 20), fill: rf, layer, spec: 0.5 });
  };
  const cratesOn = (l, layer) => {
    if (l.k >= N) return;
    for (const bay of [0, 1]) {
      const c = crates[slot(l.k, bay)];
      if (!c || (c.on ?? 1) <= 1e-3) continue;
      const cxf = { m: xf.m, t: xfApply(xf, [RK.BX[bay], l.v, (c.dz ?? 0) - 8]) };
      const vc = worldView(rig, xfApply(cxf, [0, -RK.CH / 2, 0]));
      P.push(...crateParts({ xf: cxf, n: c.n, base: layer, lit: c.lit ?? 0, dim: c.dim ?? 0, fog: Math.max(fog, 1 - (c.on ?? 1)), near: vc[0] < 0 ? 1 : -1, below: worldY(l.v) < eyeY, skey: `${skeyBase}${slot(l.k, bay)}`, land: c.land }));
    }
  };
  for (const l of above) { cratesOn(l, base); base += 5; deck(l, base); base += 5; }
  for (const l of belowL) { deck(l, base); base += 5; cratesOn(l, base); base += 5; }
  // front posts and the foot plates
  for (const x of postX) {
    P.push({ xf, faces: box6(x - POST / 2, x + POST / 2, TOP0, 0, D / 2 - POST, D / 2), fill: rf, layer: 900, spec: 0.55 });
    P.push({ xf, faces: box6(x - 30, x + 30, -8, 0, D / 2 - 50, D / 2 + 10), fill: rf, layer: 901, spec: 0.5 });
  }
  // the top beam (the sign), proud of the posts
  P.push({ xf, faces: box6(-W / 2 - 8, W / 2 + 8, TOP1, TOP0 + 20, D / 2 - 26, D / 2 + 14), fill: fogFill(RM.rack, deckDim - 0.08, fog), layer: 950, spec: 0.8 });
  return P;
};

/** the perforations down each front upright (the reference's slotted posts) — printed on the post faces */
export const PostHoles: React.FC<any> = ({ rig, xf, fog = 0 }) => {
  const { W, POST, D, TOP0 } = RK;
  const H = -TOP0 - 30;
  const c = mixHex("#0A1424", FOG, fog);
  return (
    <>
      {[-W / 2 + POST / 2, 0, W / 2 - POST / 2].map((x) => (
        <OnFace key={x} rig={rig} xf={xf} u={x - POST / 2} v={TOP0 + 30} w={D / 2 + 0.4} width={POST} height={H}>
          <div data-print style={{ position: "absolute", left: 9, top: 0, width: 5, height: H, backgroundImage: `repeating-linear-gradient(180deg, ${c} 0 9px, transparent 9px 22px)`, borderRadius: 2, opacity: 0.85 }} />
          <div data-print style={{ position: "absolute", right: 9, top: 6, width: 5, height: H - 6, backgroundImage: `repeating-linear-gradient(180deg, ${c} 0 9px, transparent 9px 22px)`, borderRadius: 2, opacity: 0.85 }} />
        </OnFace>
      ))}
    </>
  );
};
/** the print on the top beam: a gloss sheen + whatever the scene writes there (children, laid out in the beam's W × H px) */
export const SignPrint: React.FC<any> = ({ rig, xf, fog = 0, sheen = 0.35, children }) => {
  const { W, D, TOP0, TOP1 } = RK;
  const w = W + 16, h = TOP0 + 20 - TOP1;
  return (
    <OnFace rig={rig} xf={xf} u={-w / 2} v={TOP1} w={D / 2 + 14.5} width={w} height={h} probe="the rack's top beam">
      <div data-print style={{ position: "absolute", inset: 0, background: `linear-gradient(170deg, rgba(255,255,255,${(0.16 * sheen * (1 - fog)).toFixed(3)}) 0%, rgba(255,255,255,0) 38%, rgba(255,255,255,${(0.08 * sheen * (1 - fog)).toFixed(3)}) 60%, rgba(255,255,255,0) 72%)` }} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - fog }}>{children}</div>
    </OnFace>
  );
};
/** the crate tabs' small print (on the white tab of each crate whose `tag` is set) */
export const TabPrints: React.FC<any> = ({ rig, xf, crates = [] }) => (
  <>
    {crates.map((c, i) => {
      if (!c || !c.tag || (c.tagOn ?? 1) <= 1e-3 || (c.on ?? 1) <= 1e-3) return null;
      const lv = Math.floor(i / 2), bay = i % 2;
      const cxf = { m: xf.m, t: xfApply(xf, [RK.BX[bay], RK.LV[lv], (c.dz ?? 0) - 8]) };
      return (
        <OnFace key={i} rig={rig} xf={cxf} u={-60} v={-RK.FH + 10} w={RK.CD / 2 + 0.9} width={120} height={34} op={(c.tagOn ?? 1) * (c.on ?? 1)}>
          <div data-print style={{ position: "absolute", left: 0, top: 6, width: 120, textAlign: "center", fontFamily: SHOUT, fontSize: 23, letterSpacing: 1, lineHeight: 1, color: "#0B3A78", whiteSpace: "nowrap" }}>{c.tag}</div>
        </OnFace>
      );
    })}
  </>
);
/** the glass shelf's light line: a thin bright line along the glass deck's front edge, running past the rack on both sides,
 *  with a brighter glint travelling along it (sweep 0 → 1) */
export const GlassLine: React.FC<any> = ({ rig, xf, level = 2, sweep = 0, on = 1, ext = 620 }) => {
  if (on <= 1e-3) return null;
  const v = RK.LV[level] + 2, w = RK.D / 2 + 2;
  const a = worldScr(rig, xfApply(xf, [-RK.W / 2 - ext, v, w])), b = worldScr(rig, xfApply(xf, [RK.W / 2 + ext, v, w]));
  const g = worldScr(rig, xfApply(xf, [-RK.W / 2 - ext + (RK.W + 2 * ext) * sweep, v, w]));
  const id = `gl${Math.round(a[0])}_${Math.round(a[1])}`;
  return (
    <svg data-probe-object="the glass shelf's light line" width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: on }}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}>
          <stop offset="0" stopColor="#BFD8F5" stopOpacity="0" />
          <stop offset="0.18" stopColor="#D9E9FA" stopOpacity="0.85" />
          <stop offset="0.82" stopColor="#D9E9FA" stopOpacity="0.85" />
          <stop offset="1" stopColor="#BFD8F5" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#9CC6F5" strokeOpacity={0.7} strokeWidth={16} filter={`url(#${id}b)`} />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={`url(#${id})`} strokeWidth={3.6} />
      {sweep > 0.001 && sweep < 0.999 && <><ellipse cx={g[0]} cy={g[1]} rx={150} ry={12} fill="#CFE3FA" opacity={0.75 * Math.sin(Math.PI * sweep)} filter={`url(#${id}b)`} /><ellipse cx={g[0]} cy={g[1]} rx={70} ry={4} fill="#FFFFFF" opacity={Math.sin(Math.PI * sweep)} /></>}
    </svg>
  );
};
/** the whole rack: painter mesh + post perforations + tab prints + glass line + the sign's print */
export const Rack: React.FC<any> = ({ rig, x = 540, z = 0, yaw = 0, skey = "r", crates, fog = 0, glass = 2, sweep = 0, glassOn = 1, sign, op, probe = "the steel shelf rack of crates" }) => {
  const xf = pose(x, FY, z, yaw);
  return (
    <div data-probe-object={probe} style={{ position: "absolute", inset: 0, opacity: op }}>
      <PaintParts rig={rig} parts={rackParts({ rig, xf, crates, fog, glass, skeyBase: skey })} />
      <PostHoles rig={rig} xf={xf} fog={fog} />
      <TabPrints rig={rig} xf={xf} crates={crates} />
      {glass >= 0 && <GlassLine rig={rig} xf={xf} level={glass} sweep={sweep} on={glassOn * (1 - fog)} />}
      <SignPrint rig={rig} xf={xf} fog={fog}>{sign}</SignPrint>
    </div>
  );
};
/** the footprint corners (a shadow caster for Ground) */
export const rackCorners = (x = 540, z = 0, yaw = 0) => {
  const xf = pose(x, FY, z, yaw), o = [];
  for (const u of [-RK.W / 2, RK.W / 2]) for (const v of [RK.TOP1, 0]) for (const w of [-RK.D / 2, RK.D / 2]) o.push(xfApply(xf, [u, v, w]));
  return o;
};
/** a world point of the rack (local u, v, w) */
export const rackPt = (x, z, yaw, q) => xfApply(pose(x, FY, z, yaw), q);

// ── the floor rails and a lone crate riding them ─────────────────────────────────────────────────────────────────────
export const railParts = ({ xf, len = 1500, gauge = 300, fog = 0 }) => {
  const P = [];
  const rf = fogFill(RM.rack, 0.1, fog);
  for (const s of [-1, 1]) {
    const u = (s * gauge) / 2;
    P.push({ xf, faces: box6(u - 14, u + 14, -10, 0, 0, len), fill: rf, layer: 0, spec: 0.8 });
    P.push({ xf, faces: box6(u - 5, u + 5, -16, -10, 0, len), fill: fogFill(RM.rack, -0.15, fog), layer: 1, spec: 0.9 });
  }
  return P;
};

// ── the anton type used on the sign ──────────────────────────────────────────────────────────────────────────────────
export const anton = (size, color = "#F4F8FD", track = 1) => ({ fontFamily: SHOUT, fontWeight: 400, fontSize: size, letterSpacing: track, color, whiteSpace: "nowrap", lineHeight: 1 });
export const figtree = (size, color = "#F4F8FD") => ({ fontFamily: VOICE, fontWeight: 700, fontSize: size, color, whiteSpace: "nowrap", lineHeight: 1 });
/** a word that lights on its frame (fade + 8 px settle), for the sign */
export const Lit: React.FC<any> = ({ on, style, children }) => (
  <div style={{ ...style, opacity: clamp01(on), transform: `translateY(${(8 * (1 - clamp01(on))).toFixed(2)}px)` }}>{children}</div>
);
export { rOut };
