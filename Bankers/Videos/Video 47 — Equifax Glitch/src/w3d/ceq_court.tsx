// @ts-nocheck
// ★ V47 builder C — THE COURT: (1) the federal courthouse at blue hour (a limestone portico: steps, four columns, the name cut in the
//   inscription band in two lines, a pediment; ashlar wings with lit office windows; bollards, lamp posts, a flagpole with the US flag
//   moving in the wind), and (2) an EMPTY COURTROOM (walnut wainscot and a full-height panelled wall behind the bench — no seal; the dais,
//   the bench with its leather writing surface, a gavel and block, a gooseneck microphone, the clerk's desk, the counsel tables with
//   leather chairs, the bar rail with turned balusters, gallery pews, tall windows at dusk, sconces, a coffered ceiling).
//   Local metres; the courtroom stands at CR (x + 60) so it never sees the exterior.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Parts, blobTex } from "./ceq_kit";
import { pbrMat } from "./ceq_pbr";
import { Sky, Glow, canvasTex } from "./kit";
import { friezeTex, flagTex, duskTex, officeWinTex } from "./ceq_print";
import { filingTex, settleTex, padTex, sealTex, sealBump } from "./r1eq_print";
import { GavelSet, BenchTop, PAD } from "./cp_gavel";

export const CR = [60, 0, 0];
// the two documents (courtroom coords): the filing on the bench, the settlement on the right counsel table
export const DOC = { x: 0.05, y: 1.266 + 0.006, z: -6.38, w: 0.216, h: 0.279 };
export const SDOC = { x: 2.05, y: 0.767 + 0.006, z: -1.3, w: 0.216, h: 0.279, ry: 0.1 };

// ═════════════════════════════════════════════════ EXTERIOR ═════════════════════════════════════════════════
const useExtMats = () => useMemo(() => ({
  stone: pbrMat("beige_wall_001", [1 / 2.5, 1 / 2.5], { color: "#E2D6C2", rough: 0.95, ns: 0.8, env: 0.22 }),
  ashlar: pbrMat("sandstone_blocks_04", [1 / 3, 1 / 3], { color: "#D9CCB6", rough: 1, ns: 0.9, env: 0.22 }),
  granite: pbrMat("granite_tile", [1 / 2, 1 / 2], { color: "#A9A6A2", rough: 0.7, ns: 0.6, env: 0.22 }),
  pave: pbrMat("concrete_pavement", [1 / 3, 1 / 3], { color: "#9C9A98", rough: 1 }),
  asphalt: pbrMat("asphalt_02", [1 / 4, 1 / 4], { color: "#6D7078", rough: 1 }),
  bronze: pbrMat("Metal009", [1, 1], { color: "#6E5232", rough: 0.42, metal: 0.85, env: 1 }),
  iron: pbrMat("Metal009", [1, 1], { color: "#1E2633", rough: 0.5, metal: 0.7 }),
  steel: pbrMat("Metal009", [1, 1], { color: "#C9CED6", rough: 0.32, metal: 0.95, env: 1.1 }),
  glassDark: new THREE.MeshPhysicalMaterial({ color: "#0D2240", roughness: 0.08, metalness: 0.2, clearcoat: 1, envMapIntensity: 1.2 }),
  transom: new THREE.MeshStandardMaterial({ color: "#2A1A08", emissive: "#FFC27A", emissiveIntensity: 1.25, roughness: 0.4 }),
  winLit: new THREE.MeshStandardMaterial({ color: "#0A0F18", emissive: "#FFFFFF", emissiveMap: officeWinTex(true), emissiveIntensity: 0.3, roughness: 0.15, metalness: 0.2 }),
  winDark: new THREE.MeshStandardMaterial({ map: officeWinTex(false), roughness: 0.12, metalness: 0.3, envMapIntensity: 1.3 }),
  lantern: new THREE.MeshStandardMaterial({ color: "#FFE2B0", emissive: "#FFD08A", emissiveIntensity: 1.8 }),
  gold: new THREE.MeshStandardMaterial({ color: "#C8A048", metalness: 1, roughness: 0.25 }),
  flute: (() => { const m = pbrMat("beige_wall_001", [1 / 2.5, 1 / 2.5], { color: "#E2D6C2", rough: 0.95, ns: 0.5, env: 0.22 }); m.bumpMap = fluteTex(); m.bumpScale = 6; return m; })(),
}), []);
// the columns' flutes: a cosine groove profile around the shaft (uv u = metres around), 20 flutes on a 0.6 m shaft
const fluteTex = () => { const b = canvasTex("ceq_flute", 64, 4, (c, w, h) => { for (let x = 0; x < w; x++) { const v = Math.round(255 * (0.5 + 0.5 * Math.cos((x / w) * Math.PI * 2))); c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(x, 0, 1, h); } }); const t = b.clone(); t.source = b.source; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 0.19, 1); t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; return t; };

const buildExt = () => {
  const P = new Parts();
  // ground: plaza (granite), sidewalk, the street beyond the camera, a curb
  P.box("granite", -24, 24, -0.05, 0, -6, 14);
  P.box("pave", -30, 30, -0.05, 0, 14, 24);
  P.box("granite", -30, 30, 0, 0.14, 23.7, 24.0);
  P.box("asphalt", -30, 30, -0.06, -0.01, 24, 40);
  P.box("pave", -60, -24, -0.05, 0, -40, 14); P.box("pave", 24, 60, -0.05, 0, -40, 14);
  // the steps (8 risers of 0.17, treads of 0.38) up to the portico floor at 1.36, with cheek walls each side
  for (let i = 0; i < 8; i++) P.box("granite", -8.6, 8.6, i * 0.17, (i + 1) * 0.17, -1, 10 - i * 0.38, 0.01);
  for (const s of [-1, 1]) P.box("stone", s * 8.6 - (s > 0 ? 0 : 1.1), s * 8.6 + (s > 0 ? 1.1 : 0), 0, 1.9, -1, 10.2, 0.02);
  // the building body (ashlar), its granite base course, a projecting cornice and parapet
  P.box("ashlar", -22, 22, 1.2, 17.2, -34, 0);
  P.box("granite", -22.1, 22.1, 0, 1.2, -34, 0.1, 0.02);
  P.box("stone", -22.4, 22.4, 17.2, 17.8, -34.3, 0.45, 0.03);
  P.box("stone", -22.1, 22.1, 17.8, 18.8, -34, 0.1, 0.02);
  // string course at the first floor
  P.box("stone", -22.2, 22.2, 5.6, 5.85, -34, 0.18, 0.02);
  // the portico: 4 columns (base, tapered shaft, capital)
  for (const x of [-6, -2, 2, 6]) {
    const z = 6.1;
    P.box("stone", x - 0.78, x + 0.78, 1.36, 1.66, z - 0.78, z + 0.78, 0.02);
    P.cyl("stone", x, 1.66, 1.82, z, 0.74, 0.7);
    P.cyl("stone", x, 1.82, 1.9, z, 0.66, 0.64);
    P.cyl("flute", x, 1.9, 10.05, z, 0.62, 0.53);
    P.cyl("stone", x, 10.05, 10.3, z, 0.55, 0.72);
    P.box("stone", x - 0.82, x + 0.82, 10.3, 10.56, z - 0.82, z + 0.82, 0.02);
  }
  // pilasters on the wall behind (responds)
  for (const x of [-6, -2, 2, 6]) P.box("stone", x - 0.55, x + 0.55, 1.36, 10.56, 0, 0.22, 0.01);
  // entablature: architrave (two fasciae), the inscription band (its front is the print plane), cornice with dentils
  P.box("stone", -7.9, 7.9, 10.56, 11.0, 0, 6.95, 0.02);
  P.box("stone", -7.95, 7.95, 11.0, 11.42, 0, 7.02, 0.02);
  P.box("stone", -7.9, 7.9, 11.42, 13.78, 0, 6.9, 0.01);
  for (let x = -7.8; x <= 7.81; x += 0.32) P.box("stone", x - 0.09, x + 0.09, 13.78, 13.98, 6.9, 7.08, 0.005);
  P.box("stone", -8.3, 8.3, 13.98, 14.5, -0.2, 7.4, 0.03);
  // the pediment (a triangular gable, its tympanum set back) and its raking cornices
  const tri = (w, hh, d, z0, mat) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, hh); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 14.5, z0); P.geo(mat, g); };
  tri(16.2, 2.7, 7.2, -0.2, "stone");
  for (const s of [-1, 1]) { const L = Math.hypot(8.3, 2.85), a = Math.atan2(2.85, 8.3); const g = new THREE.BoxGeometry(L + 0.3, 0.4, 7.6); g.rotateZ(s * a); g.translate(s * -4.1, 14.5 + 1.42 + 0.12, 3.6); P.geo("stone", g); }
  // three bronze doors in stone surrounds, lit transoms above; windows over them
  for (const x of [-4, 0, 4]) {
    P.box("stone", x - 1.35, x + 1.35, 1.36, 6.1, 0, 0.16, 0.02);
    P.box("bronze", x - 1.05, x + 1.05, 1.36, 4.6, 0.16, 0.24, 0.01);
    P.box("bronze", x - 0.03, x + 0.03, 1.36, 4.6, 0.24, 0.27);
    for (const s of [-1, 1]) for (const y of [2.1, 3.4]) P.box("bronze", x + s * 0.53 - 0.38, x + s * 0.53 + 0.38, y, y + 0.9, 0.24, 0.28, 0.01);
    P.box("transom", x - 1.0, x + 1.0, 4.75, 5.85, 0.17, 0.2);
    for (const k of [-0.33, 0.33]) P.box("bronze", x + k - 0.025, x + k + 0.025, 4.75, 5.85, 0.2, 0.23);
    P.box("stone", x - 1.2, x + 1.2, 6.9, 9.4, 0, 0.12, 0.02);
    P.box(x === 0 ? "winLit" : "winDark", x - 0.95, x + 0.95, 7.05, 9.25, 0.12, 0.15);
  }
  // the wings' windows: surrounds + glass, some lit (deterministic)
  let k = 0;
  for (const x of [-19.5, -16.4, -13.3, -10.2, 10.2, 13.3, 16.4, 19.5]) for (const y of [2.2, 6.6, 11.2]) {
    P.box("stone", x - 0.95, x + 0.95, y - 0.12, y + 3.25, 0, 0.12, 0.02);
    P.box(((k * 7 + 3) % 5) < 2 ? "winLit" : "winDark", x - 0.75, x + 0.75, y + 0.05, y + 3.05, 0.12, 0.15); k++;
    P.box("stone", x - 1.05, x + 1.05, y - 0.22, y - 0.05, 0, 0.26, 0.01);   // the sill
  }
  // security bollards along the plaza, two lamp posts, the flagpole base
  for (let x = -10; x <= 10.01; x += 2.5) P.cyl("granite", x, 0, 0.9, 12.6, 0.28, 0.26);
  for (const x of [-11.5, 11.5]) {
    P.cyl("iron", x, 0, 0.5, 12.0, 0.22, 0.17); P.cyl("iron", x, 0.5, 4.2, 12.0, 0.08, 0.06);
    P.box("iron", x - 0.22, x + 0.22, 4.2, 4.27, 11.78, 12.22, 0.01); P.box("lantern", x - 0.17, x + 0.17, 4.27, 4.85, 11.83, 12.17, 0.01);
    P.box("iron", x - 0.25, x + 0.25, 4.85, 4.95, 11.75, 12.25, 0.02); P.cyl("iron", x, 4.95, 5.15, 12.0, 0.2, 0.03);
  }
  P.cyl("granite", -5.2, 0.0, 0.42, 9.6 + 1.0, 0.55, 0.55);
  return P.build();
};
// a distant skyline behind the courthouse (lit office windows), fogged
const useSkyline = () => useMemo(() => {
  const P = new Parts();
  const T = [[-34, -60, 16, 70], [-14, -78, 18, 95], [12, -70, 14, 82], [32, -58, 18, 60], [52, -84, 20, 110], [-52, -82, 16, 88]];
  T.forEach(([x, z, w, h]) => P.box("tower", x - w / 2, x + w / 2, 0, h, z - w / 2, z + w / 2));
  return P.build();
}, []);
const towerMat = () => {
  const t = officeWinTex(true).clone(); t.source = officeWinTex(true).source; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 3.2, 1 / 3.6); t.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ color: "#3A4A66", emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0.22, roughness: 0.4, metalness: 0.4 });
};
/** the US flag on its halyard: a cloth plane (48 × 24) rippling in a steady breeze, deterministic in f */
const Flag = ({ f, pos, w = 2.85, h = 1.5 }) => {
  const geo = useMemo(() => new THREE.PlaneGeometry(w, h, 48, 24), [w, h]);
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array), [geo]);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x0 = base[i * 3], y0 = base[i * 3 + 1], u = (x0 + w / 2) / w;
    const wave = Math.sin(u * 7.5 - f * 0.21 + y0 * 0.9) * 0.16 * u + Math.sin(u * 13 - f * 0.33) * 0.04 * u;
    p.setXYZ(i, x0 - 0.06 * u * u, y0 - 0.12 * u * u + 0.03 * Math.sin(u * 5 - f * 0.17), wave);
  }
  p.needsUpdate = true; geo.computeVertexNormals();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: flagTex(), side: THREE.DoubleSide, roughness: 0.85 }), []);
  return <mesh geometry={geo} material={mat} position={[pos[0] + w / 2, pos[1], pos[2]]} />;
};
export const Exterior = ({ f }) => {
  const M = useExtMats();
  const G = useMemo(buildExt, []);
  const S = useSkyline();
  const tm = useMemo(towerMat, []);
  const fz = useMemo(() => new THREE.MeshStandardMaterial({ map: friezeTex(), normalMap: M.stone.normalMap, roughness: 0.92, color: "#FFFFFF", envMapIntensity: 0.3 }), [M]);
  return (
    <group>
      <Sky zenith="#020F24" mid="#0B2E5E" horizon="#4C7DBC" glowAt={0.5} radius={300} />
      {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}
      {Object.entries(S).map(([k, g]) => <mesh key={k} geometry={g} material={tm} userData={{ noShadow: true }} />)}
      {/* the inscription band's print, 8 mm proud of its stone */}
      <mesh position={[0, 12.6, 6.908]} material={fz}><planeGeometry args={[15.6, 2.3]} /></mesh>
      {/* the flagpole (aluminium, tapered), its gold ball, the flag */}
      <mesh position={[-5.2, 0.42 + 9.3, 10.6]} material={M.steel}><cylinderGeometry args={[0.055, 0.1, 18.6, 48]} /></mesh>
      <mesh position={[-5.2, 19.1, 10.6]} material={M.gold}><sphereGeometry args={[0.16, 48, 24]} /></mesh>
      <Flag f={f} pos={[-5.15, 17.9, 10.6]} />
      {[-11.5, 11.5].map((x) => <Glow key={x} position={[x, 4.56, 12.0]} size={2.2} color="#FFC97A" opacity={0.55} />)}
      {[-4, 0, 4].map((x) => <Glow key={x} position={[x, 5.3, 0.6]} size={3.2} color="#FFC27A" opacity={0.35} />)}
      {/* blue-hour light: a cool moon key with shadows, warm uplights washing the columns, the lamp posts */}
      <directionalLight castShadow position={[-14, 26, 30]} intensity={0.32} color="#BFD3F2"
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={22} shadow-camera-bottom={-4} shadow-camera-near={1} shadow-camera-far={90} shadow-bias={-0.0005} shadow-normalBias={0.03} />
      {/* uplights at the column bases (grazing warm light up the shafts and into the inscription band) */}
      {[-6, -2, 2, 6].map((x) => <spotLight key={x} position={[x, 1.45, 7.6]} target-position={[x, 11, 5.8]} angle={0.32} penumbra={0.7} intensity={700} distance={22} decay={2} color="#FFC48A" />)}
      <spotLight position={[0, 0.3, 16]} target-position={[0, 12.6, 6.9]} angle={0.42} penumbra={0.8} intensity={900} distance={40} decay={2} color="#FFD6A6" />
      <pointLight position={[0, 5.2, 2.5]} intensity={22} distance={14} decay={2} color="#FFC27A" />
      {[-11.5, 11.5].map((x) => <pointLight key={x} position={[x, 4.4, 12.4]} intensity={18} distance={12} decay={2} color="#FFC97A" />)}
    </group>
  );
};

// ═════════════════════════════════════════════════ COURTROOM ═════════════════════════════════════════════════
const RX = 7.2, RZ0 = -9.2, RZ1 = 9.5, RH = 6.4;
const useRoomMats = () => useMemo(() => ({
  walnut: pbrMat("walnut_veneer", [1 / 1.4, 1 / 1.4], { color: "#B08A6A", rough: 0.85, ns: 0.7 }),
  walnutV: pbrMat("walnut_veneer", [1 / 1.4, 1 / 1.4], { color: "#9C7656", rough: 0.85, ns: 0.7, rot: Math.PI / 2 }),
  dark: pbrMat("smoked_walnut_veneer", [1 / 1.2, 1 / 1.2], { color: "#8E705A", rough: 0.8, ns: 0.7 }),
  // ★ F2: the upper wall is a warm ivory lime plaster (real trowelled texture), not a flat blue-grey; mouldings in painted plaster
  // (painted: the maps' relief and roughness only, an even warm-ivory paint colour — the raw plaster photo read as grey concrete)
  plaster: pbrMat("painted_plaster_wall", [1 / 1.2, 1 / 1.2], { color: "#D9CCB2", rough: 0.9, ns: 1.4, noDiff: true }),
  trim: pbrMat("painted_plaster_wall", [1 / 0.6, 1 / 0.6], { color: "#EFE6D2", rough: 0.55, ns: 0.5, noDiff: true }),
  gavelWood: pbrMat("walnut_veneer", [1 / 0.45, 1 / 0.45], { color: "#6B4E3C", rough: 0.42, ns: 0.6, phys: { clearcoat: 0.55, clearcoatRoughness: 0.28 } }),
  seatLeather: pbrMat("brown_leather", [1 / 0.3, 1 / 0.3], { color: "#1F3054", rough: 0.55, ns: 1.8, noDiff: true }),   // navy-dyed leather: its grain from the normal/roughness maps
  piping: pbrMat("brown_leather", [1 / 0.2, 1 / 0.2], { color: "#141E33", rough: 0.45, ns: 0.8, noDiff: true }),
  ceil: pbrMat("painted_plaster_wall", [1 / 2, 1 / 2], { color: "#E4DCCB", rough: 0.95, ns: 0.8, noDiff: true }),
  carpet: pbrMat("Carpet016", [1 / 1.5, 1 / 1.5], { color: "#3E5884", rough: 1, ns: 0.8 }),
  floorWood: pbrMat("herringbone_parquet", [1 / 1.6, 1 / 1.6], { color: "#A07E60", rough: 0.7 }),
  leather: pbrMat("brown_leather", [1 / 0.8, 1 / 0.8], { color: "#3B2418", rough: 0.75, ns: 0.8 }),
  navyLeather: pbrMat("brown_leather", [1 / 0.8, 1 / 0.8], { color: "#1E2C46", rough: 0.7, ns: 0.8 }),
  greenLeather: pbrMat("brown_leather", [1 / 0.35, 1 / 0.35], { color: "#7DBA90", rough: 0.55, ns: 0.9 }),
  brass: pbrMat("Metal009", [2, 2], { color: "#C9A25A", rough: 0.3, metal: 1, env: 1.2 }),
  chrome: pbrMat("Metal009", [2, 2], { color: "#D9DEE6", rough: 0.22, metal: 1, env: 1.2 }),
  black: pbrMat("Metal009", [2, 2], { color: "#1B1F27", rough: 0.45, metal: 0.4 }),
  paperEdge: new THREE.MeshStandardMaterial({ color: "#EDEAE2", roughness: 0.9 }),
  backer: new THREE.MeshStandardMaterial({ color: "#2D4E86", roughness: 0.75 }),
  glass: new THREE.MeshStandardMaterial({ map: duskTex(), emissive: "#FFFFFF", emissiveMap: duskTex(), emissiveIntensity: 0.55, roughness: 0.1 }),
  shade: new THREE.MeshStandardMaterial({ color: "#F3E3C4", emissive: "#FFCC88", emissiveIntensity: 1.1, roughness: 0.8 }),
  downlight: new THREE.MeshStandardMaterial({ color: "#FFF4E0", emissive: "#FFE9C8", emissiveIntensity: 2.2 }),
  foam: pbrMat("Fabric030", [4, 4], { color: "#15181E", rough: 1 }),
}), []);

const buildRoom = () => {
  const P = new Parts();
  // floor: carpet in the well and the gallery; the dais in parquet
  P.box("carpet", -RX, RX, -0.04, 0, RZ0, RZ1);
  // walls: plaster above, walnut wainscot below (stiles, rails, raised fields, chair rail, skirting)
  P.box("plaster", -RX - 0.3, -RX, 0, RH, RZ0, RZ1); P.box("plaster", RX, RX + 0.3, 0, RH, RZ0, RZ1);
  P.box("plaster", -RX, RX, 0, RH, RZ1, RZ1 + 0.3); P.box("plaster", -RX, RX, 0, RH, RZ0 - 0.3, RZ0);
  const wainscot = (axis, fixed, from, to, side, top = 1.15) => {
    // axis "z": a side wall at x = fixed, running along z; side = +1 → its face points to +x
    const t0 = fixed, t1 = fixed + side * 0.05;
    const bx = (a0, a1, y0, y1, d0, d1, m, r = 0.004) => axis === "z" ? P.box(m, Math.min(fixed + side * d0, fixed + side * d1), Math.max(fixed + side * d0, fixed + side * d1), y0, y1, a0, a1, r) : P.box(m, a0, a1, y0, y1, Math.min(fixed + side * d0, fixed + side * d1), Math.max(fixed + side * d0, fixed + side * d1), r);
    bx(from, to, 0, top, 0, 0.03, "walnutV", 0);               // the backing board
    bx(from, to, 0, 0.16, 0.03, 0.06, "dark");                 // skirting
    bx(from, to, top - 0.06, top + 0.02, 0.03, 0.075, "dark"); // chair rail
    const n = Math.max(1, Math.round((to - from) / 1.1)), pw = (to - from) / n;
    for (let i = 0; i < n; i++) {
      const a0 = from + i * pw + 0.09, a1 = from + (i + 1) * pw - 0.09;
      bx(a0, a1, 0.28, top - 0.14, 0.03, 0.05, "walnut");              // the raised field
      bx(a0 + 0.06, a1 - 0.06, 0.34, top - 0.2, 0.05, 0.058, "walnut");  // its fielded centre
    }
  };
  wainscot("z", -RX, RZ0, RZ1, 1); wainscot("z", RX, RZ0, RZ1, -1);
  wainscot("x", RZ1, -RX, RX, -1);
  // the wall behind the bench: full-height walnut panelling, pilasters, a cornice, the big blank centre panel (no seal)
  P.box("walnutV", -RX, RX, 0, 4.9, RZ0, RZ0 + 0.06);
  for (const x of [-6.2, -3.6, 3.6, 6.2]) { P.box("dark", x - 0.24, x + 0.24, 0, 4.6, RZ0 + 0.06, RZ0 + 0.16, 0.01); P.box("dark", x - 0.3, x + 0.3, 4.5, 4.66, RZ0 + 0.06, RZ0 + 0.22, 0.01); }
  P.box("dark", -RX, RX, 4.66, 4.9, RZ0 + 0.06, RZ0 + 0.3, 0.02);
  P.box("walnut", -3.0, 3.0, 1.7, 4.3, RZ0 + 0.06, RZ0 + 0.1, 0.01);
  P.box("walnut", -2.82, 2.82, 1.88, 4.12, RZ0 + 0.1, RZ0 + 0.125, 0.006);
  for (const x of [-4.9, 4.9]) { P.box("walnut", x - 0.9, x + 0.9, 0.3, 4.3, RZ0 + 0.06, RZ0 + 0.1, 0.01); P.box("walnut", x - 0.76, x + 0.76, 0.44, 4.16, RZ0 + 0.1, RZ0 + 0.125, 0.006); }
  // ★ F2: THE UPPER WALLS — full-height walnut panelling above the wainscot on both side walls (two tiers of raised and fielded panels per
  //   bay between the pilasters, a mid rail), an entablature ring at 5.1–5.5 m round the room (architrave, frieze board, dentils, a
  //   two-step cornice), and above it the ivory plaster band with moulded plaster frames — read as a real federal courtroom finish.
  const sb = (sx, d0, d1, y0, y1, z0, z1, m, r = 0.004) => P.box(m, sx < 0 ? -RX + d0 : RX - d1, sx < 0 ? -RX + d1 : RX - d0, y0, y1, z0, z1, r);
  const bays = [[RZ0 + 0.05, -6.82], [-6.38, -2.42], [-1.98, 1.98], [2.42, 6.38], [6.82, RZ1 - 0.05]];
  for (const sx of [-1, 1]) {
    sb(sx, 0, 0.03, 1.15, 5.1, RZ0, RZ1, "walnutV", 0);
    sb(sx, 0.03, 0.06, 3.08, 3.2, RZ0, RZ1, "dark");
    for (const [z0, z1] of bays) {
      const n = Math.max(1, Math.round((z1 - z0) / 1.0)), pw = (z1 - z0) / n;
      for (let i = 0; i < n; i++) {
        const a0 = z0 + i * pw + 0.08, a1 = z0 + (i + 1) * pw - 0.08;
        for (const [y0, y1] of [[1.32, 2.98], [3.3, 4.94]]) {
          sb(sx, 0.03, 0.048, y0, y1, a0, a1, "walnut");
          sb(sx, 0.048, 0.056, y0 + 0.07, y1 - 0.07, a0 + 0.07, a1 - 0.07, "walnut", 0.003);
        }
        // the moulded plaster frame in the band above the cornice
        const f0 = a0 + 0.06, f1 = a1 - 0.06;
        sb(sx, 0, 0.022, 5.62, 5.66, f0, f1, "trim", 0.006); sb(sx, 0, 0.022, 6.0, 6.04, f0, f1, "trim", 0.006);
        sb(sx, 0, 0.022, 5.62, 6.04, f0, f0 + 0.04, "trim", 0.006); sb(sx, 0, 0.022, 5.62, 6.04, f1 - 0.04, f1, "trim", 0.006);
      }
    }
    // the entablature along the side wall
    sb(sx, 0, 0.08, 5.1, 5.22, RZ0, RZ1, "dark", 0.006);
    sb(sx, 0, 0.06, 5.22, 5.38, RZ0, RZ1, "walnutV", 0);
    for (let z = RZ0 + 0.06; z < RZ1 - 0.04; z += 0.1) sb(sx, 0.06, 0.11, 5.32, 5.38, z, z + 0.045, "dark", 0.004);
    sb(sx, 0, 0.15, 5.38, 5.44, RZ0, RZ1, "dark", 0.008);
    sb(sx, 0, 0.21, 5.44, 5.5, RZ0, RZ1, "dark", 0.01);
  }
  // the back wall (behind the bench): pilasters carried up to the entablature, the same entablature, plaster frames between pilasters
  for (const x of [-6.2, -3.6, 3.6, 6.2]) { P.box("dark", x - 0.24, x + 0.24, 4.9, 5.1, RZ0 + 0.06, RZ0 + 0.16, 0.01); P.box("dark", x - 0.3, x + 0.3, 5.06, 5.2, RZ0, RZ0 + 0.2, 0.01); }
  P.box("walnutV", -RX, RX, 4.9, 5.1, RZ0, RZ0 + 0.05);
  P.box("dark", -RX, RX, 5.1, 5.22, RZ0, RZ0 + 0.08, 0.006);
  P.box("walnutV", -RX, RX, 5.22, 5.38, RZ0, RZ0 + 0.06);
  for (let x = -RX + 0.06; x < RX - 0.04; x += 0.1) P.box("dark", x, x + 0.045, 5.32, 5.38, RZ0 + 0.06, RZ0 + 0.11, 0.004);
  P.box("dark", -RX, RX, 5.38, 5.44, RZ0, RZ0 + 0.15, 0.008);
  P.box("dark", -RX, RX, 5.44, 5.5, RZ0, RZ0 + 0.21, 0.01);
  for (const [x0, x1] of [[-RX + 0.05, -6.5], [-5.9, -3.9], [-3.3, 3.3], [3.9, 5.9], [6.5, RX - 0.05]]) {
    const f0 = x0 + 0.12, f1 = x1 - 0.12;
    P.box("trim", f0, f1, 5.62, 5.66, RZ0, RZ0 + 0.022, 0.006); P.box("trim", f0, f1, 6.0, 6.04, RZ0, RZ0 + 0.022, 0.006);
    P.box("trim", f0, f0 + 0.04, 5.62, 6.04, RZ0, RZ0 + 0.022, 0.006); P.box("trim", f1 - 0.04, f1, 5.62, 6.04, RZ0, RZ0 + 0.022, 0.006);
  }
  P.box("dark", -RX, RX, RH - 0.22, RH, RZ0, RZ0 + 0.18, 0.01);
  // the entablature on the entrance wall too (the ring closes)
  P.box("dark", -RX, RX, 5.1, 5.22, RZ1 - 0.08, RZ1, 0.006); P.box("walnutV", -RX, RX, 5.22, 5.38, RZ1 - 0.06, RZ1);
  P.box("dark", -RX, RX, 5.38, 5.44, RZ1 - 0.15, RZ1, 0.008); P.box("dark", -RX, RX, 5.44, 5.5, RZ1 - 0.21, RZ1, 0.01);
  // the cornice under the ceiling and the coffered ceiling (beams on a grid)
  P.box("ceil", -RX, RX, RH, RH + 0.2, RZ0, RZ1);
  // ★ rev 2: no windows (a glowing pane read as a "blue glow"): the side walls carry tall walnut pilasters between the sconces instead
  for (const z of [-6.6, -2.2, 2.2, 6.6]) for (const sx of [-1, 1]) {
    const x = sx * RX, f0 = sx > 0 ? x - 0.1 : x, f1 = sx > 0 ? x : x + 0.1;
    P.box("dark", f0, f1, 0, 5.2, z - 0.22, z + 0.22, 0.01);
    P.box("dark", Math.min(f0, f1) - (sx > 0 ? 0.04 : 0), Math.max(f0, f1) + (sx < 0 ? 0.04 : 0), 5.1, 5.24, z - 0.28, z + 0.28, 0.01);
    P.box("walnut", sx > 0 ? x - 0.13 : x + 0.1, sx > 0 ? x - 0.1 : x + 0.13, 1.4, 4.9, z - 0.15, z + 0.15, 0.004);
  }
  // a crown moulding where the walls meet the ceiling
  P.box("dark", -RX, -RX + 0.18, RH - 0.22, RH, RZ0, RZ1, 0.01); P.box("dark", RX - 0.18, RX, RH - 0.22, RH, RZ0, RZ1, 0.01);
  P.box("dark", -RX, RX, RH - 0.22, RH, RZ1 - 0.18, RZ1, 0.01);
  // the dais (parquet top, walnut riser) and the bench
  P.box("dark", -3.4, 3.4, 0, 0.47, RZ0, -5.5, 0.01); P.box("floorWood", -3.4, 3.4, 0.47, 0.5, RZ0, -5.5);
  // bench: front panel (with raised panels), top cap, the judge's writing surface with a leather inlay, side returns
  P.box("walnutV", -3.0, 3.0, 0, 1.6, -5.75, -5.55, 0.01);
  for (let i = 0; i < 4; i++) { const x0 = -2.85 + i * 1.425; P.box("walnut", x0 + 0.07, x0 + 1.355, 0.2, 1.38, -5.55, -5.52, 0.006); P.box("walnut", x0 + 0.15, x0 + 1.275, 0.28, 1.3, -5.52, -5.505, 0.004); }
  P.box("dark", -3.08, 3.08, 1.6, 1.66, -5.86, -5.47, 0.01);
  // ★ rev 3 (CP): the writing surface is cp_gavel.BenchTop (solid figured wood with a varnish, a gold-tooled leather pad)
  for (const s of [-1, 1]) P.box("walnutV", s * 3.0 - 0.1, s * 3.0 + 0.1, 0, 1.66, -7.4, -5.55, 0.01);
  // the clerk's desk in front of and below the bench
  P.box("walnutV", -2.2, 2.2, 0, 1.02, -5.4, -5.2, 0.01); P.box("dark", -2.26, 2.26, 1.02, 1.06, -5.46, -4.5, 0.01);
  P.box("walnut", -2.2, 2.2, 0.72, 0.75, -5.2, -4.5);
  // the witness stand (left of the bench)
  P.box("walnutV", -5.4, -3.8, 0, 1.25, -6.0, -5.85, 0.01); P.box("walnutV", -5.4, -5.25, 0, 1.25, -7.4, -5.85, 0.01);
  P.box("dark", -5.46, -3.74, 1.25, 1.3, -6.08, -5.78, 0.01); P.box("dark", -5.4, -3.8, 0, 0.32, -7.4, -5.85);
  // counsel tables (walnut tops on panelled pedestals)
  for (const cx of [-2.4, 2.4]) {
    P.box("walnut", cx - 1.15, cx + 1.15, 0.72, 0.767, -1.75, -0.8, 0.012);
    P.box("dark", cx - 1.1, cx + 1.1, 0.62, 0.72, -1.7, -0.85);
    for (const s of [-1, 1]) P.box("walnutV", cx + s * 1.0 - 0.06, cx + s * 1.0 + 0.06, 0, 0.62, -1.65, -0.9, 0.01);
    P.box("walnutV", cx - 0.95, cx + 0.95, 0.15, 0.6, -0.92, -0.88, 0.004);
  }
  // the bar: rail, turned balusters (24 segs), a bottom rail, the swing gate opening in the centre
  for (const s of [-1, 1]) {
    const x0 = s > 0 ? 0.65 : -RX, x1 = s > 0 ? RX : -0.65;
    P.box("dark", x0, x1, 0.92, 0.99, 1.15, 1.31, 0.02); P.box("dark", x0, x1, 0, 0.12, 1.17, 1.29, 0.01);
    for (let x = x0 + 0.12; x < x1 - 0.05; x += 0.16) { P.cyl("walnut", x, 0.12, 0.92, 1.23, 0.03, 0.03, 24); P.cyl("walnut", x, 0.4, 0.55, 1.23, 0.045, 0.045, 24); }
    P.box("dark", s * 0.6 - 0.06, s * 0.6 + 0.06, 0, 1.08, 1.17, 1.29, 0.01);
  }
  // gallery pews: two banks, six rows
  for (let r = 0; r < 6; r++) for (const s of [-1, 1]) {
    const z = 2.4 + r * 1.05, x0 = s > 0 ? 0.9 : -6.7, x1 = s > 0 ? 6.7 : -0.9;
    P.box("walnut", x0, x1, 0.42, 0.47, z, z + 0.46, 0.01);
    P.box("walnutV", x0, x1, 0.47, 0.95, z + 0.46, z + 0.52, 0.01);
    P.box("dark", x0, x1, 0.92, 0.97, z + 0.44, z + 0.56, 0.01);
    for (const ex of [x0, x1]) {
      // the pew end: a thick panel with a raised field on its outer face and a rounded cap rail on top
      P.box("dark", ex - 0.04, ex + 0.04, 0, 0.98, z - 0.02, z + 0.56, 0.01);
      const o = ex === x0 ? -1 : 1;
      P.box("walnut", ex + o * 0.04 - (o > 0 ? 0 : 0.012), ex + o * 0.04 + (o > 0 ? 0.012 : 0), 0.12, 0.84, z + 0.06, z + 0.48, 0.006);
      P.rodZ("dark", z - 0.04, z + 0.58, ex, 0.99, 0.05, 32);
    }
    P.box("walnutV", x0, x1, 0.06, 0.42, z + 0.4, z + 0.44);
  }
  // double doors in the back wall
  P.box("dark", -1.2, 1.2, 0, 2.7, RZ1 - 0.1, RZ1, 0.01);
  for (const s of [-1, 1]) { P.box("walnut", s * 0.56 - 0.5, s * 0.56 + 0.5, 0.06, 2.6, RZ1 - 0.14, RZ1 - 0.1, 0.005); P.box("brass", s * 0.12 - 0.015, s * 0.12 + 0.015, 1.0, 1.3, RZ1 - 0.2, RZ1 - 0.14); }
  // sconces on the side walls (brass backplate, arm, fabric shade)
  for (const z of [-1.0, 3.4, 7.6]) for (const s of [-1, 1]) {
    const x = s * (RX - 0.056);   // ★ F2: mounted on the face of the new upper panelling
    P.box("brass", x - s * 0.0 - 0.02 * s, x - s * 0.05, 2.15, 2.45, z - 0.06, z + 0.06, 0.005);
    P.box("brass", Math.min(x - s * 0.05, x - s * 0.22), Math.max(x - s * 0.05, x - s * 0.22), 2.3, 2.33, z - 0.015, z + 0.015);
    P.cyl("shade", x - s * 0.26, 2.42, 2.66, z, 0.13, 0.09);
  }
  // the coffers: beams under the ceiling
  for (let x = -RX + 2.4; x < RX - 1; x += 2.4) { P.box("walnut", x - 0.15, x + 0.15, RH - 0.35, RH, RZ0, RZ1, 0.01); P.box("dark", x - 0.19, x + 0.19, RH - 0.37, RH - 0.33, RZ0, RZ1, 0.01); }
  for (let z = RZ0 + 2.6; z < RZ1 - 1; z += 2.6) { P.box("walnut", -RX, RX, RH - 0.34, RH, z - 0.15, z + 0.15, 0.01); P.box("dark", -RX, RX, RH - 0.36, RH - 0.32, z - 0.19, z + 0.19, 0.01); }
  for (let x = -RX + 1.2; x < RX; x += 2.4) for (let z = RZ0 + 1.3; z < RZ1; z += 2.6) P.cyl("downlight", x, RH - 0.02, RH, z, 0.12, 0.12);
  return P.build();
};
/** a leather office/counsel chair (seat, back, arms, column, five-star base) facing +z by default, rotated by ry */
const chairGeo = () => {
  const P = new Parts();
  // ★ F2: an upholstered counsel chair — a domed seat cushion and a tall back in grained leather, piping round each cushion, a
  //   button-tufted back (3 × 3 deep buttons with the pleats running between them), a stitched seam across the seat, a black shell behind
  P.box("black", -0.27, 0.27, 0.42, 0.46, -0.25, 0.27, 0.02);
  P.box("seatLeather", -0.265, 0.265, 0.455, 0.535, -0.245, 0.265, 0.045);
  for (const z of [-0.245, 0.265]) P.rodX("piping", -0.24, 0.24, 0.5, z, 0.008, 16);
  for (const x of [-0.265, 0.265]) P.rodZ("piping", -0.22, 0.24, x, 0.5, 0.008, 16);
  // channel-stitched seat: two sewn tucks front to back, a top-stitch line inside the piping all round
  for (const x of [-0.09, 0.09]) P.box("piping", x - 0.004, x + 0.004, 0.532, 0.538, -0.21, 0.23, 0.002);
  for (const z of [-0.215, 0.235]) P.box("piping", -0.23, 0.23, 0.533, 0.536, z - 0.0015, z + 0.0015, 0.001);
  for (const x of [-0.235, 0.235]) P.box("piping", x - 0.0015, x + 0.0015, 0.533, 0.536, -0.215, 0.235, 0.001);
  // the outside back: leather too, with a sewn panel (a welt round it) — this is the side the gallery sees
  P.box("seatLeather", -0.26, 0.26, 0.56, 1.1, -0.345, -0.305, 0.02);
  for (const y of [0.62, 1.04]) P.box("piping", -0.2, 0.2, y - 0.003, y + 0.003, -0.35, -0.343, 0.002);
  for (const x of [-0.2, 0.2]) P.box("piping", x - 0.003, x + 0.003, 0.62, 1.04, -0.35, -0.343, 0.002);
  P.box("seatLeather", -0.25, 0.25, 0.57, 1.09, -0.31, -0.24, 0.035);
  for (const y of [0.57, 1.09]) P.rodX("piping", -0.22, 0.22, y, -0.245, 0.008, 16);
  for (const x of [-0.25, 0.25]) { const g = new THREE.CylinderGeometry(0.008, 0.008, 0.48, 16); g.translate(x, 0.83, -0.245); P.geo("piping", g); }
  for (const bx of [-0.13, 0, 0.13]) for (const by of [0.7, 0.83, 0.96]) {
    const g = new THREE.SphereGeometry(0.011, 16, 10); g.scale(1, 1, 0.55); g.translate(bx, by, -0.238); P.geo("piping", g);
  }
  // the pleats between the buttons (shallow creases)
  for (const by of [0.7, 0.83, 0.96]) P.box("piping", -0.13, 0.13, by - 0.002, by + 0.002, -0.241, -0.237, 0.001);
  for (const bx of [-0.13, 0, 0.13]) P.box("piping", bx - 0.002, bx + 0.002, 0.7, 0.96, -0.241, -0.237, 0.001);
  for (const s of [-1, 1]) { P.box("black", s * 0.3 - 0.03, s * 0.3 + 0.03, 0.55, 0.7, -0.2, 0.18, 0.015); P.box("seatLeather", s * 0.3 - 0.032, s * 0.3 + 0.032, 0.69, 0.72, -0.2, 0.16, 0.012); P.box("black", s * 0.3 - 0.015, s * 0.3 + 0.015, 0.44, 0.56, 0.0, 0.04); }
  P.cyl("chrome", 0, 0.1, 0.44, 0, 0.03, 0.03, 24); P.cyl("black", 0, 0.28, 0.44, 0, 0.045, 0.045, 24);
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5, g = new THREE.BoxGeometry(0.33, 0.035, 0.05); g.translate(0.165, 0.09, 0); g.rotateY(a); P.geo("chrome", g); const w = new THREE.SphereGeometry(0.03, 24, 12); w.translate(0.31 * Math.cos(a), 0.03, -0.31 * Math.sin(a)); P.geo("black", w); }
  return P.build();
};
const Chair = ({ M, G, pos, ry }) => <group position={pos} rotation={[0, ry, 0]}>{Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}</group>;
/** ★ rev 2: the gavel (turned walnut head with brass bands, a tapered turned handle) and its sound block (a turned walnut disc on felt).
 *  `lift` 0…1 raises the head about the handle's far end (the hand that holds it stays out of frame, past the handle's end). */
// ★ F2: a real turned walnut gavel. Lathe profiles in metres, UVs re-cut in metres (u round the circumference, v along the profile) so
//   the walnut's long grain runs along the head and the handle at its true scale (the old 0..1 UVs blew the grain up ~7× = "toy").
const lathe = (pts, seg = 64) => {
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  const rMax = Math.max(...pts.map((q) => q[0])), uv = g.attributes.uv, p = g.attributes.position;
  let len = 0; const cum = [0]; for (let i = 1; i < pts.length; i++) { len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); cum.push(len); }
  const n = pts.length;
  for (let i = 0; i < uv.count; i++) { const j = i % n; uv.setXY(i, uv.getX(i) * 2 * Math.PI * rMax, cum[j]); }
  uv.needsUpdate = true; g.computeVertexNormals(); return g;
};
// the head: 125 mm long, 58 mm across — slightly domed striking faces, a chamfer, two incised rings near each end, a raised centre
// collar where the handle enters
const gavelHead = () => lathe([[0, -0.0625], [0.012, -0.0623], [0.022, -0.0615], [0.0265, -0.0598], [0.0285, -0.0575], [0.029, -0.052], [0.0272, -0.0495], [0.0272, -0.0475], [0.029, -0.045], [0.029, -0.038],
  [0.0275, -0.0355], [0.0275, -0.0335], [0.0292, -0.031], [0.0298, -0.012], [0.0306, -0.009], [0.0306, 0.009], [0.0298, 0.012], [0.0292, 0.031], [0.0275, 0.0335], [0.0275, 0.0355],
  [0.029, 0.038], [0.029, 0.045], [0.0272, 0.0475], [0.0272, 0.0495], [0.029, 0.052], [0.0285, 0.0575], [0.0265, 0.0598], [0.022, 0.0615], [0.012, 0.0623], [0, 0.0625]], 72);
// the handle: 265 mm — a turned collar and bead at the head, a slim tapered shaft, a swelling grip and a rounded end knob
const gavelHandle = () => lathe([[0, 0], [0.0085, 0], [0.0105, 0.004], [0.0112, 0.009], [0.0095, 0.013], [0.0108, 0.017], [0.0095, 0.021], [0.0082, 0.03], [0.0074, 0.07], [0.0078, 0.12],
  [0.0092, 0.17], [0.0105, 0.205], [0.011, 0.228], [0.0098, 0.238], [0.0104, 0.243], [0.0128, 0.252], [0.0125, 0.259], [0.009, 0.2635], [0, 0.2645]], 48);
// the sound block: 150 mm across, 30 mm tall, a cove under the top edge and a bead round the foot, a slightly dished top
const blockGeo = () => flatTop(lathe([[0, 0], [0.071, 0], [0.075, 0.002], [0.075, 0.007], [0.072, 0.009], [0.0725, 0.012], [0.0705, 0.017], [0.0688, 0.022], [0.07, 0.026], [0.069, 0.029], [0.064, 0.03], [0.03, 0.0292], [0, 0.029]], 96), 0.0288);
// the block's top shows flat-sawn grain across it (planar UVs on the top face), not a sunburst
const flatTop = (g, y0) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) if (p.getY(i) >= y0) uv.setXY(i, p.getX(i), p.getZ(i)); uv.needsUpdate = true; return g; };
const Gavel = ({ M, lift = 0, settle = 0 }) => {
  const head = useMemo(gavelHead, []), handle = useMemo(gavelHandle, []), block = useMemo(blockGeo, []);
  const felt = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1F3A28", roughness: 1 }), []);
  // the head's centre rests on the block (block top 0.029 + head radius 0.030); the handle runs +x to its end, resting on the desk
  const hy = 0.029 + 0.0298, L = 0.2645, end = [0.03 + L, 0.012];
  const a = lift * 0.5 - settle * 0.05;   // radians: the head rises about the handle's end
  return (
    <group position={[GAVEL.x, GAVEL.top, GAVEL.z]}>
      <mesh position={[0, 0.001, 0]} material={felt}><cylinderGeometry args={[0.07, 0.07, 0.002, 64]} /></mesh>
      <mesh position={[0, 0.002, 0]} geometry={block} material={M.gavelWood} />
      {/* the pivot at the handle's end; the gavel hangs off it toward −x (the whole gavel turned so its head reads in three-quarter) */}
      <group rotation={[0, -0.55, 0]}><group position={[end[0], end[1], 0]} rotation={[0, 0, -a]}>
        <group position={[-end[0], -end[1], 0]}>
          {/* the head lies across the block, its axis along z (toward the camera) */}
          <group position={[0, hy, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh geometry={head} material={M.gavelWood} />
          </group>
          {/* the handle from the head toward +x, sloping a little down to the desk */}
          <group position={[0.026, hy, 0]} rotation={[0, 0, -Math.PI / 2 - Math.atan2(hy - end[1], L)]}>
            <mesh geometry={handle} material={M.gavelWood} />
          </group>
        </group>
      </group></group>
    </group>
  );
};
const Mic = ({ M, pos }) => {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.03, 0), new THREE.Vector3(0, 0.2, 0.02), new THREE.Vector3(0, 0.33, 0.1), new THREE.Vector3(0, 0.36, 0.22)]), []);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 48, 0.006, 16, false), [curve]);
  return (
    <group position={pos}>
      <mesh position={[0, 0.015, 0]} material={M.black}><cylinderGeometry args={[0.06, 0.065, 0.03, 48]} /></mesh>
      <mesh geometry={tube} material={M.black} />
      <mesh position={[0, 0.365, 0.25]} rotation={[Math.PI / 2 + 0.2, 0, 0]} material={M.foam}><capsuleGeometry args={[0.017, 0.05, 8, 24]} /></mesh>
    </group>
  );
};
/** a court document lying flat: a stack of pages (edges) with the printed top sheet; optional blue legal backer; a staple */
export const Doc = ({ tex, pos, ry = 0, w = 0.216, h = 0.279, backer, M, pages = 0.004 }) => (
  <group position={pos} rotation={[0, ry, 0]}>
    {backer && <mesh position={[0, -pages - 0.0006, -0.012]} material={M.backer}><boxGeometry args={[w + 0.012, 0.0012, h + 0.03]} /></mesh>}
    <mesh position={[0, -pages / 2, 0]} material={M.paperEdge}><boxGeometry args={[w - 0.001, pages - 0.0008, h - 0.001]} /></mesh>
    <mesh position={[0, 0.0002, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
    <mesh position={[-w / 2 + 0.018, 0.0009, -h / 2 + 0.016]} rotation={[0, Math.PI / 4, 0]}><boxGeometry args={[0.012, 0.0012, 0.0015]} /><meshStandardMaterial color="#C8CCD2" metalness={1} roughness={0.3} /></mesh>
  </group>
);
/** a flag on a floor stand (brass pole, eagle-less ball finial, weighted base), hanging in folds */
const IndoorFlag = ({ M, pos, tex }) => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.95, 1.5, 48, 24); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.05 * Math.sin((x + 0.475) * 22) * (0.4 + 0.6 * (0.75 - y) / 1.5)); }
    g.computeVertexNormals(); return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 }), [tex]);
  return (
    <group position={pos}>
      <mesh position={[0, 1.4, 0]} material={M.brass}><cylinderGeometry args={[0.018, 0.02, 2.8, 32]} /></mesh>
      <mesh position={[0, 2.86, 0]} material={M.brass}><sphereGeometry args={[0.05, 48, 24]} /></mesh>
      <mesh position={[0, 0.04, 0]} material={M.brass}><cylinderGeometry args={[0.14, 0.18, 0.08, 48]} /></mesh>
      <mesh geometry={geo} material={mat} position={[0.5, 1.95, 0.02]} />
    </group>
  );
};
/** the State of Georgia flag (red–white–red bars, the blue canton with the ring of 13 stars round the gold arch emblem) */
const gaFlagTex = () => canvasTex("r1eq_gaflag", 1216, 640, (c, w, h) => {
  c.fillStyle = "#B22234"; c.fillRect(0, 0, w, h); c.fillStyle = "#F4F4F2"; c.fillRect(0, h / 3, w, h / 3);
  const cw = h * 2 / 3; c.fillStyle = "#1E3A78"; c.fillRect(0, 0, cw, cw);
  const cx = cw / 2, cy = cw / 2;
  const star = (x, y, r) => { c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.4 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); c.fill(); };
  c.fillStyle = "#FFFFFF"; for (let i = 0; i < 13; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 13; star(cx + cw * 0.38 * Math.cos(a), cy + cw * 0.38 * Math.sin(a), cw * 0.04); }
  c.fillStyle = "#E3B448"; c.beginPath(); c.arc(cx, cy, cw * 0.24, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#1E3A78"; c.fillRect(cx - cw * 0.13, cy - cw * 0.06, cw * 0.26, cw * 0.18); c.fillStyle = "#E3B448"; for (let k = 0; k < 3; k++) c.fillRect(cx - cw * 0.11 + k * cw * 0.085, cy - cw * 0.04, cw * 0.05, cw * 0.15);
  c.fillRect(cx - cw * 0.15, cy - cw * 0.12, cw * 0.3, cw * 0.06);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${0.03 * 0.03 * ((i * 7919) % 97) / 97})`; c.fillRect(((i * 7907) % 1216), 0, 2, h); }
});
/** the court seal on the panel behind the bench: a cast-bronze disc (printed relief + bump), a raised rim */
const Seal = ({ M, pos, r = 0.72 }) => {
  const face = useMemo(() => new THREE.MeshStandardMaterial({ map: sealTex(), bumpMap: sealBump(), bumpScale: 3, metalness: 0.75, roughness: 0.38, envMapIntensity: 1.2 }), []);
  const rim = useMemo(() => new THREE.TorusGeometry(r, 0.03, 24, 128), [r]);
  const disc = useMemo(() => { const g = new THREE.CircleGeometry(r, 128); return g; }, [r]);
  return (
    <group position={pos}>
      <mesh position={[0, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]} material={M.brass}><cylinderGeometry args={[r + 0.02, r + 0.02, 0.04, 128]} /></mesh>
      <mesh position={[0, 0, 0.0015]} geometry={disc} material={face} />
      <mesh position={[0, 0, 0.004]} geometry={rim} material={M.brass} />
    </group>
  );
};
// ★ rev 2 documents: the defence filing on the LEFT counsel table (read from the gallery side), the settlement on the bench beside the gavel
// ★ rev 3 (CP): both papers lie on the judge's bench, side by side on the leather pad (the filing left, the settlement right), the sound
//   block on the bare wood beside them — so one continuous camera move carries "breaking the law" into "but agreed to settle."
const PADY = 1.266 + 0.003;
export const FDOC = { x: -0.225, y: PADY + 0.0045, z: -6.45, w: 0.216, h: 0.279, ry: -0.035 };
export const SDOC2 = { x: 0.018, y: PADY + 0.0045, z: -6.49, w: 0.216, h: 0.279, ry: 0.045 };
export const GAVEL = { x: 0.205, z: -6.43, top: 1.266 };   // the sound block's centre on the bench top
export const Courtroom = ({ f = 0, gpose }) => {
  const M = useRoomMats();
  const G = useMemo(buildRoom, []);
  const CG = useMemo(chairGeo, []);
  const blob = useMemo(() => new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.6 }), []);
  const pad = useMemo(() => new THREE.MeshStandardMaterial({ map: padTex(), roughness: 0.95 }), []);
  const usFlag = useMemo(flagTex, []);
  // rev 3b: the Georgia flag hangs outward from the left pole (mirrored group), so its map is mirrored back to read the right way round
  const gaFlag = useMemo(() => { const t = gaFlagTex().clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; t.needsUpdate = true; return t; }, []);
  return (
    <group position={CR}>
      {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} userData={k === "ceil" || k === "downlight" ? { noShadow: true } : undefined} />)}
      {/* the seal on the panelled wall behind the bench, the two flags either side */}
      <Seal M={M} pos={[0, 3.05, RZ0 + 0.17]} />
      <IndoorFlag M={M} pos={[1.12, 0.5, -8.3]} tex={usFlag} />
      <group scale={[-1, 1, 1]}><IndoorFlag M={M} pos={[1.12, 0.5, -8.3]} tex={gaFlag} /></group>   {/* rev 3b: both flags flank the seal (the left one hangs outward; its map un-mirrored) */}
      {/* the judge's chair (pushed back), counsel chairs (facing the bench), the clerk's chair */}
      <Chair M={M} G={CG} pos={[-0.6, 0.5, -7.9]} ry={0.25} />
      {[-3.0, -1.8, 1.8, 3.1].map((x, i) => <Chair key={x} M={M} G={CG} pos={[x, 0, -0.35]} ry={Math.PI + (i % 2 ? 0.08 : -0.1)} />)}
      <Chair M={M} G={CG} pos={[0.9, 0, -4.1]} ry={Math.PI - 0.2} />
      {/* the bench: the settlement agreement, the gavel on its block, the microphone, a closed binder, a water glass */}
      <BenchTop />
      <Doc tex={settleTex()} pos={[SDOC2.x, SDOC2.y, SDOC2.z]} ry={SDOC2.ry} M={M} backer />
      <Doc tex={filingTex()} pos={[FDOC.x, FDOC.y, FDOC.z]} ry={FDOC.ry} M={M} />
      {gpose && <GavelSet at={[GAVEL.x, GAVEL.top, GAVEL.z]} pose={gpose} />}
      <Mic M={M} pos={[-0.62, 1.266, -6.55]} />
      <mesh position={[-1.05, 1.266 + 0.025, -6.4]} rotation={[0, 0.25, 0]} material={M.navyLeather}><boxGeometry args={[0.3, 0.05, 0.36]} /></mesh>
      {/* the defence table: the filing, a legal pad with notes, a pen, a closed folder; the plaintiffs' table: a binder and a pad */}
      <group position={[-2.05 + 0.2, 0.767 + 0.0068, -1.22 + 0.05]} rotation={[0, 0.5, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={M.black}><cylinderGeometry args={[0.0065, 0.0065, 0.14, 32]} /></mesh>
        <mesh position={[0.075, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={M.brass}><cylinderGeometry args={[0.0066, 0.002, 0.012, 32]} /></mesh>
        <mesh position={[-0.03, 0.008, 0]} material={M.brass}><boxGeometry args={[0.05, 0.002, 0.003]} /></mesh>
      </group>
      <mesh position={[-2.05 - 0.34, 0.767 + 0.0037, -1.22 - 0.02]} rotation={[-Math.PI / 2, 0, 0.18]} material={pad}><planeGeometry args={[0.215, 0.297]} /></mesh>
      <mesh position={[-2.05 - 0.34, 0.767 + 0.0017, -1.22 - 0.02]} rotation={[0, 0.18, 0]} material={M.paperEdge}><boxGeometry args={[0.214, 0.0034, 0.296]} /></mesh>
      <mesh position={[-2.05 - 0.72, 0.767 + 0.012, -1.22 + 0.02]} rotation={[0, 0.1, 0]} material={M.navyLeather}><boxGeometry args={[0.32, 0.024, 0.25]} /></mesh>
      <mesh position={[2.3, 0.767 + 0.03, -1.3]} rotation={[0, -0.12, 0]} material={M.navyLeather}><boxGeometry args={[0.3, 0.06, 0.34]} /></mesh>
      <mesh position={[1.9, 0.767 + 0.0037, -1.25]} rotation={[-Math.PI / 2, 0, -0.1]} material={pad}><planeGeometry args={[0.215, 0.297]} /></mesh>
      <mesh position={[1.9, 0.767 + 0.0017, -1.25]} rotation={[0, -0.1, 0]} material={M.paperEdge}><boxGeometry args={[0.214, 0.0034, 0.296]} /></mesh>
      {/* practical light: warm downlights (no shadows), sconce glows */}
      <pointLight position={[0, 4.4, -6.2]} intensity={22} distance={12} decay={2} color="#FFE1B5" />
      <pointLight position={[0.1, 2.3, -5.9]} intensity={14} distance={4} decay={2} color="#FFE1B5" />
      <pointLight position={[-1.5, 4.4, -1.0]} intensity={18} distance={12} decay={2} color="#FFE1B5" />
      <pointLight position={[0, 4.4, 5]} intensity={14} distance={12} decay={2} color="#FFE1B5" />
      {[[-RX + 0.3, 2.55, -1], [RX - 0.3, 2.55, -1], [RX - 0.3, 2.55, 3.4], [-RX + 0.3, 2.55, 3.4], [-RX + 0.3, 2.55, 7.6], [RX - 0.3, 2.55, 7.6]].map((p, i) => <Glow key={i} position={p} size={0.9} color="#FFC97A" opacity={0.4} />)}
    </group>
  );
};
