// @ts-nocheck
// ★ V40 station LINE (auction's cut → the end, origin [0,0,0] — the money tower again; builder A): "He doesn't regret the $500 billion.
//   He regrets the $500."  (+ the BANKER$ close from ~2227, the integrator's outro pulling back.)
//   The callback to the hook's set: the tower in the fog, its top storey still lit, its band OVER $500 BILLION; and at the plinth's foot,
//   where the $800 check lay, now the contract (<ContractPages fan={0.35} />) with the dealer's $500 tag (<PriceTag />) on page 1.
//   · ARRIVAL (← E's auction): E pushes into the contract in its glass case; we land (cut: true) on the SAME pages lying at the tower's
//     foot — page 1 and its tag ("$500" readable), seen from ~1.15 m, ~41° down, upright — and pull back.
//   · then ONE continuous eased pull-back-and-rise (coordinator revision, Timur's rule: once it pulls out it holds or keeps going out — no
//     out-in-out): off the page to a high wide framing of the whole tower (lit top storey + band OVER $500 BILLION near the top of frame,
//     fully framed from ~2148) with the fanned contract and its tag at its foot in the lower third (~y 1130) — the $500 small against the
//     $500 billion; then a slow outward drift through "He regrets the $500." into the integrator's outro. The tag is READABLE only in the
//     close-up after the cut: at real scale no single framing holds a readable 5.5-cm tag and the band 5.2 m above it (searched: <= 11 px).
import React from "react";
import { WIN, wAt } from "./windows";
import { TowerSet, contractPt, tagPt, CONTRACT_AT } from "./a_tower";
import { poseAt, BAND_FACE, undrift } from "./st_hook";
import { HOOK_SHIFT } from "./shift";

const Scene = ({ f }) => <TowerSet lit={1} band={1} bandGlow={0.65} contract />;
// the final framing, searched by projection (scratchpad/a_linetrack.py checks it per frame): the page fan ~82 px wide centred y ~1130,
// the band OVER $500 BILLION ~y 250 (under the Reels UI band), the tower's top ~y 190; fov 52. (A framing with the tag READABLE and the
// band in one picture does not exist at real scale: the tag is 5.5 cm and the band 5.2 m above it; searched, the tag stays <= 11 px.)
const WIDE = { pos: [0.05, 6.6, 1.33 + 10.5], target: [0, 0.85, 0.6], fov: 52 };
const WIDE2 = { pos: [0.08, 6.85, 1.33 + 11.5], target: [0, 0.9, 0.6] };
const shots = () => {
  const s = WIN().line.start, b500 = wAt("$500 billion.", 2090), he2 = wAt("He", 2150), d500 = wAt("$500.", 2150);
  const page = contractPt(0, 0.01, 0), tag = tagPt();
  return [
    // the match: page 1 of the contract, close, upright (its ownership rows and the tag in frame)
    { a: s, b: s, cut: true, pos: undrift(poseAt(page, 1.15, 41, CONTRACT_AT.ry), s + HOOK_SHIFT), target: page, fov: 34 },
    // ONE continuous eased pull-back-and-rise (Timur's rule: once it pulls out it holds or keeps going out): off the page, up and back to
    // a high wide framing that holds BOTH the tower (lit top storey, its band OVER $500 BILLION near the top of frame) and, at its foot in
    // the lower third, the fanned contract with its tag — the $500 small against the $500 billion. Band fully framed by ~2158.
    { a: s + 1, b: b500 + 35, raw: true, pos: WIDE.pos, target: WIDE.target, fov: WIDE.fov },
    // "He regrets the $500." — it keeps drifting slowly back and up the same way (no reversal); the outro continues it after ~2250
    { a: b500 + 25, b: d500 + 80, pos: WIDE2.pos, target: WIDE2.target, fov: WIDE.fov },
  ];
};
const sfx = () => [];   // nothing in frame acts (rules 14/16/18: sound only on visible actions)
export const ST = { id: "line", origin: [0, 0, 0], get from() { return WIN().line.start - 8; }, get to() { return WIN().line.end + 8; },
  light: { target: [0, 2.6, 0.3], shadowBox: 6.5, keyI: 2.3 * 0.88, fillI: 0.5 * 0.88, rimI: 1.7, key: [-9, 14, 8] }, shots, Scene, sfx };
