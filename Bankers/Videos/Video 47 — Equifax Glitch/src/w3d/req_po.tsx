// @ts-nocheck
// ★ V47 builder R — POST OFFICE (1366–1444): a SNOWY SMALL-TOWN POST OFFICE at dusk, origin RQ.postoffice. A brick facade (soldier-course
//   lintels, a stone base course, a stone cornice), the raised-letter POST OFFICE sign on a stone band over the big front window, the
//   entrance door beside it (a wreath, a brass push plate), the lobby lit warm behind the glass (P.O. box wall, the counter — blurred),
//   wall sconces, snow on the sills, the cornice and the sidewalk, a cast-iron STREET CLOCK on a post at the curb, falling snow.
//   In the window, taped inside the glass: the printed notice CLAIM DEADLINE / DEC 28.
//   Local coords: the facade's brick face at z = 0 (the street +z).
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, Blob, T, TN, S, holeWall, planeG, mergeBoxes } from "./req_kit";
import { poSignTex, deadlineTex, poInteriorTex, POSTER } from "./req_print";
import { canvasTex } from "./kit";
import { bevelBox } from "./mx";
import { Snow } from "./req_snow";

export const PWIN = { x0: -0.7, x1: 0.7, y0: 1.2, y1: 2.68 };            // the front window opening
export const POSTER_AT = { x: 0, top: 2.6, z: -0.07 };                   // the notice, taped inside the glass
export const PO_SIGN = { y: 2.98, w: 1.0, h: 0.26 };
export const CLOCK_AT = [-1.45, 0, 1.55];

const M = () => ({
  brick: T("red_brick_03", 1.0, { color: "#B49384" }),
  stone: T("sandstone_blocks_04", 1.2, { color: "#D9D4CC" }),
  snow: T("snow_02", 1.2, { color: "#EEF3FA", rough: 0.9 }),
  walk: T("asphalt_snow", 2.0, { color: "#D6DEE8" }),
  frame: TN("Metal009", 0.4, "#21262D", { rough: 0.4, metal: 0.6 }),
  iron: TN("Metal009", 0.3, "#14171B", { rough: 0.45, metal: 0.7 }),
  brass: S("#C9A45C", 0.3, 0.9),
  door: TN("painted_plaster_wall", 1, "#173457", { rough: 0.42, ns: 0.3 }),
});

const clockFace = () => canvasTex("req_clockface_v1", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#F4F1E8"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#1A1D22"; c.lineWidth = 18; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 30, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0, r0 = w / 2 - (big ? 120 : 75), r1 = w / 2 - 50;
    c.lineWidth = big ? 22 : 7; c.beginPath(); c.moveTo(w / 2 + Math.sin(a) * r0, h / 2 - Math.cos(a) * r0); c.lineTo(w / 2 + Math.sin(a) * r1, h / 2 - Math.cos(a) * r1); c.stroke();
  }
});

// the street clock: a fluted cast-iron post on a stepped base, a two-faced round head with a bezel, hands at 4:38, a finial
const StreetClock = ({ m, p }) => {
  const face = clockFace();
  const faceM = useMemo(() => new THREE.MeshStandardMaterial({ map: face, roughness: 0.5, emissive: "#FFF3D8", emissiveMap: face, emissiveIntensity: 0.55 }), [face]);
  const flutes = useMemo(() => mergeBoxes([...Array(12)].map((_, i) => { const a = (i / 12) * Math.PI * 2; return [Math.cos(a) * 0.072, 1.4, Math.sin(a) * 0.072, 0.02, 2.0, 0.02]; })), []);
  const H = 3.05, R = 0.3;
  const hand = (len, wid, ang, z) => <B p={[Math.sin(ang) * len / 2, Math.cos(ang) * len / 2, z]} s={[wid, len, 0.006]} m={m.iron} r={[0, 0, -ang]} />;
  return (
    <group position={p}>
      <Cyl p={[0, 0.12, 0]} r0={0.26} r1={0.3} h={0.24} m={m.iron} />
      <Cyl p={[0, 0.36, 0]} r0={0.17} r1={0.22} h={0.24} m={m.iron} />
      <Cyl p={[0, 1.4, 0]} r0={0.075} r1={0.09} h={2.1} m={m.iron} />
      <mesh geometry={flutes} material={m.iron} />
      <Cyl p={[0, 2.5, 0]} r0={0.12} r1={0.08} h={0.12} m={m.iron} />
      <Cyl p={[0, 2.62, 0]} r0={0.06} r1={0.12} h={0.14} m={m.iron} />
      <group position={[0, H - R + 0.25 - 0.05, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} geometry={useMemo(() => new THREE.CylinderGeometry(R + 0.04, R + 0.04, 0.16, 64), [])} material={m.iron} />
        {[1, -1].map((s) => <group key={s} rotation={[0, s > 0 ? 0 : Math.PI, 0]}>
          <mesh position={[0, 0, 0.081]} geometry={useMemo(() => new THREE.CircleGeometry(R, 64), [])} material={faceM} />
          <mesh position={[0, 0, 0.085]} geometry={useMemo(() => new THREE.TorusGeometry(R + 0.01, 0.022, 16, 64), [])} material={m.brass} />
          <group position={[0, 0, 0.09]}>{hand(0.17, 0.022, (4 + 38 / 60) / 12 * Math.PI * 2, 0)}{hand(0.25, 0.014, (38 / 60) * Math.PI * 2, 0.006)}</group>
          <mesh position={[0, 0, 0.1]} geometry={useMemo(() => new THREE.SphereGeometry(0.012, 16, 12), [])} material={m.brass} />
        </group>)}
        <mesh position={[0, R + 0.08, 0]} geometry={useMemo(() => new THREE.SphereGeometry(0.06, 24, 16), [])} material={m.iron} />
        <mesh position={[0, R + 0.17, 0]} geometry={useMemo(() => new THREE.ConeGeometry(0.035, 0.14, 24), [])} material={m.brass} />
        <mesh position={[0, R + 0.045, 0]} scale={[1, 0.45, 0.45]} geometry={useMemo(() => new THREE.SphereGeometry(0.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), [])} material={m.snow} />
      </group>
      <Blob p={[0, 0.012, 0]} w={0.9} d={0.9} k={0.4} />
      <mesh position={[0, 0.25, 0]} scale={[1, 0.25, 1]} geometry={useMemo(() => new THREE.SphereGeometry(0.31, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), [])} material={m.snow} />
    </group>
  );
};

const Wreath = ({ p, r = 0.22 }) => {
  const g = useMemo(() => new THREE.TorusGeometry(r, 0.06, 12, 48), [r]);
  const sprays = useMemo(() => {
    const n = 300, cg = new THREE.ConeGeometry(0.02, 0.1, 5); cg.rotateX(Math.PI / 2);
    const o = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ color: "#2C4A30", roughness: 0.85 }), n), mm = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; mm.compose(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0.03 + 0.04 * ((i * 37) % 7) / 7), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.4 * Math.sin(i), 0.4 * Math.cos(i * 1.7), a * 9)), new THREE.Vector3(1, 1, 1)); o.setMatrixAt(i, mm); }
    return o;
  }, [r]);
  return (
    <group position={p}>
      <mesh geometry={g} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#1F3524", roughness: 0.9 }), [])} />
      <primitive object={sprays} />
      <B p={[0, -r, 0.08]} s={[0.12, 0.07, 0.03]} m={S("#EFE4CC", 0.55)} />
    </group>
  );
};

export const PostOfficeSet = ({ f }) => {
  const m = useMemo(M, []);
  const sign = poSignTex(), poster = deadlineTex(), inside = poInteriorTex();
  const holes = [{ x0: PWIN.x0, x1: PWIN.x1, y0: PWIN.y0, y1: PWIN.y1 }, { x0: 1.1, x1: 2.1, y0: 0.32, y1: 2.6 }, { x0: -2.6, x1: -1.5, y0: 1.2, y1: 2.68 }];
  const wallG = useMemo(() => holeWall(-4.5, 4.5, 0.3, 4.6, 0, 0.3, holes), []);
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#C8D8EC", roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 1.3 }), []);
  const signM = useMemo(() => new THREE.MeshStandardMaterial({ map: sign, roughness: 0.5, metalness: 0.1 }), [sign]);
  const posterM = useMemo(() => new THREE.MeshStandardMaterial({ map: poster, roughness: 0.85, emissive: "#3A2E1C", emissiveIntensity: 0.15 }), [poster]);
  const inM = useMemo(() => new THREE.MeshBasicMaterial({ map: inside, toneMapped: false, color: "#E2C79F" }), [inside]);
  const winFrame = (x0, x1, y0, y1, bars = 1) => {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    return (
      <group>
        <B p={[cx, y1 - 0.04, -0.06]} s={[w, 0.08, 0.08]} m={m.frame} /><B p={[cx, y0 + 0.05, -0.06]} s={[w, 0.1, 0.08]} m={m.frame} />
        <B p={[x0 + 0.04, (y0 + y1) / 2, -0.06]} s={[0.08, y1 - y0, 0.08]} m={m.frame} /><B p={[x1 - 0.04, (y0 + y1) / 2, -0.06]} s={[0.08, y1 - y0, 0.08]} m={m.frame} />
        {bars > 1 && [...Array(bars - 1)].map((_, i) => <B key={i} p={[x0 + (w * (i + 1)) / bars, (y0 + y1) / 2, -0.06]} s={[0.04, y1 - y0, 0.06]} m={m.frame} />)}
        <mesh position={[cx, (y0 + y1) / 2, -0.035]} geometry={planeG(w - 0.08, y1 - y0 - 0.1)} material={glass} userData={{ noShadow: true }} renderOrder={3} />
        {/* stone sill with snow, soldier-course lintel */}
        <B p={[cx, y0 - 0.05, 0.06]} s={[w + 0.2, 0.1, 0.18]} m={m.stone} />
        <mesh position={[cx, y0 + 0.02, 0.07]} geometry={bevelBox(w + 0.16, 0.05, 0.16, 0.02, 3)} material={m.snow} />
        <B p={[cx, y1 + 0.12, 0.012]} s={[w + 0.16, 0.24, 0.024]} m={m.brick} />
      </group>
    );
  };
  const sconce = (x) => (
    <group position={[x, 2.35, 0]}>
      <B p={[0, 0, 0.015]} s={[0.12, 0.2, 0.03]} m={m.iron} />
      <B p={[0, 0, 0.09]} s={[0.03, 0.03, 0.14]} m={m.iron} />
      <mesh position={[0, -0.02, 0.18]} geometry={useMemo(() => new THREE.CylinderGeometry(0.07, 0.05, 0.2, 24), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFD39A" toneMapped={false} /></mesh>
      <mesh position={[0, 0.09, 0.18]} geometry={useMemo(() => new THREE.ConeGeometry(0.1, 0.06, 24), [])} material={m.iron} />
    </group>
  );
  return (
    <group>
      {/* facade: brick wall cut around the window, the door and a second window; a stone base course and cornice; a parapet with snow */}
      <mesh geometry={wallG} material={m.brick} userData={{ noShadow: true }} />
      <mesh geometry={useMemo(() => mergeBoxes([[0, 0.16, 0.0, 9.2, 0.32, 0.3]]), [])} material={m.stone} />
      <B p={[0, 4.66, 0.06]} s={[9.2, 0.16, 0.42]} m={m.stone} />
      <B p={[0, 4.55, 0.03]} s={[9.1, 0.08, 0.36]} m={m.stone} />
      <mesh position={[0, 4.77, 0.08]} geometry={bevelBox(9.1, 0.07, 0.38, 0.03, 3)} material={m.snow} />
      {/* the sign band: stone, the printed raised-letter board */}
      <B p={[0, PO_SIGN.y, 0.03]} s={[PO_SIGN.w + 0.24, PO_SIGN.h + 0.14, 0.06]} m={m.stone} />
      <mesh position={[0, PO_SIGN.y, 0.066]} geometry={useMemo(() => new THREE.BoxGeometry(PO_SIGN.w, PO_SIGN.h, 0.012), [])} material={[m.frame, m.frame, m.frame, m.frame, signM, m.frame]} />
      <mesh position={[0, PO_SIGN.y + PO_SIGN.h / 2 + 0.085, 0.05]} geometry={bevelBox(PO_SIGN.w + 0.22, 0.04, 0.1, 0.015, 3)} material={m.snow} />
      {winFrame(PWIN.x0, PWIN.x1, PWIN.y0, PWIN.y1)}
      {winFrame(-2.6, -1.5, 1.2, 2.68, 2)}
      {/* the notice taped inside the window glass (tape strips at its corners) */}
      <mesh position={[POSTER_AT.x, POSTER_AT.top - POSTER.h / 2, POSTER_AT.z]} geometry={planeG(POSTER.w, POSTER.h)} material={posterM} />
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b], i) => <mesh key={i} position={[POSTER_AT.x + a * (POSTER.w / 2 - 0.01), POSTER_AT.top - POSTER.h / 2 + b * (POSTER.h / 2 - 0.01), POSTER_AT.z + 0.002]} rotation={[0, 0, a * b * 0.7]} geometry={planeG(0.07, 0.025)} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#EDE7D3", roughness: 0.4, transparent: true, opacity: 0.85, depthWrite: false }), [])} renderOrder={2} />)}
      {/* the lit lobby behind the glass */}
      <mesh position={[0, 1.9, -1.6]} geometry={planeG(6, 3)} material={inM} userData={{ noShadow: true }} />
      {/* the entrance door: aluminium-framed glass door, a brass push plate, a wreath, a transom, a stone step with snow */}
      <B p={[1.6, 1.47, -0.08]} s={[0.98, 2.3, 0.05]} m={m.frame} />
      <mesh position={[1.6, 1.6, -0.05]} geometry={planeG(0.78, 1.7)} material={glass} userData={{ noShadow: true }} renderOrder={3} />
      <B p={[1.6, 0.48, -0.05]} s={[0.78, 0.22, 0.012]} m={m.frame} />
      <B p={[1.25, 1.35, -0.045]} s={[0.07, 0.3, 0.01]} m={m.brass} />
      <Wreath p={[1.6, 2.05, -0.02]} />
      <B p={[1.6, 0.21, 0.25]} s={[1.3, 0.12, 0.5]} m={m.stone} />
      <mesh position={[1.6, 0.29, 0.25]} geometry={bevelBox(1.26, 0.04, 0.46, 0.015, 3)} material={m.snow} />
      {sconce(-0.98)}
      {sconce(0.98)}
      {/* sidewalk, snow banks at the curb, the street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 2.6]} geometry={planeG(20, 5.2)} material={m.walk} />
      <mesh position={[0, 0.05, 5.0]} geometry={bevelBox(20, 0.25, 0.8, 0.1, 3)} material={m.snow} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 14]} geometry={planeG(30, 18)} material={m.snow} />
      <mesh position={[0, 0.03, 0.25]} geometry={bevelBox(9.2, 0.08, 0.5, 0.03, 3)} material={m.snow} />
      <StreetClock m={m} p={CLOCK_AT} />
      <Snow f={f} box={{ c: [0, 3.5, 4.5], s: [10, 7, 9] }} n={7000} size={0.06} opacity={0.8} />
    </group>
  );
};
