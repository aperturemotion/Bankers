// @ts-nocheck
// ★ V45 builder C — the one camera through the records room (stations top + slide): every pose is an aim on the recorder's head or the
//   press's bed, a viewing direction and the WIDTH of the frame at the aim (fov 32: the frame is 0.3226 × the distance wide).
import { headW, headN, bedW, REC } from "./c45_lay";
import { T } from "./c45_time";
import { Y } from "./c45_time";

export const O = [800, 0, 0];
export const FOV = 32;
const K = 2 * Math.tan(((FOV / 2) * Math.PI) / 180) * (1080 / 1920);          // frame width per metre of distance
const W3 = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const norm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
// a pose looking at `aim` (station-local) from direction `dir`, the frame `width` metres wide at the aim
const pose = (aim, dir, width) => { const n = norm(dir), d = width / K; return { pos: W3([aim[0] + n[0] * d, aim[1] + n[1] * d, aim[2] + n[2] * d]), target: W3(aim), fov: FOV }; };
const hn = (dx = 0, dy = 0) => { const n = headN(1); return [n[0] + dx, n[1] + dy, n[2]]; };
const bn = (dx = 0, dy = 0) => { const a = bedW([0, 0, 0]), b = bedW([0, 0, 1]); return [b[0] - a[0] + dx, b[1] - a[1] + dy, b[2] - a[2]]; };

export const LIGHT = { target: [0.3, 1.3, 0], key: [-2.0, 2.2, 4.5], keyColor: "#DCE8FA", shadowBox: 1.05, keyI: 2.55, fillI: 0.3, rimI: 1.3, rim: [3.5, 2.5, -4] };

export const shotsTop = () => {
  const t = T(), s = t.s0;
  return [
    // the cut in (settled): the whole recorder on its console under the arch, the stacks' lamps running away behind it
    { a: s, b: s, cut: true, ...pose([0.03, 1.3, -0.05], [0.07, 0.05, 1], 1.6) },
    // "Four days later, at its highest," — one push in on the head while the pen climbs and pushes the pointer up
    { a: s + 2, b: t.highest + 6, ...pose(headW([0.07, 0.47, 0]), hn(0.07, -0.03), 0.8) },
    // "Forbes had him at about" — on to the pointer at the peak: the folded flag's place in the upper half
    { a: t.highest - 2, b: t.peak - 8, ...pose(headW([0.035, 0.585, 0.03]), hn(0.03, 0), 0.53) },
    // "$1.45 trillion." — the flag is open; a slow drift in
    { a: t.peak - 15, b: t.s1 + 5, ...pose(headW([0.035, 0.59, 0.03]), hn(0.0, 0.01), 0.49) },
  ];
};
export const shotsSlide = () => {
  const t = T(), card = bedW([0, 0.19, 0]);
  return [
    // "Then SpaceX shares fell." — down with the pen as the line falls back under $1 TRILLION (the flag stays in the top of the frame)
    { a: t.s1 - 1, b: t.fell - 11, ...pose(headW([0.12, 0.36, 0]), hn(0.02, -0.02), 0.6) },
    // "He called himself a" — across to the stamp press and its card
    { a: t.fell + 7, b: t.fell + 27, ...pose(card, bn(0, 0), 0.455) },
    // "former trillionaire." — a slow push on the stamped card
    { a: t.former - 27, b: t.by + 8, ...pose(bedW([0, 0.185, 0]), bn(0.0, 0.0), 0.43) },
    // "By July 27, he was below" — back to the pen as it creeps down to the $700 BILLION line; the limit flag waits under the strip
    { a: t.by + 4, b: t.below - 14, ...pose(headW([0.045, -0.09, 0.03]), hn(0, 0.02), 0.5) },
    // "$700 billion." — hold, the faintest drift
    { a: t.below - 20, b: t.b700 + 19, ...pose(headW([0.04, -0.085, 0.03]), hn(0, 0.02), 0.485) },
    // the exit: push into the chart paper until the cream paper fills the frame (paper → paper at the cut)
    { a: t.b700 + 17, b: t.end + 10, ...pose(headW([-0.12, 0.35, 0]), hn(0, 0), 0.245) },
  ];
};
