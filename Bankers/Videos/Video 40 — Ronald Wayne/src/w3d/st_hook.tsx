// @ts-nocheck
// ★ V40 station HOOK (0 → atari's cut, origin [0,0,0]; builder A) — "THE 50-YEAR COUNTER" (Timur's pick, 2026-11-30):
//   "In 1976, he owned 10% of Apple. 10% of Apple is worth over $500 billion. He walked away with $800."
//   A dark museum hall in the Bankers blues. FOREGROUND: the founding contract lying in a museum vitrine (a_vitrine.tsx). ABOVE/BEHIND it: a
//   big mechanical counter (a_counter.tsx) — YEAR and 10% OF APPLE. BEHIND, down the aisle into the fog: Apple's products in order on lit
//   podiums (a_gallery.tsx), each spot coming on as the year drum passes its year.
//   · frame 0 is already moving: close over the contract (dated the 1st day of April, 1976) under the glass; the counter's value drums are
//     already spinning (smeared), its year shows 1976 ("In 1976," f5) and starts to roll at f22;
//   · "10%" (58)               → Wayne's row on page 1 (RONALD G. WAYNE … 10%) lights in the Bankers blue;
//   · "$500 billion." (172)    → the value drums land on $521,000,000,000 (right to left, the last at 172), the year on 2026, a heavy clack;
//   · "He walked away" (229)   → every value drum rolls DOWN and lands on $800 (leading zeros go dark), the year flips back to 1976 (~257);
//   · EXIT (→ B's atari): one push into the contract's paper under the glass (the paper fills the frame at 291, camera ≈ 0.27 m over page 1,
//     ~72° down, upright).
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease, clamp01 } from "./kit";
import { HOOK_SHIFT } from "./shift";
import { Counter, CounterStand, CTR } from "./a_counter";
import { Vitrine, page1Pt, HOOD_TOP } from "./a_vitrine";
import { Gallery, Hall, PRODUCTS } from "./a_gallery";
import { OWN_ROWS_UV } from "./p_props";

export const CTR_AT = [0, 2.17, -1.3];            // the counter's centre (local)
const T = () => ({ ten: wAt("10%"), b500: wAt("$500 billion."), he: wAt("He", 230), walked: wAt("walked"), d800: wAt("$800.") });
// ── the year: 1976 → 2026 (eased, f22 → the land), and back to 1976 on the drop ──────────────────────────────────────────────────
export const DROP = () => T().he - 6;             // the drop starts as "He walked away" begins (so $800 stands ~1 s before the push)
export const yearAt = (f) => { const t = T(); return 1976 + 50 * ease(f, 22, t.b500) - 50 * ease(f, DROP(), DROP() + 18); };
// ── the value drums: spinning from before frame 0 at their own speed, each decelerating into its figure over the last L frames ──────
const TGT = [5, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], LOW = [0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0];
const L = 26;
const landOf = (i) => T().b500 - i;               // the leftmost lands last, exactly on "$500 billion."
const V = (i) => 0.72 + 0.4 * ((i * 7) % 12) / 11;  // digits per frame while spinning
const R_DROP = (i) => (((TGT[i] - LOW[i]) % 10) + 10) % 10 + 10;
export const valAt = (i, f) => {
  const land = landOf(i), v = V(i), F = TGT[i] + 40;
  let a;
  if (f >= land) a = F; else if (f >= land - L) a = F - (v / (2 * L)) * (land - f) ** 2; else a = F - (v * L) / 2 - v * (land - L - f);
  const s = DROP() + (11 - i) * 0.5;
  return a - R_DROP(i) * ease(f, s, s + 16);
};
export const dimAt = (i, f) => (i < 9 ? ease(f, DROP() + 12, DROP() + 24) : 0);
// the frame the year drum passes year Y (for the gallery's lights)
const yearFrame = (Y) => { for (let f = 0; f < 400; f++) if (yearAt(f) >= Y - 0.02) return f; return 999; };
let YF = null;
export const litProduct = (i, f) => { YF ??= PRODUCTS.map((P) => (P.year === 1976 ? 6 : yearFrame(P.year))); return ease(f, YF[i], YF[i] + 14); };
export const rowGlowAt = (f) => { const t = T(); return ease(f, t.ten - 2, t.ten + 12) * (1 - 0.3 * ease(f, t.ten + 60, t.ten + 110)); };

const Scene = ({ f }) => {
  const val = Array.from({ length: 12 }, (_, i) => valAt(i, f)), vs = Array.from({ length: 12 }, (_, i) => valAt(i, f + 1) - valAt(i, f));
  const dim = Array.from({ length: 12 }, (_, i) => dimAt(i, f)), cd = ease(f, DROP() + 12, DROP() + 24);
  return (
    <group>
      <Hall />
      <Gallery lit={(i) => litProduct(i, f)} />
      <CounterStand position={[CTR_AT[0], 0, CTR_AT[2]]} top={CTR_AT[1] - CTR.h / 2 - 0.02} />
      <Counter position={CTR_AT} year={yearAt(f)} yearSpeed={yearAt(f + 1) - yearAt(f)} val={val} valSpeed={vs} dim={dim} commaDim={[cd, cd, cd]} />
      <Vitrine rowGlow={rowGlowAt(f)} />
    </group>
  );
};

// a camera pose `d` m from p, `elev`° above the ground plane, from the direction `yaw` (0 = from +z)
export const poseAt = (p, d, elev, yaw = 0) => { const e = (elev * Math.PI) / 180; return [p[0] + Math.sin(yaw) * Math.cos(e) * d, p[1] + Math.sin(e) * d, p[2] + Math.cos(yaw) * Math.cos(e) * d]; };
// makeCam adds a slow idle drift (±6 cm) to every pose: undrift(p, f) subtracts the drift the camera has at REAL frame f (exact close-ups)
export const undrift = (p, f) => [p[0] - 0.06 * Math.sin(f / 97), p[1] - 0.04 * Math.sin(f / 131 + 1), p[2] - 0.05 * Math.sin(f / 113 + 2)];
const YEAR_C = [CTR_AT[0], CTR_AT[1] + CTR.yearY, CTR_AT[2] + CTR.plateZ];
const shots = () => {
  const t = T(), end = WIN().hook.end;
  const top = page1Pt(0.5, 0.42), row = page1Pt(0.52, 0.6), paper = page1Pt(0.52, 0.66);
  return [
    // "In 1976, he owned 10% of Apple." — frame 0 already gliding, close over the contract under the glass (AGREEMENT … the 1st day of
    // April, 1976 … the three names); it eases back a little so the ownership rows are in frame when Wayne's row lights on "10%"
    { a: -40, b: -40, pos: poseAt(top, 0.72, 56, 0.1), target: top, fov: 32 },
    { a: -40, b: 100, pos: poseAt(row, 0.98, 58, 0.12), target: row, fov: 32 },
    // "10% of Apple is worth over $500 billion." — ONE pull-back that tilts up off the vitrine to the whole composition: the counter over the
    // vitrine (the year rolling to 2026, the value landing on the word), the products lit down the aisle behind
    { a: 92, b: 178, pos: [0.12, 1.5, 4.8], target: [0, 1.3, -0.5], fov: 38 },
    // a slow sideways drift (no zoom) while the figure stands and through the drop to $800
    { a: 172, b: 266, pos: [-0.14, 1.48, 4.78], target: [0.02, 1.3, -0.5], fov: 38 },
    // "… with $800." — the push into the contract's paper under the glass (exact at the cut; above the hood's glass)
    { a: 258, b: end, pos: undrift(poseAt(paper, 0.3, 72, 0), end + HOOK_SHIFT), target: paper, fov: 34 },
  ];
};
const sfx = () => {
  const t = T(), D = DROP();
  return [
    // the drums spinning (a mechanical ratchet), fading as they land on "$500 billion."
    { ...cueAt("chain", 0, 90, 0.16), fade: 10 },
    { ...cueAt("chain", 80, 92, 0.16), fade: 26 },
    // the land: one heavy clack
    cueAt("thud", t.b500, 24, 0.32), cueAt("ee_click_click_01", t.b500, 10, 0.3),
    // the drop: a quick descending rattle, then the clack as $800 lands
    { ...cueAt("chainshort", D, 20, 0.24), fade: 6 },
    cueAt("thud", D + 21, 24, 0.36), cueAt("ee_click_click_01", D + 21, 10, 0.32),
  ];
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [0, 1.4, -1.5], shadowBox: 6, keyI: 2.0, fillI: 0.45, rimI: 1.8, key: [-7, 12, 9] }, shots, Scene, sfx };
