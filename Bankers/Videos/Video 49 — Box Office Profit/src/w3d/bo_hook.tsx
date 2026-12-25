// @ts-nocheck
// ★ V49 builder A — HOOK "Avengers: Doomsday made a billion dollars in six days. It may not have made a cent of profit."
//   A race down a wet premiere street to a grand old theater, its counter rolling to $1,000,000,000; three shakes of the closed doors, each harder; the counter
//   stops, stillness, the light behind the doors swells; on "It" they blow open and the camera shoots through into a huge silent empty hall, to one penny that
//   spins on the standing rail in the projector's light, PROFIT? on the far screen. The penny never falls.
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN } from "./windows";
import { Redraw, Air } from "./a49_kit";
import { TM, SHOTS, SHAKES, HL, COIN_AT, bulbK, goldK, doorA, sst, cl } from "./a49_lay";
import { Front } from "./a49_front";
import { Ground, Town, Sky, Rain, Steam, Mirror } from "./a49_street";
import { Crowd } from "./a49_crowd";
import { Hall } from "./a49_hall";
const O = [0, 0, 0], W0 = WIN().hook;
const IN0 = TM.it - 6, OUT1 = TM.it + 14;   // the hall is there just before the doors move; the street goes once it is far behind the lens
export const COIN_SPIN = { f0: TM.a, rate: (x) => 0.235 - 0.05 * sst(x, TM.cent, W0.end), end: W0.end, endPsi: Math.PI / 2 };   // edge-on in the last frame: its bright rim hands over to the ticket strip
const mix = (a, b, t) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
const Spot = ({ p, t, ...o }) => { const g = useMemo(() => { const q = new THREE.Object3D(); q.position.set(...t); return q; }, []); return <><primitive object={g} /><spotLight position={p} target={g} {...o} /></>; };
const Scene = ({ f }) => {
  const street = f <= OUT1, hall = f >= IN0, t = sst(f, TM.it - 1, TM.it + 13), k = bulbK(f), gd = goldK(f) * cl(0.25 + 14 * doorA(f)), sOut = 1 - sst(f, TM.it + 5, TM.it + 13), hIn = sst(f, TM.it - 1, TM.it + 6);   // the street's and the hall's lights hand over while the doors flood: nothing pops when a half mounts or leaves
  return (<group>
    <Redraw />
    <Air on={f <= W0.end} color={mix("#0B1730", "#0A1B3C", t)} density={0.007 + 0.004 * t} sky="#050B1A" env={0.15 + 0.02 * t} />
    {street && <><Mirror on /><Sky f={f} /><Ground f={f} /><Town /><Crowd f={f} /><Rain f={f} /><Steam f={f} /><Front f={f} />
      {/* the marquee's light on street and crowd (casts the crowd's long shadows toward us), the canopy's warm pool, the wash on the facade, the gold from the doors */}
      <Spot p={[0, 6.4, 4.4]} t={[0, -1.2, 16.5]} angle={1.02} penumbra={0.75} intensity={420 * k} distance={46} decay={1.7} color="#FFD3A0" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-camera-near={1} shadow-camera-far={46} />
      <Spot p={[0, 4.55, 1.9]} t={[0, 0, 0.6]} angle={1.25} penumbra={1} intensity={30 * k * sOut} distance={12} decay={1.8} color="#FFC078" />
      <Spot p={[0, 9.4, 9.5]} t={[0, 9.6, 0]} angle={1.0} penumbra={1} intensity={190 * sOut} distance={28} decay={1.6} color="#FFC891" />
      <Spot p={[0, 7.7, 3.3]} t={[0, 13, 0]} angle={1.35} penumbra={1} intensity={150 * k * sOut} distance={16} decay={1.5} color="#FFA85C" />
      <pointLight position={[0, 1.3, 0.35]} intensity={(f < TM.it ? 70 : 16) * gd} distance={13} decay={1.8} color="#FFA638" /></>}
    {hall && <><Hall f={f} coin={COIN_SPIN} />
      {/* the screen's blue light over the empty rows, a dim house glow, the projector's edge on the rail and the penny (the key, upper left, tiny crisp shadow) */}
      <Spot p={[0, 6.2, -33]} t={[0, -1.2, -9]} angle={0.95} penumbra={1} intensity={540 * hIn} distance={60} decay={1.55} color="#7FAEFF" />
      <Spot p={[0, 4.4, -5.6]} t={[0, -1.4, -13]} angle={1.15} penumbra={1} intensity={62 * hIn} distance={34} decay={1.5} color="#C98A62" />
      <Spot p={[0, -1.2, -30.5]} t={[0, 7.5, -35]} angle={1.35} penumbra={1} intensity={420 * hIn} distance={34} decay={1.4} color="#FFB060" />
      <Spot p={[HL.port[0], HL.port[1], HL.port[2]]} t={[COIN_AT[0], COIN_AT[1], COIN_AT[2]]} angle={0.045} penumbra={0.75} intensity={105} distance={12} decay={1.6} color="#FFE7C6" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.00002} shadow-normalBias={0.0002} shadow-camera-near={3.6} shadow-camera-far={6.2} /></>}
  </group>);
};
export const ST = {
  id: "hook", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 0, 6], shadowBox: 2, keyPos: [-9, 14, 12], keyI: 0.62, keyColor: "#A9C2F2", fillI: 0.3, rimI: 0.3 }, lightGain: (f) => 1 - 0.62 * sst(f, TM.it - 1, TM.it + 13),
  shots: () => SHOTS(), Scene,
  sfx: () => [
    { s: "n49_crowd", at: TM.a, dur: 104, vol: 0.431 },
    { s: "n49_drums", at: TM.a, dur: TM.six - TM.a + 6, vol: 0.339 },
    ...SHAKES.map((s, i) => ({ s: "n49_shake" + (i + 1), at: s.at, dur: [14, 18, 22][i], vol: [0.707, 0.879, 1.151][i] })),
    { s: "n49_stop", at: TM.six, dur: 26, vol: 1.024 },
    { s: "n49_blow", at: TM.it, dur: 60, vol: 1.26 },
    { s: "n49_coin1", at: TM.it + 14, dur: Math.min(100, W0.end - TM.it - 14), vol: 0.312, fadeIn: 14, fade: 8 },
  ],
};
