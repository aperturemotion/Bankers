// @ts-nocheck
// ★ V47 rev 2 station POSTOFFICE (builder R2, 1366–1444) — "The deadline to file is December 28."
//   1366 cut: the small-town post office at dusk from the snowy sidewalk, a 3/4 view: the carved stone frieze POST OFFICE, the gooseneck
//   lamps, the big window with the lit lobby (P.O. boxes, the RETAIL counter) and, taped inside the glass, the printed LEGAL NOTICE with
//   its CLAIM DEADLINE band; snow falling. One eased glide in and down to the notice: CLAIM DEADLINE readable by "deadline" (1375), the
//   frame settles on CLAIM DEADLINE / DEC 28 / 2026 by "December 28." (1406); a slow push to the end (readable 1406–1452).
import React from "react";
import { ReqRedraw } from "./req_kit";
import { WIN, wAt } from "./windows";
import { RQ } from "./eq_street";
import { glide } from "./cameq_glide";
import { PostOfficeSet, POSTER_AT, POSTER_LINES } from "./req_po";

const O = RQ.postoffice;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];

// ★ rev 3 (CAM, Timur: "one smooth movement … not too fast"): ONE glide (cameq_glide) from the 3/4 sidewalk view in and down to the notice,
//   landing on CLAIM DEADLINE / DEC 28 / 2026 on "December 28." and pushing on slowly to the end; the old three eased legs stopped and
//   started (76 px/f, then a dip to 10 px/f on "deadline").
const shots = () => {
  const A = WIN().postoffice.start, E = WIN().postoffice.end, dec = wAt("December 28.", 1395);
  const T0 = POSTER_AT.top - 0.5;
  return glide([
    { pos: w([-0.8, 2.52, 4.1]), target: w([0.03, 2.42, 0]), fov: 34 },
    { pos: w([-0.4, 2.3, 2.85]), target: w([0.01, 2.24, POSTER_AT.z]), fov: 33 },
    { pos: w([-0.15, T0 + 0.05, POSTER_AT.z + 1.88]), target: w([0.0, T0 + 0.01, POSTER_AT.z]), fov: 32 },
    { pos: w([-0.12, T0 + 0.035, POSTER_AT.z + 1.8]), target: w([0.0, T0 - 0.003, POSTER_AT.z]), fov: 32 },
  ], { a: A, e: E, settle: { k: 2, f: dec + 10 }, v0: 4, ramp: [0.3, 0.45] });
};

const Scene = ({ f }) => {
  const W = WIN().postoffice, on = f >= W.start - 8 && f <= W.end + 8;
  return (
    <group>
      <ReqRedraw />
      <PostOfficeSet f={f} />
      {on && <pointLight position={[0.2, 2.6, -1.2]} intensity={1.8} distance={4} decay={2} color="#FFD9A6" />}
      {on && <pointLight position={[-1.05, 3.05, 0.44]} intensity={0.9} distance={3.5} decay={2} color="#FFCB8A" />}
      {on && <pointLight position={[1.05, 3.05, 0.44]} intensity={0.9} distance={3.5} decay={2} color="#FFCB8A" />}
    </group>
  );
};

export const ST = {
  id: "postoffice", origin: O,
  get from() { return WIN().postoffice.start - 8; }, get to() { return WIN().postoffice.end + 8; },
  light: { target: [0, 2.0, 1.0], shadowBox: 6, keyI: 1.1, fillI: 0.45, rimI: 0.9, key: [-6, 10, 9] },
  shots, Scene, sfx: () => [],
};
