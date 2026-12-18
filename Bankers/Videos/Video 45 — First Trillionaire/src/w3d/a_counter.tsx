// @ts-nocheck
// ★ V40 builder A — THE 50-YEAR COUNTER (hook + line; Timur's pick, 2026-11-30: "make something actually connected to Apple … really detailed").
//   A big museum mechanical counter: a black-enamel housing with brass trim, rails, corner caps and rows of brass bolts, a black front plate with
//   brass-bezelled windows behind a glass front, real rolling number DRUMS (white figures on black drums, backlit), two rows:
//     YEAR          4 drums                               (1976 → 2026 → 1976)
//     10% OF APPLE  $ + 12 drums with commas              ($521,000,000,000 → $800, leading zeros dark)
//   The drums turn like an odometer: each is a real cylinder carrying the ten figures round its rim; its angle is in DIGIT units (continuous),
//   so a spin is a real rotation (the figures pass the window, motion-smeared while fast) and a land is a real stop on a figure.
//   Local frame: the counter's centre, facing +z; 1 unit = 1 m.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01, Glow } from "./kit";
import { BODY } from "./fonts3d";

export const CTR = { w: 1.95, h: 0.98, d: 0.5, drumR: 0.21, drumW: 0.105, pitch: 0.116, win: { w: 0.094, h: 0.13 }, yearY: 0.2, valY: -0.2, plateZ: 0.25 };
// x of each drum (value row: the $ plate, then 12 drums in groups of three with comma gaps), year row centred
const GAP = 0.05;
export const VAL_X = (() => {
  const xs = []; let x = 0;
  for (let i = 0; i < 12; i++) { xs.push(x); x += CTR.pitch + (i === 2 || i === 5 || i === 8 ? GAP : 0); }
  const span = xs[11] - xs[0], off = -span / 2 + 0.06;
  return xs.map((v) => v + off);
})();
export const DOLLAR_X = VAL_X[0] - 0.115;
export const COMMA_X = [2, 5, 8].map((i) => (VAL_X[i] + VAL_X[i + 1]) / 2);
export const YEAR_X = [0, 1, 2, 3].map((i) => (i - 1.5) * CTR.pitch);

// ── the figures round a drum: canvas x = round the rim (u), y = along the axis; uniform scale (circumference 2πr ↔ 4096 px) ──────────
const CIRC = 2 * Math.PI * CTR.drumR, TEXW = 4096, TEXH = Math.round((TEXW * CTR.drumW) / CIRC);
const drawDigits = (smear) => (c, w, h) => {
  c.fillStyle = "#0B0D12"; c.fillRect(0, 0, w, h);
  // the drum's rim: fine machining rings at both edges
  c.fillStyle = "rgba(255,255,255,0.10)"; c.fillRect(0, 6, w, 3); c.fillRect(0, h - 9, w, 3);
  const pitch = w / 10, px = Math.round(pitch * 0.92);
  c.font = `700 ${px}px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle";
  const n = smear ? 9 : 1;
  for (let k = 0; k <= 10; k++) {
    for (let s = 0; s < n; s++) {
      const off = smear ? (s / (n - 1) - 0.5) * pitch * 0.9 : 0;
      c.save(); c.translate(k * pitch + off, h / 2); c.rotate(-Math.PI / 2);
      c.fillStyle = smear ? `rgba(240,244,250,${0.16})` : "#F2F5FA";
      c.fillText(String(k % 10), 0, px * 0.04);
      c.restore();
    }
  }
};
let DT = null;
const digitTex = () => {
  if (DT) return DT;
  const mk = (smear) => { const t = canvasTex(smear ? "a_drum_smear" : "a_drum", TEXW, TEXH, drawDigits(smear)); t.wrapS = THREE.RepeatWrapping; return t; };
  DT = { sharp: mk(false), smear: mk(true) };
  return DT;
};
// one drum (axis along x): its geometry is shared; its material is its own (blur swap, dimming)
let DG = null;
const drumGeo = () => DG ??= (() => { const g = new THREE.CylinderGeometry(CTR.drumR, CTR.drumR, CTR.drumW, 72, 1, false); g.rotateZ(-Math.PI / 2); return g; })();
const drumMat = () => {
  const T = digitTex();
  const side = new THREE.MeshStandardMaterial({ map: T.sharp, color: "#FFFFFF", roughness: 0.4, metalness: 0.1, emissive: new THREE.Color("#CFE2FF"), emissiveMap: T.sharp, emissiveIntensity: 0.55 });
  const cap = new THREE.MeshStandardMaterial({ color: "#14161C", roughness: 0.5, metalness: 0.3 });
  return { side, cap, list: [side, cap, cap] };
};
/** a drum at x showing `a` (digit units, continuous); speed (digits/frame) picks the smeared figures; dim 0..1 darkens it (a leading zero) */
const Drum = ({ x, y, a, speed, dim, M }) => {
  const fast = Math.abs(speed) > 0.32;
  const T = digitTex();
  M.side.map = fast ? T.smear : T.sharp; M.side.emissiveMap = M.side.map;
  M.side.color.setScalar(1 - 0.93 * dim); M.side.emissiveIntensity = 0.55 * (1 - 0.98 * dim);
  return <mesh geometry={drumGeo()} material={M.list} position={[x, y, CTR.plateZ - 0.022 - CTR.drumR]} rotation-x={(-a * 2 * Math.PI) / 10} />;
};
// odometer digits of a continuous number: digit p turns with its own place and carries only while the place below passes 9 → 0
export const odo = (v, places) => Array.from({ length: places }, (_, k) => {
  const p = places - 1 - k, P = Math.pow(10, p);
  if (p === 0) return v;
  const base = Math.floor(v / P), lower = v - base * P;
  return base + clamp01(lower - (P - 1));
});

// ── the housing ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const enamelTex = () => canvasTex("a_enamel", 512, 512, (c, w, h) => {
  c.fillStyle = "#101318"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.025})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1, 1); }
});
const plateLabel = (key, text, wpx, hpx, px, track) => canvasTex("a_lab_" + key, wpx, hpx, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D9B76A"); g.addColorStop(0.5, "#B98F3E"); g.addColorStop(1, "#9C7530");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(255,240,200,${rnd(i) * 0.12})`; c.fillRect(rnd(i + 3) * w, rnd(i + 4) * h, 8 + rnd(i + 5) * 30, 1); }
  c.strokeStyle = "rgba(60,40,10,0.6)"; c.lineWidth = 4; c.strokeRect(8, 8, w - 16, h - 16);
  c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 ${px}px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillStyle = "rgba(255,245,215,0.55)"; c.fillText(text, w / 2 + 2, h / 2 + 4);   // engraved: a light lower edge
  c.fillStyle = "#2A1C08"; c.fillText(text, w / 2, h / 2 + 2);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const markTex = (ch) => canvasTex("a_mark_" + ch, 128, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.fillStyle = "#F2F5FA"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `700 ${ch === "$" ? 200 : 210}px ${BODY}`; c.fillText(ch, w / 2, ch === "$" ? 196 : 200);
});
const shapeRect = (x0, y0, x1, y1, r = 0, s = new THREE.Path()) => { s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
const WINS = () => [...YEAR_X.map((x) => [x, CTR.yearY]), ...VAL_X.map((x) => [x, CTR.valY])];
let CG = null;
const counterGeo = () => {
  if (CG) return CG;
  const W = CTR.w / 2 - 0.05, H = CTR.h / 2 - 0.05;
  // the front plate with its 16 windows
  const plate = shapeRect(-W, -H, W, H, 0.02, new THREE.Shape());
  const ww = CTR.win.w / 2, wh = CTR.win.h / 2;
  plate.holes = WINS().map(([x, y]) => shapeRect(x - ww, y - wh, x + ww, y + wh, 0.008));
  const plateG = new THREE.ExtrudeGeometry(plate, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 6 });
  plateG.translate(0, 0, CTR.plateZ - 0.012);
  // brass bezels round each window
  const bez = WINS().map(([x, y]) => { const s = shapeRect(x - ww - 0.012, y - wh - 0.012, x + ww + 0.012, y + wh + 0.012, 0.014, new THREE.Shape()); s.holes = [shapeRect(x - ww, y - wh, x + ww, y + wh, 0.008)];
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.002, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, CTR.plateZ + 0.004); return g; });
  CG = { plateG, bez };
  return CG;
};
// bolts: a row along the plate's border (brass hex heads)
const boltPts = () => {
  const out = [], W = CTR.w / 2 - 0.085, H = CTR.h / 2 - 0.085;
  for (let i = 0; i <= 14; i++) { const x = -W + (2 * W * i) / 14; out.push([x, H], [x, -H]); }
  for (let j = 1; j < 6; j++) { const y = -H + (2 * H * j) / 6; out.push([-W, y], [W, y]); }
  return out;
};
let CM = null;
const counterMats = () => {
  if (CM) return CM;
  const et = enamelTex(); et.wrapS = et.wrapT = THREE.RepeatWrapping;
  CM = {
    enamel: new THREE.MeshStandardMaterial({ map: et, color: "#FFFFFF", roughness: 0.22, metalness: 0.35, envMapIntensity: 1.1 }),
    plate: new THREE.MeshStandardMaterial({ color: "#0C0E13", roughness: 0.35, metalness: 0.4, envMapIntensity: 0.9 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A24E", roughness: 0.26, metalness: 0.92, envMapIntensity: 1.2 }),
    glass: new THREE.MeshStandardMaterial({ color: "#CFE3FF", transparent: true, opacity: 0.07, roughness: 0.03, metalness: 0.2, envMapIntensity: 1.8, depthWrite: false }),
    cavity: new THREE.MeshStandardMaterial({ color: "#050608", roughness: 0.9 }),
    year: new THREE.MeshStandardMaterial({ map: plateLabel("year", "YEAR", 512, 128, 74, 14), roughness: 0.3, metalness: 0.75 }),
    val: new THREE.MeshStandardMaterial({ map: plateLabel("val", "10% OF APPLE", 1024, 128, 76, 12), roughness: 0.3, metalness: 0.75 }),
    name: new THREE.MeshStandardMaterial({ map: plateLabel("name", "1976 — 2026", 1024, 128, 64, 10), roughness: 0.3, metalness: 0.75 }),
  };
  return CM;
};
const markMat = (ch) => new THREE.MeshStandardMaterial({ map: markTex(ch), alphaTest: 0.35, color: "#FFFFFF", emissive: new THREE.Color("#CFE2FF"), emissiveMap: markTex(ch), emissiveIntensity: 0.55, roughness: 0.4, depthWrite: true });
/**
 * <Counter year={number} val={[12 continuous digit angles]} valSpeed={[12]} yearSpeed={number} dim={[12]} commaDim={[3]} lit={0..1} />
 */
export const Counter = ({ year = 1976, yearSpeed = 0, val, valSpeed, dim, commaDim = [0, 0, 0], lit = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const M = counterMats(), G = counterGeo();
  const drums = useMemo(() => Array.from({ length: 16 }, drumMat), []);
  const marks = useMemo(() => ({ dollar: markMat("$"), commas: [0, 1, 2].map(() => markMat(",")) }), []);
  const yd = odo(year, 4);
  marks.commas.forEach((m, i) => { m.color.setScalar(1 - 0.93 * commaDim[i]); m.emissiveIntensity = 0.55 * (1 - 0.98 * commaDim[i]); });
  const bolts = useMemo(boltPts, []);
  const W = CTR.w, H = CTR.h, D = CTR.d;
  return (
    <group position={position} rotation={rotation}>
      {/* the housing: a black-enamel box (open front behind the plate), brass rails top and bottom, brass corner caps */}
      <mesh position={[0, 0, -0.025]} material={M.enamel}><boxGeometry args={[W, H, 0.45]} /></mesh>
      {[1, -1].map((s) => <mesh key={s} position={[0, s * (H / 2 + 0.019), 0]} material={M.brass}><boxGeometry args={[W + 0.06, 0.036, D + 0.02]} /></mesh>)}
      {[1, -1].map((s) => <mesh key={"s" + s} position={[s * (W / 2 + 0.018), 0, 0]} material={M.brass}><boxGeometry args={[0.036, H + 0.02, D - 0.01]} /></mesh>)}
      {[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sy], i) => <mesh key={"c" + i} position={[sx * (W / 2 + 0.018), sy * (H / 2 + 0.018), CTR.plateZ + 0.004]} material={M.brass}><sphereGeometry args={[0.03, 16, 12]} /></mesh>)}
      {/* the front plate, the window bezels, the bolts */}
      <mesh geometry={G.plateG} material={M.plate} />
      {G.bez.map((g, i) => <mesh key={"b" + i} geometry={g} material={M.brass} />)}
      {bolts.map(([x, y], i) => <mesh key={"o" + i} position={[x, y, CTR.plateZ + 0.006]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.011, 0.011, 0.008, 6]} /></mesh>)}
      {/* the brass label plates: YEAR (left of the year row), 10% OF APPLE (over the value row) */}
      <mesh position={[-0.52, CTR.yearY, CTR.plateZ + 0.008]} material={M.year}><boxGeometry args={[0.3, 0.075, 0.006]} /></mesh>
      <mesh position={[0, 0.005, CTR.plateZ + 0.008]} material={M.val}><boxGeometry args={[0.62, 0.075, 0.006]} /></mesh>
      {/* the printed $ and commas (white, backlit like the figures) */}
      <mesh position={[DOLLAR_X, CTR.valY, CTR.plateZ + 0.007]} material={marks.dollar}><planeGeometry args={[0.06, 0.12]} /></mesh>
      {COMMA_X.map((x, i) => <mesh key={"cm" + i} position={[x, CTR.valY - 0.02, CTR.plateZ + 0.007]} material={marks.commas[i]}><planeGeometry args={[0.03, 0.06]} /></mesh>)}
      {/* the drums */}
      {YEAR_X.map((x, i) => <Drum key={"y" + i} x={x} y={CTR.yearY} a={yd[i]} speed={i === 3 ? yearSpeed : yearSpeed / Math.pow(10, 3 - i)} dim={0} M={drums[i]} />)}
      {VAL_X.map((x, i) => <Drum key={"v" + i} x={x} y={CTR.valY} a={val[i]} speed={valSpeed[i]} dim={dim[i]} M={drums[4 + i]} />)}
      {/* the backlight: the figures glow (emissive), like a lit counter */}
      {/* the glass front (its own frame of brass at the plate's edge) */}
      <mesh position={[0, 0, CTR.plateZ + 0.03]} material={M.glass} renderOrder={4} userData={{ noShadow: true }}><planeGeometry args={[W - 0.1, H - 0.1]} /></mesh>
    </group>
  );
};
/** the counter's pedestal: a slim black column on a stepped base, a brass collar under the counter */
export const CounterStand = ({ position = [0, 0, 0], top = 1.6 }) => {
  const M = counterMats();
  return (
    <group position={position}>
      <mesh position={[0, 0.04, 0]} material={M.enamel}><boxGeometry args={[0.9, 0.08, 0.7]} /></mesh>
      <mesh position={[0, 0.115, 0]} material={M.enamel}><boxGeometry args={[0.66, 0.08, 0.52]} /></mesh>
      <mesh position={[0, 0.15 + (top - 0.2) / 2, 0]} material={M.enamel}><boxGeometry args={[0.3, top - 0.2 + 0.01, 0.3]} /></mesh>
      <mesh position={[0, top - 0.04, 0]} material={M.brass}><boxGeometry args={[0.42, 0.05, 0.4]} /></mesh>
      <mesh position={[0, 0.162, 0]} material={M.brass}><boxGeometry args={[0.34, 0.018, 0.34]} /></mesh>
    </group>
  );
};
