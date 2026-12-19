// @ts-nocheck
// ★ V46 story rebuild (builder V) — FAIR (1958–2125): "He's still the richest person alive, worth more than Jeff Bezos, Mark Zuckerberg
//   and Larry Page put together."   (Bloomberg, December 17, 2026)
//   · cut in low on HIS column of banded $100 bricks on its pallet in the vault, dim; his two track spots warm up on "richest" (1975) and
//     light the pallet tag ELON MUSK / NET WORTH / $946 BILLION / BLOOMBERG, DECEMBER 17, 2026;
//   · from "alive," the camera rises along the column ("worth more than");
//   · HARD CUTS, one per name, to the real HQ sign at night (v46_hq), each a slow push on the sign alone (no figures):
//     "Jeff" (2032) the amazon sign before the Spheres in Seattle · "Mark" (2062) the Meta infinity sign at 1 Hacker Way ·
//     "Larry" (2086) the Google sign at the Googleplex;
//   · on "put" (2102) a hard cut back to the vault: his column beside ONE column of three sections (BEZOS $368 BILLION / ZUCKERBERG
//     $248 BILLION / PAGE $241 BILLION, pallet tags), visibly shorter; settled, both whole, for the cut at 2125.
import React from "react";
import { WIN } from "./windows";
import { ease } from "./kit";
import { O_VAULT, Wv, LIGHT, VaultScene, T, HIS, THEIRS, FRONT_Z, HIS_TOP } from "./v46_plan";
import { AmazonSet, MetaSet, GoogleSet } from "./v46_hq";
import { setCashEnv } from "./v46_cash";

export const HQ = { amz: [-40, 0, 30], meta: [40, 0, 30], goo: [0, 0, 48] };
const Wh = (k, p) => Wv([p[0] + HQ[k][0], p[1] + HQ[k][1], p[2] + HQ[k][2]]);
// the cut frames (a cut shot at `a` is first drawn at a + 1 = the word)
export const CUTS = () => { const t = T(); return { amz: t.jeff - 1, meta: t.mark - 1, goo: t.larry - 1, back: t.put - 1 }; };
const place = (f) => { const c = CUTS(); return f <= c.amz || f > c.back ? "vault" : f <= c.meta ? "amz" : f <= c.goo ? "meta" : "goo"; };
const Scene = ({ f }) => {
  const p = place(f);
  setCashEnv(lightGain(f));   // the dim vault before his lamps come on (the env light scales with the house light)
  return (
    <group>
      {p === "vault" && <VaultScene f={f} pile={false} />}
      {p === "amz" && <group position={HQ.amz}><AmazonSet /></group>}
      {p === "meta" && <group position={HQ.meta}><MetaSet /></group>}
      {p === "goo" && <group position={HQ.goo}><GoogleSet /></group>}
    </group>
  );
};
const w0 = WIN().fair;
const shots = () => {
  const t = T(), c = CUTS(), hx = HIS.x, tx = THEIRS.x, fz = FRONT_Z, mid = (hx + tx) / 2;
  return [
    // the cut in: low on his column from its left front, the tag centred well above the caption
    { a: t.s0, b: t.s0, cut: true, pos: Wv([hx - 1.1, 0.4, fz + 3.15]), target: Wv([hx - 0.04, 1.03, fz]), fov: 32 },
    { a: t.s0 + 1, b: t.alive, pos: Wv([hx - 1.05, 0.44, fz + 3.08]), target: Wv([hx - 0.04, 1.05, fz]), fov: 32 },
    // "worth more than": the rise along the column, settled before the cut
    { a: t.alive - 10, b: c.amz - 3, pos: Wv([hx - 1.0, 2.0, fz + 3.0]), target: Wv([hx - 0.03, 2.62, fz]), fov: 32 },
    // Jeff → the amazon sign before the Spheres
    { a: c.amz, b: c.amz, cut: true, pos: Wh("amz", [2.4, 1.1, 9.6]), target: Wh("amz", [0.15, 1.38, 0]), fov: 38 },
    { a: c.amz + 1, b: c.meta + 4, pos: Wh("amz", [2.25, 1.1, 9.0]), target: Wh("amz", [0.15, 1.39, 0]), fov: 38 },
    // Mark → the Meta sign
    { a: c.meta, b: c.meta, cut: true, pos: Wh("meta", [-2.6, 1.3, 11.6]), target: Wh("meta", [-0.1, 1.72, 0]), fov: 38 },
    { a: c.meta + 1, b: c.goo + 4, pos: Wh("meta", [-2.45, 1.3, 11.0]), target: Wh("meta", [-0.1, 1.73, 0]), fov: 38 },
    // Larry → the Google sign
    { a: c.goo, b: c.goo, cut: true, pos: Wh("goo", [2.2, 1.05, 10.6]), target: Wh("goo", [0.12, 1.3, 0]), fov: 38 },
    { a: c.goo + 1, b: c.back + 4, pos: Wh("goo", [2.08, 1.05, 10.05]), target: Wh("goo", [0.12, 1.31, 0]), fov: 38 },
    // "put together.": back in the vault, both columns whole
    { a: c.back, b: c.back, cut: true, pos: Wv([mid + 0.3, 1.62, fz + 9.1]), target: Wv([mid, 1.5, fz - 0.25]), fov: 34 },
    { a: c.back + 1, b: t.end + 12, pos: Wv([mid + 0.26, 1.63, fz + 8.8]), target: Wv([mid, 1.5, fz - 0.25]), fov: 34 },
  ];
};
// the vault's house light comes up WITH his two spots on "richest" (the lamps warming up over 8 f); the HQ signs and the comparison at full
function lightGain(f) { const t = T(); return place(f) === "vault" && f < t.jeff ? 0.15 + 0.85 * ease(f, t.richest - 7, t.richest + 1) : 1; }
export const ST = { id: "fair", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT, lightGain, shots, Scene, sfx: () => [] };
