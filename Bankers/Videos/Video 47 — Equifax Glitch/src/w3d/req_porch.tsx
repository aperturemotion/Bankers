// @ts-nocheck
// ★ V47 builder R — PORCH (652–809): a SNOWY WINTER FRONT PORCH at night, origin RQ.porch. Blue-grey clapboard wall, a navy panel door with
//   an evergreen wreath (pine cones, a cream ribbon bow), a black lantern by the door (warm), a lit front window with curtains, painted
//   porch boards with snow blown in along the railing, a white railing and corner posts capped with snow, snowy steps, snowy shrubs, the
//   yard deep in snow, falling snow. On the wall right of the door: a real WALL-MOUNT MAILBOX (black powder-coated steel, hinged lid at
//   the back, a recessed front panel, a newspaper hook under it). Its lid lifts on "estimated payment" and the settlement notice rises out
//   of it in two stages: SETTLEMENT / EST. / $95–$280 clear the rim by "$95 to $280"; PER VALID CLAIM clears it on "valid claim".
//   Local coords: the house wall's face at z = 0 (the yard +z), the porch floor y 0.6.
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, Blob, T, TN, S, holeWall, mergeBoxes, planeG } from "./req_kit";
import { notice9Tex, env9BackTex, ENV9, ENV9_LINES } from "./req_print";
import { ease, rnd, canvasTex } from "./kit";
import { bevelBox } from "./mx";
import { Snow } from "./req_snow";

export const PF = 0.6;                                   // porch floor
export const MBOX = { x: 0.95, y: 1.9, w: 0.38, h: 0.36, d: 0.13 };   // centre x, centre y, size (back on the wall at z 0.006)
export const RIM = MBOX.y + MBOX.h / 2;                  // the front panel's top edge: everything below it is hidden
export const ENV_Z = 0.07;
// the notice's top edge above the rim, per stage: stage 1 shows down to $95–$280, stage 2 down to PER VALID CLAIM
export const RISE = { rest: -0.11, s1: ENV9_LINES.fig + 0.014, s2: ENV9_LINES.per + 0.013 };

const M = () => ({
  siding: T("white_planks_clean", 1.1, { color: "#AFC0D6", rough: 1, rot: Math.PI / 2 }),
  trim: TN("painted_plaster_wall", 1, "#EEF1F4", { rough: 0.55, ns: 0.35 }),
  boards: T("plank_flooring_04", 1.4, { color: "#7F8C9C", rough: 0.8, rot: Math.PI / 2 }),
  snow: T("snow_02", 1.2, { color: "#EEF3FA", rough: 0.9 }),
  door: TN("painted_plaster_wall", 1, "#132E52", { rough: 0.42, ns: 0.3 }),
  steel: TN("Metal009", 0.4, "#2C3139", { rough: 0.5, metal: 0.4, ns: 0.8 }),
  brass: S("#C9A45C", 0.28, 0.9),
  black: S("#2A2E35", 0.45, 0.3),
  white: S("#F1F3F2", 0.5),
  brick: T("dark_brick_wall", 1.0, { color: "#8D8C94" }),
  ceiling: T("white_planks_clean", 0.9, { color: "#DCE3EC" }),
});

// a snow cushion lying along a top (rounded, slightly wider than its support)
const Cushion = ({ p, s, m }) => <mesh position={p} geometry={bevelBox(s[0], s[1], s[2], Math.min(s[1], s[2]) * 0.45, 4)} material={m.snow} />;

// the wreath: a ring of evergreen sprays (instanced needle clusters), pine cones, a cream ribbon bow
const Wreath = ({ p }) => {
  const im = useMemo(() => {
    const n = 420, g = new THREE.ConeGeometry(0.018, 0.09, 6); g.rotateX(Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: "#2F4F34", roughness: 0.85 });
    const o = new THREE.InstancedMesh(g, mat, n), mm = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 * 7 + rnd(i) * 0.6, R = 0.2 + 0.07 * (rnd(i * 3) - 0.5), ring = (i / n) * Math.PI * 2;
      const pos = new THREE.Vector3(Math.cos(ring + 0.2 * rnd(i * 5)) * R, Math.sin(ring + 0.2 * rnd(i * 5)) * R, 0.02 + 0.05 * rnd(i * 7));
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.6 * (rnd(i * 2) - 0.5), 0.6 * (rnd(i * 9) - 0.5), a));
      mm.compose(pos, q, new THREE.Vector3(1, 1, 1)); o.setMatrixAt(i, mm); c.set(rnd(i * 11) > 0.6 ? "#3E6440" : "#284A2E"); o.setColorAt(i, c);
    }
    return o;
  }, []);
  const cone = useMemo(() => new THREE.SphereGeometry(0.03, 16, 12), []);
  const coneM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5B3B22", roughness: 0.9 }), []);
  const bowM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#EFE4CC", roughness: 0.55 }), []);
  return (
    <group position={p}>
      <mesh geometry={useMemo(() => new THREE.TorusGeometry(0.2, 0.045, 16, 64), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#21382A", roughness: 0.9 }), [])} />
      <primitive object={im} />
      {[0.7, 1.9, 2.6, 3.9, 5.1].map((a, i) => <mesh key={i} geometry={cone} material={coneM} position={[Math.cos(a) * 0.21, Math.sin(a) * 0.21, 0.07]} scale={[1, 1.4, 1]} />)}
      <group position={[0, -0.2, 0.09]}>
        <mesh geometry={useMemo(() => new THREE.TorusGeometry(0.045, 0.014, 12, 32), [])} material={bowM} position={[-0.05, 0.01, 0]} scale={[1.2, 0.8, 0.6]} />
        <mesh geometry={useMemo(() => new THREE.TorusGeometry(0.045, 0.014, 12, 32), [])} material={bowM} position={[0.05, 0.01, 0]} scale={[1.2, 0.8, 0.6]} />
        <B p={[0, 0.01, 0.005]} s={[0.035, 0.04, 0.03]} m={bowM} />
        <B p={[-0.03, -0.07, 0]} s={[0.025, 0.12, 0.006]} m={bowM} r={[0, 0, -0.25]} />
        <B p={[0.03, -0.07, 0]} s={[0.025, 0.12, 0.006]} m={bowM} r={[0, 0, 0.25]} />
      </group>
    </group>
  );
};

// the wall-mount mailbox (≈ 15 × 14 × 5 in): an open-top steel shell, the lid hinged at the back edge, a recessed front panel, two
// newspaper hooks under it. lid: 0 closed → 1 open (85°). rise: the notice's top edge relative to the rim (m).
export const Mailbox = ({ m, lid = 0, rise = RISE.rest }) => {
  const { w, h, d } = MBOX, t = 0.003;
  const tex = notice9Tex(), back = env9BackTex();
  const envMats = useMemo(() => { const e = S("#E9E8E2", 0.8); return [e, e, e, e, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 }), new THREE.MeshStandardMaterial({ map: back, roughness: 0.85 })]; }, [tex]);
  const envTop = RIM + rise;
  return (
    <group position={[MBOX.x, MBOX.y, 0.006]}>
      {/* shell: back, two sides, bottom, front (the front panel's top edge is the rim) */}
      <B p={[0, 0, t / 2]} s={[w, h, t]} m={m.steel} />
      <B p={[-w / 2 + t / 2, 0, (d - 0.009) / 2]} s={[t, h, d - 0.009]} m={m.steel} />
      <B p={[w / 2 - t / 2, 0, (d - 0.009) / 2]} s={[t, h, d - 0.009]} m={m.steel} />
      <B p={[0, -h / 2 + t / 2, (d - 0.009) / 2]} s={[w - 0.01, t, d - 0.009]} m={m.steel} />
      <mesh position={[0, 0, d - 0.004]} geometry={bevelBox(w, h, 0.008, 0.003, 3)} material={m.steel} />
      {/* the recessed panel and its raised border on the front */}
      <B p={[0, -0.01, d + 0.004]} s={[w - 0.06, h - 0.09, 0.004]} m={m.steel} />
      <B p={[0, -0.01, d + 0.0025]} s={[w - 0.04, h - 0.07, 0.002]} m={m.black} />
      {/* rolled rim lip along the top front */}
      <mesh position={[0, h / 2 - 0.004, d - 0.002]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.006, 0.006, w, 24), [])} material={m.steel} />
      {/* newspaper hooks */}
      {[-0.12, 0.12].map((x, i) => <group key={i} position={[x, -h / 2 - 0.035, d * 0.55]}>
        <mesh rotation={[0, Math.PI / 2, 0]} geometry={useMemo(() => new THREE.TorusGeometry(0.035, 0.006, 12, 32, Math.PI * 1.3), [])} material={m.steel} />
      </group>)}
      {/* the lid: hinged on the back top edge, a plate with a turned-down front lip and two hinge knuckles */}
      <group position={[0, h / 2 + 0.004, 0.006]} rotation={[-lid * 1.48, 0, 0]}>
        <mesh position={[0, 0, d / 2 + 0.006]} geometry={bevelBox(w + 0.012, 0.006, d + 0.012, 0.002, 2)} material={m.steel} />
        <B p={[0, -0.016, d + 0.01]} s={[w + 0.012, 0.032, 0.004]} m={m.steel} />
        {[-0.13, 0.13].map((x, i) => <mesh key={i} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.007, 0.007, 0.05, 16), [])} material={m.steel} />)}
      </group>
      {/* the settlement notice standing inside (its face toward the yard) */}
      <mesh position={[0, envTop - MBOX.y - ENV9.h / 2, ENV_Z]} geometry={useMemo(() => new THREE.BoxGeometry(ENV9.w, ENV9.h, 0.0015), [])} material={envMats} />
    </group>
  );
};

export const PorchSet = ({ f, lid, rise }) => {
  const m = useMemo(M, []);
  const doorX = 0, doorW = 0.94, doorH = 2.08;
  const wallG = useMemo(() => holeWall(-3.2, 3.4, 0, 3.2, 0, 0.15, [{ x0: doorX - doorW / 2, x1: doorX + doorW / 2, y0: PF, y1: PF + doorH }, { x0: 1.7, x1: 2.7, y0: PF + 0.8, y1: PF + 2.1 }]), []);
  const balusters = useMemo(() => {
    const list = [];
    for (let x = -1.3; x < 3.1; x += 0.13) list.push([x, PF + 0.47, 2.1, 0.04, 0.78, 0.04]);
    for (let z = 0.15; z < 2.05; z += 0.13) list.push([3.18, PF + 0.47, z, 0.04, 0.78, 0.04]);
    return mergeBoxes(list);
  }, []);
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#BFD3EA", roughness: 0.06, transparent: true, opacity: 0.18, depthWrite: false }), []);
  const curtain = useMemo(() => canvasTex("req_curtain", 512, 512, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 30, w / 2, h / 2, w * 0.75); g.addColorStop(0, "#FFE3B0"); g.addColorStop(1, "#B87B3E");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 18) { c.fillStyle = `rgba(120,70,30,${0.08 + 0.08 * Math.sin(x / 9)})`; c.fillRect(x, 0, 9, h); }
  }), []);
  return (
    <group>
      {/* the house: wall, a brick skirt under the porch, the door, the window */}
      <mesh geometry={wallG} material={m.siding} userData={{ noShadow: true }} />
      <B p={[0.1, PF / 2, 2.15]} s={[6.6, PF, 0.1]} m={m.brick} />
      <B p={[doorX, PF + doorH / 2, -0.05]} s={[doorW, doorH, 0.045]} m={m.door} />
      {[[PF + 1.6, 0.62], [PF + 0.62, 0.72]].map(([y, hh], i) => <B key={i} p={[doorX, y, -0.022]} s={[0.7, hh, 0.012]} m={m.door} />)}
      <mesh position={[doorX + 0.36, PF + 1.0, -0.005]} geometry={useMemo(() => new THREE.SphereGeometry(0.032, 24, 16), [])} material={m.brass} />
      <B p={[doorX + 0.36, PF + 1.0, -0.02]} s={[0.06, 0.2, 0.012]} m={m.brass} />
      <B p={[doorX, PF + 0.13, -0.022]} s={[0.82, 0.22, 0.006]} m={m.brass} />
      {/* casing */}
      <B p={[doorX - doorW / 2 - 0.06, PF + doorH / 2 + 0.04, 0.015]} s={[0.12, doorH + 0.08, 0.03]} m={m.trim} />
      <B p={[doorX + doorW / 2 + 0.06, PF + doorH / 2 + 0.04, 0.015]} s={[0.12, doorH + 0.08, 0.03]} m={m.trim} />
      <B p={[doorX, PF + doorH + 0.1, 0.02]} s={[doorW + 0.36, 0.16, 0.04]} m={m.trim} />
      <Wreath p={[doorX, PF + 1.55, 0.02]} />
      {/* the window right of the mailbox: casing, sash, curtains lit warm */}
      <B p={[2.2, PF + 0.75, 0.04]} s={[1.2, 0.05, 0.1]} m={m.trim} />
      <B p={[1.65, PF + 1.45, 0.015]} s={[0.1, 1.45, 0.03]} m={m.trim} /><B p={[2.75, PF + 1.45, 0.015]} s={[0.1, 1.45, 0.03]} m={m.trim} />
      <B p={[2.2, PF + 2.15, 0.015]} s={[1.2, 0.12, 0.03]} m={m.trim} />
      <B p={[2.2, PF + 1.45, -0.05]} s={[0.98, 0.05, 0.04]} m={m.white} /><B p={[2.2, PF + 1.45, -0.05]} s={[0.03, 1.28, 0.03]} m={m.white} />
      <mesh position={[2.2, PF + 1.45, -0.06]} geometry={planeG(0.98, 1.28)} material={glass} userData={{ noShadow: true }} renderOrder={3} />
      <mesh position={[2.2, PF + 1.45, -0.3]} geometry={planeG(1.2, 1.5)} userData={{ noShadow: true }}><meshBasicMaterial map={curtain} toneMapped={false} color="#E6CFA8" /></mesh>
      {/* the lantern left of the door */}
      <group position={[-0.78, PF + 1.85, 0]}>
        <B p={[0, 0, 0.012]} s={[0.12, 0.22, 0.024]} m={m.black} />
        <B p={[0, 0.02, 0.07]} s={[0.04, 0.03, 0.1]} m={m.black} />
        <B p={[0, 0.17, 0.13]} s={[0.2, 0.03, 0.2]} m={m.black} />
        <B p={[0, -0.13, 0.13]} s={[0.17, 0.025, 0.17]} m={m.black} />
        {[[-0.08, -0.08], [0.08, -0.08], [-0.08, 0.08], [0.08, 0.08]].map(([x, z], i) => <B key={i} p={[x, 0.02, 0.13 + z]} s={[0.012, 0.28, 0.012]} m={m.black} />)}
        <mesh position={[0, 0.02, 0.13]} geometry={useMemo(() => new THREE.BoxGeometry(0.14, 0.26, 0.14), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFD08C" toneMapped={false} /></mesh>
      </group>
      <Mailbox m={m} lid={lid} rise={rise} />
      {/* porch floor, its snow drift along the railing, the porch ceiling, beam, corner posts, railing with snow on the top rail */}
      <B p={[0.1, PF - 0.025, 1.1]} s={[6.6, 0.05, 2.2]} m={m.boards} />
      <mesh position={[0.9, PF + 0.02, 1.95]} geometry={bevelBox(4.6, 0.06, 0.34, 0.025, 3)} material={m.snow} />
      <mesh position={[3.0, PF + 0.02, 1.0]} geometry={bevelBox(0.3, 0.05, 1.9, 0.02, 3)} material={m.snow} />
      <B p={[0.1, 3.25, 1.1]} s={[6.8, 0.04, 2.4]} m={m.ceiling} ns />
      {/* the porch ceiling light (a flush dome; its light is the station's pointLight at the same spot) */}
      <Cyl p={[0.75, 3.222, 0.75]} r0={0.15} h={0.012} m={m.black} seg={48} />
      <mesh position={[0.75, 3.216, 0.75]} geometry={useMemo(() => new THREE.SphereGeometry(0.13, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), [])} userData={{ noShadow: true }}><meshBasicMaterial color="#FFE7C2" toneMapped={false} /></mesh>
      <B p={[0.1, 3.12, 2.15]} s={[6.8, 0.22, 0.16]} m={m.trim} ns />
      <B p={[0.1, 3.4, 1.2]} s={[7.0, 0.1, 2.6]} m={m.trim} ns />
      <Cushion p={[0.1, 3.47, 1.25]} s={[7.0, 0.06, 2.5]} m={m} />
      {[[-2.6, 2.1], [3.2, 2.1], [-1.35, 2.1]].map(([x, z], i) => <B key={i} p={[x, (PF + 3.05) / 2, z]} s={[0.14, 3.05 - PF, 0.14]} m={m.trim} />)}
      <B p={[0.9, PF + 0.92, 2.1]} s={[4.5, 0.06, 0.09]} m={m.trim} />
      <B p={[0.9, PF + 0.07, 2.1]} s={[4.5, 0.05, 0.07]} m={m.trim} />
      <B p={[3.18, PF + 0.92, 1.05]} s={[0.09, 0.06, 2.0]} m={m.trim} />
      <B p={[3.18, PF + 0.07, 1.05]} s={[0.07, 0.05, 2.0]} m={m.trim} />
      <mesh geometry={balusters} material={m.trim} />
      <Cushion p={[0.9, PF + 0.97, 2.1]} s={[4.5, 0.05, 0.11]} m={m} />
      <Cushion p={[3.18, PF + 0.97, 1.05]} s={[0.11, 0.05, 2.0]} m={m} />
      {/* steps (left of the railing) with snow on the treads */}
      {[0, 1, 2].map((i) => <group key={i}>
        <B p={[-2.0, PF - 0.2 * (i + 1) + 0.1, 2.35 + i * 0.3]} s={[1.1, 0.2, 0.3]} m={m.boards} />
        <mesh position={[-2.0, PF - 0.2 * (i + 1) + 0.215, 2.37 + i * 0.3]} geometry={bevelBox(1.04, 0.04, 0.24, 0.015, 3)} material={m.snow} />
      </group>)}
      {/* the yard under snow, snowy shrubs */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 14]} geometry={planeG(50, 24)} material={m.snow} />
      {[[-4.0, 2.6, 0.9], [4.2, 2.7, 0.8], [5.4, 4.8, 0.7]].map(([x, z, r], i) => <group key={i} position={[x, 0, z]}>
        <mesh position={[0, r * 0.55, 0]} scale={[1, 0.75, 1]} geometry={useMemo(() => new THREE.IcosahedronGeometry(r, 2), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#2D4733", roughness: 0.95, normalMap: m.snow.normalMap }), [])} />
        <mesh position={[0, r * 0.85, 0]} scale={[0.95, 0.35, 0.95]} geometry={useMemo(() => new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), [])} material={m.snow} />
      </group>)}
      <Snow f={f} box={{ c: [0.5, 3.6, 7.2], s: [12, 7.2, 9.6] }} n={7000} size={0.06} opacity={0.8} />
      {/* the near fall in front of the porch roof line (the yard side, z 2.4–4.6), so the opening frame sees it */}
      <Snow f={f} box={{ c: [0.0, 2.2, 3.5], s: [5, 4.4, 2.2] }} n={900} size={0.035} opacity={0.85} />
    </group>
  );
};
