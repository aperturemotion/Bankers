// @ts-nocheck
// ★ V48 station GATE (builder E) — "Airfares jumped 29.7%," — a gate lounge at dusk, the plane at its jet bridge in the snow.
//   Cut in on the hanging gate screen (the road sign's rectangle), already moving; one glide in and across; AIRFARE rises to its line just before
//   the word and +29.7% wipes up on it; the settled framing keeps the screen whole and the fuel hose under the wing below it (→ the pump hose).
import React from "react";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { cueAt } from "../bnx/SfxLayer";
import { PlaceFog } from "./e48_kit";
import { GateSet, SCR, SCR_STEPS } from "./e48_gate";

const O = [4000, 0, 0];
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const W0 = () => WIN().gate;
const shots = () => {
  const A = W0().start, E = W0().end + 8, hit = wAt("29.7%", A);
  return glide([
    { pos: w([0.62, 1.9, 0.75]), target: w([0.0, 1.98, SCR.c[2]]), fov: 50 },
    { pos: w([0.28, 1.84, 0.4]), target: w([0.0, 1.86, SCR.c[2]]), fov: 50 },
    { pos: w([0.05, 1.8, 0.2]), target: w([0.0, 1.81, SCR.c[2]]), fov: 50 },
  ], { a: A, e: E, settle: { k: 1, f: hit + 8 }, v0: 0.6, ramp: [0.4, 0.5] });
};
const Scene = ({ f }) => {
  const Wn = W0(), on = f >= Wn.start - 8 && f <= Wn.end + 8, hit = wAt("29.7%", Wn.start);
  const k = Math.max(0, Math.min(SCR_STEPS, f - (hit - 6)));
  return (
    <group>
      <PlaceFog on={f > Wn.start && f <= Wn.end} color="#3A659F" density={0.0125} />
      <GateSet f={f} k={k} f0={Wn.start} />
      {on && <pointLight position={[-0.6, 3.6, -1.2]} intensity={9} distance={9} decay={2} color="#FFDDB0" />}
      {on && <pointLight position={[1.6, 3.4, -2.2]} intensity={6} distance={7} decay={2} color="#FFDDB0" />}
      {/* the lounge's own lamps over the seats and the red case: behind the screen's plane, so they never touch its face */}
      {on && <pointLight position={[-0.7, 1.75, -2.75]} intensity={7.5} distance={3.6} decay={2} color="#FFDDB4" />}
      {on && <pointLight position={[0.95, 1.7, -2.55]} intensity={6.5} distance={3.4} decay={2} color="#FFDDB4" />}
      {on && <pointLight position={[-7, 4, -18]} intensity={160} distance={40} decay={2} color="#FFE6BE" />}
      {on && <pointLight position={[7, 5, -13]} intensity={90} distance={30} decay={2} color="#DCE9FF" />}
    </group>
  );
};
export const ST = {
  id: "gate", origin: O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [0, 0, -14], shadowBox: 20, keyI: 1.7, fillI: 0.85, rimI: 0.9, key: [-14, 22, 12] },
  shots, Scene, // the parked jet's low hum behind the glass; the figure settling on the screen
  sfx: () => [cueAt("a45_rumble", W0().start + 1, W0().end - W0().start - 2, 0.05), cueAt("f45_set", wAt("29.7%", W0().start) + 1, 14, 0.1)],
};
