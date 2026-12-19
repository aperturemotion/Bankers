// @ts-nocheck
// ★ V45 STORY REBUILD builder D — the four desk stations (top, slide, oct, dec4) share ONE set (DeskScene46) at ONE origin (O46) under ONE light. Where two of them are
//   mounted at once (each is mounted from its start − 8 to its end + 8), the EARLIER one draws the set until its `to`, the later one from
//   the frame the earlier is no longer mounted — so the set never renders twice. The lights are identical in every station, so the
//   integrator's cross-fade of overlapping stations' HouseLights sums to the same light (it never doubles or dips).
import React from "react";
import { WIN } from "./windows";
import { DeskScene46 } from "./d46_desk";
import { Room46 } from "./d46_room";
import { O46, T46 } from "./d46_lay";
import { Man46, Chair46 } from "./d46_man";

export const D_IDS = ["top", "slide", "oct", "dec4"];
const mount = (id) => { const w = WIN()[id]; return [w.start - 8, w.end + 8]; };
/** the station that draws the set at frame f (the earliest one mounted) */
export const deskOwner = (f) => D_IDS.find((id) => { const [a, b] = mount(id); return f >= a && f <= b; });
// the man and his chair: only in SLIDE, between the hard cut onto him (manA) and the hard cut back to the chart (manB). The new picture of
// a hard cut is first drawn at cut + 1, so he is there from manA + 1 through manB (the chart framings never see him).
const manOn = (f) => { const t = T46(); return f > t.manA && f <= t.manB; };
export const deskScene = (id) => ({ f }) => (deskOwner(f) !== id ? null : (
  <group>
    <Room46 />
    <DeskScene46 f={f} certs="none" />
    {manOn(f) && <Chair46 />}
    {manOn(f) && <Man46 f={f} />}
  </group>
));
// one light for all six: a cool key from the upper left in front (the house key), a low navy fill, the window's blue rim from behind right
export const LIGHT46 = { target: [0, 0.95, -0.1], shadowBox: 1.5, keyI: 1.25, fillI: 0.32, rimI: 1.1, rim: [4, 4, -9], key: [-3.2, 4.6, 3.4], keyColor: "#D6E4FA" };
export const station46 = (id, shots, sfx) => ({
  id, origin: O46, from: WIN()[id].start - 8, to: WIN()[id].end + 8, light: LIGHT46, shots, Scene: deskScene(id), sfx,
});
