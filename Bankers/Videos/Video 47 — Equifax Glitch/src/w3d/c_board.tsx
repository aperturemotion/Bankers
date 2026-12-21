// @ts-nocheck
// ★ V41 builder C — THE BOARDROOM (the set of `plan` and `catch`; origin [800, 0, 0]). Metres, floor y 0, the back wall's face at z = WALLZ,
//   the camera side toward +z. A foundation boardroom at night: a long walnut table with a bevelled top on two pedestals, three empty
//   navy-leather high-back chairs on its far side, brass name plates SUSIE / HOWARD / PETER before them, the stack of BERKSHIRE HATHAWAY
//   share certificates on the near side; walnut raised-panel walls, two tall windows onto the blue night city (left), brass sconces and
//   two credenza lamps (the warm practicals), a navy carpet. In the back wall's panelling: the WALL VAULT — a polished steel door in a heavy
//   frame, three brass key locks in a row (engraved SUSIE / HOWARD / PETER) with their keys, a spoked handle, chrome bolts across the
//   door-frame gaps, and at the top a glass-fronted brass TIME LOCK: three 72-hour movements and a row of date wheels (month, day, year).
//   Every animated state is a pure function of the story frame f (both stations mount the same room; only one draws at a time).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { std, ease, clamp01 } from "./kit";
import { WIN, wAt } from "./windows";
import { ShadeLayer } from "./c_fshade";
import { walnutTex, brushedTex, carpetTex, cityTex, brassPlainTex } from "./c_btex";
// rev 1 (Timur's notes, 2026-12-02): the plates, the case, the chairs, the credenzas, the sconces and the vault are new modules
import { NamePlate, PLATE } from "./c_plate41";
import { CaseStack } from "./c_case41";
import { ExecChair } from "./c_chair41";
import { Credenza41, Books, CarriageClock, FramedEngraving, Sconce41 } from "./c_decor41";
import { Vault, DOOR, DZ, DOOR_OPEN, DP, MC, TL_MID, FRAME_FRONT, wheelState as wheelState41 } from "./c_vault41";
export { DOOR, DZ, DP, MC, TL_MID };

export const BOARD_O = [800, 0, 0];
export const WALLZ = -2.6, LEFTX = -4.2, RIGHTX = 4.2, CEIL = 3.3;
export const TY = 0.76, TZ = -0.55, TW = 4.6, TD = 1.3, TT = 0.055;          // the table: top surface y, centre z, length, depth, thickness
export const SEATS = [-0.62, 0, 0.62];                                         // the three chairs / plates / locks (x)
export const NAMES = ["SUSIE", "HOWARD", "PETER"];
export const CHAIR_Z = -1.68, PLATE_Z = -0.98;
// the certificate stack: footprint 0.30 × 0.20, a 12-mm sliver (0.5 %) under a 130-mm block (99.5 %)
export const STK = { x: -0.2, z: -0.4, w: 0.3, d: 0.2, hs: 0.0024, hb: 0.13, band: 0.0006, slide: 0.36, ry: 0.8 };   // ry: the stack is turned toward the room (its band faces the camera)
export const STK_TOP = TY + STK.hs + STK.band + STK.hb;                         // the top certificate's height
// the vault (c_vault41.tsx): the door's face at DZ, the time lock's DATE plate (DP) and movements' case (MC) above it

// ── the timeline (story frames, from the words) ───────────────────────────────────────────────────────────────────────────────
export const TB = () => {
  const p = WIN().plan, c = WIN().catch;
  const pct = wAt("99.5%", p.start), charity = wAt("charity,", pct);
  const names = [wAt("susie,", charity), wAt("howard", charity), wAt("peter.", charity)];
  const agree = wAt("agree", c.start), gift = wAt("gift.", agree);
  const date = wAt("December 31, 2034.", gift);   // one token 872–947 in take.ts; the transcriber's split (fw_words.json): December 872,
  //   thirty-first 882, twenty 899, thirty-four 917 — the wheels land on those fractions of the token
  const de = WIN().catch.end;
  return {
    p, c, pct, charity, names, agree, gift, date,
    slide: [pct + 8, charity + 12],
    keys: [agree - 2, agree + 10], spin: [agree + 12, gift + 12], bolts: [agree + 18, gift + 16],
    month: [date - 4, date + 8], day: [date + 6, date + 18], year: [date + 25, date + 44], dateEnd: de,
  };
};

// ── shared geometry helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
export const rbox = (w, h, d, r = 0.01, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
const RB = ({ args, m, ...p }) => { const g = useMemo(() => rbox(...args), [args.join(",")]); return <mesh geometry={g} material={m} {...p} />; };

const useMats = () => useMemo(() => {
  const wal = walnutTex("a", "#4B3022", 2, 1);
  return {
    walnut: new THREE.MeshPhysicalMaterial({ map: wal, color: "#C9B2A2", roughness: 0.32, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.18, envMapIntensity: 0.5 }),
    panel: new THREE.MeshStandardMaterial({ map: walnutTex("p", "#3E281C", 1, 2), color: "#A99A92", roughness: 0.48, envMapIntensity: 0.3 }),
    panelDk: new THREE.MeshStandardMaterial({ map: walnutTex("q", "#33211A", 3, 1), color: "#8E8078", roughness: 0.55, envMapIntensity: 0.25 }),
    chrome: std("#D6DEE8", 0.16, 1.0, { envMapIntensity: 1.1 }),
    blackSteel: std("#1A1F28", 0.45, 0.6),
    carpet: new THREE.MeshStandardMaterial({ map: carpetTex(10, 8), roughness: 0.95, envMapIntensity: 0.1 }),
    ceil: std("#1C2A40", 0.9, 0, { envMapIntensity: 0.1 }),
    brass: new THREE.MeshStandardMaterial({ map: brassPlainTex(), color: "#E8D2A0", roughness: 0.3, metalness: 0.95, envMapIntensity: 1.0 }),
    brassDk: std("#9C7A3C", 0.35, 0.95),
    steelDoor: new THREE.MeshStandardMaterial({ map: brushedTex(2, 2), color: "#B4C0D0", roughness: 0.36, metalness: 0.55, envMapIntensity: 0.75 }),   // rev 1: less mirror, more diffuse: the key's shadows read on it
    steelFrame: new THREE.MeshStandardMaterial({ map: brushedTex(1, 3), color: "#8D99A9", roughness: 0.36, metalness: 0.65, envMapIntensity: 0.8 }),
    jamb: std("#151A22", 0.6, 0.5),
    glass: new THREE.MeshPhysicalMaterial({ color: "#BFD6F2", transparent: true, opacity: 0.1, roughness: 0.04, metalness: 0, depthWrite: false, envMapIntensity: 1.4, side: THREE.DoubleSide }),
    winGlass: new THREE.MeshPhysicalMaterial({ color: "#7FA6DA", transparent: true, opacity: 0.12, roughness: 0.05, depthWrite: false, envMapIntensity: 1.2, side: THREE.DoubleSide }),
    bronze: std("#3A3128", 0.45, 0.7),
    shade: new THREE.MeshStandardMaterial({ color: "#F2DDB8", emissive: "#FFC27A", emissiveIntensity: 0.9, roughness: 0.8, side: THREE.DoubleSide }),
    bulb: new THREE.MeshStandardMaterial({ color: "#FFE6BA", emissive: "#FFD08A", emissiveIntensity: 2.4 }),
    paper: std("#EEE8D6", 0.85, 0),
    ink: std("#111111", 0.5, 0.1),
    city: new THREE.MeshBasicMaterial({ map: cityTex(), fog: true }),
  };
}, []);

// ── the room shell: carpet, raised-panel walnut walls (the vault's opening left in the back wall), the windows, the ceiling ──────────
const PANELS_UP = [[-4.05, -3.15], [-3.0, -2.1], [-1.95, -0.92], [0.92, 1.95], [2.1, 3.0], [3.15, 4.05]];
const PANELS_LO = [[-4.05, -3.15], [-3.0, -2.1], [-1.95, -1.05], [-0.9, 0.9], [1.05, 1.95], [2.1, 3.0], [3.15, 4.05]];
const Shell = ({ M }) => {
  const field = useMemo(() => {
    const parts = [];
    const add = (x0, x1, y0, y1) => { const g = rbox(x1 - x0, y1 - y0, 0.03, 0.012, 2); g.translate((x0 + x1) / 2, (y0 + y1) / 2, WALLZ + 0.015); parts.push(g); };
    PANELS_UP.forEach(([a, b]) => add(a + 0.05, b - 0.05, 1.12, 2.92));
    PANELS_LO.forEach(([a, b]) => add(a + 0.05, b - 0.05, 0.22, 0.86));
    return mergeGeometries(parts);
  }, []);
  const mould = useMemo(() => {
    const parts = [];
    const bar = (x0, x1, y, h, d) => { const g = rbox(x1 - x0, h, d, Math.min(0.01, h / 2 - 0.001), 2); g.translate((x0 + x1) / 2, y, WALLZ + d / 2); parts.push(g); };
    bar(LEFTX, RIGHTX, 0.07, 0.14, 0.035);                    // skirting
    bar(LEFTX, DOOR_OPEN.x0 - 0.02, 0.97, 0.07, 0.05); bar(DOOR_OPEN.x1 + 0.02, RIGHTX, 0.97, 0.07, 0.05);   // dado rail (the vault frame interrupts it)
    bar(-0.9, 0.9, 0.97, 0.07, 0.05);
    bar(LEFTX, RIGHTX, 3.05, 0.1, 0.06);                      // picture rail
    bar(LEFTX, RIGHTX, CEIL - 0.07, 0.14, 0.12);              // crown
    return mergeGeometries(parts);
  }, []);
  const o = DOOR_OPEN;
  const wb = (x0, x1, y0, y1, k) => <mesh key={k} position={[(x0 + x1) / 2, (y0 + y1) / 2, WALLZ - 0.1]} material={M.panelDk}><boxGeometry args={[x1 - x0, y1 - y0, 0.2]} /></mesh>;
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0.7]} material={M.carpet}><planeGeometry args={[RIGHTX - LEFTX, 6.6]} /></mesh>
      {/* the back wall, open where the vault frame sits */}
      {wb(LEFTX, o.x0, 0, CEIL, "l")}{wb(o.x1, RIGHTX, 0, CEIL, "r")}{wb(o.x0, o.x1, 0, o.y0, "b")}{wb(o.x0, o.x1, o.y1, CEIL, "t")}
      <mesh geometry={field} material={M.panel} />
      <mesh geometry={mould} material={M.walnut} />
      {/* the right wall (plain panelling), the ceiling — neither casts (the key comes from the upper left, through the room) */}
      <mesh position={[RIGHTX + 0.1, CEIL / 2, 0.7]} material={M.panelDk} userData={{ noShadow: true }}><boxGeometry args={[0.2, CEIL, 6.6]} /></mesh>
      <mesh position={[0, CEIL + 0.05, 0.7]} material={M.ceil} userData={{ noShadow: true }}><boxGeometry args={[RIGHTX - LEFTX + 0.4, 0.1, 6.6]} /></mesh>
      <LeftWall M={M} />
    </group>
  );
};
const WINS = [[-2.1, -0.7], [0.4, 1.8]];   // window openings in the left wall (z ranges), sill 0.55, head 2.85
const LeftWall = ({ M }) => {
  const y0 = 0.55, y1 = 2.85, X = LEFTX;
  const seg = [];
  let z = WALLZ;
  WINS.forEach(([a, b], i) => { seg.push([z, a]); z = b; });
  seg.push([z, 4.0]);
  return (
    <group>
      {seg.map(([a, b], i) => <mesh key={"s" + i} position={[X - 0.1, CEIL / 2, (a + b) / 2]} material={M.panelDk} userData={{ noShadow: true }}><boxGeometry args={[0.2, CEIL, b - a]} /></mesh>)}
      {WINS.map(([a, b], i) => (
        <group key={i}>
          <mesh position={[X - 0.1, y0 / 2, (a + b) / 2]} material={M.panelDk} userData={{ noShadow: true }}><boxGeometry args={[0.2, y0, b - a]} /></mesh>
          <mesh position={[X - 0.1, (y1 + CEIL) / 2, (a + b) / 2]} material={M.panelDk} userData={{ noShadow: true }}><boxGeometry args={[0.2, CEIL - y1, b - a]} /></mesh>
          {/* bronze frame, mullion and transom, the sill */}
          {[a + 0.03, b - 0.03, (a + b) / 2].map((zz, k) => <mesh key={k} position={[X - 0.05, (y0 + y1) / 2, zz]} material={M.bronze} userData={{ noShadow: true }}><boxGeometry args={[0.08, y1 - y0, 0.05]} /></mesh>)}
          {[y0 + 0.03, y1 - 0.03, 2.05].map((yy, k) => <mesh key={"h" + k} position={[X - 0.05, yy, (a + b) / 2]} material={M.bronze} userData={{ noShadow: true }}><boxGeometry args={[0.08, 0.05, b - a]} /></mesh>)}
          <mesh position={[X + 0.06, y0 - 0.02, (a + b) / 2]} material={M.walnut} userData={{ noShadow: true }}><boxGeometry args={[0.2, 0.04, b - a + 0.1]} /></mesh>
          <mesh position={[X - 0.07, (y0 + y1) / 2, (a + b) / 2]} rotation-y={Math.PI / 2} material={M.winGlass} userData={{ noShadow: true }}><planeGeometry args={[b - a, y1 - y0]} /></mesh>
        </group>
      ))}
      {/* the night city across the river, inside the fog */}
      <mesh position={[-34, 9, 2]} rotation-y={Math.PI / 2} material={M.city} userData={{ noShadow: true }}><planeGeometry args={[90, 26]} /></mesh>
    </group>
  );
};

// ── the table, the chairs, the credenzas and lamps, the sconces ──────────────────────────────────────────────────────────────────
const Table = ({ M }) => (
  <group>
    <RB args={[TW, TT, TD, 0.022, 4]} m={M.walnut} position={[0, TY - TT / 2, TZ]} />
    {/* the apron under the top, set back 6 cm */}
    <RB args={[TW - 0.3, 0.09, TD - 0.26, 0.01]} m={M.panelDk} position={[0, TY - TT - 0.045, TZ]} />
    {/* two pedestals on plinths */}
    {[-1.35, 1.35].map((x, i) => (
      <group key={i} position={[x, 0, TZ]}>
        <RB args={[0.5, TY - TT - 0.12, 0.7, 0.02]} m={M.walnut} position={[0, (TY - TT - 0.12) / 2 + 0.06, 0]} />
        <RB args={[0.6, 0.07, 0.82, 0.015]} m={M.panelDk} position={[0, 0.035, 0]} />
        <RB args={[0.4, 0.42, 0.012, 0.004]} m={M.panelDk} position={[0, 0.4, 0.356]} />
      </group>
    ))}
  </group>
);
const Lamp = ({ M, p }) => (
  <group position={p}>
    <mesh position={[0, 0.02, 0]} material={M.brass}><cylinderGeometry args={[0.09, 0.1, 0.04, 32]} /></mesh>
    <mesh position={[0, 0.25, 0]} material={M.brass}><cylinderGeometry args={[0.014, 0.014, 0.42, 16]} /></mesh>
    <mesh position={[0, 0.17, 0]} material={M.brass}><sphereGeometry args={[0.05, 24, 16]} /></mesh>
    <mesh position={[0, 0.5, 0]} material={M.shade} userData={{ noShadow: true }}><cylinderGeometry args={[0.13, 0.19, 0.24, 40, 1, true]} /></mesh>
    <mesh position={[0, 0.44, 0]} material={M.bulb} userData={{ noShadow: true }}><sphereGeometry args={[0.035, 16, 12]} /></mesh>
    <pointLight position={[0, 0.42, 0.05]} intensity={1.1} distance={3.2} decay={2} color="#FFC487" />
  </group>
);
// ── the name plates: the shared executive NamePlate (c_plate41.tsx); each one's cut letters light on its name ───────────────────────
export const plateGlow = (f) => TB().names.map((n) => ease(f, n - 2, n + 6));   // ~8 f ramp, then held

// the date drums' positions (c_vault41.wheelState on this film's words)
export const wheelState = (f) => wheelState41(f, TB());

// ── fake contact shadows (the junctions a real key + sky would darken) ─────────────────────────────────────────────────────────────
const CRED = [[-3.7, -1.95], [1.95, 3.7]];
const Contacts = () => (
  <ShadeLayer build={(s) => {
    // the wall's foot along the carpet; the credenzas on the carpet and the objects on their tops
    s.edge([0, 0.002, WALLZ + 0.04], [1, 0, 0], [0, 0, 1], RIGHTX - LEFTX, 0.5, 0.5);
    CRED.forEach(([a, b]) => s.floor("rect", [(a + b) / 2 + 0.03, 0.003, WALLZ + 0.29], b - a + 0.12, 0.6, 0, 0.55));
    s.floor("rect", [-2.3 + 0.02, 0.7405, WALLZ + 0.38], 0.42, 0.27, 0, 0.45);          // the books (left)
    s.floor("rect", [3.24 + 0.02, 0.7405, WALLZ + 0.38], 0.42, 0.27, 0, 0.45);          // the books (right)
    s.floor("blob", [2.3 + 0.015, 0.7405, WALLZ + 0.31], 0.2, 0.16, 0, 0.5);            // the carriage clock
    s.floor("rect", [-3.35 + 0.02, 0.7405, WALLZ + 0.3], 0.28, 0.2, 0, 0.4);            // the easel
    // the table's pedestals and the chairs' bases on the carpet
    [-1.35, 1.35].forEach((x) => s.floor("rect", [x + 0.06, 0.003, TZ - 0.05], 0.85, 1.05, 0, 0.6));
    SEATS.forEach((x) => s.floor("blob", [x + 0.05, 0.003, CHAIR_Z - 0.04], 1.0, 1.0, 0, 0.62));
    // under the table top: its own shadow on the carpet (the key is high; the dark pool under a table)
    s.floor("rect", [0.15, 0.002, TZ - 0.1], TW + 0.2, TD + 0.25, 0, 0.42);
    // the name plates' bases on the table (felt pads: a soft dark footprint, leaning away from the key)
    SEATS.forEach((x) => s.floor("rect", [x + 0.015, TY + 0.0006, PLATE_Z - 0.012], PLATE.W + 0.05, PLATE.D + 0.05, 0, 0.62));
    // the vault frame's junction with the panelling (all four sides)
    const o = DOOR_OPEN;
    s.edge([0, o.y0 - 0.001, WALLZ + 0.032], [1, 0, 0], [0, -1, 0], o.x1 - o.x0 + 0.08, 0.1, 0.55);
    s.edge([0, o.y1 + 0.001, WALLZ + 0.032], [1, 0, 0], [0, 1, 0], o.x1 - o.x0 + 0.08, 0.06, 0.45);
    s.edge([o.x0 - 0.001, (o.y0 + o.y1) / 2, WALLZ + 0.032], [0, 1, 0], [-1, 0, 0], o.y1 - o.y0, 0.07, 0.45);
    s.edge([o.x1 + 0.001, (o.y0 + o.y1) / 2, WALLZ + 0.032], [0, 1, 0], [1, 0, 0], o.y1 - o.y0, 0.1, 0.55);
  }} />
);

// a spot light aimed at a local point (its target is part of the scene, so it follows the station's origin)
const SpotAt = ({ p, t, ...rest }) => {
  const tgt = useMemo(() => new THREE.Object3D(), []);
  tgt.position.set(t[0], t[1], t[2]);
  return (<><primitive object={tgt} /><spotLight position={p} target={tgt} decay={2} {...rest} /></>);
};
// ── the whole room ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const Board = ({ f }) => {
  const M = useMats();
  const t = TB();
  const lit = plateGlow(f);
  const credZ = WALLZ + 0.04 + 0.46;   // the credenzas' front
  return (
    <group>
      <Shell M={M} />
      <Table M={M} />
      {SEATS.map((x, i) => <ExecChair key={i} walnut={M.walnut} x={x} z={CHAIR_Z} />)}
      {SEATS.map((x, i) => <NamePlate key={"n" + i} name={NAMES[i]} glow={lit[i]} position={[x, TY, PLATE_Z]} />)}
      {/* the recessed downlights over the three places (fittings only: no pools — Timur: the plates themselves glow) */}
      {SEATS.map((x, i) => (
        <group key={"d" + i} position={[x, CEIL - 0.002, PLATE_Z + 0.2]}>
          <mesh rotation-x={Math.PI / 2} material={M.brassDk} userData={{ noShadow: true }}><torusGeometry args={[0.07, 0.008, 8, 32]} /></mesh>
        </group>
      ))}
      <CaseStack f={f} x={STK.x} z={STK.z} ry={STK.ry} ty={TY} certTop={STK_TOP} slide={t.slide} dist={0.38} />
      <Vault M={M} f={f} t={t} />
      <Credenza41 walnut={M.walnut} walnutDk={M.panelDk} x0={-3.7} x1={-1.95} wallZ={WALLZ}>
        <Books x0={-2.5} y={0.74} zf={credZ - 0.03} n={9} seed={0} />
        <FramedEngraving p={[-3.35, 0.74, WALLZ + 0.3]} ry={0.25} />
      </Credenza41>
      <Credenza41 walnut={M.walnut} walnutDk={M.panelDk} x0={1.95} x1={3.7} wallZ={WALLZ}>
        <CarriageClock p={[2.3, 0.74, WALLZ + 0.3]} ry={-0.3} />
        <Books x0={3.05} y={0.74} zf={credZ - 0.03} n={9} seed={4} />
      </Credenza41>
      <Lamp M={M} p={[-2.75, 0.74, WALLZ + 0.28]} />
      <Lamp M={M} p={[2.75, 0.74, WALLZ + 0.28]} />
      <Sconce41 x={-1.43} y={1.98} z0={WALLZ + 0.03} />
      <Sconce41 x={1.43} y={1.98} z0={WALLZ + 0.03} />
      <Contacts />
      {/* a cool moon-blue spill through the windows across the carpet and the table's left end */}
      <SpotAt p={[LEFTX - 1.5, 3.6, -0.2]} t={[0, 0.7, -0.6]} angle={0.7} penumbra={0.9} intensity={6} distance={9} color="#8FB4EA" />
    </group>
  );
};
