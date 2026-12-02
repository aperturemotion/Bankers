// @ts-nocheck
// ★ V41 rev 1 (builder C) — THE WALL VAULT, rebuilt on Timur's notes (2026-12-02):
//   · "the door is a bit further inside than it should be … the door handles should be connected to the safe": the door's face now sits
//     1 cm PROUD of its frame (the frame itself 9 cm proud of the panelling), 20 cm thick (its edge shows in the 3-cm gap), and every
//     fitting is mounted INTO its face (each sunk 1–3 mm: the handle's boss, the three lock plates, the name plates, the hinge leaves);
//     two real barrel hinges with pins and finials bridge door and frame; the six bolts cross the side gaps into the frame and withdraw
//     INTO the door's edge as the handle turns (its single 120° turn kept).
//   · "make it a bit more detailed": a polished chamfered frame (one extruded piece), a bevelled moulding round the door's inner field, a
//     ring of domed rivets, engraved brass lock plates with screws, the engraved maker's plate.
//   · THE TIME LOCK ("change it fully … more detailed, more realistic, more eye-catching … the numbers are too small … the caption goes out
//     of the borders … the corners glitch"): a heavy brass-bezelled glass case (ONE bevelled frame — no corner overlaps) over three clock
//     movements (silvered dials with fine 72-hour rings, guilloché centres, blued-steel hands, brass movement plates with screws), and
//     under it a separate engraved brass DATE plate: the legend ALL SHARES GIVEN BY inside its own ruled panel, three bezelled windows on
//     big ivory date drums (Anton figures 6.3 cm tall: MONTH · DAY · YEAR), JUL 14 2026 rolling to DEC 31 2034.
//   Local = the room's coordinates (x along the back wall, the wall's face at WALLZ, +z into the room).
import React, { useMemo } from "react";
import * as THREE from "three";
import { ease, clamp01, canvasTex } from "./kit";
import { ShadeLayer } from "./c_fshade";
import { lockPlateTex } from "./c_btex";
import { tlDialTex, datePlateTex, dateWheelTex, makerTex, DATE_PW } from "./c_tex41";
import { rbox, frameGeo, ringGeo, slabGeo, latheGeo } from "./c_geo41";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const V_WALLZ = -2.6;
export const DOOR = { x: 0, y: 1.99, w: 1.3, h: 1.66, t: 0.2 };
export const GAP = 0.03, FW = 0.12;
export const FRAME_FRONT = V_WALLZ + 0.09, DZ = V_WALLZ + 0.1;          // the frame's face; the door's face (1 cm proud of it)
export const DOOR_OPEN = { x0: -(DOOR.w / 2 + GAP + FW), x1: DOOR.w / 2 + GAP + FW, y0: DOOR.y - DOOR.h / 2 - GAP - FW, y1: DOOR.y + DOOR.h / 2 + GAP + FW };
export const LOCK_Y = 1.5, LOCKS = [-0.3, 0, 0.3], LPLATE_Y = 1.385, HANDLE_Y = 1.8;
export const BOLT_YS = [1.4, 1.99, 2.58];
// the time lock: the DATE plate (front at DP.z) and the movements' case above it (front at MC.z)
export const DP = { y: 2.2, w: 0.6, h: 0.27, z: DZ + 0.05 };
export const MC = { y: 2.565, w: 0.6, h: 0.27, z: DZ + 0.1 };
export const TL_MID = (DP.y - DP.h / 2 + MC.y + MC.h / 2) / 2;             // the assembly's middle (2.385)
// the date windows (plate-local x): month, day (2 drums), year (4 drums)
const MW = 0.135, DWW = 0.052, SP = 0.004, GG = 0.03;
const ROWW = MW + GG + (2 * DWW + SP) + GG + (4 * DWW + 3 * SP);
const X0 = -ROWW / 2;
export const WX = {
  m: X0 + MW / 2,
  d: [0, 1].map((i) => X0 + MW + GG + DWW / 2 + i * (DWW + SP)),
  y: [0, 1, 2, 3].map((i) => X0 + MW + GG + 2 * DWW + SP + GG + DWW / 2 + i * (DWW + SP)),
};
export const WIN_Y = -0.02, WIN_H = 0.085;                                    // the windows' centre (plate-local) and height
const R_D = 0.17, R_M = 0.2;                                                   // the drums' radii (cells 10.7 / 10.5 cm round)

const useVaultMats = () => useMemo(() => ({
  brass: new THREE.MeshStandardMaterial({ color: "#E4C886", roughness: 0.2, metalness: 1.0, envMapIntensity: 1.25 }),
  brassDk: new THREE.MeshStandardMaterial({ color: "#A9874A", roughness: 0.3, metalness: 1.0, envMapIntensity: 1.0 }),
  blued: new THREE.MeshStandardMaterial({ color: "#2B4C9A", roughness: 0.2, metalness: 0.85, envMapIntensity: 1.2 }),
  enamel: new THREE.MeshStandardMaterial({ color: "#0E1626", roughness: 0.35, metalness: 0.2 }),
  hole: new THREE.MeshStandardMaterial({ color: "#05070A", roughness: 0.9 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#D8E6F8", transparent: true, opacity: 0.1, roughness: 0.03, metalness: 0, depthWrite: false, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: 0.03 }),
  dials: [0, 1, 2].map((k) => new THREE.MeshStandardMaterial({ map: tlDialTex(k), roughness: 0.4, metalness: 0.2, envMapIntensity: 0.5 })),
  maker: new THREE.MeshStandardMaterial({ map: makerTex(), roughness: 0.28, metalness: 0.9, envMapIntensity: 1.1 }),
  locks: ["SUSIE", "HOWARD", "PETER"].map((n) => new THREE.MeshStandardMaterial({ map: lockPlateTex(n), roughness: 0.28, metalness: 0.9, envMapIntensity: 1.1 })),
}), []);

// ── the date plate: an engraved brass slab with three openings (planar UVs over its face) ─────────────────────────────────────────────
const holeRects = () => {
  const r = [];
  r.push([WX.m - MW / 2 - 0.006, WX.m + MW / 2 + 0.006]);
  r.push([WX.d[0] - DWW / 2 - 0.006, WX.d[1] + DWW / 2 + 0.006]);
  r.push([WX.y[0] - DWW / 2 - 0.006, WX.y[3] + DWW / 2 + 0.006]);
  return r;
};
const datePlateGeo = () => {
  const { w, h } = DP, bev = 0.0012, d = 0.006;
  const s = new THREE.Shape(); s.moveTo(-w / 2 + bev, -h / 2 + bev); s.lineTo(w / 2 - bev, -h / 2 + bev); s.lineTo(w / 2 - bev, h / 2 - bev); s.lineTo(-w / 2 + bev, h / 2 - bev); s.closePath();
  holeRects().forEach(([a, b]) => { const p = new THREE.Path(); const y0 = WIN_Y - WIN_H / 2 - bev, y1 = WIN_Y + WIN_H / 2 + bev; p.moveTo(a - bev, y0); p.lineTo(a - bev, y1); p.lineTo(b + bev, y1); p.lineTo(b + bev, y0); p.closePath(); s.holes.push(p); });
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2 });
  g.translate(0, 0, -(d - 2 * bev) / 2);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
  g.computeVertexNormals();
  return g;
};
/** a date drum: N cells round a cylinder of radius R (cell i centred at angle −i·2π/N from +z), width w, closed by two end discs */
const drumGeo = (N, R, w) => {
  const pos = [], uv = [], idx = [], nrm = [];
  const SUB = 6, dl = (2 * Math.PI) / N;
  for (let i = 0; i < N; i++) for (let k = 0; k < SUB; k++) {
    const lo = -i * dl - dl / 2 + (k / SUB) * dl, hi = lo + dl / SUB, b = pos.length / 3;
    const v0 = 1 - (i + 1 - k / SUB) / N, v1 = 1 - (i + 1 - (k + 1) / SUB) / N;
    const P = (x, an) => [x, R * Math.sin(an), R * Math.cos(an)];
    pos.push(...P(-w / 2, lo), ...P(w / 2, lo), ...P(w / 2, hi), ...P(-w / 2, hi));
    uv.push(0, v0, 1, v0, 1, v1, 0, v1);
    [lo, lo, hi, hi].forEach((an) => nrm.push(0, Math.sin(an), Math.cos(an)));
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
};
const Drum = ({ vals, k, p, x, w, R, M, texW, texH }) => {
  const N = vals.length;
  const geo = useMemo(() => drumGeo(N, R, w), [N, R, w]);
  const disc = useMemo(() => { const g = new THREE.CircleGeometry(R * 0.985, 64); return g; }, [R]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: dateWheelTex(vals, k, texW, texH), roughness: 0.42, envMapIntensity: 0.35 }), [k]);
  // the drum's front (its cell at angle 0) sits 6 mm behind the plate's back face
  const zc = DP.z - 0.006 - 0.006 - R;
  return (
    <group position={[x, DP.y + WIN_Y, zc]}>
      <group rotation-x={-p * (2 * Math.PI) / N}>
        <mesh geometry={geo} material={mat} />
        <mesh geometry={disc} material={M.brassDk} position={[-w / 2 - 0.0015, 0, 0]} rotation-y={-Math.PI / 2} />
        <mesh geometry={disc} material={M.brassDk} position={[w / 2 + 0.0015, 0, 0]} rotation-y={Math.PI / 2} />
      </group>
    </group>
  );
};
const blobTexV = () => canvasTex("c41r_vblob", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.55, "rgba(0,0,0,0.5)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const DIG = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const carry = (u) => { const fl = Math.floor(u / 10), r = u - fl * 10; return fl + clamp01((r - 9) / 1); };
/** the drums' positions from the story frame: t = { month: [a, b], day: [a, b], year: [a, b] } */
export const wheelState = (f, t) => {
  const m = 6 + 5 * ease(f, t.month[0], t.month[1]);                 // JUL → DEC
  const du = 4 + 7 * ease(f, t.day[0], t.day[1]);                    // 14 → 31: units 4 … 9, 0, 1
  const dt = 1 + 2 * ease(f, t.day[0] + 2, t.day[1] + 1);            // tens 1 → 3
  const yu = 6 + 8 * ease(f, t.year[0], t.year[1]);                  // 2026 → 2034: units 6 … 9, 0 … 4
  const yt = 2 + carry(yu);                                          // tens 2 → 3 on the carry
  return { m, dt, du: du % 10, yt, yu: yu % 10 };
};

const DatePlate = ({ M, f, t }) => {
  const s = wheelState(f, t);
  const g = useMemo(() => {
    const cols = [[WX.m / DP.w, "MONTH"], [(WX.d[0] + WX.d[1]) / 2 / DP.w, "DAY"], [(WX.y[1] + WX.y[2]) / 2 / DP.w, "YEAR"]];
    const sep = [(WX.m + MW / 2 + WX.d[0] - DWW / 2) / 2 / DP.w, (WX.d[1] + DWW / 2 + WX.y[0] - DWW / 2) / 2 / DP.w];
    const lay = { cols, sep, winY: 0.5 - WIN_Y / DP.h, winH: WIN_H / DP.h };
    return {
      plate: datePlateGeo(),
      plateMat: new THREE.MeshStandardMaterial({ map: datePlateTex(lay), roughness: 0.3, metalness: 0.9, envMapIntensity: 1.1 }),
      house: frameGeo(DP.w - 0.01, DP.h - 0.01, 0.022, 0.047, 0.002, 0.004),
      bezels: holeRects().map(([a, b]) => frameGeo(b - a + 0.012, WIN_H + 0.012, 0.0085, 0.005, 0.0012, 0.003)),
      screw: (() => { const q = new THREE.SphereGeometry(0.0045, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); q.rotateX(Math.PI / 2); return q; })(),
    };
  }, []);
  return (
    <group>
      {/* the hollow housing between the door's face and the plate (sunk 2 mm into the door, 0.5 mm into the plate) */}
      <mesh geometry={g.house} material={M.brassDk} position={[0, DP.y, DZ - 0.002 + 0.0235]} />
      <mesh geometry={g.plate} material={g.plateMat} position={[0, DP.y, DP.z - 0.003]} />
      {/* the windows' bezels: 1 mm into the plate, their openings 2.5 mm inside the plate's (no shared walls) */}
      {holeRects().map(([a, b], i) => <mesh key={i} geometry={g.bezels[i]} material={M.brass} position={[(a + b) / 2, DP.y + WIN_Y, DP.z + 0.0015]} />)}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={"s" + i} geometry={g.screw} material={M.brassDk} position={[sx * (DP.w / 2 - 0.018), DP.y + sy * (DP.h / 2 - 0.018), DP.z - 0.0005]} />)}
      <Drum M={M} vals={MONTHS} k="mon" p={s.m} x={WX.m} w={MW - 0.004} R={R_M} texW={200} texH={160} />
      <Drum M={M} vals={DIG} k="dig" p={s.dt} x={WX.d[0]} w={DWW - 0.003} R={R_D} texW={96} texH={200} />
      <Drum M={M} vals={DIG} k="dig" p={s.du} x={WX.d[1]} w={DWW - 0.003} R={R_D} texW={96} texH={200} />
      <Drum M={M} vals={DIG} k="dig" p={2} x={WX.y[0]} w={DWW - 0.003} R={R_D} texW={96} texH={200} />
      <Drum M={M} vals={DIG} k="dig" p={0} x={WX.y[1]} w={DWW - 0.003} R={R_D} texW={96} texH={200} />
      <Drum M={M} vals={DIG} k="dig" p={s.yt} x={WX.y[2]} w={DWW - 0.003} R={R_D} texW={96} texH={200} />
      <Drum M={M} vals={DIG} k="dig" p={s.yu} x={WX.y[3]} w={DWW - 0.003} R={R_D} texW={96} texH={200} />
    </group>
  );
};

// ── the movements' case: three 72-hour clock movements behind glass in a heavy bevelled brass bezel ────────────────────────────────────
const handShape = (len, wid, tail) => {
  const s = new THREE.Shape();
  s.moveTo(0, -tail); s.quadraticCurveTo(wid * 0.9, -tail * 0.4, wid * 0.55, 0); s.lineTo(wid * 0.9, len * 0.62); s.quadraticCurveTo(wid * 0.6, len * 0.85, 0, len);
  s.quadraticCurveTo(-wid * 0.6, len * 0.85, -wid * 0.9, len * 0.62); s.lineTo(-wid * 0.55, 0); s.quadraticCurveTo(-wid * 0.9, -tail * 0.4, 0, -tail);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.0008, bevelEnabled: false, curveSegments: 8 }); return g;
};
const Movements = ({ M, f }) => {
  const DR = 0.07, DXS = [-0.19, 0, 0.19];
  const g = useMemo(() => ({
    body: rbox(MC.w - 0.012, MC.h - 0.012, 0.052, 0.006, 3),
    bezel: frameGeo(MC.w, MC.h, 0.032, 0.054, 0.005, 0.012),
    lip: frameGeo(MC.w - 0.064 + 0.012, MC.h - 0.064 + 0.012, 0.008, 0.004, 0.001, 0.004),
    mplate: slabGeo(0.168, 0.2, 0.006, 0.0012, 0.01),
    ring: ringGeo(DR + 0.008, DR - 0.003, 0.007, 0.0015, 96),
    hour: handShape(DR * 0.55, 0.0062, 0.011),
    min: handShape(DR * 0.82, 0.0042, 0.013),
    cap: latheGeo([[0, 0.004], [0.006, 0.0035], [0.0065, 0.0015], [0.0045, 0], [0, 0]], 24),
    screw: (() => { const q = new THREE.SphereGeometry(0.004, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2); q.rotateX(Math.PI / 2); return q; })(),
    pillar: latheGeo([[0, 0], [0.006, 0], [0.006, 0.002], [0.0045, 0.004], [0.0045, 0.014], [0.006, 0.016], [0, 0.016]], 16),
  }), []);
  const zb = DZ - 0.002;                       // the body's back (sunk 2 mm into the door)
  const zf = zb + 0.052;                       // the body's front: the movements' mounting face
  return (
    <group position={[0, MC.y, 0]}>
      <mesh geometry={g.body} material={M.enamel} position={[0, 0, zb + 0.026]} />
      {/* ONE bevelled brass bezel case (its back 2 mm into the door, its front the case's front) */}
      <mesh geometry={g.bezel} material={M.brass} position={[0, 0, MC.z - 0.027]} />
      {/* the glass's inner brass lip, the glass */}
      <mesh geometry={g.lip} material={M.brassDk} position={[0, 0, MC.z - 0.012]} />
      <mesh position={[0, 0, MC.z - 0.0145]} material={M.glass} userData={{ noShadow: true }} renderOrder={4}><planeGeometry args={[MC.w - 0.06, MC.h - 0.06]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={"s" + i} geometry={g.screw} material={M.brassDk} position={[sx * (MC.w / 2 - 0.016), sy * (MC.h / 2 - 0.016), MC.z - 0.0008]} />)}
      {DXS.map((dx, k) => (
        <group key={k} position={[dx, 0, 0]}>
          {/* the movement's brass plate on four pillars' heads (screws), the silvered dial, its bevelled bezel ring, blued hands */}
          <mesh geometry={g.mplate} material={M.brassDk} position={[0, 0, zf + 0.002]} />
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={i} geometry={g.screw} material={M.brass} position={[sx * 0.068, sy * 0.084, zf + 0.0048]} />)}
          <mesh position={[0, 0, zf + 0.0062]} material={M.dials[k]}><circleGeometry args={[DR, 96]} /></mesh>
          <mesh geometry={g.ring} material={M.brass} position={[0, 0, zf + 0.0075]} />
          <group position={[0, 0, zf + 0.0072]} rotation-z={-(0.9 + k * 2.2)}><mesh geometry={g.hour} material={M.blued} /></group>
          <group position={[0, 0, zf + 0.0084]} rotation-z={-(f * 0.0035 + k * 1.7)}><mesh geometry={g.min} material={M.blued} /></group>
          <mesh geometry={g.cap} material={M.brass} position={[0, 0, zf + 0.0092]} rotation-x={Math.PI / 2} />
        </group>
      ))}
    </group>
  );
};

// ── the door's fittings ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Key = ({ M, x, turn, G }) => (
  <group position={[x, LOCK_Y, DZ]}>
    {/* the lock's brass plate (1 mm into the door), the turned escutcheon (1 mm into the plate), the dark keyway */}
    <mesh geometry={G.lockPlate} material={M.brassDk} position={[0, 0, 0.003]} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={i} geometry={G.screwS} material={M.brass} position={[sx * 0.042, sy * 0.058, 0.007]} />)}
    <mesh geometry={G.escut} material={M.brass} position={[0, 0, 0.006]} rotation-x={Math.PI / 2} />
    <mesh position={[0, 0, 0.0205]} material={M.hole}><circleGeometry args={[0.009, 24]} /></mesh>
    {/* the key: barrel, collar, a pierced oval bow — a quarter turn on "agree" */}
    <group position={[0, 0, 0.014]} rotation-z={-turn * Math.PI / 2}>
      <mesh position={[0, 0, 0.022]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.0055, 0.0055, 0.04, 16]} /></mesh>
      <mesh position={[0, 0, 0.04]} rotation-x={Math.PI / 2} material={M.brassDk}><cylinderGeometry args={[0.009, 0.009, 0.006, 20]} /></mesh>
      <group position={[0, 0, 0.068]} rotation-y={Math.PI / 2}>
        <mesh material={M.brass} scale={[1, 1.25, 1]}><torusGeometry args={[0.022, 0.0065, 14, 44]} /></mesh>
        <mesh material={M.brass} scale={[1, 1.25, 1]}><cylinderGeometry args={[0.019, 0.019, 0.005, 32]} /></mesh>
      </group>
    </group>
  </group>
);
const Handle = ({ M, spin, G }) => (
  <group position={[0, HANDLE_Y, DZ]}>
    {/* the boss: a turned steel hub 3 mm into the door's face (it does not turn) */}
    <mesh geometry={G.boss} material={M.chrome} rotation-x={Math.PI / 2} position={[0, 0, -0.003]} />
    <group rotation-z={-spin}>
      <mesh position={[0, 0, 0.058]} rotation-x={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.048, 0.055, 0.04, 40]} /></mesh>
      <mesh position={[0, 0, 0.085]} material={M.chrome}><sphereGeometry args={[0.03, 24, 16]} /></mesh>
      {[0, 1, 2].map((i) => { const a = (i / 3) * Math.PI * 2 + Math.PI / 2; return (
        <group key={i} rotation-z={a} position={[0, 0, 0.062]}>
          <mesh position={[0.12, 0, 0]} rotation-z={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.012, 0.016, 0.15, 18]} /></mesh>
          <mesh position={[0.205, 0, 0]} material={M.chrome}><sphereGeometry args={[0.027, 24, 16]} /></mesh>
        </group>
      ); })}
    </group>
  </group>
);
const Hinge = ({ M, y, G }) => {
  const xb = -(DOOR.w / 2 + GAP / 2), zb = DZ + 0.03;
  return (
    <group position={[xb, y, 0]}>
      {/* the knuckle barrel, the pin's finial caps */}
      <mesh geometry={G.barrel} material={M.chrome} position={[0, 0, zb]} />
      <mesh geometry={G.finial} material={M.chrome} position={[0, 0.11, zb]} />
      <mesh geometry={G.finial} material={M.chrome} position={[0, -0.11, zb]} rotation-x={Math.PI} />
      {/* the leaves: one on the door's face (1 mm sunk), one on the frame's face, each with three bolt heads */}
      <mesh geometry={G.leaf} material={M.steelFrame} position={[0.048, 0, DZ + 0.004]} />
      <mesh geometry={G.leaf} material={M.steelFrame} position={[-0.048, 0, FRAME_FRONT + 0.004]} />
      {[-0.06, 0, 0.06].map((hy, i) => [0.06, -0.06].map((hx, j) => <mesh key={i + "_" + j} geometry={G.boltHead} material={M.chrome} position={[hx, hy, (hx > 0 ? DZ : FRAME_FRONT) + 0.009]} />))}
    </group>
  );
};

export const Vault = ({ f, t, M: R }) => {
  const M = { ...useVaultMats(), chrome: R.chrome, steelDoor: R.steelDoor, steelFrame: R.steelFrame, jamb: R.jamb };
  const G = useMemo(() => ({
    frame: frameGeo(DOOR.w + 2 * GAP + 2 * FW, DOOR.h + 2 * GAP + 2 * FW, FW, 0.16, 0.012, 0.03),
    door: rbox(DOOR.w, DOOR.h, DOOR.t, 0.018, 4),
    mould: frameGeo(DOOR.w - 0.16, DOOR.h - 0.16, 0.05, 0.016, 0.004, 0.012),
    rivets: (() => {
      const parts = [], n = 11, m = 14, inset = 0.042;
      const add = (px, py) => { const q = new THREE.SphereGeometry(0.0085, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2); q.rotateX(Math.PI / 2); q.translate(px, py, 0); parts.push(q); };
      for (let i = 0; i < n; i++) { const x = -DOOR.w / 2 + inset + (i * (DOOR.w - 2 * inset)) / (n - 1); add(x, DOOR.h / 2 - inset); add(x, -DOOR.h / 2 + inset); }
      for (let i = 1; i < m - 1; i++) { const y = -DOOR.h / 2 + inset + (i * (DOOR.h - 2 * inset)) / (m - 1); add(DOOR.w / 2 - inset, y); add(-DOOR.w / 2 + inset, y); }
      return mergeGeometries(parts);
    })(),
    boss: latheGeo([[0, 0], [0.105, 0], [0.105, 0.008], [0.095, 0.016], [0.07, 0.026], [0.062, 0.042], [0, 0.042]], 64),
    lockPlate: slabGeo(0.11, 0.142, 0.008, 0.0015, 0.012),
    escut: latheGeo([[0, 0], [0.04, 0], [0.042, 0.004], [0.036, 0.011], [0.016, 0.014], [0.011, 0.0135], [0, 0.0135]], 48),
    screwS: (() => { const q = new THREE.SphereGeometry(0.0035, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2); q.rotateX(Math.PI / 2); return q; })(),
    namePlate: slabGeo(0.2, 0.05, 0.006, 0.0012, 0.004),
    barrel: new THREE.CylinderGeometry(0.036, 0.036, 0.2, 40),
    finial: latheGeo([[0, 0], [0.036, 0], [0.03, 0.008], [0.012, 0.014], [0.014, 0.022], [0, 0.03]], 32),
    leaf: slabGeo(0.086, 0.19, 0.01, 0.002, 0.008),
    boltHead: (() => { const q = new THREE.SphereGeometry(0.009, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); q.rotateX(Math.PI / 2); return q; })(),
    makerPlate: slabGeo(0.3, 0.075, 0.005, 0.001, 0.004),
  }), []);
  const turn = ease(f, t.keys[0], t.keys[1]);
  const spin = (2 * Math.PI / 3) * ease(f, t.spin[0], t.spin[1]);   // one heavy 120° turn
  const pull = (GAP + 0.065) * ease(f, t.bolts[0], t.bolts[1]);      // the bolts withdraw fully into the door's edge
  const { x, y, w, h } = DOOR;
  return (
    <group position={[x, 0, 0]}>
      {/* the dark jamb behind the door and its gap */}
      <mesh position={[0, y, DZ - DOOR.t - 0.012]} material={M.jamb}><boxGeometry args={[w + 2 * GAP + 0.06, h + 2 * GAP + 0.06, 0.02]} /></mesh>
      {/* the heavy frame: ONE polished, chamfered steel surround, 9 cm proud of the panelling */}
      <mesh geometry={G.frame} material={M.steelFrame} position={[0, y, FRAME_FRONT - 0.08]} />
      {/* the door: 20 cm of steel, its face 1 cm proud of the frame */}
      <mesh geometry={G.door} material={M.steelDoor} position={[0, y, DZ - DOOR.t / 2]} />
      <mesh geometry={G.mould} material={M.steelFrame} position={[0, y, DZ + 0.006]} />
      <mesh geometry={G.rivets} material={M.chrome} position={[0, y, DZ - 0.002]} />
      {/* the six bolts across the side gaps, at mid-depth of the frame (they withdraw into the door's edge) */}
      {BOLT_YS.map((by, i) => [-1, 1].map((s) => (
        <mesh key={i + "_" + s} position={[s * (w / 2 + 0.045 - pull), by, DZ - 0.045]} rotation-z={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.022, 0.022, 0.09, 28]} /></mesh>
      )))}
      <Hinge M={M} G={G} y={y - h / 2 + 0.2} />
      <Hinge M={M} G={G} y={y + h / 2 - 0.2} />
      <Handle M={M} G={G} spin={spin} />
      {LOCKS.map((lx, i) => <Key key={i} M={M} G={G} x={lx} turn={turn} />)}
      {LOCKS.map((lx, i) => (
        <group key={"p" + i} position={[lx, LPLATE_Y, DZ + 0.002]}>
          <mesh geometry={G.namePlate} material={M.locks[i]} />
          {[-1, 1].map((sx) => <mesh key={sx} geometry={G.screwS} material={M.brassDk} position={[sx * 0.091, 0, 0.0025]} />)}
        </group>
      ))}
      {/* the maker's plate between the date plate and the movements */}
      <mesh geometry={G.makerPlate} material={M.maker} position={[0, (DP.y + DP.h / 2 + MC.y - MC.h / 2) / 2, DZ + 0.0015]} />
      {/* contact darkening on the door's face round every fitting (falling away from the upper-left key: below and to the right) */}
      <ShadeLayer build={(sh) => {
        const z = DZ + 0.0008, edgeB = (cx, cy, w, d, k) => sh.edge([cx + 0.01, cy, z], [1, 0, 0], [0, -1, 0], w, d, k), edgeR = (cx, cy, h, d, k) => sh.edge([cx, cy - 0.01, z], [0, 1, 0], [1, 0, 0], h, d, k);
        edgeB(0, DP.y - DP.h / 2, DP.w, 0.05, 0.5); edgeR(DP.w / 2, DP.y, DP.h, 0.04, 0.45);
        edgeB(0, MC.y - MC.h / 2, MC.w, 0.06, 0.55); edgeR(MC.w / 2, MC.y, MC.h, 0.05, 0.5);
        LOCKS.forEach((lx) => { edgeB(lx, LOCK_Y - 0.071, 0.11, 0.025, 0.45); edgeR(lx + 0.055, LOCK_Y, 0.142, 0.02, 0.4); edgeB(lx, LPLATE_Y - 0.025, 0.2, 0.018, 0.4); });
      }} />
      <mesh position={[0.02, HANDLE_Y - 0.025, DZ + 0.0008]} renderOrder={2} userData={{ noShadow: true }}><circleGeometry args={[0.15, 48]} /><meshBasicMaterial map={blobTexV()} color="#000" transparent opacity={0.4} depthWrite={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} /></mesh>
      <DatePlate M={M} f={f} t={t} />
      <Movements M={M} f={f} />
    </group>
  );
};
