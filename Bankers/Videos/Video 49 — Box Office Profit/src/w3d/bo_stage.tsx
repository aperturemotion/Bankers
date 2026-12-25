// @ts-nocheck
// ★ V49 station "stage" (builder D) — "Forbes estimates $650 million to make it,"  2.7 s
//   A big visual-effects stage: a 15 m green cyclorama with taped tracking crosses, box trusses with rows of lamps and silk space lights, wind
//   machines, a camera jib, crash mats, cables; in front a miniature city (64 buildings at 1:30, streets, cars) on plywood tables. A stunt
//   performer in a plain gray motion-capture suit is pulled up out of the miniature avenue on two wires, back to us; the camera rises with them.
//   A real slate comes up on its pole: PRODUCTION / $650M / FORBES EST.; its sticks close on "$650 million".
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { Air, envRoom, mats, built, bx, rbox, bar, tube, inst, halos, glowT, Lm, T, TN, D48Redraw, txt, FIG, canvasTex, rnd, lerp, clamp01, sm, poseAt, camMatrix, usePeople, person } from "./d49_kit";
import { Performer } from "./d49_people";
import { City } from "./d49_city";

const O = [3000, 0, 0], W0 = WIN().stage, S0 = W0.start, E0 = W0.end, L = E0 - S0;
const HIT = wAt("$650 million", S0);                       // the sticks close here
const at = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
// one rise beside the performer: from the miniature street to above its roofs, still climbing at the cut
const KEYS = [
  { pos: at([0.36, 1.24, 3.52]), target: at([0.02, 2.02, 0]), fov: 66 },
  { pos: at([0.10, 2.55, 3.60]), target: at([0.02, 3.18, 0]), fov: 66 },
  { pos: at([-0.24, 4.45, 3.50]), target: at([0.02, 4.80, 0]), fov: 66 },
  { pos: at([-0.36, 5.60, 3.42]), target: at([0.04, 5.96, 0]), fov: 66 },
];
let _sh = null; const SHOTS = () => (_sh ??= glide(KEYS, { a: S0, e: E0 + 8, settle: { k: 2, f: E0 - Math.round(L * 0.16) }, v0: 7, ramp: [0.45, 0.5] }));

// ── the green cyclorama ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const CW = 13, CZ = -15, CR = 4.5, CH = 15, CV = 1.3;   // half width, back wall, plan corner radius, height, floor cove radius
const cycPath = () => { const p = [], add = (x, z, nx, nz) => p.push([x, z, nx, nz]); for (let z = 3; z > CZ + CR; z -= 0.5) add(-CW, z, 1, 0); for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI / 2; add(-CW + CR - Math.cos(a) * CR, CZ + CR - Math.sin(a) * CR, Math.cos(a), Math.sin(a)); } for (let x = -CW + CR + 0.5; x < CW - CR; x += 0.5) add(x, CZ, 0, 1); for (let i = 0; i <= 16; i++) { const a = Math.PI / 2 - (i / 16) * Math.PI / 2; add(CW - CR + Math.cos(a) * CR, CZ + CR - Math.sin(a) * CR, -Math.cos(a), Math.sin(a)); } for (let z = CZ + CR + 0.5; z < 3; z += 0.5) add(CW, z, -1, 0); return p; };
const greenTex = () => canvasTex("d49_green", 2048, 2048, (c, w, h) => {   // 12 m × 15 m of painted cloth: 3 m drops sewn edge to edge, roller marks, scuffs at the foot
  c.fillStyle = "#1C9F47"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { const x = rnd(i * 3.1) * w, y = rnd(i * 5.3) * h, r = 60 + 260 * rnd(i * 7.7), g = c.createRadialGradient(x, y, 0, x, y, r), d = i % 2; g.addColorStop(0, d ? "rgba(8,92,40,0.10)" : "rgba(70,205,110,0.09)"); g.addColorStop(1, "rgba(30,160,75,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 520; i++) { const x = rnd(i * 11.3) * w, y = rnd(i * 13.7) * h; c.fillStyle = i % 2 ? "rgba(10,80,36,0.055)" : "rgba(110,225,140,0.05)"; c.fillRect(x, y, 34 + 14 * rnd(i), 180 + 420 * rnd(i * 2)); }
  for (let k = 0; k < 4; k++) { const x = (k + 0.5) * 512; c.fillStyle = "rgba(4,60,26,0.55)"; c.fillRect(x - 3, 0, 5, h); c.fillStyle = "rgba(150,240,170,0.30)"; c.fillRect(x + 3, 0, 3, h); for (let y = 0; y < h; y += 14) { c.fillStyle = "rgba(4,60,26,0.5)"; c.fillRect(x - 16, y, 3, 7); c.fillRect(x + 14, y, 3, 7); } for (let j = 0; j < 26; j++) { const y = rnd(k * 31 + j) * h; c.strokeStyle = j % 2 ? "rgba(6,72,32,0.16)" : "rgba(130,235,160,0.12)"; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (rnd(j) - 0.5) * 260, y + 40, x + (rnd(j * 3) - 0.5) * 480, y + 90 + 110 * rnd(j * 5)); c.stroke(); } }
  const g = c.createLinearGradient(0, h * 0.9, 0, h); g.addColorStop(0, "rgba(6,60,30,0)"); g.addColorStop(1, "rgba(6,50,26,0.4)"); c.fillStyle = g; c.fillRect(0, h * 0.9, w, h * 0.1);
  for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(20,50,34,${0.08 + 0.18 * rnd(i)})`; c.fillRect(rnd(i * 17) * w, h * (0.94 + 0.06 * rnd(i * 19)), 8 + 46 * rnd(i * 23), 3 + 4 * rnd(i)); }
});
const Cyc = () => {
  const o = useMemo(() => {
    const path = cycPath(), prof = []; prof.push([4.2, 0.004], [CV, 0.004]); for (let i = 1; i <= 10; i++) { const a = (i / 10) * Math.PI / 2; prof.push([CV - Math.sin(a) * CV, 0.004 + CV - Math.cos(a) * CV]); } for (let y = 2.4; y <= CH + 0.01; y += 1.05) prof.push([0, Math.min(CH, y)]);
    const n = path.length, k = prof.length, P = [], U = [], C = [], I = []; let s = 0; path.forEach(([x, z, nx, nz], i) => { if (i) s += Math.hypot(x - path[i - 1][0], z - path[i - 1][1]); prof.forEach(([d, y], j) => { P.push(x + nx * d, y, z + nz * d); U.push(s / 12, (y - (d > 0 ? d * 0.25 : 0)) / 15); const crn = Math.max(0, Math.abs(x) - 7) / 6, v = 1.0 - 0.30 * crn - 0.12 * Math.max(0, (y - 10) / 5) + (y < 1.4 ? -0.05 : 0); C.push(v, v, v); if (i < n - 1 && j < k - 1) { const q = i * k + j; I.push(q, q + k, q + 1, q + 1, q + k, q + k + 1); } }); });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
    const tex = greenTex(); tex.wrapS = THREE.RepeatWrapping; const nm = TN("rough_linen", 1, "#FFFFFF", { _: "cyc" }).normalMap.clone(); nm.repeat.set(24, 30); nm.needsUpdate = true;
    const m = new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, roughness: 0.92, side: THREE.DoubleSide, normalMap: nm, normalScale: new THREE.Vector2(0.5, 0.5), emissive: "#0A5A26", emissiveIntensity: 0.28 }); const cy = new THREE.Mesh(g, m); cy.receiveShadow = true; cy.userData.noShadow = true;
    // tracking crosses: two strips of tape, a metre-square grid of 2.4 m, each a little off true
    const plus = new THREE.ShapeGeometry((() => { const a = 0.17, b = 0.026, q = new THREE.Shape(); [[-b, -a], [b, -a], [b, -b], [a, -b], [a, b], [b, b], [b, a], [-b, a], [-b, b], [-a, b], [-a, -b], [-b, -b]].forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); return q; })()), X = [];
    let ss = 0, next = 1.2; path.forEach(([x, z, nx, nz], i) => { if (i) ss += Math.hypot(x - path[i - 1][0], z - path[i - 1][1]); if (ss >= next) { next += 2.4; for (let y = 2.0; y < CH - 0.6; y += 2.4) X.push(Lm([x + nx * 0.02, y, z + nz * 0.02], [1, 1, 1], [0, Math.atan2(nx, nz), (rnd(i * 7 + y) - 0.5) * 0.12])); } });
    const cr = inst(plus, new THREE.MeshStandardMaterial({ color: "#C9F2CF", roughness: 0.8, side: THREE.DoubleSide, emissive: "#6FCF86", emissiveIntensity: 0.18 }), X); cr.castShadow = false; cr.userData.noShadow = true;
    return [cy, cr];
  }, []);
  return <>{o.map((q, i) => <primitive key={i} object={q} />)}</>;
};

// ── the grid: box trusses, lamps, space lights, the building above ───────────────────────────────────────────────────────────────────
const truss = (m, x0, x1, y, z, along = "x", s = 0.46) => { const P = (u, a, b) => (along === "x" ? [u, y + a, z + b] : [z + b, y + a, u]), h = s / 2, cs = [[-h, -h], [-h, h], [h, h], [h, -h]]; for (const [a, b] of cs) bar(m, "alu", P(x0, a, b), P(x1, a, b), 0.028, "#C4CBD4", 8); const n = Math.round(Math.abs(x1 - x0) / 0.6), st = (x1 - x0) / n; for (let i = 0; i <= n; i++) for (let k = 0; k < 4; k++) { const [a, b] = cs[k], [c, d] = cs[(k + 1) % 4]; bar(m, "alu", P(x0 + i * st, a, b), P(x0 + i * st, c, d), 0.013, "#AEB6C0", 5); if (i < n) bar(m, "alu", P(x0 + i * st, a, b), P(x0 + (i + 1) * st, c, d), 0.013, "#AEB6C0", 5); } };
const TRZ = [-12.2, -8.9, -5.2, -1.6], TY = 14.6;
const Grid = () => {
  const o = useMemo(() => {
    const gl = [], g = built((m) => {
      for (const z of TRZ) truss(m, -12, 12, TY, z); for (const x of [-8, 0, 8]) truss(m, -13, 2, TY + 0.5, x, "z");
      // the building: a dark steel deck on beams, ducts, a gantry with rails, the black drape above the cloth
      bx(m, "corr", [0, 18.2, -6], [30, 0.2, 24], "#2B333F"); for (let i = 0; i < 9; i++) { const z = -15 + i * 2.3; bx(m, "iron", [0, 17.6, z], [30, 0.5, 0.1], "#39424F"); bx(m, "iron", [0, 17.36, z], [30, 0.06, 0.3], "#39424F"); bx(m, "iron", [0, 17.84, z], [30, 0.06, 0.3], "#39424F"); }
      for (const x of [-9.5, 6.5]) { const c = new THREE.CylinderGeometry(0.55, 0.55, 20, 20); m.add("galv", c, Lm([x, 16.4, -6], [1, 1, 1], [Math.PI / 2, 0, 0]), "#8A949F", {}); for (let i = 0; i < 9; i++) m.add("galv", new THREE.CylinderGeometry(0.58, 0.58, 0.07, 20), Lm([x, 16.4, -15 + i * 2.3], [1, 1, 1], [Math.PI / 2, 0, 0]), "#707A86", {}); }
      for (const [x, z, w, d, y] of [[0, -16.2, 30, 0.3, 0], [-14.6, -6, 0.3, 24, 0], [14.6, -6, 0.3, 24, 0]]) bx(m, "fabric", [x, 9.2, z], [w, 18, d], "#161B24");
      for (let i = 0; i < 24; i++) bx(m, "fabric", [-13.4 + i * 1.165, 16.1, -15.35 + 0.05 * Math.sin(i * 2)], [1.12, 2.0, 0.16], i % 2 ? "#1A2030" : "#151A27");
      bar(m, "alu", [-13, CH + 0.08, CZ - 0.05], [13, CH + 0.08, CZ - 0.05], 0.05, "#B9C1CB"); for (let i = 0; i < 52; i++) { const x = -12.6 + i * 0.495; bar(m, "rubber", [x, CH + 0.12, CZ - 0.02], [x + 0.05, CH - 0.14, CZ + 0.03], 0.012, "#1B2026", 5); }
      bx(m, "plate", [0, 15.4, -14.1], [28, 0.06, 0.9], "#5A6472"); for (const dy of [0.55, 1.05]) bar(m, "iron", [-14, 15.4 + dy, -13.7], [14, 15.4 + dy, -13.7], 0.025, "#C8A23A"); for (let i = 0; i < 20; i++) bar(m, "iron", [-14 + i * 1.47, 15.4, -13.7], [-14 + i * 1.47, 16.45, -13.7], 0.022, "#C8A23A");
      // spotlights on the trusses: a finned can on its yoke and clamp, tipped at the set
      for (const [zi, z] of TRZ.entries()) for (let i = 0; i < 13; i++) { const x = -10.8 + i * 1.8 + (zi % 2) * 0.5, tp = 0.55 + 0.12 * ((i * 3 + zi) % 3), yw = -x * 0.045; m.st.push(m.M); m.M = m.M.clone().multiply(Lm([x, TY - 0.72, z + 0.1], [1, 1, 1], [0, yw, 0])); bx(m, "iron", [0, 0.42, 0], [0.06, 0.16, 0.12], "#22272F"); for (const s of [-1, 1]) bx(m, "iron", [s * 0.21, 0.12, 0], [0.018, 0.5, 0.05], "#22272F"); bx(m, "iron", [0, 0.36, 0], [0.44, 0.018, 0.05], "#22272F"); m.M = m.M.clone().multiply(Lm([0, -0.06, 0], [1, 1, 1], [Math.PI / 2 - tp, 0, 0])); m.cyl("iron", [0, 0.06, 0], 0.17, 0.42, "#2A303A", { seg: 18 }); for (let k = 0; k < 5; k++) m.cyl("iron", [0, -0.12 - k * 0.035, 0], 0.185 - k * 0.012, 0.014, "#1C2129", { seg: 18 }); m.cyl("alu", [0, 0.275, 0], 0.185, 0.03, "#8E98A5", { seg: 18 }); m.cyl("lamp", [0, 0.292, 0], 0.15, 0.012, "#FFF6E2", { seg: 18 }); for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; m.add("iron", new THREE.BoxGeometry(0.24, 0.17, 0.008), Lm([Math.sin(a) * 0.21, 0.37, Math.cos(a) * 0.21], [1, 1, 1], [0.35 * Math.cos(a), a, -0.35 * Math.sin(a) * 0]), "#191D24", {}); } const v = new THREE.Vector3(0, 0.33, 0).applyMatrix4(m.M); gl.push([v.x, v.y, v.z, "#FFF1D6"]); m.st.length && (m.M = m.st.pop()); }
      // space lights: white silk drums under a black ring, hung on chains
      for (const [z, y] of [[-7.6, 13.3], [-3.0, 12.7]]) for (let i = 0; i < 6; i++) { const x = -9 + i * 3.6; m.cyl("lamp", [x, y, z], 0.48, 1.5, "#F3F1E8", { seg: 24, open: true }); m.cyl("lamp", [x, y - 0.75, z], 0.48, 0.02, "#FFFFFF", { seg: 24 }); m.cyl("iron", [x, y + 0.86, z], 0.5, 0.24, "#1D2128", { seg: 24 }); for (const v of [-0.74, -0.25, 0.25, 0.72]) m.cyl("rubber", [x, y + v, z], 0.487, 0.022, "#C9C6BC", { seg: 24, open: true }); for (let k = 0; k < 3; k++) { const a = k * 2.094; bar(m, "iron", [x + Math.cos(a) * 0.45, y + 0.98, z + Math.sin(a) * 0.45], [x, y + 1.7, z], 0.009, "#3A414B", 4); } bar(m, "rubber", [x, y + 1.7, z], [x, TY + 0.3, z], 0.016, "#14171C", 5); }
      // the pulley beam over the avenue
      truss(m, -2.6, 2.6, 14.35, -0.4); for (const x of [-0.4, 0.4]) { bx(m, "iron", [x, 14.05, -0.4], [0.05, 0.3, 0.2], "#2A2F38"); m.add("alu", new THREE.CylinderGeometry(0.09, 0.09, 0.05, 18), Lm([x, 13.98, -0.4], [1, 1, 1], [0, 0, Math.PI / 2]), "#C9D0D8", {}); }
      for (let i = 0; i < 9; i++) { const x = -11 + i * 2.6, z = TRZ[i % 4]; m.add("rubber", tube([[x, TY + 0.25, z], [x + 0.4, TY - 0.35 - 0.3 * rnd(i), z + 0.05], [x + 1.1, TY - 0.55 - 0.3 * rnd(i * 3), z + 0.03], [x + 1.8, TY + 0.25, z]], 0.024, 22, 6), Lm([0, 0, 0]), "#12151A", {}); }
    });
    g.traverse((q) => (q.userData.noShadow = true)); g.children.forEach((q) => (q.castShadow = q.receiveShadow = false));
    return [g, halos(gl, 1.25, 0.42)];
  }, []);
  return <>{o.map((q, i) => <primitive key={i} object={q} />)}</>;
};
// soft shafts from four of the lamps through the stage haze
const Shafts = () => {
  const o = useMemo(() => { const t = canvasTex("d49_shaft", 128, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = Math.abs(x / (w - 1) - 0.5) * 2, v = y / (h - 1), a = Math.pow(Math.max(0, 1 - u * u), 1.6) * Math.pow(1 - v, 1.25) * Math.min(1, v * 14) * (0.82 + 0.18 * Math.sin(x * 0.55)); const k = (y * w + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = a * 255; } c.putImageData(im, 0, 0); });
    const g = new THREE.Group(); [[-5.4, -5, 2.2, 0.30, 0.26], [-1.8, -5, 1.5, 0.10, 0.18], [2.3, -5, 1.6, -0.13, 0.18], [5.9, -5, 2.2, -0.32, 0.26]].forEach(([x, z, w, tilt, k], i) => { const q = new THREE.BufferGeometry(), H = 12.5; q.setAttribute("position", new THREE.Float32BufferAttribute([-0.12, 0, 0, 0.12, 0, 0, -w, -H, 0, w, -H, 0], 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2)); q.setIndex([0, 2, 1, 1, 2, 3]); const m = new THREE.Mesh(q, new THREE.MeshBasicMaterial({ map: t, color: "#FFF3D8", transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.position.set(x, TY - 0.8, z); m.rotation.z = tilt; m.userData.noShadow = true; m.renderOrder = 4; g.add(m); }); return g; }, []);
  return <primitive object={o} />;
};

// ── the miniature city on its tables ────────────────────────────────────────────────────────────────────────────────────────────────
const TB = 0.62, K = 1 / 30;   // table height; the scale
const COLS = [-3.86, -2.86, -1.86, -0.92, 0.92, 1.86, 2.86, 3.86], ROWS = [0.55, -0.62, -1.80, -2.98, -4.16, -5.34, -6.52, -7.70];
const roadTex = () => canvasTex("d49_road", 2048, 2048, (c, w, h) => {   // 9.6 × 9.6 m of table: asphalt streets, sidewalks round every block, lane lines, crossings
  const sx = w / 9.6, X = (x) => (x + 4.8) * sx, Y = (z) => (z + 8.35) * sx; c.fillStyle = "#4B4E54"; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = i % 2 ? "rgba(20,22,26,0.16)" : "rgba(150,152,158,0.12)"; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3, 3); }
  c.fillStyle = "#E9E4D4"; for (const x of [-1.39, 1.39, -2.36, 2.36, -3.36, 3.36]) for (let z = -8.3; z < 1.3; z += 0.16) c.fillRect(X(x) - 2, Y(z), 4, sx * 0.09); c.fillStyle = "#E7B93E"; c.fillRect(X(-0.012) - 2, 0, 4, h); c.fillRect(X(0.012) - 2, 0, 4, h); c.fillStyle = "#E9E4D4"; for (const x of [-0.25, 0.25]) for (let z = -8.3; z < 1.3; z += 0.16) c.fillRect(X(x) - 2, Y(z), 4, sx * 0.09);
  for (const x of COLS) for (const z of ROWS) { const a = 0.80 * sx, b = 0.92 * sx; c.fillStyle = "#2D3036"; c.fillRect(X(x) - a / 2 - 4, Y(z) - b / 2 - 4, a + 8, b + 8); c.fillStyle = "#A9A59C"; c.fillRect(X(x) - a / 2, Y(z) - b / 2, a, b); c.strokeStyle = "rgba(60,58,54,0.5)"; c.lineWidth = 2; for (let k = 0; k <= 12; k++) { c.beginPath(); c.moveTo(X(x) - a / 2 + (k * a) / 12, Y(z) - b / 2); c.lineTo(X(x) - a / 2 + (k * a) / 12, Y(z) + b / 2); c.moveTo(X(x) - a / 2, Y(z) - b / 2 + (k * b) / 12); c.lineTo(X(x) + a / 2, Y(z) - b / 2 + (k * b) / 12); c.stroke(); } }
  c.fillStyle = "#E9E6DC"; for (let r = 0; r < ROWS.length - 1; r++) { const z = (ROWS[r] + ROWS[r + 1]) / 2; for (const sg of [-1, 1]) for (let k = 0; k < 11; k++) c.fillRect(X(-0.46 + k * 0.088), Y(z + sg * 0.17) - 5, sx * 0.045, sx * 0.075); }
});
const carG = () => { const g = built((m) => { rbox(m, "gloss", [0, 0.72, 0], [1.85, 0.62, 4.6], "#FFFFFF", { rad: 0.22, seg: 3 }); rbox(m, "gloss", [0, 1.22, -0.15], [1.58, 0.62, 2.4], "#FFFFFF", { rad: 0.26, seg: 3 }); }); return g.children[0].geometry; };
const carT = () => built((m) => { rbox(m, "glass", [0, 1.24, -0.15], [1.62, 0.42, 2.1], "#141C27", { rad: 0.12 }); rbox(m, "glass", [0, 1.24, -0.15], [1.36, 0.42, 2.46], "#141C27", { rad: 0.12 }); });
const Mini = () => {
  const o = useMemo(() => {
    const c = new City(), g = built((m) => {
      let i = 0; ROWS.forEach((z, r) => COLS.forEach((x, k) => { i++; const near = Math.abs(x) < 1, s = i * 3 + r, kd = near ? ["brick", "deco", "conc", "brick", "glass", "deco", "brick", "conc"][(r + (x > 0 ? 3 : 0)) % 8] : ["brick", "glass", "conc", "brick", "deco"][(i * 7 + r) % 5]; const base = { brick: 24, deco: 46, conc: 34, glass: 48 }[kd], h = base * (0.72 + 0.5 * rnd(s * 1.7)) * (r === 0 ? 0.62 : r === 1 ? 0.8 : 1) * (near ? 1 : 1.08);
        c.add(m, { x: x / K, z: z / K, w: 20 + 1.6 * rnd(s), d: 23 + 2 * rnd(s * 3), h, kind: kd, seed: s, mini: true, faces: x < 0 ? "zX" : "zx", lit: 0.3 }); }));
      // street lamps and trees along the avenue
      for (let r = 0; r < ROWS.length; r++) for (const sg of [-1, 1]) for (const dz of [-0.32, 0.02, 0.34]) { const x = (sg * 0.565) / K, z = (ROWS[r] + dz) / K; if (dz === 0.02) { m.cyl("iron", [x, 4, z], 0.12, 8, "#2C3440", { seg: 6 }); bar(m, "iron", [x, 8, z], [x - sg * 2.2, 8.5, z], 0.09, "#2C3440", 5); m.box("lamp", [x - sg * 2.3, 8.42, z], [1.0, 0.16, 0.45], "#FFE3B0", {}); } else { m.cyl("ply", [x, 1.6, z], 0.18, 3.2, "#7A5E48", { seg: 6 }); for (let q = 0; q < 7; q++) m.ico("rubber", [x + (rnd(r * 9 + q + dz) - 0.5) * 1.9, 4.2 + 1.7 * rnd(q * 5 + r), z + (rnd(q * 3 + r) - 0.5) * 1.9], 0.95 + 0.4 * rnd(q), ["#3E6B3A", "#4C7C43", "#315A33"][q % 3], { r: [q, q * 2, 0] }); } }
    }), city = c.windows(1.1); g.add(city); g.scale.setScalar(K); g.position.y = TB + 0.004;
    // cars: 1:30, in both lanes
    const list = [], cols = []; for (let i = 0; i < 46; i++) { const lane = [-0.36, -0.12, 0.12, 0.36, -1.39, 1.39][i % 6], z = 1.0 - (i / 46) * 9.1 + (rnd(i) - 0.5) * 0.08; if (Math.abs(lane) < 0.3 && z > -0.45 && z < 0.55) continue; list.push(Lm([lane + (Math.abs(lane) > 1 ? 0.03 * (i % 2 ? 1 : -1) : 0), TB + 0.006, z], [K, K, K], [0, lane > 0 ? Math.PI : 0, 0])); cols.push(["#C9CDD3", "#23282F", "#B0342E", "#2E5F9E", "#E8E4DA", "#D9A62E", "#5E6872"][i % 7]); }
    const a = inst(carG(), new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 1, metalness: 0.2 }), list, cols), t = carT(), b = inst(t.children[0].geometry, mats.glass, list), wg = built((m) => { for (const x of [-0.85, 0.85]) for (const z of [-1.4, 1.4]) m.add("rubber", new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12), Lm([x, 0.34, z], [1, 1, 1], [0, 0, Math.PI / 2]), "#15171A", {}); for (const x of [-0.65, 0.65]) { m.box("lamp", [x, 0.78, 2.32], [0.36, 0.16, 0.04], "#FFF3D2", {}); m.box("lamp", [x, 0.8, -2.32], [0.36, 0.14, 0.04], "#E0302A", {}); } }), w = wg.children.map((q) => inst(q.geometry, q.material, list));
    // the tables: plywood tops with the painted streets, 2 × 4 legs, a clamped edge, sandbags
    const road = roadTex(), rn = TN("asphalt_02", 1, "#FFFFFF", { _: "mini" }).normalMap.clone(); rn.repeat.set(14, 14); rn.needsUpdate = true; const top = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 9.6), new THREE.MeshStandardMaterial({ map: road, normalMap: rn, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.8 })); top.rotation.x = -Math.PI / 2; top.position.set(0, TB, -3.55); top.receiveShadow = true;
    const tb = built((m) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) bx(m, "ply", [-3.6 + i * 2.4, TB - 0.018, -7.15 + j * 2.4], [2.39, 0.03, 2.39], "#F2D9B4"); for (let i = 0; i < 9; i++) { const x = -4.7 + i * 1.175; for (const z of [1.12, -1.2]) { bx(m, "wood", [x, TB / 2 - 0.02, z], [0.09, TB - 0.04, 0.045], "#E2C69A"); } bx(m, "wood", [x, TB - 0.08, -0.04], [0.045, 0.09, 2.3], "#DCBE90"); } bx(m, "wood", [0, TB - 0.08, 1.2], [9.6, 0.095, 0.04], "#E6CC9F"); bx(m, "wood", [0, 0.2, 1.14], [9.4, 0.09, 0.04], "#D9BC8E"); for (let i = 0; i < 26; i++) m.cyl("alu", [-4.6 + i * 0.36, TB - 0.08, 1.222], 0.006, 0.004, "#8D949C", { seg: 8, r: [Math.PI / 2, 0, 0] }); for (let i = 0; i < 7; i++) { m.sph("vinyl", [-3.4 + i * 1.15, 0.09, 1.34], [0.2, 0.09, 0.13], i % 2 ? "#B5552B" : "#2A2F38", { seg: 12 }); } });
    return [g, a, b, ...w, top, tb];
  }, []);
  return <>{o.map((q, i) => <primitive key={i} object={q} />)}</>;
};

// ── what stands on the stage floor ─────────────────────────────────────────────────────────────────────────────────────────────────
const fanBody = (m) => {   // a wind machine: a drum cage on a tubular cart, motor, belt guard
  for (const z of [-0.24, 0, 0.24]) m.add("iron", new THREE.TorusGeometry(0.98, 0.028, 8, 40), Lm([0, 0, z]), "#E2A72B", {}); m.add("iron", new THREE.CylinderGeometry(1.0, 1.0, 0.36, 40, 1, true), Lm([0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), "#C98F1E", {});
  for (const z of [-0.26, 0.26]) { for (let i = 1; i <= 8; i++) m.add("alu", new THREE.TorusGeometry(0.115 * i, 0.006, 5, 40), Lm([0, 0, z + Math.sign(z) * 0.05 * (1 - (i / 8.5) ** 2)]), "#C7CED7", {}); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; bar(m, "alu", [Math.cos(a) * 0.1, Math.sin(a) * 0.1, z + Math.sign(z) * 0.05], [Math.cos(a) * 0.98, Math.sin(a) * 0.98, z], 0.007, "#C7CED7", 5); } }
  m.add("iron", new THREE.CylinderGeometry(0.17, 0.17, 0.5, 20), Lm([0, 0, -0.38], [1, 1, 1], [Math.PI / 2, 0, 0]), "#39424F", {}); for (const s of [-1, 1]) { bar(m, "iron", [s * 1.02, 0, 0], [s * 1.02, -1.55, 0], 0.035, "#2A3038"); bar(m, "iron", [s * 1.02, -1.55, -0.6], [s * 1.02, -1.55, 0.6], 0.035, "#2A3038"); bar(m, "iron", [s * 1.02, -0.6, 0], [s * 1.02, -1.55, 0.55], 0.024, "#2A3038"); for (const z of [-0.6, 0.6]) m.add("rubber", new THREE.CylinderGeometry(0.11, 0.11, 0.07, 18), Lm([s * 1.02, -1.66, z], [1, 1, 1], [0, 0, Math.PI / 2]), "#14171B", {}); } bar(m, "iron", [-1.02, -1.55, 0], [1.02, -1.55, 0], 0.03, "#2A3038");
};
const bladeG = () => { const g = built((m) => { for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5; m.add("wood", new THREE.BoxGeometry(0.78, 0.2, 0.022, 6, 1, 1), new THREE.Matrix4().makeRotationZ(a).multiply(Lm([0.49, 0, 0], [1, 1, 1], [0.5, 0, 0])), "#D9B27A", {}); m.add("rubber", new THREE.BoxGeometry(0.09, 0.2, 0.026), new THREE.Matrix4().makeRotationZ(a).multiply(Lm([0.84, 0, 0], [1, 1, 1], [0.5, 0, 0])), "#B5342B", {}); } m.add("alu", new THREE.CylinderGeometry(0.11, 0.11, 0.12, 20), Lm([0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), "#8D97A3", {}); }); return g; };
const FANS = [[-3.45, 2.75, -9.1, 0.42], [3.75, 3.15, -9.2, -0.45]];
const Fan = ({ p, ry, f }) => { const [a, b] = useMemo(() => [built((m) => { fanBody(m); }), bladeG()], []); const st = useMemo(() => built((m) => { truss(m, 0, p[1] - 1.75, -0.0, 0, "x", 0.01); for (const x of [-0.95, 0.95]) for (const z of [-0.5, 0.5]) bar(m, "alu", [x, 0, z], [x, p[1] - 1.78, z], 0.035, "#AEB7C2"); for (const y of [0.1, 0.75, p[1] - 1.8]) { for (const z of [-0.5, 0.5]) bar(m, "alu", [-0.95, y, z], [0.95, y, z], 0.028, "#AEB7C2"); for (const x of [-0.95, 0.95]) bar(m, "alu", [x, y, -0.5], [x, y, 0.5], 0.028, "#AEB7C2"); } for (const z of [-0.5, 0.5]) bar(m, "alu", [-0.95, 0.1, z], [0.95, p[1] - 1.8, z], 0.022, "#AEB7C2"); bx(m, "ply", [0, p[1] - 1.76, 0], [2.3, 0.03, 1.5], "#D8B98C"); }), []);
  return <group position={[p[0], 0, p[2]]} rotation={[0, ry, 0]}><primitive object={st} /><group position={[0, p[1], 0]}><primitive object={a} /><group rotation={[0, 0, f * 0.83]}><primitive object={b} /></group></group></group>; };
const PLAT = 5.9;   // deck height of the riggers' tower
const matTex = () => canvasTex("d49_mat", 1024, 256, (c, w, h) => { c.fillStyle = "#1F4E94"; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,0.05)" : "rgba(5,16,40,0.09)"; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 10 + 40 * rnd(i), 2); } c.strokeStyle = "#143566"; c.lineWidth = 8; c.strokeRect(12, 12, w - 24, h - 24); c.setLineDash([12, 8]); c.strokeStyle = "#8FB1DE"; c.lineWidth = 3; c.strokeRect(24, 24, w - 48, h - 48); c.setLineDash([]); txt(c, "STUNT PADS", w / 2, 160, 92, { w: 800, color: "#E6EEF9" }); });
const Floor = () => {
  const o = useMemo(() => {
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(32, 26), (() => { const m = T("concrete_floor_worn_001", 1, { color: "#7C8796", rough: 0.75, env: 0.7, _: "stg" }).clone(); for (const k of ["map", "normalMap", "roughnessMap"]) { const t = m[k].clone(); t.repeat.set(9, 7.3); t.needsUpdate = true; m[k] = t; } return m; })()); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -5); fl.receiveShadow = true;
    const mt = matTex(), side = new THREE.MeshStandardMaterial({ map: mt, roughness: 0.55 }), pads = new THREE.Group(); [[-4.1, 0.2, -11.4, 0.12, 0], [-4.05, 0.62, -11.45, 0.05, 0], [-4.2, 1.04, -11.35, 0.18, 0], [4.5, 0.2, -11.5, -0.2, 0], [4.55, 0.62, -11.5, -0.12, 0], [-2.0, 1.12, -12.9, 0, 1]].forEach(([x, y, z, ry, up]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.4, 1.4), side); m.position.set(x, y, z); m.rotation.set(up ? -1.32 : 0, ry, 0); if (up) m.position.y = 0.72; m.castShadow = m.receiveShadow = true; pads.add(m); });
    const g = built((m) => {
      // the camera jib: a weighted dolly, a long lattice arm, a camera at its head looking at the wire work
      const B = [4.7, 1.5, -6.6], H = [1.95, 6.35, -5.4], Tq = [6.0, -0.55, -7.15], d = (t) => [lerp(B[0], H[0], t), lerp(B[1], H[1], t), lerp(B[2], H[2], t)], bk = (t) => [lerp(B[0], Tq[0], t), lerp(B[1], Tq[1] + 0.2, t), lerp(B[2], Tq[2], t)];
      rbox(m, "iron", [4.7, 0.42, -6.6], [1.1, 0.3, 1.5], "#2B323C", { rad: 0.04 }); for (const x of [-0.5, 0.5]) for (const z of [-0.6, 0.6]) m.add("rubber", new THREE.CylinderGeometry(0.2, 0.2, 0.14, 20), Lm([4.7 + x, 0.2, -6.6 + z], [1, 1, 1], [0, 0, Math.PI / 2]), "#14171B", {}); m.cyl("alu", [4.7, 1.0, -6.6], 0.09, 1.0, "#B8C0CA", { seg: 16 });
      const off = [[0, 0.13, 0], [0, -0.13, 0.11], [0, -0.13, -0.11]]; for (const q of off) bar(m, "alu", d(0).map((v, i) => v + q[i]), d(1).map((v, i) => v + q[i] * 0.5), 0.022, "#D5DBE3"); for (let i = 0; i < 16; i++) { const a = d(i / 16), b = d((i + 1) / 16), s = 1 - 0.5 * (i / 16); bar(m, "alu", a.map((v, k) => v + off[0][k] * s), b.map((v, k) => v + off[1][k] * s), 0.01, "#C3CAD3", 5); bar(m, "alu", a.map((v, k) => v + off[0][k] * s), b.map((v, k) => v + off[2][k] * s), 0.01, "#C3CAD3", 5); bar(m, "alu", a.map((v, k) => v + off[1][k] * s), b.map((v, k) => v + off[2][k] * s), 0.01, "#C3CAD3", 5); }
      bar(m, "alu", d(0), bk(0.62), 0.04, "#C3CAD3"); const w = bk(0.6); for (let i = 0; i < 4; i++) m.add("iron", new THREE.CylinderGeometry(0.24, 0.24, 0.07, 24), Lm([w[0] + i * 0.05, w[1], w[2] - i * 0.03], [1, 1, 1], [0, 0.4, Math.PI / 2]), "#22272E", {});
      m.st.push(m.M); m.M = m.M.clone().multiply(Lm(H, [1, 1, 1], [0, 0.35, 0])); bar(m, "iron", [0, 0, 0], [0, -0.28, 0], 0.03, "#2A3038"); rbox(m, "iron", [0, -0.42, 0.0], [0.2, 0.22, 0.42], "#1B1F26", { rad: 0.02 }); m.add("iron", new THREE.CylinderGeometry(0.07, 0.065, 0.24, 20), Lm([-0.02, -0.42, 0.32], [1, 1, 1], [Math.PI / 2, 0, 0]), "#12151A", {}); rbox(m, "iron", [0, -0.35, 0.5], [0.3, 0.012, 0.14], "#14171B", { rad: 0.004 }); rbox(m, "iron", [0.13, -0.4, -0.12], [0.03, 0.14, 0.2], "#2C333D", { rad: 0.01 }); m.box("lamp", [0.148, -0.4, -0.12], [0.004, 0.1, 0.16], "#5FAF7E", {}); m.M = m.st.pop();
      { const X = [-5.0, -2.5], Z = [-12.2, -10.7], Y = PLAT; for (const x of X) for (const z of Z) { bar(m, "alu", [x, 0.05, z], [x, Y + 1.12, z], 0.032, "#B7BEC8"); bx(m, "ply", [x, 0.02, z], [0.4, 0.04, 0.4], "#D8B98C"); } for (let i = 0; i <= 3; i++) { const y = 0.25 + (i * (Y - 0.35)) / 3; for (const z of Z) { bar(m, "alu", [X[0], y, z], [X[1], y, z], 0.026, "#B7BEC8"); if (i < 3) bar(m, "alu", [X[i % 2], y, z], [X[1 - (i % 2)], y + (Y - 0.35) / 3, z], 0.022, "#A8B0BA"); } for (const x of X) bar(m, "alu", [x, y, Z[0]], [x, y, Z[1]], 0.026, "#B7BEC8"); }
        for (let i = 0; i < 6; i++) bx(m, "ply", [(X[0] + X[1]) / 2, Y - 0.03, Z[0] + 0.13 + i * 0.25], [2.7, 0.045, 0.235], ["#E2C396", "#D6B484", "#E8CCA2"][i % 3], { uo: [i * 0.3, i * 0.2] }); bx(m, "ply", [(X[0] + X[1]) / 2, Y + 0.07, Z[1] + 0.045], [2.7, 0.15, 0.03], "#D9A62E"); for (const y of [0.55, 1.08]) { for (const z of Z) bar(m, "alu", [X[0], Y + y, z], [X[1], Y + y, z], 0.024, "#D9A62E"); for (const x of X) bar(m, "alu", [x, Y + y, Z[0]], [x, Y + y, Z[1]], 0.024, "#D9A62E"); }
        rbox(m, "iron", [-3.75, Y + 0.3, -11.85], [0.5, 0.5, 0.4], "#2B323C", { rad: 0.03 }); m.add("iron", new THREE.CylinderGeometry(0.16, 0.16, 0.5, 20), Lm([-3.75, Y + 0.62, -11.85], [1, 1, 1], [0, 0, Math.PI / 2]), "#8E98A5", {}); }
      // cables across the floor, a yellow cable ramp, sandbags, road cases, tape marks
      for (let i = 0; i < 6; i++) m.add("rubber", tube([[-6 + i * 0.1, 0.02, 2], [-5.6 + i * 0.13, 0.02, -3 - i * 0.2], [-5.0 + i * 0.2, 0.02, -8], [-4.2 + i * 0.25, 0.02, -10.2], [1.5, 0.02, -11.0 - i * 0.12], [5.5, 0.02, -10.6 + i * 0.1]], 0.017, 90, 6), Lm([0, 0, 0]), i === 2 ? "#B5342B" : i === 4 ? "#2E5F9E" : "#15181D", {});
      for (let i = 0; i < 4; i++) rbox(m, "rubber", [-1.2 + i * 0.92, 0.035, -11.2], [0.9, 0.06, 0.5], i % 2 ? "#D9A62E" : "#1C2026", { rad: 0.02 });
      for (const [x, z, s, c] of [[-5.6, -10.4, 1, "#23364F"], [-5.7, -9.4, 0.9, "#2A2F38"], [6.2, -9.8, 1, "#23364F"]]) { rbox(m, "vinyl", [x, 0.52 * s, z], [1.2, 0.9 * s, 0.75], c, { rad: 0.02 }); for (const a of [-0.6, 0.6]) for (const b of [-0.375, 0.375]) bar(m, "alu", [x + a, 0.08, z + b], [x + a, 0.96 * s, z + b], 0.018, "#C0C7D0"); for (const y of [0.09, 0.96 * s]) for (const b of [-0.375, 0.375]) bar(m, "alu", [x - 0.6, y, z + b], [x + 0.6, y, z + b], 0.018, "#C0C7D0"); }
    });
    return [fl, pads, g];
  }, []);
  return <>{o.map((q, i) => <primitive key={i} object={q} />)}</>;
};
const Crew = () => {
  const B = usePeople();
  const o = useMemo(() => { if (!B) return null; const blk = { top: "#2A3648", legs: "#30363F" }; const g = new THREE.Group(), put = (k, x, z, ry, s, dye, y = 0) => { const p = person(B, k, dye); p.position.set(x, y + 0.004, z); p.rotation.y = Math.PI + ry; p.scale.setScalar(s); g.add(p); const e = B[k].meta[0].head, hs = built((m) => { m.add("rubber", new THREE.TorusGeometry(0.098, 0.009, 6, 20, Math.PI), Lm([e[0], e[1] + 0.075, e[2] + 0.0], [1, 1.15, 1]), "#0F1115", {}); for (const sx of [-1, 1]) m.sph("rubber", [e[0] + sx * 0.095, e[1] + 0.07, e[2]], [0.022, 0.042, 0.036], "#14161B", { seg: 12 }); }); p.add(hs); };
    put("crewA", -4.25, -11.25, -0.45, 1.02, blk, PLAT); put("crewB", -3.1, -11.05, -0.3, 1.0, { top: "#3E4A5C", legs: "#2B3038" }, PLAT); put("crewB", -1.6, -10.6, 0.05, 1.0, { top: "#33414F", legs: "#24282F" }); put("crewC", 2.35, -10.3, 0.22, 1.01, { top: "#33302E", legs: "#384150" }); put("crewA", 3.0, -11.0, 0.1, 0.98, { top: "#4A5566", legs: "#2A2E36" }); return g; }, [B]);
  return o && <primitive object={o} />;
};

// ── air: a burst of dust where the performer left the avenue, script pages blown up through the set ───────────────────────────────────
const Dust = ({ f }) => {
  const N = 34, o = useMemo(() => { const t = canvasTex("d49_puff", 256, 256, (c, w, h) => { for (let i = 0; i < 46; i++) { const a = rnd(i * 3) * 6.283, r = 70 * Math.sqrt(rnd(i * 5)), x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, R = 24 + 34 * rnd(i * 7), g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(255,255,255,${0.05 + 0.06 * rnd(i)})`); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); } }); return Array.from({ length: N }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, color: "#D9D3C4", transparent: true, depthWrite: false })); m.userData.noShadow = true; m.renderOrder = 3; return m; }); }, []);
  const s = (f - S0 + 5) / 30;
  return <>{o.map((m, i) => { const r = (k) => rnd(i * 13.1 + k * 5.7), a = r(1) * 6.283, v = 0.5 + 1.1 * r(2), k = 1 - Math.exp(-2.2 * s), life = clamp01(1 - s / (1.5 + 1.3 * r(3))); m.material.opacity = 0.62 * life * Math.min(1, s * 9) * (0.5 + 0.5 * r(4)); m.visible = m.material.opacity > 0.004; const z = 0.28 + 0.9 * k + 0.35 * r(6);
    return <primitive key={i} object={m} position={[Math.cos(a) * v * k * 0.55, TB + 0.06 + 0.16 * r(5) + (0.25 + 0.75 * r(7)) * k * 0.9, 0.05 + Math.sin(a) * v * k * 0.75]} scale={[z, z * 0.8, 1]} rotation={[0, 0, r(8) * 6 + s * (r(9) - 0.5)]} />; })}</>;
};
const pageTex = () => canvasTex("d49_page", 1024, 1330, (c, w, h) => { c.fillStyle = "#F6F2E7"; c.fillRect(0, 0, w, h); txt(c, "CALL SHEET", w / 2, 150, 92, { w: 800, color: "#1B2432" }); c.fillStyle = "#1B2432"; c.fillRect(80, 190, w - 160, 6); [["STAGE", "MINIATURE CITY"], ["UNIT", "STUNTS AND WIRES"], ["SET", "GREEN SCREEN"], ["WARDROBE", "MOTION SUIT"], ["RIGGING", "TWO WIRES, ONE SPREADER"], ["WIND", "BOTH MACHINES"], ["CAMERA", "CRANE, RISING"], ["LIGHTS", "FULL GRID"], ["PROPS", "SLATE ON POLE"], ["SAFETY", "PADS CHECKED"]].forEach(([a, b], i) => { txt(c, a, 90, 290 + i * 96, 40, { w: 700, color: "#5A6578", align: "left" }); txt(c, b, 380, 290 + i * 96, 46, { w: 700, color: "#1B2432", align: "left" }); }); });
const Pages = ({ f }) => {
  const N = 18, o = useMemo(() => { const g = new THREE.PlaneGeometry(0.216, 0.28, 8, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.9 * x * x + 0.35 * x * y + 0.02 * Math.sin(y * 20)); } g.computeVertexNormals(); const M = Array.from({ length: N }, () => new THREE.Matrix4()); return [inst(g, new THREE.MeshStandardMaterial({ map: pageTex(), side: THREE.FrontSide, roughness: 0.85, emissive: "#FFFFFF", emissiveMap: pageTex(), emissiveIntensity: 0.3 }), M), inst(g, new THREE.MeshStandardMaterial({ color: "#EFEADD", side: THREE.BackSide, roughness: 0.88, emissive: "#EFEADD", emissiveIntensity: 0.28 }), M)]; }, []);   // printed on one side, blank behind
  const s = (f - S0) / 30 + 0.35; for (let i = 0; i < N; i++) { const r = (k) => rnd(i * 7.3 + k * 3.9), sd = i % 2 ? 1 : -1, x = sd * Math.max(1.25, 3.6 - 1.1 * s * (0.5 + r(1)) + (r(2) - 0.5) * 1.8 + 0.2 * Math.sin(s * 3 + i)), y = 0.9 + 4.6 * r(3) + s * (0.55 + 0.9 * r(4)) + 0.12 * Math.sin(s * 4 + i * 2), z = -6.2 + 6.0 * r(5) + 0.3 * s; const PM = Lm([x, y, z], [1, 1, 1], [r(6) * 6 + s * (1.4 + 2 * r(7)), r(8) * 6 + s * 1.7, r(9) * 6 + s * 1.1]); o[0].setMatrixAt(i, PM); o[1].setMatrixAt(i, PM); } o.forEach((q) => (q.instanceMatrix.needsUpdate = true));
  return <><primitive object={o[0]} /><primitive object={o[1]} /></>;
};

// ── the slate ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const SW = 0.31, SH = 0.205;
const slateTex = () => canvasTex("d49_slate", 2480, 1640, (c, w, h) => {
  c.fillStyle = "#F3F5F6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5) * h, l = 160 + 420 * rnd(i * 7); c.save(); c.translate(x, y); c.rotate(-0.25 + 0.5 * rnd(i)); c.fillStyle = `rgba(60,78,104,${0.012 + 0.03 * rnd(i * 9)})`; c.fillRect(0, 0, l, 14 + 46 * rnd(i * 11)); c.restore(); }   // the ghosts of wiped marker
  const INK = "#0C1A2E"; c.strokeStyle = INK; c.lineWidth = 16; c.strokeRect(52, 46, w - 104, h - 92); c.lineWidth = 10; c.beginPath(); c.moveTo(52, 236); c.lineTo(w - 52, 236); c.moveTo(52, 1300); c.lineTo(w - 52, 1300); c.moveTo(840, 1300); c.lineTo(840, h - 46); c.moveTo(1640, 1300); c.lineTo(1640, h - 46); c.stroke();
  txt(c, "PRODUCTION", w / 2, 188, 128, { w: 800, color: INK, track: 22 });
  let px = 860; c.font = `800 ${px}px ${FIG}`; px = Math.min(px, (px * (w - 330)) / c.measureText("$650M").width); txt(c, "$650M", w / 2, 286 + px * 0.7 + (680 - px * 0.7) / 2 - 18, px, { w: 800, color: INK });
  txt(c, "FORBES EST.", w / 2, 1240, 272, { w: 800, color: "#0B57B7", track: 8 });
  [["SCENE", "CITY", 446], ["UNIT", "STUNTS", 1240], ["SOUND", "MOS", 2030]].forEach(([a, b, x]) => { txt(c, a, x, 1386, 62, { w: 700, color: "#4C5A70" }); txt(c, b, x, 1536, 150, { w: 800, color: INK }); });
});
const stickTex = (up) => canvasTex("d49_stick" + up, 2048, 224, (c, w, h) => { c.fillStyle = "#F2F2EE"; c.fillRect(0, 0, w, h); c.fillStyle = "#121418"; for (let i = -2; i < 12; i++) { const x = i * 220, s = up ? 150 : -150; c.beginPath(); c.moveTo(x, h); c.lineTo(x + 110, h); c.lineTo(x + 110 + s, 0); c.lineTo(x + s, 0); c.closePath(); c.fill(); } for (let i = 0; i < 260; i++) { c.fillStyle = i % 3 ? "rgba(90,70,45,0.18)" : "rgba(255,255,255,0.2)"; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 20 + 90 * rnd(i), 2); } });
const Slate = ({ f }) => {
  const o = useMemo(() => {
    const face = new THREE.MeshPhysicalMaterial({ map: slateTex(), roughness: 0.32, clearcoat: 0.35, clearcoatRoughness: 0.25, envMapIntensity: 0.35, emissive: "#FFFFFF", emissiveMap: slateTex(), emissiveIntensity: 0.26 }), edge = new THREE.MeshPhysicalMaterial({ color: "#DDE6EA", roughness: 0.25, clearcoat: 0.5 }), bd = new THREE.Mesh(new THREE.BoxGeometry(SW, SH, 0.006), [edge, edge, edge, edge, face, edge]), mk = (up) => { const w = new THREE.MeshStandardMaterial({ color: "#C9A977", roughness: 0.7 }), p = new THREE.MeshStandardMaterial({ map: stickTex(up), roughness: 0.5, emissive: "#FFFFFF", emissiveMap: stickTex(up), emissiveIntensity: 0.2 }); return new THREE.Mesh(new THREE.BoxGeometry(SW, 0.034, 0.013), [w, w, w, w, p, w]); };
    const lo = mk(0), up = mk(1); lo.position.set(0, SH / 2 + 0.017, 0.0036); up.position.set(SW / 2, 0.0175, 0); for (const q of [bd, lo, up]) q.castShadow = q.receiveShadow = true;
    const hw = built((m) => { m.add("alu", new THREE.CylinderGeometry(0.0095, 0.0095, 0.004, 24), Lm([-SW / 2 + 0.013, SH / 2 + 0.034, 0.0125], [1, 1, 1], [Math.PI / 2, 0, 0]), "#D5DAE0", {}); bx(m, "alu", [-SW / 2 + 0.013, SH / 2 + 0.017, 0.0113], [0.017, 0.03, 0.0022], "#C3C9D1"); for (const x of [-0.12, 0.0, 0.12]) m.add("alu", new THREE.CylinderGeometry(0.0034, 0.0034, 0.0016, 16), Lm([x, SH / 2 + 0.006, 0.0108], [1, 1, 1], [Math.PI / 2, 0, 0]), "#A9B1BB", {}); for (const [x, y] of [[-1, -1], [1, -1]]) m.add("alu", new THREE.CylinderGeometry(0.004, 0.004, 0.002, 16), Lm([x * (SW / 2 - 0.0085), y * (SH / 2 - 0.0085), 0.0035], [1, 1, 1], [Math.PI / 2, 0, 0]), "#9AA3AE", {});
      // the pole it rides on: a grip clamp under the board, a black tube going down out of the picture
      rbox(m, "iron", [0, -SH / 2 - 0.006, 0], [0.09, 0.03, 0.026], "#2B313A", { rad: 0.004 }); m.add("alu", new THREE.CylinderGeometry(0.0055, 0.0055, 0.05, 14), Lm([0.028, -SH / 2 - 0.006, 0.02], [1, 1, 1], [Math.PI / 2, 0, 0]), "#C0C7D0", {}); m.cyl("iron", [0, -SH / 2 - 0.62, 0], 0.0125, 1.2, "#1A1E25", { seg: 20 }); m.cyl("rubber", [0, -SH / 2 - 0.075, 0], 0.0165, 0.07, "#0F1216", { seg: 20 }); });
    return { bd, lo, up, hw };
  }, []);
  const k = poseAt(SHOTS(), O, f), M = camMatrix(k), in0 = HIT - Math.round(L * 0.16), t = clamp01((f - in0) / (HIT + 1 - in0)), e = 1 - Math.pow(1 - t, 3), sway = (f - S0) / 30;
  const D = 0.78, y = lerp(-0.70, -0.142, e) + 0.0016 * Math.sin(sway * 3.1), x = -0.018 + 0.003 * Math.sin(sway * 2.0 + 1), open = 0.5 * (1 - sm(clamp01((f - (HIT - 4)) / 4))) + (f > HIT ? 0.05 * Math.exp(-(f - HIT) * 0.9) * Math.abs(Math.sin((f - HIT) * 1.4)) : 0);
  const L2 = M.multiply(Lm([x, y, -D], [1, 1, 1], [-0.05 - 0.12 * (1 - e), 0.05, -0.028 + 0.05 * (1 - e)]));
  if (t <= 0) return null;
  return <group matrixAutoUpdate={false} matrix={L2}><primitive object={o.bd} /><primitive object={o.lo} /><primitive object={o.hw} /><group position={[-SW / 2 + 0.013, SH / 2 + 0.034, 0.0036]} rotation={[0, 0, open]}><group position={[-0.013, 0, 0]}><primitive object={o.up} /></group></group></group>;
};

// the performer's flight: a hard pull off the street, then a long float that ends climbing out of the top of the picture
const flight = (f) => { const u = (f - S0) / L; return { y: 1.72 + 4.32 * (0.72 * (1 - Math.pow(1 - clamp01(u), 2.1)) + 0.28 * u * u) + 0.66 * u * u * Math.max(0, u) + 0.05 * Math.pow(Math.max(0, u), 8) + 0.012 * Math.sin(u * 9), t: clamp01(0.20 + u / 0.62), yaw: Math.PI + 0.42 - 0.26 * u, roll: 0.07 - 0.13 * sm(u), x: 0.06 + 0.08 * Math.sin(u * 2.2) }; };
const env = envRoom([[[0, 0, -12], [26, 16, 0.4], "#1E9A48", 0.75], [[-13, 0, 0], [0.4, 16, 24], "#17803C", 0.5], [[13, 0, 0], [0.4, 16, 24], "#17803C", 0.42], [[0, 9, -4], [18, 0.4, 3], "#FFF7E8", 7], [[0, 9, 3], [18, 0.4, 2], "#FFF7E8", 5], [[-9, 7, 7], [5, 5, 0.4], "#F2F6FF", 6], [[0, -7, 0], [26, 0.4, 24], "#2A3340", 0.6], [[0, 2, 12], [26, 16, 0.4], "#0E1420", 0.8]]);
export const ST = {
  id: "stage", origin: O, from: S0 - 8, to: E0 + 8,
  light: { target: [0, 3.2, -2.0], shadowBox: 8.5, keyPos: [-8, 15, 11], keyI: 3.1, keyColor: "#FFF3E2", fillI: 0.95, rim: [5, 9, -12], rimI: 2.0 },
  shots: SHOTS,
  Scene: ({ f }) => { const p = flight(f); return (
    <group>
      <D48Redraw /><Air id="stage" f={f} from={S0} to={E0} fog="#1C4A34" density={0.009} sky="#0C1218" envI={0.55} envScene={env} />
      <Cyc /><Grid /><Floor /><Mini /><Crew />{FANS.map((q, i) => <Fan key={i} p={q} ry={q[3]} f={f} />)}
      <Performer t={p.t} at={[p.x, p.y, 0]} yaw={p.yaw} roll={p.roll} tops={[[-0.4, 13.95, -0.4], [0.4, 13.95, -0.4]]} />
      <Shafts /><Dust f={f} /><Pages f={f} /><Slate f={f} />
    </group>); },
  sfx: () => [{ s: "n49_fan", at: S0, dur: L, vol: 0.573 }, { s: "n49_slate", at: HIT, dur: 14, vol: 0.398 }],   // the wind machines; the sticks close on "$650 million"
};
