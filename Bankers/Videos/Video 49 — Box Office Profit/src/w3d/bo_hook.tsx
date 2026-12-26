// @ts-nocheck
// ★ V49 HOOK v2 (Timur's pick, 2026-12-25: "Build giant penny") — "Avengers: Doomsday made a billion dollars in six days. It may not have made a cent of profit."
//   Premiere night: AVENGERS: DOOMSDAY burns in lights over a grand old theater, the counter under it races to $1,000,000,000. A penny as tall as the building
//   rolls out beside it, splits the street, bowls over a lamp, swings round and shuts out the title and the billion; it slows above us, wobbles, almost falls,
//   holds, and on "six days" it drops on the lens. Black. The same face again, tiny: one cent, spinning in the light of a huge empty theater. PROFIT?
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN } from "./windows";
import { Redraw, Air, Mesher, mats, Add, softTex, addM, rnd } from "./a49_kit";
import { HL, FR } from "./a49_lay";
import { TM, G, IN0, LAMP, SG, CENT, SHOTS2, giant, lampFall, lampK, dark, camAt, camIn, HOLD, BLACK, sst, cl } from "./a51_lay";
import { Front } from "./a49_front";
import { Ground, Town, Sky, Rain, Steam, Mirror, lampPost } from "./a49_street";
import { Giant, Track, Grit, Spray, Waves, RoofSign } from "./a51_penny";
import { Sparks } from "./a51_sparks";
import { Walkers } from "./b50_walkers";
import { RUN } from "./a51_run";
import { C48Redraw } from "./c48_kit";   // the runners' coats are c48 cloth: without it the first frame after a cold start has blank coats
import { Hall } from "./a49_hall";
import { COIN_AT } from "./a49_lay";
const O = [0, 0, 0], W0 = WIN().hook;
const Spot = ({ p, t, ...o }) => { const g = useMemo(() => { const q = new THREE.Object3D(); q.position.set(...t); return q; }, []); return <><primitive object={g} /><spotLight position={p} target={g} {...o} /></>; };
/** the shade that closes over the lens: a plane just in front of it */
const Shade = ({ f }) => {
  const k = dark(f), m = useMemo(() => { const q = new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false }); return q; }, []); m.opacity = k; if (k <= 0.001) return null;
  const c = f <= IN0 ? camAt(f) : camIn(f), P = new THREE.Vector3(...c.pos), T = new THREE.Vector3(...c.target), d = T.clone().sub(P).normalize(), o = new THREE.Object3D(); o.position.copy(P).addScaledVector(d, 0.0535); o.lookAt(P);
  return <mesh position={o.position} quaternion={o.quaternion} material={m} renderOrder={999} frustumCulled={false} userData={{ noShadow: true, noMirror: true }}><planeGeometry args={[0.4, 0.4]} /></mesh>;
};
/** the lamp post in its way */
const Lamp = ({ f }) => {
  const [on, off] = useMemo(() => [true, false].map((lit) => { const m = new Mesher(); lampPost(m, 0, 0, lit); return m.build(mats()); }), []), a = lampFall.a(f), hit = lampFall.hit ?? 999, lit = f < hit + 1, ax = new THREE.Vector3(Math.cos(lampFall.dir), 0, -Math.sin(lampFall.dir));
  const q = new THREE.Quaternion().setFromAxisAngle(ax, a);
  return <group position={[LAMP.x, FR.street, LAMP.z]} quaternion={q}><group position={[0, -FR.street, 0]}><primitive object={lit ? on : off} /></group>{lit && <Add p={[0, 4.24, 0.1]} s={[2.6, 2.2, 1]} map={softTex()} color="#FFB868" o={0.5 * lampK(f)} order={5} />}</group>;
};
const Street = ({ f }) => {
  const k = lampK(f), up = sst(f, TM.dollars - 6, TM.six), q = giant(f);
  return (<>
    <Mirror on /><Sky f={f} /><Ground f={f} /><Town /><Lamp f={f} /><Rain f={f} /><Steam f={f} /><Front f={f} plain /><RoofSign f={f} />
    <Track f={f} /><Waves f={f} /><Giant f={f} /><Grit f={f} /><Spray f={f} /><Sparks f={f} />
    {/* the premiere crowd runs from it (motion-captured runs, kit of builder B); gone before the penny shuts the view */}
    {f <= 78 && <group position={[0, FR.street, 0]}><C48Redraw /><Walkers id="hookrun" f={f} people={RUN} tone={0.5} /></group>}
    {/* the marquee behind it: long shadows toward us; the canopy's warm pool; the wash on the facade; the sign's light over the roof */}
    <Spot p={[-1.2, 6.6, 4.6]} t={[1.5, -1.2, 16.5]} angle={1.02} penumbra={0.75} intensity={520 * k} distance={50} decay={1.65} color="#FFD3A0" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-camera-near={1} shadow-camera-far={48} />
    <Spot p={[0, 4.55, 1.9]} t={[0, 0, 0.6]} angle={1.25} penumbra={1} intensity={30} distance={12} decay={1.8} color="#FFC078" />
    <Spot p={[0, 9.4, 9.5]} t={[0, 9.6, 0]} angle={1.0} penumbra={1} intensity={190} distance={28} decay={1.6} color="#FFC891" />
    <Spot p={[0, 7.7, 3.3]} t={[0, 13, 0]} angle={1.35} penumbra={1} intensity={170 * k} distance={16} decay={1.5} color="#FFA85C" />
    {/* the premiere's floodlights stand behind us, left and right: they show the penny's face; as it leans over us it falls into its own shade */}
    <Spot p={[-7.5, 8.2, 31]} t={[2.2, 4.2, 15.5]} angle={0.62} penumbra={0.9} intensity={1500 * (1 - 0.35 * up)} distance={60} decay={1.6} color="#FFE2BA" />
    <Spot p={[13.5, 6.4, 29]} t={[4.4, 4.0, 13]} angle={0.6} penumbra={0.95} intensity={760} distance={56} decay={1.6} color="#FFD0A0" />
    <pointLight position={[q.x + 2.2 * Math.sin(q.h), 0.5, q.z - 2.2 * Math.cos(q.h)]} intensity={14} distance={9} decay={1.8} color="#FFC38A" />
  </>);
};
const Theater = ({ f }) => (<><Hall f={f} coin={CENT} />
  {/* the screen's blue light over the empty rows, a dim house glow, the projector's edge on the rail and the penny (the key, upper left, tiny crisp shadow) */}
  <Spot p={[0, 6.2, -33]} t={[0, -1.2, -9]} angle={0.95} penumbra={1} intensity={540} distance={60} decay={1.55} color="#7FAEFF" />
  <Spot p={[0, 4.4, -5.6]} t={[0, -1.4, -13]} angle={1.15} penumbra={1} intensity={62} distance={34} decay={1.5} color="#C98A62" />
  <Spot p={[0, -1.2, -30.5]} t={[0, 7.5, -35]} angle={1.35} penumbra={1} intensity={420} distance={34} decay={1.4} color="#FFB060" />
  <Spot p={[HL.port[0], HL.port[1], HL.port[2]]} t={[COIN_AT[0], COIN_AT[1], COIN_AT[2]]} angle={0.045} penumbra={0.75} intensity={105} distance={12} decay={1.6} color="#FFE7C6" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.00002} shadow-normalBias={0.0002} shadow-camera-near={3.6} shadow-camera-far={6.2} /></>);
const Scene = ({ f }) => { const inn = f > IN0; return (<group><Redraw />
  <Air on={f <= W0.end} color={inn ? "#0A1B3C" : "#0B1730"} density={inn ? 0.011 : 0.006} sky="#050B1A" env={inn ? 0.17 : 0.17} />
  {inn ? <Theater f={f} /> : <Street f={f} />}<Shade f={f} /></group>); };
export const ST = {
  id: "hook", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 0, 6], shadowBox: 2, keyPos: [-9, 14, 12], keyI: 0.62, keyColor: "#A9C2F2", fillI: 0.3, rimI: 0.3 }, lightGain: (f) => (f <= IN0 ? 1 : 0.38),
  shots: () => SHOTS2(), Scene,
  // a roar that turns with the penny, people running, the lamp, the bulbs; its creak as it hangs; the air of the fall, one blow, silence; then one soft coin
  sfx: () => [
    { s: "n51_roll", at: TM.a, dur: 86, vol: 0.9, fade: 8 },
    { s: "n51_run", at: TM.a, dur: 60, vol: 0.55, fade: 12 },
    { s: "n51_spark1", at: 2, dur: 20, vol: 0.32 }, { s: "n51_spark2", at: TM.billion, dur: 26, vol: 0.3 },
    { s: "n51_lamp", at: lampFall.hit ?? 27, dur: 40, vol: 0.75 },
    { s: "n51_groan", at: TM.dollars - 1, dur: 34, vol: 0.95, fade: 6 },
    { s: "n51_fall", at: BLACK[1] - 30, dur: 33, vol: 0.9 },
    { s: "n51_hit", at: BLACK[1] - 1, dur: 26, vol: 1.1 },
    { s: "n49_coin1", at: TM.it + 4, dur: Math.min(110, W0.end - TM.it - 4), vol: 0.312, fadeIn: 14, fade: 8 },
  ],
};
