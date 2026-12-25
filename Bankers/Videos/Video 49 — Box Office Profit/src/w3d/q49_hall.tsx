// @ts-nocheck
// ★★ FROZEN COPY for the LAST SCENE only (Timur 2026-12-25: "no matter what, we need to keep the last scene. It's awesome"). Never edit; the hook uses the a49_ files.
// ★ V49 builder A — THE EMPTY AUDITORIUM behind the doors (−z): a raised rear promenade with the standing rail (polished wood, inlaid brass), 27 raked rows of
//   deep red velvet seats (instanced, all empty), aisles with small lamps, side walls with gilt pilasters and boxes, the balcony overhead, a gilded proscenium
//   with red curtains, the big screen with PROFIT? in plain projected capitals, one projector beam with dust, and the penny spinning on the rail.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Mesher, Lm, mats, rb, txt, canvasTex, rnd, P, tx, softTex, smokeTex, addM, Add } from "./q49_kit";
import { HL, COIN, COIN_AT, coinPose, sst } from "./q49_lay";
import { Penny, poseMatrix } from "./q49_coin";

export const screenTex = () => canvasTex("a49_screen", 2048, 1184, (c, w, h) => {
  const g = c.createRadialGradient(w * 0.5, h * 0.46, 60, w / 2, h / 2, w * 0.62); g.addColorStop(0, "#5C86C6"); g.addColorStop(0.45, "#2F5490"); g.addColorStop(1, "#142C58"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const px = 400; c.save(); c.shadowColor = "rgba(190,215,255,0.65)"; c.shadowBlur = 40; txt(c, "PROFIT?", w / 2, h / 2 + px * 0.35, px, { w: 800, color: "#FFFFFF" }); c.restore(); txt(c, "PROFIT?", w / 2, h / 2 + px * 0.35, px, { w: 800, color: "#FFFFFF" });
  for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,255,${0.04 + 0.08 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 7) * h, 1 + 2 * rnd(i * 5), 0, 7); c.fill(); }
});
// one seat, seen mostly from behind: cast-iron standards, a padded velvet back with a wooden rear panel, a tipped-up seat, arm rests
const seatGeo = () => {
  const m = new Mesher(), V = "#FFFFFF";
  const s = new THREE.Shape(); s.moveTo(-0.235, 0); s.lineTo(0.235, 0); s.lineTo(0.235, 0.46); s.quadraticCurveTo(0.225, 0.53, 0.12, 0.555); s.quadraticCurveTo(0, 0.575, -0.12, 0.555); s.quadraticCurveTo(-0.225, 0.53, -0.235, 0.46); s.closePath();
  m.add("velvet", new THREE.ExtrudeGeometry(s, { depth: 0.045, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.022, bevelSegments: 2, curveSegments: 5 }), Lm([0, 0.42, 0.02], [1, 1, 1], [-0.16, 0, 0]), V, { metric: true }); m.box("wood", [0, 0.62, 0.075], [0.34, 0.32, 0.02], "#FFFFFF", { r: [-0.16, 0, 0], metric: true });
  rb(m, "velvet", [0, 0.56, -0.13], [0.45, 0.42, 0.1], "#DDDDDD", { rad: 0.035, r: [-0.28, 0, 0], seg: 1 });
  for (const q of [-1, 1]) { m.box("velvet", [q * 0.27, 0.34, -0.05], [0.035, 0.68, 0.13], "#2A2226", { metric: true });   // the padded standards: matt, so no glare shows between the backs
    m.box("velvet", [q * 0.27, 0.69, -0.09], [0.055, 0.035, 0.32], "#4A3034", { metric: true }); }
  return m;
};
const ROWS = (() => { const L = []; for (let r = 0; r < 27; r++) { const z = -6.2 - r * 0.98, y = HL.floorY(z); for (let i = 0; i < 36; i++) { const x = (i - 17) * 0.565;   // a seat, not a gap, on the lens's axis
    if (Math.abs(Math.abs(x) - 3.6) < 0.72) continue; L.push([x, y, z + 0.0016 * x * x, r]); } } return L; })();
const carpetTex = () => canvasTex("a49_carpet", 1024, 1024, (c, w) => {
  c.fillStyle = "#4A1118"; c.fillRect(0, 0, w, w); c.strokeStyle = "#8A5A22"; c.lineWidth = 9;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = (i + 0.5 * (j % 2)) * 256 + 64, y = j * 256 + 128; for (const ox of [0, -w]) { c.save(); c.translate(x + ox, y); for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.beginPath(); c.ellipse(0, -52, 24, 50, 0, 0, 7); c.stroke(); } c.fillStyle = "#1E2E5A"; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); c.stroke(); c.restore(); } }
  for (let i = 0; i < 26000; i++) { c.fillStyle = i % 2 ? "rgba(0,0,0,0.14)" : "rgba(255,200,170,0.05)"; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * w, 2, 4); }
});
const curtainG = (w, h, n, d) => { const g = new THREE.PlaneGeometry(w, h, n * 8, 6), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, d * Math.sin((x / w) * n * 6.283 + 0.35 * Math.sin(y * 0.9 + x)) + d * 0.35 * Math.sin((x / w) * n * 15.1 + 1.3)); u.setXY(i, x, y); } g.computeVertexNormals(); return g; };
const shell = () => {
  const m = new Mesher(), W = HL.halfW, G = "#FFFFFF", pan = "#8FA0C4", M = { metric: true };
  // floors: the promenade, the step down, the raked floor, two aisles
  m.box("carpetR", [0, -0.05, -3.06], [2 * W, 0.1, 4.6], G, M); m.box("carpetR", [0, -0.35, -5.36], [2 * W, 0.7, 0.06], "#9A9A9A", M);
  { const z0 = -5.3, z1 = -34.7, y0 = HL.floorY(-5.4), y1 = HL.floorY(z1), L = Math.hypot(z1 - z0, y1 - y0), a = Math.atan2(y1 - y0, -(z1 - z0)); m.box("carpetR", [0, (y0 + y1) / 2 - 0.06, (z0 + z1) / 2], [2 * W, 0.12, L], "#2E2628", { r: [a, 0, 0], metric: true }); for (const s of [-1, 1]) m.box("carpetR", [s * 3.6, (y0 + y1) / 2 + 0.012, (z0 + z1) / 2], [1.3, 0.02, L], G, { r: [a, 0, 0], metric: true }); }
  // the back wall with the doorway, the port and a second small port
  for (const s of [-1, 1]) { m.box("plasterB", [s * (W + 1.46) / 2, 2.3, HL.back - 0.06], [W - 1.46, 4.6, 0.12], pan, M); rb(m, "gilt", [s * 1.55, 1.65, HL.back - 0.1], [0.18, 3.3, 0.12], G, { rad: 0.03 }); }
  m.box("plasterB", [0, 3.95, HL.back - 0.06], [2.92, 1.3, 0.12], pan, M); rb(m, "gilt", [0, 3.3, HL.back - 0.1], [3.3, 0.18, 0.12], G, { rad: 0.03 }); for (const x of [HL.port[0], 0.9]) rb(m, "iron", [x, HL.port[1], HL.back - 0.13], [0.46, 0.36, 0.06], G);
  // side walls: dado, panels, gilt pilasters, sconces, boxes with gilt fronts
  for (const s of [-1, 1]) { m.box("plasterB", [s * (W + 0.1), 5, -18], [0.2, 18, 36], pan, M);
    for (let i = 0; i < 9; i++) { const z = -4.6 - i * 3.6, x = s * (W - 0.06), y0 = HL.floorY(z); rb(m, "gilt", [x, 3.6 + y0 / 2, z], [0.2, 10.4 - y0, 0.42], G, { rad: 0.03 }); rb(m, "gilt", [x - s * 0.05, 8.7, z], [0.34, 0.4, 0.62], G, { rad: 0.06 }); if (i > 7) continue; for (const y of [2.2, 6.4]) rb(m, "gilt", [x, y, z - 1.8], [0.08, 0.08, 2.5], G, { rad: 0.02 }); for (const dz of [-0.55, -3.05]) rb(m, "gilt", [x, 4.3, z + dz], [0.08, 4.2, 0.08], G, { rad: 0.02 }); m.box("velvetR", [x + s * 0.02, 4.3, z - 1.8], [0.05, 4.1, 2.4], "#7A2630", M); m.sph("lampA", [x - s * 0.16, 4.3, z - 1.8], [0.09, 0.16, 0.09], G, { seg: 10 }); rb(m, "gilt", [x - s * 0.06, 4.06, z - 1.8], [0.16, 0.16, 0.16], G, { rad: 0.04 }); }
    for (const [z, y] of [[-28.6, 2.6], [-24.9, 3.0]]) { const x = s * (W - 1.0); rb(m, "gilt", [x, y, z], [2.2, 1.0, 3.2], G, { rad: 0.12, seg: 3 }); rb(m, "velvetR", [x - s * 0.02, y + 0.54, z], [2.3, 0.12, 3.3], "#A03038", { rad: 0.05 }); rb(m, "gilt", [x, y - 0.66, z], [1.7, 0.36, 2.5], G, { rad: 0.14 }); m.box("velvetR", [s * (W - 0.12), y + 1.8, z], [0.06, 2.6, 2.7], "#5A1620", M); } }
  // balcony overhead: its underside with sunk lamps and its gilt front
  m.box("plasterB", [0, 4.72, -4.4], [2 * W, 0.24, 7.3], pan, M); for (let j = 0; j < 3; j++) for (let i = -4; i <= 4; i++) { m.add("gilt", new THREE.TorusGeometry(0.42, 0.05, 8, 26), Lm([i * 2.3, 4.58, -2.2 - j * 2.2], [1, 1, 1], [Math.PI / 2, 0, 0]), G, M); m.cyl("lampA", [i * 2.3, 4.585, -2.2 - j * 2.2], 0.12, 0.02, "#7A6A58", { seg: 16 }); } for (let i = 0; i <= 9; i++) rb(m, "gilt", [-W + i * 2.55, 4.57, -4.4], [0.12, 0.08, 7.2], G, { rad: 0.02 });
  rb(m, "gilt", [0, 5.2, -8.1], [2 * W, 1.2, 0.3], G, { rad: 0.06 }); rb(m, "gilt", [0, 4.6, -8.14], [2 * W, 0.22, 0.44], G, { rad: 0.06 });
  // ceiling, coffers
  m.box("plasterB", [0, HL.ceil + 0.1, -18], [2 * W, 0.2, 36], pan, M); for (let j = 0; j < 8; j++) rb(m, "gilt", [0, HL.ceil - 0.08, -9 - j * 3.5], [2 * W, 0.2, 0.3], G, { rad: 0.05 }); for (let i = -4; i <= 4; i++) rb(m, "gilt", [i * 2.6, HL.ceil - 0.08, -20], [0.3, 0.2, 28], G, { rad: 0.05 });
  // the proscenium wall, the gilded arch (stepped bands with relief), the stage lip
  const zP = HL.stageZ - 0.4, x0 = 6.42, fy = HL.floorY(HL.stageZ), top = 7.7; m.box("plasterB", [0, (top + HL.ceil) / 2 + 0.5, zP - 0.2], [2 * W, HL.ceil - top, 0.4], pan, M); for (const s of [-1, 1]) m.box("plasterB", [s * (W + x0) / 2, 4, zP - 0.2], [W - x0, 18, 0.4], pan, M);
  for (const [o, w, d, mt] of [[0.14, 0.3, 0.75, "giltS"], [0.5, 0.46, 0.55, "gilt"], [0.92, 0.36, 0.7, "giltS"], [1.26, 0.3, 0.4, "gilt"]]) { for (const s of [-1, 1]) rb(m, mt, [s * (x0 + o), (top + fy) / 2 - 0.2, zP + d / 2 - 0.1], [w, top - fy + 0.4, d], G, { rad: 0.07 }); rb(m, mt, [0, top + o - 0.2, zP + d / 2 - 0.1], [2 * (x0 + o) + w, w, d], G, { rad: 0.07 }); }
  for (let i = 0; i < 25; i++) m.sph("giltS", [-6.9 + i * 0.575, top + 0.3, zP + 0.52], [0.13, 0.13, 0.09], G, { seg: 10 }); for (const s of [-1, 1]) for (let i = 0; i < 17; i++) m.sph("giltS", [s * (x0 + 0.5), fy + 0.6 + i * 0.56, zP + 0.52], [0.13, 0.13, 0.09], G, { seg: 10 });
  m.add("gilt", new THREE.TorusGeometry(0.72, 0.16, 10, 36), Lm([0, top + 0.8, zP + 0.62]), G, M); m.sph("giltS", [0, top + 0.8, zP + 0.6], [0.5, 0.5, 0.2], G, { seg: 20 }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) m.sph("gilt", [s * (1.0 + i * 0.36), top + 0.74 - 0.03 * i * i, zP + 0.58], [0.3, 0.16 - i * 0.014, 0.12], G, { seg: 12, r: [0, 0, -s * 0.3] });
  m.box("wood", [0, fy + 0.55, HL.stageZ - 1.9], [2 * W, 1.1, 3.6], "#B49A86", M); rb(m, "giltS", [0, fy + 1.12, HL.stageZ - 0.08], [2 * W, 0.12, 0.2], G, { rad: 0.04 }); for (let i = 0; i < 21; i++) rb(m, "gilt", [-8 + i * 0.8, fy + 0.6, HL.stageZ - 0.06], [0.5, 0.62, 0.08], G, { rad: 0.04 });
  // framed panels over the arch, and the great chandelier: three gilt rings of candle lamps with crystal drops, on its chain
  for (const [x, w] of [[0, 7.6], [-6.4, 4.2], [6.4, 4.2]]) for (const [a, b, c, d] of [[0, 1.35, w, 0.12], [0, -1.35, w, 0.12], [-w / 2, 0, 0.12, 2.8], [w / 2, 0, 0.12, 2.8]]) rb(m, "gilt", [x + a, 11.2 + b, zP + 0.05], [c, d, 0.14], G, { rad: 0.03 });
  { const cz = -24, cy = 9.0; m.cyl("giltS", [0, (cy + 1.3 + HL.ceil) / 2, cz], 0.035, HL.ceil - cy - 1.3, G, { seg: 8 }); m.sph("giltS", [0, cy + 1.3, cz], 0.2, G, { seg: 14 }); m.sph("gilt", [0, HL.ceil - 0.1, cz], [0.8, 0.16, 0.8], G, { seg: 20 });
    for (const [r, y, n] of [[1.9, 0, 26], [1.3, 0.55, 18], [0.7, 1.0, 10]]) { m.add("giltS", new THREE.TorusGeometry(r, 0.06, 8, 48), Lm([0, cy + y, cz], [1, 1, 1], [Math.PI / 2, 0, 0]), G, M); for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, x = r * Math.cos(a), z = cz + r * Math.sin(a); m.cyl("giltS", [x, cy + y + 0.1, z], 0.05, 0.1, G, { seg: 8 }); m.sph("lampA", [x, cy + y + 0.26, z], [0.055, 0.11, 0.055], G, { seg: 8 }); for (let k = 0; k < 3; k++) m.ico("lit", [x, cy + y - 0.14 - k * 0.13, z], [0.036 - k * 0.006, 0.066 - k * 0.01, 0.036 - k * 0.006], k % 2 ? "#5F7FB4" : "#8C9CC0"); } for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832, x = r * Math.cos(a), z = r * Math.sin(a), L = Math.hypot(r, 1.3 - y); m.add("giltS", new THREE.CylinderGeometry(0.015, 0.015, L, 5), new THREE.Matrix4().compose(new THREE.Vector3(x / 2, cy + (y + 1.3) / 2, cz + z / 2), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-x, 1.3 - y, -z).normalize()), new THREE.Vector3(1, 1, 1)), G); } } }
  m.box("rubber", [0, HL.screen.y, HL.screen.z - 0.1], [HL.screen.w + 1.4, HL.screen.h + 1.2, 0.1], "#05070C");   // screen masking
  for (let r = 0; r < 27; r += 2) for (const s of [-1, 1]) { const z = -6.2 - r * 0.98; rb(m, "brass", [s * 2.98, HL.floorY(z) + 0.2, z - 0.05], [0.03, 0.1, 0.1], G); m.box("lampA", [s * 3.0, HL.floorY(z) + 0.19, z - 0.05], [0.012, 0.045, 0.07], G); }   // aisle lamps
  return m;
};
// the standing rail behind the last row: a rounded hardwood top with an inlaid brass strip, brass brackets, a panelled front
export const railMats = (k = 1, off = [0, 0, 0], tile = 0.34) => {   // k, off: a scaled-up world (metres = world / k + off)
  const w = new THREE.MeshPhysicalMaterial({ map: tx("wood_table_001_4k", "diff", tile, Math.PI / 2), normalMap: tx("wood_table_001_4k", "nor_gl", tile, Math.PI / 2), roughnessMap: tx("wood_table_001_4k", "rough", tile, Math.PI / 2), color: "#D8926A", roughness: 0.62, metalness: 0, clearcoat: 0.22, clearcoatRoughness: 0.3 }); w.normalScale.setScalar(0.55); w.customProgramCacheKey = () => "a49rail" + k;
  // the varnish mirrors the bright screen at a flat angle (a box-shaped reflection worked out from the eye ray)
  w.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <project_vertex>", "#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.directSpecular *= 0.07; clearcoatSpecularDirect *= 0.07; reflectedLight.indirectSpecular *= 0.12; clearcoatSpecularIndirect *= 0.12;").replace("#include <opaque_fragment>", `{ vec3 nW = inverseTransformDirection(normalize(mix(normalize(vNormal), normal, 0.35)), viewMatrix), I = normalize(vWp - cameraPosition), R = reflect(I, nW); if (R.z < -0.02) { vec3 wM = vWp / ${k.toFixed(1)} + vec3(${off.map((v) => v.toFixed(5)).join(", ")}); vec3 h = wM + R * ((${HL.screen.z.toFixed(2)} - wM.z) / R.z); vec2 q = abs(h.xy - vec2(0.0, ${HL.screen.y.toFixed(2)})) - vec2(${(HL.screen.w / 2).toFixed(2)}, ${(HL.screen.h / 2).toFixed(2)}); float k = smoothstep(1.5, -1.0, q.x) * smoothstep(1.5, -1.0, q.y), fr = 0.04 + 0.96 * pow(1.0 - clamp(dot(-I, nW), 0.0, 1.0), 4.0); outgoingLight += vec3(0.16, 0.28, 0.52) * k * fr * 0.8; } }\n#include <opaque_fragment>`); };
  const b = new THREE.MeshStandardMaterial({ normalMap: tx("Metal009", "nor_gl", 0.06), roughnessMap: tx("Metal009", "rough", 0.06), color: "#D8A040", metalness: 0.85, roughness: 0.62, emissive: "#2A1804" }); b.normalScale.setScalar(0.35); b.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.indirectSpecular *= vec3(0.62, 0.36, 0.13); reflectedLight.directSpecular *= vec3(1.0, 0.7, 0.32);"); }; b.customProgramCacheKey = () => "a49railb"; return { railW: w, railB: b };
};
export const rail = () => {
  const m = new Mesher(), { z, top, w, near } = HL.rail, L = 13, sh = new THREE.Shape(), h = 0.05, r = 0.011, a = -near, b = w - near;   // profile in (−z, y)
  sh.moveTo(a + r, 0); sh.lineTo(b - r, 0); sh.quadraticCurveTo(b, 0, b, -r); sh.lineTo(b, -h + r); sh.quadraticCurveTo(b, -h, b - r, -h); sh.lineTo(a + r, -h); sh.quadraticCurveTo(a, -h, a, -h + r); sh.lineTo(a, -r); sh.quadraticCurveTo(a, 0, a + r, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false, curveSegments: 12 }), p = g.attributes.position, u = g.attributes.uv, nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { if (Math.abs(nn.getZ(i)) > 0.5) continue; const X = p.getX(i), Y = p.getY(i), dx = X - Math.max(a + r, Math.min(b - r, X)), dy = Y - Math.max(-h + r, Math.min(-r, Y)), l = Math.hypot(dx, dy) || 1; nn.setXYZ(i, dx / l, dy / l, 0); }   // round edges, no facets
  g.rotateY(Math.PI / 2); g.translate(-L / 2, top, z); for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + 0.13, p.getZ(i) + p.getY(i) * 0.7); m.add("railW", g, new THREE.Matrix4(), "#FFFFFF");
  rb(m, "railB", [0, top + 0.0002, z + 0.034], [L, 0.0016, 0.0075], "#FFFFFF", { rad: 0.0006 });   // the brass strip, a hair proud of the wood
  for (let i = -5; i <= 5; i++) { rb(m, "brass", [i * 1.2 + 0.6, top - 0.12, z - 0.015], [0.05, 0.16, 0.05], "#FFFFFF", { rad: 0.012 }); for (const dx of [-0.12, 0.12]) m.cyl("giltS", [i * 1.2 + 0.6 + dx, top + 0.0004, z + 0.0378], 0.0022, 0.0014, "#FFFFFF", { seg: 12 }); }
  m.box("wood", [0, 0.47, z - 0.02], [L, 0.86, 0.05], "#FFFFFF", { metric: true }); for (let i = -5; i <= 5; i++) rb(m, "wood", [i * 1.2, 0.48, z + 0.012], [1.0, 0.6, 0.03], "#D0B8A8", { rad: 0.012 }); rb(m, "brass", [0, 0.07, z + 0.02], [L, 0.12, 0.05], "#FFFFFF", { rad: 0.01 });
  return m;
};
export const beamMat = (o) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: smokeTex() }, o: { value: o }, f: { value: 0 } }, vertexShader: "attribute float aL; varying vec2 vUv; varying float vL; varying vec3 vW; varying vec3 vN; void main(){ vUv = uv; vL = aL; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }", fragmentShader: "uniform sampler2D t; uniform float o; uniform float f; varying vec2 vUv; varying float vL; varying vec3 vW; varying vec3 vN; void main(){ float n = texture2D(t, vec2(vUv.x * 1.3 + f * 0.0006, vL * 2.6 - f * 0.0011)).a * 1.1 + texture2D(t, vec2(vUv.x * 2.7 - f * 0.0009, vL * 5.2 + f * 0.0007)).a * 0.7; vec3 V = normalize(cameraPosition - vW); float e = pow(abs(dot(normalize(vN), V)), 0.6); float a = o * (0.45 + 0.9 * n) * mix(1.0, 0.30, vL) * smoothstep(0.0, 0.06, vL) * (0.25 + 0.75 * e); a *= smoothstep(0.25, 1.6, length(cameraPosition - vW)); gl_FragColor = vec4(vec3(0.50, 0.66, 1.0) * a, 1.0); }" });
export const beamGeo = (k) => {
  const [px, py, pz] = HL.port, S = HL.screen, a = 0.06 * k, w = (S.w / 2) * k, h = (S.h / 2) * k, N = 12, pos = [], uv = [], aL = [], nor = [], ix = [];
  const q = (c, t) => { const s = [[-1, -1], [1, -1], [1, 1], [-1, 1]][c]; return [px * (1 - t) + s[0] * (a * (1 - t) + w * t), (py * (1 - t) + S.y * t) + s[1] * (a * (1 - t) + h * t), pz * (1 - t) + (S.z + 0.1) * t]; };
  for (let c = 0; c < 4; c++) { const d = (c + 1) % 4, A = q(c, 0), B = q(d, 1), C = q(c, 1), n = new THREE.Vector3(B[0] - A[0], B[1] - A[1], B[2] - A[2]).cross(new THREE.Vector3(C[0] - A[0], C[1] - A[1], C[2] - A[2])).normalize(); for (let i = 0; i <= N; i++) { const b = pos.length / 3; pos.push(...q(c, i / N), ...q(d, i / N)); uv.push(0, i / N, 1, i / N); aL.push(i / N, i / N); nor.push(n.x, n.y, n.z, n.x, n.y, n.z); if (i < N) ix.push(b, b + 1, b + 3, b, b + 3, b + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("aL", new THREE.Float32BufferAttribute(aL, 1)); g.setIndex(ix); return g;
};
export const Motes = ({ f, box, p, n, size, color = "#BFD4FF", o = 0.7, seed = 1 }) => {
  const q = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.fill(0.25 + 0.75 * Math.pow(rnd(i * 7.7 + seed), 2), i * 3, i * 3 + 3); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); const m = new THREE.PointsMaterial({ size, map: softTex(), color, vertexColors: true, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); const e = new THREE.Points(g, m); e.frustumCulled = false; e.renderOrder = 8; return { e, g }; }, []);
  const A = q.g.attributes.position.array; for (let i = 0; i < n; i++) { const a = rnd(seed * 91 + i * 3.1), b = rnd(seed * 57 + i * 7.3), c = rnd(seed * 13 + i * 11.9), y = (((b - f * (0.0007 + 0.0011 * a)) % 1) + 1) % 1; A[i * 3] = p[0] + (a - 0.5 + 0.05 * Math.sin(f / (41 + 30 * c) + i)) * box[0]; A[i * 3 + 1] = p[1] + (y - 0.5) * box[1]; A[i * 3 + 2] = p[2] + (c - 0.5 + 0.05 * Math.sin(f / (53 + 25 * a) + i * 2.3)) * box[2]; } q.g.attributes.position.needsUpdate = true; return <primitive object={q.e} />;
};
let _H = null;
export const hallGroup = () => (_H ??= (() => {   // one group for both stations (hook and question are never on stage together)
  const M = { ...mats(), ...railMats() }; const ct = carpetTex(); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(0.9, 0.9);
  M.carpetR = new THREE.MeshStandardMaterial({ map: ct, normalMap: tx("Carpet012", "nor_gl", 0.7), roughness: 0.95, vertexColors: true }); M.plasterB = P("painted_plaster_wall", 2.4, { color: "#6C7A9C", ns: 1.2 }); M.velvetR = P("velour_velvet", 0.7, { color: "#C23A4A", ns: 1.4 }); const la = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.86, 0.42), vertexColors: true }); la.userData = { cast: false, recv: false }; M.lampA = la; M.gilt = P("floral_jacquard", 0.9, { flat: 1, color: "#D8902A", metal: 0.3, rough: 0.6, ns: 2.2 }); M.giltS = P("Metal009", 0.5, { flat: 1, color: "#E09A34", metal: 0.35, rough: 0.55, ns: 0.5 });   // gold leaf that takes the warm light
  M.railW.vertexColors = M.railB.vertexColors = true;
  const g = new THREE.Group(); g.add(shell().build(M), rail().build(M));
  const sv = P("velour_velvet", 0.5, { color: "#B82638", ns: 1.6, rough: 0.9 }), sg = seatGeo().build({ velvet: sv, wood: M.wood, iron: M.iron }); for (const c of [...sg.children]) { const im = new THREE.InstancedMesh(c.geometry, c.material, ROWS.length); ROWS.forEach(([x, y, z], i) => im.setMatrixAt(i, Lm([x, y, z], [1, 1, 1], [0, -x * 0.006, 0]))); im.frustumCulled = false; g.add(im); }
  // curtains: two legs and a swagged valance
  const cg = curtainG(1.5, 12.4, 5, 0.12), cv = new THREE.MeshStandardMaterial({ color: "#8A1014", normalMap: tx("velour_velvet", "nor_gl", 0.5), roughness: 0.9, side: THREE.DoubleSide }); for (const s of [-1, 1]) { const e = new THREE.Mesh(cg, cv); e.position.set(s * 6.15, 2.6, HL.stageZ - 1.0); g.add(e); }
  const v = curtainG(13, 1.5, 34, 0.09), p = v.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const x = p.getX(i); p.setY(i, p.getY(i) * (0.55 + 0.45 * Math.abs(Math.sin((x / 13) * Math.PI * 6)))); } v.computeVertexNormals(); const e = new THREE.Mesh(v, cv); e.position.set(0, 7.25, HL.stageZ - 0.9); g.add(e);
  return g;
})());
export const CoinOnRail = ({ f, opts }) => { const p = coinPose(f, opts); return <><group matrixAutoUpdate={false} matrix={poseMatrix(p, COIN_AT, 1, COIN.R, true)}><Penny order={2} ghost={0.3} /></group><group matrixAutoUpdate={false} matrix={poseMatrix(p, COIN_AT)}><Penny order={3} /></group></>; };
export const Hall = ({ f, coin }) => {
  const g = useMemo(hallGroup, []), sc = useMemo(() => new THREE.MeshBasicMaterial({ map: screenTex(), fog: false, color: new THREE.Color(1.05, 1.05, 1.05) }), []), B = useMemo(() => [[1, 0.028], [0.72, 0.032], [0.42, 0.04]].map(([k, o]) => ({ g: beamGeo(k), m: beamMat(o) })), []); B.forEach((b) => { b.m.uniforms.f.value = f; }); const S = HL.screen;
  return (<group>
    <group userData={{ noMirror: true }}><primitive object={g} /></group><mesh position={[0, S.y, S.z]} material={sc} userData={{ noShadow: true }}><planeGeometry args={[S.w, S.h]} /></mesh><Add p={[0, S.y, S.z + 0.6]} s={[27, 17, 1]} map={softTex()} color="#3E6EC0" o={0.14} order={4} />
    <Add p={[0, 9.4, -23.4]} s={[8, 6, 1]} map={softTex()} color="#FFA04A" o={0.42} order={4} />
    {B.map((b, i) => <mesh key={i} geometry={b.g} material={b.m} frustumCulled={false} userData={{ noShadow: true }} renderOrder={5} />)}
    <Motes f={f} p={[0, 1.6, -8.2]} box={[3.6, 3.2, 7]} n={170} size={0.014} o={0.55} seed={3} /><Motes f={f} p={[0, 1.045, -4.56]} box={[0.2, 0.09, 0.3]} n={46} size={0.0016} o={0.75} seed={9} color="#FFE6C4" />
    {coin && <CoinOnRail f={f} opts={coin} />}
  </group>);
};
export { shell as _shell, seatGeo as _seat }; export const _n = ROWS.length;
