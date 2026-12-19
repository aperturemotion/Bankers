// @ts-nocheck
// ★ V46 rebuild, builder V — THE VAULT (lesson, fair, line; origin [1600, 0, 0]). One real bank vault, nothing invented:
//   · a polished blue-black granite floor; steel-lined walls (riveted plates); a dark steel ceiling with beams;
//   · in the back wall, behind the pile, the ROUND VAULT DOOR: a machined steel door (concentric turning, stepped rings, a ring of domed
//     bolt heads) in a square steel frame plate, a six-spoke capstan handle on its hub, a combination dial, the massive hinge on its right;
//   · safe-deposit box walls (numbered steel doors, two keyholes each) to the right of the door, and on both side walls;
//   · the pile of cash on its pallet under a round enamel pendant (a hard top light → a pool on the pile, the rest falling into blue dark);
//   · along the back wall to the right, two pallets of cash (FAIR) under a ceiling track of spotlights.
//   Local frame: x along the back wall (the door at x 0), +z toward the lens, floor y 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox, DustMotes, Shaft } from "./mx";
import { ENV_MATS } from "./v46_cash";
import { floorTex, wallTex, wallBump, boxesTex, boxesBump, BOX, turnedTex, dialTex } from "./v46_tex";

export const VAULT = { x0: -3.6, x1: 9.4, zb: -2.8, zf: 9.5, h: 4.4 };
export const DOOR = { x: 0, y: 1.34, r: 1.0, t: 0.2 };                 // the round door (radius, thickness)
export const PEND = { x: 0, z: 0.0, y: 3.12 };                         // the pendant over the pile (its shade's rim)
export const TRACK = { z: 3.4, y: VAULT.h - 0.06, x0: 4.0, x1: 7.6 };   // the spotlight track in front of the pallets (narrow beams, ~35° down)

const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
let MM = null;
export const vaultMats = () => mats();
const mats = () => {
  if (MM) return MM;
  const W = VAULT.x1 - VAULT.x0, D = VAULT.zf - VAULT.zb;
  MM = {
    floor: new THREE.MeshPhysicalMaterial({ map: rep(floorTex(), W / 2, D / 2), roughness: 0.16, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.06, envMapIntensity: 0.6 }),
    wallB: new THREE.MeshStandardMaterial({ map: rep(wallTex(), W / 2.4, VAULT.h / 2.4), bumpMap: rep(wallBump(), W / 2.4, VAULT.h / 2.4), bumpScale: 1.2, metalness: 0.55, roughness: 0.5 }),
    wallS: new THREE.MeshStandardMaterial({ map: rep(wallTex(), D / 2.4, VAULT.h / 2.4), bumpMap: rep(wallBump(), D / 2.4, VAULT.h / 2.4), bumpScale: 1.2, metalness: 0.55, roughness: 0.5 }),
    ceil: new THREE.MeshStandardMaterial({ color: "#0B1A30", roughness: 0.8, metalness: 0.3 }),
    beam: new THREE.MeshStandardMaterial({ color: "#132845", roughness: 0.6, metalness: 0.5 }),
    frame: new THREE.MeshStandardMaterial({ color: "#3B5274", roughness: 0.36, metalness: 0.85 }),
    trim: new THREE.MeshStandardMaterial({ color: "#2A3F60", roughness: 0.4, metalness: 0.8 }),
    door: new THREE.MeshStandardMaterial({ map: turnedTex(), color: "#A9B8CE", roughness: 0.32, metalness: 0.8 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#DCE5F2", roughness: 0.14, metalness: 1.0 }),
    steel: new THREE.MeshStandardMaterial({ color: "#8E9FB8", roughness: 0.3, metalness: 0.9 }),
    dark: new THREE.MeshStandardMaterial({ color: "#05090F", roughness: 0.7 }),
    dial: new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.3, metalness: 0.6 }),
    boxes: [101, 301, 501].map((n) => new THREE.MeshStandardMaterial({ map: boxesTex(n), bumpMap: boxesBump(), bumpScale: 2.2, metalness: 0.6, roughness: 0.38 })),
    enamel: new THREE.MeshStandardMaterial({ color: "#1C3557", roughness: 0.35, metalness: 0.3, side: THREE.DoubleSide }),
    enamelIn: new THREE.MeshBasicMaterial({ color: "#DCE6F5", side: THREE.BackSide }),
    bulb: new THREE.MeshBasicMaterial({ color: "#F4F8FF", toneMapped: false }),
    cable: new THREE.MeshStandardMaterial({ color: "#05080D", roughness: 0.6 }),
  };
  const k = { floor: 0.5, door: 0.75, chrome: 0.9, steel: 0.8, frame: 0.7, trim: 0.6, boxes: 0.55 };
  for (const [n, m] of Object.entries(MM)) for (const q of [].concat(m)) { if (q.isMeshBasicMaterial) continue; q.envMapIntensity = k[n] ?? 0.4; ENV_MATS.add(q); }
  return MM;
};
const noShadow = (o) => { if (o) { o.userData.noShadow = true; o.receiveShadow = true; o.castShadow = false; } };

// ── the round door ──────────────────────────────────────────────────────────────────────────────────────────────────────
export const doorGeo = () => {
  // the door's profile (r, depth toward the lens), revolved: rim, chamfer, the bolt-head annulus, a raised ring, a recessed field, the hub boss
  const P = [[0, 0], [1.0, 0], [1.0, 0.15], [0.985, 0.168], [0.95, 0.172], [0.942, 0.164], [0.79, 0.164], [0.78, 0.19], [0.64, 0.19], [0.628, 0.176],
    [0.31, 0.176], [0.3, 0.196], [0.2, 0.2], [0, 0.2]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(P, 128);
  // planar UVs (the turned texture is a face-on map)
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2 + 0.5, p.getZ(i) / 2 + 0.5);
  uv.needsUpdate = true; g.computeVertexNormals();
  return g;
};
export const frameGeo = () => {
  const s = 1.3, sh = new THREE.Shape();
  sh.moveTo(-s, -s); sh.lineTo(s, -s); sh.lineTo(s, s); sh.lineTo(-s, s); sh.lineTo(-s, -s);
  const hole = new THREE.Path(); hole.absarc(0, 0, DOOR.r + 0.035, 0, Math.PI * 2, true); sh.holes.push(hole);
  return new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 128 });
};
let DG = null;
const VaultDoor = () => {
  const M = mats();
  const G = (DG ??= {
    door: doorGeo(), frame: frameGeo(),
    bolt: new THREE.SphereGeometry(0.028, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    ring: new THREE.TorusGeometry(DOOR.r + 0.035, 0.012, 16, 160),
  });
  const zf = VAULT.zb;   // the wall
  return (
    <group position={[DOOR.x, DOOR.y, zf]}>
      {/* the frame plate, 9 cm proud of the wall; a polished ring round its opening */}
      <mesh geometry={G.frame} material={M.frame} position={[0, 0, 0.0]} />
      <mesh geometry={G.ring} material={M.chrome} position={[0, 0, 0.092]} />
      {/* the dark gap behind the door's edge */}
      <mesh position={[0, 0, 0.01]} material={M.dark}><circleGeometry args={[DOOR.r + 0.04, 96]} /></mesh>
      {/* the door (its face 12 cm proud of the frame) */}
      <group position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}><mesh geometry={G.door} material={M.door} /></group>
      {/* domed bolt heads round the outer annulus */}
      {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2, r = 0.865; return <mesh key={"b" + i} geometry={G.bolt} material={M.chrome} position={[r * Math.cos(a), r * Math.sin(a), 0.02 + 0.164]} rotation={[Math.PI / 2, 0, 0]} />; })}
      {/* the hub and the six-spoke capstan handle, chrome balls on the spoke ends */}
      <group position={[0, 0, 0.22]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.032]} material={M.chrome}><cylinderGeometry args={[0.1, 0.12, 0.06, 64]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.075]} material={M.steel}><cylinderGeometry args={[0.055, 0.07, 0.04, 48]} /></mesh>
        {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.26; return (
          <group key={"s" + i} rotation={[0, 0, a]}>
            <mesh position={[0.23, 0, 0.075]} rotation={[0, 0, Math.PI / 2]} material={M.chrome}><cylinderGeometry args={[0.016, 0.02, 0.36, 24]} /></mesh>
            <mesh position={[0.42, 0, 0.075]} material={M.chrome}><sphereGeometry args={[0.034, 32, 16]} /></mesh>
          </group>
        ); })}
      </group>
      {/* the combination dial above the hub, in its chrome bezel */}
      <group position={[0, 0.47, 0.22 - 0.024]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.01]} material={M.chrome}><cylinderGeometry args={[0.095, 0.1, 0.02, 64]} /></mesh>
        <mesh position={[0, 0, 0.0212]} material={M.dial}><circleGeometry args={[0.085, 64]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.045]} material={M.steel}><cylinderGeometry args={[0.03, 0.036, 0.045, 40]} /></mesh>
      </group>
      {/* the hinge on the right: two heavy arms from the door's edge to the pin barrel, the barrel on two brackets bolted to the frame */}
      {[-0.42, 0.42].map((y) => <mesh key={"arm" + y} geometry={bevelBox(0.34, 0.16, 0.12, 0.02)} material={M.steel} position={[DOOR.r + 0.08, y, 0.19]} />)}
      <mesh position={[DOOR.r + 0.27, 0, 0.19]} material={M.steel}><cylinderGeometry args={[0.085, 0.085, 1.18, 64]} /></mesh>
      {[-0.62, 0.62].map((y) => <mesh key={"cap" + y} position={[DOOR.r + 0.27, y, 0.19]} material={M.chrome}><cylinderGeometry args={[0.095, 0.095, 0.05, 64]} /></mesh>)}
      {[-0.42, 0.42].map((y) => <mesh key={"br" + y} geometry={bevelBox(0.16, 0.2, 0.1, 0.015)} material={M.frame} position={[DOOR.r + 0.27, y + (y > 0 ? 0.2 : -0.2), 0.14]} />)}
    </group>
  );
};

// ── a wall of safe-deposit boxes: blocks of BOX.w × BOX.h on the wall's plane, a steel surround and mullions between blocks ───────
const BoxWall = ({ nx, ny, y0 = 0.32, k = 0 }) => {
  const M = mats(), W = nx * BOX.w, H = ny * BOX.h, out = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    out.push(<mesh key={"p" + i + j} material={M.boxes[(i + j * 2 + k) % 3]} position={[-W / 2 + (i + 0.5) * BOX.w, y0 + (j + 0.5) * BOX.h, 0.03]}><planeGeometry args={[BOX.w, BOX.h]} /></mesh>);
  }
  // the carcass behind (a dark steel box so its edges show depth), the surround, the mullions and transoms 2 cm proud of the doors
  out.push(<mesh key="carc" geometry={bevelBox(W + 0.08, H + 0.08, 0.05, 0.006)} material={M.dark} position={[0, y0 + H / 2, 0.0]} />);
  for (let i = 0; i <= nx; i++) out.push(<mesh key={"m" + i} geometry={bevelBox(0.05, H + 0.1, 0.035, 0.008)} material={M.trim} position={[-W / 2 + i * BOX.w, y0 + H / 2, 0.05]} />);
  for (let j = 0; j <= ny; j++) out.push(<mesh key={"t" + j} geometry={bevelBox(W + 0.1, 0.05, 0.035, 0.008)} material={M.trim} position={[0, y0 + j * BOX.h, 0.05]} />);
  return <group>{out}</group>;
};

// ── the pendant over the pile: a round enamel shade on a cable from the ceiling; a hard white spot from under it, its haze cone ───
let PSH = null;
const Pendant = ({ target }) => {
  const M = mats();
  const G = (PSH ??= new THREE.LatheGeometry([[0.03, 0.34], [0.06, 0.33], [0.1, 0.29], [0.2, 0.17], [0.29, 0.06], [0.33, 0.0], [0.335, -0.008]].map(([r, y]) => new THREE.Vector2(r, y)), 96));
  return (
    <group position={[PEND.x, PEND.y, PEND.z]}>
      <mesh position={[0, (VAULT.h - PEND.y + 0.43) / 2, 0]} material={M.cable}><cylinderGeometry args={[0.007, 0.007, VAULT.h - PEND.y - 0.43, 12]} /></mesh>
      <mesh position={[0, 0.38, 0]} material={M.steel}><cylinderGeometry args={[0.035, 0.045, 0.1, 32]} /></mesh>
      <mesh geometry={G} material={M.enamel} />
      <mesh geometry={G} material={M.enamelIn} scale={[0.985, 0.985, 0.985]} position={[0, -0.002, 0]} />
      <mesh position={[0, 0.16, 0]} material={M.bulb}><sphereGeometry args={[0.07, 32, 16]} /></mesh>
      <spotLight position={[0, -0.03, 0]} target={target} color="#EAF1FF" intensity={70} angle={0.5} penumbra={0.55} decay={2} distance={9}
        castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} shadow-normalBias={0.01} shadow-camera-near={0.2} shadow-camera-far={6} />
    </group>
  );
};

// ── a track spotlight: the head on a yoke under the track, aimed; its lens glows with the lamp ─────────────────────────────
const TrackSpot = ({ x, aim, on, I = 40, angle = 0.2, penumbra = 0.6 }) => {
  const M = mats();
  const p = new THREE.Vector3(x, TRACK.y - 0.16, TRACK.z), dir = new THREE.Vector3(...aim).sub(p).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...aim); return o; }, [aim[0], aim[1], aim[2]]);
  const lens = useMemo(() => new THREE.MeshBasicMaterial({ color: "#000000", toneMapped: false }), []);
  lens.color.setRGB(0.06 + 0.94 * on, 0.07 + 0.93 * on, 0.09 + 0.91 * on);
  return (
    <group>
      <mesh position={[x, TRACK.y - 0.06, TRACK.z]} material={M.steel}><cylinderGeometry args={[0.012, 0.012, 0.1, 16]} /></mesh>
      <group position={p.toArray()} quaternion={q}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={M.enamel}><cylinderGeometry args={[0.06, 0.07, 0.2, 48]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]} material={M.steel}><torusGeometry args={[0.064, 0.008, 12, 48]} /></mesh>
        <mesh position={[0, 0, 0.098]} material={lens}><circleGeometry args={[0.058, 48]} /></mesh>
      </group>
      <primitive object={tgt} />
      <spotLight position={dir.clone().multiplyScalar(0.12).add(p).toArray()} target={tgt} color="#F1F5FF" intensity={I * on} angle={angle} penumbra={penumbra} decay={2} distance={12} />
    </group>
  );
};

/** <Vault f lights /> — lights: { pile: 0…1, spots: [{ x, aim, on, I, angle }] } */
export const Vault = ({ f, spots = [] }) => {
  const M = mats(), V = VAULT, W = V.x1 - V.x0, D = V.zf - V.zb, cx = (V.x0 + V.x1) / 2, cz = (V.zb + V.zf) / 2;
  const pileT = useMemo(() => { const o = new THREE.Object3D(); o.position.set(PEND.x, 0.35, PEND.z); return o; }, []);
  return (
    <group>
      {/* floor, walls, ceiling: they receive the key's shadow but never cast it (the ceiling would black out the room) */}
      <mesh ref={noShadow} rotation={[-Math.PI / 2, 0, 0]} position={[cx, 0, cz]} material={M.floor}><planeGeometry args={[W, D]} /></mesh>
      <mesh ref={noShadow} position={[cx, V.h / 2, V.zb]} material={M.wallB}><planeGeometry args={[W, V.h]} /></mesh>
      <mesh ref={noShadow} position={[V.x0, V.h / 2, cz]} rotation={[0, Math.PI / 2, 0]} material={M.wallS}><planeGeometry args={[D, V.h]} /></mesh>
      <mesh ref={noShadow} position={[V.x1, V.h / 2, cz]} rotation={[0, -Math.PI / 2, 0]} material={M.wallS}><planeGeometry args={[D, V.h]} /></mesh>
      <mesh ref={noShadow} position={[cx, V.h, cz]} rotation={[Math.PI / 2, 0, 0]} material={M.ceil}><planeGeometry args={[W, D]} /></mesh>
      {/* ceiling beams across the room */}
      {[-1.6, 1.0, 3.6, 6.2].map((z) => <mesh key={"bm" + z} ref={noShadow} geometry={bevelBox(W, 0.22, 0.18, 0.01)} material={M.beam} position={[cx, V.h - 0.11, z]} />)}
      {/* skirting: a steel kick plate round the walls */}
      <mesh ref={noShadow} geometry={bevelBox(W, 0.14, 0.03, 0.006)} material={M.trim} position={[cx, 0.07, V.zb + 0.015]} />
      {[V.x0, V.x1].map((x, i) => <mesh key={"sk" + i} ref={noShadow} geometry={bevelBox(0.03, 0.14, D, 0.006)} material={M.trim} position={[x + (i ? -0.015 : 0.015), 0.07, cz]} />)}

      <VaultDoor />
      {/* deposit boxes: the back wall right of the door, both side walls */}
      <group position={[5.6, 0, V.zb + 0.03]}><BoxWall nx={3} ny={3} k={0} /></group>
      <group position={[V.x0 + 0.03, 0, 0.9]} rotation={[0, Math.PI / 2, 0]}><BoxWall nx={3} ny={3} k={1} /></group>
      <group position={[V.x1 - 0.03, 0, 3.2]} rotation={[0, -Math.PI / 2, 0]}><BoxWall nx={3} ny={3} k={2} /></group>

      {/* the pendant over the pile, its pool, a faint haze cone and the dust in it */}
      <primitive object={pileT} />
      <Pendant target={pileT} />
      <Shaft position={[PEND.x, PEND.y / 2, PEND.z]} r0={0.3} r1={1.05} h={PEND.y} opacity={0.035} />
      <DustMotes f={f} position={[PEND.x, 1.6, PEND.z]} box={[1.6, 2.6, 1.6]} n={110} size={0.011} opacity={0.42} seed={46} />

      {/* the spotlight track over the pallets */}
      <mesh geometry={bevelBox(TRACK.x1 - TRACK.x0, 0.035, 0.05, 0.006)} material={M.trim} position={[(TRACK.x0 + TRACK.x1) / 2, TRACK.y - 0.0, TRACK.z]} />
      {spots.map((s, i) => <TrackSpot key={i} {...s} />)}
    </group>
  );
};
