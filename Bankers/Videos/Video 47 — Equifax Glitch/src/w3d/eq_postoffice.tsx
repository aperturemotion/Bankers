// @ts-nocheck
// ★ V47 station POSTOFFICE (builder R, 1366–1444) — "The deadline to file is December 28."
//   1366 cut: the post office at dusk in a 3/4 view from the sidewalk, the street clock at the right edge, snow falling: the POST OFFICE
//   sign over the window and the notice's navy band CLAIM DEADLINE readable from the first frame ("deadline", 1375). From 1372 one eased
//   move — in, down and round toward the window — that ends centred on DEC / 28 (settled by 1406, "December 28."), the clock sliding out
//   of the frame on the right; a slow push to the end (readable 1406–1452).
import React from "react";
import { ReqRedraw } from "./req_kit";
import { WIN, wAt } from "./windows";
import { RQ } from "./eq_street";
import { PostOfficeSet, POSTER_AT } from "./req_po";

const O = RQ.postoffice;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];

const shots = () => {
  const A = WIN().postoffice.start, E = WIN().postoffice.end, dec = wAt("December 28.", 1395);
  return [
    { a: A, b: A, cut: true, pos: w([-0.62, 2.42, 3.05]), target: w([0.02, 2.5, 0]), fov: 34 },
    { a: A + 1, b: A + 6, pos: w([-0.6, 2.4, 2.98]), target: w([0.02, 2.49, 0]), fov: 34 },
    { a: A + 4, b: dec + 2, pos: w([-0.26, 1.76, 2.95]), target: w([0.0, 1.71, 0]), fov: 34 },
    { a: dec + 2, b: E + 10, pos: w([-0.22, 1.74, 2.78]), target: w([0.0, 1.71, 0]), fov: 34 },
  ];
};

const Scene = ({ f }) => {
  const W = WIN().postoffice, on = f >= W.start - 8 && f <= W.end + 8;
  return (
    <group>
      <ReqRedraw />
      <PostOfficeSet f={f} />
      {on && <pointLight position={[0, 2.0, -0.9]} intensity={1.6} distance={4} decay={2} color="#FFD29A" />}
      {on && <pointLight position={[-0.98, 2.3, 0.35]} intensity={0.7} distance={3} decay={2} color="#FFCB8A" />}
      {on && <pointLight position={[0.98, 2.3, 0.35]} intensity={0.7} distance={3} decay={2} color="#FFCB8A" />}
    </group>
  );
};

export const ST = {
  id: "postoffice", origin: O,
  get from() { return WIN().postoffice.start - 8; }, get to() { return WIN().postoffice.end + 8; },
  light: { target: [0, 2.0, 1.0], shadowBox: 6, keyI: 1.3, fillI: 0.5, rimI: 0.9, key: [-6, 10, 9] },
  shots, Scene, sfx: () => [],
};
