// @ts-nocheck
// ★ V45 v5, builder W — THE MARBLE BANK HALL AT NIGHT (station FAIR), station-local metres. A real place, every surface a real map:
//   · the floor: polished black-and-cream marble checker (Marble016 / Marble014, CC0), 0.6-m tiles;
//   · the back wall (z = BACK): a black marble dado, cream marble (Marble014) walls with blue-grey marble (Marble023) panels in raised
//     cream frames, a moulded cornice; a row of free-standing Tuscan columns (Marble020 shafts, black plinths, cream capitals);
//   · a coffered plaster ceiling (white_plaster_02) with gilt fillets; brass wall sconces with lit fabric shades; two brass pendant
//     lanterns — the hall's warm practicals against the blue night;
//   · in the middle: HIS column of banded $100 bricks on its pallet (ELON MUSK / $946 BILLION tag) and, beside it, ONE column of three
//     sections on one pallet (Bezos, Zuckerberg, Page — tier sheets between), and a brass sign totem on a black marble base carrying
//     three backlit company signs, each beside its section, and the TOGETHER sign on top.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox } from "./mx";
import { pbrMat, useW46Invalidate } from "./w46_pbr";
import { signTex, SIGN, floorTex, FLOOR_TILE } from "./w46_fairtex";
import { CashColumn, columnTop, sectionY, STACK, PALLET, ENV_MATS, setCashEnv } from "./w46_cash";
import { BUN } from "./a_tower";
import { useEnvFix, KeyShadowTune } from "./e45_envfix";

export const SRC = "BLOOMBERG, DECEMBER 17, 2026";
export const HIS = { id: "w46musk", x: -0.75, z: 0, sections: [{ layers: 284, name: "ELON MUSK", fig: "$946 BILLION", labelAt: 0.3 }] };
export const THREE3 = { id: "w46three", x: 0.45, z: 0, sections: [
  { layers: 110, name: "JEFF BEZOS", fig: "$368 BILLION" },
  { layers: 74, name: "MARK ZUCKERBERG", fig: "$248 BILLION" },
  { layers: 72, name: "LARRY PAGE", fig: "$241 BILLION" },
] };
const lay = (c) => c.sections.map((s) => s.layers);
export const FRONT_Z = STACK.d / 2;
export const HIS_TOP = columnTop(lay(HIS)), THREE_TOP = columnTop(lay(THREE3));
/** the centre height of section i of the three's column */
export const secMid = (i) => sectionY(lay(THREE3), i) + (THREE3.sections[i].layers * BUN.t) / 2;
export const HIS_TAG_Y = sectionY(lay(HIS), 0) + HIS.sections[0].layers * BUN.t * HIS.sections[0].labelAt;
// the totem: its post beside the three's column, a sign at each section's middle, the TOGETHER sign above the column's top
export const TOTEM = { x: THREE3.x + STACK.w / 2 + 0.07 + SIGN.w / 2, z: FRONT_Z - 0.08, sumY: THREE_TOP + 0.42 };
export const SIGN_Y = () => [secMid(0), secMid(1), secMid(2), TOTEM.sumY];
export const BACK = -4.2;
const COLS = [[-3.4, -2.4], [3.6, -2.4], [-3.4, 3.4], [3.6, 3.4], [-7.6, -2.4], [7.8, -2.4]];   // the hall's marble columns (x, z)

let MM = null;
const mats = () => {
  if (MM) return MM;
  const ft = floorTex().clone(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(36 / FLOOR_TILE, 36 / FLOOR_TILE); ft.needsUpdate = true;
  MM = {
    floor: new THREE.MeshStandardMaterial({ map: ft, roughness: 0.16, metalness: 0.0, envMapIntensity: 0.7 }),
    cream: pbrMat("marble014", 2, 2, { roughness: 0.35, envMapIntensity: 0.5 }),
    creamS: pbrMat("marble014", 0.6, 0.6, { roughness: 0.3, envMapIntensity: 0.5 }),
    blue: pbrMat("marble023", 1.4, 2, { roughness: 0.22, envMapIntensity: 0.6 }),
    black: pbrMat("marble016", 3, 0.8, { roughness: 0.2, envMapIntensity: 0.6 }),
    blackS: pbrMat("marble016", 0.6, 0.6, { roughness: 0.2, envMapIntensity: 0.6 }),
    shaft: pbrMat("marble020", 2, 3, { roughness: 0.25, envMapIntensity: 0.55 }),
    plaster: pbrMat("white_plaster_02", 6, 6, { roughness: 1, color: "#E9E3D8", envMapIntensity: 0.3 }),
    gilt: new THREE.MeshStandardMaterial({ color: "#C9A04E", roughness: 0.32, metalness: 0.95, envMapIntensity: 1.0 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B8914A", roughness: 0.28, metalness: 0.95, envMapIntensity: 1.1 }),
    bronze: new THREE.MeshStandardMaterial({ color: "#5E4A33", roughness: 0.38, metalness: 0.9, envMapIntensity: 0.9 }),
    shade: new THREE.MeshStandardMaterial({ color: "#F3DDB2", emissive: "#FFC27A", emissiveIntensity: 1.25, roughness: 0.9, side: THREE.DoubleSide }),
    globe: new THREE.MeshStandardMaterial({ color: "#FFF1D6", emissive: "#FFD08A", emissiveIntensity: 1.6, roughness: 0.4 }),
  };
  for (const m of Object.values(MM)) ENV_MATS.add(m);
  return MM;
};
const box = (w, h, d, r = 0.006, s = 2) => bevelBox(w, h, d, r, s);

// ── a Tuscan column: black square plinth, a torus base moulding, the shaft (Marble020, entasis), a cream capital and abacus ────────
const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
let COLG = null;
const colGeo = () => (COLG ??= {
  base: lathe([[0, 0.3], [0.5, 0.3], [0.52, 0.34], [0.53, 0.38], [0.52, 0.42], [0.49, 0.45], [0.47, 0.47], [0.46, 0.5], [0, 0.5]]),
  shaft: lathe(Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [0.43 - 0.06 * t * t, 0.5 + t * 5.3]; }).concat([[0, 5.8]]).reverse().reverse()),
  cap: lathe([[0, 5.8], [0.4, 5.8], [0.42, 5.84], [0.4, 5.88], [0.43, 5.9], [0.5, 5.98], [0.54, 6.06], [0, 6.06]]),
});
const Column = ({ x, z }) => {
  const M = mats(), G = colGeo();
  return (
    <group position={[x, 0, z]}>
      <mesh geometry={box(1.12, 0.3, 1.12, 0.012)} material={M.blackS} position={[0, 0.15, 0]} />
      <mesh geometry={G.base} material={M.creamS} />
      <mesh geometry={G.shaft} material={M.shaft} />
      <mesh geometry={G.cap} material={M.creamS} />
      <mesh geometry={box(1.16, 0.16, 1.16, 0.01)} material={M.creamS} position={[0, 6.14, 0]} />
    </group>
  );
};

// ── a brass wall sconce: backplate screwed to the marble, a curved arm, the fitter, a lit pleated shade ────────────────────────
const Sconce = ({ x, y, z }) => {
  const M = mats();
  return (
    <group position={[x, y, z]}>
      <mesh geometry={box(0.12, 0.22, 0.02, 0.006)} material={M.brass} position={[0, 0, 0.01]} />
      <mesh material={M.brass} position={[0, 0.02, 0.1]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.012, 0.012, 0.18, 24]} /></mesh>
      <mesh material={M.brass} position={[0, 0.07, 0.19]}><cylinderGeometry args={[0.012, 0.012, 0.12, 24]} /></mesh>
      <mesh material={M.shade} position={[0, 0.2, 0.19]}><cylinderGeometry args={[0.07, 0.11, 0.17, 48, 1, true]} /></mesh>
      <pointLight position={[0, 0.2, 0.3]} color="#FFC98A" intensity={2.2} distance={4.5} decay={2} />
    </group>
  );
};
// ── a brass pendant lantern: the rod from the ceiling, a brass cage round an opal globe ────────────────────────────────────────
const Lantern = ({ x, y, z, top }) => {
  const M = mats();
  return (
    <group position={[x, y, z]}>
      <mesh material={M.brass} position={[0, (top - y) / 2 + 0.2, 0]}><cylinderGeometry args={[0.01, 0.01, top - y - 0.4, 16]} /></mesh>
      <mesh material={M.brass} position={[0, 0.34, 0]}><cylinderGeometry args={[0.05, 0.14, 0.1, 48]} /></mesh>
      <mesh material={M.globe}><sphereGeometry args={[0.26, 48, 32]} /></mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} material={M.brass} rotation={[0, (i * Math.PI) / 3, 0]}><torusGeometry args={[0.275, 0.008, 8, 64, Math.PI]} /></mesh>)}
      <mesh material={M.brass} position={[0, -0.29, 0]}><sphereGeometry args={[0.03, 24, 16]} /></mesh>
      <pointLight color="#FFC98A" intensity={7} distance={9} decay={2} />
    </group>
  );
};

// ── the hall shell ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const CEIL = 7.2;
const Hall = () => {
  const M = mats();
  const panels = [-6.3, -3.15, 0, 3.15, 6.3];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={M.floor}><planeGeometry args={[36, 36]} /></mesh>
      {/* the back wall: cream marble, a black marble dado with its cream rail, blue-grey marble panels in raised frames between pilasters */}
      <mesh position={[0, CEIL / 2, BACK]} material={M.cream}><planeGeometry args={[30, CEIL]} /></mesh>
      <mesh geometry={box(30, 1.0, 0.06, 0.01)} material={M.black} position={[0, 0.5, BACK + 0.03]} />
      <mesh geometry={box(30, 0.08, 0.1, 0.02)} material={M.creamS} position={[0, 1.04, BACK + 0.05]} />
      {panels.map((x) => (
        <group key={x} position={[x, 0, BACK]}>
          <mesh geometry={box(2.3, 3.4, 0.08, 0.02)} material={M.creamS} position={[0, 1.2 + 1.7, 0.04]} />
          <mesh geometry={box(2.0, 3.1, 0.05, 0.008)} material={M.blue} position={[0, 2.9, 0.085]} />
          <mesh geometry={box(0.5, 5.0, 0.16, 0.02)} material={M.creamS} position={[1.575, 2.5 + 0.08, 0.08]} />
        </group>
      ))}
      <mesh geometry={box(30, 0.28, 0.3, 0.03)} material={M.creamS} position={[0, 5.4, BACK + 0.15]} />
      <mesh geometry={box(30, 0.06, 0.36, 0.01)} material={M.gilt} position={[0, 5.24, BACK + 0.18]} />
      {[-4.7, -1.55, 1.6, 4.75].map((x) => <Sconce key={x} x={x} y={3.0} z={BACK + 0.16} />)}
      {COLS.map(([x, z]) => <Column key={x + "_" + z} x={x} z={z} />)}
      {/* the coffered ceiling: plaster, a grid of deep beams with gilt fillets */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, CEIL, 0]} material={M.plaster}><planeGeometry args={[30, 30]} /></mesh>
      {[-6, -3, 0, 3, 6].map((x) => <mesh key={"bx" + x} geometry={box(0.34, 0.4, 24, 0.02)} material={M.plaster} position={[x + 1.5, CEIL - 0.2, 0]} />)}
      {[-6, -3, 0, 3, 6].map((z) => <mesh key={"bz" + z} geometry={box(24, 0.4, 0.34, 0.02)} material={M.plaster} position={[0, CEIL - 0.2, z + 1.5]} />)}
      {[-6, -3, 0, 3, 6].map((x) => <mesh key={"gx" + x} geometry={box(0.36, 0.03, 24, 0.005)} material={M.gilt} position={[x + 1.5, CEIL - 0.41, 0]} />)}
      <Lantern x={-2.2} y={4.6} z={-1.0} top={CEIL} />
      <Lantern x={2.8} y={4.6} z={-1.0} top={CEIL} />
    </group>
  );
};

// ── the sign totem: a black marble base, a brass post, a lightbox on a bracket at each sign's height ─────────────────────────────
// a lightbox: a bronze frame, the opal face (its print lit from inside: on 0 → 1, a lamp warming up)
const Lightbox = ({ kind, y, on }) => {
  const M = mats();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: signTex(kind), emissiveMap: signTex(kind), emissive: "#FFFFFF", roughness: 0.35, envMapIntensity: 0.4 }), [kind]);
  // off: an unlit opal face reads as a dark grey panel; on: the print glows
  const tx = signTex(kind); mat.map = on > 0.02 ? tx : null; mat.emissiveMap = on > 0.02 ? tx : null; mat.needsUpdate = mat.userData.lit !== (on > 0.02); mat.userData.lit = on > 0.02;
  mat.color.setRGB(0.012 + 0.19 * on, 0.013 + 0.19 * on, 0.016 + 0.19 * on); mat.emissiveIntensity = 0.92 * on; mat.envMapIntensity = 0.06 + 0.34 * on; mat.roughness = 0.6 - 0.25 * on;
  return (
    <group position={[0, y, 0]}>
      <mesh geometry={box(SIGN.w, SIGN.h, 0.08, 0.012)} material={M.bronze} />
      <mesh material={mat} position={[0, 0, 0.046]}><planeGeometry args={[SIGN.fw, SIGN.fh]} /></mesh>
      {/* the bracket back to the post */}
      <mesh geometry={box(0.06, 0.08, 0.1, 0.008)} material={M.brass} position={[0, 0, -0.09]} />
      {on > 0.01 && <pointLight position={[0, 0, 0.45]} color="#EEF3FF" intensity={0.55 * on} distance={1.6} decay={2} />}
    </group>
  );
};
export const Totem = ({ on }) => {
  const M = mats();
  const ys = SIGN_Y(), H = ys[3] + SIGN.h / 2 + 0.06;
  return (
    <group position={[TOTEM.x, 0, TOTEM.z]}>
      <mesh geometry={box(0.6, 0.08, 0.5, 0.012)} material={M.blackS} position={[0, 0.04, -0.12]} />
      <mesh geometry={box(0.5, 0.03, 0.4, 0.006)} material={M.brass} position={[0, 0.095, -0.12]} />
      <mesh material={M.brass} position={[0, H / 2 + 0.05, -0.15]}><cylinderGeometry args={[0.032, 0.036, H, 32]} /></mesh>
      <mesh material={M.brass} position={[0, H + 0.08, -0.15]}><sphereGeometry args={[0.05, 32, 16]} /></mesh>
      <Lightbox kind="amz" y={ys[0]} on={on[0]} />
      <Lightbox kind="meta" y={ys[1]} on={on[1]} />
      <Lightbox kind="goo" y={ys[2]} on={on[2]} />
      <Lightbox kind="sum" y={ys[3]} on={on[3]} />
    </group>
  );
};

// ── the ceiling spots on the cash (each warms up over 8 f and stays on): aimed at his tag / the three's column ─────────────────
const Spot = ({ from, aim, I, on, angle = 0.16 }) => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...aim); return o; }, [aim[0], aim[1], aim[2]]);
  return (<>
    <primitive object={tgt} />
    <spotLight position={from} target={tgt} color="#FFE6C2" intensity={I * on} angle={angle} penumbra={0.6} decay={2} distance={14} />
  </>);
};

export const FairHall = ({ f, hisOn, signsOn, threeOn }) => {
  useW46Invalidate();
  const M = mats();
  useEnvFix([...ENV_MATS]);
  setCashEnv(0.15 + 0.85 * hisOn);
  return (
    <group>
      <KeyShadowTune normalBias={0.01} bias={-0.0004} />
      <Hall />
      <group position={[HIS.x, 0, HIS.z]}><CashColumn id={HIS.id} sections={HIS.sections} src={SRC} /></group>
      <group position={[THREE3.x, 0, THREE3.z]}><CashColumn id={THREE3.id} sections={THREE3.sections} src={SRC} labels={false} /></group>
      <Totem on={signsOn} />
      <Spot from={[HIS.x - 0.4, 6.8, 3.2]} aim={[HIS.x, HIS_TAG_Y, FRONT_Z]} I={95} on={hisOn} angle={0.12} />
      <Spot from={[HIS.x + 0.3, 6.8, 3.0]} aim={[HIS.x, 2.3, FRONT_Z]} I={70} on={hisOn} angle={0.2} />
      <Spot from={[THREE3.x + 0.2, 6.8, 3.1]} aim={[THREE3.x, 1.4, FRONT_Z]} I={95} on={threeOn} angle={0.24} />
    </group>
  );
};
