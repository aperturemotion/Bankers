// @ts-nocheck
// ★ V47 rev 2 (builder R2) — DOORMAT (1444–1519): a FRONT HALL at night seen from inside, origin RQ.doormat. Rebuilt on Timur's notes ("the
//   door is really glitchy … make it a lot more detailed and realistic. The floor, the carpet should be more realistic … the wooden floor …
//   the carpet, oh my god, it looks awful … the claim ID itself, make it a lot more realistic … don't make any blurs"):
//   · THE DOOR GLITCH: v1's brass kick plate sat 1 mm behind the lowest raised panels, so the panels cut it into gold L-shapes that
//     shimmered. Now the door is built like a real six-panel door: ONE frame (stiles, top/frieze/lock/bottom rails, mullion) cut around
//     the six panel openings and the letter slot, raised panels set INSIDE the openings, the kick plate on the solid bottom rail only and
//     the letter plate on the solid lock rail only — no two surfaces closer than 1.5 mm, nothing overlapping;
//   · real wide-plank oak floor (Poly Haven wood_floor), painted plaster walls over a beadboard wainscot with a chair rail and skirting;
//   · a real COIR DOORMAT: tufted coir bristle (colour + bump drawn as fibre tufts in rows), a hessian weave normal, a black rubber
//     border tray under it;
//   · a sidelight with muntins and frosted glass, hinges, a brass knob + deadbolt, an umbrella stand, a console table with a lamp, a bowl
//     and a framed mirror;
//   · the NOTICE is the real settlement postcard (r2eq_print claimCardTex): return address, LEGAL NOTICE, the class line, the deadline and
//     website, the presort indicia, the boxed CLAIM ID EQF-4K7Q-92MD + PIN (sample values), the addressee and the postal barcode — sharp.
//   Local coords: the door's inner face at z = DOOR.t (the hall +z, outside −z), the floor y 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, Blob, Sheet, T, TN, S, holeWall, planeG, mergeBoxes } from "./req_kit";
import { claimCardTex, ENV6 } from "./r2eq_print";
import { canvasTex, ease, easeOut, clamp01, lerp, rnd } from "./kit";
import { bevelBox } from "./mx";

export const SLOT = { y: 0.79, w: 0.3, h: 0.04 };          // the slot (on the lock rail): centre height and opening
export const DOOR = { w: 0.92, h: 2.04, t: 0.045 };
export const MAT = { x: 0, z: 0.38, w: 0.76, d: 0.46, t: 0.018 };
export const ENV_REST = [0.03, MAT.t + 0.0016, 0.41];      // where the notice comes to rest on the mat (centre)
export const ENV_YAW = 0.09;
const FR = 0.012;                                          // frame (stiles/rails) thickness proud of the slab

const M = () => ({
  wall: T("painted_plaster_wall", 1.4, { color: "#B9C7D8" }),
  bead: TN("fine_grained_wood", 0.6, "#EEF0EE", { rough: 0.5, ns: 0.4 }),
  door: TN("fine_grained_wood", 0.7, "#F1F2F0", { rough: 0.45, ns: 0.45 }),
  floor: T("wood_floor", 1.4, { color: "#D8BC98", rough: 0.6 }),
  oak: T("grey_oak_veneer_01", 0.8, { color: "#A87C52", rough: 0.55 }),
  brass: TN("Metal009", 0.3, "#C2994F", { rough: 0.28, metal: 0.9, ns: 0.3 }),
  trim: TN("fine_grained_wood", 0.8, "#F3F4F2", { rough: 0.5, ns: 0.35 }),
  black: S("#1A1D22", 0.45, 0.5),
  rubber: TN("hessian_230", 0.08, "#191A1C", { rough: 0.9, ns: 0.6 }),
  steel: TN("Metal009", 0.4, "#596270", { rough: 0.4, metal: 0.8 }),
});

// coir: rows of bristle tufts (each tuft a burst of short fibres), warm brown with light and dark fibres; also its own bump map
const coirTex = () => canvasTex("r2eq_coir_v3", 2048, 1240, (c, w, h) => {
  c.fillStyle = "#86663F"; c.fillRect(0, 0, w, h);
  const cols = 170, rows = 103, dx = w / cols, dy = h / rows;
  const tone = ["#A07D4E", "#7A5A35", "#93714A", "#8C6B41", "#B08C5C"];
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const cx = (q + 0.5 + (r % 2) * 0.5) * dx, cy = (r + 0.5) * dy, k = r * cols + q;
    for (let i = 0; i < 12; i++) {
      const a = rnd(k * 31 + i) * Math.PI * 2, l = 2 + 5 * rnd(k * 7 + i * 3);
      c.strokeStyle = tone[Math.floor(rnd(k * 13 + i * 5) * tone.length)]; c.lineWidth = 1.2;
      const ox = (rnd(k + i * 17) - 0.5) * dx * 0.7, oy = (rnd(k * 3 + i * 19) - 0.5) * dy * 0.7;
      c.beginPath(); c.moveTo(cx + ox, cy + oy); c.lineTo(cx + ox + Math.cos(a) * l, cy + oy + Math.sin(a) * l); c.stroke();
    }
    c.fillStyle = "rgba(50,35,18,0.35)"; c.fillRect(cx - 1, cy - 1, 2, 2);   // the tuft root
  }
  const g = c.createRadialGradient(w / 2, h * 0.55, 20, w / 2, h * 0.55, w * 0.45); g.addColorStop(0, "rgba(40,28,15,0.12)"); g.addColorStop(1, "rgba(40,28,15,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});

// the notice's path: pushed through the slot (flat), released, tips nose-down and falls fluttering, lands, slides, settles
export const envPose = (f, t0) => {
  const push = easeOut(f, t0, t0 + 9);
  const fallT = clamp01((f - (t0 + 9)) / 14);
  const slide = easeOut(f, t0 + 23, t0 + 31);
  const zIn = lerp(-0.13, DOOR.t + FR + ENV6.l / 2 - 0.02, push);
  if (f < t0 + 9) return { p: [ENV_REST[0] * 0.2, SLOT.y + 0.002, zIn], rx: 0, ry: 0, rz: 0, vis: f >= t0 - 1 };
  const y = lerp(SLOT.y + 0.002, ENV_REST[1], Math.pow(fallT, 1.7));
  const z = lerp(zIn, ENV_REST[2] - 0.03, Math.sin(fallT * Math.PI / 2)) + 0.03 * slide;
  const x = lerp(ENV_REST[0] * 0.2, ENV_REST[0], fallT);
  const rx = (0.62 * Math.sin(Math.min(1, fallT * 1.6) * Math.PI) * (1 - fallT) + 0.05 * Math.sin(fallT * 14) * (1 - fallT));
  const rz = 0.08 * Math.sin(fallT * 9) * (1 - fallT);
  const ry = ENV_YAW * (fallT * 0.8 + 0.2 * slide);
  return { p: [x, y, z], rx, ry, rz, vis: true };
};
export const flapAngle = (f, t0) => {
  const up = ease(f, t0 - 3, t0 + 2), down = ease(f, t0 + 9, t0 + 15);
  const reb = f > t0 + 15 ? 0.12 * Math.exp(-(f - t0 - 15) / 3) * Math.sin((f - t0 - 15) * 0.9) : 0;
  return 1.0 * up * (1 - down) + reb;
};

// six-panel layout (x0, x1, y0, y1) of the panel openings
const HW = DOOR.w / 2, ST = 0.12, MU = 0.05;
const PANELS = [[0.25, 0.69], [0.89, 1.49], [1.59, 1.92]].flatMap(([y0, y1]) => [{ x0: -HW + ST, x1: -MU, y0, y1 }, { x0: MU, x1: HW - ST, y0, y1 }]);

export const HallSet = ({ f, env, flap }) => {
  const m = useMemo(M, []);
  const coir = coirTex(), cardTex = claimCardTex();
  const coirM = useMemo(() => new THREE.MeshStandardMaterial({ map: coir, bumpMap: coir, bumpScale: 2.5, roughness: 0.97, normalMap: T("hessian_230", 0.12).normalMap, normalScale: new THREE.Vector2(0.6, 0.6) }), [coir]);
  const slotHole = { x0: -SLOT.w / 2, x1: SLOT.w / 2, y0: SLOT.y - SLOT.h / 2, y1: SLOT.y + SLOT.h / 2 };
  const slabG = useMemo(() => holeWall(-HW, HW, 0, DOOR.h, DOOR.t, DOOR.t, [slotHole]), []);
  const frameG = useMemo(() => holeWall(-HW, HW, 0, DOOR.h, DOOR.t + FR, FR, [...PANELS, slotHole]), []);
  const wallG = useMemo(() => holeWall(-2.2, 2.2, 0, 2.8, -0.02, 0.15, [{ x0: -HW - 0.02, x1: HW + 0.02, y0: 0, y1: DOOR.h + 0.02 }, { x0: -0.92, x1: -0.62, y0: 0.15, y1: DOOR.h - 0.05 }]), []);
  const bead = useMemo(() => mergeBoxes([
    ...[...Array(20)].map((_, i) => [-2.0 + i * 0.065, 0.5, -0.013, 0.055, 0.8, 0.012]).filter(([x]) => x < -0.98),
    ...[...Array(20)].map((_, i) => [0.62 + i * 0.065, 0.5, -0.013, 0.055, 0.8, 0.012]).filter(([x]) => x < 1.5 && x > 0.58),
  ]), []);
  const frost = useMemo(() => canvasTex("r2eq_frost_v1", 256, 1024, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2B4C78"); g.addColorStop(1, "#16304F"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const r = c.createRadialGradient(w * 0.7, h * 0.2, 5, w * 0.7, h * 0.2, w); r.addColorStop(0, "rgba(255,214,150,0.55)"); r.addColorStop(1, "rgba(255,214,150,0)"); c.fillStyle = r; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(200,220,245,${0.04 + 0.08 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 5) * h, 1 + 2 * rnd(i * 7), 0, Math.PI * 2); c.fill(); }
  }), []);
  const mirrorM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#9FB2C8", roughness: 0.08, metalness: 1, envMapIntensity: 1.2 }), []);
  return (
    <group>
      {/* floor, walls, wainscot, chair rail, skirting */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.0]} geometry={planeG(4.4, 4.2)} material={m.floor} />
      <mesh geometry={wallG} material={m.wall} userData={{ noShadow: true }} />
      <mesh geometry={useMemo(() => mergeBoxes([[-1.55, 1.4, 2.0, 0.1, 2.8, 4.2], [1.55, 1.4, 2.0, 0.1, 2.8, 4.2]]), [])} material={m.wall} userData={{ noShadow: true }} />
      <mesh geometry={bead} material={m.bead} />
      <B p={[-1.5, 0.92, -0.0]} s={[1.04, 0.04, 0.04]} m={m.trim} />
      <B p={[1.06, 0.92, 0.0]} s={[0.9, 0.04, 0.04]} m={m.trim} />
      <mesh geometry={useMemo(() => mergeBoxes([[-1.25, 0.07, 0.008, 0.6, 0.14, 0.02], [1.05, 0.07, 0.008, 0.9, 0.14, 0.02], [-1.49, 0.07, 2.0, 0.02, 0.14, 4.0], [1.49, 0.07, 2.0, 0.02, 0.14, 4.0]]), [])} material={m.trim} />
      {/* the door: slab (slot cut), one frame cut around the six panels and the slot, raised panels inside the openings */}
      <mesh geometry={slabG} material={m.door} />
      <mesh geometry={frameG} material={m.door} />
      {PANELS.map((p, i) => {
        const w = p.x1 - p.x0, h = p.y1 - p.y0, cx = (p.x0 + p.x1) / 2, cy = (p.y0 + p.y1) / 2;
        return <group key={i}>
          <mesh position={[cx, cy, DOOR.t + 0.004]} geometry={bevelBox(w - 0.05, h - 0.05, 0.008, 0.012, 2)} material={m.door} />
          {/* the panel moulding around the opening, on the frame */}
          {[[cx, p.y1 + 0.006, w + 0.012, 0.012], [cx, p.y0 - 0.006, w + 0.012, 0.012]].map(([x, y, ww, hh], j) => <mesh key={j} position={[x, y, DOOR.t + FR + 0.004]} geometry={bevelBox(ww, hh, 0.008, 0.003, 2)} material={m.door} />)}
          {[[p.x0 - 0.006, cy, 0.012, h + 0.024], [p.x1 + 0.006, cy, 0.012, h + 0.024]].map(([x, y, ww, hh], j) => <mesh key={j} position={[x, y, DOOR.t + FR + 0.004]} geometry={bevelBox(ww, hh, 0.008, 0.003, 2)} material={m.door} />)}
        </group>;
      })}
      {/* the jambs and head jamb lining the opening (no gap to the night around the door) */}
      {[-1, 1].map((s) => <B key={"j" + s} p={[s * (HW + 0.012), DOOR.h / 2, -0.04]} s={[0.022, DOOR.h + 0.02, 0.16]} m={m.trim} />)}
      <B p={[0, DOOR.h + 0.012, -0.04]} s={[DOOR.w + 0.046, 0.022, 0.16]} m={m.trim} />
      {/* casing, hinges, knob, deadbolt, kick plate (on the bottom rail only) */}
      {[-1, 1].map((s) => <B key={s} p={[s * (HW + 0.06), DOOR.h / 2 + 0.03, 0.035]} s={[0.1, DOOR.h + 0.06, 0.03]} m={m.trim} />)}
      <B p={[0, DOOR.h + 0.08, 0.035]} s={[DOOR.w + 0.32, 0.1, 0.035]} m={m.trim} />
      {[0.25, 1.0, 1.8].map((y, i) => <group key={i} position={[-HW + 0.006, y, DOOR.t + 0.002]}><B p={[0, 0, 0]} s={[0.014, 0.09, 0.004]} m={m.brass} /><Cyl p={[-0.006, 0, 0.004]} r0={0.006} h={0.09} m={m.brass} seg={16} /></group>)}
      <group position={[HW - 0.06, 0.98, DOOR.t + FR]}>
        <Cyl p={[0, 0, 0.003]} r0={0.032} h={0.006} m={m.brass} rot={[Math.PI / 2, 0, 0]} seg={32} />
        <Cyl p={[0, 0, 0.022]} r0={0.009} h={0.035} m={m.brass} rot={[Math.PI / 2, 0, 0]} seg={16} />
        <mesh position={[0, 0, 0.05]} geometry={useMemo(() => new THREE.SphereGeometry(0.03, 32, 16), [])} material={m.brass} />
        <Cyl p={[0, 0.17, 0.006]} r0={0.028} h={0.012} m={m.brass} rot={[Math.PI / 2, 0, 0]} seg={32} />
        <B p={[0, 0.17, 0.02]} s={[0.013, 0.05, 0.014]} m={m.brass} />
      </group>
      <mesh position={[0, 0.125, DOOR.t + FR + 0.0016]} geometry={bevelBox(DOOR.w - 0.05, 0.2, 0.002, 0.0008, 1)} material={m.brass} />
      {/* the letter plate (inner side, on the lock rail): a brass frame around the slot and the hinged flap */}
      <group position={[0, SLOT.y, DOOR.t + FR]}>
        <mesh position={[0, 0, 0.0035]} geometry={useMemo(() => holeWall(-0.185, 0.185, -0.045, 0.045, 0.0035, 0.0035, [{ x0: -SLOT.w / 2, x1: SLOT.w / 2, y0: -SLOT.h / 2, y1: SLOT.h / 2 }]), [])} material={m.brass} />
        <group position={[0, SLOT.h / 2 + 0.006, 0.008]} rotation={[-flap * 1.25, 0, 0]}>
          <B p={[0, -0.026, 0.002]} s={[SLOT.w + 0.02, 0.05, 0.003]} m={m.brass} />
          <Cyl p={[0, 0, 0]} r0={0.004} h={SLOT.w + 0.03} m={m.brass} rot={[0, 0, Math.PI / 2]} seg={16} />
        </group>
      </group>
      <mesh position={[0, SLOT.y, -0.25]} geometry={planeG(0.8, 0.4)} userData={{ noShadow: true }}><meshBasicMaterial color="#0C2244" /></mesh>
      {/* the sidelight: frosted seeded glass with muntins */}
      <mesh position={[-0.77, DOOR.h / 2 + 0.05, -0.08]} geometry={useMemo(() => new THREE.PlaneGeometry(0.3, DOOR.h - 0.2), [])} userData={{ noShadow: true }}><meshBasicMaterial map={frost} toneMapped={false} /></mesh>
      {[0.6, 1.1, 1.6].map((y, i) => <B key={i} p={[-0.77, y, -0.06]} s={[0.3, 0.025, 0.025]} m={m.trim} />)}
      <B p={[-0.77, 0.12, 0.0]} s={[0.36, 0.06, 0.08]} m={m.trim} />
      {/* the coir mat in its black rubber tray */}
      <mesh position={[MAT.x, 0.004, MAT.z]} geometry={bevelBox(MAT.w + 0.05, 0.008, MAT.d + 0.05, 0.003, 2)} material={m.rubber} />
      <mesh position={[MAT.x, 0.008 + (MAT.t - 0.008) / 2, MAT.z]} geometry={bevelBox(MAT.w, MAT.t - 0.008, MAT.d, 0.003, 2)} material={coirM} />
      <Blob p={[MAT.x, 0.0015, MAT.z]} w={MAT.w + 0.16} d={MAT.d + 0.16} k={0.28} />
      {/* the notice */}
      {env.vis && <group position={env.p} rotation={[env.rx, env.ry, env.rz]}><Sheet tex={cardTex} w={ENV6.w} l={ENV6.l} p={[0, 0, 0]} th={0.0014} rough={0.75} /></group>}
      {/* umbrella stand with a furled umbrella */}
      <group position={[-1.12, 0, 0.36]}>
        <Cyl p={[0, 0.25, 0]} r0={0.11} r1={0.1} h={0.5} m={m.steel} />
        <mesh position={[0.0, 0.5, 0]} rotation={[0, 0, -0.08]} geometry={useMemo(() => new THREE.ConeGeometry(0.045, 0.62, 24), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#1B3354", roughness: 0.7, normalMap: T("Fabric030", 0.05).normalMap }), [])} />
        <Cyl p={[0.02, 0.85, 0]} r0={0.012} h={0.1} m={m.black} rot={[0, 0, -0.08]} seg={16} />
        <mesh position={[0.06, 0.92, 0]} geometry={useMemo(() => new THREE.TorusGeometry(0.04, 0.01, 12, 32, Math.PI), [])} material={m.oak} />
        <Blob p={[0, 0.002, 0]} w={0.4} d={0.4} k={0.4} />
      </group>
      {/* console table against the right wall, a lamp, a bowl with keys, a framed mirror above */}
      <group position={[1.3, 0, 0.95]}>
        <mesh position={[0, 0.8, 0]} geometry={bevelBox(0.34, 0.035, 0.9, 0.006, 2)} material={m.oak} />
        <B p={[0, 0.73, 0]} s={[0.3, 0.1, 0.84]} m={m.oak} />
        <Cyl p={[-0.155, 0.73, -0.2]} r0={0.01} h={0.01} m={m.brass} rot={[0, 0, Math.PI / 2]} />
        <Cyl p={[-0.155, 0.73, 0.2]} r0={0.01} h={0.01} m={m.brass} rot={[0, 0, Math.PI / 2]} />
        {[[-0.14, -0.4], [0.14, -0.4], [-0.14, 0.4], [0.14, 0.4]].map(([x, z], i) => <B key={i} p={[x, 0.34, z]} s={[0.04, 0.68, 0.04]} m={m.oak} />)}
        <B p={[0, 0.12, 0]} s={[0.26, 0.02, 0.8]} m={m.oak} />
        <Cyl p={[0, 0.83, -0.22]} r0={0.07} r1={0.08} h={0.025} m={m.brass} />
        <Cyl p={[0, 1.04, -0.22]} r0={0.012} h={0.42} m={m.brass} seg={16} />
        <mesh position={[0, 1.33, -0.22]} geometry={useMemo(() => new THREE.CylinderGeometry(0.11, 0.17, 0.24, 48, 1, true), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#F4E6CC", roughness: 0.9, side: THREE.DoubleSide, emissive: "#FFD9A0", emissiveIntensity: 0.6, normalMap: T("rough_linen", 0.1).normalMap }), [])} userData={{ noShadow: true }} />
        <mesh position={[0, 0.86, 0.2]} geometry={useMemo(() => new THREE.SphereGeometry(0.11, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#2B4C78", roughness: 0.25, side: THREE.DoubleSide }), [])} />
        <group position={[0.15, 1.55, 0.1]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh geometry={bevelBox(0.6, 0.8, 0.04, 0.01, 2)} material={m.oak} />
          <mesh position={[0, 0, 0.021]} geometry={planeG(0.5, 0.7)} material={mirrorM} />
        </group>
      </group>
    </group>
  );
};
