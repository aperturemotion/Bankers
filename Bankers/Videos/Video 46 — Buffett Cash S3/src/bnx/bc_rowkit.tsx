// @ts-nocheck
// V46 S3 — ROW's kit for the "clean 3-D story" look (Resources/ref-clean3d, 0–43 s): ONE monochrome blue-steel clay material for
// every object (lit tops, mid fronts, darker sides — a soft key from the upper left/front), the long thin process PLATFORM with its
// labels on the front edge (the current one lit white, the others dim), a columned U.S. TREASURY building, an open cash box, a
// cash register. Built only from bc.tsx's primitives (slab / outline / cylV / Mesh / OnFace) — bc.tsx itself is not edited.
import React from "react";
import { clamp01, mixHex } from "./anim";
import { rampAt } from "./solid_engine";
import { worldScr, xfApply, xfMul, xfRotX, xfRotY, xfTrans } from "./tk_rig";
import { FY, Mesh, OnFace, cylV, moveFaces, outline, pose, slab } from "./bc";
import { SHOUT, VOICE } from "./fonts";

// ── the clay: one blue-steel family, dark → light ──
export const CLAY = ["#0B1D3A", "#173563", "#2A5592", "#5B86C4", "#C9DBF2"];
const LDIR = (() => { const v = [-0.38, -0.82, 0.45]; const l = Math.hypot(...v); return v.map((x) => x / l); })();
/** shade a drawn face by its view normal: tops light, fronts mid, sides darker (k: brightness offset, -1…+1) */
export const clayFill = (k = 0, ramp = CLAY) => (dw) => {
  const n = dw.nv, d = n[0] * LDIR[0] + n[1] * LDIR[1] + n[2] * LDIR[2];
  const t = 0.3 + 0.55 * Math.max(0, d) + 0.08 * (dw.face.bev ? 1 : 0) + 0.12 * k;
  return rampAt(ramp, clamp01(t));
};
/** a part in clay */
export const cp = (xf, faces, o = {}) => ({ xf, faces, fill: clayFill(o.k ?? 0, o.ramp), layer: o.layer ?? 0, on: o.on });
export const Clay: React.FC<any> = ({ rig, parts, probe, op }) => <Mesh rig={rig} parts={parts.filter(Boolean)} probe={probe} op={op} />;

// ── print styles ──
export const anton = (size, color = "#FFFFFF", track = 2) => ({ fontFamily: SHOUT, fontWeight: 400, fontSize: size, lineHeight: 1, color, letterSpacing: track, whiteSpace: "nowrap", textAlign: "center" });
export const DIM = "#5E86C0", LIT = "#FFFFFF";

/** a flat print lying ON the deck (the platform's top), centred on (x, z) — width × height px, its top edge toward the back */
export const DeckPrint: React.FC<any> = ({ rig, x, z, y = FY, width, height, op = 1, children }) => {
  const xf = xfMul(xfTrans([x, y - 0.6, z]), xfRotX(90));
  return (
    <OnFace rig={rig} xf={xf} u={-width / 2} v={-height / 2} w={0} width={width} height={height} op={op}>
      {children}
    </OnFace>
  );
};

// ── THE PLATFORM: a long thin slab whose top is FY; its front edge carries the step labels ──
export const PLAT = { H: 54, D: 430 };
const platMemo = new Map();
export const platFaces = (x0, x1) => {
  const k = `${x0}:${x1}`;
  if (!platMemo.has(k)) platMemo.set(k, {
    top: slab(x1 - x0, PLAT.H, PLAT.D, 5, 8, (x0 + x1) / 2, PLAT.H / 2),
    lip: slab(x1 - x0 - 30, 8, PLAT.D - 30, 2, 6, (x0 + x1) / 2, -2)
  });
  return platMemo.get(k);
};
/** labels: [{ x, text, lit (0…1) }] */
export const Platform: React.FC<any> = ({ rig, x0, x1, labels = [], probe = "the process platform" }) => {
  const p = platFaces(x0, x1), xf = pose(0, FY, 0);
  return (
    <div data-probe-object={probe} style={{ position: "absolute", inset: 0 }}>
      <Clay rig={rig} parts={[cp(xf, p.top, { k: -0.25 }), cp(xf, p.lip, { k: -0.5, layer: 1 })]} />
      <OnFace rig={rig} xf={xf} u={x0} v={8} w={PLAT.D / 2 + 0.5} width={x1 - x0} height={PLAT.H - 16}>
        <div style={{ position: "absolute", left: 14, right: 14, top: 0, bottom: 0, borderTop: "1.5px solid rgba(160,195,240,0.35)" }} />
        {labels.map((l, i) => (
          <div key={i} data-print style={{ position: "absolute", left: l.x - x0 - 220, width: 440, top: 6, ...anton(34, mixHex(DIM, LIT, clamp01(l.lit)), 4),
            textShadow: l.lit > 0.05 ? `0 0 ${(12 * l.lit).toFixed(1)}px rgba(190,220,255,${(0.55 * l.lit).toFixed(2)})` : undefined }}>{l.text}</div>
        ))}
      </OnFace>
    </div>
  );
};

// ── THE U.S. TREASURY: steps, stylobate, a cella with a door, six columns, entablature with its name, pediment ──
export const TRE = { W: 470, D: 250, colH: 210, steps: 3 };
let treMemo = null;
export const treParts = () => treMemo ??= (() => {
  const W = TRE.W, D = TRE.D, sh = 14;
  const steps = Array.from({ length: TRE.steps }, (_, i) => slab(W + 60 - i * 22, sh, D + 40 - i * 22, 2, 3, 0, -sh / 2 - i * sh, 0));
  const base = -TRE.steps * sh;
  const cella = slab(W - 90, TRE.colH, D - 110, 3, 4, 0, base - TRE.colH / 2, -40);
  const cols = Array.from({ length: 6 }, (_, i) => cylV(-W / 2 + 40 + (i * (W - 80)) / 5, D / 2 - 40, base - TRE.colH + 14, base - 14, 15, 18));
  const caps = Array.from({ length: 6 }, (_, i) => slab(44, 12, 44, 2, 2, -W / 2 + 40 + (i * (W - 80)) / 5, base - TRE.colH + 6, D / 2 - 40));
  const feet = Array.from({ length: 6 }, (_, i) => slab(44, 12, 44, 2, 2, -W / 2 + 40 + (i * (W - 80)) / 5, base - 6, D / 2 - 40));
  const ent = slab(W + 10, 54, D + 4, 3, 3, 0, base - TRE.colH - 27, 0);
  const cornice = slab(W + 34, 12, D + 26, 2, 3, 0, base - TRE.colH - 60, 0);
  const ped = outline([[-W / 2 - 12, 0], [W / 2 + 12, 0], [0, -100]], D + 10, 3, 0).map((f) => ({ ...f, pts: f.pts.map((q) => [q[0], q[1] + base - TRE.colH - 66, q[2]]) }));
  return { steps, cella, cols, caps, feet, ent, cornice, ped, base, entV: base - TRE.colH - 54 };
})();
/** the building at (x, FY, z); lit: 0…1 the name glows; door: 0…1 the door's light (cash going in / out) */
export const Treasury: React.FC<any> = ({ rig, x, z = 0, lit = 0, door = 0, probe = "the U.S. Treasury" }) => {
  const P = treParts(), xf = pose(x, FY, z);
  const W = TRE.W, D = TRE.D;
  return (
    <div data-probe-object={probe} style={{ position: "absolute", inset: 0 }}>
      <Clay rig={rig} parts={[
        ...P.steps.map((f, i) => cp(xf, f, { k: -0.1, layer: i })),
        cp(xf, P.cella, { k: -0.35, layer: 3 })
      ]} />
      {/* the door in the cella's front */}
      <OnFace rig={rig} xf={xf} u={-50} v={P.base - 150} w={30.5} width={100} height={150}>
        <div data-print style={{ position: "absolute", inset: 0, borderRadius: "6px 6px 0 0", background: `linear-gradient(180deg, ${mixHex("#0A1A33", "#9CC4F2", door)} 0%, ${mixHex("#06122A", "#5E8FD0", door)} 100%)`,
          boxShadow: "inset 0 0 0 4px rgba(120,160,220,0.35)" }} />
      </OnFace>
      <Clay rig={rig} parts={[
        ...P.feet.map((f) => cp(xf, f, { k: 0.1, layer: 4 })),
        ...P.cols.map((f) => cp(xf, f, { k: 0.15, layer: 5 })),
        ...P.caps.map((f) => cp(xf, f, { k: 0.1, layer: 6 })),
        cp(xf, P.ent, { k: 0, layer: 7 }),
        cp(xf, P.cornice, { k: 0.1, layer: 8 }),
        cp(xf, P.ped, { k: 0.05, layer: 9 })
      ]} />
      <OnFace rig={rig} xf={xf} u={-W / 2 + 5} v={P.entV} w={D / 2 + 2.5} width={W} height={54}>
        <div data-print style={{ position: "absolute", left: 0, width: W, top: 11, ...anton(32, mixHex("#9DB9E2", "#FFFFFF", lit), 9),
          textShadow: lit > 0.05 ? `0 0 ${(14 * lit).toFixed(1)}px rgba(200,225,255,${(0.6 * lit).toFixed(2)})` : undefined }}>U.S. TREASURY</div>
      </OnFace>
    </div>
  );
};

// ── THE CASH BOX: an open tray with its lid hinged back (the reference's SELL station) ──
export const BOX = { W: 360, D: 300, H: 74, t: 12 };
let boxMemo = new Map();
export const boxParts = (lidDeg) => {
  const k = Math.round(lidDeg * 4) / 4;
  if (!boxMemo.has(k)) {
    const { W, D, H, t } = BOX;
    const lid = slab(W, t, D, 2, 6, 0, -t / 2, D / 2);
    const latch = slab(60, 22, 8, 2, 3, 0, -t - 6, D - 2);
    // the lid turns about the back top edge (local: hinge at w = -D/2, v = -H)
    const hinge = xfMul(xfTrans([0, -H, -D / 2]), xfRotX(lidDeg));
    const mv = (faces) => faces.map((f) => ({ ...f, pts: f.pts.map((q) => xfApply(hinge, q)), n: xfApply({ m: hinge.m, t: [0, 0, 0] }, f.n) }));
    boxMemo.set(k, {
      bottom: slab(W, t, D, 2, 6, 0, -t / 2, 0),
      back: slab(W, H, t, 2, 4, 0, -H / 2, -D / 2 + t / 2),
      left: slab(t, H, D, 2, 4, -W / 2 + t / 2, -H / 2, 0),
      right: slab(t, H, D, 2, 4, W / 2 - t / 2, -H / 2, 0),
      front: slab(W, H, t, 2, 4, 0, -H / 2, D / 2 - t / 2),
      handle: slab(110, 12, 10, 2, 4, 0, -H / 2, D / 2 + 5),
      lid: mv(lid), latch: mv(latch)
    });
  }
  return boxMemo.get(k);
};
export const CashBoxBack: React.FC<any> = ({ rig, x, z = 0, lid = 105 }) => {
  const P = boxParts(lid), xf = pose(x, FY, z);
  return <Clay rig={rig} probe="the cash box" parts={[cp(xf, P.lid, { k: 0.05 }), cp(xf, P.latch, { k: 0.2, layer: 1 }), cp(xf, P.back, { k: -0.1, layer: 2 }), cp(xf, P.left, { k: -0.1, layer: 3 }), cp(xf, P.bottom, { k: -0.45, layer: 4 })]} />;
};
export const CashBoxFront: React.FC<any> = ({ rig, x, z = 0, lid = 105 }) => {
  const P = boxParts(lid), xf = pose(x, FY, z);
  return <Clay rig={rig} probe="the cash box" parts={[cp(xf, P.right, { k: -0.1 }), cp(xf, P.front, { k: 0.05, layer: 1 }), cp(xf, P.handle, { k: 0.3, layer: 2 })]} />;
};

/** a world point → screen */
export const ws = (rig, p) => worldScr(rig, p);

/** the reference's monochrome money: the film's $100 straps toned into the one blue-steel family */
export const MONO = "grayscale(1) sepia(0.35) hue-rotate(175deg) saturate(1.5) brightness(1.04)";
export const Mono: React.FC<any> = ({ op = 1, children }) => (
  <div style={{ position: "absolute", inset: 0, opacity: op < 1 ? op : undefined, filter: MONO }}>{children}</div>
);

// ── THE CASH REGISTER (the reference's 31–35 s): drawer housing, sloped keyboard, display on a post, receipt printer ──
export const REG = { W: 700, D: 420, baseH: 150, backH: 400, slope: { w0: -40, v0: -400, w1: 200, v1: -258 } };
const KB_PITCH = (Math.atan2(REG.slope.w1 - REG.slope.w0, REG.slope.v1 - REG.slope.v0) * 180) / Math.PI; // ≈ 59.7
export const KB = { pitch: KB_PITCH, len: Math.hypot(REG.slope.w1 - REG.slope.w0, REG.slope.v1 - REG.slope.v0) };
let regMemo = null;
export const regParts = () => regMemo ??= (() => {
  const { W, D, baseH, backH, slope } = REG;
  const base = slab(W, baseH, D, 4, 10, 0, -baseH / 2, 0);
  // the upper body: a side profile (w, v) extruded across u (moved so the profile's u runs along w)
  const prof = [[D / 2 - 10, -baseH], [D / 2 - 10, -backH], [-slope.w0, slope.v0], [-slope.w1, slope.v1], [-slope.w1, -baseH]];
  const upper = moveFaces(outline(prof, W - 30, 4, 0), { m: xfRotY(90).m, t: [0, 0, 0] });
  const post = slab(36, 90, 36, 2, 4, 200, -backH - 45, -140);
  const disp = slab(320, 150, 70, 4, 10, 200, -backH - 90 - 75, -140);
  const printer = slab(200, 54, 150, 3, 8, -210, -backH - 27, -120);
  const kb = slab(W - 90, KB.len - 26, 16, 3, 8, 0, 0, 0);
  return { base, upper, post, disp, printer, kb };
})();
const drMemo = new Map();
/** the open drawer: a tray from the housing's front (w = D/2) out to w = D/2 + open */
export const drawerParts = (open) => {
  const k = Math.round(open);
  if (!drMemo.has(k)) {
    const { W, D } = REG, w0 = D / 2, len = Math.max(2, k), H = 104, t = 12, cw = w0 + len / 2;
    drMemo.set(k, {
      bottom: slab(W - 60, t, len, 2, 3, 0, -22 - t / 2, cw),
      left: slab(t, H, len, 2, 3, -(W - 60) / 2 + t / 2, -22 - H / 2, cw),
      right: slab(t, H, len, 2, 3, (W - 60) / 2 - t / 2, -22 - H / 2, cw),
      front: slab(W - 40, H + 14, 18, 3, 6, 0, -22 - (H + 14) / 2 + 4, w0 + len + 9)
    });
  }
  return drMemo.get(k);
};
