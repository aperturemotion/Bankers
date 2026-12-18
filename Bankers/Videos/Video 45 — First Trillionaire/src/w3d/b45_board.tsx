// @ts-nocheck
// ★ V45 builder B — THE SPLIT-FLAP BOARD (hung on brass rods behind the bell; local frame: origin at the bottom centre of its face).
//   A real Solari-type board: 6 rows × 13 cells behind a blued-steel faceplate with 78 apertures, in a brass frame with a cresting plate.
//   EVERY cell is a drum of half-cards on one horizontal hinge: to change a character the top half-card (front: the old character's top)
//   falls forward about the hinge and lands as the new character's bottom (its back). Cards are let go 2 frames apart and take 9 frames
//   to fall (θ = π·u^1.3, ≤ 26°/frame), so a running cell shows 4–5 cards in the air at once; a cell runs through the drum's own order
//   (" A…Z 0…9 $ . : , -") and stops ON its character, and the last card bounces once on the stop. A row finishes left to right, 1.5 f a cell.
//   Rows (bottom → top): NASDAQ: SPCX · SPACEX · [rail: FIRST TRADE $150 / CLOSE $160.95] · $1.1 TRILLION · FORBES · $1.1 TRILLION · BLOOMBERG.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, clamp01 } from "./kit";
import { brass, darkSteel, steel } from "./p45_props";
import { bevelBox } from "./mx";
import { GL, ATL, flapAtlas, crestPlate, railPlate, headPlate } from "./b45_tex";
import { T45 } from "./b45_time";

// ★ upgrade: the rail plate is 0.17 m tall (was 0.12), so the upper section sits SH higher; a header plate and a date cresting above the frame
const SH = 0.06;
export const BOARD = { pos: [0, 2.45, -2.8], tilt: 0.1, W: 1.7, H: 1.62 + SH, top: 2.19 };
const COLS = 13, PITCH = 0.118, FW = 0.108, ZP = -0.016, ZS = -0.022, TF = 9, GAP = 2;
export const ROWS = [
  { id: "nasdaq", y0: 0.09, h: 0.2, text: "NASDAQ: SPCX", atl: "m" },
  { id: "spacex", y0: 0.325, h: 0.2, text: "SPACEX", atl: "m" },
  { id: "fig2", y0: 0.685 + SH, h: 0.24, text: "$1.1 TRILLION", atl: "g2" },
  { id: "forbes", y0: 0.96 + SH, h: 0.13, text: "FORBES", atl: "s" },
  { id: "fig1", y0: 1.125 + SH, h: 0.24, text: "$1.1 TRILLION", atl: "g1" },
  { id: "bloom", y0: 1.4 + SH, h: 0.13, text: "BLOOMBERG", atl: "s" },
];
const NG = GL.length;
// ── one half-card's geometry: T = a top half facing +z (a static top / a falling card's front), B = a static bottom half,
//    K = a falling card's back (it faces −z while the card stands and reads upright once the card has fallen) ───────────────────
const gc = new Map();
const halfGeo = (h, gi, part) => {
  const k = `${h}|${gi}|${part}`; if (gc.has(k)) return gc.get(k);
  const col = gi % ATL.cols, row = Math.floor(gi / ATL.cols), e = 2.5 / 2048;
  const u0 = col / ATL.cols + e, u1 = (col + 1) / ATL.cols - e, vT = 1 - row / ATL.rows - e, vB = 1 - (row + 1) / ATL.rows + e, vM = (vT + vB) / 2;
  const w = FW / 2, g = new THREE.BufferGeometry();
  let P, UV, N, I;
  if (part === "T") { P = [-w, 0, 0.0005, w, 0, 0.0005, w, h / 2, 0.0005, -w, h / 2, 0.0005]; UV = [u0, vM, u1, vM, u1, vT, u0, vT]; N = 1; I = [0, 1, 2, 0, 2, 3]; }
  else if (part === "B") { P = [-w, -h / 2, 0, w, -h / 2, 0, w, 0, 0, -w, 0, 0]; UV = [u0, vB, u1, vB, u1, vM, u0, vM]; N = 1; I = [0, 1, 2, 0, 2, 3]; }
  else { P = [-w, 0, -0.0005, w, 0, -0.0005, w, h / 2, -0.0005, -w, h / 2, -0.0005]; UV = [u0, vM, u1, vM, u1, vB, u0, vB]; N = -1; I = [0, 2, 1, 0, 3, 2]; }
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 0, N, 0, 0, N, 0, 0, N, 0, 0, N], 3));
  g.setIndex(I);
  gc.set(k, g); return g;
};
// ── every cell's run (frames from the take) ───────────────────────────────────────────────────────────────────────────────────
let SCH = null;
const schedule = () => {
  if (SCH) return SCH;
  const t = T45();
  // ★ upgrade: a row RUNS for t.run[id] frames only — every cell is let go inside that window and the row still finishes left to right
  //   (STEP frames a cell, 12 f across the longest rows), so the board is still between the rows the voice lands on
  SCH = ROWS.map((row, r) => {
    const N = row.text.length, land = t.land[row.id], R = t.run[row.id], STEP = Math.min(1.5, 12 / Math.max(1, N - 1)), cells = [];
    for (let i = 0; i < COLS; i++) {
      const ch = i < N ? row.text[i] : " ", idx = GL.indexOf(ch), blank = ch === " ";
      let n, L;
      if (i < N && !blank) { L = land - (N - 1 - i) * STEP; n = Math.max(2, Math.min(Math.max(7, Math.min(22, idx)), Math.floor((R - (land - L) - TF) / GAP) + 1)); }
      else { n = 2 + Math.floor(rnd(r * 31 + i * 7) * 2); L = land - 1 - Math.floor(rnd(r * 17 + i * 3) * Math.max(1, R - 14)); }
      const seq = [0]; for (let k = 1; k <= n; k++) seq.push((((blank ? NG : idx) - n + k) % NG + NG) % NG);
      cells.push({ n, s: L - TF - GAP * (n - 1), seq, L });
    }
    return cells;
  });
  return SCH;
};
/** the frame the row's last card lands */
export const rowLand = (id) => T45().land[id];
let BM = null;
const bmats = () => {
  if (BM) return BM;
  const mk = (tex, e) => { tex.anisotropy = 8; return new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: e, roughness: 0.62, metalness: 0.0, envMapIntensity: 0.5 }); };
  const gold = flapAtlas("gold4", FW, 0.24, "#FFB52E", 0.74, 0.86);   // ★ upgrade: the figure rows' capitals 13 % taller on the card
  const crest = crestPlate(), rail = railPlate(), head = headPlate(); crest.anisotropy = 8; rail.anisotropy = 8; head.anisotropy = 8;
  BM = {
    m: mk(flapAtlas("med2", FW, 0.2, "#E8F0FB", 0.86), 0.42), s: mk(flapAtlas("small2", FW, 0.13, "#E8F0FB", 1), 0.42), g1: mk(gold, 0.3), g2: mk(gold, 0.3),
    face: new THREE.MeshStandardMaterial({ color: "#16284C", metalness: 0.85, roughness: 0.42, envMapIntensity: 0.9 }),
    house: new THREE.MeshStandardMaterial({ color: "#070C16", metalness: 0.3, roughness: 0.8 }),
    crest: new THREE.MeshStandardMaterial({ map: crest, metalness: 1, roughness: 0.34, envMapIntensity: 1.1 }),
    rail: new THREE.MeshStandardMaterial({ map: rail, metalness: 1, roughness: 0.34, envMapIntensity: 1.1 }),
    head: new THREE.MeshStandardMaterial({ map: head, metalness: 1, roughness: 0.34, envMapIntensity: 1.1 }),
    // ★ upgrade: one jewel-lamp glass per row (both ends of the row share it): dark amber until the row's last card is down, then warm
    lamp: ROWS.map(() => new THREE.MeshStandardMaterial({ color: "#6B4416", emissive: new THREE.Color("#FFB45C"), emissiveIntensity: 0, roughness: 0.25, metalness: 0.1 })),
  };
  return BM;
};
// ── the cabinet (static): faceplate with 78 apertures, housing, brass frame, beads, rail plate, cresting, rods ─────────────────
const Cabinet = React.memo(() => {
  const M = bmats(), B = brass(0.3), BP = brass(0.22), S = steel(0.3);
  const g = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(-0.8, 0.03); s.lineTo(0.8, 0.03); s.lineTo(0.8, 1.59 + SH); s.lineTo(-0.8, 1.59 + SH); s.closePath();
    for (const row of ROWS) for (let i = 0; i < COLS; i++) {
      const x = (i - 6) * PITCH, w = 0.056, y0 = row.y0 - 0.002, y1 = row.y0 + row.h + 0.002, h = new THREE.Path();
      h.moveTo(x - w, y0); h.lineTo(x - w, y1); h.lineTo(x + w, y1); h.lineTo(x + w, y0); h.closePath(); s.holes.push(h);
    }
    const face = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }); face.translate(0, 0, -0.012);
    const cs = new THREE.Shape(); cs.moveTo(-0.62, 0); cs.lineTo(0.62, 0); cs.lineTo(0.62, 0.05); cs.quadraticCurveTo(0.56, 0.06, 0.52, 0.12); cs.quadraticCurveTo(0.3, 0.3, 0, 0.3); cs.quadraticCurveTo(-0.3, 0.3, -0.52, 0.12); cs.quadraticCurveTo(-0.56, 0.06, -0.62, 0.05); cs.closePath();
    const crest = new THREE.ExtrudeGeometry(cs, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 3, curveSegments: 48 }); crest.translate(0, 0, -0.03);
    const ros = new THREE.LatheGeometry([[0, 0.02], [0.012, 0.02], [0.016, 0.014], [0.03, 0.012], [0.036, 0.006], [0.044, 0.004], [0.046, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 40); ros.rotateX(Math.PI / 2);
    const fin = new THREE.LatheGeometry([[0, 0], [0.02, 0], [0.022, 0.008], [0.011, 0.016], [0.02, 0.04], [0.022, 0.055], [0.012, 0.075], [0.004, 0.09], [0, 0.094]].map(([r, y]) => new THREE.Vector2(r, y)), 36);
    const bez = new THREE.LatheGeometry([[0, 0], [0.029, 0], [0.03, 0.003], [0.026, 0.008], [0.0225, 0.009], [0.0215, 0.005]].map(([r, y]) => new THREE.Vector2(r, y)), 40); bez.rotateX(Math.PI / 2);
    const dome = new THREE.SphereGeometry(0.0215, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2); dome.scale(1, 0.62, 1); dome.rotateX(Math.PI / 2);
    return { face, crest, ros, fin, bez, dome };
  }, []);
  const rowGaps = [0.3075, 0.9425 + SH, 1.1075 + SH, 1.3825 + SH];
  const TOPY = 1.625 + SH, HB = TOPY + 0.035, HH = 0.15, CB = HB + HH;       // the top bar; the header box's foot and height; the cresting's foot
  return (
    <group>
      <mesh geometry={g.face} material={M.face} />
      <mesh material={M.house} position={[0, 0.81 + SH / 2, -0.115]}><boxGeometry args={[1.64, 1.58 + SH, 0.17]} /></mesh>
      {/* the brass frame: four bevelled bars, corner rosettes, a bead between the rows */}
      {[-1, 1].map((s) => <mesh key={"v" + s} geometry={bevelBox(0.07, 1.7 + SH, 0.07, 0.008, 3)} material={B} position={[s * 0.835, 0.81 + SH / 2, -0.012]} />)}
      {[0, 1].map((s) => <mesh key={"h" + s} geometry={bevelBox(1.6, 0.07, 0.066, 0.008, 3)} material={B} position={[0, s ? TOPY : -0.005, -0.012]} />)}
      {[[-1, 0], [1, 0], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={"r" + i} geometry={g.ros} material={BP} position={[sx * 0.835, sy ? TOPY : -0.005, 0.024]} />)}
      {rowGaps.map((y, i) => <mesh key={"b" + i} geometry={bevelBox(1.56, 0.009, 0.009, 0.003, 2)} material={BP} position={[0, y, 0.0015]} />)}
      {/* the divider rail: an engraved brass plate on four blued screws */}
      <mesh position={[0, 0.64, 0.0045]} material={[B, B, B, B, M.rail, B]}><boxGeometry args={[1.5, 0.17, 0.011]} /></mesh>
      {[[-0.738, 0.064], [0.738, 0.064], [-0.738, -0.064], [0.738, -0.064]].map(([x, y], i) => <mesh key={"s" + i} position={[x, 0.64 + y, 0.012]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.0055, 0.0055, 0.005, 16]} /></mesh>)}
      {/* ★ upgrade: a header box with its engraved plate (NET WORTH OF ELON MUSK), the date cresting above it, finials, the hanging rods */}
      <mesh geometry={bevelBox(1.64, HH, 0.05, 0.008, 3)} material={B} position={[0, HB + HH / 2, -0.012]} />
      <mesh position={[0, HB + HH / 2, 0.019]} material={[B, B, B, B, M.head, B]}><boxGeometry args={[1.56, 0.125, 0.011]} /></mesh>
      {[-0.765, 0.765].map((x, i) => <mesh key={"hs" + i} position={[x, HB + HH / 2, 0.0265]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.0055, 0.0055, 0.005, 16]} /></mesh>)}
      <mesh geometry={g.crest} material={B} position={[0, CB, 0]} />
      <mesh position={[0, CB + 0.112, 0.0215]} material={[B, B, B, B, M.crest, B]}><boxGeometry args={[0.84, 0.15, 0.011]} /></mesh>
      {[-0.74, 0.74].map((x, i) => <mesh key={"f" + i} geometry={g.fin} material={BP} position={[x, CB, -0.012]} />)}
      {[-0.5, 0.5].map((x, i) => (
        <group key={"rod" + i} position={[x, CB, -0.09]}>
          <mesh material={B} position={[0, 3.2, 0]}><cylinderGeometry args={[0.012, 0.012, 6.4, 20]} /></mesh>
          <mesh material={BP} position={[0, 0.03, 0]}><cylinderGeometry args={[0.022, 0.026, 0.06, 24]} /></mesh>
          <mesh material={BP} position={[0, 0.5, 0]}><sphereGeometry args={[0.024, 20, 14]} /></mesh>
        </group>
      ))}
      <mesh geometry={bevelBox(1.5, 0.05, 0.08, 0.008, 3)} material={B} position={[0, CB - 0.03, -0.09]} />
      {/* ★ upgrade: a jewel lamp at each end of every row, on the frame's side bars (brass bezel, a glass dome) */}
      {ROWS.map((row, r) => [-1, 1].map((sd) => (
        <group key={"jl" + r + sd} position={[sd * 0.835, row.y0 + row.h / 2, 0.0235]}>
          <mesh geometry={g.bez} material={BP} />
          <mesh geometry={g.dome} material={M.lamp[r]} position={[0, 0, 0.004]} />
        </group>
      )))}
    </group>
  );
});
// ── the cells ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const NS = { noShadow: true };
export const Board = ({ f }) => {
  const M = bmats(), sch = schedule(), t = T45(), els = [];
  // the two figure rows come up in gold as their last card lands (a designed 10-frame ramp, not a flicker)
  M.g1.emissiveIntensity = 0.24 + 0.3 * smooth01((f - (t.land.fig1 - 4)) / 12);
  M.g2.emissiveIntensity = 0.24 + 0.3 * smooth01((f - (t.land.fig2 - 4)) / 12);
  // each row's jewel lamps come up as its last card lands: a 7-frame rise with a small overshoot, then held (never a flicker)
  ROWS.forEach((row, r) => { const x = (f - t.land[row.id]) / 7, k = smooth01(x); M.lamp[r].emissiveIntensity = 2.7 * k * (1 + 0.35 * Math.exp(-Math.max(0, x - 1) * 1.6) * (x >= 1 ? 1 : k)); });
  for (let r = 0; r < ROWS.length; r++) {
    const row = ROWS[r], mat = M[row.atl], yc = row.y0 + row.h / 2;
    for (let i = 0; i < COLS; i++) {
      const c = sch[r][i], x = (i - 6) * PITCH, key = r * 100 + i;
      let rel = 0, lan = 0;
      if (f >= c.s) { rel = Math.min(c.n, Math.floor((f - c.s) / GAP) + 1); lan = f >= c.s + TF ? Math.min(c.n, Math.floor((f - c.s - TF) / GAP) + 1) : 0; }
      const tau = f - c.L, bouncing = lan === c.n && c.n > 0 && tau >= 0 && tau < 8;
      const low = bouncing ? c.n - 1 : lan;
      els.push(<mesh key={key + "t"} geometry={halfGeo(row.h, c.seq[rel], "T")} material={mat} position={[x, yc, ZS]} userData={NS} />);
      els.push(<mesh key={key + "b"} geometry={halfGeo(row.h, c.seq[low], "B")} material={mat} position={[x, yc, ZS]} userData={NS} />);
      for (let k = low + 1; k <= rel; k++) {
        const u = clamp01((f - (c.s + GAP * (k - 1))) / TF);
        let th = Math.PI * Math.pow(u, 1.3);
        if (bouncing && k === c.n) th = Math.PI - 0.24 * Math.exp(-tau / 2.4) * Math.abs(Math.sin((Math.PI * tau) / 3.6));
        els.push(
          <group key={key + "f" + k} position={[x, yc, ZP]} rotation={[th, 0, 0]}>
            <mesh geometry={halfGeo(row.h, c.seq[k - 1], "T")} material={mat} userData={NS} />
            <mesh geometry={halfGeo(row.h, c.seq[k], "K")} material={mat} userData={NS} />
          </group>
        );
      }
    }
  }
  return (
    <group position={BOARD.pos} rotation={[BOARD.tilt, 0, 0]}>
      <Cabinet />
      {els}
    </group>
  );
};
const smooth01 = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
/** how many cards are in the air on the whole board at frame f (drives nothing visual; used for the sound's envelope check) */
export const flying = (f) => { const sch = schedule(); let n = 0; for (const row of sch) for (const c of row) if (f >= c.s && f < c.L) n++; return n; };
