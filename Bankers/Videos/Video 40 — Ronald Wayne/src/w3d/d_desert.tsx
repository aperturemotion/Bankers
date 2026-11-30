// @ts-nocheck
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
  m.box("metal", [1.6, 2.36, z1 + 1.05], [4.4, 0.06, 2.1], "#D6D8D4"); m.box("metal", [1.6, 2.3, z1 + 2.08], [4.4, 0.14, 0.05], "#C8CAC6");
  for (const x of [-0.5, 1.6, 3.7]) m.box("metal", [x, 1.15, z1 + 2.0], [0.07, 2.3, 0.07], "#D0D2CE");
  m.box("concrete", [1.6, 0.05, z1 + 1.0], [4.4, 0.1, 2.0], "#9AA0A8", { metric: true });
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
  yucca(m, -6.8, -4.5, 1.1, 501); yucca(m, 9.5, 3.2, 0.9, 503); yucca(m, -12, 6, 1.3, 507);
  for (let i = 0; i < 60; i++) { const x = (rnd(i * 3) - 0.5) * 40, z = (rnd(i * 5) - 0.5) * 30 + 2; if (Math.abs(x) < 5 && z > -4 && z < 4) continue; m.ico("plant", [x, 0.03, z], [0.08 + rnd(i) * 0.14, 0.06 + rnd(i + 1) * 0.06, 0.08 + rnd(i + 2) * 0.12], ["#6E665C", "#7A7064", "#5E584E"][i % 3]); }
  // a neighbour far off across the desert: a low house with a lit window (in the haze)
  m.box("stuccoD", [34, 1.3, -26], [9, 2.6, 7], "#C8BAA4", { metric: true });
  m.box("shingle", [34, 2.75, -26], [9.8, 0.3, 7.8], "#B8B0A4", { metric: true });
  m.quad("room1", [33, 1.5, -22.49], 1.6, 1.0, "#FFFFFF", [0, 0, 1, 1]);
  m.glow([33, 1.5, -22.3], "#FFB868", 2.2);
};
// the Spring Mountains' ridge: a silhouette band far beyond the fog (unfogged, a shade off the haze so it reads as distance)
export const Ridge = () => {
  const g = useMemo(() => {
    const pos = [], idx = [], N = 140, R = 230;
    for (let i = 0; i <= N; i++) {
      const a = -0.25 * Math.PI - (i / N) * 1.5 * Math.PI, u = i / N;
      const h = 16 + 22 * Math.pow(Math.sin(u * Math.PI * 1.3 + 0.4), 2) + 9 * Math.sin(u * 23 + 1) * Math.sin(u * 7) + 4 * Math.sin(u * 61);
      pos.push(Math.cos(a) * R, -8, Math.sin(a) * R, Math.cos(a) * R, h, Math.sin(a) * R);
    }
    for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx);
    return geo;
  }, []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(FOG.color).lerp(new THREE.Color("#04122A"), 0.28), fog: false, side: THREE.DoubleSide, depthWrite: false }), []);
  return <mesh geometry={g} material={mat} renderOrder={-1} userData={{ noShadow: true }} />;
};
const buildShade = (s) => {
  const { x0, x1, z0, z1 } = DH;
  s.edge([0, 0.014, z1 + 0.03], [1, 0, 0], [0, 0, 1], x1 - x0, 0.8, 0.45);
  s.edge([x1 + 0.03, 0.014, (z0 + z1) / 2], [0, 0, 1], [1, 0, 0], z1 - z0, 1.1, 0.45);
  s.edge([x0 - 0.03, 0.014, (z0 + z1) / 2], [0, 0, 1], [-1, 0, 0], z1 - z0, 0.7, 0.35);
  s.floor("rect", [1.6, 0.104, z1 + 1.0], 4.4, 2.0, 0, 0.35);
  for (const x of [-0.5, 1.6, 3.7]) s.floor("blob", [x + 0.08, 0.105, z1 + 2.05], 0.3, 0.3, 0, 0.55);
  s.floor("blob", [MB_END.x + 0.08, 0.012, MB_END.z - 0.05], 0.45, 0.4, 0, 0.55);
  // the bushes' feet
  for (const [x, z, r] of [[-5.6, 5.4, 1.1], [5.8, 4.6, 1.2], [-3.6, 8.6, 0.9], [6.6, 9.8, 1.0], [-7.5, 1.0, 1.3], [7.8, -1.5, 1.1], [2.4, 6.3, 0.7]]) s.floor("blob", [x + 0.15, 0.013, z - 0.1], r * 1.3, r * 1.2, 0, 0.45);
};
const poolTex = () => canvasTex("d_pool", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(255,255,255,0.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const DesertSet = ({ f }) => {
  const set = useMemo(() => { const m = new Mesher(); buildDesert(m); return m.build(desertMats()); }, []);
  return (
    <group>
      <Ridge />
      <primitive object={set} />
      <group position={[MB_END.x, 0, MB_END.z]}><CurbMailbox postH={MB_END.floor} letters={false} /></group>
      <ShadeLayer build={buildShade} />
      {/* the lamp's warm glow on the glass (the camera's last frames push into it), the spill onto the gravel under the window */}
      <Glow position={[HERO_LAMP[0], HERO_LAMP[1], DH.z1 + 0.05]} size={1.5} color="#FF8A30" opacity={0.16} />
      <Glow position={[HERO_LAMP[0], HERO_LAMP[1], DH.z1 + 0.04]} size={0.55} color="#FF9A40" opacity={0.18} />
      <mesh position={[(HERO.x0 + HERO.x1) / 2, 0.016, DH.z1 + 1.2]} rotation-x={-Math.PI / 2} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[3.2, 2.4]} /><meshBasicMaterial map={poolTex()} color="#FFB46A" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <pointLight position={[HERO_LAMP[0], HERO_LAMP[1], DH.z1 + 0.6]} color="#FFC68A" intensity={0.8} distance={4} decay={2} />
    </group>
  );
};
