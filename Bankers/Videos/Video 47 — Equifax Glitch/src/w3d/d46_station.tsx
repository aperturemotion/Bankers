// @ts-nocheck
// ★ V45 v5 builder D — PEAK and POST share ONE set (the corner office at night, d46_room) at ONE origin (O46): PEAK at the desk (x ≈ 0),
//   POST at the window corner (x ≈ 5.15). Where the two are mounted at once (each from its start − 8 to its end + 8) the EARLIER draws the
//   set until its `to`, the later from the frame the earlier is no longer mounted — the set never renders twice. The man is ONE loaded
//   model: seated in the leather chair in PEAK, standing at the glass with the phone in POST (the new picture of the hard cut is first
//   drawn at post.start + 1, so he changes place exactly on the cut). He is only ever seen from behind (CLAUDE.md 2026-12-19 item 13).
import React from "react";
import { WIN } from "./windows";
import { DeskScene46 } from "./d46_desk";
import { Room46 } from "./d46_room";
import { O46 } from "./d46_lay";
import { Man46, Chair46 } from "./d46_man";
import { PhoneInHand46, FloorLamp46 } from "./d46_post";

export const D_IDS = ["peak", "post"];
const mount = (id) => { const w = WIN()[id]; return [w.start - 8, w.end + 8]; };
export const deskOwner = (f) => D_IDS.find((id) => { const [a, b] = mount(id); return f >= a && f <= b; });
const standing = (f) => f > WIN().post.start;
export const deskScene = (id) => ({ f }) => (deskOwner(f) !== id ? null : (
  <group>
    <Room46 />
    <DeskScene46 f={f} certs="none" />
    <FloorLamp46 />
    {/* ★ v6: with nobody in it, the chair is pushed back from the desk and turned aside (it stood where the camera now looks from) */}
    <group position={[0.85, 0, 0.35]} rotation={[0, -0.5, 0]}><Chair46 /></group>
    {/* ★ v6 (Timur): the man is gone from PEAK entirely (he hid the screens); he exists only in POST, standing at the glass */}
    {/* ★ v7: mounted 8 f before the cut, HIDDEN until post.start + 1 — the GPU sequence render dropped him on his first mounted frame
        (869) while his model was still loading; mounting him early means he is loaded when the shot starts */}
    {f > WIN().post.start - 8 && <group visible={standing(f)}><Man46 f={f} stand>{(M) => <PhoneInHand46 f={f} pf={M.refStand.pf} />}</Man46></group>}
  </group>
));
// one light for both: a cool key from the upper left in front, a low navy fill, the window's blue rim from behind; POST aims it at him
export const LIGHT46 = { target: [0, 0.95, -0.1], shadowBox: 1.5, keyI: 1.25, fillI: 0.32, rimI: 1.1, rim: [4, 4, -9], key: [-3.2, 4.6, 3.4], keyColor: "#D6E4FA" };
export const LIGHT46P = { target: [5.15, 1.2, -0.6], shadowBox: 1.6, keyI: 1.05, fillI: 0.3, rimI: 1.3, rim: [9, 4, -8], key: [2.0, 4.6, 3.4], keyColor: "#D6E4FA" };
export const station46 = (id, shots, sfx, light = LIGHT46) => ({
  id, origin: O46, get from() { return WIN()[id].start - 8; }, get to() { return WIN()[id].end + 8; }, light, shots, Scene: deskScene(id), sfx,
});
