// @ts-nocheck
// ★ V47 rev 2 builder D2 — the REAL devices and furniture of the datacenter and the macro desk, modelled to close-up quality:
//   a monitor (thin bezel frame around a recessed panel, rear shell with its VESA bulge, neck, foot, cable), a 75 % keyboard with every
//   key modelled and its legend printed, a mouse, a steel IT crash cart on casters, a wall clock, books. Each rests on its surface.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox } from "./mx";
import { std } from "./kit";
import { pbr, grain } from "./d2eq_pbr";
import { keyLayout, keyLegends, cartLabel, clockFace, bookSpine } from "./d2eq_tex";

export const B = ({ s, p = [0, 0, 0], r = [0, 0, 0], m, bev = 0.004, ns = false }) => (
  <mesh position={p} rotation={r} geometry={bevelBox(s[0], s[1], s[2], Math.min(bev, s[0] / 2.2, s[1] / 2.2, s[2] / 2.2), 2)} material={m} userData={ns ? { noShadow: true } : undefined} />
);
export const P = ({ w, h, p = [0, 0, 0], r = [0, 0, 0], m, ns = false, ro }) => (
  <mesh position={p} rotation={r} material={m} userData={ns ? { noShadow: true } : undefined} renderOrder={ro}><planeGeometry args={[w, h]} /></mesh>
);
/** a tube along points (cables) */
export const Tube = ({ pts, r = 0.004, m, seg = 64 }) => {
  const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), seg, r, 10, false), [JSON.stringify(pts), r]);
  return <mesh geometry={g} material={m} />;
};
const M = {};
const mats = () => (M.ok ? M : Object.assign(M, {
  ok: true,
  shell: grain("Metal009", [2, 2], "#17191D", { rough: 0.55, metal: 0.25, ns: 0.25, env: 0.5 }),
  bezel: std("#0C0D0F", 0.35, 0.1),
  alu: grain("Metal009", [1, 1], "#9DA4AD", { rough: 0.42, metal: 0.85, env: 0.7 }),
  darkAlu: grain("Metal009", [1, 1], "#3B4048", { rough: 0.45, metal: 0.8, env: 0.5 }),
  keycap: std("#25292F", 0.62, 0.02), keyDeck: grain("Metal009", [1, 1], "#2E333A", { rough: 0.5, metal: 0.6 }),
  mouse: std("#1D2025", 0.45, 0.05), mouseTop: std("#2A2E35", 0.35, 0.05),
  cable: std("#0E0F11", 0.6, 0), cableBlue: std("#2565C8", 0.55, 0), cableYel: std("#E3B92B", 0.55, 0),
  steel: grain("Metal009", [2, 2], "#4A5059", { rough: 0.45, metal: 0.8, env: 0.6 }),
  shelf: grain("DiamondPlate008A", [2, 2], "#7E858F", { rough: 0.45, metal: 0.8, env: 0.6 }),
  rubber: std("#141414", 0.9, 0), wheel: std("#2B2E33", 0.6, 0.1),
  white: std("#EDEDEA", 0.5, 0),
}));
export const devMats = mats;

/** a desktop monitor: screen w × h (m) shows `screen` (a material), face +z; stand foot on y = 0. portrait: no change of geometry
 *  except the stand (the panel is simply w < h). The panel sits 4 mm behind the bezel's front (real recessed panel, nothing coplanar). */
export const Monitor2 = ({ p = [0, 0, 0], ry = 0, w = 0.6, h = 0.34, screen, lift = 0.1, tilt = 0, stand = true, bezel = 0.008, chin = 0.014 }) => {
  const m = mats();
  const fw = w + 2 * bezel, fh = h + bezel + chin, cyOff = (chin - bezel) / 2;
  const centreY = lift + fh / 2;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {stand && (
        <group>
          {/* the foot: a flat rounded plate with a rubber rim, the neck rising from its back */}
          <B s={[0.26, 0.014, 0.2]} p={[0, 0.007, -0.02]} m={m.darkAlu} bev={0.006} />
          <B s={[0.25, 0.003, 0.19]} p={[0, 0.0015, -0.02]} m={m.rubber} bev={0.001} />
          <B s={[0.06, centreY + 0.02, 0.028]} p={[0, (centreY + 0.02) / 2, -0.085]} m={m.darkAlu} bev={0.008} />
          {/* the hinge block */}
          <B s={[0.09, 0.07, 0.04]} p={[0, centreY, -0.06]} m={m.darkAlu} bev={0.01} />
          {/* the cable running down the neck, out at the foot */}
          <Tube pts={[[0.012, centreY - 0.05, -0.105], [0.012, centreY * 0.5, -0.104], [0.014, 0.03, -0.11], [0.03, 0.012, -0.2], [0.07, 0.01, -0.3]]} r={0.0035} m={m.cable} />
        </group>
      )}
      <group position={[0, centreY, 0]} rotation={[tilt, 0, 0]}>
        {/* the rear shell + the VESA bulge */}
        <B s={[fw, fh, 0.012]} p={[0, -cyOff * 0, -0.008]} m={m.shell} bev={0.004} />
        <B s={[w * 0.62, h * 0.62, 0.03]} p={[0, -0.01, -0.028]} m={m.shell} bev={0.012} />
        {/* the bezel frame: four bars around the panel */}
        <B s={[fw, bezel, 0.008]} p={[0, cyOff + h / 2 + bezel / 2, 0]} m={m.bezel} bev={0.002} />
        <B s={[fw, chin, 0.008]} p={[0, cyOff - h / 2 - chin / 2, 0]} m={m.bezel} bev={0.002} />
        <B s={[bezel, h, 0.008]} p={[-w / 2 - bezel / 2, cyOff, 0]} m={m.bezel} bev={0.002} />
        <B s={[bezel, h, 0.008]} p={[w / 2 + bezel / 2, cyOff, 0]} m={m.bezel} bev={0.002} />
        {/* the panel (4 mm behind the bezel's front face) */}
        <mesh position={[0, cyOff, 0]} material={screen}><planeGeometry args={[w, h]} /></mesh>
        {/* the panel's black backing (closes the gap between panel and shell) */}
        <mesh position={[0, cyOff, -0.0015]} material={m.bezel}><boxGeometry args={[w, h, 0.002]} /></mesh>
      </group>
    </group>
  );
};
// where the centre of a Monitor2's panel sits (for cameras), in the monitor's parent space
export const monitorPanel = (p, ry, w, h, lift = 0.1, bezel = 0.008, chin = 0.014) => {
  const fh = h + bezel + chin, cy = lift + fh / 2 + (chin - bezel) / 2;
  return { c: [p[0], p[1] + cy, p[2]], n: [Math.sin(ry), 0, Math.cos(ry)], r: [Math.cos(ry), 0, -Math.sin(ry)] };
};

/** a 75 % keyboard: aluminium deck, every key a modelled cap (instanced), legends printed on the caps; top-left at its local origin */
export const Keyboard2 = ({ p = [0, 0, 0], ry = 0 }) => {
  const m = mats();
  const U = 0.019, rows = 6;
  const W = 15 * U + 0.016, D = 5.7 * U + 0.016;
  const caps = useMemo(() => {
    const L = keyLayout();
    const geo = bevelBox(1, 1, 1, 0.12, 2);
    const im = new THREE.InstancedMesh(geo, m.keycap, L.length), Mx = new THREE.Matrix4();
    L.forEach((K, i) => {
      const z = K.r === 0 ? 0.35 * U : 0.7 * U + (K.r - 1) * U + U / 2;
      Mx.compose(new THREE.Vector3(K.x * U - 7.5 * U, 0.014, z - (5.7 * U) / 2), new THREE.Quaternion(), new THREE.Vector3(K.w * U - 0.0026, 0.009, (K.h * U) - 0.0026));
      im.setMatrixAt(i, Mx);
    });
    im.instanceMatrix.needsUpdate = true; return im;
  }, []);
  const leg = useMemo(() => new THREE.MeshBasicMaterial({ map: keyLegends(), transparent: true, depthWrite: false, toneMapped: true, color: "#C9D0DA" }), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <group rotation={[0.06, 0, 0]}>
        <B s={[W, 0.012, D]} p={[0, 0.006, 0]} m={m.keyDeck} bev={0.004} />
        <primitive object={caps} />
        <mesh position={[0, 0.01951, 0]} rotation={[-Math.PI / 2, 0, 0]} material={leg} renderOrder={2}><planeGeometry args={[15 * U, 5.7 * U]} /></mesh>
      </group>
      {/* the USB cable out of the back edge */}
      <Tube pts={[[0.05, 0.008, -D / 2], [0.06, 0.006, -D / 2 - 0.05], [0.12, 0.005, -D / 2 - 0.14], [0.2, 0.005, -D / 2 - 0.2]]} r={0.0022} m={m.cable} />
    </group>
  );
};
/** a mouse: a flattened sculpted body with the two buttons' split and a scroll wheel */
export const Mouse2 = ({ p = [0, 0, 0], ry = 0 }) => {
  const m = mats();
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.013, 0]} scale={[0.031, 0.019, 0.058]} material={m.mouse}><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh position={[0, 0.0065, 0]} scale={[0.031, 0.0065, 0.058]} material={m.mouse}><cylinderGeometry args={[1, 1, 1, 48]} /></mesh>
      <B s={[0.0012, 0.004, 0.03]} p={[0, 0.0318, -0.03]} r={[-0.35, 0, 0]} m={m.bezel} bev={0.0004} />
      <mesh position={[0, 0.03, -0.026]} rotation={[0, 0, Math.PI / 2]} material={m.mouseTop}><cylinderGeometry args={[0.006, 0.006, 0.005, 32]} /></mesh>
    </group>
  );
};
/** a steel IT crash cart on four casters: two diamond-plate shelves, tube posts, a push handle, a VESA pole for the monitor */
export const CrashCart = ({ p = [0, 0, 0], ry = 0, children }) => {
  const m = mats();
  const W = 0.62, D = 0.48, top = 0.92;
  const lab = useMemo(() => new THREE.MeshStandardMaterial({ map: cartLabel(), roughness: 0.6 }), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => (
        <group key={i} position={[sx * (W / 2 - 0.03), 0, sz * (D / 2 - 0.03)]}>
          <mesh position={[0, (top + 0.12) / 2 + 0.04, 0]} material={m.steel}><cylinderGeometry args={[0.014, 0.014, top - 0.08, 32]} /></mesh>
          {/* the caster: fork, wheel, brake */}
          <B s={[0.05, 0.012, 0.05]} p={[0, 0.098, 0]} m={m.steel} bev={0.003} />
          <B s={[0.008, 0.05, 0.03]} p={[-0.02, 0.07, 0.01]} m={m.steel} bev={0.002} />
          <B s={[0.008, 0.05, 0.03]} p={[0.02, 0.07, 0.01]} m={m.steel} bev={0.002} />
          <mesh position={[0, 0.038, 0.012]} rotation={[0, 0, Math.PI / 2]} material={m.wheel}><cylinderGeometry args={[0.038, 0.038, 0.028, 40]} /></mesh>
        </group>
      ))}
      {[0.22, top].map((y, i) => (
        <group key={i}>
          <B s={[W, 0.012, D]} p={[0, y, 0]} m={m.shelf} bev={0.003} />
          {/* the lip around the shelf */}
          <B s={[W, 0.035, 0.012]} p={[0, y + 0.012, D / 2]} m={m.steel} bev={0.003} />
          <B s={[W, 0.035, 0.012]} p={[0, y + 0.012, -D / 2]} m={m.steel} bev={0.003} />
        </group>
      ))}
      {/* the label on the top shelf's front lip (2 mm off it) */}
      <mesh position={[-0.12, top + 0.012, D / 2 + 0.0082]} material={lab}><planeGeometry args={[0.13, 0.04]} /></mesh>
      {/* the push handle */}
      <mesh position={[W / 2 + 0.05, top + 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.steel}><cylinderGeometry args={[0.012, 0.012, D - 0.08, 32]} /></mesh>
      {[-1, 1].map((s) => <B key={s} s={[0.06, 0.02, 0.02]} p={[W / 2 + 0.02, top + 0.05, s * (D / 2 - 0.04)]} m={m.steel} bev={0.004} />)}
      {/* a UPS / KVM switch box on the lower shelf */}
      <B s={[0.44, 0.09, 0.32]} p={[0, 0.272, 0]} m={m.shell} bev={0.006} />
      {children}
    </group>
  );
};
/** a round wall clock (face texture, hands at a fixed late-evening time), mounted on the wall: face +z */
export const WallClock = ({ p, r = 0.16 }) => {
  const m = mats();
  const face = useMemo(() => new THREE.MeshStandardMaterial({ map: clockFace(), roughness: 0.6 }), []);
  return (
    <group position={p}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.darkAlu}><cylinderGeometry args={[r + 0.012, r + 0.012, 0.04, 64]} /></mesh>
      <mesh position={[0, 0, 0.0205]} material={face}><circleGeometry args={[r, 64]} /></mesh>
      <B s={[0.008, r * 0.55, 0.003]} p={[Math.sin(-0.5) * -r * 0.27, Math.cos(-0.5) * r * 0.27, 0.026]} r={[0, 0, 0.5]} m={m.bezel} bev={0.001} />
      <B s={[0.006, r * 0.8, 0.003]} p={[Math.sin(-4.6) * -r * 0.4, Math.cos(-4.6) * r * 0.4, 0.03]} r={[0, 0, 4.6]} m={m.bezel} bev={0.001} />
      <mesh position={[0, 0, 0.0335]} rotation={[Math.PI / 2, 0, 0]} material={m.bezel}><cylinderGeometry args={[0.008, 0.008, 0.004, 24]} /></mesh>
      {/* the glass over the face */}
      <mesh position={[0, 0, 0.038]} material={new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.05, transparent: true, opacity: 0.08, depthWrite: false })}><circleGeometry args={[r, 64]} /></mesh>
    </group>
  );
};
/** a row of books standing on a shelf (spines +z), from x = 0 to the right */
export const Books = ({ p, n = 8, seed = 0 }) => {
  const items = useMemo(() => {
    let x = 0; return Array.from({ length: n }, (_, i) => { const t = 0.025 + 0.02 * ((i * 37 + seed) % 7) / 7, hh = 0.2 + 0.06 * ((i * 53 + seed) % 5) / 5, d = 0.15 + 0.03 * ((i * 11) % 3) / 3; const o = { x: x + t / 2, t, h: hh, d, k: (i + seed) % 6 }; x += t + 0.002; return o; });
  }, [n, seed]);
  const mm = useMemo(() => [0, 1, 2, 3, 4, 5].map((k) => [new THREE.MeshStandardMaterial({ map: bookSpine(k), roughness: 0.7 }), std(["#1E3A66", "#7A2331", "#2E5E3E", "#D8D2C2", "#2A2A2E", "#B9772E"][k], 0.7, 0), std("#EFEBDF", 0.9, 0)]), []);
  return (
    <group position={p}>
      {items.map((b, i) => {
        const [sp, cov, pg] = mm[b.k];
        // a box whose +z face is the printed spine; the page block shows on top
        const mats6 = [cov, cov, pg, pg, sp, cov];
        return <mesh key={i} position={[b.x, b.h / 2, -b.d / 2]} material={mats6}><boxGeometry args={[b.t, b.h, b.d]} /></mesh>;
      })}
    </group>
  );
};
