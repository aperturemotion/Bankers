// @ts-nocheck
// ★ V48 `hook` + the world of `depart` (builder A). ONE WORLD, ONE MOVE: a snowy cottage at dusk; the camera sinks to its picture window, the big card
//   tag springs up on "9.1%" (CHRISTMAS / +9.1%), glides through the room past the other presents, out of the open garden window, down the main street
//   over the cars and into the airport's departures hall, whose board flips to AIRFARE / +29.7% on "main". This station renders all of it (its window is
//   held to depart's end + 8); `depart` brings its half of the same path, its sounds and no light, so nothing changes at the join.
import React from "react";
import { WIN, wAt } from "./windows";
import { path48, T48 } from "./a48_cam";
import { ReqRedraw } from "./req_kit";
import { Snow } from "./req_snow";
import { townGroup, DuskSky, Smoke } from "./a48_town";
import { HeroHouse, BZ, FL } from "./a48_house";
import { Hall } from "./a48_hall";
import { NearCars } from "./a48_cars";
import { cueAt } from "../bnx/SfxLayer";
const O = [0, 0, 0], W = WIN(), FROM = W.hook.start - 8, TO = W.depart.end + 8;
export const LIGHT = { target: [1, 0, -18], shadowBox: 24, keyI: 1.15, fillI: 0.42, rimI: 0.3, keyColor: "#A9C4F2", key: [-15, 26, 6] };
const World = () => { const t = React.useMemo(townGroup, []); return <primitive object={t.root} />; };
const SMOKE = () => [...townGroup().smokes.slice(0, 14), [-0.62, 5.3, -4.98, 0.8, 3]];
export const ST = {
  id: "hook", origin: O, from: FROM, to: TO, light: LIGHT, lightGain: (f) => (f >= W.depart.start - 8 ? 2 : 1),
  shots: () => path48().shots.filter((s) => s.a < W.depart.start),
  Scene: ({ f }) => f >= FROM && f <= TO ? (
    <group>
      <ReqRedraw /><DuskSky /><World /><NearCars /><HeroHouse f={f} /><Hall f={f} /><Smoke f={f} at={React.useMemo(SMOKE, [])} />
      <Snow f={f} box={{ c: [0, 5, 4.6], s: [16, 10, 8.4] }} n={5200} size={0.045} opacity={0.8} />
      <Snow f={f} box={{ c: [2, 3.4, -17.4], s: [34, 11, 22.6] }} n={22000} size={0.042} opacity={0.85} speed={0.7} />
      <Snow f={f} box={{ c: [2.6, 2, -47], s: [40, 9, 13] }} n={4200} size={0.05} opacity={0.6} speed={0.6} />
      {/* the room: a warm ceiling light, the fire, the tree */}
      <spotLight position={[0.9, 2.72, -0.5]} target-position={[0.4, 0.4, -2.6]} angle={1.25} penumbra={0.8} intensity={0.001} color="#FFD6A0" />
      <pointLight position={[0.55, 2.5, -1.9]} color="#FFC98E" intensity={9} distance={8} decay={2} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.002} shadow-normalBias={0.02} shadow-camera-near={0.15} shadow-camera-far={8} />
      <pointLight position={[-0.45, FL + 0.42, BZ + 0.55]} color="#FF8A38" intensity={2.6 + 0.35 * Math.sin(f * 0.83) * Math.sin(f * 0.31 + 1)} distance={4.5} decay={2} />
      <pointLight position={[0.25, 2.05, 1.1]} color="#FFDDB4" intensity={2.1} distance={3.6} decay={2} />
    </group>) : null,
  sfx: () => { const n = Math.round(wAt("9.1%")); return [cueAt("ov_paper_flutter", n - 7, 16, 0.14)]; },   // the card tag springing up
};
