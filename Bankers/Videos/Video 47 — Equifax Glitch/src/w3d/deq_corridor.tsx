// @ts-nocheck
// ★ V47 builder D — PLACE 1 (origin [800, 0, 0]): INSIDE THE EQUIFAX BUILDING. One continuous interior, local coords (1 unit = 1 m):
//   · the reception lobby (z −1.2…5.5): granite floor, a reception counter (walnut front, terrazzo ledge) with the DESK FLIP CALENDAR on its
//     ledge, the EQUIFAX wordmark in white on a navy wall panel behind it, two warm pendants over the counter;
//   · the office corridor (x ±1.3, z −17…−1.2): carpet tiles, a glass partition on the left (frosted band, aluminium mullions) with an open
//     office behind it, plaster wall with doors, prints and a fire-extinguisher cabinet on the right, a 600-mm ceiling grid with LED panels;
//     at its end the open steel door of the server room (card reader, a small SERVER ROOM sign);
//   · the server room (z −29.5…−17): a raised floor of 600-mm tiles (perforated in the cold aisle) over a 0.6-m plenum (pedestals, a wire
//     cable tray carrying fibre trunks), two rows of 42U racks, a pulled-out KVM console, ONE floor tile lifted and leant against a rack.
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, ease, smoother, clamp01, rnd } from "./kit";
import { bevelBox } from "./mx";
import { pbr, grain } from "./deq_pbr";
import { B, P, OfficeChair, Monitor, Keyboard, Mug, Plant } from "./deq_parts";
import { keyboardTop } from "./deq_tex";
const kbMat = (() => { let m; return () => m ?? (m = new THREE.MeshStandardMaterial({ map: keyboardTop(), roughness: 0.6 })); })();
import { calPage, calBack, calBoard, ceilTile, ledPanel, frost, eqMark, doorSign, artPrint, rackFront, rackBack, floorTile, kvmScreen, bgScreen } from "./deq_tex";

// ── dimensions ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const CW = 1.3;            // corridor half width
export const C_END = -17;         // the server-room wall
export const SR_END = -29.5;
export const AISLE = 0.9;         // rack front planes at x = ±0.9
export const RACK_Z0 = -18.4, RACK_N = 18, RACK_W = 0.6, RACK_D = 1.07, RACK_H = 2.0;
export const HOLE = { x0: -0.3, x1: 0.3, z0: -20.6, z1: -20.0 };   // the lifted floor tile
export const PLENUM = -0.6;
export const TRAY_Y = -0.5;       // the bottom of the cable tray (under the aisle, x = 0)
export const KVM = { x: AISLE, y: 1.05, z: -19.3 };   // the console tray's front-centre at the rack face
export const CAL = { p: [1.8, 1.1, 0.62], ry: -0.15 };   // the desk calendar on the counter ledge (faces +z turned toward the lobby)

const once = {};
const mats = () => once.m ?? (once.m = {
  carpet: pbr("Carpet016", [2.6 / 1.0, 16 / 1.0], { color: "#8C96A6", rough: 1 }),
  granite: pbr("granite_tile", [7.2 / 1.6, 6.7 / 1.6], { color: "#C8CCD2", rough: 0.75, env: 0.8 }),
  wall: pbr("painted_plaster_wall", [8, 1.5], { color: "#E6E9EE", rough: 1, env: 0.25 }),
  wallS: pbr("painted_plaster_wall", [3, 1.5], { color: "#E6E9EE", rough: 1, env: 0.25 }),
  navyWall: grain("painted_plaster_wall", [2, 1.5], "#0C1D38", { rough: 1, env: 0.06 }),
  ceil: new THREE.MeshStandardMaterial({ map: (() => { const t = ceilTile().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.6 / 2.4, 16 / 2.4); t.needsUpdate = true; return t; })(), roughness: 0.95 }),
  ceilL: new THREE.MeshStandardMaterial({ map: (() => { const t = ceilTile().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7.2 / 2.4, 6.7 / 2.4); t.needsUpdate = true; return t; })(), roughness: 0.95 }),
  led: new THREE.MeshBasicMaterial({ map: ledPanel(), color: "#F4F8FF", toneMapped: false }),
  alu: grain("Metal009", [1, 4], "#B4BAC2", { rough: 0.45, metal: 0.85 }),
  glass: new THREE.MeshStandardMaterial({ color: "#CFE0F2", roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.22, envMapIntensity: 1.2, depthWrite: false }),
  frostGlass: new THREE.MeshStandardMaterial({ map: frost(), color: "#FFFFFF", roughness: 0.4, transparent: true, opacity: 0.82, depthWrite: false }),
  door: pbr("grey_oak_veneer_01", [1, 2], { rough: 0.8 }),
  frame: grain("Metal009", [1, 2], "#5B636E", { rough: 0.5, metal: 0.7 }),
  skirting: std("#3B4350", 0.6, 0.1),
  walnut: pbr("walnut_veneer", [3, 1], { rough: 0.7 }),
  terrazzo: pbr("Terrazzo013", [0.9, 3.7], { rough: 0.4, env: 0.9 }),
  oak: pbr("grey_oak_veneer_01", [2, 1], { rough: 0.75 }),
  steelDoor: grain("Metal009", [1, 2], "#6C7480", { rough: 0.55, metal: 0.6 }),
  rack: grain("Metal009", [1, 3], "#16191E", { rough: 0.5, metal: 0.55 }),
  slab: pbr("concrete_floor_02", [8, 12], { color: "#7A7F86", rough: 1 }),
  pan: grain("Metal009", [8, 12], "#4A5058", { rough: 0.6, metal: 0.7 }),
  ped: grain("Metal009", [1, 1], "#9AA0A8", { rough: 0.4, metal: 0.9 }),
  wire: std("#B8BEC6", 0.35, 0.9),
  extRed: std("#B0202A", 0.4, 0.1),
  print: (s) => new THREE.MeshStandardMaterial({ map: artPrint(s), roughness: 0.7 }),
  frameBlk: std("#1C1F24", 0.5, 0.2),
  paper: (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.FrontSide }),
});

// ── the desk flip calendar (an easel calendar: two navy boards in an A, a wire binding, pages that turn over the top) ───────────────
//   flip(f) gives each page's angle about the binding: −15° hangs on the front slant, −345° hangs on the back slant (a real page turns
//   nearly a full circle over the top). Speeds: 330° over 24 f, smootherstep → peak 25.8°/f.
const PW = 0.3, PH = 0.375, SLANT = (15 * Math.PI) / 180;
const pageGeo = (() => { let g; return () => g ?? (g = (() => { const q = new THREE.PlaneGeometry(PW, PH, 1, 1); q.translate(0, -PH / 2, 0); return q; })()); })();
const PageSheet = ({ theta, front, back, dz = 0 }) => (
  <group position={[0, 0, dz]} rotation={[theta, 0, 0]}>
    <mesh geometry={pageGeo()} material={front} />
    <mesh geometry={pageGeo()} material={back} rotation={[0, Math.PI, 0]} position={[0, 0, -0.0012]} />
  </group>
);
export const DeskCalendar = ({ f, t }) => {
  const m = mats();
  const fr = useMemo(() => ({
    cover: m.paper(eqCover()), march: m.paper(calPage("MARCH", "17", "2022")), april: m.paper(calPage("APRIL", "8", "2022")),
    back: m.paper(calBack()), board: new THREE.MeshStandardMaterial({ map: calBoard(), roughness: 0.7 }), wire: std("#C7CCD3", 0.3, 1.0),
  }), []);
  const th = (a) => -SLANT - (330 * Math.PI / 180) * ease(f, a, a + 24);
  const thCover = th(t.flip1), thMarch = th(t.flip2);
  const H = PH + 0.012;   // the binding's height above the ledge
  return (
    <group position={CAL.p} rotation={[0, CAL.ry, 0]}>
      {/* the two easel boards (front leans 15° back from the base front edge; back leans the other way) */}
      <group position={[0, H, 0]}>
        <group rotation={[-SLANT, 0, 0]}><B s={[PW + 0.02, PH + 0.01, 0.004]} p={[0, -(PH + 0.01) / 2, -0.007]} m={fr.board} bev={0.0015} /></group>
        <group rotation={[SLANT, 0, 0]}><B s={[PW + 0.02, PH + 0.01, 0.004]} p={[0, -(PH + 0.01) / 2, 0.007 - 0.0]} r={[0, 0, 0]} m={fr.board} bev={0.0015} /></group>
        {/* the wire-o binding: 17 loops */}
        {Array.from({ length: 17 }, (_, i) => (
          <mesh key={i} position={[-PW / 2 + 0.012 + i * ((PW - 0.024) / 16), 0.002, 0]} rotation={[0, Math.PI / 2, 0]} material={fr.wire}>
            <torusGeometry args={[0.0085, 0.0011, 8, 48]} />
          </mesh>
        ))}
        {/* the rest of the pad under April (a thin block on the front slant) */}
        <group rotation={[-SLANT, 0, 0]}><B s={[PW, PH - 0.004, 0.006]} p={[0, -PH / 2, -0.002]} m={fr.back} bev={0.001} /></group>
        <group rotation={[-SLANT, 0, 0]}><mesh geometry={pageGeo()} material={fr.april} position={[0, 0, 0.0016]} /></group>
        <PageSheet theta={thMarch} front={fr.march} back={fr.back} dz={0.0032} />
        <PageSheet theta={thCover} front={fr.cover} back={fr.back} dz={0.0048} />
      </group>
    </group>
  );
};
// the calendar's cover card: navy with the EQUIFAX wordmark (the company's own desk calendar) — blank of any date
import { canvasTex } from "./kit";
import { BODY } from "./fonts3d";
const eqCover = () => canvasTex("deq_calcover", 1024, 1280, (c, w, h) => {
  c.fillStyle = "#14294A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(255,255,255,${0.025 * rnd(i * 1.3)})`; c.fillRect(rnd(i * 2.7) * w, rnd(i * 3.1) * h, 2, 2); }
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 150px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "10px"; c.fillText("EQUIFAX", w / 2 + 5, h * 0.52);
  c.fillStyle = "#1A2230"; for (let i = 0; i < 17; i++) { const x = 52 + i * ((w - 104) / 16); c.beginPath(); c.roundRect(x - 13, 20, 26, 30, 8); c.fill(); }
});

// ── the lobby and the reception counter ─────────────────────────────────────────────────────────────────────────────────────────
const Lobby = () => {
  const m = mats();
  const eq = useMemo(() => new THREE.MeshBasicMaterial({ map: eqMark(true), transparent: true, toneMapped: false, color: "#F2F6FC" }), []);
  return (
    <group>
      <P w={7.2} h={6.7} p={[0, 0, 2.15]} r={[-Math.PI / 2, 0, 0]} m={m.granite} />
      <P w={7.2} h={6.7} p={[0, 3.0, 2.15]} r={[Math.PI / 2, 0, 0]} m={m.ceilL} ns />
      {/* the wall the corridor opens from (z = −1.2), with the navy wordmark panel to the right of the opening */}
      <P w={2.3} h={3.0} p={[-2.45, 1.5, -1.2]} m={m.wallS} ns />
      <P w={2.3} h={3.0} p={[2.45, 1.5, -1.2]} m={m.navyWall} ns />
      <P w={2.6} h={0.2} p={[0, 2.9, -1.2]} m={m.wallS} ns />
      <mesh position={[2.1, 1.84, -1.192]} material={eq} userData={{ noShadow: true }}><planeGeometry args={[1.2, 0.234]} /></mesh>
      {/* side walls and the back */}
      <P w={6.7} h={3.0} p={[-3.6, 1.5, 2.15]} r={[0, Math.PI / 2, 0]} m={m.wall} ns />
      <P w={6.7} h={3.0} p={[3.6, 1.5, 2.15]} r={[0, -Math.PI / 2, 0]} m={m.wall} ns />
      <P w={7.2} h={3.0} p={[0, 1.5, 5.5]} r={[0, Math.PI, 0]} m={m.wall} ns />
      {/* recessed LED panels */}
      {[[-1.8, 0.6], [0, 2.4], [-1.8, 3.6], [1.8, 3.6]].map(([x, z], i) => <P key={i} w={0.6} h={0.6} p={[x, 2.995, z]} r={[Math.PI / 2, 0, 0]} m={m.led} ns />)}
      {/* the reception counter: walnut front, terrazzo ledge (top at 1.10), a lower work surface behind */}
      <B s={[0.7, 1.06, 3.6]} p={[2.0, 0.53, 2.25]} m={m.walnut} bev={0.01} />
      <B s={[0.86, 0.04, 3.7]} p={[1.94, 1.08, 2.25]} m={m.terrazzo} bev={0.006} />
      <B s={[0.7, 0.04, 3.4]} p={[2.7, 0.74, 2.25]} m={m.oak} bev={0.006} />
      <B s={[0.04, 0.72, 3.4]} p={[3.03, 0.36, 2.25]} m={m.oak} />
      <B s={[0.02, 0.06, 3.6]} p={[1.645, 0.03, 2.25]} m={m.skirting} />
      {/* on the counter: a pen cup, a closed laptop and a phone behind the ledge (dressing); the calendar is placed by the station */}
      <Monitor p={[2.75, 0.76, 1.4]} ry={-Math.PI / 2} w={0.52} h={0.3} screen={useMemo(() => new THREE.MeshBasicMaterial({ map: bgScreen(2), toneMapped: false, color: "#B8C2D0" }), [])} />
      <Keyboard p={[2.52, 0.76, 1.4]} ry={-Math.PI / 2} />
      <Mug p={[2.6, 0.76, 2.1]} color="#1F3B66" />
      <OfficeChair p={[3.2, 0, 1.6]} ry={-Math.PI / 2} />
      <Plant p={[-3.0, 0, 4.6]} s={1.2} />
      <Plant p={[3.1, 0, -0.6]} s={0.9} />
      {/* two warm pendants over the counter (the practicals: their glow; the light is in the station) */}
      {[1.2, 3.2].map((z) => (
        <group key={z} position={[1.95, 0, z]}>
          <mesh position={[0, 2.55, 0]} material={std("#222", 0.5, 0.4)}><cylinderGeometry args={[0.003, 0.003, 0.9, 8]} /></mesh>
          <mesh position={[0, 2.08, 0]} material={std("#20252C", 0.4, 0.6, { side: THREE.DoubleSide })}><coneGeometry args={[0.16, 0.16, 48, 1, true]} /></mesh>
          <mesh position={[0, 2.01, 0]} material={new THREE.MeshBasicMaterial({ color: "#FFD9A0", toneMapped: false })}><sphereGeometry args={[0.045, 24, 12]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ── the corridor ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Corridor = () => {
  const m = mats();
  const L = -C_END - 1.2, zc = (C_END - 1.2) / 2;
  const glassFace = useMemo(() => {
    // the partition glass with its frosted band as ONE surface (one transparent layer, no sorting)
    const t = canvasTex("deq_glassband", 64, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = "rgba(225,235,246,0.20)"; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(236,242,250,0.85)"; c.fillRect(0, h * (1 - 1.45 / 2.8), w, h * (0.4 / 2.8)); });
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.08, metalness: 0.05, transparent: true, depthWrite: false, envMapIntensity: 1.3 });
  }, []);
  const doorsR = [-4.5, -10.5];
  return (
    <group>
      <P w={2 * CW} h={L} p={[0, 0, zc]} r={[-Math.PI / 2, 0, 0]} m={m.carpet} />
      <P w={2 * CW} h={L} p={[0, 2.8, zc]} r={[Math.PI / 2, 0, 0]} m={m.ceil} ns />
      {/* LED panels down the middle every 2.4 m */}
      {Array.from({ length: 6 }, (_, i) => <P key={i} w={0.6} h={0.6} p={[0, 2.795, -2.4 - i * 2.4]} r={[Math.PI / 2, 0, 0]} m={m.led} ns />)}
      {/* right wall: plaster, skirting, two meeting-room doors in steel frames, prints, an extinguisher cabinet */}
      <P w={L} h={2.8} p={[CW, 1.4, zc]} r={[0, -Math.PI / 2, 0]} m={m.wall} ns />
      <B s={[0.02, 0.08, L]} p={[CW - 0.011, 0.04, zc]} m={m.skirting} />
      {doorsR.map((z) => (
        <group key={z}>
          <B s={[0.05, 2.15, 0.96]} p={[CW - 0.03, 1.075, z]} m={m.frame} />
          <B s={[0.045, 2.08, 0.88]} p={[CW - 0.05, 1.05, z]} m={m.door} bev={0.004} />
          <B s={[0.02, 0.02, 0.16]} p={[CW - 0.09, 1.02, z + 0.32]} m={m.alu} />
          <B s={[0.012, 0.6, 0.12]} p={[CW - 0.08, 1.45, z - 0.35]} m={m.glass} ns />
        </group>
      ))}
      {[-2.6, -7.5, -13.2].map((z, i) => (
        <group key={z}>
          <B s={[0.03, 0.78, 0.6]} p={[CW - 0.02, 1.55, z]} m={m.frameBlk} />
          <P w={0.52} h={0.7} p={[CW - 0.036, 1.55, z]} r={[0, -Math.PI / 2, 0]} m={m.print(i + 1)} />
        </group>
      ))}
      <B s={[0.16, 0.7, 0.34]} p={[CW - 0.08, 0.95, -15.4]} m={m.extRed} />
      <B s={[0.02, 0.1, 0.08]} p={[CW - 0.01, 1.5, -12.0]} m={std("#E8EAEE", 0.5, 0)} />
      {/* left: the glass partition — mullions every 1.2 m, a head and sill track */}
      <mesh position={[-CW, 1.4, zc]} rotation={[0, Math.PI / 2, 0]} material={glassFace} userData={{ noShadow: true }} renderOrder={2}><planeGeometry args={[L, 2.8]} /></mesh>
      {Array.from({ length: Math.floor(L / 1.2) + 1 }, (_, i) => <B key={i} s={[0.05, 2.8, 0.05]} p={[-CW, 1.4, -1.2 - i * 1.2]} m={m.alu} />)}
      <B s={[0.07, 0.06, L]} p={[-CW, 2.77, zc]} m={m.alu} />
      <B s={[0.07, 0.05, L]} p={[-CW, 0.025, zc]} m={m.alu} />
      {/* the end wall with the server-room door opening (x −0.5…0.5, 2.2 high) */}
      <P w={CW - 0.5} h={2.8} p={[-(CW + 0.5) / 2, 1.4, C_END]} m={m.wallS} ns />
      <P w={CW - 0.5} h={2.8} p={[(CW + 0.5) / 2, 1.4, C_END]} m={m.wallS} ns />
      <P w={1.0} h={0.6} p={[0, 2.5, C_END]} m={m.wallS} ns />
      <B s={[0.06, 2.24, 0.12]} p={[-0.53, 1.12, C_END]} m={m.frame} />
      <B s={[0.06, 2.24, 0.12]} p={[0.53, 1.12, C_END]} m={m.frame} />
      <B s={[1.12, 0.06, 0.12]} p={[0, 2.23, C_END]} m={m.frame} />
      {/* the door leaf, swung open into the room against its hinge side (+x) */}
      <B s={[0.045, 2.18, 0.96]} p={[0.47, 1.09, C_END - 0.52]} m={m.steelDoor} bev={0.004} />
      <B s={[0.03, 0.03, 0.18]} p={[0.43, 1.02, C_END - 0.9]} m={m.alu} />
      {/* the card reader and the small sign beside the door */}
      <B s={[0.08, 0.12, 0.02]} p={[0.78, 1.2, C_END + 0.011]} m={std("#20242A", 0.4, 0.3)} />
      <mesh position={[0.78, 1.215, C_END + 0.022]} material={new THREE.MeshBasicMaterial({ color: "#3FD27A", toneMapped: false })}><circleGeometry args={[0.006, 24]} /></mesh>
      <mesh position={[0.86, 1.62, C_END + 0.006]} material={new THREE.MeshStandardMaterial({ map: doorSign(), roughness: 0.5 })} userData={{ noShadow: true }}><planeGeometry args={[0.3, 0.15]} /></mesh>
    </group>
  );
};
// ── the open office behind the glass: rows of desks with monitors, chairs, pendant rails ─────────────────────────────────────────
const OpenOffice = () => {
  const m = mats();
  const scr = useMemo(() => [0, 1, 2, 3].map((v) => new THREE.MeshBasicMaterial({ map: bgScreen(v), toneMapped: false, color: "#9FB0C6" })), []);
  const desks = [];
  for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) desks.push({ x: -2.4 - r * 2.4, z: -2.0 - k * 2.3 });
  return (
    <group>
      <P w={7} h={16} p={[-4.8, -0.001, -9.0]} r={[-Math.PI / 2, 0, 0]} m={m.carpet} />
      <P w={7} h={16} p={[-4.8, 2.8, -9.0]} r={[Math.PI / 2, 0, 0]} m={m.ceil} ns />
      <P w={16} h={2.8} p={[-8.3, 1.4, -9.0]} r={[0, Math.PI / 2, 0]} m={m.wall} ns />
      {desks.map((d, i) => (
        <group key={i} position={[d.x, 0, d.z]}>
          <B s={[1.4, 0.03, 0.75]} p={[0, 0.735, 0]} m={m.oak} />
          <B s={[0.04, 0.72, 0.7]} p={[-0.66, 0.36, 0]} m={m.frame} />
          <B s={[0.04, 0.72, 0.7]} p={[0.66, 0.36, 0]} m={m.frame} />
          <Monitor p={[0, 0.75, -0.18]} w={0.56} h={0.32} screen={scr[i % 4]} />
          <OfficeChair p={[0.05 * (i % 3), 0, 0.62]} ry={Math.PI + 0.2 * ((i % 5) - 2)} />
        </group>
      ))}
      {Array.from({ length: 5 }, (_, i) => <P key={i} w={0.6} h={0.6} p={[-3.6, 2.795, -2.4 - i * 3.0]} r={[Math.PI / 2, 0, 0]} m={m.led} ns />)}
      <Plant p={[-7.6, 0, -15.6]} s={1.3} />
    </group>
  );
};

// ── the server room ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const floorMat = (perf, w, d) => {
  const t = floorTile(perf).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 0.6, d / 0.6); t.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ map: t, roughness: perf ? 0.55 : 0.45, metalness: perf ? 0.4 : 0.05, envMapIntensity: 0.8 });
};
// the floor planes leave the lifted tile's hole open; tiles are 30 mm thick (their edges are seen at the hole)
const RaisedFloor = () => {
  const m = mats();
  const parts = useMemo(() => {
    const W0 = -4, W1 = 4, Z0 = C_END, Z1 = SR_END, h = HOLE;
    // [x0, x1, z0(near), z1(far), perforated]
    return [
      [W0, -AISLE, Z0, Z1, false], [AISLE, W1, Z0, Z1, false],
      [-AISLE, AISLE, Z0, h.z1, true], [-AISLE, AISLE, h.z0, Z1, true],
      [-AISLE, h.x0, h.z1, h.z0, true], [h.x1, AISLE, h.z1, h.z0, true],
    ].map(([x0, x1, za, zb, perf]) => ({ x: (x0 + x1) / 2, z: (za + zb) / 2, w: x1 - x0, d: za - zb, perf }));
  }, []);
  const mtl = useMemo(() => parts.map((q) => floorMat(q.perf, q.w, q.d)), []);
  const peds = useMemo(() => {
    const pts = []; for (let x = -3.9; x <= 3.9; x += 0.6) for (let z = C_END - 0.6; z >= SR_END + 0.3; z -= 0.6) pts.push([Math.round(x * 10) / 10 + 0.0, z]);
    const g = new THREE.CylinderGeometry(0.018, 0.018, 0.55, 16), im = new THREE.InstancedMesh(g, m.ped, pts.length), M = new THREE.Matrix4();
    pts.forEach(([x, z], i) => { M.makeTranslation(x + 0.3 - 0.3, PLENUM + 0.275, z); im.setMatrixAt(i, M); });
    im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im;
  }, []);
  const heads = useMemo(() => {
    const pts = []; for (let x = -3.9; x <= 3.9; x += 0.6) for (let z = C_END - 0.6; z >= SR_END + 0.3; z -= 0.6) pts.push([x, z]);
    const g = bevelBox(0.09, 0.012, 0.09, 0.003, 2), im = new THREE.InstancedMesh(g, m.ped, pts.length), M = new THREE.Matrix4();
    pts.forEach(([x, z], i) => { M.makeTranslation(x, -0.036, z); im.setMatrixAt(i, M); });
    im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im;
  }, []);
  return (
    <group>
      {parts.map((q, i) => (
        <group key={i}>
          <mesh position={[q.x, 0, q.z]} rotation={[-Math.PI / 2, 0, 0]} material={mtl[i]}><planeGeometry args={[q.w, q.d]} /></mesh>
          {/* the tiles' galvanised undersides */}
          <mesh position={[q.x, -0.03, q.z]} rotation={[Math.PI / 2, 0, 0]} material={m.pan}><planeGeometry args={[q.w, q.d]} /></mesh>
        </group>
      ))}
      {/* the hole's four tile edges (30 mm) */}
      <B s={[0.6, 0.03, 0.006]} p={[0, -0.015, HOLE.z1 - 0.003]} m={m.pan} />
      <B s={[0.6, 0.03, 0.006]} p={[0, -0.015, HOLE.z0 + 0.003]} m={m.pan} />
      <B s={[0.006, 0.03, 0.6]} p={[HOLE.x0 - 0.003, -0.015, (HOLE.z0 + HOLE.z1) / 2]} m={m.pan} />
      <B s={[0.006, 0.03, 0.6]} p={[HOLE.x1 + 0.003, -0.015, (HOLE.z0 + HOLE.z1) / 2]} m={m.pan} />
      <primitive object={peds} />
      <primitive object={heads} />
      {/* the plenum's slab and its walls */}
      <P w={8} h={12.5} p={[0, PLENUM, (C_END + SR_END) / 2]} r={[-Math.PI / 2, 0, 0]} m={m.slab} />
      {/* the lifted tile, leant against the left rack row */}
      <B s={[0.6, 0.6, 0.03]} p={[-AISLE + 0.06, 0.3, HOLE.z0 - 0.45]} r={[0, Math.PI / 2, -0.1]} m={useMemo(() => floorMat(true, 0.6, 0.6), [])} bev={0.004} />
      {/* the tile lifter (two suction cups on a handle) lying beside the hole */}
      <group position={[0.55, 0, HOLE.z0 - 0.2]} rotation={[0, 0.5, 0]}>
        {[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 0.018, 0]} material={std("#2B2F35", 0.5, 0)}><cylinderGeometry args={[0.055, 0.06, 0.036, 48]} /></mesh>)}
        <B s={[0.2, 0.02, 0.03]} p={[0, 0.06, 0]} m={std("#D24A2A", 0.5, 0)} bev={0.008} />
      </group>
    </group>
  );
};
// two rows of racks with their fronts on the cold aisle
const Racks = () => {
  const m = mats();
  const fronts = useMemo(() => [0, 1, 2, 3].map((v) => new THREE.MeshStandardMaterial({ map: rackFront(v), roughness: 0.55, metalness: 0.3, emissive: "#FFFFFF", emissiveMap: rackFront(v), emissiveIntensity: 0.04 })), []);
  const back = useMemo(() => new THREE.MeshStandardMaterial({ map: rackBack(), roughness: 0.6 }), []);
  const rows = [];
  for (const side of [-1, 1]) for (let i = 0; i < RACK_N; i++) rows.push({ side, i, z: RACK_Z0 - RACK_W / 2 - i * RACK_W, v: (i * 7 + (side > 0 ? 3 : 0)) % 4 });
  return (
    <group>
      {rows.map((r, k) => {
        const xc = r.side * (AISLE + RACK_D / 2);
        return (
          <group key={k}>
            <B s={[RACK_D, RACK_H, RACK_W - 0.006]} p={[xc, RACK_H / 2, r.z]} m={m.rack} bev={0.006} />
            <mesh position={[r.side * (AISLE - 0.004), RACK_H / 2, r.z]} rotation={[0, r.side > 0 ? -Math.PI / 2 : Math.PI / 2, 0]} material={fronts[r.v]}><planeGeometry args={[RACK_W - 0.03, RACK_H - 0.04]} /></mesh>
            <mesh position={[r.side * (AISLE + RACK_D + 0.004), RACK_H / 2, r.z]} rotation={[0, r.side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]} material={back}><planeGeometry args={[RACK_W - 0.03, RACK_H - 0.04]} /></mesh>
          </group>
        );
      })}
      {/* the overhead ladder trays above each row with yellow fibre raceway on the aisle side */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <B s={[0.3, 0.04, 11.2]} p={[s * (AISLE + 0.5), 2.45, RACK_Z0 - 5.4]} m={m.wire} />
          <B s={[0.12, 0.1, 11.2]} p={[s * (AISLE + 0.12), 2.35, RACK_Z0 - 5.4]} m={std("#E3B92B", 0.5, 0.05)} bev={0.01} />
        </group>
      ))}
    </group>
  );
};
// the room's shell (walls, ceiling with LED strips over the aisle)
const ServerShell = () => {
  const m = mats();
  const zc = (C_END + SR_END) / 2, L = C_END - SR_END;
  const strip = useMemo(() => new THREE.MeshBasicMaterial({ color: "#EAF2FF", toneMapped: false }), []);
  return (
    <group>
      <P w={8} h={L} p={[0, 3.0, zc]} r={[Math.PI / 2, 0, 0]} m={m.ceilL} ns />
      <P w={L} h={3.6} p={[-4, 1.2, zc]} r={[0, Math.PI / 2, 0]} m={m.wall} ns />
      <P w={L} h={3.6} p={[4, 1.2, zc]} r={[0, -Math.PI / 2, 0]} m={m.wall} ns />
      <P w={8} h={3.6} p={[0, 1.2, SR_END]} m={m.wall} ns />
      <P w={8} h={3.6} p={[0, 1.2, C_END - 0.002]} r={[0, Math.PI, 0]} m={m.wallS} ns />
      {[-0.35, 0.35].map((x) => <P key={x} w={0.08} h={L - 1} p={[x, 2.99, zc]} r={[Math.PI / 2, 0, 0]} m={strip} ns />)}
      {/* a CRAC unit against the far wall */}
      <B s={[2.2, 2.1, 0.9]} p={[2.6, 1.05, SR_END + 0.5]} m={grain("Metal009", [2, 2], "#D9DCDF", { rough: 0.5, metal: 0.3 })} bev={0.01} />
      <B s={[1.8, 0.5, 0.02]} p={[2.6, 1.6, SR_END + 0.96]} m={std("#2A2E35", 0.6, 0.2)} />
    </group>
  );
};
// the KVM console: a 1U tray pulled out of the right row (rack 2), its LCD lid open toward the aisle; q = the alert (0..1)
export const KvmConsole = ({ q }) => {
  const scr = useMemo(() => [0, 1, 2, 3, 4, 5, 6].map((i) => new THREE.MeshBasicMaterial({ map: kvmScreen(i / 6), toneMapped: false })), []);
  const mt = mats();
  const k = Math.round(q * 6);
  return (
    <group position={[KVM.x, KVM.y, KVM.z]}>
      {/* the slide rails and the tray (keyboard + touchpad), out 0.42 m toward −x */}
      <B s={[0.44, 0.03, 0.46]} p={[-0.22, 0, 0]} m={std("#1A1D22", 0.5, 0.4)} bev={0.004} />
      <B s={[0.3, 0.006, 0.42]} p={[-0.25, 0.018, 0]} m={std("#2B3038", 0.6, 0.2)} />
      <mesh position={[-0.25, 0.0215, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} material={kbMat()}><planeGeometry args={[0.4, 0.14]} /></mesh>
      <mesh position={[-0.37, 0.0215, 0]} rotation={[-Math.PI / 2, 0, 0]} material={std("#30353D", 0.35, 0.1)}><planeGeometry args={[0.07, 0.1]} /></mesh>
      {/* the lid hinged at the tray's back edge (x = 0), opened 100° and tilted back toward the aisle */}
      <group position={[-0.1, 0.016, 0]} rotation={[0, 0, (-8 * Math.PI) / 180]}>
        <B s={[0.016, 0.35, 0.46]} p={[0.008, 0.175, 0]} m={std("#15181C", 0.45, 0.4)} bev={0.004} />
        <mesh position={[-0.0005, 0.178, 0]} rotation={[0, -Math.PI / 2, 0]} material={scr[k]}><planeGeometry args={[0.44, 0.33]} /></mesh>
      </group>
      <B s={[0.02, 0.012, 0.46]} p={[0.0, -0.02, 0]} m={mt.ped} />
    </group>
  );
};
// ── the cable tray in the plenum: a wire basket under the aisle (x = 0) with fibre trunks; LIGHT PULSES travel along them ─────────
//   Each cable is a TubeGeometry along z (64 segments); its pulse sleeve is a slightly fatter tube with an additive shader whose
//   brightness is a train of Gaussians in the tube's length coordinate (uv.x), moved by the uniform `ph` (a pure function of f).
const TRAY_Z0 = C_END - 0.4, TRAY_Z1 = SR_END + 0.3;
export const cableCurve = (i) => {
  const x0 = -0.11 + (i % 6) * 0.044, y0 = TRAY_Y + 0.02 + Math.floor(i / 6) * 0.022;
  const pts = []; for (let k = 0; k <= 12; k++) { const z = TRAY_Z0 + (TRAY_Z1 - TRAY_Z0) * (k / 12); pts.push(new THREE.Vector3(x0 + 0.012 * Math.sin(k * 1.3 + i), y0 + 0.004 * Math.sin(k * 0.9 + i * 2), z)); }
  return new THREE.CatmullRomCurve3(pts);
};
const pulseMat = (color) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { ph: { value: 0 }, col: { value: new THREE.Color(color) }, k: { value: 1 }, seed: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
  fragmentShader: "uniform float ph; uniform vec3 col; uniform float k; uniform float seed; varying vec2 vUv; void main(){ float s=0.0; for(int i=0;i<4;i++){ float c=fract(ph*0.9+seed+float(i)*0.25); float d=(vUv.x-c)*26.0; s+=exp(-d*d); } gl_FragColor=vec4(col*s*k*2.2, s*k); }",
});
export const CableTray = ({ f, redFrom = 1e9 }) => {
  const m = mats();
  const cables = useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const c = cableCurve(i), r = i % 4 === 0 ? 0.009 : 0.006;
    return { geo: new THREE.TubeGeometry(c, 96, r, 12, false), sleeve: new THREE.TubeGeometry(c, 96, r * 1.35, 12, false), mat: std(i % 3 === 0 ? "#E5C12C" : i % 3 === 1 ? "#33B5C9" : "#E06C2A", 0.45, 0.0), pm: pulseMat(i % 3 === 0 ? "#FFF1C0" : "#BFE6FF") };
  }), []);
  const wires = useMemo(() => {
    const L = TRAY_Z0 - TRAY_Z1, zc = (TRAY_Z0 + TRAY_Z1) / 2, out = [];
    for (let z = TRAY_Z0; z > TRAY_Z1; z -= 0.1) out.push([0, TRAY_Y, z, 0.3, 0.004, 0.004]);
    for (const x of [-0.15, -0.075, 0, 0.075, 0.15]) out.push([x, TRAY_Y, zc, 0.004, 0.004, L]);
    for (const x of [-0.15, 0.15]) for (const y of [0.05, 0.1]) out.push([x, TRAY_Y + y, zc, 0.004, 0.004, L]);
    return out;
  }, []);
  const red = f >= redFrom;
  return (
    <group>
      {wires.map((w, i) => <mesh key={i} position={[w[0], w[1], w[2]]} material={m.wire}><boxGeometry args={[w[3], w[4], w[5]]} /></mesh>)}
      {cables.map((c, i) => {
        c.pm.uniforms.ph.value = (f * 0.018) % 1; c.pm.uniforms.seed.value = rnd(i * 3.7);
        c.pm.uniforms.col.value.set(red && i % 4 === 1 ? "#FF3A4A" : i % 3 === 0 ? "#FFF1C0" : "#BFE6FF");
        return (
          <group key={i}>
            <mesh geometry={c.geo} material={c.mat} />
            <mesh geometry={c.sleeve} material={c.pm} userData={{ noShadow: true }} renderOrder={3} />
          </group>
        );
      })}
    </group>
  );
};

// ── the whole place ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const DataPathSet = ({ f, t, kvmQ, trayRed }) => (
  <group>
    <Lobby />
    <DeskCalendar f={f} t={t} />
    <Corridor />
    <OpenOffice />
    <ServerShell />
    <RaisedFloor />
    <Racks />
    <KvmConsole q={kvmQ} />
    <CableTray f={f} redFrom={trayRed} />
  </group>
);
// the place's own practical lights (rendered only while a station of it is mounted — the station gates them)
export const DataPathLights = ({ zone }) => (
  <group>
    {zone === "lobby" && <>
      <pointLight position={[1.95, 1.95, 1.2]} color="#FFC98A" intensity={4.5} distance={5} decay={2} />
      <pointLight position={[0.2, 2.7, 1.4]} color="#E8F0FF" intensity={3} distance={6} decay={2} />
      <pointLight position={[0.0, 2.7, 3.6]} color="#E8F0FF" intensity={4} distance={7} decay={2} />
      <pointLight position={[1.95, 1.95, 3.2]} color="#FFC98A" intensity={2.4} distance={5} decay={2} />
      <pointLight position={[0, 2.6, -3.0]} color="#EAF1FF" intensity={3} distance={7} decay={2} />
      <pointLight position={[0, 2.6, -9.0]} color="#EAF1FF" intensity={3} distance={7} decay={2} />
      <pointLight position={[0, 2.6, -15.0]} color="#EAF1FF" intensity={2.6} distance={7} decay={2} />
      <pointLight position={[0, 2.2, -21.0]} color="#CFE0FF" intensity={3} distance={8} decay={2} />
    </>}
    {zone === "server" && <>
      <pointLight position={[0, 2.6, -18.6]} color="#E6EFFF" intensity={3.2} distance={6} decay={2} />
      <pointLight position={[0, 2.6, -23.0]} color="#E6EFFF" intensity={3.2} distance={6} decay={2} />
      <pointLight position={[0, 2.6, -27.5]} color="#E6EFFF" intensity={2.6} distance={6} decay={2} />
      <pointLight position={[0.35, 1.3, -19.3]} color="#9CC4FF" intensity={0.5} distance={1.5} decay={2} />
      <pointLight position={[0, -0.5, -22.5]} color="#5E8FD8" intensity={0.35} distance={4} decay={2} />
      <pointLight position={[0, -0.5, -26.5]} color="#5E8FD8" intensity={0.3} distance={4} decay={2} />
      <pointLight position={[0, -0.45, -20.3]} color="#BFD6FF" intensity={0.25} distance={2} decay={2} />
    </>}
  </group>
);
