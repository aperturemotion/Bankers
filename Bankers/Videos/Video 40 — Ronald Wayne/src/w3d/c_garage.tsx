// @ts-nocheck
// ★ V40 builder C — THE GARAGE (stations `start` and `debt`, one set at [800, 0, 0]): a suburban two-car garage attached to a low
//   1970s ranch house, at night, the sectional door rolled up and its cool light spilling down the drive. Metres; ground y 0; the door
//   faces +z (the street); inside, the workbench runs along the back wall (inner face z = BACK).
//   · START: the workbench — an oscilloscope with a steady trace, a soldering iron in its coil stand, a parts-drawer cabinet with typed
//     labels, a clamp lamp (the one warm light), a BARE printed-circuit board; a pegboard of tools; the wall calendar APRIL 1976 (the 1st,
//     a Thursday, ringed in ballpoint); a corkboard with a handwritten parts card.
//   · DEBT: the same bench crowded with parts cartons; on the corkboard the $15,000 parts invoice (the `order` slip) pinned beside the
//     contract's signature page (p_props contractTex(2)); an open, empty cash box at the bench's front edge.
//   Light: the station key (cool, steep, from the front-left) is the garage's "overhead" light — the roof and ceiling neither cast nor
//   receive (userData.noShadow), so every prop on the bench casts a real shadow; a cool fluorescent fixture glows on the ceiling; the
//   clamp lamp adds a small warm pool on the board.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { Sky, Glow, rnd, canvasTex } from "./kit";
import { Mesher, townMats, winRect } from "./town_parts";
import { tileTex, woodTex, noiseTex, brushedTex, usePropFonts } from "./c_tex";
import { calendarTex, CAL, pcbTex, PCB, scopePanelTex, scopeScreenTex, drawerTex, pegTex, corkTex, cardTex, CARD, slipTex, SLIP, cartonTex, cartonRect } from "./c_print";
import { contractTex, LETTER } from "./p_props";
import { ShadeLayer } from "./c_shade";
import { Apple1Bench, A1 } from "./c_apple1";
import { LosAltosStreet, RidgeLayer } from "./c_street";

// ── the plan ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const FLOOR = 0.02, GX = 2.94, BACK = -3.4, FRONT = 3.0, CEIL = 2.6, DOOR = { x: 2.4, h: 2.15 };
export const BENCH = { x0: -2.2, x1: 1.2, z0: BACK, z1: BACK + 0.72, top: 0.9 };
export const PEG = { x0: -2.2, x1: -0.35, y0: 1.05, y1: 2.05 };
export const CALP = { x: 0.04, y: 1.5, z: BACK + 0.008 };                 // the calendar's centre (it hangs on a nail)
export const CORK = { x0: 0.45, x1: 1.25, y0: 1.08, y1: 1.86, z: BACK + 0.026 };   // the cork's FRONT face
export const PCB_AT = [0.12, BENCH.top + 0.008, -3.02];                    // the board's centre (it rests on four 6-mm feet)
export const WOOD_AT = [-0.3, BENCH.top, -2.83];                            // clear bench wood (start's exit push lands here)
// debt: the pinned papers (centres on the cork's face; the slip is the order station's slip, upright)
export const PAGE_AT = [0.70, 1.44, CORK.z + 0.002], SLIP_AT = [0.925, 1.6, CORK.z + 0.0035], SLIP_RZ = -0.035;
export const CASH_AT = [0.82, BENCH.top, -2.83];
export const KEY = [-3.2, 12, 5.5];   // the station key's offset from its target (steep, from the front-left: through the "roof")

// ── materials (vertex-coloured, so one material serves many tints) ────────────────────────────────────────────────────────────
let MATS = null;
const gMats = () => {
  if (MATS) return MATS;
  const S = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const floorDraw = (c, w, h) => {   // a sealed garage slab: trowel swirls, a few oil stains, a saw-cut joint
    c.fillStyle = "#9AA2AD"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) { const g = rnd(i) * 40 - 20; c.fillStyle = `rgba(${g > 0 ? "255,255,255" : "0,0,0"},${Math.abs(g) / 260})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); }
    for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(255,255,255,${0.03 + rnd(k) * 0.04})`; c.lineWidth = 6; c.beginPath(); c.arc(rnd(k + 3) * w, rnd(k + 4) * h, 40 + rnd(k + 5) * 90, rnd(k) * 6, rnd(k) * 6 + 1.6); c.stroke(); }
    for (let k = 0; k < 4; k++) { const x = rnd(k * 9) * w, y = rnd(k * 7) * h, r = 40 + rnd(k) * 70; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(20,22,30,0.35)"); g.addColorStop(1, "rgba(20,22,30,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
    c.fillStyle = "rgba(30,36,46,0.5)"; c.fillRect(0, h / 2, w, 3);
  };
  const driveDraw = (c, w, h) => {   // the drive: broom finish, tooled joints every 1.5 m (2 m tile → joints at 0 and 1.0 of 2)
    c.fillStyle = "#8C949F"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) { const g = rnd(i + 7) * 40 - 20; c.fillStyle = `rgba(${g > 0 ? "255,255,255" : "0,0,0"},${Math.abs(g) / 230})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); }
    for (let y = 0; y < h; y += 3) { c.fillStyle = "rgba(0,0,0,0.03)"; c.fillRect(0, y, w, 1); }
    c.fillStyle = "rgba(20,26,36,0.55)"; c.fillRect(0, 0, w, 4); c.fillRect(0, h / 2, w, 4); c.fillRect(w / 2, 0, 4, h);
  };
  const lawnDraw = (c, w, h) => { c.fillStyle = "#1E3A36"; c.fillRect(0, 0, w, h); for (let i = 0; i < 40000; i++) { const v = rnd(i); c.fillStyle = v < 0.5 ? `rgba(10,24,24,${0.2 + rnd(i + 1) * 0.3})` : `rgba(80,120,110,${0.1 + rnd(i + 1) * 0.2})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.5, 3 + rnd(i + 4) * 4); } };
  const asphDraw = (c, w, h) => { c.fillStyle = "#262E3A"; c.fillRect(0, 0, w, h); for (let i = 0; i < 30000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "180,190,205" : "0,0,0"},${0.04 + rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); } };
  const T = townMats();
  MATS = {
    siding: T.siding, shingle: T.shingle, trim: T.trim, win: T.win, metal: T.metal, bulb: T.bulb, plant: T.plant,
    floor: S({ map: tileTex("c40_floor", 1024, 1024, floorDraw, true, [0.25, 0.25]), roughness: 0.62, metalness: 0.02 }),
    drive: S({ map: tileTex("c40_drive", 1024, 1024, driveDraw, true, [0.5, 0.5]), roughness: 0.85 }),
    lawn: S({ map: tileTex("c40_lawn", 512, 512, lawnDraw, true, [0.5, 0.5]), roughness: 0.95 }),
    asph: S({ map: tileTex("c40_asph", 512, 512, asphDraw, true, [0.25, 0.25]), roughness: 0.9 }),
    dry: S({ map: noiseTex("c40_dry", "#97A6BA", 10, [0.5, 0.5]), roughness: 0.9 }),
    wood: S({ map: woodTex("c40_bench", "#8E6C4C", "#3E2410", [1.2, 4], 3), roughness: 0.6 }),
    lumber: S({ map: woodTex("c40_lumber", "#C9A576", "#6E4A26", [1.5, 4], 7), roughness: 0.75 }),
    paint: S({ roughness: 0.55, metalness: 0.15 }),
    steel: S({ map: brushedTex("c40_steel", "#9AA4B0", [2, 2]), roughness: 0.42, metalness: 0.55 }),
    plastic: S({ roughness: 0.45, metalness: 0.0 }),
    rubber: S({ roughness: 0.9, metalness: 0.0 }),
    peg: S({ map: tileTex("c40_pegt", 1024, 512, (c, w, h) => { const t = pegTex(); c.drawImage(t.image, 0, 0); }, true, [1.1, 1.1]), roughness: 0.85 }),
    cork: new THREE.MeshStandardMaterial({ map: tileTex("c40_corkt", 512, 512, (c) => { c.drawImage(corkTex().image, 0, 0); }, true, [2, 2]), roughness: 0.95 }),
  };
  MATS.roofNS = T.shingle;   // the same shingles (the roof meshes are flagged noShadow below)
  return MATS;
};

// ── the shell: slab, walls, the door's frame and its retracted panels; the house beside it; drive, lawn, street ─────────────────
const buildShell = (m) => {
  const wallC = "#7488A4", trimC = "#C9D2DE";
  // the garage slab (its top 2 cm above the drive), the drive, the lawn plates, the street and the curb
  m.box("floor", [0, -0.04, (BACK + FRONT) / 2], [2 * GX + 0.12, 0.12, FRONT - BACK + 0.08], "#FFFFFF", { metric: true });
  m.box("drive", [0, -0.05, 7.0], [5.4, 0.12, 7.9], "#FFFFFF", { metric: true });                 // top y 0.01, z 3.05 → 10.95
  m.box("drive", [-9.0, -0.05, 2.6], [1.1, 0.12, 2.4], "#F0F0F0", { metric: true });              // the front walk to the house door
  m.box("lawn", [-11.65, -0.06, 3.75], [17.9, 0.1, 14.5], "#FFFFFF", { metric: true });             // the front lawns (top y −0.01)
  m.box("lawn", [12.0, -0.06, 3.75], [18.6, 0.1, 14.5], "#FFFFFF", { metric: true });
  m.box("lawn", [0, -0.07, -14], [60, 0.1, 21], "#FFFFFF", { metric: true });                      // behind the houses
  m.box("drive", [0, -0.03, 11.25], [60, 0.14, 0.5], "#D8D8D8", { metric: true });                // the sidewalk/curb strip
  m.box("asph", [0, -0.08, 16.5], [80, 0.1, 10], "#FFFFFF", { metric: true });                    // the street
  // the garage walls (siding outside; the inside faces are drywall boxes 6 mm proud of the studs' line)
  m.box("siding", [-GX - 0.06, CEIL / 2, (BACK + FRONT) / 2], [0.12, CEIL, FRONT - BACK + 0.12], wallC, { metric: true });
  m.box("siding", [GX + 0.06, CEIL / 2, (BACK + FRONT) / 2], [0.12, CEIL, FRONT - BACK + 0.12], wallC, { metric: true });
  m.box("siding", [0, CEIL / 2, BACK - 0.06], [2 * GX + 0.24, CEIL, 0.12], wallC, { metric: true });
  m.box("dry", [-GX + 0.004, CEIL / 2, (BACK + FRONT) / 2], [0.008, CEIL - 0.01, FRONT - BACK - 0.14], "#FFFFFF", { metric: true });
  m.box("dry", [GX - 0.004, CEIL / 2, (BACK + FRONT) / 2], [0.008, CEIL - 0.01, FRONT - BACK - 0.14], "#FFFFFF", { metric: true });
  m.box("dry", [0, CEIL / 2, BACK + 0.004], [2 * GX - 0.02, CEIL - 0.01, 0.008], "#FFFFFF", { metric: true });
  // the front: two piers and the header round the door opening; the gable over it (siding), the trim
  m.box("siding", [-(GX + DOOR.x) / 2, CEIL / 2, FRONT], [GX - DOOR.x + 0.12, CEIL, 0.12], wallC, { metric: true });
  m.box("siding", [(GX + DOOR.x) / 2, CEIL / 2, FRONT], [GX - DOOR.x + 0.12, CEIL, 0.12], wallC, { metric: true });
  m.box("siding", [0, (DOOR.h + CEIL) / 2, FRONT], [2 * DOOR.x + 0.02, CEIL - DOOR.h, 0.12], wallC, { metric: true });
  m.tri("siding", [-GX - 0.12, CEIL, FRONT + 0.061], [GX + 0.12, CEIL, FRONT + 0.061], [0, 3.82, FRONT + 0.061], wallC);
  for (const s of [-1, 1]) m.box("trim", [s * (DOOR.x + 0.05), DOOR.h / 2, FRONT + 0.075], [0.1, DOOR.h + 0.1, 0.03], trimC);
  m.box("trim", [0, DOOR.h + 0.05, FRONT + 0.075], [2 * DOOR.x + 0.2, 0.1, 0.03], trimC);
  m.box("trim", [0, CEIL + 0.02, FRONT + 0.09], [2 * GX + 0.4, 0.08, 0.06], trimC);   // the fascia under the gable
  // the sectional door, rolled up under the ceiling on its tracks (4 panels lying flat), the opener rail
  for (let k = 0; k < 4; k++) m.box("paint", [0, DOOR.h + 0.11 - k * 0.006, FRONT - 0.32 - k * 0.56], [2 * DOOR.x - 0.04, 0.035, 0.54], "#7E8EA4");
  for (const s of [-1, 1]) { m.box("steel", [s * (DOOR.x - 0.01), DOOR.h + 0.15, FRONT - 1.2], [0.04, 0.05, 2.4], "#FFFFFF"); m.box("steel", [s * (DOOR.x - 0.01), DOOR.h / 2 + 0.1, FRONT - 0.08], [0.04, DOOR.h, 0.05], "#FFFFFF"); }
  // the house beside it (to the left): low walls, its front a metre behind the garage's, two lit windows, the door, a porch light
  const HX0 = -14.5, HX1 = -GX - 0.12, HZ = 1.6, HB = -6.5, HH = 2.6;
  m.box("siding", [(HX0 + HX1) / 2, HH / 2, HZ], [HX1 - HX0, HH, 0.14], "#6E829E", { metric: true });
  m.box("siding", [HX0, HH / 2, (HZ + HB) / 2], [0.14, HH, HZ - HB], "#6E829E", { metric: true });
  for (const [x, cell] of [[-5.6, [0, 1]], [-4.9, [0, 1]], [-12.2, [2, 0]], [-11.5, [2, 0]]]) {
    m.quad("win", [x, 1.45, HZ + 0.075], 0.66, 1.15, "#FFFFFF", winRect(cell[0], cell[1]));
  }
  for (const x0 of [-5.25, -11.85]) {
    m.box("trim", [x0, 2.07, HZ + 0.09], [1.56, 0.08, 0.05], trimC); m.box("trim", [x0, 0.83, HZ + 0.12], [1.62, 0.06, 0.12], trimC);
    for (const s of [-1, 0, 1]) m.box("trim", [x0 + s * 0.72, 1.45, HZ + 0.09], [0.07, 1.2, 0.05], trimC);
    for (const s of [-1, 1]) m.box("paint", [x0 + s * 0.98, 1.45, HZ + 0.1], [0.32, 1.3, 0.03], "#233A5C");   // shutters
  }
  m.quad("win", [-9.0, 1.05, HZ + 0.075], 0.95, 2.05, "#FFFFFF", winRect(2, 3));   // the front door
  m.box("trim", [-9.0, 2.12, HZ + 0.09], [1.1, 0.08, 0.05], trimC);
  m.box("metal", [-8.32, 1.9, HZ + 0.12], [0.1, 0.16, 0.1], "#1B2433"); m.sph("bulb", [-8.32, 1.86, HZ + 0.19], 0.045, "#FFE6BE", { seg: 8 }); m.glow([-8.32, 1.86, HZ + 0.22], "#FFD49A", 0.7);
  // shrubs along the house front, a small tree on the lawn
  for (let k = 0; k < 9; k++) { const x = -13.8 + k * 1.15 + rnd(k) * 0.3; if (Math.abs(x + 9.0) < 0.8) continue; m.ico("plant", [x, 0.32, HZ + 0.55], [0.5 + rnd(k + 1) * 0.2, 0.42 + rnd(k + 2) * 0.15, 0.45], ["#1E3C3C", "#24443F", "#1A3438"][k % 3]); }
  for (let k = 0; k < 3; k++) m.ico("plant", [4.2 + k * 0.9, 0.35, FRONT - 0.2 + k * 0.1], [0.45, 0.4, 0.42], ["#1E3C3C", "#24443F", "#1A3438"][k % 3]);
  m.cyl("lumber", [-6.8, 1.0, 7.4], 0.09, 2.0, "#5A4636", { seg: 8 });
  for (let k = 0; k < 6; k++) m.ico("plant", [-6.8 + (rnd(k) - 0.5) * 1.6, 2.3 + rnd(k + 3) * 1.1, 7.4 + (rnd(k + 6) - 0.5) * 1.6], [1.0 + rnd(k + 9) * 0.5, 0.8 + rnd(k + 2) * 0.4, 1.0], ["#173230", "#1D3A38", "#14302E"][k % 3]);
  // a utility pole and a mailbox at the kerb
  m.cyl("lumber", [6.5, 4.5, 12.1], 0.13, 9, "#4A3C30", { seg: 8 }); m.box("lumber", [6.5, 8.4, 12.1], [2.2, 0.12, 0.12], "#4A3C30");
  m.cyl("lumber", [3.4, 0.5, 11.0], 0.045, 1.0, "#3A3028", { seg: 6 }); m.box("paint", [3.4, 1.08, 11.0], [0.2, 0.2, 0.46], "#2E4E78");
};
// the roof planes, the house roof and the garage ceiling: built apart so they can be flagged noShadow (the key reaches the bench)
const buildRoof = (m) => {
  const ang = Math.atan2(3.84 - CEIL, GX + 0.4), L = Math.hypot(GX + 0.4, 3.84 - CEIL);
  for (const s of [-1, 1]) m.box("shingle", [s * (GX + 0.4) / 2, (CEIL + 3.84) / 2 + 0.05, (BACK + FRONT) / 2 + 0.1], [L + 0.02, 0.09, FRONT - BACK + 0.9], "#FFFFFF", { metric: true, r: [0, 0, -s * ang] });
  m.box("trim", [0, 3.9, (BACK + FRONT) / 2 + 0.1], [0.14, 0.06, FRONT - BACK + 0.92], "#C9D0D8");
  // the house's low gable roof, its ridge parallel to the street
  const HX0 = -14.7, HX1 = -GX - 0.45, HZ = 1.6, HB = -6.5, rz = (HZ + HB) / 2, hw = (HZ - HB) / 2 + 0.6, rise = 1.25;
  const a2 = Math.atan2(rise, hw), L2 = Math.hypot(rise, hw);
  for (const s of [-1, 1]) m.box("shingle", [(HX0 + HX1) / 2, 2.6 + rise / 2 + 0.05, rz + s * hw / 2], [HX1 - HX0, 0.09, L2], "#FFFFFF", { metric: true, r: [s * a2, 0, 0] });
  // the garage ceiling (drywall) with the fluorescent fixture's housing
  m.box("dry", [0, CEIL + 0.01, (BACK + FRONT) / 2], [2 * GX - 0.02, 0.02, FRONT - BACK - 0.02], "#9AA6B6", { metric: true });
};

// ── the workbench, pegboard, tools, shelving (merged) ───────────────────────────────────────────────────────────────────────────
const buildBench = (m, debt) => {
  const B = BENCH, zc = (B.z0 + B.z1) / 2, d = B.z1 - B.z0;
  m.box("wood", [(B.x0 + B.x1) / 2, B.top - 0.02, zc], [B.x1 - B.x0, 0.04, d], "#FFFFFF", { metric: true });           // the top (5 cm butcher block)
  m.box("lumber", [(B.x0 + B.x1) / 2, B.top - 0.07, B.z1 - 0.03], [B.x1 - B.x0 - 0.02, 0.06, 0.04], "#E8DCC8", { metric: true });   // the front apron
  for (const x of [B.x0 + 0.05, (B.x0 + B.x1) / 2, B.x1 - 0.05]) for (const z of [B.z0 + 0.06, B.z1 - 0.06]) m.box("lumber", [x, (B.top - 0.04) / 2, z], [0.07, B.top - 0.04, 0.07], "#E0D2BA", { metric: true });
  m.box("lumber", [(B.x0 + B.x1) / 2, 0.24, zc], [B.x1 - B.x0 - 0.04, 0.025, d - 0.04], "#D8C8AE", { metric: true });   // the lower shelf
  // the pegboard on furring strips, and the tools on its hooks
  m.box("peg", [(PEG.x0 + PEG.x1) / 2, (PEG.y0 + PEG.y1) / 2, BACK + 0.018], [PEG.x1 - PEG.x0, PEG.y1 - PEG.y0, 0.006], "#FFFFFF", { metric: true });
  for (const y of [PEG.y0 + 0.03, PEG.y1 - 0.03]) m.box("lumber", [(PEG.x0 + PEG.x1) / 2, y, BACK + 0.0095], [PEG.x1 - PEG.x0, 0.04, 0.011], "#C8B08A");
  const Z = BACK + 0.03;
  const hook = (x, y) => m.cyl("steel", [x, y, Z + 0.02], 0.003, 0.05, "#FFFFFF", { r: [Math.PI / 2, 0, 0], seg: 5 });
  // hammer
  hook(-2.02, 1.86); m.box("lumber", [-2.02, 1.66, Z + 0.035], [0.028, 0.32, 0.02], "#C89A62"); m.box("steel", [-2.02, 1.84, Z + 0.035], [0.11, 0.03, 0.03], "#5A6270");
  // two screwdrivers, a file
  for (const [x, c] of [[-1.88, "#C23A3A"], [-1.82, "#2B5FA8"], [-1.76, "#E0B63A"]]) { hook(x, 1.9); m.cyl("plastic", [x, 1.84, Z + 0.035], 0.012, 0.1, c, { seg: 8 }); m.cyl("steel", [x, 1.72, Z + 0.035], 0.003, 0.15, "#FFFFFF", { seg: 5 }); }
  // pliers (two crossed handles), wire cutters
  for (const [x, c] of [[-1.62, "#C23A3A"], [-1.52, "#2B5FA8"]]) { hook(x, 1.92); m.box("plastic", [x - 0.01, 1.78, Z + 0.03], [0.014, 0.16, 0.012], c, { r: [0, 0, 0.12] }); m.box("plastic", [x + 0.01, 1.78, Z + 0.032], [0.014, 0.16, 0.012], c, { r: [0, 0, -0.12] }); m.box("steel", [x, 1.89, Z + 0.031], [0.03, 0.05, 0.014], "#5A6270"); }
  // a hand saw
  hook(-1.25, 1.95); m.box("steel", [-1.25, 1.62, Z + 0.025], [0.13, 0.5, 0.003], "#B8C0CA", { r: [0, 0, 0.06] }); m.box("lumber", [-1.25, 1.91, Z + 0.03], [0.12, 0.1, 0.025], "#8A5A34");
  // coils of hook-up wire (tori) on pegs
  const torus = new THREE.TorusGeometry(1, 0.18, 8, 20);
  for (const [x, c] of [[-0.98, "#C23A3A"], [-0.86, "#1E2A3A"], [-0.74, "#E0B63A"]]) { hook(x, 1.88); m.add("plastic", torus, new THREE.Matrix4().compose(new THREE.Vector3(x, 1.8, Z + 0.03), new THREE.Quaternion(), new THREE.Vector3(0.05, 0.05, 0.05)), c); }
  // a long level along the bottom, a tape measure
  hook(-1.7, 1.2); hook(-1.0, 1.2); m.box("paint", [-1.35, 1.16, Z + 0.03], [0.6, 0.045, 0.025], "#D6B23A"); m.box("plastic", [-1.35, 1.16, Z + 0.044], [0.06, 0.02, 0.004], "#8FC8E8");
  hook(-0.55, 1.5); m.cyl("paint", [-0.55, 1.44, Z + 0.035], 0.035, 0.03, "#D6B23A", { r: [Math.PI / 2, 0, 0], seg: 14 });
  // the parts-drawer cabinet's body (its drawer face is a textured mesh), the clamp lamp's arm and clamp
  m.box("paint", [-1.86, B.top + 0.151, B.z0 + 0.1], [0.36, 0.3, 0.16], "#2B4C7A");
  // the soldering station: base, the coil stand (a helix tube, added below), the iron, a sponge tray; a spool of solder
  m.box("paint", [0.98, B.top + 0.011, -2.9], [0.14, 0.02, 0.1], "#2A3240");
  m.box("plastic", [1.02, B.top + 0.025, -2.88], [0.05, 0.008, 0.05], "#D8C27A");
  m.cyl("steel", [1.12, B.top + 0.021, -2.78], 0.035, 0.04, "#C8CCD2", { seg: 18 }); m.cyl("plastic", [1.12, B.top + 0.042, -2.78], 0.012, 0.005, "#30363E", { seg: 12 });
  // a bench power supply with a meter, its banana jacks
  if (!debt) {
  m.box("paint", [-0.75, B.top + 0.061, -3.18], [0.24, 0.12, 0.22], "#3A4C66");
  m.box("plastic", [-0.75, B.top + 0.085, -3.068], [0.12, 0.05, 0.004], "#E6E8EA");
  for (const [x, c] of [[-0.83, "#C23A3A"], [-0.67, "#1E2A3A"]]) m.cyl("plastic", [x, B.top + 0.03, -3.065], 0.008, 0.012, c, { r: [Math.PI / 2, 0, 0], seg: 8 });
  }
  // under the bench: a metal toolbox, two cartons, a coffee can of screws
  m.box("paint", [-1.6, 0.252 + 0.1, -3.1], [0.5, 0.2, 0.22], "#7A2E2E"); m.box("steel", [-1.6, 0.252 + 0.205, -3.1], [0.2, 0.012, 0.03], "#FFFFFF");
  m.box("lumber", [-0.4, 0.252 + 0.14, -3.05], [0.42, 0.28, 0.36], "#9C7649"); m.box("lumber", [0.35, 0.252 + 0.11, -3.08], [0.38, 0.22, 0.3], "#A57E52");
  m.cyl("steel", [0.85, 0.252 + 0.07, -3.0], 0.06, 0.14, "#C8CCD2", { seg: 14 });
  // steel shelving on the right wall: uprights and four shelves with paint cans, cartons, a fan
  const SX0 = GX - 0.42, SX1 = GX - 0.03, SZ0 = -2.9, SZ1 = -0.8;
  for (const x of [SX0, SX1]) for (const z of [SZ0, SZ1]) m.box("steel", [x, 0.95, z], [0.03, 1.9, 0.03], "#7E8896");
  for (const y of [0.15, 0.6, 1.1, 1.6]) {
    m.box("steel", [(SX0 + SX1) / 2, y, (SZ0 + SZ1) / 2], [SX1 - SX0 + 0.02, 0.02, SZ1 - SZ0 + 0.02], "#8A94A2");
    for (let k = 0; k < 4; k++) { const z = SZ0 + 0.25 + k * 0.5 + rnd(y * 10 + k) * 0.08, r = rnd(y * 7 + k);
      if (r < 0.45) m.cyl("steel", [(SX0 + SX1) / 2, y + 0.01 + 0.095, z], 0.085, 0.19, ["#C8CCD2", "#B8C2CE", "#D0D4D8"][k % 3], { seg: 16 });
      else m.box("lumber", [(SX0 + SX1) / 2, y + 0.01 + 0.13, z], [0.34, 0.26, 0.4], ["#9C7649", "#A57E52", "#8E6A44"][k % 3]); }
  }
  // the left wall: a step ladder leaning, garden tools on hooks, a bicycle wheel? (no) — a rake and a broom
  m.box("lumber", [-GX + 0.12, 1.0, -0.6], [0.05, 2.0, 0.5], "#C9A576", { r: [0, 0, -0.08] });
  for (let k = 0; k < 5; k++) m.box("lumber", [-GX + 0.13 + 0.01 * k, 0.3 + k * 0.38, -0.6], [0.06, 0.03, 0.46], "#B89466", { r: [0, 0, -0.08] });
  for (const [z, c] of [[0.4, "#6E5238"], [0.65, "#5A4636"]]) { m.cyl("lumber", [-GX + 0.06, 0.95, z], 0.014, 1.5, c, { seg: 6 }); }
  m.box("steel", [-GX + 0.08, 0.22, 0.4], [0.05, 0.04, 0.4], "#5A6270"); m.box("plastic", [-GX + 0.08, 0.12, 0.65], [0.06, 0.2, 0.3], "#B8A27A");
  // the fluorescent fixture's housing (its tubes are an emissive mesh)
  m.box("paint", [-0.5, CEIL - 0.03, -1.6], [1.3, 0.05, 0.18], "#E8ECF0");
};

// a helix (the soldering iron's coil stand)
class Helix extends THREE.Curve { constructor(r, h, turns) { super(); this.r = r; this.h = h; this.t = turns; } getPoint(u, o = new THREE.Vector3()) { const a = u * this.t * Math.PI * 2; return o.set(this.r * Math.cos(a), u * this.h, this.r * Math.sin(a)); } }

const Merged = ({ build, deps = [], noShadow = false }) => {
  const grp = useMemo(() => { const m = new Mesher(); build(m); const g = m.build(gMats()); if (noShadow) g.traverse((o) => { if (o.isMesh) { o.userData.noShadow = true; o.castShadow = false; o.receiveShadow = false; } }); return g; }, deps);
  return <primitive object={grp} />;
};
// the sky over the garage: drawn only while the camera is near this set (the sphere must never cover another station's frame)
export const LocalSky = ({ origin, R = 120 }) => {
  const ref = React.useRef();
  const { camera } = useThree();
  const near = () => Math.hypot(camera.position.x - origin[0], camera.position.z - origin[2]) < R;
  useFrame(() => { if (ref.current) ref.current.visible = near(); }, -2);
  return <group ref={ref} visible={near()}><Sky radius={260} /><RidgeLayer /></group>;
};

// ── the textured props (each its own small mesh: a printed face needs its own map) ────────────────────────────────────────────────
const Face = ({ tex, w, h, position, rotation = [0, 0, 0], rough = 0.8, emissive = 0, depth = 0.0015, edge = "#E6E0D0" }) => {
  const mats = useMemo(() => { const top = new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0, ...(emissive ? { emissiveMap: tex, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: emissive } : {}) }); const e = new THREE.MeshStandardMaterial({ color: edge, roughness: 0.9 }); return [e, e, e, e, top, e]; }, [tex]);
  return <mesh position={position} rotation={rotation} material={mats}><boxGeometry args={[w, h, depth]} /></mesh>;
};
const Pin = ({ p, color = "#C23A3A" }) => (
  <group position={p}>
    <mesh position={[0, 0, 0.004]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0045, 0.006, 0.008, 10]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
    <mesh position={[0, 0, 0.011]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0062, 0.0062, 0.006, 12]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
  </group>
);
const Scope = () => {
  const ready = usePropFonts();
  const panel = useMemo(() => scopePanelTex(ready), [ready]);
  const screen = useMemo(() => scopeScreenTex(), []);
  const body = "#6E7C8E";
  const mats = useMemo(() => { const b = new THREE.MeshStandardMaterial({ color: body, roughness: 0.5, metalness: 0.3 }); const f = new THREE.MeshStandardMaterial({ map: panel, roughness: 0.55, metalness: 0.2 }); return [b, b, b, b, f, b]; }, [panel]);
  const W = 0.30, H = 0.21, D = 0.40;
  const knob = (u, v, r, dz = 0.018) => <mesh position={[(u / 960 - 0.5) * W, (0.5 - v / 640) * H, D / 2 + dz / 2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r * 0.85, r, dz, 16]} /><meshStandardMaterial color="#1A2028" roughness={0.4} /></mesh>;
  return (
    <group position={[-1.2, BENCH.top + 0.005 + H / 2, -3.1]}>
      <mesh material={mats}><boxGeometry args={[W, H, D]} /></mesh>
      <mesh position={[(240 / 960 - 0.5) * W, 0, D / 2 + 0.003]}><circleGeometry args={[0.055, 40]} /><meshBasicMaterial map={screen} toneMapped={false} /></mesh>
      <mesh position={[(240 / 960 - 0.5) * W, 0, D / 2 + 0.006]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.064, 0.064, 0.012, 40, 1, true]} /><meshStandardMaterial color="#10161E" roughness={0.5} side={THREE.DoubleSide} /></mesh>
      {knob(560, 270, 0.017)}{knob(820, 270, 0.017)}{knob(560, 480, 0.011)}{knob(820, 480, 0.011)}{knob(560, 545, 0.008)}{knob(700, 545, 0.008)}
      <mesh position={[0, H / 2 + 0.015, 0]}><boxGeometry args={[0.2, 0.012, 0.03]} /><meshStandardMaterial color="#2A3038" roughness={0.5} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.1, H / 2 + 0.008, 0]}><boxGeometry args={[0.014, 0.016, 0.03]} /><meshStandardMaterial color="#2A3038" /></mesh>)}
      {/* two probe leads draped to the board */}
      <mesh position={[0.05, -H / 2 + 0.03, D / 2 + 0.01]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.007, 0.007, 0.02, 10]} /><meshStandardMaterial color="#1A2028" /></mesh>
    </group>
  );
};
const ProbeLead = () => {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1.15, BENCH.top + 0.035, -2.885], [-1.02, BENCH.top + 0.008, -2.98], [-0.6, BENCH.top + 0.006, -3.03], [-0.25, BENCH.top + 0.006, -3.04], [-0.06, BENCH.top + 0.02, -3.04]].map((p) => new THREE.Vector3(...p))), 60, 0.0035, 6), []);
  return <mesh geometry={geo}><meshStandardMaterial color="#1A2230" roughness={0.5} /></mesh>;
};
const Iron = () => {
  const coil = useMemo(() => new THREE.TubeGeometry(new Helix(0.022, 0.12, 6), 160, 0.0022, 5), []);
  return (
    <group>
      <group position={[0.94, BENCH.top + 0.021, -2.91]} rotation={[0.0, 0, -0.75]}>
        <mesh geometry={coil}><meshStandardMaterial color="#AEB6C0" metalness={0.7} roughness={0.35} /></mesh>
        {/* the iron in its coil: a grey handle out the top, the shaft and tip inside */}
        <mesh position={[0, 0.17, 0]}><cylinderGeometry args={[0.012, 0.014, 0.12, 12]} /><meshStandardMaterial color="#3A4E6A" roughness={0.45} /></mesh>
        <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.004, 0.004, 0.14, 8]} /><meshStandardMaterial color="#C8CCD2" metalness={0.8} roughness={0.3} /></mesh>
        <mesh position={[0, 0.245, 0]}><cylinderGeometry args={[0.003, 0.003, 0.05, 6]} /><meshStandardMaterial color="#1A1A1A" /></mesh>
      </group>
    </group>
  );
};
const Lamp = () => (
  <group position={[-0.12, 1.86, BACK + 0.3]} rotation={[0.08, 0, 0.32]}>
    <mesh><cylinderGeometry args={[0.035, 0.11, 0.13, 24, 1, true]} /><meshStandardMaterial color="#B8C0CA" metalness={0.75} roughness={0.3} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, 0.07, 0]}><cylinderGeometry args={[0.03, 0.035, 0.03, 16]} /><meshStandardMaterial color="#3A4250" /></mesh>
    <mesh position={[0, -0.01, 0]}><sphereGeometry args={[0.03, 14, 10]} /><meshBasicMaterial color="#FFE6BE" toneMapped={false} /></mesh>
  </group>
);
const Tubes = () => (
  <group position={[-0.5, CEIL - 0.065, -1.6]}>
    {[-0.04, 0.04].map((z) => <mesh key={z} position={[0, 0, z]} rotation={[0, 0, Math.PI / 2]} userData={{ noShadow: true }}><cylinderGeometry args={[0.013, 0.013, 1.2, 10]} /><meshBasicMaterial color="#EAF2FF" toneMapped={false} /></mesh>)}
  </group>
);
const Chips = () => (   // a few DIP chips pressed into a square of anti-static foam
  <group position={[0.42, BENCH.top + 0.006, -2.82]} rotation={[0, 0.25, 0]}>
    <mesh><boxGeometry args={[0.11, 0.012, 0.08]} /><meshStandardMaterial color="#2A2E36" roughness={0.95} /></mesh>
    {[0, 1, 2].map((k) => <mesh key={k} position={[-0.03 + k * 0.03, 0.0095, 0]}><boxGeometry args={[0.0075, 0.004, 0.024 + (k === 1 ? 0.012 : 0)]} /><meshStandardMaterial color="#111318" roughness={0.4} /></mesh>)}
  </group>
);
const Board = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => pcbTex(ready), [ready]);
  const mats = useMemo(() => { const t = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.38, metalness: 0.1 }); const e = new THREE.MeshStandardMaterial({ color: "#C9C2A0", roughness: 0.8 }); return [e, e, t, e, e, e]; }, [tex]);
  return (
    <group position={PCB_AT} rotation={[0, -0.06, 0]}>
      <mesh material={mats}><boxGeometry args={[PCB.w, 0.0016, PCB.d]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * (PCB.w / 2 - 0.012), -0.0038, b * (PCB.d / 2 - 0.012)]}><cylinderGeometry args={[0.005, 0.005, 0.006, 8]} /><meshStandardMaterial color="#1A1A1E" /></mesh>)}
    </group>
  );
};
const Drawers = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => drawerTex(ready), [ready]);
  return <Face tex={tex} w={0.34} h={0.28} position={[-1.86, BENCH.top + 0.151, BENCH.z0 + 0.1 + 0.081]} rough={0.3} depth={0.002} edge="#2B4C7A" />;
};
const Calendar = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => calendarTex(ready), [ready]);
  return (
    <group>
      <Face tex={tex} w={CAL.w} h={CAL.h} position={[CALP.x, CALP.y, CALP.z + 0.004]} rotation={[0.012, 0, 0]} depth={0.002} />
      <mesh position={[CALP.x, CALP.y + CAL.h / 2 - 0.016, CALP.z + 0.012]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.003, 0.003, 0.024, 6]} /><meshStandardMaterial color="#8A929C" metalness={0.7} /></mesh>
    </group>
  );
};
const Corkboard = ({ debt }) => {
  const ready = usePropFonts();
  const card = useMemo(() => cardTex(ready), [ready]);
  const slip = useMemo(() => slipTex(ready), [ready]);
  const page = useMemo(() => contractTex(2, true), []);
  const m = gMats();
  const C = CORK, cw = C.x1 - C.x0, ch = C.y1 - C.y0;
  return (
    <group>
      <mesh position={[(C.x0 + C.x1) / 2, (C.y0 + C.y1) / 2, C.z - 0.011]} material={m.cork}><boxGeometry args={[cw, ch, 0.022]} /></mesh>
      {/* the oak frame */}
      {[[0, ch / 2 + 0.015, cw + 0.06, 0.03], [0, -ch / 2 - 0.015, cw + 0.06, 0.03]].map(([dx, dy, w, h], i) => <mesh key={i} position={[(C.x0 + C.x1) / 2 + dx, (C.y0 + C.y1) / 2 + dy, C.z - 0.006]}><boxGeometry args={[w, h, 0.034]} /><meshStandardMaterial color="#8E6A44" roughness={0.6} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[(C.x0 + C.x1) / 2 + s * (cw / 2 + 0.015), (C.y0 + C.y1) / 2, C.z - 0.006]}><boxGeometry args={[0.03, ch, 0.034]} /><meshStandardMaterial color="#8E6A44" roughness={0.6} /></mesh>)}
      {!debt && <>
        <Face tex={card} w={CARD.w} h={CARD.h} position={[0.66, 1.66, C.z + 0.0015]} rotation={[0, 0, 0.05]} depth={0.0008} />
        <Pin p={[0.66, 1.69, C.z + 0.002]} color="#2B5FA8" />
        <Face tex={card} w={CARD.w} h={CARD.h} position={[1.04, 1.35, C.z + 0.0015]} rotation={[0, 0, -0.04]} depth={0.0008} />
        <Pin p={[1.04, 1.38, C.z + 0.002]} color="#C23A3A" />
      </>}
      {debt && <>
        <Face tex={page} w={LETTER.w} h={LETTER.h} position={PAGE_AT} rotation={[0, 0, 0.025]} depth={0.0008} edge="#E6DFCB" />
        <Pin p={[PAGE_AT[0] - 0.08, PAGE_AT[1] + LETTER.h / 2 - 0.014, CORK.z + 0.0022]} color="#C23A3A" />
        <Pin p={[PAGE_AT[0] + 0.08, PAGE_AT[1] + LETTER.h / 2 - 0.012, CORK.z + 0.0022]} color="#C23A3A" />
        <Face tex={slip} w={SLIP.w} h={SLIP.h} position={SLIP_AT} rotation={[0, 0, SLIP_RZ]} depth={0.0008} edge="#E8E0C4" />
        <Pin p={[SLIP_AT[0] - 0.052, SLIP_AT[1] + SLIP.h / 2 - 0.0075 - 0.052 * SLIP_RZ, CORK.z + 0.004]} color="#2B5FA8" />
      </>}
    </group>
  );
};
// the cartons that crowd the bench in `debt` (labelled sides facing the room)
const Cartons = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => cartonTex(ready), [ready]);
  const list = [   // [x, y0, z, w, h, d, ry, label]
    [-1.15, BENCH.top, -3.1, 0.44, 0.28, 0.5, 0.05, 0], [-1.13, BENCH.top + 0.282, -3.12, 0.38, 0.22, 0.42, -0.06, 2],
    [-0.62, BENCH.top, -3.12, 0.4, 0.24, 0.42, -0.05, 1], [0.85, BENCH.top, -3.2, 0.3, 0.16, 0.3, 0.08, 3],
    [-1.55, FLOOR, -2.4, 0.48, 0.34, 0.44, 0.2, 4], [-1.5, FLOOR + 0.342, -2.42, 0.4, 0.26, 0.36, 0.12, 5], [-0.95, FLOOR, -2.3, 0.44, 0.3, 0.4, -0.15, 6], [1.0, FLOOR, -2.45, 0.42, 0.3, 0.4, 0.1, 7],
  ];
  const mats = useMemo(() => list.map((b) => { const lab = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }); const r = cartonRect(b[7]);
    const t = tex.clone(); t.needsUpdate = true; t.repeat.set(r[2] - r[0], r[3] - r[1]); t.offset.set(r[0], r[1]); lab.map = t;
    const k = new THREE.MeshStandardMaterial({ color: ["#9C7649", "#A57E52", "#8E6A44"][b[7] % 3], roughness: 0.92 }); return [k, k, k, k, lab, k]; }), [tex]);
  return <>{list.map((b, i) => (
    <group key={i} position={[b[0], b[1] + b[4] / 2 + 0.002, b[2]]} rotation={[0, b[6], 0]}>
      <mesh material={mats[i]}><boxGeometry args={[b[3], b[4], b[5]]} /></mesh>
      <mesh position={[0, b[4] / 2 + 0.0015, 0]}><boxGeometry args={[0.07, 0.002, b[5] + 0.004]} /><meshStandardMaterial color="#C8B488" roughness={0.6} /></mesh>
    </group>))}</>;
};
// the open, empty cash box (grey steel, the lid hinged back, the coin tray's empty wells)
const CashBox = () => {
  const W = 0.26, D = 0.19, H = 0.08, t = 0.004;
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5E6C80", roughness: 0.4, metalness: 0.5 }), []);
  const inner = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2A3442", roughness: 0.6, metalness: 0.3 }), []);
  return (
    <group position={[CASH_AT[0], CASH_AT[1] + 0.002, CASH_AT[2]]} rotation={[0, -0.22, 0]}>
      <mesh position={[0, t / 2, 0]} material={inner}><boxGeometry args={[W, t, D]} /></mesh>
      {[[0, H / 2, -D / 2 + t / 2, W, H, t], [0, H / 2, D / 2 - t / 2, W, H, t], [-W / 2 + t / 2, H / 2, 0, t, H, D], [W / 2 - t / 2, H / 2, 0, t, H, D]].map(([x, y, z, a, b, c], i) => <mesh key={i} position={[x, y, z]} material={mat}><boxGeometry args={[a, b, c]} /></mesh>)}
      {/* the coin tray: four empty wells */}
      {[0, 1, 2, 3].map((k) => <mesh key={k} position={[-W / 2 + 0.035 + k * 0.063, H * 0.62, -D / 2 + 0.05]} material={inner}><boxGeometry args={[0.052, 0.004, 0.07]} /></mesh>)}
      {[0, 1, 2].map((k) => <mesh key={k} position={[-W / 2 + 0.066 + k * 0.063, H * 0.62 + 0.012, -D / 2 + 0.05]} material={mat}><boxGeometry args={[0.004, 0.024, 0.07]} /></mesh>)}
      {/* the lid, hinged at the back edge and thrown open past vertical */}
      <group position={[0, H, -D / 2]} rotation={[-1.95, 0, 0]}>
        <mesh position={[0, 0.004, D / 2]} material={mat}><boxGeometry args={[W + 0.004, 0.008, D + 0.004]} /></mesh>
        <mesh position={[0, 0.012, D * 0.8]} material={inner}><boxGeometry args={[0.06, 0.008, 0.014]} /></mesh>
      </group>
    </group>
  );
};
// ── fake contact shadows where the key's real shadow can't reach (under the bench, the shelving's feet, the wall's foot) ─────────
const shades = (debt) => (s) => {
  s.floor("rect", [(BENCH.x0 + BENCH.x1) / 2, FLOOR + 0.003, BENCH.z0 + 0.36], BENCH.x1 - BENCH.x0 + 0.1, 0.85, 0, 0.5);
  s.floor("rect", [GX - 0.22, FLOOR + 0.003, -1.85], 0.55, 2.3, 0, 0.45);
  s.edge([0, FLOOR + 0.004, BACK + 0.01], [1, 0, 0], [0, 0, 1], 2 * GX, 0.25, 0.35); s.edge([-GX + 0.01, FLOOR + 0.004, (BACK + FRONT) / 2], [0, 0, 1], [1, 0, 0], FRONT - BACK, 0.25, 0.3); s.edge([GX - 0.01, FLOOR + 0.004, (BACK + FRONT) / 2], [0, 0, 1], [-1, 0, 0], FRONT - BACK, 0.25, 0.3);
  s.edge([(BENCH.x0 + BENCH.x1) / 2, BENCH.top + 0.002, BACK + 0.01], [1, 0, 0], [0, 0, 1], BENCH.x1 - BENCH.x0, 0.12, 0.35);
  if (!debt) s.floor("rect", [-1.2, BENCH.top + 0.002, -3.1], 0.36, 0.46, 0, 0.45); s.floor("rect", [-1.86, BENCH.top + 0.002, BENCH.z0 + 0.1], 0.4, 0.2, 0, 0.45);
  if (!debt) s.floor("rect", [-0.75, BENCH.top + 0.002, -3.18], 0.28, 0.26, 0, 0.4);
  if (debt) { s.floor("rect", [-1.5, FLOOR + 0.003, -2.4], 0.62, 0.56, 0.2, 0.5); s.floor("rect", [-0.95, FLOOR + 0.003, -2.3], 0.56, 0.52, -0.15, 0.5); s.floor("rect", [1.0, FLOOR + 0.003, -2.45], 0.54, 0.52, 0.1, 0.5); s.floor("rect", [CASH_AT[0], BENCH.top + 0.002, CASH_AT[2]], 0.32, 0.24, -0.22, 0.45); }
  s.floor("rect", [-11.0, 0.002, 2.2], 8, 1.2, 0, 0.35);   // the house's foot on the lawn
  s.floor("rect", [0, 0.012, FRONT + 0.15], 2 * GX + 0.4, 0.3, 0, 0.3);
};
// the light the open door throws down the drive (a soft cool pool, additive)
const spillTex = () => canvasTex("c40_spill", 256, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.35, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const s = c.createLinearGradient(0, 0, w, 0); s.addColorStop(0, "rgba(0,0,0,1)"); s.addColorStop(0.18, "rgba(0,0,0,0)"); s.addColorStop(0.82, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,1)");
  c.globalCompositeOperation = "destination-out"; c.fillStyle = s; c.fillRect(0, 0, w, h);
});
const Spill = () => {
  const t = useMemo(spillTex, []);
  return <mesh position={[0, 0.02, FRONT + 2.6]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: true }} renderOrder={3}>
    <planeGeometry args={[5.6, 5.2]} /><meshBasicMaterial map={t} color="#6F8FBF" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} polygonOffset polygonOffsetFactor={-3} />
  </mesh>;
};


// ── rev 1: a real clamp work lamp (Timur: "fix the lamp … more detailed"): a C-clamp on the bench's front edge, a two-section arm with
//    its tension springs, an aluminium shade aimed at the Apple-1, the bulb, the cord ───────────────────────────────────────────────
const rodBetween = (a, b, r, mat, key) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), mid = A.clone().add(B).multiplyScalar(0.5), dv = B.clone().sub(A);
  return <mesh key={key} position={mid} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.clone().normalize())} material={mat}><cylinderGeometry args={[r, r, dv.length(), 8]} /></mesh>; };
const LAMP = { clamp: [-0.58, BENCH.top, BENCH.z1 - 0.02], elbow: [-0.64, 1.36, -2.9], head: [-0.34, 1.2, -2.98] };
export const WorkLamp = () => {
  const arm = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2E3644", metalness: 0.6, roughness: 0.35 }), []);
  const spr = useMemo(() => new THREE.MeshStandardMaterial({ color: "#B8C0CA", metalness: 0.85, roughness: 0.3 }), []);
  const c = LAMP.clamp, e = LAMP.elbow, h = LAMP.head;
  const springs = useMemo(() => [[c, e], [e, h]].map(([a, b]) => { const A = new THREE.Vector3(...a).add(new THREE.Vector3(0.012, 0.01, 0)), B = new THREE.Vector3(...b).add(new THREE.Vector3(0.012, -0.01, 0)), L = A.distanceTo(B);
    const curve = new (class extends THREE.Curve { getPoint(u, o = new THREE.Vector3()) { const t = 0.2 + u * 0.35, p = A.clone().lerp(B, t), a = u * 26 * Math.PI * 2; const dv = B.clone().sub(A).normalize(), n1 = new THREE.Vector3(1, 0, 0).cross(dv).normalize(), n2 = dv.clone().cross(n1); return o.copy(p).addScaledVector(n1, 0.005 * Math.cos(a)).addScaledVector(n2, 0.005 * Math.sin(a)); } })();
    return new THREE.TubeGeometry(curve, 400, 0.0011, 4); }), []);
  const dir = new THREE.Vector3(A1.x - h[0], BENCH.top - h[1], A1.z - h[2]).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  const cord = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[h[0] + 0.03, h[1] + 0.06, h[2]], [e[0] + 0.02, e[1] + 0.04, e[2] - 0.03], [c[0] - 0.02, c[1] + 0.1, c[2] - 0.05], [c[0] - 0.05, c[1] - 0.05, c[2] - 0.02], [c[0] - 0.1, 0.4, c[2] - 0.2], [c[0] - 0.15, FLOOR + 0.01, c[2] - 0.4]].map((p) => new THREE.Vector3(...p))), 60, 0.003, 6), []);
  return (
    <group>
      {/* the C-clamp round the bench's front edge, its screw and pad */}
      <mesh position={[c[0], c[1] + 0.012, c[2]]} material={arm}><boxGeometry args={[0.035, 0.024, 0.05]} /></mesh>
      <mesh position={[c[0], c[1] - 0.04, c[2] + 0.03]} material={arm}><boxGeometry args={[0.035, 0.11, 0.014]} /></mesh>
      <mesh position={[c[0], c[1] - 0.085, c[2]]} material={arm}><boxGeometry args={[0.035, 0.014, 0.05]} /></mesh>
      <mesh position={[c[0], c[1] - 0.07, c[2] - 0.01]} material={spr}><cylinderGeometry args={[0.004, 0.004, 0.04, 8]} /></mesh>
      <mesh position={[c[0], c[1] + 0.04, c[2]]} material={arm}><cylinderGeometry args={[0.012, 0.014, 0.04, 12]} /></mesh>
      {rodBetween([c[0] - 0.008, c[1] + 0.05, c[2]], e, 0.0045, arm, 1)}{rodBetween([c[0] + 0.008, c[1] + 0.05, c[2]], e, 0.0045, arm, 2)}
      {rodBetween(e, h, 0.0045, arm, 3)}
      <mesh position={e} rotation={[0, 0, Math.PI / 2]} material={arm}><cylinderGeometry args={[0.011, 0.011, 0.03, 12]} /></mesh>
      {springs.map((gg, i) => <mesh key={i} geometry={gg} material={spr} />)}
      <group position={h} quaternion={q}>
        <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.03, 0.085, 0.11, 28, 1, true]} /><meshStandardMaterial color="#C6CED8" metalness={0.8} roughness={0.28} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.01, 0]} material={arm}><cylinderGeometry args={[0.022, 0.03, 0.03, 16]} /></mesh>
        <mesh position={[0, -0.05, 0]}><sphereGeometry args={[0.026, 14, 10]} /><meshBasicMaterial color="#FFE9C4" toneMapped={false} /></mesh>
      </group>
      <mesh geometry={cord}><meshStandardMaterial color="#1A1C20" roughness={0.6} /></mesh>
      <spotLight position={[h[0] + dir.x * 0.06, h[1] + dir.y * 0.06, h[2] + dir.z * 0.06]} target-position={[A1.x, BENCH.top, A1.z]} angle={0.75} penumbra={0.6} intensity={1.6} distance={2.5} decay={2} color="#FFD2A0" />
      <Glow position={[h[0] + dir.x * 0.07, h[1] + dir.y * 0.07, h[2] + dir.z * 0.07]} size={0.22} color="#FFD49A" opacity={0.55} />
    </group>
  );
};
// stacking parts bins on a louvered wall rack (right of the corkboard), each bin with its typed label
const BinRack = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => canvasTex("c40_bins_" + (ready ? 1 : 0), 1024, 1024, (c, w, h) => {
    c.fillStyle = "#3A4250"; c.fillRect(0, 0, w, h);
    const L = ["RES 1/4W", "RES 1/2W", "CAP CER", "CAP ELEC", "DIODES", "LEDS", "IC SOCK", "TRANSIST", "7400 SER", "MOLEX", "HEADERS", "SWITCHES", "FUSES", "SCREWS", "NUTS", "SPACERS", "WIRE NUTS", "CLIPS", "GROMMETS", "TERMINALS", "SHRINK", "TIES", "JUMPERS", "MISC"];
    for (let r = 0; r < 4; r++) { c.fillStyle = "#2A303A"; for (let y = r * 256 + 20; y < r * 256 + 60; y += 8) c.fillRect(0, y, w, 3);
      for (let k = 0; k < 6; k++) { const x = k * w / 6 + 10, y = r * 256 + 70, bw = w / 6 - 20, bh = 170; c.fillStyle = "#2F5E9E"; c.fillRect(x, y, bw, bh); c.fillStyle = "#24497E"; c.fillRect(x, y + bh - 40, bw, 40);
        c.fillStyle = "#F2EEE2"; c.fillRect(x + 12, y + 18, bw - 24, 40); c.fillStyle = "#1A2230"; c.font = `700 22px "Liberation Mono", monospace`; c.textAlign = "center"; c.fillText(L[r * 6 + k], x + bw / 2, y + 46);
        for (let q = 0; q < 10; q++) { c.fillStyle = ["#C8A060", "#8A949E", "#2A2A30", "#B84A3A"][(q + k + r) % 4]; c.fillRect(x + 10 + rnd(q + k * 10 + r * 60) * (bw - 30), y + 70 + rnd(q * 3 + k + r) * 40, 10, 5); } } }
  }), [ready]);
  const mats = useMemo(() => { const f = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }); const e = new THREE.MeshStandardMaterial({ color: "#2F5E9E", roughness: 0.5 }); return [e, e, e, e, f, e]; }, [tex]);
  return <mesh position={[1.88, 1.42, BACK + 0.07]} material={mats}><boxGeometry args={[0.95, 0.95, 0.12]} /></mesh>;
};
// an orange extension cord from the wall outlet beside the bench, across the floor in a loose loop, to a power strip under the bench
const ExtCord = () => {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.32, 0.42, BACK + 0.02], [1.33, 0.2, BACK + 0.05], [1.3, FLOOR + 0.006, BACK + 0.25], [0.7, FLOOR + 0.006, -2.05], [0.3, FLOOR + 0.006, -2.05], [-0.1, FLOOR + 0.006, -2.5], [-0.3, FLOOR + 0.006, -2.9], [-0.2, FLOOR + 0.006, -3.2], [-0.05, 0.03, -3.3]].map((p) => new THREE.Vector3(...p))), 120, 0.0045, 6), []);
  return (
    <group>
      <mesh geometry={geo}><meshStandardMaterial color="#D9692A" roughness={0.55} /></mesh>
      <mesh position={[1.32, 0.42, BACK + 0.012]}><boxGeometry args={[0.07, 0.115, 0.008]} /><meshStandardMaterial color="#E6E2D6" roughness={0.5} /></mesh>
      <mesh position={[0.05, FLOOR + 0.02, -3.3]}><boxGeometry args={[0.3, 0.04, 0.06]} /><meshStandardMaterial color="#C8CCD2" metalness={0.5} roughness={0.4} /></mesh>
    </group>
  );
};

/** <GarageSet mode="start" | "debt" origin /> — the whole set, local coordinates */
export const GarageSet = ({ mode = "start", origin = [800, 0, 0] }) => {
  const debt = mode === "debt";
  return (
    <group>
      <LocalSky origin={origin} />
      <Merged build={buildShell} />
      <LosAltosStreet />
      <Merged build={buildRoof} noShadow />
      <Merged build={(m) => buildBench(m, debt)} deps={[debt]} />
      <ShadeLayer build={shades(debt)} deps={[debt]} />
      <Spill />
      {!debt && <Scope />}<Iron /><WorkLamp /><Tubes /><Apple1Bench /><BinRack /><ExtCord /><Drawers /><Calendar /><Corkboard debt={debt} />
      {debt && <><Cartons /><CashBox /></>}
      {/* the interior's lights: the fluorescent fixture (cool; it also throws the door's light down the drive), the clamp lamp (warm) */}
      <pointLight position={[-0.5, CEIL - 0.45, -1.2]} intensity={1.2} distance={11} decay={1.4} color="#DCE8FA" />
      <pointLight position={[0.2, 1.4, 2.2]} intensity={1.0} distance={9} decay={1.4} color="#C8DAF4" />
      <pointLight position={[-0.05, 1.62, BACK + 0.45]} intensity={0.9} distance={2.4} decay={2} color="#FFC98A" />
      <Glow position={[-0.12, 1.74, BACK + 0.4]} size={0.32} color="#FFD49A" opacity={0.7} />
      <Glow position={[-0.5, CEIL - 0.07, -1.6]} size={1.4} color="#DCE8FA" opacity={0.35} />
    </group>
  );
};
