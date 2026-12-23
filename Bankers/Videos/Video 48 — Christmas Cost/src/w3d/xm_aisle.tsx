// @ts-nocheck
// ★ V48 station AISLE (builder B) — "Finder built a Christmas basket from 13 categories in the government's price data."
//   The store at Christmas: the hanging aisle sign (A's board rectangle), the glide comes down to a willow basket riding the checkout belt at the
//   mouth of the aisle; 13 real things drop in from "Christmas" on; the sign rolls to 13 CATEGORIES on "13"; the belt carries the basket
//   toward the register. No cut to CHECKOUT: one store, one light, one camera move. This station draws the store for BOTH windows.
import React from "react";
import { ReqRedraw } from "./req_kit";
import { Store } from "./b48_store";
import { Till } from "./b48_till";
import { O, TB, PX } from "./b48_lay";
import { shotsIn } from "./b48_cam";
import * as THREE from "three";
import { cueAt } from "../bnx/SfxLayer";

const Lamp = () => {      // the lane's own ceiling spot, upper left of the customer: the crisp small shadows on the basket and the printers
  const tgt = React.useMemo(() => { const o = new THREE.Object3D(); o.position.set(-0.1, 0.95, 0); return o; }, []);
  return <><primitive object={tgt} /><spotLight castShadow target={tgt} position={[-1.5, 3.3, 2.3]} angle={0.62} penumbra={0.6} intensity={34} distance={9} decay={2} color="#FFEBD0" shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0003} shadow-normalBias={0.002} shadow-camera-near={1} shadow-camera-far={7} /></>;
};
const Scene = ({ f }) => {
  const on = f >= ST.from && f <= ST.to;
  return (
    <group>
      <ReqRedraw />
      <Store f={f} on13={TB().n13} />
      <Till f={f} />
      {on && <Lamp />}
      {on && <pointLight position={[PX - 0.05, 1.36, 0.1]} intensity={0.09} distance={1.2} decay={2} color="#FFC27A" />}
      {on && <pointLight position={[-1.1, 3.0, -4.4]} intensity={9} distance={9} decay={2} color="#DCE9FF" />}
      {on && <pointLight position={[-1.1, 2.6, -13.4]} intensity={9} distance={8} decay={2} color="#FFD9A0" />}
    </group>
  );
};
export const ST = {
  id: "aisle", origin: O,
  get from() { return TB().A.start - 8; }, get to() { return TB().C.end + 8; },      // mounted through both windows
  light: { target: [0, 0.6, -1.6], shadowBox: 4.5, keyI: 0.95, fillI: 0.75, rimI: 0.9, key: [-5, 9, 7] },
  shots: () => shotsIn("aisle"), Scene,
  sfx: () => { const { land } = TB(); return [cueAt("thud", land[2], 6, 0.5), cueAt("thud", land[4], 6, 0.65)]; },   // the turkey, then the ham, touch down
};
