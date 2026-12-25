// @ts-nocheck
// ★ V49 builder E — DOCK: "and $357 million for distribution and other costs." A cold freight dock at dawn. The lead cinema-drive case rides the rollers, $357M / FORBES EST. on
//   its lid, out of a bank of pale fog; the camera slides level with it; it rolls into the open box truck and the truck's roll-up door drops shut across the frame.
import React from "react";
import * as THREE from "three";
import { wAt } from "./windows";
import { Place49, Redraw49, Spot49, rawShots, sm, Blob } from "./e49_kit";
import { O, A, E, LEN, nOf, pose, caseX, CY, XT, BED, doorH, DOOR0, DOOR1 } from "./e49_dockcam";
import { Case } from "./e49_case";
import { RollDoor } from "./e49_truck";
import { DockSet, Mist, LAMPS, FOGC } from "./e49_dockset";

const HIT = wAt("$357 million", A);   // the fog has let go of the figure here
const envPaint = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5D7FA8"); g.addColorStop(0.42, "#A9C2DA"); g.addColorStop(0.5, "#C9D8E4"); g.addColorStop(0.56, "#5F7489"); g.addColorStop(1, "#2C3744"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { const x = (w * (i + 0.5)) / 7, y = h * 0.4, q = c.createRadialGradient(x, y, 0, x, y, 34); q.addColorStop(0, "#FFF0D2"); q.addColorStop(0.3, "#FFAE58"); q.addColorStop(1, "rgba(255,150,60,0)"); c.fillStyle = q; c.fillRect(x - 40, y - 40, 80, 80); } c.fillStyle = "rgba(240,248,255,0.8)"; c.fillRect(w * 0.12, h * 0.16, w * 0.2, h * 0.07); };
const Scene = ({ f }) => {
  const n = nOf(f), on = f > A && f <= E, cx = caseX(f), h = doorH(f);
  const veil = 1 - sm((f - A) / Math.max(4, HIT + 1 - A));   // the pale bank of the first frames, blown off by the word
  return (
    <group visible={on}>
      <Redraw49 /><Place49 on={on} id="dock" fog={FOGC} density={0.062} env={0.78} paint={envPaint} />
      <DockSet f={f} n={n} />
      <Case p={[cx, CY, 0]} hero col="#D9531A" seed={1} />
      <Blob p={[cx, CY - 0.018, 0]} w={0.8} d={0.42} k={0.55} />
      <group position={[XT, BED, 0]} rotation={[0, -Math.PI / 2, 0]}><RollDoor h={h} /></group>
      <Spot49 p={[-1.1, 3.4, 2.6]} to={[1.0, 0.5, 0]} i={38} color="#FFB468" angle={0.62} pen={0.9} dist={9} cast size={2048} />
      <Spot49 p={[3.58, 2.75, -7.6]} to={[3.2, 0, -5.8]} i={62} color="#FF8E30" angle={1.1} pen={0.9} dist={10} />
      <Spot49 p={[XT - 0.25, 2.95, -1.75]} to={[0.55, 0.62, 0.05]} i={34} color="#FF9A3C" angle={0.75} pen={0.85} dist={7} />
      <Spot49 p={[XT + 2.6, BED + 2.3, -0.6]} to={[XT + 1.6, BED, 0.1]} i={34} color="#E8F0FF" angle={1.25} pen={0.7} dist={6} />
      <Mist p={[4, 0.35, -5.6]} w={16} h={1.7} sd={1} k={0.42} off={0.05 + 0.10 * n} order={6} />
      <Mist p={[2.4, 0.16, -2.2]} w={9} h={0.9} sd={2} k={0.46} off={0.3 - 0.09 * n} order={7} />
      <Mist p={[0.6, 0.12, 0.62]} w={5} h={0.62} sd={3} k={0.42} off={0.12 + 0.12 * n} order={8} />
      <Mist p={[0.7 - 0.35 * n, 0.98, 0.52]} w={2.9} h={2.7} sd={2} k={1.0 * veil} off={0.55 + 0.35 * n} color="#D9E4EE" order={9} />
      <Mist p={[0.2, 1.0, 0.7]} w={3} h={3.1} sd={1} k={1.0 * veil} off={0.15 - 0.4 * n} color="#E6EDF3" order={10} />
    </group>
  );
};
export const ST = {
  id: "dock", origin: O, from: A - 8, to: E + 8,
  light: { target: [1.2, 0.6, -0.6], shadowBox: 4.2, keyPos: [-5, 8, 5.5], keyI: 1.45, keyColor: "#CFE0F6", fillI: 0.75, rim: [5, 4, -8], rimI: 1.5 },
  shots: () => rawShots(pose, A, E),
  Scene,
  sfx: () => [
    { s: "n49_rollers", at: A, dur: Math.min(112, DOOR1 - A), vol: 0.9, fade: 10 },   // the case rolling to the truck
    { s: "n49_truck", at: DOOR1 - 7, dur: 44, vol: 1.0 },                              // the roll-up door: its run, and the slam on the sill (frame 7 of the file)
  ],
};
