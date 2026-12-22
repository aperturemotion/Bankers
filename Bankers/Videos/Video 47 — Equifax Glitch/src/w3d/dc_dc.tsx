// @ts-nocheck
// ★ V47 rev 3 builder DC (from d1eq_dc.tsx, rev 2 builder D1) — Timur's v2 notes: the KEEP DOOR CLOSED / Containment in use decal is
//   gone, the FIRE DOOR plate's words sit inside the plate, the CAUTION A-frame stands the right way up (legs apart at the floor, hinged at
//   the top), and the wire scene is one long move: the lifted tile now sits right in front of the crash cart, a LENDER TRUNK basket runs
//   under the aisle with the blue cable, which rises out of the floor box of the lender's branch (deq_branch, mounted over the same plenum
//   once the camera is under the floor: BR_O). The set splits into ABOVE (the room) and PLENUM (under the floor).
// ★ V47 rev 2 builder D1 — THE SERVER ROOM (origin [800, 0, 0]), dates (235–328) + cables up to the hole (328 → t.branch = 402).
//   Timur (2026-12-21): "place this calendar into the data center … move through the corridor or the data center … to the computer …
//   make the data centers a lot more detailed and texturized … Make some kind of table … the computer proportional … a notification …
//   [the wires:] more detail … so we actually understand where the wires are located … to the bars, to the floor, to the gray thing the
//   wires are located at, and to the rooftop … go along the wires … one blue wire goes up … follow it into the hole".
//   Local coords (1 unit = 1 m), raised floor top at y = 0, slab at y = −0.6, ceiling at y = 3.3:
//   · the aisle head (z +3 … −2.4): a steel workbench with the EQUIFAX desk flip calendar, a clipboard check sheet, a mug, a fibre
//     patch-cord coil, a label printer; behind it the cold-aisle containment entrance (sliding glass doors, COLD AISLE 1 header);
//   · the cold aisle (x ±0.9, z −2.4 … −13.8): two rows of 19 42U racks with real server faces (drive carriers, LEDs, hostname tags,
//     switches, patch panels), rack number labels, a polycarbonate containment roof with LED strips, perforated floor tiles; overhead the
//     ladder racks with cable bundles, the yellow fibre runner, threaded rods, a ceiling grid with troffers and a sprinkler line;
//   · the crash cart in the aisle (−0.35, −5.3) with the laptop (screen: the operations dashboard; the notification on "coding issue");
//     the lifted tile (x 0.3…0.9, z −6.6…−6.0) leant on rack B09, a tile lifter and a yellow CAUTION / OPEN FLOOR TILE A-frame;
//   · the plenum: pedestals with heads and base plates, stringers, the galvanised tile undersides (the perforated ones pass the room
//     light through their holes), the concrete slab, a wire-basket tray under row B (x ≈ 1.1) with fibre trunks and copper bundles
//     (velcro ties, cable tags) on trapeze stands; bundles rise into the racks through brush grommets; ONE BLUE cable peels off and rises
//     into the dark round grommet under rack B12 at (1.2, −9.3) — the hole the camera follows it into (dark at t.branch).
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, ease, rnd, canvasTex } from "./kit";
import { BODY } from "./fonts3d";
import { bevelBox } from "./mx";
import { pbr, grain, warm } from "./d1eq_pbr";
import { B, P } from "./deq_parts";
import {
  calPage, calBack, calCover, calBoard, checkSheet, rowSign, aisleSign, doorDecal, rackLabel, cautionSign, extinguisherSign,
  rackFront, rackLed, rackDoor, tileTop, tileUnder, bundleTex, cableTag, kbLegend, KB_W, lapScreen,
} from "./d1eq_tex";

// ── dimensions ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const AISLE = 0.9, RACK_D = 1.07, RACK_W = 0.6, RACK_H = 2.0, RACK_Z0 = -2.4, RACK_N = 19;
export const RZ1 = RACK_Z0 - RACK_N * RACK_W;                 // −13.8
export const ROOM = { x0: -4.2, x1: 4.2, z0: 3.0, z1: -16.2, ceil: 3.3, slab: -0.6 };
export const H1 = { x0: 0.3, x1: 0.9, z0: -2.4, z1: -3.0 };   // the lifted tile's opening (z0 near, z1 far) — right in front of the cart
export const H2 = { x: 1.2, z: -9.3, r: 0.115 };              // the dark grommet the blue cable climbs into
export const TRAY = { x: 1.1, y: -0.52, w: 0.3, h: 0.1, z0: 2.4, z1: -15.6 };
export const CART = { x: 0.55, z: -3.75, top: 0.92, lap: 0.05 };   // lap: the laptop's offset on the top shelf (its screen on x 0.6)
export const BENCH = { x: 1.05, z: -1.0, top: 0.9 };
export const CAL = { p: [0.6, 0.9, -0.96], ry: 0 };
// the floor box the blue cable (and the camera) rises through: its square hole in the aisle tile x 0.3…0.9, z −5.4…−6.0
export const FB = { x: 0.57, z: -5.10, s: 0.3 };   // rev 3b: a tile row nearer, 1.5 m out in front of the officer's desk
// the lender's branch (deq_branch) stands over the same plenum, its floor box on FB: branch-local (0.05, 1.39)
export const BR_O = [0.52, 0, -7.05];
// the lender trunk: a wire basket under the aisle (right of the camera's line) carrying the blue cable to FB
export const TRUNK = { x: 0.69, y: -0.5, w: 0.2, h: 0.08, z0: -2.55, z1: -9.6 };

// a plain box for normal-mapped (pbr) materials: RoundedBoxGeometry's UV layout renders normal-mapped faces black
const TB = ({ s, p = [0, 0, 0], r = [0, 0, 0], m }) => (
  <mesh position={p} rotation={r} material={m}><boxGeometry args={s} /></mesh>
);
// every map this set uses starts loading at module load, so the first rendered frame already holds them (a map still loading renders black)
warm(["concrete_block_wall", "OfficeCeiling001", "concrete_floor_worn_001", "Metal009", "white_oak_veneer", "box_profile_metal_sheet", "grey_oak_veneer_01", "painted_metal_shutter", "DiamondPlate008A"]);
const M0 = {};
const mats = () => M0.ok ? M0 : Object.assign(M0, {
  ok: true,
  wall: pbr("concrete_block_wall", [4, 1.8], { color: "#D9DEE6", rough: 1, env: 0.25 }),
  wallS: pbr("concrete_block_wall", [1.2, 0.6], { color: "#D9DEE6", rough: 1, env: 0.25 }),
  ceil: pbr("OfficeCeiling001", [7, 16], { color: "#EEF0F2", rough: 1, env: 0.3 }),
  // ★ F1: the slab is sealed concrete (a satin sheen from the sealer, the worn aggregate at ≈ 1 m a tile), with dust, scuffs, stains and
  //   saw-cut control joints over it (slabDust below)
  slab: pbr("concrete_floor_worn_001", [8.4, 19.2], { color: "#A3A7AC", rough: 0.55, env: 0.55, ns: 1.4 }),
  rack: grain("Metal009", [1, 3], "#15171B", { rough: 0.5, metal: 0.6 }),
  rackPost: grain("Metal009", [1, 4], "#22252B", { rough: 0.45, metal: 0.7 }),
  zinc: grain("Metal009", [2, 2], "#B7BEC7", { rough: 0.35, metal: 0.95 }),
  zincD: grain("Metal009", [2, 2], "#8E959E", { rough: 0.45, metal: 0.9 }),
  steelBlk: grain("Metal009", [1, 2], "#2A2E35", { rough: 0.5, metal: 0.6 }),
  steelGry: grain("box_profile_metal_sheet", [1, 1], "#8C939C", { rough: 0.5, metal: 0.6 }),
  alu: grain("Metal009", [1, 4], "#B9C0C8", { rough: 0.4, metal: 0.9 }),
  // ★ F1: the bench top is real oak (white_oak_veneer, its grain along the length, a satin lacquer) and the frame brushed steel (the
  //   Metal009 colour map: fine brush lines) — the grain-only materials on bevelled boxes rendered the frame flat black
  benchTop: pbr("white_oak_veneer", [1.1, 0.55], { rough: 0.62, color: "#E8C9A0", env: 0.55, ns: 1.2 }),
  benchEdge: pbr("white_oak_veneer", [0.08, 1.1], { rough: 0.62, color: "#D9B486", env: 0.5, rot: Math.PI / 2 }),
  benchSteel: pbr("Metal009", [0.3, 2.2], { color: "#B4BCC6", rough: 0.42, metal: 0.85, env: 0.9, ns: 0.6 }),
  benchSteelH: pbr("Metal009", [3.0, 0.2], { color: "#B4BCC6", rough: 0.42, metal: 0.85, env: 0.9, ns: 0.6, rot: Math.PI / 2 }),
  benchShelf: pbr("Metal009", [2.0, 1.0], { color: "#8E97A2", rough: 0.5, metal: 0.8, env: 0.8, ns: 0.6 }),
  crac: pbr("painted_metal_shutter", [2, 2], { color: "#E2E5E8", rough: 0.8 }),
  pipeRed: std("#B32730", 0.45, 0.2), rubber: std("#141518", 0.85, 0), yellowDuct: grain("Metal009", [1, 8], "#E6B91E", { rough: 0.55, metal: 0.05 }),
  black: new THREE.MeshBasicMaterial({ color: "#000000", side: THREE.DoubleSide }), led: new THREE.MeshBasicMaterial({ color: "#EEF4FF", toneMapped: false }),
  poly: new THREE.MeshStandardMaterial({ color: "#E8F0F8", roughness: 0.25, metalness: 0, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }),
  glass: new THREE.MeshStandardMaterial({ color: "#D5E4F2", roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.2, depthWrite: false, envMapIntensity: 1.3 }),
  label: (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }),
  basic: (t) => new THREE.MeshBasicMaterial({ map: t, toneMapped: false }),
});
// ★ F1: the plenum slab's dust layer (a transparent decal over the sealed concrete): settled grey dust drifts thicker along the
//   pedestal lines and walls, scuff tracks where the installers knelt along the tray, dark sealer stains, saw-cut joints every 3 m
const slabDustTex = () => canvasTex("d1eq_f1_slabdust", 1024, 2048, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const sx = w / 8.4, sz = h / 19.2;                      // px per metre (x across, z along the room, z0 at the top)
  for (let i = 0; i < 260; i++) {
    const x = rnd(i * 3 + 1) * w, y = rnd(i * 3 + 2) * h, r = (0.15 + rnd(i * 3 + 7) * 0.7) * sx;
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(196,192,184,${0.10 + rnd(i + 9) * 0.16})`); g.addColorStop(1, "rgba(196,192,184,0)");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.3); c.fill();
  }
  for (let i = 0; i < 40000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "205,200,192" : "60,62,66"},${0.05 + rnd(i + 1) * 0.18})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 2, 1 + rnd(i + 5) * 2); }
  // dust drifted against the side walls
  for (const e of [0, 1]) { const g = c.createLinearGradient(e ? w : 0, 0, e ? w - 0.5 * sx : 0.5 * sx, 0); g.addColorStop(0, "rgba(190,186,178,0.38)"); g.addColorStop(1, "rgba(190,186,178,0)"); c.fillStyle = g; c.fillRect(e ? w - 0.5 * sx : 0, 0, 0.5 * sx, h); }
  // scuffed tracks along the tray (x ≈ 1.1 m → room x0 −4.2)
  const tx = (1.1 + 4.2) * sx;
  for (let i = 0; i < 90; i++) { const y = rnd(i + 300) * h, L = (0.2 + rnd(i + 301) * 0.6) * sz; c.strokeStyle = `rgba(70,72,76,${0.05 + rnd(i + 302) * 0.08})`; c.lineWidth = 2 + rnd(i + 303) * 6; c.beginPath(); c.moveTo(tx + (rnd(i + 304) - 0.5) * 0.9 * sx, y); c.lineTo(tx + (rnd(i + 305) - 0.5) * 0.9 * sx, y + L); c.stroke(); }
  // dark sealer / water stains
  for (let i = 0; i < 14; i++) {
    const x = rnd(i + 500) * w, y = rnd(i + 501) * h, r = (0.3 + rnd(i + 502) * 0.6) * sx;
    c.save(); c.translate(x, y); c.scale(1, 0.5 + rnd(i + 503)); const g = c.createRadialGradient(0, 0, r * 0.4, 0, 0, r); g.addColorStop(0, "rgba(52,54,58,0.16)"); g.addColorStop(0.85, "rgba(52,54,58,0.10)"); g.addColorStop(1, "rgba(52,54,58,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 6.3); c.fill(); c.restore();
  }
  // saw-cut control joints every 3 m (dark, with a dust line in them)
  c.strokeStyle = "rgba(30,32,36,0.55)"; c.lineWidth = 3;
  for (let x = 3; x < 8.4; x += 3) { c.beginPath(); c.moveTo(x * sx, 0); c.lineTo(x * sx, h); c.stroke(); }
  for (let z = 1.2; z < 19.2; z += 3) { c.beginPath(); c.moveTo(0, z * sz); c.lineTo(w, z * sz); c.stroke(); }
});
const tileMat = (perf, w, d, under = false) => {
  const t = (under ? tileUnder(perf) : tileTop(perf)).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 0.6, d / 0.6); t.needsUpdate = true;
  if (!under) return new THREE.MeshStandardMaterial({ map: t, roughness: perf ? 0.5 : 0.42, metalness: perf ? 0.35 : 0.05, envMapIntensity: 0.9 });
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.4, metalness: 0.8, envMapIntensity: 0.6 });
  if (perf) { const e = tileUnder(true, true).clone(); e.wrapS = e.wrapT = THREE.RepeatWrapping; e.repeat.set(w / 0.6, d / 0.6); e.needsUpdate = true; m.emissiveMap = e; m.emissive = new THREE.Color("#CFE0FF"); m.emissiveIntensity = 0.5; }
  return m;
};
const inst = (geo, mat, mats4) => { const im = new THREE.InstancedMesh(geo, mat, mats4.length); mats4.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im; };
const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);

// ── THE RAISED FLOOR + PLENUM ───────────────────────────────────────────────────────────────────────────────────────────────────
const RaisedFloor = ({ tops = true, unders = true }) => {
  const m = mats();
  // ★ DC rev 3: the floor is cut into rectangles round the two special tiles: H1 (lifted, an opening) and the floor-box tile (FBT: its
  //   underside has the floor box's square hole; its top stays whole in the server room — the branch's own floor covers it later)
  const FBT = { x0: 0.3, x1: 0.9, z0: -4.8, z1: -5.4 };   // (H1 is the lifted one: −2.4 … −3.0)
  const parts = useMemo(() => {
    const R = ROOM, A = AISLE, h = H1, q = FBT;
    // [x0, x1, zNear, zFar, perf]
    return [
      [R.x0, -A, R.z0, R.z1, false], [A, R.x1, R.z0, R.z1, false],
      [-A, A, R.z0, RACK_Z0, false], [-A, A, RZ1, R.z1, false],
      [-A, A, RACK_Z0, h.z0, true], [-A, A, h.z1, q.z0, true], [-A, A, q.z1, RZ1, true],
      [-A, h.x0, h.z0, h.z1, true], [-A, q.x0, q.z0, q.z1, true], [q.x1, A, q.z0, q.z1, true],
    ].filter(([x0, x1, za, zb]) => x1 - x0 > 1e-3 && za - zb > 1e-3).map(([x0, x1, za, zb, perf]) => ({ x: (x0 + x1) / 2, z: (za + zb) / 2, w: x1 - x0, d: za - zb, perf }));
  }, []);
  const top = useMemo(() => parts.map((q) => tileMat(q.perf, q.w, q.d)), []);
  const und = useMemo(() => parts.map((q) => tileMat(q.perf, q.w, q.d, true)), []);
  // the floor-box tile: top whole; underside with the square hole (shape geometry, uv in metres → one tile)
  const fbt = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(-0.3, -0.3); s.lineTo(0.3, -0.3); s.lineTo(0.3, 0.3); s.lineTo(-0.3, 0.3); s.closePath();
    const cx = FB.x - (FBT.x0 + FBT.x1) / 2, cz = -(FB.z - (FBT.z0 + FBT.z1) / 2), r = FB.s / 2;   // shape y = −z (the plane is turned +90° about x)
    const hole = new THREE.Path(); hole.moveTo(cx - r, cz - r); hole.lineTo(cx - r, cz + r); hole.lineTo(cx + r, cz + r); hole.lineTo(cx + r, cz - r); hole.closePath(); s.holes.push(hole);
    const g = new THREE.ShapeGeometry(s, 4);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 0.6 + 0.5, uv.getY(i) / 0.6 + 0.5);
    return { g, top: tileMat(true, 0.6, 0.6), und: tileMat(true, 0.6, 0.6, true) };
  }, []);
  const grid = useMemo(() => {
    const xs = [], zs = []; for (let x = -3.9; x <= 3.91; x += 0.6) xs.push(Math.round(x * 10) / 10); for (let z = 2.4; z >= -15.61; z -= 0.6) zs.push(Math.round(z * 10) / 10);
    const pts = []; xs.forEach((x) => zs.forEach((z) => pts.push([x, z])));
    const ped = inst(new THREE.CylinderGeometry(0.016, 0.016, 0.5, 16), m.zinc, pts.map(([x, z]) => T(x, ROOM.slab + 0.29, z)));
    const thread = inst(new THREE.CylinderGeometry(0.011, 0.011, 0.07, 12), m.zincD, pts.map(([x, z]) => T(x, -0.075, z)));
    const head = inst(bevelBox(0.09, 0.012, 0.09, 0.003, 2), m.zincD, pts.map(([x, z]) => T(x, -0.036, z)));
    const nut = inst(new THREE.CylinderGeometry(0.022, 0.022, 0.018, 6), m.zinc, pts.map(([x, z]) => T(x, -0.11, z)));
    const base = inst(bevelBox(0.1, 0.008, 0.1, 0.002, 2), m.zincD, pts.map(([x, z]) => T(x, ROOM.slab + 0.004, z)));
    const sx = [], sz = [];
    xs.forEach((x) => zs.forEach((z, k) => { if (k < zs.length - 1) sz.push(T(x, -0.05, z - 0.3)); }));
    zs.forEach((z) => xs.forEach((x, k) => { if (k < xs.length - 1) sx.push(T(x + 0.3, -0.05, z)); }));
    const strZ = inst(new THREE.BoxGeometry(0.022, 0.028, 0.6), m.zincD, sz);
    const strX = inst(new THREE.BoxGeometry(0.6, 0.028, 0.022), m.zincD, sx);
    return [ped, thread, head, nut, base, strZ, strX];
  }, []);
  const dust = useMemo(() => new THREE.MeshStandardMaterial({ map: slabDustTex(), transparent: true, depthWrite: false, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2 }), []);
  const fbtC = [(FBT.x0 + FBT.x1) / 2, (FBT.z0 + FBT.z1) / 2];
  return (
    <group>
      {parts.map((q, i) => (
        <group key={i}>
          {tops && <mesh position={[q.x, 0, q.z]} rotation={[-Math.PI / 2, 0, 0]} material={top[i]}><planeGeometry args={[q.w, q.d]} /></mesh>}
          {unders && <mesh position={[q.x, -0.03, q.z]} rotation={[Math.PI / 2, 0, 0]} material={und[i]} userData={{ noShadow: true }}><planeGeometry args={[q.w, q.d]} /></mesh>}
        </group>
      ))}
      {tops && <mesh position={[fbtC[0], 0, fbtC[1]]} rotation={[-Math.PI / 2, 0, 0]} material={fbt.top}><planeGeometry args={[0.6, 0.6]} /></mesh>}
      {unders && <mesh geometry={fbt.g} position={[fbtC[0], -0.03, fbtC[1]]} rotation={[Math.PI / 2, 0, 0]} material={fbt.und} userData={{ noShadow: true }} />}
      {unders && (
        <group>
          {/* the lifted tile's opening: its four tile edges (30 mm, galvanised) */}
          <B s={[0.6, 0.03, 0.006]} p={[(H1.x0 + H1.x1) / 2, -0.015, H1.z0 - 0.003]} m={m.zincD} />
          <B s={[0.6, 0.03, 0.006]} p={[(H1.x0 + H1.x1) / 2, -0.015, H1.z1 + 0.003]} m={m.zincD} />
          <B s={[0.006, 0.03, 0.6]} p={[H1.x0 + 0.003, -0.015, (H1.z0 + H1.z1) / 2]} m={m.zincD} />
          <B s={[0.006, 0.03, 0.6]} p={[H1.x1 - 0.003, -0.015, (H1.z0 + H1.z1) / 2]} m={m.zincD} />
          {grid.map((o, i) => <primitive key={i} object={o} />)}
          {/* the slab and its dust */}
          <P w={ROOM.x1 - ROOM.x0} h={ROOM.z0 - ROOM.z1} p={[0, ROOM.slab, (ROOM.z0 + ROOM.z1) / 2]} r={[-Math.PI / 2, 0, 0]} m={m.slab} />
          <P w={ROOM.x1 - ROOM.x0} h={ROOM.z0 - ROOM.z1} p={[0, ROOM.slab + 0.002, (ROOM.z0 + ROOM.z1) / 2]} r={[-Math.PI / 2, 0, 0]} m={dust} />
          {/* the plenum's perimeter walls (the room's walls above the floor are the Shell's) */}
          <P w={ROOM.z0 - ROOM.z1} h={-ROOM.slab} p={[ROOM.x0, ROOM.slab / 2, (ROOM.z0 + ROOM.z1) / 2]} r={[0, Math.PI / 2, 0]} m={m.wallS} ns />
          <P w={ROOM.z0 - ROOM.z1} h={-ROOM.slab} p={[ROOM.x1, ROOM.slab / 2, (ROOM.z0 + ROOM.z1) / 2]} r={[0, -Math.PI / 2, 0]} m={m.wallS} ns />
          <P w={ROOM.x1 - ROOM.x0} h={-ROOM.slab} p={[0, ROOM.slab / 2, ROOM.z1]} m={m.wallS} ns />
          <P w={ROOM.x1 - ROOM.x0} h={-ROOM.slab} p={[0, ROOM.slab / 2, ROOM.z0]} r={[0, Math.PI, 0]} m={m.wallS} ns />
          {[[1.2, -4.5], [-1.2, -6.3], [1.2, -9.3], [1.2, -11.7], [-1.2, -11.1], [1.2, -14.1]].map(([x, z], i) => <Grommet key={i} x={x} z={z} r={0.1} />)}
        </group>
      )}
    </group>
  );
};
// a brush grommet seen from below; `real` = a true opening with a black collar (the camera enters it), else a dark disc (the hole look)
const Grommet = ({ x, z, r, real = false }) => {
  const m = mats();
  const bristle = useMemo(() => {
    const g = new THREE.RingGeometry(r * 0.25, r, 96, 1);
    const t = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const k = c.getContext("2d"); k.clearRect(0, 0, 256, 256);
      for (let i = 0; i < 900; i++) { const a = (i / 900) * Math.PI * 2 + rnd(i) * 0.01; k.strokeStyle = `rgba(${18 + 20 * rnd(i * 3)},${18 + 20 * rnd(i * 3)},${22 + 20 * rnd(i * 3)},0.95)`; k.lineWidth = 1.2; k.beginPath(); k.moveTo(128 + 128 * Math.cos(a), 128 + 128 * Math.sin(a)); k.lineTo(128 + (34 + 20 * rnd(i * 5)) * Math.cos(a), 128 + (34 + 20 * rnd(i * 5)) * Math.sin(a)); k.stroke(); }
      const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace; return tt; })();
    return { g, mat: new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.4, roughness: 0.9, side: THREE.DoubleSide }) };
  }, [r]);
  return (
    <group position={[x, 0, z]}>
      {/* the grommet's moulded frame under the tile */}
      <mesh position={[0, -0.034, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.rubber}><ringGeometry args={[r, r + 0.025, 96]} /></mesh>
      <mesh position={[0, -0.032, 0]} rotation={[Math.PI / 2, 0, 0]} geometry={bristle.g} material={bristle.mat} userData={{ noShadow: true }} />
      {real ? (
        <group>
          {/* the collar (open-ended black tube) up into the rack's base, capped dark */}
          <mesh position={[0, 0.11, 0]} material={m.black}><cylinderGeometry args={[r - 0.002, r - 0.002, 0.28, 96, 1, true]} /></mesh>
          <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.black}><circleGeometry args={[r, 96]} /></mesh>
        </group>
      ) : (
        <mesh position={[0, -0.0305, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.black}><circleGeometry args={[r * 0.98, 64]} /></mesh>
      )}
    </group>
  );
};

// ── THE TRAY AND ITS CABLES ─────────────────────────────────────────────────────────────────────────────────────────────────────
const pulseMat = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { ph: { value: 0 }, col: { value: new THREE.Color("#BFE6FF") }, k: { value: 1 }, seed: { value: 0 }, rep: { value: 6 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
  fragmentShader: "uniform float ph; uniform vec3 col; uniform float k; uniform float seed; uniform float rep; varying vec2 vUv; void main(){ float x=fract(vUv.x*rep-ph+seed); float d=(x-0.5)*9.0; float s=exp(-d*d); gl_FragColor=vec4(col*s*k*1.6, s*k*0.85); }",
});
const trayCurve = (dx, dy, r) => {
  const pts = []; for (let k = 0; k <= 18; k++) { const z = TRAY.z0 + (TRAY.z1 - TRAY.z0) * (k / 18); pts.push(new THREE.Vector3(TRAY.x + dx + 0.006 * Math.sin(k * 1.7 + dx * 90), TRAY.y + 0.003 + r + dy, z)); }
  return new THREE.CatmullRomCurve3(pts);
};
// ★ DC rev 3: the blue cable rides the LENDER TRUNK basket under the aisle, then peels up out of it into the floor box FB (the plenum
//   part ends inside the box, at the tile's underside; the branch carries it on up and along its floor to the desk)
export const BLUE_X = FB.x + 0.03, BLUE_Z = FB.z - 0.12;
export const blueCurve = () => new THREE.CatmullRomCurve3([
  new THREE.Vector3(TRUNK.x + 0.05, TRUNK.y + 0.035, TRUNK.z0 + 0.05), new THREE.Vector3(TRUNK.x + 0.05, TRUNK.y + 0.04, -3.6), new THREE.Vector3(TRUNK.x + 0.045, TRUNK.y + 0.045, -4.15),
  new THREE.Vector3(TRUNK.x + 0.03, TRUNK.y + 0.06, BLUE_Z + 0.55), new THREE.Vector3((TRUNK.x + BLUE_X) / 2, -0.34, BLUE_Z + 0.2), new THREE.Vector3(BLUE_X, -0.17, BLUE_Z + 0.03),
  new THREE.Vector3(BLUE_X, -0.06, BLUE_Z), new THREE.Vector3(BLUE_X, 0.0, BLUE_Z),
], false, "catmullrom", 0.35);
const CableTray = ({ f, red }) => {
  const m = mats();
  const wires = useMemo(() => {
    const L = TRAY.z0 - TRAY.z1, zc = (TRAY.z0 + TRAY.z1) / 2, x0 = TRAY.x - TRAY.w / 2, x1 = TRAY.x + TRAY.w / 2, out = [];
    const cross = []; for (let z = TRAY.z0; z > TRAY.z1; z -= 0.1) { cross.push(T(TRAY.x, TRAY.y, z)); }
    const crossB = inst(new THREE.BoxGeometry(TRAY.w, 0.0045, 0.0045), m.zinc, cross);
    const sideL = inst(new THREE.BoxGeometry(0.0045, TRAY.h, 0.0045), m.zinc, cross.map((q) => q.clone().multiply(T(-TRAY.w / 2, TRAY.h / 2, 0))));
    const sideR = inst(new THREE.BoxGeometry(0.0045, TRAY.h, 0.0045), m.zinc, cross.map((q) => q.clone().multiply(T(TRAY.w / 2, TRAY.h / 2, 0))));
    for (const x of [x0, x0 + 0.05, x0 + 0.1, x0 + 0.15, x0 + 0.2, x0 + 0.25, x1]) out.push([x, TRAY.y, zc, 0.0045, 0.0045, L]);
    for (const x of [x0, x1]) for (const y of [0.05, TRAY.h]) out.push([x, TRAY.y + y, zc, 0.0045, 0.0045, L]);
    // trapeze stands every 1.2 m: two threaded rods from the slab, a strut channel under the basket
    const rods = [], struts = [];
    for (let z = 1.8; z > TRAY.z1; z -= 1.2) { rods.push(T(x0 - 0.03, (ROOM.slab + TRAY.y) / 2, z + 0.3), T(x1 + 0.03, (ROOM.slab + TRAY.y) / 2, z + 0.3)); struts.push(T(TRAY.x, TRAY.y - 0.02, z + 0.3)); }
    return { out, crossB, sideL, sideR, rods: inst(new THREE.CylinderGeometry(0.005, 0.005, TRAY.y - ROOM.slab, 8), m.zinc, rods), struts: inst(bevelBox(0.42, 0.04, 0.04, 0.004, 1), m.zincD, struts) };
  }, []);
  const cables = useMemo(() => {
    // [dx, dy, radius, kind]: fibre trunks (yellow, aqua: pulses run in them), copper bundles (grey, white, green)
    const spec = [[-0.11, 0, 0.012, "#E7C22B", true], [-0.08, 0, 0.012, "#2FB7C9", true], [-0.05, 0.0, 0.026, "#8B929C", false], [0.0, 0.004, 0.03, "#D9DCDF", false],
      [0.05, 0, 0.022, "#4C9A5E", false], [-0.1, 0.024, 0.01, "#E7C22B", true], [-0.025, 0.05, 0.024, "#9AA1AB", false], [0.035, 0.055, 0.012, "#E7C22B", true], [0.11, 0.0, 0.012, "#2FB7C9", true]];
    return spec.map(([dx, dy, r, col, fib], i) => {
      const c = trayCurve(dx, dy, r);
      const mat = fib ? std(col, 0.42, 0.0) : (() => { const t = bundleTex(col).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 1); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); })();
      const o = { geo: new THREE.TubeGeometry(c, 160, r, 16, false), mat, fib, curve: c, r };
      if (fib) { o.sleeve = new THREE.TubeGeometry(c, 160, r * 1.3, 12, false); o.pm = pulseMat(); o.pm.uniforms.seed.value = rnd(i * 3.7); o.pm.uniforms.rep.value = 7; }
      return o;
    });
  }, []);
  const ties = useMemo(() => {
    // black velcro ties around the copper bundles every 0.5 m
    const out = []; cables.forEach((c, i) => { if (c.fib) return; for (let t = 0.02; t < 1; t += 0.5 / 18) { const p = c.curve.getPointAt(t); const q = T(p.x, p.y, p.z); out.push({ m: q, r: c.r }); } });
    return out;
  }, []);
  const tieMesh = useMemo(() => {
    const ms = ties.map(({ m: q, r }) => q.clone().multiply(new THREE.Matrix4().makeScale(r / 0.025, r / 0.025, 1)));
    return inst(new THREE.CylinderGeometry(0.0265, 0.0265, 0.016, 32, 1, true).rotateX(Math.PI / 2), std("#121316", 0.95, 0), ms);
  }, []);
  const tags = useMemo(() => [["A07-01", 0.0, -7.2], ["B12-24", -0.05, -8.0], ["A10-07", 0.05, -8.9], ["B14-02", 0.0, -10.2]].map(([id, dx, z]) => ({ id, dx, z, mat: new THREE.MeshStandardMaterial({ map: cableTag(id), roughness: 0.7, side: THREE.DoubleSide }) })), []);
  const ph = (f * 0.035) % 1;
  return (
    <group>
      {wires.out.map((w, i) => <mesh key={i} position={[w[0], w[1], w[2]]} material={m.zinc}><boxGeometry args={[w[3], w[4], w[5]]} /></mesh>)}
      <primitive object={wires.crossB} /><primitive object={wires.sideL} /><primitive object={wires.sideR} /><primitive object={wires.rods} /><primitive object={wires.struts} />
      {cables.map((c, i) => {
        if (c.pm) { c.pm.uniforms.ph.value = ph; c.pm.uniforms.col.value.set(red && i % 3 === 1 ? "#FF4A5A" : "#CFEAFF"); c.pm.uniforms.k.value = 0.8; }
        return (
          <group key={i}>
            <mesh geometry={c.geo} material={c.mat} />
            {c.sleeve && <mesh geometry={c.sleeve} material={c.pm} userData={{ noShadow: true }} renderOrder={3} />}
          </group>
        );
      })}
      <primitive object={tieMesh} />
      {tags.map((t) => <mesh key={t.id} position={[TRAY.x + t.dx, TRAY.y + 0.075, t.z]} rotation={[0, Math.PI / 2, 0]} material={t.mat}><planeGeometry args={[0.05, 0.019]} /></mesh>)}
      {/* bundles rising out of the tray into the other racks' grommets */}
      {[[1.2, -4.5], [1.2, -11.7], [1.2, -14.1]].map(([x, z], i) => <Riser key={i} x={x} z={z} col={i === 1 ? "#D9DCDF" : "#8B929C"} />)}
    </group>
  );
};
const Riser = ({ x, z, col }) => {
  const g = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(TRAY.x - 0.02, TRAY.y + 0.03, z + 0.7), new THREE.Vector3(TRAY.x, TRAY.y + 0.05, z + 0.25), new THREE.Vector3(x, -0.2, z + 0.02), new THREE.Vector3(x, 0.05, z)]);
    const t = bundleTex(col).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1); t.needsUpdate = true;
    return { geo: new THREE.TubeGeometry(c, 64, 0.022, 16, false), mat: new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }) };
  }, []);
  return <mesh geometry={g.geo} material={g.mat} />;
};

// ── ★ DC rev 3: THE LENDER TRUNK — a wire basket under the aisle (right of the camera's line) on trapeze stands: fibre trunks with
//   running light pulses, copper bundles in black velcro ties, the BLUE cable on top; real-text tags on the cables and a yellow flag
//   on the basket. It ends at the floor box FB, where the blue cable peels up out of it into the lender's branch.
const dcTag = (id, w = 384, bg = "#F7F7F4", fg = "#111") => canvasTex(`dc_tag_${id}_${bg}`, w, 96, (c, W, H) => {
  c.fillStyle = bg; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 3; c.strokeRect(2, 2, W - 4, H - 4);
  c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle"; fitText(c, id, W / 2, H / 2 + 2, W - 36, 44, 700);
});
const trunkFlag = () => canvasTex("dc_trunk_flag", 768, 256, (c, w, h) => {
  c.fillStyle = "#F0C419"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#151515"; for (let x = -h; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 26, 0); c.lineTo(x + 26 + 40, 40); c.lineTo(x + 40, 40); c.closePath(); c.fill(); }
  c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#151515";
  fitText(c, "LENDER TRUNK T4", w / 2, 112, w - 80, 78, 800);
  fitText(c, "EQUIFAX SCORE FEED  >  BRANCH NETWORK", w / 2, 196, w - 80, 40, 600);
});
const LenderTrunk = ({ f, red }) => {
  const m = mats();
  const TR = TRUNK;
  const frame = useMemo(() => {
    const L = TR.z0 - TR.z1, zc = (TR.z0 + TR.z1) / 2, x0 = TR.x - TR.w / 2, x1 = TR.x + TR.w / 2, out = [];
    const cross = []; for (let z = TR.z0; z > TR.z1; z -= 0.1) cross.push(T(TR.x, TR.y, z));
    const crossB = inst(new THREE.BoxGeometry(TR.w, 0.0045, 0.0045), m.zinc, cross);
    const sideL = inst(new THREE.BoxGeometry(0.0045, TR.h, 0.0045), m.zinc, cross.map((q) => q.clone().multiply(T(-TR.w / 2, TR.h / 2, 0))));
    const sideR = inst(new THREE.BoxGeometry(0.0045, TR.h, 0.0045), m.zinc, cross.map((q) => q.clone().multiply(T(TR.w / 2, TR.h / 2, 0))));
    for (const x of [x0, x0 + 0.05, x0 + 0.1, x0 + 0.15, x1]) out.push([x, TR.y, zc, 0.0045, 0.0045, L]);
    for (const x of [x0, x1]) for (const y of [0.04, TR.h]) out.push([x, TR.y + y, zc, 0.0045, 0.0045, L]);
    const rods = [], struts = [];
    for (let z = TR.z0 - 0.35; z > TR.z1; z -= 1.2) { rods.push(T(x0 - 0.025, (ROOM.slab + TR.y) / 2, z), T(x1 + 0.025, (ROOM.slab + TR.y) / 2, z)); struts.push(T(TR.x, TR.y - 0.02, z)); }
    return { out, crossB, sideL, sideR, rods: inst(new THREE.CylinderGeometry(0.005, 0.005, TR.y - ROOM.slab, 8), m.zinc, rods), struts: inst(bevelBox(0.3, 0.04, 0.04, 0.004, 1), m.zincD, struts) };
  }, []);
  const cables = useMemo(() => {
    const curve = (dx, dy, r) => { const pts = []; for (let k = 0; k <= 14; k++) { const z = TR.z0 + (TR.z1 - TR.z0) * (k / 14); pts.push(new THREE.Vector3(TR.x + dx + 0.005 * Math.sin(k * 1.9 + dx * 70), TR.y + 0.003 + r + dy, z)); } return new THREE.CatmullRomCurve3(pts); };
    const spec = [[-0.075, 0, 0.011, "#2FB7C9", true], [-0.05, 0, 0.011, "#E7C22B", true], [-0.02, 0, 0.022, "#8B929C", false], [0.022, 0.0, 0.02, "#D9DCDF", false],
      [-0.065, 0.022, 0.01, "#2FB7C9", true], [0.0, 0.035, 0.016, "#4C9A5E", false], [0.075, 0, 0.011, "#E7C22B", true]];
    return spec.map(([dx, dy, r, col, fib], i) => {
      const c = curve(dx, dy, r);
      const mat = fib ? std(col, 0.42, 0.0) : (() => { const t = bundleTex(col).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 1); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); })();
      const o = { geo: new THREE.TubeGeometry(c, 140, r, 16, false), mat, fib, curve: c, r };
      if (fib) { o.sleeve = new THREE.TubeGeometry(c, 140, r * 1.3, 12, false); o.pm = pulseMat(); o.pm.uniforms.seed.value = rnd(i * 5.3 + 1); o.pm.uniforms.rep.value = 6; }
      return o;
    });
  }, []);
  const ties = useMemo(() => {
    const ms = []; cables.forEach((c) => { if (c.fib) return; for (let t = 0.03; t < 1; t += 0.4 / 7) { const p = c.curve.getPointAt(t); ms.push(T(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeScale(c.r / 0.025, c.r / 0.025, 1))); } });
    // a velcro wrap round the whole bundle every 0.8 m (holds the blue cable down on top)
    for (let z = TR.z0 - 0.4; z > BLUE_Z + 0.7; z -= 0.8) ms.push(T(TR.x - 0.005, TR.y + 0.035, z).multiply(new THREE.Matrix4().makeScale(2.6, 1.45, 1)));
    return inst(new THREE.CylinderGeometry(0.0265, 0.0265, 0.018, 32, 1, true).rotateX(Math.PI / 2), std("#121316", 0.95, 0), ms);
  }, []);
  const blue = useMemo(() => { const c = blueCurve(); return { geo: new THREE.TubeGeometry(c, 260, 0.0075, 16, false), sleeve: new THREE.TubeGeometry(c, 260, 0.0095, 12, false), pm: pulseMat(), mat: std("#1C6FE6", 0.38, 0.0) }; }, []);
  const tags = useMemo(() => [
    ["LND-EXT-07  LENDER GW", TR.x + 0.05, TR.y + 0.075, -3.35, 0.11], ["EFX-SCORE-API 02", TR.x - 0.06, TR.y + 0.06, -4.15, 0.09], ["T4-FIB-12  ROW A", TR.x + 0.075, TR.y + 0.05, -6.6, 0.09],
    ["LND-EXT-07  LENDER GW", BLUE_X - 0.075, -0.27, BLUE_Z + 0.12, 0.11],
  ].map(([id, x, y, z, w]) => ({ id, x, y, z, w, mat: new THREE.MeshStandardMaterial({ map: dcTag(id), roughness: 0.7, side: THREE.DoubleSide }) })), []);
  const flag = useMemo(() => new THREE.MeshStandardMaterial({ map: trunkFlag(), roughness: 0.6, side: THREE.DoubleSide }), []);
  const ph = (f * 0.03) % 1;
  return (
    <group>
      {frame.out.map((w, i) => <mesh key={i} position={[w[0], w[1], w[2]]} material={m.zinc}><boxGeometry args={[w[3], w[4], w[5]]} /></mesh>)}
      <primitive object={frame.crossB} /><primitive object={frame.sideL} /><primitive object={frame.sideR} /><primitive object={frame.rods} /><primitive object={frame.struts} />
      {cables.map((c, i) => {
        if (c.pm) { c.pm.uniforms.ph.value = ph; c.pm.uniforms.col.value.set(red && i % 2 === 0 ? "#FF4A5A" : "#CFEAFF"); c.pm.uniforms.k.value = 0.85; }
        return (
          <group key={i}>
            <mesh geometry={c.geo} material={c.mat} />
            {c.sleeve && <mesh geometry={c.sleeve} material={c.pm} userData={{ noShadow: true }} renderOrder={3} />}
          </group>
        );
      })}
      <primitive object={ties} />
      {/* the blue cable (Bankers blue jacket) with its own pulse (red from "wrong") */}
      <mesh geometry={blue.geo} material={blue.mat} />
      {(() => { blue.pm.uniforms.ph.value = (f * 0.022) % 1; blue.pm.uniforms.rep.value = 16; blue.pm.uniforms.col.value.set(red ? "#FF5A66" : "#BFE0FF"); blue.pm.uniforms.k.value = 1; return <mesh geometry={blue.sleeve} material={blue.pm} userData={{ noShadow: true }} renderOrder={3} />; })()}
      {tags.map((t, i) => <mesh key={i} position={[t.x, t.y, t.z]} rotation={[-0.5, i === 3 ? 0.4 : 0.15, 0]} material={t.mat}><planeGeometry args={[t.w, t.w * 0.25]} /></mesh>)}
      {/* the yellow flag hung off the basket's side rail, facing the camera's way in */}
      <group position={[TR.x - TR.w / 2 - 0.004, TR.y + TR.h + 0.002, -4.3]} rotation={[0, 0.5, 0]}>
        <mesh position={[0, -0.02, 0]} material={m.zincD}><boxGeometry args={[0.004, 0.04, 0.004]} /></mesh>
        <mesh position={[0, 0.05, 0.002]} rotation={[-0.25, 0, 0]} material={flag}><planeGeometry args={[0.24, 0.08]} /></mesh>
      </group>
    </group>
  );
};
// the floor box seen from the plenum: a galvanised can under the tile around FB's square hole (open at the bottom: the blue cable and
// the camera go up through it), a cable gland plate on one side; `closed` (while the server room above is still mounted): a steel plate
// shuts the hole so nothing of the room above shows through
const FloorBoxCan = ({ closed }) => {
  const m = mats(); const h = FB.s / 2, d = 0.1, y = -0.03 - d / 2;
  const can = useMemo(() => grain("Metal009", [1, 1], "#4A5058", { rough: 0.6, metal: 0.7 }), []);
  return (
    <group position={[FB.x, 0, FB.z]}>
      <B s={[FB.s + 0.012, d, 0.006]} p={[0, y, h + 0.003]} m={can} /><B s={[FB.s + 0.012, d, 0.006]} p={[0, y, -h - 0.003]} m={can} />
      <B s={[0.006, d, FB.s]} p={[-h - 0.003, y, 0]} m={can} /><B s={[0.006, d, FB.s]} p={[h + 0.003, y, 0]} m={can} />
      {/* the bottom lip (a 20-mm flange round the opening) */}
      {[-1, 1].map((s) => <B key={s} s={[FB.s + 0.012, 0.004, 0.02]} p={[0, -0.03 - d, s * (h - 0.01)]} m={can} />)}
      {[-1, 1].map((s) => <B key={"x" + s} s={[0.02, 0.004, FB.s - 0.04]} p={[s * (h - 0.01), -0.03 - d, 0]} m={can} />)}
      {closed && <B s={[FB.s, 0.004, FB.s]} p={[0, -0.033, 0]} m={can} />}
    </group>
  );
};

// ── THE RACKS ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Racks = () => {
  const m = mats();
  const faces = useMemo(() => [0, 1, 2, 3].map((v) => new THREE.MeshStandardMaterial({ map: rackFront(v), roughness: 0.5, metalness: 0.35, emissive: "#FFFFFF", emissiveMap: rackLed(v), emissiveIntensity: 1.5, envMapIntensity: 0.7 })), []);
  const door = useMemo(() => new THREE.MeshStandardMaterial({ map: rackDoor(), roughness: 0.5, metalness: 0.5 }), []);
  const rows = [];
  for (const side of [-1, 1]) for (let i = 0; i < RACK_N; i++) rows.push({ side, i, z: RACK_Z0 - RACK_W / 2 - i * RACK_W, v: (i * 7 + (side > 0 ? 2 : 0)) % 4, id: `${side < 0 ? "A" : "B"}${String(i + 1).padStart(2, "0")}` });
  const labels = useMemo(() => rows.map((r) => m.label(rackLabel(r.id))), []);
  return (
    <group>
      {rows.map((r, k) => {
        const xf = r.side * AISLE, xc = r.side * (AISLE + RACK_D / 2), ry = r.side > 0 ? -Math.PI / 2 : Math.PI / 2;
        return (
          <group key={k}>
            <B s={[RACK_D, RACK_H, RACK_W - 0.004]} p={[xc, RACK_H / 2, r.z]} m={m.rack} bev={0.006} />
            {/* the equipment face, recessed 25 mm behind the front frame */}
            <mesh position={[xf - r.side * 0.006, RACK_H / 2, r.z]} rotation={[0, ry, 0]} material={faces[r.v]}><planeGeometry args={[RACK_W - 0.05, RACK_H - 0.09]} /></mesh>
            {/* the front frame: two posts, a top rail with the rack label, a bottom kick plate */}
            {[-1, 1].map((s) => <B key={s} s={[0.03, RACK_H, 0.025]} p={[xf - r.side * 0.015, RACK_H / 2, r.z + s * (RACK_W / 2 - 0.0125)]} m={m.rackPost} bev={0.003} />)}
            <B s={[0.03, 0.045, RACK_W - 0.05]} p={[xf - r.side * 0.015, RACK_H - 0.0225, r.z]} m={m.rackPost} bev={0.003} />
            <B s={[0.03, 0.045, RACK_W - 0.05]} p={[xf - r.side * 0.015, 0.0225, r.z]} m={m.rackPost} bev={0.003} />
            <mesh position={[xf - r.side * 0.031, RACK_H - 0.0225, r.z]} rotation={[0, ry, 0]} material={labels[k]}><planeGeometry args={[0.08, 0.03]} /></mesh>
          </group>
        );
      })}
      {/* the row-end side panels (perforated doors) at the aisle head and the far end */}
      {[-1, 1].map((s) => [RACK_Z0 + 0.003, RZ1 - 0.003].map((z, j) => (
        <mesh key={s + "_" + j} position={[s * (AISLE + RACK_D / 2), RACK_H / 2, z]} rotation={[0, j ? Math.PI : 0, 0]} material={door}><planeGeometry args={[RACK_D - 0.02, RACK_H - 0.02]} /></mesh>
      )))}
    </group>
  );
};
// ── CONTAINMENT: the entrance frame with its sliding doors (open), the COLD AISLE header, the roof panels with LED strips ───────────
const Containment = () => {
  const m = mats();
  const sign = useMemo(() => m.label(aisleSign()), []);
  const L = RACK_Z0 - RZ1, zc = (RACK_Z0 + RZ1) / 2;
  return (
    <group>
      {/* the entrance: posts against the rack row ends, the header with the sign, the track */}
      {[-1, 1].map((s) => <B key={s} s={[0.05, 2.25, 0.06]} p={[s * (AISLE - 0.025), 1.125, RACK_Z0 + 0.04]} m={m.alu} bev={0.004} />)}
      <B s={[1.8, 0.26, 0.08]} p={[0, 2.13, RACK_Z0 + 0.04]} m={m.alu} bev={0.006} />
      <mesh position={[0, 2.13, RACK_Z0 + 0.082]} material={sign}><planeGeometry args={[0.86, 0.215]} /></mesh>
      {/* two sliding leaves, slid open in front of the row-end panels */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 1.38, 0, RACK_Z0 + 0.1]}>
          <B s={[0.9, 0.04, 0.03]} p={[0, 1.99, 0]} m={m.alu} /><B s={[0.9, 0.04, 0.03]} p={[0, 0.03, 0]} m={m.alu} />
          <B s={[0.04, 2.0, 0.03]} p={[-0.43, 1.01, 0]} m={m.alu} /><B s={[0.04, 2.0, 0.03]} p={[0.43, 1.01, 0]} m={m.alu} />
          <mesh position={[0, 1.01, 0]} material={m.glass} userData={{ noShadow: true }}><planeGeometry args={[0.82, 1.92]} /></mesh>
              <B s={[0.03, 0.3, 0.03]} p={[-s * 0.36, 1.05, 0.03]} m={m.steelBlk} />
        </group>
      ))}
      {/* the roof: aluminium frames every 1.2 m over the aisle, polycarbonate panels, LED strips under the frames */}
      {Array.from({ length: Math.floor(L / 1.2) + 1 }, (_, i) => <B key={i} s={[1.8, 0.04, 0.05]} p={[0, RACK_H + 0.03, RACK_Z0 - i * 1.2 - 0.02]} m={m.alu} />)}
      {[-1, 1].map((s) => <B key={s} s={[0.05, 0.05, L]} p={[s * (AISLE - 0.02), RACK_H + 0.03, zc]} m={m.alu} />)}
      <mesh position={[0, RACK_H + 0.035, zc]} rotation={[Math.PI / 2, 0, 0]} material={m.poly} userData={{ noShadow: true }}><planeGeometry args={[1.76, L]} /></mesh>
      {[-0.55, 0.55].map((x) => <mesh key={x} position={[x, RACK_H + 0.004, zc]} rotation={[Math.PI / 2, 0, 0]} material={m.led} userData={{ noShadow: true }}><planeGeometry args={[0.035, L - 0.4]} /></mesh>)}
      {[-0.55, 0.55].map((x) => <B key={"h" + x} s={[0.05, 0.02, L - 0.3]} p={[x, RACK_H + 0.016, zc]} m={m.alu} />)}
    </group>
  );
};
// ── ★ F1: THE FAR END of cold aisle 1 (what the laptop shot looks down the aisle at; it was a dark block void above the racks) ──────
//   the containment's far end closed by a pair of sliding glass doors under a header with the aisle sign; over the containment roof
//   the end wall in light painted block, washed by its own light; a cross cable ladder along it (the room's ladder racks turn into
//   it) with dressed bundles on drop rods, a VESDA sampling pipe, a steel exit door with its lit EXIT sign, a row of ceiling troffers.
const exitTex = () => canvasTex("d1eq_f1_exit", 512, 192, (c, w, h) => {
  c.fillStyle = "#F4F6F2"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#1F8E4A"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 118px ${BODY}`; c.fillText("EXIT", w / 2 + 18, h / 2 + 6);
  c.beginPath(); c.moveTo(70, h / 2); c.lineTo(118, h / 2 - 40); c.lineTo(118, h / 2 - 16); c.lineTo(150, h / 2 - 16); c.lineTo(150, h / 2 + 16); c.lineTo(118, h / 2 + 16); c.lineTo(118, h / 2 + 40); c.closePath(); c.fill();
});
const endSignTex = () => canvasTex("d1eq_f1_endsign", 1024, 256, (c, w, h) => {
  c.fillStyle = "#1E2B3D"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = "8px";
  c.font = `800 96px ${BODY}`; c.fillText("COLD AISLE 1", w / 2, 128);
  if ("letterSpacing" in c) c.letterSpacing = "2px"; c.font = `600 46px ${BODY}`; c.fillStyle = "#AFC3DC"; c.fillText("Rows A / B   Racks 01 to 19", w / 2, 206);
});
// ★ DC rev 3: the door at 512 × 1024, and the FIRE DOOR / KEEP CLOSED plate sized round its words (each line measured and fitted inside
//   the plate with a margin) — the v2 plate was narrower than its 22-px heading, so the words ran past its edges
const fitText = (c, t, cx, cy, maxW, px, weight) => {
  let p = px; c.font = `${weight} ${p}px ${BODY}`; while (c.measureText(t).width > maxW && p > 6) { p -= 1; c.font = `${weight} ${p}px ${BODY}`; }
  c.fillText(t, cx, cy);
};
const doorTex = () => canvasTex("dc_door_b", 512, 1024, (c, w, h) => {
  c.fillStyle = "#7B8592"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "40,46,54" : "200,206,214"},${rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 6); }
  c.fillStyle = "#C9D3DE"; c.fillRect(140, 120, 232, 300); c.strokeStyle = "#3B424C"; c.lineWidth = 12; c.strokeRect(140, 120, 232, 300);
  c.fillStyle = "#2F353D"; c.fillRect(40, 580, 432, 28);
  // the sign plate: white, a red border, two lines of text, each kept 14 px inside the plate
  // (rev 3b: on the door's right half, clear of the far glass leaves' meeting stiles and handles that stand in front of the door's middle)
  const px = 292, py = 730, pw = 204, ph = 104;
  c.fillStyle = "#F2F3F0"; c.fillRect(px, py, pw, ph); c.strokeStyle = "#B3202C"; c.lineWidth = 5; c.strokeRect(px + 5, py + 5, pw - 10, ph - 10);
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillStyle = "#B3202C"; fitText(c, "FIRE DOOR", px + pw / 2, py + 38, pw - 2 * 20, 38, 800);
  c.fillStyle = "#333"; fitText(c, "KEEP CLOSED", px + pw / 2, py + 74, pw - 2 * 20, 26, 700);
});
const FarEnd = () => {
  const m = mats();
  const M = useMemo(() => ({
    wall: pbr("concrete_block_wall", [4.2, 2.0], { color: "#F1F3F6", rough: 1, env: 0.3 }),
    exit: new THREE.MeshBasicMaterial({ map: exitTex(), toneMapped: false }),
    sign: m.label(endSignTex()),
    door: new THREE.MeshStandardMaterial({ map: doorTex(), roughness: 0.45, metalness: 0.5 }),
  }), []);
  const ze = RZ1 - 0.04, zw = ROOM.z1;
  const geo = useMemo(() => {
    const rungs = [], rods = [];
    for (let x = -3.6; x <= 3.6; x += 0.3) rungs.push(T(x, 2.62, zw + 0.55));
    for (let x = -3.3; x <= 3.4; x += 1.5) for (const dz of [-0.24, 0.24]) rods.push(T(x, 2.96, zw + 0.55 + dz));
    const bund = [[-0.12, "#8B929C", 0.045], [0.0, "#2B6FD6", 0.04], [0.12, "#D9DCDF", 0.045]].map(([dz, col, r], i) => {
      const pts = []; for (let k = 0; k <= 10; k++) pts.push(new THREE.Vector3(-3.7 + (k / 10) * 7.4, 2.65 + r, zw + 0.55 + dz + 0.01 * Math.sin(k * 1.3 + i)));
      const t = bundleTex(col).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(20, 1); t.needsUpdate = true;
      return { g: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 16, false), m: new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }) };
    });
    return { rungs: inst(new THREE.BoxGeometry(0.03, 0.02, 0.46), m.steelGry, rungs), rods: inst(new THREE.CylinderGeometry(0.005, 0.005, 0.68, 8), m.zinc, rods), bund };
  }, []);
  return (
    <group>
      {/* the end wall, re-faced in light painted block (just proud of the shell's) */}
      <P w={ROOM.x1 - ROOM.x0 - 0.02} h={ROOM.ceil - 0.02} p={[0, ROOM.ceil / 2, zw + 0.012]} m={M.wall} ns />
      {/* the containment's far end: posts, header with the sign, two closed sliding glass leaves, their handles and the track */}
      {[-1, 1].map((s) => <TB key={s} s={[0.05, 2.25, 0.06]} p={[s * (AISLE - 0.025), 1.125, ze]} m={m.alu} />)}
      <TB s={[1.8, 0.26, 0.08]} p={[0, 2.13, ze]} m={m.alu} />
      <mesh position={[0, 2.13, ze + 0.042]} material={M.sign}><planeGeometry args={[0.86, 0.215]} /></mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.43, 0, ze + 0.005]}>
          <TB s={[0.86, 0.04, 0.03]} p={[0, 1.99, 0]} m={m.alu} /><TB s={[0.86, 0.1, 0.03]} p={[0, 0.06, 0]} m={m.alu} />
          <TB s={[0.04, 2.0, 0.03]} p={[-0.41, 1.01, 0]} m={m.alu} /><TB s={[0.04, 2.0, 0.03]} p={[0.41, 1.01, 0]} m={m.alu} />
          <mesh position={[0, 1.03, 0]} material={m.glass} userData={{ noShadow: true }}><planeGeometry args={[0.78, 1.86]} /></mesh>
          <TB s={[0.025, 0.3, 0.025]} p={[-s * 0.34, 1.05, 0.028]} m={m.steelBlk} />
        </group>
      ))}
      {/* the steel exit door in the end wall, its frame, the lit EXIT sign over it */}
      <TB s={[1.06, 2.16, 0.05]} p={[0, 1.08, zw + 0.03]} m={m.steelGry} />
      <mesh position={[0, 1.04, zw + 0.058]} material={M.door}><planeGeometry args={[0.92, 2.04]} /></mesh>
      <TB s={[0.14, 0.03, 0.05]} p={[0.36, 1.05, zw + 0.08]} m={m.alu} />
      <TB s={[0.4, 0.17, 0.06]} p={[0, 2.42, zw + 0.06]} m={std("#E9ECEE", 0.5, 0.1)} />
      <mesh position={[0, 2.42, zw + 0.0915]} material={M.exit}><planeGeometry args={[0.36, 0.135]} /></mesh>
      {/* the cross cable ladder along the end wall, on drop rods, with its bundles */}
      {[-0.23, 0.23].map((dz) => <TB key={dz} s={[7.4, 0.07, 0.02]} p={[0, 2.63, zw + 0.55 + dz]} m={m.steelGry} />)}
      <primitive object={geo.rungs} /><primitive object={geo.rods} />
      {geo.bund.map((b, i) => <mesh key={i} geometry={b.g} material={b.m} />)}
      {/* the VESDA smoke-sampling pipe (red), clipped under the ceiling along the wall */}
      <mesh position={[0, 3.18, zw + 0.25]} rotation={[0, 0, Math.PI / 2]} material={m.pipeRed}><cylinderGeometry args={[0.013, 0.013, 8.2, 16]} /></mesh>
      {/* a row of troffers over the far end */}
      {[-2.7, 0, 2.7].map((x) => (
        <group key={x} position={[x, ROOM.ceil - 0.01, zw + 1.2]}>
          <TB s={[0.62, 0.03, 1.22]} p={[0, 0, 0]} m={m.alu} />
          <P w={0.56} h={1.16} p={[0, -0.016, 0]} r={[Math.PI / 2, 0, 0]} m={m.led} ns />
        </group>
      ))}
    </group>
  );
};
// ── OVERHEAD + SHELL ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Overhead = () => {
  const m = mats();
  const L = 14.2, zc = -7.2;
  const ladder = useMemo(() => {
    const rungs = [], rods = [];
    for (const s of [-1, 1]) for (let z = zc + L / 2; z > zc - L / 2; z -= 0.3) rungs.push(T(s * 1.45, 2.62, z));
    for (const s of [-1, 1]) for (let z = zc + L / 2 - 0.3; z > zc - L / 2; z -= 1.5) for (const dx of [-0.24, 0.24]) rods.push(T(s * 1.45 + dx, 2.96, z));
    for (const s of [-1, 1]) for (let z = zc + L / 2 - 0.6; z > zc - L / 2; z -= 1.5) rods.push(T(s * 0.86, 2.75, z));
    return [inst(new THREE.BoxGeometry(0.46, 0.02, 0.03), m.steelGry, rungs), inst(new THREE.CylinderGeometry(0.005, 0.005, 0.68, 8), m.zinc, rods.slice(0, rods.length - 20)), inst(new THREE.CylinderGeometry(0.005, 0.005, 1.1, 8), m.zinc, rods.slice(rods.length - 20))];
  }, []);
  const bundles = useMemo(() => {
    const out = [];
    for (const s of [-1, 1]) [[-0.12, "#8B929C", 0.045], [0.0, "#2B6FD6", 0.04], [0.12, "#D9DCDF", 0.045], [-0.05, "#4C9A5E", 0.03]].forEach(([dx, col, r], i) => {
      const pts = []; for (let k = 0; k <= 10; k++) pts.push(new THREE.Vector3(s * 1.45 + dx + 0.01 * Math.sin(k + i), 2.65 + r + (i === 3 ? 0.07 : 0), zc + L / 2 - (k / 10) * L));
      const t = bundleTex(col).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 1); t.needsUpdate = true;
      out.push({ geo: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, r, 16, false), mat: new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }) });
    });
    return out;
  }, []);
  return (
    <group>
      {[-1, 1].map((s) => [-0.23, 0.23].map((dx) => <B key={s + "" + dx} s={[0.02, 0.07, L]} p={[s * 1.45 + dx, 2.63, zc]} m={m.steelGry} bev={0.003} />))}
      {ladder.map((o, i) => <primitive key={i} object={o} />)}
      {bundles.map((b, i) => <mesh key={i} geometry={b.geo} material={b.mat} />)}
      {/* the yellow fibre runner over each row's aisle edge, with its downspouts into the racks */}
      {[-1, 1].map((s) => <B key={s} s={[0.12, 0.1, L]} p={[s * 0.86, 2.2, zc]} m={m.yellowDuct} bev={0.01} />)}
      {[-1, 1].map((s) => [-3.9, -8.1, -12.3].map((z) => <mesh key={s + "_" + z} position={[s * 0.98, 2.1, z]} rotation={[0, 0, s * 0.5]} material={m.yellowDuct}><cylinderGeometry args={[0.035, 0.035, 0.2, 32]} /></mesh>))}
      {/* the ceiling grid and troffers, the sprinkler line with pendant heads */}
      <P w={ROOM.x1 - ROOM.x0} h={ROOM.z0 - ROOM.z1} p={[0, ROOM.ceil, (ROOM.z0 + ROOM.z1) / 2]} r={[Math.PI / 2, 0, 0]} m={m.ceil} ns />
      {[-2.7, 0, 2.7].map((x) => Array.from({ length: 8 }, (_, i) => (
        <group key={x + "_" + i} position={[x, ROOM.ceil - 0.01, 2.0 - i * 2.4]}>
          <B s={[0.62, 0.03, 1.22]} p={[0, 0, 0]} m={m.alu} />
          <P w={0.56} h={1.16} p={[0, -0.016, 0]} r={[Math.PI / 2, 0, 0]} m={m.led} ns />
        </group>
      )))}
      {[-2.3, 2.3].map((x) => (
        <group key={x}>
          <mesh position={[x, 3.12, -6.6]} rotation={[Math.PI / 2, 0, 0]} material={m.pipeRed}><cylinderGeometry args={[0.03, 0.03, 19, 24]} /></mesh>
          {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[x, 3.06, 1.8 - i * 2.8]} material={m.alu}><cylinderGeometry args={[0.012, 0.02, 0.07, 16]} /></mesh>)}
        </group>
      ))}
    </group>
  );
};
const Shell = () => {
  const m = mats();
  const zc = (ROOM.z0 + ROOM.z1) / 2, L = ROOM.z0 - ROOM.z1, Hh = ROOM.ceil;   // DC rev 3: above the floor only (PlenumWalls below)
  const fe = useMemo(() => m.label(extinguisherSign()), []);
  const signs = useMemo(() => ["A", "B"].map((r) => m.label(rowSign(r))), []);
  return (
    <group>
      <P w={L} h={Hh} p={[ROOM.x0, Hh / 2, zc]} r={[0, Math.PI / 2, 0]} m={m.wall} ns />
      <P w={L} h={Hh} p={[ROOM.x1, Hh / 2, zc]} r={[0, -Math.PI / 2, 0]} m={m.wall} ns />
      <P w={ROOM.x1 - ROOM.x0} h={Hh} p={[0, Hh / 2, ROOM.z1]} m={m.wall} ns />
      <P w={ROOM.x1 - ROOM.x0} h={Hh} p={[0, Hh / 2, ROOM.z0]} r={[0, Math.PI, 0]} m={m.wall} ns />
      {/* two CRAC units on the far wall (louvred front, a status panel) */}
      {[-2.6, 2.6].map((x) => (
        <group key={x}>
          <TB s={[2.0, 2.2, 0.9]} p={[x, 1.1, ROOM.z1 + 0.46]} m={m.crac} />
          <B s={[0.4, 0.24, 0.02]} p={[x + 0.6, 1.75, ROOM.z1 + 0.92]} m={std("#20252C", 0.4, 0.3)} bev={0.004} />
          <mesh position={[x + 0.6, 1.75, ROOM.z1 + 0.931]} material={useMemo(() => new THREE.MeshBasicMaterial({ color: "#5ECF8A", toneMapped: false }), [])}><planeGeometry args={[0.3, 0.12]} /></mesh>
        </group>
      ))}
      {/* the extinguisher on the left wall at the aisle head, its sign above */}
      <group position={[ROOM.x0 + 0.12, 0, -1.2]}>
        <mesh position={[0, 0.62, 0]} material={mats().pipeRed}><cylinderGeometry args={[0.075, 0.075, 0.5, 48]} /></mesh>
        <mesh position={[0, 0.9, 0]} material={mats().steelBlk}><cylinderGeometry args={[0.025, 0.035, 0.08, 24]} /></mesh>
        <B s={[0.08, 0.03, 0.04]} p={[0.03, 0.95, 0]} m={mats().steelBlk} />
        <mesh position={[-0.11, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} material={fe}><planeGeometry args={[0.2, 0.25]} /></mesh>
      </group>
      {/* the row signs hanging from the ceiling on chains over each row's head */}
      {[-1, 1].map((s, i) => (
        <group key={s} position={[s * 1.45, 0, RACK_Z0 + 0.4]}>
          {[-0.25, 0.25].map((dx) => <mesh key={dx} position={[dx, 2.98, 0]} material={m.zinc}><cylinderGeometry args={[0.003, 0.003, 0.64, 8]} /></mesh>)}
          <B s={[0.62, 0.24, 0.012]} p={[0, 2.54, 0]} m={m.steelBlk} bev={0.003} />
          <mesh position={[0, 2.54, 0.0065]} material={signs[i]}><planeGeometry args={[0.6, 0.225]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ── THE DESK FLIP CALENDAR (easel: two navy boards in an A, a wire-o binding, pages that turn over the top) ─────────────────────────
const PW = 0.3, PH = 0.375, SLANT = (15 * Math.PI) / 180;
const pageGeo = (() => { let g; return () => g ?? (g = (() => { const q = new THREE.PlaneGeometry(PW, PH, 1, 1); q.translate(0, -PH / 2, 0); return q; })()); })();
const PageSheet = ({ theta, front, back, dz = 0 }) => (
  <group position={[0, 0, dz]} rotation={[theta, 0, 0]}>
    <mesh geometry={pageGeo()} material={front} />
    <mesh geometry={pageGeo()} material={back} rotation={[0, Math.PI, 0]} position={[0, 0, -0.0012]} />
  </group>
);
export const DeskCalendar = ({ f, t }) => {
  const fr = useMemo(() => {
    const paper = (tx) => new THREE.MeshStandardMaterial({ map: tx, roughness: 0.85 });
    return { cover: paper(calCover()), march: paper(calPage(2, 17, 2022)), april: paper(calPage(3, 8, 2022)), back: paper(calBack()),
      edge: std("#ECE9E1", 0.9, 0), board: new THREE.MeshStandardMaterial({ map: calBoard(), roughness: 0.7 }), wire: std("#C7CCD3", 0.3, 1.0) };
  }, []);
  const th = (a) => -SLANT - (330 * Math.PI / 180) * ease(f, a, a + 24);
  const thCover = th(t.flip1), thMarch = th(t.flip2);
  const H = PH + 0.012;
  return (
    <group position={CAL.p} rotation={[0, CAL.ry, 0]}>
      <group position={[0, H, 0]}>
        <group rotation={[-SLANT, 0, 0]}><B s={[PW + 0.02, PH + 0.01, 0.004]} p={[0, -(PH + 0.01) / 2, -0.007]} m={fr.board} bev={0.0015} /></group>
        <group rotation={[SLANT, 0, 0]}><B s={[PW + 0.02, PH + 0.01, 0.004]} p={[0, -(PH + 0.01) / 2, 0.007]} m={fr.board} bev={0.0015} /></group>
        {Array.from({ length: 17 }, (_, i) => (
          <mesh key={i} position={[-PW / 2 + 0.012 + i * ((PW - 0.024) / 16), 0.002, 0]} rotation={[0, Math.PI / 2, 0]} material={fr.wire}><torusGeometry args={[0.0085, 0.0011, 8, 48]} /></mesh>
        ))}
        {/* the rest of the pad under April: a block of page edges */}
        <group rotation={[-SLANT, 0, 0]}><B s={[PW, PH - 0.004, 0.008]} p={[0, -PH / 2, -0.003]} m={fr.edge} bev={0.001} /></group>
        <group rotation={[-SLANT, 0, 0]}><mesh geometry={pageGeo()} material={fr.april} position={[0, 0, 0.0016]} /></group>
        <PageSheet theta={thMarch} front={fr.march} back={fr.back} dz={0.0032} />
        <PageSheet theta={thCover} front={fr.cover} back={fr.back} dz={0.0048} />
      </group>
    </group>
  );
};

// ── THE WORKBENCH at the aisle head (steel frame, oak top, a lower shelf) and what is on it ─────────────────────────────────────────
const Bench = () => {
  const m = mats();
  const sheet = useMemo(() => new THREE.MeshStandardMaterial({ map: checkSheet(), roughness: 0.85 }), []);
  const coil = useMemo(() => std("#E7C22B", 0.45, 0), []);
  const { x, z, top } = BENCH;
  return (
    <group>
      <TB s={[1.5, 0.036, 0.72]} p={[x, top - 0.018, z]} m={m.benchTop} />
      {/* the top's oak edge banding (front and back), a steel apron under it */}
      <TB s={[1.502, 0.038, 0.004]} p={[x, top - 0.019, z + 0.361]} m={m.benchEdge} /><TB s={[1.502, 0.038, 0.004]} p={[x, top - 0.019, z - 0.361]} m={m.benchEdge} />
      {[[-0.72, -0.33], [0.72, -0.33], [-0.72, 0.33], [0.72, 0.33]].map(([dx, dz], i) => <group key={i}>
        <TB s={[0.04, top - 0.04, 0.04]} p={[x + dx, (top - 0.04) / 2, z + dz]} m={m.benchSteel} />
        {/* the levelling foot */}
        <mesh position={[x + dx, 0.008, z + dz]} material={m.rubber}><cylinderGeometry args={[0.022, 0.024, 0.016, 24]} /></mesh>
      </group>)}
      <TB s={[1.44, 0.05, 0.02]} p={[x, top - 0.061, z + 0.33]} m={m.benchSteelH} /><TB s={[1.44, 0.05, 0.02]} p={[x, top - 0.061, z - 0.33]} m={m.benchSteelH} />
      <TB s={[0.02, 0.05, 0.62]} p={[x - 0.72, top - 0.061, z]} m={m.benchSteel} /><TB s={[0.02, 0.05, 0.62]} p={[x + 0.72, top - 0.061, z]} m={m.benchSteel} />
      <TB s={[1.44, 0.022, 0.64]} p={[x, 0.18, z]} m={m.benchShelf} />
      <TB s={[1.44, 0.03, 0.012]} p={[x, 0.18, z + 0.326]} m={m.benchSteelH} />
      {/* on the lower shelf: two boxed spare drives */}
      <B s={[0.3, 0.12, 0.22]} p={[x - 0.3, 0.253, z]} m={std("#B79B70", 0.9, 0)} bev={0.006} />
      <B s={[0.26, 0.1, 0.2]} p={[x + 0.1, 0.243, z + 0.02]} m={std("#C2A77D", 0.9, 0)} bev={0.006} />
      {/* the clipboard with the daily check sheet */}
      <group position={[x + 0.02, top + 0.004, z + 0.06]} rotation={[0, -0.2, 0]}>
        <B s={[0.235, 0.004, 0.33]} p={[0, 0, 0]} m={std("#5A3F26", 0.6, 0)} bev={0.002} />
        <mesh position={[0, 0.0032, 0.01]} rotation={[-Math.PI / 2, 0, 0]} material={sheet}><planeGeometry args={[0.216, 0.28]} /></mesh>
        <B s={[0.11, 0.012, 0.04]} p={[0, 0.008, -0.145]} m={m.alu} bev={0.003} />
      </group>
      {/* a mug, a fibre patch-cord coil, a label printer */}
      <group position={[x - 0.22, top, z + 0.2]}>
        <mesh position={[0, 0.048, 0]} material={std("#1F3B66", 0.3, 0)}><cylinderGeometry args={[0.04, 0.037, 0.096, 48, 1, true]} /></mesh>
        <mesh position={[0, 0.003, 0]} material={std("#1F3B66", 0.3, 0)}><cylinderGeometry args={[0.037, 0.037, 0.006, 48]} /></mesh>
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} material={std("#2B1608", 0.15, 0)}><circleGeometry args={[0.038, 48]} /></mesh>
        <mesh position={[0.048, 0.05, 0]} material={std("#1F3B66", 0.3, 0)}><torusGeometry args={[0.022, 0.006, 12, 48]} /></mesh>
      </group>
      {[0, 1, 2, 3].map((k) => <mesh key={k} position={[x + 0.5, top + 0.004 + k * 0.0045, z - 0.12]} rotation={[Math.PI / 2, 0, k * 0.4]} material={coil}><torusGeometry args={[0.09 - k * 0.003, 0.0022, 8, 96]} /></mesh>)}
      <group position={[x + 0.5, top, z + 0.18]} rotation={[0, -0.4, 0]}>
        <B s={[0.12, 0.06, 0.2]} p={[0, 0.03, 0]} m={std("#E9ECEF", 0.5, 0)} bev={0.012} />
        <B s={[0.1, 0.004, 0.08]} p={[0, 0.062, 0.03]} m={std("#2A2E35", 0.4, 0)} />
        <B s={[0.05, 0.002, 0.03]} p={[0, 0.03, 0.101]} m={std("#F7F7F4", 0.7, 0)} />
      </group>
    </group>
  );
};

// ── THE CRASH CART (a steel utility cart on casters) with THE LAPTOP; the console cable into rack A11 ───────────────────────────────
const KEY_PITCH = 0.0185;
export const Laptop = ({ q }) => {
  const m = mats();
  const W0 = 0.312, D0 = 0.218, T0 = 0.015;
  const al = useMemo(() => grain("Metal009", [2, 2], "#9AA1AA", { rough: 0.38, metal: 0.85 }), []);
  const alD = useMemo(() => grain("Metal009", [2, 2], "#6E757E", { rough: 0.45, metal: 0.8 }), []);
  const keyMat = useMemo(() => std("#16181C", 0.55, 0.1), []);
  const legend = useMemo(() => new THREE.MeshBasicMaterial({ map: kbLegend(), transparent: true, depthWrite: false, toneMapped: false, color: "#D8DEE8", polygonOffset: true, polygonOffsetFactor: -2 }), []);
  const keys = useMemo(() => {
    const ms = []; const u = KEY_PITCH, x0 = -15 * u / 2;
    KB_W.forEach((row, r) => { let x = x0; row.forEach((kw) => { const w = kw * u - 0.003, h = r === 0 ? 0.6 * u : u - 0.003; const cz = -0.098 + (r === 0 ? 0.3 * u : 0.6 * u + (r - 0.5) * u) + 0.0; ms.push(new THREE.Matrix4().compose(new THREE.Vector3(x + kw * u / 2, T0 + 0.0006, cz), new THREE.Quaternion(), new THREE.Vector3(w, 1, h))); x += kw * u; }); });
    return inst(bevelBox(1, 0.0012, 1, 0.0004, 1), keyMat, ms);
  }, []);
  const scr = useMemo(() => new Map(), []);
  const k = Math.round(q * 8);
  if (!scr.has(k)) scr.set(k, new THREE.MeshBasicMaterial({ map: lapScreen(k / 8), toneMapped: false, color: "#E9EEF5" }));
  const open = (110 * Math.PI) / 180;
  const kbD = 5 * KEY_PITCH + 0.6 * KEY_PITCH;
  return (
    <group>
      {/* the base: aluminium unibody, the keyboard well, the keys, the trackpad, the feet, the ports */}
      <B s={[W0, T0, D0]} p={[0, T0 / 2, 0]} m={al} bev={0.004} />
      <B s={[15 * KEY_PITCH + 0.006, 0.0012, kbD + 0.006]} p={[0, T0 + 0.0001, -0.098 + kbD / 2]} m={std("#0D0E10", 0.7, 0)} />
      <primitive object={keys} />
      <mesh position={[0, T0 + 0.0019, -0.098 + kbD / 2]} rotation={[-Math.PI / 2, 0, 0]} material={legend} userData={{ noShadow: true }}><planeGeometry args={[15 * KEY_PITCH, kbD]} /></mesh>
      <B s={[0.12, 0.0008, 0.074]} p={[0, T0 + 0.0001, 0.064]} m={alD} bev={0.0004} />
      {[[-0.1555, -0.06], [-0.1555, -0.035], [0.1555, -0.06]].map(([px, pz], i) => <B key={i} s={[0.002, 0.0035, 0.0085]} p={[px, T0 / 2, pz]} m={std("#0A0A0C", 0.6, 0)} bev={0.0008} />)}
      {/* the hinge barrel */}
      <mesh position={[0, T0 + 0.002, -D0 / 2 + 0.006]} rotation={[0, 0, Math.PI / 2]} material={alD}><cylinderGeometry args={[0.0055, 0.0055, 0.24, 32]} /></mesh>
      {/* the lid, hinged at the back edge, open 110° */}
      <group position={[0, T0 + 0.002, -D0 / 2 + 0.006]} rotation={[0, 0, 0]}>
        <group rotation={[Math.PI / 2 - open, 0, 0]}>
          <B s={[W0, 0.21, 0.0055]} p={[0, 0.105, -0.0028]} m={al} bev={0.0025} />
          <B s={[W0 - 0.004, 0.206, 0.0008]} p={[0, 0.105, 0.0002]} m={std("#08090A", 0.25, 0.2)} bev={0.0003} />
          <mesh position={[0, 0.109, 0.0009]} material={scr.get(k)}><planeGeometry args={[0.292, 0.1825]} /></mesh>
          <mesh position={[0, 0.2045, 0.0009]} material={std("#1E2A36", 0.2, 0.4)}><circleGeometry args={[0.0018, 24]} /></mesh>
        </group>
      </group>
    </group>
  );
};
const Cart = ({ q }) => {
  const m = mats();
  const { x, z, top } = CART;
  const cable = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x - 0.157, top + 0.008, z - 0.05), new THREE.Vector3(x - 0.26, top - 0.04, z - 0.03), new THREE.Vector3(x - 0.42, 0.72, z - 0.12), new THREE.Vector3(-AISLE + 0.04, 0.86, z - 0.3), new THREE.Vector3(-AISLE + 0.005, 0.9, z - 0.36)]);
    return new THREE.TubeGeometry(c, 64, 0.0028, 12, false);
  }, []);
  return (
    <group>
      <group position={[x, 0, z]}>
        {/* two shelves with raised lips, four posts, the push handle, four casters */}
        {[top - 0.01, 0.3].map((y, i) => (
          <group key={i}>
            <B s={[0.62, 0.02, 0.46]} p={[0, y, 0]} m={m.steelBlk} bev={0.004} />
            {[-1, 1].map((s) => <B key={s} s={[0.62, 0.035, 0.012]} p={[0, y + 0.02, s * 0.224]} m={m.steelBlk} bev={0.003} />)}
            {[-1, 1].map((s) => <B key={"x" + s} s={[0.012, 0.035, 0.46]} p={[s * 0.304, y + 0.02, 0]} m={m.steelBlk} bev={0.003} />)}
          </group>
        ))}
        {/* a rubber mat on the top shelf */}
        <B s={[0.58, 0.004, 0.42]} p={[0, top + 0.002 - 0.0, 0]} m={useMemo(() => grain("DiamondPlate008A", [2, 2], "#1E2024", { rough: 0.9, metal: 0 }), [])} bev={0.001} />
        {[[-0.29, -0.21], [0.29, -0.21], [-0.29, 0.21], [0.29, 0.21]].map(([dx, dz], i) => (
          <group key={i}>
            <B s={[0.025, top - 0.1, 0.025]} p={[dx, 0.08 + (top - 0.1) / 2, dz]} m={m.steelBlk} bev={0.003} />
            <B s={[0.03, 0.02, 0.05]} p={[dx, 0.075, dz]} m={m.zincD} />
            <mesh position={[dx, 0.04, dz + 0.012]} rotation={[0, 0, Math.PI / 2]} material={m.rubber}><cylinderGeometry args={[0.04, 0.04, 0.022, 32]} /></mesh>
          </group>
        ))}
        {/* the push handle at the cart's left end (clear of the laptop's view) */}
        {[-0.17, 0.17].map((dz) => <B key={dz} s={[0.022, 0.18, 0.022]} p={[-0.33, top + 0.09, dz]} m={m.steelBlk} />)}
        <mesh position={[-0.33, top + 0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.rubber}><cylinderGeometry args={[0.014, 0.014, 0.4, 24]} /></mesh>
        {/* the lower shelf: a coiled console cable and a small toolbox */}
        <B s={[0.3, 0.12, 0.16]} p={[0.1, 0.38, 0.02]} m={std("#B22A2A", 0.5, 0.2)} bev={0.01} />
        <B s={[0.14, 0.02, 0.03]} p={[0.1, 0.45, 0.02]} m={m.steelBlk} />
        {[0, 1, 2].map((k) => <mesh key={k} position={[-0.17, 0.33 + k * 0.006, 0.0]} rotation={[Math.PI / 2, 0, 0]} material={std("#3A7BD5", 0.45, 0)}><torusGeometry args={[0.07, 0.003, 8, 64]} /></mesh>)}
        <group position={[CART.lap, top + 0.004, 0]}><Laptop q={q} /></group>
      </group>
      <mesh geometry={cable} material={std("#2A2E35", 0.5, 0)} />
    </group>
  );
};
// the lifted tile, the tile lifter, the caution A-frame around the opening (★ DC rev 3: the opening is H1, right in front of the cart;
// the A-frame stands the right way up — two leaves hinged together at the TOP, their feet apart on the floor)
const OpenTile = () => {
  const m = mats();
  const sign = useMemo(() => new THREE.MeshStandardMaterial({ map: cautionSign(), roughness: 0.55 }), []);
  const yellow = useMemo(() => std("#E9B92A", 0.5, 0), []);
  const lifted = useMemo(() => [tileMat(true, 0.6, 0.6), tileMat(true, 0.6, 0.6, true)], []);
  const AH = 0.62, SPL = 0.2;
  return (
    <group>
      {/* the lifted tile leant against rack A01's frame, just inside the aisle */}
      <group position={[-AISLE + 0.08, 0, -2.95]} rotation={[0, 0, -0.13]}>
        <group position={[0, 0.3, 0]} rotation={[0, Math.PI / 2, 0]}>
          <B s={[0.6, 0.6, 0.03]} p={[0, 0, 0]} m={m.zincD} bev={0.003} />
          <mesh position={[0, 0, 0.0155]} material={lifted[0]}><planeGeometry args={[0.6, 0.6]} /></mesh>
        </group>
      </group>
      {/* the tile lifter: two suction cups on a handle, lying on the floor */}
      <group position={[-0.35, 0, -2.55]} rotation={[0, 0.6, 0]}>
        {[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 0.018, 0]} material={std("#2B2F35", 0.55, 0)}><cylinderGeometry args={[0.055, 0.062, 0.036, 48]} /></mesh>)}
        <B s={[0.22, 0.022, 0.032]} p={[0, 0.06, 0]} m={std("#D24A2A", 0.5, 0)} bev={0.008} />
        {[-0.07, 0.07].map((x) => <B key={"p" + x} s={[0.02, 0.03, 0.02]} p={[x, 0.044, 0]} m={m.steelBlk} />)}
      </group>
      {/* the yellow A-frame CAUTION sign at the opening's left edge, facing the aisle head */}
      <group position={[0.06, 0, -2.75]} rotation={[0, 0.3, 0]}>
        {[-1, 1].map((s) => (
          <group key={s} position={[0, AH, 0]} rotation={[-s * SPL, s > 0 ? 0 : Math.PI, 0]}>
            <B s={[0.32, AH, 0.012]} p={[0, -AH / 2, 0.007]} m={yellow} bev={0.004} />
            <mesh position={[0, -AH / 2 + 0.02, 0.0135]} material={sign}><planeGeometry args={[0.27, 0.38]} /></mesh>
            {/* the rubber foot strip */}
            <B s={[0.3, 0.02, 0.016]} p={[0, -AH + 0.01, 0.007]} m={m.rubber} bev={0.003} />
          </group>
        ))}
        {/* the top hinge and the carry handle */}
        <mesh position={[0, AH + 0.004, 0]} rotation={[0, 0, Math.PI / 2]} material={yellow}><cylinderGeometry args={[0.011, 0.011, 0.32, 24]} /></mesh>
        <B s={[0.12, 0.03, 0.02]} p={[0, AH + 0.03, 0]} m={yellow} bev={0.008} />
      </group>
    </group>
  );
};

// ── THE WHOLE PLACE ────────────────────────────────────────────────────────────────────────────────────────────────────────────
// above: the room over the floor (unmounted once the camera is under the floor and the branch stands over the plenum); plenum: under it
export const ServerRoomSet = ({ f, t, above = true, plenum = true }) => (
  <group>
    {above && (
      <group>
        <Shell />
        <Overhead />
        <Racks />
        <Containment />
        <FarEnd />
        <Bench />
        <DeskCalendar f={f} t={t} />
        <Cart q={t.noteQ(f)} />
        <OpenTile />
      </group>
    )}
    <RaisedFloor tops={above} unders={plenum} />
    {plenum && (
      <group>
        <CableTray f={f} red={f >= t.wrong} />
        <LenderTrunk f={f} red={f >= t.wrong} />
        <FloorBoxCan closed={above} />
      </group>
    )}
  </group>
);
// the room's practical lights (k: 0…1, faded out while the camera is under the floor)
export const ServerRoomLights = ({ k = 1 }) => (
  <group>
    {/* the aisle head and the bench (the troffer above it, a warm spill from the workbench task light) */}
    <pointLight position={[0.9, 2.7, 0.0]} color="#F2F6FF" intensity={9 * k} distance={7} decay={2} />
    <pointLight position={[0.2, 2.6, 1.8]} color="#EAF1FF" intensity={5 * k} distance={6} decay={2} />
    <pointLight position={[1.1, 1.55, -0.35]} color="#FFE2BC" intensity={3.2 * k} distance={2.8} decay={2} />
    {/* the aisle under the containment roof's LED strips */}
    {[-3.6, -6.6, -9.6, -12.6, -15.0].map((z) => <pointLight key={z} position={[0, 1.9, z]} color="#E6EFFF" intensity={4.5 * k} distance={4.5} decay={2} />)}
    {/* ★ F1: the far end wall washed by its troffers (over the containment roof) */}
    <pointLight position={[0, 3.0, -15.0]} color="#EEF3FF" intensity={6 * k} distance={5} decay={2} />
    {/* a soft fill on the crash cart and the open tile */}
    <pointLight position={[0.2, 1.6, -2.7]} color="#CFE0FF" intensity={0.9 * k} distance={1.8} decay={2} />
  </group>
);
// the plenum's own light (always on while the plenum is): cool low lights along the tray and the trunk, and (b: 0…1, once the branch
// stands above) the warm daylight of the branch falling through the floor box's hole
export const PlenumLights = ({ b = 0 }) => (
  <group>
    {[-5.6, -7.6, -9.6, -11.4].map((z) => <pointLight key={z} position={[1.2, -0.3, z]} color="#8FB2E8" intensity={1.0} distance={2.4} decay={2} />)}
    {[-3.9, -5.1, -6.6, -8.4].map((z) => <pointLight key={"t" + z} position={[0.2, -0.33, z]} color="#9DBCEB" intensity={0.75} distance={2.0} decay={2} />)}
    {b > 0 && <pointLight position={[FB.x, 0.35, FB.z - 0.05]} color="#FFE2BE" intensity={0.9 * b} distance={1.4} decay={2} />}
  </group>
);
