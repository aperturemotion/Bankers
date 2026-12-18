// @ts-nocheck
// ★ V40 REV2 builder D — the ENDING set again (the REV1 kitchen/candles scene is withdrawn): "At 92, Wayne relies on Social Security. He
//   says he doesn't regret leaving." On the porch: a round patio table in front of the lit window with a birthday card "92" standing
//   on it (the "At 92," visual — FACTCHECK: 92 on 30 Nov 2026), the opened envelope from the SOCIAL SECURITY ADMINISTRATION (its
//   return-address typography; the window shows the typed name and PAHRUMP NV only — no street, no amounts), reading glasses, a mug.
//   A quiet street of modest desert homes either side, their windows lit; the Spring Mountains catching the last light.
// ★ V40 builder D — PAHRUMP, NEVADA at dusk (station ending, origin [1800, 0, 0]): a small single-storey stucco house in the open
//   Mojave desert. Tan stucco walls on a low concrete stem, a low gable roof in weathered shingle with a SWAMP COOLER on it (the
//   Nevada tell), an aluminium patio cover on posts over the door (a security screen door, a lit coach lamp), the front window lit
//   warm behind a sheer curtain with a table lamp (the camera pushes into its glow: boundary 11 → E's dealer lamp), a dark side
//   window; a gravel yard edged with rocks, creosote bushes and a few Mojave yuccas scattered over the pale desert floor, a dirt road
//   with tyre tracks, the curbside mailbox on its post by the road, a neighbour's lit window far off, the Spring Mountains' ridge in
//   the blue haze. Front of the house = +z, local metres, ground y = 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, std, rnd, Glow, FOG } from "./kit";
import { line, rule, grain, SANS, SERIF } from "./print_type";
import { MONO } from "./p_props";
import { Mesher } from "./town_parts";
import { houseMats } from "./d_house";
import { desertMap, desertBump, stuccoMap, stuccoBump } from "./d_tex";
import { CurbMailbox } from "./d_mailbox";
import { ShadeLayer, keyDir } from "./d_fakeshade";

export const END_O = [1800, 0, 0];
export const END_KEY = [-11, 12, 8];
export const DH = { x0: -4.5, x1: 4.5, z0: -3.5, z1: 3.0, wallH: 2.5, pitch: 0.25, eave: 0.5 };
export const HERO = { x0: -2.9, x1: -1.1, y0: 0.95, y1: 2.05 };       // the lit front window (the push target)
export const LAMP_UV = [0.5, 0.45];                                    // the table lamp's shade in the window texture (from the top-left)
export const HERO_LAMP = [(HERO.x0 + HERO.x1) / 2 + (LAMP_UV[0] - 0.5) * (HERO.x1 - HERO.x0), HERO.y1 - LAMP_UV[1] * (HERO.y1 - HERO.y0), DH.z1];
export const MB_END = { x: 3.9, z: 8.7, floor: 1.04 };
export const PATIO = [-3.5, 3.8];                                       // the patio cover's span (x)
const POSTS = [-3.4, 0.15, 3.7];
export const PTABLE = { x: -2.0, z: 4.2, r: 0.36, top: 0.79 };          // the porch table (its top's surface height, on the 0.1 m slab)
export const CARD = { x: -2.14, z: 4.07, w: 0.15, h: 0.205, tilt: 0.2 }; // the "92" card standing on it (the front leaf's foot centre)
export const SSA = { x: -1.86, z: 4.162, ry: -0.06, w: 0.241, h: 0.105, lean: 0.44 };  // the SSA envelope propped against the mug (its foot's centre)
export const MUG = { x: -1.86, z: 4.075 };

let DMATS = null;
const desertMats = () => {
  if (DMATS) return DMATS;
  const H = houseMats();
  DMATS = {
    ...H,
    ground: new THREE.MeshStandardMaterial({ vertexColors: true, map: desertMap(), bumpMap: desertBump(), bumpScale: 1.5, roughness: 0.97 }),
    stuccoD: new THREE.MeshStandardMaterial({ vertexColors: true, map: stuccoMap(), bumpMap: stuccoBump(), bumpScale: 1.8, roughness: 0.94 }),
  };
  return DMATS;
};
const wallHoles = (m, mat, x0, x1, y0, y1, zc, t, holes, color) => {
  const xs = [...new Set([x0, x1, ...holes.flatMap((h) => [h.x0, h.x1]).filter((v) => v > x0 && v < x1)])].sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], mid = (a + b) / 2, hs = holes.filter((h) => h.x0 <= mid && h.x1 >= mid).sort((p, q) => p.y0 - q.y0);
    let cur = y0; const put = (ya, yb) => { if (yb - ya > 0.004) m.box(mat, [mid, (ya + yb) / 2, zc], [b - a, yb - ya, t], color, { metric: true }); };
    for (const h of hs) { if (h.y0 > cur) put(cur, Math.min(h.y0, y1)); cur = Math.max(cur, h.y1); }
    if (cur < y1) put(cur, y1);
  }
};
const DOOR = { x0: 0.2, x1: 1.1, y0: 0.12, y1: 2.15 }, SIDE = { x0: 2.3, x1: 3.3, y0: 1.05, y1: 1.95 };
// creosote bushes: an open, airy shrub — many thin grey stems fanning up from the ground, small dark olive leaf clumps at their tips
export const creosote = (m, x, z, s, seed) => {
  const n = 9 + Math.floor(rnd(seed) * 6);
  for (let k = 0; k < n; k++) {
    const a = rnd(seed + k * 3) * Math.PI * 2, lean = 0.25 + rnd(seed + k * 5) * 0.5, h = s * (0.6 + rnd(seed + k * 7) * 0.5);
    const tx = x + Math.cos(a) * Math.sin(lean) * h, tz = z + Math.sin(a) * Math.sin(lean) * h, ty = Math.cos(lean) * h;
    m.cyl("wood", [(x + tx) / 2, ty / 2, (z + tz) / 2], 0.012 * s + 0.006, h, "#4A4238", { seg: 4, r: [Math.sin(a) * lean, 0, -Math.cos(a) * lean] });
    for (let q = 0; q < 2; q++) m.ico("plant", [tx + (rnd(seed + k + q * 11) - 0.5) * 0.18 * s, ty + q * 0.06 * s, tz + (rnd(seed + k * 2 + q) - 0.5) * 0.18 * s], [0.13 * s, 0.1 * s, 0.13 * s], ["#3A4A34", "#44543C", "#34442E"][(k + q) % 3]);
  }
};
// a Mojave yucca: a short shaggy trunk, a ball of stiff narrow leaves
export const yucca = (m, x, z, h, seed) => {
  m.cyl("wood", [x, h / 2, z], 0.12, h, "#5A5044", { seg: 7 });
  for (let k = 0; k < 26; k++) {
    const a = rnd(seed + k) * Math.PI * 2, el = (rnd(seed + k * 3) - 0.25) * 1.4, L = 0.6;
    const dx = Math.cos(a) * Math.cos(el), dy = Math.sin(el), dz = Math.sin(a) * Math.cos(el);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz));
    const M = new THREE.Matrix4().compose(new THREE.Vector3(x + dx * L / 2, h + dy * L / 2, z + dz * L / 2), q, new THREE.Vector3(0.025, L, 0.012));
    m.add("plant", new THREE.BoxGeometry(1, 1, 1), M, ["#4A5A44", "#56664C"][k % 2]);
  }
};
const buildDesert = (m) => {
  const { x0, x1, z0, z1, wallH: WH, pitch: k, eave: E } = DH;
  // ground: the open desert (a 240 m square), the yard's gravel (decomposed granite, a shade darker) with its rock border, the dirt road
  m.box("ground", [0, -0.05, 0], [240, 0.1, 240], "#FFFFFF", { metric: true });
  m.box("ground", [0, 0.006, (z1 + 7.6) / 2 - 0.4], [12.5, 0.012, 7.6 - z1 + 4.6], "#B4AEA6", { metric: true });
  for (let i = 0; i < 46; i++) { const t = i / 45, x = -6.25 + 12.5 * t; m.ico("plant", [x, 0.05, 7.4 + (rnd(i) - 0.5) * 0.1], [0.12 + rnd(i + 1) * 0.08, 0.08, 0.1 + rnd(i + 2) * 0.06], ["#6E665C", "#7A7064", "#5E584E"][i % 3]); }
  m.box("ground", [0, 0.004, 11.3], [240, 0.008, 4.2], "#CFC8BA", { metric: true });
  for (const z of [10.4, 12.2]) m.box("ground", [0, 0.009, z], [240, 0.006, 0.45], "#A8A094", { metric: true });   // the tyre tracks
  // the house: a low concrete stem, tan stucco walls round the openings, the end and back walls
  const holes = [HERO, DOOR, SIDE];
  m.box("concrete", [0, 0.06, (z0 + z1) / 2], [x1 - x0 + 0.06, 0.14, z1 - z0 + 0.06], "#8A929E", { metric: true });
  wallHoles(m, "stuccoD", x0, x1, 0.12, WH, z1 - 0.1, 0.2, holes, "#B9A68C");
  m.box("stuccoD", [x0 + 0.1, (WH + 0.12) / 2, (z0 + z1) / 2], [0.2, WH - 0.12, z1 - z0 - 0.2], "#AE9C84", { metric: true });
  m.box("stuccoD", [x1 - 0.1, (WH + 0.12) / 2, (z0 + z1) / 2], [0.2, WH - 0.12, z1 - z0 - 0.2], "#D4C2A8", { metric: true });
  m.box("stuccoD", [0, (WH + 0.12) / 2, z0 + 0.1], [x1 - x0, WH - 0.12, 0.2], "#D4C2A8", { metric: true });
  // the hero window: the glass (lit room, sheer curtain, table lamp), a white aluminium frame with its slider stile, the sill
  const wcx = (HERO.x0 + HERO.x1) / 2, wcy = (HERO.y0 + HERO.y1) / 2, ww = HERO.x1 - HERO.x0, wh = HERO.y1 - HERO.y0, gz = z1 - 0.07;
  m.quad("room2", [wcx, wcy, gz], ww, wh, "#FFFFFF", [0, 0, 1, 1]);
  for (const [cx, cy, sx, sy] of [[wcx, HERO.y1 - 0.02, ww, 0.04], [wcx, HERO.y0 + 0.02, ww, 0.04], [HERO.x0 + 0.02, wcy, 0.04, wh], [HERO.x1 - 0.02, wcy, 0.04, wh]]) m.box("alu", [cx, cy, gz + 0.025], [sx, sy, 0.06], "#D8DCE0");
  m.box("alu", [HERO.x0 + ww * 0.72, wcy, gz + 0.03], [0.03, wh - 0.04, 0.04], "#D8DCE0");
  m.box("trim", [wcx, HERO.y0 - 0.035, z1 + 0.04], [ww + 0.12, 0.05, 0.11], "#CFC6B4");
  // the side window (dark: the sky in its pane), its frame and sill
  m.quad("darkwin", [(SIDE.x0 + SIDE.x1) / 2, (SIDE.y0 + SIDE.y1) / 2, gz], SIDE.x1 - SIDE.x0, SIDE.y1 - SIDE.y0, "#FFFFFF", [0, 0, 1, 1]);
  m.box("trim", [(SIDE.x0 + SIDE.x1) / 2, SIDE.y0 - 0.035, z1 + 0.04], [SIDE.x1 - SIDE.x0 + 0.12, 0.05, 0.11], "#CFC6B4");
  for (const [cx, cy, sx, sy] of [[(SIDE.x0 + SIDE.x1) / 2, SIDE.y1 - 0.02, SIDE.x1 - SIDE.x0, 0.04], [(SIDE.x0 + SIDE.x1) / 2, SIDE.y0 + 0.02, SIDE.x1 - SIDE.x0, 0.04], [SIDE.x0 + 0.02, (SIDE.y0 + SIDE.y1) / 2, 0.04, SIDE.y1 - SIDE.y0], [SIDE.x1 - 0.02, (SIDE.y0 + SIDE.y1) / 2, 0.04, SIDE.y1 - SIDE.y0]]) m.box("alu", [cx, cy, gz + 0.025], [sx, sy, 0.06], "#D8DCE0");
  // the door: a dark security screen door over the entry door, its frame, the handle
  const dcx = (DOOR.x0 + DOOR.x1) / 2;
  m.box("paint", [dcx, (DOOR.y0 + DOOR.y1) / 2, z1 - 0.09], [DOOR.x1 - DOOR.x0, DOOR.y1 - DOOR.y0, 0.04], "#6A5A48");
  m.box("metal", [dcx, (DOOR.y0 + DOOR.y1) / 2, z1 + 0.01], [DOOR.x1 - DOOR.x0 - 0.02, DOOR.y1 - DOOR.y0 - 0.02, 0.02], "#22262C");
  for (let i = 0; i < 9; i++) m.box("metal", [dcx, DOOR.y0 + 0.2 + i * 0.22, z1 + 0.025], [DOOR.x1 - DOOR.x0 - 0.08, 0.015, 0.01], "#3A3F46");
  m.box("metal", [DOOR.x1 - 0.1, 1.0, z1 + 0.04], [0.03, 0.14, 0.03], "#B8BEC6");
  // the coach lamp by the door (lit)
  m.box("bulb", [-0.15, 1.85, z1 + 0.08], [0.1, 0.17, 0.1], "#FFE0B0"); m.box("metal", [-0.15, 1.955, z1 + 0.08], [0.14, 0.035, 0.14], "#1A1E24");
  m.glow([-0.15, 1.85, z1 + 0.15], "#FFC98A", 0.8);
  // the patio cover: an aluminium pan roof on three posts, its fascia
  // REV2: the patio cover runs on over the lit window (the porch table stands under it): x PATIO[0]..PATIO[1]
  const pc = (PATIO[0] + PATIO[1]) / 2, pw = PATIO[1] - PATIO[0];
  m.box("metal", [pc, 2.36, z1 + 1.05], [pw, 0.06, 2.1], "#D6D8D4"); m.box("metal", [pc, 2.3, z1 + 2.08], [pw, 0.14, 0.05], "#C8CAC6");
  for (let i = 0; i < 14; i++) m.box("metal", [PATIO[0] + 0.25 + i * (pw - 0.5) / 13, 2.325, z1 + 1.05], [0.03, 0.012, 2.06], "#B8BAB6");   // the pan's ribs (underside)
  for (const x of POSTS) m.box("metal", [x, 1.15, z1 + 2.0], [0.07, 2.3, 0.07], "#D0D2CE");
  m.box("concrete", [pc, 0.05, z1 + 1.0], [pw, 0.1, 2.0], "#9AA0A8", { metric: true });
  // the roof: a low gable, shingle slopes, fascia, ridge cap, the gable ends (stucco triangles)
  const RZ = (z0 + z1) / 2, run = (z1 - z0) / 2, ry = WH + run * k, th = Math.atan(k), xa = x0 - 0.4, xb = x1 + 0.4;
  for (const [ze, sg] of [[z1 + E, 1], [z0 - E, -1]]) {
    const rr = Math.abs(ze - RZ), len = Math.hypot(rr, rr * k) + 0.05, zc = (ze + RZ) / 2, yc = ry - (rr * k) / 2;
    m.box("shingle", [0, yc + Math.cos(th) * 0.06, zc + sg * Math.sin(th) * 0.06], [xb - xa, 0.1, len], "#C8C0B4", { metric: true, r: [sg * th, 0, 0] });
    m.box("wood", [0, ry - rr * k - 0.04, ze + sg * 0.01], [xb - xa, 0.18, 0.04], "#CFC6B4");
  }
  m.box("shingle", [0, ry + 0.11, RZ], [xb - xa, 0.06, 0.3], "#B4ACA0", { metric: true });
  for (const x of [x0 - 0.01, x1 + 0.01]) m.tri("stuccoD", [x, WH - 0.02, z1], [x, WH - 0.02, z0], [x, ry - 0.02, RZ], "#D4C2A8");
  m.box("trim", [0, WH - E * k - 0.05, z1 + E / 2], [x1 - x0, 0.03, E - 0.02], "#C9C0AE");
  // the swamp cooler on the roof: a louvred box on its stand, the duct down into the roof
  const cx = 1.6, cz = RZ - 0.9, cy = ry - 0.9 * k + 0.1;
  m.box("metal", [cx, cy + 0.45, cz], [0.95, 0.8, 0.95], "#A8AEB4"); m.box("metal", [cx, cy + 0.87, cz], [1.0, 0.05, 1.0], "#9AA0A6");
  for (let i = 0; i < 9; i++) m.box("metal", [cx, cy + 0.15 + i * 0.07, cz + 0.48], [0.8, 0.02, 0.02], "#7E848A");
  m.box("metal", [cx, cy + 0.02, cz], [1.05, 0.06, 1.05], "#6A7076");
  // a TV dish on the gable end (modern Pahrump) — no: keep the roofline simple. A clothesline? no. A propane tank at the side:
  m.cyl("paint", [x1 + 0.9, 0.42, -1.5], 0.36, 1.4, "#E6E4DE", { seg: 16, r: [0, 0, Math.PI / 2] });
  for (const xx of [x1 + 0.5, x1 + 1.3]) m.box("concrete", [xx, 0.06, -1.5], [0.12, 0.12, 0.5], "#8A929E");
  // the desert: creosote bushes and yuccas (seeded scatter), rocks
  creosote(m, -5.6, 5.4, 1.1, 11); creosote(m, 5.8, 4.6, 1.2, 23); creosote(m, -3.6, 8.6, 0.9, 37); creosote(m, 6.6, 9.8, 1.0, 41);
  creosote(m, -7.5, 1.0, 1.3, 53); creosote(m, 7.8, -1.5, 1.1, 67); creosote(m, 2.4, 6.3, 0.7, 71);
  for (let i = 0; i < 46; i++) {
    const a = rnd(i * 13) * Math.PI * 2, r = 9 + rnd(i * 17) * 40, x = Math.cos(a) * r, z = Math.sin(a) * r - 8;
    if (z > 8.8 && z < 13.6) continue;   // keep the road clear
    creosote(m, x, z, 0.8 + rnd(i * 19) * 0.7, 100 + i * 7);
  }
  // REV2: in the final wide's foreground (the yard between the camera and the porch): two creosotes and a yucca
  creosote(m, -2.05, 9.0, 0.9, 811); creosote(m, 0.75, 10.6, 0.7, 823);   // (clear of the pull-back's path)
  yucca(m, -6.8, -4.5, 1.1, 501); yucca(m, 9.5, 3.2, 0.9, 503); yucca(m, -12, 6, 1.3, 507);
  for (let i = 0; i < 60; i++) { const x = (rnd(i * 3) - 0.5) * 40, z = (rnd(i * 5) - 0.5) * 30 + 2; if (Math.abs(x) < 5 && z > -4 && z < 4) continue; m.ico("plant", [x, 0.03, z], [0.08 + rnd(i) * 0.14, 0.06 + rnd(i + 1) * 0.06, 0.08 + rnd(i + 2) * 0.12], ["#6E665C", "#7A7064", "#5E584E"][i % 3]); }
  // REV2: the quiet street — modest single-storey desert homes either side along the dirt road, their windows lit, a swamp cooler on each
  //   roof, a gravel yard with its rock border, a carport or a pickup's shape under a shade cover, a creosote by the door
  for (const [x, w, d, wall, seed] of [[-15.5, 9, 7, "#BFAE94", 3], [15.0, 10, 7, "#C6B8A2", 5], [29.5, 9, 7, "#B8A890", 7], [-29.0, 10, 7, "#C2B49C", 9]]) {
    const fz = d / 2 - 0.5;
    m.box("stuccoD", [x, 1.25, -0.5], [w, 2.5, d], wall, { metric: true });
    const th = Math.atan(0.25), run = d / 2 + 0.45;
    for (const sg of [1, -1]) m.box("shingle", [x, 2.5 + run * 0.25 / 2 + 0.05, -0.5 + sg * run / 2], [w + 0.8, 0.1, Math.hypot(run, run * 0.25)], "#C4BCB0", { metric: true, r: [sg * th, 0, 0] });
    m.quad(rnd(seed) < 0.5 ? "room1" : "room0", [x - w * 0.22, 1.5, fz + 0.01], 1.8, 1.05, "#FFFFFF", [0, 0, 1, 1]);
    m.quad("darkwin", [x + w * 0.28, 1.5, fz + 0.01], 1.1, 0.9, "#FFFFFF", [0, 0, 1, 1]);
    m.box("paint", [x + w * 0.02, 1.05, fz + 0.02], [0.9, 2.0, 0.04], "#6A5A48");
    m.box("metal", [x + 0.8, 2.6 + 0.6 * 0.25, -0.5 - 0.6], [0.9, 0.75, 0.9], "#A8AEB4");
    m.box("ground", [x, 0.006, fz + 3.2], [w + 1, 0.012, 6.2], "#B4AEA6", { metric: true });
    for (let i = 0; i < 18; i++) m.ico("plant", [x - w / 2 + (i / 17) * w, 0.05, fz + 6.25 + (rnd(seed * 9 + i) - 0.5) * 0.1], [0.12, 0.08, 0.1], ["#6E665C", "#7A7064", "#5E584E"][i % 3]);
    creosote(m, x + w * 0.4, fz + 1.4, 0.9, seed * 17); creosote(m, x - w * 0.45, fz + 3.6, 1.1, seed * 19);
    m.glow([x - w * 0.22, 1.5, fz + 0.2], "#FFB868", 1.6);
    // a mailbox on its post at the road
    m.box("wood", [x + w * 0.35, 0.5, 8.7], [0.09, 1.0, 0.09], "#5A4A3A"); m.box("metal", [x + w * 0.35, 1.1, 8.7], [0.2, 0.22, 0.48], "#8A9096");
  }
  // a neighbour far off across the desert: a low house with a lit window (in the haze)
  m.box("stuccoD", [34, 1.3, -26], [9, 2.6, 7], "#C8BAA4", { metric: true });
  m.box("shingle", [34, 2.75, -26], [9.8, 0.3, 7.8], "#B8B0A4", { metric: true });
  m.quad("room1", [33, 1.5, -22.49], 1.6, 1.0, "#FFFFFF", [0, 0, 1, 1]);
  m.glow([33, 1.5, -22.3], "#FFB868", 2.2);
};
// ── the PORCH: the round patio table (powder-coated white aluminium: a perforated top on a ring, four curved legs), two matching chairs
export const CHAIRS = [[PTABLE.x - 0.62, PTABLE.z + 0.05], [PTABLE.x + 0.66, PTABLE.z - 0.12]];
const buildPorch = (m) => {
  const { x, z, r, top } = PTABLE, fl = 0.1, W = "#9C9E9A";   // powder-coat white, toned for the dusk exposure (no white wash)
  m.cyl("paint", [x, top - 0.009, z], r, 0.018, W, { seg: 40 });
  m.add("paint", new THREE.TorusGeometry(r, 0.012, 8, 48), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(x, top - 0.012, z), "#8E908C");
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + k * Math.PI / 2, ax = Math.cos(a), az = Math.sin(a);
    m.cyl("paint", [x + ax * (r * 0.62), (fl + top - 0.02) / 2 + 0.005, z + az * (r * 0.62)], 0.014, top - 0.02 - fl, W, { seg: 8, r: [az * 0.16, 0, -ax * 0.16] });
    m.cyl("paint", [x + ax * (r * 0.66 + 0.05), fl + 0.006, z + az * (r * 0.66 + 0.05)], 0.025, 0.012, "#7A7C78", { seg: 10 });   // the glide feet
  }
  m.add("paint", new THREE.TorusGeometry(r * 0.55, 0.008, 6, 36), new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(x, 0.42, z), "#8E908C");   // the leg ring
  // the two chairs: a seat, a slatted back, four legs, arms
  CHAIRS.forEach(([cx, cz], i) => {
    const face = Math.atan2(x - cx, z - cz), c = Math.cos(face), s2 = Math.sin(face), seatY = 0.46;
    const P = (dx, dz) => [cx + dx * c + dz * s2, cz - dx * s2 + dz * c];
    const [sx, sz] = P(0, 0); m.box("paint", [sx, seatY, sz], [0.44, 0.025, 0.42], W, { ry: face });
    for (let k = 0; k < 4; k++) { const [lx, lz] = P(k % 2 ? 0.2 : -0.2, k < 2 ? 0.19 : -0.19); m.box("paint", [lx, (fl + seatY) / 2, lz], [0.025, seatY - fl, 0.025], W, { ry: face }); }
    for (let k = 0; k < 5; k++) { const [bx, bz] = P(0, -0.21); m.box("paint", [bx, seatY + 0.1 + k * 0.08, bz], [0.42, 0.035, 0.018], W, { ry: face, r: [-0.12, face, 0] }); }
    for (const sd of [-1, 1]) { const [ux, uz] = P(sd * 0.22, -0.2); m.box("paint", [ux, seatY + 0.24, uz], [0.022, 0.5, 0.022], W, { r: [-0.12, face, 0] }); const [ax2, az2] = P(sd * 0.22, 0); m.box("paint", [ax2, seatY + 0.2, az2], [0.03, 0.02, 0.42], W, { ry: face }); }
  });
  // a potted barrel cactus by the door, a doormat
  m.cyl("brick1", [0.95, 0.24, DH.z1 + 0.35], 0.16, 0.28, "#A86A48", { rt: 1.0, rb: 0.8, seg: 18 });
  m.sph("plant", [0.95, 0.43, DH.z1 + 0.35], [0.13, 0.12, 0.13], "#3A5A40", { seg: 14 });
  m.box("paint", [0.65, 0.106, DH.z1 + 0.45], [0.8, 0.012, 0.5], "#5A4A3A");
};
// ── the table-top props' textures ──────────────────────────────────────────────────────────────────────────────────────────────
// the birthday card's front (the "At 92," visual): cream card stock, a gold double rule, "Happy" in script, a big "92" in deep blue
// with a gold keyline, BIRTHDAY in tracked capitals, a spray of small printed leaves — nothing else
const cardTex = () => canvasTex("dp_card92_v1", 1024, 1400, (c, w, h) => {
  c.fillStyle = "#F3EDE0"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, (i) => rnd(i + 4242), "120,100,70", 0.02, 0.05, 1.5);
  c.strokeStyle = "#B8923A"; c.lineWidth = 10; c.strokeRect(46, 46, w - 92, h - 92); c.lineWidth = 3; c.strokeRect(74, 74, w - 148, h - 148);
  line(c, "Happy", w / 2, 300, { px: 128, fam: SERIF, style: "italic", color: "#1C3A6E", align: "center" });
  // the 92: deep blue with a gold keyline (stroke under fill), a soft printed shadow
  c.save(); c.font = `700 560px ${SERIF}`; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "rgba(60,40,20,0.12)"; c.fillText("92", w / 2 + 10, 900 + 10);
  c.lineWidth = 18; c.strokeStyle = "#C9A24A"; c.lineJoin = "round"; c.strokeText("92", w / 2, 900);
  c.fillStyle = "#183466"; c.fillText("92", w / 2, 900);
  c.restore();
  line(c, "BIRTHDAY", w / 2, 1060, { px: 92, w: 700, fam: SERIF, color: "#1C3A6E", align: "center", track: 14 });
  rule(c, w / 2 - 220, 1110, w / 2 + 220, 3, "#B8923A");
  // a printed sprig of leaves either side of the rule
  for (const sd of [-1, 1]) for (let k = 0; k < 6; k++) { c.save(); c.translate(w / 2 + sd * (250 + k * 26), 1110 - k * 4); c.rotate(sd * (0.6 + k * 0.1)); c.fillStyle = k % 2 ? "#5A7A4A" : "#4A6A3E"; c.beginPath(); c.ellipse(0, 0, 18, 7, 0, 0, 7); c.fill(); c.restore(); }
});
// the inside leaf's back (the card's back as seen from behind): plain stock with a small printed line at its foot
const cardBackTex = () => canvasTex("dp_cardback", 256, 350, (c, w, h) => { c.fillStyle = "#EFE8DA"; c.fillRect(0, 0, w, h); grain(c, w, h, 1500, (i) => rnd(i + 77), "120,100,70", 0.02, 0.04, 1.2); });
// the SSA envelope (a #10 window envelope, opened along its top): the agency's name and OFFICIAL BUSINESS, the pre-sorted indicia box
// (words only), the glassine window with the typed name and the town — no street, no ZIP, no amounts
const ssaEnvTex = () => canvasTex("dp_ssa_env_v1", 2048, 892, (c, w, h) => {
  c.fillStyle = "#F2F2EE"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 7000, (i) => rnd(i + 515), "120,120,120", 0.02, 0.05, 1.4);
  line(c, "SOCIAL SECURITY ADMINISTRATION", 90, 130, { px: 64, w: 700, color: "#1B2A4A", fam: SANS, track: 2 });
  rule(c, 90, 162, 1210, 3, "#1B2A4A");
  line(c, "OFFICIAL BUSINESS", 90, 222, { px: 40, w: 700, color: "#1B2A4A", fam: SANS, track: 3 });
  line(c, "Penalty for Private Use, $300", 90, 270, { px: 30, w: 400, color: "#1B2A4A", fam: SANS });
  c.strokeStyle = "#1B2A4A"; c.lineWidth = 5; c.strokeRect(w - 470, 60, 390, 230);
  ["PRESORTED", "FIRST-CLASS MAIL", "POSTAGE & FEES PAID", "SSA"].forEach((t, i) => line(c, t, w - 275, 115 + i * 52, { px: 34, w: 700, color: "#1B2A4A", fam: SANS, align: "center" }));
  const wx = 300, wy = 450, ww = 1000, wh = 300;
  c.fillStyle = "rgba(226,231,236,0.95)"; c.fillRect(wx, wy, ww, wh);
  c.strokeStyle = "rgba(160,165,170,0.6)"; c.lineWidth = 4; c.strokeRect(wx, wy, ww, wh);
  line(c, "RONALD G WAYNE", wx + 70, wy + 125, { px: 60, w: 400, color: "#1E2330", fam: MONO });
  line(c, "PAHRUMP NV", wx + 70, wy + 210, { px: 60, w: 400, color: "#1E2330", fam: MONO });
  const g = c.createLinearGradient(wx, wy, wx + ww, wy + wh); g.addColorStop(0, "rgba(255,255,255,0.3)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(255,255,255,0.18)"); c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
  c.fillStyle = "rgba(0,0,0,0.12)"; for (let x = 0; x < w; x += 12) c.fillRect(x, 0, 12, 6 + rnd(x) * 10);   // the torn top edge
});
// ── the TABLE TOP (React): the card standing as a tent (front leaf leaning back, the back leaf behind it), the envelope flat, reading
//    glasses folded beside it, a mug. Every rest height comes from the table top (things rest ON surfaces).
const TableTop = () => {
  const M = useMemo(() => {
    const edge = std("#E8E0D0", 0.9, 0), env = std("#E4E6E4", 0.9, 0);
    return {
      front: [edge, edge, edge, edge, new THREE.MeshStandardMaterial({ map: cardTex(), roughness: 0.8 }), new THREE.MeshStandardMaterial({ map: cardBackTex(), roughness: 0.85 })],
      back: [edge, edge, edge, edge, edge, new THREE.MeshStandardMaterial({ map: cardBackTex(), roughness: 0.85 })],
      env: [env, env, new THREE.MeshStandardMaterial({ map: ssaEnvTex(), roughness: 0.85 }), env, env, env],
      frame: std("#2A2420", 0.35, 0.2), lens: new THREE.MeshStandardMaterial({ color: "#C8D4E0", roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.25, depthWrite: false }),
      mug: std("#E2DED4", 0.35, 0.02), coffee: std("#2A1A10", 0.2),
    };
  }, []);
  const T = PTABLE.top, CT = 0.0007;
  const { x, z, w, h, tilt } = CARD;
  // the front leaf: its foot on the table at (x, z), leaning back by tilt; the back leaf meets it at the top, its foot further back
  const fy = T + (h / 2) * Math.cos(tilt), fz = z - (h / 2) * Math.sin(tilt);
  const topZ = z - h * Math.sin(tilt), bz = topZ - h * Math.sin(tilt);
  return (
    <group>
      <mesh position={[x, fy, fz]} rotation-x={-tilt} material={M.front} castShadow receiveShadow><boxGeometry args={[w, h, CT]} /></mesh>
      <mesh position={[x, fy, (topZ + bz) / 2 - 0.0012]} rotation-x={tilt} material={M.back} castShadow receiveShadow><boxGeometry args={[w, h, CT]} /></mesh>
      {/* the envelope stands on its long edge, leaning back against the mug's rim (its face to the yard) */}
      <group position={[SSA.x, T + 0.0006, SSA.z]} rotation-y={SSA.ry}>
        <mesh position={[0, (SSA.h / 2) * Math.cos(SSA.lean), -(SSA.h / 2) * Math.sin(SSA.lean)]} rotation-x={Math.PI / 2 - SSA.lean} material={M.env} castShadow receiveShadow><boxGeometry args={[SSA.w, 0.0012, SSA.h]} /></mesh>
      </group>
      {/* the reading glasses, folded, lying on the table beside the envelope */}
      <group position={[SSA.x + 0.12, T + 0.012, SSA.z + 0.16]} rotation-y={0.4}>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.031, 0, 0]} rotation-x={Math.PI / 2 - 0.25} material={M.frame} castShadow><torusGeometry args={[0.024, 0.0022, 6, 24]} /></mesh>)}
        {[-1, 1].map((sd) => <mesh key={"l" + sd} position={[sd * 0.031, 0, 0]} rotation-x={Math.PI / 2 - 0.25} material={M.lens}><circleGeometry args={[0.023, 20]} /></mesh>)}
        <mesh position={[0, 0.006, -0.004]} rotation-z={Math.PI / 2} material={M.frame}><cylinderGeometry args={[0.0018, 0.0018, 0.016, 6]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={"t" + sd} position={[sd * 0.02, -0.008, -0.03]} rotation-y={sd * 0.25} material={M.frame} castShadow><boxGeometry args={[0.003, 0.003, 0.11]} /></mesh>)}
      </group>
      <group position={[MUG.x, T, MUG.z]}>
        <mesh position={[0, 0.048, 0]} material={M.mug} castShadow receiveShadow><cylinderGeometry args={[0.041, 0.038, 0.096, 20]} /></mesh>
        <mesh position={[0, 0.089, 0]} rotation-x={-Math.PI / 2} material={M.coffee}><circleGeometry args={[0.036, 18]} /></mesh>
        <mesh position={[-0.046, 0.05, 0]} rotation-y={Math.PI / 2} material={M.mug} castShadow><torusGeometry args={[0.022, 0.006, 6, 14]} /></mesh>
      </group>
    </group>
  );
};
// the Spring Mountains' ridge: a silhouette band far beyond the fog (unfogged, a shade off the haze so it reads as distance)
// REV2: two layers — the far range (craggy multi-octave crests, the last light on its top edge in a soft cool lavender) and the nearer
//   foothills in front of it (lower, rounder, a shade lighter in the haze); each drawn after the sky, behind everything that writes depth
const ridgeGeo = (R, N, prof, cBase, cCrest, crest) => {
  const pos = [], idx = [], col = [];
  for (let i = 0; i <= N; i++) {
    const a = -0.25 * Math.PI - (i / N) * 1.5 * Math.PI, u = i / N, h = prof(u), x = Math.cos(a) * R, z = Math.sin(a) * R;
    pos.push(x, -8, z, x, h - crest, z, x, h, z);
    col.push(...cBase.toArray(), ...cBase.toArray(), ...cCrest.toArray());
  }
  for (let i = 0; i < N; i++) { const a = i * 3; for (const o of [0, 1]) idx.push(a + o, a + 3 + o, a + 1 + o, a + 1 + o, a + 3 + o, a + 4 + o); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
  return geo;
};
export const Ridge = () => {
  const [far, near] = useMemo(() => {
    const fb = new THREE.Color(FOG.color).lerp(new THREE.Color("#04122A"), 0.3);
    const crag = (u) => 18 + 20 * Math.pow(Math.sin(u * Math.PI * 1.3 + 0.4), 2) + 8 * Math.sin(u * 23 + 1) * Math.sin(u * 7) + 3.5 * Math.sin(u * 61)
      + 2.2 * Math.abs(Math.sin(u * 137 + 0.7)) + 1.2 * Math.abs(Math.sin(u * 311 + 2.1)) + 0.6 * Math.sin(u * 733);
    const nb = new THREE.Color(FOG.color).lerp(new THREE.Color("#0A2246"), 0.12);
    const hill = (u) => 6 + 4 * Math.pow(Math.sin(u * Math.PI * 3.1 + 1.2), 2) + 1.5 * Math.sin(u * 41 + 0.3) + 0.5 * Math.abs(Math.sin(u * 173));
    return [ridgeGeo(280, 600, crag, fb, fb.clone().lerp(new THREE.Color("#9A9AC0"), 0.2), 3.5), ridgeGeo(165, 300, hill, nb, nb.clone().lerp(new THREE.Color("#8A9AB8"), 0.1), 1.5)];
  }, []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, depthWrite: false }), []);
  return (
    <group>
      <mesh geometry={far} material={mat} renderOrder={1} userData={{ noShadow: true }} />
      <mesh geometry={near} material={mat} renderOrder={2} userData={{ noShadow: true }} />
    </group>
  );
};
const buildShade = (s) => {
  const { x0, x1, z0, z1 } = DH;
  s.edge([0, 0.014, z1 + 0.03], [1, 0, 0], [0, 0, 1], x1 - x0, 0.8, 0.45);
  s.edge([x1 + 0.03, 0.014, (z0 + z1) / 2], [0, 0, 1], [1, 0, 0], z1 - z0, 1.1, 0.45);
  s.edge([x0 - 0.03, 0.014, (z0 + z1) / 2], [0, 0, 1], [-1, 0, 0], z1 - z0, 0.7, 0.35);
  s.floor("rect", [(PATIO[0] + PATIO[1]) / 2, 0.104, z1 + 1.0], PATIO[1] - PATIO[0], 2.0, 0, 0.35);
  for (const x of POSTS) s.floor("blob", [x + 0.08, 0.105, z1 + 2.05], 0.3, 0.3, 0, 0.55);
  for (const [x, z, r] of [[-2.05, 9.0, 0.9], [0.75, 10.6, 0.7]]) s.floor("blob", [x + 0.12, 0.016, z - 0.08], r * 1.3, r * 1.2, 0, 0.45);
  // the porch table's foot and the two chairs' (under the patio cover)
  s.floor("blob", [PTABLE.x + 0.04, 0.106, PTABLE.z - 0.02], 0.95, 0.95, 0, 0.6);
  for (const [cx, cz] of CHAIRS) s.floor("blob", [cx + 0.03, 0.106, cz], 0.6, 0.6, 0, 0.5);
  s.floor("blob", [MB_END.x + 0.08, 0.012, MB_END.z - 0.05], 0.45, 0.4, 0, 0.55);
  // the bushes' feet
  for (const [x, z, r] of [[-5.6, 5.4, 1.1], [5.8, 4.6, 1.2], [-3.6, 8.6, 0.9], [6.6, 9.8, 1.0], [-7.5, 1.0, 1.3], [7.8, -1.5, 1.1], [2.4, 6.3, 0.7]]) s.floor("blob", [x + 0.15, 0.013, z - 0.1], r * 1.3, r * 1.2, 0, 0.45);
};
const poolTex = () => canvasTex("d_pool", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(255,255,255,0.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const DesertSet = ({ f }) => {
  const set = useMemo(() => { const m = new Mesher(); buildDesert(m); buildPorch(m); return m.build(desertMats()); }, []);
  return (
    <group>
      <Ridge />
      <primitive object={set} />
      <group position={[MB_END.x, 0, MB_END.z]}><CurbMailbox postH={MB_END.floor} letters={false} /></group>
      <TableTop />
      <ShadeLayer build={buildShade} />
      {/* the lamp's warm glow on the glass (the camera's last frames push into it), the spill onto the gravel under the window */}
      <Glow position={[HERO_LAMP[0], HERO_LAMP[1], DH.z1 + 0.05]} size={1.5} color="#FF8A30" opacity={0.16} />
      <Glow position={[HERO_LAMP[0], HERO_LAMP[1], DH.z1 + 0.04]} size={0.55} color="#FF9A40" opacity={0.18} />
      <mesh position={[(HERO.x0 + HERO.x1) / 2, 0.016, DH.z1 + 1.2]} rotation-x={-Math.PI / 2} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[3.2, 2.4]} /><meshBasicMaterial map={poolTex()} color="#FFB46A" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <pointLight position={[HERO_LAMP[0], HERO_LAMP[1], DH.z1 + 0.6]} color="#FFC68A" intensity={0.8} distance={4} decay={2} />
    </group>
  );
};
