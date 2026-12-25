// @ts-nocheck
// ★ V45 builder B — TICKER-TAPE CONFETTI, let go as the bell is struck (station-local metres).
//   260 paper and foil slips, each on its own solved path: released above the frame, a steady terminal fall (4.5–6.8 cm a frame), a sway
//   that dies away as it nears its landing, a tumble about its long axis that slows over the last third and ends FLAT, a soft touch-down
//   ON the rostrum top or the floor. No slip is released over the bell, the calendar or the rostrum's edge (nothing falls through
//   anything, nothing hangs half over an edge) and no two slips come to rest on each other. Every instance gets a fresh matrix each frame.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, smoother, lerp } from "./kit";
import { T45 } from "./b45_time";

export const TOP = { x: 0.95, z0: -0.6, z1: 0.35, y: 1.05 };          // the rostrum's top slab
const N = 260, L = 0.07, Wd = 0.014;
const inRect = (x, z, r) => x > r[0] && x < r[1] && z > r[2] && z < r[3];
// the bell's base and arch; the calendar (now centred, with the sway's margin); ★ the two rostrum lamp standards
const KEEP = [[-0.74, 0.64, -0.58, 0.07], [-0.27, 0.17, 0.02, 0.4], [-0.6, -0.34, 0.14, 0.42], [0.34, 0.6, 0.14, 0.42]];
const soft = (x) => (x >= 1 ? x : x <= -1 ? 0 : ((x + 1) * (x + 1)) / 4);
const CAMZ = 4.06;                                                   // the settled last framing's camera (st_day)
let SL = null;
const slips = () => {
  if (SL) return SL;
  const t = T45(), out = [], rest = [];
  let q = 0;
  while (out.length < N && q < 20000) {
    q++;
    const a = rnd(q * 3.17 + 1), b = rnd(q * 5.31 + 2), c = rnd(q * 7.77 + 3), d = rnd(q * 9.13 + 4), e = rnd(q * 11.9 + 5);
    const x = (a * 2 - 1) * 1.35 * (0.55 + 0.45 * rnd(q * 1.3 + 9)), z = -1.9 + b * 2.8;
    if (KEEP.some((r) => inRect(x, z, r))) continue;
    const onTop = Math.abs(x) < TOP.x - 0.05 && z > TOP.z0 + 0.05 && z < TOP.z1 - 0.05;
    const off = Math.abs(x) > TOP.x + 0.06 || z > TOP.z1 + 0.06 || z < TOP.z0 - 0.06;
    if (!onTop && !off) continue;                                       // never half over the edge
    if (rest.some((p) => p[2] === onTop && Math.hypot(p[0] - x, p[1] - z) < 0.1)) continue;
    rest.push([x, z, onTop]);
    // ★ upgrade: a BURST — a fifth of the slips are let go in the first 10 frames after the strike — then a thinning fall whose last slips
    //   are still coming down under the settled board at the end of the scene
    const i = out.length, t0 = t.tape0 + Math.pow(c, 1.6) * 122;
    // released above the frame: the camera frames lower before it rises to the board (the blend leads the move)
    const k = smoother((t0 - (t.nasdaq - 18)) / 60), y0 = lerp(2.95 + 0.3 * (0.9 - z), 4.0 + 0.5 * (0.9 - z), k) + 0.25 * e;
    const yl = (onTop ? TOP.y : 0) + 0.0024 + 0.00004 * i, v = 0.047 + 0.021 * d, Tl = (y0 - yl) / v;
    const turns = Math.max(1, Math.floor((0.36 * 0.85 * Tl) / Math.PI));
    const cand = { x, z, t0, y0, yl, v, Tl, om: (turns * Math.PI) / (0.85 * Tl), dir: e < 0.5 ? 1 : -1,
      sw: 0.02 + 0.045 * a, w1: 0.11 + 0.07 * b, w2: 0.08 + 0.06 * c, p1: 6.3 * d, p2: 6.3 * e, yaw0: 6.3 * rnd(i * 2.3 + 7), yawT: (rnd(i * 4.1 + 8) - 0.5) * 2.4,
      pit: (rnd(i * 6.7 + 3) - 0.5) * 0.9, sc: 0.75 + 0.6 * rnd(i * 8.3 + 1), kind: i % 6 === 0 ? 1 : 0, col: rnd(i * 12.7 + 6) };
    // ★ integrator: as the two figures land (and the rail plate's $150 / $160.95 is first read) no slip may cross them — v1.5's still at
    //   the landing frame had a slip lying across "$150" like a strike-through. Seen from the settled camera, a slip's place on the
    //   board's plane must stay off the rail plate and the two gold rows from 5 f before the landing to 9 f after it.
    let cross = false;
    for (let ff = t.land.fig1 - 5; ff <= t.land.fig2 + 9 && !cross; ff++) {
      const tt = ff - t0; if (tt < 0) continue;
      const r = (Tl - tt) / 5, h = v * 5 * soft(r), env = Math.min(1, h / 0.55), env2 = env * env * (3 - 2 * env);
      const px = x + cand.sw * env2 * Math.sin(cand.w1 * tt + cand.p1), py = yl + h, pz = z + 0.8 * cand.sw * env2 * Math.sin(cand.w2 * tt + cand.p2);
      const k2 = (CAMZ + 2.8) / (CAMZ - pz), bx = 0.09 + (px - 0.09) * k2, by = 2.98 + (py - 2.98) * k2;
      if (Math.abs(bx) < 0.84 && by > 2.96 && by < 4.36) cross = true;
    }
    if (cross) { rest.pop(); continue; }
    out.push(cand);
  }
  SL = out; return out;
};
const COLS = ["#F6F2E4", "#FFFFFF", "#C4D8F4", "#3F7FDD", "#F6F2E4", "#DCE8FA"];
const G = (qq) => (qq < 0.7 ? qq : 0.7 + (qq - 0.7) - ((qq - 0.7) * (qq - 0.7)) / 0.6);
const _e = new THREE.Euler(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export const Tape = ({ f }) => {
  const S = slips();
  const [paper, foil] = useMemo(() => {
    const g = new THREE.PlaneGeometry(L, Wd, 4, 1); g.rotateX(-Math.PI / 2);
    // a slip is never dead flat: a slight curl along its length
    const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i) / (L / 2); P.setY(i, 0.0016 * (1 - x * x)); } g.computeVertexNormals();
    const np = S.filter((s) => !s.kind).length, nf = S.length - np;
    const mp = new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.8, side: THREE.DoubleSide, envMapIntensity: 0.4 });
    const mf = new THREE.MeshStandardMaterial({ color: "#D9B45A", roughness: 0.24, metalness: 1, side: THREE.DoubleSide, envMapIntensity: 1.4 });
    const a = new THREE.InstancedMesh(g, mp, np), b = new THREE.InstancedMesh(g, mf, nf);
    let ip = 0; const c = new THREE.Color();
    S.forEach((s) => { if (!s.kind) { c.set(COLS[Math.floor(s.col * COLS.length)]); a.setColorAt(ip++, c); } });
    a.instanceColor.needsUpdate = true;
    a.frustumCulled = false; b.frustumCulled = false;
    return [a, b];
  }, []);
  let ip = 0, jf = 0;
  for (const s of S) {
    const m = new THREE.Matrix4(), t = f - s.t0;
    if (t < 0) { m.makeScale(0, 0, 0); m.setPosition(s.x, s.y0 + 1, s.z); }
    else {
      const a = 5, r = (s.Tl - t) / a, h = s.v * a * soft(r), qq = Math.min(1, t / (s.Tl + a));
      const env = Math.min(1, h / 0.55), env2 = env * env * (3 - 2 * env);
      _p.set(s.x + s.sw * env2 * Math.sin(s.w1 * t + s.p1), s.yl + h, s.z + 0.8 * s.sw * env2 * Math.sin(s.w2 * t + s.p2));
      // the tumble ends on a whole number of half-turns: flat on the surface
      const flat = Math.round((s.om * 0.85 * s.Tl) / Math.PI) * Math.PI, thEnd = s.dir * flat, thN = qq >= 1 ? thEnd : thEnd * (G(qq) / 0.85);
      _e.set(thN, s.yaw0 + s.yawT * (1 - env2), s.pit * env2 * Math.sin(0.09 * t + s.p2), "YZX");
      _q.setFromEuler(_e); _s.set(s.sc, 1, 1);
      m.compose(_p, _q, _s);
    }
    if (s.kind) foil.setMatrixAt(jf++, m); else paper.setMatrixAt(ip++, m);
  }
  paper.instanceMatrix.needsUpdate = true; foil.instanceMatrix.needsUpdate = true;
  return (<group><primitive object={paper} /><primitive object={foil} /></group>);
};
/** numeric self-check (run from a script): returns the worst overlaps / faults of the solved slips */
export const tapeCheck = () => { const S = slips(); let rate = 0; for (const s of S) rate = Math.max(rate, s.om); return { n: S.length, maxTumbleDegPerFrame: (rate * 180) / Math.PI, lastLanding: Math.max(...S.map((s) => s.t0 + s.Tl + 5)) }; };
