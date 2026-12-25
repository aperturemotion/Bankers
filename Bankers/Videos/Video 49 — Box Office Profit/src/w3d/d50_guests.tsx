// @ts-nocheck
// ★ V49 build 2, builder D — the park's evening guests: builder B's captured walkers (b50_walkers.tsx, the approved cast), strolling over the bridge to the gate, seen from behind and far below.
import React from "react";
import { WIN } from "./windows";
import { Walkers } from "./b50_walkers";
import { C48Redraw } from "./c48_kit";   // the coats' maps load in that kit: without its redraw the first frame of a cold render has them blank
const A = WIN().castle.start;
// place on the scene's first frame, in castle metres; all go to the gate; nobody in the camera's middle lane
const G = [
  { v: "C", x: -1.55, z: 24.6, coat: "#C9553A", pants: "#39465C", pack: "#E0A63A", ph: 0.10, k: 1.02, seed: 1 }, { v: "B", x: -0.70, z: 24.1, coat: "#3F6FA8", cape: "#3F6FA8", pants: "#4B4458", ph: 0.55, k: 0.98, seed: 2 },
  { v: "H", x: 1.75, z: 19.6, coat: "#E4B53C", pants: "#2F3A4C", ph: 0.32, k: 1.0, seed: 3 }, { v: "C", x: 2.45, z: 18.7, coat: "#4C8C7A", pants: "#6A5A4C", ph: 0.80, k: 0.97, seed: 4, mir: 1 },
  { v: "H", x: -1.95, z: 14.4, coat: "#B8436A", pants: "#3A3A4A", ph: 0.67, k: 0.95, seed: 5, mir: 1 }, { v: "B", x: 1.15, z: 11.3, coat: "#D9D2C2", cape: "#D9D2C2", pants: "#5A6680", ph: 0.21, k: 1.0, seed: 6, mir: 1 }, { v: "C", x: 1.95, z: 10.8, coat: "#5B63B0", pants: "#3C3C42", pack: "#C9553A", ph: 0.47, k: 1.03, seed: 7 },
  { v: "H", x: -1.10, z: 6.4, coat: "#E07B45", pants: "#46506A", ph: 0.05, k: 0.98, seed: 8 }, { v: "C", x: -1.85, z: 5.9, coat: "#7FA0C8", pants: "#4A4038", ph: 0.60, k: 1.0, seed: 9, mir: 1 },
].map((p) => ({ head: 0, pace: 0.95, f0: A, hood: 0, gloss: 0, ...p }));
export const Guests = ({ f }) => <><C48Redraw /><Walkers id="d50park" f={f} people={G} splash={false} shadows ground={0.012} /></>;
