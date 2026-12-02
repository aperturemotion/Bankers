// @ts-nocheck
// ★ V41 builder E — THE ARCHIVE + THE READING CORNER (stations `before` and `rule`, one room at origin [1600, 0, 0]).
//   Metres; floor y 0; the back wall at z WALLZ, the camera's side toward +z.
//   · a walnut archive cabinet (flat-file drawers with brass cup pulls and label holders, a recessed kick, a bevelled top slab); on it
//     a run of 21 dark-blue cloth binders, spines stamped GIFTS 2006 … GIFTS 2026 in gilt, each with a brass label holder and a nickel
//     finger hole; brass bookends; in front of them the typed gift letter (an archive copy); on the cabinet's rail the brass plate
//     MORE THAN $60 BILLION GIVEN, its engraving lighting warm on "$60 billion"
//   · above: two walnut shelves of labelled archive boxes, and a brass picture light over the binders (the warm practical)
//   · the reading corner at the run's 2006 end: a round walnut pedestal table on a navy rug, a brass lamp with a linen drum shade
//     (warm practical), a blue leather club chair, a window onto the blue night — and on the table the 1986 magazine lying open
//     (pages that curve up out of the gutter over the page block, the glossy cover's edge under them)
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Glow, clamp01 } from "./kit";
import { LightPool, LightWash } from "./e_fx";
import { ShadeLayer, MovingBlob } from "./e_shade";
import {
  YEARS, spineTex, drawerCardTex, clothTex, pageEdgeTex, letterTex, LETTER_M, plateTex, plateGlowTex, PLATE_M, archBoxTex, walnutTex, floorTex, plasterTex,
  rugTex, nightTex, PAGE_M, PAGE_PX, magLeftTex, magRightTex, quoteWordBox, litBandTex, magCoverEdge,
} from "./e_archtex";

export const WALLZ = -0.62;
export const TOPY = 0.92;                      // the cabinet top's upper face
export const CAB = { x0: -0.98, x1: 0.98, z0: WALLZ, z1: 0.06 };
export const BIND = { pitch: 0.074, w: 0.072, h: 0.315, d: 0.29, back: -0.6 };
export const SPINE_Z = BIND.back + BIND.d;     // −0.31: the spines' front faces
export const binderX = (i) => (i - 10) * BIND.pitch;
export const LETTER = { x: 0.43, z: -0.105, ry: -0.09 };
export const PLATE = { x: 0, y: 0.8425, z: CAB.z1 + 0.0032 };
// the reading corner
export const TABLE = { x: -1.43, z: 0.02, top: 0.62, r: 0.32 };
export const MAG = { x: -1.43, z: 0.07, ry: 0.06 };   // the spread's gutter centre on the table (gutter along local z)
export const LAMPT = { x: -1.98, z: -0.22 };
// the pull quote's centre on the right page, page-local (gutter-origin) metres, and in room coordinates
const PXM = PAGE_M.w / PAGE_PX.w;
export const pagePt = (u, v) => [u * PXM, -PAGE_M.h / 2 + v * PXM];   // right page: canvas px → [d from gutter, z]
export const magToRoom = (x, y, z) => { const c = Math.cos(MAG.ry), s = Math.sin(MAG.ry); return [MAG.x + c * x + s * z, TABLE.top + y, MAG.z - s * x + c * z]; };
export const QUOTE_C = (() => { const [d, z] = pagePt(768, 1080); return magToRoom(d, 0.0058, z); })();
export const DATE_C = (() => { const [d, z] = pagePt(768, 300); return magToRoom(-PAGE_M.w + d, 0.0058, z); })();   // the left page's head

// ── materials ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const useMats = () => useMemo(() => {
  const fl = floorTex(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(3, 3);
  const pl = plasterTex(); pl.wrapS = pl.wrapT = THREE.RepeatWrapping; pl.repeat.set(5, 3);
  const wal = walnutTex(); wal.wrapS = wal.wrapT = THREE.RepeatWrapping;
  const cl = clothTex(); cl.wrapS = cl.wrapT = THREE.RepeatWrapping; cl.repeat.set(2, 2);
  return {
    floor: new THREE.MeshStandardMaterial({ map: fl, roughness: 0.5, metalness: 0.02 }),
    wall: new THREE.MeshStandardMaterial({ map: pl, roughness: 0.92 }),
    wood: new THREE.MeshPhysicalMaterial({ map: wal, roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
    woodDark: new THREE.MeshStandardMaterial({ color: "#120B07", roughness: 0.8 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A050", roughness: 0.3, metalness: 0.9 }),
    nickel: new THREE.MeshStandardMaterial({ color: "#B8C2D0", roughness: 0.25, metalness: 0.95 }),
    cloth: new THREE.MeshStandardMaterial({ map: cl, roughness: 0.85, color: "#FFFFFF" }),
    pages: new THREE.MeshStandardMaterial({ map: pageEdgeTex(), roughness: 0.9 }),
    card: new THREE.MeshStandardMaterial({ color: "#E9E2CF", roughness: 0.85 }),
    leather: new THREE.MeshPhysicalMaterial({ color: "#1C3566", roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.3, sheenColor: new THREE.Color("#6E8FD0") }),
    rug: new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 0.97 }),
    rugEdge: new THREE.MeshStandardMaterial({ color: "#0E1C3A", roughness: 0.95 }),
    night: new THREE.MeshBasicMaterial({ map: nightTex(), fog: false }),
    frame: new THREE.MeshStandardMaterial({ color: "#D9DEE6", roughness: 0.55 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#BFD6F2", roughness: 0.05, transparent: true, opacity: 0.12, depthWrite: false }),
    linen: new THREE.MeshStandardMaterial({ color: "#F2E2C4", roughness: 0.9, emissive: "#FFB060", emissiveIntensity: 0.55, side: THREE.DoubleSide }),
    linenIn: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.05, 0.55), side: THREE.BackSide }),
    hot: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.35, 0.7) }),
  };
}, []);
const mg = (arr) => mergeGeometries(arr.map((g) => (g.index ? g.toNonIndexed() : g)));
const rbox = (w, h, d, r = 0.004, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01));

// ── the room ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Room = ({ m }) => (
  <group>
    <mesh material={m.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.6]}><planeGeometry args={[7, 5]} /></mesh>
    <mesh material={m.wall} position={[-0.25, 1.6, WALLZ]}><planeGeometry args={[4.6, 3.2]} /></mesh>
    {/* the skirting and the picture rail on the back wall */}
    <mesh material={m.wood} position={[-0.25, 0.06, WALLZ + 0.01]}><boxGeometry args={[4.6, 0.12, 0.02]} /></mesh>
    <mesh material={m.wood} position={[-0.25, 2.62, WALLZ + 0.012]}><boxGeometry args={[4.6, 0.05, 0.024]} /></mesh>
    {/* the left wall with the window onto the night */}
    <group position={[-2.5, 0, 0]}>
      <mesh material={m.wall} position={[0, 1.6, -0.385]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.47, 3.2]} /></mesh>
      <mesh material={m.wall} position={[0, 1.6, 2.025]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.95, 3.2]} /></mesh>
      <mesh material={m.wall} position={[0, 0.4, 0.45]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.2, 0.8]} /></mesh>
      <mesh material={m.wall} position={[0, 2.85, 0.45]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.2, 0.7]} /></mesh>
      <mesh material={m.night} position={[-0.12, 1.65, 0.45]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.3, 1.8]} /></mesh>
      <mesh material={m.glass} position={[-0.03, 1.65, 0.45]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.2, 1.7]} /></mesh>
      {/* sash frame, glazing bars, the sill */}
      {[[0.45 - 0.6, 1.65, 0.07, 1.74], [0.45 + 0.6, 1.65, 0.07, 1.74], [0.45, 1.65, 0.035, 1.7]].map(([z, y, w, h], i) => <mesh key={i} material={m.frame} position={[0.01, y, z]}><boxGeometry args={[0.07, h, w]} /></mesh>)}
      {[2.52, 0.78, 1.65].map((y, i) => <mesh key={"h" + i} material={m.frame} position={[0.01, y, 0.45]}><boxGeometry args={[i < 2 ? 0.064 : 0.058, i < 2 ? 0.07 : 0.035, i < 2 ? 1.27 : 1.13]} /></mesh>)}
      <mesh material={m.wood} position={[0.06, 0.76, 0.45]}><boxGeometry args={[0.14, 0.035, 1.4]} /></mesh>
      <mesh material={m.wood} position={[0.01, 0.0575, 0.45]}><boxGeometry args={[0.02, 0.115, 4.0]} /></mesh>
    </group>
    {/* the rug under the reading corner (a real thickness, its top 9 mm above the floor) */}
    <mesh material={[m.rugEdge, m.rugEdge, m.rug, m.rugEdge, m.rugEdge, m.rugEdge]} position={[-1.75, 0.0045, 0.3]}><boxGeometry args={[1.9, 0.009, 1.45]} /></mesh>
  </group>
);

// ── the archive cabinet ──────────────────────────────────────────────────────────────────────────────────────────────────
const DF = 0.058;   // the drawer fronts' face
const Cabinet = ({ m }) => {
  // (a merged geometry keeps no groups, so the card print is ONE material on the whole thin card — its 2-mm edges carry a sliver of it)
  const cardM = useMemo(() => new THREE.MeshStandardMaterial({ map: drawerCardTex(), roughness: 0.85 }), []);
  const g = useMemo(() => {
    const W = CAB.x1 - CAB.x0, D = CAB.z1 - CAB.z0, cx = (CAB.x0 + CAB.x1) / 2, cz = (CAB.z0 + CAB.z1) / 2;
    const drawers = [], pulls = [], holders = [], cards = [];
    const cols = 4, dw = (W - 0.05) / cols;
    [[0.12, 0.42], [0.43, 0.79]].forEach(([y0, y1], r) => {
      for (let k = 0; k < cols; k++) {
        const x = CAB.x0 + 0.025 + dw * (k + 0.5), y = (y0 + y1) / 2;
        drawers.push(rbox(dw - 0.008, y1 - y0 - 0.008, 0.022, 0.005).translate(x, y, DF - 0.011));
        // a brass bar pull on two posts, and a label holder with its card
        pulls.push(rbox(0.11, 0.014, 0.012, 0.005).translate(x, y - 0.05, DF + 0.022));
        [-0.045, 0.045].forEach((px) => pulls.push(new THREE.CylinderGeometry(0.004, 0.005, 0.018, 12).rotateX(Math.PI / 2).translate(x + px, y - 0.05, DF + 0.009)));
        holders.push(rbox(0.09, 0.05, 0.004, 0.0015).translate(x, y + 0.055, DF + 0.002));
        cards.push(new THREE.BoxGeometry(0.078, 0.038, 0.002).translate(x, y + 0.055, DF + 0.0045));
      }
    });
    return {
      body: new THREE.BoxGeometry(W - 0.02, 0.8 - 0.1, (DF - 0.022) - CAB.z0).translate(cx, 0.1 + 0.35, (DF - 0.022 + CAB.z0) / 2),
      kick: new THREE.BoxGeometry(W - 0.08, 0.1, D - 0.08).translate(cx, 0.05, cz - 0.03),
      rail: rbox(W, 0.085, 0.03, 0.004).translate(cx, 0.8425, CAB.z1 - 0.015),
      top: rbox(W + 0.04, 0.035, D + 0.03, 0.008, 3).translate(cx, TOPY - 0.0175, cz + 0.005),
      sides: [CAB.x0, CAB.x1].map((x) => rbox(0.03, 0.82, D, 0.005).translate(x + (x < 0 ? 0.015 : -0.015), 0.1 + 0.41 - 0.02, cz)),
      drawers: mg(drawers), pulls: mg(pulls), holders: mg(holders), cards: mg(cards),
    };
  }, []);
  return (
    <group>
      <mesh geometry={g.kick} material={m.woodDark} />
      <mesh geometry={g.body} material={m.wood} />
      {g.sides.map((s, i) => <mesh key={i} geometry={s} material={m.wood} />)}
      <mesh geometry={g.rail} material={m.wood} />
      <mesh geometry={g.top} material={m.wood} />
      <mesh geometry={g.drawers} material={m.wood} />
      <mesh geometry={g.pulls} material={m.brass} />
      <mesh geometry={g.holders} material={m.brass} />
      <mesh geometry={g.cards} material={cardM} />
    </group>
  );
};

// ── the binders ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const Binders = ({ m }) => {
  const g = useMemo(() => {
    const covers = [], blocks = [], holders = [];
    const yC = TOPY + BIND.h / 2;
    YEARS.forEach((_, i) => {
      const x = binderX(i), dz = (Math.sin(i * 2.3) * 0.5 + 0.5) * 0.004;   // pushed back a few mm here and there
      [-1, 1].forEach((s) => covers.push(rbox(0.0032, BIND.h, BIND.d - 0.02, 0.0012).translate(x + s * (BIND.w / 2 - 0.0016), yC, BIND.back + (BIND.d - 0.02) / 2 - dz)));
      blocks.push(new THREE.BoxGeometry(BIND.w - 0.012, BIND.h - 0.02, BIND.d - 0.04).translate(x, yC, BIND.back + (BIND.d - 0.04) / 2 + 0.006 - dz));
      // the brass frame of the spine's label holder (four thin bars round the card)
      const yc = TOPY + BIND.h * (1 - 635 / 1024), zc = SPINE_Z + 0.0005 - dz, hw = 0.026, hh = 0.0245;
      holders.push(new THREE.BoxGeometry(2 * hw + 0.004, 0.0025, 0.0022).translate(x, yc + hh, zc), new THREE.BoxGeometry(2 * hw + 0.004, 0.0025, 0.0022).translate(x, yc - hh, zc),
        new THREE.BoxGeometry(0.0025, 2 * hh, 0.0022).translate(x - hw, yc, zc), new THREE.BoxGeometry(0.0025, 2 * hh, 0.0022).translate(x + hw, yc, zc));
    });
    return { covers: mg(covers), blocks: mg(blocks), holders: mg(holders), spine: rbox(BIND.w, BIND.h, 0.02, 0.006, 3) };
  }, []);
  const spineMats = useMemo(() => YEARS.map((yr) => {
    const face = new THREE.MeshStandardMaterial({ map: spineTex(yr), roughness: 0.78, metalness: 0.0 });
    return [m.cloth, m.cloth, m.cloth, m.cloth, face, m.cloth];
  }), [m]);
  return (
    <group>
      <mesh geometry={g.covers} material={m.cloth} />
      <mesh geometry={g.blocks} material={m.pages} />
      <mesh geometry={g.holders} material={m.brass} />
      {YEARS.map((yr, i) => <mesh key={yr} geometry={g.spine} material={spineMats[i]} position={[binderX(i), TOPY + BIND.h / 2, SPINE_Z - 0.01 - (Math.sin(i * 2.3) * 0.5 + 0.5) * 0.004]} />)}
      {/* brass bookends at both ends of the run */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * (10.5 * BIND.pitch + 0.006), TOPY, BIND.back + BIND.d / 2 - 0.01]}>
          <mesh material={m.brass} position={[s * 0.05, 0.0025, 0]}><boxGeometry args={[0.1, 0.005, 0.16]} /></mesh>
          <mesh material={m.brass} position={[s * 0.004, 0.11, 0]}><boxGeometry args={[0.006, 0.22, 0.15]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ── the gift letter on the cabinet top ─────────────────────────────────────────────────────────────────────────────────
const Letter = () => {
  const mat = useMemo(() => [null, null, new THREE.MeshStandardMaterial({ map: letterTex(), roughness: 0.82 }), null, null, null].map((x) => x ?? new THREE.MeshStandardMaterial({ color: "#E7E3D6", roughness: 0.9 })), []);
  return (
    <group position={[LETTER.x, TOPY, LETTER.z]} rotation={[0, LETTER.ry, 0]}>
      {/* a second sheet beneath, a few mm askew (the letter's carbon), then the letter */}
      <mesh material={mat} position={[0.004, 0.0006, 0.003]} rotation={[0, 0.03, 0]}><boxGeometry args={[LETTER_M.w, 0.0005, LETTER_M.h]} /></mesh>
      <mesh material={mat} position={[0, 0.0016, 0]}><boxGeometry args={[LETTER_M.w, 0.0005, LETTER_M.h]} /></mesh>
    </group>
  );
};

// ── the brass plate (lit = 0 → 1 on "$60 billion") ───────────────────────────────────────────────────────────────────────
const Plate = ({ m, lit }) => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: plateTex(), roughness: 0.32, metalness: 0.75, emissiveMap: plateGlowTex(), emissive: new THREE.Color("#FFB45C"), emissiveIntensity: 0 }), []);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({ color: "#B88E44", roughness: 0.3, metalness: 0.9 }), []);
  const back = useMemo(() => rbox(PLATE_M.w + 0.006, PLATE_M.h + 0.006, 0.004, 0.0018), []);
  mat.emissiveIntensity = 2.6 * lit;
  return (
    <group position={[PLATE.x, PLATE.y, PLATE.z]}>
      <mesh geometry={back} material={edge} position={[0, 0, -0.001]} />
      <mesh material={mat} position={[0, 0, 0.002]}><planeGeometry args={[PLATE_M.w, PLATE_M.h]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} material={m.brass} position={[s * (PLATE_M.w / 2 - 0.011), 0, 0.0022]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0042, 0.0046, 0.0024, 18]} /></mesh>)}
      <LightWash position={[0, 0, 0.0045]} w={PLATE_M.w * 1.5} h={0.2} color="#FFB868" opacity={0.24 * lit} />
    </group>
  );
};

// ── the upper shelves with their archive boxes, and the picture light over the binders ───────────────────────────────────
const UpperShelves = ({ m }) => {
  const mats = useMemo(() => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const f = new THREE.MeshStandardMaterial({ map: archBoxTex(i), roughness: 0.85 }); const s = new THREE.MeshStandardMaterial({ color: i % 2 ? "#2B3A55" : "#33445F", roughness: 0.85 }); return [s, s, s, s, f, s]; }), []);
  const boxG = useMemo(() => rbox(0.25, 0.27, 0.28, 0.006), []);
  const shelfG = useMemo(() => rbox(2.0, 0.03, 0.31, 0.005), []);
  const plG = useMemo(() => ({ top: rbox(1.1, 0.006, 0.062, 0.002), lip: rbox(1.1, 0.03, 0.005, 0.002) }), []);
  const shelves = [1.5, 1.98];
  return (
    <group>
      {shelves.map((y, r) => (
        <group key={r}>
          <mesh material={m.wood} geometry={shelfG} position={[0, y - 0.015, WALLZ + 0.155]} />
          {[-0.85, 0, 0.85].map((x, k) => <mesh key={k} material={m.brass} position={[x, y - 0.06, WALLZ + 0.08]}><boxGeometry args={[0.012, 0.09, 0.14]} /></mesh>)}
          {[0, 1, 2, 3, 4, 5, 6].map((k) => { const i = (k + r * 3) % 8; if ((k + r) % 7 === 5) return null; return <mesh key={k} geometry={boxG} material={mats[i]} position={[-0.8 + k * 0.268, y + 0.135, WALLZ + 0.16]} rotation={[0, (Math.sin(k * 3 + r) * 0.02), 0]} />; })}
        </group>
      ))}
      {/* the brass picture light under the lower shelf's front edge, throwing warm light down onto the spines */}
      {/* an open-bottomed brass channel: top plate, two lips, end caps; the lit strip recessed inside (never seen from above) */}
      <group position={[0, 1.43, -0.27]}>
        {[-0.45, 0.45].map((x) => <mesh key={x} material={m.brass} position={[x, 0.024, -0.04]}><cylinderGeometry args={[0.005, 0.005, 0.045, 12]} /></mesh>)}
        <mesh material={m.brass} geometry={plG.top} position={[0, 0.003, 0]} />
        {[-1, 1].map((s) => <mesh key={"l" + s} material={m.brass} geometry={plG.lip} position={[0, -0.012, s * 0.0285]} />)}
        {[-1, 1].map((s) => <mesh key={"c" + s} material={m.brass} position={[s * 0.553, -0.01, 0]}><boxGeometry args={[0.006, 0.026, 0.062]} /></mesh>)}
        <mesh material={m.hot} position={[0, -0.006, 0]}><boxGeometry args={[1.06, 0.003, 0.04]} /></mesh>
      </group>
    </group>
  );
};

// ── the reading corner ───────────────────────────────────────────────────────────────────────────────────────────────────
const SideTable = ({ m }) => {
  const g = useMemo(() => {
    const prof = [[0.0, 0.0], [0.2, 0.0], [0.2, 0.02], [0.16, 0.035], [0.06, 0.06], [0.045, 0.09], [0.05, 0.12], [0.035, 0.16], [0.032, 0.42], [0.045, 0.45], [0.04, 0.5], [0.06, 0.55], [0.1, 0.575], [0.0, 0.575]].map(([x, y]) => new THREE.Vector2(x, y));
    return { ped: new THREE.LatheGeometry(prof, 48), top: new THREE.CylinderGeometry(TABLE.r, TABLE.r, 0.03, 72).translate(0, TABLE.top - 0.015, 0),
      edge: new THREE.TorusGeometry(TABLE.r, 0.0148, 12, 96).rotateX(Math.PI / 2).translate(0, TABLE.top - 0.015, 0), apron: new THREE.CylinderGeometry(TABLE.r - 0.03, TABLE.r - 0.03, 0.05, 72, 1, true).translate(0, TABLE.top - 0.058, 0) };
  }, []);
  return (
    <group position={[TABLE.x, 0, TABLE.z]}>
      <mesh geometry={g.ped} material={m.wood} />
      <mesh geometry={g.apron} material={m.wood} />
      <mesh geometry={g.top} material={m.wood} />
      <mesh geometry={g.edge} material={m.wood} />
    </group>
  );
};
export const LAMP_BULB = [LAMPT.x, 1.4, LAMPT.z];
// a brass floor reading lamp beside the chair: weighted base, a reeded pole, a linen drum shade (the reading corner's warm practical)
const FloorLamp = ({ m }) => {
  const g = useMemo(() => {
    const prof = [[0, 0], [0.16, 0], [0.16, 0.012], [0.14, 0.028], [0.05, 0.045], [0.03, 0.07], [0.016, 0.09], [0.0, 0.09]].map(([x, y]) => new THREE.Vector2(x, y));
    return { base: new THREE.LatheGeometry(prof, 56), pole: new THREE.CylinderGeometry(0.011, 0.013, 1.3, 20).translate(0, 0.09 + 0.65, 0), shade: new THREE.CylinderGeometry(0.15, 0.19, 0.24, 64, 1, true) };
  }, []);
  return (
    <group position={[LAMPT.x, 0.009, LAMPT.z]}>
      <mesh geometry={g.base} material={m.brass} />
      <mesh geometry={g.pole} material={m.brass} />
      {[0.5, 0.95].map((y) => <mesh key={y} material={m.brass} position={[0, y, 0]}><cylinderGeometry args={[0.017, 0.017, 0.02, 20]} /></mesh>)}
      <mesh geometry={g.shade} material={m.linen} position={[0, 1.45, 0]} userData={{ noShadow: true }} />
      <mesh material={m.linenIn} position={[0, 1.45, 0]} userData={{ noShadow: true }}><cylinderGeometry args={[0.145, 0.185, 0.235, 48, 1, true]} /></mesh>
      {[1.33, 1.57].map((y, i) => <mesh key={i} material={m.brass} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[i ? 0.15 : 0.19, 0.003, 8, 72]} /></mesh>)}
      <mesh material={m.brass} position={[0, 1.6, 0]}><sphereGeometry args={[0.014, 16, 12]} /></mesh>
    </group>
  );
};
const ClubChair = ({ m }) => {
  const g = useMemo(() => ({ base: rbox(0.82, 0.3, 0.8, 0.05, 4), seat: rbox(0.56, 0.12, 0.6, 0.05, 4), back: rbox(0.82, 0.46, 0.2, 0.07, 4), arm: rbox(0.15, 0.32, 0.8, 0.06, 4) }), []);
  return (
    <group position={[-2.02, 0, 0.62]} rotation={[0, 0.75, 0]}>
      {[[-0.34, -0.32], [0.34, -0.32], [-0.34, 0.32], [0.34, 0.32]].map(([x, z], i) => <mesh key={i} material={m.woodDark} position={[x, 0.04, z]}><cylinderGeometry args={[0.022, 0.018, 0.08, 16]} /></mesh>)}
      <mesh geometry={g.base} material={m.leather} position={[0, 0.23, 0]} />
      <mesh geometry={g.seat} material={m.leather} position={[0, 0.43, 0.06]} />
      <mesh geometry={g.back} material={m.leather} position={[0, 0.6, -0.3]} rotation={[-0.12, 0, 0]} />
      {[-1, 1].map((s) => <mesh key={s} geometry={g.arm} material={m.leather} position={[s * 0.335, 0.53, 0.0]} />)}
    </group>
  );
};

// ── the magazine (Fortune, September 29, 1986) lying open; lit1/lit2 = the warm light on "anything" / "nothing" (0 → 1) ─────
const prof = (d) => 0.0012 + 0.0046 * (1 - Math.exp(-d / 0.012)) - 0.0015 * Math.pow(d / PAGE_M.w, 2);
const bentPage = (side) => {   // side +1: the right page (gutter at its left edge), −1: the left page
  const g = new THREE.PlaneGeometry(PAGE_M.w, PAGE_M.h, 56, 4); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), d = side > 0 ? x + PAGE_M.w / 2 : PAGE_M.w / 2 - x; p.setX(i, side * d); p.setY(i, prof(d)); }
  g.computeVertexNormals(); return g;
};
const LitWord = ({ word, k }) => {
  const box = useMemo(() => { const c = document.createElement("canvas").getContext("2d"); return quoteWordBox(c, word); }, [word]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: litBandTex(), color: new THREE.Color(1.0, 0.78, 0.42), transparent: true, premultipliedAlpha: true, depthWrite: false, toneMapped: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.OneMinusSrcAlphaFactor, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), []);
  if (!box || k <= 0.002) return null;
  const pad = 14, x0 = box.x0 - pad, x1 = box.x1 + pad, wipe = clamp01(k * 1.6);
  const [d0, z0] = pagePt(x0, box.y0 - 10), [d1, z1] = pagePt(x1, box.y1 + 10);
  const wd = (d1 - d0) * wipe;
  mat.opacity = Math.min(1, k * 2) * 0.85;
  return (
    <mesh material={mat} position={[d0 + wd / 2, prof((d0 + d1) / 2) + 0.0006, (z0 + z1) / 2]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4} userData={{ noShadow: true }}>
      <planeGeometry args={[Math.max(1e-4, wd), z1 - z0]} />
    </mesh>
  );
};
const Magazine = ({ lit1 = 0, lit2 = 0 }) => {
  const g = useMemo(() => ({ L: bentPage(-1), R: bentPage(1) }), []);
  const mats = useMemo(() => ({
    L: new THREE.MeshStandardMaterial({ map: magLeftTex(), roughness: 0.8, side: THREE.DoubleSide }),
    R: new THREE.MeshStandardMaterial({ map: magRightTex(), roughness: 0.8, side: THREE.DoubleSide }),
    block: new THREE.MeshStandardMaterial({ map: pageEdgeTex(), roughness: 0.9 }),
    cover: new THREE.MeshPhysicalMaterial({ color: magCoverEdge, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
  }), []);
  const BW = PAGE_M.w - 0.032;
  return (
    <group position={[MAG.x, TABLE.top, MAG.z]} rotation={[0, MAG.ry, 0]}>
      <mesh material={mats.cover} position={[0, 0.0006, 0]}><boxGeometry args={[2 * PAGE_M.w + 0.006, 0.0012, PAGE_M.h + 0.004]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} material={mats.block} position={[s * (0.031 + BW / 2), 0.0012 + 0.0014, 0]}><boxGeometry args={[BW, 0.0028, PAGE_M.h - 0.002]} /></mesh>)}
      <mesh geometry={g.L} material={mats.L} />
      <mesh geometry={g.R} material={mats.R} />
      <LitWord word="anything" k={lit1} />
      <LitWord word="nothing" k={lit2} />
    </group>
  );
};

// ── the whole set ────────────────────────────────────────────────────────────────────────────────────────────────────────
export const ArchiveSet = ({ plate = 0, lit1 = 0, lit2 = 0 }) => {
  const m = useMats();
  const spot = useMemo(() => {
    const s = new THREE.SpotLight("#FFC48A", 2.2, 2.2, 1.05, 0.85, 1.4);
    s.position.set(0, 1.41, -0.26); s.target.position.set(0, 1.0, -0.34); s.castShadow = false; return s;
  }, []);
  return (
    <group>
      <Room m={m} />
      <Cabinet m={m} />
      <Binders m={m} />
      <Letter />
      <Plate m={m} lit={plate} />
      <UpperShelves m={m} />
      <SideTable m={m} />
      <FloorLamp m={m} />
      <ClubChair m={m} />
      <Magazine lit1={lit1} lit2={lit2} />
      <primitive object={spot} /><primitive object={spot.target} />
      {/* the table lamp: a warm point under the shade (no shadow; the key casts), its glow kept small */}
      <pointLight position={[LAMP_BULB[0], LAMP_BULB[1], LAMP_BULB[2]]} intensity={1.6} distance={3.0} decay={1.4} color="#FFC07A" />
      <LightPool position={[TABLE.x - 0.12, TABLE.top + 0.0009, TABLE.z - 0.08]} r={0.36} sx={1.1} color="#FFC27A" opacity={0.12} />
      <LightPool position={[LAMPT.x + 0.15, 0.011, LAMPT.z + 0.25]} r={0.8} color="#FFC27A" opacity={0.08} />
      <LightWash position={[LAMPT.x + 0.1, 1.25, WALLZ + 0.004]} w={1.1} h={1.1} color="#FFB868" opacity={0.12} />
      <LightWash position={[0, 1.15, WALLZ + 0.004]} w={2.6} h={0.7} color="#FFB868" opacity={0.08} />
      <ShadeLayer build={(s) => {
        // the cabinet's foot, the back wall's foot and corner, the binders' base on the top, the plate's edge
        s.edge([0, 0.002, CAB.z1 + 0.002], [1, 0, 0], [0, 0, 1], CAB.x1 - CAB.x0, 0.3, 0.5);
        s.edge([CAB.x0 - 0.002, 0.002, -0.28], [0, 0, 1], [-1, 0, 0], 0.68, 0.22, 0.4);
        s.edge([CAB.x1 + 0.002, 0.002, -0.28], [0, 0, 1], [1, 0, 0], 0.68, 0.22, 0.4);
        s.edge([-0.25, 0.002, WALLZ + 0.025], [1, 0, 0], [0, 0, 1], 4.6, 0.4, 0.45);
        s.edge([-0.25, 0.122, WALLZ + 0.003], [1, 0, 0], [0, 1, 0], 4.6, 0.25, 0.3);
        s.edge([0, TOPY + 0.0006, SPINE_Z + 0.002], [1, 0, 0], [0, 0, 1], 21 * BIND.pitch, 0.06, 0.45);
        s.edge([0, TOPY + 0.002, WALLZ + 0.003], [1, 0, 0], [0, 1, 0], CAB.x1 - CAB.x0, 0.35, 0.35);
        s.edge([0, 1.485, WALLZ + 0.003], [1, 0, 0], [0, -1, 0], 2.0, 0.2, 0.35);
        s.edge([0, 1.5 + 0.002, WALLZ + 0.003], [1, 0, 0], [0, 1, 0], 2.0, 0.25, 0.3);
        s.edge([0, 1.98 + 0.002, WALLZ + 0.003], [1, 0, 0], [0, 1, 0], 2.0, 0.25, 0.3);
        s.floor("rect", [LETTER.x + 0.006, TOPY + 0.0003, LETTER.z + 0.008], LETTER_M.w + 0.03, LETTER_M.h + 0.03, LETTER.ry, 0.3);
        // the reading corner: the pedestal's foot, the lamp's base, the magazine on the table, the chair
        s.floor("blob", [TABLE.x, 0.0095, TABLE.z], 0.62, 0.62, 0, 0.55);
        s.floor("blob", [TABLE.x + 0.06, 0.0095, TABLE.z - 0.05], 1.0, 0.9, 0, 0.3);
        s.floor("blob", [LAMPT.x, 0.0095, LAMPT.z], 0.42, 0.42, 0, 0.6);
        s.floor("rect", [MAG.x + 0.01, TABLE.top + 0.0004, MAG.z + 0.01], 2 * PAGE_M.w + 0.05, PAGE_M.h + 0.05, MAG.ry, 0.35);
        s.floor("rect", [-2.0, 0.0095, 0.64], 1.1, 1.1, 0.75, 0.5);
        s.edge([-2.5 + 0.002, 0.002, 0.3], [0, 0, 1], [1, 0, 0], 4.0, 0.35, 0.4);
      }} />
    </group>
  );
};
