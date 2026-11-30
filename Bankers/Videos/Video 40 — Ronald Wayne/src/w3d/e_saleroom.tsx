// @ts-nocheck
// ★ V40 builder E — CHRISTIE'S SALEROOM, New York (station `auction`): "In January 2026, it sold for $2.5 million."
//   Metres; floor y 0; the rostrum at the front of the room (−z), the bidders' chairs (empty: no people) toward +z, the camera's side.
//   · the rostrum: panelled mahogany, CHRISTIE'S in plain capitals on its front band, a sloped reading desk, a small brass reading lamp
//     (the warm practical), a gavel on its sound block — the gavel strikes ONCE when the bid is down
//   · the bid board on the back wall: LOT 242 and the U.S. DOLLAR row whose LED digit cells roll to 2,500,000 on "$2.5 million."
//     (only the dollar figure: the converted currencies would be invented figures, FACTCHECK has none)
//   · the lot: the three pages of the agreement (p_props ContractPages, shared) in a glass vitrine on a lacquered pedestal; in the case a
//     printed lot card (LOT 242 · the sale's name and date, 23 JANUARY 2026 — Christie's lot 242, FACTCHECK); a brass plate LOT 242
//   · rows of upholstered saleroom chairs either side of the centre aisle; panelled walls, a coffered ceiling with downlights
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd, Glow, clamp01, ease } from "./kit";
import { line, rule, grain, SANS, SERIF } from "./print_type";
import { ContractPages } from "./p_props";
import { LightPool, LightWash } from "./e_fx";
import { ShadeLayer, MovingBlob } from "./e_shade";
import { BODY } from "./fonts3d";
import { detailedChairGeos, Paintings, WallDetail, RostrumExtras, VitrineExtras } from "./e_salerm2";

export const BACK = -6.0;                         // the back wall (rostrum side)
export const ROSTRUM = { x: -0.32, z: -4.4, h: 1.16, w: 1.3, d: 0.72 };
export const CASE = { x: 0.3, z: -2.2, top: 1.0, w: 0.62, d: 0.48, h: 0.2 };   // pedestal top at `top`; the vitrine stands on it
export const FAN = 0.35;
// the pages in the case (group origin = page 1's centre), the case floor 22 mm over the pedestal top
export const PAGES = { x: CASE.x - 0.1, y: CASE.top + 0.024, z: CASE.z - 0.06, ry: -0.07 };
export const PAGES_C = [PAGES.x + 0.06, PAGES.y, PAGES.z + 0.012];   // the fanned stack's visual centre (what the camera frames)
export const BOARD = { y: 2.92, w: 2.3, h: 1.3, z: BACK + 0.08 };

// ── textures ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const carpetTex = () => canvasTex("e_sr_carpet", 512, 512, (c, w, h) => {
  c.fillStyle = "#13264A"; c.fillRect(0, 0, w, h); grain(c, w, h, 14000, (i) => rnd(i + 17), "70,100,160", 0.05, 0.08, 1.4);
  c.strokeStyle = "rgba(120,150,200,0.13)"; c.lineWidth = 3; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 128 + 64, y = j * 128 + 64; c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x + 30, y); c.lineTo(x, y + 30); c.lineTo(x - 30, y); c.closePath(); c.stroke(); }
});
const mahoganyTex = () => canvasTex("e_sr_mahog", 1024, 256, (c, w, h) => {
  c.fillStyle = "#4A2418"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 80; i++) { const y = rnd(i) * h, a = 0.06 + rnd(i + 3) * 0.12; c.strokeStyle = rnd(i + 5) < 0.5 ? `rgba(25,8,4,${a})` : `rgba(140,70,45,${a})`; c.lineWidth = 0.8 + rnd(i + 7) * 2.4; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + 5 * Math.sin(x / 80 + i)); c.stroke(); }
});
const wallTex = () => canvasTex("e_sr_wall", 512, 512, (c, w, h) => {
  c.fillStyle = "#1A2C4E"; c.fillRect(0, 0, w, h); grain(c, w, h, 5000, (i) => rnd(i + 5), "140,160,200", 0.02, 0.03, 2);
  // a raised panel moulding (one panel per tile)
  c.strokeStyle = "rgba(150,175,220,0.22)"; c.lineWidth = 6; c.strokeRect(40, 40, w - 80, h - 80); c.strokeStyle = "rgba(0,0,0,0.35)"; c.lineWidth = 4; c.strokeRect(50, 50, w - 100, h - 100);
});
const rostrumFrontTex = () => canvasTex("e_sr_rfront", 2048, 512, (c, w, h) => {
  c.fillStyle = "#0E1A30"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#C9A55A"; c.fillRect(0, 18, w, 6); c.fillRect(0, h - 24, w, 6);
  line(c, "CHRISTIE'S", w / 2, h * 0.66, { px: 230, fam: SERIF, color: "#F2F5FA", align: "center", w: 400, track: 26 });
});
const lotCardTex = () => canvasTex("e_sr_card", 1300, 800, (c, w, h) => {
  c.fillStyle = "#F7F5EF"; c.fillRect(0, 0, w, h); grain(c, w, h, 3000, (i) => rnd(i + 808), "120,110,90", 0.02, 0.04, 1.4);
  line(c, "LOT 242", 70, 150, { px: 104, fam: SERIF, color: "#14213A", w: 700, track: 4 });
  rule(c, 70, 196, w - 70, 3, "#14213A");
  line(c, "APPLE COMPUTER COMPANY", 70, 300, { px: 64, fam: SERIF, color: "#14213A", w: 700 });
  line(c, "Partnership agreement, 1 April 1976", 70, 380, { px: 56, fam: SERIF, color: "#14213A", style: "italic" });
  line(c, "Three typed pages", 70, 450, { px: 48, fam: SERIF, color: "#3A4660" });
  rule(c, 70, 520, w - 70, 2, "#8A93A6");
  line(c, "WE THE PEOPLE: AMERICA AT 250", 70, 610, { px: 50, fam: SANS, color: "#14213A", w: 700, track: 3 });
  line(c, "NEW YORK  ·  23 JANUARY 2026", 70, 700, { px: 62, fam: SANS, color: "#14213A", w: 700, track: 3 });
});
const plateTex = () => canvasTex("e_sr_plate", 512, 160, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E0C27C"); g.addColorStop(0.5, "#B48A3E"); g.addColorStop(1, "#D4B26A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  line(c, "LOT 242", w / 2, h * 0.68, { px: 78, fam: SERIF, color: "#2A1C08", align: "center", w: 700, track: 8 });
});
// the board's face: housing frame, LOT 242, the row label and the fixed "$" and commas (the digits are their own rolling cells)
const BPX = 1024 / BOARD.w;   // px per metre on the face
export const CELL = { w: 0.165, h: 0.36, gap: 0.028, comma: 0.075, y: -0.29 };
const cellXs = () => {   // x centres of the 7 digit cells and 2 commas, "$" to their left, centred on the board
  const seq = ["d", ",", "d", "d", "d", ",", "d", "d", "d"];
  const wOf = (k) => (k === "d" ? CELL.w : CELL.comma);
  const total = seq.reduce((a, k) => a + wOf(k), 0) + CELL.gap * (seq.length - 1) + 0.2;   // + the "$"
  let x = -total / 2 + 0.2; const out = [];
  seq.forEach((k) => { out.push({ k, x: x + wOf(k) / 2 }); x += wOf(k) + CELL.gap; });
  return { out, dollarX: -total / 2 + 0.09 };
};
const boardFaceTex = () => canvasTex("e_sr_board", 1024, Math.round(BOARD.h * BPX), (c, w, h) => {
  c.fillStyle = "#03070E"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#1E2A3E"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
  const X = (m) => w / 2 + m * BPX, Y = (m) => h / 2 - m * BPX;
  line(c, "LOT", X(-0.55), Y(0.36), { px: 0.2 * BPX, fam: BODY, color: "#7FA7DA", w: 700, align: "center", track: 6 });
  line(c, "242", X(0.25), Y(0.33), { px: 0.34 * BPX, fam: BODY, color: "#E6F0FF", w: 800, align: "center", track: 4 });
  rule(c, X(-1.0), Y(0.11), X(1.0), 3, "#1E2A3E");
  line(c, "U.S. DOLLAR", X(0), Y(0.0), { px: 0.075 * BPX, fam: BODY, color: "#7FA7DA", w: 700, align: "center", track: 8 });
  const { out, dollarX } = cellXs();
  line(c, "$", X(dollarX), Y(CELL.y - 0.12), { px: 0.3 * BPX, fam: BODY, color: "#E6F0FF", w: 800, align: "center" });
  out.filter((q) => q.k === ",").forEach((q) => line(c, ",", X(q.x), Y(CELL.y - 0.15), { px: 0.28 * BPX, fam: BODY, color: "#E6F0FF", w: 800, align: "center" }));
  // the empty cells' dark windows
  out.filter((q) => q.k === "d").forEach((q) => { c.fillStyle = "#0A1220"; c.fillRect(X(q.x - CELL.w / 2), Y(CELL.y + CELL.h / 2), CELL.w * BPX, CELL.h * BPX); });
});
// a digit cell's strip: 0 1 2 … 9 0 stacked (the cell shows one row; its offset rolls)
const digitStrip = () => canvasTex("e_sr_digits", 128, 11 * 280, (c, w, h) => {
  c.fillStyle = "#0A1220"; c.fillRect(0, 0, w, h);
  for (let k = 0; k <= 10; k++) line(c, String(k % 10), w / 2, k * 280 + 228, { px: 250, fam: BODY, color: "#E6F0FF", w: 800, align: "center" });
});

// ── the board ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const FINAL = [2, 5, 0, 0, 0, 0, 0];
export const Board = ({ roll = 0, lit = 0 }) => {
  const m = useMemo(() => {
    const face = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: boardFaceTex(), emissiveIntensity: 1.1, roughness: 0.4 });
    const base = digitStrip();
    const cells = FINAL.map(() => { const t = base.clone(); t.repeat.set(1, 1 / 11); t.needsUpdate = true; return { t, m: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0, roughness: 0.4 }) }; });
    const housing = new THREE.MeshStandardMaterial({ color: "#1A2232", roughness: 0.4, metalness: 0.6 });
    return { face, cells, housing, xs: cellXs().out.filter((q) => q.k === "d") };
  }, []);
  // each cell spins and lands on its digit; the right-hand cells spin more (an odometer's carry), all land together
  m.cells.forEach((c, i) => {
    const spins = 1 + (FINAL.length - 1 - i) * 0.5;
    const p = FINAL[i] - 10 * spins * (1 - roll);
    const q = ((p % 10) + 10) % 10;
    c.t.offset.y = 1 - (q + 1) / 11;
    c.m.emissiveIntensity = 1.15 * lit;
  });
  return (
    <group position={[0, BOARD.y, BOARD.z]}>
      <mesh material={m.housing} position={[0, 0, -0.05]}><boxGeometry args={[BOARD.w + 0.12, BOARD.h + 0.12, 0.1]} /></mesh>
      <mesh material={m.face} position={[0, 0, 0.003]}><planeGeometry args={[BOARD.w, BOARD.h]} /></mesh>
      {m.xs.map((q, i) => <mesh key={i} material={m.cells[i].m} position={[q.x, CELL.y, 0.009]}><planeGeometry args={[CELL.w, CELL.h]} /></mesh>)}
    </group>
  );
};

// ── the rostrum, its lamp and the gavel ────────────────────────────────────────────────────────────────────────────────
// gavel: { lift 0..1, hit 0..1 } → the head swings up about the handle's end and comes down onto the block once
// the gavel at rest: its head on the block, the handle's end on the desk (angle about the handle's end)
export const GAVEL_A0 = Math.asin((0.012 - 0.048) / 0.21);
export const Rostrum = ({ swing = GAVEL_A0 }) => {
  const m = useMemo(() => ({
    wood: new THREE.MeshPhysicalMaterial({ map: mahoganyTex(), roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.2 }),
    front: new THREE.MeshStandardMaterial({ map: rostrumFrontTex(), roughness: 0.45, metalness: 0.1 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C8A050", roughness: 0.28, metalness: 0.9 }),
    shade: new THREE.MeshStandardMaterial({ color: "#16305E", roughness: 0.3, metalness: 0.5 }),
    bulb: new THREE.MeshStandardMaterial({ color: "#FFE2B8", emissive: "#FFB866", emissiveIntensity: 2 }),
    block: new THREE.MeshPhysicalMaterial({ map: mahoganyTex(), color: "#8A5A40", roughness: 0.3, clearcoat: 0.8 }),
    felt: new THREE.MeshStandardMaterial({ color: "#1F3256", roughness: 0.95 }),
  }), []);
  const { w, d, h } = ROSTRUM;
  return (
    <group position={[ROSTRUM.x, 0, ROSTRUM.z]}>
      <mesh material={m.wood} position={[0, 0.04, 0]}><boxGeometry args={[w + 0.08, 0.08, d + 0.08]} /></mesh>
      <mesh material={m.wood} position={[0, h / 2 + 0.04, 0]}><boxGeometry args={[w, h - 0.08, d]} /></mesh>
      {/* raised panels on the front, under the name band */}
      {[-0.42, 0, 0.42].map((x, i) => <mesh key={i} material={m.wood} position={[x, 0.42, d / 2 + 0.012]}><boxGeometry args={[0.34, 0.5, 0.024]} /></mesh>)}
      <mesh material={m.front} position={[0, 0.9, d / 2 + 0.006]}><boxGeometry args={[w - 0.04, 0.24, 0.012]} /></mesh>
      {/* the top: a cornice, the sloped desk behind it */}
      <mesh material={m.wood} position={[0, h + 0.02, 0.03]}><boxGeometry args={[w + 0.06, 0.04, d + 0.1]} /></mesh>
      <mesh material={m.felt} position={[0, h + 0.07, -0.12]} rotation={[0.22, 0, 0]}><boxGeometry args={[w - 0.2, 0.02, 0.4]} /></mesh>
      <RostrumExtras w={w} d={d} h={h} />
      {/* the reading lamp */}
      <group position={[0.48, h + 0.04, -0.2]}>
        <mesh material={m.brass} position={[0, 0.01, 0]}><cylinderGeometry args={[0.05, 0.055, 0.02, 24]} /></mesh>
        <mesh material={m.brass} position={[0, 0.14, 0]}><cylinderGeometry args={[0.006, 0.006, 0.26, 10]} /></mesh>
        <mesh material={m.brass} position={[-0.06, 0.27, 0.04]} rotation={[0, 0.5, Math.PI / 2 - 0.25]}><cylinderGeometry args={[0.005, 0.005, 0.14, 10]} /></mesh>
        <mesh material={m.shade} position={[-0.13, 0.26, 0.08]} rotation={[0.3, 0, 0.3]}><coneGeometry args={[0.055, 0.08, 24, 1, true]} /></mesh>
        <mesh material={m.bulb} position={[-0.135, 0.235, 0.085]}><sphereGeometry args={[0.018, 12, 10]} /></mesh>
      </group>
      {/* the sound block and the gavel (the head rests on the block; it swings about the handle's far end) */}
      <group position={[-0.28, h + 0.04, 0.12]}>
        <mesh material={m.block} position={[0, 0.012, 0]}><cylinderGeometry args={[0.055, 0.06, 0.024, 32]} /></mesh>
        <group position={[0.21, 0.012, 0]} rotation={[0, 0, swing]}>
          <group position={[-0.21, 0, 0]}>
            <mesh material={m.block} position={[0, 0.0, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.024, 0.024, 0.1, 24]} /></mesh>
            {[-0.04, 0.04].map((z, i) => <mesh key={i} material={m.brass} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0245, 0.0245, 0.008, 24]} /></mesh>)}
            <mesh material={m.block} position={[0.11, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.008, 0.01, 0.2, 12]} /></mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

// ── the vitrine on its pedestal, with the pages and the lot card ───────────────────────────────────────────────────────
export const Vitrine = () => {
  const m = useMemo(() => ({
    lacquer: new THREE.MeshPhysicalMaterial({ color: "#0F1F3D", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }),
    suede: new THREE.MeshStandardMaterial({ color: "#1C2E52", roughness: 0.95 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#D8E6F8", roughness: 0.03, transparent: true, opacity: 0.08, envMapIntensity: 0.45, depthWrite: false, side: THREE.DoubleSide }),
    edge: new THREE.MeshStandardMaterial({ color: "#B8C6DA", roughness: 0.2, metalness: 0.9 }),
    card: [null, null, new THREE.MeshStandardMaterial({ map: lotCardTex(), roughness: 0.8 }), null, null, null].map((x) => x ?? new THREE.MeshStandardMaterial({ color: "#EDEAE2" })),
    plate: new THREE.MeshStandardMaterial({ map: plateTex(), roughness: 0.3, metalness: 0.8 }),
  }), []);
  const { x, z, top, w, d, h } = CASE;
  const e = 0.012;   // the vitrine's metal edge
  return (
    <group>
      <group position={[x, 0, z]}>
        <mesh material={m.lacquer} position={[0, 0.03, 0]}><boxGeometry args={[w + 0.06, 0.06, d + 0.06]} /></mesh>
        <mesh material={m.lacquer} position={[0, (top + 0.06) / 2, 0]}><boxGeometry args={[w - 0.04, top - 0.06, d - 0.04]} /></mesh>
        <mesh material={m.lacquer} position={[0, top - 0.015, 0]}><boxGeometry args={[w + 0.02, 0.03, d + 0.02]} /></mesh>
        <mesh material={m.plate} position={[0, top - 0.17, (d - 0.04) / 2 + 0.003]}><boxGeometry args={[0.2, 0.062, 0.004]} /></mesh>
        {/* the case floor (suede), the glass box and its metal edges */}
        <mesh material={m.suede} position={[0, top + 0.011, 0]}><boxGeometry args={[w - 0.02, 0.022, d - 0.02]} /></mesh>
        <mesh material={m.glass} position={[0, top + h / 2, 0]}><boxGeometry args={[w, h, d]} /></mesh>
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <mesh key={i} material={m.edge} position={[sx * (w / 2 - e / 2 + 0.001), top + h / 2, sz * (d / 2 - e / 2 + 0.001)]}><boxGeometry args={[e, h, e]} /></mesh>)}
        {[-1, 1].map((sz, i) => <mesh key={"t" + i} material={m.edge} position={[0, top + h - e / 2 + 0.001, sz * (d / 2 - e / 2 + 0.001)]}><boxGeometry args={[w - 2 * e, e, e]} /></mesh>)}
        {[-1, 1].map((sx, i) => <mesh key={"s" + i} material={m.edge} position={[sx * (w / 2 - e / 2 + 0.001), top + h - e / 2 + 0.001, 0]}><boxGeometry args={[e, e, d - 2 * e]} /></mesh>)}
        <VitrineExtras w={w} d={d} h={h} top={top} />
        {/* the lot card, lying in front of the pages */}
        <mesh material={m.card} position={[-0.02, top + 0.0225, 0.168]} rotation={[0, -0.03, 0]}><boxGeometry args={[0.15, 0.001, 0.092]} /></mesh>
      </group>
      <group position={[PAGES.x, PAGES.y, PAGES.z]} rotation={[0, PAGES.ry, 0]}>
        <MovingBlob p={[0.06, -0.0006 + 0.0006, 0.012]} w={0.42} d={0.36} k={0.3} kind="rect" />
        <ContractPages fan={FAN} />
      </group>
    </group>
  );
};

// ── the chairs (instanced): an upholstered saleroom chair, rows either side of the centre aisle ─────────────────────────
const chairGeos = () => {
  const B = (w, h, d, x, y, z, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); g.translate(x, y, z); return g; };
  const wood = mergeGeometries([
    ...[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.19], [0.2, 0.19]].map(([x, z]) => B(0.035, 0.44, 0.035, x, 0.22, z)),
    B(0.035, 0.5, 0.035, -0.2, 0.68, 0.205, -0.08), B(0.035, 0.5, 0.035, 0.2, 0.68, 0.205, -0.08), B(0.44, 0.04, 0.04, 0, 0.93, 0.225),
    B(0.44, 0.05, 0.03, 0, 0.42, -0.2), B(0.44, 0.05, 0.03, 0, 0.42, 0.2),
  ]);
  const cloth = mergeGeometries([B(0.43, 0.07, 0.42, 0, 0.475, 0), B(0.38, 0.34, 0.05, 0, 0.72, 0.21, -0.08)]);
  return { wood, cloth };
};
export const CHAIR_ROWS = { zs: [-1.0, -0.15, 0.7, 1.55, 2.4, 3.25], xs: [-2.6, -2.05, -1.5, -0.95, 0.95, 1.5, 2.05, 2.6] };
const Chairs = () => {
  const o = useMemo(() => {
    const g = detailedChairGeos();
    const mats = { wood: new THREE.MeshStandardMaterial({ color: "#C9A55A", roughness: 0.32, metalness: 0.8 }), cloth: new THREE.MeshPhysicalMaterial({ color: "#2A4A86", roughness: 0.85, sheen: 0.6, sheenColor: new THREE.Color("#7FA7E0") }), trim: new THREE.MeshPhysicalMaterial({ color: "#1C3566", roughness: 0.7, sheen: 0.5, sheenColor: new THREE.Color("#7FA7E0") }) };
    const list = [];
    CHAIR_ROWS.zs.forEach((z, j) => CHAIR_ROWS.xs.forEach((x, i) => list.push([x + (rnd(i * 7 + j) - 0.5) * 0.03, z + (rnd(i + j * 11) - 0.5) * 0.04, (rnd(i * 3 + j * 5) - 0.5) * 0.06])));
    const mk = (geo, mat) => { const im = new THREE.InstancedMesh(geo, mat, list.length); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1);
      list.forEach(([x, z, ry], k) => { Q.setFromEuler(new THREE.Euler(0, ry, 0)); M.compose(new THREE.Vector3(x, 0, z), Q, S); im.setMatrixAt(k, M); }); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); return im; };
    return { wood: mk(g.wood, mats.wood), cloth: mk(g.cloth, mats.cloth), trim: mk(g.trim, mats.trim), list };
  }, []);
  return <><primitive object={o.wood} /><primitive object={o.cloth} /><primitive object={o.trim} /></>;
};

// ── the room ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const Room = () => {
  const m = useMemo(() => {
    const cp = carpetTex(); cp.wrapS = cp.wrapT = THREE.RepeatWrapping; cp.repeat.set(8, 8);
    const wl = wallTex(); wl.wrapS = wl.wrapT = THREE.RepeatWrapping; wl.repeat.set(7, 2.5);
    return {
      carpet: new THREE.MeshStandardMaterial({ map: cp, roughness: 0.95 }), wall: new THREE.MeshStandardMaterial({ map: wl, roughness: 0.85 }),
      ceil: new THREE.MeshStandardMaterial({ color: "#16233C", roughness: 0.9 }), trim: new THREE.MeshStandardMaterial({ color: "#2A3E64", roughness: 0.5 }),
      light: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#E8F0FF", emissiveIntensity: 1.4 }),
      dais: new THREE.MeshStandardMaterial({ color: "#14223E", roughness: 0.7 }),
    };
  }, []);
  const H = 5.2;
  return (
    <group>
      <mesh material={m.carpet} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[12, 16]} /></mesh>
      <mesh material={m.wall} position={[0, H / 2, BACK]}><planeGeometry args={[12, H]} /></mesh>
      <mesh material={m.wall} position={[-5, H / 2, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[16, H]} /></mesh>
      <mesh material={m.wall} position={[5, H / 2, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[16, H]} /></mesh>
      <mesh material={m.ceil} position={[0, H, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[12, 16]} /></mesh>
      {/* the low dais the rostrum stands on, the skirting, the crown moulding, pilasters on the back wall */}
      <mesh material={m.dais} position={[0, 0.09, BACK + 1.4]}><boxGeometry args={[6, 0.18, 2.8]} /></mesh>
      <mesh material={m.trim} position={[0, 0.07, BACK + 0.02]}><boxGeometry args={[12, 0.14, 0.04]} /></mesh>
      <mesh material={m.trim} position={[0, H - 0.12, BACK + 0.04]}><boxGeometry args={[12, 0.24, 0.08]} /></mesh>
      {[-3.1, -1.45, 1.45, 3.1].map((x, i) => <mesh key={i} material={m.trim} position={[x, H / 2, BACK + 0.06]}><boxGeometry args={[0.36, H, 0.12]} /></mesh>)}
      <WallDetail BACK={BACK} H={H} />
      <Paintings BACK={BACK} />
      {/* downlights in the ceiling */}
      {[-3, -1, 1, 3].flatMap((x) => [-4.5, -2.2, 0.2, 2.6].map((z) => [x, z])).map(([x, z], i) => (
        <mesh key={"l" + i} material={m.light} position={[x, H - 0.005, z]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.09, 20]} /></mesh>
      ))}
    </group>
  );
};

const LotSpot = () => {
  const tgt = useMemo(() => new THREE.Object3D(), []);
  return (<><primitive object={tgt} position={[CASE.x, CASE.top, CASE.z]} />
    <spotLight position={[CASE.x + 0.3, 4.9, CASE.z + 0.6]} target={tgt} angle={0.3} penumbra={0.6} intensity={18} distance={9} decay={1.4} color="#E4EEFF" /></>);
};
// ── the whole set ──────────────────────────────────────────────────────────────────────────────────────────────────────
export const SaleroomSet = ({ roll, lit, swing }) => (
  <group>
    <Room />
    <group position={[0, 0.18, 0]}><Rostrum swing={swing} /></group>
    <Board roll={roll} lit={lit} />
    <Vitrine />
    <Chairs />
    {/* light: a cool spot pool on the lot and the rostrum, the rostrum lamp's warm glow, the board's light on the wall */}
    <LotSpot />
    <pointLight position={[ROSTRUM.x + 0.35, ROSTRUM.h + 0.45, ROSTRUM.z + 0.0]} intensity={0.9} distance={2.4} decay={1.5} color="#FFC98A" />
    <Glow position={[ROSTRUM.x + 0.345, ROSTRUM.h + 0.18 + 0.235, ROSTRUM.z - 0.115]} size={0.16} color="#FFB866" opacity={0.6} />
    <LightPool position={[CASE.x, 0.005, CASE.z + 0.1]} r={1.1} color="#BFD6FF" opacity={0.12} />
    <LightWash position={[0, BOARD.y, BACK + 0.02]} w={4.2} h={2.6} color="#7FB4F2" opacity={0.12 + 0.12 * lit} />
    <ShadeLayer build={(s) => {
      s.floor("rect", [CASE.x, 0.004, CASE.z], CASE.w + 0.3, CASE.d + 0.3, 0, 0.55);
      s.floor("rect", [ROSTRUM.x, 0.184, ROSTRUM.z], ROSTRUM.w + 0.35, ROSTRUM.d + 0.35, 0, 0.5);
      s.edge([0, 0.004, BACK + 0.04], [1, 0, 0], [0, 0, 1], 12, 0.6, 0.4);
      CHAIR_ROWS.zs.forEach((z) => CHAIR_ROWS.xs.forEach((x) => s.floor("rect", [x, 0.004, z], 0.55, 0.55, 0, 0.4)));
    }} />
  </group>
);
