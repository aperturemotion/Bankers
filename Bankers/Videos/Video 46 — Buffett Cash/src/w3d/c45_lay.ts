// @ts-nocheck
// ★ V45 builder C — where things stand in the records room (station-local metres) and the two tilted frames (the recorder's HEAD: x right,
//   y up the paper, z out of the paper; the stamp press's BED: the same for the card). One source for the scene and the camera.
export const CT = 0.8;                                   // the console's marble top
export const REC = { XC: 0, ZC: -0.08, HY: CT + 0.34, TILT: (10 * Math.PI) / 180, XP: 0.15, ROD: [0.185, 0.225], RODZ: 0.05, FLAGZ: 0.086, POST: 0.165 };
export const PRESS = { X: 0.92, Z: 0.02, Y0: CT + 0.1, LEAN: (20 * Math.PI) / 180, RY: -0.1, PIVY: 0.375, PIVZ: 0.034, L: 0.15 };
export const ARCH = { X: 0, WZ: -1.45, HALF: 0.7, SPRING: 2.4 };
// head → station-local
export const headW = ([x, y, z]) => { const c = Math.cos(REC.TILT), s = Math.sin(REC.TILT); return [REC.XC + x, REC.HY + y * c + z * s, REC.ZC - y * s + z * c]; };
export const headN = (d) => [0, d * Math.sin(REC.TILT), d * Math.cos(REC.TILT)];           // d metres out along the paper's normal
// bed → station-local (the press is turned RY about y, the bed leans back LEAN)
export const bedW = ([x, y, z]) => {
  const c = Math.cos(PRESS.LEAN), s = Math.sin(PRESS.LEAN); const ly = 0.035 + y * c + z * s, lz = -y * s + z * c;
  const cy = Math.cos(PRESS.RY), sy = Math.sin(PRESS.RY);
  return [PRESS.X + x * cy + lz * sy, PRESS.Y0 + ly, PRESS.Z - x * sy + lz * cy];
};
