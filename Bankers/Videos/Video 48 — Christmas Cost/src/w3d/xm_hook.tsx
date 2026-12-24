// @ts-nocheck
// ★ V48 `hook` — rev 3 (Timur, 2026-12-24: "continue the hook scene … more accent on the gift, like drowning under the ice"): THE CRACKING ICE. Under a frozen lake at
//   night, looking up: glowing presents stand on the ice and it is already cracking on frame 0. The first crack races to a gift tag frozen in the ice, CHRISTMAS / +9.1%,
//   and gets there on "9.1%"; the ice gives three times; just before "The gifts aren't the main reason" it breaks, the big red present goes through and drowns before the
//   lens, ribbons streaming, the others sinking round it. The scene runs until the store (the airport board is gone).
import React from "react";
import * as THREE from "three";
import { WIN } from "./windows";
import { camI } from "./i48_cam";
import { T } from "./i48_lay";
import { drift } from "./cp_cam";
import { ReqRedraw } from "./req_kit";
import { Lake, lakeTex } from "./i48_lake";
import { Things, Bubbles, Chips, Foam, Specks } from "./i48_gifts";
import { cueAt } from "../bnx/SfxLayer";
const O = [0, 0, 0], W = WIN(), FROM = W.hook.start - 8, TO = W.hook.end + 8;
export const ROOM = [70, 0, 60];
const CUT = T().cut;                                                             // the lake's last frame; the store is drawn from CUT + 1
export const LIGHT = { target: [1, 0, -18], shadowBox: 24, keyI: 1.15, fillI: 0.42, rimI: 0.3, keyColor: "#A9C4F2", key: [-15, 26, 6] };
/** all of the camera, frame by frame */
export const shotsAll = () => {
  const one = (f, q, cut) => { const d = drift(f); return { a: f === W.hook.start ? f : f - 1, b: f, ...(cut ? { cut: true } : {}), pos: [0, 1, 2].map((i) => q.pos[i] - d[i]), target: q.target, fov: q.fov, raw: true }; }, o = [];
  for (let f = W.hook.start; f <= CUT; f++) { const q = camI(f); o.push(one(f, { pos: q.pos.map((x, i) => x + ROOM[i]), target: q.target.map((x, i) => x + ROOM[i]), fov: q.fov }, f === W.hook.start)); }
  return o;
};
// moonlight falling through the broken hole, broken up by the waves: the light net that moves over everything under water; it opens with the ice
const Net = ({ f }) => { const o = React.useMemo(() => { const l = new THREE.SpotLight("#FFFFFF", 1, 7, 0.52, 0.5, 0), t = new THREE.Object3D(); l.target = t; l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.01; l.shadow.camera.near = 0.4; l.shadow.camera.far = 7; l.map = lakeTex("net.jpg"); l.map.colorSpace = THREE.SRGBColorSpace; const g = new THREE.Group(); g.add(l, t); return { g, l, t }; }, []);
  const R = T().R, e = Math.max(0, Math.min(1, (f - R + 1) / 16)), k = e * e * (3 - 2 * e), d = 0.004 * f; o.l.position.set(0.55 + d, 1.9, 3.0); o.t.position.set(-0.12 + d * 1.6, -1.0 + 0.05 * Math.sin(f * 0.05), -0.15); o.l.intensity = 0.05 + 5.2 * k; return <primitive object={o.g} />; };
const Lamps = ({ f }) => <>
  <Net f={f} />
  <pointLight position={[0, 0.62, -1.25]} color="#FFB45E" intensity={2.6} distance={3.2} decay={2} />
  <pointLight position={[0.35, -1.5, 1.2]} color="#B5D4FF" intensity={3.4} distance={2.0} decay={2} />
  <directionalLight position={[-0.6, 3, 1.2]} color="#9CC0FF" intensity={0.22} />
</>;
export const ST = {
  id: "hook", origin: O, from: FROM, to: TO, light: LIGHT, lightGain: () => 0.12,
  shots: shotsAll,
  Scene: ({ f }) => f >= FROM && f <= TO ? (
    <group>
      <ReqRedraw />
      <group visible={f <= CUT} position={ROOM}><Lamps f={f} /><Lake f={f} below={<><Foam f={f} /><Chips f={f} /><Bubbles f={f} /><Specks f={f} /></>}><Things f={f} /></Lake></group>
    </group>) : null,
  // the crack runs from frame 0 and reaches the tag on "9.1%"; the plate bends; it breaks and the water takes everything (to the store)
  sfx: () => { const { R, cut } = T(); return [{ ...cueAt("i48_crack", 0, R, 1), fade: 5 }, { ...cueAt("i48_groan", 58, 50, 1), fade: 6 }, { ...cueAt("i48_break", R, cut - R + 3, 1), fade: 6 }]; },
};
