// @ts-nocheck
// ★ V47 rev 2 builder H — THE EQUIFAX HEADQUARTERS BY DAY (honest1). Timur: "make the building itself a lot more detailed in terms of the exterior
//   … the rooftop is a bit broken there. Please fix that … the wall of the building should be more textured. The windows and the interior should
//   be also a lot more detailed … The floor of the outside should be also texturized … the [Equifax] sign itself should be a lot more detailed,
//   and the text itself on it should be more realistic and detailed."
//   · THE TOWER (36 × 30 m, 67 m): a unitised curtain wall — brushed-aluminium mullions with pressure caps every 1.5 m, dark metal spandrel
//     bands with drip noses at every slab, and glass that looks INTO real offices (h2eq_glass: interior mapping, desks, monitors, people from
//     behind, ceilings with lit troffers, blinds at each room's own height); granite-clad corner piers; a double-height lobby behind granite
//     columns with the entrance canopy and revolving doors. THE CROWN (60–67 m) is a solid louvred screen round the plant floor (no hollow
//     set-back glass), EQUIFAX in red channel letters on standoffs on its front, a metal-clad parapet with coping all round; on the roof: two
//     cooling towers with fan stacks, air-handling units, ducts, a lift overrun, the window-cleaning crane on its rails, an antenna mast.
//   · THE GROUNDS: the entrance plaza in granite pavers with joints and banding, kerbs, lawns either side of a paved walk (grass), clipped
//     shrubs in mulch beds, pole lamps and bollards, the public sidewalk and the street.
//   · THE MONUMENT SIGN by the sidewalk: a granite plinth, a limestone-clad pylon with joints, a brushed-aluminium head panel with EQUIFAX in
//     red channel letters, and a built-in LED display (steel bezel) that shows the newsroom headline, then FEWER THAN 300,000 CONSUMERS on
//     "300,000" (1606) and SCORE SHIFT OF 25+ POINTS on "25 points" (1682), with its source line.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { canvasTex, rnd, fontSafeDraw, ease } from "./kit";
import { Kit } from "./bld_kit";
import { BODY } from "./fonts3d";
import { pbr, useH2Invalidate } from "./h2eq_pbr";
import { glassMat } from "./h2eq_glass";
import { Text3D } from "./clean46";
import { Mesher } from "./town_parts";
import { shrub, shrubMats } from "./d_shrub";

export const TW = { x0: -18, x1: 18, z0: -15, z1: 15, lobby: 8, fl: 4, nf: 13, top: 60, crown: 67 };
export const SIGN2 = [-7.2, 0, 86.6];     // the monument sign (faces +z, the street)
export const T_HEAD = 1555, T_LINE1 = 1606, T_LINE2 = 1682;
const EQ_RED = "#C8102E";

// ══ air: fog and sky for the overcast morning ══════════════════════════════════════════════════════════════════════════
export const Air2 = () => {
  useFrame(({ scene }) => {
    if (!scene.fog) return;
    scene.fog.density = 0.0046; scene.fog.color.set("#8CA4C6"); if (scene.background?.isColor) scene.background.set("#93ABCC");
  }, -2);
  return null;
};
const skyTex = () => canvasTex("h2_sky_day", 1024, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#4F72A6"); g.addColorStop(0.25, "#7895C0"); g.addColorStop(0.46, "#A9BCD8"); g.addColorStop(0.52, "#8CA4C6"); g.addColorStop(1, "#8CA4C6");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // soft overcast cloud masses (layered blurred ellipses)
  for (let i = 0; i < 90; i++) {
    const x = rnd(i) * w, y = h * (0.06 + rnd(i + 3) * 0.38), rx = 40 + rnd(i + 5) * 160, ry = 8 + rnd(i + 7) * 26;
    const gg = c.createRadialGradient(x, y, 0, x, y, rx); gg.addColorStop(0, `rgba(235,240,248,${0.10 + rnd(i + 9) * 0.12})`); gg.addColorStop(1, "rgba(235,240,248,0)");
    c.fillStyle = gg; c.save(); c.translate(x, y); c.scale(1, ry / rx); c.beginPath(); c.arc(0, 0, rx, 0, 6.3); c.fill(); c.restore();
  }
});
export const Sky2 = () => {
  const t = useMemo(skyTex, []);
  return (<mesh userData={{ noShadow: true }}><sphereGeometry args={[440, 48, 32]} /><meshBasicMaterial map={t} side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} /></mesh>);
};

// ══ the tower ════════════════════════════════════════════════════════════════════════════════════════════════════════
const glassPlane = (face, a0, a1, y0, y1, inset = 0) => {
  const g = new THREE.PlaneGeometry(1, 1);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const a = P.getX(i) + 0.5, b = P.getY(i) + 0.5;
    const A = a0 + (a1 - a0) * a, Y = y0 + (y1 - y0) * b;
    if (face === "front") P.setXYZ(i, A, Y, TW.z1 - inset);
    else if (face === "back") P.setXYZ(i, -A, Y, TW.z0 + inset);
    else if (face === "right") P.setXYZ(i, TW.x1 - inset, Y, -A);
    else P.setXYZ(i, TW.x0 + inset, Y, A);
  }
  g.computeVertexNormals();
  return g;
};
export const Tower2 = () => {
  useH2Invalidate();
  const geo = useMemo(() => {
    const k = new Kit();
    const L = []; for (let i = 0; i <= TW.nf; i++) L.push(TW.lobby + i * TW.fl);
    for (const y of L) {
      // the spandrel band (0.9 m), its drip nose and a recessed shadow joint over it — all four faces
      k.box("span", 36.24, 0.9, 0.16, 0, y, TW.z1 + 0.08); k.box("span", 36.24, 0.9, 0.16, 0, y, TW.z0 - 0.08);
      k.box("span", 0.16, 0.896, 30.0, TW.x1 + 0.08, y, 0); k.box("span", 0.16, 0.896, 30.0, TW.x0 - 0.08, y, 0);
      k.box("mull", 36.3, 0.05, 0.24, 0, y - 0.47, TW.z1 + 0.12); k.box("mull", 36.3, 0.05, 0.24, 0, y - 0.47, TW.z0 - 0.12);
      k.box("mull", 0.24, 0.05, 30.3, TW.x1 + 0.12, y - 0.47, 0); k.box("mull", 0.24, 0.05, 30.3, TW.x0 - 0.12, y - 0.47, 0);
      k.box("mull", 36.3, 0.04, 0.2, 0, y + 0.47, TW.z1 + 0.1); k.box("mull", 0.2, 0.04, 30.3, TW.x1 + 0.1, y + 0.47, 0); k.box("mull", 0.2, 0.04, 30.3, TW.x0 - 0.1, y + 0.47, 0);
    }
    // mullions every 1.5 m (proud 0.24 m) with a pressure cap; a mid-height transom per floor (at 3.0 m over the slab, the vent line)
    const H = TW.top - TW.lobby, yc = (TW.top + TW.lobby) / 2;
    for (let i = 1; i < 24; i++) { const x = TW.x0 + i * 1.5; k.box("mull", 0.07, H, 0.24, x, yc, TW.z1 + 0.12); k.box("cap", 0.1, H, 0.03, x, yc, TW.z1 + 0.255); k.box("mull", 0.07, H, 0.24, x, yc, TW.z0 - 0.12); }
    for (let i = 1; i < 20; i++) { const z = TW.z0 + i * 1.5; k.box("mull", 0.24, H, 0.07, TW.x1 + 0.12, yc, z); k.box("cap", 0.03, H, 0.1, TW.x1 + 0.255, yc, z); k.box("mull", 0.24, H, 0.07, TW.x0 - 0.12, yc, z); k.box("cap", 0.03, H, 0.1, TW.x0 - 0.255, yc, z); }
    for (let f = 0; f < TW.nf; f++) { const y = TW.lobby + f * TW.fl + 3.0; k.box("mull", 36.2, 0.05, 0.12, 0, y, TW.z1 + 0.06); k.box("mull", 0.12, 0.05, 30.2, TW.x1 + 0.06, y, 0); k.box("mull", 0.12, 0.05, 30.2, TW.x0 - 0.06, y, 0); }
    // granite corner piers, full height to the parapet
    for (const [x, z] of [[TW.x0, TW.z0], [TW.x0, TW.z1], [TW.x1, TW.z0], [TW.x1, TW.z1]]) k.box("gran", 0.9, TW.crown + 1.2, 0.9, x, (TW.crown + 1.2) / 2, z);
    // ── THE CROWN (60–67): a closed louvre screen round the plant floor, flush with the facade line, its own top and bottom bands ──
    k.box("span", 36.3, 0.9, 30.3, 0, TW.top + 0.45, 0);                         // the plant-floor slab edge (solid)
    k.box("louv", 35.9, 5.4, 29.9, 0, TW.top + 0.9 + 2.7, 0);                     // the screen (louvre texture), closed volume
    for (let i = 0; i < 18; i++) { const y = TW.top + 1.1 + i * 0.3; k.box("blade", 36.1, 0.06, 0.2, 0, y, TW.z1 + 0.06); k.box("blade", 36.1, 0.06, 0.2, 0, y, TW.z0 - 0.06); k.box("blade", 0.2, 0.06, 30.1, TW.x1 + 0.06, y, 0); k.box("blade", 0.2, 0.06, 30.1, TW.x0 - 0.06, y, 0); }
    for (let i = 1; i < 12; i++) { const x = TW.x0 + i * 3; k.box("mull", 0.12, 5.4, 0.28, x, TW.top + 3.6, TW.z1 + 0.14); k.box("mull", 0.12, 5.4, 0.28, x, TW.top + 3.6, TW.z0 - 0.14); }
    for (let i = 1; i < 10; i++) { const z = TW.z0 + i * 3; k.box("mull", 0.28, 5.4, 0.12, TW.x1 + 0.14, TW.top + 3.6, z); k.box("mull", 0.28, 5.4, 0.12, TW.x0 - 0.14, TW.top + 3.6, z); }
    // the parapet (metal-clad, 1.1 m over the roof), its coping (proud, a drip each side)
    k.box("span", 36.4, 1.3, 0.3, 0, TW.crown + 0.65, TW.z1 + 0.0); k.box("span", 36.4, 1.3, 0.3, 0, TW.crown + 0.65, TW.z0);
    k.box("span", 0.3, 1.296, 30.0, TW.x1, TW.crown + 0.648, 0); k.box("span", 0.3, 1.296, 30.0, TW.x0, TW.crown + 0.648, 0);
    k.box("cap", 36.8, 0.12, 0.5, 0, TW.crown + 1.36, TW.z1); k.box("cap", 36.8, 0.12, 0.5, 0, TW.crown + 1.36, TW.z0);
    k.box("cap", 0.5, 0.116, 30.4, TW.x1, TW.crown + 1.358, 0); k.box("cap", 0.5, 0.116, 30.4, TW.x0, TW.crown + 1.358, 0);
    // the roof: membrane over the slab, and the plant on it
    k.box("roof", 35.6, 0.25, 29.6, 0, TW.crown + 0.12, 0);
    const R0 = TW.crown + 0.25;
    // two cooling towers (casings, louvred air inlets, fan decks, fan stacks with guards)
    for (const [x, z] of [[-9, -6], [-1.5, -6]]) {
      k.box("unit", 6.6, 3.8, 5.4, x, R0 + 1.9 + 0.3, z); k.box("steel", 6.8, 0.3, 5.6, x, R0 + 0.15, z);
      for (let q = 0; q < 8; q++) k.box("blade", 6.62, 0.08, 0.12, x, R0 + 0.7 + q * 0.18, z + 2.72);
      for (const fx of [-1.6, 1.6]) { k.add("unit", new THREE.CylinderGeometry(1.35, 1.45, 1.6, 48, 1, true), [x + fx, R0 + 4.2 + 0.8, z]); k.add("steel", new THREE.CylinderGeometry(1.36, 1.36, 0.08, 48), [x + fx, R0 + 5.6, z]); }
    }
    // air-handling units with ducts down into the roof, a lift overrun (concrete), louvred doors
    k.box("unit", 9, 2.6, 3.4, 8.5, R0 + 1.3, -7); k.box("unit", 7, 2.4, 3.0, 9.5, R0 + 1.2, 2); k.box("duct", 1.2, 1.0, 8.0, 4.2, R0 + 2.0, -1.5); k.box("duct", 1.2, 2.0, 1.2, 4.2, R0 + 1.0, 2.4);
    k.box("conc", 6, 5.6, 5, -10, R0 + 2.8, 6); k.box("steel", 1.0, 2.1, 0.06, -10, R0 + 1.05, 8.53);
    // the window-cleaning crane (BMU) on its track round the roof: rails, the carriage, a mast and its jib over the front edge
    k.box("steel", 32, 0.18, 0.2, 0, R0 + 0.09, 11.2); k.box("steel", 32, 0.18, 0.2, 0, R0 + 0.09, 12.6);
    k.box("unit", 3.2, 1.6, 2.4, 12, R0 + 1.0, 11.9); k.box("steel", 0.5, 3.6, 0.5, 12, R0 + 3.6, 11.9); k.box("steel", 0.42, 0.42, 6.8, 12, R0 + 5.4, 13.6); k.box("steel", 0.3, 1.2, 0.3, 12, R0 + 4.6, 16.6);
    // the antenna mast with its guy-ring and the lightning rod
    k.add("steel", new THREE.CylinderGeometry(0.12, 0.18, 9, 32), [-14, R0 + 4.5, -11]); k.add("steel", new THREE.CylinderGeometry(0.03, 0.03, 2.2, 16), [-14, R0 + 10.1, -11]);
    for (const y of [3, 6]) k.box("steel", 1.4, 0.06, 0.06, -14, R0 + y, -11);
    // roof guard rail round the plant zone
    for (let i = 0; i <= 14; i++) k.box("steel", 0.06, 1.1, 0.06, -15 + i * 2.1, R0 + 0.55, 9.6);
    k.box("steel", 29.6, 0.06, 0.06, -0.3, R0 + 1.1, 9.6); k.box("steel", 29.6, 0.05, 0.05, -0.3, R0 + 0.6, 9.6);
    // ── THE LOBBY (0–8): granite-clad columns on the front line, the glass line set back 1 m, the soffit, the canopy and doors ──
    for (let i = 0; i <= 6; i++) { const x = TW.x0 + 0.45 + i * (35.1 / 6); k.box("gran", 0.8, TW.lobby - 0.45, 0.8, x, (TW.lobby - 0.45) / 2, TW.z1 - 0.4); }
    k.box("span", 36.3, 0.5, 1.2, 0, TW.lobby - 0.7, TW.z1 - 0.5);
    for (let i = 0; i <= 12; i++) { const x = TW.x0 + i * 3; k.box("mull", 0.1, TW.lobby - 0.95, 0.16, x, (TW.lobby - 0.95) / 2, TW.z1 - 1.0); }
    k.box("mull", 36, 0.12, 0.16, 0, 3.4, TW.z1 - 1.0); k.box("mull", 36, 0.1, 0.2, 0, 0.05, TW.z1 - 1.0);
    k.box("mull", 9.2, 0.26, 3.6, 0, 4.6, TW.z1 + 0.8); k.box("span", 9.24, 0.5, 0.08, 0, 4.6, TW.z1 + 2.62);
    for (const x of [-3.0, 3.0]) {
      const drum = new THREE.CylinderGeometry(1.25, 1.25, 0.25, 48); k.add("mull", drum, [x, 2.55, TW.z1 - 1.0]); k.add("mull", drum, [x, 0.06, TW.z1 - 1.0]);
      for (let q = 0; q < 16; q++) { const a = (q / 16) * Math.PI * 2; k.box("mull", 0.045, 2.3, 0.045, x + 1.22 * Math.cos(a), 1.3, TW.z1 - 1.0 + 1.22 * Math.sin(a)); }
      k.add("mull", new THREE.CylinderGeometry(0.07, 0.07, 2.3, 32), [x, 1.3, TW.z1 - 1.0]);
      for (let q = 0; q < 4; q++) { const b = q * Math.PI / 2 + 0.3; k.box("mull", 1.15, 2.2, 0.04, x + 0.58 * Math.cos(b), 1.3, TW.z1 - 1.0 - 0.58 * Math.sin(b), b); }
    }
    for (const x of [-0.95, 0, 0.95]) k.box("mull", 0.08, 2.5, 0.12, x, 1.25, TW.z1 - 0.98);
    k.box("mull", 1.9, 0.1, 0.12, 0, 2.5, TW.z1 - 0.98);
    return k.build(null, {});
  }, []);
  const mats = useMemo(() => ({
    span: pbr("Metal009", { tile: 2, world: true, tint: "#46505C", metal: 0.7, rough: 0.65, nScale: 0.6 }),
    mull: pbr("Metal009", { tile: 1.5, world: true, tint: "#BCC5CF", metal: 0.85, rough: 0.5, nScale: 0.5 }),
    cap: pbr("Metal009", { tile: 1.5, world: true, tint: "#8E99A6", metal: 0.85, rough: 0.45, nScale: 0.5 }),
    gran: pbr("granite_tile", { tile: 1.2, world: true, tint: "#C9CDD3", grid: [1.2, 0.6, 0.006, 0.35, 0, 0, 0.5] }),
    louv: pbr("painted_metal_shutter", { tile: 1.2, world: true, tint: "#9AA4B0", metal: 0.4, rough: 0.7 }),
    blade: pbr("Metal009", { tile: 1.5, world: true, tint: "#A7B0BB", metal: 0.8, rough: 0.5 }),
    roof: pbr("concrete_floor_02", { tile: 3, world: true, tint: "#8A9099" }),
    unit: pbr("blue_metal_plate", { tile: 1.5, world: true, tint: "#C9CED6", metal: 0.4, rough: 0.6 }),
    steel: pbr("Metal009", { tile: 1, world: true, tint: "#6E7782", metal: 0.8, rough: 0.55 }),
    duct: pbr("Metal009", { tile: 1, world: true, tint: "#B4BCC4", metal: 0.85, rough: 0.4 }),
    conc: pbr("concrete_slab_wall", { tile: 2.5, world: true, tint: "#B9BDC2" }),
  }), []);
  const glass = useMemo(() => {
    const yA = TW.lobby - 0.45, yB = TW.top + 0.45;
    return [["front", glassPlane("front", -18, 18, yA, yB)], ["back", glassPlane("back", -18, 18, yA, yB)], ["right", glassPlane("right", -15, 15, yA, yB)], ["left", glassPlane("left", -15, 15, yA, yB)]];
  }, []);
  return (
    <group>
      {geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}
      {glass.map(([face, g]) => <mesh key={face} geometry={g} material={glassMat({ face, day: true, lit: 0.95 })} userData={{ noShadow: true }} />)}
      {/* the fan guards (dark mesh discs) on the cooling-tower stacks */}
      {[[-9, -6], [-1.5, -6]].flatMap(([x, z]) => [-1.6, 1.6].map((fx) => (
        <mesh key={x + "_" + fx} position={[x + fx, TW.crown + 0.25 + 5.66, z]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.32, 48]} /><meshStandardMaterial map={fanTex()} roughness={0.6} metalness={0.5} /></mesh>
      )))}
      <CrownSign2 />
      <Lobby2 />
    </group>
  );
};
const fanTex = () => canvasTex("h2_fan", 512, 512, (c, w, h) => {
  c.fillStyle = "#15181C"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#6A737D"; c.lineWidth = 4; for (let r = 30; r < 256; r += 22) { c.beginPath(); c.arc(256, 256, r, 0, 6.3); c.stroke(); }
  for (let a = 0; a < 16; a++) { c.beginPath(); c.moveTo(256, 256); c.lineTo(256 + Math.cos(a * 0.3927) * 256, 256 + Math.sin(a * 0.3927) * 256); c.stroke(); }
  c.fillStyle = "#3A4048"; c.beginPath(); c.arc(256, 256, 34, 0, 6.3); c.fill();
});
// the crown wordmark: red channel letters (returns in dark metal) on standoffs proud of the louvre screen, with their raceway behind
const CrownSign2 = () => (
  <group position={[0, TW.top + 3.6, TW.z1 + 0.62]}>
    <mesh position={[0, 0, -0.25]}><boxGeometry args={[24.5, 0.35, 0.18]} /><meshStandardMaterial color="#3E4650" metalness={0.7} roughness={0.5} /></mesh>
    <Text3D text="EQUIFAX" size={4.4} depth={0.42} bevel={0.03} weight={800} color={EQ_RED} metalness={0.15} roughness={0.38} castShadow={false} />
  </group>
);
// the lobby seen through the ground-floor glass: stone floor, a timber back wall with the brushed-metal wordmark, the reception desk, downlights
const Lobby2 = () => {
  const m = useMemo(() => ({
    floor: pbr("marble014", { tile: 2.4, world: true, tint: "#E2E0DA", rough: 0.5, grid: [1.2, 1.2, 0.004, 0.25] }),
    wall: pbr("walnut_veneer", { tile: 2.4, world: true, tint: "#B08A66" }),
    ceil: pbr("painted_plaster_wall", { tile: 3, world: true, tint: "#E9ECEF" }),
    desk: pbr("marble020", { tile: 1.2, world: true, tint: "#E4DDD3" }),
    glass: new THREE.MeshStandardMaterial({ color: "#8FA6C2", transparent: true, opacity: 0.38, roughness: 0.05, metalness: 0.6, envMapIntensity: 0.6, depthWrite: false }),
    down: new THREE.MeshBasicMaterial({ color: "#FFF4E4" }),
  }), []);
  const downs = useMemo(() => { const o = []; for (let x = -16.5; x <= 16.5; x += 3) for (let z = 5; z <= 12.5; z += 2.5) o.push([x, z]); return o; }, []);
  const zg = TW.z1 - 1.0;
  return (
    <group>
      <mesh material={m.floor} position={[0, 0.012, (3 + zg) / 2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[36, zg - 3]} /></mesh>
      <mesh material={m.wall} position={[0, 3.6, 3]}><planeGeometry args={[36, 7.2]} /></mesh>
      <mesh material={m.ceil} position={[0, 7.2, (3 + zg) / 2]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[36, zg - 3]} /></mesh>
      {downs.map(([x, z], i) => <mesh key={i} material={m.down} position={[x, 7.19, z]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.13, 32]} /></mesh>)}
      <group position={[4.5, 4.4, 3.08]}><Text3D text="EQUIFAX" size={0.9} depth={0.08} bevel={0.006} weight={800} color="#D7DCE2" metalness={0.9} roughness={0.3} castShadow={false} /></group>
      <group position={[4.5, 0, 5.2]}>
        <mesh material={m.desk} position={[0, 0.52, 0]}><boxGeometry args={[5.2, 1.04, 0.7]} /></mesh>
        <mesh material={m.desk} position={[0, 1.07, 0.04]}><boxGeometry args={[5.3, 0.06, 0.82]} /></mesh>
      </group>
      <mesh material={m.glass} position={[0, 3.7, zg + 0.01]} userData={{ noShadow: true }}><planeGeometry args={[36, 7.4]} /></mesh>
    </group>
  );
};

// ══ the grounds ═══════════════════════════════════════════════════════════════════════════════════════════════════════
// z: tower front 15 → plaza 15–46 → lawns + the central walk 46–84 → the sign bed 84–88.6 → sidewalk 88.6–96 → kerb → street 96–110
const SHRUBS = (() => {
  const o = [];
  // two clipped hedge rows along the walk (both lawns' inner edges) and a few specimen shrubs on the lawns; the sign's own bed
  for (let i = 0; i < 7; i++) { o.push([-3.95, 50 + i * 4.8, 0.55, 0.8, 11 + i]); o.push([3.95, 50 + i * 4.8, 0.55, 0.8, 31 + i]); }
  for (const [x, z, r, h, s] of [[-12, 58, 1.0, 1.4, 51], [12.5, 64, 1.1, 1.5, 52], [-14, 74, 0.9, 1.2, 53], [11, 78, 0.9, 1.3, 54]]) o.push([x, z, r, h, s]);
  for (const [x, r, h, s] of [[-2.6, 0.5, 0.7, 61], [-1.85, 0.42, 0.55, 62], [1.95, 0.5, 0.7, 63], [2.7, 0.42, 0.55, 64]]) o.push([-7.2 + x, 86.3, r, h, s]);
  return o;
})();
export const Grounds = () => {
  useH2Invalidate();
  const m = useMemo(() => ({
    pave: pbr("granite_tile", { tile: 1.6, world: true, tint: "#C2C5CA", grid: [0.8, 0.4, 0.008, 0.45, 0, 0, 0.5] }),
    band: pbr("granite_tile", { tile: 1.2, world: true, tint: "#7E838B", grid: [0.8, 0.8, 0.008, 0.4] }),
    walk: pbr("concrete_pavement", { tile: 2.4, world: true, tint: "#C8C9C8" }),
    side: pbr("concrete_floor_02", { tile: 3.0, world: true, tint: "#B8BAB9", grid: [1.5, 1.5, 0.012, 0.45] }),
    kerb: pbr("granite_tile", { tile: 0.9, world: true, tint: "#A3A7AD", grid: [1.2, 10, 0.006, 0.4] }),
    grass: pbr("leafy_grass", { tile: 2.2, world: true, tint: "#9FB290" }),
    asph: pbr("asphalt_02", { tile: 4, world: true, tint: "#8F949C" }),
    pole: pbr("Metal009", { tile: 1, world: true, tint: "#353C45", metal: 0.8, rough: 0.55 }),
    head: new THREE.MeshStandardMaterial({ color: "#E6E2D8", roughness: 0.3, emissive: "#FFF6E6", emissiveIntensity: 0.15 }),
    paint: new THREE.MeshStandardMaterial({ color: "#E8E8E2", roughness: 0.75 }),
    yell: new THREE.MeshStandardMaterial({ color: "#D9B33E", roughness: 0.75 }),
    mulch: pbr("forrest_ground_01", { tile: 1.2, world: true, tint: "#B8A898" }),
  }), []);
  const kit = useMemo(() => {
    const k = new Kit();
    // granite bands across the plaza and the plaza's kerb edges against the lawns
    for (let z = 21; z <= 45; z += 6) k.box("band", 44, 0.03, 0.6, 0, 0.015, z);
    for (const x of [-22, 22]) k.box("kerb", 0.3, 0.16, 70, x, 0.08, 51);
    k.box("kerb", 18.4, 0.14, 0.3, -13, 0.07, 46.15); k.box("kerb", 18.4, 0.14, 0.3, 13, 0.07, 46.15);
    // the walk's granite edging, the lawn kerbs along the walk
    for (const x of [-3.15, 3.15]) k.box("kerb", 0.3, 0.12, 42.3, x, 0.06, 67.45);
    // the sign bed's granite edge
    k.box("kerb", 7.6, 0.2, 0.25, SIGN2[0], 0.1, 88.4); k.box("kerb", 0.25, 0.2, 4.2, SIGN2[0] - 3.7, 0.1, 86.4); k.box("kerb", 0.25, 0.2, 4.2, SIGN2[0] + 3.7, 0.1, 86.4);
    // the street kerb (with its gutter strip), bollards along the plaza edge, lane paint, the far kerb
    k.box("kerb", 160, 0.17, 0.3, 0, 0.085, 96.15); k.box("side", 160, 0.02, 0.45, 0, 0.01, 96.55);
    for (let x = -21; x <= 21; x += 3) if (Math.abs(x) > 4) k.add("pole", new THREE.CylinderGeometry(0.1, 0.11, 0.95, 32), [x, 0.475, 46.6]);
    for (let x = -80; x <= 80; x += 6) k.box("paint", 3, 0.012, 0.14, x, 0.006, 103.2);
    k.box("yell", 160, 0.012, 0.12, 0, 0.006, 103.0); k.box("kerb", 160, 0.17, 0.3, 0, 0.085, 110.2);
    return k.build(null, {});
  }, []);
  const shrubs = useMemo(() => { const ms = new Mesher(); SHRUBS.forEach(([x, z, r, h, s]) => shrub(ms, x, z, r, h, s, { mulch: false, rz: r * 0.9, dead: 2 })); return ms.build(shrubMats()); }, []);
  const lamps = [[-3.6, 57], [3.6, 67], [-3.6, 77], [-24, 89.4], [-14, 89.4], [10, 89.4], [26, 89.4], [-15, 30], [15, 30]];
  return (
    <group>
      {/* surfaces: plaza 15–46, walk 46–84.5, lawns, the sign bed, the sidewalk, the street, the far side */}
      <mesh material={m.pave} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 30.5]}><planeGeometry args={[44, 31]} /></mesh>
      <mesh material={m.pave} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 67.45]}><planeGeometry args={[6.3, 42.3]} /></mesh>
      {[-12.575, 12.575].map((x, i) => <mesh key={i} material={m.grass} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, 67.45]}><planeGeometry args={[18.85, 42.3]} /></mesh>)}
      <mesh material={m.mulch} rotation={[-Math.PI / 2, 0, 0]} position={[SIGN2[0], 0.05, 86.4]}><planeGeometry args={[7.2, 3.9]} /></mesh>
      <mesh material={m.side} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 92.5]}><planeGeometry args={[160, 7.6]} /></mesh>
      <mesh material={m.asph} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.004, 103.2]}><planeGeometry args={[160, 13.6]} /></mesh>
      <mesh material={m.side} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 116]}><planeGeometry args={[160, 11.6]} /></mesh>
      <mesh material={m.side} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.006, -60]}><planeGeometry args={[400, 150]} /></mesh>
      <mesh material={m.side} rotation={[-Math.PI / 2, 0, 0]} position={[-110, -0.006, 60]}><planeGeometry args={[176, 150]} /></mesh>
      <mesh material={m.side} rotation={[-Math.PI / 2, 0, 0]} position={[110, -0.006, 60]}><planeGeometry args={[176, 150]} /></mesh>
      {kit.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}
      <primitive object={shrubs} />
      {lamps.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh material={m.pole} position={[0, 0.2, 0]}><cylinderGeometry args={[0.16, 0.2, 0.4, 32]} /></mesh>
          <mesh material={m.pole} position={[0, 2.4, 0]}><cylinderGeometry args={[0.05, 0.07, 4.4, 32]} /></mesh>
          <mesh material={m.pole} position={[0, 4.7, 0]}><cylinderGeometry args={[0.3, 0.18, 0.28, 48]} /></mesh>
          <mesh material={m.head} position={[0, 4.55, 0]}><cylinderGeometry args={[0.24, 0.24, 0.04, 48]} /></mesh>
          <mesh material={m.pole} position={[0, 4.88, 0]}><cylinderGeometry args={[0.04, 0.3, 0.08, 48]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ══ the monument sign ═════════════════════════════════════════════════════════════════════════════════════════════════
const DW = 1360, DH = 1760;   // the LED face, 1.7 × 2.2 m at 800 px/m
const wrapLines = (c, text, maxW) => { const out = []; let line = ""; for (const w of text.split(" ")) { const t = line ? line + " " + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
const drawDisplay = (c, w, h, a0, a1, a2) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E2C58"); g.addColorStop(1, "#081C3D"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.textBaseline = "alphabetic";
  // header: the wordmark and the channel name, a rule
  c.textAlign = "left"; c.fillStyle = "#FFFFFF"; if ("letterSpacing" in c) c.letterSpacing = "10px"; c.font = `800 92px ${BODY}`; c.fillText("EQUIFAX", 90, 170);
  if ("letterSpacing" in c) c.letterSpacing = "6px"; c.textAlign = "right"; c.fillStyle = "#9FC0EA"; c.font = `700 44px ${BODY}`; c.fillText("NEWSROOM", w - 90, 162);
  if ("letterSpacing" in c) c.letterSpacing = "0px"; c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(90, 215, w - 180, 4);
  // the standby page: the newsroom headline and its date
  if (a0 > 0) {
    c.globalAlpha = a0; c.textAlign = "left";
    c.fillStyle = "#9FC0EA"; c.font = `700 46px ${BODY}`; c.fillText("AUGUST 4, 2022", 90, 330);
    c.fillStyle = "#FFFFFF"; c.font = `700 104px ${BODY}`;
    wrapLines(c, "Credit scoring and the Equifax coding issue", w - 180).forEach((l, i) => c.fillText(l, 90, 470 + i * 122));
    c.globalAlpha = 1;
  }
  c.textAlign = "center";
  if (a1 > 0) {
    c.globalAlpha = a1;
    c.fillStyle = "#BFD6F2"; if ("letterSpacing" in c) c.letterSpacing = "12px"; c.font = `700 84px ${BODY}`; c.fillText("FEWER THAN", w / 2 + 6, 395);
    if ("letterSpacing" in c) c.letterSpacing = "-4px"; c.fillStyle = "#FFFFFF"; c.font = `800 300px ${BODY}`; c.fillText("300,000", w / 2, 680);
    if ("letterSpacing" in c) c.letterSpacing = "12px"; c.fillStyle = "#BFD6F2"; c.font = `700 84px ${BODY}`; c.fillText("CONSUMERS", w / 2 + 6, 800);
    c.globalAlpha = 1;
  }
  if (a2 > 0) {
    c.globalAlpha = a2;
    c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(w * 0.18, 880, w * 0.64, 4);
    if ("letterSpacing" in c) c.letterSpacing = "8px"; c.fillStyle = "#BFD6F2"; c.font = `700 70px ${BODY}`; c.fillText("SAW A SCORE SHIFT OF", w / 2 + 4, 1010);
    if ("letterSpacing" in c) c.letterSpacing = "-4px"; c.font = `800 300px ${BODY}`;
    const t1 = "25+", w1 = c.measureText(t1).width;
    if ("letterSpacing" in c) c.letterSpacing = "10px"; c.font = `700 130px ${BODY}`;
    const t2 = "POINTS", w2 = c.measureText(t2).width, gap = 40, x0 = (w - (w1 + gap + w2)) / 2;
    c.textAlign = "left";
    if ("letterSpacing" in c) c.letterSpacing = "-4px"; c.font = `800 300px ${BODY}`; c.fillStyle = "#FFFFFF"; c.fillText(t1, x0, 1300);
    if ("letterSpacing" in c) c.letterSpacing = "10px"; c.font = `700 130px ${BODY}`; c.fillStyle = "#FFFFFF"; c.fillText(t2, x0 + w1 + gap, 1300);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    c.textAlign = "center"; c.globalAlpha = 1;
  }
  // the footer: the source line (always on once the figures show), page dots
  if (a1 > 0) {
    c.globalAlpha = a1; c.fillStyle = "rgba(255,255,255,0.28)"; c.fillRect(90, h - 250, w - 180, 3);
    c.fillStyle = "#9FC0EA"; c.font = `600 48px ${BODY}`; c.textAlign = "left"; c.fillText("Source: Equifax, August 4, 2022", 90, h - 170);
    c.globalAlpha = 1;
  }
  c.textAlign = "center";
  for (let i = 0; i < 3; i++) { c.fillStyle = i === (a1 > 0.5 ? 1 : 0) ? "#FFFFFF" : "rgba(255,255,255,0.3)"; c.beginPath(); c.arc(w / 2 - 50 + i * 50, h - 80, 12, 0, 6.3); c.fill(); }
  // the LED face's fine pixel pitch
  c.fillStyle = "rgba(0,0,0,0.10)"; for (let x = 0; x < w; x += 5) c.fillRect(x, 0, 1, h); for (let y = 0; y < h; y += 5) c.fillRect(0, y, w, 1);
};
const aluTex = () => canvasTex("h2_alu", 1024, 256, (c, w, h) => {
  c.fillStyle = "#C3C8CE"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "90,96,104"},${0.04 + rnd(i + 1) * 0.08})`; c.fillRect(0, rnd(i + 2) * h, w, 1); }
});
export const Monument = ({ f }) => {
  const m = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = DW; cv.height = DH;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    return {
      cv, tex, last: null,
      face: new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: "#FFFFFF", emissiveIntensity: 0.85, color: "#202428", roughness: 0.25, metalness: 0.1 }),
      plinth: pbr("granite_tile", { tile: 0.9, world: true, tint: "#8A9099", grid: [0.9, 10, 0.004, 0.4] }),
      stone: pbr("marble_01", { tile: 1.8, world: true, tint: "#E9E2D4" }),
      cap: pbr("granite_tile", { tile: 0.8, world: true, tint: "#62676F" }),
      steel: pbr("Metal009", { tile: 0.6, world: true, tint: "#2B3036", metal: 0.85, rough: 0.45 }),
      alu: new THREE.MeshStandardMaterial({ map: aluTex(), metalness: 0.85, roughness: 0.35 }),
    };
  }, []);
  const q = (x) => Math.round(x * 8) / 8;
  const a1 = q(ease(f, T_LINE1 - 2, T_LINE1 + 4)), a2 = q(ease(f, T_LINE2 - 2, T_LINE2 + 4)), a0 = 1 - q(ease(f, T_LINE1 - 6, T_LINE1 - 1));
  const key = a0 + "|" + a1 + "|" + a2;
  if (m.last !== key) { fontSafeDraw("h2_display", m.cv, (c, w, h) => drawDisplay(c, w, h, a0, a1, a2), () => { m.tex.needsUpdate = true; }); m.tex.needsUpdate = true; m.last = key; }
  // body: 2.3 wide × 0.7 deep, 0.42 → 4.3 m; the head panel 3.55–4.15; the display 1.7 × 2.2 centred at 2.15 on the front
  return (
    <group position={SIGN2}>
      <mesh material={m.plinth} position={[0, 0.21, 0]}><boxGeometry args={[2.8, 0.42, 1.0]} /></mesh>
      <mesh material={m.cap} position={[0, 0.43, 0]}><boxGeometry args={[2.6, 0.03, 0.86]} /></mesh>
      <mesh material={m.stone} position={[0, 0.44 + 1.93, 0]}><boxGeometry args={[2.3, 3.86, 0.7]} /></mesh>
      <mesh material={m.cap} position={[0, 4.3 + 0.05, 0]}><boxGeometry args={[2.42, 0.1, 0.8]} /></mesh>
      {/* the head panel: brushed aluminium in a steel frame, red channel letters on 20 mm standoffs */}
      <mesh material={m.steel} position={[0, 3.82, 0.36]}><boxGeometry args={[2.06, 0.66, 0.04]} /></mesh>
      <mesh material={m.alu} position={[0, 3.82, 0.385]}><boxGeometry args={[1.98, 0.58, 0.012]} /></mesh>
      <Text3D text="EQUIFAX" size={0.3} depth={0.05} bevel={0.004} weight={800} color={EQ_RED} roughness={0.38} metalness={0.1} position={[0, 3.82, 0.43]} />
      {/* the LED display: a steel bezel round the face, a vent strip under it */}
      <mesh material={m.steel} position={[0, 2.15, 0.36]}><boxGeometry args={[1.86, 2.36, 0.06]} /></mesh>
      <mesh material={m.face} position={[0, 2.15, 0.392]} userData={{ noShadow: true }}><planeGeometry args={[1.7, 2.2]} /></mesh>
      <mesh material={m.steel} position={[0, 0.82, 0.36]}><boxGeometry args={[1.0, 0.12, 0.03]} /></mesh>
      {[...Array(10)].map((_, i) => <mesh key={i} position={[-0.45 + i * 0.1, 0.82, 0.377]}><boxGeometry args={[0.06, 0.05, 0.006]} /><meshStandardMaterial color="#0C0E11" roughness={0.9} /></mesh>)}
    </group>
  );
};

// ══ the city round the campus (day): blocks of towers, the campus itself kept clear ═══════════════════════════════════
const cityTex = () => {
  const t = canvasTex("h2_city_day", 1024, 1024, (c, w, h) => {
    const cw = w / 16, rh = h / 8;
    c.fillStyle = "#9AA3AF"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let q = 0; q < 16; q++) {
      const s = r * 17 + q * 5 + 900, x = q * cw + 5, y = r * rh + 10, ww = cw - 10, hh = rh - 22;
      const k = rnd(s) * 26; c.fillStyle = `rgb(${84 + k},${100 + k},${124 + k})`; c.fillRect(x, y, ww, hh);
      c.fillStyle = "rgba(255,255,255,0.14)"; c.fillRect(x, y, ww, hh * 0.3);
      c.fillStyle = "rgba(230,235,240,0.18)"; c.fillRect(x + 3, y + 4, ww - 6, 3);
      if (rnd(s + 2) < 0.3) { for (let yy = y; yy < y + hh * 0.4; yy += 5) { c.fillStyle = "rgba(220,224,230,0.5)"; c.fillRect(x, yy, ww, 3); } }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
export const City2 = () => {
  useH2Invalidate();
  const built = useMemo(() => {
    const k = new Kit();
    for (let bx = -6; bx <= 6; bx++) for (let bz = -6; bz <= 6; bz++) {
      const cx = bx * 56, cz = bz * 56;
      if (Math.abs(cx) < 70 && cz > -45 && cz < 140) continue;                     // the campus and the street in front
      const R = (q) => rnd(3000 + bx * 37 + bz * 101 + q);
      const dist = Math.hypot(cx, cz); if (dist > 340) continue;
      const n = 1 + Math.floor(R(1) * 3);
      for (let i = 0; i < n; i++) {
        const w = 14 + R(i * 3 + 2) * 20, d = 14 + R(i * 3 + 3) * 20;
        const x = cx + (R(i * 5 + 4) - 0.5) * (40 - w), z = cz + (R(i * 5 + 5) - 0.5) * (40 - d);
        const hgt = Math.round((24 + R(i + 6) * (dist < 150 ? 60 : 120)) / 3) * 3;
        k.boxF("win", w, hgt, d, x, hgt / 2, z, "py ny");
        k.box("roof", w + 0.4, 0.5, d + 0.4, x, hgt + 0.25, z);
        if (R(i + 30) < 0.7) k.box("plant", w * 0.3, 2.4, d * 0.3, x + w * 0.15, hgt + 1.7, z - d * 0.1);
      }
    }
    return k.build(null, { win: 1 / 24, roof: 1 / 6, plant: 1 / 3 });
  }, []);
  const m = useMemo(() => ({
    win: new THREE.MeshStandardMaterial({ map: cityTex(), roughness: 0.35, metalness: 0.25 }),
    roof: pbr("concrete_floor_02", { tile: 6, world: true, tint: "#8C939D" }),
    plant: pbr("Metal009", { tile: 3, world: true, tint: "#9AA3AE", metal: 0.6 }),
  }), []);
  return <group>{built.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} userData={{ noShadow: true }} />)}</group>;
};

export const HQDay = ({ f }) => (
  <group>
    <Air2 />
    <Sky2 />
    <City2 />
    <Tower2 />
    <Grounds />
    <Monument f={f} />
  </group>
);
