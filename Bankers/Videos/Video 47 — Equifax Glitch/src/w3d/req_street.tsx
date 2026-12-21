// @ts-nocheck
// ★ V47 builder R — STREET (454–565): a SUBURBAN STREET IN SPRING at blue hour, origin RQ.street. A white clapboard side-gable house on a
//   brick foundation, the lawn, a concrete-paver sidewalk, the curb and the asphalt street, two blossoming cherry trees, the neighbours'
//   houses fading into the blue fog. A real-estate yard sign (post-and-arm, hanging panel FOR SALE) stands in the lawn. The kitchen
//   window's lower sash is raised: the camera pushes THROUGH that opening to the kitchen table (a lived-in kitchen: base and wall
//   cabinets, counter, fridge, a pendant lamp over an oak table, two chairs, two mugs), where a LOAN APPLICATION lies with a payment card on
//   it; an INSURANCE letter slides in beside it on "insurance".
//   Local coordinates: the house's front wall face at z = 0 (the house goes −z), the street +z; ground y 0; the house floor y 0.45.
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, Blob, Sheet, T, TN, S, holeWall, mergeBoxes, wbox, planeG } from "./req_kit";
import { forSaleTex, SIGN, loanTex, insTex, cardTex, LETTER, CARD } from "./req_print";
import { ease, easeOut, rnd, canvasTex, lerp } from "./kit";
import { wAt } from "./windows";

export const FLOOR = 0.45;
export const KW = { x0: 1.4, x1: 2.3, sill: 1.4, open: 2.05, top: 2.7 };   // the kitchen window (opening x0..x1; lower sash raised: open sill..open)
export const TABLE = { x: 1.85, z: -0.93, w: 1.4, d: 0.9, top: FLOOR + 0.76 };
export const FORM_AT = [1.85, TABLE.top + 0.0016, -0.85];
export const INS_TO = [2.1, TABLE.top + 0.0026, -0.88];
export const SIGN_AT = { post: [1.02, 0, 3.2], panel: [1.45, 1.28, 3.2] };

// ── materials ─────────────────────────────────────────────────────────────────────────────────────
const M = () => ({
  siding: T("white_planks_clean", 1.2, { color: "#E4EAF2", rough: 1, rot: Math.PI / 2 }),
  siding2: T("white_planks_clean", 1.2, { color: "#C9D6E6", rough: 1, rot: Math.PI / 2 }),
  brick: T("red_brick_03", 1.0, { color: "#B99A8C" }),
  roof: T("grey_roof_01", 1.6, { color: "#8E97A3" }),
  trim: TN("painted_plaster_wall", 1, "#F3F4F2", { rough: 0.55, ns: 0.4 }),
  lawn: T("leafy_grass", 1.6, { color: "#B8CDA0" }),
  paving: T("rectangular_paving", 1.2, { color: "#D2D5D8" }),
  asphalt: T("asphalt_02", 3, { color: "#9AA2AC" }),
  concrete: T("concrete_pavement", 1.5, { color: "#C5C8CB" }),
  mulch: T("rough_wood", 0.6, { color: "#6B4A33" }),
  bark: TN("rough_wood", 0.5, "#4A3A2E", { rough: 0.95 }),
  plaster: T("painted_plaster_wall", 1.5, { color: "#E9E1D2" }),
  floor: T("plank_flooring_04", 1.6, { color: "#D9C2A3" }),
  oak: T("grey_oak_veneer_01", 0.9, { color: "#E2C9A6", rough: 0.7 }),
  cab: TN("grey_oak_veneer_01", 0.8, "#3B5675", { rough: 0.55, ns: 0.5 }),
  counter: T("marble_01", 1.2, { color: "#EDEDEA", rough: 0.35 }),
  steel: TN("Metal009", 0.5, "#C8CDD3", { rough: 0.35, metal: 0.85 }),
  door: TN("painted_plaster_wall", 1, "#173457", { rough: 0.45, ns: 0.3 }),
  brass: S("#C9A45C", 0.3, 0.9),
  black: S("#1A1D22", 0.45, 0.5),
  white: S("#F4F5F2", 0.5),
});

// ── glass: ONE transparent layer per opening (no two transparent surfaces sorting) ─────────────────
const glassMat = () => new THREE.MeshPhysicalMaterial({ color: "#BFD3EA", roughness: 0.06, metalness: 0, transparent: true, opacity: 0.22, envMapIntensity: 1.2, depthWrite: false });
// warm lit room behind a window (a soft, blurred interior card: curtains, a lamp glow) — emissive, unlit
const roomCard = (seed) => canvasTex("req_room_" + seed, 512, 512, (c, w, h) => {
  const g = c.createRadialGradient(w * (0.3 + 0.4 * rnd(seed)), h * 0.45, 20, w / 2, h / 2, w * 0.8); g.addColorStop(0, "#FFE2AE"); g.addColorStop(0.5, "#E9A962"); g.addColorStop(1, "#6E4526");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(240,230,210,0.55)"; c.fillRect(0, 0, w * 0.18, h); c.fillRect(w * 0.82, 0, w * 0.18, h);
  c.fillStyle = "rgba(60,40,25,0.5)"; c.fillRect(w * 0.25, h * 0.72, w * 0.5, h * 0.28);
});

// ── a window: casing, sill, apron, the two sashes (lower raised when `open`), muntins; glass in the upper sash only ─────────────────
const Window = ({ x0, x1, y0, y1, open = false, lit = null, m, interiorDepth = 0.35 }) => {
  const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, mid = open ? KW.open : (y0 + y1) / 2;
  const g = useMemo(glassMat, []);
  const cas = 0.1, ct = 0.025;
  return (
    <group>
      {/* casing (proud of the siding) */}
      <B p={[x0 - cas / 2, (y0 + y1) / 2, ct / 2 + 0.006]} s={[cas, h + 2 * cas, ct]} m={m.trim} />
      <B p={[x1 + cas / 2, (y0 + y1) / 2, ct / 2 + 0.006]} s={[cas, h + 2 * cas, ct]} m={m.trim} />
      <B p={[cx, y1 + cas / 2 + 0.03, ct / 2 + 0.006]} s={[w + 2 * cas + 0.06, cas + 0.06, ct + 0.01]} m={m.trim} />
      <B p={[cx, y0 - 0.025, 0.04]} s={[w + 2 * cas + 0.08, 0.045, 0.1]} m={m.trim} />
      <B p={[cx, y0 - 0.12, ct / 2 + 0.006]} s={[w + 0.1, 0.12, ct]} m={m.trim} />
      {/* reveal (jambs through the wall) */}
      <B p={[x0 + 0.01, (y0 + y1) / 2, -0.075]} s={[0.02, h, 0.15]} m={m.trim} />
      <B p={[x1 - 0.01, (y0 + y1) / 2, -0.075]} s={[0.02, h, 0.15]} m={m.trim} />
      <B p={[cx, y1 - 0.01, -0.075]} s={[w, 0.02, 0.15]} m={m.trim} />
      {/* upper sash (fixed) */}
      {[[mid, y1]].map(([a, b], i) => (
        <group key={i}>
          <B p={[cx, b - 0.03, -0.05]} s={[w - 0.04, 0.05, 0.045]} m={m.white} />
          <B p={[cx, a + 0.03, -0.05]} s={[w - 0.04, 0.06, 0.045]} m={m.white} />
          <B p={[x0 + 0.045, (a + b) / 2, -0.05]} s={[0.05, b - a, 0.045]} m={m.white} />
          <B p={[x1 - 0.045, (a + b) / 2, -0.05]} s={[0.05, b - a, 0.045]} m={m.white} />
          <B p={[cx, (a + b) / 2, -0.05]} s={[0.022, b - a - 0.08, 0.03]} m={m.white} />
          <mesh position={[cx, (a + b) / 2, -0.055]} geometry={planeG(w - 0.1, b - a - 0.08)} material={g} userData={{ noShadow: true }} renderOrder={3} />
        </group>
      ))}
      {/* lower sash: closed below the meeting rail, or raised behind the upper sash (its frame only; its glass is hidden behind the upper pane) */}
      {open ? (
        <group>
          <B p={[cx, KW.open + 0.035, -0.1]} s={[w - 0.04, 0.07, 0.04]} m={m.white} />
          <B p={[cx, y1 - 0.04, -0.1]} s={[w - 0.04, 0.05, 0.04]} m={m.white} />
        </group>
      ) : (
        <group>
          <B p={[cx, y0 + 0.04, -0.1]} s={[w - 0.04, 0.07, 0.04]} m={m.white} />
          <B p={[x0 + 0.045, (y0 + mid) / 2, -0.1]} s={[0.05, mid - y0, 0.04]} m={m.white} />
          <B p={[x1 - 0.045, (y0 + mid) / 2, -0.1]} s={[0.05, mid - y0, 0.04]} m={m.white} />
          <mesh position={[cx, (y0 + mid) / 2, -0.115]} geometry={planeG(w - 0.1, mid - y0 - 0.08)} material={g} userData={{ noShadow: true }} renderOrder={3} />
        </group>
      )}
      {lit && <mesh position={[cx, (y0 + y1) / 2, -interiorDepth]} geometry={planeG(w + 0.3, h + 0.3)} userData={{ noShadow: true }}>
        <meshBasicMaterial map={roomCard(lit)} toneMapped={false} color="#E8D2B0" />
      </mesh>}
    </group>
  );
};

// ── the house (front wall at z = 0; `kitchen` = the kitchen window open and the room built behind it) ────────────────────
export const House = ({ m, tint = "a", kitchen = false, seed = 1 }) => {
  const W = 6.2, D = 9, eave = FLOOR + 2.7, ridge = FLOOR + 4.9;
  const holes = [
    { x0: KW.x0, x1: KW.x1, y0: KW.sill, y1: KW.top },
    { x0: -4.6, x1: -2.6, y0: 1.3, y1: 2.7 },
    { x0: -1.35, x1: -0.4, y0: FLOOR + 0.02, y1: FLOOR + 2.1 },
    { x0: 4.75, x1: 5.65, y0: 1.4, y1: 2.7 },
  ];
  const wallG = useMemo(() => holeWall(-W, W, FLOOR, eave, 0, 0.15, holes), []);
  const sideG = useMemo(() => {
    // the gable ends: a pentagon (wall + gable) extruded 0.15
    const s = new THREE.Shape(); s.moveTo(0.16, FLOOR); s.lineTo(D, FLOOR); s.lineTo(D, eave); s.lineTo(D / 2, ridge); s.lineTo(0.16, eave); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.15, bevelEnabled: false }); return g;
  }, []);
  const roofLen = Math.hypot(D / 2 + 0.45, ridge - eave), roofAng = Math.atan2(ridge - eave, D / 2 + 0.45);
  const sid = tint === "a" ? m.siding : m.siding2;
  return (
    <group>
      {/* foundation */}
      <mesh geometry={useMemo(() => mergeBoxes([[0, FLOOR / 2, -0.06, 2 * W + 0.06, FLOOR, 0.16]]), [])} material={m.brick} />
      {/* front wall + interior face of the kitchen part */}
      <mesh geometry={wallG} material={sid} userData={{ noShadow: true }} />
      {/* corner boards, frieze board under the eave */}
      <B p={[-W + 0.06, (FLOOR + eave) / 2, 0.012]} s={[0.12, eave - FLOOR, 0.024]} m={m.trim} ns />
      <B p={[W - 0.06, (FLOOR + eave) / 2, 0.012]} s={[0.12, eave - FLOOR, 0.024]} m={m.trim} ns />
      <B p={[0, eave - 0.08, 0.014]} s={[2 * W, 0.16, 0.028]} m={m.trim} ns />
      {/* side walls with their gables */}
      <mesh geometry={sideG} material={sid} rotation={[0, Math.PI / 2, 0]} position={[-W, 0, 0]} userData={{ noShadow: true }} />
      <mesh geometry={sideG} material={sid} rotation={[0, Math.PI / 2, 0]} position={[W - 0.15, 0, 0]} userData={{ noShadow: true }} />
      {/* the roof: front and back planes, fascia, gutter, ridge cap */}
      <group position={[0, eave - 0.05, 0.45]} rotation={[roofAng, 0, 0]}>
        <B p={[0, 0.05, -roofLen / 2]} s={[2 * W + 0.7, 0.06, roofLen]} m={m.roof} ns />
        <B p={[0, -0.03, -0.02]} s={[2 * W + 0.7, 0.18, 0.03]} m={m.trim} ns />
      </group>
      <group position={[0, eave - 0.05, -D - 0.45]} rotation={[-roofAng, 0, 0]}>
        <B p={[0, 0.05, roofLen / 2]} s={[2 * W + 0.7, 0.06, roofLen]} m={m.roof} ns />
      </group>
      <B p={[0, ridge + 0.12, -D / 2]} s={[2 * W + 0.7, 0.08, 0.3]} m={m.roof} ns />
      <mesh position={[0, eave - 0.2, 0.5]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.06, 0.06, 2 * W + 0.7, 24, 1, true, 0, Math.PI), [])} material={m.white} userData={{ noShadow: true }} />
      <B p={[W + 0.25, (eave) / 2, 0.47]} s={[0.07, eave, 0.07]} m={m.white} />
      {/* windows */}
      <Window x0={KW.x0} x1={KW.x1} y0={KW.sill} y1={KW.top} open={kitchen} lit={kitchen ? null : seed * 10 + 1} m={m} />
      <Window x0={-4.6} x1={-3.6} y0={1.3} y1={2.7} lit={seed * 10 + 2} m={m} />
      <Window x0={-3.6} x1={-2.6} y0={1.3} y1={2.7} lit={seed * 10 + 3} m={m} />
      <Window x0={4.75} x1={5.65} y0={1.4} y1={2.7} lit={seed * 10 + 4} m={m} />
      {/* shutters beside the living-room pair */}
      {[-4.95, -2.25].map((x, i) => <B key={i} p={[x, 2.0, 0.03]} s={[0.4, 1.45, 0.03]} m={m.door} />)}
      {/* front door, its casing, the stoop and the porch lamp */}
      <B p={[-0.875, FLOOR + 1.05, -0.05]} s={[0.92, 2.08, 0.05]} m={m.door} />
      {[[-0.875, FLOOR + 1.55], [-0.875, FLOOR + 0.6]].map(([x, y], i) => <B key={i} p={[x, y, -0.022]} s={[0.66, i ? 0.7 : 0.62, 0.012]} m={m.door} />)}
      <mesh position={[-0.52, FLOOR + 1.0, -0.005]} geometry={useMemo(() => new THREE.SphereGeometry(0.03, 24, 16), [])} material={m.brass} />
      <B p={[-1.43, FLOOR + 1.06, 0.015]} s={[0.12, 2.24, 0.03]} m={m.trim} />
      <B p={[-0.32, FLOOR + 1.06, 0.015]} s={[0.12, 2.24, 0.03]} m={m.trim} />
      <B p={[-0.875, FLOOR + 2.2, 0.02]} s={[1.3, 0.14, 0.04]} m={m.trim} />
      <B p={[-0.875, FLOOR / 2, 0.55]} s={[1.6, FLOOR, 1.1]} m={m.concrete} />
      <B p={[-0.875, FLOOR / 4, 1.3]} s={[1.6, FLOOR / 2, 0.4]} m={m.concrete} />
      <group position={[-1.75, FLOOR + 1.75, 0.08]}>
        <B p={[0, 0, -0.03]} s={[0.12, 0.2, 0.02]} m={m.black} />
        <B p={[0, -0.02, 0.06]} s={[0.15, 0.24, 0.15]} m={m.black} />
        <mesh position={[0, -0.02, 0.06]} geometry={useMemo(() => new THREE.BoxGeometry(0.12, 0.2, 0.12), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFD49A" toneMapped={false} /></mesh>
      </group>
    </group>
  );
};

// ── the kitchen behind the window (x 0.3..4.4, z −4.2..−0.15, floor FLOOR) ───────────────────────────────
const CHAIR = ({ m, p, ry }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 0.45, 0]} s={[0.44, 0.035, 0.42]} m={m.oak} />
    {[[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].map(([x, z], i) => <B key={i} p={[x, 0.22, z]} s={[0.035, 0.44, 0.035]} m={m.oak} />)}
    {[-0.19, 0.19].map((x, i) => <B key={i} p={[x, 0.72, 0.19]} s={[0.035, 0.52, 0.035]} m={m.oak} />)}
    {[0.62, 0.78, 0.94].map((y, i) => <B key={i} p={[0, y, 0.19]} s={[0.36, 0.05, 0.02]} m={m.oak} />)}
  </group>
);
export const Mug = ({ p, color = "#2D4E77", ry = 0 }) => {
  const g = useMemo(() => {
    const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(0.04 + 0.002 * Math.sin(t * Math.PI), t * 0.095)); }
    pts.push(new THREE.Vector2(0.036, 0.095)); pts.push(new THREE.Vector2(0.036, 0.008)); pts.push(new THREE.Vector2(0.0, 0.008));
    return new THREE.LatheGeometry(pts.reverse(), 64);
  }, []);
  const h = useMemo(() => new THREE.TorusGeometry(0.026, 0.007, 16, 48, Math.PI * 1.25), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 0.6 }), [color]);
  const coffee = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2A170C", roughness: 0.15 }), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={g} material={mat} />
      <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={useMemo(() => new THREE.CircleGeometry(0.0358, 48), [])} material={coffee} />
      <mesh position={[0.046, 0.05, 0]} rotation={[0, 0, -Math.PI * 0.625]} geometry={h} material={mat} />
    </group>
  );
};
const Kitchen = ({ m, f }) => {
  const backZ = -4.2, x0 = 0.3, x1 = 4.4, ceil = FLOOR + 2.55;
  const loan = loanTex(), ins = insTex(), card = cardTex();
  // the insurance letter slides in on "insurance" (a 12-f ease-out across the table, turning square)
  const t = easeOut(f, INS_AT(), INS_AT() + 12);
  const insP = [lerp(2.52, INS_TO[0], t), INS_TO[1], lerp(-0.96, INS_TO[2], t)], insR = lerp(-0.42, -0.07, t);
  return (
    <group>
      <B p={[(x0 + x1) / 2, FLOOR - 0.02, (backZ - 0.15) / 2]} s={[x1 - x0, 0.04, -backZ]} m={m.floor} />
      <mesh geometry={useMemo(() => mergeBoxes([[(x0 + x1) / 2, FLOOR + 1.3, backZ - 0.05, x1 - x0, 2.6, 0.1], [x0 - 0.05, FLOOR + 1.3, backZ / 2, 0.1, 2.6, -backZ], [x1 + 0.05, FLOOR + 1.3, backZ / 2, 0.1, 2.6, -backZ]]), [])} material={m.plaster} userData={{ noShadow: true }} />
      <mesh geometry={useMemo(() => holeWall(x0, x1, FLOOR, ceil, -0.151, 0.02, [{ x0: KW.x0, x1: KW.x1, y0: KW.sill, y1: KW.top }]), [])} material={m.plaster} userData={{ noShadow: true }} />
      <B p={[(x0 + x1) / 2, ceil + 0.02, (backZ - 0.15) / 2]} s={[x1 - x0 + 0.2, 0.04, -backZ + 0.2]} m={m.plaster} ns />
      {/* skirting */}
      <B p={[(x0 + x1) / 2, FLOOR + 0.05, backZ + 0.01]} s={[x1 - x0, 0.1, 0.02]} m={m.white} />
      {/* base cabinets + counter along the back wall, wall cabinets above, the fridge at the left */}
      <B p={[2.75, FLOOR + 0.45, backZ + 0.3]} s={[3.2, 0.9, 0.6]} m={m.cab} />
      {[...Array(6)].map((_, i) => <B key={i} p={[1.42 + i * 0.533, FLOOR + 0.5, backZ + 0.605]} s={[0.5, 0.68, 0.012]} m={m.cab} />)}
      {[...Array(6)].map((_, i) => <B key={"h" + i} p={[1.42 + i * 0.533 + 0.17, FLOOR + 0.78, backZ + 0.618]} s={[0.12, 0.014, 0.014]} m={m.steel} />)}
      <B p={[2.75, FLOOR + 0.92, backZ + 0.31]} s={[3.24, 0.04, 0.64]} m={m.counter} />
      <B p={[2.9, FLOOR + 1.95, backZ + 0.18]} s={[2.6, 0.75, 0.36]} m={m.cab} />
      {[...Array(5)].map((_, i) => <B key={"u" + i} p={[1.86 + i * 0.52, FLOOR + 1.95, backZ + 0.366]} s={[0.48, 0.69, 0.012]} m={m.cab} />)}
      <B p={[0.72, FLOOR + 0.9, backZ + 0.36]} s={[0.78, 1.8, 0.7]} m={m.steel} />
      <B p={[1.06, FLOOR + 1.2, backZ + 0.73]} s={[0.025, 0.5, 0.03]} m={m.steel} />
      {/* the table */}
      <B p={[TABLE.x, TABLE.top - 0.02, TABLE.z]} s={[TABLE.w, 0.04, TABLE.d]} m={m.oak} />
      <B p={[TABLE.x, TABLE.top - 0.08, TABLE.z]} s={[TABLE.w - 0.12, 0.08, TABLE.d - 0.12]} m={m.oak} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <B key={i} p={[TABLE.x + a * (TABLE.w / 2 - 0.08), FLOOR + 0.36, TABLE.z + b * (TABLE.d / 2 - 0.08)]} s={[0.06, 0.72, 0.06]} m={m.oak} />)}
      <CHAIR m={m} p={[TABLE.x - 0.35, FLOOR, TABLE.z - 0.62]} ry={Math.PI} />
      <CHAIR m={m} p={[TABLE.x + 0.95, FLOOR, TABLE.z + 0.05]} ry={Math.PI / 2 - 0.15} />
      {/* on the table: the loan application with the card lying on it, a pen, two mugs, the insurance letter (slides in) */}
      <Sheet tex={loan} w={LETTER.w} l={LETTER.l} p={FORM_AT} ry={0.02} />
      <Sheet tex={card} w={CARD.w} l={CARD.l} p={[1.79, FORM_AT[1] + 0.0009, -0.75]} ry={0.26} th={0.0008} rough={0.35} />
      <group position={[1.93, FORM_AT[1] + 0.005, -0.79]} rotation={[0, -0.5, Math.PI / 2]}>
        <Cyl r0={0.0045} h={0.14} m={m.black} seg={24} />
        <Cyl p={[0, 0.072, 0]} r0={0.0046} h={0.004} m={m.brass} seg={24} />
      </group>
      <Sheet tex={ins} w={LETTER.w} l={LETTER.l} p={insP} ry={insR} />
      <Mug p={[1.43, TABLE.top, -1.14]} ry={0.6} />
      <Mug p={[2.42, TABLE.top, -1.22]} color="#E9E6DF" ry={2.4} />
      <Blob p={[1.43, TABLE.top + 0.0006, -1.14]} w={0.13} d={0.13} k={0.35} />
      <Blob p={[2.42, TABLE.top + 0.0006, -1.22]} w={0.13} d={0.13} k={0.35} />
      {/* the pendant lamp over the table */}
      <Cyl p={[TABLE.x, ceil - 0.3, TABLE.z]} r0={0.004} h={0.6} m={m.black} seg={12} />
      <mesh position={[TABLE.x, ceil - 0.68, TABLE.z]} geometry={useMemo(() => new THREE.LatheGeometry([new THREE.Vector2(0.03, 0.17), new THREE.Vector2(0.06, 0.14), new THREE.Vector2(0.17, 0.02), new THREE.Vector2(0.2, 0)], 64), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#1C2B3E", roughness: 0.4, metalness: 0.6, side: THREE.DoubleSide }), [])} />
      <mesh position={[TABLE.x, ceil - 0.64, TABLE.z]} geometry={useMemo(() => new THREE.SphereGeometry(0.05, 24, 16), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFE6B8" toneMapped={false} /></mesh>
    </group>
  );
};
export const INS_AT = () => wAt("insurance", 500) - 2;   // the letter starts sliding 2 f before "insurance" and is square by +10

// ── a blossoming cherry tree: a trunk, forking boughs, blossom clusters (instanced) ───────────────────────────────
const Cherry = ({ m, p, seed = 1, h = 4.2, s = 1 }) => {
  const parts = useMemo(() => {
    const out = [], tips = [];
    const grow = (o, dir, len, r, depth) => {
      const end = o.clone().addScaledVector(dir, len);
      out.push({ o, end, r0: r, r1: r * 0.68 });
      if (depth === 0) { tips.push(end); return; }
      const n = depth > 1 ? 3 : 2;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rnd(seed * 17 + depth * 5 + i) * 1.4, tilt = 0.45 + 0.35 * rnd(seed * 23 + i + depth);
        const d = new THREE.Vector3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt)).add(dir.clone().multiplyScalar(0.6)).normalize();
        grow(end, d, len * (0.62 + 0.15 * rnd(seed * 3 + i + depth * 7)), r * 0.62, depth - 1);
      }
    };
    grow(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, 1, 0.02).normalize(), h * 0.42 * s, 0.13 * s, 3);
    return { out, tips };
  }, [seed]);
  const blossom = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.085 * s, 1);
    const mat = new THREE.MeshStandardMaterial({ color: "#F6D7E2", roughness: 0.8, emissive: "#3A2230", emissiveIntensity: 0.25 });
    const per = 46, n = parts.tips.length * per;
    const im = new THREE.InstancedMesh(geo, mat, n);
    const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color();
    let k = 0;
    parts.tips.forEach((t, ti) => {
      for (let j = 0; j < per; j++) {
        const r = 0.55 * s * Math.cbrt(rnd(seed * 1000 + k)), a = rnd(seed * 77 + k) * 6.283, b = Math.acos(2 * rnd(seed * 55 + k) - 1);
        v.set(t.x + r * Math.sin(b) * Math.cos(a), t.y + 0.15 * s + r * 0.7 * Math.cos(b), t.z + r * Math.sin(b) * Math.sin(a));
        const z = 0.6 + 0.8 * rnd(seed * 31 + k); sc.set(z, z * 0.8, z);
        q.setFromEuler(new THREE.Euler(rnd(k) * 3, rnd(k + 1) * 3, 0));
        mm.compose(v, q, sc); im.setMatrixAt(k, mm);
        c.set(rnd(seed * 9 + k) > 0.8 ? "#FFFFFF" : rnd(seed * 13 + k) > 0.5 ? "#F4C6D6" : "#EBB3C8"); im.setColorAt(k, c);
        k++;
      }
    });
    im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
    return im;
  }, [parts]);
  return (
    <group position={p}>
      {parts.out.map((b, i) => {
        const d = b.end.clone().sub(b.o), L = d.length(), mid = b.o.clone().add(b.end).multiplyScalar(0.5);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
        return <mesh key={i} position={mid} quaternion={q} geometry={useMemo(() => new THREE.CylinderGeometry(b.r1, b.r0, L, 16, 1), [])} material={m.bark} />;
      })}
      <primitive object={blossom} />
      <Blob p={[0, 0.01, 0]} w={2.6 * s} d={2.6 * s} k={0.35} />
    </group>
  );
};

// fallen petals on the lawn and the walk (one instanced cloud, fixed)
const Petals = () => {
  const im = useMemo(() => {
    const n = 900, g = new THREE.CircleGeometry(0.012, 6); g.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: "#F3CBD9", roughness: 0.9 });
    const o = new THREE.InstancedMesh(g, mat, n), mm = new THREE.Matrix4();
    for (let i = 0; i < n; i++) {
      const cx = i % 2 ? -4.6 : 5.4, cz = i % 2 ? 4.6 : 7.4, r = 2.4 * Math.sqrt(rnd(i * 3 + 1)), a = rnd(i * 7 + 2) * 6.283;
      mm.compose(new THREE.Vector3(cx + r * Math.cos(a), 0.012 + 0.002 * rnd(i), cz + r * Math.sin(a)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd(i) * 6, 0)), new THREE.Vector3(1, 1, 0.7 + 0.6 * rnd(i + 5)));
      o.setMatrixAt(i, mm);
    }
    o.userData.noShadow = true;
    return o;
  }, []);
  return <primitive object={im} />;
};

// a shrub: a dense cluster of leafy lumps (instanced), on a mulch bed
const Shrubs = ({ m, list }) => {
  const im = useMemo(() => {
    const per = 28, n = list.length * per, g = new THREE.IcosahedronGeometry(0.16, 1);
    const mat = new THREE.MeshStandardMaterial({ color: "#3F6A3A", roughness: 0.9, normalMap: m.lawn.normalMap, normalScale: new THREE.Vector2(1.2, 1.2) });
    const o = new THREE.InstancedMesh(g, mat, n), mm = new THREE.Matrix4(), c = new THREE.Color();
    let k = 0;
    list.forEach(([x, z, rr, hh], si) => {
      for (let j = 0; j < per; j++) {
        const a = rnd(si * 100 + j) * 6.283, r = rr * Math.sqrt(rnd(si * 50 + j * 3)), y = hh * (0.25 + 0.6 * rnd(si * 70 + j));
        const sc = 0.8 + 0.7 * rnd(j + si);
        mm.compose(new THREE.Vector3(x + r * Math.cos(a), y, z + r * Math.sin(a) * 0.7), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(j), rnd(j + 3) * 3, 0)), new THREE.Vector3(sc, sc * 0.85, sc));
        o.setMatrixAt(k, mm); c.set(rnd(j * 5 + si) > 0.5 ? "#4C7A42" : "#36602F"); o.setColorAt(k, c); k++;
      }
    });
    o.instanceColor.needsUpdate = true;
    return o;
  }, []);
  return <primitive object={im} />;
};

// the yard sign: a white post-and-arm (PVC) with the hanging FOR SALE panel on two S-hooks; the panel sways a hair
const YardSign = ({ m, f }) => {
  const tex = forSaleTex();
  const face = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }), [tex]);
  const edge = m.white;
  const sway = 0.035 * Math.sin(f / 23) + 0.015 * Math.sin(f / 9.7 + 1);
  const [px, , pz] = SIGN_AT.post, arm = 1.68;
  return (
    <group>
      <B p={[px, 0.975, pz]} s={[0.1, 1.95, 0.1]} m={m.white} />
      <B p={[px, 1.97, pz]} s={[0.13, 0.04, 0.13]} m={m.white} />
      <B p={[px + 0.45, arm, pz]} s={[1.0, 0.09, 0.09]} m={m.white} />
      <B p={[px + 0.1, arm - 0.12, pz]} s={[0.2, 0.025, 0.06]} m={m.white} r={[0, 0, 0.78]} />
      <Blob p={[px + 0.2, 0.012, pz + 0.1]} w={0.6} d={0.4} k={0.4} />
      {[-0.24, 0.24].map((dx, i) => <Cyl key={i} p={[SIGN_AT.panel[0] + dx, arm - 0.07, pz]} r0={0.004} h={0.05} m={m.steel} seg={12} />)}
      <group position={[SIGN_AT.panel[0], arm - 0.1, pz]} rotation={[sway, 0, 0]}>
        <mesh position={[0, -SIGN.h / 2 - 0.01, 0]} geometry={useMemo(() => new THREE.BoxGeometry(SIGN.w, SIGN.h, 0.008), [])} material={[edge, edge, edge, edge, face, face]} />
      </group>
    </group>
  );
};

export const StreetSet = ({ f }) => {
  const m = useMemo(M, []);
  return (
    <group>
      {/* ground: lawn, foundation bed, walk to the door, sidewalk, curb, street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]} geometry={planeG(60, 8)} material={m.lawn} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -20]} geometry={planeG(60, 40)} material={m.lawn} />
      <B p={[0, 0.01, 0.55]} s={[12.2, 0.04, 0.9]} m={m.mulch} />
      <B p={[-0.875, 0.015, 4.8]} s={[1.1, 0.03, 6.6]} m={m.paving} />
      <B p={[0, 0.02, 8.8]} s={[60, 0.04, 1.6]} m={m.paving} />
      <B p={[0, 0.0, 10.0]} s={[60, 0.2, 0.18]} m={m.concrete} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.09, 14.5]} geometry={planeG(60, 9)} material={m.asphalt} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 22]} geometry={planeG(60, 6)} material={m.lawn} />
      {/* the house and its neighbours (each its own lot, set back the same, receding into the fog) */}
      <House m={m} kitchen seed={1} />
      <group position={[-15.5, 0, -0.6]} rotation={[0, 0.04, 0]}><House m={m} tint="b" seed={2} /></group>
      <group position={[15.5, 0, -0.4]} rotation={[0, -0.03, 0]}><House m={m} tint="b" seed={3} /></group>
      <Kitchen m={m} f={f} />
      <Shrubs m={m} list={[[-5.4, 0.55, 0.45, 0.85], [-2.0, 0.55, 0.4, 0.75], [0.6, 0.55, 0.35, 0.7], [3.0, 0.55, 0.4, 0.75], [5.2, 0.55, 0.45, 0.85], [-1.6, 1.6, 0.25, 0.5]]} />
      <Cherry m={m} p={[-4.6, 0, 4.6]} seed={3} h={4.4} />
      <Cherry m={m} p={[5.4, 0, 7.4]} seed={7} h={4.8} s={1.1} />
      <Cherry m={m} p={[-12, 0, 7.6]} seed={11} h={4.6} />
      <Cherry m={m} p={[13, 0, 7.6]} seed={5} h={4.6} />
      <Petals />
      <YardSign m={m} f={f} />
      {/* a street lamp at the curb (warm) */}
      <group position={[-7.5, 0, 9.6]}>
        <Cyl p={[0, 2.1, 0]} r0={0.05} r1={0.07} h={4.2} m={m.black} />
        <B p={[0, 4.25, 0]} s={[0.36, 0.08, 0.36]} m={m.black} />
        <mesh position={[0, 4.05, 0]} geometry={useMemo(() => new THREE.CylinderGeometry(0.14, 0.1, 0.32, 24), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFD9A0" toneMapped={false} /></mesh>
      </group>
    </group>
  );
};
