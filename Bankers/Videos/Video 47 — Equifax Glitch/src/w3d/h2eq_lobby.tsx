// @ts-nocheck
// ★ V47 rev 2 builder H — THE EQUIFAX HEADQUARTERS LOBBY (fund). Timur: "the visual of $100 million, it's great, we keep it, but overall the scene
//   is weird … include the background, the floor … something to connect it to Equifax … the 100 million should be in the Equifax building …
//   make everything really textured … the floor … add more detail to the background visuals."
//   A real corporate lobby, double height (7.2 m): polished cream marble floor in 1.2 m slabs with a dark granite inlay under the display;
//   the reception wall of smoked-walnut slats with EQUIFAX in brushed-stainless channel letters on standoffs, flanked by dark veined marble
//   panels; a stone-fronted reception desk (quartz top, walnut plinth, steel reveal) with monitors, a phone, a visitor check-in tablet and an
//   orchid; security speed gates either side; stone planters with tall shrubs; an elevator bank (left) and a framed painting (right); a
//   plaster ceiling with linear light slots and downlights. In the middle, on the inlay: the $100M stretch-wrapped pallet (heq_cash) inside
//   four polished stanchions with navy ropes, and a pedestal sign holder: SETTLEMENT FUND / $100,000,000 with its case line.
//   Local frame: the room x −12…12, z −9 (reception wall) … 10 (entrance glass), the pallet centred on the origin.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { useFrame } from "@react-three/fiber";
import { Kit } from "./bld_kit";
import { BODY } from "./fonts3d";
import { pbr, useH2Invalidate } from "./h2eq_pbr";
import { Text3D } from "./clean46";
import { Mesher } from "./town_parts";
import { shrub, shrubMats } from "./d_shrub";
import { Cash100M, LOAD, PALLET } from "./heq_cash";
import { Contact } from "./heq_tower";

export const LOB = { x0: -12, x1: 12, zw: -9, zg: 10, h: 7.2 };
const WALLZ = LOB.zw;

// ── print: the sign holder's poster, the visitor tablet, the painting, the elevator indicators ──────────────────────────────
const posterTex = () => canvasTex("h2_fundposter", 1100, 1500, (c, w, h) => {
  c.fillStyle = "#F4F3EF"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,115,105" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#0B1F3A"; c.fillRect(0, 0, w, 210);
  c.textBaseline = "alphabetic"; c.textAlign = "center";
  c.fillStyle = "#FFFFFF"; if ("letterSpacing" in c) c.letterSpacing = "14px"; c.font = `800 96px ${BODY}`; c.fillText("EQUIFAX", w / 2 + 7, 140);
  if ("letterSpacing" in c) c.letterSpacing = "10px"; c.fillStyle = "#0B1F3A"; c.font = `700 64px ${BODY}`; c.fillText("SETTLEMENT FUND", w / 2 + 5, 380);
  c.fillStyle = "#C8102E"; c.fillRect(w / 2 - 60, 425, 120, 8);
  if ("letterSpacing" in c) c.letterSpacing = "-3px"; c.fillStyle = "#0B1F3A"; c.font = `800 150px ${BODY}`; c.fillText("$100,000,000", w / 2, 650);
  if ("letterSpacing" in c) c.letterSpacing = "2px"; c.fillStyle = "#3A4B63"; c.font = `600 46px ${BODY}`;
  c.fillText("In re Equifax Fair Credit", w / 2, 800); c.fillText("Reporting Act Litigation", w / 2, 864);
  c.font = `500 40px ${BODY}`; c.fillText("No. 1:22-cv-3072 (N.D. Ga.)", w / 2, 940);
  c.fillStyle = "rgba(11,31,58,0.25)"; c.fillRect(120, 1010, w - 240, 3);
  c.fillStyle = "#3A4B63"; c.font = `500 38px ${BODY}`; c.textAlign = "left";
  ["Non-reversionary settlement fund", "Claims must be filed online or", "postmarked by December 28, 2026"].forEach((t, i) => c.fillText(t, 120, 1090 + i * 58));
  c.textAlign = "center"; c.fillStyle = "#6B7A8E"; c.font = `500 30px ${BODY}`; c.fillText("Equifax denies that it violated the law.", w / 2, 1400);
});
const tabletTex = () => canvasTex("h2_tablet", 768, 1024, (c, w, h) => {
  c.fillStyle = "#F7F8FA"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#0B1F3A"; c.fillRect(0, 0, w, 150);
  c.textAlign = "center"; c.fillStyle = "#FFFFFF"; if ("letterSpacing" in c) c.letterSpacing = "8px"; c.font = `800 64px ${BODY}`; c.fillText("EQUIFAX", w / 2 + 4, 98);
  if ("letterSpacing" in c) c.letterSpacing = "0px"; c.fillStyle = "#0B1F3A"; c.font = `700 58px ${BODY}`; c.fillText("Welcome", w / 2, 290);
  c.fillStyle = "#56657A"; c.font = `500 34px ${BODY}`; c.fillText("Visitor check-in", w / 2, 350);
  [["Full name", 430], ["Company", 560], ["Visiting", 690]].forEach(([t, y]) => { c.textAlign = "left"; c.fillStyle = "#56657A"; c.font = `600 28px ${BODY}`; c.fillText(t, 80, y); c.strokeStyle = "#C3CAD4"; c.lineWidth = 3; c.strokeRect(80, y + 14, w - 160, 70); });
  c.fillStyle = "#1F5FBF"; c.fillRect(80, 860, w - 160, 96); c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.font = `700 40px ${BODY}`; c.fillText("Sign in", w / 2, 922);
});
const paintTex = () => canvasTex("h2_painting", 1200, 900, (c, w, h) => {
  // an abstract landscape in oils: layered horizon bands, broken brush strokes, a low sun
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5E7FA8"); g.addColorStop(0.45, "#C9B992"); g.addColorStop(0.62, "#7C8A66"); g.addColorStop(1, "#3E4A36"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2400; i++) { const y = rnd(i) * h, x = rnd(i + 1) * w, L = 20 + rnd(i + 2) * 70; const t = y / h; c.strokeStyle = `rgba(${t < 0.45 ? "230,235,240" : t < 0.62 ? "120,96,60" : "30,40,26"},${0.06 + rnd(i + 3) * 0.12})`; c.lineWidth = 3 + rnd(i + 4) * 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y + (rnd(i + 5) - 0.5) * 8); c.stroke(); }
  c.fillStyle = "rgba(240,190,120,0.75)"; c.beginPath(); c.arc(w * 0.68, h * 0.42, 46, 0, 6.3); c.fill();
  c.fillStyle = "rgba(40,52,40,0.8)"; c.beginPath(); c.moveTo(0, h * 0.64); for (let x = 0; x <= w; x += 40) c.lineTo(x, h * (0.6 + 0.05 * Math.sin(x / 130) + rnd(x) * 0.02)); c.lineTo(w, h); c.lineTo(0, h); c.fill();
});
const floorIndTex = () => canvasTex("h2_liftind", 512, 128, (c, w, h) => {
  c.fillStyle = "#0E1114"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#E8EEF6"; c.textAlign = "center"; c.font = `700 72px ${BODY}`; c.fillText("L", w * 0.3, 94); c.fillText("▲", w * 0.7, 92);
});
// the pallet placard (a printed sheet in a clear sleeve on the stretch film): what the load is
const placardTex = () => canvasTex("h2_placard", 1200, 860, (c, w, h) => {
  c.fillStyle = "#F6F5F1"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,115,105" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.strokeStyle = "#0B1F3A"; c.lineWidth = 10; c.strokeRect(24, 24, w - 48, h - 48);
  c.fillStyle = "#0B1F3A"; c.fillRect(24, 24, w - 48, 150);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#FFFFFF"; if ("letterSpacing" in c) c.letterSpacing = "12px"; c.font = `800 84px ${BODY}`; c.fillText("SETTLEMENT FUND", w / 2 + 6, 128);
  if ("letterSpacing" in c) c.letterSpacing = "-3px"; c.fillStyle = "#0B1F3A"; c.font = `800 158px ${BODY}`; c.fillText("$100,000,000", w / 2, 390);
  if ("letterSpacing" in c) c.letterSpacing = "2px"; c.fillStyle = "#3A4B63"; c.font = `600 56px ${BODY}`;
  c.fillText("100 BRICKS OF $1,000,000", w / 2, 530); c.fillText("1,000,000 NOTES OF $100", w / 2, 610);
  c.fillStyle = "rgba(11,31,58,0.3)"; c.fillRect(90, 670, w - 180, 3);
  c.textAlign = "left"; c.font = `500 40px ${BODY}`; c.fillStyle = "#3A4B63"; c.fillText("PALLET 1 OF 1", 90, 750); c.textAlign = "right"; c.fillText("ABOUT 1 TONNE", w - 90, 750);
});
const ropeTex = () => canvasTex("h2_velvet", 256, 64, (c, w, h) => { c.fillStyle = "#1A2C55"; c.fillRect(0, 0, w, h); for (let i = 0; i < 2000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "120,140,200"},${rnd(i + 1) * 0.18})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1, 2); } });

// a catenary rope between two posts (a tube along a sagging curve)
const rope = (a, b, sag) => {
  const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.018, 12, false);
};

export const Lobby = () => {
  useH2Invalidate();
  const m = useMemo(() => ({
    floor: pbr("marble014", { tile: 2.4, world: true, tint: "#E7E3DB", rough: 0.35, grid: [1.2, 1.2, 0.003, 0.3] }),
    // ★ F1: the inlay is a honed warm-grey marble (not a dark polished field: under the band it read as a mirror with a ghost of the pallet in it)
    inlay: pbr("marble020", { tile: 1.6, world: true, tint: "#B9B1A6", rough: 0.85, env: 0.35, grid: [1.2, 1.2, 0.003, 0.3] }),
    slat: pbr("smoked_walnut_veneer", { tile: 1.6, world: true, tint: "#B58E6A", rot: Math.PI / 2 }),
    reveal: new THREE.MeshStandardMaterial({ color: "#1B1815", roughness: 0.9 }),
    dark: pbr("marble016", { tile: 2.4, world: true, tint: "#C8CCD2", rough: 0.4, grid: [1.2, 2.4, 0.004, 0.45] }),
    plaster: pbr("painted_plaster_wall", { tile: 3, world: true, tint: "#E6E3DD" }),
    ceil: pbr("painted_plaster_wall", { tile: 3, world: true, tint: "#ECEBE7" }),
    front: pbr("marble020", { tile: 1.4, world: true, tint: "#EDE6DC", rough: 0.4 }),
    quartz: pbr("marble014", { tile: 1.0, world: true, tint: "#F4F2EE", rough: 0.25 }),
    walnut: pbr("walnut_veneer", { tile: 1.0, world: true, tint: "#8C6A4E" }),
    steel: pbr("Metal009", { tile: 0.8, world: true, tint: "#C9CED4", metal: 0.9, rough: 0.32 }),
    dsteel: pbr("Metal009", { tile: 0.8, world: true, tint: "#3A3F46", metal: 0.8, rough: 0.45 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#E8ECF0", metalness: 1.0, roughness: 0.12, envMapIntensity: 1.4 }),
    black: new THREE.MeshStandardMaterial({ color: "#121417", roughness: 0.4, metalness: 0.3 }),
    gwing: new THREE.MeshStandardMaterial({ color: "#BFD3E6", transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.3, depthWrite: false }),
    planter: pbr("granite_tile", { tile: 1.0, world: true, tint: "#6A6E75", grid: [0.6, 10, 0.004, 0.3] }),
    soil: pbr("forrest_ground_01", { tile: 1.0, world: true, tint: "#8A7A6A" }),
    slot: new THREE.MeshStandardMaterial({ color: "#FFF6E6", emissive: "#FFF1DC", emissiveIntensity: 1.0, roughness: 0.6 }),
    rope: new THREE.MeshStandardMaterial({ map: ropeTex(), roughness: 0.9 }),
    poster: new THREE.MeshStandardMaterial({ map: posterTex(), roughness: 0.55 }),
    tablet: new THREE.MeshStandardMaterial({ map: tabletTex(), emissiveMap: tabletTex(), emissive: "#FFFFFF", emissiveIntensity: 0.55, roughness: 0.2 }),
    paint: new THREE.MeshStandardMaterial({ map: paintTex(), roughness: 0.8 }),
    ind: new THREE.MeshStandardMaterial({ map: floorIndTex(), emissiveMap: floorIndTex(), emissive: "#FFFFFF", emissiveIntensity: 0.7 }),
  }), []);
  // ── the architecture (one Kit build): walls, slats, reveals, the desk, the gates, the planters, the lift bank ──
  const geo = useMemo(() => {
    const k = new Kit();
    // the reception wall: walnut slats (60 mm, 30 mm gaps) over a dark reveal panel, x −6…6, full height
    k.box("reveal", 12.0, LOB.h, 0.05, 0, LOB.h / 2, WALLZ + 0.025);
    for (let x = -5.97; x <= 5.97; x += 0.09) k.box("slat", 0.06, LOB.h - 0.02, 0.045, x, LOB.h / 2, WALLZ + 0.075);
    // flanking stone panels (x ±6…12), shadow-gap reveals at their edges, a steel base trim
    for (const s of [-1, 1]) { k.box("dark", 6, LOB.h, 0.06, s * 9.05, LOB.h / 2, WALLZ + 0.03); k.box("reveal", 0.04, LOB.h, 0.08, s * 6.03, LOB.h / 2, WALLZ + 0.04); k.box("dsteel", 6, 0.1, 0.07, s * 9.05, 0.05, WALLZ + 0.07); }
    // side walls (plaster) and the ceiling soffit band
    k.box("plaster", 0.1, LOB.h, 19, LOB.x0 - 0.05, LOB.h / 2, 0.5); k.box("plaster", 0.1, LOB.h, 19, LOB.x1 + 0.05, LOB.h / 2, 0.5);
    // ── the reception desk (6 m, 1.1 m high): walnut plinth set back, stone front panels with steel reveals, quartz top + raised ledge ──
    const dz = -6.2;
    k.box("walnut", 5.8, 0.12, 0.7, 0, 0.06, dz - 0.05);
    for (let i = 0; i < 4; i++) k.box("front", 1.48, 0.95, 0.06, -2.24 + i * 1.495, 0.12 + 0.475, dz + 0.32);
    for (let i = 0; i <= 4; i++) k.box("steel", 0.012, 0.95, 0.064, -2.99 + i * 1.495, 0.12 + 0.475, dz + 0.32);
    k.box("front", 0.06, 0.95, 0.75, -3.0, 0.595, dz); k.box("front", 0.06, 0.95, 0.75, 3.0, 0.595, dz);
    k.box("quartz", 6.1, 0.05, 0.36, 0, 1.095, dz + 0.24);         // the raised transaction ledge
    k.box("quartz", 5.9, 0.04, 0.8, 0, 0.76, dz - 0.1);            // the work top behind
    k.box("steel", 6.1, 0.012, 0.01, 0, 1.068, dz + 0.418);        // the steel nosing under the ledge
    // speed gates (security turnstiles): three stainless pedestals each side, glass wings
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const x = s * (4.6 + i * 0.95);
      k.box("steel", 0.22, 1.0, 1.6, x, 0.5, -4.6); k.box("black", 0.2, 0.02, 1.5, x, 1.01, -4.6); k.box("black", 0.12, 0.08, 0.1, x, 1.02, -3.95);
    }
    // stone planters either side of the desk
    for (const s of [-1, 1]) { const x = s * 4.0, z = -8.1; k.box("planter", 1.6, 0.8, 0.1, x, 0.4, z - 0.5); k.box("planter", 1.6, 0.8, 0.1, x, 0.4, z + 0.5); k.box("planter", 0.1, 0.798, 0.9, x - 0.75, 0.399, z); k.box("planter", 0.1, 0.798, 0.9, x + 0.75, 0.399, z); k.box("soil", 1.4, 0.04, 0.9, x, 0.72, z); }
    // the elevator bank on the left wall: three stainless doors in stone surrounds, call buttons, indicators
    for (let i = 0; i < 3; i++) { const z = -5.5 + i * 3.0; k.box("dark", 0.08, 3.2, 1.9, LOB.x0 + 0.04, 1.6, z); k.box("steel", 0.04, 2.6, 1.3, LOB.x0 + 0.1, 1.3, z); k.box("reveal", 0.045, 2.6, 0.01, LOB.x0 + 0.105, 1.3, z); k.box("dsteel", 0.03, 0.22, 0.1, LOB.x0 + 0.1, 1.15, z + 0.9); }
    // the painting's frame on the right wall
    k.box("walnut", 0.06, 2.0, 2.6, LOB.x1 - 0.03, 3.4, -3.5);
    // the ceiling: plaster with linear light slots across the room and a coffer edge
    k.box("ceil", 24, 0.1, 19, 0, LOB.h + 0.05, 0.5);
    return k.build(null, {});
  }, []);
  const slots = useMemo(() => { const o = []; for (let z = -7.5; z <= 8; z += 2.4) o.push(z); return o; }, []);
  const downs = useMemo(() => { const o = []; for (let x = -10.5; x <= 10.5; x += 3) for (const z of [-7.9, -1.1, 4.9]) o.push([x, z]); return o; }, []);
  const stanch = useMemo(() => [[-1.35, -1.25], [1.35, -1.25], [1.35, 1.25], [-1.35, 1.25]], []);
  const ropes = useMemo(() => { const H = 0.92; const r = []; for (let i = 0; i < 4; i++) { const a = stanch[i], b = stanch[(i + 1) % 4]; if (i === 2) continue; r.push(rope([a[0], H, a[1]], [b[0], H, b[1]], 0.16)); } return r; }, []);
  const plants = useMemo(() => { const ms = new Mesher(); for (const s of [-1, 1]) { shrub(ms, s * 4.0 - 0.35, -8.1, 0.55, 1.7, s > 0 ? 71 : 72, { mulch: false, y0: 0.74, rz: 0.4, dead: 0 }); shrub(ms, s * 4.0 + 0.4, -8.0, 0.45, 1.35, s > 0 ? 73 : 74, { mulch: false, y0: 0.74, rz: 0.35, dead: 0 }); } return ms.build(shrubMats()); }, []);
  return (
    <group>
      {/* floors: the marble field, the dark inlay under the display (5 mm proud), the entrance mat zone */}
      <mesh material={m.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.5]} userData={{ noShadow: false }}><planeGeometry args={[24, 19]} /></mesh>
      <mesh material={m.inlay} position={[0, 0.0025, 0]}><boxGeometry args={[3.6, 0.005, 3.6]} /></mesh>
      {/* ★ F1: a brushed-steel border strip round the inlay */}
      {[[0, 1.81, 3.64, 0.04], [0, -1.81, 3.64, 0.04], [1.81, 0, 0.04, 3.58], [-1.81, 0, 0.04, 3.58]].map(([x, z, w, d], i) => <mesh key={"ib" + i} material={m.steel} position={[x, 0.003, z]}><boxGeometry args={[w, 0.006, d]} /></mesh>)}
      {geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} userData={b.key === "ceil" || b.key === "plaster" || b.key === "slat" || b.key === "reveal" || b.key === "dark" ? { noShadow: true } : {}} />)}
      {/* the speed gates' glass wings */}
      {[-1, 1].flatMap((s) => [0, 1].map((i) => <mesh key={s + "w" + i} material={m.gwing} position={[s * (4.6 + i * 0.95 + 0.475), 0.75, -4.4]} userData={{ noShadow: true }}><boxGeometry args={[0.7, 0.9, 0.012]} /></mesh>))}
      {/* the light slots and downlights in the ceiling */}
      {slots.map((z, i) => <mesh key={"s" + i} material={m.slot} position={[0, LOB.h - 0.005, z]} rotation={[Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><planeGeometry args={[20, 0.08]} /></mesh>)}
      {downs.map(([x, z], i) => <mesh key={"d" + i} material={m.slot} position={[x, LOB.h - 0.006, z]} rotation={[Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><circleGeometry args={[0.09, 32]} /></mesh>)}
      {/* EQUIFAX in brushed stainless channel letters, 40 mm proud of the slats on standoffs */}
      <group position={[0, 4.35, WALLZ + 0.16]}><Text3D text="EQUIFAX" size={0.66} depth={0.08} bevel={0.006} weight={800} color="#DDE2E8" metalness={0.92} roughness={0.26} /></group>
      {/* on the desk: two monitors (backs to us), a desk phone, the visitor tablet on its stand facing the lobby, an orchid */}
      {[-1.1, 1.1].map((x, i) => (
        <group key={"mon" + i} position={[x, 0.78, -6.55]}>
          <mesh material={m.dsteel} position={[0, 0.01, 0]}><boxGeometry args={[0.24, 0.02, 0.2]} /></mesh>
          <mesh material={m.dsteel} position={[0, 0.2, -0.04]}><boxGeometry args={[0.05, 0.38, 0.03]} /></mesh>
          <mesh material={m.black} position={[0, 0.44, 0.0]}><boxGeometry args={[0.62, 0.38, 0.05]} /></mesh>
        </group>
      ))}
      <group position={[2.1, 1.12, -6.02]} rotation={[-0.5, 0, 0]}>
        <mesh material={m.dsteel} position={[0, 0, -0.006]}><boxGeometry args={[0.2, 0.26, 0.012]} /></mesh>
        <mesh material={m.tablet} position={[0, 0, 0.0005]} userData={{ noShadow: true }}><planeGeometry args={[0.18, 0.24]} /></mesh>
      </group>
      <mesh material={m.dsteel} position={[2.1, 1.13, -6.08]}><cylinderGeometry args={[0.012, 0.03, 0.06, 16]} /></mesh>
      <group position={[-2.2, 1.12, -6.1]}>
        <mesh material={m.quartz} position={[0, 0.07, 0]}><cylinderGeometry args={[0.07, 0.06, 0.14, 32]} /></mesh>
        {[0, 1, 2].map((i) => <mesh key={i} material={m.walnut} position={[0.01 * i, 0.3, 0.0]} rotation={[0, 0, (i - 1) * 0.12]}><cylinderGeometry args={[0.004, 0.004, 0.36, 8]} /></mesh>)}
        {[...Array(9)].map((_, i) => <mesh key={"o" + i} position={[Math.sin(i * 1.3) * 0.08, 0.36 + i * 0.022, Math.cos(i * 1.3) * 0.04 + 0.02]}><sphereGeometry args={[0.026, 16, 12]} /><meshStandardMaterial color={i % 2 ? "#F4EEF2" : "#F8F2F6"} roughness={0.6} /></mesh>)}
      </group>
      {/* the painting on the right wall, the lift indicators */}
      <mesh material={m.paint} position={[LOB.x1 - 0.065, 3.4, -3.5]} rotation={[0, -Math.PI / 2, 0]} userData={{ noShadow: true }}><planeGeometry args={[2.45, 1.85]} /></mesh>
      {[0, 1, 2].map((i) => <mesh key={"li" + i} material={m.ind} position={[LOB.x0 + 0.125, 2.85, -5.5 + i * 3]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.4, 0.1]} /></mesh>)}
      <primitive object={plants} />
      {/* THE CASH on display: the pallet on the inlay, its contact shadow, four stanchions with navy velvet ropes (open at the front) */}
      <group position={[0, 0.005, 0]}><Cash100M /></group>
      {/* the placard in its clear sleeve, taped on the film over the band */}
      <mesh position={[0, PALLET.h + 1.14, LOAD.d / 2 + 0.042]}><boxGeometry args={[0.47, 0.34, 0.004]} /><meshStandardMaterial color="#EEF2F4" roughness={0.12} metalness={0.0} transparent opacity={0.14} depthWrite={false} /></mesh>
      <mesh position={[0, PALLET.h + 1.14, LOAD.d / 2 + 0.038]}><planeGeometry args={[0.44, 0.315]} /><meshStandardMaterial map={placardTex()} roughness={0.6} /></mesh>
      <Contact position={[0, 0.009, 0]} w={1.9} d={1.7} opacity={0.65} />
      {stanch.map(([x, z], i) => (
        <group key={"st" + i} position={[x, 0.005, z]}>
          <mesh material={m.chrome} position={[0, 0.015, 0]}><cylinderGeometry args={[0.17, 0.18, 0.03, 48]} /></mesh>
          <mesh material={m.chrome} position={[0, 0.48, 0]}><cylinderGeometry args={[0.025, 0.025, 0.92, 32]} /></mesh>
          <mesh material={m.chrome} position={[0, 0.96, 0]}><sphereGeometry args={[0.045, 32, 24]} /></mesh>
        </group>
      ))}
      {ropes.map((g, i) => <mesh key={"r" + i} geometry={g} material={m.rope} />)}
      {/* the pedestal sign holder: a weighted base, a chrome post, a tilted frame holding the printed poster */}
      <group position={[1.55, 0.005, 1.55]} rotation={[0, -0.35, 0]}>
        <mesh material={m.chrome} position={[0, 0.012, 0]}><cylinderGeometry args={[0.2, 0.21, 0.024, 48]} /></mesh>
        <mesh material={m.chrome} position={[0, 0.5, 0]}><cylinderGeometry args={[0.018, 0.018, 0.98, 24]} /></mesh>
        <group position={[0, 1.22, 0.02]} rotation={[-0.32, 0, 0]}>
          <mesh material={m.dsteel}><boxGeometry args={[0.6, 0.8, 0.02]} /></mesh>
          <mesh material={m.poster} position={[0, 0, 0.0115]}><planeGeometry args={[0.55, 0.75]} /></mesh>
        </group>
      </group>
    </group>
  );
};
// the lobby's practical light: warm spots from the ceiling onto the display, a wash on the reception wall
export const LobbyLights = () => {
  const t1 = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 0.7, 0); return o; }, []);
  const t2 = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 3.6, WALLZ); return o; }, []);
  const t3 = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 0.35, 0.5); return o; }, []);
  return (<>
    <primitive object={t1} /><primitive object={t2} />
    <spotLight position={[0.6, LOB.h - 0.1, 2.6]} target={t1} color="#FFE2BC" intensity={42} distance={14} angle={0.42} penumbra={0.75} decay={1.5} />
    <spotLight position={[0, LOB.h - 0.1, -4.2]} target={t2} color="#FFE6C8" intensity={34} distance={12} angle={0.9} penumbra={0.9} decay={1.5} />
    <pointLight position={[0, 5.5, 4]} color="#FFEBD2" intensity={10} distance={18} decay={1.6} />
    {/* ★ F1: a soft low front fill on the display's lower half (under the band it fell into shadow and read as a reflection) */}
    <primitive object={t3} />
    <spotLight position={[0.3, 1.2, 3.4]} target={t3} color="#FFE8CC" intensity={20} distance={8} angle={0.3} penumbra={0.85} decay={1.6} />
  </>);
};
// the lobby's air: a light Bankers-blue haze (deterministic: set every frame while the lobby is mounted, whatever ran before)
export const LobbyAir = () => {
  useFrame(({ scene }) => { if (!scene.fog) return; scene.fog.density = 0.014; scene.fog.color.set("#22406A"); if (scene.background?.isColor) scene.background.set("#0E2A52"); }, -2);
  return null;
};
