// @ts-nocheck
// ★ V47 rev 2 builder I2 — THE CUTOFF OFFICE (rebuilt to Timur's rev-2 note: "make the whole office so much detail … the tables, the
//   computers, the chairs, the interior of the office, the glass, the other tables … the keyboard … the chair … texture … forget the grey
//   lines … fix the arrow"). A real lender's office on an overcast morning:
//   · the loan officer's glass office: a white-oak desk (edge-banded top, powder-coated steel frame, perforated modesty panel), a 27-inch
//     monitor as the real product (thin bezel, chin, back housing, neck and foot), a full keyboard with every key modelled and its legend
//     printed, a mouse on a fabric pad, a desk phone (keypad with legends, display, handset, coiled cord), a pen cup with pens, the printed
//     loan application and a rate-lock form (real text), the LOAN APPLICATION folder, a mug, a plant; the officer's task chair (mesh back
//     you can see through, upholstered seat, arms, gas lift, five-star base with casters) pushed back;
//   · glass partitions on aluminium frames with a frosted dot band and a glass door with a pull bar;
//   · the open plan beyond: bench desks with fabric screens, monitors showing real app screens, keyboards, chairs, pedestals, mugs;
//     a back wall with a clock and a framed print; carpet tiles laid quarter-turned; a lay-in tile ceiling with LED panels, air grilles and
//     sprinkler heads; a window wall with mullions and a detailed overcast city (curtain-wall and limestone towers) beyond.
//   The monitor shows the underwriting app (dq_print.ts, rev 3: simplified): base canvas + overlay planes (price, chip, decision) + the score marker + the
//   arrow cursor, each a few tenths of a millimetre proud of the panel with polygon offset (no z-fight).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Parts } from "./ceq_kit";
import { pbr, grain } from "./i2eq_pbr";
import { rnd } from "./kit";
import { Mug, Plant } from "./ieq_kit";
import { ShadeLayer } from "./b_shade41";
import { screenTex, overlayTex, markerTex, cursorTex, deskScreenTex, paperTex, folderLabelTex, keyboardTex, keypadTex, facadeTex, frostTex, meshTex, clockTex, coastTex,
  SC, MK, CUR, R_PRICE, R_CHIP, R_DEC, KEYS, KB } from "./dq_print";

const TOP = 0.75;
export const MON = { x: 0, y: TOP + 0.115 + 0.168, z: -0.42, w: 0.597, h: 0.336 };
const PX = MON.w / SC.w;   // metres per screen-canvas pixel
/** a screen-canvas point → monitor-local (x right, y up) on the panel */
export const sxy = (cx, cy) => [(cx - SC.w / 2) * PX, (SC.h / 2 - cy) * PX];

const useMats = () => useMemo(() => ({
  oak: pbr("white_oak_veneer", [1 / 1.4, 1 / 1.4], { color: "#E6D9C6", rough: 0.7, ns: 0.6, phys: { clearcoat: 0.3, clearcoatRoughness: 0.35 } }),
  oakEdge: grain("white_oak_veneer", [4, 4], { color: "#D9CCB8", rough: 0.5, ns: 0.3 }),
  carpetA: pbr("Carpet012", [1 / 0.6, 1 / 0.6], { color: "#8995AB", rough: 1, ns: 1.1 }),
  carpetB: pbr("Carpet012", [1 / 0.6, 1 / 0.6], { color: "#7E8AA1", rough: 1, ns: 1.1, rot: Math.PI / 2 }),
  ceil: pbr("OfficeCeiling001", [1 / 3.6, 1 / 3.6], { color: "#EDF0F4", rough: 1, ns: 0.6 }),
  wall: pbr("painted_plaster_wall", [1 / 2, 1 / 2], { color: "#C3CFDE", rough: 1, ns: 0.6 }),
  wallB: pbr("beige_wall_001", [1 / 1.5, 1 / 1.5], { color: "#B9C4D3", rough: 1, ns: 0.7 }),
  alu: grain("Metal009", [3, 3], { color: "#BCC3CC", rough: 0.32, metal: 0.95, ns: 0.3, env: 1.0 }),
  steel: grain("Metal009", [4, 4], { color: "#2B2F36", rough: 0.5, metal: 0.6, ns: 0.3 }),
  white: grain("Metal009", [4, 4], { color: "#E4E7EB", rough: 0.45, metal: 0.2, ns: 0.2 }),
  monBack: grain("concrete_floor_02", [6, 6], { color: "#26292F", rough: 0.6, ns: 0.15 }),
  bezel: new THREE.MeshPhysicalMaterial({ color: "#0E1014", roughness: 0.25, clearcoat: 0.6 }),
  plastic: new THREE.MeshStandardMaterial({ color: "#1F2228", roughness: 0.55 }),
  gloss: new THREE.MeshPhysicalMaterial({ color: "#1A1C21", roughness: 0.3, clearcoat: 0.7 }),
  seat: pbr("Fabric030", [1 / 0.25, 1 / 0.25], { color: "#2E3440", rough: 1, ns: 1.2 }),
  screenFab: pbr("Fabric030", [1 / 0.3, 1 / 0.3], { color: "#5D7392", rough: 1, ns: 1.3 }),
  pad: pbr("Fabric030", [1 / 0.12, 1 / 0.12], { color: "#2A3B55", rough: 1, ns: 1.0 }),
  rubber: new THREE.MeshStandardMaterial({ color: "#111214", roughness: 0.85 }),
  folder: grain("rough_linen", [8, 8], { color: "#1F3E73", rough: 0.8, ns: 0.4 }),
  panelLight: new THREE.MeshStandardMaterial({ color: "#FFFFFF", emissive: "#F2F6FF", emissiveIntensity: 1.25 }),
  grille: new THREE.MeshStandardMaterial({ color: "#D8DCE2", roughness: 0.6 }),
  sky: new THREE.MeshBasicMaterial({ color: "#D3DCE7", fog: false }),
  pens: [new THREE.MeshPhysicalMaterial({ color: "#0B1F3A", roughness: 0.3, clearcoat: 1 }), new THREE.MeshStandardMaterial({ color: "#C9A25A", roughness: 0.3, metalness: 1 }), new THREE.MeshPhysicalMaterial({ color: "#C8102E", roughness: 0.3, clearcoat: 1 })],
}), []);

const Meshes = ({ G, M, noShadow = [] }) => <>{Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} userData={noShadow.includes(k) ? { noShadow: true } : undefined} />)}</>;

/** the room shell, the window wall, the ceiling, the open plan's desks (static, merged per material) */
const buildRoom = () => {
  const P = new Parts();
  // carpet tiles 0.6 m, laid quarter-turned (the same carpet in two rotations) — 2 mm apart so the seams read
  for (let x = -9; x < 9; x += 0.6) for (let z = -9.6; z < 5; z += 0.6) {
    const k = (Math.round(x / 0.6) + Math.round(z / 0.6)) % 2 ? "carpetA" : "carpetB";
    P.box(k, x + 0.001, x + 0.599, -0.02, 0, z + 0.001, z + 0.599);
  }
  P.box("steel", -9, 9, -0.06, -0.021, -9.6, 5);
  // the ceiling: lay-in tiles (texture grid 0.6 m), LED panels in aluminium frames, return-air grilles, sprinkler heads
  P.box("ceil", -9, 9, 2.75, 2.8, -9.6, 5);
  for (let x = -7.2; x < 8; x += 2.4) for (let z = -8.4; z < 4; z += 2.4) {
    P.box("alu", x - 0.003, x + 0.603, 2.73, 2.749, z - 0.003, z + 0.603);
    P.box("panelLight", x + 0.02, x + 0.58, 2.725, 2.731, z + 0.02, z + 0.58);
  }
  for (let x = -6.0; x < 8; x += 4.8) for (let z = -7.2; z < 4; z += 3.6) { P.box("grille", x + 0.03, x + 0.57, 2.739, 2.749, z + 0.03, z + 0.57); for (let i = 0; i < 9; i++) P.box("steel", x + 0.05 + i * 0.058, x + 0.06 + i * 0.058, 2.733, 2.738, z + 0.05, z + 0.55); }
  for (let x = -7.8; x < 8; x += 3.0) for (let z = -8.7; z < 4; z += 3.0) { P.cyl("alu", x, 2.71, 2.749, z, 0.012); P.cyl("alu", x, 2.7, 2.706, z, 0.03, 0.03, 32); }
  // walls: the back wall of the open plan, the solid right wall of the officer's office, the far right wall, skirting
  P.box("wallB", -9, 9, 0, 2.8, -9.9, -9.6);
  P.box("wall", 2.8, 2.95, 0, 2.75, -2.15, 5);
  P.box("wallB", 8.8, 9.0, 0, 2.8, -9.6, 5);
  P.box("white", -9, 9, 0, 0.1, -9.6, -9.585);
  P.box("white", 2.785, 2.8, 0, 0.1, -2.15, 5);
  // the window wall (x = −3.05): sill wall, sill, head, mullions, a transom
  P.box("white", -3.3, -2.95, 0, 0.62, -9.6, 5);
  P.box("white", -3.32, -2.9, 0.62, 0.66, -9.6, 5);
  P.box("white", -3.3, -2.95, 2.55, 2.75, -9.6, 5);
  for (let z = -9.6; z <= 5; z += 1.5) P.box("alu", -3.14, -3.02, 0.66, 2.55, z - 0.035, z + 0.035);
  P.box("alu", -3.14, -3.02, 1.94, 1.98, -9.6, 5);
  // the officer's glass office: the front partition (behind the desk, z = −2.2) — mullions, head and base tracks, the door head
  for (const x of [-2.95, -1.8, -0.6, 0.6, 1.5, 2.76]) P.box("alu", x - 0.025, x + 0.025, 0.06, 2.66, -2.25, -2.15);
  P.box("alu", -3.0, 2.8, 2.66, 2.749, -2.26, -2.14); P.box("alu", -3.0, 2.8, 0, 0.06, -2.26, -2.14);
  P.box("alu", 1.525, 2.735, 2.1, 2.16, -2.25, -2.15);
  // the open plan: three rows of four bench desks (oak tops, white frames, fabric screens), pedestals, keyboards, mice
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
    const x = -2.2 + k * 2.6, z = -3.9 - r * 2.0;
    P.box("oak", x - 0.8, x + 0.8, 0.722, 0.745, z - 0.4, z + 0.4, 0.004);
    for (const s of [-1, 1]) { P.box("white", x + s * 0.74 - 0.03, x + s * 0.74 + 0.03, 0, 0.66, z - 0.36, z - 0.32); P.box("white", x + s * 0.74 - 0.03, x + s * 0.74 + 0.03, 0, 0.66, z + 0.32, z + 0.36); P.box("white", x + s * 0.74 - 0.025, x + s * 0.74 + 0.025, 0.66, 0.72, z - 0.36, z + 0.36); }
    P.box("screenFab", x - 0.8, x + 0.8, 0.745, 1.15, z - 0.43, z - 0.405, 0.008);
    P.box("alu", x - 0.81, x + 0.81, 1.15, 1.165, z - 0.435, z - 0.4, 0.004);
    P.box("white", x + 0.3, x + 0.72, 0, 0.6, z + 0.0, z + 0.38, 0.006);
    for (let d = 0; d < 3; d++) P.box("alu", x + 0.45, x + 0.57, 0.12 + d * 0.18, 0.135 + d * 0.18, z + 0.381, z + 0.392, 0.003);
    P.box("plastic", x - 0.21, x + 0.21, 0.745, 0.763, z + 0.02, z + 0.16, 0.006);
    P.box("plastic", x + 0.3, x + 0.36, 0.745, 0.77, z + 0.06, z + 0.14, 0.02);
  }
  return P.build();
};

/** the officer's desk: oak top with edge banding, steel sled frame, a cable tray */
const buildDesk = () => {
  const P = new Parts();
  P.box("oak", -0.85, 0.85, TOP - 0.025, TOP, -0.78, 0.06, 0.004);
  P.box("oakEdge", -0.853, 0.853, TOP - 0.022, TOP - 0.004, -0.783, 0.063);
  for (const s of [-1, 1]) {
    P.box("steel", s * 0.78 - 0.02, s * 0.78 + 0.02, 0.004, 0.03, -0.74, 0.02, 0.006);
    P.box("steel", s * 0.78 - 0.02, s * 0.78 + 0.02, 0.03, TOP - 0.06, -0.06, -0.02, 0.006);
    P.box("steel", s * 0.78 - 0.02, s * 0.78 + 0.02, 0.03, TOP - 0.06, -0.7, -0.66, 0.006);
    P.box("steel", s * 0.78 - 0.02, s * 0.78 + 0.02, TOP - 0.06, TOP - 0.026, -0.74, 0.02, 0.006);
    for (const z of [-0.72, 0.0]) P.cyl("rubber", s * 0.78, 0.0, 0.004, z, 0.016);
  }
  P.box("steel", -0.76, 0.76, TOP - 0.06, TOP - 0.03, -0.42, -0.38, 0.004);
  P.box("steel", -0.5, 0.5, TOP - 0.15, TOP - 0.03, -0.67, -0.655);
  P.box("steel", -0.5, 0.5, TOP - 0.16, TOP - 0.15, -0.67, -0.52);
  return P.build();
};
/** perforated steel (a hole grid as an alpha cut-out) for the modesty panel */
const perfTex = () => { const c = document.createElement("canvas"); c.width = 256; c.height = 256; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#000"; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.beginPath(); x.arc(8 + i * 16 + (j % 2) * 8, 8 + j * 16, 4.2, 0, 7); x.fill(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 13); return t; };

// ── the monitor (27-inch, the real product): panel, bezel, chin, back housing, neck and foot; the app on screen ───────────────
export const Monitor = ({ M, st }) => {
  const mats = useMemo(() => {
    // every layer on the panel is the same lit-screen material (black base, the canvas as emission, the same roughness), so an overlay at
    // full opacity is indistinguishable from the base canvas and a fade never shows its rectangle
    const em = (map, layer = 0) => new THREE.MeshStandardMaterial({ color: "#000000", map: layer ? map : null, emissive: "#FFFFFF", emissiveMap: map, emissiveIntensity: 0.92, roughness: 0.35,
      transparent: !!layer, depthWrite: !layer, ...(layer ? { polygonOffset: true, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer } : {}) });
    return {
      scr: em(screenTex()),
      price2: em(overlayTex("price", 2), 2), price1: em(overlayTex("price", 1), 3), dec1: em(overlayTex("dec", 1), 2), dec3: em(overlayTex("dec", 3), 3), dec2: em(overlayTex("dec", 2), 4),
      cur: em(cursorTex(), 5),
    };
  }, []);
  const mk = useMemo(() => ({}), []);
  const mkMat = (v) => (mk[v] ??= new THREE.MeshStandardMaterial({ color: "#000000", map: markerTex(v), emissive: "#FFFFFF", emissiveMap: markerTex(v), emissiveIntensity: 0.92, roughness: 0.35, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  const ov = (R, m, dz, o, ro) => { if (o < 0.004) return null; m.opacity = o; const [x, y] = sxy(R.x + R.w / 2, R.y + R.h / 2); return <mesh position={[x, y, dz]} material={m} renderOrder={ro}><planeGeometry args={[R.w * PX, R.h * PX]} /></mesh>; };
  const [mx, my] = sxy(st.markerX, SC.barY + SC.barH + 2 + MK.h / 2);
  const [cx, cy] = sxy(st.curX + CUR.w / 2 - 4, st.curY + CUR.h / 2 - 4);
  const G = useMemo(() => {
    const P = new Parts();
    const W2 = MON.w / 2, H2 = MON.h / 2;
    P.box("bezel", -W2 - 0.007, W2 + 0.007, -H2 - 0.022, H2 + 0.007, -0.012, -0.0004, 0.003);
    P.box("monBack", -W2 - 0.006, W2 + 0.006, -H2 - 0.021, H2 + 0.006, -0.03, -0.0115, 0.006);
    P.box("monBack", -0.19, 0.19, -0.12, 0.11, -0.065, -0.029, 0.02);
    P.box("monBack", -0.035, 0.035, -0.08, 0.06, -0.09, -0.064, 0.01);
    P.box("alu", -0.034, 0.034, -(MON.y - TOP) + 0.012, -0.05, -0.12, -0.091, 0.01);
    P.box("alu", -0.13, 0.13, -(MON.y - TOP), -(MON.y - TOP) + 0.012, -0.21, 0.0, 0.006);
    P.box("plastic", 0.24, 0.258, -H2 - 0.02, -H2 - 0.014, -0.0006, -0.0002, 0.001);
    return P.build();
  }, []);
  return (
    <group position={[MON.x, MON.y, MON.z]}>
      <Meshes G={G} M={M} />
      <mesh material={mats.scr}><planeGeometry args={[MON.w, MON.h]} /></mesh>
      {ov(R_PRICE, mats.price2, 0.0004, st.priceClear ?? st.price, 3)}
      {ov(R_PRICE, mats.price1, 0.00042, st.price, 4)}
      {ov(R_DEC, mats.dec1, 0.0004, st.press, 3)}
      {ov(R_DEC, mats.dec3, 0.00045, st.clear ?? 0, 4)}
      {ov(R_DEC, mats.dec2, 0.0005, st.badge, 5)}
      <mesh position={[mx, my, 0.0006]} material={mkMat(st.markerV)} renderOrder={5}><planeGeometry args={[MK.w * PX, MK.h * PX]} /></mesh>
      {st.cur > 0.004 && (() => { mats.cur.opacity = Math.min(1, st.cur); return <mesh position={[cx, cy, 0.0008]} material={mats.cur} renderOrder={6}><planeGeometry args={[CUR.w * PX, CUR.h * PX]} /></mesh>; })()}
    </group>
  );
};

// ── the keyboard: a body and every key modelled; the legends printed on the key tops (planar UV over the keyboard) ─────────────
const Keyboard = ({ M, p, ry = 0 }) => {
  const { G, km } = useMemo(() => {
    const keys = KEYS.map(([l, x, z, w, d]) => {
      let g = new THREE.BoxGeometry(w, 0.008, d); g.translate(x + w / 2, 0.004, z + d / 2);
      const pos = g.attributes.position, cx = x + w / 2, cz = z + d / 2;
      for (let i = 0; i < pos.count; i++) if (pos.getY(i) > 0.006) { pos.setX(i, cx + (pos.getX(i) - cx) * (1 - 0.003 / w)); pos.setZ(i, cz + (pos.getZ(i) - cz) * (1 - 0.003 / d)); }
      const uv = g.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / KB.w, 1 - pos.getZ(i) / KB.d);
      g = g.toNonIndexed(); g.computeVertexNormals();
      const c = new THREE.BufferGeometry(); for (const a of ["position", "normal", "uv"]) c.setAttribute(a, g.attributes[a]); return c;
    });
    const P = new Parts();
    P.box("plastic", -0.008, KB.w + 0.008, -0.012, 0.0, -0.008, KB.d + 0.008, 0.005);
    return { G: { ...P.build(), keys: mergeGeometries(keys) }, km: new THREE.MeshStandardMaterial({ map: keyboardTex(), roughness: 0.6 }) };
  }, []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <group position={[-KB.w / 2, 0.012, -KB.d / 2]}>
        <mesh geometry={G.plastic} material={M.plastic} />
        <mesh geometry={G.keys} material={km} />
      </group>
    </group>
  );
};
const Mouse = ({ M, p, ry = 0 }) => {
  const G = useMemo(() => {
    const shell = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2); shell.scale(0.031, 0.034, 0.058);
    const split = new THREE.BoxGeometry(0.0012, 0.006, 0.03); split.translate(0, 0.031, -0.032);
    const wheel = new THREE.CylinderGeometry(0.0085, 0.0085, 0.006, 32); wheel.rotateZ(Math.PI / 2); wheel.translate(0, 0.03, -0.026);
    const pad = new THREE.BoxGeometry(0.25, 0.003, 0.21);
    return { shell, split, wheel, pad };
  }, []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={G.pad} material={M.pad} position={[0, 0.0015, 0]} />
      <group position={[0.01, 0.003, 0.0]} rotation={[0, -0.12, 0]}>
        <mesh geometry={G.shell} material={M.gloss} />
        <mesh geometry={G.split} material={M.rubber} />
        <mesh geometry={G.wheel} material={M.rubber} />
      </group>
    </group>
  );
};
/** a desk phone: a sloped body, the keypad (legends) and display, the handset in its cradle, a coiled cord */
const DeskPhone = ({ M, p, ry = 0 }) => {
  const G = useMemo(() => {
    const body = new THREE.BoxGeometry(0.2, 0.05, 0.19, 1, 1, 1); const pos = body.attributes.position;
    for (let i = 0; i < pos.count; i++) if (pos.getY(i) > 0) pos.setY(i, pos.getZ(i) < 0 ? 0.03 : -0.005);
    body.translate(0, 0.025, 0); body.computeVertexNormals();
    const slope = Math.atan2(0.035, 0.19);
    const kp = new THREE.PlaneGeometry(0.11, 0.137); kp.rotateX(-Math.PI / 2 + slope); kp.translate(0.035, 0.0395 + 0.0006, 0.0);
    const hs = new THREE.CapsuleGeometry(0.02, 0.16, 8, 24); hs.rotateX(Math.PI / 2); hs.scale(1, 0.75, 1); hs.rotateX(slope); hs.translate(-0.065, 0.057, 0.0);
    const curve = new THREE.Curve(); curve.getPoint = (t) => new THREE.Vector3(-0.09 - 0.06 * t + 0.01 * Math.cos(t * 70), 0.011 + 0.008 * Math.sin(t * 70), 0.09 + 0.12 * t);
    const cord = new THREE.TubeGeometry(curve, 700, 0.0022, 8, false);
    return { body, kp, hs, cord };
  }, []);
  const kpM = useMemo(() => new THREE.MeshStandardMaterial({ map: keypadTex(), roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={G.body} material={M.plastic} />
      <mesh geometry={G.kp} material={kpM} />
      <mesh geometry={G.hs} material={M.gloss} />
      <mesh geometry={G.cord} material={M.gloss} />
    </group>
  );
};
/** the task chair: upholstered seat on a pan, a mesh back in a frame (see-through), lumbar bar, arms, gas lift, five-star base, casters */
const chairGeo = () => {
  const P = new Parts();
  P.box("plastic", -0.25, 0.25, 0.44, 0.47, -0.23, 0.25, 0.02);
  P.box("seat", -0.245, 0.245, 0.47, 0.53, -0.22, 0.25, 0.035);
  P.box("plastic", -0.09, 0.09, 0.39, 0.44, -0.1, 0.1, 0.01);
  P.box("plastic", 0.09, 0.2, 0.405, 0.415, -0.02, 0.0, 0.004);
  P.cyl("alu", 0, 0.1, 0.39, 0, 0.026, 0.026, 32);
  P.cyl("plastic", 0, 0.2, 0.3, 0, 0.032, 0.032, 32);
  for (const s of [-1, 1]) P.box("plastic", s * 0.225 - 0.018, s * 0.225 + 0.018, 0.58, 1.1, -0.31, -0.28, 0.008);
  P.box("plastic", -0.24, 0.24, 1.08, 1.11, -0.31, -0.28, 0.01); P.box("plastic", -0.24, 0.24, 0.57, 0.6, -0.31, -0.28, 0.01);
  P.box("plastic", -0.2, 0.2, 0.7, 0.76, -0.279, -0.262, 0.008);
  P.box("plastic", -0.04, 0.04, 0.44, 0.58, -0.3, -0.24, 0.01);
  for (const s of [-1, 1]) { P.box("plastic", s * 0.27 - 0.02, s * 0.27 + 0.02, 0.45, 0.66, -0.05, -0.01, 0.006); P.box("seat", s * 0.27 - 0.035, s * 0.27 + 0.035, 0.66, 0.69, -0.14, 0.14, 0.012); }
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5 + 0.3; let g = new THREE.BoxGeometry(0.3, 0.03, 0.045); const q = g.attributes.position; for (let k = 0; k < q.count; k++) if (q.getX(k) > 0) q.setY(k, q.getY(k) * 0.6 - 0.004);
    g.translate(0.15, 0.085, 0); g.rotateY(a); g = g.toNonIndexed(); g.computeVertexNormals(); P.geo("alu", g);
    const wx = 0.31 * Math.cos(a), wz = -0.31 * Math.sin(a);
    for (const o of [-0.012, 0.012]) { const w = new THREE.CylinderGeometry(0.025, 0.025, 0.012, 32); w.rotateZ(Math.PI / 2); w.rotateY(a); w.translate(wx + o * Math.sin(a), 0.025, wz + o * Math.cos(a)); P.geo("rubber", w); }
    const fork = new THREE.BoxGeometry(0.03, 0.03, 0.018); fork.rotateY(a); fork.translate(wx, 0.06, wz); P.geo("plastic", fork);
  }
  return P.build();
};
const meshMat = () => new THREE.MeshStandardMaterial({ map: (() => { const t = meshTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.6, 1.6); return t; })(), color: "#3A3F49", alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.9 });
const Chair = ({ G, M, mm, pos, ry }) => (
  <group position={pos} rotation={[0, ry, 0]}>
    <Meshes G={G} M={M} />
    <mesh position={[0, 0.84, -0.295]} material={mm}><planeGeometry args={[0.43, 0.48]} /></mesh>
  </group>
);

/** the open plan's monitors (facing the camera, real app screens) */
const DeskMonitor = ({ M, p, k, ry = 0 }) => {
  const scr = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000", emissive: "#FFF", emissiveMap: deskScreenTex(k), emissiveIntensity: 0.85 }), [k]);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh material={M.bezel} position={[0, 0.0, -0.012]}><boxGeometry args={[0.56, 0.33, 0.02]} /></mesh>
      <mesh material={M.monBack} position={[0, 0.0, -0.04]}><boxGeometry args={[0.34, 0.2, 0.04]} /></mesh>
      <mesh material={scr} position={[0, 0.008, -0.0015]}><planeGeometry args={[0.54, 0.304]} /></mesh>
      <mesh material={M.alu} position={[0, -0.2, -0.07]}><boxGeometry args={[0.05, 0.16, 0.02]} /></mesh>
      <mesh material={M.alu} position={[0, -0.2995, -0.07]}><boxGeometry args={[0.2, 0.01, 0.16]} /></mesh>
    </group>
  );
};

export const CutoffOffice = ({ st }) => {
  const M = useMats();
  const room = useMemo(buildRoom, []);
  const desk = useMemo(buildDesk, []);
  const chair = useMemo(chairGeo, []);
  const mm = useMemo(meshMat, []);
  const X = useMemo(() => ({
    glass: new THREE.MeshPhysicalMaterial({ color: "#DDE8F1", transparent: true, opacity: 0.12, roughness: 0.04, clearcoat: 1, depthWrite: false }),
    frost: (() => { const t = frostTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(16, 2.6); return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.85, color: "#C9D2DC" }); })(),
    perf: new THREE.MeshStandardMaterial({ color: "#2B2F36", roughness: 0.5, metalness: 0.6, alphaMap: perfTex(), alphaTest: 0.5, side: THREE.DoubleSide }),
    label: new THREE.MeshStandardMaterial({ map: folderLabelTex(), roughness: 0.8 }),
    p0: new THREE.MeshStandardMaterial({ map: paperTex(0), roughness: 0.9 }),
    p1: new THREE.MeshStandardMaterial({ map: paperTex(1), roughness: 0.9 }),
    clock: new THREE.MeshStandardMaterial({ map: clockTex(), roughness: 0.4 }),
    coast: new THREE.MeshStandardMaterial({ map: coastTex(), roughness: 0.7 }),
    fac0: new THREE.MeshBasicMaterial({ map: facadeTex(0), fog: false }),
    fac1: new THREE.MeshBasicMaterial({ map: facadeTex(1), fog: false }),
    hand: new THREE.MeshStandardMaterial({ color: "#1A1D22", roughness: 0.5 }),
  }), []);
  // the city facades through the window wall (each its own texture repeat)
  const city = useMemo(() => [[-22, -30, 10, 40, 0], [-26, -12, 14, 55, 1], [-19, 2, 8, 30, 0], [-34, -22, 18, 70, 0], [-24, 14, 12, 34, 1], [-40, 0, 20, 80, 1], [-30, -45, 16, 48, 1]].map(([x, z, w, h, k], i) => {
    const src = k ? X.fac1 : X.fac0; const t = src.map.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 8, h / 16); t.needsUpdate = true;
    return { x, z, w, h, m: new THREE.MeshBasicMaterial({ map: t, fog: false }), i };
  }), [X]);
  return (
    <group>
      <Meshes G={room} M={M} noShadow={["ceil", "panelLight", "grille"]} />
      <mesh position={[-80, 20, -10]} rotation={[0, Math.PI / 2, 0]} material={M.sky} userData={{ noShadow: true }}><planeGeometry args={[220, 80]} /></mesh>
      {city.map((b) => <mesh key={b.i} position={[b.x, b.h / 2 - 6, b.z]} rotation={[0, Math.PI / 2, 0]} material={b.m} userData={{ noShadow: true }}><planeGeometry args={[b.w, b.h]} /></mesh>)}
      <mesh position={[-3.08, 1.6, -2.3]} rotation={[0, Math.PI / 2, 0]} material={X.glass} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[14.6, 1.9]} /></mesh>
      {/* the office partition glass, its frosted dot bands, the door's pull bar */}
      <mesh position={[-0.1, 1.36, -2.2]} material={X.glass} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[5.8, 2.6]} /></mesh>
      <mesh position={[-0.1, 1.16, -2.185]} material={X.frost} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[5.8, 0.14]} /></mesh>
      <mesh position={[2.08, 1.05, -2.12]} material={M.alu}><cylinderGeometry args={[0.014, 0.014, 0.9, 32]} /></mesh>
      {[0.68, 1.42].map((y) => <mesh key={y} position={[2.08, y, -2.16]} rotation={[Math.PI / 2, 0, 0]} material={M.alu}><cylinderGeometry args={[0.01, 0.01, 0.08, 24]} /></mesh>)}
      {/* the back wall: a clock and a framed print */}
      <group position={[1.4, 2.0, -9.56]}>
        <mesh material={M.steel} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.04, 64]} /></mesh>
        <mesh material={X.clock} position={[0, 0, 0.0205]}><circleGeometry args={[0.185, 64]} /></mesh>
        <mesh material={X.hand} position={[0.03, 0.05, 0.026]} rotation={[0, 0, -0.5]}><boxGeometry args={[0.008, 0.12, 0.002]} /></mesh>
        <mesh material={X.hand} position={[-0.05, 0.03, 0.03]} rotation={[0, 0, 1.0]}><boxGeometry args={[0.006, 0.16, 0.002]} /></mesh>
      </group>
      <group position={[-1.2, 1.6, -9.56]}>
        <mesh material={M.steel} position={[0, 0, 0.0125]}><boxGeometry args={[1.26, 0.86, 0.025]} /></mesh>
        <mesh material={M.white} position={[0, 0, 0.0265]}><planeGeometry args={[1.18, 0.78]} /></mesh>
        <mesh material={X.coast} position={[0, 0, 0.0285]}><planeGeometry args={[0.96, 0.62]} /></mesh>
      </group>
      {/* the open plan's monitors, chairs, mugs */}
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => {
        const x = -2.2 + k * 2.6, z = -3.9 - r * 2.0, i = r * 4 + k;
        return (
          <group key={i}>
            <DeskMonitor M={M} p={[x - 0.05, 1.045, z - 0.25]} k={(i + r) % 4} />
            <Chair G={chair} M={M} mm={mm} pos={[x + 0.1 * Math.sin(i), 0, z + 0.75]} ry={Math.PI + 0.4 * (rnd(i * 3) - 0.5)} />
            {rnd(i * 7) < 0.6 && <Mug p={[x + 0.5, 0.745, z + 0.1]} ry={rnd(i) * 6} color={["#E9E6DF", "#2E4E7E", "#C8D2DF"][i % 3]} />}
          </group>
        );
      }))}
      {/* the officer's desk and its things */}
      <Meshes G={desk} M={M} />
      <mesh position={[0, 0.42, -0.66]} material={X.perf}><planeGeometry args={[1.5, 0.5]} /></mesh>
      <Monitor M={M} st={st} />
      <Keyboard M={M} p={[-0.03, TOP, -0.12]} />
      <Mouse M={M} p={[0.36, TOP, -0.12]} ry={-0.08} />
      <DeskPhone M={M} p={[-0.6, TOP, -0.42]} ry={0.35} />
      <group position={[0.58, TOP, -0.42]} rotation={[0, -0.25, 0]}>
        <mesh material={M.folder} position={[0, 0.006, 0]}><boxGeometry args={[0.235, 0.012, 0.31]} /></mesh>
        <mesh position={[0, 0.0124, -0.08]} rotation={[-Math.PI / 2, 0, 0]} material={X.label}><planeGeometry args={[0.17, 0.033]} /></mesh>
      </group>
      <mesh position={[0.62, TOP + 0.0015, -0.06]} rotation={[-Math.PI / 2, 0, 0.18]} material={X.p1}><planeGeometry args={[0.216, 0.28]} /></mesh>
      <mesh position={[-0.55, TOP + 0.0012, -0.07]} rotation={[-Math.PI / 2, 0, -0.12]} material={X.p0}><planeGeometry args={[0.216, 0.28]} /></mesh>
      <Mug p={[-0.36, TOP, -0.3]} ry={0.6} color="#F1EFEA" />
      <mesh position={[0.4, TOP + 0.05, -0.62]} material={M.steel}><cylinderGeometry args={[0.038, 0.034, 0.1, 48, 1, true]} /></mesh>
      <mesh position={[0.4, TOP + 0.002, -0.62]} material={M.steel}><cylinderGeometry args={[0.034, 0.034, 0.004, 48]} /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} position={[0.4 + 0.012 * (i - 1), TOP + 0.1, -0.62 + 0.01 * (i % 2)]} rotation={[0.08 * (i - 1), 0, 0.1 * (i - 1)]} material={M.pens[i]}><cylinderGeometry args={[0.0045, 0.0045, 0.15, 24]} /></mesh>)}
      <Plant p={[0.74, TOP, -0.66]} s={0.7} seed={5} potColor="#E8E2D6" />
      <Chair G={chair} M={M} mm={mm} pos={[0.55, 0, 0.62]} ry={Math.PI - 0.5} />
      <ShadeLayer build={(s) => {
        s.floor("rect", [0, 0.002, -0.36], 1.8, 0.95, 0, 0.45);
        s.floor("rect", [0, TOP + 0.0006, -0.52], 0.3, 0.24, 0, 0.5);
        s.floor("rect", [-0.03, TOP + 0.0006, -0.12], 0.47, 0.17, 0, 0.45);
        s.floor("blob", [0.55, 0.002, 0.62], 0.8, 0.8, 0, 0.5);
        s.edge([0, 0.002, -2.15], [1, 0, 0], [0, 0, 1], 5.8, 0.3, 0.3);
      }} />
      <directionalLight position={[-12, 9, 3]} intensity={0.85} color="#E4ECF7" />
      <pointLight position={[0, 2.6, -0.3]} intensity={4.2} distance={6} decay={2} color="#F4F7FF" />
      <pointLight position={[0, 2.6, -5.5]} intensity={5} distance={9} decay={2} color="#F4F7FF" />
    </group>
  );
};
