// @ts-nocheck
// ★ V49 station "rooftop" (builder D) — "$258 million to market it,"  2.2 s
//   A city roof at sunrise: tar and gravel, brick parapet with a stone coping, a wooden water tank, air handlers, vents, skylight, a skyline in
//   pink haze. On steel legs stands a giant billboard; two riggers in hard hats and harness haul the roll of canvas down its face:
//   AVENGERS: DOOMSDAY, then $258M / FORBES EST. rolls into view on "$258 million". The camera comes up over the parapet (the stage's rise goes
//   on); at the end a loose pale cover sheet falls across the lens.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { Air, envRoom, mats, built, bx, rbox, bar, tube, inst, halos, Lm, T, TN, D48Redraw, txt, FIG, canvasTex, rnd, lerp, clamp01, sm, poseAt, camMatrix, usePeople, person, Mesher } from "./d49_kit";
import { City } from "./d49_city";

const O = [3000, 0, 400], W0 = WIN().rooftop, S0 = W0.start, E0 = W0.end, L = E0 - S0;
const HIT = wAt("$258 million", S0);
const at = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const KEYS = [
  { pos: at([-1.35, 0.62, 20.7]), target: at([0.35, 4.75, 0]), fov: 50 },
  { pos: at([-0.95, 2.45, 20.3]), target: at([0.45, 5.25, 0]), fov: 50 },
  { pos: at([-0.35, 4.55, 20.4]), target: at([0.52, 5.75, 0]), fov: 50 },
  { pos: at([-0.05, 5.15, 20.7]), target: at([0.55, 5.90, 0]), fov: 50 },
];
let _sh = null; const SHOTS = () => (_sh ??= glide(KEYS, { a: S0, e: E0 + 8, settle: { k: 2, f: S0 + Math.round(L * 0.62) }, v0: 9, ramp: [0.3, 0.6] }));

// ── sky ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
let _sky = null; const skyTex = () => { if (_sky) return _sky; const h = delayRender("d49 sky", { timeoutInMilliseconds: 230000 }); const t = new THREE.TextureLoader().load(staticFile("tex/d49_sky/d49_sky.jpg"), () => { t.needsUpdate = true; setTimeout(() => continueRender(h), 60); }, undefined, () => { console.error("d49 sky"); continueRender(h); }); t.colorSpace = THREE.SRGBColorSpace; return (_sky = t); };
const HAZE = "#F2B596";
const SkyDrop = () => { const o = useMemo(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(366, 384), new THREE.MeshBasicMaterial({ map: skyTex(), fog: false, toneMapped: false, depthWrite: false })); m.position.set(18, 160, -392); m.renderOrder = -5; m.userData.noShadow = true; return m; }, []); return <primitive object={o} />; };

// ── the skyline ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const facTex = (k) => canvasTex("d49_fac" + k, 1024, 2048, (c, w, h) => {   // 16 bays × 32 floors: piers, spandrels, sashes, blinds, some rooms lit
  const [wall, dark, trim] = [["#8F6B5C", "#6E5147", "#A88A78"], ["#76808F", "#5C6675", "#939DAB"], ["#A08E7E", "#7F7064", "#B9A896"]][k]; c.fillStyle = wall; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { c.fillStyle = i % 2 ? "rgba(255,240,225,0.06)" : "rgba(30,20,20,0.06)"; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 14, 5); }
  const bw = w / 16, fh = h / 32; for (let i = 0; i < 16; i++) { c.fillStyle = dark; c.fillRect(i * bw, 0, 9, h); c.fillStyle = trim; c.fillRect(i * bw + 9, 0, 3, h); } for (let j = 0; j < 32; j++) { c.fillStyle = trim; c.fillRect(0, j * fh, w, 5); c.fillStyle = dark; c.fillRect(0, j * fh + 5, w, 4);
    for (let i = 0; i < 16; i++) { const r = rnd(i * 7.3 + j * 13.1 + k * 91), x = i * bw + 17, y = j * fh + 17, a = bw - 26, b = fh - 27; c.fillStyle = trim; c.fillRect(x - 4, y - 4, a + 8, b + 10); if (r < 0.16) { const g = c.createLinearGradient(0, y, 0, y + b); g.addColorStop(0, "#FFE0A6"); g.addColorStop(1, "#E9A758"); c.fillStyle = g; } else { const g = c.createLinearGradient(x, y, x + a, y + b); g.addColorStop(0, r > 0.8 ? "#F4B9A2" : "#4A5C78"); g.addColorStop(1, r > 0.8 ? "#A7707C" : "#27344A"); c.fillStyle = g; } c.fillRect(x, y, a, b); if (r > 0.45 && r < 0.75) { c.fillStyle = "rgba(225,215,200,0.75)"; c.fillRect(x, y, a, b * (0.2 + 0.6 * rnd(r * 99))); } c.fillStyle = trim; c.fillRect(x + a / 2 - 2, y, 4, b); c.fillRect(x, y + b / 2 - 2, a, 4); } }
});
const Skyline = () => {
  const o = useMemo(() => {
    const g = new THREE.Group(), c = new City();
    // the near blocks (real windows, roofs with their tanks and machines): [x, z, w, d, height above our roof, kind]
    const near = built((m) => { const G = -44; [[-19.5, -34, 15, 16, 9.5, "brick"], [-17, -58, 16, 18, 27, "deco"], [-31, -52, 14, 16, 34, "glass"], [17.8, -36, 15, 16, 14, "brick"], [23, -62, 17, 18, 31, "brick"], [-3, -30, 16, 14, -5, "brick"], [13.6, -24, 10, 9, -7, "brick"], [-14, -22, 11, 9, -9, "brick"], [5, -52, 17, 16, 1.5, "brick"], [-9, -78, 16, 16, 22, "conc"], [9, -84, 17, 17, 27, "deco"], [37, -88, 18, 18, 25, "brick"], [-27, -92, 18, 18, 41, "deco"], [25, -112, 18, 18, 36, "deco"]].forEach(([x, z, w, d, h, k], i) => c.add(m, { x, z, y0: G, w, d, h: h - G, kind: k, seed: i * 7 + 3, faces: x < -8 ? "zX" : x > 8 ? "zx" : "zxX", lit: 0.13, ry: 0 })); });
    g.add(near, c.windows(1.0));
    // farther out: three printed fronts on some ninety towers, sinking into the haze
    const M = [0, 1, 2].map((k) => { const t = facTex(k); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 36, 1 / 92); return new THREE.MeshStandardMaterial({ map: t, vertexColors: true, roughness: 0.8 }); });
    const ex = { f0: M[0], f1: M[1], f2: M[2] };
    g.add(built((m) => { for (let i = 0; i < 96; i++) { const z = -118 - 250 * Math.pow(i / 96, 0.9), hw = 0.30 * (22 - z), x = (((i * 0.61803) % 1) * 2 - 1) * hw, w = 15 + 13 * rnd(i * 3), d = 16 + 10 * rnd(i * 5), y0 = -60, el = 9 + 8 * rnd(i * 7) + 8.5 * Math.pow(rnd(i * 11), 4) + (Math.abs(x) > 0.2 * (22 - z) ? 4 : 0), h = 5 + (22 - z) * Math.tan((el * Math.PI) / 180) + 20, k = "f" + (i % 3), uo = [rnd(i) * 40, rnd(i * 2) * 60], tint = ["#FFFFFF", "#E9E2E0", "#F6E4D6"][i % 3];
      bx(m, k, [x, y0 + (h + 40) / 2, z], [w, h + 40, d], tint, { uo }); const st = rnd(i * 13); if (st > 0.45) { bx(m, k, [x, y0 + h + 40 + 5, z], [w * 0.7, 10, d * 0.7], tint, { uo }); if (st > 0.72) bx(m, k, [x, y0 + h + 40 + 14, z], [w * 0.42, 9, d * 0.42], tint, { uo }); if (st > 0.93) bar(m, "rubber", [x, y0 + h + 58, z], [x, y0 + h + 71, z], 0.16, "#6E6472", 6); } bx(m, "rubber", [x, y0 + h + 40.3, z], [w + 0.8, 0.8, d + 0.8], "#8D7A78"); if (st < 0.4) { bx(m, "rubber", [x + w * 0.2, y0 + h + 42, z], [w * 0.3, 3.4, d * 0.4], "#7C6E72"); m.cyl("rubber", [x - w * 0.22, y0 + h + 43.4, z], 1.7, 4.2, "#6B5550", { seg: 10 }); m.cyl("rubber", [x - w * 0.22, y0 + h + 46.2, z], 1.9, 1.6, "#5A4A48", { seg: 10, rt: 0.05 }); } } }, ex));
    // the street floor far below, only seen as haze between the blocks
    const s = new THREE.Mesh(new THREE.PlaneGeometry(420, 460), T("asphalt_02", 1, { _: "street", color: "#8C7F80" }).clone()); s.rotation.x = -Math.PI / 2; s.position.set(0, -44, -210); g.add(s);
    g.traverse((q) => (q.userData.noShadow = true)); g.traverse((q) => { if (q.isMesh) q.castShadow = q.receiveShadow = false; });
    return g;
  }, []);
  return <primitive object={o} />;
};
// a flock crossing behind the board
const Birds = ({ f }) => {
  const N = 17, o = useMemo(() => Array.from({ length: N }, () => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(14 * 3), 3)); g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 0, 5, 1, 5, 6, 1, 5, 7, 6, 8, 9, 10, 8, 10, 11, 10, 9, 12, 10, 12, 13]); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: "#3A3440", side: THREE.DoubleSide, fog: false })); m.frustumCulled = false; m.userData.noShadow = true; return m; }), []);
  const s = (f - S0) / 30;
  return <>{o.map((m, i) => { const r = (k) => rnd(i * 5.1 + k * 7.7), a = 0.75 * Math.sin(s * (15 + 4 * r(1)) + r(2) * 6.28), w = 0.62, y1 = Math.sin(a) * w * 0.5, y2 = y1 + Math.sin(a * 0.5 - 0.25) * w * 0.55, P = m.geometry.attributes.position.array;
    P.set([0, 0, -0.10, 0, 0, 0.13, -w * 0.5, y1, -0.03, -w * 0.48, y1, 0.14, -w * 1.0, y2, 0.10, w * 0.5, y1, -0.03, w * 0.48, y1, 0.14, w * 1.0, y2, 0.10, -0.045, -0.02, -0.2, 0.045, -0.02, -0.2, 0.05, 0.01, 0.16, -0.05, 0.01, 0.16, 0.03, 0.0, 0.34, -0.03, 0.0, 0.34]); m.geometry.attributes.position.needsUpdate = true;
    return <primitive key={i} object={m} position={[-4.5 + 4.2 * s + (r(3) - 0.5) * 11, 22.6 + 0.9 * s + (r(4) - 0.5) * 4.6, -22 + (r(5) - 0.5) * 8]} rotation={[0.1, -1.15 + 0.3 * r(6), 0.12]} scale={0.95 + 0.3 * r(7)} />; })}</>;
};

// ── the roof ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const RX = 12, RZ0 = -10.5, RZ1 = 17.3;
const Roof = () => {
  const o = useMemo(() => {
    const g = built((m) => {
      bx(m, "gravel", [0, -0.1, (RZ0 + RZ1) / 2], [2 * RX, 0.2, RZ1 - RZ0], "#EFE4DA");
      // tar seams across the gravel, walkway pavers, patches of torn-back felt
      for (let i = 0; i < 9; i++) bx(m, "tar", [0, 0.004, RZ0 + 2 + i * 3.0], [2 * RX, 0.012, 0.42], "#8D8A8C"); for (let i = 0; i < 9; i++) bx(m, "slab", [-1.9 + 0.03 * (i % 2), 0.03, 14.6 - i * 1.25], [0.95, 0.06, 1.12], ["#CFC6BE", "#BDB5AE", "#D8CFC6"][i % 3], { uo: [i * 0.7, i * 0.4] });
      // the parapet: brick, a stone coping with joints and a drip, lead flashing inside
      const wall = (x, z, w, d) => { bx(m, "brickR", [x, -6, z], [w, 14, d], "#E9D8D0"); }; wall(0, RZ1 + 0.16, 2 * RX + 0.7, 0.36); wall(0, RZ0 - 0.16, 2 * RX + 0.7, 0.36); wall(-RX - 0.16, (RZ0 + RZ1) / 2, 0.36, RZ1 - RZ0); wall(RX + 0.16, (RZ0 + RZ1) / 2, 0.36, RZ1 - RZ0);
      for (let i = 0; i < 21; i++) { const x = -RX + 0.3 + i * 1.18; rbox(m, "cast", [x, 1.085, RZ1 + 0.16], [1.165, 0.17, 0.56], ["#D8CCBC", "#CBBFAF", "#DFD4C5"][i % 3], { rad: 0.018, uo: [i * 0.37, 0] }); rbox(m, "cast", [x, 1.085, RZ0 - 0.16], [1.165, 0.17, 0.56], "#D9D0C5", { rad: 0.018 }); } for (let i = 0; i < 24; i++) for (const s of [-1, 1]) rbox(m, "cast", [s * (RX + 0.16), 1.085, RZ0 + 0.6 + i * 1.18], [0.56, 0.17, 1.165], "#D9D0C5", { rad: 0.018 });
      bx(m, "galv", [0, 0.14, RZ1 - 0.035], [2 * RX, 0.28, 0.02], "#8E9196"); bx(m, "cast", [0, 0.52, RZ1 + 0.36], [2 * RX + 0.8, 0.16, 0.1], "#DDD2C4"); for (let i = 0; i < 60; i++) bx(m, "brickR", [-11.8 + i * 0.4, 0.33, RZ1 + 0.375], [0.2, 0.22, 0.09], "#E2CFC6");
      // air handlers on their curbs, with louvres, fan guards, ducts and conduit
      const ahu = (x, z, w, h, d, ry) => { m.push([x, 0, z], ry); bx(m, "galv", [0, 0.17, 0], [w - 0.16, 0.3, d - 0.16], "#7E858E"); rbox(m, "galv", [0, 0.32 + h / 2, 0], [w, h, d], "#D5D9DD", { rad: 0.03 }); for (let i = 0; i < 9; i++) bx(m, "galv", [-w * 0.22, 0.55 + i * (h - 0.5) / 9, d / 2 + 0.02], [w * 0.46, 0.05, 0.05], "#A9B0B8", { r: [0.6, 0, 0] }); bx(m, "iron", [-w * 0.22, 0.32 + h / 2, d / 2 + 0.004], [w * 0.48, h - 0.36, 0.012], "#2B3038"); bx(m, "galv", [w * 0.26, 0.32 + h / 2, d / 2 + 0.012], [w * 0.36, h - 0.26, 0.02], "#C6CBD1"); m.cyl("alu", [w * 0.38, 0.32 + h / 2, d / 2 + 0.04], 0.022, 0.12, "#3A4048", { seg: 10 }); for (const s of [-1, 1]) { m.cyl("iron", [s * w * 0.24, 0.34 + h, 0], d * 0.31, 0.16, "#5A626C", { seg: 28 }); for (let k = 1; k < 6; k++) m.add("alu", new THREE.TorusGeometry(d * 0.05 * k, 0.007, 5, 28), Lm([s * w * 0.24, 0.45 + h, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), "#BFC6CE", {}); for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 6; bar(m, "alu", [s * w * 0.24 + Math.cos(a) * d * 0.3, 0.45 + h, Math.sin(a) * d * 0.3], [s * w * 0.24 - Math.cos(a) * d * 0.3, 0.45 + h, -Math.sin(a) * d * 0.3], 0.007, "#BFC6CE", 5); } } m.pop(); };
      ahu(3.05, 6.6, 2.5, 1.15, 1.5, -0.1); ahu(-4.6, 3.4, 2.7, 1.25, 1.6, 0.06); ahu(6.6, -5.5, 2.6, 1.3, 1.6, 0);
      bx(m, "galv", [-4.6, 0.72, -0.4], [0.75, 0.6, 5.9], "#C3C8CE"); for (let i = 0; i < 6; i++) bx(m, "galv", [-4.6, 0.72, 2.2 - i * 1.0], [0.82, 0.67, 0.045], "#9AA1A9"); for (let i = 0; i < 3; i++) bx(m, "wood", [-4.6, 0.2, 1.6 - i * 2.0], [1.0, 0.4, 0.14], "#B99B78");
      for (const [x, z, s] of [[1.15, 10.2, 1], [-3.35, 9.4, 1.1], [4.3, 11.6, 0.9], [-0.6, 5.2, 0.9], [5.2, 1.8, 1]]) { m.cyl("galv", [x, 0.3 * s, z], 0.17 * s, 0.6 * s, "#AEB5BD", { seg: 20 }); m.cyl("galv", [x, 0.03, z], 0.3 * s, 0.05, "#7D848D", { seg: 20 }); m.cyl("galv", [x, 0.66 * s, z], 0.33 * s, 0.13 * s, "#C9CED4", { seg: 24, rt: 0.55 }); m.cyl("galv", [x, 0.57 * s, z], 0.33 * s, 0.05 * s, "#9CA3AB", { seg: 24 }); }
      for (const [x, z] of [[0.55, 12.2], [-2.9, 6.8], [2.2, 3.4], [-6.2, 9.0]]) { m.cyl("iron", [x, 0.35, z], 0.055, 0.7, "#4A4442", { seg: 14 }); m.cyl("tar", [x, 0.05, z], 0.13, 0.1, "#5B585A", { seg: 14, rt: 0.6 }); }
      for (let k = 0; k < 3; k++) m.add("alu", tube([[-3.4 + k * 0.09, 0.08, 9.6], [-2.4 + k * 0.09, 0.08, 4.2], [-2.2 + k * 0.09, 0.08, 0.6], [-2.6 + k * 0.09, 0.08, -0.4]], 0.018, 50, 7), Lm([0, 0, 0]), "#A9B0B8", {}); for (let i = 0; i < 7; i++) bx(m, "wood", [-2.55 + 0.02 * i, 0.03, 8.4 - i * 1.25], [0.5, 0.055, 0.1], "#A98B68");
      // a ridge skylight, its wired panes catching the sky
      m.push([-6.9, 0, 6.2], 0.0); bx(m, "brickR", [0, 0.2, 0], [2.0, 0.4, 3.4], "#E2CFC6"); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { const z = -1.2 + i * 0.8; bx(m, "glass", [s * 0.49, 0.72, z], [1.08, 0.02, 0.74], "#8AA0B8", { r: [0, 0, -s * 0.56] }); } for (let i = 0; i < 5; i++) bx(m, "iron", [s * 0.49, 0.735, -1.6 + i * 0.8], [1.12, 0.05, 0.05], "#4D5A52", { r: [0, 0, -s * 0.56] }); } bx(m, "iron", [0, 1.02, 0], [0.12, 0.07, 3.3], "#4D5A52"); m.pop();
      // riggers' gear: spare canvas on its tube, coils of rope, buckets, a tool chest
      m.add("fabric", new THREE.CylinderGeometry(0.17, 0.17, 3.0, 22), Lm([1.9, 0.18, 13.2], [1, 1, 1], [0, 0.35, Math.PI / 2]), "#E5DCCB", {}); m.add("iron", new THREE.CylinderGeometry(0.05, 0.05, 3.3, 14), Lm([1.9, 0.18, 13.2], [1, 1, 1], [0, 0.35, Math.PI / 2]), "#5D6570", {}); for (const u of [-0.9, 0, 0.9]) m.add("vinyl", new THREE.CylinderGeometry(0.176, 0.176, 0.05, 22), Lm([1.9 + u * 0.94, 0.18, 13.2 - u * 0.343], [1, 1, 1], [0, 0.35, Math.PI / 2]), "#C4622D", {});
      for (const [x, z] of [[0.35, 8.4], [-1.0, 11.4]]) for (let k = 0; k < 5; k++) m.add("fabric", new THREE.TorusGeometry(0.27 - 0.012 * (k % 2), 0.017, 6, 30), Lm([x, 0.025 + k * 0.03, z], [1, 1, 1], [Math.PI / 2, 0, 0]), k % 2 ? "#D9C08E" : "#CDB27E", {}); rbox(m, "iron", [-0.35, 0.21, 9.9], [0.72, 0.36, 0.36], "#B5342B", { rad: 0.02, ry: 0.3 }); rbox(m, "iron", [-0.35, 0.405, 9.9], [0.74, 0.05, 0.38], "#8E2822", { rad: 0.015, ry: 0.3 }); bar(m, "alu", [-0.5, 0.47, 9.95], [-0.2, 0.47, 9.86], 0.014, "#C8CED5"); for (const [x, z, c] of [[1.15, 8.9, "#E8E4DC"], [1.45, 9.15, "#2F6AAE"]]) { m.cyl("paint", [x, 0.17, z], 0.14, 0.32, c, { seg: 22, rb: 0.86 }); m.cyl("rubber", [x, 0.332, z], 0.128, 0.008, "#2A2622", { seg: 22 }); }
      // the water tank: staves and hoops on a braced steel stand, a cone of a roof, its riser pipe and ladder
      m.push([-6.75, 0, -4.6], 0.3); const H = 5.2, a = 1.35; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { bar(m, "rust", [i * a * 1.12, 0, j * a * 1.12], [i * a, H, j * a], 0.085, "#8E7468", 8); bx(m, "concS", [i * a * 1.12, 0.1, j * a * 1.12], [0.5, 0.2, 0.5], "#B9B2AA"); } for (const y of [0.4, 2.7]) for (const [p, q] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) { bar(m, "rust", [p[0] * a * 1.08, y, p[1] * a * 1.08], [q[0] * a * 1.05, y + 2.3, q[1] * a * 1.05], 0.03, "#8E7468", 6); bar(m, "rust", [q[0] * a * 1.08, y, q[1] * a * 1.08], [p[0] * a * 1.05, y + 2.3, p[1] * a * 1.05], 0.03, "#8E7468", 6); bar(m, "rust", [p[0] * a * 1.08, y + 2.3, p[1] * a * 1.08], [q[0] * a * 1.08, y + 2.3, q[1] * a * 1.08], 0.045, "#8E7468", 6); }
      for (let i = 0; i < 7; i++) bx(m, "wood", [-1.35 + i * 0.45, H + 0.1, 0], [0.12, 0.2, 3.3], "#7D6650"); for (let i = 0; i < 44; i++) { const t = (i / 44) * 6.2832; bx(m, "plank", [Math.cos(t) * 1.62, H + 2.05, Math.sin(t) * 1.62], [0.075, 3.7, 0.226], ["#C99F78", "#B58A66", "#D3AC86", "#A87F5E"][Math.floor(rnd(i * 3) * 4)], { ry: -t, uo: [rnd(i) * 3, rnd(i * 2)] }); } for (const y of [0.35, 0.85, 1.4, 2.05, 2.8, 3.5]) { m.add("rust", new THREE.TorusGeometry(1.675, 0.022, 6, 48), Lm([0, H + 0.2 + y, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), "#5C4A44", {}); } m.cyl("shutter", [0, H + 4.5, 0], 1.92, 1.25, "#8D8078", { seg: 28, rt: 0.03 }); m.cyl("iron", [0, H + 5.2, 0], 0.09, 0.3, "#4B4442", { seg: 10 }); m.cyl("iron", [0.3, H / 2, 0.1], 0.13, H, "#6D6058", { seg: 14 });
      for (const s of [-0.2, 0.2]) bar(m, "iron", [s, 0, 1.75], [s, H + 4.0, 1.75], 0.018, "#5D5550", 6); for (let i = 0; i < 30; i++) bar(m, "iron", [-0.2, 0.3 + i * 0.3, 1.75], [0.2, 0.3 + i * 0.3, 1.75], 0.012, "#5D5550", 5); m.pop();
      // the stair head on the right: brick, a steel door, a lamp
      m.push([6.7, 0, 1.2], -0.05); bx(m, "brickR", [0, 1.45, 0], [2.6, 2.9, 3.0], "#E9D8D0"); rbox(m, "concS", [0, 2.98, 0], [2.95, 0.18, 3.35], "#D9D0C5", { rad: 0.02 }); bx(m, "iron", [0, 1.12, 1.52], [1.12, 2.24, 0.07], "#4E5C66"); bx(m, "iron", [0, 1.1, 1.56], [0.96, 2.06, 0.05], "#6E808C"); m.cyl("alu", [0.38, 1.05, 1.62], 0.03, 0.05, "#D3D8DE", { seg: 14, r: [Math.PI / 2, 0, 0] }); m.pop();
      // an old aerial, guyed
      bar(m, "alu", [5.2, 0, -7.6], [5.2, 6.4, -7.6], 0.035, "#B7BDC5"); for (let i = 0; i < 6; i++) bar(m, "alu", [4.6 + i * 0.05, 6.2 - i * 0.28, -7.6], [5.8 - i * 0.05, 6.2 - i * 0.28, -7.6], 0.012, "#B7BDC5", 5);
    });
    return [g];
  }, []);
  return <>{o.map((q, i) => <primitive key={i} object={q} />)}</>;
};

// ── the billboard ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const BW = 8.6, BH = 8.2, BY = 3.95, BP = [0.62, 0, 0], BR = -0.13;       // the panel; its foot above the roof; where it stands, turned a little to the sun
const printTex = () => canvasTex("d49_print", 2752, 2624, (c, w, h) => {
  const M = w / BW, Y = (m) => m * M, g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0D4796"); g.addColorStop(1, "#0A3A80"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5) * h, r = 80 + 260 * rnd(i * 7), q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, i % 2 ? "rgba(4,20,56,0.10)" : "rgba(90,140,215,0.07)"); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const line = (s, topM, capM, col, track = 0) => { let px = (capM * M) / 0.7; c.font = `800 ${px}px ${FIG}`; const k = Math.min(1, (w - 2 * 0.5 * M) / (c.measureText(s).width + track * s.length)); px *= k; txt(c, s, w / 2 + (track * k) / 2, Y(topM) + (capM * M * (1 + k)) / 2, px, { w: 800, color: col, track: track * k }); };
  line("AVENGERS:", 0.52, 0.95, "#F7F4EC", 6); line("DOOMSDAY", 1.86, 0.95, "#F7F4EC", 6); line("$258M", 3.36, 1.72, "#FFFFFF"); line("FORBES EST.", 5.62, 0.60, "#CFE1FA", 8);
  c.strokeStyle = "rgba(247,244,236,0.9)"; c.lineWidth = 12; c.strokeRect(Y(0.2), Y(0.2), w - Y(0.4), h - Y(0.4));
  for (let k = 1; k < 4; k++) { const x = (k * w) / 4; c.fillStyle = "rgba(2,14,40,0.35)"; c.fillRect(x - 4, 0, 5, h); c.fillStyle = "rgba(190,215,250,0.22)"; c.fillRect(x + 2, 0, 3, h); }   // welded seams
  for (let k = 1; k < 9; k++) { const y = (k * h) / 9 + 20 * rnd(k); c.fillStyle = "rgba(2,14,40,0.14)"; c.fillRect(0, y, w, 5); c.fillStyle = "rgba(200,220,250,0.13)"; c.fillRect(0, y + 6, w, 4); }   // the folds it was shipped in
});
const ROLL0 = 3.9, ROLL1 = 7.1;   // canvas already down at the cut
const shown = (f) => { const t = clamp01((f - S0) / Math.max(12, (HIT - S0) * 5.0)); return ROLL0 + (ROLL1 - ROLL0) * (1 - Math.pow(1 - t, 2.4)); };
const Billboard = ({ f }) => {
  const B = usePeople();
  const o = useMemo(() => {
    const st = built((m) => {
      // panels: ribbed galvanized sheet with rust at the seams, a steel rim
      // ⚠ one sheet, and no steel behind it: the software renderer gives faces seen edge-on (panel gaps, column flanges) a wrong depth, and they
      // drew grey dashes THROUGH the canvas. Nothing behind the board can be seen from the camera's side.
      bx(m, "corr", [0, BY + BH / 2, -0.09], [BW, BH, 0.06], "#7F868E");
      for (const [x, y, w, h] of [[0, BY - 0.08, BW + 0.36, 0.17], [0, BY + BH + 0.08, BW + 0.36, 0.17], [-BW / 2 - 0.1, BY + BH / 2, 0.17, BH + 0.3], [BW / 2 + 0.1, BY + BH / 2, 0.17, BH + 0.3]]) bx(m, "iron", [x, y, -0.03], [w, h, 0.24], "#4C5661");
      for (let i = 0; i < 24; i++) for (const s of [-1, 1]) m.cyl("alu", [s * (BW / 2 + 0.1), BY + 0.2 + i * 0.34, 0.096], 0.022, 0.02, "#8E969F", { seg: 8, r: [Math.PI / 2, 0, 0] });
      // legs: wide-flange columns front and back, girts, X-bracing
      const col = (x, z, y0, y1) => { bx(m, "iron", [x, (y0 + y1) / 2, z], [0.028, y1 - y0, 0.24], "#5B6570"); for (const s of [-1, 1]) bx(m, "iron", [x, (y0 + y1) / 2, z + s * 0.13], [0.26, y1 - y0, 0.026], "#5B6570"); bx(m, "concS", [x, 0.14, z], [0.72, 0.28, 0.72], "#C3BBB2"); bx(m, "iron", [x, 0.3, z], [0.46, 0.04, 0.46], "#454D57"); for (const a of [-0.17, 0.17]) for (const b of [-0.17, 0.17]) m.cyl("alu", [x + a, 0.34, z + b], 0.022, 0.06, "#A9B0B8", { seg: 6 }); };
      const X4 = [-3.55, -1.2, 1.2, 3.55]; for (const x of X4) { col(x, -0.38, 0.28, BY - 0.17); col(x, -2.7, 0.28, BY - 0.17); bar(m, "iron", [x, BY - 0.35, -0.5], [x, 0.5, -2.7], 0.05, "#5B6570"); bar(m, "iron", [x, 2.0, -0.5], [x, 2.0, -2.6], 0.045, "#5B6570"); }
      for (let i = 0; i < 3; i++) for (const z of [-0.42, -2.7]) { bar(m, "iron", [X4[i], 0.55, z], [X4[i + 1], BY - 0.3, z], 0.028, "#525B66"); bar(m, "iron", [X4[i + 1], 0.55, z], [X4[i], BY - 0.3, z], 0.028, "#525B66"); }
      // the catwalk: brackets, open grating between angles, toe board, two-bar rail, ladder
      const cy = BY - 0.72; for (const x of [-4.3, -2.4, -0.5, 0.5, 2.4, 4.3]) { bx(m, "iron", [x, cy - 0.09, 0.42], [0.07, 0.12, 1.35], "#4C5661"); } for (const x of X4) bar(m, "iron", [x, cy - 0.12, 1.0], [x, cy - 1.05, -0.23], 0.03, "#4C5661"); bx(m, "plate", [0, cy - 0.015, 0.62], [9.5, 0.03, 0.92], "#9BA3AD"); bx(m, "iron", [0, cy - 0.03, 1.1], [9.5, 0.12, 0.04], "#C9A033"); for (let i = 0; i < 9; i++) bar(m, "iron", [-4.7 + i * 1.175, cy, 1.1], [-4.7 + i * 1.175, cy + 1.05, 1.1], 0.02, "#C9A033", 8); for (const y of [0.55, 1.05]) bar(m, "iron", [-4.75, cy + y, 1.1], [4.75, cy + y, 1.1], 0.021, "#C9A033", 8); for (const s of [-1, 1]) for (const y of [0.55, 1.05]) bar(m, "iron", [s * 4.72, cy + y, 0.15], [s * 4.72, cy + y, 1.1], 0.021, "#C9A033", 8);
      for (const s of [-0.2, 0.2]) bar(m, "iron", [4.35 + s, 0.05, 1.45], [4.35 + s, cy + 1.05, 1.2], 0.02, "#C9A033", 8); for (let i = 0; i < 9; i++) bar(m, "iron", [4.15, 0.35 + i * 0.33, 1.43 - i * 0.025], [4.55, 0.35 + i * 0.33, 1.43 - i * 0.025], 0.014, "#C9A033", 6);
      // floodlight arms reaching out under the board
      for (const x of [-3.1, -1.05, 1.05, 3.1]) { bar(m, "iron", [x, cy - 0.12, 0.95], [x, cy - 0.35, 2.35], 0.026, "#3E4751"); m.st.push(m.M); m.M = m.M.clone().multiply(Lm([x, cy - 0.24, 2.42], [1, 1, 1], [-0.7, 0, 0])); rbox(m, "iron", [0, 0, 0], [0.62, 0.26, 0.2], "#3E4751", { rad: 0.03 }); for (let k = 0; k < 6; k++) bx(m, "iron", [-0.25 + k * 0.1, 0, 0.12], [0.02, 0.22, 0.05], "#2D343C"); bx(m, "alu", [0, 0.135, 0], [0.56, 0.012, 0.17], "#C9CFD6"); bx(m, "glass", [0, 0.144, 0], [0.52, 0.006, 0.14], "#D8CDBD"); m.M = m.st.pop(); }
      for (let i = 0; i < 5; i++) m.add("rubber", tube([[-3.1 + i * 1.5, cy - 0.12, 1.0], [-2.7 + i * 1.5, cy - 0.3 - 0.07 * (i % 2), 0.9], [-1.9 + i * 1.5, cy - 0.12, 0.9]], 0.013, 18, 5), Lm([0, 0, 0]), "#1B1E23", {});
      // head beam with the two pulley blocks
      bx(m, "iron", [0, BY + BH + 0.28, 0.12], [BW + 0.4, 0.14, 0.14], "#4C5661"); for (const s of [-1, 1]) { bx(m, "iron", [s * 4.1, BY + BH + 0.16, 0.34], [0.07, 0.24, 0.34], "#1E242B"); }
    });
    const W = 60, H = 72, g = new THREE.PlaneGeometry(BW, BH, W, H), nm = TN("rough_linen", 1, "#FFFFFF", { _: "cv" }).normalMap.clone(); nm.repeat.set(20, 19); nm.needsUpdate = true;
    const cv = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: printTex(), normalMap: nm, normalScale: new THREE.Vector2(0.45, 0.45), roughness: 0.62, sheen: 0.2, side: THREE.DoubleSide })); cv.frustumCulled = false; cv.castShadow = cv.receiveShadow = true;
    const rl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, BW - 0.04, 40, 1), (() => { const m = TN("rough_linen", 0.35, "#EDE6D8", { rough: 0.95, _: "rl" }).clone(); return m; })()); rl.rotation.z = Math.PI / 2; rl.castShadow = rl.receiveShadow = true;
    const ends = built((m) => { for (const s of [-1, 1]) { m.add("iron", new THREE.CylinderGeometry(0.055, 0.055, 0.34, 18), Lm([s * (BW / 2 + 0.13), 0, 0], [1, 1, 1], [0, 0, Math.PI / 2]), "#6C757F", {}); m.add("iron", new THREE.CylinderGeometry(0.1, 0.1, 0.025, 20), Lm([s * (BW / 2 + 0.05), 0, 0], [1, 1, 1], [0, 0, Math.PI / 2]), "#6C757F", {}); m.add("fabric", new THREE.TorusGeometry(0.07, 0.016, 6, 20), Lm([s * (BW / 2 + 0.2), 0, 0], [1, 1, 1], [0, Math.PI / 2, 0]), "#D9C08E", {}); } });
    const ropeM = TN("Fabric030", 0.05, "#D8BE8C", { rough: 1, _: "rope" }).clone(), rope = (r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 8), ropeM); m.castShadow = true; m.frustumCulled = false; return m; };
    const lace = []; for (let i = 0; i < 14; i++) for (const s of [-1, 1]) lace.push([s, 0.3 + i * 0.585]); const li = inst(new THREE.TorusGeometry(0.075, 0.011, 6, 16), ropeM, lace.map(() => new THREE.Matrix4())), ey = inst(new THREE.TorusGeometry(0.036, 0.013, 6, 16), mats.alu, lace.map(() => new THREE.Matrix4()));
    return { st, g, cv, rl, ends, r: [rope(0.0125), rope(0.0125), rope(0.0125), rope(0.0125)], lace, li, ey, W, H };
  }, []);
  const crew = useMemo(() => { if (!B) return null; const mk = (key, dye, hat) => { const p = person(B, key, dye), q = B[key], hd = q.meta[0], bd = q.parts.find((e) => e.kind === "body"); let bk = 9; for (let i = 0; i < bd.n; i++) { const x = bd.pos[i * 3], y = bd.pos[i * 3 + 1], z = bd.pos[i * 3 + 2]; if (Math.abs(x) < 0.1 && Math.abs(y - hd.sp2[1]) < 0.12) bk = Math.min(bk, z); }
      const g2 = built((m) => { const Q = new THREE.Quaternion(...hd.hq), M = new THREE.Matrix4().compose(new THREE.Vector3(...hd.head), Q, new THREE.Vector3(1, 1, 1)); m.st.push(m.M); m.M = M; m.add("gloss", new THREE.SphereGeometry(1, 28, 14, 0, 6.2832, 0, Math.PI / 2), Lm([0, 0.095, 0.012], [0.122, 0.125, 0.142]), hat, {}); m.add("gloss", new THREE.CylinderGeometry(1, 1, 1, 28), Lm([0, 0.098, 0.024], [0.142, 0.012, 0.172]), hat, {}); for (const x of [-0.03, 0, 0.03]) m.add("gloss", new THREE.TorusGeometry(0.128, 0.007, 6, 20, Math.PI), Lm([x, 0.095, 0.012], [1, 0.98 - Math.abs(x) * 1.2, 1], [0, Math.PI / 2, 0]), hat, {}); m.M = m.st.pop();
        const y0 = hd.sp2[1]; for (const s of [-1, 1]) m.box("fabric", [s * 0.0, y0 + 0.03, bk - 0.006], [0.042, 0.52, 0.014], "#E4602A", { r: [0.06, 0, s * 0.5] }); m.box("fabric", [0, y0 - 0.20, bk + 0.012], [0.30, 0.045, 0.02], "#E4602A", {}); m.add("alu", new THREE.TorusGeometry(0.03, 0.007, 6, 16), Lm([0, y0 + 0.06, bk - 0.02]), "#D3D8DE", {}); m.add("rubber", tube([[0, y0 + 0.05, bk - 0.02], [0.08, y0 - 0.25, bk - 0.14], [0.22, y0 - 0.42, bk - 0.26], [0.3, y0 - 0.34, bk - 0.36]], 0.009, 20, 5), Lm([0, 0, 0]), "#C4622D", {}); });
      p.add(g2); return p; };
    return [mk("workL", { top: "#D9702A", legs: "#2F3E55", glove: "#C9A878", band: "#E9EDF0" }, "#F2F0EA"), mk("workR", { top: "#C9D13A", legs: "#3A3F49", glove: "#4A5260", band: "#E9EDF0" }, "#E9B62C")]; }, [B]);
  const d = shown(f), s = (f - S0) / 30, rad = lerp(0.34, 0.15, d / BH), loose = 1 - sm((f - S0) / (L * 0.42)), yb = BY + BH - d;
  { const P = o.g.attributes.position.array, U = o.g.attributes.uv.array, W = o.W, H = o.H; let k = 0; for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++, k++) { const u = i / W, v = j / H, a = v * d, x = (u - 0.5) * BW, hang = d - a, e = Math.min(1, Math.min(u, 1 - u) * 9);
      const z = 0.03 + (0.030 * Math.sin(x * 2.1 + s * 5 + a * 0.7) * Math.sin(a * 1.9 - s * 7.5) + 0.018 * Math.sin(x * 5.3 + a * 3.1 + s * 6)) * loose * e + 0.012 * Math.exp(-hang * 1.6) * Math.sin(x * 7 + s * 9) + 0.007 * Math.sin(x * 1.45 + a * 0.55) * e * Math.sin(a * 0.9) + 0.004 * Math.sin(x * 9.1 + a * 2.2) * Math.min(1, a) ; P[k * 3] = x; P[k * 3 + 1] = BH / 2 - a; P[k * 3 + 2] = Math.max(0.012, z + 0.02) + Math.exp(-hang * 7) * rad * 0.3; U[k * 2] = u; U[k * 2 + 1] = 1 - a / BH; } o.g.attributes.position.needsUpdate = o.g.attributes.uv.needsUpdate = true; o.g.computeVertexNormals(); }
  o.lace.forEach(([sd, a], i) => { const on = a < d - 0.35 ? 1 : 0.0001; o.li.setMatrixAt(i, Lm([sd * (BW / 2 + 0.02), BY + BH - a, 0.07], [on, on * 0.62, on], [0, 0, sd * 0.2])); o.ey.setMatrixAt(i, Lm([sd * (BW / 2 - 0.06), BY + BH - a, 0.066], [on, on, on])); }); o.li.instanceMatrix.needsUpdate = o.ey.instanceMatrix.needsUpdate = true;
  // the ropes: from the roll's ends to the riggers' fists, on down to the deck; and up to the head pulleys
  const cy = BY - 0.72, WX = 4.08, WZ = 0.60, ry = yb - 0.0, rz = 0.08 + rad, seg = (m, A, C) => { const a = new THREE.Vector3(...A), c = new THREE.Vector3(...C), v = c.clone().sub(a), l = Math.max(0.01, v.length()); return { position: a.add(c).multiplyScalar(0.5).toArray(), quaternion: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()).toArray(), scale: [1, l, 1] }; };
  return (
    <group position={BP} rotation={[0, BR, 0]}>
      <primitive object={o.st} /><primitive object={o.cv} position={[0, BY + BH / 2, 0]} /><primitive object={o.li} /><primitive object={o.ey} />
      <group position={[0, ry, rz]}><group rotation={[-(d * 2.4), 0, 0]}><primitive object={o.rl} scale={[rad, 1, rad]} /><primitive object={o.ends} /></group></group>
      {[-1, 1].map((sd, i) => { const hx = sd * (WX + 0.10), hz = WZ - 0.38, top = [sd * (BW / 2 + 0.2), ry - 0.05, rz], fist = cy + 1.67; return <React.Fragment key={i}><primitive object={o.r[i]} {...seg(o.r[i], top, [hx, fist, hz])} /><primitive object={o.r[i + 2]} {...seg(o.r[i + 2], [hx, fist, hz], [hx, cy + 0.02, hz])} /></React.Fragment>; })}
      {crew && <><primitive object={crew[0]} position={[-WX, cy + 0.002, WZ]} rotation={[0, Math.PI, 0]} /><primitive object={crew[1]} position={[WX, cy + 0.002, WZ]} rotation={[0, Math.PI, 0]} /></>}
    </group>
  );
};

// ── the loose cover sheet that falls across the lens ───────────────────────────────────────────────────────────────────────────────
const Sheet = ({ f }) => {
  const N0 = Math.round(L * 0.20), a0 = E0 - N0;
  const o = useMemo(() => { const g = new THREE.PlaneGeometry(1, 1, 64, 90), c = canvasTex("d49_cover", 1024, 1536, (c, w, h) => { c.fillStyle = "#EDE6DA"; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5) * h, r = 60 + 200 * rnd(i * 7), q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, i % 2 ? "rgba(150,130,110,0.09)" : "rgba(255,255,255,0.14)"); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); } for (let y = 0; y < h; y += 4) { c.fillStyle = `rgba(110,92,74,${0.05 + 0.06 * rnd(y)})`; c.fillRect(0, y, w, 1.5); } for (let x = 0; x < w; x += 4) { c.fillStyle = `rgba(110,92,74,${0.05 + 0.06 * rnd(x * 3)})`; c.fillRect(x, 0, 1.5, h); } for (const y of [h - 74, h - 58]) { c.setLineDash([12, 7]); c.strokeStyle = "rgba(120,104,88,0.8)"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.setLineDash([]); c.fillStyle = "rgba(120,104,88,0.25)"; c.fillRect(0, h - 90, w, 5); for (let i = 0; i < 9; i++) { const x = (i + 0.5) * (w / 9); c.fillStyle = "#B99A55"; c.beginPath(); c.arc(x, h - 34, 17, 0, 7); c.fill(); c.fillStyle = "#3A3230"; c.beginPath(); c.arc(x, h - 34, 9, 0, 7); c.fill(); } });
    const nm = TN("rough_linen", 1, "#FFFFFF", { _: "cs" }).normalMap.clone(); nm.repeat.set(13, 23); nm.needsUpdate = true; const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: c, normalMap: nm, normalScale: new THREE.Vector2(1.7, 1.7), roughness: 0.95, side: THREE.DoubleSide, emissive: "#F4DCCB", emissiveIntensity: 0.30 })); m.frustumCulled = false; m.castShadow = false; m.userData.noShadow = true; return { g, m }; }, []);
  if (f < a0) return null;
  const n = f - a0, t = n / 30, W = 2.5, H = 4.4, D = 2.15, y0 = 1.22 - (5.9 * t + 0.5 * 9.8 * t * t) * (13.4 / N0), P = o.g.attributes.position.array, U = o.g.attributes.uv.array; let k = 0;
  for (let j = 0; j <= 90; j++) for (let i = 0; i <= 64; i++, k++) { const u = i / 64, v = 1 - j / 90, lag = 0.16 * Math.sin(u * 5.2 + 0.8) + 0.07 * Math.sin(u * 11 + 2), low = Math.exp(-v * 3.2), x = (u - 0.5) * W, y = y0 + v * H + lag * low + 0.10 * (u - 0.5);
    const fold = 0.085 * Math.sin(u * 15 + 1.8 * Math.sin(v * 3.1 + t * 5) + t * 4) + 0.05 * Math.sin(u * 27 + v * 4.0 - t * 6) + 0.10 * Math.sin(v * 5.5 - t * 9 + u * 2.2) + 0.028 * (1 - Math.abs(Math.sin(u * 19 + 2.4 * Math.sin(v * 2.3 + 1) + t * 3))) + 0.018 * (1 - Math.abs(Math.sin(u * 33 - v * 5 + 2))); P[k * 3] = x + 0.03 * Math.sin(v * 9 + t * 8); P[k * 3 + 1] = y; P[k * 3 + 2] = -D + fold * (0.75 + 0.6 * low) - 0.35 * low * low; U[k * 2] = u; U[k * 2 + 1] = v; }
  o.g.attributes.position.needsUpdate = o.g.attributes.uv.needsUpdate = true; o.g.computeVertexNormals();
  return <group matrixAutoUpdate={false} matrix={camMatrix(poseAt(SHOTS(), O, f))}><primitive object={o.m} /></group>;
};

const env = envRoom([[[0, -6, 0], [60, 0.4, 60], "#6B5A58", 0.5], [[0, 3, -26], [60, 10, 0.4], "#FFC79C", 1.5], [[0, 12, -26], [60, 9, 0.4], "#E99A9A", 1.0], [[-26, 4, 0], [0.4, 12, 60], "#FFD6A0", 2.6], [[-25, 5, 14], [0.4, 5, 7], "#FFE9C4", 14], [[26, 4, 0], [0.4, 14, 60], "#B08CB0", 0.7], [[0, 4, 26], [60, 14, 0.4], "#A890B8", 0.6], [[0, 24, 0], [60, 0.4, 60], "#5E8AC8", 1.1]]);
export const ST = {
  id: "rooftop", origin: O, from: S0 - 8, to: E0 + 8,
  light: { target: [0, 5.0, 6.5], shadowBox: 13, keyPos: [-31, 18.5, 23], keyI: 4.3, keyColor: "#FFBE86", fillI: 0.95, rim: [9, 6, -14], rimI: 0.55 },
  shots: SHOTS,
  Scene: ({ f }) => (
    <group>
      <D48Redraw /><Air id="rooftop" f={f} from={S0} to={E0} fog={HAZE} density={0.0052} sky={HAZE} envI={0.6} envScene={env} />
      <SkyDrop /><Skyline /><Birds f={f} /><Roof /><Billboard f={f} /><Sheet f={f} />
    </group>),
  sfx: () => [{ s: "n49_canvas", at: S0, dur: Math.round(L * 0.5), vol: 0.589 }, { s: "ov_paper_flutter", at: E0 - Math.round(L * 0.29), dur: Math.round(L * 0.32), vol: 0.108 }],   // the canvas runs down the board; the cover sheet falls past the lens
};
