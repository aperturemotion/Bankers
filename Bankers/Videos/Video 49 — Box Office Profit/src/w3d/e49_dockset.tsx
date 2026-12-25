// @ts-nocheck
// ★ V49 builder E — THE COLD FREIGHT DOCK: an open concrete platform with a notch the receiving truck has backed into, a row of open box trucks along its far edge,
//   sodium lamps on posts, canopy steel, levellers, bumpers, worn yellow paint, puddles, a powered roller conveyor, a second line of cases behind, a slanted packing
//   bench, a yard in fog. Local metres, y up, platform top y = 0; the conveyor runs along +x; the camera looks from +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Batch, T, TN, S, Glo, canvasTex, cap, rnd, Halo, Blob, mUV, mat4, instanced, softT, sm, mix } from "./e49_kit";
import { Case, OpenCase, CS } from "./e49_case";
import { Truck, TR, truckMats } from "./e49_truck";
import { CY, XT, BED, caseX } from "./e49_dockcam";

export const FOGC = "#8AA3BC";
const BT = Math.atan2(0.46, 0.42);   // the packing bench's slope
const EDGE = -8.3, NOTCH = -1.95, YARD = -0.72;
export const BAYS = [-1.9, 1.75, 5.4, 9.05, 12.7];
const POSTS = [-0.08, 3.58, 7.22, 10.9, 14.5];
export const LAMPS = POSTS.map((x) => [x, 2.86, EDGE + 0.62]);

// ── wet concrete: puddles from smooth world noise; the paint and the dry patches keep their grain ─────────────────────────────
const wet = (m, k = 1) => {
  const q = m.clone(); q.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp49;").replace("#include <project_vertex>", "#include <project_vertex>\nvWp49 = position;");
    const N = `varying vec3 vWp49; float h49(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
      float n49(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h49(i), h49(i + vec2(1,0)), f.x), mix(h49(i + vec2(0,1)), h49(i + vec2(1,1)), f.x), f.y); }
      float pud49(){ vec2 p = vWp49.xz; float v = 0.6 * n49(p * 0.75 + 3.1) + 0.28 * n49(p * 1.9) + 0.12 * n49(p * 5.3); return smoothstep(0.50, 0.585, v) * float(${k.toFixed(2)}); }`;
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + N)
      .replace("#include <map_fragment>", "#include <map_fragment>\n float pd49 = pud49(); float damp49 = smoothstep(0.36, 0.55, 0.6 * n49(vWp49.xz * 0.75 + 3.1) + 0.28 * n49(vWp49.xz * 1.9) + 0.12 * n49(vWp49.xz * 5.3)); diffuseColor.rgb *= mix(1.0, 0.56, max(pd49, 0.8 * damp49));")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(mix(roughnessFactor, roughnessFactor * 0.62, damp49), 0.045, pd49);")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n normal = normalize(mix(normal, nonPerturbedNormal, pd49 * 0.97));");
  }; q.customProgramCacheKey = () => "e49wet" + k; return q;
};
// a strip of dock paint, chipped by wheels
const paintT = (kind) => canvasTex("e49_paint_" + kind, 2048, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); if (kind === "line") { c.fillStyle = "#E3B21C"; c.fillRect(0, 0, w, h); } else for (let i = -2; i < 34; i++) { c.fillStyle = i % 2 ? "#17181B" : "#E3B21C"; c.beginPath(); c.moveTo(i * 64, h); c.lineTo(i * 64 + 64, h); c.lineTo(i * 64 + 64 + 128, 0); c.lineTo(i * 64 + 128, 0); c.fill(); }
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(20,20,22,${0.05 + 0.10 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 60 + 320 * rnd(i * 7), 2 + 16 * rnd(i * 9)); }
  c.globalCompositeOperation = "destination-out"; for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(0,0,0,${0.3 + 0.7 * rnd(i * 2)})`; const r = 1 + 20 * Math.pow(rnd(i * 11), 4), x = rnd(i * 13) * w, y = rnd(i * 17) * h; c.beginPath(); c.ellipse(x, y, r * (1 + 2.5 * rnd(i)), r, 0, 0, 6.3); c.fill(); }
  for (let i = 0; i < 26; i++) { const x = rnd(i * 23) * w, g = c.createLinearGradient(x - 90, 0, x + 90, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, `rgba(0,0,0,${0.35 + 0.5 * rnd(i)})`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - 90, 0, 180, h); }
});
const signT = (k, a, b, bg = "#12305A", fg = "#F2F5F9") => canvasTex("e49_sign_" + k, 1024, 512, (c, w, h) => { c.fillStyle = bg; c.beginPath(); c.roundRect(0, 0, w, h, 34); c.fill(); c.strokeStyle = fg; c.lineWidth = 10; c.beginPath(); c.roundRect(24, 24, w - 48, h - 48, 22); c.stroke(); if (b) { cap(c, a, w / 2, 222, 112, { color: fg, track: 0.05, maxW: w - 130 }); cap(c, b, w / 2, 406, 112, { color: fg, track: 0.05, maxW: w - 130 }); } else cap(c, a, w / 2, h / 2 + 100, 200, { color: fg, track: 0.05, maxW: w - 130 }); for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(150,110,60,${0.12 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 2 + 5 * rnd(i), 20 + 90 * rnd(i * 7)); } });
const prt = (t, o = {}) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, ...o });

let _S = null;
const setGroup = () => {
  if (_S) return _S;
  const conc = T("concrete_floor_worn_001", 2.4, { color: "#B9C2CC", env: 1 }), M = {
    slab: wet(conc), wall: T("concrete_block_wall", 2.2, { color: "#AEB8C4" }), asph: wet(T("asphalt_02", 3, { color: "#9AA6B4" }), 0.9), steel: T("Metal009", 0.6, { color: "#7F8B99", metal: 0.9, rough: 0.7 }), galv: T("Metal009", 0.5, { color: "#C1CBD6", metal: 0.92, rough: 0.6, env: 1.2 }), rubber: S("#141518", 0.95), dia: T("DiamondPlate008A", 0.55, { color: "#9AA5B1", metal: 0.85, rough: 0.8, env: 1.1 }),
    navy: TN("rusty_painted_metal", 1.2, "#1D3F70", { rough: 0.75, metal: 0.2, ns: 0.6 }), beam: TN("rusty_painted_metal", 1.6, "#33507A", { rough: 0.8, metal: 0.2, ns: 0.6 }), deck: TN("box_profile_metal_sheet", 1.3, "#5D7694", { rough: 0.8, metal: 0.4, ns: 1.2 }), yel: TN("rusty_painted_metal", 0.9, "#DDAA1E", { rough: 0.7, ns: 0.5 }), black: S("#17191D", 0.7), lens: Glo("#FFC98A", 2.4), galvD: S("#4A5562", 0.6, 0.6), bench: T("Metal009", 0.45, { color: "#B7C1CC", metal: 0.9, rough: 0.6, env: 1.1 }), wood: T("rough_wood", 0.9, { color: "#C09A6B" }), cone: S("#E0501A", 0.6), white: S("#E8ECF0", 0.6), red: S("#B81C1C", 0.4), hose: S("#0E0F12", 0.7),
    line: new THREE.MeshStandardMaterial({ map: paintT("line"), transparent: true, roughness: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), haz: new THREE.MeshStandardMaterial({ map: paintT("haz"), transparent: true, roughness: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), hazS: new THREE.MeshStandardMaterial({ map: paintT("haz"), roughness: 0.6, alphaTest: 0.2 }),
  }, B = new Batch();
  // the slab with its notch, joints and edges
  B.box("slab", [XT - 0.06 - 5, -0.09, -1.15], [10, 0.18, 14.3 + 0.0]); B.box("slab", [XT - 0.06 + 8, -0.09, (EDGE + NOTCH) / 2], [16, 0.18, NOTCH - EDGE]);
  B.box("wall", [XT - 0.06 + 8, -0.46, NOTCH - 0.09], [16, 0.56, 0.18]); B.box("wall", [XT - 0.15, -0.46, 1.6], [0.18, 0.56, 7.4]); B.box("wall", [4, -0.46, EDGE + 0.09], [32, 0.56, 0.18]); B.box("asph", [4, YARD - 0.05, -20], [90, 0.1, 60]);
  for (const x of [-6.2, -3.6, -1.0]) B.box("black", [x, 0.0012, -1.15], [0.012, 0.0024, 14.2]); for (const z of [-3.9, -6.2]) B.box("black", [4, 0.0012, z], [30, 0.0024, 0.012]);
  B.box("steel", [4, -0.045, EDGE + 0.012], [32, 0.13, 0.05]); B.box("steel", [XT - 0.075, -0.045, 1.6], [0.05, 0.13, 7.3]); B.box("steel", [XT + 8, -0.045, NOTCH - 0.02], [16, 0.13, 0.05]);
  // paint: walkway lines, hazard band along the edges, bay lines
  B.print("line", [XT - 0.06 - 2.5, 0.0035, -2.35], 5, 0.11, [-Math.PI / 2, 0, 0]); B.print("line", [XT + 2.44, 0.0035, -2.35], 5, 0.11, [-Math.PI / 2, 0, 0]); B.print("line", [XT + 7.44, 0.0035, -2.35], 5, 0.11, [-Math.PI / 2, 0, 0]); B.print("line", [XT - 2.56, 0.0035, 1.0], 5, 0.11, [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 5; i++) B.print("haz", [-4.4 + i * 4, 0.0035, EDGE + 0.62], 4, 0.26, [-Math.PI / 2, 0, 0]);
  for (const x of POSTS) for (const s of [-1, 1]) B.print("line", [x + s * 0.34, 0.0035, -5.6], 3.4, 0.10, [-Math.PI / 2, 0, Math.PI / 2]);
  // bays: leveller plates rising to the truck beds, side skirts, bumpers, controls on the posts, chocks
  for (const x of BAYS) { const a = Math.atan2(BED - 0.02, 2.1); B.add("dia", new THREE.BoxGeometry(1.95, 0.03, 2.15), mat4([x, BED / 2 - 0.012, EDGE + 0.72], [a, 0, 0])); for (const s of [-1, 1]) { B.add("hazS", new THREE.PlaneGeometry(2.0, 0.10), mat4([x + s * 0.985, BED / 2 - 0.06, EDGE + 0.72], [0, (s * Math.PI) / 2, 0]).multiply(mat4([0, 0, 0], [0, 0, s * a])), false); }
    B.box("steel", [x, BED - 0.004, EDGE - 0.42], [1.9, 0.02, 0.36]); for (const s of [-1, 1]) { for (let j = 0; j < 4; j++) B.rbox("rubber", [x + s * 0.92, -0.02 - j * 0.115 + 0.12, EDGE - 0.07], [0.26, 0.105, 0.13], 0.014); B.rbox("steel", [x + s * 0.92, -0.03, EDGE - 0.012], [0.32, 0.56, 0.02], 0.004); } }
  // bumpers in the notch, either side of the receiving truck's sill
  for (const z of [-0.95, 0.95]) for (let j = 0; j < 4; j++) B.rbox("rubber", [XT - 0.012, 0.10 - j * 0.115, z], [0.12, 0.105, 0.28], 0.014);
  // lamp posts between the bays, canopy columns and beams
  for (const [x, y, z] of LAMPS) { B.box("steel", [x, 0.014, z - 0.42], [0.3, 0.028, 0.3]); B.rbox("yel", [x, 0.55, z - 0.42], [0.17, 1.1, 0.17], 0.02); B.rbox("beam", [x, 2.1, z - 0.42], [0.11, 4.2, 0.11], 0.012); for (let i = 0; i < 4; i++) B.box("black", [x, 0.2 + i * 0.24, z - 0.42], [0.174, 0.1, 0.174]); B.tube("beam", [[x, 2.94, z - 0.36], [x, 3.10, z - 0.22], [x, 3.11, z - 0.06], [x, 3.0, z]], 0.02, 24, 8); B.cyl("galvD", [x, 2.955, z], 0.055, 0.10, 0.10, [0, 0, 0], 20); B.cyl("galvD", [x, 2.88, z], 0.12, 0.22, 0.07, [0, 0, 0], 28); B.cyl("lens", [x, 2.838, z], 0.165, 0.165, 0.012, [0, 0, 0], 24); B.rbox("galvD", [x, 1.42, z - 0.33], [0.2, 0.28, 0.08], 0.012); B.cyl("red", [x - 0.045, 1.46, z - 0.285], 0.024, 0.024, 0.02, [Math.PI / 2, 0, 0], 16); B.cyl("white", [x + 0.045, 1.46, z - 0.285], 0.024, 0.024, 0.02, [Math.PI / 2, 0, 0], 16); B.rod("galv", [x + 0.04, 1.56, z - 0.35], [x + 0.04, 4.1, z - 0.35], 0.012); }
  for (const z of [EDGE + 0.2, -5.2]) { B.box("beam", [4, 4.30, z], [34, 0.03, 0.18]); B.box("beam", [4, 4.16, z], [34, 0.28, 0.02]); B.box("beam", [4, 4.02, z], [34, 0.03, 0.18]); } for (let i = 0; i < 12; i++) B.box("beam", [-6 + i * 1.9, 4.38, -6], [0.07, 0.14, 7.6]); B.box("deck", [4, 4.48, -6], [36, 0.04, 8.2]);
  // small things that live on a dock: a cone, a fire extinguisher on a post, a coiled hose, a pallet stack
  const coneAt = (x, z) => { B.rbox("black", [x, 0.016, z], [0.34, 0.032, 0.34], 0.01); B.cyl("cone", [x, 0.27, z], 0.028, 0.125, 0.48, [0, 0, 0], 24); B.cyl("white", [x, 0.33, z], 0.064, 0.084, 0.10, [0, 0, 0], 24); }; coneAt(3.05, -4.1); coneAt(6.7, -3.4); coneAt(-0.9, -4.8);
  for (let j = 0; j < 6; j++) { for (let i = 0; i < 6; i++) B.box("wood", [4.55 + i * 0.2, 0.135 + j * 0.142, -4.5], [0.11, 0.02, 1.0]); for (const z of [-0.45, 0, 0.45]) B.box("wood", [5.05, 0.075 + j * 0.142, -4.5 + z], [1.1, 0.10, 0.09]); }
  // the slanted packing bench: a tube frame, a sloping steel shelf with a lip
  const bx = 1.17, bz = -1.52, yF = 0.90, yB = 1.36; for (const sx of [-1, 1]) { B.rod("bench", [bx + sx * 0.27, 0.02, bz + 0.20], [bx + sx * 0.27, yF, bz + 0.20], 0.018); B.rod("bench", [bx + sx * 0.27, 0.02, bz - 0.22], [bx + sx * 0.27, yB, bz - 0.22], 0.018); B.rod("bench", [bx + sx * 0.27, yF, bz + 0.20], [bx + sx * 0.27, yB, bz - 0.22], 0.018); for (const y of [0.2, 0.62]) B.rod("bench", [bx + sx * 0.27, y, bz + 0.20], [bx + sx * 0.27, y, bz - 0.22], 0.014); for (const z of [bz + 0.20, bz - 0.22]) { B.cyl("rubber", [bx + sx * 0.27, 0.012, z], 0.03, 0.034, 0.024, [0, 0, 0], 16); } } for (const y of [0.2, 0.62]) { B.rod("bench", [bx - 0.27, y, bz - 0.22], [bx + 0.27, y, bz - 0.22], 0.014); B.rod("bench", [bx - 0.27, y, bz + 0.20], [bx + 0.27, y, bz + 0.20], 0.014); } B.box("bench", [bx, 0.635, bz], [0.54, 0.012, 0.42]);
  B.add("bench", new THREE.BoxGeometry(0.60, 0.012, 0.64), mat4([bx, (yF + yB) / 2 + 0.024, bz - 0.01 + 0.0], [BT, 0, 0])); B.add("bench", new THREE.BoxGeometry(0.60, 0.07, 0.01), mat4([bx, yF + 0.0, bz + 0.232], [BT, 0, 0])); for (let i = 0; i < 2; i++) B.rbox("c" + "one", [bx - 0.16 + i * 0.32, 0.70, bz], [0.10, 0.12, 0.10], 0.02);
  const g = B.group(M);
  const pr = (t, w, h, p, r = [0, 0, 0], o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), prt(t, o)); m.position.set(...p); m.rotation.set(...r); m.userData.noShadow = true; g.add(m); };
  ["DOCK A", "DOCK B", "DOCK C", "DOCK D", "DOCK E"].forEach((s, i) => { const [x, , z] = LAMPS[i]; pr(signT("d" + i, s, null), 0.62, 0.31, [x, 2.42, z - 0.355]); }); [["CHOCK", "WHEELS"], ["NO", "SMOKING"], ["KEEP", "CLEAR"]].forEach(([a, b], i) => { const [x, , z] = LAMPS[i + 1]; pr(signT("w" + i, a, b, i === 1 ? "#A81E1E" : "#E0B01E", i === 1 ? "#FFFFFF" : "#17181B"), 0.36, 0.18, [x, 2.12, z - 0.355]); });
  return (_S = g);
};

// ── the conveyors ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const conveyor = (x0, x1, y, z, w = 0.62, guides = true, motorAt = null) => {
  const B = new Batch(), L = x1 - x0, cx = (x0 + x1) / 2;
  for (const s of [-1, 1]) { const zz = z + s * (w / 2 + 0.022); B.box("rail", [cx, y - 0.035, zz], [L, 0.13, 0.006]); B.box("rail", [cx, y + 0.031, zz + s * 0.016], [L, 0.006, 0.036]); B.box("rail", [cx, y - 0.10, zz + s * 0.016], [L, 0.006, 0.036]); for (let i = 0; i < L / 0.077; i++) B.cyl("bolt", [x0 + 0.05 + i * 0.077, y - 0.026, zz + s * 0.0065], 0.0085, 0.0085, 0.008, [Math.PI / 2, i, 0], 6);
    for (let x = x0 + 0.35; x < x1; x += 1.28) { B.rbox("leg", [x, (y - 0.1) / 2, zz], [0.05, y - 0.1, 0.05], 0.005); B.box("leg", [x, 0.006, zz], [0.13, 0.012, 0.12]); for (const k of [-1, 1]) B.cyl("bolt", [x + k * 0.045, 0.016, zz], 0.008, 0.008, 0.01, [0, 0, 0], 6); B.rod("leg", [x, y - 0.11, zz], [x + 0.26, y - 0.11 - 0.0, zz], 0.004); B.bar("leg", [x, 0.16, zz], [x + 0.30, y - 0.10, zz], 0.028, 0.012); }
    if (guides) { const gz = z + s * 0.148; B.rod("guide", [x0, y + 0.078, gz], [x1 - 0.02, y + 0.078, gz], 0.011, 14); for (let x = x0 + 0.2; x < x1; x += 0.64) { B.tube("guide", [[x, y + 0.036, zz + s * 0.016], [x, y + 0.078, zz], [x, y + 0.078, gz]], 0.007, 14, 8); B.rbox("bolt", [x, y + 0.04, zz + s * 0.016], [0.04, 0.012, 0.034], 0.003); } } }
  for (let x = x0 + 0.35; x < x1; x += 1.28) B.box("leg", [x, 0.22, z], [0.04, 0.04, w]);
  if (motorAt != null) { B.rbox("motor", [motorAt, y - 0.21, z + w / 2 - 0.04], [0.34, 0.17, 0.2], 0.02, [0, 0, 0], 3); B.cyl("motor", [motorAt + 0.26, y - 0.21, z + w / 2 - 0.04], 0.07, 0.07, 0.2, [0, 0, Math.PI / 2], 24); for (let i = 0; i < 7; i++) B.cyl("motor", [motorAt + 0.19 + i * 0.024, y - 0.21, z + w / 2 - 0.04], 0.079, 0.079, 0.006, [0, 0, Math.PI / 2], 24); B.tube("hose", [[motorAt - 0.17, y - 0.24, z + w / 2 + 0.02], [motorAt - 0.4, y - 0.3, z + w / 2 + 0.03], [motorAt - 0.7, y - 0.16, z + w / 2 + 0.05], [motorAt - 1.4, y - 0.13, z + w / 2 + 0.05]], 0.009, 40, 8); }
  return B;
};
const rollT = () => canvasTex("e49_roll", 256, 512, (c, w, h) => { c.fillStyle = "#C3CBD4"; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,255,255" : "40,48,60"},${0.05 + 0.16 * rnd(i * 3)})`; c.fillRect(0, rnd(i * 5) * h, w, 1 + 2 * rnd(i)); } for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(52,46,40,${0.10 + 0.35 * rnd(i * 7)})`; c.fillRect(rnd(i * 11) * w, rnd(i * 13) * h, 4 + 26 * rnd(i), 10 + 70 * rnd(i * 17)); } c.fillStyle = "rgba(24,26,30,0.55)"; c.fillRect(w * 0.44, 0, 10, h); });
export const Rollers = ({ x0, x1, y, z, w = 0.62, r = 0.0245, pitch = 0.077, spin }) => {
  const o = useMemo(() => { const g = new THREE.CylinderGeometry(r, r, w, 20, 1); g.rotateX(Math.PI / 2); const m = new THREE.MeshStandardMaterial({ map: rollT(), metalness: 0.88, roughness: 0.34, envMapIntensity: 1.4 }); const n = Math.floor((x1 - x0 - 0.06) / pitch); const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.userData.n = n; return im; }, []);
  const q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < o.userData.n; i++) { e.set(0, 0, -spin + rnd(i * 7 + 1) * 6.28); q.setFromEuler(e); o.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x0 + 0.05 + i * pitch, y - r, z), q, one)); }
  o.instanceMatrix.needsUpdate = true; return <primitive object={o} />;
};
const CONV = {}; const convM = () => (CONV.m ??= { rail: TN("rusty_painted_metal", 0.8, "#23568F", { rough: 0.62, metal: 0.25, ns: 0.45 }), bolt: S("#C6CDD5", 0.3, 1), leg: TN("rusty_painted_metal", 0.8, "#1B2F4C", { rough: 0.7, metal: 0.25, ns: 0.5 }), guide: T("Metal009", 0.3, { color: "#DCE3EA", metal: 0.95, rough: 0.45, env: 1.4 }), motor: TN("rusty_painted_metal", 0.5, "#4C5F78", { rough: 0.6, metal: 0.2, ns: 0.4 }), hose: S("#0E0F12", 0.7) });

// ── mist: soft noise sheets, always in one fixed order, drifting with f ──────────────────────────────────────────────────────
const mistT = (sd) => canvasTex("e49_mist" + sd, 1024, 512, (c, w, h) => {
  const G = 48, val = (x, y, k) => rnd(((x % k) + k) % k * 13.7 + (y * 71.3) + sd * 101 + k * 7), im = c.createImageData(w, h);
  const N = (u, v, k, ky) => { const x = u * k, y = v * ky, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b); return (val(i, j, k) * (1 - s) + val(i + 1, j, k) * s) * (1 - t) + (val(i, j + 1, k) * (1 - s) + val(i + 1, j + 1, k) * s) * t; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / w, v = y / h; const n = 0.5 * N(u, v, 5, 4) + 0.27 * N(u, v, 11, 9) + 0.15 * N(u, v, 24, 18) + 0.08 * N(u, v, 48, 40); const e = Math.pow(Math.sin(Math.PI * v), 1.3); const a = Math.max(0, Math.min(1, (n - 0.34) * 2.1)) * e; const o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = 255 * a; }
  c.putImageData(im, 0, 0);
});
export const Mist = ({ p, w, h, sd = 1, k = 0.5, off = 0, rep = 1, color = "#C6D5E4", r = [0, 0, 0], order = 6, edge = true }) => {
  const o = useMemo(() => { const t = mistT(sd).clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(rep, 1); t.needsUpdate = true; const g = new THREE.PlaneGeometry(w, h, 24, 1), a = new Float32Array(g.attributes.position.count * 4).fill(1); for (let i = 0; i < g.attributes.position.count; i++) { const u = g.attributes.uv.getX(i); a[i * 4 + 3] = edge ? Math.min(1, Math.sin(Math.PI * u) * 1.7) : 1; } g.setAttribute("color", new THREE.BufferAttribute(a, 4)); const m = new THREE.MeshBasicMaterial({ map: t, color, transparent: true, depthWrite: false, fog: false, vertexColors: true, toneMapped: false }); const e = new THREE.Mesh(g, m); e.userData.noShadow = true; e.renderOrder = order; return { e, t, m }; }, []);
  o.t.offset.set(off, 0); o.m.opacity = k; return <group position={p} rotation={r}><primitive object={o.e} /></group>;
};
// a lamp's cone of lit fog
const coneT = () => canvasTex("e49_cone", 256, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, half = 0.10 + 0.40 * v, u = (x / w - 0.5) / half; const a = Math.max(0, 1 - u * u) ** 1.6 * Math.pow(1 - v, 1.25) * Math.min(1, v * 22) * (0.55 + 0.45 / (1 + v * 5)); const o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = 255 * a; } c.putImageData(im, 0, 0); });
export const LampGlow = ({ p, k = 1, h = 2.8, w = 2.6, order = 5 }) => { const m = useMemo(() => new THREE.MeshBasicMaterial({ map: coneT(), color: "#FFAE5E", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }), []); m.opacity = 0.62 * k; return <group><mesh position={[p[0], p[1] - 0.03 - h / 2, p[2]]} material={m} renderOrder={order} userData={{ noShadow: true }}><planeGeometry args={[w, h]} /></mesh><Halo p={[p[0], p[1] - 0.05, p[2] + 0.1]} s={3.4} color="#FF9330" k={0.80 * k} order={order} /><Halo p={[p[0], p[1] - 0.05, p[2] + 0.12]} s={0.7} color="#FFE2B8" k={0.9 * k} order={order} /></group>; };

// the dawn behind the yard, and the sheds across it
const dawnT = () => canvasTex("e49_dawn", 2048, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#4A6A8D"); g.addColorStop(0.32, "#6D8CAB"); g.addColorStop(0.62, "#97AEC3"); g.addColorStop(0.75, "#B4C2CD"); g.addColorStop(0.80, FOGC); g.addColorStop(1, FOGC); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const shed = (x, y, ww, hh, col) => { c.fillStyle = col; c.fillRect(x, y, ww, hh); c.fillStyle = "rgba(160,182,204,0.35)"; c.fillRect(x, y, ww, 5); for (let i = 0; i < ww / 46; i++) { c.fillStyle = "rgba(120,146,172,0.35)"; c.fillRect(x + 12 + i * 46, y + hh * 0.42, 28, hh * 0.45); if (i % 3 === 1) { c.fillStyle = "rgba(255,186,106,0.75)"; c.fillRect(x + 22 + i * 46, y + hh * 0.3, 8, 6); } } };
  shed(80, h * 0.69, 520, 120, "#7E98B3"); shed(700, h * 0.665, 640, 150, "#7892AE"); shed(1450, h * 0.70, 500, 110, "#829CB6"); for (const x of [40, 640, 1390, 1990]) { c.fillStyle = "#6E88A5"; c.fillRect(x, h * 0.52, 7, 260); c.fillRect(x - 26, h * 0.52, 60, 9); }
  const f = c.createLinearGradient(0, h * 0.6, 0, h * 0.82); f.addColorStop(0, "rgba(138,163,188,0)"); f.addColorStop(0.7, "rgba(138,163,188,0.72)"); f.addColorStop(1, FOGC); c.fillStyle = f; c.fillRect(0, h * 0.6, w, h * 0.4);
});
// [x behind the sill, y over the bed, z, colour, label]
const LOAD = [[0.62, 0, -0.96, "#1C2026", 0], [0.62, 0.51, -0.97, "#2B5E9E", 2], [0.62, 1.02, -0.965, "#3C444E", 1], [1.30, 0, -0.965, "#C9A227", 1], [1.31, 0.51, -0.96, "#1C2026", 0], [1.98, 0, -0.96, "#2B5E9E", 2], [1.97, 0.51, -0.97, "#8E2A22", 0], [1.98, 1.02, -0.96, "#23282F", 0], [2.66, 0, -0.965, "#3C444E", 1], [2.65, 0.51, -0.96, "#23282F", 2], [3.34, 0, -0.96, "#1C2026", 0], [3.34, 0.51, -0.97, "#2B5E9E", 1], [3.33, 1.02, -0.96, "#C9A227", 0], [4.02, 0, -0.96, "#23282F", 2], [4.02, 0.51, -0.965, "#8E2A22", 1]];
let _st = null; const straps = () => { if (_st) return _st; const B = new Batch(); const run = (k, x0, x1, y, z) => { B.box(k, [XT + (x0 + x1) / 2, BED + y, z], [x1 - x0, 0.05, 0.004]); B.box(k, [XT + x0, BED + y, (z - 1.13) / 2], [0.004, 0.05, Math.abs(z + 1.13)]); B.rbox("track", [XT + x0 + (x1 - x0) * 0.62, BED + y, z + 0.012], [0.12, 0.066, 0.026], 0.006); B.rbox("track", [XT + x0 + (x1 - x0) * 0.62 + 0.03, BED + y + 0.02, z + 0.03], [0.05, 0.1, 0.018], 0.005); };
  run("strapO", 0.27, 1.66, 0.80, -0.835); run("strapB", 1.63, 3.02, 0.80, -0.835); run("strapO", 2.99, 4.36, 0.80, -0.835); run("strapB", 0.27, 0.97, 1.40, -0.835); run("strapO", 1.63, 2.33, 1.40, -0.835); return (_st = B.group(truckMats())); };
export const DockSet = ({ f, n }) => {
  const st = useMemo(() => { const g = new THREE.Group(); g.add(setGroup()); g.add(conveyor(-5.2, 1.60, CY, 0, 0.62, true, 0.62).group(convM())); g.add(conveyor(-5.2, 14, 0.72, -3.25, 0.62, true, 3.4).group(convM())); return g; }, []);
  const dawn = useMemo(() => new THREE.MeshBasicMaterial({ map: dawnT(), fog: false, toneMapped: false }), []);
  const cx = caseX(f), lane = (i) => { const L = 9.6, x = (((i * 1.2 + 3.1 + 2.7 * n) % L) + L) % L; return -1.3 + x; };
  const cols = ["#1C2026", "#2B5E9E", "#3C444E", "#8E2A22", "#1C2026", "#C9A227", "#2B5E9E", "#23282F"];
  return (
    <group>
      <primitive object={st} />
      <mesh position={[8, 5.2, -34]} material={dawn} userData={{ noShadow: true }}><planeGeometry args={[70, 35]} /></mesh>
      <Rollers x0={-5.2} x1={1.62} y={CY} z={0} spin={cx / 0.0245} /><Rollers x0={-5.2} x1={14} y={0.72} z={-3.25} spin={(2.7 * n) / 0.0245} />
      {BAYS.map((x, i) => <Truck key={i} p={[x, BED, EDGE - 0.24]} kind={i % 2} />)}
      <Truck p={[XT, BED, 0]} ry={-Math.PI / 2} kind={2} />
      {cols.map((c, i) => <Case key={i} p={[lane(i), 0.72, -3.25]} col={c} seed={i + 2} lbl={i % 3} />)}
      <Case p={[Math.min(cx - 1.5, 1.22), CY, 0]} col="#23282F" seed={12} lbl={1} /><Case p={[Math.min(cx - 2.5, 0.4), CY, 0]} col="#2B5E9E" seed={13} lbl={0} />
      {/* the load along the truck's far wall: cases stacked and strapped to the E-track */}
      {LOAD.map(([x, y, z, c, l], i) => <Case key={i} p={[XT + x, BED + y, z]} ry={0.03 * (rnd(i * 7) - 0.5)} col={c} seed={20 + i} lbl={l} />)}
      <primitive object={straps()} />
      <OpenCase p={[1.17, 1.13 + 0.024 + 0.0062, -1.53 + 0.0062]} r={[BT, 0, 0]} />
      {[-1.7, 3.0, 5.6].map((x, i) => <Blob key={i} p={[x, 0.004, -3.25]} w={7} d={1.2} k={0.4} />)}<Blob p={[-1.6, 0.004, 0]} w={7.4} d={1.1} k={0.5} /><Blob p={[1.17, 0.004, -1.52]} w={1.2} d={0.9} k={0.4} />
      {LAMPS.map((p, i) => <LampGlow key={i} p={p} order={5} />)}
    </group>
  );
};
