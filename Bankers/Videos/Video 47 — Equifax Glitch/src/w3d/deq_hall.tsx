// @ts-nocheck
// ★ V47 builder D — PLACE 3 (origin [800, 0, 300]): A HYPERSCALE DATA HALL. Five cold aisles of 42U racks (600 racks, 60 per row,
//   36 m long), a polished concrete floor, a dark metal-deck ceiling on steel beams 6.5 m up, linear LED fixtures over every cold aisle,
//   wire ladder trays and yellow fibre raceways above the rows, sliding containment doors at the aisle ends (open), and a ceiling-hung
//   aisle display. Our aisle (x = 0) carries the status LEDs (1,920 instanced, colour per frame, deterministic from f):
//   · a brightness WAVE runs down the aisle on "calculation" (waveA → waveB);
//   · the REQUEST: from "lender" a tight bright band of LEDs travels down both rows TOWARD the camera (reqA → reqB).
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, rnd, ease, clamp01 } from "./kit";
import { bevelBox } from "./mx";
import { pbr, grain } from "./deq_pbr";
import { B, P } from "./deq_parts";
import { rackFront, rackBack, aisleDisplay } from "./deq_tex";

export const N_RACK = 60, RW = 0.6, RD = 1.2, RH = 2.2, AISLE_PITCH = 6.6, Z_END = -N_RACK * RW;
export const SIGN = { y: 3.25, z: -14, w: 1.6, h: 0.9 };
const AISLES = [-2, -1, 0, 1, 2];
const once = {};
const mats = () => once.m ?? (once.m = {
  floor: pbr("concrete_floor_02", [34 / 3, 52 / 3], { color: "#9097A0", rough: 0.42, env: 1.0 }),
  deck: new THREE.MeshBasicMaterial({ color: "#161B22" }),   // the painted-black deck (lit materials read pale grey here under the house env)
  duct: grain("Metal009", [6, 1], "#6E767F", { rough: 0.45, metal: 0.6, env: 0.25 }),
  beam: std("#1E232A", 0.7, 0.2, { envMapIntensity: 0.05 }),
  rack: grain("Metal009", [1, 3], "#14171B", { rough: 0.5, metal: 0.55 }),
  ladder: std("#3A4048", 0.55, 0.5, { envMapIntensity: 0.08 }),
  fibre: std("#E3B92B", 0.5, 0.05),
  bundle: std("#1B1E23", 0.7, 0.05),
  xtray: std("#202429", 0.8, 0.3, { envMapIntensity: 0.05 }),   // the cross ladders sit 1 m over the aisle lights: kept dark
  strip: new THREE.MeshBasicMaterial({ color: "#EAF2FF", toneMapped: false }),
  glass: new THREE.MeshStandardMaterial({ color: "#D6E4F2", roughness: 0.05, transparent: true, opacity: 0.18, depthWrite: false, envMapIntensity: 1.2 }),
  alu: grain("Metal009", [1, 4], "#8C939C", { rough: 0.5, metal: 0.7, env: 0.22 }),   // the door tracks blew out to white at full env
  wall: pbr("concrete_slab_wall", [12, 3], { color: "#5E6672", rough: 1 }),
});
// every rack of the hall: (aisle c, side s, index i) → its centre and the way its front faces
const RACKS = (() => {
  const out = [];
  for (const c of AISLES) for (const s of [-1, 1]) for (let i = 0; i < N_RACK; i++) out.push({ c, s, i, x: c * AISLE_PITCH + s * (0.9 + RD / 2), z: -RW / 2 - i * RW, v: (i * 7 + (s > 0 ? 3 : 0) + c * 5 + 20) % 4 });
  return out;
})();
const Racks = () => {
  const m = mats();
  const bodies = useMemo(() => {
    const im = new THREE.InstancedMesh(bevelBox(RD, RH, RW - 0.008, 0.006, 2), m.rack, RACKS.length), M = new THREE.Matrix4();
    RACKS.forEach((r, k) => { M.makeTranslation(r.x, RH / 2, r.z); im.setMatrixAt(k, M); });
    im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im;
  }, []);
  const fronts = useMemo(() => [0, 1, 2, 3].map((v) => {
    const list = RACKS.filter((r) => r.v === v);
    const mt = new THREE.MeshStandardMaterial({ map: rackFront(v), roughness: 0.55, metalness: 0.3, emissive: "#FFFFFF", emissiveMap: rackFront(v), emissiveIntensity: 0.05 });
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(RW - 0.03, RH - 0.06), mt, list.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1);
    list.forEach((r, k) => { Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r.s > 0 ? -Math.PI / 2 : Math.PI / 2); M.compose(new THREE.Vector3(r.c * AISLE_PITCH + r.s * (0.9 - 0.004), RH / 2 + 0.01, r.z), Q, S); im.setMatrixAt(k, M); });
    im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im;
  }), []);
  const backs = useMemo(() => {
    const mt = new THREE.MeshStandardMaterial({ map: rackBack(), roughness: 0.6 });
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(RW - 0.03, RH - 0.06), mt, RACKS.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1);
    RACKS.forEach((r, k) => { Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r.s > 0 ? Math.PI / 2 : -Math.PI / 2); M.compose(new THREE.Vector3(r.c * AISLE_PITCH + r.s * (0.9 + RD + 0.004), RH / 2 + 0.01, r.z), Q, S); im.setMatrixAt(k, M); });
    im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im;
  }, []);
  return <group><primitive object={bodies} />{fronts.map((o, i) => <primitive key={i} object={o} />)}<primitive object={backs} /></group>;
};
// the status LEDs on our aisle's rack fronts: 16 per rack (two columns of 8 down the server faces)
const LEDS = (() => {
  const out = [];
  for (const s of [-1, 1]) for (let i = 0; i < N_RACK; i++) for (let k = 0; k < 16; k++) {
    const y = 0.25 + (k % 8) * 0.23 + 0.05 * rnd(i * 3 + k), zz = -RW / 2 - i * RW + (k < 8 ? -0.12 : 0.13) + 0.04 * (rnd(i * 7 + k) - 0.5);
    out.push({ s, i, x: s * (0.9 - 0.007), y, z: zz, seed: rnd(s * 991 + i * 37.1 + k * 5.3), kind: rnd(i * 13 + k * 3.7 + s) });
  }
  return out;
})();
const ledColor = (L, f, T, c) => {
  // base: most LEDs steady blue-white, some green, a few amber; each blinks on its own period (pure function of f)
  const per = 6 + Math.floor(L.seed * 22), on = rnd(L.seed * 1000 + Math.floor((f + L.seed * 50) / per)) > 0.28;
  let r, g, b;
  if (L.kind < 0.62) { r = 0.45; g = 0.72; b = 1.0; } else if (L.kind < 0.93) { r = 0.3; g = 1.0; b = 0.55; } else { r = 1.0; g = 0.72; b = 0.25; }
  let k = on ? 1.0 : 0.15;
  // the wave on "calculation": a 3-m band of brightness running from the aisle mouth to its end
  const wz = -ease(f, T.waveA, T.waveB) * (-Z_END + 6) + 2;
  if (f >= T.waveA && f <= T.waveB + 6) { const d = (L.z - wz) / 2.2; k += 3.0 * Math.exp(-d * d); }
  // the request: a tight band coming TOWARD the camera
  if (f >= T.reqA) { const rz = Z_END - 2 + ease(f, T.reqA, T.reqB) * (-Z_END + 4); const d = (L.z - rz) / 0.7; const q = Math.exp(-d * d); k += 3.2 * q; r += 0.6 * q; g += 0.4 * q; }
  c.setRGB(r * k, g * k, b * k);
};
const Leds = ({ f, T }) => {
  const im = useMemo(() => {
    const o = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.02, 0.014), new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false }), LEDS.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1);
    LEDS.forEach((L, k) => { Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), L.s > 0 ? -Math.PI / 2 : Math.PI / 2); M.compose(new THREE.Vector3(L.x, L.y, L.z), Q, S); o.setMatrixAt(k, M); o.setColorAt(k, new THREE.Color(1, 1, 1)); });
    o.instanceMatrix.needsUpdate = true; o.frustumCulled = false; o.userData.noShadow = true; return o;
  }, []);
  const c = useMemo(() => new THREE.Color(), []);
  LEDS.forEach((L, k) => { ledColor(L, f, T, c); im.setColorAt(k, c); });
  im.instanceColor.needsUpdate = true;
  return <primitive object={im} />;
};
// the request's light: a soft glow riding the band down the aisle (two sprites on the two rows) + a moving point light on the floor
import { Glow } from "./kit";
const Request = ({ f, T }) => {
  if (f < T.reqA) return null;
  const rz = Z_END - 2 + ease(f, T.reqA, T.reqB) * (-Z_END + 4);
  const o = clamp01((f - T.reqA) / 6);
  return (
    <group>
      {[-1, 1].map((s) => <Glow key={s} position={[s * 0.86, 1.2, rz]} size={1.1} color="#BFE0FF" opacity={0.55 * o} />)}
      <pointLight position={[0, 1.3, rz]} color="#BFE0FF" intensity={2.5 * o} distance={4} decay={2} />
    </group>
  );
};
// the rungs of every ladder tray over the rows (wire ladders are open: from below you see rungs and the dark cable bundle on them)
const Rungs = () => {
  const m = mats();
  const im = useMemo(() => {
    const pos = [];
    for (const c of AISLES) for (const s of [-1, 1]) for (let z = -0.15; z > Z_END; z -= 0.3) pos.push([c * AISLE_PITCH + s * 1.5, 2.625, z]);
    const o = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 0.025, 0.025), m.ladder, pos.length), M = new THREE.Matrix4();
    pos.forEach((q, i) => o.setMatrixAt(i, M.makeTranslation(q[0], q[1], q[2])));
    o.instanceMatrix.needsUpdate = true; o.userData.noShadow = true; return o;
  }, []);
  return <primitive object={im} />;
};
const Shell = () => {
  const m = mats();
  const beams = []; for (let z = 4; z > -44; z -= 6) beams.push(z);
  return (
    <group>
      <P w={34} h={52} p={[0, 0, -19]} r={[-Math.PI / 2, 0, 0]} m={m.floor} />
      <P w={34} h={52} p={[0, 6.5, -19]} r={[Math.PI / 2, 0, 0]} m={m.deck} ns />
      <P w={34} h={6.5} p={[0, 3.25, -45]} m={m.wall} ns />
      <P w={34} h={6.5} p={[0, 3.25, 7]} r={[0, Math.PI, 0]} m={m.wall} ns />
      {beams.map((z) => <B key={z} s={[34, 0.45, 0.22]} p={[0, 6.2, z]} m={m.beam} ns />)}
      {/* cross trays every 6 m (cable ladders spanning the rows) */}
      <Rungs />
      {beams.map((z) => <B key={"t" + z} s={[34, 0.05, 0.4]} p={[0, 4.6, z - 3]} m={m.xtray} ns />)}
      {AISLES.map((c) => (
        <group key={c} position={[c * AISLE_PITCH, 0, 0]}>
          {/* the LED line over the cold aisle */}
          <B s={[0.12, 0.06, -Z_END]} p={[0, 4.2, Z_END / 2]} m={std("#2A2F36", 0.5, 0.4)} ns />
          <P w={0.09} h={-Z_END} p={[0, 4.168, Z_END / 2]} r={[Math.PI / 2, 0, 0]} m={m.strip} ns />
          {/* ladder trays and the yellow fibre raceway over each row */}
          {[-1, 1].map((s) => (
            <group key={s}>
              <B s={[0.3, 0.07, -Z_END]} p={[s * 1.5, 2.68, Z_END / 2]} m={m.bundle} />
              <B s={[0.03, 0.08, -Z_END]} p={[s * 1.5 - 0.22, 2.66, Z_END / 2]} m={m.ladder} />
              <B s={[0.03, 0.08, -Z_END]} p={[s * 1.5 + 0.22, 2.66, Z_END / 2]} m={m.ladder} />
              <B s={[0.15, 0.1, -Z_END]} p={[s * 1.2, 2.4, Z_END / 2]} m={m.fibre} bev={0.012} />
              {/* the round supply duct over the hot aisle beyond this row */}
              <mesh position={[s * 3.3, 5.3, Z_END / 2]} rotation={[Math.PI / 2, 0, 0]} material={m.duct}><cylinderGeometry args={[0.32, 0.32, -Z_END, 48, 1, true]} /></mesh>
            </group>
          ))}
          {/* the aisle-end sliding doors, slid open (two leaves parked over the end racks) */}
          <B s={[1.9, 0.12, 0.1]} p={[0, 2.3, 0.15]} m={m.alu} />
          {[-1, 1].map((s) => (
            <group key={"d" + s}>
              <B s={[0.05, 2.28, 0.06]} p={[s * 0.93, 1.14, 0.15]} m={m.alu} />
              <mesh position={[s * 1.35, 1.17, 0.24]} material={m.glass} userData={{ noShadow: true }}><boxGeometry args={[0.85, 2.15, 0.012]} /></mesh>
              <B s={[0.85, 0.04, 0.03]} p={[s * 1.35, 2.25, 0.24]} m={m.alu} />
            </group>
          ))}
        </group>
      ))}
      {/* the hanging rods of our aisle's display */}
      {[-0.9, 0.9].map((x) => <mesh key={x} position={[x, (SIGN.y + SIGN.h / 2 + 6.5) / 2, SIGN.z]} material={m.alu}><cylinderGeometry args={[0.012, 0.012, 6.5 - SIGN.y - SIGN.h / 2, 16]} /></mesh>)}
    </group>
  );
};
export const AisleDisplay = ({ q }) => {
  const mt = useMemo(() => [0, 1, 2, 3, 4, 5, 6].map((i) => new THREE.MeshBasicMaterial({ map: aisleDisplay(i / 6), toneMapped: false })), []);
  return (
    <group position={[0, SIGN.y, SIGN.z]}>
      <B s={[SIGN.w + 0.08, SIGN.h + 0.08, 0.07]} p={[0, 0, -0.04]} m={std("#0D0F12", 0.4, 0.3)} bev={0.01} />
      <mesh position={[0, 0, 0.0]} material={mt[Math.round(q * 6)]}><planeGeometry args={[SIGN.w, SIGN.h]} /></mesh>
    </group>
  );
};
export const HallSet = ({ f, T }) => (
  <group>
    <Shell />
    <Racks />
    <Leds f={f} T={T} />
    <Request f={f} T={T} />
    <AisleDisplay q={Math.round(ease(f, T.every, T.every + 6) * 6) / 6} />
  </group>
);
export const HallLights = () => (
  <group>
    {[-2, -10, -18, -26, -34].map((z) => <pointLight key={z} position={[0, 3.6, z]} color="#E2ECFF" intensity={7} distance={9} decay={2} />)}
    {[-6.6, 6.6].map((x) => <pointLight key={x} position={[x, 3.9, -12]} color="#E2ECFF" intensity={8} distance={14} decay={2} />)}
  </group>
);
