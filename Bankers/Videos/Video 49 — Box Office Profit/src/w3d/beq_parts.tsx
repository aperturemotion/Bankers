// @ts-nocheck
// ★ V47 rev 2 builder B — the lender branch's furniture and devices, modelled as the real products (CLAUDE.md DETAIL AND TEXTURE LAW):
//   a walnut loan-officer desk with a real cable grommet (an actual hole through the top, dark inside), a 32" monitor on its stand (thin
//   bezel, chin, back housing, no lights), a full keyboard with individual caps and printed legends, a mouse with buttons and wheel on a
//   fabric pad, a desk phone with keypad, handset and coiled cord, upholstered visitor chairs (fabric weave, walnut frame), a task chair
//   with a jacket over it, a printed loan application with a pen, a letter tray, a mug, a pen cup. Every object rests on its surface.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox } from "./mx";
import { std } from "./kit";
import { pbr, grain } from "./beq_pbr";
import { KB_ROWS, KB_ROWH, kbLegends, phoneFace, loanForm } from "./beq_tex";

export const Bx = ({ s, p = [0, 0, 0], r = [0, 0, 0], m, bev = 0.003, ns = false }) => (
  <mesh position={p} rotation={r} geometry={bevelBox(s[0], s[1], s[2], Math.min(bev, s[0] / 2.2, s[1] / 2.2, s[2] / 2.2), 2)} material={m} userData={ns ? { noShadow: true } : undefined} />
);
export const Pl = ({ w, h, p = [0, 0, 0], r = [0, 0, 0], m, ns = false, ro }) => (
  <mesh position={p} rotation={r} material={m} userData={ns ? { noShadow: true } : undefined} renderOrder={ro}><planeGeometry args={[w, h]} /></mesh>
);
const M = {};
export const bm = () => (M.ok ? M : Object.assign(M, {
  ok: true,
  walnut: pbr("walnut_veneer", [1.2, 0.6], { rough: 0.7, ns: 1.3 }),
  walnutV: pbr("walnut_veneer", [0.6, 1.2], { rough: 0.7, ns: 1.3, rot: Math.PI / 2 }),
    graphite: grain("Metal009", [2, 2], "#26292E", { rough: 0.5, metal: 0.6 }),
  silver: grain("Metal009", [1, 1], "#A7ADB5", { rough: 0.42, metal: 0.85 }),
  chrome: std("#C9CED6", 0.22, 1.0),
  blackPl: std("#141619", 0.55, 0.05), capPl: std("#2A2D33", 0.6, 0.0), plastic: std("#1B1E23", 0.5, 0.05),
  hole: new THREE.MeshBasicMaterial({ color: "#020203" }),
  holeWall: std("#0B0C0E", 0.9, 0),
  holeIn: new THREE.MeshBasicMaterial({ color: "#030304", side: THREE.BackSide }),
  navyFab: pbr("Fabric030", [3, 3], { color: "#3E5B8C", rough: 1, ns: 1.8 }),
  greyFab: pbr("Fabric030", [3, 3], { color: "#8E96A3", rough: 1, ns: 1.8 }),
  jacket: pbr("Fabric030", [2, 2], { color: "#33466E", rough: 1, ns: 1.6 }),
  pad: pbr("Fabric030", [2, 2], { color: "#3A4250", rough: 1, ns: 1.2 }),
  ceramic: std("#F1EFEA", 0.22, 0), coffee: std("#2B1608", 0.12, 0),
  paperTex: new THREE.MeshStandardMaterial({ color: "#F4F3EE", roughness: 0.9 }),
}));

// ── THE DESK (centre 0,0,0; top surface y = 0.75; 1.6 × 0.8; the officer sits on +z) with the cable grommet hole ──────────────
export const DESK_Y = 0.75;
export const GROM = [0.30, -0.03], GROM_R = 0.04;
export const Desk = () => {
  const m = bm();
  const top = useMemo(() => {
    const W = 1.6, D = 0.8, r = 0.012, s = new THREE.Shape();
    s.moveTo(-W / 2 + r, -D / 2); s.lineTo(W / 2 - r, -D / 2); s.quadraticCurveTo(W / 2, -D / 2, W / 2, -D / 2 + r); s.lineTo(W / 2, D / 2 - r); s.quadraticCurveTo(W / 2, D / 2, W / 2 - r, D / 2);
    s.lineTo(-W / 2 + r, D / 2); s.quadraticCurveTo(-W / 2, D / 2, -W / 2, D / 2 - r); s.lineTo(-W / 2, -D / 2 + r); s.quadraticCurveTo(-W / 2, -D / 2, -W / 2 + r, -D / 2);
    const h = new THREE.Path(); h.absarc(GROM[0], -GROM[1], GROM_R, 0, Math.PI * 2, true); s.holes.push(h);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.032, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2, curveSegments: 64 });
    return g;
  }, []);
  // the grommet: a black lipped sleeve through the top, dark inside, with a floor of black far down
  const sleeve = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(GROM_R - 0.003, -0.004), new THREE.Vector2(GROM_R - 0.003, 0.0), new THREE.Vector2(GROM_R - 0.001, 0.0035),
    new THREE.Vector2(GROM_R + 0.008, 0.0035), new THREE.Vector2(GROM_R + 0.0095, 0.0015), new THREE.Vector2(GROM_R + 0.0095, 0.0)], 64), []);
  const topMat = useMemo(() => pbr("walnut_veneer", [0.9, 0.9], { rough: 0.62, ns: 1.3, env: 0.5 }), []);
  return (
    <group>
      <mesh geometry={top} material={topMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, DESK_Y - 0.034, 0]} />
      <mesh geometry={sleeve} material={m.holeWall} position={[GROM[0], DESK_Y, GROM[1]]} />
      <mesh position={[GROM[0], DESK_Y - 0.064, GROM[1]]} material={m.holeIn} userData={{ noShadow: true }}><cylinderGeometry args={[GROM_R - 0.003, GROM_R - 0.003, 0.12, 64, 1, true]} /></mesh>
      <mesh position={[GROM[0], DESK_Y - 0.12, GROM[1]]} rotation={[-Math.PI / 2, 0, 0]} material={m.hole} userData={{ noShadow: true }}><circleGeometry args={[GROM_R - 0.002, 48]} /></mesh>
      {/* left end panel (solid walnut slab leg) */}
      <Bx s={[0.035, 0.716, 0.78]} p={[-0.77, 0.358, 0]} m={m.walnutV} bev={0.003} />
      {/* modesty panel on the visitor side */}
      <Bx s={[1.48, 0.46, 0.02]} p={[-0.04, 0.47, -0.37]} m={m.walnut} />
      {/* right drawer pedestal: carcass + three drawers with reveals and brushed bar pulls */}
      {/* mobile drawer pedestal on casters (its top clears the desk top by 0.11 m, under the grommet) */}
      <Bx s={[0.42, 0.56, 0.6]} p={[0.55, 0.33, 0.05]} m={m.walnutV} bev={0.003} />
      {[[0.37, 0.05], [0.73, 0.05], [0.37, -0.2], [0.73, -0.2]].map(([x, z], i) => <mesh key={"cs" + i} position={[x, 0.025, z + 0.1]} rotation={[0, 0, Math.PI / 2]} material={m.blackPl}><cylinderGeometry args={[0.022, 0.022, 0.018, 24]} /></mesh>)}
      {/* a support panel between the top and the floor on the right (the desk's right leg) */}
      <Bx s={[0.035, 0.716, 0.78]} p={[0.77, 0.358, 0]} m={m.walnutV} bev={0.003} />
      {[[0.53, 0.14], [0.385, 0.14], [0.19, 0.24]].map(([y, h], i) => (
        <group key={i}>
          <Bx s={[0.4, h - 0.008, 0.018]} p={[0.55, y, 0.358]} m={m.walnut} bev={0.002} />
          <Bx s={[0.16, 0.012, 0.012]} p={[0.55, y + h / 2 - 0.035, 0.374]} m={m.silver} bev={0.004} />
          {[-0.07, 0.07].map((dx) => <Bx key={dx} s={[0.01, 0.01, 0.016]} p={[0.55 + dx, y + h / 2 - 0.035, 0.366]} m={m.silver} bev={0.003} />)}
        </group>
      ))}
      {/* levelling feet */}
      {[[-0.77, -0.36], [-0.77, 0.36], [0.77, 0.36], [0.77, -0.36]].map(([x, z], i) => <mesh key={i} position={[x, 0.004, z]} material={m.blackPl}><cylinderGeometry args={[0.014, 0.016, 0.008, 24]} /></mesh>)}
    </group>
  );
};

// ── 32" monitor on its stand (screen faces +z). p = base on the desk. Screen 0.708 × 0.398. No lights anywhere on it. ─────────────
export const MON = { w: 0.708, h: 0.398, cy: 0.315, tilt: -0.06 };       // cy: screen centre above the desk
export const Monitor32 = ({ p, screen }) => {
  const m = bm(); const { w, h, cy, tilt } = MON;
  const base = useMemo(() => { const g = new THREE.CylinderGeometry(0.13, 0.135, 0.012, 64); g.scale(1, 1, 0.72); return g; }, []);
  return (
    <group position={p}>
      <mesh geometry={base} position={[0, 0.006, -0.02]} material={m.silver} />
      <Bx s={[0.05, 0.3, 0.018]} p={[0, 0.17, -0.085]} r={[0.12, 0, 0]} m={m.silver} bev={0.006} />
      <group position={[0, cy, 0]} rotation={[tilt, 0, 0]}>
        {/* panel: thin bezel on three sides, a chin below */}
        <Bx s={[w + 0.014, h + 0.034, 0.012]} p={[0, -0.01, 0]} m={m.blackPl} bev={0.004} />
        <Bx s={[w + 0.014, 0.022, 0.016]} p={[0, -h / 2 - 0.016, -0.001]} m={m.graphite} bev={0.004} />
        {/* back housing (the electronics hump) and the VESA plate */}
        <Bx s={[w - 0.12, h - 0.1, 0.034]} p={[0, -0.02, -0.022]} m={m.graphite} bev={0.012} />
        <Bx s={[0.12, 0.12, 0.012]} p={[0, -0.02, -0.044]} m={m.silver} bev={0.004} />
        <mesh position={[0, 0, 0.0075]} material={screen}><planeGeometry args={[w, h]} /></mesh>
      </group>
    </group>
  );
};

// ── full keyboard: graphite body, individual caps (one mesh each), legends printed on the cap tops ────────────────────────────
const KU = 0.019;
export const Keyboard = ({ p, ry = 0 }) => {
  const m = bm();
  const leg = useMemo(() => new THREE.MeshStandardMaterial({ map: kbLegends(), transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), []);
  const keys = useMemo(() => {
    const out = []; let yU = 0; const totalU = KB_ROWH.reduce((a, b) => a + b, 0);
    KB_ROWS.forEach((row, r) => { let xU = 0; const rh = KB_ROWH[r]; row.forEach(([lab, wu]) => { if (lab !== "" || wu > 3) out.push({ x: -7.5 * KU + (xU + wu / 2) * KU, z: -totalU * KU / 2 + (yU + rh / 2) * KU, w: wu * KU - 0.0026, d: rh * KU - 0.0026 }); xU += wu; }); yU += rh; });
    return { out, totalU };
  }, []);
  const D = keys.totalU * KU;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Bx s={[15 * KU + 0.016, 0.012, D + 0.02]} p={[0, 0.006, 0]} r={[0.035, 0, 0]} m={m.graphite} bev={0.004} />
      <group position={[0, 0.0125, 0]} rotation={[0.035, 0, 0]}>
        {keys.out.map((k, i) => <Bx key={i} s={[k.w, 0.007, k.d]} p={[k.x, 0.0035, k.z]} m={m.capPl} bev={0.0015} />)}
        <mesh position={[0, 0.0072, 0]} rotation={[-Math.PI / 2, 0, 0]} material={leg} userData={{ noShadow: true }} renderOrder={2}><planeGeometry args={[15 * KU, D]} /></mesh>
      </group>
    </group>
  );
};

// ── mouse on a fabric pad: a shell with the button split, side grips and a scroll wheel ─────────────────────────────────────
export const Mouse = ({ p }) => {
  const m = bm();
  return (
    <group position={p}>
      <Bx s={[0.25, 0.003, 0.21]} p={[0, 0.0015, 0]} m={m.pad} bev={0.0012} />
      <group position={[0.01, 0.003, 0.0]} rotation={[0, 0.08, 0]}>
        <mesh scale={[0.031, 0.019, 0.058]} material={m.plastic}><sphereGeometry args={[1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <Bx s={[0.0012, 0.004, 0.032]} p={[0, 0.0175, -0.03]} r={[0.32, 0, 0]} m={m.hole} bev={0.0004} />
        <mesh position={[0, 0.0185, -0.028]} rotation={[0, 0, Math.PI / 2]} material={m.graphite}><cylinderGeometry args={[0.0045, 0.0045, 0.004, 32]} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.029, 0.006, 0.006]} scale={[0.004, 0.008, 0.03]} material={m.graphite}><sphereGeometry args={[1, 24, 12]} /></mesh>)}
      </group>
      {/* the cable leaving the mouse toward the back */}
      <mesh material={m.plastic}><tubeGeometry args={[new THREE.CatmullRomCurve3([new THREE.Vector3(0.01, 0.008, -0.058), new THREE.Vector3(0.0, 0.004, -0.09), new THREE.Vector3(-0.06, 0.004, -0.2), new THREE.Vector3(-0.13, 0.003, -0.32), new THREE.Vector3(-0.2, 0.003, -0.4), new THREE.Vector3(-0.28, 0.003, -0.45)]), 64, 0.0018, 8, false]} /></mesh>
    </group>
  );
};

// ── desk phone: sloped body with the keypad/LCD face, handset in its cradle, coiled cord ───────────────────────────────────────
export const DeskPhone = ({ p, ry = 0 }) => {
  const m = bm();
  const face = useMemo(() => new THREE.MeshStandardMaterial({ map: phoneFace(), roughness: 0.55 }), []);
  const cord = useMemo(() => { const pts = []; for (let i = 0; i <= 260; i++) { const t = i / 260, a = t * Math.PI * 2 * 26; pts.push(new THREE.Vector3(-0.115 + 0.006 * Math.cos(a), 0.012 + 0.006 * Math.sin(a), 0.07 - t * 0.12)); } return new THREE.CatmullRomCurve3(pts); }, []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Bx s={[0.23, 0.03, 0.2]} p={[0, 0.015, 0]} m={m.plastic} bev={0.008} />
      <group position={[0.02, 0.045, 0.0]} rotation={[-0.28, 0, 0]}>
        <Bx s={[0.19, 0.03, 0.19]} p={[0, -0.01, 0]} m={m.plastic} bev={0.008} />
        <Pl w={0.17} h={0.17} p={[0.0, 0.0055, 0.0]} r={[-Math.PI / 2, 0, 0]} m={face} />
      </group>
      {/* handset in the cradle on the left */}
      <group position={[-0.088, 0.072, -0.005]} rotation={[-0.28, 0, 0]}>
        <Bx s={[0.048, 0.03, 0.2]} p={[0, 0, 0]} m={m.plastic} bev={0.012} />
        <Bx s={[0.056, 0.036, 0.05]} p={[0, -0.006, 0.08]} m={m.plastic} bev={0.014} />
        <Bx s={[0.056, 0.036, 0.05]} p={[0, -0.006, -0.08]} m={m.plastic} bev={0.014} />
      </group>
      <mesh material={m.plastic}><tubeGeometry args={[cord, 400, 0.0016, 6, false]} /></mesh>
    </group>
  );
};

// ── upholstered visitor armchair (front faces +z): walnut legs and arms, a fabric seat and back cushion with welted edges ───────
export const VisitorChair = ({ p, ry = 0, fab }) => {
  const m = bm(); const f = fab || m.navyFab;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {[[-0.25, 0.22], [0.25, 0.22], [-0.25, -0.2], [0.25, -0.2]].map(([x, z], i) => <Bx key={i} s={[0.04, 0.44, 0.04]} p={[x, 0.22, z]} r={[z < 0 ? -0.06 : 0.03, 0, 0]} m={m.walnutV} bev={0.006} />)}
      <Bx s={[0.56, 0.06, 0.5]} p={[0, 0.43, 0.01]} m={m.walnut} bev={0.008} />
      <Bx s={[0.5, 0.09, 0.48]} p={[0, 0.5, 0.02]} m={f} bev={0.035} />
      <Bx s={[0.52, 0.012, 0.012]} p={[0, 0.545, 0.25]} m={f} bev={0.005} />
      <group position={[0, 0.78, -0.22]} rotation={[-0.14, 0, 0]}>
        <Bx s={[0.52, 0.5, 0.07]} p={[0, 0, 0]} m={f} bev={0.03} />
        <Bx s={[0.56, 0.54, 0.03]} p={[0, 0.0, -0.045]} m={m.walnut} bev={0.01} />
      </group>
      {[-1, 1].map((s) => (
        <group key={s}>
          <Bx s={[0.05, 0.03, 0.46]} p={[s * 0.285, 0.67, 0.01]} m={m.walnut} bev={0.012} />
          <Bx s={[0.035, 0.22, 0.035]} p={[s * 0.285, 0.55, 0.19]} m={m.walnutV} bev={0.006} />
          <Bx s={[0.035, 0.22, 0.035]} p={[s * 0.285, 0.55, -0.17]} m={m.walnutV} bev={0.006} />
        </group>
      ))}
    </group>
  );
};

// ── the officer's task chair (front +z), fabric seat and back, five-star base on casters, a navy jacket over the back ────────
export const TaskChair = ({ p, ry = 0, jacket = true }) => {
  const m = bm();
  const legs = [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2 + 0.3);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {legs.map((a, i) => (
        <group key={i} rotation={[0, a, 0]}>
          <Bx s={[0.045, 0.03, 0.31]} p={[0, 0.075, 0.155]} r={[-0.08, 0, 0]} m={m.silver} bev={0.008} />
          <mesh position={[0, 0.03, 0.3]} rotation={[0, 0, Math.PI / 2]} material={m.blackPl}><cylinderGeometry args={[0.028, 0.028, 0.026, 32]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.27, 0]} material={m.chrome}><cylinderGeometry args={[0.022, 0.022, 0.3, 48]} /></mesh>
      <mesh position={[0, 0.17, 0]} material={m.blackPl}><cylinderGeometry args={[0.034, 0.034, 0.12, 48]} /></mesh>
      <Bx s={[0.3, 0.04, 0.3]} p={[0, 0.42, 0]} m={m.blackPl} bev={0.01} />
      <Bx s={[0.52, 0.085, 0.5]} p={[0, 0.48, 0.01]} m={m.greyFab} bev={0.035} />
      <Bx s={[0.06, 0.32, 0.04]} p={[0, 0.62, -0.25]} m={m.blackPl} bev={0.01} />
      <group position={[0, 0.88, -0.27]} rotation={[-0.1, 0, 0]}>
        <Bx s={[0.48, 0.58, 0.07]} p={[0, 0, 0]} m={m.greyFab} bev={0.03} />
        <Bx s={[0.46, 0.56, 0.02]} p={[0, 0, -0.04]} m={m.blackPl} bev={0.008} />
      </group>
      {[-1, 1].map((s) => (
        <group key={s}>
          <Bx s={[0.04, 0.2, 0.04]} p={[s * 0.28, 0.6, -0.03]} m={m.blackPl} bev={0.01} />
          <Bx s={[0.07, 0.03, 0.26]} p={[s * 0.28, 0.71, 0.0]} m={m.blackPl} bev={0.012} />
        </group>
      ))}
      {jacket && (
        <group position={[0, 0.88, -0.27]} rotation={[-0.1, 0, 0]}>
          <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]} material={m.jacket}><capsuleGeometry args={[0.05, 0.42, 8, 32]} /></mesh>
          <Bx s={[0.5, 0.5, 0.022]} p={[0, 0.06, 0.052]} r={[0.05, 0, 0]} m={m.jacket} bev={0.01} />
          <Bx s={[0.54, 0.44, 0.022]} p={[0, 0.08, -0.06]} r={[-0.06, 0, 0]} m={m.jacket} bev={0.01} />
          {/* lapels + a button row on the front panel */}
          <Bx s={[0.08, 0.26, 0.008]} p={[-0.07, 0.16, 0.066]} r={[0.05, 0, 0.18]} m={m.jacket} bev={0.003} />
          <Bx s={[0.08, 0.26, 0.008]} p={[0.07, 0.16, 0.066]} r={[0.05, 0, -0.18]} m={m.jacket} bev={0.003} />
          {[0.0, -0.1].map((y) => <mesh key={y} position={[0.0, y, 0.066]} rotation={[Math.PI / 2, 0, 0]} material={m.plastic}><cylinderGeometry args={[0.009, 0.009, 0.004, 24]} /></mesh>)}
        </group>
      )}
    </group>
  );
};

// ── paper on the desk: the loan application with a pen on it; a letter tray with sheets; a mug; a pen cup ─────────────────────
export const DeskProps = () => {
  const m = bm();
  const form = useMemo(() => new THREE.MeshStandardMaterial({ map: loanForm(), roughness: 0.88 }), []);
  const pen = (p, r) => (
    <group position={p} rotation={r}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={std("#1A2A4A", 0.3, 0.3)}><cylinderGeometry args={[0.0045, 0.0045, 0.13, 24]} /></mesh>
      <mesh position={[0.072, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={m.chrome}><coneGeometry args={[0.0045, 0.014, 24]} /></mesh>
      <Bx s={[0.045, 0.002, 0.003]} p={[-0.04, 0.005, 0]} m={m.chrome} bev={0.0008} />
    </group>
  );
  return (
    <group>
      {/* the application, two sheets offset, a pen on top */}
      <Pl w={0.2159} h={0.2794} p={[0.53, DESK_Y + 0.0012, 0.19]} r={[-Math.PI / 2, 0, 0.2]} m={m.paperTex} />
      <Pl w={0.2159} h={0.2794} p={[0.55, DESK_Y + 0.0024, 0.18]} r={[-Math.PI / 2, 0, 0.1]} m={form} />
      {pen([0.56, DESK_Y + 0.007, 0.24], [0, 0.7, 0])}
      {/* letter tray (two stacked black trays) with sheets */}
      <group position={[-0.6, DESK_Y, -0.24]} rotation={[0, 0.12, 0]}>
        {[0, 0.06].map((y) => (
          <group key={y}>
            <Bx s={[0.25, 0.004, 0.33]} p={[0, y + 0.002, 0]} m={m.blackPl} bev={0.001} />
            <Bx s={[0.004, 0.045, 0.33]} p={[-0.123, y + 0.025, 0]} m={m.blackPl} bev={0.001} />
            <Bx s={[0.004, 0.045, 0.33]} p={[0.123, y + 0.025, 0]} m={m.blackPl} bev={0.001} />
            <Bx s={[0.25, 0.03, 0.004]} p={[0, y + 0.017, -0.163]} m={m.blackPl} bev={0.001} />
            <Bx s={[0.216, 0.012, 0.279]} p={[0, y + 0.011, 0.01]} m={m.paperTex} bev={0.0005} />
          </group>
        ))}
        {[-0.08, 0.08].map((x) => <mesh key={x} position={[x, 0.035, 0.15]} material={m.chrome}><cylinderGeometry args={[0.004, 0.004, 0.06, 16]} /></mesh>)}
      </group>
      {/* mug */}
      <group position={[-0.36, DESK_Y, 0.26]}>
        <mesh position={[0, 0.048, 0]} material={m.ceramic}><cylinderGeometry args={[0.041, 0.037, 0.096, 64, 1, true]} /></mesh>
        <mesh position={[0, 0.048, 0]} material={m.ceramic}><cylinderGeometry args={[0.036, 0.033, 0.094, 64, 1, true]} /></mesh>
        <mesh position={[0, 0.003, 0]} material={m.ceramic}><cylinderGeometry args={[0.037, 0.037, 0.006, 64]} /></mesh>
        <mesh position={[0, 0.096, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.ceramic}><ringGeometry args={[0.036, 0.041, 64]} /></mesh>
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.coffee}><circleGeometry args={[0.035, 48]} /></mesh>
        <mesh position={[0.047, 0.05, 0]} material={m.ceramic}><torusGeometry args={[0.022, 0.006, 16, 48]} /></mesh>
      </group>
      {/* pen cup with three pens */}
      <group position={[0.64, DESK_Y, -0.2]}>
        <mesh position={[0, 0.05, 0]} material={m.graphite}><cylinderGeometry args={[0.036, 0.036, 0.1, 48, 1, true]} /></mesh>
        <mesh position={[0, 0.003, 0]} material={m.graphite}><cylinderGeometry args={[0.036, 0.036, 0.006, 48]} /></mesh>
        {[[0.01, 0.1, -0.15], [-0.012, -0.08, 0.12], [0.004, 0.18, 0.05]].map(([x, a, b], i) => (
          <mesh key={i} position={[x, 0.1, x * 0.6]} rotation={[a, 0, b]} material={std(["#1A2A4A", "#B22A2A", "#20242A"][i], 0.35, 0.2)}><cylinderGeometry args={[0.0042, 0.0042, 0.14, 24]} /></mesh>
        ))}
      </group>
    </group>
  );
};
