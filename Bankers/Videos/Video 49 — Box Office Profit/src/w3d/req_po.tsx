// @ts-nocheck
// ★ V47 rev 2 (builder R2) — POST OFFICE (1366–1444): a SNOWY SMALL-TOWN POST OFFICE at dusk, origin RQ.postoffice. Rebuilt on Timur's
//   notes ("make the claim deadline more realistic … how the claim actually looked in real life … fix the texture of the house itself, the
//   post office sign … a lot more detailed and realistic"):
//   · a 1930s brick post office: running-bond brick with a limestone base course, limestone window surrounds with keystones, a carved
//     limestone frieze POST OFFICE cut into the stone, a dentilled stone cornice, a bronze plaque UNITED STATES POST OFFICE / MAPLE GROVE /
//     BUILT 1936 by the door, two gooseneck lamps;
//   · the big front window with an aluminium frame, a divided transom, and behind the glass the LIT LOBBY: a wall of brass P.O. box doors
//     with their numbers, the RETAIL counter and its sign, a terrazzo floor and ceiling lights;
//   · the entrance door: aluminium-framed glass, the white vinyl retail/lobby hours on the glass, a push bar, a wreath;
//   · in the window, taped inside the glass, the real printed 24 × 32 in LEGAL NOTICE (court header, the class definition, the CLAIM
//     DEADLINE band and DEC 28 / 2026, how to claim, the website and phone) — every word real, sharp;
//   · a cast-iron street clock at the curb, snow on every ledge, the sidewalk and the street, falling snow.
//   Local coords: the facade's brick face at z = 0 (the street +z).
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, Blob, T, TN, S, holeWall, planeG, mergeBoxes } from "./req_kit";
import { friezeTex, plaqueTex, hoursTex, deadlineTex, lobbyTex, POSTER as PSRC } from "./r2eq_print";
import { Wreath } from "./r2eq_parts";
import { canvasTex } from "./kit";
import { bevelBox } from "./mx";
import { Snow } from "./req_snow";

export const PWIN = { x0: -0.75, x1: 0.75, y0: 1.15, y1: 2.75 };            // the front window opening
export const POSTER = { w: 0.61, h: 0.61 * PSRC.h / PSRC.w };             // the 24 × 32 in print of the notice
export const POSTER_AT = { x: 0, top: 2.58, z: -0.062 };                    // taped inside the glass
// line positions on the poster (from its top edge, metres, at this print size)
const KS = 0.61 / PSRC.w;
export const POSTER_LINES = { band: (0.29 + 0.034) * KS, date: (0.29 + 0.122) * KS };
export const CLOCK_AT = [-1.55, 0, 1.75];
const DOORW = { x0: 1.15, x1: 2.15, y0: 0.32, y1: 2.6 };

const M = () => ({
  brick: T("red_brick_03", 1.0, { color: "#B48E80" }),
  stone: T("sandstone_blocks_04", 1.2, { color: "#DCD6CC" }),
  lime: TN("concrete_floor_worn_001", 0.8, "#BDB2A0", { rough: 0.85, ns: 0.8 }),
  snow: T("snow_02", 1.2, { color: "#EEF3FA", rough: 0.9 }),
  walk: T("concrete_pavement", 1.6, { color: "#C9D2DE" }),
  street: T("asphalt_snow", 2.0, { color: "#D6DEE8" }),
  frame: TN("Metal009", 0.4, "#8C939C", { rough: 0.35, metal: 0.85 }),
  iron: TN("Metal009", 0.3, "#14171B", { rough: 0.45, metal: 0.7 }),
  brass: TN("Metal009", 0.3, "#C2994F", { rough: 0.3, metal: 0.9, ns: 0.3 }),
  terrazzo: T("interior_tiles", 1.0, { color: "#D8CBB4" }),
  plaster: T("painted_plaster_wall", 1.4, { color: "#EADCC2" }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#C8D8EC", roughness: 0.05, transparent: true, opacity: 0.14, depthWrite: false, envMapIntensity: 1.3 }),
});

const clockFace = () => canvasTex("r2eq_clockface_v1", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#F4F1E8"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#1A1D22"; c.lineWidth = 18; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 30, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0, r0 = w / 2 - (big ? 120 : 75), r1 = w / 2 - 50;
    c.lineWidth = big ? 22 : 7; c.beginPath(); c.moveTo(w / 2 + Math.sin(a) * r0, h / 2 - Math.cos(a) * r0); c.lineTo(w / 2 + Math.sin(a) * r1, h / 2 - Math.cos(a) * r1); c.stroke();
  }
  c.fillStyle = "#1A1D22"; c.font = "700 92px serif"; c.textAlign = "center"; c.textBaseline = "middle";
  ["XII", "III", "VI", "IX"].forEach((s, i) => { const a = (i / 4) * Math.PI * 2, r = w / 2 - 200; c.fillText(s, w / 2 + Math.sin(a) * r, h / 2 - Math.cos(a) * r); });
});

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
      <group position={[0, H - R + 0.2, 0]}>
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

// a gooseneck barn lamp over the facade (arm from the wall, a shade, a warm bulb)
const Gooseneck = ({ m, p }) => {
  const arm = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.12, 0.12), new THREE.Vector3(0, 0.16, 0.3), new THREE.Vector3(0, 0.1, 0.42)]), 32, 0.012, 12), []);
  return (
    <group position={p}>
      <Cyl p={[0, 0, 0.01]} r0={0.06} h={0.02} m={m.iron} rot={[Math.PI / 2, 0, 0]} />
      <mesh geometry={arm} material={m.iron} />
      <mesh position={[0, 0.06, 0.44]} geometry={useMemo(() => new THREE.CylinderGeometry(0.03, 0.17, 0.1, 48, 1, true), [])} material={useMemo(() => { const x = m.iron.clone(); x.side = THREE.DoubleSide; return x; }, [])} />
      <mesh position={[0, 0.02, 0.44]} geometry={useMemo(() => new THREE.SphereGeometry(0.045, 24, 12), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFE0A8" toneMapped={false} /></mesh>
      <mesh position={[0, 0.115, 0.44]} geometry={useMemo(() => new THREE.CylinderGeometry(0.05, 0.12, 0.025, 32), [])} material={m.snow} />
    </group>
  );
};

export const PostOfficeSet = ({ f }) => {
  const m = useMemo(M, []);
  const frieze = friezeTex(), plaque = plaqueTex(), hours = hoursTex(), poster = deadlineTex(), lobby = lobbyTex();
  const holes = [{ x0: PWIN.x0, x1: PWIN.x1, y0: PWIN.y0, y1: PWIN.y1 }, DOORW, { x0: -2.7, x1: -1.6, y0: 1.15, y1: 2.75 }];
  const wallG = useMemo(() => holeWall(-4.5, 4.5, 0.36, 4.6, 0, 0.3, holes), []);
  const friezeM = useMemo(() => new THREE.MeshStandardMaterial({ map: frieze, bumpMap: frieze, bumpScale: 3, roughness: 0.9, normalMap: m.lime.normalMap }), [frieze]);
  const plaqueM = useMemo(() => new THREE.MeshStandardMaterial({ map: plaque, bumpMap: plaque, bumpScale: 2, roughness: 0.4, metalness: 0.75 }), [plaque]);
  const hoursM = useMemo(() => new THREE.MeshBasicMaterial({ map: hours, transparent: true, depthWrite: false, toneMapped: false, color: "#D9DEE4" }), [hours]);
  const posterM = useMemo(() => new THREE.MeshStandardMaterial({ map: poster, roughness: 0.85, emissive: "#FFFFFF", emissiveMap: poster, emissiveIntensity: 0.12 }), [poster]);
  const lobbyM = useMemo(() => new THREE.MeshBasicMaterial({ map: lobby, toneMapped: false, color: "#E6D2B0" }), [lobby]);
  const tapeM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#F3F0E6", roughness: 0.3, transparent: true, opacity: 0.55, depthWrite: false }), []);
  // stone surround of a window: jambs, a head with a keystone, a sill
  const surround = (x0, x1, y0, y1) => {
    const cx = (x0 + x1) / 2, w = x1 - x0;
    return (
      <group>
        {[x0 - 0.09, x1 + 0.09].map((x, i) => <B key={i} p={[x, (y0 + y1) / 2, 0.02]} s={[0.18, y1 - y0, 0.04]} m={m.lime} />)}
        <B p={[cx, y1 + 0.12, 0.025]} s={[w + 0.36, 0.24, 0.05]} m={m.lime} />
        <B p={[cx, y1 + 0.13, 0.055]} s={[0.16, 0.3, 0.03]} m={m.lime} />
        <B p={[cx, y0 - 0.06, 0.06]} s={[w + 0.44, 0.12, 0.16]} m={m.lime} />
        <mesh position={[cx, y0 + 0.012, 0.07]} geometry={bevelBox(w + 0.4, 0.05, 0.15, 0.02, 3)} material={m.snow} />
        <mesh position={[cx, y1 + 0.26, 0.035]} geometry={bevelBox(w + 0.34, 0.035, 0.06, 0.014, 3)} material={m.snow} />
      </group>
    );
  };
  // an aluminium storefront frame in an opening: perimeter, a transom bar, mullions; the glass
  const storefront = (x0, x1, y0, y1, bars = 1, transom = 0.32) => {
    const w = x1 - x0, cx = (x0 + x1) / 2, ty = y1 - transom;
    return (
      <group>
        <B p={[cx, y1 - 0.03, -0.08]} s={[w, 0.06, 0.1]} m={m.frame} /><B p={[cx, y0 + 0.05, -0.08]} s={[w, 0.1, 0.1]} m={m.frame} />
        <B p={[x0 + 0.03, (y0 + y1) / 2, -0.08]} s={[0.06, y1 - y0, 0.1]} m={m.frame} /><B p={[x1 - 0.03, (y0 + y1) / 2, -0.08]} s={[0.06, y1 - y0, 0.1]} m={m.frame} />
        <B p={[cx, ty, -0.08]} s={[w, 0.05, 0.1]} m={m.frame} />
        {[...Array(bars - 1)].map((_, i) => <B key={i} p={[x0 + (w * (i + 1)) / bars, (y0 + y1) / 2, -0.08]} s={[0.045, y1 - y0, 0.09]} m={m.frame} />)}
        {[-1, 1].map((s) => <B key={s} p={[cx + s * w / 6, (ty + y1) / 2, -0.08]} s={[0.03, transom, 0.08]} m={m.frame} />)}
        <mesh position={[cx, (y0 + y1) / 2, -0.045]} geometry={planeG(w - 0.06, y1 - y0 - 0.08)} material={m.glass} userData={{ noShadow: true }} renderOrder={4} />
      </group>
    );
  };
  return (
    <group>
      {/* ── facade: brick cut around the openings; limestone base course, quoins at the corners, frieze, cornice, parapet with snow */}
      <mesh geometry={wallG} material={m.brick} userData={{ noShadow: true }} />
      <B p={[0, 0.18, 0.03]} s={[9.2, 0.36, 0.36]} m={m.lime} />
      <mesh position={[0, 0.37, 0.12]} geometry={bevelBox(9.2, 0.04, 0.2, 0.015, 3)} material={m.snow} />
      <B p={[0, 3.32, 0.03]} s={[9.2, 0.06, 0.06]} m={m.lime} />
      <mesh position={[0, 3.6, 0.03]} geometry={useMemo(() => new THREE.BoxGeometry(2.2, 0.39, 0.05), [])} material={[m.lime, m.lime, m.lime, m.lime, friezeM, m.lime]} />
      <B p={[0, 3.88, 0.03]} s={[9.2, 0.06, 0.06]} m={m.lime} />
      <B p={[0, 4.55, 0.08]} s={[9.2, 0.14, 0.44]} m={m.lime} />
      <mesh geometry={useMemo(() => mergeBoxes([...Array(60)].map((_, i) => [-4.48 + i * 0.152, 4.44, 0.1, 0.07, 0.08, 0.12])), [])} material={m.lime} />
      <B p={[0, 4.66, 0.06]} s={[9.2, 0.08, 0.38]} m={m.lime} />
      <mesh position={[0, 4.73, 0.1]} geometry={bevelBox(9.1, 0.07, 0.38, 0.03, 3)} material={m.snow} />
      <mesh geometry={useMemo(() => mergeBoxes([...Array(14)].map((_, i) => [i % 2 ? -4.33 : -4.38, 0.55 + i * 0.29, 0.02, i % 2 ? 0.3 : 0.4, 0.27, 0.04])), [])} material={m.lime} />
      {/* ── the front window, surround, storefront frame, the notice taped inside, the lit lobby */}
      {surround(PWIN.x0, PWIN.x1, PWIN.y0, PWIN.y1)}
      {storefront(PWIN.x0, PWIN.x1, PWIN.y0, PWIN.y1, 1, 0.3)}
      {surround(-2.7, -1.6, 1.15, 2.75)}
      {storefront(-2.7, -1.6, 1.15, 2.75, 2, 0.3)}
      <mesh position={[POSTER_AT.x, POSTER_AT.top - POSTER.h / 2, POSTER_AT.z]} geometry={useMemo(() => new THREE.PlaneGeometry(POSTER.w, POSTER.h), [])} material={posterM} />
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b], i) => <mesh key={i} position={[POSTER_AT.x + a * (POSTER.w / 2 - 0.012), POSTER_AT.top - POSTER.h / 2 + b * (POSTER.h / 2 - 0.012), POSTER_AT.z + 0.003]} rotation={[0, 0, a * b * 0.7]} geometry={planeG(0.05, 0.018)} material={tapeM} renderOrder={2} />)}
      <mesh position={[0.35, 1.62, -2.2]} geometry={useMemo(() => new THREE.PlaneGeometry(5.2, 2.6), [])} material={lobbyM} userData={{ noShadow: true }} />
      {[-1.65, 2.35].map((x, i) => <mesh key={i} position={[x, 1.6, -1.25]} rotation={[0, i ? -Math.PI / 2 : Math.PI / 2, 0]} geometry={planeG(1.9, 2.6)} material={m.plaster} />)}
      <mesh position={[-2.15, 1.95, -0.7]} geometry={planeG(1.3, 1.7)} material={m.plaster} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.37, -1.25]} geometry={planeG(3.6, 1.9)} material={m.terrazzo} />
      <mesh position={[0.2, 2.9, -1.25]} rotation={[Math.PI / 2, 0, 0]} geometry={planeG(3.6, 1.9)} material={m.plaster} />
      {[-0.6, 0.8].map((x, i) => <mesh key={i} position={[x, 2.88, -1.2]} rotation={[Math.PI / 2, 0, 0]} geometry={planeG(0.6, 0.6)} userData={{ noShadow: true }}><meshBasicMaterial color="#FFF0D2" toneMapped={false} side={THREE.DoubleSide} /></mesh>)}
      {/* ── the entrance: stone surround, glass door with the hours vinyl, push bar, wreath, stone step */}
      {surround(DOORW.x0, DOORW.x1, 0.4, DOORW.y1)}
      <B p={[1.65, (DOORW.y0 + DOORW.y1) / 2, -0.09]} s={[1.0, DOORW.y1 - DOORW.y0, 0.05]} m={m.frame} />
      <mesh position={[1.65, 1.5, -0.062]} geometry={planeG(0.78, 1.75)} material={m.glass} userData={{ noShadow: true }} renderOrder={4} />
      <mesh position={[1.65, 1.62, -0.058]} geometry={useMemo(() => new THREE.PlaneGeometry(0.42, 0.51), [])} material={hoursM} renderOrder={5} />
      <B p={[1.65, 0.46, -0.06]} s={[0.78, 0.2, 0.012]} m={m.frame} />
      <B p={[1.65, 1.12, -0.03]} s={[0.7, 0.035, 0.035]} m={m.frame} />
      {[-0.3, 0.3].map((x, i) => <B key={i} p={[1.65 + x, 1.12, -0.05]} s={[0.025, 0.025, 0.04]} m={m.frame} />)}
      <Wreath p={[1.65, 2.25, -0.02]} R={0.18} />
      <B p={[1.65, 0.21, 0.3]} s={[1.4, 0.12, 0.6]} m={m.lime} />
      <mesh position={[1.65, 0.29, 0.32]} geometry={bevelBox(1.36, 0.04, 0.54, 0.015, 3)} material={m.snow} />
      <mesh position={[2.6, 1.55, 0.012]} geometry={bevelBox(0.36, 0.24, 0.02, 0.004, 2)} material={m.brass} />
      <mesh position={[2.6, 1.55, 0.023]} geometry={useMemo(() => new THREE.PlaneGeometry(0.34, 0.226), [])} material={plaqueM} />
      <Gooseneck m={m} p={[-1.05, 3.05, 0]} />
      <Gooseneck m={m} p={[1.05, 3.05, 0]} />
      {/* ── sidewalk, curb, snow banks, the street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 2.6]} geometry={planeG(20, 5.2)} material={m.walk} />
      <B p={[0, -0.06, 5.25]} s={[20, 0.15, 0.2]} m={m.lime} />
      <mesh position={[0, 0.05, 5.0]} geometry={bevelBox(20, 0.25, 0.8, 0.1, 3)} material={m.snow} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.13, 14]} geometry={planeG(30, 18)} material={m.street} />
      <mesh position={[0, 0.03, 0.42]} geometry={bevelBox(9.2, 0.06, 0.4, 0.025, 3)} material={m.snow} />
      <StreetClock m={m} p={CLOCK_AT} />
      <Snow f={f} box={{ c: [0, 3.5, 4.5], s: [10, 7, 9] }} n={7000} size={0.06} opacity={0.8} />
    </group>
  );
};
