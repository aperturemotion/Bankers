// @ts-nocheck
// ★ V46 builder C — THE LOADING BAY'S LAYOUT (mirrored 13:20 so V's door, hinged on the right, opens clear of the lines) (local coords, origin [2400,0,0]; y up, floor 0).
//   The vault wall's face is z = WALL.z (the vault behind it, −z); the round door's centre (0, DOOR.cy, WALL.z).
//   Two outbound roller conveyors A and B leave the vault through the door heading +z, curve right round one centre and run +x along the
//   bay into the fog to the US TREASURY front at x = TREAS.x. The return conveyor R comes back from the Treasury along z = R_Z and climbs
//   a cleated incline belt to the cash silo's hopper (silo at SILO.x, SILO.z).
//   A path is a dense polyline [x, y, z]; at(s) → { p, t } by arc length (linear between samples: deterministic, cheap).
export const WALL = { z: -6 };
export const DOOR = { cy: 3.6, r: 3.0, open: 2.88, wt: 1.6 };   // V's VaultDoor47: centre 3.6 m up, rim r 3.0, bore r 2.88, wall 1.6 m
export const TOP = 1.2;                                   // the rollers' top (bricks ride on it): clears the bore's bottom (0.72 m) in the wall
export const ARC = { cx: -6, cz: 1 };                     // the outbound curves' common centre (they turn LEFT: the door's leaf stands open on the right)
export const TREAS = { x: -38 };
export const R_Z = 11.2;
export const SILO = { x: 5.2, z: 11.2, r: 1.5, h: 9.0 };    // the silo's base centre, radius, top of its wall
export const INC = { x0: -9.5, x1: 3.95, y1: SILO.h + 1.8 };   // v2: the head drum 1.8 m over the roof so the drop into the hopper is a visible arc   // the return incline: from (x0, TOP) up to its head pulley over the hopper

export const mkPath = (pts) => {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  const len = L[L.length - 1];
  const at = (s) => {
    s = Math.max(0, Math.min(len, s));
    let lo = 0, hi = L.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] <= s) lo = m; else hi = m; }
    const a = pts[lo], b = pts[hi], seg = L[hi] - L[lo] || 1, u = (s - L[lo]) / seg;
    const t = [(b[0] - a[0]) / seg, (b[1] - a[1]) / seg, (b[2] - a[2]) / seg];
    return { p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], t };
  };
  return { pts, L, len, at };
};
const line = (a, b, step = 0.25) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step)); const o = []; for (let i = 0; i <= n; i++) { const u = i / n; o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]); } return o; };
const arc = (cx, cz, r, a0, a1, y, n = 96) => { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); o.push([cx + r * Math.cos(a), y, cz + r * Math.sin(a)]); } return o; };
const join = (...ps) => ps.reduce((acc, p) => (acc.length ? acc.concat(p.slice(1)) : p), []);
// outbound: starts inside the vault (in the enclosed feed hood), out through the door, the curve, along the bay to the Treasury
const outbound = (x) => { const r = x - ARC.cx; return mkPath(join(line([x, TOP, -13.5], [x, TOP, ARC.cz]), arc(ARC.cx, ARC.cz, r, 0, Math.PI / 2, TOP), line([ARC.cx, TOP, ARC.cz + r], [TREAS.x - 2.5, TOP, ARC.cz + r]))); };
// the arc runs from angle 0 (x = cx + r, z = cz; heading +z) to π/2 (x = cx, z = cz + r; heading −x)
export const LINE_A = outbound(0.72);    // the outer line
export const LINE_B = outbound(-0.72);
// return: from inside the Treasury's door along z = R_Z, then the incline to the head pulley
export const LINE_R = mkPath(join(line([TREAS.x - 2.5, TOP, R_Z], [INC.x0, TOP, R_Z]), line([INC.x0, TOP, R_Z], [INC.x1, INC.y1, R_Z], 0.1)));
export const INC_START_S = INC.x0 - (TREAS.x - 2.5);   // the arc length where the incline begins
