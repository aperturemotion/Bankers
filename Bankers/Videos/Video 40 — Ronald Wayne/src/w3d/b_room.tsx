// @ts-nocheck
// ★ V40 builder B — ATARI'S ENGINEERING FLOOR AT NIGHT (the one set of `atari`, `contract` and `mark`; 1976). Metres, floor y 0, the
//   back wall's inside face at z = BACK, the camera side toward +z. What is in it:
//   · the room: vinyl-tile floor, painted block walls with a cove base, a fissured acoustic-tile ceiling on a T-grid with 2 × 4 ft troffers
//     (one row on, cool), a band of aluminium-framed windows in the back wall onto the blue night (a low industrial park, trees, a mercury
//     street lamp) under the navy Sky in the fog
//   · ATARI in plain capitals on a painted wall sign ("ENGINEERING" under it) — the place is named by its sign, no logo artwork
//   · two upright arcade cabinets against the back wall (generic: woodgrain sides, a plain lit marquee, the monitor showing an alignment
//     cross-hatch — no game artwork), a pinboard with an engineering change notice and a parts list
//   (the drafting table: b_draft.tsx; Wayne's desk and the typewriter: b_type.tsx)
import React, { useMemo } from "react";
import * as THREE from "three";
import { Sky, Glow, std, rnd } from "./kit";
import { vctTex, ceilTex, noiseTex, signTex, screenTex, cabWoodTex, marqueeTex, noticeTex } from "./b_tex";
import { ShadeLayer } from "./b_fakeshade";

export const BACK = -2.4, LEFT = -4.6, RIGHT = 4.0, FRONT = 3.6, CEIL = 3.2;
// the windows in the back wall: a CLERESTORY band high over the drafting corner (the sky above the ATARI sign) and a tall window behind
// Wayne's desk; mullions at the listed x
export const WINS = [{ xs: [-1.6, -0.9, -0.2, 0.5, 1.2, 1.9], y0: 2.3, y1: 3.05 }, { xs: [2.0, 2.62, 3.23, 3.85], y0: 0.85, y1: 3.05 }];
export const paneCentre = (w, i) => (WINS[w].xs[i] + WINS[w].xs[i + 1]) / 2;
export const SIGN = { x: 0.31, y: 2.06, w: 1.0, h: 0.32 };

export const useRoomMats = () => useMemo(() => ({
  floor: new THREE.MeshStandardMaterial({ map: vctTex([(RIGHT - LEFT) / 1.22, (FRONT - BACK) / 1.22]), roughness: 0.42, metalness: 0, color: "#9AA6B8", envMapIntensity: 0.25 }),
  wall: new THREE.MeshStandardMaterial({ map: noiseTex("blockwall", "#5E7090", 16, [6, 3]), roughness: 0.85, envMapIntensity: 0.12 }),
  ceil: new THREE.MeshStandardMaterial({ map: ceilTex([(RIGHT - LEFT) / 0.61, (FRONT - BACK) / 0.61]), roughness: 0.95, color: "#66748C", envMapIntensity: 0.1 }),
  grid: std("#E4E8EE", 0.5, 0.3),
  cove: std("#1F2A3A", 0.6, 0),
  alu: std("#B8C2CF", 0.35, 0.8),
  sill: std("#CBD3DE", 0.5, 0.1),
  glass: new THREE.MeshPhysicalMaterial({ color: "#A9C6EC", transparent: true, opacity: 0.07, roughness: 0.04, metalness: 0, depthWrite: false, envMapIntensity: 1.1 }),
  troffer: new THREE.MeshStandardMaterial({ color: "#E8EEF8", emissive: "#DCE8FA", emissiveIntensity: 1.1, roughness: 0.4 }),
  trofferOff: std("#C9D2DE", 0.5, 0.2),
  ground: std("#22324A", 0.85, 0),
  bld: std("#122440", 0.9, 0),
  lit: new THREE.MeshStandardMaterial({ color: "#FFD9A0", emissive: "#FFC985", emissiveIntensity: 1.6 }),
  tree: std("#0D2038", 0.95, 0),
}), []);

// ── the room shell ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Shell = ({ M }) => {
  const W = RIGHT - LEFT, D = FRONT - BACK;
  const wallBox = (x0, x1, y0, y1, key) => <mesh key={key} position={[(x0 + x1) / 2, (y0 + y1) / 2, BACK - 0.1]} material={M.wall}><boxGeometry args={[x1 - x0, y1 - y0, 0.2]} /></mesh>;
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[(LEFT + RIGHT) / 2, 0, (BACK + FRONT) / 2]} material={M.floor} receiveShadow userData={{ noShadow: false }}><planeGeometry args={[W, D]} /></mesh>
      {/* the back wall around the windows */}
      {wallBox(LEFT, -1.6, 0, CEIL, "a")}{wallBox(-1.6, 1.9, 0, 2.3, "b")}{wallBox(-1.6, 1.9, 3.05, CEIL, "c")}{wallBox(1.9, 2.0, 0, CEIL, "d")}
      {wallBox(2.0, 3.85, 0, 0.85, "e")}{wallBox(2.0, 3.85, 3.05, CEIL, "f")}{wallBox(3.85, RIGHT, 0, CEIL, "g")}
      {/* the side walls (never block the key: no shadow) */}
      <mesh position={[LEFT - 0.1, CEIL / 2, (BACK + FRONT) / 2]} material={M.wall} userData={{ noShadow: true }}><boxGeometry args={[0.2, CEIL, D]} /></mesh>
      <mesh position={[RIGHT + 0.1, CEIL / 2, (BACK + FRONT) / 2]} material={M.wall} userData={{ noShadow: true }}><boxGeometry args={[0.2, CEIL, D]} /></mesh>
      {/* the ceiling and its T-grid (no shadow: the key reaches the floor as a night "moonlight") */}
      <mesh rotation-x={Math.PI / 2} position={[(LEFT + RIGHT) / 2, CEIL, (BACK + FRONT) / 2]} material={M.ceil} userData={{ noShadow: true }}><planeGeometry args={[W, D]} /></mesh>
      <Grid M={M} />
      {/* cove base along the back wall */}
      <mesh position={[(LEFT + RIGHT) / 2, 0.05, BACK + 0.006]} material={M.cove}><boxGeometry args={[W, 0.1, 0.012]} /></mesh>
      {/* the windows: sill boards, mullions, head and foot rails, the glass */}
      {WINS.map((w, k) => { const x0 = w.xs[0], x1 = w.xs[w.xs.length - 1]; return (
        <group key={k}>
          <mesh position={[(x0 + x1) / 2, w.y0 + 0.012, BACK + 0.05]} material={M.sill}><boxGeometry args={[x1 - x0 + 0.08, 0.024, 0.16]} /></mesh>
          {w.xs.map((x, i) => <mesh key={i} position={[x, (w.y0 + w.y1) / 2, BACK - 0.06]} material={M.alu}><boxGeometry args={[0.05, w.y1 - w.y0, 0.1]} /></mesh>)}
          {[w.y0 + 0.025, w.y1 - 0.025].map((y, i) => <mesh key={"r" + i} position={[(x0 + x1) / 2, y, BACK - 0.06]} material={M.alu}><boxGeometry args={[x1 - x0, 0.05, 0.1]} /></mesh>)}
          <mesh position={[(x0 + x1) / 2, (w.y0 + w.y1) / 2, BACK - 0.08]} material={M.glass} userData={{ noShadow: true }}><planeGeometry args={[x1 - x0, w.y1 - w.y0]} /></mesh>
        </group>
      ); })}
    </group>
  );
};
// the suspended ceiling's T-grid and the troffers (2 × 4 ft); the row over the drafting table is ON
const Grid = ({ M }) => {
  const geo = useMemo(() => {
    const parts = [];
    for (let x = LEFT; x <= RIGHT + 1e-6; x += 0.61) { const g = new THREE.BoxGeometry(0.024, 0.012, FRONT - BACK); g.translate(x, CEIL - 0.008, (BACK + FRONT) / 2); parts.push(g); }
    for (let z = BACK; z <= FRONT + 1e-6; z += 0.61) { const g = new THREE.BoxGeometry(RIGHT - LEFT, 0.012, 0.024); g.translate((LEFT + RIGHT) / 2, CEIL - 0.008, z); parts.push(g); }
    return mergeBoxes(parts);
  }, []);
  const tro = [];
  for (const z of [-1.18, 0.65, 2.48]) for (const x of [LEFT + 0.61 * 2, LEFT + 0.61 * 5, LEFT + 0.61 * 8, LEFT + 0.61 * 11]) tro.push([x + 0.305, z]);
  return (
    <group>
      <mesh geometry={geo} material={M.grid} userData={{ noShadow: true }} />
      {tro.map(([x, z], i) => {
        const on = false;
        return (
          <group key={i} position={[x, CEIL - 0.014, z]}>
            <mesh rotation-x={Math.PI / 2} material={on ? M.troffer : M.trofferOff} userData={{ noShadow: true }}><planeGeometry args={[0.58, 1.18]} /></mesh>
            {/* the prismatic lens's frame */}
            <mesh position={[0, -0.006, 0]} material={M.alu} userData={{ noShadow: true }}><boxGeometry args={[0.6, 0.01, 0.02]} /></mesh>
          </group>
        );
      })}
    </group>
  );
};
// merge plain BoxGeometries (no material groups) into one
export const mergeBoxes = (parts) => {
  let n = 0; parts.forEach((g) => { n += g.index ? g.index.count : g.attributes.position.count; });
  const pos = [], nor = [], uv = [];
  parts.forEach((g) => { const ng = g.index ? g.toNonIndexed() : g; pos.push(...ng.attributes.position.array); nor.push(...ng.attributes.normal.array); uv.push(...ng.attributes.uv.array); });
  const m = new THREE.BufferGeometry();
  m.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); m.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  m.computeBoundingSphere(); return m;
};

// ── outside the windows: a parking lot, a low industrial park, trees, a mercury street lamp — all inside the fog ──────────────────────
const Outside = ({ M }) => {
  const blds = useMemo(() => [[-14, -26, 22, 5, 10], [10, -30, 18, 6, 12], [26, -40, 26, 7, 14], [-30, -44, 24, 8, 12], [0, -55, 30, 9, 16]], []);
  const trees = useMemo(() => Array.from({ length: 16 }, (_, i) => [-24 + i * 3.4 + Math.sin(i * 7) * 1.2, -17 - Math.abs(Math.sin(i * 3)) * 3, 3.5 + Math.abs(Math.sin(i * 5)) * 2.5]), []);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, BACK - 40]} material={M.ground} userData={{ noShadow: true }}><planeGeometry args={[160, 76]} /></mesh>
      {blds.map(([x, z, w, h, d], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, h / 2, 0]} material={M.bld} userData={{ noShadow: true }}><boxGeometry args={[w, h, d]} /></mesh>
          {Array.from({ length: 6 }, (_, j) => (j + i) % 3 !== 1 && <mesh key={j} position={[-w / 2 + (j + 0.7) * w / 6.4, h * 0.55, d / 2 + 0.02]} material={M.lit} userData={{ noShadow: true }}><planeGeometry args={[0.9, 0.5]} /></mesh>)}
        </group>
      ))}
      {trees.map(([x, z, h], i) => (
        <mesh key={i} position={[x, h / 2, z]} material={M.tree} userData={{ noShadow: true }}><coneGeometry args={[h * 0.32, h, 9]} /></mesh>
      ))}
      {/* the mercury-vapour street lamp in the lot (cool white, a small light in the blue) */}
      <group position={[4.5, 0, BACK - 9]}>
        <mesh position={[0, 3.6, 0]} userData={{ noShadow: true }}><cylinderGeometry args={[0.06, 0.09, 7.2, 10]} /><meshStandardMaterial color="#1C2838" roughness={0.6} metalness={0.4} /></mesh>
        <mesh position={[-0.5, 7.1, 0]} userData={{ noShadow: true }}><boxGeometry args={[1.0, 0.08, 0.08]} /><meshStandardMaterial color="#1C2838" /></mesh>
        <mesh position={[-0.95, 7.0, 0]} userData={{ noShadow: true }}><boxGeometry args={[0.5, 0.1, 0.24]} /><meshStandardMaterial color="#E6F0FF" emissive="#D6E6FF" emissiveIntensity={2.2} /></mesh>
        <Glow position={[-0.95, 6.9, 0]} size={3.2} color="#CFE0FF" opacity={0.5} />
      </group>
      <Stars />
      <Sky zenith="#020C20" mid="#082856" horizon="#3A6CB0" glowAt={0.5} radius={380} />
    </group>
  );
};

// a sparse field of faint stars over the night (fog-free points far out, only above ~12° elevation)
const Stars = () => {
  const g = useMemo(() => {
    const p = [];
    for (let i = 0; i < 700; i++) { const az = rnd(i * 3 + 1) * Math.PI * 2, el = 0.2 + Math.pow(rnd(i * 7 + 2), 0.8) * 1.3, R = 300; p.push(R * Math.cos(el) * Math.sin(az), R * Math.sin(el), R * Math.cos(el) * Math.cos(az)); }
    const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); return b;
  }, []);
  return <points geometry={g}><pointsMaterial color="#C8D8F2" size={1.6} sizeAttenuation={false} fog={false} transparent opacity={0.7} depthWrite={false} /></points>;
};
// ── the ATARI wall sign ────────────────────────────────────────────────────────────────────────────────────────────────────────
const WallSign = () => {
  const m = useMemo(() => { const t = signTex(); return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#FFFFFF", emissiveIntensity: 0.22, roughness: 0.55 }); }, []);
  return (
    <group position={[SIGN.x, SIGN.y, BACK + 0.02]}>
      <mesh material={m} position={[0, 0, 0.012]}><boxGeometry args={[SIGN.w, SIGN.h, 0.02]} /></mesh>
      {/* four standoff bolts */}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * (SIGN.w / 2 - 0.04), b * (SIGN.h / 2 - 0.04), 0.028]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.008, 0.008, 0.012, 10]} /><meshStandardMaterial color="#C8D2DE" metalness={0.8} roughness={0.3} /></mesh>)}
    </group>
  );
};
// the pinboard under the sign, right of the cabinet: a cork board with two pinned sheets
const Pinboard = () => {
  const cork = useMemo(() => new THREE.MeshStandardMaterial({ map: noiseTex("cork", "#8A6A48", 40, [2, 1]), roughness: 0.95 }), []);
  const s0 = useMemo(() => new THREE.MeshStandardMaterial({ map: noticeTex(0), roughness: 0.85 }), []);
  const s1 = useMemo(() => new THREE.MeshStandardMaterial({ map: noticeTex(1), roughness: 0.85 }), []);
  return (
    <group position={[-1.45, 1.5, BACK + 0.01]}>
      <mesh material={cork} position={[0, 0, 0.01]}><boxGeometry args={[0.62, 0.46, 0.02]} /></mesh>
      <mesh position={[0, 0, 0.01]}><boxGeometry args={[0.65, 0.49, 0.012]} /><meshStandardMaterial color="#6E5A42" roughness={0.6} /></mesh>
      <mesh material={s0} position={[-0.14, 0.01, 0.026]} rotation-z={0.03}><boxGeometry args={[0.2, 0.26, 0.0008]} /></mesh>
      <mesh material={s1} position={[0.15, -0.02, 0.026]} rotation-z={-0.04}><boxGeometry args={[0.2, 0.26, 0.0008]} /></mesh>
      {[[-0.14, 0.13], [0.15, 0.1]].map(([x, y], i) => <mesh key={i} position={[x, y, 0.032]}><sphereGeometry args={[0.007, 10, 8]} /><meshStandardMaterial color="#2E6FC8" roughness={0.3} /></mesh>)}
    </group>
  );
};

// ── an upright arcade cabinet (generic): the side profile extruded, woodgrain laminate sides, black front, lit marquee, monitor ────────
const PROFILE = [[40, 0], [740, 0], [740, 1780], [270, 1780], [205, 1755], [205, 1560], [265, 1530], [310, 1490], [235, 1075], [65, 1000], [25, 965], [25, 900], [65, 880], [65, 60], [40, 40]];
const CAB_W = 0.64;
const segPose = (p0, p1, out = 0.004) => {   // a plane on the profile segment p0–p1 (mm: depth, height), facing outward (front/up)
  const [A, B] = p0[1] < p1[1] ? [p0, p1] : [p1, p0];
  const ay = A[1] / 1000, az = -A[0] / 1000, by = B[1] / 1000, bz = -B[0] / 1000;
  const th = Math.atan2(bz - az, by - ay), L = Math.hypot(bz - az, by - ay);
  const ny = -Math.sin(th), nz = Math.cos(th);
  return { pos: [0, (ay + by) / 2 + ny * out, (az + bz) / 2 + nz * out], rotX: th, L };
};
export const Cabinet = ({ position, ry = 0, screen = 0, marquee = 0 }) => {
  const geo = useMemo(() => {
    const s = new THREE.Shape(); PROFILE.forEach(([d, y], i) => (i ? s.lineTo(d / 1000, y / 1000) : s.moveTo(d / 1000, y / 1000)));
    const g = new THREE.ExtrudeGeometry(s, { depth: CAB_W, bevelEnabled: false });
    g.rotateY(Math.PI / 2);   // shape x (depth back) → −z; extrusion → +x
    g.translate(-CAB_W / 2, 0, 0); g.computeVertexNormals();
    return g;
  }, []);
  const M = useMemo(() => {
    const wood = cabWoodTex();
    const scr = screenTex(screen), mq = marqueeTex(marquee);
    return {
      side: new THREE.MeshStandardMaterial({ map: wood, roughness: 0.5, side: THREE.DoubleSide }),
      front: std("#111722", 0.6, 0.1, { side: THREE.DoubleSide }),
      screen: new THREE.MeshStandardMaterial({ map: scr, emissiveMap: scr, emissive: "#BFD6FF", emissiveIntensity: 1.3, roughness: 0.15 }),
      bezel: std("#05080D", 0.4, 0.2),
      marq: new THREE.MeshStandardMaterial({ map: mq, emissiveMap: mq, emissive: "#FFFFFF", emissiveIntensity: 1.1, roughness: 0.3 }),
      steel: std("#A6B0BC", 0.35, 0.85), coinLamp: new THREE.MeshStandardMaterial({ color: "#FFB45A", emissive: "#FF9A3A", emissiveIntensity: 2.2 }),
      btn: std("#DCE6F2", 0.3, 0.1), knob: std("#0E1218", 0.4, 0.2), stick: std("#9AA6B4", 0.3, 0.9),
    };
  }, [screen, marquee]);
  const scr = segPose([310, 1490], [235, 1075], 0.003);
  const mq = segPose([205, 1755], [205, 1560], 0.004);
  const cp = segPose([65, 1000], [235, 1075], 0.0);
  return (
    <group position={position} rotation-y={ry}>
      <mesh geometry={geo} material={[M.side, M.front]} castShadow receiveShadow />
      {/* the monitor bezel and screen on the slanted face */}
      <group position={scr.pos} rotation-x={scr.rotX}>
        <mesh material={M.bezel}><boxGeometry args={[CAB_W - 0.08, scr.L - 0.02, 0.004]} /></mesh>
        <mesh material={M.screen} position={[0, 0, 0.0035]}><planeGeometry args={[CAB_W - 0.2, scr.L - 0.12]} /></mesh>
      </group>
      <Glow position={[scr.pos[0], scr.pos[1], scr.pos[2] + 0.12]} size={0.9} color="#9CC2FF" opacity={0.22} />
      {/* the marquee */}
      <mesh material={M.marq} position={mq.pos} rotation-x={mq.rotX}><planeGeometry args={[CAB_W - 0.04, mq.L - 0.03]} /></mesh>
      {/* the control panel: a joystick and two buttons on the slanted lid */}
      <group position={cp.pos} rotation-x={cp.rotX + Math.PI / 2}>
        <mesh material={M.knob} position={[-0.12, 0.012, 0]}><cylinderGeometry args={[0.03, 0.034, 0.02, 20]} /></mesh>
        <mesh material={M.stick} position={[-0.12, 0.05, 0]}><cylinderGeometry args={[0.005, 0.005, 0.07, 10]} /></mesh>
        <mesh material={M.knob} position={[-0.12, 0.09, 0]}><sphereGeometry args={[0.018, 16, 12]} /></mesh>
        {[0.06, 0.14].map((x, i) => <mesh key={i} material={M.btn} position={[x, 0.008, 0.01]}><cylinderGeometry args={[0.016, 0.016, 0.014, 18]} /></mesh>)}
      </group>
      {/* the coin door: a steel plate, two coin entries lit orange */}
      <group position={[0, 0.49, -0.063]}>
        <mesh material={M.steel}><boxGeometry args={[0.3, 0.38, 0.006]} /></mesh>
        {[-0.07, 0.07].map((x, i) => <mesh key={i} material={M.coinLamp} position={[x, 0.08, 0.004]}><boxGeometry args={[0.03, 0.05, 0.004]} /></mesh>)}
        {[-0.07, 0.07].map((x, i) => <mesh key={"r" + i} material={M.knob} position={[x, 0.0, 0.005]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.012, 0.012, 0.006, 14]} /></mesh>)}
        <mesh material={M.knob} position={[0, -0.12, 0.005]}><boxGeometry args={[0.04, 0.012, 0.004]} /></mesh>
      </group>
    </group>
  );
};

// ── the whole room (without the drafting table / desk, which the stations place) ──────────────────────────────────────────────────
export const Room = () => {
  const M = useRoomMats();
  return (
    <group>
      <Shell M={M} />
      <Outside M={M} />
      <WallSign />
      <Pinboard />
      <Cabinet position={[-0.03, 0, BACK + 0.8]} ry={0.04} screen={0} marquee={0} />
      <Cabinet position={[0.66, 0, BACK + 0.8]} ry={-0.04} screen={1} marquee={1} />
      {/* the night: the floor lit only by the lamps, the monitors and the blue through the windows (a faint cool bounce under the clerestory) */}
      <pointLight position={[0.2, 2.6, -1.6]} intensity={0.6} distance={4.5} decay={2} color="#9DBBEA" />
      {/* contact darkening: the cabinets' feet, the wall's foot */}
      <ShadeLayer build={(s) => {
        [-0.03, 0.66].forEach((x) => s.floor("rect", [x, 0.002, BACK + 0.4], 0.78, 0.92, 0, 0.5));
        s.edge([(LEFT + RIGHT) / 2, 0.002, BACK + 0.012], [1, 0, 0], [0, 0, 1], RIGHT - LEFT, 0.35, 0.35);
      }} />
    </group>
  );
};
