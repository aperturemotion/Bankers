// @ts-nocheck
// ★ V46 builder G — THE COUNTING ROOM (stations filing + grid, origin [800, 0, 0]): the vault's inner counting room, its own place inside
//   the spine. Local coordinates (1 unit = 1 m, floor y 0, the back wall at z = −2.4, the camera looks toward −z):
//   · the room: a dark granite-tile floor, riveted navy steel-plate walls with steel I-beam pilasters, a steel skirting, a brass-capped
//     rail, a steel cornice beam, a steel-plate ceiling with joists; enamel pendant lamps (warm practicals);
//   · the inner GRILLE GATE in the back wall (x −1.25 … 0.05), its barred leaf swung open into the corridor beyond; a steel floor rail
//     runs out of it, and three steel cash carts on that rail arrive one after another (cart 1 … 3), loaded with banded $100 bricks;
//   · the long COUNTING TABLE (walnut, one green-leather inlay, brass edge) with the filing on it, a brass banker's lamp, and the sorted
//     bricks in neat rows (Treasury-strap bricks on the left, cash bricks on the right);
//   · the brass plate SEP 30 FILING on the back wall above the table (its letters light on "September 30");
//   · the CASH DOCK (x 0.4 … 4.7): a raised steel dock (diamond-plate deck, riveted fascia) carrying TEN steel pallets, each a stack of
//     16 banded $100 bricks (1.78 m); nine of them turn into Treasury-bill stacks (a 6-f eased wipe of the straps, top to bottom);
//     the long brass plate 9 IN 10 / T-BILLS under the nine, the label rail TREASURY BILLS / CASH at the pallets' foot.
//   Nothing coplanar: every abutting part overlaps volumes or stands ≥ 5 mm off; curved parts ≥ 48 segments.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { ease, clamp01, rnd, Glow } from "./kit";
import { pbr, pbrNR, PbrSync } from "./g47_pbr";
import { rbox, frameGeo, latheGeo } from "./c_geo41";
import { pageTex, paperTex, PAGE, plateFace, plateLit, brickFront, brickSide, brickTop, BR } from "./g47_tex";

export const ROOM = { back: -2.4, left: -9.5, right: 7.5, ceil: 4.4, front: 13 };
export const TABLE = { x: -2.2, z: 0.1, L: 4.2, D: 1.2, top: 0.8 };   // its length runs along z (far end 0.4 m off the back wall)
export const INLAY = 0.004;                                  // the leather stands 4 mm proud of the walnut
export const DOC = { x: -2.2, z: -1.35, yaw: 0.04 };
export const GATE = { x0: -1.25, x1: 0.05, h: 2.5 };
export const RAILX = -0.6;
export const DOCK = { x0: 0.4, x1: 4.7, z1: -1.6, h: 1.34 };  // its back stands 6 mm off the wall
export const STACK = { n: 10, pitch: 0.38, cx: 2.55, layers: 16, gap: 0.003, z: -2.0 };
export const stackX = (i) => STACK.cx + (i - 4.5) * STACK.pitch;
export const PALLET = { w: 0.36, d: 0.72, h: 0.1 };
export const STACK_Y0 = DOCK.h + PALLET.h + 0.001;
export const STACK_TOP = STACK_Y0 + STACK.layers * (BR.h + STACK.gap);
export const SEP_PLATE = { x: TABLE.x, y: 1.8, w: 0.72, h: 0.23 };
export const BIG_PLATE = { x0: stackX(0) - 0.16, x1: stackX(8) + 0.16, y0: 0.1, y1: 1.04 };
export const LABEL_Y = { y0: 1.08, y1: 1.28 };

// ── materials (module-level, built once, G's own) ───────────────────────────────────────────────────────────────────────────────
let MM = null;
const M = () => {
  if (MM) return MM;
  const steel = (name, rx, ry, color, o = {}) => new THREE.MeshStandardMaterial({ ...pbr(name, rx, ry), color, metalness: 0.55, roughness: 1, envMapIntensity: 0.6, ...o });
  MM = {
    floor: new THREE.MeshStandardMaterial({ ...pbr("granite_tile", 9, 8), color: "#7C8BA3", roughness: 0.9, metalness: 0.1, envMapIntensity: 0.5 }),
    wall: steel("MetalPlates003", 13, 3.6, "#3C5E92", { metalness: 0.45 }),
    wallS: steel("MetalPlates003", 10, 3.6, "#365684", { metalness: 0.45 }),
    beam: steel("Metal009", 2, 6, "#5D7598", { metalness: 0.75 }),
    steel: steel("Metal009", 2, 2, "#A9B6C8", { metalness: 0.85 }),
    dark: steel("Metal009", 2, 2, "#3A4A62", { metalness: 0.7 }),
    ceil: steel("MetalPlates003", 10, 8, "#1C2D4A", { metalness: 0.4 }),
    brass: new THREE.MeshStandardMaterial({ ...pbrNR("Metal009", 2, 1), color: "#D8B46A", metalness: 1, roughness: 0.75, envMapIntensity: 1.1 }),
    walnut: new THREE.MeshStandardMaterial({ ...pbr("walnut_veneer", 3, 1), color: "#B89A86", roughness: 0.9, envMapIntensity: 0.5 }),
    walnutS: new THREE.MeshStandardMaterial({ ...pbr("walnut_veneer", 1, 1, Math.PI / 2), color: "#A88A76", roughness: 0.9, envMapIntensity: 0.5 }),
    leather: new THREE.MeshStandardMaterial({ ...pbrNR("brown_leather", 5, 1.6), color: "#1F5A40", roughness: 1, envMapIntensity: 0.35 }),
    deck: new THREE.MeshStandardMaterial({ ...pbr("DiamondPlate008A", 6, 1.2), color: "#8E9CB2", metalness: 0.8, roughness: 1, envMapIntensity: 0.7 }),
    fascia: steel("MetalPlates003", 3.6, 1.0, "#2F4E7E", { metalness: 0.5 }),
    pallet: steel("Metal009", 1, 1, "#4B6A93", { metalness: 0.6 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#1A1D22", roughness: 0.85 }),
    enamel: new THREE.MeshStandardMaterial({ color: "#20344F", roughness: 0.35, metalness: 0.3, envMapIntensity: 0.8 }),
    enamelIn: new THREE.MeshStandardMaterial({ color: "#F4EBDA", emissive: new THREE.Color("#FFD9A0"), emissiveIntensity: 0.9, roughness: 0.5, side: THREE.BackSide }),
    bulb: new THREE.MeshBasicMaterial({ color: "#FFE9C2", toneMapped: false }),
    greenGlass: new THREE.MeshPhysicalMaterial({ color: "#0F5B34", roughness: 0.15, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.2, side: THREE.DoubleSide }),
    shadeIn: new THREE.MeshBasicMaterial({ color: "#FFE2AE", side: THREE.BackSide, toneMapped: false }),
    corridor: new THREE.MeshStandardMaterial({ ...pbr("concrete_slab_wall", 3, 1.2), color: "#33496A", roughness: 1, envMapIntensity: 0.3 }),
    page: new THREE.MeshStandardMaterial({ map: pageTex(), roughness: 0.92, envMapIntensity: 0.3 }),
    paper: new THREE.MeshStandardMaterial({ map: paperTex(), roughness: 0.95, envMapIntensity: 0.3 }),
  };
  // brick materials (static): [+x, −x, +y, −y, +z, −z]
  const set = (kind) => {
    const f = new THREE.MeshStandardMaterial({ map: brickFront(kind), roughness: 0.84, envMapIntensity: 0.35 });
    const s = new THREE.MeshStandardMaterial({ map: brickSide(kind), roughness: 0.86, envMapIntensity: 0.35 });
    const t = new THREE.MeshStandardMaterial({ map: brickTop(kind), roughness: 0.78, envMapIntensity: 0.4 });
    return [s, s, t, t, f, f];
  };
  MM.cash = set("cash"); MM.tbill = set("tbill");
  return MM;
};
// metals see the room's environment through their own envMapIntensity (kit RoomEnvironment otherwise ignores it)
const EnvFix = () => {
  const { scene } = useThree();
  useFrame(() => {
    const env = scene.environment; if (!env || !MM) return;
    for (const k of ["wall", "wallS", "beam", "steel", "dark", "brass", "deck", "fascia", "pallet", "enamel", "greenGlass", "floor"]) { const m = MM[k]; if (m && m.envMap !== env) { m.envMap = env; m.needsUpdate = true; } }
    for (const m of WIPE) if (m.envMap !== env) { m.envMap = env; m.needsUpdate = true; }
  }, -2);
  return null;
};

// ── the strap wipe: a brick material showing kind A below a world height uY and kind B above it (a 6-cm soft edge) ──────────────
const WIPE = [];
const wipeMat = (A, B, o = {}) => {
  const m = new THREE.MeshStandardMaterial({ map: A, roughness: 0.84, envMapIntensity: 0.35, ...o });
  m.userData.uY = { value: 99 }; m.userData.uB = { value: B };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uY = m.userData.uY; sh.uniforms.uMapB = m.userData.uB;
    sh.vertexShader = "varying float vG47Y;\n" + sh.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
      vec4 g47w = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        g47w = instanceMatrix * g47w;
      #endif
      vG47Y = (modelMatrix * g47w).y;`);
    sh.fragmentShader = "uniform float uY;\nuniform sampler2D uMapB;\nvarying float vG47Y;\n" + sh.fragmentShader.replace("#include <map_fragment>", `
      #ifdef USE_MAP
        vec4 g47a = texture2D(map, vMapUv);
        vec4 g47b = texture2D(uMapB, vMapUv);
        float g47k = smoothstep(uY - 0.03, uY + 0.03, vG47Y);
        diffuseColor *= mix(g47a, g47b, g47k);
      #endif`);
  };
  m.customProgramCacheKey = () => "g47wipe";
  WIPE.push(m);
  return m;
};
let STK = null;
const stackMats = () => {
  if (STK) return STK;
  STK = [];
  for (let i = 0; i < STACK.n; i++) {
    const f = wipeMat(brickFront("cash"), brickFront("tbill")), s = wipeMat(brickSide("cash"), brickSide("tbill"), { roughness: 0.86 }), t = wipeMat(brickTop("cash"), brickTop("tbill"), { roughness: 0.78 });
    STK.push({ all: [s, s, t, t, f, f], list: [f, s, t] });
  }
  return STK;
};

// ── geometry helpers ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const BRICK_GEO = new THREE.BoxGeometry(BR.w - 0.004, BR.h, BR.d - 0.004);
const instanced = (mats, pts, key) => {
  const m = new THREE.InstancedMesh(BRICK_GEO, mats, pts.length);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1);
  pts.forEach(([x, y, z, ry = 0], n) => { _V.set(x, y, z); _Q.setFromEuler(_E.set(0, ry, 0)); _M.compose(_V, _Q, _S); m.setMatrixAt(n, _M); });
  m.instanceMatrix.needsUpdate = true; m.frustumCulled = false;
  return m;
};
const Box = ({ s, p, m, r }) => <mesh position={p} rotation={r} material={m}><boxGeometry args={s} /></mesh>;

// ── the room shell ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const PILASTERS = [-7.6, -5.6, -1.62, 4.95, 6.9];
const Shell = () => {
  const S = M();
  const B = ROOM.back, W = ROOM.right - ROOM.left;
  const segs = [[ROOM.left, GATE.x0, 0, ROOM.ceil], [GATE.x1, ROOM.right, 0, ROOM.ceil], [GATE.x0, GATE.x1, GATE.h, ROOM.ceil]];
  const ibeam = useMemo(() => {
    // a steel I-beam pilaster: two flanges + the web (one shape, extruded up)
    const s = new THREE.Shape(), fw = 0.26, fd = 0.03, d = 0.2, tw = 0.025;
    s.moveTo(-fw / 2, 0); s.lineTo(fw / 2, 0); s.lineTo(fw / 2, fd); s.lineTo(tw / 2, fd); s.lineTo(tw / 2, d - fd); s.lineTo(fw / 2, d - fd); s.lineTo(fw / 2, d);
    s.lineTo(-fw / 2, d); s.lineTo(-fw / 2, d - fd); s.lineTo(-tw / 2, d - fd); s.lineTo(-tw / 2, fd); s.lineTo(-fw / 2, fd); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: ROOM.ceil - 0.02, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 1 });
    g.rotateX(-Math.PI / 2); g.computeVertexNormals();
    return g;
  }, []);
  return (
    <group>
      {/* floor (one slab, its top at y 0) */}
      <mesh position={[(ROOM.left + ROOM.right) / 2, -0.05, (B + ROOM.front) / 2]} material={S.floor}><boxGeometry args={[W, 0.1, ROOM.front - B]} /></mesh>
      {/* back wall in three pieces round the gate opening (0.12 thick, its face at z = B) */}
      {segs.map(([x0, x1, y0, y1], i) => <mesh key={i} position={[(x0 + x1) / 2, (y0 + y1) / 2, B - 0.06]} material={S.wall}><boxGeometry args={[x1 - x0, y1 - y0, 0.12]} /></mesh>)}
      {/* side walls */}
      {[ROOM.left, ROOM.right].map((x, i) => <mesh key={i} position={[x + (i ? 0.06 : -0.06), ROOM.ceil / 2, (B + ROOM.front) / 2]} material={S.wallS}><boxGeometry args={[0.12, ROOM.ceil, ROOM.front - B]} /></mesh>)}
      {/* ceiling and its joists */}
      <mesh position={[(ROOM.left + ROOM.right) / 2, ROOM.ceil + 0.05, (B + ROOM.front) / 2]} material={S.ceil}><boxGeometry args={[W, 0.1, ROOM.front - B]} /></mesh>
      {[-1.4, 1.4, 4.2, 7.0, 9.8].map((z, i) => <mesh key={i} position={[(ROOM.left + ROOM.right) / 2, ROOM.ceil - 0.11, z]} material={S.beam}><boxGeometry args={[W - 0.02, 0.22, 0.16]} /></mesh>)}
      {/* the cornice beam, the skirting, the brass-capped rail along the back wall (pieces stop at the gate) */}
      <mesh position={[(ROOM.left + ROOM.right) / 2, ROOM.ceil - 0.16, B + 0.07]} material={S.beam}><boxGeometry args={[W - 0.02, 0.32, 0.14]} /></mesh>
      {[[ROOM.left + 0.01, GATE.x0 - 0.08], [GATE.x1 + 0.08, DOCK.x0 - 0.05], [DOCK.x1 + 0.05, ROOM.right - 0.01]].map(([x0, x1], i) => (
        <group key={i}>
          <mesh position={[(x0 + x1) / 2, 0.09, B + 0.025]} material={S.dark}><boxGeometry args={[x1 - x0, 0.18, 0.05]} /></mesh>
          <mesh position={[(x0 + x1) / 2, 1.05, B + 0.03]} material={S.dark}><boxGeometry args={[x1 - x0, 0.09, 0.06]} /></mesh>
          <mesh position={[(x0 + x1) / 2, 1.105, B + 0.045]} material={S.brass} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, x1 - x0, 48]} /></mesh>
        </group>
      ))}
      {/* the I-beam pilasters (standing 2 mm off the wall, over the skirting and rail) */}
      {PILASTERS.map((x, i) => <mesh key={i} geometry={ibeam} material={S.beam} position={[x, 0.004, B + 0.07]} />)}
      {/* the steel floor rail out of the gate (two rails, 3 mm proud) */}
      {[-0.26, 0.26].map((dx, i) => <mesh key={i} position={[RAILX + dx, 0.01, -1.5]} material={S.steel}><boxGeometry args={[0.05, 0.02, 7.2]} /></mesh>)}
    </group>
  );
};
// ── the inner grille gate and the corridor beyond ────────────────────────────────────────────────────────────────────────────────
const Gate = () => {
  const S = M();
  const B = ROOM.back, w = GATE.x1 - GATE.x0, cx = (GATE.x0 + GATE.x1) / 2;
  const leaf = [];
  // the leaf: a rectangular frame of 40-mm flat bar, 14 round bars, two cross bars; hinged on the left jamb, swung 100° into the corridor
  const lw = w - 0.04, lh = GATE.h - 0.05, nb = 12;
  leaf.push(<Box key="t" s={[lw, 0.05, 0.03]} p={[lw / 2, lh - 0.025, 0]} m={S.dark} />, <Box key="b" s={[lw, 0.05, 0.03]} p={[lw / 2, 0.025, 0]} m={S.dark} />);
  leaf.push(<Box key="l" s={[0.05, lh, 0.03]} p={[0.025, lh / 2, 0]} m={S.dark} />, <Box key="r" s={[0.05, lh, 0.03]} p={[lw - 0.025, lh / 2, 0]} m={S.dark} />);
  [0.85, 1.75].forEach((y, i) => leaf.push(<Box key={"x" + i} s={[lw - 0.06, 0.04, 0.034]} p={[lw / 2, y, 0]} m={S.dark} />));
  for (let k = 1; k < nb; k++) leaf.push(<mesh key={"v" + k} position={[(k * lw) / nb, lh / 2, 0]} material={S.steel}><cylinderGeometry args={[0.011, 0.011, lh - 0.08, 16]} /></mesh>);
  return (
    <group>
      {/* the jambs and head (steel channel, 0.14 deep, proud of the wall face by 2 cm) */}
      <Box s={[0.1, GATE.h + 0.1, 0.16]} p={[GATE.x0 - 0.05, (GATE.h + 0.1) / 2, B - 0.06]} m={S.beam} />
      <Box s={[0.1, GATE.h + 0.1, 0.16]} p={[GATE.x1 + 0.05, (GATE.h + 0.1) / 2, B - 0.06]} m={S.beam} />
      <Box s={[w + 0.2, 0.1, 0.16]} p={[cx, GATE.h + 0.05, B - 0.06]} m={S.beam} />
      {/* the leaf, swung open into the corridor */}
      <group position={[GATE.x0 + 0.02, 0.02, B - 0.16]} rotation-y={(100 * Math.PI) / 180}>{leaf}</group>
      {[0.3, GATE.h - 0.3].map((y, i) => <mesh key={i} position={[GATE.x0 + 0.02, y, B - 0.16]} material={S.dark}><cylinderGeometry args={[0.025, 0.025, 0.14, 48]} /></mesh>)}
      {/* the corridor: floor, walls, ceiling (dark concrete), closed by the fog */}
      <Box s={[3.2, 0.1, 7]} p={[cx, -0.05, B - 3.62]} m={S.corridor} />
      <Box s={[0.12, 3, 7]} p={[cx - 1.6, 1.5, B - 3.62]} m={S.corridor} />
      <Box s={[0.12, 3, 7]} p={[cx + 1.6, 1.5, B - 3.62]} m={S.corridor} />
      <Box s={[3.2, 0.1, 7]} p={[cx, 3.05, B - 3.62]} m={S.corridor} />
    </group>
  );
};

// ── the pendant lamps (enamel shade, white inside, a warm bulb) and the banker's lamp ───────────────────────────────────────────
const shadeGeo = latheGeo([[0.02, 0.22], [0.05, 0.2], [0.07, 0.15], [0.16, 0.05], [0.23, 0.0]], 64);
const Pendant = ({ p, drop = 1.2 }) => {
  const S = M();
  return (
    <group position={p}>
      <mesh position={[0, 0.22 + drop / 2, 0]} material={S.dark}><cylinderGeometry args={[0.008, 0.008, drop, 12]} /></mesh>
      <mesh geometry={shadeGeo} material={S.enamel} />
      <mesh geometry={shadeGeo} material={S.enamelIn} scale={[0.985, 0.985, 0.985]} />
      <mesh position={[0, 0.07, 0]} material={S.bulb}><sphereGeometry args={[0.045, 32, 16]} /></mesh>
      <Glow position={[0, 0.02, 0]} size={0.7} color="#FFC98A" opacity={0.45} />
    </group>
  );
};
const BankersLamp = ({ p }) => {
  const S = M();
  const base = useMemo(() => latheGeo([[0, 0], [0.085, 0], [0.09, 0.008], [0.085, 0.018], [0.05, 0.03], [0.02, 0.04], [0, 0.04]], 64), []);
  return (
    <group position={p}>
      <mesh geometry={base} material={S.brass} />
      <mesh position={[0, 0.2, 0]} material={S.brass}><cylinderGeometry args={[0.009, 0.011, 0.34, 32]} /></mesh>
      {/* the arm to the shade and the shade (a half-cylinder of cased green glass, open below) */}
      <mesh position={[0, 0.37, 0.03]} rotation-x={Math.PI / 2} material={S.brass}><cylinderGeometry args={[0.007, 0.007, 0.08, 16]} /></mesh>
      <group position={[0, 0.37, 0.07]}>
        <mesh rotation-z={Math.PI / 2} material={S.greenGlass}><cylinderGeometry args={[0.075, 0.075, 0.36, 64, 1, true, -Math.PI / 2, Math.PI]} /></mesh>
        <mesh rotation-z={Math.PI / 2} material={S.shadeIn} scale={[0.97, 0.99, 0.97]}><cylinderGeometry args={[0.075, 0.075, 0.36, 64, 1, true, -Math.PI / 2, Math.PI]} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.181, 0, 0]} rotation-z={Math.PI / 2} material={S.brass}><cylinderGeometry args={[0.078, 0.078, 0.006, 64, 1, false, -Math.PI / 2, Math.PI]} /></mesh>)}
        <Glow position={[0, -0.05, 0]} size={0.5} color="#FFD49A" opacity={0.35} />
      </group>
    </group>
  );
};

// ── the counting table ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const Table = () => {
  const S = M();
  const T = { ...TABLE, x: 0, z: 0 }, th = 0.05, y = T.top - th / 2;
  const legs = [];
  [-1, -1 / 3, 1 / 3, 1].forEach((u, i) => [-1, 1].forEach((v) => legs.push(
    <group key={i + "_" + v} position={[T.x + u * (T.L / 2 - 0.1), 0, T.z + v * (T.D / 2 - 0.1)]}>
      <mesh position={[0, (T.top - th - 0.06) / 2 + 0.04, 0]} material={S.walnutS}><boxGeometry args={[0.09, T.top - th - 0.1, 0.09]} /></mesh>
      <mesh position={[0, 0.025, 0]} material={S.brass}><cylinderGeometry args={[0.04, 0.046, 0.05, 48]} /></mesh>
    </group>)));
  return (
    <group position={[TABLE.x, 0, TABLE.z]} rotation-y={Math.PI / 2}>
      <mesh position={[T.x, y, T.z]} geometry={useMemo(() => rbox(T.L, th, T.D, 0.012, 3), [])} material={S.walnut} />
      {/* the apron (set 2 cm in) */}
      <mesh position={[T.x, T.top - th - 0.06, T.z]} material={S.walnut}><boxGeometry args={[T.L - 0.16, 0.12, T.D - 0.16]} /></mesh>
      {/* ONE leather inlay, 4 mm proud, 7 cm in from the edge, and its brass edge bead */}
      <mesh position={[T.x, T.top + INLAY / 2 - 0.001, T.z]} material={S.leather}><boxGeometry args={[T.L - 0.14, INLAY + 0.002, T.D - 0.14]} /></mesh>
      <mesh position={[T.x, T.top - 0.012, T.z + T.D / 2 + 0.004]} rotation-z={Math.PI / 2} material={S.brass}><cylinderGeometry args={[0.008, 0.008, T.L - 0.02, 32]} /></mesh>
      {legs}
    </group>
  );
};
// the filing: the cover sheet over four more sheets (their edges show), a staple at the top left
const Filing = () => {
  const S = M(), y0 = TABLE.top + INLAY;
  return (
    <group position={[DOC.x, y0, DOC.z]} rotation-y={DOC.yaw}>
      {[0, 1, 2, 3].map((k) => <mesh key={k} position={[0.0025 * (k % 2 ? 1 : -1) * (k + 1), 0.0004 + k * 0.0004, 0.002 * k]} rotation-y={(rnd(k + 4) - 0.5) * 0.02} material={S.paper}><boxGeometry args={[PAGE.w, 0.0003, PAGE.h]} /></mesh>)}
      <mesh position={[0, 0.0022, 0]} material={[S.paper, S.paper, S.page, S.paper, S.paper, S.paper]}><boxGeometry args={[PAGE.w, 0.0004, PAGE.h]} /></mesh>
      <mesh position={[-PAGE.w / 2 + 0.018, 0.0027, -PAGE.h / 2 + 0.014]} rotation-y={0.7} material={S.steel}><boxGeometry args={[0.012, 0.0006, 0.0012]} /></mesh>
    </group>
  );
};
// the sorted bricks on the table: Treasury-strap bricks left of the filing, cash bricks right of it (rows of three, two high)
let TB = null;
const TableBricks = () => {
  const S = M();
  if (!TB) {
    const y0 = TABLE.top + INLAY + BR.h / 2 + 0.0005, pts = { tbill: [], cash: [] };
    // two lanes along the table: Treasury-strap bricks on the left lane (nine places), cash on the right lane (two places), two high
    const put = (kind, x, z0, n) => { for (let c = 0; c < n; c++) for (let L = 0; L < 2; L++) pts[kind].push([x, y0 + L * (BR.h + 0.001), z0 + c * 0.35, (rnd(c * 9 + L + x) - 0.5) * 0.03]); };
    put("tbill", TABLE.x - 0.35, -1.48, 9);
    put("cash", TABLE.x + 0.35, -1.62, 2);
    TB = [instanced(S.tbill, pts.tbill), instanced(S.cash, pts.cash)];
  }
  return <group>{TB.map((m, i) => <primitive key={i} object={m} />)}</group>;
};

// ── a steel cash cart on the floor rail: two decks of bricks, corner posts, a push bar, four flanged wheels ───────────────────────
export const CART = { w: 0.68, l: 0.92, deck: [0.24, 0.66], wheel: 0.07 };
const cartLoads = {};
const CartLoad = ({ kind, id }) => {
  const S = M();
  if (!cartLoads[id]) {
    const pts = [];
    [[CART.deck[0], 2], [CART.deck[1], 3]].forEach(([dy, nL]) => { for (let L = 0; L < nL; L++) for (const x of [-0.159, 0.159]) for (const z of [-0.17, 0.17]) pts.push([x, dy + 0.017 + BR.h / 2 + L * (BR.h + 0.001), z, (rnd(L * 7 + x * 9 + z * 3 + id) - 0.5) * 0.02]); });
    // across the cart: the brick's long side along x
    cartLoads[id] = instanced(kind === "cash" ? S.cash : S.tbill, pts);
  }
  return <primitive object={cartLoads[id]} />;
};
const wheelGeo = latheGeo([[0, -0.022], [CART.wheel - 0.004, -0.022], [CART.wheel + 0.012, -0.016], [CART.wheel + 0.012, -0.012], [CART.wheel, -0.008], [CART.wheel, 0.022], [0, 0.022]], 64);
export const Cart = ({ z, kind, id }) => {
  const S = M();
  const H = 0.98;
  return (
    <group position={[RAILX, 0, z]}>
      {/* the wheels ride on the rails (their flanges inside the rail heads) */}
      {[-0.26, 0.26].flatMap((x) => [-0.33, 0.33].map((zz) => <mesh key={x + "_" + zz} geometry={wheelGeo} material={S.dark} position={[x, CART.wheel + 0.02, zz]} rotation-z={x < 0 ? Math.PI / 2 : -Math.PI / 2} />))}
      {[-0.33, 0.33].map((zz) => <mesh key={zz} position={[0, CART.wheel + 0.02, zz]} rotation-z={Math.PI / 2} material={S.steel}><cylinderGeometry args={[0.012, 0.012, 0.6, 24]} /></mesh>)}
      {/* the decks (brushed steel trays with a lip) */}
      {CART.deck.map((dy, i) => <group key={i} position={[0, dy, 0]}>
        <mesh position={[0, 0.008, 0]} material={S.steel}><boxGeometry args={[CART.w, 0.016, CART.l]} /></mesh>
        <mesh position={[0, 0.03, CART.l / 2 - 0.006]} material={S.steel}><boxGeometry args={[CART.w, 0.04, 0.012]} /></mesh>
        <mesh position={[0, 0.03, -CART.l / 2 + 0.006]} material={S.steel}><boxGeometry args={[CART.w, 0.04, 0.012]} /></mesh>
      </group>)}
      {/* corner posts and the push bar at the back (−z end faces the gate; the bar on the +z end, toward the room) */}
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <mesh key={sx + "_" + sz} position={[sx * (CART.w / 2 - 0.016), (CART.deck[0] + H) / 2, sz * (CART.l / 2 - 0.016)]} material={S.steel}><cylinderGeometry args={[0.014, 0.014, H - CART.deck[0], 24]} /></mesh>))}
      <mesh position={[0, H + 0.004, CART.l / 2 - 0.016]} rotation-z={Math.PI / 2} material={S.steel}><cylinderGeometry args={[0.016, 0.016, CART.w, 32]} /></mesh>
      <mesh position={[0, H - 0.25, -CART.l / 2 + 0.016]} rotation-z={Math.PI / 2} material={S.steel}><cylinderGeometry args={[0.012, 0.012, CART.w - 0.03, 24]} /></mesh>
      <CartLoad kind={kind} id={id} />
    </group>
  );
};

// ── engraved brass plate (frame + face), its letters light (emissive, ramping) ─────────────────────────────────────────────────
export const BrassPlate = ({ w, h, face, lit, glow = 0, p, r = [0, 0, 0], depth = 0.012 }) => {
  const S = M();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: face, color: "#B09A6C", emissiveMap: lit, emissive: new THREE.Color("#FFE6B8"), emissiveIntensity: 0, metalness: 0.85, roughness: 0.42, envMapIntensity: 0.8 }), [face, lit]);
  const fg = useMemo(() => frameGeo(w + 0.03, h + 0.03, 0.022, depth + 0.008, 0.002, 0.004), [w, h, depth]);
  mat.emissiveIntensity = 2.6 * clamp01(glow);
  const { scene } = useThree();
  if (scene.environment && mat.envMap !== scene.environment) { mat.envMap = scene.environment; mat.needsUpdate = true; }
  return (
    <group position={p} rotation={r}>
      <mesh geometry={fg} material={S.brass} position={[0, 0, 0]} />
      <mesh position={[0, 0, -0.002]} material={[S.brass, S.brass, S.brass, S.brass, mat, S.brass]}><boxGeometry args={[w, h, depth - 0.004]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={i} position={[sx * (w / 2 + 0.004), sy * (h / 2 + 0.004), depth / 2 + 0.004]} rotation-x={Math.PI / 2} material={S.brass}><cylinderGeometry args={[0.007, 0.007, 0.004, 24]} /></mesh>)}
    </group>
  );
};
const SEP_LINES = [{ s: "SEP 30 FILING", cap: 0.46, y: 0.73, track: 10 }];
const BIG_LINES = [{ s: "9 IN 10", cap: 0.385, y: 0.455, track: 14 }, { s: "T-BILLS", cap: 0.385, y: 0.895, track: 14 }];
const TB_LINES = [{ s: "TREASURY BILLS", cap: 0.5, y: 0.75, track: 18 }];
const CASH_LINES = [{ s: "CASH", cap: 0.5, y: 0.75, track: 12 }];
const plateTex = (key, w, h, L) => { const pw = 2048, ph = Math.round((2048 * h) / w); return { face: plateFace(key, pw, ph, L), lit: plateLit(key, pw, ph, L) }; };

// ── the cash dock, its ten pallets and stacks, its plates ─────────────────────────────────────────────────────────────────────────
let STACK_MESH = null;
const Stacks = ({ wipeY }) => {
  const mats = stackMats();
  if (!STACK_MESH) {
    STACK_MESH = [];
    for (let i = 0; i < STACK.n; i++) {
      const pts = [];
      for (let L = 0; L < STACK.layers; L++) for (const dz of [-BR.d / 2 - 0.002, BR.d / 2 + 0.002]) pts.push([stackX(i), STACK_Y0 + BR.h / 2 + L * (BR.h + STACK.gap), STACK.z + dz, (rnd(i * 31 + L * 3 + dz) - 0.5) * 0.012]);
      STACK_MESH.push(instanced(mats[i].all, pts));
    }
  }
  for (let i = 0; i < STACK.n; i++) for (const m of mats[i].list) m.userData.uY.value = wipeY[i];
  return <group>{STACK_MESH.map((m, i) => <primitive key={i} object={m} />)}</group>;
};
const Dock = ({ glowBig, glowLab }) => {
  const S = M();
  const D = DOCK, B = ROOM.back, w = D.x1 - D.x0, cx = (D.x0 + D.x1) / 2, dz = D.z1 - (B + 0.006);
  const big = useMemo(() => plateTex("big", BIG_PLATE.x1 - BIG_PLATE.x0, BIG_PLATE.y1 - BIG_PLATE.y0, BIG_LINES), []);
  const tbl = useMemo(() => plateTex("tbl", BIG_PLATE.x1 - BIG_PLATE.x0, LABEL_Y.y1 - LABEL_Y.y0, TB_LINES), []);
  const csh = useMemo(() => plateTex("csh", 0.34, LABEL_Y.y1 - LABEL_Y.y0, CASH_LINES), []);
  const zc = B + 0.006 + dz / 2;
  return (
    <group>
      {/* the dock: a riveted steel body, a diamond-plate deck (3 cm overhang), a dark kick plate set in */}
      <mesh position={[cx, (D.h - 0.03) / 2 + 0.06, zc - 0.01]} material={[S.fascia, S.fascia, S.dark, S.dark, S.fascia, S.fascia]}><boxGeometry args={[w - 0.02, D.h - 0.03 - 0.06 + 0.002, dz - 0.02]} /></mesh>
      <mesh position={[cx, 0.035, zc - 0.04]} material={S.dark}><boxGeometry args={[w - 0.1, 0.07, dz - 0.1]} /></mesh>
      <mesh position={[cx, D.h - 0.015, zc]} material={S.deck}><boxGeometry args={[w + 0.03, 0.03, dz + 0.03]} /></mesh>
      {/* the ten steel pallets (deck + three runners) */}
      {Array.from({ length: STACK.n }, (_, i) => (
        <group key={i} position={[stackX(i), D.h, STACK.z]}>
          <mesh position={[0, PALLET.h - 0.012, 0]} material={S.pallet}><boxGeometry args={[PALLET.w, 0.024, PALLET.d]} /></mesh>
          {[-1, 0, 1].map((k) => <mesh key={k} position={[k * (PALLET.w / 2 - 0.03), (PALLET.h - 0.024) / 2 + 0.001, 0]} material={S.dark}><boxGeometry args={[0.05, PALLET.h - 0.024 + 0.002, PALLET.d - 0.02]} /></mesh>)}
        </group>
      ))}
      {/* the plates on the fascia: 9 IN 10 / T-BILLS under the nine; the label rail TREASURY BILLS / CASH at the pallets' foot */}
      <BrassPlate w={BIG_PLATE.x1 - BIG_PLATE.x0} h={BIG_PLATE.y1 - BIG_PLATE.y0} face={big.face} lit={big.lit} glow={glowBig} p={[(BIG_PLATE.x0 + BIG_PLATE.x1) / 2, (BIG_PLATE.y0 + BIG_PLATE.y1) / 2, D.z1 + 0.006]} depth={0.014} />
      <BrassPlate w={BIG_PLATE.x1 - BIG_PLATE.x0} h={LABEL_Y.y1 - LABEL_Y.y0 - 0.03} face={tbl.face} lit={tbl.lit} glow={glowLab} p={[(BIG_PLATE.x0 + BIG_PLATE.x1) / 2, (LABEL_Y.y0 + LABEL_Y.y1) / 2, D.z1 + 0.006]} depth={0.01} />
      <BrassPlate w={0.32} h={LABEL_Y.y1 - LABEL_Y.y0 - 0.03} face={csh.face} lit={csh.lit} glow={glowLab} p={[stackX(9), (LABEL_Y.y0 + LABEL_Y.y1) / 2, D.z1 + 0.006]} depth={0.01} />
    </group>
  );
};

// ── the whole room ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const sepTex = () => plateTex("sep", SEP_PLATE.w, SEP_PLATE.h, SEP_LINES);
export const CountingRoom = ({ carts, wipeY, glowSep, glowBig, glowLab }) => {
  const S = M();
  const sep = useMemo(sepTex, []);
  return (
    <group>
      <PbrSync />
      <EnvFix />
      <Shell />
      <Gate />
      <Table />
      <Filing />
      <TableBricks />
      <BankersLamp p={[TABLE.x - 0.36, TABLE.top + INLAY + 0.001, -1.84]} />
      <BrassPlate w={SEP_PLATE.w} h={SEP_PLATE.h} face={sep.face} lit={sep.lit} glow={glowSep} p={[SEP_PLATE.x, SEP_PLATE.y, ROOM.back + 0.012]} />
      {carts.map((c) => <Cart key={c.id} {...c} />)}
      <Dock glowBig={glowBig} glowLab={glowLab} />
      <Stacks wipeY={wipeY} />
      {[[TABLE.x, 2.95, -0.8], [TABLE.x, 2.95, 1.2], [1.55, 3.5, -1.15], [3.55, 3.5, -1.15]].map((p, i) => <Pendant key={i} p={p} drop={ROOM.ceil - p[1] - 0.22} />)}
      {/* the practicals' light (constant): warm pools under the pendants and the banker's lamp */}
      <pointLight position={[TABLE.x, 2.85, -0.8]} color="#FFD3A0" intensity={2.6} distance={6} decay={2} />
      <pointLight position={[TABLE.x, 2.85, 1.2]} color="#FFD3A0" intensity={2.6} distance={6} decay={2} />
      <pointLight position={[1.55, 3.4, -1.15]} color="#FFD3A0" intensity={3.2} distance={6} decay={2} />
      <pointLight position={[3.55, 3.4, -1.15]} color="#FFD3A0" intensity={3.2} distance={6} decay={2} />
      <pointLight position={[TABLE.x - 0.36, TABLE.top + 0.33, -1.76]} color="#FFE0B0" intensity={0.6} distance={2.2} decay={2} />
    </group>
  );
};
