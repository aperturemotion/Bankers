// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) builder L — STARBASE, BOCA CHICA, TEXAS, AT BLUE DUSK (origin [2400, 0, 0]).
//   Only the real place: the Starship stack (l46_rocket) on the Orbital Launch Mount — the square ring table on six legs, its hold-down
//   clamps round the opening, the booster quick-disconnect, the water-cooled steel deflector plate under it — on its concrete pad; the
//   launch tower beside it (a square steel lattice ≈ 146 m tall, its lightning mast, the two "chopstick" arms parked open low on it, the
//   ship quick-disconnect arm swung back against it, white work lights up its corners and red aviation lights); the tank farm low in the
//   distance; flat coastal grass running out to the water; a blue dusk sky with a thin warm line on the horizon; Bankers-blue haze.
//   PeakSet: the same stack high over a cloud deck, its plume bright under it, a darker sky.
//   Local coords: the stack's axis at x = z = 0, the camera side +z, the tower at +x, the water beyond z < −95.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { std, rnd, ease, easeOut, Glow } from "./kit";
import { wAt } from "./windows";
import { Stack } from "./l46_rocket";
import { Smoke, Flame, Plume, CloudTops } from "./l46_fx";
import { grassTex, padTex, cloudTex, skyTex, PEAK_HAZE } from "./l46_tex";

export const ORIGIN = [2400, 0, 0];
export const PAD_Y = 20.5;                      // the booster's base on the mount
export const L = (x, y, z) => [ORIGIN[0] + x, ORIGIN[1] + y, ORIGIN[2] + z];
// ── the clock (all from the words) ─────────────────────────────────────────────────────────────────────────────────────
export const LT = () => {
  const ign = wAt("hit", 640);                  // "the stock hit": the 33 engines light
  return { ign, rel: ign + 7, high: wAt("high,", 660) };
};
const ACC = 0.06;                               // m / f² once released (the film's lift-off, faster than life so it clears the tower on "high,")
export const rocketY = (f) => { const t = LT(); return PAD_Y + (f > t.rel ? 0.5 * ACC * (f - t.rel) ** 2 : 0); };
// the light-up: visible on the word's first frame (≈ 0.3 at ign + 1), full by ign + 6 — a real start-up, no one-frame pop
export const flameS = (f) => easeOut(f, LT().ign - 1, LT().ign + 6);
export const PEAK_Y0 = 150, PEAK_V = 0.6, PEAK_DECK = 60;       // the peak: the stack's base height and climb (m / f) from its window's start

// ── the haze (a 150-m stack needs a thin one) ───────────────────────────────────────────────────────────────────────────
export const L46_FOG = 0.0018, L46_FOG_PEAK = 0.0009;
const FogAt = ({ density, color }) => {
  const { scene } = useThree();
  useFrame(() => { if (scene.fog) { scene.fog.density = density; if (color) scene.fog.color.set(color); } }, -2);
  return null;
};
// ── the sky dome: centred on the camera (so the far plane never cuts it), unlit, un-fogged ────────────────────────────────
const SkyDome = ({ kind }) => {
  const { camera } = useThree();
  const tex = useMemo(() => skyTex(kind), [kind]);
  return (
    <group position={[camera.position.x - ORIGIN[0], camera.position.y - ORIGIN[1], camera.position.z - ORIGIN[2]]}>
      <mesh renderOrder={-5} userData={{ noShadow: true }}>
        <sphereGeometry args={[520, 64, 48]} />
        <meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
};
// the stainless steel's reflections: a PMREM of the same dusk sky (the room environment would mirror a white studio)
const envCache = new Map();
export const useDuskEnv = (kind) => {
  const { gl } = useThree();
  return useMemo(() => {
    const key = kind;
    if (envCache.has(key) && envCache.get(key).gl === gl) return envCache.get(key).tex;
    const sc = new THREE.Scene();
    const m = new THREE.Mesh(new THREE.SphereGeometry(100, 64, 32), new THREE.MeshBasicMaterial({ map: skyTex(kind), side: THREE.BackSide, toneMapped: false }));
    sc.add(m);
    // the ground half: dark flats, a little lighter toward the horizon
    const gr = new THREE.Mesh(new THREE.CircleGeometry(99, 64), new THREE.MeshBasicMaterial({ color: kind === "peak" ? "#56688A" : "#0E1E33" }));
    gr.rotation.x = -Math.PI / 2; gr.position.y = -6; sc.add(gr);
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(sc, 0.02).texture;
    pm.dispose();
    envCache.set(key, { gl, tex });
    return tex;
  }, [gl, kind]);
};

// ══ THE ORBITAL LAUNCH MOUNT ═══════════════════════════════════════════════════════════════════════════════════════
const tableGeo = () => {
  const s = new THREE.Shape(); const h = 12;
  s.moveTo(-h, -h); s.lineTo(h, -h); s.lineTo(h, h); s.lineTo(-h, h); s.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, 5.3, 0, Math.PI * 2, true); s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: 4.6, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2, curveSegments: 64 });
  g.rotateX(-Math.PI / 2);          // extrude along +y
  return g;
};
const Mount = () => {
  const M = useMemo(() => ({
    steel: std("#6B7078", 0.55, 0.55), dark: std("#3E4248", 0.6, 0.5), plate: std("#4E5257", 0.42, 0.75), clamp: std("#2E3135", 0.5, 0.6),
    pipe: std("#8C9197", 0.4, 0.7),
  }), []);
  const G = useMemo(() => ({ table: tableGeo() }), []);
  const legs = [30, 90, 150, 210, 270, 330].map((a) => [Math.sin(a * Math.PI / 180) * 9.6, Math.cos(a * Math.PI / 180) * 9.6, a]);
  return (
    <group>
      {/* the table: y 15.6 → 20.3, a square ring 24 m across with the 10.6 m opening */}
      <mesh geometry={G.table} material={M.steel} position={[0, 15.6, 0]} />
      {/* six legs, tapered steel-clad columns on footings */}
      {legs.map(([x, z, a], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, -a * Math.PI / 180, 0]}>
          <mesh material={M.steel} position={[0, 7.9, 0]}><boxGeometry args={[2.6, 15.6, 3.4]} /></mesh>
          <mesh material={M.dark} position={[0, 0.5, 0]}><boxGeometry args={[4.0, 1.0, 4.8]} /></mesh>
          <mesh material={M.dark} position={[0, 14.6, 0]}><boxGeometry args={[3.2, 1.6, 4.0]} /></mesh>
        </group>
      ))}
      {/* the hold-down clamps round the opening, the booster quick-disconnect on the tower side */}
      {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return <mesh key={i} material={M.clamp} position={[Math.sin(a) * 5.9, 20.95, Math.cos(a) * 5.9]} rotation={[0, a, 0]}><boxGeometry args={[0.9, 1.1, 1.0]} /></mesh>; })}
      <mesh material={M.dark} position={[8.0, 22.0, 0]}><boxGeometry args={[4.4, 3.2, 3.6]} /></mesh>
      <mesh material={M.pipe} position={[8.0, 18.0, 2.6]}><cylinderGeometry args={[0.45, 0.45, 9, 24]} /></mesh>
      {/* the water-cooled steel deflector plate under the opening */}
      <mesh material={M.plate} position={[0, 0.35, 0]}><cylinderGeometry args={[8.5, 9.2, 0.7, 64]} /></mesh>
    </group>
  );
};

// ══ THE LAUNCH TOWER ═══════════════════════════════════════════════════════════════════════════════════════════════
const TW = { x: 27, z: -5, w: 11, h: 146, n: 16 };
const Tower = () => {
  const mat = useMemo(() => std("#5A5F66", 0.62, 0.55), []);
  const mesh = useMemo(() => {
    const ms = [];
    const sh = TW.h / TW.n, hw = TW.w / 2;
    const add = (p, q, t) => {     // a member from p to q, t thick
      const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q), d = b.clone().sub(a), len = d.length();
      const m = new THREE.Matrix4(), quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      m.compose(a.clone().add(b).multiplyScalar(0.5), quat, new THREE.Vector3(t, len, t));
      ms.push(m);
    };
    const C = [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]];
    for (const [x, z] of C) add([x, 0, z], [x, TW.h, z], 1.15);
    for (let s = 0; s < TW.n; s++) {
      const y0 = s * sh, y1 = y0 + sh;
      for (let k = 0; k < 4; k++) {
        const [x0, z0] = C[k], [x1, z1] = C[(k + 1) % 4];
        add([x0, y0 + 0.3, z0], [x1, y0 + 0.3, z1], 0.55);
        add([x0, y0 + 0.4, z0], [x1, y1 - 0.4, z1], 0.4);
        add([x1, y0 + 0.4, z1], [x0, y1 - 0.4, z0], 0.4);
      }
    }
    for (let k = 0; k < 4; k++) { const [x0, z0] = C[k], [x1, z1] = C[(k + 1) % 4]; add([x0, TW.h, z0], [x1, TW.h, z1], 0.6); }
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, ms.length);
    ms.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
    return im;
  }, [mat]);
  const M = useMemo(() => ({ arm: std("#6A6F76", 0.55, 0.55), dark: std("#2F3237", 0.6, 0.5), pipe: std("#8C9197", 0.4, 0.7) }), []);
  const hw = TW.w / 2, face = -hw;     // the face toward the stack
  // the chopsticks: carriage on the stack-side face at y ≈ 64; two arms 36 m long, parked open (65° off the stack direction)
  const armY = 66, arm = (side) => (
    <group position={[face - 0.6, armY, side * 3.2]} rotation={[0, Math.PI - side * 65 * Math.PI / 180 * -1, 0]}>
      <mesh material={M.arm} position={[18, 0, 0]}><boxGeometry args={[36, 2.6, 1.8]} /></mesh>
      <mesh material={M.dark} position={[34.5, -1.6, 0]}><boxGeometry args={[2.4, 0.8, 1.6]} /></mesh>
    </group>
  );
  return (
    <group position={[TW.x, 0, TW.z]}>
      <primitive object={mesh} />
      {/* the floors' grating at the top and the work platforms (solid decks every 4th section) */}
      {[4, 8, 12, 16].map((s) => <mesh key={s} material={M.dark} position={[0, (s * TW.h) / TW.n - 0.2, 0]}><boxGeometry args={[TW.w - 0.6, 0.35, TW.w - 0.6]} /></mesh>)}
      {/* the lightning mast */}
      <mesh material={M.arm} position={[0, TW.h + 7, 0]}><cylinderGeometry args={[0.22, 0.55, 14, 16]} /></mesh>
      {/* the chopsticks' carriage and arms */}
      <mesh material={M.dark} position={[face - 1.2, armY + 1, 0]}><boxGeometry args={[2.4, 9, 9.6]} /></mesh>
      {arm(1)}{arm(-1)}
      {/* the ship quick-disconnect arm, swung back flat against the tower's front */}
      <mesh material={M.arm} position={[-1, 127, hw + 1.6]}><boxGeometry args={[18, 2.8, 2.4]} /></mesh>
      {/* a vertical propellant pipe run up the back corner */}
      <mesh material={M.pipe} position={[hw + 0.9, TW.h / 2, -hw + 1.2]}><cylinderGeometry args={[0.5, 0.5, TW.h, 16]} /></mesh>
      {/* the lights: white work lights up the stack-side corners, red aviation lights at the top and mid-height */}
      {Array.from({ length: 8 }, (_, i) => (
        <React.Fragment key={i}>
          <Glow position={[face - 0.9, 12 + i * 17.5, hw + 0.4]} size={3.2} color="#F2F6FF" opacity={0.85} />
          <Glow position={[face - 0.9, 18 + i * 17.5, -hw - 0.4]} size={3.0} color="#F2F6FF" opacity={0.8} />
        </React.Fragment>
      ))}
      {[[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]].map(([x, z], i) => <Glow key={"r" + i} position={[x * 1.08, TW.h + 0.8, z * 1.08]} size={2.6} color="#FF3A2A" opacity={0.95} />)}
      <Glow position={[0, TW.h + 14.5, 0]} size={2.8} color="#FF3A2A" opacity={0.95} />
      {[[-hw, hw], [hw, -hw]].map(([x, z], i) => <Glow key={"m" + i} position={[x * 1.08, 73, z * 1.08]} size={2.2} color="#FF3A2A" opacity={0.85} />)}
    </group>
  );
};

// ══ THE TANK FARM (low, in the distance, behind and left of the pad) ════════════════════════════════════════════════
const TankFarm = () => {
  const M = useMemo(() => ({ tank: std("#C7CCD2", 0.45, 0.35), dark: std("#3A3E44", 0.6, 0.4) }), []);
  const v = [[-96, -58], [-108, -50], [-120, -60], [-104, -72], [-118, -76]];
  const hz = [[-80, -82], [-80, -90], [-80, -98]];
  return (
    <group>
      {v.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh material={M.tank} position={[0, 13, 0]}><cylinderGeometry args={[4.2, 4.2, 26, 48]} /></mesh>
          <mesh material={M.tank} position={[0, 26, 0]} scale={[1, 0.35, 1]}><sphereGeometry args={[4.2, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
          <Glow position={[0, 28.2, 0]} size={1.6} color="#FF3A2A" opacity={0.8} />
        </group>
      ))}
      {hz.map(([x, z], i) => (
        <group key={"h" + i} position={[x, 0, z]}>
          <mesh material={M.tank} position={[0, 3.2, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[2.1, 2.1, 22, 48]} /></mesh>
          {[-8, 0, 8].map((o) => <mesh key={o} material={M.dark} position={[o, 0.6, 0]}><boxGeometry args={[0.8, 1.2, 3.6]} /></mesh>)}
        </group>
      ))}
      <Glow position={[-90, 6, -66]} size={5} color="#FFD9A8" opacity={0.6} />
    </group>
  );
};

// ══ THE GROUND, THE WATER ══════════════════════════════════════════════════════════════════════════════════════════
const Ground = ({ env }) => {
  const M = useMemo(() => ({
    grass: std("#FFFFFF", 0.95, 0.0, { map: grassTex() }),
    pad: std("#FFFFFF", 0.82, 0.0, { map: padTex() }),
    water: std("#0B1E38", 0.07, 0.0, { envMap: env, envMapIntensity: 1.1 }),
    road: std("#3B3F45", 0.8, 0.0),
  }), [env]);
  return (
    <group>
      <mesh material={M.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 280]}><planeGeometry args={[1600, 760]} /></mesh>
      <mesh material={M.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, -420]}><planeGeometry args={[1600, 660]} /></mesh>
      <mesh material={M.pad} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}><planeGeometry args={[96, 96]} /></mesh>
      {/* the pad road out toward the camera side */}
      <mesh material={M.road} rotation={[-Math.PI / 2, 0, 0]} position={[30, 0.04, 140]}><planeGeometry args={[8, 190]} /></mesh>
    </group>
  );
};

// ══ THE SETS ═════════════════════════════════════════════════════════════════════════════════════════════════════
// PadSet: f = the station's frame; lift = true in `launch` (the engines light on "hit"), false = the stack waiting on the pad
export const PadSet = ({ f, lift }) => {
  const env = useDuskEnv("pad");
  const y = lift ? rocketY(f) : PAD_Y, s = lift ? flameS(f) : 0;
  return (
    <group>
      <FogAt density={L46_FOG} />
      <SkyDome kind="pad" />
      <Ground env={env} />
      <Mount />
      <Tower />
      <TankFarm />
      <Stack y={y} env={env} />
      {lift && <Flame y={y} s={s} f={f} />}
      {lift && <Smoke f={f} ign={LT().ign} flame={s} origin={ORIGIN} fogDensity={L46_FOG} />}
      {/* the pad's xenon spotlights from the ground, washing the stack (cool white) */}
      <SpotPair />
    </group>
  );
};
const SpotPair = () => {
  const tg = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 80, 0); return o; }, []);
  return (
    <>
      <primitive object={tg} />
      <spotLight position={[-60, 1.5, 95]} target={tg} intensity={2.6} distance={0} decay={0} angle={0.3} penumbra={0.7} color="#DCE6FF" />
      <spotLight position={[70, 1.5, 80]} target={tg} intensity={1.6} distance={0} decay={0} angle={0.3} penumbra={0.7} color="#DCE6FF" />
      <Glow position={[-60, 1.6, 95]} size={4} color="#E8EEFF" opacity={0.9} />
      <Glow position={[70, 1.6, 80]} size={4} color="#E8EEFF" opacity={0.9} />
    </>
  );
};
// PeakSet: the stack climbing over the cloud deck; f0 = the window's start
export const PeakSet = ({ f, f0 }) => {
  const env = useDuskEnv("peak");
  const y = PEAK_Y0 + PEAK_V * (f - f0);
  const M = useMemo(() => ({ deck: std("#FFFFFF", 1.0, 0.0, { map: cloudTex(), emissive: "#FFFFFF", emissiveMap: cloudTex(), emissiveIntensity: 0.75 }) }), []);
  return (
    <group>
      <FogAt density={L46_FOG_PEAK} color={PEAK_HAZE} />
      <SkyDome kind="peak" />
      <mesh material={M.deck} rotation={[-Math.PI / 2, 0, 0]} position={[0, PEAK_DECK, 0]}><planeGeometry args={[3000, 3000]} /></mesh>
      <CloudTops deck={PEAK_DECK} origin={ORIGIN} fogDensity={L46_FOG_PEAK} />
      <Stack y={y} env={env} />
      <Plume y={y} f={f} />
    </group>
  );
};
