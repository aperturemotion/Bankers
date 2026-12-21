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
import { PostOfficeSet, POSTER_AT, POSTER_LINES } from "./req_po";

const O = RQ.postoffice;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];

const shots = () => {
  const A = WIN().postoffice.start, E = WIN().postoffice.end, dl = wAt("deadline", 1372), dec = wAt("December 28.", 1395);
  const yb = POSTER_AT.top - POSTER_LINES.band, yd = POSTER_AT.top - POSTER_LINES.date;   // the band, the date baseline
  const ym = (yb + yd) / 2;
  return [
    { a: A, b: A, cut: true, pos: w([-1.5, 2.65, 6.2]), target: w([0.05, 2.72, 0]), fov: 34 },
    { a: A + 1, b: dl + 8, pos: w([-0.75, 2.45, 3.2]), target: w([0.02, 2.4, 0]), fov: 34 },
    // ★ F2: framed so the whole notice's width (its text block) fits the 9:16 frame and LEGAL NOTICE → CLAIM DEADLINE / DEC 28 / 2026
    //   → HOW TO GET A PAYMENT all sit above the caption band (only the website / administrator fine print runs under it)
    { a: dl + 4, b: dec, pos: w([-0.15, POSTER_AT.top - 0.5 + 0.05, POSTER_AT.z + 1.88]), target: w([0.0, POSTER_AT.top - 0.5, POSTER_AT.z]), fov: 32 },
    { a: dec, b: E + 10, pos: w([-0.12, POSTER_AT.top - 0.478 + 0.045, POSTER_AT.z + 1.8]), target: w([0.0, POSTER_AT.top - 0.478, POSTER_AT.z]), fov: 32 },
  ];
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
