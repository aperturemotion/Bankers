// @ts-nocheck
// ★ V47 builder I — MORTGAGE (1189–1366): "On a $400,000 mortgage, a rate a quarter point higher costs about $68 a month."
//   A KITCHEN AT NIGHT: an island with navy shaker cabinets and a warm oak plank top under three dome pendants (warm, the practicals),
//   a terracotta-tile floor, a run of glazed French doors to the dark garden behind (lawn, a timber fence, shrubs, a neighbour's lit window),
//   a stainless fridge and tall cabinets at the side. On the island, near its far edge: a tri-folded MORTGAGE STATEMENT, its opened envelope,
//   reading glasses, a pen, a mug, a fruit bowl.
//   The statement's figures land one by one (ink fading in on the word, 4–6 f eased): $400,000 (1198); 7.15% and $2,702 on "a rate" (1251);
//   7.15% re-prints to 7.40% on "a quarter point higher"; $2,702 → $2,770 and a sticky note +$68 / A MONTH lands on "$68" (1312).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, ease, clamp01 } from "./kit";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain } from "./i1eq_pbr";
import { bx, lathe, Mx, Mug, Pen } from "./i1eq_kit";
import { statementTex, figTex, brkTex, noteTex, envTex, SPX, SPY, ROW, BRK, NOTE_PX, FW, FH } from "./i1eq_print";
import { wAt } from "./windows";

export const TOPY = 0.92;                       // the island's oak top surface
const IX0 = -1.0, IX1 = 1.0, IZ0 = -0.5, IZ1 = 0.5;
// the statement: US letter, lying on the oak top, its top toward −z, a little turned
export const ST_W = 0.216, ST_H = 0.2794, ST_C = [0.06, TOPY + 0.0012, -0.16], ST_YAW = 0.07;
// a point on the statement from canvas px (x right, y down)
export const stPt = (x, y, dy = 0) => {
  const u = (x / SPX - 0.5) * ST_W, v = (y / SPY - 0.5) * ST_H, c = Math.cos(ST_YAW), s = Math.sin(ST_YAW);
  return [ST_C[0] + u * c + v * s, ST_C[1] + dy, ST_C[2] - u * s + v * c];
};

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
    top: pbr("laminate_floor_02", [1.2, 0.9], { color: "#E2C9AE", rough: 0.62, ns: 0.55, env: 0.45, rot: Math.PI / 2, phys: { clearcoat: 0.35, clearcoatRoughness: 0.35 } }),
    edge: pbr("laminate_floor_02", [2.4, 0.08], { color: "#C9AC8C", rough: 0.65, ns: 0.5, env: 0.4 }),
    cab: grain("white_oak_veneer", [0.6, 1], { color: "#243B5E", rough: 0.55, ns: 0.35, env: 0.5 }),
    panel: grain("white_oak_veneer", [0.5, 0.8], { color: "#2B4570", rough: 0.55, ns: 0.35, env: 0.5 }),
    kick: new THREE.MeshStandardMaterial({ color: "#121C2C", roughness: 0.7 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
  }), []);
  const doorsZ = [];
  for (let i = 0; i < 4; i++) doorsZ.push(IX0 + 0.06 + i * 0.475);
  return (
    <group>
      <Mx g={bx(IX0 - 0.03, IX1 + 0.03, TOPY - 0.04, TOPY, IZ0 - 0.03, IZ1 + 0.25, 0.008, 3)} m={M.top} />
      <Mx g={bx(IX0 - 0.032, IX1 + 0.032, TOPY - 0.038, TOPY - 0.004, IZ1 + 0.25 - 0.004, IZ1 + 0.252, 0.004)} m={M.edge} />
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

// the statement (flat, evenly lit: the figure layers cast no shadow — the old "darker part of the paper" was their rectangles' shadows)
const Statement = ({ f }) => {
  const M = useMemo(() => {
    const ink = (map) => new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    return {
      paper: new THREE.MeshStandardMaterial({ map: statementTex(), roughness: 0.9 }),
      back: new THREE.MeshStandardMaterial({ color: "#EFECE4", roughness: 0.9 }),
      f400: ink(figTex("$400,000", 210)), r715: ink(figTex("7.15%", 210)), r740: ink(figTex("7.40%", 210)), p2702: ink(figTex("$2,702", 210)), p2770: ink(figTex("$2,770", 210)),
      b0: ink(brkTex(0)), b1: ink(brkTex(1)),
      note: new THREE.MeshStandardMaterial({ map: noteTex(), roughness: 0.85 }),
    };
  }, []);
  const f400 = wAt("$400,000", 1190), fRate = wAt("rate", 1245), fQ = wAt("quarter", 1255), f68 = wAt("$68", 1300);
  const a400 = ease(f, f400 - 4, f400 + 2);
  const aRate = ease(f, fRate - 5, fRate + 2);
  const sw = ease(f, fQ + 2, fQ + 14);                         // 7.15 → 7.40, an eased re-print (12 f)
  const pw = ease(f, f68 - 6, f68 + 2);                         // 2,702 → 2,770 and the breakdown
  M.f400.opacity = a400; M.r715.opacity = aRate * (1 - sw); M.r740.opacity = sw; M.p2702.opacity = aRate * (1 - pw); M.p2770.opacity = pw;
  M.b0.opacity = 1 - pw; M.b1.opacity = pw;
  const layer = (m, x0, y0, w, h, dy, k) => {
    const c = stPt(x0 + w / 2, y0 + h / 2 + dy);
    return <mesh key={k} position={[c[0], c[1] + 0.0009, c[2]]} rotation={[-Math.PI / 2, 0, ST_YAW]} material={m} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[w / SPX * ST_W, h / SPY * ST_H]} /></mesh>;
  };
  const strip = (m, y, dy, k) => layer(m, 140, y - 236, FW, FH, dy, k);
  // the sticky note drops from 5 cm with a quarter turn of settle, landing on "$68"
  const land = clamp01((f - (f68 - 9)) / 9), e = land * land * (3 - 2 * land);
  const nc = stPt(NOTE_PX[0], NOTE_PX[1]);
  const ny = nc[1] + 0.0016 + 0.05 * (1 - e), nyaw = ST_YAW - 0.09 + 0.25 * (1 - e), tilt = 0.18 * (1 - e);
  return (
    <group>
      <mesh position={ST_C} rotation={[-Math.PI / 2, 0, ST_YAW]} material={M.paper}><planeGeometry args={[ST_W, ST_H]} /></mesh>
      <mesh position={[ST_C[0], ST_C[1] - 0.0004, ST_C[2]]} rotation={[Math.PI / 2, 0, -ST_YAW]} material={M.back}><planeGeometry args={[ST_W, ST_H]} /></mesh>
      {a400 > 0.001 && strip(M.f400, ROW.a, 0, "a")}
      {M.r715.opacity > 0.001 && strip(M.r715, ROW.b, -30 * sw, "b")}
      {sw > 0.001 && strip(M.r740, ROW.b, 30 * (1 - sw), "c")}
      {M.p2702.opacity > 0.001 && strip(M.p2702, ROW.c, -30 * pw, "d")}
      {pw > 0.001 && strip(M.p2770, ROW.c, 30 * (1 - pw), "e")}
      {M.b0.opacity > 0.001 && layer(M.b0, BRK.x, BRK.y, BRK.w, BRK.h, 0, "f")}
      {pw > 0.001 && layer(M.b1, BRK.x, BRK.y, BRK.w, BRK.h, 0, "g")}
      {f >= f68 - 9 && (
        <mesh position={[nc[0], ny, nc[2]]} rotation={new THREE.Euler(-Math.PI / 2 + tilt, 0, nyaw, "YXZ")} material={M.note} renderOrder={4}>
          <planeGeometry args={[0.07, 0.07]} />
        </mesh>
      )}
      <ShadeLayer build={(s) => s.floor("rect", [ST_C[0], TOPY + 0.0003, ST_C[2]], ST_W + 0.016, ST_H + 0.016, ST_YAW, 0.3)} />
    </group>
  );
};

// reading glasses, folded, lying on the table: navy acetate fronts (extruded rims with real lens holes), a keyhole bridge, nose pads,
// gold hinges and temple cores, the temples folded behind the front; glass lenses with a reflection
const lensShape = (w, h, r) => { const s = new THREE.Shape(); const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2; s.moveTo(x0 + r, y0); s.lineTo(x1 - r * 1.4, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r * 1.2); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r * 0.8); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
const Glasses = () => {
  const G = useMemo(() => {
    const LW = 0.05, LH = 0.033;
    const outer = lensShape(LW + 0.009, LH + 0.008, 0.012), hole = lensShape(LW, LH, 0.009);
    const ring = new THREE.Shape(outer.getPoints(48)); ring.holes.push(new THREE.Path(hole.getPoints(48)));
    const rim = new THREE.ExtrudeGeometry(ring, { depth: 0.0035, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0007, bevelSegments: 3, curveSegments: 48 });
    rim.rotateX(-Math.PI / 2);
    const lens = new THREE.ShapeGeometry(hole, 48).rotateX(-Math.PI / 2);
    const bridgePts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; bridgePts.push(new THREE.Vector3(-0.0095 * Math.cos(a), 0.0018, -0.006 - 0.006 * Math.sin(a))); }
    const bridge = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bridgePts), 24, 0.0019, 12, false);
    const temple = (() => { const pts = [[0, 0, 0], [0.04, 0, 0.002], [0.09, 0, 0.003], [0.115, 0.0, 0.006], [0.128, 0.0, 0.014]].map((p) => new THREE.Vector3(...p)); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0017, 10, false); })();
    return { rim, lens, bridge, temple, hinge: bx(-0.003, 0.003, -0.0006, 0.004, -0.004, 0.004, 0.0008), pad: new THREE.SphereGeometry(0.0035, 16, 12).scale(1, 0.4, 1.6), LW };
  }, []);
  const M = useMemo(() => ({
    acetate: new THREE.MeshPhysicalMaterial({ color: "#1C2C4C", roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.06 }),
    gold: new THREE.MeshStandardMaterial({ color: "#C9A55E", roughness: 0.25, metalness: 1 }),
    lens: new THREE.MeshPhysicalMaterial({ color: "#E6EEF8", roughness: 0.02, metalness: 0, transparent: true, opacity: 0.22, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false }),
    pad: new THREE.MeshPhysicalMaterial({ color: "#E8EEF4", roughness: 0.2, transparent: true, opacity: 0.7 }),
  }), []);
  const dx = (G.LW + 0.009) / 2 + 0.0085;
  return (
    <group position={[-0.07, TOPY + 0.0062, -0.43]} rotation={[0, 0.3, 0]}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * dx, 0, 0]}>
          <mesh geometry={G.rim} material={M.acetate} />
          <mesh geometry={G.lens} material={M.lens} position={[0, 0.0018, 0]} renderOrder={3} userData={{ noShadow: true }} />
          <mesh geometry={G.pad} material={M.pad} position={[-s * 0.021, -0.0015, -0.006]} />
          <group position={[s * ((G.LW + 0.009) / 2 + 0.002), 0.001, -0.004]}><Mx g={G.hinge} m={M.gold} /></group>
        </group>
      ))}
      <mesh geometry={G.bridge} material={M.acetate} />
      {/* the temples, folded in behind the front, the right over the left */}
      <group position={[0.068, -0.0046, -0.006]} rotation={[0, Math.PI - 0.06, 0]}><mesh geometry={G.temple} material={M.acetate} /></group>
      <group position={[-0.068, -0.0028, -0.009]} rotation={[0, 0.06, 0]}><mesh geometry={G.temple} material={M.acetate} /></group>
      <ShadeLayer build={(s) => s.floor("rect", [0, -0.0058, -0.004], 0.15, 0.05, 0, 0.35)} />
    </group>
  );
};

const Envelope = () => {
  const M = useMemo(() => ({ e: new THREE.MeshStandardMaterial({ map: envTex(), roughness: 0.9 }), side: new THREE.MeshStandardMaterial({ color: "#E6E3DA", roughness: 0.9 }) }), []);
  return (
    <group position={[-0.17, TOPY + 0.0018, 0.17]} rotation={[0, -0.32, 0]}>
      <mesh material={M.side}><boxGeometry args={[0.241, 0.003, 0.105]} /></mesh>
      <mesh material={M.e} position={[0, 0.0016, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.241, 0.105]} /></mesh>
      <ShadeLayer build={(s) => s.floor("rect", [0, -0.0016, 0], 0.26, 0.125, 0, 0.4)} />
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
      </group>
);
