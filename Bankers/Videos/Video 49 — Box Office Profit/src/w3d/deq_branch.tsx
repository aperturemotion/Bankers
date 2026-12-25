// @ts-nocheck
// ★ V47 rev 2 builder B — THE LENDER'S BRANCH (local z = +150 inside the cables station, world [800, 0, 150]), rebuilt on Timur's
//   notes (2026-12-21): "detailize the chairs … the floor … realistic building … the wood a lot more texturized … the windows … the blue
//   and yellow glow … delete that … the computer a lot more detailed … keyboard … actual words, actual buttons … the credit score an actual
//   graph … get rid of the loan signs … delete the three white lights on the computer."
//   A real bank branch by day: herringbone oak floor, a wool rug under the desk, walnut raised-panel wainscot with a chair rail, warm
//   plaster above, a tiled ceiling with recessed downlights and a linear pendant over the desk, three tall aluminium windows (mullion,
//   transom, stone sill, raised blinds) onto a real street (paving, kerb, asphalt with markings, trees, lamp posts, a row of brick shops
//   with fascia signs, shop windows and flats above), the teller line along the left wall (walnut counter, granite top, glass screens,
//   TELLER plates, belt stanchions). The loan officer's walnut desk with a real cable grommet: the BLUE cable rises out of it to the
//   32" monitor (the data path surfacing); on the screen the lender's app with the EQUIFAX credit report, a score LINE chart, buttons.
//   No LOANS sign. Nothing on the monitor lights up but the screen.
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, rnd, canvasTex } from "./kit";
import { BODY } from "./fonts3d";
import { pbr, grain, warm } from "./beq_pbr";
// every map the branch uses is requested at module load, so the first rendered frame already holds them (a map that arrives after the
// frame was drawn left those surfaces black-and-mirror-smooth: the "grey chrome room" of the first stills)
if (typeof document !== "undefined" && typeof document.createElementNS === "function") warm(["herringbone_parquet", "Carpet016", "painted_plaster_wall", "walnut_veneer", "OfficeCeiling001", "Metal009", "granite_tile", "Fabric030",
  "concrete_pavement", "asphalt_02", "brown_brick_02", "red_brick_03", "rough_wood", "leafy_grass"]);
import { Spot } from "./deq_parts";
import { Bx, Pl, bm, Desk, DESK_Y, GROM, MON, Monitor32, Keyboard, Mouse, DeskPhone, VisitorChair, TaskChair, DeskProps } from "./beq_parts";
import { lenderScreen, shopSign, flatWindow, shopWindow, tellerPlate } from "./beq_tex";

export const BR_Z = 150;
// ★ DC rev 3: the branch now stands over the server room's plenum (dc_dc BR_O) and the camera rises into it out of a FLOOR BOX in front
//   of the desk with the blue cable: FBL = the box's centre (branch-local x, z), FB_S its opening; the floor has the matching hole
export const FBL = [0.05, 1.95], FB_S = 0.3;
export const MON_P = [-0.05, DESK_Y, -0.19];
export const DESK = { y: DESK_Y, mon: MON_P, grom: [GROM[0], DESK_Y, GROM[1]] };
export const MON_W = MON.w, MON_H = MON.h;

const once = {};
const mats = () => once.m ?? (once.m = {
  floor: pbr("herringbone_parquet", [7, 9], { color: "#C9B49A", rough: 0.8, ns: 1.2, env: 0.5 }),
  rug: pbr("Carpet016", [2.2, 1.7], { color: "#6F7C93", rough: 1, ns: 1.6 }),
  rugBorder: pbr("Carpet016", [2.4, 1.9], { color: "#2D3A55", rough: 1, ns: 1.6 }),
  plaster: pbr("painted_plaster_wall", [3, 1.2], { color: "#E6DFD3", rough: 1, ns: 1.1 }),
  plasterS: pbr("painted_plaster_wall", [4, 1.2], { color: "#E6DFD3", rough: 1, ns: 1.1 }),
  panelBack: pbr("walnut_veneer", [3, 0.5], { color: "#B79579", rough: 0.75, ns: 1.2 }),
  panel: pbr("walnut_veneer", [0.5, 0.6], { rough: 0.68, ns: 1.4, env: 0.5 }),
  rail: pbr("walnut_veneer", [3, 0.2], { color: "#8A6650", rough: 0.6, ns: 1.0 }),
  ceil: pbr("OfficeCeiling001", [3, 3.5], { color: "#EDEDEA", rough: 1, ns: 0.8 }),
  alu: grain("Metal009", [1, 3], "#3B3F45", { rough: 0.45, metal: 0.75 }),
  sill: pbr("granite_tile", [1, 0.2], { color: "#E2DFD8", rough: 0.35, env: 0.8 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#DCE8F2", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.1, depthWrite: false, envMapIntensity: 1.2 }),
  slat: std("#E9E6E0", 0.55, 0.1),
  down: new THREE.MeshStandardMaterial({ color: "#FFF4E2", emissive: "#FFE6C2", emissiveIntensity: 0.9, roughness: 0.5 }),
  chrome: std("#C9CED6", 0.22, 1.0),
  granite: pbr("granite_tile", [3, 0.4], { color: "#9EA3AA", rough: 0.35, env: 0.9 }),
  belt: pbr("Fabric030", [8, 0.2], { color: "#1C3A6B", rough: 1 }),
  // the street
  pave: pbr("concrete_pavement", [6, 2], { color: "#B9B7B2", rough: 1, lite: true }),
  kerb: pbr("granite_tile", [12, 0.2], { color: "#A9ABAD", rough: 0.8, lite: true }),
  road: pbr("asphalt_02", [6, 3], { color: "#7D8088", rough: 1, lite: true }),
  line: std("#E8E4D8", 0.8, 0), yline: std("#E0B53A", 0.8, 0),
  brickA: pbr("brown_brick_02", [7, 5], { color: "#C9A88E", rough: 1, lite: true }),
  brickB: pbr("red_brick_03", [7, 4.5], { color: "#C99C8A", rough: 1, lite: true }),
  brickC: pbr("brown_brick_02", [6, 5], { color: "#9C8E86", rough: 1, lite: true }),
  stone: pbr("concrete_pavement", [2, 0.3], { color: "#D2CCC0", rough: 1, lite: true }),
  trim: std("#E7E2D6", 0.7, 0), frameDk: std("#2A2F36", 0.5, 0.3), awning: pbr("Fabric030", [4, 1], { color: "#2F4A3A", rough: 1, lite: true }),
  bark: pbr("rough_wood", [1, 3], { color: "#6A5A4C", rough: 1, lite: true }),
  leaf: pbr("leafy_grass", [1, 1], { color: "#7FA06A", rough: 0.9, lite: true }),
  pole: std("#2A2F36", 0.45, 0.6),
  lampGl: new THREE.MeshStandardMaterial({ color: "#F6EFE0", emissive: "#FFE7C0", emissiveIntensity: 0.25, roughness: 0.3 }),
});

// ── the room: floor, rug, walls (wainscot + plaster), ceiling, windows, teller line ────────────────────────────────────────────
const RX = 5.5, ZB = -6.4, ZF = 3.5, CH = 3.0, WT = 0.25;            // half width, back wall (inner face), front wall, ceiling, wall thickness
const WINS = [-2.4, 0, 2.4], WW = 1.8, SILL = 0.95, WTOP = 2.75;
// a run of raised-panel walnut wainscot along x (local), facing +z: backing, stiles, panels, chair rail, baseboard
const Wainscot = ({ x0, x1, h = 0.92 }) => {
  const m = mats(); const L = x1 - x0, n = Math.max(1, Math.round(L / 0.62)), pw = L / n;
  return (
    <group position={[(x0 + x1) / 2, 0, 0]}>
      <Pl w={L} h={h} p={[0, h / 2, 0.002]} m={m.panelBack} />
      {Array.from({ length: n }, (_, i) => <Bx key={i} s={[pw - 0.1, h - 0.3, 0.014]} p={[-L / 2 + pw * (i + 0.5), 0.12 + (h - 0.3) / 2 + 0.03, 0.01]} m={m.panel} bev={0.006} />)}
      {Array.from({ length: n + 1 }, (_, i) => <Bx key={"s" + i} s={[0.05, h - 0.12, 0.02]} p={[-L / 2 + pw * i, h / 2 + 0.02, 0.012]} m={m.panelBack} bev={0.003} />)}
      <Bx s={[L, 0.05, 0.035]} p={[0, h, 0.02]} m={m.rail} bev={0.01} />
      <Bx s={[L, 0.12, 0.022]} p={[0, 0.06, 0.012]} m={m.rail} bev={0.004} />
    </group>
  );
};
const Window = ({ x }) => {
  const m = mats(); const H = WTOP - SILL, fz = ZB - WT / 2;
  return (
    <group position={[x, 0, 0]}>
      {/* reveals */}
      <Pl w={WT} h={H} p={[-WW / 2, SILL + H / 2, ZB - WT / 2]} r={[0, Math.PI / 2, 0]} m={m.plaster} ns />
      <Pl w={WT} h={H} p={[WW / 2, SILL + H / 2, ZB - WT / 2]} r={[0, -Math.PI / 2, 0]} m={m.plaster} ns />
      <Pl w={WW} h={WT} p={[0, WTOP, ZB - WT / 2]} r={[Math.PI / 2, 0, 0]} m={m.plaster} ns />
      {/* the stone sill (projects into the room) */}
      <Bx s={[WW + 0.12, 0.04, WT + 0.08]} p={[0, SILL - 0.02, ZB - WT / 2 + 0.04]} m={m.sill} bev={0.006} />
      {/* aluminium frame, centre mullion, transom */}
      <Bx s={[WW, 0.06, 0.07]} p={[0, SILL + 0.03, fz]} m={m.alu} />
      <Bx s={[WW, 0.06, 0.07]} p={[0, WTOP - 0.03, fz]} m={m.alu} />
      <Bx s={[0.06, H, 0.07]} p={[-WW / 2 + 0.03, SILL + H / 2, fz]} m={m.alu} />
      <Bx s={[0.06, H, 0.07]} p={[WW / 2 - 0.03, SILL + H / 2, fz]} m={m.alu} />
      <Bx s={[0.05, H, 0.07]} p={[0, SILL + H / 2, fz]} m={m.alu} />
      <Bx s={[WW, 0.05, 0.07]} p={[0, WTOP - 0.42, fz]} m={m.alu} />
      <mesh position={[0, SILL + H / 2, fz - 0.005]} material={m.glass} userData={{ noShadow: true }} renderOrder={4}><planeGeometry args={[WW - 0.06, H - 0.06]} /></mesh>
      {/* the venetian blind, raised: the head rail, the stacked slats, two cords */}
      <Bx s={[WW - 0.08, 0.04, 0.05]} p={[0, WTOP - 0.05, ZB - 0.06]} m={m.slat} bev={0.006} />
      {Array.from({ length: 12 }, (_, i) => <Bx key={i} s={[WW - 0.1, 0.004, 0.045]} p={[0, WTOP - 0.08 - i * 0.008, ZB - 0.06]} m={m.slat} bev={0.0015} />)}
      {[-0.5, 0.5].map((dx) => <mesh key={dx} position={[dx, WTOP - 0.45, ZB - 0.03]} material={m.slat}><cylinderGeometry args={[0.0018, 0.0018, 0.7, 8]} /></mesh>)}
    </group>
  );
};
// the herringbone floor with the floor box's hole (a shape with a square hole; uv as the full plane's, so the parquet doesn't move)
let _fg = null;
const floorGeo = () => _fg ?? (_fg = (() => {
  const w = 2 * RX, h = ZF - ZB, s = new THREE.Shape();
  s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.closePath();
  const cx = FBL[0], cy = -(FBL[1] - (ZF + ZB) / 2), r = FB_S / 2 + 0.02;   // plane y = −z (turned −90° about x)
  const hole = new THREE.Path(); hole.moveTo(cx - r, cy - r); hole.lineTo(cx - r, cy + r); hole.lineTo(cx + r, cy + r); hole.lineTo(cx + r, cy - r); hole.closePath(); s.holes.push(hole);
  const g = new THREE.ShapeGeometry(s, 1);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 0.5);
  return g;
})());
const Room = () => {
  const m = mats();
  const edges = [-RX, ...WINS.flatMap((x) => [x - WW / 2, x + WW / 2]), RX];
  return (
    <group>
      <mesh geometry={floorGeo()} position={[0, 0, (ZF + ZB) / 2]} rotation={[-Math.PI / 2, 0, 0]} material={m.floor} />
      {/* the rug under the desk and the visitor chairs */}
      <Bx s={[3.0, 0.008, 2.6]} p={[-0.05, 0.004, -0.45]} m={m.rugBorder} bev={0.003} />
      <Bx s={[2.7, 0.009, 2.3]} p={[-0.05, 0.0046, -0.45]} m={m.rug} bev={0.003} />
      <Pl w={2 * RX} h={ZF - ZB} p={[0, CH, (ZF + ZB) / 2]} r={[Math.PI / 2, 0, 0]} m={m.ceil} ns />
      {/* back wall: piers full height (between the window openings), strips below the sills and above the heads */}
      {edges.map((x, i) => i % 2 === 0 && i + 1 < edges.length && (
        <group key={"p" + i}>
          <Pl w={edges[i + 1] - x} h={CH} p={[(x + edges[i + 1]) / 2, CH / 2, ZB]} m={m.plaster} ns />
          <group position={[0, 0, ZB]}><Wainscot x0={x} x1={edges[i + 1]} /></group>
        </group>
      ))}
      {WINS.map((x) => (
        <group key={"w" + x}>
          <Pl w={WW} h={SILL} p={[x, SILL / 2, ZB]} m={m.plaster} ns />
          <group position={[0, 0, ZB]}><Wainscot x0={x - WW / 2} x1={x + WW / 2} h={0.86} /></group>
          <Pl w={WW} h={CH - WTOP} p={[x, (CH + WTOP) / 2, ZB]} m={m.plaster} ns />
          <Window x={x} />
        </group>
      ))}
      <Pl w={2 * RX} h={CH} p={[0, CH / 2, ZB - WT]} r={[0, Math.PI, 0]} m={m.brickA} ns />
      {/* side walls with wainscot, and the front wall */}
      <group position={[-RX, 0, (ZF + ZB) / 2]} rotation={[0, Math.PI / 2, 0]}>
        <Pl w={ZF - ZB} h={CH} p={[0, CH / 2, 0]} m={m.plasterS} ns />
        <Wainscot x0={-(ZF - ZB) / 2} x1={(ZF - ZB) / 2} />
      </group>
      <group position={[RX, 0, (ZF + ZB) / 2]} rotation={[0, -Math.PI / 2, 0]}>
        <Pl w={ZF - ZB} h={CH} p={[0, CH / 2, 0]} m={m.plasterS} ns />
        <Wainscot x0={-(ZF - ZB) / 2} x1={(ZF - ZB) / 2} />
      </group>
      <Pl w={2 * RX} h={CH} p={[0, CH / 2, ZF]} r={[0, Math.PI, 0]} m={m.plaster} ns />
      <Bx s={[2 * RX, 0.08, 0.06]} p={[0, CH - 0.04, ZB + 0.03]} m={m.trim} bev={0.01} />
      {/* recessed downlights (trim ring + diffuser), a grid */}
      {[-3.6, -1.2, 1.2, 3.6].flatMap((x) => [-4.6, -2.2, 0.4, 2.6].map((z) => [x, z])).map(([x, z], i) => (
        <group key={i} position={[x, CH - 0.002, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={m.chrome}><ringGeometry args={[0.075, 0.095, 48]} /></mesh>
          <mesh position={[0, -0.0005, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.down} userData={{ noShadow: true }}><circleGeometry args={[0.075, 48]} /></mesh>
        </group>
      ))}
      {/* the linear pendant over the desk: aluminium body, two suspension wires with ceiling cups, an opal diffuser underneath */}
      <group position={[-0.05, 2.35, -0.05]}>
        <Bx s={[1.2, 0.05, 0.08]} p={[0, 0, 0]} m={m.alu} bev={0.01} />
        <mesh position={[0, -0.026, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.down} userData={{ noShadow: true }}><planeGeometry args={[1.16, 0.06]} /></mesh>
        {[-0.5, 0.5].map((x) => <mesh key={x} position={[x, (CH - 2.35) / 2, 0]} material={m.chrome}><cylinderGeometry args={[0.0012, 0.0012, CH - 2.35, 6]} /></mesh>)}
        {[-0.5, 0.5].map((x) => <mesh key={"c" + x} position={[x, CH - 2.35 - 0.004, 0]} material={m.chrome}><cylinderGeometry args={[0.03, 0.03, 0.008, 32]} /></mesh>)}
      </group>
      <TellerLine />
    </group>
  );
};
// the teller line along the left wall (counter front faces +x)
const TellerLine = () => {
  const m = mats(); const b = bm();
  const plates = useMemo(() => [1, 2, 3].map((n) => new THREE.MeshStandardMaterial({ map: tellerPlate(n), roughness: 0.45 })), []);
  return (
    <group position={[-4.2, 0, -3.4]} rotation={[0, Math.PI / 2, 0]}>
      <Bx s={[4.6, 1.02, 0.7]} p={[0, 0.51, 0]} m={b.walnutV} bev={0.01} />
      {Array.from({ length: 8 }, (_, i) => <Bx key={i} s={[0.5, 0.7, 0.016]} p={[-2.3 + 0.575 * (i + 0.5), 0.5, 0.355]} m={m.panel} bev={0.005} />)}
      <Bx s={[4.7, 0.1, 0.03]} p={[0, 0.05, 0.36]} m={m.rail} bev={0.006} />
      <Bx s={[4.75, 0.04, 0.82]} p={[0, 1.04, 0.02]} m={m.granite} bev={0.006} />
      {[-1.5, 0, 1.5].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 1.42, 0]} material={m.glass} userData={{ noShadow: true }}><boxGeometry args={[1.3, 0.72, 0.012]} /></mesh>
          <Bx s={[1.32, 0.025, 0.03]} p={[0, 1.79, 0]} m={m.alu} />
          {[-0.66, 0.66].map((dx) => <Bx key={dx} s={[0.025, 0.74, 0.03]} p={[dx, 1.42, 0]} m={m.alu} />)}
          <Bx s={[0.5, 0.012, 0.18]} p={[0, 1.065, 0.2]} m={m.alu} bev={0.004} />
          <group position={[0, 2.25, 0]}>
            {[-0.18, 0.18].map((dx) => <mesh key={dx} position={[dx, 0.4, 0]} material={m.chrome}><cylinderGeometry args={[0.0015, 0.0015, 0.75, 6]} /></mesh>)}
            <Bx s={[0.52, 0.17, 0.02]} p={[0, 0, 0]} m={std("#0B1F3A", 0.5, 0.1)} bev={0.006} />
            <mesh position={[0, 0, 0.0105]} material={plates[i]}><planeGeometry args={[0.5, 0.156]} /></mesh>
          </group>
          <Bx s={[0.5, 0.3, 0.04]} p={[0, 1.27, -0.2]} m={b.graphite} bev={0.008} />
        </group>
      ))}
      {[-1.8, -0.6, 0.6, 1.8].map((x, i) => (
        <group key={i} position={[x, 0, 1.3]}>
          <mesh position={[0, 0.012, 0]} material={m.chrome}><cylinderGeometry args={[0.15, 0.16, 0.024, 48]} /></mesh>
          <mesh position={[0, 0.48, 0]} material={m.chrome}><cylinderGeometry args={[0.028, 0.028, 0.92, 48]} /></mesh>
          <mesh position={[0, 0.95, 0]} material={m.chrome}><cylinderGeometry args={[0.035, 0.03, 0.04, 48]} /></mesh>
          {i < 3 && <Bx s={[1.14, 0.05, 0.003]} p={[0.6, 0.89, 0]} m={m.belt} bev={0.001} />}
        </group>
      ))}
    </group>
  );
};

// ── the street outside the windows ──────────────────────────────────────────────────────────────────────────────────────────
// a street tree: a tall clear trunk (the crown sits mostly above the window heads), forked limbs, and a crown of many small leaf
// clusters in three greens (no big blobs)
const Tree = ({ p, s = 1, seed = 1 }) => {
  const m = mats();
  const greens = useMemo(() => ["#6E9A58", "#557F45", "#86AA66"].map((c) => pbr("leafy_grass", [1, 1], { color: c, rough: 0.9, lite: true })), []);
  const clumps = useMemo(() => Array.from({ length: 150 }, (_, i) => {
    const a = rnd(seed + i * 1.7) * Math.PI * 2, u = rnd(seed + i * 2.9), y = 4.3 + 3.0 * rnd(seed + i * 4.3), k = 1 - Math.abs(y - 5.6) / 2.0;
    const r = (0.3 + 1.6 * Math.sqrt(u)) * Math.max(0.25, k);
    return [Math.cos(a) * r, y, Math.sin(a) * r, 0.16 + 0.16 * rnd(seed + i * 6.1), i % 3];
  }), [seed]);
  const limbs = useMemo(() => Array.from({ length: 7 }, (_, i) => [(i / 7) * Math.PI * 2 + seed, 0.45 + 0.25 * rnd(seed + i)]), [seed]);
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 2.2, 0]} material={m.bark}><cylinderGeometry args={[0.085, 0.13, 4.4, 24]} /></mesh>
      {limbs.map(([a, t], i) => (
        <group key={i} position={[0, 3.9 + (i % 3) * 0.3, 0]} rotation={[0, a, 0]}>
          <mesh position={[0.45, 0.6, 0]} rotation={[0, 0, -t]} material={m.bark}><cylinderGeometry args={[0.018, 0.04, 1.5, 10]} /></mesh>
        </group>
      ))}
      {clumps.map(([x, y, z, r, g], i) => <mesh key={i} position={[x, y, z]} rotation={[i, i * 0.7, 0]} material={greens[g]}><icosahedronGeometry args={[r, 1]} /></mesh>)}
      <Bx s={[1.1, 0.02, 1.1]} p={[0, 0.01, 0]} m={m.pole} bev={0.004} />
    </group>
  );
};
const LampPost = ({ p }) => {
  const m = mats();
  return (
    <group position={p}>
      <mesh position={[0, 0.15, 0]} material={m.pole}><cylinderGeometry args={[0.16, 0.2, 0.3, 24]} /></mesh>
      <mesh position={[0, 2.3, 0]} material={m.pole}><cylinderGeometry args={[0.055, 0.08, 4.4, 24]} /></mesh>
      <mesh position={[0, 4.62, 0]} material={m.pole}><coneGeometry args={[0.24, 0.22, 24]} /></mesh>
      <mesh position={[0, 4.35, 0]} material={m.lampGl}><cylinderGeometry args={[0.18, 0.12, 0.36, 24]} /></mesh>
      <mesh position={[0, 4.15, 0]} material={m.pole}><cylinderGeometry args={[0.13, 0.13, 0.05, 24]} /></mesh>
    </group>
  );
};
// one shop building of the row across the street (facade faces +z): brick, a shopfront with fascia sign, awning, flats above
const Shop = ({ x, w, h, brick, i }) => {
  const m = mats();
  const sign = useMemo(() => new THREE.MeshStandardMaterial({ map: shopSign(i), roughness: 0.6 }), [i]);
  const sw = useMemo(() => new THREE.MeshStandardMaterial({ map: shopWindow(i), roughness: 0.3 }), [i]);
  const flats = useMemo(() => [0, 1, 2, 3, 4, 5].map((v) => new THREE.MeshStandardMaterial({ map: flatWindow(v + i * 3), roughness: 0.3 })), [i]);
  const cols = Math.max(2, Math.floor(w / 1.6)), floors = Math.floor((h - 4) / 3);
  return (
    <group position={[x, 0, -21]}>
      <Bx s={[w, h, 0.6]} p={[0, h / 2, -0.3]} m={brick} bev={0.01} />
      <Bx s={[w + 0.2, 0.3, 0.3]} p={[0, h - 0.15, 0.1]} m={m.stone} bev={0.02} />
      <Bx s={[w - 0.4, 3.2, 0.04]} p={[0, 1.6, 0.02]} m={m.frameDk} bev={0.01} />
      <mesh position={[-w * 0.18, 1.5, 0.05]} material={sw}><planeGeometry args={[w * 0.5, 2.2]} /></mesh>
      <Bx s={[1.0, 2.4, 0.03]} p={[w * 0.28, 1.2, 0.05]} m={m.frameDk} bev={0.01} />
      <mesh position={[w * 0.28, 1.35, 0.07]} material={sw}><planeGeometry args={[0.7, 1.4]} /></mesh>
      {[-1, 1].map((s) => <Bx key={s} s={[0.3, 3.4, 0.2]} p={[s * (w / 2 - 0.15), 1.7, 0.05]} m={m.stone} bev={0.01} />)}
      <Bx s={[w - 0.6, 0.62, 0.08]} p={[0, 3.55, 0.06]} m={m.frameDk} bev={0.01} />
      <mesh position={[0, 3.55, 0.105]} material={sign}><planeGeometry args={[Math.min(w - 0.8, 3.3), 0.62]} /></mesh>
      <group position={[0, 3.1, 0.1]} rotation={[0.55, 0, 0]}><Bx s={[w * 0.6, 0.02, 0.9]} p={[-w * 0.15, 0, 0.45]} m={m.awning} bev={0.005} /></group>
      {Array.from({ length: floors }, (_, fl) => Array.from({ length: cols }, (_, c) => {
        const wx = -w / 2 + (w / cols) * (c + 0.5), wy = 4.9 + fl * 3;
        return (
          <group key={fl + "_" + c} position={[wx, wy, 0]}>
            <mesh position={[0, 0, 0.005]} material={flats[(fl * cols + c) % 6]}><planeGeometry args={[0.9, 1.45]} /></mesh>
            <Bx s={[1.0, 0.06, 0.06]} p={[0, 0.75, 0.03]} m={m.trim} /><Bx s={[1.0, 0.06, 0.06]} p={[0, -0.75, 0.03]} m={m.trim} />
            <Bx s={[0.06, 1.5, 0.06]} p={[-0.5, 0, 0.03]} m={m.trim} /><Bx s={[0.06, 1.5, 0.06]} p={[0.5, 0, 0.03]} m={m.trim} />
            <Bx s={[0.04, 1.45, 0.04]} p={[0, 0, 0.03]} m={m.trim} /><Bx s={[0.9, 0.04, 0.04]} p={[0, 0.2, 0.03]} m={m.trim} />
            <Bx s={[1.2, 0.08, 0.16]} p={[0, -0.82, 0.08]} m={m.stone} bev={0.01} />
            <Bx s={[1.2, 0.22, 0.08]} p={[0, 0.88, 0.04]} m={m.stone} bev={0.01} />
          </group>
        );
      }))}
    </group>
  );
};
const Street = () => {
  const m = mats();
  return (
    <group>
      <Pl w={40} h={3.4} p={[0, 0.0, ZB - WT - 1.7]} r={[-Math.PI / 2, 0, 0]} m={m.pave} />
      <Bx s={[40, 0.15, 0.25]} p={[0, -0.005, -10.0]} m={m.kerb} bev={0.02} />
      <Pl w={40} h={8} p={[0, -0.12, -14.1]} r={[-Math.PI / 2, 0, 0]} m={m.road} />
      {Array.from({ length: 10 }, (_, i) => <Bx key={i} s={[2.2, 0.004, 0.12]} p={[-18 + i * 4, -0.118, -14.1]} m={m.yline} bev={0.001} />)}
      <Bx s={[40, 0.004, 0.1]} p={[0, -0.118, -10.5]} m={m.line} bev={0.001} />
      <Bx s={[40, 0.004, 0.1]} p={[0, -0.118, -17.7]} m={m.line} bev={0.001} />
      <Bx s={[40, 0.15, 0.25]} p={[0, -0.005, -18.2]} m={m.kerb} bev={0.02} />
      <Pl w={40} h={3} p={[0, 0.0, -19.7]} r={[-Math.PI / 2, 0, 0]} m={m.pave} />
      <Shop x={-7.2} w={5.6} h={10} brick={m.brickB} i={0} />
      <Shop x={-1.2} w={6.2} h={13} brick={m.brickA} i={1} />
      <Shop x={5.0} w={6.0} h={10} brick={m.brickC} i={2} />
      <Shop x={11} w={5.8} h={12} brick={m.brickB} i={3} />
      <Tree p={[-1.2, 0, -8.6]} seed={3} />
      <Tree p={[3.6, 0, -8.8]} s={0.9} seed={11} />
      <Tree p={[-6.4, 0, -8.6]} s={1.05} seed={7} />
      <LampPost p={[1.2, 0, -9.6]} />
      <LampPost p={[-4.8, 0, -18.9]} />
      <LampPost p={[6.2, 0, -18.9]} />
    </group>
  );
};

// ── THE SET ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the blue patch cable: up out of the grommet, along the desk behind the monitor, into the monitor's input at its back
const cableCurve = () => new THREE.CatmullRomCurve3([
  new THREE.Vector3(GROM[0], DESK_Y - 0.12, GROM[1]), new THREE.Vector3(GROM[0], DESK_Y - 0.02, GROM[1]), new THREE.Vector3(GROM[0] + 0.002, DESK_Y + 0.03, GROM[1] - 0.008),
  new THREE.Vector3(GROM[0] + 0.012, DESK_Y + 0.042, GROM[1] - 0.05), new THREE.Vector3(GROM[0] + 0.03, DESK_Y + 0.008, GROM[1] - 0.13), new THREE.Vector3(0.25, DESK_Y + 0.006, -0.285),
  new THREE.Vector3(0.1, DESK_Y + 0.006, -0.295), new THREE.Vector3(0.0, DESK_Y + 0.04, -0.27), new THREE.Vector3(-0.015, DESK_Y + 0.13, -0.258), new THREE.Vector3(-0.025, DESK_Y + 0.2, -0.246),
]);
const powerCurve = () => new THREE.CatmullRomCurve3([
  new THREE.Vector3(GROM[0] + 0.02, DESK_Y - 0.12, GROM[1] - 0.01), new THREE.Vector3(GROM[0] + 0.022, DESK_Y + 0.0, GROM[1] - 0.016), new THREE.Vector3(GROM[0] + 0.03, DESK_Y + 0.014, GROM[1] - 0.05),
  new THREE.Vector3(GROM[0] + 0.06, DESK_Y + 0.005, GROM[1] - 0.16), new THREE.Vector3(0.2, DESK_Y + 0.005, -0.32), new THREE.Vector3(-0.08, DESK_Y + 0.005, -0.31), new THREE.Vector3(-0.1, DESK_Y + 0.12, -0.26),
]);
const pulseSleeve = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { ph: { value: 0 }, col: { value: new THREE.Color("#9FD2FF") } },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
  fragmentShader: "uniform float ph; uniform vec3 col; varying vec2 vUv; void main(){ float s=0.0; for(int i=0;i<3;i++){ float c=fract(ph+float(i)*0.3333); float d=(vUv.x-c)*36.0; s+=exp(-d*d); } gl_FragColor=vec4(col*s*1.1, s*0.6); }",
});
// ★ DC rev 3: THE FLOOR BOX in front of the desk: a brushed-steel flange flush with the parquet, its lid (parquet inlay) hinged open
//   on the near edge, the steel box below with a faceplate (two power sockets, two data jacks, real labels); the BLUE cable comes up
//   out of it with the camera, out over the far edge into a black rubber cable protector across the floor and the rug to the desk,
//   then up a cable spine (black vertebrae) under the grommet. The plenum below is the server room's (dc_dc).
const BLUE_L = [0.08, 1.83];   // where the blue cable stands up in the box (branch-local x, z) = dc_dc BLUE_X/BLUE_Z − BR_O
const floorCableCurve = () => new THREE.CatmullRomCurve3([
  new THREE.Vector3(BLUE_L[0], -0.06, BLUE_L[1]), new THREE.Vector3(BLUE_L[0], -0.01, BLUE_L[1] - 0.002), new THREE.Vector3(BLUE_L[0] + 0.002, 0.012, BLUE_L[1] - 0.02),
  new THREE.Vector3(BLUE_L[0] + 0.006, 0.01, FBL[1] - FB_S / 2 - 0.03), new THREE.Vector3(BLUE_L[0] + 0.02, 0.006, FBL[1] - FB_S / 2 - 0.09), new THREE.Vector3(0.115, 0.007, 1.57),
], false, "catmullrom", 0.4);
const PROT = { a: [0.115, 1.57], b: [0.27, 0.06] };   // the cable protector's two ends (on the floor, over the rug, into the knee space)
const sockTex = () => canvasTex("dc_floorbox_plate", 512, 256, (c, w, h) => {
  c.fillStyle = "#D9DCDF"; c.fillRect(0, 0, w, h);
  const sock = (x) => { c.fillStyle = "#F4F4F1"; c.fillRect(x - 58, 40, 116, 130); c.fillStyle = "#1B1D21"; c.fillRect(x - 30, 80, 12, 34); c.fillRect(x + 18, 80, 12, 34); c.beginPath(); c.arc(x, 140, 10, 0, Math.PI * 2); c.fill(); };
  sock(84); sock(220);
  [330, 430].forEach((x) => { c.fillStyle = "#F4F4F1"; c.fillRect(x - 40, 60, 80, 90); c.fillStyle = "#24272C"; c.fillRect(x - 22, 88, 44, 34); c.fillStyle = "#3C7DD9"; c.fillRect(x - 22, 122, 44, 6); });
  c.fillStyle = "#1B1D21"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 26px ${BODY}`;
  c.fillText("POWER", 152, 210); c.fillText("DATA D-07", 380, 210);
});
const FloorBox = ({ blueMat, pm }) => {
  const b = bm(); const m = mats();
  const h = FB_S / 2;
  const steel = useMemo(() => std("#B9BEC4", 0.32, 0.9), []);
  const dark = useMemo(() => std("#5E646B", 0.5, 0.8), []);
  const plate = useMemo(() => new THREE.MeshStandardMaterial({ map: sockTex(), roughness: 0.5 }), []);
  const g = useMemo(() => {
    const c = floorCableCurve();
    const pa = new THREE.Vector3(PROT.a[0], 0, PROT.a[1]), pb = new THREE.Vector3(PROT.b[0], 0, PROT.b[1]);
    const len = pa.distanceTo(pb), ang = Math.atan2(pb.x - pa.x, pb.z - pa.z);
    const spine = []; for (let y = 0.02; y < 0.62; y += 0.032) spine.push(y);
    const cs = new THREE.CatmullRomCurve3([new THREE.Vector3(PROT.b[0], 0.006, PROT.b[1]), new THREE.Vector3(0.285, 0.03, 0.0), new THREE.Vector3(0.295, 0.2, -0.025), new THREE.Vector3(0.3, 0.63, -0.03)]);
    return { cab: new THREE.TubeGeometry(c, 80, 0.0035, 12, false), sl: new THREE.TubeGeometry(c, 80, 0.0044, 12, false), up: new THREE.TubeGeometry(cs, 60, 0.0035, 12, false),
      mid: [(pa.x + pb.x) / 2, (pa.z + pb.z) / 2], len, ang, spine };
  }, []);
  return (
    <group>
      <group position={[FBL[0], 0, FBL[1]]}>
        {/* the flange: four brushed-steel bars round the opening, flush on the parquet */}
        {[-1, 1].map((s) => <Bx key={s} s={[FB_S + 0.06, 0.005, 0.03]} p={[0, 0.0025, s * (h + 0.015)]} m={steel} bev={0.0015} />)}
        {[-1, 1].map((s) => <Bx key={"x" + s} s={[0.03, 0.005, FB_S]} p={[s * (h + 0.015), 0.0025, 0]} m={steel} bev={0.0015} />)}
        {/* the box: four steel walls down to the tile, a faceplate with the sockets on the left wall */}
        {[-1, 1].map((s) => <Bx key={"w" + s} s={[FB_S, 0.1, 0.004]} p={[0, -0.05, s * (h - 0.002)]} m={dark} bev={0.001} />)}
        {[-1, 1].map((s) => <Bx key={"v" + s} s={[0.004, 0.1, FB_S]} p={[s * (h - 0.002), -0.05, 0]} m={dark} bev={0.001} />)}
        <mesh position={[-h + 0.006, -0.035, 0]} rotation={[0, Math.PI / 2, 0]} material={plate}><planeGeometry args={[0.22, 0.06]} /></mesh>
        {/* the lid: hinged on the near edge, open past upright; a parquet inlay in a steel tray, two lift slots */}
        <group position={[0, 0.005, h + 0.03]} rotation={[1.95, 0, 0]}>
          <Bx s={[FB_S + 0.05, 0.012, FB_S + 0.03]} p={[0, -0.006, -(FB_S + 0.03) / 2]} m={steel} bev={0.002} />
          <mesh position={[0, 0.0005, -(FB_S + 0.03) / 2]} rotation={[-Math.PI / 2, 0, 0]} material={m.floor}><planeGeometry args={[FB_S + 0.01, FB_S - 0.01]} /></mesh>
          {[-0.08, 0.08].map((x) => <Bx key={x} s={[0.05, 0.002, 0.012]} p={[x, 0.001, -0.03]} m={b.blackPl} bev={0.0008} />)}
          <mesh position={[0, -0.004, 0]} rotation={[0, 0, Math.PI / 2]} material={steel}><cylinderGeometry args={[0.005, 0.005, FB_S, 16]} /></mesh>
        </group>
      </group>
      {/* the blue cable: up out of the box, over its far edge, into the protector; then up the spine to the grommet */}
      <mesh geometry={g.cab} material={blueMat} />
      <mesh geometry={g.sl} material={pm} userData={{ noShadow: true }} renderOrder={3} />
      <mesh geometry={g.up} material={blueMat} />
      {/* the black rubber cable protector across the floor and the rug's edge */}
      <group position={[g.mid[0], 0, g.mid[1]]} rotation={[0, g.ang, 0]}>
        <Bx s={[0.075, 0.016, g.len]} p={[0, 0.008, 0]} m={b.blackPl} bev={0.006} />
        <Bx s={[0.03, 0.003, g.len - 0.02]} p={[0, 0.0165, 0]} m={useMemo(() => std("#E0B53A", 0.6, 0), [])} bev={0.001} />
      </group>
      {/* the cable spine under the grommet (black vertebrae) */}
      {g.spine.map((y, i) => <Bx key={i} s={[0.045, 0.022, 0.03]} p={[0.293, y + 0.011, -0.026]} m={b.blackPl} bev={0.004} />)}
    </group>
  );
};
// red (0..1): the wrong score arriving, quantised to 12 steps
export const BranchSet = ({ f, red, pulseCol = "#9FD2FF" }) => {
  const b = bm();
  const q = Math.max(0, Math.min(12, Math.round((red ?? 0) * 12))) / 12;
  const scr = useMemo(() => new Map(), []);
  if (!scr.has(q)) scr.set(q, new THREE.MeshBasicMaterial({ map: lenderScreen(q), toneMapped: false, color: "#E6E6E6" }));
  const cab = useMemo(() => {
    const c = cableCurve();
    return { g: new THREE.TubeGeometry(c, 160, 0.0035, 16, false), s: new THREE.TubeGeometry(c, 160, 0.0044, 16, false), pw: new THREE.TubeGeometry(powerCurve(), 120, 0.003, 12, false), pm: pulseSleeve(),
      blue: std("#1E62D6", 0.42, 0.0, { envMapIntensity: 0.25 }) };
  }, []);
  cab.pm.uniforms.ph.value = (f * 0.03) % 1; cab.pm.uniforms.col.value.set(pulseCol);
  return (
    <group>
      <Room />
      <Street />
      <Desk />
      <mesh geometry={cab.g} material={cab.blue} />
      <mesh geometry={cab.s} material={cab.pm} userData={{ noShadow: true }} renderOrder={3} />
      <mesh geometry={cab.pw} material={b.plastic} />
      <Monitor32 p={MON_P} screen={scr.get(q)} />
      <FloorBox blueMat={cab.blue} pm={cab.pm} />
      <Keyboard p={[-0.07, DESK_Y, 0.13]} />
      <Mouse p={[0.27, DESK_Y, 0.16]} />
      <DeskPhone p={[-0.6, DESK_Y, 0.02]} ry={0.45} />
      <DeskProps />
      <TaskChair p={[-0.72, 0, 0.82]} ry={Math.PI + 0.75} />
      <VisitorChair p={[-0.42, 0, -1.05]} ry={0.12} />
      <VisitorChair p={[0.42, 0, -1.08]} ry={-0.1} />
    </group>
  );
};
export const BranchLights = ({ k = 1 }) => (
  <group>
    {/* the pendant over the desk (the key on the desk), the downlight grid, daylight through the windows, the street in sun */}
    <Spot p={[-0.05, 2.32, -0.05]} t={[-0.05, 0.75, 0.0]} color="#FFE3C4" intensity={9 * k} angle={0.95} penumbra={0.9} shadow />
    <pointLight position={[1.2, 2.7, 0.4]} color="#FFE6C8" intensity={2.4 * k} distance={7} decay={2} />
    <pointLight position={[-1.2, 2.7, -2.2]} color="#FFE6C8" intensity={2.4 * k} distance={7} decay={2} />
    <pointLight position={[-3.6, 2.7, -3.0]} color="#FFE6C8" intensity={2.6 * k} distance={7} decay={2} />
    <pointLight position={[1.2, 2.7, -4.6]} color="#FFE6C8" intensity={2.0 * k} distance={7} decay={2} />
    <Spot p={[0, 2.2, -6.0]} t={[0, 0.6, 0.5]} color="#E4ECF6" intensity={6 * k} angle={1.1} penumbra={1} />
    <Spot p={[0, 14, -9]} t={[0, 4, -21]} color="#FFF1DC" intensity={900 * k} angle={0.9} penumbra={0.6} />
  </group>
);
