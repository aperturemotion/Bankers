// @ts-nocheck
// ★ V47 rev 2 (builder R2) — PORCH (652–809): a SNOWY WINTER FRONT PORCH at night, origin RQ.porch. Rebuilt on Timur's notes ("the house
//   … looks really bold. The door looks bold. The wall looks bold. The Christmas thing on the door looks bold … the railing … not connected
//   … the mailbox, add more detail … write something on it … connected to the wall … the rings under it … weird"):
//   · real LAP SIDING: every board its own tilted painted plank (wood grain normal, a shadow line under each, staggered butt joints),
//     corner boards, a brick skirt;
//   · a CRAFTSMAN FRONT DOOR: stiles and rails, two raised panels, a 4-lite glass top with the lit hall behind, a dentil shelf, a brass
//     handleset (thumb-latch grip + deadbolt), a brass kick plate, hinges, casing with a head cap, a threshold;
//   · a full WREATH (r2eq_parts: three layers of fir sprays, pine cones of scales, berries, a velvet bow) on a hanger over the door;
//   · a carriage LANTERN (wall plate, arm, glazed hood, a bulb);
//   · a 6-over-6 WINDOW with sashes and muntins, pleated linen curtains and a lit room with a table lamp behind;
//   · a connected RAILING: newel posts, top rail + handrail cap, bottom rail on blocks, square balusters INTO both rails, a stair rail
//     each side of the steps sloping down to bottom newels; snow on every top surface;
//   · the WALL MAILBOX screwed to a painted mounting block on the siding (four screws), "U.S. MAIL" embossed in its front, the brass
//     numbers 1247, a hinged lid — no hooks, no rings. Its lid lifts on "estimated payment" and the SETTLEMENT CHEQUE rises out of it.
//   Local coords: the sheathing face z = 0 (siding to z ≈ 0.025), the yard +z, the porch floor y 0.6.
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, T, TN, S, holeWall, mergeBoxes, planeG, FIG } from "./req_kit";
import { chequeTex, chequeBackTex, CHQ, CHQ_LINES } from "./r2eq_print";
import { sidingG, Wreath, Shrub, embossMat } from "./r2eq_parts";
import { canvasTex, rnd } from "./kit";
import { bevelBox } from "./mx";
import { Snow } from "./req_snow";
import { CpDoor, CpDoorTrim, CpWreath } from "./cp_porch_parts";

export const PF = 0.6;                                         // porch floor
export const MBOX = { x: 0.98, y: 1.92, w: 0.38, h: 0.36, d: 0.13, z: 0.045 };   // centre x, y, size; its back at z
export const RIM = MBOX.y + MBOX.h / 2;
export const ENV_Z = 0.072;
// the cheque's top edge above the rim, per stage: stage 1 shows the amount box, stage 2 PER VALID CLAIM and the memo
export const RISE = { rest: -0.06, s1: CHQ_LINES.amount + 0.006, s2: CHQ_LINES.memo + 0.006 };
const DOOR = { x: 0, w: 0.94, h: 2.08 };
const WIN_ = { x0: 1.72, x1: 2.68, y0: PF + 0.82, y1: PF + 2.12 };

const M = () => ({
  siding: TN("fine_grained_wood", 0.9, "#6E84A3", { rough: 0.62, ns: 0.9 }),
  trim: TN("fine_grained_wood", 0.8, "#DCE0E3", { rough: 0.5, ns: 0.45 }),
  boards: T("plank_flooring_04", 1.4, { color: "#8C97A3", rough: 0.75, rot: Math.PI / 2 }),
  snow: T("snow_02", 1.0, { color: "#EEF3FA", rough: 0.85 }),
  door: TN("fine_grained_wood", 0.7, "#163460", { rough: 0.38, ns: 0.5 }),
  steel: TN("Metal009", 0.4, "#25292F", { rough: 0.55, metal: 0.35, ns: 0.7 }),
  brass: TN("Metal009", 0.3, "#C2994F", { rough: 0.3, metal: 0.9, ns: 0.3 }),
  black: TN("Metal009", 0.3, "#202328", { rough: 0.45, metal: 0.5, ns: 0.5 }),
  white: TN("fine_grained_wood", 0.6, "#F2F3F1", { rough: 0.45, ns: 0.4 }),
  brick: T("dark_brick_wall", 1.0, { color: "#9A8F90" }),
  ceiling: T("white_planks_clean", 0.9, { color: "#DCE3EC" }),
  plaster: T("painted_plaster_wall", 1.2, { color: "#E8D2B4" }),
  linen: T("rough_linen", 0.35, { color: "#EADCC4", rough: 0.95 }),
  oak: T("grey_oak_veneer_01", 0.8, { color: "#9A6E48", rough: 0.6 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#C9D9EC", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.2, depthWrite: false, envMapIntensity: 1.4 }),
});

// the mailbox front (recessed panel): powder-coated black, U.S. MAIL embossed, brass numbers 1247 (colour + bump from one canvas)
const mailFrontTex = () => canvasTex("cp_mailfront_v2", 1280, 1080, (c, w, h) => {
  c.fillStyle = "#26292E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(255,255,255,${0.025 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 2, 2); }
  // ★ rev 3 (CP): a pressed double border with scrolls in the corners and a leaf-and-dart band across the foot; wear on the edges
  c.strokeStyle = "#3E4248"; c.lineWidth = 16; c.strokeRect(34, 34, w - 68, h - 68); c.lineWidth = 6; c.strokeRect(70, 70, w - 140, h - 140);
  for (const [x, y, sx, sy] of [[70, 70, 1, 1], [w - 70, 70, -1, 1], [70, h - 70, 1, -1], [w - 70, h - 70, -1, -1]]) {
    c.save(); c.translate(x, y); c.scale(sx, sy); c.strokeStyle = "#464A51"; c.lineWidth = 8;
    c.beginPath(); c.moveTo(0, 90); c.bezierCurveTo(30, 60, 30, 30, 60, 30); c.bezierCurveTo(85, 30, 95, 55, 75, 65); c.bezierCurveTo(60, 72, 50, 58, 58, 50); c.stroke();
    c.beginPath(); c.moveTo(90, 0); c.bezierCurveTo(60, 30, 30, 30, 30, 60); c.stroke(); c.restore();
  }
  for (let x = 200; x < w - 200; x += 44) { c.fillStyle = "#3C4046"; c.beginPath(); c.ellipse(x, h - 150, 12, 22, 0, 0, 7); c.fill(); c.fillRect(x + 20, h - 166, 4, 32); }
  for (let i = 0; i < 400; i++) { const e = rnd(i * 41), x = e < 0.5 ? rnd(i * 43) * w : (rnd(i * 47) < 0.5 ? 20 : w - 40) + rnd(i * 53) * 20, y = e < 0.5 ? (rnd(i * 59) < 0.5 ? 20 : h - 40) + rnd(i * 61) * 20 : rnd(i * 67) * h; c.fillStyle = `rgba(120,80,50,${0.15 + 0.2 * rnd(i)})`; c.fillRect(x, y, 3 + rnd(i * 71) * 8, 2 + rnd(i * 73) * 5); }
  c.font = `800 150px ${FIG}`; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "30px";
  c.fillStyle = "#1A1C20"; c.fillText("U.S. MAIL", w / 2 + 6, 336);
  c.fillStyle = "#41454C"; c.fillText("U.S. MAIL", w / 2, 330);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.font = `800 300px ${FIG}`;
  c.fillStyle = "#2A1E0E"; c.fillText("1247", w / 2 + 8, 798);
  const g = c.createLinearGradient(0, 560, 0, 800); g.addColorStop(0, "#F1D58F"); g.addColorStop(0.5, "#C79A45"); g.addColorStop(1, "#9C7330");
  c.fillStyle = g; c.fillText("1247", w / 2, 790);
});

// a slotted screw head (dome + slot)
const Screw = ({ p, m }) => <group position={p}>
  <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.35]} geometry={useMemo(() => new THREE.SphereGeometry(0.007, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), [])} material={m} />
  <B p={[0, 0, 0.0024]} s={[0.011, 0.0016, 0.001]} m={S("#111214", 0.6)} />
</group>;

// the wall-mount mailbox (≈ 15 × 14 × 5 in): screwed to a mounting block, an open-top steel shell, the lid hinged at the back edge
export const Mailbox = ({ m, lid = 0, rise = RISE.rest }) => {
  const { w, h, d } = MBOX, t = 0.003;
  const tex = chequeTex(), back = chequeBackTex(), front = mailFrontTex();
  const chqMats = useMemo(() => { const e = S("#EEF1EC", 0.8); return [e, e, e, e, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72 }), new THREE.MeshStandardMaterial({ map: back, roughness: 0.85 })]; }, [tex]);
  const frontM = useMemo(() => embossMat(front, { bump: 2.2, rough: 0.5, metal: 0.3 }), [front]);
  const inner = useMemo(() => S("#121417", 0.8), []);
  // ★ rev 3 (CP): powder-coat over steel, weathered — the pitting and roughness of old painted metal (normal/roughness maps), charcoal
  const shell = useMemo(() => TN("rusty_painted_metal", 0.45, "#2C2F35", { rough: 0.5, metal: 0.35, ns: 0.35 }), []);
  const red = useMemo(() => TN("Metal009", 0.2, "#A3242A", { rough: 0.45, metal: 0.3, ns: 0.5 }), []);
  const rivet = useMemo(() => new THREE.SphereGeometry(0.0035, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), []);
  const top = RIM + rise;
  return (
    <group>
      <mesh position={[MBOX.x, MBOX.y, 0.033]} geometry={bevelBox(w + 0.08, h + 0.09, 0.024, 0.004, 2)} material={m.trim} />
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b], i) => <Screw key={i} p={[MBOX.x + a * (w / 2 + 0.024), MBOX.y + b * (h / 2 + 0.028), 0.0455]} m={m.steel} />)}
      <group position={[MBOX.x, MBOX.y, MBOX.z]}>
        <B p={[0, 0, t / 2]} s={[w, h, t]} m={shell} />
        <B p={[0, 0, t + 0.0005]} s={[w - 0.01, h - 0.01, 0.001]} m={inner} />
        <B p={[-w / 2 + t / 2, 0, d / 2]} s={[t, h, d]} m={shell} />
        <B p={[w / 2 - t / 2, 0, d / 2]} s={[t, h, d]} m={shell} />
        <B p={[0, -h / 2 + t / 2, d / 2]} s={[w - 0.006, t, d]} m={shell} />
        <mesh position={[0, 0, d - 0.004]} geometry={bevelBox(w, h, 0.008, 0.003, 3)} material={shell} />
        {/* rolled hems on the front's vertical edges and its foot, folded seams down the sides, rivets */}
        {[-1, 1].map((sx) => <mesh key={sx} position={[sx * (w / 2 - 0.002), -0.004, d - 0.002]} geometry={useMemo(() => new THREE.CylinderGeometry(0.0045, 0.0045, h - 0.008, 16), [])} material={shell} />)}
        <mesh position={[0, -h / 2 + 0.002, d - 0.002]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.0045, 0.0045, w - 0.004, 16), [])} material={shell} />
        {[-1, 1].map((sx) => <B key={"s" + sx} p={[sx * (w / 2 + 0.0008), 0, d * 0.32]} s={[0.002, h - 0.01, 0.006]} m={shell} />)}
        {[-1, 1].flatMap((sx) => [-0.12, 0, 0.12].map((y) => <mesh key={sx + "r" + y} position={[sx * (w / 2 + 0.0012), y, d * 0.32]} rotation={[0, 0, -sx * Math.PI / 2]} geometry={rivet} material={m.steel} />))}
        {[-1, 1].flatMap((sx) => [-1, 1].map((sy) => <mesh key={sx + "f" + sy} position={[sx * (w / 2 - 0.018), sy * (h / 2 - 0.018), d + 0.0005]} rotation={[Math.PI / 2, 0, 0]} geometry={rivet} material={m.steel} />))}
        {/* the outgoing-mail flag on the right side (down: nothing to send), a pivot rivet, a stop tab */}
        <group position={[w / 2 + 0.003, -0.02, d * 0.62]}>
          <B p={[0.003, -0.05, 0]} s={[0.004, 0.13, 0.016]} m={red} />
          <B p={[0.003, -0.115, 0.022]} s={[0.004, 0.05, 0.06]} m={red} />
          <mesh position={[0.006, 0, 0]} rotation={[0, 0, -Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.006, 0.006, 0.006, 16), [])} material={m.steel} />
        </group>
        <mesh position={[0, -0.012, d + 0.0015]} geometry={useMemo(() => new THREE.PlaneGeometry(w - 0.05, h - 0.075), [])} material={frontM} />
        <mesh position={[0, h / 2 - 0.004, d - 0.002]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.006, 0.006, w, 24), [])} material={m.steel} />
        <group position={[0, h / 2 + 0.004, 0.006]} rotation={[-lid * 1.48, 0, 0]}>
          <mesh position={[0, 0, d / 2 + 0.006]} geometry={bevelBox(w + 0.012, 0.006, d + 0.012, 0.002, 2)} material={m.steel} />
          <B p={[0, -0.016, d + 0.01]} s={[w + 0.012, 0.032, 0.004]} m={m.steel} />
          {[-0.13, 0.13].map((x, i) => <mesh key={i} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.007, 0.007, 0.05, 16), [])} material={m.steel} />)}
          <mesh position={[0, 0.006, d / 2 + 0.01]} geometry={bevelBox(w - 0.03, 0.008, d - 0.02, 0.004, 3)} material={m.snow} />
        </group>
        <mesh position={[0, top - MBOX.y - CHQ.h / 2, ENV_Z]} geometry={useMemo(() => new THREE.BoxGeometry(CHQ.w, CHQ.h, 0.0012), [])} material={chqMats} />
      </group>
    </group>
  );
};

// a 4-sided carriage lantern: wall plate, arm, glazed body with a pyramid hood, a candle bulb
const Lantern = ({ m, p }) => (
  <group position={p}>
    <mesh position={[0, 0, 0.035]} geometry={bevelBox(0.13, 0.26, 0.018, 0.005, 2)} material={m.black} />
    <B p={[0, 0.0, 0.09]} s={[0.03, 0.03, 0.11]} m={m.black} />
    <group position={[0, 0, 0.17]}>
      <B p={[0, -0.14, 0]} s={[0.17, 0.02, 0.17]} m={m.black} />
      <Cyl p={[0, -0.17, 0]} r0={0.03} r1={0.012} h={0.04} m={m.black} seg={24} />
      <mesh position={[0, 0.18, 0]} rotation={[0, Math.PI / 4, 0]} geometry={useMemo(() => new THREE.ConeGeometry(0.15, 0.1, 4), [])} material={m.black} />
      <B p={[0, 0.125, 0]} s={[0.19, 0.02, 0.19]} m={m.black} />
      <mesh position={[0, 0.24, 0]} geometry={useMemo(() => new THREE.SphereGeometry(0.018, 16, 12), [])} material={m.black} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <B key={i} p={[a * 0.078, -0.005, b * 0.078]} s={[0.012, 0.27, 0.012]} m={m.black} />)}
      {[0, 1, 2, 3].map((i) => <mesh key={i} rotation={[0, (i * Math.PI) / 2, 0]} position={[Math.sin((i * Math.PI) / 2) * 0.075, -0.005, Math.cos((i * Math.PI) / 2) * 0.075]} geometry={planeG(0.145, 0.26)} material={m.glass} renderOrder={3} userData={{ noShadow: true }} />)}
      <Cyl p={[0, -0.09, 0]} r0={0.018} h={0.08} m={S("#EDE8DC", 0.5)} seg={24} />
      <mesh position={[0, -0.02, 0]} scale={[1, 1.6, 1]} geometry={useMemo(() => new THREE.SphereGeometry(0.02, 24, 16), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFE2A8" toneMapped={false} /></mesh>
    </group>
  </group>
);

// a pleated curtain panel (folds as real geometry), hung from a rod
const Curtain = ({ p, w, h, m, folds = 9 }) => {
  const g = useMemo(() => {
    const pg = new THREE.PlaneGeometry(w, h, folds * 8, 4), pos = pg.attributes.position, uv = pg.attributes.uv;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i); pos.setZ(i, 0.025 * Math.sin(((x + w / 2) / w) * folds * Math.PI * 2)); uv.setXY(i, x, pos.getY(i)); }
    pg.computeVertexNormals(); return pg;
  }, [w, h]);
  return <mesh position={p} geometry={g} material={m} />;
};

const StairRail = ({ x, m, RZ, RAIL_Y, ST0, TR, RI }) => {
  const zTop = RZ, zBot = ST0 + 3 * TR + 0.05, yTop = RAIL_Y, yBot = 0.92;
  const len = Math.hypot(zBot - zTop, yBot - yTop), ang = Math.atan2(yTop - yBot, zBot - zTop);
  const bals = useMemo(() => {
    const out = [];
    for (let z = zTop + 0.12; z < zBot - 0.08; z += 0.118) { const t = (z - zTop) / (zBot - zTop), yr = yTop + (yBot - yTop) * t; const step = Math.min(3, Math.floor((z - ST0) / TR) + 1); const yb = z < ST0 ? PF : PF - RI * step; out.push([x, (yr + yb) / 2, z, 0.038, yr - yb, 0.038]); }
    return mergeBoxes(out);
  }, [x]);
  return (
    <group>
      <mesh geometry={bals} material={m.trim} />
      <group position={[x, (yTop + yBot) / 2, (zTop + zBot) / 2]} rotation={[ang, 0, 0]}>
        <B p={[0, 0, 0]} s={[0.07, 0.06, len]} m={m.trim} />
        <mesh position={[0, 0.045, 0]} geometry={bevelBox(0.09, 0.03, len, 0.01, 3)} material={m.trim} />
        <mesh position={[0, 0.072, 0]} geometry={bevelBox(0.1, 0.03, len, 0.014, 3)} material={m.snow} />
      </group>
      <B p={[x, 0.5, zBot + 0.02]} s={[0.12, 1.0, 0.12]} m={m.trim} />
      <mesh position={[x, 1.03, zBot + 0.02]} geometry={bevelBox(0.16, 0.05, 0.16, 0.012, 3)} material={m.trim} />
      <mesh position={[x, 1.075, zBot + 0.02]} geometry={bevelBox(0.15, 0.04, 0.15, 0.018, 3)} material={m.snow} />
    </group>
  );
};

export const PorchSet = ({ f, lid, rise }) => {
  const m = useMemo(M, []);
  const CAS = 0.1;
  const holes = [
    { x0: DOOR.x - DOOR.w / 2 - CAS - 0.01, x1: DOOR.x + DOOR.w / 2 + CAS + 0.01, y0: 0, y1: PF + DOOR.h + 0.2 },
    { x0: WIN_.x0 - CAS - 0.01, x1: WIN_.x1 + CAS + 0.01, y0: WIN_.y0 - 0.06, y1: WIN_.y1 + 0.14 },
  ];
  const wallG = useMemo(() => holeWall(-3.2, 3.4, 0, 3.2, 0, 0.15, [{ x0: DOOR.x - DOOR.w / 2, x1: DOOR.x + DOOR.w / 2, y0: PF, y1: PF + DOOR.h }, { x0: WIN_.x0, x1: WIN_.x1, y0: WIN_.y0, y1: WIN_.y1 }]), []);
  const siding = useMemo(() => sidingG(-3.2, 3.4, PF, 3.2, holes), []);
  const RZ = 2.1, RAIL_Y = PF + 0.92, BOT_Y = PF + 0.1;
  const balusters = useMemo(() => {
    const list = [];
    for (let x = -1.35 + 0.12; x < 3.2 - 0.08; x += 0.118) list.push([x, (RAIL_Y + BOT_Y) / 2, RZ, 0.038, RAIL_Y - BOT_Y - 0.02, 0.038]);
    for (let z = 0.2; z < RZ - 0.1; z += 0.118) list.push([3.2, (RAIL_Y + BOT_Y) / 2, z, 0.038, RAIL_Y - BOT_Y - 0.02, 0.038]);
    return mergeBoxes(list);
  }, []);
  const ST0 = RZ + 0.05, TR = 0.3, RI = 0.2, SX0 = -2.53, SX1 = -1.42;
  const post = (x, z, key) => (
    <group key={key}>
      <B p={[x, (PF + 3.05) / 2, z]} s={[0.14, 3.05 - PF, 0.14]} m={m.trim} />
      <B p={[x, PF + 0.06, z]} s={[0.19, 0.12, 0.19]} m={m.trim} />
      <B p={[x, 2.97, z]} s={[0.19, 0.06, 0.19]} m={m.trim} />
    </group>
  );
  const ext = useMemo(() => new THREE.MeshBasicMaterial({ color: "#FFF1D6", toneMapped: false }), []);
  const lampShade = useMemo(() => new THREE.MeshStandardMaterial({ color: "#F6E9CF", emissive: "#FFD9A0", emissiveIntensity: 0.9, side: THREE.DoubleSide, roughness: 0.9 }), []);
  const dentils = useMemo(() => mergeBoxes([...Array(16)].map((_, i) => [-0.33 + i * 0.044, 1.355, 0.03, 0.022, 0.03, 0.035])), []);
  return (
    <group>
      {/* ── the house wall: sheathing (dark, behind the boards), lap siding, corner board, the brick skirt */}
      <mesh geometry={wallG} material={S("#3F4A57", 0.9)} userData={{ noShadow: true }} />
      <mesh geometry={siding} material={m.siding} />
      <B p={[-3.2, 1.9, 0.03]} s={[0.14, 2.6, 0.04]} m={m.trim} />
      <B p={[0.1, PF / 2, RZ + 0.05]} s={[6.6, PF, 0.1]} m={m.brick} />
      {/* ── the front door (rev 3, CP: cp_porch_parts — a detailed painted door, its trim, the wreath hung on a hook) */}
      <group position={[DOOR.x, PF, -0.05]}><CpDoor /></group>
      <CpDoorTrim x={DOOR.x} PF={PF} cas={CAS} />
      <CpWreath p={[DOOR.x, PF + 1.715]} R={0.2} zBack={-0.05 + 0.025} hookY={PF + 2.025} strapTop={PF + 2.08} />
      <Lantern m={m} p={[-0.82, PF + 1.78, 0.0]} />
      {/* ── the 6-over-6 window */}
      <group>
        <B p={[(WIN_.x0 + WIN_.x1) / 2, WIN_.y0 - 0.035, 0.05]} s={[WIN_.x1 - WIN_.x0 + 0.3, 0.05, 0.1]} m={m.trim} />
        <mesh position={[(WIN_.x0 + WIN_.x1) / 2, WIN_.y0, 0.07]} geometry={bevelBox(WIN_.x1 - WIN_.x0 + 0.26, 0.03, 0.08, 0.012, 3)} material={m.snow} />
        {[-1, 1].map((s) => <B key={s} p={[s < 0 ? WIN_.x0 - CAS / 2 : WIN_.x1 + CAS / 2, (WIN_.y0 + WIN_.y1) / 2, 0.03]} s={[CAS, WIN_.y1 - WIN_.y0, 0.05]} m={m.trim} />)}
        <B p={[(WIN_.x0 + WIN_.x1) / 2, WIN_.y1 + 0.06, 0.03]} s={[WIN_.x1 - WIN_.x0 + 2 * CAS + 0.02, 0.13, 0.05]} m={m.trim} />
        {[0, 1].map((r) => {
          const y0 = WIN_.y0 + r * (WIN_.y1 - WIN_.y0) / 2, y1 = y0 + (WIN_.y1 - WIN_.y0) / 2, z = r ? -0.07 : -0.03, cx = (WIN_.x0 + WIN_.x1) / 2, ww = WIN_.x1 - WIN_.x0;
          const bars = [[cx, y1 - 0.025, ww, 0.05], [cx, y0 + 0.025, ww, 0.05], [WIN_.x0 + 0.025, (y0 + y1) / 2, 0.05, y1 - y0], [WIN_.x1 - 0.025, (y0 + y1) / 2, 0.05, y1 - y0], [cx - ww / 6 + 0.008, (y0 + y1) / 2, 0.02, y1 - y0], [cx + ww / 6 - 0.008, (y0 + y1) / 2, 0.02, y1 - y0], [cx, (y0 + y1) / 2, ww, 0.02]];
          return <group key={r}>
            {bars.map(([x, y, w, h], i) => <B key={i} p={[x, y, z]} s={[w, h, 0.03]} m={m.white} />)}
            <mesh position={[cx, (y0 + y1) / 2, z - 0.006]} geometry={planeG(ww - 0.06, y1 - y0 - 0.06)} material={m.glass} renderOrder={3} userData={{ noShadow: true }} />
          </group>;
        })}
        <Curtain p={[WIN_.x0 + 0.16, (WIN_.y0 + WIN_.y1) / 2 + 0.05, -0.22]} w={0.38} h={1.5} m={m.linen} />
        <Curtain p={[WIN_.x1 - 0.16, (WIN_.y0 + WIN_.y1) / 2 + 0.05, -0.22]} w={0.38} h={1.5} m={m.linen} />
        <mesh position={[(WIN_.x0 + WIN_.x1) / 2, WIN_.y1 + 0.03, -0.2]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.012, 0.012, 1.3, 16), [])} material={m.brass} />
        <mesh position={[(WIN_.x0 + WIN_.x1) / 2, 1.9, -1.8]} geometry={planeG(2.4, 2.6)} material={m.plaster} />
        <group position={[2.35, PF, -1.2]}>
          <B p={[0, 0.6, 0]} s={[0.5, 0.04, 0.4]} m={m.oak} />
          {[[-0.22, -0.17], [0.22, -0.17], [-0.22, 0.17], [0.22, 0.17]].map(([x, z], i) => <B key={i} p={[x, 0.3, z]} s={[0.035, 0.6, 0.035]} m={m.oak} />)}
          <mesh position={[0, 0.75, 0]} geometry={useMemo(() => new THREE.SphereGeometry(0.09, 32, 16), [])} scale={[1, 1.25, 1]} material={S("#2D4A6E", 0.25)} />
          <mesh position={[0, 1.03, 0]} geometry={useMemo(() => new THREE.CylinderGeometry(0.12, 0.18, 0.22, 48, 1, true), [])} material={lampShade} userData={{ noShadow: true }} />
        </group>
      </group>
      <Mailbox m={m} lid={lid} rise={rise} />
      {/* ── porch floor, drifts, ceiling and light, beam, roof edge with snow, posts */}
      <B p={[0.1, PF - 0.025, 1.1]} s={[6.6, 0.05, 2.2]} m={m.boards} />
      <mesh position={[0.9, PF + 0.018, 1.94]} geometry={bevelBox(4.5, 0.05, 0.3, 0.022, 3)} material={m.snow} />
      <mesh position={[3.0, PF + 0.018, 1.0]} geometry={bevelBox(0.3, 0.045, 1.9, 0.02, 3)} material={m.snow} />
      <B p={[0.1, 3.25, 1.1]} s={[6.8, 0.04, 2.4]} m={m.ceiling} ns />
      <Cyl p={[0.75, 3.222, 0.75]} r0={0.15} h={0.012} m={m.black} seg={48} />
      <mesh position={[0.75, 3.216, 0.75]} geometry={useMemo(() => new THREE.SphereGeometry(0.13, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFE7C2" toneMapped={false} /></mesh>
      <B p={[0.1, 3.12, 2.15]} s={[6.8, 0.22, 0.16]} m={m.trim} ns />
      <B p={[0.1, 3.4, 1.2]} s={[7.0, 0.1, 2.6]} m={m.trim} ns />
      <mesh position={[0.1, 3.47, 1.25]} geometry={bevelBox(7.0, 0.06, 2.5, 0.027, 4)} material={m.snow} />
      {[post(-2.6, RZ, "a"), post(3.2, RZ, "b"), post(-1.35, RZ, "c")]}
      {/* ── the railing between the newels */}
      <B p={[0.925, RAIL_Y, RZ]} s={[4.41, 0.06, 0.07]} m={m.trim} />
      <mesh position={[0.925, RAIL_Y + 0.045, RZ]} geometry={bevelBox(4.41, 0.03, 0.09, 0.01, 3)} material={m.trim} />
      <B p={[0.925, BOT_Y, RZ]} s={[4.41, 0.05, 0.07]} m={m.trim} />
      {[-0.6, 0.6, 1.8].map((x, i) => <B key={i} p={[x, PF + 0.04, RZ]} s={[0.05, 0.08, 0.05]} m={m.trim} />)}
      <mesh position={[0.925, RAIL_Y + 0.072, RZ]} geometry={bevelBox(4.41, 0.03, 0.1, 0.014, 3)} material={m.snow} />
      <B p={[3.2, RAIL_Y, 1.1]} s={[0.07, 0.06, 1.86]} m={m.trim} />
      <mesh position={[3.2, RAIL_Y + 0.045, 1.1]} geometry={bevelBox(0.09, 0.03, 1.86, 0.01, 3)} material={m.trim} />
      <B p={[3.2, BOT_Y, 1.1]} s={[0.07, 0.05, 1.86]} m={m.trim} />
      <mesh position={[3.2, RAIL_Y + 0.072, 1.1]} geometry={bevelBox(0.1, 0.03, 1.86, 0.014, 3)} material={m.snow} />
      <mesh geometry={balusters} material={m.trim} />
      {/* ── the steps and their rails */}
      {[0, 1, 2].map((i) => <group key={i}>
        <B p={[(SX0 + SX1) / 2, PF - RI * (i + 1) + RI / 2, ST0 + i * TR + TR / 2]} s={[SX1 - SX0, RI, TR]} m={m.boards} />
        <mesh position={[(SX0 + SX1) / 2, PF - RI * (i + 1) + RI + 0.002, ST0 + i * TR + TR / 2 + 0.015]} geometry={bevelBox(SX1 - SX0 + 0.02, 0.028, TR + 0.03, 0.008, 2)} material={m.boards} />
        <mesh position={[(SX0 + SX1) / 2, PF - RI * (i + 1) + RI + 0.03, ST0 + i * TR + TR / 2 - 0.01]} geometry={bevelBox(SX1 - SX0 - 0.1, 0.04, TR - 0.06, 0.018, 3)} material={m.snow} />
      </group>)}
      <StairRail x={SX0 + 0.02} m={m} RZ={RZ} RAIL_Y={RAIL_Y} ST0={ST0} TR={TR} RI={RI} />
      <StairRail x={SX1 - 0.02} m={m} RZ={RZ} RAIL_Y={RAIL_Y} ST0={ST0} TR={TR} RI={RI} />
      {/* ── the yard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 14]} geometry={planeG(50, 24)} material={m.snow} />
      <Shrub p={[0.2, 0, 2.75]} r={0.5} seed={2} snowM={m.snow} />
      <Shrub p={[1.6, 0, 2.7]} r={0.55} seed={5} snowM={m.snow} />
      <Shrub p={[2.85, 0, 2.75]} r={0.48} seed={9} snowM={m.snow} />
      <Shrub p={[-3.4, 0, 2.6]} r={0.6} seed={13} snowM={m.snow} />
      <Snow f={f} box={{ c: [0.5, 3.6, 7.2], s: [12, 7.2, 9.6] }} n={7000} size={0.06} opacity={0.8} />
      <Snow f={f} box={{ c: [0.0, 2.2, 3.5], s: [5, 4.4, 2.2] }} n={900} size={0.035} opacity={0.85} />
    </group>
  );
};
