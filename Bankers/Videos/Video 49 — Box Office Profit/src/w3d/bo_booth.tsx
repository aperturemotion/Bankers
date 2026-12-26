// @ts-nocheck
// ★ V49 builder E (build 2) — THE TICKET BOOTH (window "booth"): "Here's what almost nobody understands. Box office isn't profit. It isn't even what the studio takes home."
//   We see a movie palace's ticket booth because the voice speaks of the BOX OFFICE; we see the ticket money pushed into its brass tray and torn up between other hands because it "isn't profit";
//   what is left goes down the slot marked STUDIO on "studio takes home". The first frame is the picture on the stadium's giant screen (public/tex/e50_boothplate.jpg, scratchpad/e50_plate.sh).
//   Set: e50_boothset · brass, strip and tear arithmetic: e50_tray · action on the words: e50_act · torn paper: e50_bill (simulated by scratchpad/e50_sim.ts) · clerk and takers: e50_people (baked by scratchpad/e50_rig.ts).
import React from "react";
import { Sun, FRedraw } from "./f49_kit";
import { boothShots, O, CY } from "./e50_boothcam";
import { BoothSet } from "./e50_boothset";
import { Bill } from "./e50_bill";
import { People } from "./e50_people";
import * as A from "./e50_act";
const Lamp = ({ p, i, d, c = "#FFC47A" }) => <pointLight position={p} intensity={i} distance={d} decay={2} color={c} />;
const Scene = ({ f }) => { const lit = f > A.START && f <= A.END; return (<group position={[0, CY, 0]}><FRedraw />
  {lit && <><Sun p={[-2.1, 2.55, 3.0]} t={[0.05, 0.25, 0]} i={2.5} c="#FFE9CC" box={1.75} map={4096} far={14} nb={0.0012} bias={-0.00016} /><Lamp p={[-0.95, 1.05, 0.55]} i={0.62} d={3.4} /><Lamp p={[-0.30, 1.02, 0.95]} i={0.075} d={3.2} />{[-1, 1].map((k) => <Lamp key={k} p={[k * 0.8, -0.22, 2.3]} i={1.5} d={5} c="#FFC890" />)}<Lamp p={[-0.58, 0.60, -0.30]} i={0.34} d={1.6} c="#FFD9A0" /><Lamp p={[-1.55, 1.35, 0.1]} i={1.5} d={4.5} /><Lamp p={[1.55, 1.35, 0.1]} i={1.5} d={4.5} /></>}
  <BoothSet /><Bill f={f} /><People f={f} />
</group>); };
export const ST = { id: "booth", origin: O, from: A.START - 8, to: A.END + 8, light: { target: [0, CY, 0], shadowBox: 1.2, keyI: 0.0, fillI: 0.50, rimI: 0.35, rim: [3, 4, -2] },
  shots: boothShots,
  Scene, sfx: () => [
    { s: "n49_bill", at: A.SLA + 4, dur: 30, vol: 0.424 },        // the bill slides over the lip and down
    { s: "n53_rip1", at: A.BOX, dur: 23, vol: 0.42 }, { s: "n53_rip2", at: A.PROFIT, dur: 19, vol: 0.42 }, { s: "n53_rip3", at: A.ISNT2, dur: 22, vol: 0.42 },   // the rips
    { s: "n49_slot", at: A.S1 - 9, dur: 18, vol: 0.463 },         // the last piece goes down the slot
  ] };
