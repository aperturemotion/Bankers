// @ts-nocheck
// ★ V49 HOOK v3 "THE CASH FLOOD" (Timur's pick, 2026-12-26: "Build cash flood") — "Avengers: Doomsday made a billion dollars in six days. It may not have made a cent of profit."
//   Release night in the carved theater: AVENGERS: DOOMSDAY on the screen, a film leader counts the six days 6 … 1 while the takings race to $1,000,000,000 and something behind
//   the cloth pushes harder with every number. On "billion" the screen bursts and hundreds flood out over the cheering house; on "six days" the lights go out. When they come
//   back there is no one, no money: one cent spinning on the rail (from IN0 on: exactly as in v2). PROFIT?
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN } from "./windows";
import { Redraw, Air } from "./a49_kit";
import { C48Redraw } from "./c48_kit";
import { HL, COIN_AT } from "./a49_lay";
import { CENT } from "./a51_lay";
import { Hall } from "./a49_hall";
import { Flood } from "./a52_flood";
import { TM, IN0, BLACK, BURST, CNT, dark, camHook, SHOTS3 } from "./a52_lay";
const O = [0, 0, 0], W0 = WIN().hook;
const Spot = ({ p, t, ...o }) => { const g = useMemo(() => { const q = new THREE.Object3D(); q.position.set(...t); return q; }, []); return <><primitive object={g} /><spotLight position={p} target={g} {...o} /></>; };
/** the shade that closes over the lens: a plane just in front of it */
const Shade = ({ f }) => {
  const k = dark(f), m = useMemo(() => { const q = new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false }); return q; }, []); m.opacity = k; if (k <= 0.001) return null;
  const c = camHook(f), P = new THREE.Vector3(...c.pos), T = new THREE.Vector3(...c.target), d = T.clone().sub(P).normalize(), o = new THREE.Object3D(); o.position.copy(P).addScaledVector(d, 0.0535); o.lookAt(P);
  return <mesh position={o.position} quaternion={o.quaternion} material={m} renderOrder={999} frustumCulled={false} userData={{ noShadow: true, noMirror: true }}><planeGeometry args={[0.4, 0.4]} /></mesh>;
};
const Theater = ({ f }) => (<>
  {/* the screen's blue light over the empty rows, a dim house glow, the projector's edge on the rail and the penny (the key, upper left, tiny crisp shadow) */}
  <Spot p={[0, 6.2, -33]} t={[0, -1.2, -9]} angle={0.95} penumbra={1} intensity={540} distance={60} decay={1.55} color="#7FAEFF" />
  <Spot p={[0, 4.4, -5.6]} t={[0, -1.4, -13]} angle={1.15} penumbra={1} intensity={62} distance={34} decay={1.5} color="#C98A62" />
  <Spot p={[0, -1.2, -30.5]} t={[0, 7.5, -35]} angle={1.35} penumbra={1} intensity={420} distance={34} decay={1.4} color="#FFB060" />
  <Spot p={[HL.port[0], HL.port[1], HL.port[2]]} t={[COIN_AT[0], COIN_AT[1], COIN_AT[2]]} angle={0.045} penumbra={0.75} intensity={105} distance={12} decay={1.6} color="#FFE7C6" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.00002} shadow-normalBias={0.0002} shadow-camera-near={3.6} shadow-camera-far={6.2} /></>);
const Scene = ({ f }) => { const inn = f > IN0; return (<group><Redraw /><C48Redraw />
  <Air on={f <= W0.end} color={inn ? "#0A1B3C" : "#132A5A"} density={inn ? 0.011 : 0.009} sky="#050B1A" env={inn ? 0.17 : 0.21} />
  <Hall f={f} coin={inn ? CENT : null} show={inn} />{inn ? <Theater f={f} /> : <Flood f={f} />}<Shade f={f} /></group>); };
export const ST = {
  id: "hook", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 0, 6], shadowBox: 2, keyPos: [-9, 14, 12], keyI: 0.62, keyColor: "#A9C2F2", fillI: 0.3, rimI: 0.3 }, lightGain: (f) => (f <= IN0 ? 0.36 : 0.38),
  shots: () => SHOTS3(), Scene,
  // six heavy blows behind the cloth while it strains, the house on its feet, the tear, a rush of paper; the lights go, silence; then one soft coin
  sfx: () => [
    { s: "n52_swell", at: TM.a, dur: 50, vol: 0.66 },
    { s: "n52_cheer", at: TM.billion - 16, dur: 82, vol: 0.60, fade: 6 },
    { s: "n52_burst", at: BURST - 1, dur: 44, vol: 0.88 },
    { s: "n52_flood", at: BURST + 1, dur: BLACK[1] - BURST - 1, vol: 0.68, fade: 8 },
    { s: "n52_off", at: BLACK[0] - 1, dur: 40, vol: 0.82 },
    { s: "n49_coin1", at: TM.it + 4, dur: Math.min(110, W0.end - TM.it - 4), vol: 0.312, fadeIn: 14, fade: 8 },
  ],
};
