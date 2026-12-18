// @ts-nocheck
// ★ V45 builder D — THE TWO STOCKS: the instruments on the partner's desk. Everything is placed in DESK coordinates
//   (origin = the station origin; the leather inlay's surface is y = DESK_Y) and driven by d45_time (one clock).
//   · PlatformScale   a sprung brass platform scale with a price dial (LOWER … HIGHER), a drag hand, a hinged flag; its certificate
//                     stack (the shared CertStack45, wrapped: the loose top sheets are this file's, they quiver) and its model
//   · TotalGauge      the TOTAL FORTUNE totalising gauge on its twin-column stand: the $1 TRILLION mark and its lit plaque, the 3-day tally,
//                     the hinged plate TRILLIONAIRE AGAIN
//   · FlipCalendar    a ring-bound day calendar whose pages really travel over the rings
//   · NamePlates      SPACEX / TESLA
//   · DayCandle       the candle clock (OPEN … CLOSE) on its pedestal with the hinged plate MORE THAN $36 BILLION
import React, { useMemo } from "react";
import * as THREE from "three";
import { Glow, rnd, ease, clamp01, lerp } from "./kit";
import { bevelBox, spring, wobble, breathe } from "./mx";
import { LOOK, brass, steel, darkSteel, enamel, Rocket45, CertStack45, CERT } from "./p45_props";
import { certTex45 } from "./p45_cert";
import { Car45 } from "./d45_car";
import * as TX from "./d45_tex";
import * as TM from "./d45_time";

// ── layout (metres; desk coordinates) ───────────────────────────────────────────────────────────────────────────────────────
export const TOP = 0.78, DESK_Y = 0.782;
export const SX = -0.225, TS = 0.225;                 // the two scales' x
export const PLAT = 0.24;                             // a platform's top above the desk, at rest
export const H_SX = 0.348, H_TS = 0.066;              // the two stacks (5.27 : 1 — SpaceX is most of the fortune; no figure printed)
const LOOSE = 5, LTH = 0.0012;
export const SX_TOP = DESK_Y + PLAT + H_SX;           // the top SpaceX certificate (world y at rest)
export const ROCKET_AT = [0.085, -0.015];             // the rocket's base on that sheet (from the stack's centre)
export const GX = 0.225, GZ = -0.24;                  // the gauge stand
export const G_CY = 0.933, G_PLANE = -0.15;           // the gauge's centre above the desk; the tally's / plate's plane (z)
export const TALLY_Y0 = 0.566, AGAIN_Y = 0.433;
export const CAL = [0, 0.295], RISER = 0.13;         // the calendar (x, z) on its walnut riser
export const CANDLE = [0.71, 0.05];                   // the day candle's pedestal (x, z)
export const C_OPEN = 0.4865, C_CLOSE = 0.2415;       // the candle's top above the desk at OPEN and at CLOSE (the scale's two lines)
const K_DIP = 2.2;

// ── caches ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const _G = {}, _Mt = {};
const G = (k, mk) => (_G[k] ??= mk());
const M = (k, mk) => (_Mt[k] ??= mk());
const cylY = (r, h, seg = 48, open = false, r2 = r) => G(`cy${r}|${r2}|${h}|${seg}|${open}`, () => new THREE.CylinderGeometry(r2, r, h, seg, 1, open));
const cylZ = (r, h, seg = 64, open = false) => G(`cz${r}|${h}|${seg}|${open}`, () => { const g = new THREE.CylinderGeometry(r, r, h, seg, 1, open); g.rotateX(Math.PI / 2); return g; });
const cylX = (r, h, seg = 32) => G(`cx${r}|${h}|${seg}`, () => { const g = new THREE.CylinderGeometry(r, r, h, seg); g.rotateZ(Math.PI / 2); return g; });
const lathe = (key, pts, seg = 64) => G("l" + key, () => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg));
const torus = (R, r, seg = 96, ts = 16) => G(`t${R}|${r}|${seg}`, () => new THREE.TorusGeometry(R, r, ts, seg));
const circle = (r, seg = 96) => G(`ci${r}|${seg}`, () => new THREE.CircleGeometry(r, seg));
const box = (w, h, d) => G(`b${w}|${h}|${d}`, () => new THREE.BoxGeometry(w, h, d));
const sphere = (r, seg = 24) => G(`s${r}|${seg}`, () => new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)));
/** a box hinged on one edge: off = the box centre's offset from the hinge axis */
const boxOff = (w, h, d, off) => G(`bo${w}|${h}|${d}|${off}`, () => { const g = new THREE.BoxGeometry(w, h, d); g.translate(off[0], off[1], off[2]); return g; });
const helix = (R, turns, H, tube) => G(`hx${R}|${turns}|${H}|${tube}`, () => {
  class C extends THREE.Curve { getPoint(t, o = new THREE.Vector3()) { const a = t * turns * 2 * Math.PI; return o.set(R * Math.cos(a), t * H, R * Math.sin(a)); } }
  return new THREE.TubeGeometry(new C(), turns * 28, tube, 8, false);
});
const needleGeo = (len, w, tail) => G(`nd${len}|${w}|${tail}`, () => {
  const s = new THREE.Shape(); s.moveTo(-w / 2, -tail); s.lineTo(-w * 0.5, 0); s.lineTo(-w * 0.1, len); s.lineTo(w * 0.1, len); s.lineTo(w * 0.5, 0); s.lineTo(w / 2, -tail); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.0016, bevelEnabled: false });
});

// ── materials ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const navyEn = () => enamel("#0F2C5A", 0.34);
const blued = () => M("blued", () => new THREE.MeshStandardMaterial({ color: "#16386F", metalness: 1, roughness: 0.22 }));
const brassTex = (t, lit, key, o = {}) => M("bt" + key, () => { const m = new THREE.MeshStandardMaterial({ map: t, metalness: o.metal ?? 0.85, roughness: o.rough ?? 0.34, ...(lit ? { emissiveMap: lit, emissive: new THREE.Color("#FFE2A8"), emissiveIntensity: 0 } : {}) }); if (o.env != null) m.envMapIntensity = o.env; return m; });
// ★ upgrade (v1 defect: the drop leaf's rebound flashed near-white ≈ 1131): the two $36 leaves are SATIN brass — a broad, low highlight
//   at every angle of the swing instead of a mirror flash of the key / the room's environment
const SATIN = { rough: 0.62, metal: 0.6, env: 0.45 };
const printed = (t, key, rough = 0.6) => M("pr" + key, () => new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: 0 }));
const glassM = () => M("glass", () => new THREE.MeshPhysicalMaterial({ color: "#DDEBFF", transparent: true, opacity: 0.1, roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, depthWrite: false }));
const bandM = () => M("band", () => new THREE.MeshStandardMaterial({ map: TX.rep(TX.bandTex(), 3, 1, "band3"), roughness: 0.75 }));
const paperSide = () => M("pside", () => new THREE.MeshStandardMaterial({ color: "#E9E3D0", roughness: 0.9 }));
const wax = () => M("wax", () => new THREE.MeshPhysicalMaterial({ color: "#2B6CD2", roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.4, emissive: new THREE.Color("#0B2F78"), emissiveIntensity: 0.35 }));
const wood = () => M("wood", () => new THREE.MeshStandardMaterial({ map: TX.rep(TX.walnut(5), 1, 1, "wal5"), roughness: 0.42, metalness: 0.05 }));
/** [+x, −x, +y, −y, +z, −z] for a printed slab */
const faces = (front, side, back = side) => [side, side, side, side, front, back];
const shadowM = (t, key, o) => M("sh" + key + o, () => new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: o, depthWrite: false, color: "#000814", polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
/** a soft contact shadow lying on the desk (or on any top): a dark blob / soft rectangle, 0.8 mm up */
export const Contact = ({ x, z, w, d, y = 0.0008, o = 0.5, round = false, ry = 0 }) => (
  <mesh position={[x, y, z]} rotation={[-Math.PI / 2, 0, ry]} material={shadowM(round ? TX.blob() : TX.softRect(), round ? "b" : "r", o)} renderOrder={2}><planeGeometry args={[w, d]} /></mesh>
);

// ── the price scale ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const _dr = [new Map(), new Map()];
/** the drag hand: the highest reading so far (the needle pushes it and leaves it behind) */
const dragAt = (f, k) => {
  const fn = k ? TM.needleT : TM.needleS, c = _dr[k], F = Math.round(f);
  if (c.has(F)) return c.get(F);
  let mx = -1; const s0 = TM.T().s0 - 8;
  for (let g = s0; g <= F; g++) mx = Math.max(mx, fn(g));
  c.set(F, mx); return mx;
};
const SPRING_L = 0.186;   // plinth top (0.042) → platform underside (0.228)
const Dial = ({ f, co }) => {
  const k = co === "spacex" ? 0 : 1, sgn = k ? 1 : -1;
  const v = k ? TM.needleT(f) : TM.needleS(f);
  const face = printed(TX.dialTex(co), "dial" + co, 0.45);
  return (
    <group position={[0, 0.158, 0.19]} rotation={[-0.2, 0, 0]}>
      <mesh geometry={cylZ(0.105, 0.05, 72, true)} material={navyEn()} />
      <mesh geometry={circle(0.105, 72)} material={navyEn()} position={[0, 0, -0.025]} rotation={[0, Math.PI, 0]} />
      <mesh geometry={circle(0.105, 96)} material={face} position={[0, 0, 0.021]} />
      <mesh geometry={torus(0.105, 0.009, 96)} material={brass(0.22)} position={[0, 0, 0.025]} />
      <mesh geometry={torus(0.105, 0.004, 96, 10)} material={brass(0.3)} position={[0, 0, -0.024]} />
      {/* the drag hand (thin brass), the needle (blued steel) with its counterweight, the hub */}
      <group position={[0, 0, 0.0245]} rotation={[0, 0, -(dragAt(f, k) + 0.035) * TX.ARC]}>
        <mesh geometry={needleGeo(0.064, 0.0028, 0.0)} material={brass(0.3)} />
        <mesh geometry={cylZ(0.0025, 0.004, 12)} material={brass(0.3)} position={[0, 0.055, 0.003]} />
      </group>
      <group position={[0, 0, 0.0285]} rotation={[0, 0, -v * TX.ARC]}>
        <mesh geometry={needleGeo(0.0705, 0.0075, 0.022)} material={blued()} />
        <mesh geometry={cylZ(0.0095, 0.0016, 24)} material={blued()} position={[0, -0.024, 0.0008]} />
      </group>
      <mesh geometry={cylZ(0.0085, 0.008, 32)} material={brass(0.2)} position={[0, 0, 0.031]} />
      <mesh geometry={sphere(0.0035, 16)} material={steel(0.2)} position={[0, 0, 0.0355]} />
      <mesh geometry={circle(0.098, 72)} material={glassM()} position={[0, 0, 0.0375]} userData={{ noShadow: true }} />
      {/* the zero-setting knob on the drum's crown */}
      <mesh geometry={cylY(0.008, 0.016, 24)} material={brass(0.35)} position={[0, 0.112, 0]} />
      <mesh geometry={cylY(0.0105, 0.004, 24)} material={brass(0.25)} position={[0, 0.121, 0]} />
      {/* the neck to the body */}
      <mesh geometry={cylZ(0.03, 0.07, 32)} material={brass(0.32)} position={[0, -0.012, -0.055]} />
    </group>
  );
};
export const PlatformScale = ({ f, co }) => {
  const sx = co === "spacex", k = sx ? 0 : 1, x = sx ? SX : TS;
  const d = K_DIP * TM.dip(f, k), py = PLAT - d;                    // the platform's top now
  const H = sx ? H_SX : H_TS, hb = H - LOOSE * LTH;
  const tr = TM.tremble(f, k);
  const top = certTex45(co);
  const sheetM = useMemo(() => { const e = paperSide(); return [e, e, new THREE.MeshStandardMaterial({ map: top, roughness: 0.78 }), e, e, e]; }, [top]);
  const pin = sx ? ROCKET_AT : [0, 0];
  return (
    <group position={[x, 0, 0]}>
      {/* feet, plinth, body */}
      {[[-0.14, -0.13], [0.14, -0.13], [-0.14, 0.19], [0.14, 0.19]].map(([a, b], i) => <mesh key={i} geometry={cylY(0.02, 0.012, 32, false, 0.017)} material={brass(0.3)} position={[a, 0.006, b]} />)}
      <mesh geometry={bevelBox(0.34, 0.03, 0.4, 0.006)} material={navyEn()} position={[0, 0.027, 0.03]} />
      <mesh geometry={bevelBox(0.348, 0.007, 0.408, 0.003)} material={brass(0.3)} position={[0, 0.0155, 0.03]} />
      <mesh geometry={bevelBox(0.24, 0.112, 0.2, 0.008)} material={navyEn()} position={[0, 0.098, 0]} />
      <mesh geometry={bevelBox(0.248, 0.008, 0.208, 0.003)} material={brass(0.3)} position={[0, 0.146, 0]} />
      <mesh geometry={bevelBox(0.248, 0.008, 0.208, 0.003)} material={brass(0.3)} position={[0, 0.05, 0]} />
      {[-1, 1].map((s) => [0.07, 0.126].map((yy) => [-0.07, 0, 0.07].map((zz) => <mesh key={s + "|" + yy + "|" + zz} geometry={sphere(0.004, 12)} material={brass(0.25)} position={[s * 0.1205, yy, zz]} />)))}
      {/* the plunger and its guide collar */}
      <mesh geometry={cylY(0.03, 0.012, 40)} material={brass(0.3)} position={[0, 0.16, 0]} />
      <mesh geometry={cylY(0.017, 0.08, 32)} material={steel(0.25)} position={[0, py - 0.012 - 0.04, 0]} />
      {/* four coil springs over guide rods */}
      {[[-0.145, -0.09], [0.145, -0.09], [-0.145, 0.09], [0.145, 0.09]].map(([a, b], i) => (
        <group key={i} position={[a, 0.042, b]}>
          <mesh geometry={cylY(0.021, 0.005, 32)} material={brass(0.3)} position={[0, 0.0025, 0]} />
          <mesh geometry={cylY(0.0055, 0.168, 20)} material={steel(0.3)} position={[0, 0.084, 0]} />
          <mesh geometry={helix(0.0155, 9, SPRING_L - 0.012, 0.0027)} material={steel(0.24)} position={[0, 0.005, 0]} scale={[1, (SPRING_L - 0.012 - d) / (SPRING_L - 0.012), 1]} rotation={[0, i * 1.3, 0]} />
          <mesh geometry={cylY(0.012, 0.022, 24)} material={brass(0.3)} position={[0, py - 0.012 - 0.011 - 0.042, 0]} />
          <mesh geometry={cylY(0.021, 0.005, 32)} material={brass(0.3)} position={[0, py - 0.012 - 0.0045 - 0.042, 0]} />
        </group>
      ))}
      <Dial f={f} co={co} />
      {/* the platform and everything it carries */}
      <group position={[0, py, 0]}>
        <mesh geometry={bevelBox(0.36, 0.012, 0.26, 0.004)} material={brass(0.26)} position={[0, -0.006, 0]} />
        {[[0, -0.1275, 0.36, 0.005], [0, 0.1275, 0.36, 0.005]].map(([a, b, w, dd], i) => <mesh key={i} geometry={bevelBox(w, 0.005, dd, 0.002)} material={brass(0.2)} position={[a, 0.0025, b]} />)}
        {[-0.1775, 0.1775].map((a) => <mesh key={a} geometry={bevelBox(0.005, 0.005, 0.25, 0.002)} material={brass(0.2)} position={[a, 0.0025, 0]} />)}
        {[[-0.163, -0.113], [0.163, -0.113], [-0.163, 0.113], [0.163, 0.113]].map(([a, b], i) => <mesh key={"s" + i} geometry={cylY(0.006, 0.003, 16)} material={steel(0.3)} position={[a, 0.0015, b]} />)}
        <CertStack45 co={co} height={hb} loose={0} seed={sx ? 3 : 8} />
        {/* paper bands round the bundle */}
        {(sx ? [[0.085, 0.034], [0.245, 0.034]] : [[0.03, 0.022]]).map(([by, bh]) => (
          <group key={by} position={[0, by, 0]}>
            {[-1, 1].map((sd) => <mesh key={"z" + sd} geometry={box(CERT.w + 0.003, bh, 0.0012)} material={bandM()} position={[0, 0, sd * (CERT.d / 2 + 0.0008)]} />)}
            {[-1, 1].map((sd) => <mesh key={"x" + sd} geometry={box(0.0012, bh, CERT.d + 0.003)} material={bandM()} position={[sd * (CERT.w / 2 + 0.0008), 0, 0]} />)}
          </group>
        ))}
        {/* the loose top sheets: pinned under the model's base, they shiver round it with every jump of the needle */}
        {Array.from({ length: LOOSE }, (_, i) => {
          const j = (rnd((sx ? 31 : 57) + i * 7) - 0.5) * 0.03, a = j + 0.0045 * tr * (0.35 + 0.16 * i) * (i % 2 ? 1 : -0.8);
          return (
            <group key={i} position={[pin[0], hb + 0.0006 + i * LTH, pin[1]]} rotation={[0, a, 0]}>
              <mesh geometry={box(CERT.w, 0.0009, CERT.d)} material={sheetM} position={[-pin[0] + (rnd(i * 3 + k) - 0.5) * 0.004, 0, -pin[1] + (rnd(i * 5 + k) - 0.5) * 0.004]} />
            </group>
          );
        })}
        {sx ? (
          <group position={[ROCKET_AT[0], H, ROCKET_AT[1]]}>
            <mesh geometry={bevelBox(0.094, 0.014, 0.094, 0.003)} material={brass(0.24)} position={[0, 0.0072, 0]} />
            <mesh geometry={cylY(0.03, 0.004, 40)} material={darkSteel(0.4)} position={[0, 0.016, 0]} />
            <Rocket45 scale={0.35} position={[0, 0.0182, 0]} rotation={[0, 0.5, 0]} f={f} />
          </group>
        ) : (
          <group position={[0, H, 0]} rotation={[0, -0.2, 0]}>
            <mesh geometry={bevelBox(0.276, 0.008, 0.12, 0.003)} material={brass(0.24)} position={[0, 0.0042, 0]} />
            <Car45 len={0.26} position={[0, 0.0084, 0]} />
          </group>
        )}
      </group>
    </group>
  );
};

// ── the TOTAL gauge, the three-day tally, TRILLIONAIRE AGAIN ─────────────────────────────────────────────────────────────────
const TILE = [0.1, 0.125, 0.006];
const tileGeo = (w = TILE[0], h = TILE[1], d = TILE[2]) => G(`tile${w}|${h}|${d}`, () => {
  const g = new THREE.BoxGeometry(w, h, d);
  // the numeral is on the BACK face (−z, the 6th face = vertices 20…23): turned 180° so it reads upright once the tile has turned over
  const uv = g.attributes.uv; for (let i = 20; i < 24; i++) uv.setXY(i, 1 - uv.getX(i), 1 - uv.getY(i)); uv.needsUpdate = true; return g;
});
export const TotalGauge = ({ f }) => {
  const v = TM.needleTot(f), on = TM.lampOn(f);
  const face = printed(TX.totalTex(), "total", 0.45);
  const tiles = useMemo(() => [1, 2, 3].map((n) => faces(printed(TX.tallyBlankTex(), "tblank", 0.35), brass(0.3), printed(TX.tallyNumTex(n), "tday" + n, 0.4))), []);
  const days = useMemo(() => faces(brassTex(TX.plateTex("days", 1024, 96, [{ s: "DAYS", px: 70, y: 0.8, tr: 44 }], "face", { ins: 7 }), null, "days"), brass(0.3)), []);
  const again = useMemo(() => faces(brassTex(TX.plateTex("again", 2048, 614, [{ s: "TRILLIONAIRE", px: 236, y: 0.46, tr: 10 }, { s: "AGAIN", px: 236, y: 0.875, tr: 16 }], "face"), null, "again"), brass(0.3)), []);
  const MARK_L = [{ s: "$1 TRILLION", px: 352, y: 0.815, tr: 10 }];
  // gilt letters let into navy enamel (the name plates' make): dark-on-light never, so the mark reads lit AND unlit
  const mark = useMemo(() => faces(new THREE.MeshStandardMaterial({ map: TX.enamelPlateTex("mark1t", 2048, 424, MARK_L), metalness: 0.1, roughness: 0.5, envMapIntensity: 0.5,
    emissiveMap: TX.enamelPlateTex("mark1t", 2048, 424, MARK_L, "lit"), emissive: new THREE.Color("#FFD79A"), emissiveIntensity: 0 }), brass(0.3)), []);
  mark[4].emissiveIntensity = 1.5 * on;
  const tStart = TM.TALLY();
  const a0 = TM.AGAIN(), up = ease(f, a0, a0 + 8) - Math.abs(wobble(f, a0 + 7, 0.05, 8, 0.22));
  // … and on OCT 8 it is let go: it falls forward onto its arms (gravity: slow, then fast) and knocks once
  const td = f - TM.AGAIN_DOWN(), down = td <= 0 ? 0 : td < 7 ? (td / 7) * (td / 7) : 1 - 0.08 * Math.abs(Math.sin((Math.PI * (td - 7)) / 5)) * Math.exp(-(td - 7) / 4);
  const againAng = td <= 0 ? (Math.PI / 2) * (1 - up) : (Math.PI / 2) * down;
  const colH = G_CY - 0.155 - 0.036;
  const tyc = TALLY_Y0 + 0.034 + 0.004 + TILE[1] / 2, tyTop = tyc + TILE[1] / 2 + 0.004;
  return (
    <group position={[GX, 0, 0]}>
      {/* the stand: an enamelled base on brass feet, twin columns with collars, cross arms */}
      {[[-0.11, -0.045], [0.11, -0.045], [-0.11, 0.045], [0.11, 0.045]].map(([a, b], i) => <mesh key={i} geometry={cylY(0.016, 0.008, 24, false, 0.013)} material={brass(0.3)} position={[a, 0.004, GZ + b]} />)}
      <mesh geometry={bevelBox(0.26, 0.028, 0.12, 0.006)} material={navyEn()} position={[0, 0.022, GZ]} />
      <mesh geometry={bevelBox(0.22, 0.006, 0.08, 0.002)} material={brass(0.3)} position={[0, 0.039, GZ]} />
      {[-0.07, 0.07].map((a) => (
        <group key={a} position={[a, 0, GZ]}>
          <mesh geometry={lathe("colfoot", [[0.026, 0], [0.026, 0.006], [0.019, 0.012], [0.015, 0.03], [0.0125, 0.034], [0, 0.034]], 40)} material={brass(0.26)} position={[0, 0.042, 0]} />
          <mesh geometry={cylY(0.011, colH, 40)} material={brass(0.24)} position={[0, 0.036 + colH / 2, 0]} />
          {[AGAIN_Y - 0.006, TALLY_Y0 + 0.017, tyTop + 0.006, 0.25].map((y) => <mesh key={y} geometry={cylY(0.0155, 0.014, 32)} material={brass(0.2)} position={[0, y, 0]} />)}
        </group>
      ))}
      {/* cross arms: column → the tally's and the plate's plane */}
      {[AGAIN_Y - 0.006, TALLY_Y0 + 0.017, tyTop + 0.006].map((y, i) => (
        <group key={y}>
          <mesh geometry={box(0.17, 0.008, 0.008)} material={brass(0.28)} position={[0, y, GZ]} />
          {[-0.07, 0.07].map((a) => <mesh key={a} geometry={box(0.008, 0.008, G_PLANE - GZ - (i ? 0.006 : 0.004))} material={brass(0.28)} position={[a, y, (GZ + G_PLANE - (i ? 0.006 : 0.004)) / 2]} />)}
        </group>
      ))}
      {/* the yoke and the drum */}
      <mesh geometry={bevelBox(0.19, 0.036, 0.075, 0.006)} material={brass(0.28)} position={[0, G_CY - 0.166, GZ + 0.03]} />
      <group position={[0, G_CY, GZ + 0.04]}>
        <mesh geometry={cylZ(0.165, 0.07, 96, true)} material={navyEn()} />
        <mesh geometry={circle(0.165, 96)} material={navyEn()} position={[0, 0, -0.035]} rotation={[0, Math.PI, 0]} />
        <mesh geometry={circle(0.165, 128)} material={face} position={[0, 0, 0.03]} />
        <mesh geometry={torus(0.168, 0.012, 128, 20)} material={brass(0.2)} position={[0, 0, 0.036]} />
        <mesh geometry={torus(0.167, 0.005, 128, 10)} material={brass(0.3)} position={[0, 0, -0.034]} />
        {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.26; return <mesh key={i} geometry={sphere(0.0034, 10)} material={steel(0.3)} position={[Math.sin(a) * 0.168, Math.cos(a) * 0.168, 0.0475]} />; })}
        <group position={[0, 0, 0.036]} rotation={[0, 0, -v * 1.5 * TX.ARC_T]}>
          <mesh geometry={needleGeo(0.1135, 0.011, 0.034)} material={blued()} />
          <mesh geometry={cylZ(0.015, 0.0016, 32)} material={blued()} position={[0, -0.037, 0.0008]} />
        </group>
        <mesh geometry={cylZ(0.013, 0.01, 40)} material={brass(0.2)} position={[0, 0, 0.04]} />
        <mesh geometry={sphere(0.005, 16)} material={steel(0.2)} position={[0, 0, 0.0455]} />
        <mesh geometry={circle(0.156, 96)} material={glassM()} position={[0, 0, 0.049]} userData={{ noShadow: true }} />
        {/* ★ upgrade (integrator's note 2): THE MARK is a feature now — a brass-framed enamel plaque `$1 TRILLION` standing on the gauge, its
            blued index coming down over the bezel onto the dial's heavy 12 o'clock mark; while the needle is ABOVE the mark the gilt
            letters burn warm (eased with the needle's crossing, never a pop), and go dark again on OCT 8 */}
        <group position={[0, 0.186, 0.03]}>
          {[-0.105, 0.105].map((a) => <mesh key={a} geometry={cylY(0.005, 0.07, 16)} material={brass(0.26)} position={[a, -0.03, -0.018]} />)}
          <mesh geometry={box(0.32, 0.066, 0.006)} material={mark} position={[0, 0.033, 0]} />
          <mesh geometry={bevelBox(0.336, 0.006, 0.014, 0.002)} material={brass(0.24)} position={[0, -0.003, 0]} />
          <mesh geometry={bevelBox(0.336, 0.006, 0.014, 0.002)} material={brass(0.24)} position={[0, 0.069, 0]} />
          {[-0.165, 0.165].map((a) => <mesh key={a} geometry={bevelBox(0.006, 0.078, 0.014, 0.002)} material={brass(0.24)} position={[a, 0.033, 0]} />)}
          <mesh geometry={box(0.018, 0.005, 0.024)} material={brass(0.26)} position={[0, -0.003, 0.019]} />
          <mesh geometry={G("markIdx", () => { const g = new THREE.ConeGeometry(0.0085, 0.036, 4); g.rotateX(Math.PI); g.rotateY(Math.PI / 4); g.scale(1, 1, 0.3); return g; })} material={blued()} position={[0, -0.024, 0.027]} />
          {/* (no lamp in front of the plaque: a light 9 cm off its face washed the lettering out — the letters themselves are the light) */}
        </group>
      </group>
      {/* the tally: three enamel tiles on their pivots in an open brass frame, DAYS engraved on its foot rail */}
      <group position={[0, 0, G_PLANE]}>
        <mesh geometry={box(0.356, 0.034, 0.012)} material={days} position={[0, TALLY_Y0 + 0.017, 0]} />
        <mesh geometry={bevelBox(0.356, 0.012, 0.012, 0.003)} material={brass(0.26)} position={[0, tyTop + 0.006, 0]} />
        {[-0.171, -0.057, 0.057, 0.171].map((a) => <mesh key={a} geometry={box(0.008, tyTop - TALLY_Y0 - 0.034, 0.01)} material={brass(0.3)} position={[a, (tyTop + TALLY_Y0 + 0.034) / 2, 0]} />)}
        {[-0.114, 0, 0.114].map((a, i) => (
          <group key={a} position={[a, tyc, 0]}>
            <mesh geometry={cylX(0.0025, 0.112, 12)} material={steel(0.3)} />
            <mesh geometry={tileGeo()} material={tiles[i]} rotation={[-Math.PI * (TM.shutter(f, tStart[i]) - TM.tallyBack(f, i)), 0, 0]} />
          </group>
        ))}
        {/* TRILLIONAIRE AGAIN: hinged on its foot, lying forward on two arms until its word, then sprung upright against its stops */}
        <group position={[0, AGAIN_Y, 0]}>
          <mesh geometry={cylX(0.004, 0.41, 16)} material={brass(0.25)} position={[0, -0.001, -0.004]} />
          {[-0.13, 0.13].map((a) => <mesh key={a} geometry={box(0.008, 0.005, 0.118)} material={brass(0.3)} position={[a, -0.0075, 0.061]} />)}
          {[-0.17, 0.17].map((a) => <mesh key={a} geometry={box(0.008, 0.06, 0.005)} material={brass(0.3)} position={[a, 0.03, -0.0075]} />)}
          <group rotation={[againAng, 0, 0]}>
            <mesh geometry={boxOff(0.4, 0.12, 0.004, [0, 0.06, 0.002])} material={again} />
          </group>
        </group>
      </group>
    </group>
  );
};

// ── the flip calendar ───────────────────────────────────────────────────────────────────────────────────────────────────────
const PTH = 0.00028, LEAN = 0.21, RHO0 = 0.0055, C_Y = 0.214;
/** a page's travel 0…1 over the rings: a short run-up, a steady swing, a short landing (333° at ≤ 30°/f) */
const trap = (u) => { const x = clamp01(u), a = 0.14, vmax = 1 / (1 - a); return x < a ? (vmax * x * x) / (2 * a) : x > 1 - a ? 1 - (vmax * (1 - x) * (1 - x)) / (2 * a) : vmax * (x - a / 2); };
export const FlipCalendar = ({ f }) => {
  const N = TM.PAGES.length, F = TM.FLIPS();
  const back = printed(TX.pageBackTex(), "pback", 0.85), edge = printed(TX.pageEdgeTex(), "pedge", 0.9);
  const pm = (i) => M("page" + i, () => faces(printed(TX.pageTex(TM.PAGES[i][0], TM.PAGES[i][1]), "pt" + i, 0.7), edge, back));
  const blockM = M("pblock", () => faces(back, edge, back));
  const board = M("calboard", () => new THREE.MeshStandardMaterial({ map: TX.leather("cal", "#10284F"), roughness: 0.6 }));
  const W = TX.PAGE.w, Hh = TX.PAGE.h, hole = TX.PAGE.hole * Hh;
  const pageG = boxOff(W, Hh, 0.0004, [0, hole - Hh / 2, 0]);
  // page i leaves at F[i + 1]; the last page (DEC 4) never does
  const s = (i) => (i >= N - 1 ? 0 : trap((f - F[i + 1]) / TM.FLIP_DUR));
  let i0 = 0; while (i0 < N - 1 && f >= F[i0 + 1]) i0++;              // the page in front now
  // a page that has gone over stays its own sheet while it settles (the slap and its rebound), then joins the back block
  let landed = 0; while (landed < N - 1 && f >= F[landed + 1] + TM.FLIP_DUR + 16) landed++;
  const pose = (i) => {
    const si = s(i), rf = RHO0 + (N - 1 - i) * PTH + 0.0003, rb = RHO0 + i * PTH + 0.0003;
    const beta = LEAN + (Math.PI - 2 * LEAN) * si, rho = lerp(rf, rb, si);
    // the slap on the back block (a rebound away from it, never into it) and the stir of the page just uncovered
    const land = si >= 1 ? Math.abs(wobble(f, F[i + 1] + TM.FLIP_DUR, 0.09, 6, 0.3)) : 0;
    const stir = i > 0 ? 0.05 * Math.sin(Math.PI * clamp01((f - F[i]) / 9)) * (1 - clamp01((f - F[i]) / 9)) * 4 * clamp01((f - F[i]) / 9) : 0;
    return { pos: [0, C_Y + rho * Math.sin(beta), rho * Math.cos(beta)], rot: -LEAN - (2 * Math.PI - 2 * LEAN) * si + land - stir };
  };
  const flying = []; for (let i = landed; i < i0; i++) flying.push(i);
  const fixed = [i0, ...(i0 + 1 < N ? [i0 + 1] : [])];
  const tf = Math.max(0, N - 2 - i0) * PTH, tb = landed * PTH;         // the blocks: pages still to come (behind the next one), pages gone over
  const bl = (C_Y - 0.008) / Math.cos(LEAN) + 0.004;
  return (
    <group position={[CAL[0], 0, CAL[1]]}>
      {/* the riser: a small walnut stand with a brass foot rail and a drawer */}
      <mesh geometry={bevelBox(0.22, 0.012, 0.12, 0.003)} material={brass(0.28)} position={[0, 0.006, 0]} />
      <mesh geometry={bevelBox(0.205, RISER - 0.024, 0.106, 0.005)} material={wood()} position={[0, RISER / 2, 0]} />
      <mesh geometry={bevelBox(0.22, 0.012, 0.12, 0.003)} material={brass(0.26)} position={[0, RISER - 0.006, 0]} />
      <mesh geometry={bevelBox(0.15, RISER - 0.06, 0.008, 0.003)} material={wood()} position={[0, RISER / 2, 0.0545]} />
      <mesh geometry={sphere(0.007, 16)} material={brass(0.22)} position={[0, RISER / 2, 0.065]} />
      <group position={[0, RISER, 0]}>
      <mesh geometry={bevelBox(0.19, 0.012, 0.11, 0.003)} material={brass(0.26)} position={[0, 0.006, 0]} />
      {[[-0.085, -0.045], [0.085, -0.045], [-0.085, 0.045], [0.085, 0.045]].map(([a, b], i) => <mesh key={i} geometry={sphere(0.0035, 10)} material={steel(0.3)} position={[a, 0.0125, b]} />)}
      {/* the A-frame's two boards and the apex bar the rings pass through */}
      {[1, -1].map((sd) => (
        <group key={sd} position={[0, C_Y, 0]} rotation={[-sd * LEAN, 0, 0]}>
          <mesh geometry={boxOff(0.178, bl, 0.005, [0, 0.004 - bl / 2, sd * (RHO0 - 0.0005 - 0.0025)])} material={board} />
          <mesh geometry={boxOff(0.184, 0.006, 0.008, [0, 0.004 - bl + 0.003, sd * (RHO0 - 0.003)])} material={brass(0.3)} />
        </group>
      ))}
      <mesh geometry={box(0.186, 0.007, 0.006)} material={brass(0.26)} position={[0, C_Y + 0.0018, 0]} />
      {[-0.3 * W, 0.3 * W].map((a) => <mesh key={a} geometry={torus(0.0125, 0.0016, 40, 10)} material={steel(0.2)} position={[a, C_Y, 0]} rotation={[0, Math.PI / 2, 0]} />)}
      {/* the pages to come (a block on the front board) and the pages gone over (a block on the back board) */}
      {tf > 0 && (
        <group position={[0, C_Y + (RHO0 + tf / 2) * Math.sin(LEAN), (RHO0 + tf / 2) * Math.cos(LEAN)]} rotation={[-LEAN, 0, 0]}>
          <mesh geometry={boxOff(W, Hh, 1, [0, hole - Hh / 2, 0])} material={blockM} scale={[1, 1, tf]} />
        </group>
      )}
      {tb > 0 && (
        <group position={[0, C_Y + (RHO0 + tb / 2) * Math.sin(LEAN), -(RHO0 + tb / 2) * Math.cos(LEAN)]} rotation={[LEAN, 0, 0]}>
          <mesh geometry={boxOff(W, Hh, 1, [0, hole - Hh / 2, 0])} material={blockM} scale={[1, 1, tb]} />
        </group>
      )}
      {[...fixed, ...flying].map((i) => { const p = pose(i); return <group key={i} position={p.pos} rotation={[p.rot, 0, 0]}><mesh geometry={pageG} material={pm(i)} /></group>; })}
      </group>
    </group>
  );
};

// ── the name easels (SPACEX / TESLA in gilt on navy enamel; over each, the DAY CHANGE tile) ─────────────────────────────────────
export const EASEL_Z = 0.346;
export const NamePlates = ({ f }) => {
  const t = TM.T();
  const mk = (key, a, b) => {
    const lines = [{ s: a, px: 232, y: 0.795, tr: 16 }];   // ★ upgrade: the name alone, a third bigger (the exchange line is on the dial above it)
    const m = new THREE.MeshStandardMaterial({ map: TX.enamelPlateTex(key, 1024, 326, lines), metalness: 0.15, roughness: 0.3, emissiveMap: TX.enamelPlateTex(key, 1024, 326, lines, "lit"), emissive: new THREE.Color("#FFD79A"), emissiveIntensity: 0 });
    return { m, arr: faces(m, brass(0.3)) };
  };
  const P = useMemo(() => [mk("np2_spacex", "SPACEX", "NASDAQ: SPCX"), mk("np2_tesla", "TESLA", "NASDAQ: TSLA")], []);
  const tiles = useMemo(() => [5, 3].map((n) => faces(printed(TX.changeTex(n), "ch" + n, 0.4), brass(0.3))), []);
  // the gilt letters fill with light as the voice names each company, then rest at a low glow
  const lit = (a) => 1.5 * ease(f, a - 3, a + 5) * (1 - 0.72 * ease(f, a + 24, a + 48));
  P[0].m.emissiveIntensity = lit(t.spacex); P[1].m.emissiveIntensity = lit(t.tesla);
  const FL = TM.FLAGS(), TH = 0.062, HY = 0.0795, HZ = -0.0115;
  return (
    <>
      {[SX - 0.01, TS + 0.01].map((x, i) => {
        // the DAY CHANGE tile hangs out of sight behind the name plate; on "fell," it is thrown up and over on its rod and knocks against its stop
        const turn = ease(f, FL[i], FL[i] + TM.FLAG_DUR) - Math.abs(wobble(f, FL[i] + TM.FLAG_DUR - 1, 0.035, 7, 0.3));
        return (
          <group key={i} position={[x, 0, EASEL_Z]}>
            <mesh geometry={bevelBox(0.244, 0.008, 0.078, 0.003)} material={navyEn()} position={[0, 0.004, -0.015]} />
            <mesh geometry={bevelBox(0.25, 0.004, 0.084, 0.0015)} material={brass(0.3)} position={[0, 0.002, -0.015]} />
            <group position={[0, 0.008, 0.014]} rotation={[-0.3, 0, 0]}>
              <mesh geometry={boxOff(0.22, 0.07, 0.004, [0, 0.035, -0.002])} material={P[i].arr} />
              <mesh geometry={box(0.232, 0.006, 0.008)} material={brass(0.26)} position={[0, 0.073, -0.002]} />
              {[-0.108, 0.108].map((a) => <mesh key={a} geometry={box(0.008, 0.011, 0.014)} material={brass(0.28)} position={[a, HY - 0.002, HZ + 0.003]} />)}
              {[-0.096, 0.096].map((a) => <mesh key={"st" + a} geometry={box(0.008, 0.013, 0.003)} material={brass(0.28)} position={[a, HY + 0.0095, HZ + 0.0045]} />)}
              {[-0.102, 0.102].map((a) => <mesh key={"sl" + a} geometry={box(0.006, 0.004, 0.006)} material={brass(0.28)} position={[a, HY + 0.005, HZ + 0.003]} />)}
              <mesh geometry={cylX(0.0022, 0.228, 12)} material={steel(0.3)} position={[0, HY, HZ]} />
              <group position={[0, HY, HZ]} rotation={[-Math.PI * (1 - turn), 0, 0]}>
                <mesh geometry={boxOff(0.2, TH, 0.005, [0, 0.004 + TH / 2, 0])} material={tiles[i]} />
              </group>
            </group>
            {[-0.118, 0.118].map((a) => <mesh key={a} geometry={boxOff(0.006, 0.078, 0.006, [0, 0.039, 0])} material={brass(0.3)} position={[a, 0.008, -0.05]} rotation={[0.42, 0, 0]} />)}
          </group>
        );
      })}
    </>
  );
};

// ── the day candle ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const CX0 = -0.045, STRIP_X = 0.07, STRIP_H = 0.324, STRIP_TOP = C_OPEN + TX.SCALE_FR[0] * STRIP_H;
const flameGeo = (key, h, r) => lathe("fl" + key, Array.from({ length: 15 }, (_, i) => { const t = i / 14; return [r * Math.sin(Math.PI * Math.pow(t, 0.62)) * (1 - 0.35 * t) + 0.00001, t * h]; }), 24);
const flameM = (color, o) => M("flm" + color + o, () => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
const RUNS = [[72, 0.22, 0.012], [118, 0.36, 0.016], [44, 0.5, 0.01], [96, 0.62, 0.014], [138, 0.74, 0.011], [62, 0.86, 0.009]];   // [angle°, the burn fraction it reaches the rim, the set drop's length]
export const DayCandle = ({ f }) => {
  const b = TM.burn(f), top = lerp(C_OPEN, C_CLOSE, b), fk = TM.flameK(f);
  const [b0, b1] = TM.BURN(), [g0, g1] = TM.GUTTER();
  const rate = Math.sin(Math.PI * clamp01((f - b0) / (b1 - b0)));                  // 0 → 1 → 0 through the burn (the flame streams while it races)
  const leafA = useMemo(() => faces(brassTex(TX.plateTex("p36a", 2048, 284, [{ s: "MORE THAN", px: 176, y: 0.75, tr: 44 }], "face", { ins: 22 }), null, "p36a", SATIN), brass(0.3)), []);
  const leafB = useMemo(() => faces(brassTex(TX.plateTex("p36b", 2048, 484, [{ s: "$36 BILLION", px: 372, y: 0.8, tr: 8 }], "face", { ins: 30 }), null, "p36b", SATIN), brass(0.3), brassTex(TX.plateTex("p36back", 2048, 484, [], "face", { ins: 30 }), null, "p36back", SATIN)), []);
  const strip = useMemo(() => faces(brassTex(TX.scaleTex(), null, "cscale"), brass(0.3)), []);
  const th = TM.plate36(f), lt = clamp01((f - (TM.PLATE36() - 5)) / 9), latch = 2.78 * lt * lt * (3 - 2 * lt);   // the two catches flip back and lie on the cornice (≤ 27°/f)
  const pool = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5E9BEA", roughness: 0.12, emissive: new THREE.Color("#FFB869"), emissiveIntensity: 0.5 }), []);
  pool.emissiveIntensity = 0.55 * fk;
  const ember = useMemo(() => new THREE.MeshBasicMaterial({ color: "#FF8A3C", transparent: true, opacity: 0, fog: false }), []);
  ember.opacity = (1 - fk) * (1 - 0.7 * ease(f, g1, g1 + 26));
  const smoke = TX.smokeTex();
  const panGlow = useMemo(() => new THREE.MeshBasicMaterial({ map: TX.smokeTex(), color: "#FFB05A", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), []);
  panGlow.opacity = 0.5 * fk * (0.4 + 0.6 * b);
  // the flame: alive from the first frame (two slow incommensurate sways), taller and streaming while the day burns, sinking on "day."
  const sway = 0.07 * breathe(f * 2.3, 7) + 0.03 * Math.sin(f * 0.83), tall = (1 + 0.06 * breathe(f * 3.7, 3) + 0.03 * Math.sin(f * 1.21) + 0.3 * rate) * (0.12 + 0.88 * fk);
  const wide = (1 + 0.04 * Math.sin(f * 0.57 + 1) - 0.12 * rate) * (0.25 + 0.75 * fk) * (1 + 0.18 * (1 - fk) * fk * 4 * Math.sin(f * 2.1));
  const cup = 0.222;
  return (
    <group position={[CANDLE[0], 0, CANDLE[1]]}>
      {/* the pedestal: walnut on an enamelled plinth, a brass cornice */}
      <mesh geometry={bevelBox(0.4, 0.022, 0.18, 0.004)} material={navyEn()} position={[0, 0.011, 0]} />
      <mesh geometry={bevelBox(0.406, 0.006, 0.186, 0.002)} material={brass(0.3)} position={[0, 0.006, 0]} />
      <mesh geometry={bevelBox(0.37, 0.15, 0.15, 0.004)} material={wood()} position={[0, 0.097, 0]} />
      <mesh geometry={bevelBox(0.4, 0.018, 0.18, 0.004)} material={brass(0.26)} position={[0, 0.181, 0]} />
      <mesh geometry={bevelBox(0.378, 0.006, 0.15, 0.002)} material={brass(0.32)} position={[0, 0.169, 0]} />
      {/* MORE THAN $36 BILLION — a drop leaf hung in front of the cornice: the upper leaf fixed, the lower one folded up over it and latched;
          the latch flips back, the leaf swings out and down and knocks home on its two stops */}
      {[-0.15, 0.15].map((a) => <mesh key={a} geometry={box(0.012, 0.012, 0.02)} material={brass(0.3)} position={[a, 0.158, 0.084]} />)}
      {[-0.15, 0.15].map((a) => <mesh key={"s" + a} geometry={cylZ(0.006, 0.0185, 16)} material={brass(0.28)} position={[a, 0.04, 0.0843]} />)}
      <mesh geometry={box(0.372, 0.008, 0.006)} material={brass(0.26)} position={[0, 0.166, 0.095]} />
      <mesh geometry={box(0.36, 0.05, 0.004)} material={leafA} position={[0, 0.137, 0.095]} />
      <mesh geometry={cylX(0.003, 0.366, 12)} material={brass(0.24)} position={[0, 0.1105, 0.098]} />
      <group position={[0, 0.1105, 0.098]} rotation={[-th, 0, 0]}>
        <mesh geometry={boxOff(0.36, 0.085, 0.004, [0, -0.0445, -0.002])} material={leafB} />
      </group>
      {[-0.14, 0.14].map((lx) => (
        <group key={"l" + lx} position={[lx, 0.1915, 0.082]} rotation={[-latch, 0, 0]}>
          <mesh geometry={boxOff(0.016, 0.004, 0.028, [0, 0.009, 0.014])} material={brass(0.3)} />
          <mesh geometry={boxOff(0.016, 0.015, 0.003, [0, 0.0035, 0.0265])} material={brass(0.3)} />
          <mesh geometry={boxOff(0.016, 0.009, 0.006, [0, 0.0045, 0])} material={brass(0.3)} />
          <mesh geometry={cylX(0.0035, 0.022, 12)} material={steel(0.3)} />
        </group>
      ))}
      {/* the candle clock on the cornice: drip pan, socket, the scale OPEN … CLOSE on its post */}
      <group position={[CX0, 0, 0]}>
        <mesh geometry={lathe("pan", [[0, 0.19], [0.03, 0.19], [0.034, 0.194], [0.06, 0.196], [0.07, 0.204], [0.0715, 0.2065], [0.0685, 0.2065], [0.059, 0.1995], [0.031, 0.1985], [0, 0.1985]], 72)} material={brass(0.22)} />
        <mesh geometry={lathe("cup", [[0.022, 0.1985], [0.0285, 0.2], [0.0275, 0.216], [0.0295, 0.2195], [0.0295, cup], [0.0215, cup]], 56)} material={brass(0.24)} />
        {/* the wax: the candle itself (its height is the day that is left), the melt pool, the wick */}
        <mesh geometry={cylY(0.021, 1, 56)} material={wax()} position={[0, (0.2 + top) / 2, 0]} scale={[1, top - 0.2, 1]} />
        <group position={[0, top, 0]}>
          <mesh geometry={circle(0.0125, 32)} material={pool} position={[0, 0.0016, 0]} rotation={[-Math.PI / 2, 0, 0]} />
          <mesh geometry={cylY(0.0011, 0.012, 8)} material={darkSteel(0.8)} position={[0.0006, 0.006, 0]} rotation={[0, 0, -0.12]} />
          {/* the follower: a brass cap riding on the wax, its pointer against the scale */}
          <mesh geometry={lathe("follow", [[0.0222, -0.015], [0.0248, -0.0138], [0.0248, 0.0015], [0.0215, 0.0048], [0.0135, 0.0048], [0.0125, 0.0022]], 56)} material={M("followM", () => { const m = brass(0.22).clone(); m.side = THREE.DoubleSide; return m; })} />
          <mesh geometry={torus(0.0248, 0.0014, 56, 8)} material={brass(0.2)} position={[0, -0.0138, 0]} rotation={[Math.PI / 2, 0, 0]} />
          <mesh geometry={box(STRIP_X - CX0 - 0.033 - 0.0248 + 0.012, 0.0035, 0.003)} material={brass(0.24)} position={[(0.0248 + STRIP_X - CX0 - 0.033 + 0.012) / 2, 0, 0.0075]} />
          <mesh geometry={G("ptr", () => { const g = new THREE.ConeGeometry(0.0042, 0.012, 4); g.rotateZ(-Math.PI / 2); return g; })} material={blued()} position={[STRIP_X - CX0 - 0.033 + 0.017, 0, 0.0075]} />
          <mesh geometry={box(0.004, 0.0035, 0.009)} material={brass(0.24)} position={[0.0262, 0, 0.004]} />
          {/* flame, glow, its light */}
          {fk > 0.01 && (
            <group position={[0.0008, 0.011, 0]} rotation={[0, 0, sway * (0.4 + 0.6 * fk) - 0.1 * rate]} scale={[wide, tall, wide]}>
              <mesh geometry={flameGeo("o", 0.05, 0.0078)} material={flameM("#FF9A3A", 0.55)} renderOrder={7} />
              <mesh geometry={flameGeo("m", 0.04, 0.0056)} material={flameM("#FFD88A", 0.8)} position={[0, 0.002, 0]} renderOrder={8} />
              <mesh geometry={flameGeo("i", 0.026, 0.0034)} material={flameM("#FFFFFF", 0.95)} position={[0, 0.004, 0]} renderOrder={9} />
              <mesh geometry={sphere(0.0042, 12)} material={flameM("#3B82F6", 0.55)} position={[0, 0.003, 0]} renderOrder={7} />
            </group>
          )}
          {fk > 0.01 && <Glow position={[0, 0.034, 0.012]} size={0.2 * (0.55 + 0.45 * fk)} color="#FFC97A" opacity={0.6 * fk} />}
          <pointLight position={[0, 0.04, 0.03]} color="#FFB869" intensity={0.42 * fk * (1 + 0.05 * breathe(f * 3.7, 3))} distance={1.3} decay={2} />
          <mesh geometry={sphere(0.0016, 8)} material={ember} position={[0.0012, 0.0125, 0]} />
          {/* the wisp once it is out */}
          {Array.from({ length: 7 }, (_, i) => {
            const t = f - (g0 + 1 + i * 1.5); if (t <= 0) return null;
            const u = 1 - Math.exp(-t / 9), o = 0.4 * clamp01(t / 3) * Math.exp(-t / 40);
            return <sprite key={i} position={[0.001 + 0.014 * Math.sin(t / 6 + i * 1.7) * u, 0.016 + 0.12 * u + 0.003 * t, 0.002 * i]} scale={[0.014 + 0.045 * u, 0.02 + 0.065 * u, 1]}><spriteMaterial map={smoke} color="#D5E2F6" transparent opacity={o} depthWrite={false} /></sprite>;
          })}
        </group>
        {/* wax that has run over the socket and set, growing as the day burns */}
        {Array.from({ length: 8 }, (_, i) => {
          const a = rnd(i * 3.1 + 2) * Math.PI * 2, st = 0.12 + 0.7 * rnd(i * 7.7 + 1), g = ease(b, st, Math.min(1, st + 0.25));
          if (g <= 0.001) return null;
          const L = (0.006 + 0.014 * rnd(i * 5.3)) * g;
          return <mesh key={i} geometry={sphere(1, 12)} material={wax()} position={[Math.cos(a) * 0.0297, cup - L * 0.8, Math.sin(a) * 0.0297]} scale={[0.0032 * (0.5 + 0.5 * g), L, 0.0026 * (0.5 + 0.5 * g)]} />;
        })}
        {/* ★ upgrade: wax RUNNING — beads leave the follower's lip, run down the candle (a thin run behind each), reach the socket's rim and
            set there in a hanging drop; one after another through the burn (angles on the camera's side) */}
        {RUNS.map(([deg, st, len], i) => {
          const p = clamp01((b - (st - 0.17)) / 0.17); if (p <= 0) return null;
          const a = (deg * Math.PI) / 180, e = p * p * (3 - 2 * p), yT = top - 0.0165, yb = lerp(yT, cup + 0.0012, e);
          const x = Math.cos(a) * 0.0216, z = Math.sin(a) * 0.0216, g = ease(b, st - 0.02, Math.min(1.02, st + 0.2));
          return (
            <group key={"run" + i}>
              <mesh geometry={cylY(1, 1, 8)} material={wax()} position={[x, (yT + yb) / 2, z]} scale={[0.0012, Math.max(0.0004, yT - yb), 0.0012]} />
              <mesh geometry={sphere(1, 12)} material={wax()} position={[x, yb, z]} scale={[0.0023, 0.0032 * (1 + 0.7 * Math.sin(Math.PI * p)), 0.0021]} />
              {g > 0.001 && <mesh geometry={sphere(1, 12)} material={wax()} position={[Math.cos(a) * 0.0299, cup - len * g * 0.8, Math.sin(a) * 0.0299]} scale={[0.003 * (0.5 + 0.5 * g), len * g, 0.0026 * (0.5 + 0.5 * g)]} />}
            </group>
          );
        })}
        {/* ★ upgrade: the flame's warm pool on the brass drip pan (additive; brighter as the flame comes down to it) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2096, 0]} material={panGlow} renderOrder={6} userData={{ noShadow: true }}><circleGeometry args={[0.067, 48]} /></mesh>
        {b > 0.3 && <mesh geometry={lathe("puddle", [[1, 0], [0.9, 0.0014], [0.6, 0.0024], [0, 0.0026]], 40)} material={wax()} position={[0.012, 0.1985, 0.01]} scale={[0.03 * ease(b, 0.3, 1), ease(b, 0.3, 0.7), 0.024 * ease(b, 0.3, 1)]} />}
      </group>
      {/* the engraved scale on its post, a ball finial */}
      <group position={[STRIP_X, 0, 0]}>
        <mesh geometry={bevelBox(0.082, 0.012, 0.034, 0.003)} material={brass(0.26)} position={[0, 0.196, -0.002]} />
        <mesh geometry={box(0.012, STRIP_TOP - 0.19 + 0.012, 0.008)} material={brass(0.3)} position={[0, (STRIP_TOP + 0.012 + 0.19) / 2, -0.0065]} />
        <mesh geometry={box(0.066, STRIP_H, 0.004)} material={strip} position={[0, STRIP_TOP - STRIP_H / 2, 0]} />
        <mesh geometry={sphere(0.009, 20)} material={brass(0.2)} position={[0, STRIP_TOP + 0.02, -0.0065]} />
      </group>
    </group>
  );
};
