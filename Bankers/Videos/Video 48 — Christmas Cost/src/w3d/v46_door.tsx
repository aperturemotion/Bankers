// @ts-nocheck
// ★ V46 story rebuild, builder V — THE VAULT DOOR AND THE EMPTY VAULT (station VAULT). One real bank vault, nothing invented:
//   · the antechamber: polished granite floor, riveted steel lining, a steel ceiling with beams, two caged bulkhead lamps either side;
//   · the door wall (0.6 m of steel-lined concrete) with the round bore; a square frame plate round it with a polished ring;
//   · the ROUND VAULT DOOR (the machined face from v46_vault: stepped rings, 36 domed bolt heads, the six-spoke capstan wheel, the
//     combination dial) on a tapered plug, 16 locking bolts round the plug's edge, its bolt-work bars on the back, hung on a hinge arm
//     whose pin barrel stands on two brackets on the frame's right. The door swings OUT on the pin (the only thing that moves);
//   · behind it the EMPTY vault: steel lining, steel shelving units along the walls (empty), a bare floor, one caged ceiling lamp.
//   The key comes in from the antechamber, upper left: once the door opens it falls through the round doorway onto the vault floor.
//   Local frame: the door's axis on x 0, the wall's face at z 0 (antechamber +z, vault −z), floor y 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { bevelBox, DustMotes } from "./mx";
import { vaultMats, doorGeo, DOOR } from "./v46_vault";
import { ENV_MATS } from "./v46_cash";
import { floorTex, wallTex, wallBump } from "./v46_tex";
import { concreteTex } from "./v46_tex2";

export const DS = { cy: DOOR.y, rh: 1.08, wt: 0.6, pin: [1.3, 0.3], ax0: -3.2, ax1: 3.2, ah: 3.4, az: 9.0, vx: 2.5, vz: -6.8, vh: 3.0 };
const PLUG = { r0: 0.985, r1: 0.9, z0: 0.02, z1: -0.34 };   // the plug: front radius, back radius, front z, back z (door frame, closed)

const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
let MM = null;
const mats = () => {
  if (MM) return MM;
  const V = vaultMats();
  MM = {
    ...V,
    floorA: new THREE.MeshPhysicalMaterial({ map: rep(concreteTex(), 1.6, 2.25), color: "#B4BFCE", roughness: 0.3, metalness: 0.05, clearcoat: 0.7, clearcoatRoughness: 0.1 }),
    floorV: new THREE.MeshStandardMaterial({ map: rep(concreteTex(), 1.25, 1.55), color: "#D6DEEA", roughness: 0.55, metalness: 0.05 }),
    wallU: new THREE.MeshStandardMaterial({ map: rep(wallTex(), 1 / 2.4, 1 / 2.4), bumpMap: rep(wallBump(), 1 / 2.4, 1 / 2.4), bumpScale: 1.2, metalness: 0.55, roughness: 0.5 }),
    wallS: new THREE.MeshStandardMaterial({ map: rep(wallTex(), 4, 1.4), bumpMap: rep(wallBump(), 4, 1.4), bumpScale: 1.2, metalness: 0.55, roughness: 0.5 }),
    wallV: new THREE.MeshStandardMaterial({ map: rep(wallTex(), 2.8, 1.25), bumpMap: rep(wallBump(), 2.8, 1.25), bumpScale: 1.2, metalness: 0.55, roughness: 0.5 }),
    bore: new THREE.MeshStandardMaterial({ map: rep(wallTex(), 3, 0.4), color: "#B8C4D6", metalness: 0.75, roughness: 0.34, side: THREE.BackSide }),
    plugM: new THREE.MeshStandardMaterial({ color: "#8E9FB8", roughness: 0.28, metalness: 0.9 }),
    backM: new THREE.MeshStandardMaterial({ color: "#5D708E", roughness: 0.42, metalness: 0.8 }),
    shelf: new THREE.MeshStandardMaterial({ color: "#6F7F96", roughness: 0.46, metalness: 0.55 }),
    cage: new THREE.MeshStandardMaterial({ color: "#1B2738", roughness: 0.5, metalness: 0.6 }),
    warm: new THREE.MeshBasicMaterial({ color: "#FFD9A6", toneMapped: false }),
    cool: new THREE.MeshBasicMaterial({ color: "#E4EEFF", toneMapped: false }),
  };
  const k = { floorA: 0.5, floorV: 0.3, wallU: 0.4, wallS: 0.4, wallV: 0.35, bore: 0.7, plugM: 0.8, backM: 0.6, shelf: 0.45, cage: 0.4 };
  for (const [n, v] of Object.entries(k)) { MM[n].envMapIntensity = v; ENV_MATS.add(MM[n]); }
  return MM;
};
const noShadow = (o) => { if (o) { o.userData.noShadow = true; o.receiveShadow = true; o.castShadow = false; } };

let G = null;
const geos = () => {
  if (G) return G;
  // the door wall: a 6.4 × 3.4 m slab, the round bore through it
  const sh = new THREE.Shape(); sh.moveTo(DS.ax0, 0); sh.lineTo(DS.ax1, 0); sh.lineTo(DS.ax1, DS.ah); sh.lineTo(DS.ax0, DS.ah); sh.lineTo(DS.ax0, 0);
  const hole = new THREE.Path(); hole.absarc(0, DS.cy, DS.rh, 0, Math.PI * 2, true); sh.holes.push(hole);
  const wall = new THREE.ExtrudeGeometry(sh, { depth: DS.wt, bevelEnabled: false, curveSegments: 128 }); wall.translate(0, 0, -DS.wt);
  // the frame plate (2.9 m square, 9 cm proud), its opening a little inside the bore
  const s = 1.45, fp = new THREE.Shape(); fp.moveTo(-s, -s); fp.lineTo(s, -s); fp.lineTo(s, s); fp.lineTo(-s, s); fp.lineTo(-s, -s);
  const fh = new THREE.Path(); fh.absarc(0, 0, 1.07, 0, Math.PI * 2, true); fp.holes.push(fh);
  const frame = new THREE.ExtrudeGeometry(fp, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 128 });
  // the bore's lining (a tube 1 cm inside the slab's hole, seen from inside)
  const bore = new THREE.CylinderGeometry(DS.rh - 0.01, DS.rh - 0.01, DS.wt + 0.002, 128, 1, true); bore.rotateX(Math.PI / 2);
  // the plug: a tapered drum from the face back into the bore, its back a flat disc
  const plug = new THREE.CylinderGeometry(PLUG.r0, PLUG.r1, PLUG.z0 - PLUG.z1, 128, 1, false); plug.rotateX(Math.PI / 2);
  // a locking bolt (a chrome cylinder standing radially 4 cm out of the plug's edge)
  const bolt = new THREE.CylinderGeometry(0.034, 0.034, 0.06, 32); bolt.rotateZ(Math.PI / 2);
  // a steel shelving unit (1.0 × 0.45 × 2.2 m): four angle uprights, five shelves with folded lips — merged into one geometry
  const parts = [];
  const add = (g, x, y, z) => { g.translate(x, y, z); parts.push(g); };
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    add(new THREE.BoxGeometry(0.035, 2.2, 0.004), sx * 0.4825, 1.1, sz * 0.2235);
    add(new THREE.BoxGeometry(0.004, 2.2, 0.035), sx * 0.4985, 1.1, sz * 0.2075);
  }
  for (const y of [0.1, 0.56, 1.02, 1.48, 1.94]) {
    add(new THREE.BoxGeometry(0.99, 0.004, 0.44), 0, y, 0);
    add(new THREE.BoxGeometry(0.99, 0.03, 0.004), 0, y - 0.013, 0.218);
    add(new THREE.BoxGeometry(0.99, 0.03, 0.004), 0, y - 0.013, -0.218);
  }
  const unit = mergeGeometries(parts.map((g) => g.toNonIndexed()));
  return (G = { wall, frame, bore, plug, bolt, unit, door: doorGeo(),
    boltHead: new THREE.SphereGeometry(0.028, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    ring: new THREE.TorusGeometry(1.07, 0.012, 16, 160) });
};

// ── the door itself, in its own frame (closed: centre at [0, 0, 0] of the bore, face toward +z) ───────────────────────────
const DoorLeaf = ({ wheel }) => {
  const M = mats(), g = geos();
  return (
    <group>
      {/* the machined face (v46_vault's lathe: its back at z 0.02, its hub boss 0.2 proud) */}
      <group position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}><mesh geometry={g.door} material={M.door} /></group>
      {/* the plug behind the face */}
      <mesh geometry={g.plug} material={M.plugM} position={[0, 0, (PLUG.z0 + PLUG.z1) / 2]} />
      {/* sixteen locking bolts round the plug's edge (in the 7-cm gap to the bore, never touching it) */}
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.1, r = 0.96; return (
        <group key={"lb" + i} rotation={[0, 0, a]}><mesh geometry={g.bolt} material={M.chrome} position={[r, 0, -0.16]} /></group>
      ); })}
      {/* the bolt work on the back: a hub plate and a bar to each bolt */}
      <mesh position={[0, 0, PLUG.z1 - 0.025]} rotation={[Math.PI / 2, 0, 0]} material={M.backM}><cylinderGeometry args={[0.22, 0.22, 0.05, 64]} /></mesh>
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.1; return (
        <group key={"bb" + i} rotation={[0, 0, a]}><mesh geometry={bevelBox(0.62, 0.05, 0.03, 0.006)} material={M.steel} position={[0.52, 0, PLUG.z1 - 0.02]} /></group>
      ); })}
      {/* domed bolt heads round the face's outer annulus */}
      {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2, r = 0.865; return <mesh key={"b" + i} geometry={g.boltHead} material={M.chrome} position={[r * Math.cos(a), r * Math.sin(a), 0.02 + 0.164]} rotation={[Math.PI / 2, 0, 0]} />; })}
      {/* the hub and the six-spoke capstan wheel (it turns before the door opens: the bolts withdraw) */}
      <group position={[0, 0, 0.22]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.032]} material={M.chrome}><cylinderGeometry args={[0.1, 0.12, 0.06, 64]} /></mesh>
        <group rotation={[0, 0, wheel]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.075]} material={M.steel}><cylinderGeometry args={[0.055, 0.07, 0.04, 48]} /></mesh>
          {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.26; return (
            <group key={"s" + i} rotation={[0, 0, a]}>
              <mesh position={[0.23, 0, 0.075]} rotation={[0, 0, Math.PI / 2]} material={M.chrome}><cylinderGeometry args={[0.016, 0.02, 0.36, 24]} /></mesh>
              <mesh position={[0.42, 0, 0.075]} material={M.chrome}><sphereGeometry args={[0.034, 32, 16]} /></mesh>
            </group>
          ); })}
        </group>
      </group>
      {/* the combination dial above the hub */}
      <group position={[0, 0.47, 0.22 - 0.024]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.01]} material={M.chrome}><cylinderGeometry args={[0.095, 0.1, 0.02, 64]} /></mesh>
        <mesh position={[0, 0, 0.0212]} material={M.dial}><circleGeometry args={[0.085, 64]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.0375]} material={M.steel}><cylinderGeometry args={[0.03, 0.036, 0.03, 40]} /></mesh>
      </group>
      {/* the hinge arm: two stand-off blocks bolted on the face's right rim, the arm forward of the face to the pin barrel */}
      {[-0.44, 0.44].map((y) => (
        <group key={"arm" + y}>
          <mesh geometry={bevelBox(0.16, 0.18, 0.18, 0.02)} material={M.steel} position={[0.86, y, 0.276]} />
          <mesh geometry={bevelBox(DS.pin[0] - 0.8, 0.16, 0.12, 0.02)} material={M.steel} position={[(0.8 + DS.pin[0]) / 2, y, DS.pin[1]]} />
        </group>
      ))}
    </group>
  );
};

// ── a caged bulkhead lamp (a real cast fitting on the wall or ceiling: a glass dome inside a steel cage) ────────────────────
const Bulkhead = ({ position, rotation = [0, 0, 0], warm = true }) => {
  const M = mats();
  return (
    <group position={position} rotation={rotation}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={M.cage}><cylinderGeometry args={[0.1, 0.11, 0.04, 40]} /></mesh>
      <mesh position={[0, 0, 0.03]} material={warm ? M.warm : M.cool}><sphereGeometry args={[0.075, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0, 0.03]} rotation={[Math.PI / 2, (i * Math.PI) / 4, 0]} material={M.cage}><torusGeometry args={[0.08, 0.006, 8, 40, Math.PI]} /></mesh>)}
    </group>
  );
};

/** <DoorSet f deg wheel /> — deg: the door's opening angle (degrees), wheel: the capstan wheel's turn (radians) */
export const DoorSet = ({ f, deg = 0, wheel = 0 }) => {
  const M = mats(), g = geos();
  const th = (deg * Math.PI) / 180;
  const aW = DS.ax1 - DS.ax0, aD = DS.az;
  const vW = 2 * DS.vx, vD = -DS.wt - DS.vz, vzc = (-DS.wt + DS.vz) / 2;
  const units = useMemo(() => {
    const out = [];
    for (const z of [-1.55, -2.65, -3.75, -4.85, -5.95]) { out.push([-DS.vx + 0.24, z, Math.PI / 2]); out.push([DS.vx - 0.24, z, -Math.PI / 2]); }
    for (const x of [-1.25, -0.2, 0.85]) out.push([x + 0.2, DS.vz + 0.24, 0]);
    return out;
  }, []);
  return (
    <group>
      {/* ── the antechamber (receives the key, never casts it) ── */}
      <mesh ref={noShadow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, aD / 2]} material={M.floorA}><planeGeometry args={[aW, aD]} /></mesh>
      <mesh ref={noShadow} position={[DS.ax0, DS.ah / 2, aD / 2]} rotation={[0, Math.PI / 2, 0]} material={M.wallS}><planeGeometry args={[aD, DS.ah]} /></mesh>
      <mesh ref={noShadow} position={[DS.ax1, DS.ah / 2, aD / 2]} rotation={[0, -Math.PI / 2, 0]} material={M.wallS}><planeGeometry args={[aD, DS.ah]} /></mesh>
      <mesh ref={noShadow} position={[0, DS.ah, aD / 2]} rotation={[Math.PI / 2, 0, 0]} material={M.ceil}><planeGeometry args={[aW, aD]} /></mesh>
      {[1.2, 3.8, 6.4].map((z) => <mesh key={"bm" + z} ref={noShadow} geometry={bevelBox(aW, 0.22, 0.18, 0.01)} material={M.beam} position={[0, DS.ah - 0.11, z]} />)}
      {[DS.ax0, DS.ax1].map((x, i) => <mesh key={"sk" + i} ref={noShadow} geometry={bevelBox(0.03, 0.14, aD, 0.006)} material={M.trim} position={[x + (i ? -0.015 : 0.015), 0.07, aD / 2]} />)}
      <mesh ref={noShadow} geometry={bevelBox(aW, 0.14, 0.03, 0.006)} material={M.trim} position={[0, 0.07, 0.016]} />
      <Bulkhead position={[-2.25, 2.62, 0.002]} />
      <Bulkhead position={[2.25, 2.62, 0.002]} />
      <pointLight position={[-2.25, 2.55, 0.25]} color="#FFC890" intensity={1.1} distance={3.2} decay={2} />
      <pointLight position={[2.25, 2.55, 0.25]} color="#FFC890" intensity={1.1} distance={3.2} decay={2} />

      {/* ── the door wall, its bore, the frame plate and its ring (the wall casts: it shapes the light that falls in) ── */}
      <mesh geometry={g.wall} material={M.wallU} />
      <mesh geometry={g.bore} material={M.bore} position={[0, DS.cy, -DS.wt / 2]} ref={noShadow} />
      <group position={[0, DS.cy, 0]}>
        <mesh geometry={g.frame} material={M.frame} position={[0, 0, 0.0]} />
        <mesh geometry={g.ring} material={M.chrome} position={[0, 0, 0.092]} />
        {/* the hinge's pin barrel on its two brackets (fixed to the frame) */}
        <mesh position={[DS.pin[0], 0, DS.pin[1]]} material={M.steel}><cylinderGeometry args={[0.085, 0.085, 1.22, 64]} /></mesh>
        <mesh position={[DS.pin[0], 0, DS.pin[1]]} material={M.chrome}><cylinderGeometry args={[0.04, 0.04, 1.62, 32]} /></mesh>
        {[-0.64, 0.64].map((y) => <mesh key={"cap" + y} position={[DS.pin[0], y, DS.pin[1]]} material={M.chrome}><cylinderGeometry args={[0.095, 0.095, 0.05, 64]} /></mesh>)}
        {[-0.68, 0.68].map((y) => <mesh key={"br" + y} geometry={bevelBox(0.18, 0.16, DS.pin[1] - 0.1 + 0.06, 0.015)} material={M.frame} position={[DS.pin[0], y + (y > 0 ? 0.08 : -0.08), (DS.pin[1] + 0.1) / 2]} />)}
        {/* the door, swung on the pin */}
        <group position={[DS.pin[0], 0, DS.pin[1]]} rotation={[0, th, 0]}>
          <group position={[-DS.pin[0], 0, -DS.pin[1]]}><DoorLeaf wheel={wheel} /></group>
        </group>
      </group>

      {/* ── the empty vault (lining and ceiling receive, never cast) ── */}
      <mesh ref={noShadow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, vzc]} material={M.floorV}><planeGeometry args={[vW, vD]} /></mesh>
      <mesh ref={noShadow} position={[-DS.vx, DS.vh / 2, vzc]} rotation={[0, Math.PI / 2, 0]} material={M.wallV}><planeGeometry args={[vD, DS.vh]} /></mesh>
      <mesh ref={noShadow} position={[DS.vx, DS.vh / 2, vzc]} rotation={[0, -Math.PI / 2, 0]} material={M.wallV}><planeGeometry args={[vD, DS.vh]} /></mesh>
      <mesh ref={noShadow} position={[0, DS.vh / 2, DS.vz]} material={M.wallV}><planeGeometry args={[vW, DS.vh]} /></mesh>
      <mesh ref={noShadow} position={[0, DS.vh, vzc]} rotation={[Math.PI / 2, 0, 0]} material={M.ceil}><planeGeometry args={[vW, vD]} /></mesh>
      {[-2.2, -4.4].map((z) => <mesh key={"vb" + z} ref={noShadow} geometry={bevelBox(vW, 0.16, 0.14, 0.01)} material={M.beam} position={[0, DS.vh - 0.08, z]} />)}
      {units.map(([x, z, ry], i) => <mesh key={"u" + i} geometry={g.unit} material={M.shelf} position={[x, 0.002, z]} rotation={[0, ry, 0]} />)}
      <Bulkhead position={[0, DS.vh - 0.002, -3.3]} rotation={[Math.PI / 2, 0, 0]} warm={false} />
      <pointLight position={[0, DS.vh - 0.25, -3.3]} color="#CFE0FF" intensity={1.6} distance={6} decay={2} />
      <DustMotes f={f} position={[0.5, 1.2, -2.4]} box={[2.2, 2.2, 3.2]} n={90} size={0.01} opacity={0.32} seed={146} />
    </group>
  );
};
