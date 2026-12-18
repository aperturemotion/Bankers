// @ts-nocheck
// ★ V45 builder D — THE TWO STOCKS: the private office of THE EXCHANGE (one room for `swings` and `dec4`): navy marble floor and rug,
//   panelled back wall with a tall night window, velvet drapes, two brass sconces, a credenza of ledgers, a tufted leather chair, the
//   walnut partner's desk with its tooled leather top and brass pulls, a cobalt-glass banker's lamp, pen tray, loose certificates.
//   Desk coordinates: the floor is y 0, the desk's leather is y DESK_Y, the camera side is +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Glow, rnd } from "./kit";
import { bevelBox, DustMotes } from "./mx";
import { LOOK, brass, steel, darkSteel, enamel, CertSheet45 } from "./p45_props";
import { marbleTex, marbleRough, damaskTex } from "./h_tex";
import * as TX from "./d45_tex";
import { TOP, DESK_Y, SX, TS, GX, GZ, CAL, CANDLE, EASEL_Z, Contact, PlatformScale, TotalGauge, FlipCalendar, NamePlates, DayCandle } from "./d45_parts";

const DX = 0.15, DW = 2.0, DD = 0.95;          // the desk: centre x, width, depth
const WALL_Z = -2.5;
export const LAMP_AT = [-0.63, -0.27];

const useM = () => useMemo(() => {
  const wal = (rx, ry, seed = 3, rough = 0.38) => new THREE.MeshStandardMaterial({ map: TX.rep(TX.walnut(seed), rx, ry, "w" + seed), roughness: rough, metalness: 0.04 });
  const fl = marbleTex().clone(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(5, 4); fl.needsUpdate = true;
  const flr = marbleRough().clone(); flr.wrapS = flr.wrapT = THREE.RepeatWrapping; flr.repeat.set(5, 4); flr.needsUpdate = true;
  const leatherSide = new THREE.MeshStandardMaterial({ color: "#10264B", roughness: 0.6 });
  const inlayTop = new THREE.MeshStandardMaterial({ map: TX.inlayTex(), roughnessMap: TX.inlayMR(), metalnessMap: TX.inlayMR(), roughness: 1, metalness: 1, bumpMap: TX.inlayBump(), bumpScale: 0.6 });
  const lb = TX.rep(TX.leatherBump(), 3, 4, "lb");
  return {
    floor: new THREE.MeshStandardMaterial({ map: fl, roughnessMap: flr, roughness: 0.5, metalness: 0.1 }),
    rug: new THREE.MeshStandardMaterial({ map: TX.rugTex(), roughness: 0.95 }),
    top: wal(2, 1, 3, 0.3), carcass: wal(1, 1, 5, 0.4), drawer: wal(1, 0.5, 7, 0.36), dark: new THREE.MeshStandardMaterial({ color: "#1B0F08", roughness: 0.5 }),
    inlay: [leatherSide, leatherSide, inlayTop, leatherSide, leatherSide, leatherSide],
    paint: new THREE.MeshStandardMaterial({ map: TX.rep(TX.paint(), 4, 2, "p42"), roughness: 0.62 }),
    paintLight: new THREE.MeshStandardMaterial({ color: "#234A82", roughness: 0.55 }),
    damask: new THREE.MeshStandardMaterial({ map: TX.rep(damaskTex(), 2, 3, "dm"), roughness: 0.85, color: "#9DB6DE" }),
    night: new THREE.MeshBasicMaterial({ map: TX.nightTex(), color: "#B9CCEC" }),
    frame: new THREE.MeshStandardMaterial({ color: "#16335F", roughness: 0.45 }),
    velvet: new THREE.MeshStandardMaterial({ color: "#0C2350", roughness: 0.95, side: THREE.DoubleSide }),
    chair: new THREE.MeshStandardMaterial({ map: TX.rep(TX.leather("chair", "#122B57"), 2, 2, "lch"), bumpMap: lb, bumpScale: 0.4, roughness: 0.48 }),
    cobalt: new THREE.MeshPhysicalMaterial({ color: "#0B3C9A", roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.06, emissive: new THREE.Color("#1B55C8"), emissiveIntensity: 0.3 }),
    lining: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.8, 0.52), side: THREE.BackSide }),
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.55, 0.95) }),
    shade: new THREE.MeshStandardMaterial({ map: TX.shadeTex(), emissiveMap: TX.shadeTex(), emissive: new THREE.Color("#FFC27A"), emissiveIntensity: 0.9, roughness: 0.9, side: THREE.DoubleSide }),
    ink: new THREE.MeshPhysicalMaterial({ color: "#0A1730", roughness: 0.08, clearcoat: 1 }),
    crystal: new THREE.MeshPhysicalMaterial({ color: "#CFE2FF", roughness: 0.05, metalness: 0, transparent: true, opacity: 0.42, clearcoat: 1, depthWrite: false }),
  };
}, []);

// a pleated drape: a sheet whose folds deepen toward the hem
const drapeGeo = (w, h, folds, seed) => {
  const g = new THREE.PlaneGeometry(w, h, folds * 10, 12), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), t = 0.5 - y / h; p.setZ(i, (0.03 + 0.03 * t) * Math.sin((x / w) * folds * 2 * Math.PI + seed) + 0.012 * Math.sin((x / w) * folds * 5.3 + seed * 2)); }
  g.computeVertexNormals(); return g;
};
const BailPull = ({ position, w = 0.1 }) => (
  <group position={position}>
    {[-w / 2, w / 2].map((x) => <mesh key={x} material={brass(0.28)} position={[x, 0, 0.004]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.012, 0.014, 0.008, 24]} /></mesh>)}
    <mesh material={brass(0.22)} position={[0, 0, 0.011]} rotation={[-0.45, 0, Math.PI]}><torusGeometry args={[w / 2, 0.0038, 10, 32, Math.PI]} /></mesh>
  </group>
);

const Desk = ({ m }) => {
  const peds = [[-0.7, 0.6], [0.7, 0.6]];          // pedestal centres (desk-local x), width
  return (
    <group position={[DX, 0, 0]}>
      {/* the top: a moulded walnut slab, the tooled leather let into it (one piece), a brass string line round the edge */}
      <mesh geometry={bevelBox(DW, 0.05, DD, 0.012, 5)} material={m.top} position={[0, TOP - 0.025, 0]} />
      <mesh geometry={bevelBox(DW - 0.03, 0.02, DD - 0.03, 0.006)} material={m.carcass} position={[0, TOP - 0.06, 0]} />
      <mesh material={m.inlay} position={[0, DESK_Y - 0.003, 0]}><boxGeometry args={[TX.INLAY.w, 0.006, TX.INLAY.d]} /></mesh>
      {/* the two pedestals on their plinths, the frieze over the kneehole, the modesty panel */}
      {peds.map(([x, w], i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh geometry={bevelBox(w + 0.02, 0.08, DD - 0.08, 0.006)} material={m.dark} position={[0, 0.04, 0]} />
          <mesh geometry={bevelBox(w, 0.63, DD - 0.1, 0.006)} material={m.carcass} position={[0, 0.395, 0]} />
          {/* drawer fronts on the camera side: three, graduated, each a raised panel with a bail pull; a keyhole on the top one */}
          {[[0.625, 0.13], [0.455, 0.17], [0.235, 0.23]].map(([y, h], j) => (
            <group key={j} position={[0, y, (DD - 0.1) / 2]}>
              <mesh geometry={bevelBox(w - 0.07, h, 0.02, 0.006)} material={m.drawer} position={[0, 0, 0.004]} />
              <mesh geometry={bevelBox(w - 0.15, h - 0.06, 0.012, 0.004)} material={m.carcass} position={[0, 0, 0.014]} />
              <BailPull position={[0, 0, 0.02]} w={0.11} />
              {j === 0 && <mesh material={brass(0.3)} position={[0, 0.036, 0.0165]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.007, 0.007, 0.004, 20]} /></mesh>}
            </group>
          ))}
          {/* the far side: plain raised panels */}
          <mesh geometry={bevelBox(w - 0.1, 0.5, 0.014, 0.005)} material={m.drawer} position={[0, 0.4, -(DD - 0.1) / 2 - 0.004]} />
        </group>
      ))}
      <mesh geometry={bevelBox(0.82, 0.11, DD - 0.12, 0.005)} material={m.carcass} position={[0, 0.655, 0]} />
      <mesh geometry={bevelBox(0.74, 0.075, 0.02, 0.005)} material={m.drawer} position={[0, 0.655, (DD - 0.12) / 2 + 0.004]} />
      {[-0.2, 0.2].map((x) => <mesh key={x} geometry={G_KNOB()} material={brass(0.25)} position={[x, 0.655, (DD - 0.12) / 2 + 0.014]} />)}
      <mesh geometry={bevelBox(0.82, 0.45, 0.02, 0.004)} material={m.drawer} position={[0, 0.4, -0.36]} />
    </group>
  );
};
let _knob = null;
const G_KNOB = () => (_knob ??= (() => { const g = new THREE.LatheGeometry([[0, 0], [0.006, 0], [0.005, 0.008], [0.011, 0.014], [0.012, 0.02], [0.008, 0.025], [0, 0.026]].map(([r, y]) => new THREE.Vector2(r, y)), 28); g.rotateX(Math.PI / 2); return g; })());

const Lamp = ({ m }) => {
  const H = 0.37, X = LAMP_AT[0], Z = LAMP_AT[1];
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(X + 0.2, DESK_Y, Z + 0.24); return o; }, []);
  return (
    <group>
      <group position={[X, DESK_Y, Z]}>
        <mesh material={brass(0.24)} position={[0, 0.011, 0]} scale={[1.35, 1, 1]}><cylinderGeometry args={[0.075, 0.084, 0.022, 56]} /></mesh>
        <mesh material={brass(0.24)} position={[0, 0.022, 0]} scale={[1.35, 0.55, 1]}><sphereGeometry args={[0.06, 48, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={brass(0.24)} position={[0, 0.2, 0]}><cylinderGeometry args={[0.008, 0.0105, 0.34, 24]} /></mesh>
        {[0.075, 0.2, 0.33].map((y) => <mesh key={y} material={brass(0.2)} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.0135, 0.004, 10, 28]} /></mesh>)}
        <mesh material={brass(0.24)} position={[0, H + 0.02, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.0055, 0.0055, 0.25, 14]} /></mesh>
        <group position={[0, H - 0.005, 0.045]} rotation={[0.22, 0, 0]}>
          <mesh material={m.cobalt} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.075, 0.075, 0.3, 64, 1, true, 0, Math.PI]} /></mesh>
          <mesh material={m.lining} rotation={[0, 0, Math.PI / 2]} userData={{ noShadow: true }}><cylinderGeometry args={[0.0705, 0.0705, 0.292, 64, 1, true, 0, Math.PI]} /></mesh>
          {[-0.152, 0.152].map((x, i) => <mesh key={i} material={brass(0.24)} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.078, 0.078, 0.006, 64, 1, false, 0, Math.PI]} /></mesh>)}
          <mesh material={m.bulb} rotation={[0, 0, Math.PI / 2]} position={[0, -0.018, 0]} userData={{ noShadow: true }}><cylinderGeometry args={[0.013, 0.013, 0.17, 20]} /></mesh>
          <mesh material={brass(0.3)} position={[0.07, -0.06, 0.04]}><cylinderGeometry args={[0.0011, 0.0011, 0.06, 6]} /></mesh>
          <mesh material={brass(0.25)} position={[0.07, -0.093, 0.04]}><sphereGeometry args={[0.005, 14, 10]} /></mesh>
        </group>
      </group>
      <primitive object={tgt} />
      <spotLight position={[X, DESK_Y + H - 0.04, Z + 0.05]} target={tgt} angle={0.9} penumbra={0.8} intensity={2.2} distance={1.5} decay={2} color="#FFC890" />
      <pointLight position={[X, DESK_Y + H + 0.07, Z]} intensity={0.2} distance={0.8} decay={2} color="#FFD7A0" />
      <Glow position={[X, DESK_Y + H - 0.03, Z + 0.09]} size={0.34} color="#FFC97A" opacity={0.32} />
    </group>
  );
};

const Chair = ({ m }) => (
  <group position={[0.82, 0, -1.12]} rotation={[0, -0.3, 0]}>
    <mesh material={darkSteel(0.4)} position={[0, 0.28, 0]}><cylinderGeometry args={[0.03, 0.04, 0.36, 24]} /></mesh>
    {[0, 1, 2, 3, 4].map((k) => (
      <group key={k} rotation={[0, (k / 5) * Math.PI * 2, 0]}>
        <mesh geometry={bevelBox(0.3, 0.035, 0.05, 0.008)} material={brass(0.3)} position={[0.16, 0.085, 0]} />
        <mesh material={darkSteel(0.5)} position={[0.3, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.03, 0.03, 0.03, 20]} /></mesh>
      </group>
    ))}
    <mesh geometry={bevelBox(0.62, 0.13, 0.6, 0.04, 5)} material={m.chair} position={[0, 0.5, 0.02]} />
    <group position={[0, 0.56, -0.27]} rotation={[-0.1, 0, 0]}>
      <mesh geometry={bevelBox(0.68, 0.84, 0.13, 0.05, 5)} material={m.chair} position={[0, 0.42, 0]} />
      {/* deep buttoning and a nail-head trim */}
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: r % 2 ? 3 : 4 }, (_, c) => { const n = r % 2 ? 3 : 4; return <mesh key={r + "|" + c} material={brass(0.3)} position={[(c - (n - 1) / 2) * 0.15, 0.14 + r * 0.14, 0.064]}><sphereGeometry args={[0.011, 14, 10]} /></mesh>; }))}
      {Array.from({ length: 23 }, (_, i) => <mesh key={"t" + i} material={brass(0.28)} position={[-0.33 + i * 0.03, 0.83, 0.05]}><sphereGeometry args={[0.006, 10, 8]} /></mesh>)}
      {[-1, 1].map((s) => Array.from({ length: 26 }, (_, i) => <mesh key={s + "|" + i} material={brass(0.28)} position={[s * 0.332, 0.05 + i * 0.03, 0.05]}><sphereGeometry args={[0.006, 10, 8]} /></mesh>))}
    </group>
    {[-1, 1].map((s) => (
      <group key={s}>
        <mesh geometry={bevelBox(0.09, 0.26, 0.5, 0.035, 4)} material={m.chair} position={[s * 0.345, 0.66, 0]} />
      </group>
    ))}
  </group>
);

const Sconce = ({ m, x }) => (
  <group position={[x, 1.95, WALL_Z + 0.06]}>
    <mesh geometry={bevelBox(0.09, 0.24, 0.018, 0.006)} material={brass(0.26)} position={[0, 0, 0.012]} />
    <mesh material={brass(0.24)} position={[0, -0.04, 0.07]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.055, 0.007, 12, 28, Math.PI]} /></mesh>
    <mesh material={brass(0.24)} position={[0, -0.03, 0.125]}><cylinderGeometry args={[0.022, 0.012, 0.022, 24]} /></mesh>
    <mesh material={enamel("#F1ECDD", 0.5)} position={[0, 0.02, 0.125]}><cylinderGeometry args={[0.009, 0.009, 0.08, 16]} /></mesh>
    <mesh material={m.shade} position={[0, 0.1, 0.125]}><cylinderGeometry args={[0.045, 0.075, 0.12, 40, 1, true]} /></mesh>
    <Glow position={[0, 0.1, 0.16]} size={0.9} color="#FFC97A" opacity={0.5} />
    <pointLight position={[0, 0.12, 0.2]} intensity={1.1} distance={2.6} decay={2} color="#FFC890" />
  </group>
);

const BackWall = ({ m }) => {
  const W0 = -0.33, W1 = 0.57, WY0 = 1.05, WY1 = 3.3, z = WALL_Z;
  const drapes = useMemo(() => [drapeGeo(0.36, 3.2, 4, 1.3), drapeGeo(0.36, 3.2, 4, 4.1)], []);
  return (
    <group>
      {/* the wall in pieces round the window opening */}
      <mesh material={m.paint} position={[(W0 - 3.2) / 2, 2.1, z - 0.06]}><boxGeometry args={[W0 + 3.2, 4.2, 0.12]} /></mesh>
      <mesh material={m.paint} position={[(W1 + 3.6) / 2, 2.1, z - 0.06]}><boxGeometry args={[3.6 - W1, 4.2, 0.12]} /></mesh>
      <mesh material={m.paint} position={[(W0 + W1) / 2, WY0 / 2, z - 0.06]}><boxGeometry args={[W1 - W0, WY0, 0.12]} /></mesh>
      <mesh material={m.paint} position={[(W0 + W1) / 2, (WY1 + 4.2) / 2, z - 0.06]}><boxGeometry args={[W1 - W0, 4.2 - WY1, 0.12]} /></mesh>
      {/* the night beyond the glass, the frame: jambs, head, a deep sill, one mullion, two transoms */}
      <mesh material={m.night} position={[(W0 + W1) / 2, (WY0 + WY1) / 2, z - 0.3]} userData={{ noShadow: true }}><planeGeometry args={[W1 - W0 + 0.5, WY1 - WY0 + 0.5]} /></mesh>
      {[W0 + 0.03, W1 - 0.03].map((x) => <mesh key={x} geometry={bevelBox(0.06, WY1 - WY0, 0.16, 0.008)} material={m.frame} position={[x, (WY0 + WY1) / 2, z - 0.05]} />)}
      <mesh geometry={bevelBox(W1 - W0, 0.06, 0.16, 0.008)} material={m.frame} position={[(W0 + W1) / 2, WY1 - 0.03, z - 0.05]} />
      <mesh geometry={bevelBox(W1 - W0 + 0.16, 0.05, 0.22, 0.012)} material={m.frame} position={[(W0 + W1) / 2, WY0 - 0.005, z + 0.03]} />
      <mesh geometry={bevelBox(0.04, WY1 - WY0 - 0.1, 0.05, 0.006)} material={m.frame} position={[(W0 + W1) / 2, (WY0 + WY1) / 2, z - 0.09]} />
      {[1.82, 2.58].map((y) => <mesh key={y} geometry={bevelBox(W1 - W0 - 0.1, 0.035, 0.045, 0.006)} material={m.frame} position={[(W0 + W1) / 2, y, z - 0.092]} />)}
      {/* architrave */}
      {[W0 - 0.045, W1 + 0.045].map((x) => <mesh key={x} geometry={bevelBox(0.09, WY1 - WY0 + 0.12, 0.03, 0.01)} material={m.paintLight} position={[x, (WY0 + WY1) / 2 + 0.03, z + 0.015]} />)}
      {/* velvet drapes with brass tie-backs */}
      {[W0 - 0.2, W1 + 0.2].map((x, i) => (
        <group key={x}>
          <mesh geometry={drapes[i]} material={m.velvet} position={[x, 1.75, z + 0.1]} />
        </group>
      ))}
      <mesh material={brass(0.24)} position={[(W0 + W1) / 2, 3.38, z + 0.11]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.016, 0.016, W1 - W0 + 0.9, 20]} /></mesh>
      {/* wainscot: skirting, raised panels, the dado rail; damask panels above, in moulded frames; pilasters carrying the sconces */}
      {[[-3.2, -0.97], [1.21, 3.6]].map(([a, b], s) => (
        <group key={s}>
          <mesh geometry={bevelBox(b - a, 0.16, 0.04, 0.008)} material={m.paintLight} position={[(a + b) / 2, 0.08, z + 0.02]} />
          <mesh geometry={bevelBox(b - a, 0.055, 0.05, 0.012)} material={m.paintLight} position={[(a + b) / 2, 1.05, z + 0.025]} />
          {Array.from({ length: Math.floor((b - a) / 0.62) }, (_, i) => {
            const x = (s ? a : b) + (s ? 1 : -1) * (0.36 + i * 0.62);
            return (
              <group key={i}>
                <mesh geometry={bevelBox(0.5, 0.7, 0.024, 0.01)} material={m.paintLight} position={[x, 0.6, z + 0.012]} />
                <mesh geometry={bevelBox(0.4, 0.6, 0.02, 0.008)} material={m.paint} position={[x, 0.6, z + 0.026]} />
                <mesh geometry={bevelBox(0.5, 1.9, 0.022, 0.01)} material={m.paintLight} position={[x, 2.2, z + 0.011]} />
                <mesh material={m.damask} position={[x, 2.2, z + 0.0235]}><boxGeometry args={[0.42, 1.82, 0.006]} /></mesh>
              </group>
            );
          })}
        </group>
      ))}
      {[-0.86, 1.1].map((x) => (
        <group key={x}>
          <mesh geometry={bevelBox(0.17, 3.9, 0.06, 0.012)} material={m.paintLight} position={[x, 1.95, z + 0.03]} />
          <mesh geometry={bevelBox(0.21, 0.2, 0.08, 0.012)} material={m.paintLight} position={[x, 0.1, z + 0.04]} />
          <Sconce m={m} x={x} />
        </group>
      ))}
    </group>
  );
};

const Credenza = ({ m }) => {
  const sp = useMemo(() => Array.from({ length: 8 }, (_, i) => { const s = new THREE.MeshStandardMaterial({ map: TX.spineTex(i), roughness: 0.7 }); const c = new THREE.MeshStandardMaterial({ color: "#10264B", roughness: 0.7 }); const pg = new THREE.MeshStandardMaterial({ color: "#D9D2BC", roughness: 0.9 }); return [c, c, pg, c, s, c]; }), []);
  const X0 = -1.0, X1 = 1.3, z = WALL_Z + 0.27, top = 0.74;
  let x = -0.92;
  const books = Array.from({ length: 30 }, (_, i) => { const w = 0.034 + 0.03 * rnd(i * 3.7 + 1), h = 0.2 + 0.07 * rnd(i * 5.1 + 2); const b = { x: x + w / 2, w, h, i }; x += w + 0.002; return b; }).filter((b) => b.x < 1.2 && !(b.x > -0.42 && b.x < -0.3));
  return (
    <group>
      <mesh geometry={bevelBox(X1 - X0, 0.08, 0.44, 0.006)} material={m.dark} position={[(X0 + X1) / 2, 0.04, z]} />
      <mesh geometry={bevelBox(X1 - X0 - 0.02, top - 0.11, 0.42, 0.006)} material={m.carcass} position={[(X0 + X1) / 2, 0.08 + (top - 0.11) / 2, z]} />
      <mesh geometry={bevelBox(X1 - X0 + 0.04, 0.03, 0.47, 0.01)} material={m.top} position={[(X0 + X1) / 2, top - 0.015, z]} />
      {Array.from({ length: 4 }, (_, i) => { const xx = X0 + 0.29 + i * 0.575; return (
        <group key={i}>
          <mesh geometry={bevelBox(0.53, top - 0.17, 0.02, 0.006)} material={m.drawer} position={[xx, 0.08 + (top - 0.11) / 2, z + 0.214]} />
          <mesh geometry={G_KNOB()} material={brass(0.25)} position={[xx + (i % 2 ? -0.22 : 0.22), 0.42, z + 0.224]} />
        </group>
      ); })}
      {books.map((b) => <mesh key={b.i} material={sp[b.i % 8]} position={[b.x, top + b.h / 2, z + 0.02 - 0.01 * rnd(b.i)]}><boxGeometry args={[b.w, b.h, 0.17]} /></mesh>)}
      {/* brass bookends and a small armillary globe in the gap */}
      {[-0.935, books.length ? books[books.length - 1].x + books[books.length - 1].w / 2 + 0.014 : 1.2].map((xx, i) => <mesh key={i} geometry={bevelBox(0.022, 0.16, 0.12, 0.004)} material={brass(0.26)} position={[xx, top + 0.08, z + 0.02]} />)}
    </group>
  );
};

/** the whole room for both stations. f = story frame */
export const Room45 = ({ f }) => {
  const m = useM();
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={m.floor} position={[0.2, 0, 1.2]}><planeGeometry args={[14, 11]} /></mesh>
      <mesh material={m.rug} position={[DX, 0.006, 0.1]}><boxGeometry args={[3.5, 0.012, 2.5]} /></mesh>
      <mesh position={[0.2, 4.2, 1.2]} rotation={[Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><planeGeometry args={[14, 11]} /><meshStandardMaterial color="#0A1E3F" roughness={0.9} /></mesh>
      <BackWall m={m} />
      <Credenza m={m} />
      <Chair m={m} />
      <Desk m={m} />
      <Lamp m={m} />
      {/* the instruments */}
      <group position={[0, DESK_Y, 0]}>
        <PlatformScale f={f} co="spacex" />
        <PlatformScale f={f} co="tesla" />
        <TotalGauge f={f} />
        <FlipCalendar f={f} />
        <NamePlates f={f} />
        <DayCandle f={f} />
        {/* the linkage: brass tubes on saddles from each scale back to the totalising gauge */}
        <mesh material={brass(0.26)} position={[SX, 0.016, (-0.17 + GZ) / 2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.006, 0.006, -0.17 - GZ, 16]} /></mesh>
        <mesh material={brass(0.26)} position={[(SX + GX - 0.13) / 2, 0.016, GZ]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.006, 0.006, GX - 0.13 - SX, 16]} /></mesh>
        <mesh material={brass(0.22)} position={[SX, 0.016, GZ]}><sphereGeometry args={[0.0095, 20, 14]} /></mesh>
        {[-0.08, 0.02].map((xx) => <mesh key={xx} geometry={bevelBox(0.014, 0.012, 0.024, 0.003)} material={brass(0.3)} position={[xx, 0.006, GZ]} />)}
        <mesh material={brass(0.26)} position={[TS, 0.016, (-0.17 + GZ + 0.06) / 2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.006, 0.006, -0.17 - GZ - 0.06, 16]} /></mesh>
        {/* pen tray, inkwell, a crystal paperweight on two loose certificates */}
        <CertSheet45 co="tesla" position={[-0.66, 0.0012, 0.2]} rotation={[0, 0.42, 0]} />
        <CertSheet45 co="spacex" position={[-0.6, 0.0024, 0.25]} rotation={[0, 0.16, 0]} />
        <mesh material={m.crystal} position={[-0.68, 0.0024 + 0.021, 0.2]} userData={{ noShadow: true }}><sphereGeometry args={[0.04, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={brass(0.26)} position={[-0.68, 0.0045, 0.2]}><cylinderGeometry args={[0.041, 0.043, 0.004, 40]} /></mesh>
        <group position={[-0.57, 0, -0.03]} rotation={[0, Math.PI / 2 - 0.06, 0]}>
          <mesh geometry={bevelBox(0.09, 0.012, 0.26, 0.004)} material={brass(0.28)} position={[0, 0.006, 0]} />
          <mesh material={m.ink} position={[0.012, 0.0185, 0.01]} rotation={[Math.PI / 2, 0, 0.03]}><cylinderGeometry args={[0.0062, 0.0052, 0.15, 20]} /></mesh>
          <mesh material={brass(0.2)} position={[0.012, 0.0185, 0.01]} rotation={[Math.PI / 2, 0, 0.03]}><cylinderGeometry args={[0.0066, 0.0066, 0.012, 20]} /></mesh>
          <mesh material={m.ink} position={[-0.02, 0.03, -0.08]}><cylinderGeometry args={[0.02, 0.024, 0.036, 32]} /></mesh>
          <mesh material={brass(0.22)} position={[-0.02, 0.052, -0.08]}><cylinderGeometry args={[0.014, 0.019, 0.01, 32]} /></mesh>
        </group>
        {/* contact shadows on the leather */}
        <Contact x={SX} z={0.03} w={0.42} d={0.48} o={0.6} />
        <Contact x={TS} z={0.03} w={0.42} d={0.48} o={0.6} />
        <Contact x={GX} z={GZ} w={0.34} d={0.2} o={0.55} />
        <Contact x={CAL[0]} z={CAL[1]} w={0.28} d={0.17} o={0.55} />
        <Contact x={SX - 0.01} z={EASEL_Z - 0.015} w={0.3} d={0.12} o={0.5} />
        <Contact x={TS + 0.01} z={EASEL_Z - 0.015} w={0.3} d={0.12} o={0.5} />
        <Contact x={CANDLE[0]} z={CANDLE[1]} w={0.48} d={0.26} o={0.6} />
        <Contact x={LAMP_AT[0]} z={LAMP_AT[1]} w={0.3} d={0.24} o={0.55} round />
        <Contact x={-0.63} z={0.225} w={0.4} d={0.3} o={0.3} ry={0.3} />
        <Contact x={-0.57} z={-0.03} w={0.3} d={0.13} o={0.45} />
      </group>
      {/* a cool rim from behind right (edges of the rocket, the stacks, the candle) and motes drifting in the key */}
      <RimSpot />
      <DustMotes f={f} position={[0.25, 1.45, 0.15]} box={[1.7, 1.3, 1.0]} n={90} size={0.009} opacity={0.34} seed={45} />
    </group>
  );
};
const RimSpot = () => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0.25, 1.15, 0); return o; }, []);
  return (<><primitive object={tgt} /><spotLight position={[1.9, 2.7, -1.7]} target={tgt} angle={0.42} penumbra={0.7} intensity={9} distance={6} decay={2} color="#9CC2FF" /></>);
};
