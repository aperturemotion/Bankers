// @ts-nocheck
// ★ V45 STORY REBUILD (2026-12-19 afternoon) builder T — THE ONE NASDAQ SET shared by the five tower stations (hook, dayT, open, now,
//   lineT; all at origin [0,0,0]). Which season and which LED layout the set shows is a pure function of the frame:
//     hook  ·  JUNE night (wet asphalt) until "Six" (118), then DECEMBER (snow) — the same framing, a hard cut inside the station
//     dayT  ·  JUNE night, from its cut's first picture (dayT.start + 1)
//     open  ·  DAWN (the June set dry of snow, street still wet from the night, blue first light, fewer lit windows, street lights on)
//     now   ·  DECEMBER, snow
//     lineT ·  DECEMBER, snow (opens on now's copy, a bigger snow volume for the pull-back)
//   Only ONE station draws the set at a time: hook and dayT are both mounted on 249–265, so dayT draws it only once hook is unmounted
//   (f > hook.end + 8); hook draws dayT's picture for 258–265. The other windows never overlap.
import React from "react";
import { WIN } from "./windows";
import { TowerSet } from "./t46_tower";
import { TT, content, hookRows, dayTRows, openRows, nowRows } from "./t46_prog";

const SNOW_HOOK = { c: [15, 22, 15], s: [32, 44, 32] };
const SNOW_NOW = { c: [17, 22, 17], s: [36, 44, 36] };
const SNOW_LINE = { c: [26, 18, 26], s: [56, 40, 56] };

export const layoutAt = (f) => {
  const W = WIN(), t = TT();
  if (f <= W.dayT.start) return f >= t.six ? { k: "hookD", season: "dec", rows: hookRows, snowBox: SNOW_HOOK } : { k: "hookJ", season: "jun", rows: hookRows };
  if (f < W.open.start - 8) return { k: "dayT", season: "jun", rows: dayTRows, fog: 0.0075, armless: [0, 1, 2, 3], reach: 0.93 };
  if (f < W.now.start - 8) return { k: "open", season: "jun", dawn: true, rows: openRows, fog: 0.0085 };
  if (f < W.lineT.start - 8) return { k: "now", season: "dec", rows: () => nowRows(false), snowBox: SNOW_NOW };
  return { k: "lineT", season: "dec", rows: () => nowRows(true), snowBox: SNOW_LINE, snowN: 26000 };
};

export const TScene = ({ f }) => {
  const L = layoutAt(f);
  return <TowerSet key={L.k} f={f} season={L.season} dawn={L.dawn} rows={L.rows()} content={content} snowBox={L.snowBox} snowN={L.snowN}
    fog={L.fog} armless={L.armless} reach={L.reach} />;
};
// does station `id` draw the shared set at frame f?
export const drawsSet = (id, f) => (id === "dayT" ? f > WIN().hook.end + 8 : true);
