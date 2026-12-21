// @ts-nocheck
// ★ V46 v2 builder B (2026-12-21) — the small shared pieces of bars / honest1 / honest2 in the CLEAN style (CLAUDE.md 2026-12-21).
//   NeutralLook — while this station is the picture: the house's navy fog thinned to a pale neutral haze and a neutral white fill, so the
//                 steel wall and concrete read grey, not blue (no saturated blue backdrop). Reset every frame by kit Setup, so it never
//                 leaks into another station; the extra lights mount only on this station's own frames (no change inside a scene).
//   popIn       — the one way a label arrives: a soft expoOut scale-up on its word (0 → 1 over 9 f), then still.
//   SteelBase   — the plain low steel deck a load of cash stands on.
//   Load        — a stack of banded $100 bricks (the "perfect" stacks, b47_money) on its SteelBase; shown = 0..1 of its height.
//   LogoPlate   — the kit Plate's exact shape and paper, printed with the BNSF mark + a figure (Jakarta), for the railroad's stack.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex } from "./kit";
import { JAKARTA } from "../bnx/fonts";
import { PAL, expoOut, clamp01 } from "./clean46";
import { MoneyLoad, loadSize } from "./b47_money";

export const NeutralLook = ({ on, fog = "#a4a8ad", density = 0.012, hemi = 0.9, fill = 0, fillPos = [4, 5, 9] }) => {
  const { scene } = useThree();
  useFrame(() => { if (on && scene.fog) { scene.fog.density = density; scene.fog.color.set(fog); } if (on && scene.background?.isColor) scene.background.set(fog); }, -2);
  const tgt = useMemo(() => new THREE.Object3D(), []);
  if (!on) return null;
  return (
    <group>
      <primitive object={tgt} position={[0, 1.2, 0]} />
      <hemisphereLight args={["#ffffff", "#8e8a84", hemi]} />
      {fill > 0 && <directionalLight position={fillPos} target={tgt} intensity={fill} color="#fffaf2" />}
    </group>
  );
};

/** the kit's MetalWall reflects the room environment's bright panels as a glare band at the top of a tall frame; this wrapper hands
 *  ITS OWN wall material the environment explicitly with a low envMapIntensity (the e45_envfix trick), and a matter finish (rough), so the brushing stays and the glare band goes */
export const Tame = ({ k = 0.3, rough = 0.66, metal = 0.2, children }) => {
  const ref = React.useRef();
  const { scene } = useThree();
  useFrame(() => {
    const env = scene.environment; if (!env || !ref.current) return;
    ref.current.traverse((o) => { const m = o.material; if (o.isMesh && m && (m.envMap !== env || m.envMapIntensity !== k || m.roughness !== rough || m.metalness !== metal)) { m.envMap = env; m.envMapIntensity = k; m.roughness = rough; m.metalness = metal; m.needsUpdate = true; } });
  }, -2);
  return <group ref={ref}>{children}</group>;
};
/** 0..1 scale of a label landing at frame `at` (expoOut over `dur` frames) */
export const popAt = (f, at, dur = 9) => (f < at ? 0 : expoOut((f - at) / dur));
export const PopIn = ({ s, position, children }) => {
  if (s <= 0.002) return null;
  return <group position={position} scale={[s, s, s]}>{children}</group>;
};

let SBM = null;
const baseMat = () => SBM || (SBM = new THREE.MeshStandardMaterial({ color: "#5b6168", metalness: 0.45, roughness: 0.45 }));
export const SteelBase = ({ w, d, h = 0.1, position = [0, 0, 0] }) => {
  const g = useMemo(() => new RoundedBoxGeometry(w, h, d, 2, 0.012), [w, d, h]);
  return <mesh geometry={g} material={baseMat()} position={[position[0], position[1] + h / 2, position[2]]} castShadow receiveShadow />;
};

/** a load of bricks bi × bj (each brick 2 × 5 bundles), `courses` high, on a steel base 0.1 m high; its front face at z = +d/2 */
export const BASE_H = 0.1;
export const Load = ({ x = 0, z = 0, lift = 0, bi = 3, bj = 3, courses = 10, seed = 1, shown = 1, base = true, kind = "plain" }) => {
  const S = loadSize(bi, bj, courses);
  return (
    <group position={[x, lift, z]}>
      {base && <SteelBase w={S.w + 0.1} d={S.d + 0.1} h={BASE_H} />}
      <group position={[0, (base ? BASE_H : 0) + 0.001, 0]}>
        <MoneyLoad bi={bi} bj={bj} courses={courses} kind={kind} seed={seed} shown={clamp01(shown)} />
      </group>
    </group>
  );
};
export { loadSize };

// ── the BNSF mark (the orange circle with its white swoosh, then the heavy wordmark), drawn in Jakarta ──────────────────────────
const drawBNSF = (c, x, y, H) => {
  const OR = "#F26F21";
  const r = H * 0.5, cx = x + r, cy = y + r;
  c.save();
  c.fillStyle = OR; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
  c.fillStyle = "#FFFFFF"; c.beginPath();
  c.moveTo(cx - r * 1.1, cy + r * 0.38);
  c.bezierCurveTo(cx - r * 0.3, cy + r * 0.05, cx + r * 0.35, cy - r * 0.2, cx + r * 1.1, cy - r * 0.62);
  c.lineTo(cx + r * 1.1, cy - r * 0.3);
  c.bezierCurveTo(cx + r * 0.4, cy + r * 0.05, cx - r * 0.25, cy + r * 0.32, cx - r * 1.1, cy + r * 0.62);
  c.closePath(); c.fill(); c.restore();
  c.fillStyle = OR; c.textAlign = "left"; c.textBaseline = "alphabetic";
  c.font = `800 ${Math.round(H * 1.0)}px ${JAKARTA}`;
  c.fillText("BNSF", x + H * 1.2, y + H * 0.86);
  c.restore();
};
const bnsfW = (c, H) => { c.font = `800 ${Math.round(H * 1.0)}px ${JAKARTA}`; return H * 1.2 + c.measureText("BNSF").width; };
/** the kit Plate's shape (same slab, same paper), its face = the BNSF mark over a big figure, centred */
export const LogoPlate = ({ figure = "$1.7B", size = [0.84, 0.5], position = [0, 0, 0], thick = 0.03 }) => {
  const [W, H] = size;
  const tex = useMemo(() => canvasTex("b49_bnsfplate_" + figure, Math.round(1024 * W / H), 1024, (c, w, h) => {
    c.fillStyle = PAL.PAPER; c.fillRect(0, 0, w, h);
    const LH = 230, lw = bnsfW(c, LH);
    drawBNSF(c, (w - lw) / 2, 150, LH);
    c.fillStyle = PAL.INK; c.textAlign = "center"; c.textBaseline = "alphabetic";
    let px = 400; c.font = `800 ${px}px ${JAKARTA}`;
    while (c.measureText(figure).width > w - 240 && px > 40) { px -= 8; c.font = `800 ${px}px ${JAKARTA}`; }
    c.fillText(figure, w / 2, 860);
  }), [figure, W, H]);
  return (
    <group position={position}>
      <mesh castShadow receiveShadow><boxGeometry args={[W, H, thick]} /><meshStandardMaterial color={PAL.PAPER} roughness={0.6} /></mesh>
      <mesh position={[0, 0, thick / 2 + 0.002]}><planeGeometry args={[W * 0.985, H * 0.97]} /><meshStandardMaterial map={tex} roughness={0.6} /></mesh>
    </group>
  );
};
