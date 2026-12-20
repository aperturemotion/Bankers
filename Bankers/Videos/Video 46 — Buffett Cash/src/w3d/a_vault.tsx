// @ts-nocheck
// ★ V41 builder A — THE CALENDAR VAULT (hook + line share it, origin [0,0,0]). A foundation's marble vault / loading bay at night:
//   a polished dark marble floor, steel-blue painted walls over a dark marble dado, a wide steel dock door in the back wall (z = 0) with the
//   loading dock beyond (cool blue light, blue fog — never a white glow), warm brass sconces (the only warm light), a steel roller track
//   from the vault floor out through the door. The day calendar hangs on the wall ABOVE the door (a_calendar.tsx).
//   Walls/ceiling never cast (userData.noShadow) so the key from the upper left reaches in; they RECEIVE the key's shadow.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, Glow } from "./kit";
import { ShadeLayer } from "./a_shade";

export const ROOM = { x0: -7, x1: 7, z1: 9, h: 5.4, dado: 1.05 };
export const DOOR = { x0: -1.1, x1: 1.1, h: 2.3 };
export const TRACK = { x: 0.66, z0: 2.3, z1: -4.6, rollY: 0.045, rollR: 0.03, pitch: 0.115 };
export const TRACK_TOP = TRACK.rollY + TRACK.rollR;   // 0.075: what the pallet rides on

const tiled = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
// ── textures ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// polished dark marble: 2 × 2 slabs per texture tile, blue-black ground, pale veins, fine joints
const marbleDraw = (base, vein, seed) => (c, w, h) => {
  const n = 2, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = rnd(seed + i * 7 + j * 13);
    const g = c.createLinearGradient(i * s, j * s, (i + 1) * s, (j + 1) * s);
    g.addColorStop(0, `hsl(${base[0]}, ${base[1]}%, ${base[2] + k * 3}%)`); g.addColorStop(1, `hsl(${base[0]}, ${base[1]}%, ${base[2] - 2 + k * 3}%)`);
    c.fillStyle = g; c.fillRect(i * s, j * s, s, s);
    for (let v = 0; v < 11; v++) {
      const r0 = seed * 31 + i * 100 + j * 31 + v * 7;
      c.strokeStyle = `rgba(${vein},${0.05 + rnd(r0) * 0.2})`; c.lineWidth = 0.6 + rnd(r0 + 1) * 2.4;
      c.beginPath(); let x = i * s + rnd(r0 + 2) * s, y = j * s + rnd(r0 + 3) * s; c.moveTo(x, y);
      const a = rnd(r0 + 4) * Math.PI * 2;
      for (let q = 0; q < 34; q++) { x += Math.cos(a + (rnd(r0 + q * 3) - 0.5) * 1.4) * 14; y += Math.sin(a + (rnd(r0 + q * 5) - 0.5) * 1.4) * 14; c.lineTo(x, y); }
      c.stroke();
    }
  }
  for (let i = 0; i < 40000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : vein},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "rgba(0,0,0,0.55)"; for (let i = 0; i <= n; i++) { c.fillRect(i * s - 2, 0, 4, h); c.fillRect(0, i * s - 2, w, 4); }
};
export const floorTex = () => canvasTex("a41_floor", 1024, 1024, marbleDraw([216, 20, 19], "170,188,215", 3));
const dadoTex = () => canvasTex("a41_dado", 1024, 1024, marbleDraw([214, 18, 16], "170,185,210", 11));
// steel-blue painted wall: big panels with joints, faint roller texture
const wallTex = () => canvasTex("a41_wall", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#2E4A70"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "10,20,40" : "160,185,220"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 3, 2); }
  for (let i = 0; i < 40; i++) { const y = rnd(i + 500) * h; c.fillStyle = `rgba(0,0,0,${0.006 + rnd(i + 501) * 0.01})`; c.fillRect(0, y, w, 6 + rnd(i + 502) * 20); }
  c.fillStyle = "rgba(8,16,30,0.6)"; c.fillRect(0, 0, w, 4); c.fillRect(0, 0, 4, h);       // panel joints (1.2 m panels)
  c.fillStyle = "rgba(170,195,230,0.18)"; c.fillRect(0, 5, w, 2); c.fillRect(5, 0, 2, h);
});
const concreteTex = () => canvasTex("a41_conc", 512, 512, (c, w, h) => {
  c.fillStyle = "#3A4656"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,210,230"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "rgba(0,0,0,0.4)"; c.fillRect(0, 0, w, 3);
});
// brushed steel (door slats, rails): fine horizontal brushing
export const brushedTex = () => canvasTex("a41_brushed", 512, 512, (c, w, h) => {
  c.fillStyle = "#8A9AB0"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "40,50,65" : "230,238,250"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(0, rnd(i + 2) * h, w, 1); }
});
const glowStripTex = () => canvasTex("a41_dock", 16, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0E2C55"); g.addColorStop(0.55, "#24518E"); g.addColorStop(1, "#16385F");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
// ── materials (shared) ──────────────────────────────────────────────────────────────────────────────────────────────────────────
let MM = null;
export const vaultMats = () => {
  if (MM) return MM;
  MM = {
    floor: new THREE.MeshStandardMaterial({ map: tiled(floorTex(), 3.5, 4.5), roughness: 0.16, metalness: 0.0, envMapIntensity: 0.9 }),
    wall: new THREE.MeshStandardMaterial({ map: tiled(wallTex(), 11.67, 3.5), roughness: 0.82, color: "#A4B4CC" }),
    dado: new THREE.MeshStandardMaterial({ map: tiled(dadoTex(), 6, 0.5), roughness: 0.22, envMapIntensity: 0.7 }),
    conc: new THREE.MeshStandardMaterial({ map: tiled(concreteTex(), 3, 6), roughness: 0.9 }),
    steel: new THREE.MeshStandardMaterial({ map: brushedTex(), color: "#9AAAC2", roughness: 0.38, metalness: 0.85 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: "#2A3442", roughness: 0.45, metalness: 0.8 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A158", roughness: 0.3, metalness: 1.0, envMapIntensity: 1.1 }),
    ceil: new THREE.MeshStandardMaterial({ color: "#0D1A2E", roughness: 0.95 }),
    dock: new THREE.MeshBasicMaterial({ map: glowStripTex(), fog: true, toneMapped: true }),
    lampOn: new THREE.MeshStandardMaterial({ color: "#FFE3B0", emissive: new THREE.Color("#FFC67A"), emissiveIntensity: 1.6, roughness: 0.5 }),
    roller: new THREE.MeshStandardMaterial({ map: brushedTex(), color: "#B4C2D6", roughness: 0.3, metalness: 0.9 }),
  };
  return MM;
};
const noCast = (m) => { m.userData = { noShadow: true }; return m; };
// ── a warm brass wall sconce (backplate, arm, frosted cylinder shade) + its small warm light ───────────────────────────────────────
export const Sconce = ({ p, i = 1.1, dist = 3.2 }) => {
  const M = vaultMats();
  return (
    <group position={p}>
      <mesh material={M.brass} position={[0, 0, 0.012]}><cylinderGeometry args={[0.055, 0.055, 0.02, 32]} /></mesh>
      <mesh material={M.brass} position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.06, 0.06, 0.02, 32]} /></mesh>
      <mesh material={M.brass} position={[0, 0.0, 0.08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.008, 0.008, 0.14, 12]} /></mesh>
      <mesh material={M.brass} position={[0, 0.02, 0.15]}><cylinderGeometry args={[0.03, 0.022, 0.03, 24]} /></mesh>
      <mesh material={M.lampOn} position={[0, 0.1, 0.15]} userData={{ noShadow: true }}><cylinderGeometry args={[0.042, 0.046, 0.15, 32, 1, true]} /></mesh>
      <mesh material={M.brass} position={[0, 0.178, 0.15]}><torusGeometry args={[0.043, 0.004, 8, 32]} /></mesh>
      <mesh material={M.brass} position={[0, 0.022, 0.15]}><torusGeometry args={[0.047, 0.004, 8, 32]} /></mesh>
      <Glow position={[0, 0.1, 0.2]} size={0.42} color="#FFC890" opacity={0.32} />
      <pointLight position={[0, 0.12, 0.24]} color="#FFC98A" intensity={i} distance={dist} decay={2} />
    </group>
  );
};
// ── the roller track (two steel channel rails, rollers between them), rollers turn by `roll` radians ───────────────────────────────
const ROLL_N = Math.floor((TRACK.z0 - TRACK.z1) / TRACK.pitch);
export const Track = ({ roll = 0 }) => {
  const M = vaultMats();
  const inst = useMemo(() => {
    const g = new THREE.CylinderGeometry(TRACK.rollR, TRACK.rollR, TRACK.x * 2 - 0.05, 20); g.rotateZ(Math.PI / 2);
    const m = new THREE.InstancedMesh(g, M.roller, ROLL_N); m.frustumCulled = false;
    return m;
  }, []);
  const _M = useMemo(() => new THREE.Matrix4(), []), _Q = useMemo(() => new THREE.Quaternion(), []), _V = useMemo(() => new THREE.Vector3(), []), _S = useMemo(() => new THREE.Vector3(1, 1, 1), []), _X = useMemo(() => new THREE.Vector3(1, 0, 0), []);
  for (let k = 0; k < ROLL_N; k++) { _V.set(0, TRACK.rollY, TRACK.z0 - 0.06 - k * TRACK.pitch); _Q.setFromAxisAngle(_X, roll); _M.compose(_V, _Q, _S); inst.setMatrixAt(k, _M); }
  inst.instanceMatrix.needsUpdate = true;
  const len = TRACK.z0 - TRACK.z1, zc = (TRACK.z0 + TRACK.z1) / 2;
  return (
    <group>
      <primitive object={inst} />
      {[-1, 1].map((s) => (
        <group key={s} position={[s * TRACK.x, 0, zc]}>
          {/* a steel C-channel: web + two flanges, bevelled */}
          <mesh material={M.steel} position={[s * 0.012, 0.05, 0]}><boxGeometry args={[0.008, 0.1, len]} /></mesh>
          <mesh material={M.steel} position={[s * 0.0, 0.096, 0]}><boxGeometry args={[0.032, 0.008, len]} /></mesh>
          <mesh material={M.steel} position={[s * 0.0, 0.004, 0]}><boxGeometry args={[0.032, 0.008, len]} /></mesh>
        </group>
      ))}
    </group>
  );
};
// ── the room ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const WT = 0.3;
// the four sconces [x, y, z, intensity]: hook = these defaults (unchanged); rev1 line passes its own (mounted on its panelling's stile faces)
export const SCONCES = [[-1.62, 3.25, 0, 1.1], [1.62, 3.25, 0, 1.1], [-4.6, 2.55, 0, 0.9], [4.6, 2.55, 0, 0.9]];
export const Vault = ({ roll = 0, extraShade, sconces = SCONCES }) => {
  const M = vaultMats();
  const back = useMemo(() => {
    // the back wall (z = 0 face) as three slabs round the door opening, a marble dado over the lower 1.05 m (2 cm proud)
    const L = DOOR.x0 - ROOM.x0, R = ROOM.x1 - DOOR.x1, top = ROOM.h - DOOR.h;
    return [
      { p: [ROOM.x0 + L / 2, ROOM.h / 2, -WT / 2], s: [L, ROOM.h, WT] },
      { p: [DOOR.x1 + R / 2, ROOM.h / 2, -WT / 2], s: [R, ROOM.h, WT] },
      { p: [0, DOOR.h + top / 2, -WT / 2], s: [DOOR.x1 - DOOR.x0, top, WT] },
    ];
  }, []);
  return (
    <group>
      {/* floor (vault) and dock floor beyond the door */}
      <mesh material={M.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, ROOM.z1 / 2]} receiveShadow userData={{ noShadow: true }}><planeGeometry args={[ROOM.x1 - ROOM.x0, ROOM.z1]} /></mesh>
      <mesh material={M.conc} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, -5.5]} receiveShadow userData={{ noShadow: true }}><planeGeometry args={[6, 11]} /></mesh>
      {back.map((b, i) => <mesh key={i} material={M.wall} position={b.p} receiveShadow userData={{ noShadow: true }}><boxGeometry args={b.s} /></mesh>)}
      {/* the dado (marble, left and right of the door) + its brass cap rail */}
      {[[ROOM.x0, DOOR.x0 - 0.22], [DOOR.x1 + 0.22, ROOM.x1]].map(([a, b], i) => (
        <group key={i}>
          <mesh material={M.dado} position={[(a + b) / 2, ROOM.dado / 2, 0.012]} receiveShadow userData={{ noShadow: true }}><boxGeometry args={[b - a, ROOM.dado, 0.024]} /></mesh>
          <mesh material={M.brass} position={[(a + b) / 2, ROOM.dado + 0.012, 0.028]} receiveShadow userData={{ noShadow: true }}><boxGeometry args={[b - a, 0.024, 0.026]} /></mesh>
          <mesh material={M.darkSteel} position={[(a + b) / 2, 0.06, 0.03]} receiveShadow userData={{ noShadow: true }}><boxGeometry args={[b - a, 0.12, 0.012]} /></mesh>
        </group>
      ))}
      {/* side walls + ceiling (never cast) */}
      {[ROOM.x0, ROOM.x1].map((x, i) => <mesh key={i} material={M.wall} position={[x + (i ? WT / 2 : -WT / 2), ROOM.h / 2, ROOM.z1 / 2]} receiveShadow userData={{ noShadow: true }}><boxGeometry args={[WT, ROOM.h, ROOM.z1]} /></mesh>)}
      <mesh material={M.ceil} position={[0, ROOM.h + 0.05, ROOM.z1 / 2 - 0.5]} userData={{ noShadow: true }}><boxGeometry args={[ROOM.x1 - ROOM.x0, 0.1, ROOM.z1 + 1]} /></mesh>
      {/* the door: steel jambs and head (proud of the wall), the roll-up door's last slats showing at the head, a rubber seal */}
      {[DOOR.x0 - 0.09, DOOR.x1 + 0.09].map((x, i) => (
        <group key={i}>
          <mesh material={M.steel} position={[x, DOOR.h / 2 + 0.06, 0.02]}><boxGeometry args={[0.18, DOOR.h + 0.12, 0.1]} /></mesh>
          <mesh material={M.darkSteel} position={[x + (i ? -0.1 : 0.1), DOOR.h / 2, -0.12]}><boxGeometry args={[0.02, DOOR.h, 0.2]} /></mesh>
          {/* yellow-black dock bumper at the jamb foot (a real loading door detail) */}
          <mesh position={[x, 0.32, 0.09]}><boxGeometry args={[0.16, 0.5, 0.04]} /><meshStandardMaterial color="#14181F" roughness={0.9} /></mesh>
        </group>
      ))}
      <mesh material={M.steel} position={[0, DOOR.h + 0.06, 0.02]}><boxGeometry args={[DOOR.x1 - DOOR.x0 + 0.36, 0.12, 0.1]} /></mesh>
      {Array.from({ length: 4 }, (_, k) => (
        <mesh key={k} material={M.steel} position={[0, DOOR.h - 0.045 - k * 0.075, -0.16]}><boxGeometry args={[DOOR.x1 - DOOR.x0, 0.068, 0.03]} /></mesh>
      ))}
      <mesh material={M.darkSteel} position={[0, DOOR.h - 0.33, -0.16]}><boxGeometry args={[DOOR.x1 - DOOR.x0, 0.03, 0.04]} /></mesh>
      {/* the dock beyond: side walls, an edge with a yellow line, and the cool blue night beyond (fogged, never white) */}
      {[-3, 3].map((x, i) => <mesh key={i} material={M.conc} position={[x, 2.5, -5.5]} userData={{ noShadow: true }}><boxGeometry args={[0.2, 5, 11]} /></mesh>)}
      <mesh material={M.conc} position={[0, 4.4, -5.5]} userData={{ noShadow: true }}><boxGeometry args={[6, 0.2, 11]} /></mesh>
      <mesh position={[0, 0.0015, -7.2]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><planeGeometry args={[5.8, 0.12]} /><meshStandardMaterial color="#B89A3A" roughness={0.7} /></mesh>
      <mesh material={M.dock} position={[0, 2.2, -11]} userData={{ noShadow: true }}><planeGeometry args={[6, 4.4]} /></mesh>
      <spotLight position={[0, 3.6, -6]} target-position={[0, 0, 1.6]} color="#86AEEA" intensity={9} distance={13} angle={0.42} penumbra={0.8} decay={2} />
      <Track roll={roll} />
      {/* sconces: two flanking the calendar over the door, two further along the wall */}
      {sconces.map(([x, y, z, i], k) => <Sconce key={k} p={[x, y, z]} i={i} />)}
      {/* contact darkness: the wall's foot, the door jambs' feet, under the track's rails */}
      <ShadeLayer build={(s) => {
        s.edge([(ROOM.x0 + DOOR.x0) / 2, 0.003, 0.04], [1, 0, 0], [0, 0, 1], DOOR.x0 - ROOM.x0, 0.35, 0.5);
        s.edge([(ROOM.x1 + DOOR.x1) / 2, 0.003, 0.04], [1, 0, 0], [0, 0, 1], ROOM.x1 - DOOR.x1, 0.35, 0.5);
        [-1, 1].forEach((x) => s.floor("rect", [x * TRACK.x, 0.002, (TRACK.z0 + 0.2 + 0.2) / 2], 0.16, TRACK.z0 + 0.2, 0, 0.5));
        [DOOR.x0 - 0.09, DOOR.x1 + 0.09].forEach((x) => s.floor("rect", [x + 0.03, 0.002, 0.13], 0.32, 0.26, 0, 0.55));
        extraShade && extraShade(s);
      }} />
    </group>
  );
};
