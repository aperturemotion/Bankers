// @ts-nocheck
// V46 S3 ("Buffett Cash", the Style 3 rebuild of 2026-12-21) — the film's shared object kit. Built ONLY from the V35 engine's
// primitives (solid_engine prism, tk_rig paintXf / XPlane / worldScr, sales_cash's $100 straps, counter_drums' engraving look):
// the same projected-solid build every V27–V35 object uses, wrapped so a place can say "these parts, this pose".
import React from "react";
import { clamp01, mixHex, rOut } from "./anim";
import { figure, label } from "./kit";
import { cw, prism, rampAt } from "./solid_engine";
import { XPlane, mapPath, paintXf, rrectPts, worldScr, wound, xfApply, xfMul, xfRotX, xfRotY, xfRotZ, xfScale, xfTrans } from "./tk_rig";
import { CB, CashBody, CashContact, CashDrop, CashTopPlanes, cashFace, cashXf } from "./sales_cash";
import { TK_FLOOR_Y } from "./tk_slab";
import { seeded } from "./common";
import { scrHull } from "./sales_stack";
import { Pool3D } from "./s3";
import { SENTENCES, WORDS } from "./captions";
import { SHOUT } from "./fonts";

export { CB, cashFace };
export const FY = TK_FLOOR_Y;

/** the house projection rig (tk_slab's tkRig, every V35 place uses it) */
export const rigOf = (o = {}) => ({ cx: o.cx ?? 540, cy: FY - (o.eye ?? 1000), persp: o.lens ?? 3600, yaw: o.yaw ?? 10, pitch: o.pitch ?? 2 });
/** a pose: translate, then yaw, pitch, roll */
export const pose = (x, y, z, yaw = 0, pitch = 0, roll = 0, k = 1) =>
  xfMul(xfTrans([x, y, z]), xfMul(xfRotY(yaw), xfMul(xfRotX(pitch), xfMul(xfRotZ(roll), xfScale(k)))));
/** a world point on screen, as the action camera's {x, y} */
export const at3 = (rig, p) => {
  const s = worldScr(rig, p);
  return { x: s[0], y: s[1] };
};
export const atXf = (rig, xf, q) => at3(rig, xfApply(xf, q));

// ── the take's word frames, read straight off the captions ───────────────────────────────────────────────────────────
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9$%&]/g, "");
export const sen = (scene, n = 0) => {
  const s = SENTENCES.filter((x) => x.scene === scene)[n];
  if (!s) throw new Error(`bc: no sentence ${scene} #${n}`);
  return s;
};
/** the frame a word starts, inside the n-th sentence of a scene (a multi-word chip matches by its first word) */
export const wf = (scene, word, n = 0, occ = 1) => {
  const s = sen(scene, n);
  const hits = WORDS.filter((x) => x.at >= s.at && x.at <= s.end && (norm(x.word) === norm(word) || norm(x.word.split(" ")[0]) === norm(word)));
  if (hits.length < occ) throw new Error(`bc: "${word}" (#${occ}) not in ${scene} #${n} ("${s.text}")`);
  return hits[occ - 1].at;
};

// ── materials (ramps dark → light, the V35 family: graphite steel, blue steel, paper) ──────────────────────────────────
export const M = {
  steel: ["#1F2328", "#2E353D", "#4B5662", "#C2C6CB", "#F7F7F8"],
  plate: ["#1C2025", "#272C33", "#3C444E", "#858E98", "#ECEEEF"],
  body: ["#1A1D22", "#22272C", "#323941", "#697584", "#E3E5E7"],
  rubber: ["#0F1214", "#16181B", "#1F2328", "#313841", "#5D6A79"],
  blue: ["#0D192D", "#0F233B", "#163155", "#2C6AB0", "#C1D0E4"],
  navy: ["#06101D", "#0B1A2E", "#12294A", "#245791", "#9DBCE0"],
  paper: ["#4E5560", "#7E8793", "#B4BDC8", "#E0E6EE", "#F8FAFC"],
  wood: ["#0E1218", "#161D26", "#222C38", "#3E4D60", "#8E9DB0"]
};
export const INK = { light: "#EFF5FB", soft: "#D5E4F6", label: "#9DC0EA", groove: "#161A1E", lip: "#9CA3AB", navy: "#00244D", blue: "#0059C0" };

/** the house face tone (counter_plinth.tone): bevels catch the light, caps sit a step darker, walls follow the key */
export const tone = (r, dw, dim = 0) => {
  const k = 1 - 0.45 * dim;
  return rampAt(r, k * (dw.face.bev ? Math.min(1, 0.95 * dw.light + 0.16) : dw.face.cap ? 0.62 * dw.light + 0.06 : 0.8 * dw.light + 0.04));
};
/** a rounded box: outline w × h in (u, v) centred on (cu, cv), depth d along w centred on cwz */
export const slab = (w, h, d, bev = 3, r = 4, cu = 0, cv = 0, cwz = 0) => wound(prism(rrectPts(w, h, r, 3, cu, cv), d, bev, 0, 1, () => false, [0, 0, cwz]));
/** a prism from any 2-D outline (u, v), depth d */
export const outline = (pts, d, bev = 2, cwz = 0) => wound(prism(cw(pts), d, bev, 0, 1, () => false, [0, 0, cwz]));
/** a cylinder along w (a wheel), centred on (cu, cv) */
export const cylZ = (cu, cv, r, w0, w1, segs = 28) => {
  const ring = Array.from({ length: segs }, (_, i) => [r * Math.cos((i / segs) * 2 * Math.PI), r * Math.sin((i / segs) * 2 * Math.PI)]);
  return wound(prism(cw(ring), w1 - w0, 0, 0, 1, () => false, [cu, cv, (w0 + w1) / 2]));
};
/** faces moved by a transform (normals turned with them) */
export const moveFaces = (faces, x) => faces.map((f) => ({ ...f, pts: f.pts.map((p) => xfApply(x, p)), n: xfApply({ m: x.m, t: [0, 0, 0] }, f.n) }));
/** a cylinder standing upright (axis along v): a post */
export const cylV = (u, w, v0, v1, r, segs = 24) => moveFaces(cylZ(0, 0, r, -(v1 - v0) / 2, (v1 - v0) / 2, segs), { m: xfRotX(90).m, t: [u, (v0 + v1) / 2, w] });
/** a cylinder lying along u: an axle, a beam */
export const cylU = (v, w, u0, u1, r, segs = 24) => moveFaces(cylZ(0, 0, r, -(u1 - u0) / 2, (u1 - u0) / 2, segs), { m: xfRotY(90).m, t: [(u0 + u1) / 2, v, w] });

/** ONE painter's pass over several posed parts (far faces first), each in its own ramp */
export const Mesh: React.FC<any> = ({ rig, parts, probe, op }) => {
  const all = [];
  parts.forEach((p, pi) => {
    if (!p || p.on === 0) return;
    const map = (q) => xfApply(p.xf, q);
    for (const dw of paintXf(p.faces, map, rig, p.spec ?? 0.5)) all.push({ dw, p, pi });
  });
  all.sort((a, b) => (a.p.layer ?? 0) - (b.p.layer ?? 0) || a.dw.depth - b.dw.depth);
  return (
    <svg data-probe-object={probe} width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: op }}>
      {all.map(({ dw, p }, k) => {
        const c = p.fill ? p.fill(dw) : tone(p.ramp, dw, p.dim ?? 0);
        return <path key={k} d={dw.d} fill={c} stroke={c} strokeWidth={0.6} strokeLinejoin="round" />;
      })}
    </svg>
  );
};
/** a plain svg layer for paths drawn in world space */
export const Svg: React.FC<any> = ({ children, op }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: op }}>{children}</svg>
);
export const wpath = (rig, xf, pts, close = true) => mapPath((q) => xfApply(xf, q), rig, pts, close);

/** a flat print ON an object's face: an XPlane in the object's own frame (u, v at the print's top-left, w its depth) */
export const OnFace: React.FC<any> = ({ rig, xf, u, v, w, width, height, op = 1, probe, children }) => (
  <XPlane rig={rig} x={xf} u={u} v={v} w={w} width={width} height={height} op={clamp01(op)} probe={probe}>
    <div style={{ position: "relative", width, height }}>{children}</div>
  </XPlane>
);
/** engraved print (V35 Engraved: a groove and a lip under the painted letters), centred on (uc, vc) */
export const Engrave: React.FC<any> = ({ rig, xf, uc, vc, w, size, text, on = 1, width = 600, paint = INK.soft, probe }) => {
  const run = (dy, col, o) => (
    <span style={{ display: "block", position: "absolute", left: 0, top: dy, width, textAlign: "center", ...label(size, col), opacity: o }}>{text}</span>
  );
  return (
    <>
      <OnFace rig={rig} xf={xf} u={uc - width / 2} v={vc - size / 2 - 2} w={w + 0.4} width={width} height={size + 4} probe={probe}>
        {run(1.2, INK.lip, 0.35)}
        {run(0, INK.groove, 0.8)}
      </OnFace>
      <OnFace rig={rig} xf={xf} u={uc - width / 2} v={vc - size / 2 - 2} w={w + 0.5} width={width} height={size + 4} op={on} probe={probe}>
        {run(0, paint, 1)}
      </OnFace>
    </>
  );
};

/** an Anton figure standing over a world point (bottom-centre at it), with an optional label above it — V35's TopLabel */
export const Fig: React.FC<any> = ({ rig, p, on = 0, fig, sub, subOn = 0, size = 84, gap = 14, probe, dark = 0 }) => {
  if (on <= 3e-3 && subOn <= 3e-3) return null;
  const s = worldScr(rig, p), Wd = 640;
  const ink = mixHex(INK.light, INK.navy, dark), inkS = mixHex(INK.label, INK.blue, dark);
  return (
    <>
      {sub && subOn > 3e-3 && (
        <div data-probe-label={probe} style={{ position: "absolute", left: 0, top: 0, width: Wd, textAlign: "center", opacity: clamp01(subOn),
          transform: `translate(${(s[0] - Wd / 2).toFixed(2)}px, ${(s[1] - size - gap - 34 + 12 * (1 - subOn)).toFixed(2)}px)`, ...label(27, inkS) }}>{sub}</div>
      )}
      {on > 3e-3 && (
        <div data-probe-label={probe} style={{ position: "absolute", left: 0, top: 0, width: Wd, textAlign: "center", opacity: clamp01(on),
          transform: `translate(${(s[0] - Wd / 2).toFixed(2)}px, ${(s[1] - size - gap + 12 * (1 - on)).toFixed(2)}px)`, ...figure(size, ink) }}>{fig}</div>
      )}
    </>
  );
};
/** a small label hanging under a world point */
export const Lab: React.FC<any> = ({ rig, p, on = 0, text, dark = 0, probe }) => {
  if (on <= 3e-3) return null;
  const s = worldScr(rig, p), Wd = 640;
  return (
    <div data-probe-label={probe} style={{ position: "absolute", left: 0, top: 0, width: Wd, textAlign: "center", opacity: clamp01(on),
      transform: `translate(${(s[0] - Wd / 2).toFixed(2)}px, ${(s[1] + 8 * (1 - on)).toFixed(2)}px)`, ...label(26, mixHex(INK.label, INK.blue, dark)) }}>{text}</div>
  );
};

// ── the display base an object stands on: a graphite steel plinth with an engraved word (V35's plinth family) ──────────
export const BASE_H = 70;
const baseMemo = new Map();
export const baseParts = (w, d, h = BASE_H) => {
  const k = `${w}:${d}:${h}`;
  if (!baseMemo.has(k)) baseMemo.set(k, {
    foot: slab(w + 36, 14, d + 30, 3, 4, 0, -7),
    body: slab(w, h - 26, d, 5, 6, 0, -14 - (h - 26) / 2),
    cap: slab(w + 20, 12, d + 16, 3, 4, 0, -h + 6)
  });
  return baseMemo.get(k);
};
export const Base: React.FC<any> = ({ id, rig, x, z = 0, w, d, h = BASE_H, word, wordOn = 0, yaw = 0, probe }) => {
  const xf = pose(x, FY, z, yaw);
  const p = baseParts(w, d, h);
  const zf = d / 2;
  return (
    <div data-probe-object={probe ?? "the display base"} style={{ position: "absolute", inset: 0 }}>
      <Mesh rig={rig} parts={[
        { xf, faces: p.foot, ramp: M.plate, spec: 0.6 },
        { xf, faces: p.body, ramp: M.body, spec: 0.5, layer: 1 },
        { xf, faces: p.cap, ramp: M.plate, spec: 0.6, layer: 2 }
      ]} />
      {word && <Engrave rig={rig} xf={xf} uc={0} vc={-14 - (h - 26) / 2} w={zf} size={24} text={word} on={wordOn} width={w - 40} />}
    </div>
  );
};
export const baseTop = (h = BASE_H) => FY - h;
export const baseCorners = (x, z, w, d, h = BASE_H, yaw = 0) => boxCorners(pose(x, FY, z, yaw), -w / 2 - 18, w / 2 + 18, -h, 0, -d / 2 - 15, d / 2 + 15);
export const boxCorners = (xf, u0, u1, v0, v1, w0, w1) => {
  const o = [];
  for (const u of [u0, u1]) for (const v of [v0, v1]) for (const w of [w0, w1]) o.push(xfApply(xf, [u, v, w]));
  return o;
};

// ── $100 straps in columns (sales_seq's courses: two straps a course, front and back) ────────────────────────────────
export const CB_SLOT = CB.D / 2 + CB.gap / 2;
export const COL_DEPTH = 2 * CB.D + CB.gap;
export const bundlesOf = (n, seed) => {
  const r = seeded(seed);
  return Array.from({ length: n }, (_, i) => ({
    dx: (r() - 0.5) * 5, dz: (r() - 0.5) * 3, yaw: (r() - 0.5) * 1.1, sheen: 0.15 + 0.35 * r(), dim: 0.04 + 0.14 * r(),
    turn: (r() - 0.5) * 2.2, tx: (r() - 0.5) * 6, tz: (r() - 0.5) * 6, seed: seed * 10 + i
  }));
};
const bounce = (u) => (u <= 0 ? 0 : 2 * Math.exp(-u / 2.4) * Math.abs(Math.sin((Math.PI * u) / 3.2)));
const bMemo = new Map();
/** one column's straps at frame g. c = {key, x, z, base, courses, kh?, seed, yaw?, land?: (i) => frame, fly?, h?, per? (1 or 2 straps a course)} */
export const colStraps = (c, g) => {
  const T = CB.H * (c.kh ?? 1), per = c.per ?? 2, n = per * c.courses;
  if (!bMemo.has(c.seed)) bMemo.set(c.seed, bundlesOf(400, c.seed));
  const B = bMemo.get(c.seed);
  const out = [];
  for (let i = 0; i < n; i++) {
    const b = B[i], course = Math.floor(i / per), z = c.z + (per === 2 ? (i % 2 ? CB_SLOT : -CB_SLOT) : 0) + b.dz;
    const rest = c.base - (course + 0.5) * T;
    const L = c.land ? c.land(i) : -1e4, fly = c.fly ?? 12;
    if (g < L - fly) continue;
    let y = rest, yaw = b.yaw, tx = 0, tz = 0, op = 1;
    const landed = g >= L;
    if (!landed) {
      const q = (L - g) / fly;
      y = rest - (c.h ?? 110) * q * q;
      yaw += b.turn * q;
      tx = b.tx * q * q;
      tz = b.tz * q * q;
      op = rOut(fly - (L - g), 0, 3);
    } else y = rest - bounce(g - L) * 0.6;
    out.push({ key: `${c.key}_${i}`, i, course, x: cashXf([c.x + b.dx, y, z], yaw + (c.yaw ?? 0), c.kh ?? 1, tx, tz), landed, op, b, kh: c.kh ?? 1, L, rest });
  }
  for (const s of out) {
    const up = out.find((q) => q.i === s.i + per && q.landed && g - q.L >= 9);
    s.face = !up;
    const un = out.find((q) => q.i === s.i - per);
    s.under = un && un.landed ? un.x : undefined;
    if (!s.landed) s.surf = un && un.landed ? { y: Math.min(...cashFace(un.x, true).map((q) => q[1])), clip: cashFace(un.x, true) } : s.course === 0 ? { y: c.base, clip: cashFace(cashXf([c.x, c.base + CB.H / 2, z0(c, s)], 0, 1), true).map((q) => [q[0], c.base, q[2]]) } : undefined;
  }
  return out;
};
const z0 = (c, s) => c.z + ((c.per ?? 2) === 2 ? (s.i % 2 ? CB_SLOT : -CB_SLOT) : 0);
/** the corners of a column as it stands now (a shadow caster) */
export const colCorners = (list) => {
  const st = list.filter((s) => s.landed);
  return st.length ? [...st.slice(0, 2).flatMap((s) => cashFace(s.x, false)), ...st.slice(-2).flatMap((s) => cashFace(s.x, true))] : [];
};
/** the view depth of a floor point (bigger = nearer): the painter's key for whole columns */
export const depthOf = (rig, x, z) => {
  const a = (rig.yaw * Math.PI) / 180;
  return -(x - rig.cx) * Math.sin(a) + z * Math.cos(a);
};
/** draw columns far-to-near, each bottom-up */
export const Straps: React.FC<any> = ({ id, rig, cols, probe }) => {
  const order = [...cols].sort((a, b) => depthOf(rig, a.x, a.z) - depthOf(rig, b.x, b.z));
  return (
    <div data-probe-object={probe ?? "the stacked $100 straps"} style={{ position: "absolute", inset: 0 }}>
      {order.map((c) =>
        c.list.map((s) => (
          <div key={s.key} style={{ position: "absolute", inset: 0, opacity: s.op * (c.op ?? 1) < 1 ? s.op * (c.op ?? 1) : undefined }}>
            {s.under && <CashContact id={`${id}${s.key}k`} rig={rig} upper={s.x} lower={s.under} />}
            {!s.landed && s.surf && <CashDrop id={`${id}${s.key}d`} rig={rig} x={s.x} y={s.surf.y} clip={s.surf.clip} />}
            <CashBody id={`${id}${s.key}`} rig={rig} x={s.x} seed={s.b.seed} dim={s.b.dim + (c.dim ?? 0)} />
            {s.face && <CashTopPlanes rig={rig} x={s.x} kh={s.kh} sheen={s.b.sheen} shade={0.04 + (c.shade ?? 0)} />}
          </div>
        ))
      )}
    </div>
  );
};
export const colHeight = (c) => c.courses * CB.H * (c.kh ?? 1);

// ── THE PLAIN BLUE GROUND (Timur, 2026-12-21: "the almost 2D style with the plain background, with the plain blue background, not 3D").
// No floor plane, no grid, no room: the object stands on the field itself, held there only by the house floor light (Pool3D, STYLE
// 3.4) and its own soft footprint shadow leaning away from the key (STYLE 6.4).
const KEY = { x: 0.5, z: -0.62 };
export const Ground: React.FC<any> = ({ rig, casters = [], pool = { x: 540, w: 900 }, stage = 0, on = 1 }) => {
  const y0 = worldScr(rig, [pool.x, FY, 0])[1];
  return (
    <div data-probe="bg" style={{ position: "absolute", inset: 0, opacity: on }}>
      <Pool3D x={worldScr(rig, [pool.x, FY, 0])[0]} y={y0 + 16} w={pool.w} on={(stage > 0.5 ? 0.3 : 0.5) * on} />
      <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {casters.filter((c) => c.corners.length).map((c, k) => {
          const foot = c.corners.map(([x, y, z]) => { const d = Math.max(0, FY - y) * 0.35; return [x + KEY.x * d, FY, z + KEY.z * d]; });
          const base = c.corners.filter((q) => q[1] >= FY - 2);
          const op = (c.k ?? 1) * (0.5 - 0.3 * stage);
          return (
            <g key={k}>
              <path d={scrHull(rig, foot)} fill="#000814" opacity={op * 0.45} stroke="#000814" strokeOpacity={op * 0.2} strokeWidth={22} strokeLinejoin="round" />
              {base.length > 2 && <path d={scrHull(rig, base)} fill="#000814" opacity={op * 0.8} stroke="#000814" strokeOpacity={op * 0.5} strokeWidth={5} strokeLinejoin="round" />}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ── an upright panel (a calendar block, a booklet, a certificate, a name plate, a board): it stands on its own local y = 0,
// w × h × d, and its front print (children, laid out in w × h px) sits ON the front face ──────────────────────────────
const panelMemo = new Map();
export const panelFaces = (w, h, d, bev = 2, r = 6) => {
  const k = `${w}:${h}:${d}:${bev}:${r}`;
  if (!panelMemo.has(k)) panelMemo.set(k, slab(w, h, d, bev, r, 0, -h / 2));
  return panelMemo.get(k);
};
export const Panel: React.FC<any> = ({ rig, xf, w, h, d, ramp = M.paper, r = 6, bev = 2, spec = 0.4, pad = 0, op, probe, children }) => (
  <div data-probe-object={probe} style={{ position: "absolute", inset: 0, opacity: op }}>
    <Mesh rig={rig} parts={[{ xf, faces: panelFaces(w, h, d, bev, r), ramp, spec }]} />
    {children && (
      <OnFace rig={rig} xf={xf} u={-w / 2 + pad} v={-h + pad} w={d / 2 + 0.3} width={w - 2 * pad} height={h - 2 * pad}>
        {children}
      </OnFace>
    )}
  </div>
);
/** printed type ON an object (data-print: a real surface carries it, not a screen overlay) */
export const pr = (size, color = INK.navy, o = {}) => ({
  fontFamily: o.font ?? SHOUT, fontWeight: 400, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap",
  letterSpacing: o.track ?? (size >= 90 ? -1 : 1), textAlign: "center", textTransform: "uppercase"
});
/** a stack's top (the frame its last course lands is when the top stops moving) */
export const stackTop = (base, courses, kh = 1) => base - courses * CB.H * kh;
