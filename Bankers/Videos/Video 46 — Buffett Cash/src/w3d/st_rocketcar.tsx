// @ts-nocheck
// ★ V45 v5 (REBUILD48 L) station ROCKETCAR (1254–1320, builder L, origin [2400,0,0]) — "a rocket company, and a car company."
//   ONE scene, no cut inside it. It opens ON the real Starship's nose cone (matched to builder V's push into a model rocket's nose: the
//   same screen place and size, MATCH_rocket.md), the SPACEX wordmark running down the steel under it; on "rocket company," (1265) the
//   camera pulls back and down the whole stack — the hot-staging ring, the grid fins, the booster, the launch tower with its chopsticks
//   and floodlight masts, the launch mount on its pad — and keeps going back across the grass flats until, on "and a car company." (1302),
//   a WHITE Tesla Model 3 (l46_tesla, v6) parked on the pad road fills the foreground, its T badge on the nose toward the camera; a gentle push on it
//   to the window's end.
import { WIN, wAt } from "./windows";
import { Starbase, L, CF, FWD, RIGHT, CAR_AT, AZ, CAR_YAW } from "./l46_base";

const W0 = () => WIN().rocketcar;
const DEBUG = false;
const Scene = ({ f }) => <Starbase f={f} />;
// the opening framing on the nose (MATCH_rocket.md): the camera on the wordmark's side, 30 m out, level with the ogive's lower half
export const NOSE_CAM = { dist: 30, y: 128.5, ty: 131.5, fov: 38 };
const shots = () => {
  const w = W0(), rk = wAt("rocket", w.start), car = wAt("car", w.start);
  const P0 = L(Math.sin(AZ) * NOSE_CAM.dist, NOSE_CAM.y, Math.cos(AZ) * NOSE_CAM.dist), T0 = L(0, NOSE_CAM.ty, 0);
  const P1 = L(Math.sin(AZ) * (NOSE_CAM.dist - 2.2), NOSE_CAM.y + 0.4, Math.cos(AZ) * (NOSE_CAM.dist - 2.2));
  // the end: low behind the car, the stack and tower above it
  const PE = L(CF[0], CF[1], CF[2]), TE = L(CF[0] + FWD[0] * 60 + RIGHT[0] * 1.5, 7.4, CF[2] + FWD[1] * 60 + RIGHT[1] * 1.5);
  const PF = L(CF[0] + FWD[0] * 1.0 + RIGHT[0] * 0.25, CF[1] - 0.03, CF[2] + FWD[1] * 1.0 + RIGHT[1] * 0.25);
  if (DEBUG) {
    const C = (dx, dy, dz, tx, ty, tz) => L(CAR_AT[0] + dx, dy, CAR_AT[2] + dz);
    const T = L(CAR_AT[0], 0.6, CAR_AT[2]);
    const v = (ang, d, h) => L(CAR_AT[0] + Math.sin(ang) * d, h, CAR_AT[2] + Math.cos(ang) * d);
    return [
      { a: w.start, b: w.start, cut: true, pos: v(CAR_YAW + Math.PI / 2, 6, 0.8), target: T, fov: 40 },
      { a: 1300, b: 1300, cut: true, pos: v(CAR_YAW + 1.0, 5.5, 1.6), target: T, fov: 40 },
      { a: 1306, b: 1306, cut: true, pos: v(CAR_YAW + Math.PI / 2 + 0.55, 6.5, 1.1), target: T, fov: 40 },
      { a: 1312, b: 1312, cut: true, pos: v(CAR_YAW - 0.02, 7.5, 1.0), target: T, fov: 40 },
      { a: 1318, b: 1318, cut: true, pos: v(CAR_YAW + Math.PI / 2 + 0.25, 3.2, 1.5), target: [T[0] + Math.cos(CAR_YAW) * 1.9, 0.6, T[2] - Math.sin(CAR_YAW) * 1.9], fov: 40 },
    ];
  }
  return [
    { a: w.start, b: w.start, cut: true, pos: P0, target: T0, fov: NOSE_CAM.fov },
    { a: w.start, b: rk - 2, pos: P1, target: T0, fov: NOSE_CAM.fov },
    { a: rk - 2, b: car, pos: PE, target: TE, fov: 56 },
    { a: car, b: w.end + 14, pos: PF, target: TE, fov: 55 },
  ];
};
const sfx = () => [];
export const ST = { id: "rocketcar", origin: [2400, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [CAR_AT[0], 1, CAR_AT[2]], shadowBox: 8, keyI: 0.7, fillI: 0.6, rimI: 0.9, key: [-30, 40, 35] }, shots, Scene, sfx };
