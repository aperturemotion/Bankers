// @ts-nocheck
// ★ V45 builder F — THE MEASURING HALL (the station's local frame; the columns stand on z = 0, the wall is 3.2 m behind them):
//   · the floor: polished navy/black marble slabs (1.2 m), clear-coated, a soft mirror laid over it; three REAL openings for the lifts;
//   · the back wall: deep-blue plaster over a navy panelled dado (raised panels, skirting, dado rail), reeded stone pilasters every 2.5 m
//     (base, shaft, capital), a three-step cornice, tall night windows in the bays (stone surround, sill, pediment, brass glazing bars);
//   · brass wall lamps on the pilasters and two opal pendant lamps near the lens (the warm practicals), dust in the key beam;
//   · the wall runs 30 m either way into the fog; no ceiling in view.
//   Architecture never casts the key's shadow (userData.noShadow); it receives it.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { Glow, rnd } from "./kit";
import { bevelBox, DustMotes, Shaft, breathe } from "./mx";
import { brass } from "./p45_props";
import { marbleTex } from "./h_tex";
import { Shade } from "./a_shade";
import { wallTex, windowTex, washTex } from "./f45_tex";
import { X, HATCH, PLINTH } from "./f45_plan";
import { WALL_Z, PIL_X } from "./f45_mech";

const ns = { noShadow: true };
const prep = (g) => { const n = g.index ? g.toNonIndexed() : g; if (!n.attributes.uv) n.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); return n; };
const merge = (list) => mergeGeometries(list.map(prep));
const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const bbox = (w, h, d, x, y, z, r = 0.012) => bevelBox(w, h, d, r, 2).clone().translate(x, y, z);
export const ROOM = { x0: -30, x1: 34, z1: 24, h: 9.4, dado: 1.12, cornice: 7.55, bay: 2.5 };
const BAYS = []; for (let x = PIL_X[0] - 2.5 * 9 + 1.25; x < ROOM.x1; x += 2.5) BAYS.push(x);          // bay centres (windows)
const PILS = []; for (let x = PIL_X[0] - 2.5 * 9; x < ROOM.x1; x += 2.5) PILS.push(x);
const WIN = { w: 1.34, y0: 1.72, y1: 6.3 };
export const PEND = [[0.2, 4.8, 6.2], [1.25, 4.8, 6.2]];

const useRoom = () => useMemo(() => {
  const z = WALL_Z, L = ROOM.x1 - ROOM.x0, xc = (ROOM.x0 + ROOM.x1) / 2;
  // ── floor with the three lift openings ──
  const sh = new THREE.Shape(); sh.moveTo(ROOM.x0, -ROOM.z1); sh.lineTo(ROOM.x1, -ROOM.z1); sh.lineTo(ROOM.x1, -z); sh.lineTo(ROOM.x0, -z); sh.closePath();
  for (const hx of [X.stack, X.zuck, X.page]) { const p = new THREE.Path(), a = HATCH.w / 2, b = HATCH.d / 2; p.moveTo(hx - a, -b); p.lineTo(hx - a, b); p.lineTo(hx + a, b); p.lineTo(hx + a, -b); p.closePath(); sh.holes.push(p); }
  const floorShape = new THREE.ShapeGeometry(sh);
  const floor = floorShape.clone(); { const p = floor.attributes.position, uv = floor.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2.4 + 0.31, p.getY(i) / 2.4 + 0.17); }
  floor.rotateX(-Math.PI / 2);
  // ── wall ──
  const wall = new THREE.PlaneGeometry(L, ROOM.h); { const uv = wall.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / 3, uv.getY(i) * ROOM.h / 3); }
  wall.translate(xc, ROOM.h / 2, z);
  // ── dado: skirting, rail, stiles and raised panels (navy lacquer) ──
  const dado = [box(L, 0.2, 0.05, xc, 0.1, z + 0.025), box(L, 0.05, 0.035, xc, 0.225, z + 0.0175), box(L, 0.07, 0.065, xc, ROOM.dado, z + 0.0325), box(L, 0.03, 0.04, xc, ROOM.dado - 0.06, z + 0.02), box(L, ROOM.dado - 0.3, 0.012, xc, 0.25 + (ROOM.dado - 0.3) / 2, z + 0.006)];
  const panels = [];
  for (const bx of BAYS) for (const s of [-1, 1]) {
    const px = bx + s * 0.49, pw = 0.84, ph = ROOM.dado - 0.44, py = 0.3 + ph / 2 + 0.02;
    panels.push(bbox(pw, ph, 0.02, px, py, z + 0.022, 0.008), bbox(pw - 0.16, ph - 0.16, 0.018, px, py, z + 0.038, 0.012));
  }
  // ── pilasters ──
  const stone = [], reeds = [];
  for (const px of PILS) {
    stone.push(bbox(0.74, 0.34, 0.24, px, 0.17, z + 0.12, 0.012), bbox(0.66, 0.1, 0.2, px, 0.39, z + 0.1, 0.02), bbox(0.56, ROOM.cornice - 0.44 - 0.42, 0.13, px, 0.44 + (ROOM.cornice - 0.86) / 2, z + 0.065, 0.008),
      bbox(0.64, 0.09, 0.18, px, ROOM.cornice - 0.38, z + 0.09, 0.02), bbox(0.72, 0.3, 0.22, px, ROOM.cornice - 0.18, z + 0.11, 0.012));
    for (let k = 0; k < 5; k++) { const g = new THREE.CylinderGeometry(0.036, 0.036, ROOM.cornice - 1.9, 14, 1, false, -Math.PI / 2, Math.PI); g.rotateY(Math.PI / 2); g.translate(px + (k - 2) * 0.094, 1.25 + (ROOM.cornice - 1.9) / 2, z + 0.13); reeds.push(g); }
  }
  // ── cornice (three steps) and a frieze band ──
  const cor = [box(L, 0.16, 0.14, xc, ROOM.cornice + 0.08, z + 0.07), box(L, 0.14, 0.26, xc, ROOM.cornice + 0.23, z + 0.13), box(L, 0.12, 0.4, xc, ROOM.cornice + 0.36, z + 0.2), box(L, 0.05, 0.03, xc, ROOM.cornice - 0.62, z + 0.015)];
  // ── windows: surround, sill, pediment; glass; brass glazing bars ──
  const surr = [], glass = [], bars = [];
  const wh = WIN.y1 - WIN.y0, wy = (WIN.y0 + WIN.y1) / 2;
  for (const bx of BAYS) {
    for (const s of [-1, 1]) surr.push(bbox(0.14, wh + 0.14, 0.11, bx + s * (WIN.w / 2 + 0.07), wy, z + 0.055, 0.012));
    surr.push(bbox(WIN.w + 0.44, 0.1, 0.2, bx, WIN.y0 - 0.05, z + 0.1, 0.014), bbox(WIN.w + 0.28, 0.14, 0.12, bx, WIN.y1 + 0.07, z + 0.06, 0.012), bbox(WIN.w + 0.46, 0.09, 0.19, bx, WIN.y1 + 0.185, z + 0.095, 0.014), bbox(0.26, 0.2, 0.15, bx, WIN.y1 + 0.1, z + 0.075, 0.014));
    const gp = new THREE.PlaneGeometry(WIN.w, wh); gp.translate(bx, wy, z + 0.012); glass.push(gp);
    for (const u of [-1 / 6, 1 / 6]) bars.push(box(0.026, wh, 0.03, bx + u * WIN.w, wy, z + 0.03));
    for (let k = 1; k < 6; k++) bars.push(box(WIN.w, 0.026, 0.03, bx, WIN.y0 + (k * wh) / 6, z + 0.03));
  }
  return { floor, floorShape, wall, dado: merge(dado), panels: merge(panels), stone: merge(stone), reeds: merge(reeds), cornice: merge(cor), surr: merge(surr), glass: merge(glass), bars: merge(bars) };
}, []);

// a brass wall lamp: backplate, a swan-neck arm, an opal bowl lit from within
const WallLamp = ({ position }) => {
  const g = useMemo(() => {
    const arm = new THREE.TorusGeometry(0.12, 0.011, 12, 40, Math.PI); arm.rotateY(Math.PI / 2); arm.rotateX(Math.PI); arm.translate(0, 0, 0.12);
    const bowl = new THREE.LatheGeometry([[0.0, -0.1], [0.05, -0.095], [0.09, -0.07], [0.115, -0.03], [0.125, 0.02], [0.118, 0.06], [0.1, 0.085], [0.07, 0.1], [0.045, 0.104]].map(([r, y]) => new THREE.Vector2(r, y)), 48);
    const cup = new THREE.LatheGeometry([[0.0, -0.135], [0.03, -0.13], [0.055, -0.115], [0.06, -0.098], [0.045, -0.092]].map(([r, y]) => new THREE.Vector2(r, y)), 40);
    return { arm, bowl, cup, plate: bevelBox(0.13, 0.26, 0.02, 0.008, 2) };
  }, []);
  const opal = useMemo(() => new THREE.MeshStandardMaterial({ color: "#FFE9C4", emissive: "#FFC06A", emissiveIntensity: 1.7, roughness: 0.5, side: THREE.DoubleSide }), []);
  const wash = useMemo(() => new THREE.MeshBasicMaterial({ map: washTex(), color: "#FFB45E", transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending, fog: true }), []);
  return (
    <group position={position}>
      <mesh geometry={g.plate} material={brass(0.3)} position={[0, 0, 0.01]} userData={ns} />
      <mesh geometry={g.arm} material={brass(0.3)} userData={ns} />
      <group position={[0, 0.02, 0.24]}>
        <mesh geometry={g.cup} material={brass(0.3)} userData={ns} />
        <mesh geometry={g.bowl} material={opal} userData={ns} />
        <Glow position={[0, 0.02, 0.06]} size={1.0} color="#FFB868" opacity={0.42} />
      </group>
      <mesh material={wash} position={[0, 0.35, 0.05]} userData={ns}><planeGeometry args={[1.5, 2.6]} /></mesh>
    </group>
  );
};
// an opal globe pendant on a brass rod (two hang near the lens, high in the frame: one over each column in the last framing, clear of the two boards' way down)
const Pendant = ({ position, f, seed = 0 }) => {
  const g = useMemo(() => ({
    globe: new THREE.SphereGeometry(0.2, 56, 40), cap: new THREE.LatheGeometry([[0.0, 0.3], [0.03, 0.3], [0.035, 0.24], [0.09, 0.205], [0.12, 0.17], [0.125, 0.15], [0.11, 0.145]].map(([r, y]) => new THREE.Vector2(r, y)), 48),
    rod: new THREE.CylinderGeometry(0.012, 0.012, 4, 16), ring: new THREE.TorusGeometry(0.204, 0.008, 10, 64),
  }), []);
  const opal = useMemo(() => new THREE.MeshStandardMaterial({ color: "#FFEBCB", emissive: "#FFBE66", emissiveIntensity: 1.5, roughness: 0.45 }), []);
  const sw = 0.004 * breathe(f, seed + 5);
  return (
    <group position={[position[0], position[1] + 4.3, position[2]]} rotation={[0, 0, sw]}>
      <group position={[0, -4.3, 0]}>
        <mesh geometry={g.globe} material={opal} userData={ns} />
        <mesh geometry={g.cap} material={brass(0.3)} userData={ns} />
        <mesh geometry={g.ring} material={brass(0.3)} rotation={[Math.PI / 2, 0, 0]} userData={ns} />
        <mesh geometry={g.rod} material={brass(0.32)} position={[0, 2.3, 0]} userData={ns} />
        <Glow position={[0, 0, 0.1]} size={1.5} color="#FFB868" opacity={0.36} />
      </group>
    </group>
  );
};

export const Room = ({ f }) => {
  const g = useRoom();
  const M = useMemo(() => {
    const fl = marbleTex().clone(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.anisotropy = 8; fl.needsUpdate = true;
    const wt = wallTex().clone(); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.needsUpdate = true;
    return {
      floor: new THREE.MeshPhysicalMaterial({ map: fl, color: "#E2E8F4", roughness: 0.4, metalness: 0, clearcoat: 0.75, clearcoatRoughness: 0.07, envMapIntensity: 0.3 }),
      wall: new THREE.MeshStandardMaterial({ map: wt, color: "#9DB2DA", roughness: 0.86 }),
      dado: new THREE.MeshPhysicalMaterial({ color: "#14325E", roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.25 }),
      panel: new THREE.MeshPhysicalMaterial({ color: "#1A3F74", roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
      stone: new THREE.MeshStandardMaterial({ color: "#56729F", roughness: 0.72 }),
      stone2: new THREE.MeshStandardMaterial({ color: "#6681B3", roughness: 0.68 }),
      glass: new THREE.MeshBasicMaterial({ map: windowTex(), color: "#DDE8FF", fog: true }),
    };
  }, []);
  const refl = useMemo(() => {
    const sh = { ...Reflector.ReflectorShader, fragmentShader: Reflector.ReflectorShader.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0 )", "blendOverlay( base.rgb, color ), 0.2 )") };
    const r = new Reflector(g.floorShape, { textureWidth: 540, textureHeight: 960, color: 0x8A94A4, clipBias: 0.003, multisample: 0, shader: sh });
    r.material.transparent = true; r.material.depthWrite = false; r.material.polygonOffset = true; r.material.polygonOffsetFactor = -1; r.material.polygonOffsetUnits = -1;
    r.rotation.x = -Math.PI / 2; r.position.set(0, 0.004, 0); r.userData.noShadow = true; r.renderOrder = 1;
    return r;
  }, [g]);
  const shade = useMemo(() => {
    const s = new Shade(), z = WALL_Z;
    s.edge([(ROOM.x0 + ROOM.x1) / 2, 0.009, z + 0.05], [1, 0, 0], [0, 0, 1], ROOM.x1 - ROOM.x0, 0.55, 0.5);
    PILS.forEach((px) => s.floor("rect", [px, 0.009, z + 0.2], 1.1, 0.6, 0, 0.45));
    s.floor("rect", [X.musk, 0.009, 0.02], PLINTH.w + 0.5, PLINTH.d + 0.5, 0, 0.6);      // his plinth
    s.floor("rect", [0, 0.009, -0.05], 1.2, 1.1, 0, 0.6);                                // the pier
    return s.meshes();
  }, []);
  return (
    <group>
      <mesh geometry={g.floor} material={M.floor} receiveShadow userData={ns} />
      <primitive object={refl} />
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      <mesh geometry={g.wall} material={M.wall} receiveShadow userData={ns} />
      <mesh geometry={g.dado} material={M.dado} receiveShadow userData={ns} />
      <mesh geometry={g.panels} material={M.panel} receiveShadow userData={ns} />
      <mesh geometry={g.stone} material={M.stone} receiveShadow userData={ns} />
      <mesh geometry={g.reeds} material={M.stone2} receiveShadow userData={ns} />
      <mesh geometry={g.cornice} material={M.stone} receiveShadow userData={ns} />
      <mesh geometry={g.surr} material={M.stone2} receiveShadow userData={ns} />
      <mesh geometry={g.glass} material={M.glass} userData={ns} />
      <mesh geometry={g.bars} material={brass(0.36)} userData={ns} />
      {PIL_X.map((px, i) => <WallLamp key={i} position={[px, 3.25, WALL_Z + 0.17]} />)}
      {/* upgrade round: hung so that both globes are WHOLE in the last framing and wholly out of the travelling one */}
      <Pendant position={[PEND[0][0], PEND[0][1], PEND[0][2]]} f={f} seed={1} />
      <Pendant position={[PEND[1][0], PEND[1][1], PEND[1][2]]} f={f} seed={2} />
      {/* dust in the key beam, and the beam itself (very faint) */}
      <DustMotes f={f} position={[0.6, 3.2, 0.9]} box={[6.5, 6, 2.6]} n={150} size={0.014} opacity={0.42} seed={45} />
      <DustMotes f={f} position={[-1.0, 1.4, 1.6]} box={[2.4, 2.6, 2.2]} n={70} size={0.007} opacity={0.5} seed={46} />
      <Shaft position={[-1.6, 6.4, 1.2]} r0={0.5} r1={2.6} h={9} opacity={0.035} rotation={[0, 0, -0.42]} />
    </group>
  );
};
