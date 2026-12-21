// @ts-nocheck
// ★ V45 builder B — THE OPENING BELL and its CAM-DRIVEN STRIKER (the station's showpiece; local frame: origin on the rostrum top, under the bell).
//   · a polished brass bell (a spline-turned profile, 96 segments: lip, sound bow, waist, shoulder, crown; moulding wires; a raised
//     inscription band THE EXCHANGE ◆ OPENING BELL) hangs by its lug from a pin in a clevis — the yoke — under a brass arch on two turned
//     columns; it swings about that pin when struck (b45_time.bellAng: a 4.2° damped pendulum, period 34 f = its real length);
//   · the striker: a ball hammer on an arm pivoted straight under the strike point, a follower tail with a roller, a coil spring pulling it
//     onto the bell; a SNAIL CAM presses the roller down (the hammer winds back 24°), hangs, and its step lets go — 4 frames of flight, the
//     strike ON the word, a rebound, a damped settle 5° clear;
//   · the clockwork that turns the cam: a 54-tooth great wheel on the cam's arbor drives an 18-tooth pinion, whose 36-tooth wheel drives the
//     24-tooth pinion of a two-vane fly (6 → 18 → 27°/frame, tooth-on-gap phased), on a brass back plate with a front bridge and blued screws.
//   The cam's outline is generated FROM the follower's lift law, so the roller rides it exactly.
import React, { useMemo } from "react";
import * as THREE from "three";
import { LOOK, brass, steel, darkSteel } from "./p45_props";
import { bevelBox } from "./mx";
import { marbleTex } from "./h_tex";
import { bellBand } from "./b45_tex";
import { camDeg, liftOf, hammerAng, bellAng, STRIKE, D2R, T45 } from "./b45_time";
import { rnd } from "./kit";

export const BELL = { pos: [-0.05, 1.05, -0.25], YB: 0.067, YP: 0.93, H: 0.335, drop: 0.075, colX: 0.36, colZ: -0.13 };
export const LIP_Y = BELL.YP - BELL.drop - BELL.H;            // 0.52 above the rostrum top
const OUT = [[0.19, 0.0], [0.1925, 0.008], [0.189, 0.022], [0.18, 0.045], [0.166, 0.075], [0.15, 0.11], [0.134, 0.16], [0.123, 0.21], [0.117, 0.255], [0.113, 0.285], [0.102, 0.31], [0.078, 0.327], [0.04, 0.3345], [0.0, 0.335]];
const INN = [[0.0, 0.312], [0.06, 0.308], [0.098, 0.285], [0.106, 0.22], [0.118, 0.14], [0.138, 0.08], [0.16, 0.03], [0.176, 0.004], [0.181, -0.003], [0.187, -0.003]];
const spl = (pts, n) => new THREE.SplineCurve(pts.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(n).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
const OUTP = spl(OUT, 72);
/** the bell's outer radius at a height above its lip */
export const rAt = (y) => { for (let i = 1; i < OUTP.length; i++) if (OUTP[i].y >= y) { const a = OUTP[i - 1], b = OUTP[i], t = (y - a.y) / Math.max(1e-9, b.y - a.y); return a.x + (b.x - a.x) * t; } return 0; };
// ── the striker's fixed geometry ──────────────────────────────────────────────────────────────────────────────────────────────
const BALL = 0.026, HIT_Y = 0.02;
export const HAM = { L: 0.325, tail: 0.1, roll: 0.009 };
export const PH = [rAt(HIT_Y) + BALL, LIP_Y + HIT_Y - HAM.L];       // the hammer's pivot: straight under the ball at the moment of contact
const CAM_D = 0.0378;                                              // the cam's arbor sits this far above the tail's tip at rest height
export const CC = [PH[0] + HAM.tail, PH[1] + CAM_D];
const rollerRel = (psi) => [HAM.tail * Math.cos(psi) - HAM.tail, -HAM.tail * Math.sin(psi) - CAM_D];   // the roller's centre seen from the cam's arbor
const A1 = 50 * D2R, A2 = 75 * D2R, M1 = 0.0022, M2 = 0.0018;
const IC = [CC[0] + (27 + 9) * M1 * Math.cos(A1), CC[1] + (27 + 9) * M1 * Math.sin(A1)];                 // the second arbor (18 T pinion + 36 T wheel)
const FC = [IC[0] + (18 + 12) * M2 * Math.cos(A2), IC[1] + (18 + 12) * M2 * Math.sin(A2)];               // the fly's arbor (24 T pinion)
const meshAng = (a, Ta, Tb, al) => al + Math.PI - Math.PI / Tb + ((al - a) * Ta) / Tb;                    // the driven gear's angle: tooth on gap at the line of centres

const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const gearGeo = (T, m, th, spokes = 5, hub = 0.3) => {
  const r = (m * T) / 2, rr = r - 1.25 * m, ra = r + m, tau = (2 * Math.PI) / T, s = new THREE.Shape();
  for (let k = 0; k < T; k++) {
    const a = k * tau;
    [[-0.5, rr], [-0.27, rr], [-0.12, ra], [0.12, ra], [0.27, rr]].forEach(([q, rad], j) => { const x = rad * Math.cos(a + q * tau), y = rad * Math.sin(a + q * tau); k === 0 && j === 0 ? s.moveTo(x, y) : s.lineTo(x, y); });
  }
  s.closePath();
  if (spokes) {
    const ri = Math.max(hub * r, 0.006), ro = rr - 1.6 * m, wA = (2 * Math.PI) / spokes, sp = Math.min(0.32, (0.005 / ro) * 1.3);
    for (let k = 0; k < spokes; k++) {
      const a0 = k * wA + sp, a1 = (k + 1) * wA - sp, h = new THREE.Path();
      h.absarc(0, 0, ro, a0, a1, false); h.absarc(0, 0, ri, a1 - sp * 0.4, a0 + sp * 0.4, true); h.closePath(); s.holes.push(h);
    }
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelThickness: 0.0005, bevelSize: 0.0004, bevelSegments: 1, curveSegments: 10 });
  g.translate(0, 0, -th / 2); return g;
};
const camGeo = () => {
  const s = new THREE.Shape(), pk = liftOf(STRIKE.pick), [px, py] = rollerRel(pk), rPick = Math.hypot(px, py) - HAM.roll, r0 = rPick - 0.012;
  const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  for (let d = 0; d < 360; d += 1.5) {
    const psi = liftOf(d), [x, y] = rollerRel(psi), del = Math.atan2(y, x);
    const rho = d >= STRIKE.pick ? Math.hypot(x, y) - HAM.roll : r0 + (rPick - r0) * sm((d - 40) / (STRIKE.pick - 40));
    const a = del - d * D2R, X = rho * Math.cos(a), Y = rho * Math.sin(a);
    d === 0 ? s.moveTo(X, Y) : s.lineTo(X, Y);
  }
  s.closePath();
  const h = new THREE.Path(); h.absarc(0, 0, 0.0045, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0007, bevelSegments: 2, curveSegments: 12 });
  g.translate(0, 0, -0.006); return g;
};
const SPR0 = 0.19;
const springGeo = () => {
  const pts = [], N = 15, R = 0.0065;
  pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.008, 0, 0));
  for (let k = 0; k <= N * 14; k++) { const t = k / (N * 14), a = t * N * 2 * Math.PI; pts.push(new THREE.Vector3(0.012 + t * (SPR0 - 0.024), R * Math.sin(a), R * (1 - Math.cos(a)) - R)); }
  pts.push(new THREE.Vector3(SPR0 - 0.008, 0, 0), new THREE.Vector3(SPR0, 0, 0));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 520, 0.0011, 6, false);
};
const plateGeo = () => {
  const x0 = PH[0] - 0.032, x1 = CC[0] + 0.14, y0 = BELL.YB, y1 = FC[1] + 0.07, s = new THREE.Shape();
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1 - 0.05); s.quadraticCurveTo(x1, y1, x1 - 0.05, y1); s.lineTo(FC[0] - 0.05, y1);
  s.quadraticCurveTo(FC[0] - 0.09, y1, FC[0] - 0.1, y1 - 0.05); s.lineTo(x0 + 0.02, PH[1] + 0.06); s.quadraticCurveTo(x0, PH[1] + 0.05, x0, PH[1] + 0.02); s.closePath();
  // pierced: three round windows (a skeleton plate)
  for (const [hx, hy, hr] of [[CC[0] + 0.098, CC[1] - 0.075, 0.022], [CC[0] + 0.108, CC[1] + 0.012, 0.014], [PH[0] + 0.03, PH[1] - 0.085, 0.022]]) { const h = new THREE.Path(); h.absarc(hx, hy, hr, 0, Math.PI * 2, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.001, bevelSegments: 2, curveSegments: 16 });
  g.translate(0, 0, -0.053); return g;
};
let G = null;
const geos = () => {
  if (G) return G;
  const inner = new THREE.LatheGeometry(spl(INN, 44), 96), outer = new THREE.LatheGeometry(OUTP, 96);
  const bandPts = []; for (let k = 0; k <= 10; k++) { const y = 0.122 + (0.07 * k) / 10; bandPts.push(new THREE.Vector2(rAt(y) + 0.0026, y)); }
  const archPts = []; for (let k = 0; k <= 48; k++) { const t = Math.PI * (1 - k / 48); archPts.push(new THREE.Vector3(BELL.colX * Math.cos(t), 0.905 + 0.14 * Math.sin(t), 0)); }
  G = {
    inner, outer, band: new THREE.LatheGeometry(bandPts, 96),
    wires: [0.05, 0.062, 0.21, 0.222, 0.234].map((y) => { const g = new THREE.TorusGeometry(rAt(y) + 0.0008, 0.0027, 10, 96); g.rotateX(Math.PI / 2); g.translate(0, y, 0); return g; }),
    neck: lathe([[0, 0.332], [0.046, 0.332], [0.044, 0.342], [0.031, 0.35], [0.03, 0.366], [0, 0.366]], 48),
    col: lathe([[0, 0], [0.034, 0], [0.036, 0.012], [0.028, 0.02], [0.03, 0.03], [0.022, 0.045], [0.018, 0.06], [0.0195, 0.4], [0.017, 0.76], [0.0215, 0.775], [0.017, 0.79], [0.025, 0.81], [0.027, 0.83], [0.02, 0.845], [0, 0.853]], 48),
    arch: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 96, 0.016, 20, false),
    finial: lathe([[0, 0], [0.026, 0], [0.028, 0.008], [0.014, 0.018], [0.012, 0.03], [0.024, 0.048], [0.027, 0.064], [0.018, 0.082], [0.006, 0.098], [0.0045, 0.112], [0, 0.118]], 40),
    g54: gearGeo(54, M1, 0.006, 6, 0.26), g18: gearGeo(18, M1, 0.008, 0), g36: gearGeo(36, M2, 0.005, 5, 0.3), g24: gearGeo(24, M2, 0.007, 0),
    cam: camGeo(), spring: springGeo(), plate: plateGeo(),
    post: lathe([[0, 0], [0.014, 0], [0.014, 0.006], [0.0075, 0.012], [0.0065, 0.26], [0.009, 0.266], [0.009, 0.276], [0, 0.28]], 28),
  };
  return G;
};
let MT = null;
const mats = () => {
  if (MT) return MT;
  const band = bellBand().clone(); band.wrapS = THREE.RepeatWrapping; band.anisotropy = 8; band.needsUpdate = true;
  const mb = marbleTex().clone(); mb.wrapS = mb.wrapT = THREE.RepeatWrapping; mb.repeat.set(0.5, 0.2); mb.needsUpdate = true;
  MT = {
    bell: new THREE.MeshStandardMaterial({ color: "#D6AE55", metalness: 1, roughness: 0.17, envMapIntensity: 1.5 }),
    inner: new THREE.MeshStandardMaterial({ color: "#7A5B22", metalness: 0.9, roughness: 0.55 }),
    band: new THREE.MeshStandardMaterial({ map: band, metalness: 1, roughness: 0.3, envMapIntensity: 1.2 }),
    blued: new THREE.MeshStandardMaterial({ color: "#27407A", metalness: 1, roughness: 0.28 }),
    marble: new THREE.MeshPhysicalMaterial({ map: mb, color: "#DDE6F6", roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.1 }),
    leather: new THREE.MeshStandardMaterial({ color: "#3A2A1C", roughness: 0.85 }),
  };
  return MT;
};
// a slotted screw head lying in the x–y plane, facing +z
const Screw = ({ p, r = 0.006, a = 0.6 }) => {
  const M = mats();
  return (
    <group position={p} rotation={[0, 0, a]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={M.blued}><cylinderGeometry args={[r, r * 1.08, 0.004, 20]} /></mesh>
      <mesh position={[0, 0, 0.0052]} material={darkSteel(0.45)}><boxGeometry args={[r * 1.7, r * 0.22, 0.0012]} /></mesh>
    </group>
  );
};
const ZCyl = ({ p, r, len, material, seg = 24 }) => <mesh position={p} rotation={[Math.PI / 2, 0, 0]} material={material}><cylinderGeometry args={[r, r, len, seg]} /></mesh>;
const Bar = ({ a, b, w = 0.012, z0 = 0.013, z1 = 0.019, material }) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (z0 + z1) / 2]} rotation={[0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]} geometry={bevelBox(L, w, z1 - z0, 0.0012, 2)} material={material} />;
};

// the striker hangs: its frame is the upright one mirrored about the horizontal (y → MIR − y), so the pivot sits beside the bell's crown,
// the hammer hangs down to the sound bow, and the cam (now under the follower) lifts the tail to draw the hammer back
export const MIR = LIP_Y + HIT_Y + HAM.L + PH[1];
const torsionGeo = () => {
  const pts = [], N = 5, R = 0.0135;
  pts.push(new THREE.Vector3(-0.052, 0.03, 0.012), new THREE.Vector3(-0.03, 0.02, 0.012));
  for (let k = 0; k <= N * 16; k++) { const a = 2.2 + (k / 16) * 2 * Math.PI; pts.push(new THREE.Vector3(R * Math.cos(a), R * Math.sin(a), 0.012 + (k / (N * 16)) * 0.012)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.0011, 6, false);
};
// ★ upgrade — THE STRIKE'S DUST: as the hammer lands, fine dust jumps off the bell's shoulder (a ring) and off the yoke's bracket: each speck
//   is thrown up and outward, is stopped by the air within a few frames (velocity dies with τ = 5 f), hangs, drifts down a hair and thins
//   away (it shrinks to nothing — opaque specks, no transparency to sort). Never below the shoulder, never through the bell.
const DUSTN = 96;
let DS = null;
const dustSeeds = () => {
  if (DS) return DS;
  DS = [];
  for (let i = 0; i < DUSTN; i++) {
    const ring = i < 66, a = rnd(i * 3.7 + 1) * Math.PI * 2, q = rnd(i * 5.3 + 2), w = rnd(i * 7.1 + 3), e = rnd(i * 9.9 + 4);
    const y0 = ring ? LIP_Y + 0.292 + 0.03 * q : 1.006 + 0.004 * q;
    const r0 = ring ? rAt(y0 - LIP_Y) + 0.007 + 0.004 * w : 0;
    DS.push({
      p: ring ? [r0 * Math.cos(a), y0, r0 * Math.sin(a)] : [(w - 0.5) * 0.04, y0, -0.15 + 0.17 * rnd(i * 11.3 + 5)],
      v: ring ? [Math.cos(a) * (0.008 + 0.012 * e), 0.011 + 0.016 * w, Math.sin(a) * (0.008 + 0.012 * e)] : [(e - 0.5) * 0.012, 0.008 + 0.012 * q, (rnd(i * 13.1 + 6) - 0.5) * 0.008],
      d: Math.floor(q * 3), life: 24 + Math.floor(e * 18), sz: 0.0021 + 0.0027 * w, sink: 0.0007 + 0.0008 * q,
    });
  }
  return DS;
};
const _dq = new THREE.Quaternion(), _dp = new THREE.Vector3(), _ds = new THREE.Vector3();
const StrikeDust = ({ f }) => {
  const S = dustSeeds(), K = T45().K;
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: "#F1E6CC", roughness: 1, emissive: new THREE.Color("#F1E6CC"), emissiveIntensity: 0.25 }), DUSTN);
    m.frustumCulled = false; m.userData = { noShadow: true }; return m;
  }, []);
  for (let i = 0; i < DUSTN; i++) {
    const s = S[i], t = f - K - s.d, m = new THREE.Matrix4();
    if (t <= 0 || t >= s.life) { m.makeScale(0, 0, 0); m.setPosition(s.p[0], s.p[1], s.p[2]); }
    else {
      const k = 5 * (1 - Math.exp(-t / 5)), up = Math.min(1, t / 2), out = Math.min(1, (s.life - t) / 12), sc = s.sz * up * up * (3 - 2 * up) * out * out * (3 - 2 * out);
      _dp.set(s.p[0] + s.v[0] * k, s.p[1] + s.v[1] * k - s.sink * t, s.p[2] + s.v[2] * k); _ds.set(sc, sc, sc);
      m.compose(_dp, _dq, _ds);
    }
    mesh.setMatrixAt(i, m);
  }
  mesh.instanceMatrix.needsUpdate = true;
  return <primitive object={mesh} />;
};
let TG = null;
export const Bell = ({ f }) => {
  const g = geos(), M = mats(), B = brass(0.26), BP = brass(0.2), S = steel(0.3);
  const psi = hammerAng(f), th = bellAng(f);
  const cam = camDeg(f) * D2R, a18 = meshAng(cam, 54, 18, A1), a24 = meshAng(a18, 36, 24, A2);
  const PL = [CC[0] + 0.062, CC[1] - 0.105], PU = [FC[0] + 0.062, FC[1] + 0.04];      // the bridge's two pillars
  const base = useMemo(() => bevelBox(1.16, 0.045, 0.46, 0.008, 4), []);
  TG ??= torsionGeo();
  const colX = BELL.colX, SO = [MIR - 0.375, MIR - 0.215];                             // the two stand-offs' heights on the right column
  return (
    <group position={BELL.pos}>
      {/* the base: a navy marble slab, a brass bed plate screwed to it */}
      <mesh geometry={base} material={M.marble} position={[0, 0.0225, 0]} />
      <mesh geometry={bevelBox(1.06, 0.022, 0.38, 0.004, 3)} material={B} position={[0, 0.056, 0]} />
      {[[-0.5, 0.16], [0.5, 0.16], [-0.5, -0.16], [0.5, -0.16], [0, 0.16], [0, -0.16]].map(([x, z], i) => (
        <group key={i} position={[x, 0.0672, z]} rotation={[-Math.PI / 2, 0, 0]}><Screw p={[0, 0, 0]} r={0.0075} a={i * 0.9} /></group>
      ))}
      {/* the arch behind the bell: two turned columns, the arch, its finials; the bracket that carries the clevis out over the bell */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * BELL.colX, BELL.YB, BELL.colZ]}>
          <mesh geometry={g.col} material={B} />
          <mesh geometry={g.finial} material={BP} position={[0, 0.853, 0]} scale={0.62} />
        </group>
      ))}
      <mesh geometry={g.arch} material={B} position={[0, 0, BELL.colZ]} />
      <mesh material={BP} position={[0, 1.045, BELL.colZ]}><sphereGeometry args={[0.03, 32, 20]} /></mesh>
      <mesh geometry={g.finial} material={BP} position={[0, 1.07, BELL.colZ]} />
      <mesh geometry={bevelBox(0.05, 0.085, 0.034, 0.005, 3)} material={B} position={[0, 1.0, BELL.colZ]} />
      <mesh geometry={bevelBox(0.044, 0.03, 0.184, 0.005, 3)} material={B} position={[0, 0.987, -0.06]} />
      {[-1, 1].map((s) => <mesh key={s} geometry={bevelBox(0.05, 0.078, 0.01, 0.003, 2)} material={B} position={[0, 0.938, s * 0.02]} />)}
      <ZCyl p={[0, BELL.YP, 0]} r={0.008} len={0.066} material={S} />
      {[-1, 1].map((s) => <ZCyl key={s} p={[0, BELL.YP, s * 0.0345]} r={0.0125} len={0.007} material={M.blued} />)}
      <StrikeDust f={f} />
      {/* THE BELL, swinging about the pin */}
      <group position={[0, BELL.YP, 0]} rotation={[0, 0, th]}>
        <group position={[0, -(BELL.drop + BELL.H), 0]}>
          <mesh geometry={g.outer} material={M.bell} />
          <mesh geometry={g.inner} material={M.inner} />
          <mesh geometry={g.band} material={M.band} rotation={[0, Math.PI / 2 + 0.06, 0]} />
          {g.wires.map((w, i) => <mesh key={i} geometry={w} material={BP} />)}
          <mesh geometry={g.neck} material={BP} />
          <mesh geometry={bevelBox(0.036, 0.075, 0.018, 0.005, 3)} material={B} position={[0, 0.393, 0]} />
        </group>
      </group>
      {/* the two stand-offs that carry the clockwork's plate on the right column */}
      {SO.map((y, i) => (
        <group key={"so" + i}>
          <mesh position={[colX, y, BELL.colZ]} material={BP}><cylinderGeometry args={[0.031, 0.031, 0.034, 32]} /></mesh>
          <ZCyl p={[colX, y, (BELL.colZ - 0.053) / 2]} r={0.009} len={-0.053 - BELL.colZ} material={B} />
        </group>
      ))}
      <group position={[0, MIR, 0]} scale={[1, -1, 1]}>
        {/* THE STRIKER: hub, arm, ball, the follower tail and its roller */}
        <group position={[PH[0], PH[1], 0]} rotation={[0, 0, -psi]}>
          <ZCyl p={[0, 0, 0]} r={0.02} len={0.018} material={B} seg={40} />
          <mesh geometry={bevelBox(0.014, 0.29, 0.008, 0.002, 2)} material={S} position={[0, 0.159, 0]} />
          <mesh material={B} position={[0, 0.292, 0]}><cylinderGeometry args={[0.0115, 0.0115, 0.014, 24]} /></mesh>
          <mesh material={M.bell} position={[0, HAM.L, 0]}><sphereGeometry args={[BALL, 40, 28]} /></mesh>
          <mesh geometry={bevelBox(0.082, 0.012, 0.008, 0.002, 2)} material={S} position={[0.056, 0, 0]} />
          <ZCyl p={[HAM.tail, 0, 0]} r={HAM.roll} len={0.012} material={B} />
          <ZCyl p={[HAM.tail, 0, 0.008]} r={0.004} len={0.004} material={M.blued} seg={14} />
          {/* the spring's moving leg, hooked on a stud on the arm */}
          <ZCyl p={[0.0085, 0.07, 0.016]} r={0.0032} len={0.02} material={B} seg={14} />
          <mesh position={[0.0118, 0.041, 0.0235]} rotation={[0, 0, -0.06]} material={S}><cylinderGeometry args={[0.0011, 0.0011, 0.058, 8]} /></mesh>
        </group>
        <ZCyl p={[PH[0], PH[1], -0.016]} r={0.006} len={0.07} material={S} />
        <group position={[PH[0], PH[1], 0.0285]}><Screw p={[0, 0, 0]} r={0.008} a={0.4} /></group>
        {/* the hammer's spring: a torsion coil round its arbor, the fixed leg on a pin in the plate */}
        <mesh geometry={TG} material={S} position={[PH[0], PH[1], 0]} />
        <ZCyl p={[PH[0] - 0.052, PH[1] + 0.03, -0.014]} r={0.0035} len={0.062} material={B} seg={14} />
        {/* the clockwork: back plate, the cam on the great wheel's arbor, the second arbor, the fly */}
        <mesh geometry={g.plate} material={B} />
        {[[PH[0] - 0.012, BELL.YB + 0.022], [CC[0] + 0.124, BELL.YB + 0.02], [CC[0] + 0.124, FC[1] + 0.052], [FC[0] - 0.062, FC[1] + 0.052]].map((p, i) => <group key={i} position={[p[0], p[1], -0.0432]}><Screw p={[0, 0, 0]} r={0.0055} a={i * 1.3} /></group>)}
        <group position={[CC[0], CC[1], 0]} rotation={[0, 0, cam]}>
          <mesh geometry={g.cam} material={BP} />
          <mesh geometry={g.g54} material={B} position={[0, 0, -0.02]} />
          <ZCyl p={[0, 0, -0.012]} r={0.013} len={0.011} material={B} />
          <ZCyl p={[0, 0, -0.014]} r={0.0045} len={0.064} material={S} seg={16} />
        </group>
        <group position={[IC[0], IC[1], 0]} rotation={[0, 0, a18]}>
          <mesh geometry={g.g18} material={S} position={[0, 0, -0.02]} />
          <mesh geometry={g.g36} material={B} position={[0, 0, -0.0335]} />
          <ZCyl p={[0, 0, -0.014]} r={0.0035} len={0.064} material={S} seg={16} />
        </group>
        <group position={[FC[0], FC[1], 0]} rotation={[0, 0, a24]}>
          <mesh geometry={g.g24} material={S} position={[0, 0, -0.0335]} />
          <ZCyl p={[0, 0, -0.006]} r={0.003} len={0.08} material={S} seg={16} />
          <ZCyl p={[0, 0, 0.03]} r={0.007} len={0.008} material={B} seg={20} />
          {[-1, 1].map((s) => <mesh key={s} geometry={bevelBox(0.034, 0.024, 0.0016, 0.0006, 1)} material={BP} position={[s * 0.026, 0, 0.03]} />)}
        </group>
        {/* the front bridge (pillars, bars, a boss with a blued screw over each pivot) */}
        {[PL, PU].map((p, i) => <ZCyl key={i} p={[p[0], p[1], -0.015]} r={0.006} len={0.06} material={B} />)}
        <Bar a={PL} b={CC} material={B} /><Bar a={CC} b={IC} material={B} /><Bar a={IC} b={FC} material={B} /><Bar a={FC} b={PU} material={B} />
        {[PL, CC, IC, FC, PU].map((p, i) => (
          <group key={i}>
            <ZCyl p={[p[0], p[1], 0.016]} r={0.0105} len={0.01} material={BP} seg={28} />
            <group position={[p[0], p[1], 0.0228]}><Screw p={[0, 0, 0]} r={0.0048} a={i * 0.8 + 0.3} /></group>
          </group>
        ))}
      </group>
    </group>
  );
};
