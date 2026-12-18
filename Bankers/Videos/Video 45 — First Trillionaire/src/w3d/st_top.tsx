// @ts-nocheck
// ★ V45 station TOP (builder C): "Four days later, at its highest, Forbes had him at about $1.45 trillion." (423–573) — THE CHART RECORDER
//   in the records room of THE EXCHANGE (c45_room / c45_recorder / c45_stamp). ONE ROOM, ONE CAMERA for top + slide: THIS station draws the
//   whole room through BOTH windows (from top.start − 8 to slide.end + 8); st_slide has an empty Scene and only adds its shots and sounds.
//   · cut in (settled) on the whole brass recorder on its marble console; the paper is already feeding, the pen at $1.1 TRILLION (JUN 12).
//   · "Four days later, at its highest," — the strip feeds JUN 12 → JUN 16 and the pen really draws the line up to $1.45 TRILLION, pushing
//     the drag pointer up the rods ahead of it; the camera pushes in with it.
//   · "$1.45 trillion." (520) — the pointer's spring flag is thrown open: PEAK $1.45 TRILLION / FORBES, JUNE 16 (it winds back on its
//     latch, swings round in 10 frames, meets its stop on the word and chatters still).
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Room } from "./c45_room";
import { Recorder } from "./c45_recorder";
import { StampPress } from "./c45_stamp";
import { KeyShadowTune } from "./c45_kit";
import { O, LIGHT, shotsTop } from "./c45_cam";
import { T } from "./c45_time";

const Scene = ({ f }) => (
  <group>
    <Room f={f} />
    <Recorder f={f} />
    <StampPress f={f} />
    <KeyShadowTune />
  </group>
);
const sfx = () => {
  const t = T();
  return [
    { ...cueAt("ov_paper_unfold", t.four - 1, t.highest + 6 - (t.four - 1), 0.22), fade: 8 },   // the strip feeding JUN 12 → JUN 16
    { ...cueAt("ov_chalk", t.four + 1, t.highest + 2 - t.four, 0.16), fade: 8 },                 // the pen drawing up to the peak
    cueAt("flick", t.flag1 - 1, 14, 0.42),                                                        // the PEAK flag meets its stop
  ];
};
export const ST = {
  id: "top", origin: O, from: WIN().top.start - 8, to: WIN().slide.end + 8,
  light: LIGHT,
  // alone until slide mounts: its own light; while both are mounted it carries the whole of it (slide's gain is 0, the lights identical)
  lightGain: (f) => (f < WIN().slide.start - 8 ? 1 : 2),
  shots: shotsTop, Scene, sfx,
};
