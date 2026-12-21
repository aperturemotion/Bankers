// @ts-nocheck
// ★ V46 v2 (2026-12-21), builder V — THE CLEAN VAULT (shared by hook / inflow / dec1 / abel / question; origin [0,0,0], the vault wall's
//   face at z = 0, the hall +z, the vault −z). Rebuilt in the clean kit (clean46) on Timur's notes: no rails, ropes, sconces, lamps,
//   walnut, fabric or blue paint; a plain brushed-steel wall with a round grey-steel door, a plain concrete floor, a plain painted
//   ceiling; inside, rows of cash blocks (green/white banded bundles) on plain pallets. Figures are FigureFloat / Text3D (Plus Jakarta Sans).
//   Every material here ignores the scene's blue fog (fog: false) and the walls/ceilings do not cast shadows (userData.noShadow), so the
//   station key lights the rooms evenly; a neutral hemisphere light gives the soft fill.
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { canvasTex, rnd, ease } from "./kit";
import { WIN, wAt } from "./windows";
import { PAL, Text3D, FigureFloat, Plate, MetalWall, clamp01, expoOut } from "./clean46";

// ── timings (film frames, from the words) ──────────────────────────────────────────────────────────────────────────────────
export const TV = () => {
  const b352 = wAt("$352 billion", 0), pile = wAt("pile", b352), the = wAt("the", 125), pays = wAt("pays", 130), m42 = wAt("$42 million", pays);
  const dec = wAt("December 1.", 250), greg = wAt("Greg", 530), jan = wAt("January,", greg), decides = wAt("decides", jan);
  return { b352, pile, the, pays, m42, dec, greg, jan, decides };
};

// ── dimensions ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const V = {
  CY: 3.1, BORE: 2.45, WT: 1.0,            // the door's centre height, the bore through the wall, the wall's thickness
  FLANGE: 2.7, STEP: 2.2,                   // the door's front flange and its raised face
  zFl0: 0.14, zFl1: 0.52, zStep: 0.58,      // flange back / front, the raised face's front
  PIN: [3.08, 0.33],                        // hinge pin (x, z)
  HALL: { x: 9, h: 9, z: 64 }, VAULT: { x: 7, h: 5.5, z: -26 },
  AISLE_Z: -13,                             // the hero stack in the aisle (the inflow lands on its top)
};
export const WHEEL_Z = V.zStep + 0.14;      // the wheel's plane

// ── materials (cached; fog off; created once) ────────────────────────────────────────────────────────────────────────────
const brushed = () => canvasTex("v49_brushed", 1024, 1024, (ctx, W, H) => {
  let s = 7654321; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  ctx.fillStyle = "#808080"; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 2400; i++) { const y = r() * H, a = 0.03 + r() * 0.05; ctx.fillStyle = r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; ctx.fillRect(0, y, W, 1 + r()); }
});
const circBrushed = () => canvasTex("v49_circbrushed", 1024, 1024, (ctx, W, H) => {
  // turned (circular) brushing for the door's faces: concentric fine rings, very low contrast
  let s = 13579; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  ctx.fillStyle = "#808080"; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { const rr = r() * W * 0.72, a = 0.03 + r() * 0.05; ctx.strokeStyle = r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; ctx.lineWidth = 1 + r(); ctx.beginPath(); ctx.arc(W / 2, H / 2, rr, 0, Math.PI * 2); ctx.stroke(); }
});
let MM = null;
export const mats = () => {
  if (MM) return MM;
  const b = brushed().clone(); b.wrapS = b.wrapT = THREE.RepeatWrapping; b.repeat.set(0.5, 0.5); b.needsUpdate = true;   // ExtrudeGeometry UVs are metres
  const cb = circBrushed();
  const std = (o) => new THREE.MeshStandardMaterial({ fog: false, ...o });
  MM = {
    wall: std({ color: "#bfc3c8", metalness: 0.5, roughness: 0.46, roughnessMap: b }),
    wallBlue: std({ color: PAL.BLUE_WALL, metalness: 0.5, roughness: 0.46, roughnessMap: b }),   // ★ 2026-12-21: light Bankers blue (not the end)
    bore: std({ color: "#8f969d", metalness: 0.6, roughness: 0.45, side: THREE.BackSide }),
    frame: std({ color: "#7d848b", metalness: 0.75, roughness: 0.38 }),
    door: std({ color: "#c3c9cf", metalness: 0.78, roughness: 0.26, roughnessMap: cb }),
    doorEdge: std({ color: "#aab0b6", metalness: 0.8, roughness: 0.3 }),
    face: std({ color: "#cbd0d5", metalness: 0.75, roughness: 0.24, roughnessMap: cb }),
    dark: std({ color: PAL.STEEL_DK, metalness: 0.7, roughness: 0.42 }),
    bright: std({ color: "#d9dde1", metalness: 0.95, roughness: 0.2 }),
    slot: std({ color: "#1c2228", metalness: 0.3, roughness: 0.7 }),
    ceil: std({ color: "#c4c6c9", metalness: 0, roughness: 0.9 }),
    floor: std({ color: PAL.FLOOR, metalness: 0.05, roughness: 0.62 }),
    pallet: std({ color: "#a98b67", metalness: 0, roughness: 0.85 }),
    palletDk: std({ color: "#8c7154", metalness: 0, roughness: 0.9 }),
    cord: std({ color: "#3a3f45", metalness: 0.2, roughness: 0.7 }),
  };
  return MM;
};

// ── cash: textures of ONE bundle cell (end long / end short / top), repeated over any block so every block reads the same ──────
const BUNDLE = { l: 0.156, w: 0.066, row: 0.07 };   // a $100 bundle's length / width; one row of the stylised stack
const cellLong = () => canvasTex("v49_cash_long", 256, 128, (g, W, H) => {
  g.fillStyle = "#c6d3ba"; g.fillRect(0, 0, W, H);
  for (let y = 3; y < H; y += 5) { g.fillStyle = `rgba(90,110,80,${0.1 + rnd(y) * 0.08})`; g.fillRect(0, y, W, 1); }   // note edges
  g.fillStyle = "#efe9d8"; g.fillRect(W * 0.41, 0, W * 0.18, H);                                                    // the paper strap
  g.fillStyle = "rgba(150,135,100,0.35)"; g.fillRect(W * 0.41, 0, 2, H); g.fillRect(W * 0.59 - 2, 0, 2, H);
  g.strokeStyle = "rgba(70,88,62,0.55)"; g.lineWidth = 3; g.strokeRect(1.5, 1.5, W - 3, H - 3);                     // seams
});
const cellShort = () => canvasTex("v49_cash_short", 128, 128, (g, W, H) => {
  g.fillStyle = "#c2cfb6"; g.fillRect(0, 0, W, H);
  for (let y = 3; y < H; y += 5) { g.fillStyle = `rgba(90,110,80,${0.1 + rnd(y + 7) * 0.08})`; g.fillRect(0, y, W, 1); }
  g.strokeStyle = "rgba(70,88,62,0.55)"; g.lineWidth = 3; g.strokeRect(1.5, 1.5, W - 3, H - 3);
});
const cellTop = () => canvasTex("v49_cash_top", 256, 128, (g, W, H) => {
  const gr = g.createRadialGradient(W * 0.5, H * 0.5, 4, W * 0.5, H * 0.5, W * 0.55); gr.addColorStop(0, "#dfe7d4"); gr.addColorStop(1, "#c9d5bd");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(95,120,85,0.35)"; g.lineWidth = 2; g.strokeRect(W * 0.08, H * 0.14, W * 0.84, H * 0.72);   // the note's border
  g.fillStyle = "#efe9d8"; g.fillRect(W * 0.41, 0, W * 0.18, H);
  g.strokeStyle = "rgba(70,88,62,0.5)"; g.lineWidth = 3; g.strokeRect(1.5, 1.5, W - 3, H - 3);
});
const CASH = new Map();
/** materials for a cash block w × h × d (x × y × z): bundles lie with their length along x */
export const cashMats = (w, h, d) => {
  const key = [w, h, d].join("x");
  if (CASH.has(key)) return CASH.get(key);
  const rep = (tex, rx, ry) => { const t = tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.needsUpdate = true; return t; };
  const m = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.82, metalness: 0, fog: false });
  const xs = m(rep(cellShort(), d / BUNDLE.w, h / BUNDLE.row));     // ±x faces: bundle ends (short)
  const zs = m(rep(cellLong(), w / BUNDLE.l, h / BUNDLE.row));      // ±z faces: bundle sides (long, with the strap)
  const tp = m(rep(cellTop(), w / BUNDLE.l, d / BUNDLE.w));
  const out = [xs, xs, tp, tp, zs, zs];
  CASH.set(key, out);
  return out;
};

// ── helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** walls / ceilings: receive the key's shadow, never cast it (so the closed rooms stay lit), and never take the blue fog */
const Quiet = ({ children }) => {
  const ref = useRef();
  useFrame(() => {
    ref.current?.traverse((o) => {
      if (!o.isMesh) return;
      o.userData.noShadow = true; o.castShadow = false; o.receiveShadow = true;
      for (const m of [].concat(o.material)) if (m && m.fog) { m.fog = false; m.needsUpdate = true; }
    });
  }, -3);
  return <group ref={ref}>{children}</group>;
};
/** clean-kit objects (Text3D, Plate) made inline: just switch their fog off */
export const NoFog = ({ children }) => {
  const ref = useRef();
  useFrame(() => {
    ref.current?.traverse((o) => { if (!o.isMesh) return; for (const m of [].concat(o.material)) if (m && m.fog) { m.fog = false; m.needsUpdate = true; } });
  }, -3);
  return <group ref={ref}>{children}</group>;
};
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
const place = (mesh, list) => {
  list.forEach(([x, y, z, rx = 0, ry = 0, rz = 0], i) => { const m = new THREE.Matrix4(); _q.setFromEuler(_e.set(rx, ry, rz)); m.compose(new THREE.Vector3(x, y, z), _q, new THREE.Vector3(1, 1, 1)); mesh.setMatrixAt(i, m); });
  mesh.count = list.length; mesh.instanceMatrix.needsUpdate = true; mesh.frustumCulled = false;
};

// ── the rooms ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Rooms = ({ blue = false }) => {
  const M = mats();
  const WM = blue ? M.wallBlue : M.wall;
  const H = V.HALL, VR = V.VAULT;
  const wallGeo = useMemo(() => {
    const sh = new THREE.Shape(); sh.moveTo(-H.x, 0); sh.lineTo(H.x, 0); sh.lineTo(H.x, H.h); sh.lineTo(-H.x, H.h); sh.lineTo(-H.x, 0);
    const hole = new THREE.Path(); hole.absarc(0, V.CY, V.BORE, 0, Math.PI * 2, true); sh.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(sh, { depth: V.WT, bevelEnabled: false, curveSegments: 160 }); g.translate(0, 0, -V.WT);
    return g;
  }, []);
  const ringGeo = useMemo(() => {
    const sh = new THREE.Shape(); sh.absarc(0, 0, V.BORE + 0.42, 0, Math.PI * 2, false);
    const hole = new THREE.Path(); hole.absarc(0, 0, V.BORE, 0, Math.PI * 2, true); sh.holes.push(hole);
    return new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 160 });
  }, []);
  const vz0 = -V.WT + 0.05, vd = vz0 - VR.z, vzc = (vz0 + VR.z) / 2;   // the vault: from just inside the wall's back to the end wall
  return (
    <Quiet>
      {/* the floor (hall and vault, one polished concrete plane) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, (H.z + VR.z - V.WT - 1) / 2]} material={M.floor}><planeGeometry args={[2 * H.x, H.z - VR.z + V.WT + 1]} /></mesh>
      {/* the hall: two plain brushed walls and a plain ceiling */}
      {[-1, 1].map((s) => <mesh key={s} position={[s * H.x, H.h / 2, H.z / 2]} rotation={[0, -s * Math.PI / 2, 0]} material={WM}><planeGeometry args={[H.z, H.h]} /></mesh>)}
      <mesh position={[0, H.h, H.z / 2]} rotation={[Math.PI / 2, 0, 0]} material={M.ceil}><planeGeometry args={[2 * H.x, H.z]} /></mesh>
      {/* the vault wall with its round bore, the frame ring on its face */}
      <mesh geometry={wallGeo} material={WM} />
      <mesh position={[0, V.CY, -V.WT / 2]} rotation={[Math.PI / 2, 0, 0]} material={M.bore}><cylinderGeometry args={[V.BORE, V.BORE, V.WT + 0.01, 160, 1, true]} /></mesh>
      <mesh geometry={ringGeo} material={M.frame} position={[0, V.CY, 0.004]} />
      {/* the vault room: steel walls, a plain ceiling, an end wall */}
      <MetalWall w={vd + 0.3} h={VR.h + 0.1} position={[-VR.x, VR.h / 2, vzc]} rotation={[0, Math.PI / 2, 0]} />
      <MetalWall w={vd + 0.3} h={VR.h + 0.1} position={[VR.x, VR.h / 2, vzc]} rotation={[0, -Math.PI / 2, 0]} />
      <MetalWall w={2 * VR.x + 0.3} h={VR.h + 0.1} position={[0, VR.h / 2, VR.z]} />
      <mesh position={[0, VR.h, vzc]} rotation={[Math.PI / 2, 0, 0]} material={M.ceil}><planeGeometry args={[2 * VR.x + 0.2, vd + 0.4]} /></mesh>
      {/* the wall's back face inside the vault, above the bore (the extrusion's back already closes it) */}
    </Quiet>
  );
};

// ── the round door: a plug in the bore, a front flange, a raised face, the BERKSHIRE HATHAWAY mark, the wheel, the hinge ─────────
const Wheel = ({ turn = 0, children }) => {
  const M = mats();
  return (
    <group position={[0, 0, WHEEL_Z]}>
      {/* the fixed boss */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.07]} material={M.dark}><cylinderGeometry args={[0.32, 0.36, 0.14, 96]} /></mesh>
      <group rotation={[0, 0, turn]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.06]} material={M.bright}><cylinderGeometry args={[0.17, 0.2, 0.2, 96]} /></mesh>
        <mesh position={[0, 0, 0.1]} material={M.bright}><torusGeometry args={[1.05, 0.05, 24, 160]} /></mesh>
        {Array.from({ length: 6 }, (_, i) => (
          <group key={i} rotation={[0, 0, (i / 6) * Math.PI * 2 + Math.PI / 6]}>
            <mesh position={[0.6, 0, 0.1]} rotation={[0, 0, Math.PI / 2]} material={M.bright}><cylinderGeometry args={[0.038, 0.05, 0.86, 32]} /></mesh>
            <mesh position={[1.17, 0, 0.1]} rotation={[0, 0, Math.PI / 2]} material={M.bright}><cylinderGeometry args={[0.032, 0.032, 0.18, 24]} /></mesh>
            <mesh position={[1.3, 0, 0.1]} material={M.bright}><sphereGeometry args={[0.075, 40, 20]} /></mesh>
          </group>
        ))}
        {/* the keyway in the centre cap */}
        <mesh position={[0, 0, 0.162]} material={M.slot}><boxGeometry args={[0.03, 0.12, 0.01]} /></mesh>
        {children}
      </group>
    </group>
  );
};
export const Door = ({ deg = 0, turn = 0, date = 0, dateText = null, keyNode = null }) => {
  const M = mats();
  const th = (deg * Math.PI) / 180;
  return (
    <group position={[0, V.CY, 0]}>
      {/* the hinge column: pin, three knuckles and their brackets on the frame */}
      <mesh position={[V.PIN[0], 0, V.PIN[1]]} material={M.bright}><cylinderGeometry args={[0.08, 0.08, 3.9, 40]} /></mesh>
      {[-1.6, 1.6].map((y) => (
        <group key={y}>
          <mesh position={[V.PIN[0], y, V.PIN[1]]} material={M.frame}><cylinderGeometry args={[0.2, 0.2, 0.5, 48]} /></mesh>
          <mesh position={[V.PIN[0] + 0.05, y, (V.PIN[1] + 0.1) / 2]} material={M.frame}><boxGeometry args={[0.36, 0.46, V.PIN[1] - 0.1]} /></mesh>
        </group>
      ))}
      <group position={[V.PIN[0], 0, V.PIN[1]]} rotation={[0, th, 0]}>
        <group position={[-V.PIN[0], 0, -V.PIN[1]]}>
          {/* the plug (sits in the bore), the flange, the raised face */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, (V.zFl0 - 0.95) / 2]} material={M.doorEdge}><cylinderGeometry args={[V.BORE - 0.04, V.BORE - 0.04, V.zFl0 + 0.95, 160]} /></mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, (V.zFl0 + V.zFl1) / 2]} material={[M.doorEdge, M.door, M.door]}><cylinderGeometry args={[V.FLANGE, V.FLANGE, V.zFl1 - V.zFl0, 160]} /></mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, (V.zFl1 + V.zStep) / 2]} material={[M.doorEdge, M.face, M.face]}><cylinderGeometry args={[V.STEP, V.STEP + 0.03, V.zStep - V.zFl1, 160]} /></mesh>
          {/* the two hinge arms */}
          {[-1.6, 1.6].map((y) => <mesh key={y} position={[(V.FLANGE - 0.3 + V.PIN[0]) / 2, y + (y > 0 ? -0.42 : 0.42), V.PIN[1]]} material={M.door}><boxGeometry args={[V.PIN[0] - V.FLANGE + 0.5, 0.32, 0.28]} /></mesh>)}
          {/* the mark, raised 1.5 cm on the face, centred on the axis */}
          <NoFog>
            <Text3D text="BERKSHIRE HATHAWAY" size={0.165} depth={0.03} bevel={0.002} weight={700} color="#3f464e" metalness={0.6} roughness={0.36}
              position={[0, 1.6, V.zStep + 0.012]} />
            {dateText && date > 0.001 && (
              <Text3D text={dateText} size={0.3} depth={0.06} bevel={0.004} weight={700} color="#4f565e" metalness={0.65} roughness={0.38}
                position={[0, -1.66, V.zStep - 0.035 + 0.064 * date]} />
            )}
          </NoFog>
          <Wheel turn={turn}>{keyNode}</Wheel>
        </group>
      </group>
    </group>
  );
};

// ── the cash rows in the vault ─────────────────────────────────────────────────────────────────────────────────────────────
export const BLK = { w: 1.0, h: 1.3, d: 1.0 }, PALLET = { w: 1.1, h: 0.14, d: 1.1 };
export const ROWS = (() => {
  const out = [];
  const xs = [1.75, 2.95, 4.15, 5.35];
  for (let z = -2.4, j = 0; z > V.VAULT.z + 1.2; z -= 1.3, j++) for (const s of [-1, 1]) for (const x of xs) out.push([s * x, z]);
  out.push([0, V.AISLE_Z]);   // the hero stack, centred in the aisle
  return out;
})();
const Pallets = ({ list }) => {
  const M = mats();
  const meshes = useMemo(() => ({
    deck: new THREE.InstancedMesh(new THREE.BoxGeometry(PALLET.w, 0.04, PALLET.d), M.pallet, 400),
    run: new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, PALLET.h - 0.04, PALLET.d), M.palletDk, 1200),
  }), []);
  const d = [], r = [];
  list.forEach(([x, z]) => { d.push([x, PALLET.h - 0.02, z]); for (const k of [-1, 0, 1]) r.push([x + k * (PALLET.w / 2 - 0.05), (PALLET.h - 0.04) / 2, z]); });
  place(meshes.deck, d); place(meshes.run, r);
  return <group><primitive object={meshes.deck} /><primitive object={meshes.run} /></group>;
};
const Rows = () => {
  const mesh = useMemo(() => new THREE.InstancedMesh(new THREE.BoxGeometry(BLK.w, BLK.h, BLK.d), cashMats(BLK.w, BLK.h, BLK.d), ROWS.length), []);
  place(mesh, ROWS.map(([x, z]) => [x, PALLET.h + BLK.h / 2 + 0.002, z]));
  return <group><primitive object={mesh} /><Pallets list={ROWS} /></group>;
};

// ── the inflow: cash blocks drop one by one onto a pallet in the aisle and tumble to rest (closed-form, frame-pure) ───────────────
export const FALL = { w: 0.32, h: 0.15, d: 0.2, nx: 3, nz: 5, layers: 2, y0: 5.3, g: 9.8 / 900 };
const FALL_N = FALL.nx * FALL.nz * FALL.layers;
export const fallStart = (i) => { const t = TV(); return t.pays - 6 + i * 2.6; };
/** block i's pose at frame f: [x, y, z, rx, ry, rz] or null before it is released */
export const fallPose = (i, f) => {
  const t0 = fallStart(i);
  if (f < t0) return null;
  const L = Math.floor(i / (FALL.nx * FALL.nz)), k = i % (FALL.nx * FALL.nz);
  // within a layer, fill front-to-back so a landing block never passes through one already resting
  const ix = k % FALL.nx, iz = Math.floor(k / FALL.nx);
  const rx = (ix - (FALL.nx - 1) / 2) * (FALL.w + 0.004), rz = V.AISLE_Z + (iz - (FALL.nz - 1) / 2) * (FALL.d + 0.004);
  const ry = PALLET.h + BLK.h + 0.004 + FALL.h / 2 + L * (FALL.h + 0.002);
  const drop = FALL.y0 - ry, T = Math.sqrt((2 * drop) / FALL.g);   // frames to contact
  const tau = f - t0;
  const ax = (rnd(i * 3 + 1) - 0.5) * 2, az = (rnd(i * 5 + 2) - 0.5) * 2, ay = (rnd(i * 7 + 3) - 0.5) * 2;
  if (tau < T) {
    const s = tau / T, u = 1 - s;
    const y = FALL.y0 - 0.5 * FALL.g * tau * tau;
    // tumbling: each axis unwinds from its release angle (+ one extra turn on one axis) to flat at contact
    const spin = (rnd(i * 11) > 0.5 ? 1 : -1) * Math.PI * 2;
    return [rx + ax * 0.22 * u, y, rz + az * 0.18 * u, (ax * 1.1 + (i % 2 ? spin : 0)) * u, ay * 0.9 * u, (az * 1.0 + (i % 2 ? 0 : spin)) * u];
  }
  // contact: two small damped bounces and a rock that settles
  const c = tau - T, env = Math.exp(-c / 5);
  const bounce = 0.05 * env * Math.abs(Math.sin((Math.PI * c) / 6)) * (c < 18 ? 1 : 0);
  const rock = 0.12 * env * Math.sin(c / 1.8);
  return [rx, ry + bounce, rz, rock * az, 0, rock * ax];
};
const Inflow = ({ f, all = false }) => {
  const mesh = useMemo(() => new THREE.InstancedMesh(new THREE.BoxGeometry(FALL.w, FALL.h, FALL.d), cashMats(FALL.w, FALL.h, FALL.d), FALL_N), []);
  const list = [];
  for (let i = 0; i < FALL_N; i++) { const p = fallPose(i, all ? 100000 : f); if (p) list.push(p); }
  place(mesh, list);
  return <primitive object={mesh} />;
};

// ── the scene, per mode ────────────────────────────────────────────────────────────────────────────────────────────────────
export const hookDeg = (f) => 30 + 80 * ease(f, -40, 50);
// abel: the key arrives on "Greg" (slides in from the right, then pushes into the keyway); on "decides" key and wheel turn together 130°
export const ABEL_TAG = { cord: 0.16, h: 0.4 };
export const abelKey = (f) => { const t = TV(); return { slide: ease(f, t.greg - 3, t.greg + 10), insert: ease(f, t.greg + 8, t.greg + 18), turn: (-130 * Math.PI / 180) * ease(f, t.decides, t.decides + 40) }; };
export const FIG352 = { pos: [0, 3.3, -11], size: 0.4 };   // both figures float at the same place over the aisle, in front of the hero stack
export const FIG42 = { pos: [0, 3.3, -11], size: 0.4 };

/** the key with its tag (abel): key in the wheel's centre (rotates with it); the tag hangs from the bow on a short cord, always upright */
const KEY = { shank: 0.34, bow: 0.12 };
const KeyOnly = ({ k }) => {
  const M = mats();
  // key-local: the tip at the keyway (z 0), the shank along +z, the bow (a flat ring in the YZ plane) beyond it
  const out = 0.42 * (1 - k.insert);
  return (
    <group position={[0.9 * (1 - k.slide), 0, 0.17 + out]}>
      <mesh position={[0, 0, KEY.shank / 2]} rotation={[Math.PI / 2, 0, 0]} material={M.bright}><cylinderGeometry args={[0.028, 0.028, KEY.shank, 24]} /></mesh>
      {/* the collar that seats on the cap and covers the keyway once the key is in */}
      <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]} material={M.bright}><cylinderGeometry args={[0.085, 0.085, 0.04, 40]} /></mesh>
      <mesh position={[0, 0, KEY.shank + 0.01]} rotation={[Math.PI / 2, 0, 0]} material={M.bright}><cylinderGeometry args={[0.04, 0.034, 0.04, 32]} /></mesh>
      <mesh position={[0, 0, KEY.shank + 0.03 + KEY.bow]} rotation={[0, Math.PI / 2, 0]} material={M.bright}><torusGeometry args={[KEY.bow, 0.03, 20, 64]} /></mesh>
    </group>
  );
};
/** the tag's hanging point in world-door-local space (x, y relative to the door centre) for the key state k */
const tagPoint = (k) => {
  // the bow's far point (key-local [0, 0, shank + 0.03 + 2·bow]) is on the axis: it does not move when the key turns, so the tag hangs
  // from there (a ring through the bow's end), only following the slide / insert
  return [0.9 * (1 - k.slide), 0, WHEEL_Z + 0.17 + 0.42 * (1 - k.insert) + KEY.shank + 0.03 + 2 * KEY.bow];
};
const Tag = ({ f, k }) => {
  const t = TV();
  const M = mats();
  const p = tagPoint(k);
  const cord = 0.16, tw = 0.74, th = 0.4;
  // the swing: a small lag while the key slides and turns, then a damped sway that settles
  const c1 = f - (t.greg + 10), c2 = f - (t.decides + 40);
  let sw = 0;
  if (c1 > 0) sw += 0.1 * Math.exp(-c1 / 9) * Math.sin(c1 / 2.6);
  if (f > t.decides) sw += -0.06 * Math.sin(Math.PI * clamp01((f - t.decides) / 40));
  if (c2 > 0) sw += 0.05 * Math.exp(-c2 / 9) * Math.sin(c2 / 2.6);
  return (
    <group position={[p[0], p[1], p[2]]} rotation={[0, 0, sw]}>
      <mesh position={[0, -cord / 2, 0]} material={M.cord}><cylinderGeometry args={[0.006, 0.006, cord, 8]} /></mesh>
      <NoFog>
        <Plate id="v49_abel_tag" size={[tw, th]} thick={0.012} position={[0, -cord - th / 2, 0]}
          lines={[{ t: "GREG ABEL", px: 230, weight: 800 }, { t: "CEO SINCE JAN 2026", px: 120, weight: 600, track: 4 }]} />
      </NoFog>
    </group>
  );
};

/** mode: hook | inflow | dec1 | abel | question */
export const VScene = ({ f, mode }) => {
  const t = TV();
  const open = mode === "hook" || mode === "inflow" || mode === "question";
  const deg = mode === "hook" ? hookDeg(f) : open ? 110 : 0;
  const k = mode === "abel" ? abelKey(f) : null;
  const turn = k ? k.turn : 0;
  // $352 BILLION: counts on "$352 billion", leaves as the inflow sentence starts; held in the question's callback
  const a352 = mode === "hook" ? 1 : mode === "inflow" ? 1 - ease(f, t.the, t.the + 12) : mode === "question" ? 1 : 0;
  return (
    <group>
      <hemisphereLight args={["#ffffff", "#9a9da2", 0.75]} />
      <Rooms blue={mode !== "question"} />
      <Door deg={deg} turn={turn} date={mode === "dec1" ? ease(f, t.dec - 4, t.dec + 6) : 0} dateText={mode === "dec1" ? "DEC 1, 2026" : null}
        keyNode={k ? <KeyOnly k={k} /> : null} />
      {k && <group position={[0, V.CY, 0]}><Tag f={f} k={k} /></group>}
      {open && <Rows />}
      {(mode === "inflow" || mode === "question") && <Inflow f={f} all={mode === "question"} />}
      {open && a352 > 0.001 && (
        <NoFog>
          <Fig352 f={mode === "hook" ? f : 10000} t={t} o={a352} />
        </NoFog>
      )}
      {mode === "inflow" && (
        <NoFog>
          <FigureFloat f={f} f0={t.pays} f1={t.m42 + 2} from={0} to={42} size={FIG42.size} position={FIG42.pos} />
        </NoFog>
      )}
    </group>
  );
};
/** $352 / BILLION: FigureFloat's own layout (value over unit), with a fade for its exit */
const Fig352 = ({ f, t, o }) => {
  const s = FIG352.size, f0 = t.b352 - 6, f1 = t.b352 + 16;
  if (f < f0) return null;
  const v = "$" + Math.round(352 * expoOut((f - f0) / (f1 - f0)));
  const a = clamp01((f - f0) / 8) * o;
  return (
    <group position={FIG352.pos}>
      <Text3D text={v} size={s} depth={s * 0.22} bevel={s * 0.012} weight={800} color={PAL.INK} position={[0, s * 0.32, 0]} opacity={o} family="jakarta" />
      <Text3D text="BILLION" size={s * 0.3} depth={s * 0.06} bevel={0} weight={600} color={PAL.STEEL_DK} opacity={a} position={[0, -s * 0.55, 0]} family="jakarta" />
    </group>
  );
};
