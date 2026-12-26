// @ts-nocheck
// ★ V49 builder E (build 2) — THE TICKET BOOTH (window "booth"): "Here's what almost nobody understands. Box office isn't profit. It isn't even what the studio takes home."
//   We see a movie palace's ticket booth because the voice speaks of the BOX OFFICE; we see the ticket money pushed into its brass tray and torn up between other hands because it "isn't profit";
//   what is left goes down the slot marked STUDIO on "studio takes home". The first frame is the picture on the stadium's giant screen (public/tex/e50_boothplate.jpg, scratchpad/e50_plate.sh).
//   Set: e50_boothset · brass, strip and tear arithmetic: e50_tray · action on the words: e50_act · torn paper: e50_bill.
import React from "react";
import { TN, Sun, Hand, FRedraw, handInfo } from "./f49_kit";
import { boothShots, O, CY } from "./e50_boothcam";
import { BoothSet, brass, gold } from "./e50_boothset";
import { Clerk } from "./e50_clerk";
import { Bill } from "./e50_bill";
import * as A from "./e50_act";
const cloth = (k) => ({
  bur: () => TN("rough_linen", 0.09, "#7C1730", { ns: 1.6, env: 0.35 }), navy: () => TN("rough_linen", 0.09, "#1E3E86", { ns: 1.8, env: 0.45 }), must: () => TN("knitted_fleece", 0.12, "#E2A126", { ns: 1.2, env: 0.45 }),
  teal: () => TN("rough_linen", 0.09, "#12806E", { ns: 1.8, env: 0.45 }), white: () => TN("rough_linen", 0.12, "#F3F4F7", { ns: 0.5, env: 0.5 }) }[k]());
const DRESS = { clerk: () => ({ cloth: cloth("bur"), cuffMat: cloth("white"), style: "shirt", r1: 0.068, len: 0.062, s0: 0.010 }), left: () => ({ cloth: cloth("navy"), cuffMat: cloth("white"), style: "shirt", s0: -0.002, r1: 0.05 }), right: () => ({ cloth: cloth("must"), style: "knit", s0: 0.002, r1: 0.052 }), near: () => ({ cloth: cloth("teal"), style: "plain", s0: -0.014, r1: 0.05 }) };
const Lamp = ({ p, i, d, c = "#FFC47A" }) => <pointLight position={p} intensity={i} distance={d} decay={2} color={c} />;
const Scene = ({ f }) => { const lit = f > A.START && f <= A.END; return (<group position={[0, CY, 0]}><FRedraw />
  {lit && <><Sun p={[-2.1, 2.55, 3.0]} t={[0.05, 0.25, 0]} i={2.5} c="#FFE9CC" box={1.75} map={4096} far={14} nb={0.0012} bias={-0.00016} /><Lamp p={[-0.95, 1.05, 0.55]} i={0.62} d={3.4} /><Lamp p={[-0.30, 1.02, 0.95]} i={0.075} d={3.2} />{[-1, 1].map((k) => <Lamp key={k} p={[k * 0.8, -0.22, 2.3]} i={1.5} d={5} c="#FFC890" />)}<Lamp p={[-0.58, 0.60, -0.30]} i={0.34} d={1.6} c="#FFD9A0" /><Lamp p={[-1.55, 1.35, 0.1]} i={1.5} d={4.5} /><Lamp p={[1.55, 1.35, 0.1]} i={1.5} d={4.5} /></>}
  <BoothSet /><Clerk f={f} cloth={cloth("bur")} gold={gold(0.3)} brass={brass(0.2)} /><Bill f={f} />{A.hands(f).map((h) => <Hand key={h.id} k={h.key} p={h.p} ry={h.ry} rx={h.rx} {...DRESS[h.key]()} />)}
</group>); };
export const ST = { id: "booth", origin: O, from: A.START - 8, to: A.END + 8, light: { target: [0, CY, 0], shadowBox: 1.2, keyI: 0.0, fillI: 0.50, rimI: 0.35, rim: [3, 4, -2] },
  shots: boothShots,
  Scene, sfx: () => [
    { s: "n49_bill", at: A.SLA + 4, dur: 30, vol: 0.424 },        // the bill slides over the lip and down
    { s: "ov_paper_unfold", at: A.BOX, dur: 18, vol: 0.20 }, { s: "ov_paper_unfold", at: A.PROFIT, dur: 16, vol: 0.20 }, { s: "ov_paper_unfold", at: A.ISNT2, dur: 18, vol: 0.18 },   // the rips
    { s: "n49_slot", at: A.S1 - 9, dur: 18, vol: 0.463 },         // the last piece goes down the slot
  ] };
