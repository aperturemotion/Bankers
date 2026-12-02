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
import { std, ease, clamp01, Glow } from "./kit";
import { WIN, wAt } from "./windows";
import { ShadeLayer, MovingBlob } from "./c_fshade";
import { walnutTex, brushedTex, leatherTex, carpetTex, cityTex, certTex, edgesTex, bandTex, sliverBandTex, namePlateTex, lockPlateTex, legendTex, dialTex, wheelTex, brassPlainTex } from "./c_btex";

export const BOARD_O = [800, 0, 0];
export const WALLZ = -2.6, LEFTX = -4.2, RIGHTX = 4.2, CEIL = 3.3;
export const TY = 0.76, TZ = -0.55, TW = 4.6, TD = 1.3, TT = 0.055;          // the table: top surface y, centre z, length, depth, thickness
export const SEATS = [-0.62, 0, 0.62];                                         // the three chairs / plates / locks (x)
export const NAMES = ["SUSIE", "HOWARD", "PETER"];
export const CHAIR_Z = -1.68, PLATE_Z = -0.98;
// the certificate stack: footprint 0.30 × 0.20, a 12-mm sliver (0.5 %) under a 130-mm block (99.5 %)
export const STK = { x: -0.2, z: -0.4, w: 0.3, d: 0.2, hs: 0.0024, hb: 0.13, band: 0.0006, slide: 0.36, ry: 0.8 };   // ry: the stack is turned toward the room (its band faces the camera)
export const STK_TOP = TY + STK.hs + STK.band + STK.hb;                         // the top certificate's height
// the vault door (front face at DZ), its parts' heights
export const DOOR = { x: 0, y: 1.9, w: 1.24, h: 1.36, t: 0.12 };
export const DZ = WALLZ + 0.05, FRAMEZ = WALLZ + 0.085;
export const LOCK_Y = 1.6, LOCKS = [-0.3, 0, 0.3], LPLATE_Y = 1.49, HANDLE_Y = 1.95;
export const TL = { y: 2.36, w: 0.52, h: 0.36, d: 0.07 };                       // the time lock case (centre y on the door)
export const TL_Z = DZ + TL.d;                                                   // its glass front
export const WHEEL_Y = TL.y - 0.1, WHEEL_R = 0.04;                             // the date wheels' axis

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
const rbox = (w, h, d, r = 0.01, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
const RB = ({ args, m, ...p }) => { const g = useMemo(() => rbox(...args), [args.join(",")]); return <mesh geometry={g} material={m} {...p} />; };

const useMats = () => useMemo(() => {
  const wal = walnutTex("a", "#4B3022", 2, 1);
  return {
    walnut: new THREE.MeshPhysicalMaterial({ map: wal, color: "#C9B2A2", roughness: 0.32, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.18, envMapIntensity: 0.5 }),
    panel: new THREE.MeshStandardMaterial({ map: walnutTex("p", "#3E281C", 1, 2), color: "#A99A92", roughness: 0.48, envMapIntensity: 0.3 }),
    panelDk: new THREE.MeshStandardMaterial({ map: walnutTex("q", "#33211A", 3, 1), color: "#8E8078", roughness: 0.55, envMapIntensity: 0.25 }),
    leather: new THREE.MeshPhysicalMaterial({ map: leatherTex(), color: "#9FB0D0", roughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color("#6A86B8"), clearcoat: 0.25, clearcoatRoughness: 0.5, envMapIntensity: 0.4 }),
    chrome: std("#D6DEE8", 0.16, 1.0, { envMapIntensity: 1.1 }),
    blackSteel: std("#1A1F28", 0.45, 0.6),
    carpet: new THREE.MeshStandardMaterial({ map: carpetTex(10, 8), roughness: 0.95, envMapIntensity: 0.1 }),
    ceil: std("#1C2A40", 0.9, 0, { envMapIntensity: 0.1 }),
    brass: new THREE.MeshStandardMaterial({ map: brassPlainTex(), color: "#E8D2A0", roughness: 0.3, metalness: 0.95, envMapIntensity: 1.0 }),
    brassDk: std("#9C7A3C", 0.35, 0.95),
    steelDoor: new THREE.MeshStandardMaterial({ map: brushedTex(2, 2), color: "#C6D0DC", roughness: 0.27, metalness: 0.88, envMapIntensity: 1.0 }),
    steelFrame: new THREE.MeshStandardMaterial({ map: brushedTex(1, 3), color: "#8D99A9", roughness: 0.34, metalness: 0.85, envMapIntensity: 0.9 }),
    jamb: std("#151A22", 0.6, 0.5),
    glass: new THREE.MeshPhysicalMaterial({ color: "#BFD6F2", transparent: true, opacity: 0.1, roughness: 0.04, metalness: 0, depthWrite: false, envMapIntensity: 1.4, side: THREE.DoubleSide }),
    winGlass: new THREE.MeshPhysicalMaterial({ color: "#7FA6DA", transparent: true, opacity: 0.12, roughness: 0.05, depthWrite: false, envMapIntensity: 1.2, side: THREE.DoubleSide }),
    bronze: std("#3A3128", 0.45, 0.7),
    shade: new THREE.MeshStandardMaterial({ color: "#F2DDB8", emissive: "#FFC27A", emissiveIntensity: 0.9, roughness: 0.8, side: THREE.DoubleSide }),
    bulb: new THREE.MeshStandardMaterial({ color: "#FFE6BA", emissive: "#FFD08A", emissiveIntensity: 2.4 }),
    downOn: new THREE.MeshStandardMaterial({ color: "#FFE6BA", emissive: "#FFC98A", emissiveIntensity: 1.6 }),
    downOff: std("#3A4452", 0.4, 0.6),
    paper: std("#EEE8D6", 0.85, 0),
    ink: std("#111111", 0.5, 0.1),
    city: new THREE.MeshBasicMaterial({ map: cityTex(), fog: true }),
  };
}, []);

// ── the room shell: carpet, raised-panel walnut walls (the vault's opening left in the back wall), the windows, the ceiling ──────────
const PANELS_UP = [[-4.05, -3.15], [-3.0, -2.1], [-1.95, -0.92], [0.92, 1.95], [2.1, 3.0], [3.15, 4.05]];
const PANELS_LO = [[-4.05, -3.15], [-3.0, -2.1], [-1.95, -1.05], [-0.9, 0.9], [1.05, 1.95], [2.1, 3.0], [3.15, 4.05]];
const DOOR_OPEN = { x0: -0.78, x1: 0.78, y0: DOOR.y - DOOR.h / 2 - 0.16, y1: DOOR.y + DOOR.h / 2 + 0.16 };   // the frame's outer edge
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
const Chair = ({ M, x, z, ry = 0 }) => {
  const legs = useMemo(() => {
    const parts = [];
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const g = rbox(0.32, 0.035, 0.05, 0.012, 2); g.translate(0.16, 0, 0); g.rotateY(a); g.translate(0, 0.07, 0); parts.push(g); }
    return mergeGeometries(parts);
  }, []);
  return (
    <group position={[x, 0, z]} rotation-y={ry}>
      {/* the base: five-star, casters, the gas column */}
      <mesh geometry={legs} material={M.chrome} />
      {Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 0.3, 0.03, -Math.sin(a) * 0.3]} material={M.blackSteel}><sphereGeometry args={[0.028, 16, 12]} /></mesh>; })}
      <mesh position={[0, 0.25, 0]} material={M.chrome}><cylinderGeometry args={[0.026, 0.03, 0.34, 20]} /></mesh>
      <mesh position={[0, 0.42, 0]} material={M.blackSteel}><cylinderGeometry args={[0.12, 0.1, 0.04, 24]} /></mesh>
      {/* the seat: a thick tufted cushion; the high back reclined 10°; padded arms on chrome supports */}
      <RB args={[0.5, 0.11, 0.52, 0.045, 4]} m={M.leather} position={[0, 0.5, 0.02]} />
      <group position={[0, 0.5, -0.24]} rotation-x={-0.17}>
        <RB args={[0.5, 0.78, 0.12, 0.05, 4]} m={M.leather} position={[0, 0.44, 0]} />
        {[-0.14, 0, 0.14].map((cx, k) => <RB key={k} args={[0.135, 0.6, 0.05, 0.022, 3]} m={M.leather} position={[cx, 0.4, 0.07]} />)}
        <RB args={[0.33, 0.14, 0.05, 0.02, 3]} m={M.leather} position={[0, 0.72, 0.065]} />
      </group>
      {[-0.275, 0.275].map((ax, i) => (
        <group key={i}>
          <RB args={[0.06, 0.06, 0.42, 0.025, 3]} m={M.leather} position={[ax, 0.73, 0.02]} />
          <mesh position={[ax, 0.6, 0.1]} material={M.chrome}><cylinderGeometry args={[0.012, 0.012, 0.22, 12]} /></mesh>
          <mesh position={[ax, 0.6, -0.12]} material={M.chrome}><cylinderGeometry args={[0.012, 0.012, 0.22, 12]} /></mesh>
        </group>
      ))}
    </group>
  );
};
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
const Credenza = ({ M, x0, x1 }) => {
  const d = 0.46, h = 0.74, z = WALLZ + d / 2 + 0.04;
  const n = Math.round((x1 - x0) / 0.45);
  return (
    <group>
      <RB args={[x1 - x0, 0.04, d, 0.012]} m={M.walnut} position={[(x0 + x1) / 2, h - 0.02, z]} />
      <RB args={[x1 - x0 - 0.04, h - 0.12, d - 0.04, 0.01]} m={M.panelDk} position={[(x0 + x1) / 2, (h - 0.04) / 2 + 0.04, z - 0.01]} />
      {Array.from({ length: n }, (_, i) => { const w = (x1 - x0 - 0.08) / n, cx = x0 + 0.04 + w * (i + 0.5); return (
        <group key={i}>
          <RB args={[w - 0.02, h - 0.2, 0.02, 0.006]} m={M.walnut} position={[cx, (h - 0.04) / 2 + 0.04, z + d / 2 - 0.02]} />
          <mesh position={[cx + (i % 2 ? -1 : 1) * (w / 2 - 0.06), h / 2 + 0.02, z + d / 2 + 0.005]} material={M.brass}><cylinderGeometry args={[0.008, 0.008, 0.12, 12]} /></mesh>
        </group>
      ); })}
    </group>
  );
};
const Sconce = ({ M, x, y }) => (
  <group position={[x, y, WALLZ]}>
    <mesh position={[0, 0, 0.015]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.06, 0.06, 0.03, 32]} /></mesh>
    <mesh position={[0, 0.02, 0.09]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.012, 0.012, 0.14, 12]} /></mesh>
    <mesh position={[0, 0.1, 0.16]} material={M.shade} userData={{ noShadow: true }}><cylinderGeometry args={[0.07, 0.1, 0.15, 32, 1, true]} /></mesh>
    <mesh position={[0, 0.06, 0.16]} material={M.bulb} userData={{ noShadow: true }}><sphereGeometry args={[0.025, 12, 10]} /></mesh>
    <pointLight position={[0, 0.06, 0.2]} intensity={0.7} distance={2.4} decay={2} color="#FFC487" />
  </group>
);

// ── the certificate stack: a 12-mm sliver banded 0.5 % under a 130-mm block banded 99.5 % · TO CHARITY ─────────────────────────
const Stack = ({ M, f }) => {
  const t = TB();
  const cert = useMemo(() => new THREE.MeshStandardMaterial({ map: certTex(), roughness: 0.78, envMapIntensity: 0.2 }), []);
  const edges = useMemo(() => new THREE.MeshStandardMaterial({ map: edgesTex(), roughness: 0.9, envMapIntensity: 0.1 }), []);
  const band = useMemo(() => new THREE.MeshStandardMaterial({ map: bandTex("99.5%", "TO CHARITY", "a"), roughness: 0.7, envMapIntensity: 0.2 }), []);
  const sband = useMemo(() => new THREE.MeshStandardMaterial({ map: sliverBandTex(), roughness: 0.7, envMapIntensity: 0.2 }), []);
  const { w, d, hs, hb } = STK;
  // six faces: +x −x +y −y +z −z (BoxGeometry order); the top is the certificate
  const mats = [edges, edges, cert, edges, edges, edges];
  // the slide: the block glides +x along the table, off the sliver (it steps down the 12 mm as its centre passes the sliver's edge)
  const e = ease(f, t.slide[0], t.slide[1]);
  const dx = STK.slide * e;
  const off = clamp01((dx - w * 0.4) / (w * 0.6));
  const tip = 0.035 * Math.sin(Math.PI * off);
  const yb = TY + (hs + STK.band) * (1 - ease(off, 0, 1)) + (w / 2) * Math.sin(tip);
  return (
    <group position={[STK.x, 0, STK.z]} rotation-y={STK.ry}>
      {/* the sliver (stays) with its cross band reading 0.5 % */}
      <mesh position={[0, TY + hs / 2, 0]} material={mats}><boxGeometry args={[w, hs, d]} /></mesh>
      {/* the 0.5 %: two certificates left lying where the stack stood, a printed paper tag on the top one */}
      <mesh position={[0.035, TY + hs + 0.0002, 0.02]} rotation-y={-0.06} material={[M.paper, M.paper, sband, M.paper, M.paper, M.paper]}><boxGeometry args={[0.15, 0.0004, 0.09]} /></mesh>
      {/* the block (slides along its own length) with its belly band round the sides */}
      <group position={[dx, yb, 0]} rotation-z={-tip}>
        <mesh position={[0, hb / 2, 0]} material={mats}><boxGeometry args={[w, hb, d]} /></mesh>
        <mesh position={[0, hb * 0.45, 0]} material={[M.paper, M.paper, M.paper, M.paper, band, band]}><boxGeometry args={[w + 0.0016, 0.08, d + 0.0016]} /></mesh>
      </group>
      <MovingBlob p={[dx + 0.02, TY + 0.0008, -0.02]} w={w * 1.25} d={d * 1.3} k={0.5} kind="rect" />
      <MovingBlob p={[0.015, TY + 0.0007, -0.015]} w={w * 1.2} d={d * 1.25} k={0.38 * clamp01(off * 1.5)} kind="rect" />
    </group>
  );
};
// the band texture is printed once along the block's FRONT face (+z); the box's side faces share the same map (the legend repeats
// on the back, out of view), its ends show the band's blue rules

// ── the brass name plates (table): each lights warm on its name ──────────────────────────────────────────────────────────────────
const Plate = ({ M, x, name, lit }) => {
  const mat = useMemo(() => { const t = namePlateTex(name); return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#FFB866", emissiveIntensity: 0, roughness: 0.28, metalness: 0.9, envMapIntensity: 1.0 }); }, [name]);
  mat.emissiveIntensity = 0.04 + 0.75 * lit;
  return (
    <group position={[x, TY, PLATE_Z]}>
      <RB args={[0.33, 0.03, 0.085, 0.008]} m={M.walnut} position={[0, 0.015, 0]} />
      <group position={[0, 0.03, 0.005]} rotation-x={-0.26}>
        <mesh position={[0, 0.054, 0]} material={[M.brassDk, M.brassDk, M.brassDk, M.brassDk, mat, M.brassDk]}><boxGeometry args={[0.3, 0.09, 0.006]} /></mesh>
      </group>
      {/* the downlight's warm pool on the plate (switched on with the name) */}
      <pointLight position={[0, 0.3, 0.16]} intensity={1.6 * lit} distance={1.0} decay={2} color="#FFC07A" />
    </group>
  );
};

// ── the wall vault ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Wheel = ({ vals, k, p, x, w, M }) => {
  const N = vals.length, R = WHEEL_R;
  const geo = useMemo(() => {
    const pos = [], uv = [], idx = [], nrm = [];
    const dl = (2 * Math.PI) / N;
    for (let i = 0; i < N; i++) {
      const a = -i * dl, lo = a - dl / 2, hi = a + dl / 2, b = i * 4;
      const v0 = 1 - (i + 1) / N, v1 = 1 - i / N;
      const P = (xx, an) => [xx, R * Math.sin(an), R * Math.cos(an)];
      pos.push(...P(-w / 2, lo), ...P(w / 2, lo), ...P(w / 2, hi), ...P(-w / 2, hi));
      uv.push(0, v0, 1, v0, 1, v1, 0, v1);
      for (let j = 0; j < 4; j++) nrm.push(0, Math.sin(a), Math.cos(a));
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  }, [N, w]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: wheelTex(vals, k), roughness: 0.55, envMapIntensity: 0.3 }), [k]);
  return (
    <group position={[x, WHEEL_Y, DZ + 0.012]}>
      <mesh geometry={geo} material={mat} rotation-x={-p * (2 * Math.PI) / N} />
      {[-w / 2 - 0.002, w / 2 + 0.002].map((sx, i) => <mesh key={i} position={[sx, 0, 0]} rotation-z={Math.PI / 2} material={M.brassDk}><cylinderGeometry args={[R * 0.96, R * 0.96, 0.003, 32]} /></mesh>)}
    </group>
  );
};
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const DIG = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
// an odometer carry: the tens wheel turns over only while the units wheel passes 9 → 0
const carry = (u) => { const fl = Math.floor(u / 10), r = u - fl * 10; return fl + clamp01((r - 9) / 1); };
export const wheelState = (f) => {
  const t = TB();
  const m = 6 + 5 * ease(f, t.month[0], t.month[1]);                 // JUL → DEC
  const du = 4 + 7 * ease(f, t.day[0], t.day[1]);                    // 14 → 31: units 4 … 9, 0, 1
  const dt = 1 + 2 * ease(f, t.day[0] + 2, t.day[1] + 1);            // tens 1 → 3 (two steps, rolling with the units)
  const yu = 6 + 8 * ease(f, t.year[0], t.year[1]);                  // 2026 → 2034: units 6 … 9, 0 … 4
  const yt = 2 + carry(yu);                                          // tens 2 → 3 on the carry
  return { m, dt, du: du % 10, yt, yu: yu % 10 };
};
const TimeLock = ({ M, f }) => {
  const dials = useMemo(() => [0, 1, 2].map((k) => new THREE.MeshStandardMaterial({ map: dialTex(k), roughness: 0.35, envMapIntensity: 0.4 })), []);
  const legend = useMemo(() => new THREE.MeshStandardMaterial({ map: legendTex(), roughness: 0.3, metalness: 0.9, envMapIntensity: 1.0 }), []);
  const s = wheelState(f);
  const { y, w, h, d } = TL;
  const z0 = DZ;   // the case sits on the door's face
  const DX = [-0.16, 0, 0.16], DY = y + 0.068, DR = 0.056;
  const ww = 0.034;
  // wheel row: [MON] · [D][D] · [Y][Y][Y][Y]
  const xs = { m: -0.175, d0: -0.075, d1: -0.039, y0: 0.03, y1: 0.066, y2: 0.102, y3: 0.138 };
  return (
    <group>
      {/* the case: a dark steel back, a moulded brass frame, the glass front */}
      <RB args={[w, h, 0.012, 0.004]} m={M.blackSteel} position={[0, y, z0 + 0.006]} />
      {[[0, h / 2 - 0.018, w, 0.036], [0, -h / 2 + 0.018, w, 0.036], [-w / 2 + 0.018, 0, 0.036, h], [w / 2 - 0.018, 0, 0.036, h]].map(([cx, cy, bw, bh], i) => (
        <RB key={i} args={[bw, bh, d, 0.01, 3]} m={M.brass} position={[cx, y + cy, z0 + d / 2]} />
      ))}
      <mesh position={[0, y, TL_Z - 0.006]} material={M.glass} userData={{ noShadow: true }}><planeGeometry args={[w - 0.05, h - 0.05]} /></mesh>
      {/* three 72-hour movements: enamel dials in brass bezels, blued hands */}
      {DX.map((dx, k) => (
        <group key={k} position={[dx, DY, z0 + 0.0135]}>
          <mesh material={dials[k]}><circleGeometry args={[DR, 64]} /></mesh>
          <mesh position={[0, 0, 0.002]} material={M.brass}><torusGeometry args={[DR + 0.002, 0.0045, 12, 64]} /></mesh>
          <group rotation-z={-(f * 0.004 + k * 1.7)} position={[0, 0, 0.003]}><mesh position={[0, DR * 0.36, 0]} material={M.ink}><boxGeometry args={[0.0035, DR * 0.72, 0.0015]} /></mesh></group>
          <group rotation-z={-(0.6 + k * 2.1)} position={[0, 0, 0.004]}><mesh position={[0, DR * 0.22, 0]} material={M.ink}><boxGeometry args={[0.005, DR * 0.5, 0.0015]} /></mesh></group>
          <mesh position={[0, 0, 0.005]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.005, 0.005, 0.004, 16]} /></mesh>
        </group>
      ))}
      {/* the legend plate ALL SHARES GIVEN BY over the date wheels' window */}
      <mesh position={[0, y - 0.03, z0 + 0.0135]} material={legend}><planeGeometry args={[0.34, 0.038]} /></mesh>
      {/* the wheel window: a brass mask with one opening per group */}
      <WheelMask M={M} xs={xs} ww={ww} />
      <Wheel M={M} vals={MONTHS} k="mon" p={s.m} x={xs.m} w={0.07} />
      <Wheel M={M} vals={DIG} k="d" p={s.dt} x={xs.d0} w={ww} />
      <Wheel M={M} vals={DIG} k="d" p={s.du} x={xs.d1} w={ww} />
      <Wheel M={M} vals={DIG} k="d" p={2} x={xs.y0} w={ww} />
      <Wheel M={M} vals={DIG} k="d" p={0} x={xs.y1} w={ww} />
      <Wheel M={M} vals={DIG} k="d" p={s.yt} x={xs.y2} w={ww} />
      <Wheel M={M} vals={DIG} k="d" p={s.yu} x={xs.y3} w={ww} />
    </group>
  );
};
// the mask in front of the wheels (z just in front of their front face), openings 0.028 tall over each group
const WheelMask = ({ M, xs, ww }) => {
  const geo = useMemo(() => {
    const s = new THREE.Shape(); const W2 = 0.222, H2 = 0.05;
    s.moveTo(-W2, -H2); s.lineTo(W2, -H2); s.lineTo(W2, H2); s.lineTo(-W2, H2); s.lineTo(-W2, -H2);
    const hole = (x0, x1) => { const p = new THREE.Path(), hh = 0.0145; p.moveTo(x0, -hh); p.lineTo(x0, hh); p.lineTo(x1, hh); p.lineTo(x1, -hh); p.lineTo(x0, -hh); s.holes.push(p); };
    hole(xs.m - 0.037, xs.m + 0.037); hole(xs.d0 - ww / 2 - 0.003, xs.d1 + ww / 2 + 0.003); hole(xs.y0 - ww / 2 - 0.003, xs.y3 + ww / 2 + 0.003);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2 });
    return g;
  }, []);
  return <mesh geometry={geo} material={M.brass} position={[0, WHEEL_Y, DZ + 0.012 + WHEEL_R + 0.0015]} />;
};
const Key = ({ M, x, turn }) => (
  <group position={[x, LOCK_Y, DZ]}>
    {/* the escutcheon and its keyhole */}
    <mesh position={[0, 0, 0.007]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.042, 0.045, 0.014, 48]} /></mesh>
    <mesh position={[0, 0, 0.0145]} rotation-x={Math.PI / 2} material={M.brassDk}><torusGeometry args={[0.034, 0.0025, 8, 48]} /></mesh>
    {/* the key: barrel, collar, a flat bow — turns a quarter on "agree" */}
    <group position={[0, 0, 0.014]} rotation-z={-turn * Math.PI / 2}>
      <mesh position={[0, 0, 0.025]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.0055, 0.0055, 0.05, 16]} /></mesh>
      <mesh position={[0, 0, 0.012]} rotation-x={Math.PI / 2} material={M.brassDk}><cylinderGeometry args={[0.009, 0.009, 0.006, 20]} /></mesh>
      <group position={[0, 0, 0.068]} rotation-y={Math.PI / 2}>
        <mesh material={M.brass} scale={[1, 1.25, 1]}><torusGeometry args={[0.024, 0.007, 12, 40]} /></mesh>
        <mesh material={M.brass} scale={[1, 1.25, 1]}><cylinderGeometry args={[0.02, 0.02, 0.006, 32]} /></mesh>
      </group>
    </group>
  </group>
);
const Handle = ({ M, spin }) => (
  <group position={[0, HANDLE_Y, DZ]} rotation-z={-spin}>
    <mesh position={[0, 0, 0.012]} rotation-x={Math.PI / 2} material={M.steelFrame}><cylinderGeometry args={[0.09, 0.095, 0.024, 48]} /></mesh>
    <mesh position={[0, 0, 0.045]} rotation-x={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.05, 0.058, 0.05, 40]} /></mesh>
    <mesh position={[0, 0, 0.072]} material={M.chrome}><sphereGeometry args={[0.03, 24, 16]} /></mesh>
    {[0, 1, 2].map((i) => { const a = (i / 3) * Math.PI * 2 + Math.PI / 2; return (
      <group key={i} rotation-z={a} position={[0, 0, 0.05]}>
        <mesh position={[0.11, 0, 0]} rotation-z={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.012, 0.015, 0.14, 16]} /></mesh>
        <mesh position={[0.19, 0, 0]} material={M.chrome}><sphereGeometry args={[0.026, 24, 16]} /></mesh>
      </group>
    ); })}
  </group>
);
export const BOLT_YS = [1.42, 1.9, 2.38];
const Vault = ({ M, f }) => {
  const t = TB();
  const lockPlates = useMemo(() => NAMES.map((n) => new THREE.MeshStandardMaterial({ map: lockPlateTex(n), roughness: 0.3, metalness: 0.9, envMapIntensity: 1.0 })), []);
  const turn = ease(f, t.keys[0], t.keys[1]);
  const spin = (2 * Math.PI / 3) * ease(f, t.spin[0], t.spin[1]);   // one heavy 120° turn (2.2 turns strobed at ~70°/f in the v1 preview, 772–782)
  const pull = 0.085 * ease(f, t.bolts[0], t.bolts[1]);
  const { x, y, w, h } = DOOR;
  const fw = 0.12, gap = 0.04, ox = w / 2 + gap, oy = h / 2 + gap;   // the frame's inner edge
  const rivets = useMemo(() => {
    const parts = [];
    const n = 9;
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
      const a = -w / 2 + 0.07 + (i * (w - 0.14)) / (n - 1);
      [[a, s * (h / 2 - 0.05)], [s * (w / 2 - 0.05), -h / 2 + 0.07 + (i * (h - 0.14)) / (n - 1)]].forEach(([px, py]) => { const g = new THREE.SphereGeometry(0.009, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2); g.rotateX(Math.PI / 2); g.translate(px, py, 0); parts.push(g); });
    }
    return mergeGeometries(parts);
  }, []);
  return (
    <group position={[x, 0, 0]}>
      {/* the jamb behind the gaps, the heavy frame (proud of the panelling) */}
      <mesh position={[0, y, WALLZ - 0.11]} material={M.jamb}><boxGeometry args={[w + 0.2, h + 0.2, 0.02]} /></mesh>
      <RB args={[2 * ox + 2 * fw, fw, 0.2, 0.02]} m={M.steelFrame} position={[0, y + oy + fw / 2, FRAMEZ - 0.1]} />
      <RB args={[2 * ox + 2 * fw, fw, 0.2, 0.02]} m={M.steelFrame} position={[0, y - oy - fw / 2, FRAMEZ - 0.1]} />
      <RB args={[fw, 2 * oy, 0.2, 0.02]} m={M.steelFrame} position={[-ox - fw / 2, y, FRAMEZ - 0.1]} />
      <RB args={[fw, 2 * oy, 0.2, 0.02]} m={M.steelFrame} position={[ox + fw / 2, y, FRAMEZ - 0.1]} />
      {/* the door: a polished slab, a raised inner panel, a ring of rivets, two hinge barrels */}
      <RB args={[w, h, DOOR.t, 0.02, 4]} m={M.steelDoor} position={[0, y, DZ - DOOR.t / 2]} />
      <RB args={[w - 0.2, h - 0.2, 0.016, 0.006, 3]} m={M.steelDoor} position={[0, y, DZ - 0.002]} />
      <mesh geometry={rivets} material={M.chrome} position={[0, y, DZ]} />
      {[y - h / 2 + 0.22, y + h / 2 - 0.22].map((hy, i) => (
        <group key={i} position={[-ox - 0.005, hy, DZ + 0.03]}>
          <mesh material={M.chrome}><cylinderGeometry args={[0.035, 0.035, 0.2, 32]} /></mesh>
          <mesh position={[0, 0.105, 0]} material={M.chrome}><sphereGeometry args={[0.035, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        </group>
      ))}
      {/* the bolts across the side gaps (3 a side): chrome, withdrawn into the door as the handle turns */}
      {BOLT_YS.map((by, i) => [-1, 1].map((s) => (
        <mesh key={i + "_" + s} position={[s * (w / 2 + 0.012 - pull), by, DZ - 0.03]} rotation-z={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.018, 0.018, 0.12, 24]} /></mesh>
      )))}
      <Handle M={M} spin={spin} />
      {LOCKS.map((lx, i) => <Key key={i} M={M} x={lx} turn={turn} />)}
      {LOCKS.map((lx, i) => (
        <group key={"p" + i} position={[lx, LPLATE_Y, DZ + 0.009]}>
          <mesh material={[M.brassDk, M.brassDk, M.brassDk, M.brassDk, lockPlates[i], M.brassDk]}><boxGeometry args={[0.2, 0.05, 0.004]} /></mesh>
        </group>
      ))}
      <TimeLock M={M} f={f} />
    </group>
  );
};

// ── fake contact shadows (the junctions a real key + sky would darken) ─────────────────────────────────────────────────────────────
const Contacts = () => (
  <ShadeLayer build={(s) => {
    // the wall's foot along the carpet, the panelling under the frame, the credenzas' feet
    s.edge([0, 0.002, WALLZ + 0.04], [1, 0, 0], [0, 0, 1], RIGHTX - LEFTX, 0.5, 0.5);
    // the table's pedestals and the chairs' bases on the carpet
    [-1.35, 1.35].forEach((x) => s.floor("rect", [x + 0.06, 0.003, TZ - 0.05], 0.85, 1.05, 0, 0.6));
    SEATS.forEach((x) => s.floor("blob", [x + 0.05, 0.003, CHAIR_Z - 0.04], 0.95, 0.95, 0, 0.6));
    // under the table top: its own shadow on the carpet (the key is high; the dark pool under a table)
    s.floor("rect", [0.15, 0.002, TZ - 0.1], TW + 0.2, TD + 0.25, 0, 0.42);
    // the name plates' bases on the table
    SEATS.forEach((x) => s.floor("rect", [x + 0.02, TY + 0.0006, PLATE_Z - 0.01], 0.34, 0.12, 0, 0.5));
    // the vault frame's junction with the panelling (all four sides)
    const o = DOOR_OPEN;
    s.edge([0, o.y0 - 0.001, WALLZ + 0.032], [1, 0, 0], [0, -1, 0], o.x1 - o.x0 + 0.08, 0.1, 0.55);
    s.edge([0, o.y1 + 0.001, WALLZ + 0.032], [1, 0, 0], [0, 1, 0], o.x1 - o.x0 + 0.08, 0.06, 0.45);
    s.edge([o.x0 - 0.001, DOOR.y, WALLZ + 0.032], [0, 1, 0], [-1, 0, 0], o.y1 - o.y0, 0.07, 0.45);
    s.edge([o.x1 + 0.001, DOOR.y, WALLZ + 0.032], [0, 1, 0], [1, 0, 0], o.y1 - o.y0, 0.1, 0.55);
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
  const lit = t.names.map((n) => ease(f, n - 3, n + 9));
  return (
    <group>
      <Shell M={M} />
      <Table M={M} />
      {SEATS.map((x, i) => <Chair key={i} M={M} x={x} z={CHAIR_Z} />)}
      {SEATS.map((x, i) => <Plate key={"n" + i} M={M} x={x} name={NAMES[i]} lit={lit[i]} />)}
      {/* the recessed downlights over the three places: dark until each name, then warm */}
      {SEATS.map((x, i) => (
        <group key={"d" + i} position={[x, CEIL - 0.002, PLATE_Z + 0.2]}>
          <mesh rotation-x={Math.PI / 2} material={M.brassDk} userData={{ noShadow: true }}><torusGeometry args={[0.07, 0.008, 8, 32]} /></mesh>
          <mesh rotation-x={Math.PI / 2} position={[0, -0.001, 0]} material={lit[i] > 0.5 ? M.downOn : M.downOff} userData={{ noShadow: true }}><circleGeometry args={[0.065, 32]} /></mesh>
        </group>
      ))}
      <Stack M={M} f={f} />
      <Vault M={M} f={f} />
      <Credenza M={M} x0={-3.7} x1={-1.95} />
      <Credenza M={M} x0={1.95} x1={3.7} />
      <Lamp M={M} p={[-2.75, 0.74, WALLZ + 0.28]} />
      <Lamp M={M} p={[2.75, 0.74, WALLZ + 0.28]} />
      <Sconce M={M} x={-1.43} y={2.05} />
      <Sconce M={M} x={1.43} y={2.05} />
      <Contacts />
      {/* a cool moon-blue spill through the windows across the carpet and the table's left end */}
      <SpotAt p={[LEFTX - 1.5, 3.6, -0.2]} t={[0, 0.7, -0.6]} angle={0.7} penumbra={0.9} intensity={6} distance={9} color="#8FB4EA" />
    </group>
  );
};
