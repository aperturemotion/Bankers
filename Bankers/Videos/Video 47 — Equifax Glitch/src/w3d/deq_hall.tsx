// @ts-nocheck
// ★ V47 rev 2 builder D2 — PLACE 3 (origin [800, 0, 300]): THE DATA HALL, rebuilt to the DETAIL AND TEXTURE LAW (Timur, 32 s: "the data
//   center make it a lot more detailed … the TV's hanging just from nowhere … fix the lines that should be hanging from the rooftop … a lot
//   more details in terms of the lamps and the things on top … the background … more realistic. The floor should be actually better
//   textured."). From the floor up, everything rests on or hangs from something real:
//   · a RAISED FLOOR of 600 mm tiles — perforated steel grates down the cold aisle, speckled HPL tiles with edge trim elsewhere;
//   · rows of 42U racks (60 per row): server faces with bezels, drive sleds, hostname labels, switches with ports, blanking panels, the
//     rail U-numbers, the front posts in 3-D, the row-end panels with their row plates, rack-top labels; status LEDs placed ON the drawn
//     bays and ports (one layout drives both);
//   · over each row a yellow fibre raceway with spill-outs into the rack tops and a wire cable-ladder with dressed copper bundles, both hung
//     on threaded drop rods and Unistrut trapezes from the ceiling;
//   · pendant linear LED fixtures (aluminium housings, lit diffusers, end caps, suspension wires and ceiling canopies);
//   · a red exposed sprinkler main with pendant heads and a VESDA smoke-sampling pipe; a suspended T-bar ceiling with mineral tiles and
//     return-air grilles; the end walls in painted block with an EXIT sign and a door;
//   · THE NOC DISPLAY over the aisle (72", EVERY REQUEST on "every"), on a ceiling mount: a steel drop pipe from a Unistrut channel that
//     two threaded rods bolt to the slab, a tilt bracket and a VESA plate on its back, its power and network cables run down the pipe;
//   · the IT CRASH CART in the aisle with a portrait-pivoted monitor showing the shared code (the opening frame), keyboard, mouse, its
//     KVM cables plugged into a server on the left row.
//   The LED wave (on "calculation") and the request band coming toward the camera (on "lender asks") are pure functions of f.
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, rnd, ease, clamp01, Glow } from "./kit";
import { bevelBox } from "./mx";
import { pbr, grain } from "./d2eq_pbr";
import { B, P, Tube, Monitor2, Keyboard2, Mouse2, CrashCart, monitorPanel } from "./d2eq_parts";
import { rackFront2, rackLeds, RACK_PX, rackEndPanel, rackBack2, floorTile2, grilleTile, diffuser, aislePlate, exitSign, rackTopLabel, codePortrait, nocDisplay } from "./d2eq_tex";

export const N_RACK = 60, RW = 0.6, RD = 1.2, RH = 2.2, AISLE_PITCH = 6.6, Z_END = -N_RACK * RW, CEIL = 4.6;
const FW = RW - 0.03, FH = RH - 0.12, FY = RH / 2 - 0.03;   // the printed rack face: its size and centre height
const AISLES = [-1, 0, 1];
// THE NOC DISPLAY (72"), its panel centre and size; THE CRASH CART and its portrait monitor (27" pivoted: 0.336 × 0.597)
export const DISP = { x: 0, y: 3.0, z: -4.3, w: 1.6, h: 0.9 };
export const CART = { p: [-0.42, 0, -3.6], ry: 0.14 };
export const CMON = { w: 0.336, h: 0.597, lift: 0.1, p: [0.0, 0.932, -0.1] };
// the hall-local centre/normal of the cart monitor's panel (for the opening camera)
export const cartPanel = () => {
  const c = Math.cos(CART.ry), s = Math.sin(CART.ry);
  const loc = monitorPanel(CMON.p, 0, CMON.w, CMON.h, CMON.lift).c;
  return { c: [CART.p[0] + loc[0] * c + loc[2] * s, loc[1], CART.p[2] - loc[0] * s + loc[2] * c], n: [s, 0, c] };
};
const once = {};
const T = (key, fn) => once[key] ?? (once[key] = fn());
const repTex = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.needsUpdate = true; return t; };
const mats = () => T("m", () => ({
  perf: (() => { const m = grain("Metal009", [3, 87], "#FFFFFF", { rough: 0.5, metal: 0.55, env: 0.45, ns: 0.4 }).clone(); m.map = repTex(floorTile2(true), 3, 87); return m; })(),
  solid: (() => { const m = grain("Metal009", [27, 87], "#FFFFFF", { rough: 0.45, metal: 0.05, env: 0.35, ns: 0.3 }).clone(); m.map = repTex(floorTile2(false), 27, 87); return m; })(),
  ceil: pbr("OfficeCeiling001", [16, 26], { color: "#AEB6C2", rough: 1, env: 0.2 }),
  grille: new THREE.MeshStandardMaterial({ map: grilleTile(), roughness: 0.7, color: "#B8C0CB" }),
  wall: pbr("concrete_block_wall", [10, 2.4], { color: "#8E99A8", rough: 1, env: 0.2 }),
  rack: grain("Metal009", [1, 3], "#15181C", { rough: 0.5, metal: 0.55, env: 0.4 }),
  post: grain("Metal009", [1, 4], "#22262C", { rough: 0.45, metal: 0.7, env: 0.5 }),
  rackTop: grain("Metal009", [2, 2], "#1B1E23", { rough: 0.55, metal: 0.5 }),
  ladder: grain("Metal009", [4, 1], "#8D949D", { rough: 0.4, metal: 0.85, env: 0.6 }),
  unistrut: grain("Metal009", [6, 1], "#9AA1A9", { rough: 0.4, metal: 0.8, env: 0.55 }),
  rod: std("#9AA0A8", 0.35, 0.9, { envMapIntensity: 0.6 }),
  fibre: std("#E8B923", 0.45, 0.05), fibreCap: std("#C79A12", 0.5, 0.05),
  cblBlue: std("#2C66C8", 0.55, 0), cblGrey: std("#8A929C", 0.6, 0), cblBlack: std("#15171A", 0.6, 0), cblGreen: std("#3C8A4E", 0.6, 0),
  house: grain("Metal009", [1, 6], "#C9CED5", { rough: 0.38, metal: 0.8, env: 0.7 }),
  diff: new THREE.MeshBasicMaterial({ map: diffuser(), toneMapped: false, color: "#E9F1FF" }),
  red: std("#B3202C", 0.4, 0.1, { envMapIntensity: 0.4 }), brass: std("#B88A3E", 0.3, 0.9), bulb: std("#E03040", 0.15, 0, { transparent: true, opacity: 0.85 }),
  dispShell: grain("Metal009", [2, 2], "#111316", { rough: 0.5, metal: 0.3 }),
  door: grain("Metal009", [1, 2], "#5E6875", { rough: 0.5, metal: 0.6 }),
}));
// every rack: (aisle c, side s, index i) → centre, its face variant
const RACKS = (() => {
  const out = [];
  for (const c of AISLES) for (const s of [-1, 1]) for (let i = 0; i < N_RACK; i++) out.push({ c, s, i, x: c * AISLE_PITCH + s * (0.9 + RD / 2), z: -RW / 2 - i * RW, v: (i * 7 + (s > 0 ? 3 : 0) + c * 5 + 20) % 4 });
  return out;
})();
const OURS = RACKS.filter((r) => r.c === 0);
const faceMatrix = (r, off) => {
  const Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r.s > 0 ? -Math.PI / 2 : Math.PI / 2);
  return new THREE.Matrix4().compose(new THREE.Vector3(r.c * AISLE_PITCH + r.s * (0.9 - off), FY, r.z), Q, new THREE.Vector3(1, 1, 1));
};
const Racks = () => {
  const m = mats();
  const parts = useMemo(() => {
    const out = [];
    const bodies = new THREE.InstancedMesh(bevelBox(RD, RH, RW - 0.008, 0.006, 2), m.rack, RACKS.length);
    RACKS.forEach((r, k) => bodies.setMatrixAt(k, new THREE.Matrix4().makeTranslation(r.x, RH / 2, r.z)));
    out.push(bodies);
    // the printed faces (our aisle only; the other aisles' fronts face away from every camera)
    [0, 1, 2, 3].forEach((v) => {
      const list = OURS.filter((r) => r.v === v), tex = rackFront2(v);
      const mt = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.35, emissive: "#FFFFFF", emissiveMap: tex, emissiveIntensity: 0.06, envMapIntensity: 0.5 });
      const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(FW, FH), mt, list.length);
      list.forEach((r, k) => im.setMatrixAt(k, faceMatrix(r, 0.006))); out.push(im);
    });
    // the front posts (3-D, both edges of every rack of our aisle) and the top header band
    const posts = new THREE.InstancedMesh(bevelBox(0.028, RH - 0.02, 0.022, 0.004, 1), m.post, OURS.length * 2);
    OURS.forEach((r, k) => [-1, 1].forEach((e, j) => posts.setMatrixAt(k * 2 + j, new THREE.Matrix4().makeTranslation(r.s * (0.9 - 0.011), RH / 2, r.z + e * (RW / 2 - 0.013)))));
    out.push(posts);
    const tops = new THREE.InstancedMesh(bevelBox(0.02, 0.1, RW - 0.03, 0.003, 1), m.rackTop, OURS.length);
    OURS.forEach((r, k) => tops.setMatrixAt(k, new THREE.Matrix4().makeTranslation(r.s * (0.9 - 0.008), RH - 0.05, r.z)));
    out.push(tops);
    // the rack rears seen across the hot aisles (over the tops) — perforated doors
    const backs = new THREE.InstancedMesh(new THREE.PlaneGeometry(RW - 0.03, RH - 0.06), new THREE.MeshStandardMaterial({ map: rackBack2(), roughness: 0.6 }), RACKS.length);
    RACKS.forEach((r, k) => { const Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r.s > 0 ? Math.PI / 2 : -Math.PI / 2); backs.setMatrixAt(k, new THREE.Matrix4().compose(new THREE.Vector3(r.c * AISLE_PITCH + r.s * (0.9 + RD + 0.006), RH / 2, r.z), Q, new THREE.Vector3(1, 1, 1))); });
    out.push(backs);
    out.forEach((o) => { o.instanceMatrix.needsUpdate = true; o.frustumCulled = false; });
    return out;
  }, []);
  // rack-top labels on the first 12 racks of each side of our aisle, the row-end panels at the aisle mouth
  const labels = useMemo(() => OURS.filter((r) => r.i < 12).map((r) => ({ r, m: new THREE.MeshStandardMaterial({ map: rackTopLabel(`C3-${String(r.s < 0 ? r.i + 1 : r.i + 31).padStart(2, "0")}`), roughness: 0.6 }) })), []);
  const ends = useMemo(() => [-1, 1].map((s) => new THREE.MeshStandardMaterial({ map: rackEndPanel(s < 0 ? "C3 L" : "C3 R"), roughness: 0.55, metalness: 0.3 })), []);
  return (
    <group>
      {parts.map((o, i) => <primitive key={i} object={o} />)}
      {labels.map(({ r, m: mt }, i) => <mesh key={i} position={[r.s * (0.9 - 0.022), RH - 0.05, r.z]} rotation={[0, r.s > 0 ? -Math.PI / 2 : Math.PI / 2, 0]} material={mt}><planeGeometry args={[0.15, 0.056]} /></mesh>)}
      {[-1, 1].map((s, i) => <mesh key={s} position={[s * (0.9 + RD / 2), RH / 2, 0.007]} material={ends[i]}><planeGeometry args={[RD - 0.04, RH - 0.04]} /></mesh>)}
    </group>
  );
};
// THE STATUS LEDs of our aisle — instanced ON the bays/ports of the printed faces
const LEDS = (() => {
  const out = [], v3 = new THREE.Vector3();
  OURS.forEach((r) => {
    const M = faceMatrix(r, 0.009);
    rackLeds(r.v).forEach(([px, py, cls], k) => {
      v3.set((px / RACK_PX.w - 0.5) * FW, (0.5 - py / RACK_PX.h) * FH, 0).applyMatrix4(M);
      out.push({ s: r.s, i: r.i, x: v3.x, y: v3.y, z: v3.z, cls, seed: rnd(r.s * 991 + r.i * 37.1 + k * 5.3) });
    });
  });
  return out;
})();
const ledColor = (L, f, T, c) => {
  const per = 5 + Math.floor(L.seed * 26), on = L.cls === 1 ? rnd(L.seed * 1000 + Math.floor((f + L.seed * 50) / per)) > 0.35 : rnd(L.seed * 700 + Math.floor((f + L.seed * 90) / (per * 3))) > 0.12;
  let r, g, b;
  if (L.cls === 2) { r = 1.0; g = 0.62; b = 0.18; } else if (L.cls === 1) { r = 0.35; g = 1.0; b = 0.5; } else { r = 0.45; g = 0.75; b = 1.0; }
  let k = on ? 1.0 : 0.12;
  const wz = -ease(f, T.waveA, T.waveB) * (-Z_END + 6) + 2;
  if (f >= T.waveA && f <= T.waveB + 6) { const d = (L.z - wz) / 2.2; k += 2.6 * Math.exp(-d * d); }
  if (f >= T.reqA) { const rz = Z_END - 2 + ease(f, T.reqA, T.reqB) * (-Z_END + 0.5); const d = (L.z - rz) / 0.8; const q = Math.exp(-d * d); k += 5.0 * q; r += 0.5 * q; g += 0.4 * q; }
  c.setRGB(r * k, g * k, b * k);
};
const Leds = ({ f, T }) => {
  const im = useMemo(() => {
    const o = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.0075, 0.0055), new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false }), LEDS.length);
    LEDS.forEach((L, k) => { const Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), L.s > 0 ? -Math.PI / 2 : Math.PI / 2); o.setMatrixAt(k, new THREE.Matrix4().compose(new THREE.Vector3(L.x, L.y, L.z), Q, new THREE.Vector3(1, 1, 1))); o.setColorAt(k, new THREE.Color(1, 1, 1)); });
    o.instanceMatrix.needsUpdate = true; o.frustumCulled = false; o.userData.noShadow = true; return o;
  }, []);
  const c = useMemo(() => new THREE.Color(), []);
  LEDS.forEach((L, k) => { ledColor(L, f, T, c); im.setColorAt(k, c); });
  im.instanceColor.needsUpdate = true;
  return <primitive object={im} />;
};
const Request = ({ f, T }) => {
  if (f < T.reqA) return null;
  const rz = Z_END - 2 + ease(f, T.reqA, T.reqB) * (-Z_END + 0.5);
  const o = clamp01((f - T.reqA) / 6) * (1 - clamp01((rz + 2.2) / 1.2));
  return (
    <group>
      {[-1, 1].map((s) => <Glow key={s} position={[s * 0.86, 1.15, rz]} size={1.3} color="#BFE0FF" opacity={0.6 * o} />)}
      <pointLight position={[0, 1.2, rz]} color="#BFE0FF" intensity={2.0 * o} distance={3.5} decay={2} />
    </group>
  );
};
// an instanced set from a list of [x,y,z,sx,sy,sz,(rx,ry,rz)] (each its own NEW Matrix4)
const Inst = ({ list, geo, m, shadow = false }) => {
  const im = useMemo(() => {
    const o = new THREE.InstancedMesh(geo, m, list.length);
    list.forEach((q, i) => o.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(q[0], q[1], q[2]), new THREE.Quaternion().setFromEuler(new THREE.Euler(q[6] || 0, q[7] || 0, q[8] || 0)), new THREE.Vector3(q[3], q[4], q[5]))));
    o.instanceMatrix.needsUpdate = true; o.frustumCulled = false; if (!shadow) o.userData.noShadow = true; return o;
  }, []);
  return <primitive object={im} />;
};
const BOX = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 20), CYLZ = (() => { const g = new THREE.CylinderGeometry(0.5, 0.5, 1, 24); g.rotateX(Math.PI / 2); return g; })();
// the overhead of ONE row (centre x = rx): fibre raceway + spill-outs, cable ladder + bundles, trapezes + drop rods
const RowOverhead = ({ rx, dir }) => {
  const m = mats();
  const L = -Z_END + 1.2, zc = Z_END / 2 - 0.3;
  const yLad = 2.78, yFib = 2.46, xF = rx - dir * 0.45;   // the fibre raceway runs over the rack fronts (aisle side)
  const data = useMemo(() => {
    const rungs = [], rods = [], traps = [], spills = [];
    for (let z = 0.2; z > Z_END - 0.4; z -= 0.3) rungs.push([rx, yLad - 0.02, z, 0.42, 0.02, 0.02]);
    for (let z = -0.6; z > Z_END; z -= 1.8) {
      [rx - 0.26, rx + 0.26].forEach((x) => rods.push([x, (yLad - 0.05 + CEIL) / 2, z, 0.012, CEIL - yLad + 0.05, 0.012]));
      traps.push([rx, yLad - 0.065, z, 0.62, 0.042, 0.042]);
      rods.push([xF, (yFib + 0.06 + CEIL) / 2, z - 0.9, 0.012, CEIL - yFib - 0.06, 0.012]);
      traps.push([xF, yFib - 0.07, z - 0.9, 0.26, 0.035, 0.035]);
    }
    for (let i = 1; i < N_RACK; i += 3) spills.push(-RW / 2 - i * RW);
    return { rungs, rods, traps, spills };
  }, []);
  const bundles = [[-0.12, 0.03, 0.05, "cblBlue"], [-0.03, 0.032, 0.055, "cblGrey"], [0.07, 0.028, 0.05, "cblBlue"], [0.15, 0.024, 0.04, "cblBlack"], [0.01, 0.075, 0.04, "cblGreen"], [-0.08, 0.07, 0.035, "cblGrey"]];
  return (
    <group>
      {[-1, 1].map((s) => <B key={s} s={[0.03, 0.08, L]} p={[rx + s * 0.22, yLad, zc]} m={m.ladder} bev={0.004} />)}
      <Inst list={data.rungs} geo={BOX} m={m.ladder} />
      {bundles.map(([dx, dy, r, k], i) => <mesh key={i} position={[rx + dx, yLad - 0.01 + dy, zc]} scale={[r * 2, r * 2, L]} geometry={CYLZ} material={m[k]} userData={{ noShadow: true }} />)}
      <Inst list={Array.from({ length: Math.floor(L / 0.9) }, (_, i) => [rx, yLad + 0.045, 0.2 - i * 0.9, 0.38, 0.12, 0.018])} geo={BOX} m={m.cblBlack} />
      <B s={[0.2, 0.1, L]} p={[xF, yFib, zc]} m={m.fibre} bev={0.012} />
      <B s={[0.21, 0.014, L]} p={[xF, yFib + 0.057, zc]} m={m.fibreCap} bev={0.004} />
      <Inst list={data.spills.map((z) => [xF, (yFib + RH) / 2 - 0.02, z, 0.06, yFib - RH - 0.02, 0.06])} geo={CYL} m={m.fibre} />
      <Inst list={data.rods} geo={CYL} m={m.rod} />
      <Inst list={data.traps} geo={BOX} m={m.unistrut} />
    </group>
  );
};
// pendant linear LED fixtures over an aisle (two lines), with housings, diffusers, end caps, suspension wires and ceiling canopies
const Fixtures = ({ ax }) => {
  const m = mats();
  const data = useMemo(() => {
    const house = [], diffs = [], caps = [], wires = [], cans = [];
    for (const lx of [-0.5, 0.5]) for (let z = -0.3; z > Z_END + 1; z -= 3.0) {
      const zc = z - 1.2, x = ax + lx, y = 3.62;
      house.push([x, y, zc, 0.1, 0.065, 2.4]);
      diffs.push([x, y - 0.034, zc, 0.084, 2.36, 1, Math.PI / 2]);
      caps.push([x, y, zc + 1.205, 0.104, 0.069, 0.012], [x, y, zc - 1.205, 0.104, 0.069, 0.012]);
      [zc + 0.9, zc - 0.9].forEach((wz) => { wires.push([x, (y + CEIL) / 2, wz, 0.003, CEIL - y, 0.003]); cans.push([x, CEIL - 0.012, wz, 0.07, 0.022, 0.07]); });
    }
    return { house, diffs, caps, wires, cans };
  }, []);
  const PL = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  return (
    <group>
      <Inst list={data.house} geo={BOX} m={m.house} />
      <Inst list={data.diffs} geo={PL} m={m.diff} />
      <Inst list={data.caps} geo={BOX} m={m.house} />
      <Inst list={data.wires} geo={CYL} m={m.rod} />
      <Inst list={data.cans} geo={CYL} m={m.house} />
    </group>
  );
};
// the red sprinkler main with pendant heads, and the VESDA sampling pipe, over an aisle
const Sprinklers = ({ ax }) => {
  const m = mats();
  const L = -Z_END + 1.2, zc = Z_END / 2 - 0.3;
  const heads = useMemo(() => { const h = []; for (let z = -1.5; z > Z_END; z -= 3) h.push(z); return h; }, []);
  return (
    <group>
      <mesh position={[ax - 0.2, 4.36, zc]} scale={[0.09, 0.09, L]} geometry={CYLZ} material={m.red} />
      <mesh position={[ax + 0.28, 4.42, zc]} scale={[0.028, 0.028, L]} geometry={CYLZ} material={m.red} />
      <Inst list={heads.map((z) => [ax - 0.2, (4.41 + CEIL) / 2, z + 0.6, 0.01, CEIL - 4.41, 0.01])} geo={CYL} m={m.rod} />
      <Inst list={heads.map((z) => [ax - 0.2, 4.27, z, 0.026, 0.09, 0.026])} geo={CYL} m={m.red} />
      <Inst list={heads.map((z) => [ax - 0.2, 4.205, z, 0.02, 0.04, 0.02])} geo={CYL} m={m.brass} />
      <Inst list={heads.map((z) => [ax - 0.2, 4.19, z, 0.007, 0.022, 0.007])} geo={CYL} m={m.bulb} />
      <Inst list={heads.map((z) => [ax - 0.2, 4.172, z, 0.046, 0.003, 0.046])} geo={CYL} m={m.brass} />
      <Inst list={heads.map((z) => [ax + 0.28, 4.39, z - 0.6, 0.016, 0.03, 0.016])} geo={CYL} m={m.red} />
    </group>
  );
};
// the NOC display and its ceiling mount
const NocDisplay = ({ q, req }) => {
  const m = mats();
  const scr = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false, color: "#E6EEFA" }), []);
  scr.map = nocDisplay(q, req); scr.needsUpdate = true;
  const { x, y, z, w, h } = DISP;
  const top = y + h / 2 + 0.03, uni = CEIL - 0.42;
  return (
    <group position={[x, 0, z]}>
      <B s={[1.2, 0.042, 0.042]} p={[0, uni, -0.06]} m={m.unistrut} bev={0.004} />
      {[-0.5, 0.5].map((dx) => <mesh key={dx} position={[dx, (uni + CEIL) / 2, -0.06]} scale={[0.014, CEIL - uni, 0.014]} geometry={CYL} material={m.rod} />)}
      {[-0.5, 0.5].map((dx) => <mesh key={"r" + dx} position={[dx, CEIL - 0.008, -0.06]} scale={[0.06, 0.012, 0.06]} geometry={CYL} material={m.house} />)}
      {[-0.5, 0.5].map((dx) => [-1, 1].map((s) => <mesh key={dx + "n" + s} position={[dx, uni + s * 0.03, -0.06]} scale={[0.03, 0.018, 0.03]} geometry={CYL} material={m.house} />))}
      <mesh position={[0, (uni + top + 0.1) / 2, -0.06]} scale={[0.05, uni - top - 0.1, 0.05]} geometry={CYL} material={m.unistrut} />
      <B s={[0.1, 0.08, 0.08]} p={[0, uni - 0.04, -0.06]} m={m.unistrut} bev={0.006} />
      <B s={[0.16, 0.12, 0.06]} p={[0, top + 0.06, -0.08]} m={m.dispShell} bev={0.008} />
      <B s={[0.5, 0.36, 0.012]} p={[0, y + 0.1, -0.075]} m={m.unistrut} bev={0.003} />
      {[-0.18, 0.18].map((dx) => <B key={dx} s={[0.04, 0.5, 0.02]} p={[dx, y + 0.12, -0.087]} m={m.unistrut} bev={0.004} />)}
      <Tube pts={[[0.03, uni, -0.03], [0.034, (uni + top) / 2, -0.028], [0.035, top + 0.1, -0.03], [0.06, y + 0.25, -0.07]]} r={0.005} m={m.cblBlack} />
      <Tube pts={[[-0.03, uni, -0.03], [-0.034, (uni + top) / 2, -0.03], [-0.04, top + 0.1, -0.035], [-0.07, y + 0.22, -0.07]]} r={0.004} m={m.cblBlue} />
      <B s={[w + 0.03, h + 0.03, 0.05]} p={[0, y, -0.03]} m={m.dispShell} bev={0.006} />
      <mesh position={[0, y, 0.0]} material={scr}><planeGeometry args={[w, h]} /></mesh>
      {[[h / 2 + 0.008], [-h / 2 - 0.008]].map(([dy], i) => <B key={i} s={[w + 0.03, 0.016, 0.012]} p={[0, y + dy, 0.002]} m={m.dispShell} bev={0.002} />)}
      {[-1, 1].map((s) => <B key={"s" + s} s={[0.016, h, 0.012]} p={[s * (w / 2 + 0.008), y, 0.002]} m={m.dispShell} bev={0.002} />)}
    </group>
  );
};
// the crash cart in the aisle with its portrait monitor (the shared code), keyboard, mouse, the KVM cables to the left row
const Cart = () => {
  const m = mats();
  const code = useMemo(() => new THREE.MeshBasicMaterial({ map: codePortrait(), toneMapped: false }), []);
  return (
    <group>
      <CrashCart p={CART.p} ry={CART.ry}>
        <Monitor2 p={CMON.p} w={CMON.w} h={CMON.h} lift={CMON.lift} screen={code} />
        <Keyboard2 p={[-0.02, 0.932, 0.13]} />
        <Mouse2 p={[0.235, 0.932, 0.14]} ry={0.1} />
      </CrashCart>
      <Tube pts={[[CART.p[0] - 0.2, 0.95, CART.p[2] - 0.2], [-0.72, 0.7, CART.p[2] - 0.45], [-0.86, 0.9, CART.p[2] - 0.75], [-0.893, 1.16, -4.25]]} r={0.0045} m={m.cblBlack} />
      <Tube pts={[[CART.p[0] - 0.18, 0.95, CART.p[2] - 0.22], [-0.74, 0.66, CART.p[2] - 0.5], [-0.87, 0.95, CART.p[2] - 0.8], [-0.893, 1.2, -4.28]]} r={0.0035} m={m.cblBlue} />
    </group>
  );
};
const Shell = () => {
  const m = mats();
  const zMin = Z_END - 1.8, zMax = 6.6, Lz = zMax - zMin, zc = (zMax + zMin) / 2;
  const grilles = useMemo(() => { const g = []; for (const c of AISLES) for (let z = -2.1; z > Z_END; z -= 4.8) g.push([c * AISLE_PITCH + 0.9, CEIL - 0.005, z, 0.6, 0.6, 1, Math.PI / 2]); return g; }, []);
  const PL = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  const plate = useMemo(() => new THREE.MeshStandardMaterial({ map: aislePlate(), roughness: 0.5 }), []);
  const exit = useMemo(() => new THREE.MeshBasicMaterial({ map: exitSign(), toneMapped: false, color: "#D8F0DC" }), []);
  return (
    <group>
      <P w={1.8} h={Lz} p={[0, 0, zc]} r={[-Math.PI / 2, 0, 0]} m={m.perf} />
      <P w={16.2} h={Lz} p={[-0.9 - 8.1, 0, zc]} r={[-Math.PI / 2, 0, 0]} m={m.solid} />
      <P w={16.2} h={Lz} p={[0.9 + 8.1, 0, zc]} r={[-Math.PI / 2, 0, 0]} m={m.solid} />
      <P w={34} h={Lz} p={[0, CEIL, zc]} r={[Math.PI / 2, 0, 0]} m={m.ceil} ns />
      <Inst list={grilles} geo={PL} m={m.grille} />
      <P w={34} h={CEIL} p={[0, CEIL / 2, zMin]} m={m.wall} ns />
      <P w={34} h={CEIL} p={[0, CEIL / 2, zMax]} r={[0, Math.PI, 0]} m={m.wall} ns />
      <B s={[1.0, 2.15, 0.06]} p={[0, 1.075, zMin + 0.03]} m={m.door} bev={0.01} />
      <mesh position={[0, 2.55, zMin + 0.02]} material={exit}><planeGeometry args={[0.36, 0.14]} /></mesh>
      <mesh position={[0, 2.95, 0.4]} rotation={[0, Math.PI, 0]} material={plate}><planeGeometry args={[1.0, 0.25]} /></mesh>
      {AISLES.map((c) => <Fixtures key={c} ax={c * AISLE_PITCH} />)}
      {AISLES.map((c) => <Sprinklers key={c} ax={c * AISLE_PITCH} />)}
      {AISLES.map((c) => [-1, 1].map((s) => <RowOverhead key={c + "_" + s} rx={c * AISLE_PITCH + s * 1.5} dir={s} />))}
    </group>
  );
};
export const HallSet = ({ f, T }) => {
  const q = Math.round(ease(f, T.every, T.every + 6) * 6) / 6;
  return (
    <group>
      <Shell />
      <Racks />
      <Leds f={f} T={T} />
      <Request f={f} T={T} />
      <NocDisplay q={q} req={f >= T.lender + 2 ? 1 : 0} />
      <Cart />
    </group>
  );
};
export const HallLights = () => (
  <group>
    {[-1.5, -7, -13, -20, -28].map((z) => <pointLight key={z} position={[0, 3.4, z]} color="#E2ECFF" intensity={6} distance={9} decay={2} />)}
    <pointLight position={[0.5, 2.6, -1.6]} color="#DCE8FF" intensity={2.2} distance={5} decay={2} />
    <pointLight position={[0, 3.3, -3.2]} color="#D6E4FF" intensity={1.6} distance={3} decay={2} />
    <pointLight position={[0.1, 1.9, -2.6]} color="#EAF0FF" intensity={1.4} distance={2.4} decay={2} />
    {[-6.6, 6.6].map((x) => <pointLight key={x} position={[x, 3.9, -10]} color="#E2ECFF" intensity={6} distance={14} decay={2} />)}
  </group>
);
