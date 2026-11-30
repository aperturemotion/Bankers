// @ts-nocheck
// ★ V40 builder B — WAYNE'S DRAFTING TABLE (atari, mark): a steel-frame drafting table with a tilted board (pale green vinyl cover), a
//   parallel rule on its pulleys, a 45° set square, an architect's scale, an erasing shield, masking-tape corners, a pencil ledge
//   (pencils, a lead holder, an eraser), a spring-arm drafting lamp clamped to the board's top-left corner (the WARM practical, its own
//   shadow-casting spot), a drafting stool and a steel taboret beside it (a mug, a pencil cup, a rolled drawing; in `mark` the APPLE-1
//   manual). The board carries either the vellum cabinet drawing with its title block (atari) or the pen-and-ink tree (mark), which a
//   technical pen finishes (the apple) on "drew Apple's first logo".
//   Table-local metres: the board's centre at (0, BY, 0), tilted TILT about x (its top edge away from the user, who sits toward +z).
import React, { useMemo } from "react";
import * as THREE from "three";
import { Glow, std, clamp01 } from "./kit";
import { boardCoverTex, vellumTex, titleBlockTex, VELLUM, VPX, TB, artTex, appleTex, ART, APPLE_UV, manualTex } from "./b_tex";
import { LETTER } from "./p_props";
import { ShadeLayer } from "./b_fakeshade";

export const BY = 0.98, TILT = 0.36, BOARD = { w: 1.2, d: 0.8, t: 0.028 };
const TOPY = BOARD.t / 2;
/** a point on the board's top (u across, v up the slope, lift above the cover) → table-local */
export const onBoard = (u, v, lift = 0) => { const n = [0, Math.cos(TILT), Math.sin(TILT)], s = [0, Math.sin(TILT), -Math.cos(TILT)], h = TOPY + lift; return [u, BY + v * s[1] + h * n[1], v * s[2] + h * n[2]]; };
export const BOARD_N = [0, Math.cos(TILT), Math.sin(TILT)];
// the vellum on the board (centre in board u, v) and its title block's centre
export const VEL_AT = { u: 0.0, v: 0.03 };
export const vellumPt = (fu, fv, lift = 0.0008) => onBoard(VEL_AT.u + (fu - 0.5) * VELLUM.w, VEL_AT.v + (0.5 - fv) * VELLUM.h, lift);
export const TB_CENTRE = () => vellumPt((TB.x + TB.w / 2) / VPX.w, (TB.y + TB.h / 2) / VPX.h);
// the illustration board (mark) on the drafting board
export const ART_AT = { u: -0.05, v: 0.15 };
export const artPt = (fu, fv, lift = 0.002) => onBoard(ART_AT.u + (fu - 0.5) * ART.w, ART_AT.v + (0.5 - fv) * ART.h, lift);
// the taboret beside the table; in `mark` the APPLE-1 manual lies on the board below the drawing, its foot near the pencil ledge
export const TAB = { x: 0.97, z: 0.32, w: 0.46, d: 0.46, h: 0.74 };
export const MAN_AT = { u: 0.09, v: -0.215, ry: 0.05 };
const MAN_T = 0.006;
/** a point on the manual's cover (fu, fv from its top-left) → table-local */
export const manualPt = (fu, fv, lift = 0.0) => {
  const lx = (fu - 0.5) * LETTER.w, lz = (fv - 0.5) * LETTER.h, a = MAN_AT.ry;
  return boardToTable([MAN_AT.u + lx * Math.cos(a) + lz * Math.sin(a), TOPY + MAN_T + 0.0002 + lift, -MAN_AT.v - lx * Math.sin(a) + lz * Math.cos(a)]);
};
// the lamp: its head (table-local) and the point it aims at
export const LAMP_HEAD = [0.12, 1.66, -0.02];
export const LAMP_AIM = () => onBoard(0.22, -0.13, 0);

const useMats = () => useMemo(() => ({
  frame: std("#3A4A60", 0.45, 0.6), chrome: std("#D2DAE4", 0.18, 0.95), black: std("#15181E", 0.45, 0.3),
  cover: new THREE.MeshStandardMaterial({ map: boardCoverTex(), roughness: 0.72, envMapIntensity: 0.4 }), boardEdge: std("#C9B48E", 0.7, 0),
  rule: std("#E7E2D2", 0.45, 0.05), clear: new THREE.MeshPhysicalMaterial({ color: "#B9D6F2", transparent: true, opacity: 0.32, roughness: 0.08, depthWrite: false, side: THREE.DoubleSide }),
  tape: std("#DCCB9C", 0.85, 0), pencil: std("#E8B83A", 0.5, 0), wood: std("#D9AE7A", 0.7, 0), lead: std("#2A2D33", 0.5, 0.3), eraser: std("#F2F0EA", 0.9, 0),
  lampShade: std("#2B5FA8", 0.35, 0.35, { side: THREE.DoubleSide }), lampIn: new THREE.MeshStandardMaterial({ color: "#FFF4E2", emissive: "#FFD8A6", emissiveIntensity: 0.6, side: THREE.DoubleSide, roughness: 0.6 }),
  bulb: new THREE.MeshBasicMaterial({ color: "#FFF3DA" }), spring: std("#AEB8C4", 0.3, 0.9),
  seat: std("#1D2C44", 0.55, 0.05), steel: std("#5E6E84", 0.4, 0.5), mug: std("#F1F2EE", 0.25, 0), coffee: std("#2A1A10", 0.2, 0),
  vellum: new THREE.MeshStandardMaterial({ map: vellumTex(), roughness: 0.75, envMapIntensity: 0.35 }),
  roll: std("#E6EAE4", 0.7, 0), staple: std("#C8CED6", 0.25, 0.9),
}), []);
/** a rod (cylinder) between two points */
export const Rod = ({ a, b, r = 0.004, m }) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d);
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d[0] / L, d[1] / L, d[2] / L)), [d[0], d[1], d[2]]);
  return <mesh material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q}><cylinderGeometry args={[r, r, L, 10]} /></mesh>;
};

// ── the frame and the board ────────────────────────────────────────────────────────────────────────────────────────────────────
const Frame = ({ M }) => (
  <group>
    {[-0.5, 0.5].map((x, i) => (
      <group key={i} position={[x, 0, 0]}>
        <mesh material={M.frame} position={[0, 0.02, 0]}><boxGeometry args={[0.05, 0.04, 0.72]} /></mesh>   {/* the foot */}
        {[-0.34, 0.34].map((z, j) => <mesh key={j} material={M.black} position={[0, 0.006, z]}><boxGeometry args={[0.055, 0.012, 0.05]} /></mesh>)}
        <mesh material={M.frame} position={[0, 0.45, 0]}><boxGeometry args={[0.045, 0.86, 0.045]} /></mesh>   {/* the upright */}
        <mesh material={M.frame} position={[0, 0.9, 0]}><boxGeometry args={[0.06, 0.06, 0.34]} /></mesh>   {/* the tilt bracket */}
        <mesh material={M.chrome} position={[x > 0 ? 0.035 : -0.035, 0.9, 0.06]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.022, 0.022, 0.02, 18]} /></mesh>   {/* the tilt knob */}
      </group>
    ))}
    <mesh material={M.frame} position={[0, 0.22, 0]}><boxGeometry args={[1.0, 0.04, 0.04]} /></mesh>   {/* the stretcher */}
    <mesh material={M.frame} position={[0, 0.25, 0.12]} rotation-x={-0.06}><boxGeometry args={[0.96, 0.012, 0.22]} /></mesh>   {/* the foot rest */}
  </group>
);
const Board = ({ M, ruleV = 0.25, children }) => (
  <group position={[0, BY, 0]} rotation-x={TILT}>
    <mesh material={[M.boardEdge, M.boardEdge, M.cover, M.boardEdge, M.boardEdge, M.boardEdge]}><boxGeometry args={[BOARD.w, BOARD.t, BOARD.d]} /></mesh>
    {/* the pencil ledge along the lower edge (+z local), with pencils, a lead holder and an eraser */}
    <mesh material={M.boardEdge} position={[0, TOPY + 0.004, BOARD.d / 2 + 0.018]}><boxGeometry args={[BOARD.w - 0.1, 0.034, 0.036]} /></mesh>
    {[[-0.32, 0], [-0.1, 0.008], [0.18, -0.004]].map(([x, dz], i) => <mesh key={i} material={i === 1 ? M.lead : M.pencil} position={[x, TOPY + 0.03, BOARD.d / 2 + 0.014 + dz]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.0038, 0.0038, i === 1 ? 0.13 : 0.17, 6]} /></mesh>)}
    {[-0.32, 0.18].map((x, i) => <mesh key={i} material={M.wood} position={[x + 0.093, TOPY + 0.03, BOARD.d / 2 + 0.014]} rotation-z={-Math.PI / 2}><coneGeometry args={[0.0038, 0.016, 6]} /></mesh>)}
    <mesh material={M.eraser} position={[0.36, TOPY + 0.03, BOARD.d / 2 + 0.016]}><boxGeometry args={[0.05, 0.012, 0.02]} /></mesh>
    {/* the parallel rule near the top, on its end brackets, with corner pulleys */}
    <group position={[0, TOPY + 0.0075, -ruleV]}>
      <mesh material={M.rule}><boxGeometry args={[BOARD.w - 0.06, 0.012, 0.045]} /></mesh>
      <mesh material={M.clear} position={[0, -0.0035, 0.034]}><boxGeometry args={[BOARD.w - 0.06, 0.004, 0.024]} /></mesh>
      {[-1, 1].map((sd) => <mesh key={sd} material={M.chrome} position={[sd * (BOARD.w / 2 - 0.035), 0.008, 0]}><boxGeometry args={[0.03, 0.012, 0.05]} /></mesh>)}
    </group>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} material={M.chrome} position={[a * (BOARD.w / 2 - 0.02), TOPY + 0.006, b * (BOARD.d / 2 - 0.02)]}><cylinderGeometry args={[0.011, 0.011, 0.008, 16]} /></mesh>)}
    {children}
  </group>
);
// a 45° set square with its inner cut-out, in clear plastic
const SetSquare = ({ M, position, ry }) => {
  const g = useMemo(() => {
    const L = 0.24, s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(L, 0); s.lineTo(0, L); s.lineTo(0, 0);
    const k = 0.045, h = new THREE.Path(); h.moveTo(k, k * 0.75); h.lineTo(L - k * 2.4, k * 0.75); h.lineTo(k, L - k * 2.4); h.lineTo(k, k * 0.75); s.holes.push(h);
    const e = new THREE.ExtrudeGeometry(s, { depth: 0.002, bevelEnabled: false }); e.rotateX(-Math.PI / 2); return e;
  }, []);
  return <mesh geometry={g} material={M.clear} position={position} rotation-y={ry} userData={{ noShadow: true }} />;
};
// a triangular architect's scale
const Scale = ({ M, position, ry }) => {
  const g = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.011, 0); s.lineTo(0.011, 0); s.lineTo(0, 0.018); s.lineTo(-0.011, 0); const e = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }); e.translate(0, 0, -0.15); e.rotateY(Math.PI / 2); return e; }, []);
  return <mesh geometry={g} material={M.rule} position={position} rotation-y={ry} />;
};
// masking tape squares
const Tape = ({ M, at }) => at.map(([x, z, r], i) => <mesh key={i} material={M.tape} position={[x, TOPY + 0.0012, z]} rotation-y={r}><boxGeometry args={[0.03, 0.0004, 0.03]} /></mesh>);

// ── the sheet on the board ─────────────────────────────────────────────────────────────────────────────────────────────────────
const VellumSheet = ({ M }) => {
  const tb = useMemo(() => new THREE.MeshStandardMaterial({ map: titleBlockTex(), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), []);
  const cx = VEL_AT.u, cz = -VEL_AT.v;
  const tbw = (TB.w / VPX.w) * VELLUM.w, tbh = (TB.h / VPX.h) * VELLUM.h;
  const tx = cx + ((TB.x + TB.w / 2) / VPX.w - 0.5) * VELLUM.w, tz = cz + ((TB.y + TB.h / 2) / VPX.h - 0.5) * VELLUM.h;
  return (
    <group>
      <mesh material={[M.roll, M.roll, M.vellum, M.roll, M.roll, M.roll]} position={[cx, TOPY + 0.0006, cz]}><boxGeometry args={[VELLUM.w, 0.0003, VELLUM.h]} /></mesh>
      <mesh material={tb} position={[tx, TOPY + 0.0011, tz]} rotation-x={-Math.PI / 2} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[tbw, tbh]} /></mesh>
      <Tape M={M} at={[[cx - VELLUM.w / 2 + 0.008, cz - VELLUM.h / 2 + 0.008, 0.78], [cx + VELLUM.w / 2 - 0.008, cz - VELLUM.h / 2 + 0.008, -0.78], [cx - VELLUM.w / 2 + 0.008, cz + VELLUM.h / 2 - 0.008, -0.78], [cx + VELLUM.w / 2 - 0.008, cz + VELLUM.h / 2 - 0.008, 0.78]]} />
    </group>
  );
};
/** the illustration board with the ink drawing; `apple` 0..1 = how much of the apple the pen has drawn (a clockwise wipe from the top) */
const ArtBoard = ({ M, apple }) => {
  const m = useMemo(() => new THREE.MeshStandardMaterial({ map: artTex(), roughness: 0.8, envMapIntensity: 0.35 }), []);
  const am = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({ map: appleTex(), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    mat.userData.uA = { value: 0 };
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uA = mat.userData.uA;
      sh.fragmentShader = "uniform float uA;\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
        { vec2 dq = vMapUv - vec2(0.5); float th = atan(dq.x, dq.y); th = th < 0.0 ? th + 6.2831853 : th; if (th > uA * 6.2831853 + 0.0001) discard; }`);
    };
    return mat;
  }, []);
  am.userData.uA.value = clamp01(apple);
  const cx = ART_AT.u, cz = -ART_AT.v;
  const ax = cx + (APPLE_UV.u - 0.5) * ART.w, az = cz + (APPLE_UV.v - 0.5) * ART.h;
  return (
    <group>
      <mesh material={[M.roll, M.roll, m, M.roll, M.roll, M.roll]} position={[cx, TOPY + 0.0012, cz]}><boxGeometry args={[ART.w, 0.0016, ART.h]} /></mesh>
      {apple > 0.001 && <mesh material={am} position={[ax, TOPY + 0.0023, az]} rotation-x={-Math.PI / 2} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[APPLE_UV.s * ART.w, APPLE_UV.sv * ART.h]} /></mesh>}
      <Tape M={M} at={[[cx - ART.w / 2 + 0.006, cz - ART.h / 2 + 0.006, 0.78], [cx + ART.w / 2 - 0.006, cz - ART.h / 2 + 0.006, -0.78], [cx - ART.w / 2 + 0.006, cz + ART.h / 2 - 0.006, -0.78], [cx + ART.w / 2 - 0.006, cz + ART.h / 2 - 0.006, 0.78]]} />
    </group>
  );
};
/** where the pen's tip is on the apple outline after fraction t of it (board-group local) */
export const appleTip = (t) => {
  const a = t * Math.PI * 2, r = (1 / 5.2);   // in overlay UV: the outline radius = r (of the overlay's width), the overlay's width = APPLE_UV.s × ART.w
  const ow = APPLE_UV.s * ART.w, oh = APPLE_UV.sv * ART.h;
  const cx = ART_AT.u + (APPLE_UV.u - 0.5) * ART.w, cz = -ART_AT.v + (APPLE_UV.v - 0.5) * ART.h;
  const dip = 1 - 0.14 * Math.exp(-Math.pow((((a + Math.PI) % (2 * Math.PI)) - Math.PI) / 0.35, 2));
  return [cx + Math.sin(a) * r * 1.04 * dip * ow, TOPY + 0.0024, cz - Math.cos(a) * r * dip * oh];
};
// ── the technical pen (black barrel, a silver band, the tapered holder and the fine tube nib) ───────────────────────────────────────
export const TechPen = ({ tip, lift = 0 }) => {
  const M = useMemo(() => ({ barrel: std("#0E1116", 0.35, 0.2), band: std("#C9D1DC", 0.2, 0.95), holder: std("#20242C", 0.3, 0.4), nib: std("#D8DEE6", 0.2, 1) }), []);
  // the pen leans back toward the user and to the right (held in a right hand), ~55° from the board
  return (
    <group position={[tip[0], tip[1] + lift * 0.6, tip[2] + lift * 0.4]} rotation={[0.62, 0, -0.42]}>
      <mesh material={M.nib} position={[0, 0.006, 0]}><cylinderGeometry args={[0.0006, 0.0006, 0.012, 8]} /></mesh>
      <mesh material={M.holder} position={[0, 0.019, 0]}><cylinderGeometry args={[0.0042, 0.0012, 0.016, 16]} /></mesh>
      <mesh material={M.band} position={[0, 0.03, 0]}><cylinderGeometry args={[0.0052, 0.0046, 0.008, 18]} /></mesh>
      <mesh material={M.barrel} position={[0, 0.088, 0]}><cylinderGeometry args={[0.0056, 0.0054, 0.11, 18]} /></mesh>
      <mesh material={M.band} position={[0, 0.146, 0]}><cylinderGeometry args={[0.0056, 0.0056, 0.005, 18]} /></mesh>
      <mesh material={M.barrel} position={[0, 0.156, 0]}><sphereGeometry args={[0.0056, 14, 10]} /></mesh>
    </group>
  );
};

/** the APPLE-1 manual on the board: a stapled booklet (a few sheets), the typed cover on top */
const Manual = ({ M }) => {
  const man = useMemo(() => new THREE.MeshStandardMaterial({ map: manualTex(), roughness: 0.85, envMapIntensity: 0.35 }), []);
  const edge = useMemo(() => std("#E8E4D8", 0.9, 0), []);
  return (
    <group position={[MAN_AT.u, TOPY, -MAN_AT.v]} rotation-y={MAN_AT.ry}>
      <mesh material={[edge, edge, man, edge, edge, edge]} position={[0, MAN_T / 2 + 0.0003, 0]}><boxGeometry args={[LETTER.w, MAN_T, LETTER.h]} /></mesh>
      {[-0.09, 0.09].map((z, i) => <mesh key={i} material={M.staple} position={[-LETTER.w / 2 + 0.018, MAN_T + 0.0006, z]}><boxGeometry args={[0.0016, 0.0006, 0.014]} /></mesh>)}
    </group>
  );
};
// ── the spring-arm lamp (the warm practical): its clamp on the board's top-left corner, two arms with springs, the shade, the spot ──────
const Lamp = ({ M, on = 1 }) => {
  const C = onBoard(-0.58, 0.38, 0.0), S = [C[0], C[1] + 0.1, C[2]];
  const H = LAMP_HEAD, aim = LAMP_AIM();
  const E = [(S[0] + H[0]) / 2 - 0.08, Math.max(S[1], H[1]) + 0.07, (S[2] + H[2]) / 2 - 0.16];
  const dir = new THREE.Vector3(aim[0] - H[0], aim[1] - H[1], aim[2] - H[2]).normalize();
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir), [dir.x, dir.y, dir.z]);
  const shade = useMemo(() => new THREE.LatheGeometry([[0.028, 0.0], [0.03, -0.02], [0.04, -0.06], [0.058, -0.1], [0.075, -0.13]].map(([r, y]) => new THREE.Vector2(r, y)), 40), []);
  const tgt = useMemo(() => new THREE.Object3D(), []);
  tgt.position.set(aim[0], aim[1], aim[2]);
  const mouth = [H[0] + dir.x * 0.1, H[1] + dir.y * 0.1, H[2] + dir.z * 0.1];
  return (
    <group>
      {/* the clamp on the board's edge */}
      <mesh material={M.black} position={[C[0], C[1] + 0.01, C[2]]}><boxGeometry args={[0.04, 0.05, 0.05]} /></mesh>
      <Rod a={[C[0], C[1], C[2]]} b={S} r={0.006} m={M.chrome} />
      <Rod a={S} b={E} r={0.004} m={M.chrome} />
      <Rod a={[S[0] + 0.012, S[1], S[2]]} b={[E[0] + 0.012, E[1] - 0.02, E[2]]} r={0.0022} m={M.spring} />
      <Rod a={E} b={H} r={0.004} m={M.chrome} />
      <Rod a={[E[0] + 0.012, E[1], E[2]]} b={[H[0] + 0.012, H[1] + 0.02, H[2]]} r={0.0022} m={M.spring} />
      <mesh material={M.black} position={E}><sphereGeometry args={[0.009, 12, 10]} /></mesh>
      <group position={H} quaternion={q}>
        <mesh geometry={shade} material={M.lampShade} castShadow />
        <mesh geometry={shade} material={M.lampIn} scale={[0.96, 1, 0.96]} userData={{ noShadow: true }} />
        <mesh material={M.black} position={[0, 0.01, 0]}><cylinderGeometry args={[0.03, 0.03, 0.02, 20]} /></mesh>
        <mesh material={M.bulb} position={[0, -0.045, 0]} userData={{ noShadow: true }}><sphereGeometry args={[0.026, 16, 12]} /></mesh>
      </group>
      <primitive object={tgt} />
      <spotLight position={[H[0] + dir.x * 0.03, H[1] + dir.y * 0.03, H[2] + dir.z * 0.03]} target={tgt} angle={0.62} penumbra={0.75} intensity={3.2 * on} distance={4} decay={2} color="#FFD3A0"
        castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0006} shadow-normalBias={0.004} shadow-camera-near={0.04} shadow-camera-far={3} />
      <Glow position={mouth} size={0.22} color="#FFD9A8" opacity={0.55} />
      <Glow position={mouth} size={0.6} color="#FFC07A" opacity={0.18} />
    </group>
  );
};
// ── the stool and the taboret ──────────────────────────────────────────────────────────────────────────────────────────────────
const Stool = ({ M, position }) => (
  <group position={position}>
    <mesh material={M.seat} position={[0, 0.7, 0]}><cylinderGeometry args={[0.19, 0.18, 0.07, 28]} /></mesh>
    <mesh material={M.chrome} position={[0, 0.4, 0]}><cylinderGeometry args={[0.022, 0.022, 0.6, 14]} /></mesh>
    <mesh material={M.chrome} position={[0, 0.34, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.2, 0.008, 8, 36]} /></mesh>
    {[0, 1, 2, 3, 4].map((i) => { const a = i * Math.PI * 2 / 5; return <Rod key={i} a={[0, 0.09, 0]} b={[Math.cos(a) * 0.28, 0.03, Math.sin(a) * 0.28]} r={0.014} m={M.frame} />; })}
    {[0, 1, 2, 3, 4].map((i) => { const a = i * Math.PI * 2 / 5; return <mesh key={"w" + i} material={M.black} position={[Math.cos(a) * 0.28, 0.022, Math.sin(a) * 0.28]}><sphereGeometry args={[0.022, 10, 8]} /></mesh>; })}
  </group>
);
const Taboret = ({ M }) => {
  return (
    <group position={[TAB.x, 0, TAB.z]}>
      <mesh material={M.steel} position={[0, TAB.h / 2 + 0.04, 0]}><boxGeometry args={[TAB.w, TAB.h - 0.08, TAB.d]} /></mesh>
      {[0.18, 0.36, 0.54].map((y, i) => (
        <group key={i}>
          <mesh material={M.frame} position={[0, y + 0.04, TAB.d / 2 + 0.002]}><boxGeometry args={[TAB.w - 0.03, 0.16, 0.004]} /></mesh>
          <mesh material={M.chrome} position={[0, y + 0.09, TAB.d / 2 + 0.012]}><boxGeometry args={[0.12, 0.014, 0.012]} /></mesh>
        </group>
      ))}
      <mesh material={M.black} position={[0, TAB.h - 0.015, 0]}><boxGeometry args={[TAB.w + 0.01, 0.03, TAB.d + 0.01]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} material={M.black} position={[a * (TAB.w / 2 - 0.04), 0.02, b * (TAB.d / 2 - 0.04)]}><sphereGeometry args={[0.022, 10, 8]} /></mesh>)}
      {/* on top: a mug, a pencil cup, a rolled drawing */}
      <group position={[0.14, TAB.h, -0.14]}>
        <mesh material={M.mug} position={[0, 0.048, 0]}><cylinderGeometry args={[0.042, 0.04, 0.095, 24, 1, true]} /></mesh>
        <mesh material={M.mug} position={[0, 0.002, 0]}><cylinderGeometry args={[0.04, 0.04, 0.004, 24]} /></mesh>
        <mesh material={M.coffee} position={[0, 0.08, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[0.039, 24]} /></mesh>
        <mesh material={M.mug} position={[0.05, 0.05, 0]} rotation-y={Math.PI / 2}><torusGeometry args={[0.024, 0.006, 8, 20, Math.PI]} /></mesh>
      </group>
      <group position={[-0.15, TAB.h, -0.15]}>
        <mesh material={M.frame} position={[0, 0.055, 0]}><cylinderGeometry args={[0.035, 0.035, 0.11, 20]} /></mesh>
        {[[0.01, 0.0, 0.1], [-0.012, 0.01, -0.12], [0.0, -0.014, 0.05], [0.014, 0.012, -0.03]].map(([x, z, r], i) => <mesh key={i} material={i % 2 ? M.pencil : M.lead} position={[x, 0.15, z]} rotation={[r, 0, r * 0.7]}><cylinderGeometry args={[0.0038, 0.0038, 0.17, 6]} /></mesh>)}
      </group>
      <mesh material={M.roll} position={[0.0, TAB.h + 0.025, -0.19]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.024, 0.024, 0.5, 20]} /></mesh>
    </group>
  );
};

/** the whole drafting corner. sheet: "vellum" | "art"; apple 0..1; pen: { tip, lift } | null; lamp on 0..1; manual: bool */
export const DraftTable = ({ sheet = "vellum", apple = 1, pen = null, manual = false, position = [0, 0, 0] }) => {
  const M = useMats();
  return (
    <group position={position}>
      <Frame M={M} />
      <Board M={M} ruleV={sheet === "vellum" ? 0.25 : 0.37}>
        {sheet === "vellum" ? <VellumSheet M={M} /> : <ArtBoard M={M} apple={apple} />}
        {sheet === "vellum" ? <SetSquare M={M} position={[-0.36, TOPY + 0.0016, 0.08]} ry={0.0} /> : <SetSquare M={M} position={[-0.5, TOPY + 0.0016, 0.3]} ry={0.0} />}
        {sheet === "vellum" ? <Scale M={M} position={[-0.25, TOPY + 0.0002, -0.33]} ry={0.03} /> : <Scale M={M} position={[0.42, TOPY + 0.0002, 0.05]} ry={1.45} />}
        {manual && <Manual M={M} />}
        {pen && <TechPen tip={pen.tip} lift={pen.lift} />}
      </Board>
      <Lamp M={M} />
      <Stool M={M} position={[0.3, 0, 0.78]} />
      <Taboret M={M} />
      <ShadeLayer build={(s) => {
        s.floor("rect", [0, 0.003, 0], 1.2, 0.85, 0, 0.42);
        s.floor("blob", [0.3, 0.003, 0.78], 0.7, 0.7, 0, 0.4);
        s.floor("rect", [TAB.x, 0.003, TAB.z], TAB.w + 0.1, TAB.d + 0.1, 0, 0.55);
      }} />
    </group>
  );
};
/** a point in the board group's frame → table-local */
export const boardToTable = (p) => [p[0], BY + p[1] * Math.cos(TILT) - p[2] * Math.sin(TILT), p[1] * Math.sin(TILT) + p[2] * Math.cos(TILT)];
