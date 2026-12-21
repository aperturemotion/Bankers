// @ts-nocheck
// ★ V47 builder I — MORTGAGE (1189–1366): "On a $400,000 mortgage, a rate a quarter point higher costs about $68 a month."
//   A KITCHEN AT NIGHT: an island with navy shaker cabinets and a veined dark marble top under three dome pendants (warm, the practicals),
//   a terracotta-tile floor, a run of glazed French doors to the dark garden behind (lawn, a timber fence, shrubs, a neighbour's lit window),
//   a stainless fridge and tall cabinets at the side. On the island, near its far edge: a tri-folded MORTGAGE STATEMENT, its opened envelope,
//   reading glasses, a pen, a mug, a fruit bowl.
//   The statement's figures land one by one (ink fading in on the word, 4–6 f eased): $400,000 (1198); 7.15% and $2,702 on "a rate" (1251);
//   7.15% re-prints to 7.40% on "a quarter point higher"; $2,702 → $2,770 and a sticky note +$68 / A MONTH lands on "$68" (1312).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, ease, clamp01 } from "./kit";
import { DustMotes } from "./mx";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain } from "./ieq_pbr";
import { bx, lathe, Mx, rr, ft, greek, fibre, Mug, Pen, NAVY, INK } from "./ieq_kit";
import { wAt } from "./windows";

export const TOPY = 0.92;                       // the island's marble top surface
const IX0 = -1.0, IX1 = 1.0, IZ0 = -0.5, IZ1 = 0.5;
// the statement: US letter, lying on the marble, its top toward −z, a little turned
export const ST_W = 0.216, ST_H = 0.2794, ST_C = [0.06, TOPY + 0.0004, -0.16], ST_YAW = 0.07;
const SPX = 1600, SPY = 2070;                    // canvas px (7.4 px/mm)
// a point on the statement from canvas px (x right, y down)
export const stPt = (x, y, dy = 0) => {
  const u = (x / SPX - 0.5) * ST_W, v = (y / SPY - 0.5) * ST_H, c = Math.cos(ST_YAW), s = Math.sin(ST_YAW);
  return [ST_C[0] + u * c + v * s, ST_C[1] + dy, ST_C[2] - u * s + v * c];
};
// the tri-fold creases (mm of lift) as a function of v (0 top … 1 bottom)
const crease = (v) => 0.0011 * (Math.exp(-Math.pow((v - 1 / 3) / 0.012, 2)) - 0.6 * Math.exp(-Math.pow((v - 2 / 3) / 0.012, 2)) + 0.3 * Math.exp(-Math.pow((v - 1 / 3) / 0.08, 2)));

// ── the statement print ──────────────────────────────────────────────────────────────────────────────────────────────────
export const ROW = { a: 600, b: 940, c: 1280 };
export const NOTE_PX = [1150, 1180];   // the figures' baselines
const FIGPX = 236;
const statementTex = () => canvasTex("ieq_statement", SPX, SPY, (c, w, h) => {
  c.fillStyle = "#F6F4EE"; c.fillRect(0, 0, w, h);
  fibre(c, w, h, 7, 9000, 0.05);
  // the lender block (unreadable), an account block, the page rule
  c.fillStyle = "#1F5FB8"; rr(c, 110, 70, 58, 58, 10); c.fill();
  greek(c, 186, 108, 360, 1, 30, 26, 3, "rgba(20,33,58,0.75)", 1.3);
  greek(c, 110, 166, 420, 2, 34, 20, 5, "rgba(20,33,58,0.5)", 1.2);
  greek(c, 1050, 96, 440, 3, 34, 20, 9, "rgba(20,33,58,0.5)", 1.2);
  ft(c, "MORTGAGE STATEMENT", 110, 318, 98, 800, NAVY, "left", 1);
  c.fillStyle = NAVY; c.fillRect(110, 350, w - 220, 6); c.fillRect(110, 364, w - 220, 2);
  // the summary panel: three rows, their labels printed; the figures land as their own ink layers
  c.fillStyle = "#EAF0F7"; rr(c, 90, 392, w - 180, 1000, 18); c.fill();
  c.fillStyle = "rgba(11,31,58,0.15)"; c.fillRect(120, ROW.a + 64, w - 240, 3); c.fillRect(120, ROW.b + 64, w - 240, 3);
  greek(c, 130, 446, 300, 1, 30, 24, 15, "rgba(20,33,58,0.55)", 1.2);
  ft(c, "30-YEAR FIXED", 130, ROW.a + 150, 62, 700, INK, "left", 2);
  ft(c, "MONTHLY PAYMENT", 130, ROW.b + 150, 62, 700, INK, "left", 2);
  // the activity table (unreadable)
  c.fillStyle = NAVY; c.fillRect(110, 1450, w - 220, 4);
  greek(c, 110, 1500, 380, 1, 30, 24, 31, "rgba(20,33,58,0.7)", 1.2);
  for (let r = 0; r < 9; r++) {
    const y = 1560 + r * 50; if (r % 2 === 0) { c.fillStyle = "rgba(11,31,58,0.04)"; c.fillRect(110, y - 34, w - 220, 50); }
    greek(c, 130, y, 240, 1, 30, 18, 40 + r, "rgba(20,33,58,0.5)", 1.1); greek(c, 520, y, 420, 1, 30, 18, 60 + r, "rgba(20,33,58,0.5)", 1.1); greek(c, 1250, y, 200, 1, 30, 18, 80 + r, "rgba(20,33,58,0.5)", 1.1);
  }
  c.fillStyle = "rgba(11,31,58,0.3)"; c.fillRect(110, 2020, w - 220, 2);
  // the tri-fold creases: a faint line of shade and light
  [1 / 3, 2 / 3].forEach((v, i) => { const y = v * h; const g = c.createLinearGradient(0, y - 14, 0, y + 14); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.45, i ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.07)"); g.addColorStop(0.55, i ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, y - 14, w, 28); });
});
// one figure's ink (Figtree 800, navy) on a transparent strip, 1240 × 300 px of statement
const FW = 1240, FH = 300;
const figTex = (s, px = FIGPX) => canvasTex("ieq_fig_" + s + px, FW, FH, (c, w, h) => { ft(c, s, 20, 236, px, 800, NAVY, "left", 0); });
const noteTex = () => canvasTex("ieq_note", 740, 740, (c, w, h) => {
  c.fillStyle = "#F4E29A"; c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(160,120,20,0.10)"); g.addColorStop(0.15, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(120,90,10,0.06)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  fibre(c, w, h, 21, 2200, 0.04);
  ft(c, "+$68", w / 2, 400, 270, 800, NAVY, "center", 0);
  ft(c, "A MONTH", w / 2, 590, 124, 800, NAVY, "center", 3);
});

// ── the garden beyond the French doors ─────────────────────────────────────────────────────────────────────────────────────
const gardenTex = () => canvasTex("ieq_garden", 2048, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#050C1C"); g.addColorStop(0.55, "#0D1C38"); g.addColorStop(0.7, "#152A4C"); g.addColorStop(1, "#0A1426");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(210,225,255,${0.25 + 0.5 * rnd(i)})`; c.fillRect(rnd(i * 3.3) * w, rnd(i * 7.1) * h * 0.45, 2, 2); }
  // tree crowns and a neighbour's house with one lit window
  c.fillStyle = "#08101F";
  for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(80 + i * 240 + 60 * rnd(i), 640 - 120 * rnd(i * 5), 140 + 80 * rnd(i * 3), 0, 7); c.fill(); }
  c.fillStyle = "#0B1424"; c.beginPath(); c.moveTo(1180, 760); c.lineTo(1180, 560); c.lineTo(1400, 430); c.lineTo(1620, 560); c.lineTo(1620, 760); c.fill();
  c.fillStyle = "rgba(255,200,130,0.9)"; c.fillRect(1260, 600, 70, 80); c.fillStyle = "rgba(255,200,130,0.35)"; c.fillRect(1460, 610, 60, 70);
  c.fillStyle = "#060B16"; c.fillRect(0, 760, w, h - 760);
});

// ── the set ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Room = () => {
  const M = useMemo(() => ({
    floor: pbr("interior_tiles", [2.4, 2.4], { color: "#C9A992", ns: 0.9, rough: 0.9, env: 0.35 }),
    wall: pbr("white_plaster_02", [2, 1.4], { color: "#C3CEDD", ns: 0.6, env: 0.25 }),
    ceil: pbr("white_plaster_02", [2, 2], { color: "#B9C4D3", ns: 0.4 }),
    frame: grain("white_oak_veneer", [0.3, 1.5], { color: "#20324F", rough: 0.5, ns: 0.3, env: 0.5 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#8FA8CC", roughness: 0.04, transparent: true, opacity: 0.2, envMapIntensity: 1.4, depthWrite: false }),
    garden: new THREE.MeshBasicMaterial({ map: gardenTex(), fog: false }),
    lawn: pbr("sparse_grass", [6, 3], { color: "#3E5A44", ns: 1, rough: 1, env: 0.1 }),
    fence: pbr("rough_wood", [4, 0.6], { color: "#5B4A3A", ns: 1, rough: 1 }),
    steel: grain("Metal009", [1, 2], { color: "#C9CED6", rough: 0.35, metal: 1, ns: 0.2, env: 0.9 }),
    cab: grain("white_oak_veneer", [0.6, 1], { color: "#243B5E", rough: 0.55, ns: 0.35, env: 0.5 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
  }), []);
  const DZ = -1.55, T = 0.14;
  const doors = [-1.2, -0.4, 0.4, 1.2];
  return (
    <group>
      <Mx g={bx(-2.4, 2.4, -0.02, 0, DZ, 2.4, 0.002)} m={M.floor} />
      {/* the door wall: posts between four glazed leaves, a head above */}
      {[-1.62, -0.8, 0, 0.8, 1.62].map((x, i) => <Mx key={i} g={bx(x - 0.04, x + 0.04, 0, 2.25, DZ - T, DZ, 0.004)} m={M.frame} />)}
      <Mx g={bx(-2.4, -1.66, 0, 2.7, DZ - T, DZ, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(1.66, 2.4, 0, 2.7, DZ - T, DZ, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(-1.66, 1.66, 2.25, 2.7, DZ - T, DZ, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(-2.4, 2.4, 2.7, 2.8, DZ - T, 2.4, 0.002)} m={M.ceil} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(-2.52, -2.4, 0, 2.7, DZ - T, 2.4, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(2.4, 2.52, 0, 2.7, DZ - T, 2.4, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      {doors.map((x, i) => (
        <group key={i}>
          {/* sash: stiles, rails, a glazing bar, the pane */}
          <Mx g={bx(x - 0.37, x - 0.33, 0.02, 2.2, DZ - 0.1, DZ - 0.04, 0.004)} m={M.frame} />
          <Mx g={bx(x + 0.33, x + 0.37, 0.02, 2.2, DZ - 0.1, DZ - 0.04, 0.004)} m={M.frame} />
          <Mx g={bx(x - 0.33, x + 0.33, 0.02, 0.2, DZ - 0.1, DZ - 0.04, 0.004)} m={M.frame} />
          <Mx g={bx(x - 0.33, x + 0.33, 2.14, 2.2, DZ - 0.1, DZ - 0.04, 0.004)} m={M.frame} />
          <Mx g={bx(x - 0.33, x + 0.33, 1.16, 1.19, DZ - 0.09, DZ - 0.05, 0.003)} m={M.frame} />
          <Mx g={bx(x + (i % 2 ? -0.31 : 0.27), x + (i % 2 ? -0.27 : 0.31), 1.0, 1.12, DZ - 0.04, DZ - 0.02, 0.006)} m={M.brass} />
          <mesh position={[x, 1.17, DZ - 0.07]} material={M.glass} renderOrder={2}><planeGeometry args={[0.66, 1.94]} /></mesh>
        </group>
      ))}
      {/* outside: a terrace step, the lawn, a fence, the night beyond */}
      <Mx g={bx(-3, 3, -0.06, -0.02, -3.2, DZ - T, 0.002)} m={M.floor} />
      <Mx g={bx(-12, 12, -0.25, -0.2, -14, -3.2, 0.002)} m={M.lawn} />
      <Mx g={bx(-12, 12, -0.2, 1.6, -12.2, -12.0, 0.002)} m={M.fence} />
      <mesh position={[0, 3.4, -18]} material={M.garden}><planeGeometry args={[40, 20]} /></mesh>
      {/* the fridge and the tall cabinets at the left */}
      <Mx g={bx(-2.4, -1.72, 0, 1.95, -1.3, -0.62, 0.012, 3)} m={M.steel} />
      <Mx g={bx(-1.74, -1.72, 1.0, 1.75, -0.64, -0.6, 0.004)} m={M.steel} />
      <Mx g={bx(-2.4, -1.72, 1.97, 2.7, -1.3, -0.62, 0.004)} m={M.cab} />
      <Mx g={bx(-2.4, -1.72, 0, 2.7, -0.6, 0.3, 0.006, 2)} m={M.cab} />
      <ShadeLayer build={(s) => { s.edge([0, 0.002, DZ + 0.01], [1, 0, 0], [0, 0, 1], 4.8, 0.3, 0.45); s.edge([-1.71, 0.002, -0.35], [0, 0, 1], [1, 0, 0], 1.9, 0.25, 0.45); }} />
    </group>
  );
};

const Island = () => {
  const M = useMemo(() => ({
    top: pbr("marble016", [1.1, 0.55], { color: "#D8DCE4", rough: 0.6, ns: 0.4, env: 0.9, phys: { clearcoat: 0.8, clearcoatRoughness: 0.12 } }),
    cab: grain("white_oak_veneer", [0.6, 1], { color: "#243B5E", rough: 0.55, ns: 0.35, env: 0.5 }),
    panel: grain("white_oak_veneer", [0.5, 0.8], { color: "#2B4570", rough: 0.55, ns: 0.35, env: 0.5 }),
    kick: new THREE.MeshStandardMaterial({ color: "#121C2C", roughness: 0.7 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
  }), []);
  const doorsZ = [];
  for (let i = 0; i < 4; i++) doorsZ.push(IX0 + 0.06 + i * 0.475);
  return (
    <group>
      <Mx g={bx(IX0 - 0.03, IX1 + 0.03, TOPY - 0.035, TOPY, IZ0 - 0.03, IZ1 + 0.25, 0.006, 3)} m={M.top} />
      <Mx g={bx(IX0, IX1, 0.09, TOPY - 0.035, IZ0, IZ1, 0.003)} m={M.cab} />
      <Mx g={bx(IX0 + 0.04, IX1 - 0.04, 0, 0.09, IZ0 + 0.04, IZ1 - 0.04, 0.002)} m={M.kick} />
      {/* shaker doors on the seating side (+z) and the far side */}
      {doorsZ.map((x, i) => [IZ1, IZ0].map((z, k) => {
        const sz = k ? -1 : 1;
        return (
          <group key={i + "_" + k}>
            <Mx g={bx(x, x + 0.455, 0.11, TOPY - 0.055, Math.min(z, z + sz * 0.02), Math.max(z, z + sz * 0.02), 0.003)} m={M.cab} />
            <Mx g={bx(x + 0.07, x + 0.385, 0.18, TOPY - 0.125, Math.min(z + sz * 0.02, z + sz * 0.014), Math.max(z + sz * 0.02, z + sz * 0.014), 0.002)} m={M.panel} />
            {!k && <Mx g={bx(x + 0.2, x + 0.255, TOPY - 0.11, TOPY - 0.098, z + 0.02, z + 0.034, 0.005)} m={M.brass} />}
          </group>
        );
      }))}
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.002, 0], IX1 - IX0 + 0.25, IZ1 - IZ0 + 0.3, 0, 0.6)} />
    </group>
  );
};

const Pendants = () => {
  const G = useMemo(() => ({
    dome: lathe([[0.002, 0.24], [0.03, 0.238], [0.08, 0.215], [0.13, 0.16], [0.16, 0.08], [0.175, 0.0], [0.172, -0.004], [0.157, 0.078], [0.127, 0.155], [0.078, 0.208], [0.028, 0.23], [0.002, 0.232]], 96),
    cord: new THREE.CylinderGeometry(0.003, 0.003, 0.82, 12),
    cap: new THREE.CylinderGeometry(0.045, 0.045, 0.02, 48),
    bulb: new THREE.SphereGeometry(0.04, 32, 16),
  }), []);
  const M = useMemo(() => ({
    out: new THREE.MeshStandardMaterial({ color: "#1B2230", roughness: 0.38, metalness: 0.6, side: THREE.FrontSide }),
    inn: new THREE.MeshStandardMaterial({ color: "#D9B36A", roughness: 0.3, metalness: 1, side: THREE.BackSide, emissive: new THREE.Color("#5A3A10"), emissiveIntensity: 0.6 }),
    cord: new THREE.MeshStandardMaterial({ color: "#111", roughness: 0.6 }),
    bulb: new THREE.MeshBasicMaterial({ color: "#FFE3B0" }),
  }), []);
  return (
    <group>
      {[-0.62, 0, 0.62].map((x, i) => (
        <group key={i} position={[x, 1.66, 0]}>
          <mesh geometry={G.dome} material={M.out} /><mesh geometry={G.dome} material={M.inn} />
          <mesh geometry={G.cord} material={M.cord} position={[0, 0.65, 0]} />
          <mesh geometry={G.cap} material={M.out} position={[0, 1.05, 0]} />
          <mesh geometry={G.bulb} material={M.bulb} position={[0, 0.07, 0]} />
          <pointLight position={[0, 0.03, 0]} color="#FFC685" intensity={1.25} distance={5} decay={2} />
        </group>
      ))}
    </group>
  );
};

// the statement and its figures
const Statement = ({ f }) => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(ST_W, ST_H, 24, 96); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const v = p.getZ(i) / ST_H + 0.5, u = p.getX(i) / ST_W + 0.5; p.setY(i, crease(v) + 0.004 * Math.pow(Math.max(0, u - 0.82) / 0.18, 2) * Math.pow(Math.max(0, v - 0.86) / 0.14, 2)); }
    g.computeVertexNormals(); return g;
  }, []);
  const M = useMemo(() => {
    const ink = (s, px) => new THREE.MeshStandardMaterial({ map: figTex(s, px), transparent: true, depthWrite: false, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    return {
      paper: new THREE.MeshStandardMaterial({ map: statementTex(), roughness: 0.88, side: THREE.DoubleSide }),
      f400: ink("$400,000"), r715: ink("7.15%", 176), r740: ink("7.40%", 176), p2702: ink("$2,702", 176), p2770: ink("$2,770", 176),
      note: new THREE.MeshStandardMaterial({ map: noteTex(), roughness: 0.85, side: THREE.DoubleSide }),
    };
  }, []);
  const f400 = wAt("$400,000", 1190), fRate = wAt("rate", 1245), fQ = wAt("quarter", 1255), f68 = wAt("$68", 1300);
  const a400 = ease(f, f400 - 3, f400 + 2);
  const aRate = ease(f, fRate - 3, fRate + 2);
  const sw = ease(f, fQ + 3, fQ + 11);                         // 7.15 → 7.40, eased re-print
  const pw = ease(f, f68 - 4, f68 + 1);                         // 2,702 → 2,770
  M.f400.opacity = a400; M.r715.opacity = aRate * (1 - sw); M.r740.opacity = sw; M.p2702.opacity = aRate * (1 - pw); M.p2770.opacity = pw;
  // a figure strip, lying on the paper: its left edge at canvas x 110, baseline row y
  const strip = (m, y, dySlide = 0) => {
    const ctr = stPt(110 - 20 + FW / 2, y - 236 + FH / 2 + dySlide);
    return <mesh position={[ctr[0], ctr[1] + 0.0016, ctr[2]]} rotation={[-Math.PI / 2, 0, ST_YAW]} material={m} renderOrder={3}><planeGeometry args={[FW / SPX * ST_W, FH / SPY * ST_H]} /></mesh>;
  };
  // the sticky note drops from 5 cm, a quarter turn of settle, lands on "$68"
  const land = clamp01((f - (f68 - 8)) / 8), e = land * land * (3 - 2 * land);
  const nc = stPt(NOTE_PX[0], NOTE_PX[1]);
  const ny = nc[1] + 0.0022 + 0.05 * (1 - e), nyaw = ST_YAW - 0.09 + 0.25 * (1 - e), tilt = 0.18 * (1 - e);
  return (
    <group>
      <mesh geometry={geo} material={M.paper} position={ST_C} rotation={[0, ST_YAW, 0]} />
      {a400 > 0.001 && strip(M.f400, ROW.a)}
      {M.r715.opacity > 0.001 && strip(M.r715, ROW.b, -40 * sw)}
      {sw > 0.001 && strip(M.r740, ROW.b, 40 * (1 - sw))}
      {M.p2702.opacity > 0.001 && strip(M.p2702, ROW.c, -40 * pw)}
      {pw > 0.001 && strip(M.p2770, ROW.c, 40 * (1 - pw))}
      {f >= f68 - 8 && (
        <mesh position={[nc[0], ny, nc[2]]} rotation={new THREE.Euler(-Math.PI / 2 + tilt, 0, nyaw, "YXZ")} material={M.note} renderOrder={4}>
          <planeGeometry args={[0.1, 0.1]} />
        </mesh>
      )}
      <ShadeLayer build={(s) => s.floor("rect", [ST_C[0], TOPY + 0.0002, ST_C[2]], ST_W + 0.02, ST_H + 0.02, ST_YAW, 0.35)} />
    </group>
  );
};

const Glasses = () => {
  const G = useMemo(() => ({
    rim: new THREE.TorusGeometry(0.024, 0.0022, 12, 64).rotateX(Math.PI / 2 - 0.25),
    lens: new THREE.CircleGeometry(0.023, 48).rotateX(-Math.PI / 2 + 0.25),
    bridge: new THREE.TorusGeometry(0.009, 0.0016, 8, 24, Math.PI).rotateX(Math.PI / 2 - 0.25),
    arm: new THREE.CylinderGeometry(0.0013, 0.0013, 0.13, 8).rotateX(Math.PI / 2),
  }), []);
  const M = useMemo(() => ({ rim: new THREE.MeshPhysicalMaterial({ color: "#1E1A18", roughness: 0.3, clearcoat: 1 }), lens: new THREE.MeshPhysicalMaterial({ color: "#C8D6EA", roughness: 0.02, transparent: true, opacity: 0.18, depthWrite: false }) }), []);
  return (
    <group position={[-0.03, TOPY + 0.024, -0.405]} rotation={[0, 0.28, 0]}>
      {[-0.031, 0.031].map((x, i) => <group key={i} position={[x, 0, 0]}><mesh geometry={G.rim} material={M.rim} /></group>)}
      <mesh geometry={G.bridge} material={M.rim} position={[0, 0.004, 0]} />
      {[-0.056, 0.056].map((x, i) => <mesh key={i} geometry={G.arm} material={M.rim} position={[x, -0.012, -0.06]} rotation={[0.2, 0, 0]} />)}
      <ShadeLayer build={(s) => s.floor("rect", [0, -0.0235, -0.03], 0.15, 0.13, 0, 0.35)} />
    </group>
  );
};

const Envelope = () => {
  const tex = useMemo(() => canvasTex("ieq_env_k", 1024, 460, (c, w, h) => {
    c.fillStyle = "#EFEDE6"; c.fillRect(0, 0, w, h); fibre(c, w, h, 33, 2500, 0.05);
    c.fillStyle = "rgba(255,255,255,0.55)"; rr(c, 90, 230, 430, 150, 8); c.fill(); greek(c, 110, 280, 360, 3, 30, 18, 51, "rgba(20,33,58,0.45)", 1.6);
    greek(c, 60, 70, 260, 2, 28, 16, 52, "rgba(20,33,58,0.45)", 1.4);
  }), []);
  const M = useMemo(() => ({ e: new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide }) }), [tex]);
  return (
    <group position={[-0.16, TOPY + 0.0035, 0.16]} rotation={[0, -0.32, 0]}>
      <mesh material={M.e} rotation={[-Math.PI / 2, 0, 0]}><boxGeometry args={[0.241, 0.105, 0.004]} /></mesh>
      <ShadeLayer build={(s) => s.floor("rect", [0, -0.0031, 0], 0.26, 0.125, 0, 0.4)} />
    </group>
  );
};

const FruitBowl = () => {
  const G = useMemo(() => ({
    bowl: lathe([[0, 0], [0.06, 0], [0.065, 0.006], [0.13, 0.07], [0.145, 0.085], [0.14, 0.088], [0.124, 0.074], [0.058, 0.012], [0, 0.01]], 96),
    fruit: new THREE.SphereGeometry(0.036, 32, 20),
  }), []);
  const M = useMemo(() => ({
    bowl: new THREE.MeshPhysicalMaterial({ color: "#E9E4DA", roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide }),
    lemon: new THREE.MeshPhysicalMaterial({ color: "#E8C23A", roughness: 0.45, clearcoat: 0.3 }),
    apple: new THREE.MeshPhysicalMaterial({ color: "#7A1E22", roughness: 0.3, clearcoat: 0.7 }),
  }), []);
  const fr = [[0.0, 0.05, 0.0, 1], [0.06, 0.055, 0.03, 0], [-0.055, 0.055, 0.035, 1], [0.03, 0.06, -0.06, 0], [-0.04, 0.06, -0.05, 1], [0.0, 0.11, 0.0, 0]];
  return (
    <group position={[-0.33, TOPY, -0.38]}>
      <mesh geometry={G.bowl} material={M.bowl} />
      {fr.map(([x, y, z, k], i) => <mesh key={i} geometry={G.fruit} material={k ? M.lemon : M.apple} position={[x, y, z]} scale={k ? [1.15, 0.9, 0.9] : [1, 0.92, 1]} rotation={[0, i, 0]} />)}
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.0005, 0], 0.34, 0.34, 0, 0.5)} />
    </group>
  );
};

export const KitchenSet = ({ f }) => (
  <group>
    <Room />
    <Island />
    <Pendants />
    <Statement f={f} />
    <Glasses />
    <Envelope />
    <Pen p={[0.24, TOPY, 0.02]} ry={-0.6} color="#1A2C4E" />
    <Mug p={[0.25, TOPY, -0.42]} ry={-1.0} color="#E4DED2" />
    <FruitBowl />
    <DustMotes f={f} position={[0, 1.3, 0]} box={[1.6, 0.6, 0.6]} n={60} size={0.006} color="#FFD9A8" opacity={0.3} seed={9} />
  </group>
);
