// @ts-nocheck
// ★ V40 builder D — WAYNE'S HOUSE: a 1970s California RANCH HOUSE at blue hour (stations house + exit, origin [1500, 0, 0]).
//   One long low gable roof in grey asphalt shingle over the house, a breezeway CARPORT (the mid-70s sedan under it) and a one-car
//   GARAGE, its door up: inside, under a hanging cage work light, the dusty upright SLOT MACHINE on its stand and the workbench where
//   the typed AMENDMENT lies (exit). Board-and-batten upper walls over a used-brick wainscot, aluminium windows (the living room's
//   picture window and the bedrooms lit warm behind drapes), a slab front door with its staircase lights and sidelight, the porch lamp,
//   a brick planter, junipers, two Mexican fan palms behind the roof, the lawn, the concrete drive and walk, the sidewalk, the kerb,
//   the street; the curbside MAILBOX on its post right of the drive (exit: it drops open, the envelope, the two checks), a mercury
//   street lamp over it, the neighbours' houses in the fog. Everything casts/receives the key's shadow; fake contact shadows where it
//   can't reach. Front of the house = +z (the street), local metres, ground y = 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, std, rnd, Glow, ease } from "./kit";
import { Mesher, townMats } from "./town_parts";
import { bbMap, bbBump, stuccoMap, stuccoBump, lawnMap, asphaltMap, woodMap, pegMap, drywallMap, gfloorMap, roomTex, roomEmis, darkWinTex, amendTex, AMEND, envTex, ENV, rep } from "./d_tex";
import { SlotMachine, SLOT } from "./d_slot";
import { Car70 } from "./d_car";
import { CurbMailbox, MB2, DOOR_LEN } from "./d_mailbox";
import { ShadeLayer, keyDir } from "./d_fakeshade";
import { Check, CHECK } from "./p_props";
import { bush, buildHood, Hills, LivingRoom } from "./d_hood";
import { shrub, shrubMats } from "./d_shrub";

export const HOUSE_O = [1500, 0, 0];
export const HOUSE_KEY = [-10, 13, 9];
// the plan (x along the street, z toward it)
export const P = {
  wallH: 2.75, front: 4.0, back: -5.0, x0: -9.0, x1: 10.2, carport: [3.2, 6.2], garage: [6.2, 10.2], gBack: -1.0,
  gDoor: [6.75, 9.65, 2.15], ridgeZ: -0.5, pitch: 0.28, eave: 0.75, gable: 0.6,
  walk: [-3.35, -2.35], sidewalk: [8.3, 9.6], kerb: 10.45, street: [10.6, 22],
};
export const SLOT_AT = [7.45, 0.1, -0.68];                    // the slot machine's stand foot (garage floor top 0.1)
export const BENCH = { x0: 8.0, x1: 9.62, z0: -0.98, z1: -0.36, top: 0.92 };
export const PAGE_AT = [8.72, BENCH.top + 0.051, -0.64];       // the amendment lying on the bench (its centre)
export const LAMP_AT = [8.05, 1.92, -0.42];                    // the cage work light's bulb
export const MBX = { x: 10.85, z: 10.12, floor: 1.06 };       // the curbside mailbox (box centre on x, z; the floor's height)
export const DOOR_AT = (dz, dy = 0.0017) => [MBX.x, MBX.floor + dy, MBX.z + MB2.L / 2 + dz];   // a point on the open door (dz from the hinge)
const ridgeY = P.wallH + (P.front - P.ridgeZ) * P.pitch;

// ── the materials (vertex-coloured, so one material serves many tints) ──────────────────────────────────────────────────────
let MATS = null;
export const houseMats = () => {
  if (MATS) return MATS;
  const vstd = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const room = (k, ei = 1.0) => vstd({ map: roomTex(k), emissiveMap: roomEmis(k), emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: ei, roughness: 0.12, metalness: 0.2, envMapIntensity: 0.6 });
  MATS = {
    ...townMats(),
    bb: vstd({ map: bbMap(), bumpMap: bbBump(), bumpScale: 2.2, roughness: 0.78 }),
    stucco: vstd({ map: stuccoMap(), bumpMap: stuccoBump(), bumpScale: 1.6, roughness: 0.92 }),
    lawn: vstd({ map: lawnMap(), roughness: 0.95 }),
    asphalt: vstd({ map: asphaltMap(), roughness: 0.9 }),
    wood: vstd({ map: woodMap(), roughness: 0.6 }),
    peg: vstd({ map: pegMap(), roughness: 0.8 }),
    dry: vstd({ map: drywallMap(), roughness: 0.9 }),
    gfloor: vstd({ map: gfloorMap(), roughness: 0.75, metalness: 0.02 }),
    room0: room(0, 1.0), room1: room(1, 0.85), room2: room(2, 0.5),
    glass: vstd({ color: "#C8D8EA", roughness: 0.04, metalness: 0.3, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 1.4 }),
    darkwin: vstd({ map: darkWinTex(), roughness: 0.08, metalness: 0.4, envMapIntensity: 1.0 }),
    paint: vstd({ roughness: 0.55, metalness: 0.05 }),
    alu: vstd({ roughness: 0.35, metalness: 0.75 }),
  };
  for (const k of ["room0", "room1", "room2", "darkwin"]) MATS[k].userData.cast = false;
  MATS.glass.userData = { cast: false, recv: false, order: 6 };
  return MATS;
};

// a wall slab (along x, its faces ±z) with rectangular holes, split into the boxes round them (metric uv: one texture runs across)
const wallHoles = (m, mat, x0, x1, y0, y1, zc, t, holes, color = "#FFFFFF") => {
  const xs = [...new Set([x0, x1, ...holes.flatMap((h) => [h.x0, h.x1]).filter((v) => v > x0 && v < x1)])].sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], mid = (a + b) / 2;
    const hs = holes.filter((h) => h.x0 <= mid && h.x1 >= mid).sort((p, q) => p.y0 - q.y0);
    let cur = y0;
    const put = (ya, yb) => { if (yb - ya > 0.004) m.box(mat, [mid, (ya + yb) / 2, zc], [b - a, yb - ya, t], color, { metric: true }); };
    for (const h of hs) { if (h.y0 > cur) put(cur, Math.min(h.y0, y1)); cur = Math.max(cur, h.y1); }
    if (cur < y1) put(cur, y1);
  }
};
// an aluminium window in a hole: the glass (lit room or dark), the frame round it, the slider's meeting stile(s), the sill
const alWindow = (m, h, glass, splits = [0.5]) => {
  const z = P.front - 0.06, cx = (h.x0 + h.x1) / 2, cy = (h.y0 + h.y1) / 2, w = h.x1 - h.x0, hh = h.y1 - h.y0;
  m.quad(glass, [cx, cy, z], w, hh, "#FFFFFF", [0, 0, 1, 1]);
  const fc = "#AEB6C0", d = 0.07, t = 0.045;
  m.box("alu", [cx, h.y1 - t / 2, z + 0.02], [w, t, d], fc); m.box("alu", [cx, h.y0 + t / 2, z + 0.02], [w, t, d], fc);
  m.box("alu", [h.x0 + t / 2, cy, z + 0.02], [t, hh, d], fc); m.box("alu", [h.x1 - t / 2, cy, z + 0.02], [t, hh, d], fc);
  for (const s of splits) m.box("alu", [h.x0 + w * s, cy, z + 0.025], [0.035, hh - 0.02, 0.05], fc);
  m.box("trim", [cx, h.y0 - 0.03, P.front + 0.05], [w + 0.14, 0.05, 0.13], "#D8D2C4");   // the sill
  // the hole's reveal (the wall's cut edge), lined in trim so no wall core shows
  m.box("trim", [cx, h.y1 + 0.005, P.front - 0.03], [w, 0.01, 0.06], "#CFC8B8");
};
// the front facade's openings
const FW = {
  bed1: { x0: -8.2, x1: -6.8, y0: 1.1, y1: 2.1 }, bed2: { x0: -5.6, x1: -4.2, y0: 1.1, y1: 2.1 },
  door: { x0: -3.4, x1: -2.5, y0: 0.18, y1: 2.2 }, side: { x0: -2.42, x1: -2.16, y0: 0.18, y1: 2.2 },
  pic: { x0: -1.4, x1: 2.4, y0: 0.95, y1: 2.35 },
};

const buildHouse = (m) => {
  const { wallH: WH, front: FZ, back: BZ } = P;
  // ── the living block: brick wainscot, board-and-batten above, the openings
  const holes = Object.values(FW);
  wallHoles(m, "brick1", P.x0, P.carport[0], -0.02, 0.95, FZ - 0.08, 0.24, holes, "#E8DCD0");
  wallHoles(m, "bb", P.x0, P.carport[0], 0.95, WH, FZ - 0.1, 0.2, holes, "#D9CDB4");
  // the wainscot's rowlock cap (a projecting brick course) between the openings
  wallHoles(m, "brick1", P.x0, P.carport[0], 0.95, 1.0, FZ - 0.06, 0.3, holes.map((h) => ({ ...h, y0: Math.min(h.y0, 0.9) })), "#D8C8B8");
  // the side and back walls
  m.box("bb", [P.x0 - 0.1, WH / 2, (FZ + BZ) / 2], [0.2, WH + 0.04, FZ - BZ], "#D9CDB4", { metric: true });
  m.box("bb", [P.carport[0] - 0.1, WH / 2, (FZ + BZ) / 2], [0.2, WH + 0.04, FZ - BZ], "#D9CDB4", { metric: true });   // the living block's end wall (facing the carport)
  m.box("bb", [(P.x0 + P.x1) / 2, WH / 2, BZ + 0.1], [P.x1 - P.x0, WH + 0.04, 0.2], "#D9CDB4", { metric: true });
  // the foundation's exposed stem (a dark concrete strip under the siding on the sides)
  m.box("concrete", [P.x0 - 0.12, 0.09, (FZ + BZ) / 2], [0.2, 0.2, FZ - BZ + 0.05], "#8A929E", { metric: true });
  // windows
  alWindow(m, FW.bed1, "room1"); alWindow(m, FW.bed2, "darkwin");
  alWindow(m, FW.pic, "glass", [0.27, 0.73]);
  // the picture window's shutters? (no — 1970s ranch: a planter under it instead) — the brick planter, soil, junipers in it
  m.box("brick1", [0.5, 0.25, FZ + 0.42], [4.4, 0.5, 0.7], "#E0D2C4", { metric: true });
  m.box("brick1", [0.5, 0.52, FZ + 0.42], [4.5, 0.05, 0.78], "#CDBCAC", { metric: true });
  m.box("plant", [0.5, 0.49, FZ + 0.42], [4.2, 0.02, 0.5], "#2A2A26");
  for (let k = 0; k < 5; k++) bush(m, -1.25 + k * 0.92, FZ + 0.42, 0.38, 0.28, 0.28, 360 + k * 5, 0.5);
  // the front door: a slab door in dark teal with its three staircase lights, the brass knob, the sidelight (frosted, lit), the frame
  const dr = FW.door, dcx = (dr.x0 + dr.x1) / 2;
  m.box("paint", [dcx, (dr.y0 + dr.y1) / 2, FZ - 0.08], [dr.x1 - dr.x0, dr.y1 - dr.y0, 0.05], "#1E4656");
  for (let k = 0; k < 3; k++) m.quad("room1", [dcx - 0.18 + k * 0.12, 1.35 + k * 0.16, FZ - 0.054], 0.08, 0.12, "#FFFFFF", [0.3, 0.3, 0.7, 0.7]);
  m.sph("metal", [dr.x1 - 0.1, 1.0, FZ - 0.03], 0.03, "#C8A65A", { seg: 10 });
  m.quad("room1", [(FW.side.x0 + FW.side.x1) / 2, 1.19, FZ - 0.07], FW.side.x1 - FW.side.x0, 2.0, "#FFFFFF", [0.2, 0, 0.8, 1]);
  for (const x of [dr.x0 - 0.03, dr.x1 + 0.03, FW.side.x1 + 0.03]) m.box("trim", [x, 1.2, FZ + 0.01], [0.07, 2.08, 0.06], "#D8D2C4");
  m.box("trim", [(dr.x0 + FW.side.x1) / 2, 2.24, FZ + 0.01], [FW.side.x1 - dr.x0 + 0.14, 0.08, 0.06], "#D8D2C4");
  // the porch slab, the step, the porch lamp (a coach lantern, lit)
  m.box("concrete", [-2.9, 0.09, FZ + 0.55], [2.4, 0.18, 1.1], "#9098A4", { metric: true });
  m.box("bulb", [-3.75, 1.85, FZ + 0.08], [0.12, 0.2, 0.12], "#FFE0B0");
  m.box("metal", [-3.75, 1.97, FZ + 0.08], [0.16, 0.04, 0.16], "#1A1E24"); m.box("metal", [-3.75, 1.74, FZ + 0.08], [0.14, 0.03, 0.14], "#1A1E24");
  m.glow([-3.75, 1.85, FZ + 0.16], "#FFC98A", 0.9);
  // ── the carport: its concrete floor, the storage wall at the back with two plywood doors, the soffit, the front beam
  const [c0, c1] = P.carport;
  m.box("bb", [(c0 + c1) / 2, WH / 2, -2.1], [c1 - c0, WH, 0.2], "#D9CDB4", { metric: true });
  for (let k = 0; k < 2; k++) { m.box("paint", [c0 + 0.8 + k * 1.4, 1.1, -1.99], [1.2, 1.9, 0.03], "#C9BFA8"); m.box("metal", [c0 + 1.3 + k * 1.4, 1.1, -1.97], [0.03, 0.12, 0.03], "#2A2E34"); }
  m.box("trim", [(c0 + c1) / 2, 2.62, 0.95], [c1 - c0, 0.04, 6.1], "#C4BCAC");
  m.box("wood", [(c0 + c1) / 2, 2.48, FZ - 0.05], [c1 - c0, 0.24, 0.2], "#B8A890", { metric: true });
  // ── the garage: front wall round the door, side walls, the drywall inside, the ceiling, the floor slab, the door up under the ceiling
  const [g0, g1] = P.garage, [dx0, dx1, dh] = P.gDoor;
  wallHoles(m, "bb", g0, g1, 0, WH, FZ - 0.1, 0.2, [{ x0: dx0, x1: dx1, y0: -1, y1: dh }], "#D9CDB4");
  m.box("bb", [g0 + 0.1, WH / 2, (FZ - 2.0) / 2], [0.2, WH, FZ + 2.0], "#D9CDB4", { metric: true });
  m.box("bb", [g1 - 0.1, WH / 2, (FZ + BZ) / 2], [0.2, WH, FZ - BZ], "#D9CDB4", { metric: true });
  m.box("concrete", [g1 + 0.02, 0.09, (FZ + BZ) / 2], [0.2, 0.2, FZ - BZ + 0.05], "#8A929E", { metric: true });
  // (the drywall is tinted down: the environment light reaches an interior as if it were outdoors, so a real garage's dimness is in the albedo)
  m.box("dry", [g0 + 0.21, 1.35, (FZ - 0.2 + P.gBack) / 2], [0.02, 2.5, FZ - 0.2 - P.gBack], "#8E8A82", { metric: true });
  m.box("dry", [g1 - 0.21, 1.35, (FZ - 0.2 + P.gBack) / 2], [0.02, 2.5, FZ - 0.2 - P.gBack], "#8E8A82", { metric: true });
  m.box("dry", [(g0 + g1) / 2, 1.35, P.gBack - 0.01], [g1 - g0 - 0.4, 2.5, 0.02], "#9A968E", { metric: true });
  m.box("dry", [(g0 + g1) / 2, 2.62, (FZ - 0.2 + P.gBack) / 2], [g1 - g0 - 0.4, 0.04, FZ - 0.2 - P.gBack], "#6E6C68", { metric: true });
  m.box("dry", [(g0 + g1) / 2, (dh + 2.6) / 2, FZ - 0.21], [g1 - g0 - 0.4, 2.6 - dh, 0.02], "#7A7670", { metric: true });
  m.box("gfloor", [(g0 + g1) / 2, 0.025, (FZ + P.gBack) / 2], [g1 - g0 - 0.38, 0.15, FZ - P.gBack], "#A8A6A0", { metric: true });
  // the door jambs (trim), the raised sectional door lying under the ceiling on its tracks, the torsion bar over the opening
  for (const x of [dx0 - 0.04, dx1 + 0.04]) m.box("trim", [x, dh / 2, FZ + 0.01], [0.08, dh, 0.06], "#D8D2C4");
  m.box("trim", [(dx0 + dx1) / 2, dh + 0.04, FZ + 0.01], [dx1 - dx0 + 0.16, 0.08, 0.06], "#D8D2C4");
  m.box("paint", [(dx0 + dx1) / 2, 2.4, FZ - 1.3], [dx1 - dx0 - 0.04, 0.04, 2.15], "#D6D0C2");
  for (let k = 0; k < 4; k++) m.box("paint", [(dx0 + dx1) / 2, 2.377, FZ - 0.33 - k * 0.54], [dx1 - dx0 - 0.06, 0.008, 0.02], "#A8A296");
  for (const x of [dx0 + 0.02, dx1 - 0.02]) m.box("metal", [x, 2.42, FZ - 1.4], [0.03, 0.06, 2.8], "#7A828E");
  m.cyl("metal", [(dx0 + dx1) / 2, 2.3, FZ - 0.28], 0.02, dx1 - dx0, "#4A525E", { r: [0, 0, Math.PI / 2], seg: 8 });
  // ── inside the garage: the pegboard over the bench with tools hung on it, the workbench, shelves on the side wall with boxes and
  //    paint cans, a coiled hose, a broom, a step ladder, a water heater in the corner
  const B = BENCH;
  m.box("peg", [(B.x0 + B.x1) / 2, 1.52, P.gBack + 0.012], [B.x1 - B.x0, 1.0, 0.01], "#B8B0A4", { metric: true });
  m.box("wood", [(B.x0 + B.x1) / 2, B.top - 0.025, (B.z0 + B.z1) / 2], [B.x1 - B.x0, 0.05, B.z1 - B.z0], "#C9A880", { metric: true });
  m.box("wood", [(B.x0 + B.x1) / 2, B.top - 0.09, B.z1 - 0.02], [B.x1 - B.x0, 0.08, 0.03], "#9A7C5C");
  for (const x of [B.x0 + 0.05, B.x1 - 0.05]) for (const z of [B.z0 + 0.05, B.z1 - 0.05]) m.box("wood", [x, (B.top - 0.05 + 0.1) / 2, z], [0.07, B.top - 0.15, 0.07], "#8A6C4E");
  m.box("wood", [(B.x0 + B.x1) / 2, 0.3, (B.z0 + B.z1) / 2], [B.x1 - B.x0 - 0.04, 0.025, B.z1 - B.z0 - 0.04], "#9A7C5C");
  // under the bench: a steel toolbox, two paint cans, a cardboard box
  m.box("metal", [B.x0 + 0.35, 0.43, -0.7], [0.5, 0.24, 0.24], "#8A2A22"); m.box("metal", [B.x0 + 0.35, 0.56, -0.7], [0.12, 0.02, 0.03], "#2A2E34");
  for (let k = 0; k < 2; k++) m.cyl("metal", [B.x0 + 0.85 + k * 0.2, 0.41, -0.72], 0.085, 0.2, k ? "#C8CCD0" : "#B9BEC4", { seg: 16 });
  m.box("paint", [B.x1 - 0.3, 0.46, -0.68], [0.38, 0.3, 0.4], "#A88A62");
  // the tools on the pegboard: a hand saw, a hammer, wrenches in a row, a coil of extension cord, a level, a square
  m.box("metal", [B.x0 + 0.35, 1.55, P.gBack + 0.03], [0.5, 0.13, 0.006], "#B8BEC6"); m.box("wood", [B.x0 + 0.13, 1.55, P.gBack + 0.035], [0.1, 0.12, 0.02], "#7A4A2A");
  m.box("wood", [B.x0 + 0.80, 1.6, P.gBack + 0.03], [0.03, 0.32, 0.025], "#8A5A34"); m.box("metal", [B.x0 + 0.80, 1.77, P.gBack + 0.035], [0.12, 0.04, 0.03], "#2A2E34");
  for (let k = 0; k < 6; k++) m.box("metal", [B.x0 + 1.00 + k * 0.07, 1.62 - k * 0.012, P.gBack + 0.03], [0.022, 0.18 + k * 0.025, 0.008], "#A9B0BA");
  m.add("metal", new THREE.TorusGeometry(0.14, 0.025, 8, 20), new THREE.Matrix4().makeTranslation(B.x0 + 0.40, 1.85, P.gBack + 0.05), "#C88A2A");
  m.box("metal", [B.x0 + 1.20, 1.9, P.gBack + 0.03], [0.6, 0.05, 0.02], "#C8A43A");
  m.box("metal", [B.x0 + 0.60, 1.2, P.gBack + 0.03], [0.3, 0.03, 0.006], "#9AA2AC"); m.box("metal", [B.x0 + 0.45, 1.3, P.gBack + 0.03], [0.03, 0.2, 0.006], "#9AA2AC");
  // the side-wall shelves (right wall, toward the door): steel uprights, three shelves, boxes, cans, a lantern
  for (const z of [0.6, 2.2]) m.box("metal", [g1 - 0.24, 1.0, z], [0.04, 2.0, 0.04], "#6A727E");
  for (const y of [0.45, 1.1, 1.75]) m.box("metal", [g1 - 0.45, y, 1.4], [0.42, 0.025, 1.7], "#7A828E");
  for (let k = 0; k < 9; k++) { const y = [0.45, 1.1, 1.75][k % 3] + 0.0125, z = 0.75 + Math.floor(k / 3) * 0.5 + rnd(k) * 0.1, hgt = 0.2 + rnd(k + 2) * 0.22; m.box("paint", [g1 - 0.45, y + hgt / 2, z], [0.36, hgt, 0.34 + rnd(k + 5) * 0.08], ["#A88A62", "#B89A70", "#8E7452", "#C2A880"][k % 4]); }
  for (let k = 0; k < 3; k++) m.cyl("metal", [g1 - 0.42, 1.1 + 0.0125 + 0.09, 2.05 + k * 0.0], 0.07, 0.18, "#C0C6CC", { seg: 12 });
  m.add("metal", new THREE.TorusGeometry(0.28, 0.035, 8, 24), new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(g1 - 0.27, 1.45, 3.2), "#2E5A36");
  // REV1 detail: a 10-speed bicycle against the left wall (two spoked wheels, the frame, bars, saddle), a rake and a shovel by the door,
  //   a transistor radio and a coffee can of screwdrivers on the bench, a fire extinguisher on its hook
  { const bx = g0 + 0.32, bz = 2.55, rw = 0.33;
    for (const dz of [-0.52, 0.52]) { m.add("metal", new THREE.TorusGeometry(rw, 0.018, 6, 28), new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(bx, rw + 0.1, bz + dz), "#1A1C20");
      for (let k = 0; k < 12; k++) m.box("metal", [bx, rw + 0.1, bz + dz], [0.003, 2 * rw - 0.02, 0.003], "#B8C0CA", { r: [k / 12 * Math.PI, 0, 0] }); }
    m.box("metal", [bx, 0.62, bz], [0.025, 0.025, 0.62], "#2E5A8A", { r: [0.12, 0, 0] }); m.box("metal", [bx, 0.5, bz + 0.18], [0.025, 0.5, 0.025], "#2E5A8A", { r: [-0.35, 0, 0] });
    m.box("metal", [bx, 0.45, bz - 0.22], [0.022, 0.45, 0.022], "#2E5A8A", { r: [0.5, 0, 0] }); m.box("metal", [bx, 0.82, bz - 0.12], [0.06, 0.04, 0.2], "#1A1C20");
    m.box("metal", [bx, 0.86, bz + 0.42], [0.42, 0.022, 0.022], "#C8CED6"); }
  m.box("wood", [g1 - 0.3, 0.75, 3.4], [0.03, 1.5, 0.03], "#9A7C5C", { r: [0.08, 0, 0.06] }); m.box("metal", [g1 - 0.3, 0.06, 3.36], [0.36, 0.03, 0.06], "#5A626E");
  m.box("wood", [g1 - 0.3, 0.75, 3.7], [0.03, 1.4, 0.03], "#9A7C5C", { r: [-0.06, 0, 0.05] }); m.box("metal", [g1 - 0.3, 0.12, 3.72], [0.2, 0.26, 0.02], "#6A727E");
  m.box("paint", [BENCH.x1 - 0.22, BENCH.top + 0.07, BENCH.z0 + 0.14], [0.24, 0.14, 0.08], "#2A2A2E"); m.box("metal", [BENCH.x1 - 0.26, BENCH.top + 0.07, BENCH.z0 + 0.181], [0.12, 0.08, 0.004], "#C8CED6");
  m.cyl("metal", [BENCH.x1 - 0.12, BENCH.top + 0.155, BENCH.z0 + 0.12], 0.004, 0.12, "#C8CED6", { seg: 5, r: [0.3, 0, 0] });
  m.cyl("metal", [BENCH.x0 + 0.18, BENCH.top + 0.06, BENCH.z0 + 0.12], 0.05, 0.12, "#B8BEC6", { seg: 14 });
  for (let k = 0; k < 5; k++) m.cyl("paint", [BENCH.x0 + 0.16 + (k % 3) * 0.02, BENCH.top + 0.15, BENCH.z0 + 0.1 + Math.floor(k / 3) * 0.03], 0.006, 0.12, ["#C83A2A", "#E8C040", "#2A5A9A"][k % 3], { seg: 6 });
  m.cyl("paint", [g0 + 0.35, 0.3, 3.62], 0.07, 0.45, "#B82A2A", { seg: 14 });
  // the water heater in the back-left corner, its flue, and a step ladder against the left wall
  m.cyl("paint", [g0 + 0.55, 0.85, P.gBack + 0.4], 0.27, 1.5, "#D8D6CE", { seg: 20 }); m.cyl("metal", [g0 + 0.55, 1.95, P.gBack + 0.4], 0.06, 0.8, "#9AA2AC", { seg: 10 });
  m.box("wood", [g0 + 0.3, 0.95, 1.4], [0.06, 1.8, 0.5], "#9A7C5C", { r: [0.12, 0, 0] });
  // ── ground: the lawn (front, back, the parkway), the drive, the walk, the sidewalk, the kerb and the gutter, the street, the far side
  m.box("lawn", [0, -0.05, (P.kerb - 50) / 2], [120, 0.1, P.kerb + 50], "#FFFFFF", { metric: true });
  m.box("concrete", [(c0 + g1) / 2 - 0.1, 0.02, (FZ + P.sidewalk[0]) / 2], [g1 - c0 + 0.2, 0.06, P.sidewalk[0] - FZ], "#9AA2AE", { metric: true });
  m.box("concrete", [(c0 + c1) / 2, 0.02, (-2.0 + FZ) / 2], [c1 - c0, 0.06, FZ + 2.0], "#8E96A2", { metric: true });
  m.box("concrete", [(c0 + g1) / 2 - 0.1, 0.022, (P.sidewalk[1] + P.kerb) / 2], [g1 - c0 + 0.2, 0.06, P.kerb - P.sidewalk[1]], "#9AA2AE", { metric: true });
  m.box("concrete", [(P.walk[0] + P.walk[1]) / 2, 0.025, (FZ + 1.1 + P.sidewalk[0]) / 2], [P.walk[1] - P.walk[0], 0.06, P.sidewalk[0] - FZ - 1.1], "#9AA2AE", { metric: true });
  m.box("concrete", [0, 0.035, (P.sidewalk[0] + P.sidewalk[1]) / 2], [120, 0.08, P.sidewalk[1] - P.sidewalk[0]], "#A3ABB6", { metric: true });
  m.box("concrete", [0, -0.02, P.kerb + 0.08], [120, 0.24, 0.16], "#A8B0BA", { metric: true });
  m.box("concrete", [0, -0.135, P.kerb + 0.36], [120, 0.03, 0.44], "#8A929C", { metric: true });
  m.box("asphalt", [0, -0.16, (P.kerb + 0.58 + P.street[1]) / 2], [120, 0.04, P.street[1] - P.kerb - 0.58], "#FFFFFF", { metric: true });
  m.box("concrete", [0, -0.02, P.street[1] + 0.08], [120, 0.24, 0.16], "#A8B0BA", { metric: true });
  m.box("lawn", [0, -0.05, P.street[1] + 25], [120, 0.1, 50], "#E8F0EC", { metric: true });
  // the shrubs along the foundation (junipers, a pittosporum by the door), a small ornamental tree on the lawn
  // the shrubs along the foundation and by the drive (dense foliage bushes: REV1 "the bush on the left")
  [[-8.6, 4.55, 0.55, 0.5], [-7.4, 4.5, 0.5, 0.45], [-6.0, 4.55, 0.55, 0.5], [-4.8, 4.5, 0.45, 0.42], [-3.95, 4.6, 0.4, 0.5], [2.85, 4.55, 0.42, 0.55], [P.x0 - 0.55, 1.5, 0.6, 0.6]].forEach(([x, z, r, h], i) => bush(m, x, z, r, h, r * 0.85, 300 + i * 7));
  m.cyl("wood", [-7.2, 1.0, 7.2], 0.07, 2.0, "#4A3A2E", { seg: 8 });
  bush(m, -7.2, 7.2, 1.3, 0.9, 1.2, 391, 1.7, ["#2A4A46", "#325450", "#264240", "#2E5046"]);
};
// ── REV2 (Timur: "make the bush a bit more detailed on second 47"): the DETAILED shrubs seen round the mailbox and the garage corner —
//    real branching, dense leaf sprays in varied greens, dead twigs, a mulch bed at the foot (d_shrub.tsx)
export const SHRUBS = [[P.garage[1] + 0.45, 4.35, 0.58, 0.72, 11], [P.garage[1] + 0.5, 2.7, 0.52, 0.66, 23], [10.36, 10.02, 0.33, 0.62, 37], [11.34, 9.99, 0.29, 0.52, 41]];
const buildShrubs = (m) => {
  SHRUBS.forEach(([x, z, r, h, seed], i) => shrub(m, x, z, r, h, seed, { mulch: i < 2, rz: i < 2 ? r * 0.9 : Math.min(0.36, r * 0.9) }));
  // the mailbox's planting bed in the parkway: one elliptical ring of bark mulch round the post (its top 22 mm up)
  m.add("mulch", new THREE.CylinderGeometry(1, 1, 0.022, 36), new THREE.Matrix4().compose(new THREE.Vector3(MBX.x, 0.011, MBX.z - 0.06), new THREE.Quaternion(), new THREE.Vector3(1.0, 1, 0.4)), "#FFFFFF");
  for (let k = 0; k < 40; k++) { const a = rnd(k + 70) * Math.PI * 2, r = 0.2 + rnd(k + 71) * 0.72; m.box("mulch", [MBX.x + Math.cos(a) * r, 0.026, MBX.z - 0.06 + Math.sin(a) * r * 0.38], [0.03 + rnd(k + 72) * 0.03, 0.008, 0.014], "#D8C8B8", { r: [0, rnd(k + 73) * 3, 0.15] }); }
};
// ── the ROOF (one long gable over house, carport and garage): shingle slopes, ridge cap, fascia, soffits, gable-end stucco ─────────
const buildRoof = (m) => {
  const { wallH: WH, front: FZ, back: BZ, ridgeZ: RZ, pitch: k, eave: E, gable: G } = P;
  const xa = P.x0 - G, xb = P.x1 + G, L = xb - xa, xc = (xa + xb) / 2, th = Math.atan(k), ry = ridgeY;
  for (const [z0, sgn] of [[FZ + E, 1], [BZ - E, -1]]) {
    const run = Math.abs(z0 - RZ), len = Math.hypot(run, run * k) + 0.06, zc = (z0 + RZ) / 2, yc = ry - (run * k) / 2;
    const nx = [0, Math.cos(th), sgn * Math.sin(th)];
    m.box("shingle", [xc, yc + nx[1] * 0.06, zc + nx[2] * 0.06], [L, 0.1, len], "#C8CCD2", { metric: true, r: [sgn * th, 0, 0] });
    m.box("wood", [xc, ry - run * k - 0.04, z0 + sgn * 0.01], [L, 0.2, 0.04], "#D8D2C4");   // the fascia board at the eave
  }
  m.box("shingle", [xc, ry + 0.11, RZ], [L, 0.06, 0.34], "#B4B8C0", { metric: true });   // the ridge cap
  // the soffits under the front and back eaves (level, from the wall to the fascia), the rake boards on the gable overhangs
  const sy = WH - E * k - 0.05;
  m.box("trim", [(P.x0 + P.x1) / 2, sy, FZ + E / 2 - 0.01], [P.x1 - P.x0 + 0.02, 0.03, E - 0.02], "#C9C2B2");
  m.box("trim", [(P.x0 + P.x1) / 2, sy, BZ - E / 2 + 0.01], [P.x1 - P.x0 + 0.02, 0.03, E - 0.02], "#C9C2B2");
  // the gable ends (stucco triangles above the plate line) at both ends
  for (const x of [P.x0 - 0.21, P.x1 + 0.01]) {
    m.tri("stucco", [x, WH - 0.02, FZ], [x, WH - 0.02, BZ], [x, ry - 0.02, RZ], "#D4C8B2");
    for (const [z0] of [[FZ + E], [BZ - E]]) {
      const run = Math.abs(z0 - RZ), len = Math.hypot(run, run * k), sgn = z0 > RZ ? 1 : -1;
      m.box("wood", [x === P.x0 - 0.21 ? xa + 0.02 : xb - 0.02, ry - (run * k) / 2 - 0.06, (z0 + RZ) / 2], [0.04, 0.2, len], "#D8D2C4", { r: [sgn * th, 0, 0] });
    }
  }
  // a gable vent (louvred) in each end
  for (const x of [P.x0 - 0.23, P.x1 + 0.03]) for (let i = 0; i < 6; i++) m.box("trim", [x, 3.1 + i * 0.07, RZ], [0.02, 0.025, 0.6 - i * 0.06], "#5A626E");
  // a TV antenna on the roof (1970s), its mast and boom
  m.cyl("metal", [-4.5, ry + 1.0, RZ - 0.3], 0.02, 2.0, "#8A929E", { seg: 6 });
  m.cyl("metal", [-4.5, ry + 1.9, RZ - 0.3], 0.012, 1.6, "#8A929E", { seg: 5, r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 6; i++) m.cyl("metal", [-4.5, ry + 1.9, RZ - 0.95 + i * 0.26], 0.007, 0.5 + i * 0.12, "#8A929E", { seg: 4, r: [0, 0, Math.PI / 2] });
};
// ── the neighbours (simple ranch blocks in the fog, a lit window each) ─────────────────────────────────────────────────────────
const buildNeighbours = (m) => {
  for (const [x, w, d, c, z] of [[-27, 14, 9, "#C9C0AE", -1], [28, 15, 9, "#B8BEC6", -0.5], [-6, 16, 9, "#C2BAA8", 33], [20, 14, 9, "#B4B0A4", 34]]) {
    const back = z > 20;
    m.box("bb", [x, 1.4, z], [w, 2.8, d], c, { metric: true });
    const th = Math.atan(0.27), run = d / 2 + 0.6;
    for (const sg of [1, -1]) m.box("shingle", [x, 2.8 + run * 0.27 / 2 + 0.05, z + sg * run / 2], [w + 1, 0.1, Math.hypot(run, run * 0.27)], "#C0C4CA", { metric: true, r: [sg * th, 0, 0] });
    const fz = back ? z - d / 2 - 0.01 : z + d / 2 + 0.01, ry2 = back ? Math.PI : 0;
    m.quad(rnd(x) < 0.5 ? "room1" : "room0", [x - w * 0.2, 1.6, fz], 2.4, 1.2, "#FFFFFF", [0, 0, 1, 1], { ry: ry2 });
    m.quad("darkwin", [x + w * 0.25, 1.6, fz], 1.4, 1.0, "#FFFFFF", [0, 0, 1, 1], { ry: ry2 });
  }
};

// ── the FAN PALMS behind the roof (Washingtonia: a tall slim trunk with its skirt of dead fronds, a crown of fan leaves) ─────────────
const fanTex = () => canvasTex("d_fan", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.95;
  for (let k = 0; k < 44; k++) {
    const a = Math.PI * (0.06 + 0.88 * k / 43), len = h * (0.78 + rnd(k) * 0.12);
    const ex = cx + Math.cos(a) * len, ey = cy - Math.sin(a) * len;
    c.strokeStyle = k % 2 ? "rgba(40,70,64,1)" : "rgba(52,84,76,1)"; c.lineWidth = 9; c.lineCap = "round";
    c.beginPath(); c.moveTo(cx, cy); c.quadraticCurveTo(cx + Math.cos(a) * len * 0.6, cy - Math.sin(a) * len * 0.6 + 10, ex, ey + 18 + rnd(k + 3) * 20); c.stroke();
  }
});
const Palm = ({ x, z, h, seed }) => {
  const g = useMemo(() => {
    const grp = new THREE.Group();
    const trunkM = std("#5E5448", 0.95), skirtM = std("#4E4236", 1), leafM = new THREE.MeshStandardMaterial({ map: fanTex(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8, color: "#9AB8B0" });
    const lean = (rnd(seed) - 0.5) * 0.08;
    const trunk = new THREE.CylinderGeometry(0.2, 0.32, h, 10, 8); trunk.translate(0, h / 2, 0);
    { const P2 = trunk.attributes.position; for (let i = 0; i < P2.count; i++) { const y = P2.getY(i); P2.setX(i, P2.getX(i) + lean * y * y / h); } trunk.computeVertexNormals(); }
    grp.add(new THREE.Mesh(trunk, trunkM));
    const topX = lean * h;
    // the skirt of dead fronds hanging under the crown: a shaggy, tapering sleeve (its rim ragged)
    const skirt = new THREE.CylinderGeometry(0.85, 0.3, 2.6, 16, 4, true);
    { const P2 = skirt.attributes.position; for (let i = 0; i < P2.count; i++) { const k = 1 + (rnd(seed * 7 + i) - 0.5) * 0.35; P2.setX(i, P2.getX(i) * k); P2.setZ(i, P2.getZ(i) * k); } skirt.computeVertexNormals(); }
    const sk = new THREE.Mesh(skirt, skirtM); sk.position.set(topX, h - 1.15, 0); grp.add(sk);
    // the crown: ~30 fan leaves on their stalks, spread all round and drooping by different amounts, each turned a little on its own
    const fan = new THREE.PlaneGeometry(3.0, 3.0); fan.translate(0, 1.6, 0);
    for (let k = 0; k < 30; k++) {
      const a = (k / 30) * Math.PI * 2 * 3.1 + rnd(seed + k) * 0.5, up = k < 8 ? 0.25 + rnd(seed + k) * 0.3 : 0.75 + rnd(seed + k * 3) * 0.85;
      const mm = new THREE.Mesh(fan, leafM); mm.position.set(topX, h + 0.05, 0); mm.userData.noShadow = true;   // (an alpha-tested leaf would cast its whole quad)
      mm.rotation.order = "YXZ"; mm.rotation.y = a; mm.rotation.x = -up; mm.rotation.z = (rnd(seed + k * 5) - 0.5) * 0.9; grp.add(mm);
    }
    grp.position.set(x, 0, z);
    return grp;
  }, [x, z, h, seed]);
  return <primitive object={g} />;
};

// ── the cobra-head MERCURY STREET LAMP by the mailbox (bluish white: the world's blue) ───────────────────────────────────────────
const StreetLamp = ({ at = [12.6, 0, 10.35], light = true }) => {
  const M = useMemo(() => ({ pole: std("#8A929C", 0.5, 0.6), head: std("#9AA2AC", 0.4, 0.6), lens: new THREE.MeshBasicMaterial({ color: "#E4F0FF", toneMapped: false }) }), []);
  const [x, , z] = at, H = 7.4;
  return (
    <group>
      <mesh position={[x, H / 2, z]} material={M.pole}><cylinderGeometry args={[0.07, 0.12, H, 12]} /></mesh>
      <mesh position={[x, H - 0.1, z + 0.9]} rotation-x={Math.PI / 2 - 0.12} material={M.pole}><cylinderGeometry args={[0.04, 0.05, 1.9, 8]} /></mesh>
      <mesh position={[x, H + 0.0, z + 1.9]} material={M.head}><boxGeometry args={[0.34, 0.16, 0.7]} /></mesh>
      <mesh position={[x, H - 0.085, z + 1.95]} rotation-x={Math.PI / 2} material={M.lens} userData={{ noShadow: true }}><planeGeometry args={[0.26, 0.5]} /></mesh>
      <Glow position={[x, H - 0.2, z + 1.95]} size={2.2} color="#CFE2FF" opacity={0.55} />
      {light && <pointLight position={[x, H - 0.4, z + 1.9]} color="#D4E4FF" intensity={38} distance={18} decay={2} />}
      {!light && <mesh position={[x, 0.012, z + 1.6]} rotation-x={-Math.PI / 2} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[7, 6]} /><meshBasicMaterial map={poolTex()} color="#BFD6FF" transparent opacity={0.08} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
    </group>
  );
};

// ── the garage's CAGE WORK LIGHT on its cord from a ceiling hook (warm practical) ───────────────────────────────────────────────
const CageLamp = () => {
  const M = useMemo(() => ({ wire: std("#2A2E34", 0.5, 0.6), cord: std("#1A1A1A", 0.7), bulb: new THREE.MeshBasicMaterial({ color: "#FFE9C4", toneMapped: false }), hood: std("#C8A43A", 0.5, 0.3) }), []);
  const [x, y, z] = LAMP_AT, cordL = 2.6 - y - 0.12;
  return (
    <group>
      <mesh position={[x, y + 0.12 + cordL / 2, z]} material={M.cord}><cylinderGeometry args={[0.004, 0.004, cordL, 6]} /></mesh>
      <mesh position={[x, y + 0.1, z]} material={M.hood}><cylinderGeometry args={[0.03, 0.07, 0.06, 14, 1, true]} /></mesh>
      <mesh position={[x, y + 0.13, z]} material={M.wire}><cylinderGeometry args={[0.022, 0.022, 0.05, 10]} /></mesh>
      <mesh position={[x, y, z]} material={M.bulb} userData={{ noShadow: true }}><sphereGeometry args={[0.032, 14, 10]} /></mesh>
      {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2; return <mesh key={k} position={[x + Math.cos(a) * 0.065, y - 0.01, z + Math.sin(a) * 0.065]} material={M.wire}><cylinderGeometry args={[0.0025, 0.0025, 0.17, 4]} /></mesh>; })}
      {[0.06, -0.07].map((dy) => <mesh key={dy} position={[x, y + dy, z]} rotation-x={Math.PI / 2} material={M.wire}><torusGeometry args={[0.066, 0.003, 4, 18]} /></mesh>)}
      <Glow position={[x, y, z]} size={0.9} color="#FFD49A" opacity={0.75} />
      <pointLight position={[x, y - 0.03, z]} color="#FFD7A0" intensity={3.2} distance={3.6} decay={2} />
    </group>
  );
};

// ── the bench top: the amendment (typed page), a ballpoint pen, a coffee mug, a pencil, a tape measure ─────────────────────────────
const BenchTop = () => {
  const M = useMemo(() => {
    const top = new THREE.MeshStandardMaterial({ map: amendTex(), roughness: 0.82 }), e = std("#E6DFCB", 0.9, 0);
    return { page: [e, e, top, e, e, e], pen: std("#1E3A78", 0.35, 0.2), penTip: std("#C8CCD2", 0.3, 0.9), mug: std("#2F5E9A", 0.35, 0.05), coffee: std("#2A1A10", 0.2), pencil: std("#D8A82A", 0.6), tape: std("#C8A43A", 0.4, 0.3), clip: std("#C8CED6", 0.25, 1) };
  }, []);
  const [px, py, pz] = PAGE_AT;
  return (
    <group>
      <mesh position={[px, py, pz]} rotation-y={0.02} material={M.page}><boxGeometry args={[AMEND.w, 0.0004, AMEND.h]} /></mesh>
      {/* REV1 detail: a paper clip on the page's top-left corner (a bent wire loop over the edge) */}
      <group position={[px - AMEND.w / 2 + 0.03, py + 0.0009, pz - AMEND.h / 2 + 0.012]} rotation-y={0.3}>
        <mesh rotation-x={Math.PI / 2} material={M.clip}><torusGeometry args={[0.006, 0.0007, 6, 20, Math.PI]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.006, 0, 0.012]} rotation-x={Math.PI / 2} material={M.clip}><cylinderGeometry args={[0.0007, 0.0007, 0.024, 6]} /></mesh>)}
      </group>
      <group position={[px + 0.17, BENCH.top + 0.006, pz + 0.04]} rotation-y={0.5}>
        <mesh rotation-z={Math.PI / 2} material={M.pen}><cylinderGeometry args={[0.0045, 0.0045, 0.14, 10]} /></mesh>
        <mesh position={[0.077, 0, 0]} rotation-z={-Math.PI / 2} material={M.penTip}><coneGeometry args={[0.0045, 0.014, 10]} /></mesh>
      </group>
      <group position={[px - 0.3, BENCH.top, pz - 0.12]}>
        <mesh position={[0, 0.048, 0]} material={M.mug}><cylinderGeometry args={[0.04, 0.038, 0.095, 18]} /></mesh>
        <mesh position={[0, 0.088, 0]} rotation-x={-Math.PI / 2} material={M.coffee}><circleGeometry args={[0.035, 16]} /></mesh>
        <mesh position={[0.045, 0.05, 0]} material={M.mug}><torusGeometry args={[0.022, 0.006, 6, 12]} /></mesh>
      </group>
      <mesh position={[px - 0.05, BENCH.top + 0.004, pz + 0.21]} rotation={[0, -0.3, Math.PI / 2]} material={M.pencil}><cylinderGeometry args={[0.0035, 0.0035, 0.17, 6]} /></mesh>
      <mesh position={[px + 0.38, BENCH.top + 0.02, pz - 0.15]} material={M.tape}><cylinderGeometry args={[0.032, 0.032, 0.04, 16]} /></mesh>
    </group>
  );
};

// ── the MAIL on the open door (exit): the envelope (typed to Mr. Ronald G. Wayne, opened), the $800 check sliding out of it onto the door,
//   then the $1,500 check coming out of the box over them and settling beyond, on the bare door. Door-local frame (the open door
//   lying level): y up, z out from the hinge; the door's inner face is at y = 0.0017 (d_mailbox), the box's floor lining at 0.002.
//   Every rest height is computed from the surface under it (things come to rest ON surfaces).
export const DOOR_FACE = 0.0017;
export const MAIL = { env: 0.055, c800: [0.055, 0.138], c1500: [-0.11, 0.213] };   // centres along the door (z), start → rest
export const Mail = ({ c800 = 0, c1500 = 0 }) => {
  // REV1 (Timur: "when it zooms out, the text kind of slips … it moves on the paper"): nothing slides across paper any more. The $800
  // check lies on the door beside the opened envelope from the first frame; the $1,500 check is LAID down from above on "$1,500" and
  // settles flat — every printed face moves only with its own sheet.
  const env = useMemo(() => { const top = new THREE.MeshStandardMaterial({ map: envTex(), roughness: 0.85 }), e = std("#E4E6E4", 0.9, 0); return [e, e, top, e, e, e]; }, []);
  const ET = 0.0012, envY = DOOR_FACE + ET / 2 + 0.0001;
  const rest = DOOR_FACE + 0.00015 + 0.0001;
  const e = Math.max(0, Math.min(1, c1500)), drop = (1 - e) * (1 - e);
  return (
    <group>
      <mesh position={[0.006, envY, MAIL.env]} rotation-y={0.035} material={env}><boxGeometry args={[ENV.w, ET, ENV.h]} /></mesh>
      <Check which="800" position={[0.004, rest, MAIL.c800[1]]} rotation={[0, 0.02, 0]} />
      {c1500 > 0 && <Check which="1500" fade={Math.min(1, e / 0.5) ** 2 * (3 - 2 * Math.min(1, e / 0.5))} position={[-0.004, rest + 0.11 * drop, MAIL.c1500[1] + 0.02 * drop]} rotation={[0.25 * drop * Math.sin(e * 9), -0.025 + 0.2 * drop, 0.12 * drop]} />}
    </group>
  );
};

// ── the fake contact shadows (where the key's real shadow can't reach) ───────────────────────────────────────────────────────────
const buildShade = (s) => {
  const [kx, kz] = keyDir(HOUSE_KEY);
  // the wall feet along the front (on the lawn / drive), the planter, the porch
  s.edge([(P.x0 + P.carport[0]) / 2, 0.012, P.front + 0.02], [1, 0, 0], [0, 0, 1], P.carport[0] - P.x0, 0.9, 0.45);
  s.edge([0.5, 0.012, P.front + 0.8], [1, 0, 0], [0, 0, 1], 4.4, 0.5, 0.4);
  s.edge([P.garage[1] + 0.02, 0.012, (P.front + P.back) / 2], [0, 0, 1], [1, 0, 0], P.front - P.back, 1.1, 0.45);
  // the car on the carport floor, under it (a soft dark pool), its tyres
  s.floor("rect", [4.7 + kx * 0.1, 0.053, 0.9 + kz * 0.1], 2.3, 5.4, 0, 0.62);
  // the garage: the slot machine's stand, the bench, the water heater, the shelves (warm lamp → shadows fall away from LAMP_AT)
  s.floor("rect", [SLOT_AT[0] + 0.04, 0.103, SLOT_AT[2] - 0.02], 0.66, 0.58, 0, 0.6);
  s.floor("rect", [(BENCH.x0 + BENCH.x1) / 2 - 0.1, 0.103, (BENCH.z0 + BENCH.z1) / 2], BENCH.x1 - BENCH.x0 + 0.2, 0.8, 0, 0.5);
  s.floor("blob", [P.garage[0] + 0.55, 0.103, P.gBack + 0.4], 0.8, 0.8, 0, 0.55);
  s.edge([(P.garage[0] + P.garage[1]) / 2, 0.103, P.gBack + 0.005], [1, 0, 0], [0, 0, 1], P.garage[1] - P.garage[0] - 0.4, 0.5, 0.35);
  // REV2: the detailed shrubs' feet (a soft dark pool under each crown, offset away from the key)
  SHRUBS.forEach(([x, z, r]) => s.floor("blob", [x + kx * 0.12, 0.03, z + kz * 0.12], r * 2.3, r * 2.1, 0, 0.62));
  // the mailbox post, the street lamp's base
  s.floor("blob", [MBX.x + kx * 0.15, 0.005, MBX.z - 0.04 + kz * 0.15], 0.45, 0.4, 0, 0.55);
  s.floor("blob", [12.6, 0.005, 10.35], 0.5, 0.5, 0, 0.5);
  // the planter's foot, the porch slab's edge, the kerb's gutter line
  s.edge([-2.9, 0.012, P.front + 1.11], [1, 0, 0], [0, 0, 1], 2.4, 0.35, 0.35);
};
// warm light pooling from the lit windows onto the lawn/planter/walk, and from the garage onto the drive (additive, subtle)
const poolTex = () => canvasTex("d_pool", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(255,255,255,0.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const Pool = ({ p, w, d, o = 0.16, color = "#FFB46A" }) => (
  <mesh position={p} rotation-x={-Math.PI / 2} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[w, d]} /><meshBasicMaterial map={poolTex()} color={color} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
);

/** the whole set. mail = { door 0..1, c800 0..1, c1500 0..1 } (exit), reelSpin for the machine's reels (static here: it's dead) */
export const HouseSet = ({ f, mail = { door: 0, c800: 0, c1500: 0 } }) => {
  const set = useMemo(() => { const m = new Mesher(); buildHouse(m); buildRoof(m); buildHood(m); return m.build(houseMats()); }, []);
  const shrubs = useMemo(() => { const m = new Mesher(); buildShrubs(m); return m.build(shrubMats()); }, []);
  return (
    <group>
      <primitive object={set} />
      <primitive object={shrubs} />
      <Hills />
      <LivingRoom />
      {/* the sedan backed under the carport nose-first: its tail (badges, lamps, bumper) faces the street */}
      <group position={[4.7, 0.05, 1.1]} rotation-y={Math.PI / 2}><Car70 /></group>
      <group position={SLOT_AT}><SlotMachine reelSpin={0} /></group>
      <BenchTop />
      <CageLamp />
      <group position={[MBX.x, 0, MBX.z]}>
        <CurbMailbox postH={MBX.floor} doorOpen={mail.door} doorChildren={mail.door > 0.999 ? <Mail c800={mail.c800} c1500={mail.c1500} /> : null} />
      </group>
      <StreetLamp />
      <StreetLamp at={[-14, 0, 10.35]} light={false} />
      <StreetLamp at={[-40, 0, 10.35]} light={false} />
      <StreetLamp at={[38, 0, 10.35]} light={false} />
      <ShadeLayer build={buildShade} />
      {/* the lit windows' glow on the glass and onto the ground */}
      <Glow position={[0.5, 1.65, P.front + 0.1]} size={3.6} color="#FFB060" opacity={0.1} />
      <Glow position={[-7.5, 1.6, P.front + 0.1]} size={1.8} color="#FFB060" opacity={0.18} />
      <Pool p={[0.5, 0.56, P.front + 0.55]} w={4.0} d={1.0} o={0.12} />
      <Pool p={[0.5, 0.012, P.front + 2.0]} w={5.0} d={2.6} o={0.1} />
      <Pool p={[-3.3, 0.19, P.front + 0.6]} w={2.0} d={1.4} o={0.14} />
      <Pool p={[(P.gDoor[0] + P.gDoor[1]) / 2, 0.055, P.front + 1.2]} w={3.0} d={2.4} o={0.08} />
      <Pool p={[LAMP_AT[0], 0.104, LAMP_AT[2] + 0.2]} w={2.6} d={2.2} o={0.12} />
      <Pool p={[12.4, 0.07, 10.9]} w={6} d={5} o={0.07} color="#BFD6FF" />
    </group>
  );
};
