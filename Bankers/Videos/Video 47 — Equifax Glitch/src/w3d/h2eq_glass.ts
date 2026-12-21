// @ts-nocheck
// ★ V47 rev 2 builder H — THE CURTAIN WALL'S GLASS WITH REAL OFFICES BEHIND IT (Timur on honest1: "The windows and the interior should be also a
//   lot more detailed. Right now it's just blank."). INTERIOR MAPPING: every 6 m × 4 m bay of glass looks into its own office room — the ray
//   from the camera through the glass is intersected in the shader with the room's floor (carpet tiles), ceiling (grid with lit troffers),
//   back core wall (doors, art, cabinets, a TV), side partitions, and two FURNITURE planes (rows of desks with lit monitors, task chairs,
//   people seen from behind, plants), so the rooms have true parallax as the camera moves. Each room varies (mirrored, its blinds at its own
//   height, lit / dim). Over it: the glass itself (a soft sky + city reflection, fresnel), so it reads as glass with offices behind it.
//   glassMat({ face }) → a MeshStandardMaterial; face: "front" (+z), "back" (−z), "right" (+x), "left" (−x). Rooms start at y = Y0.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";

export const ROOM = { RW: 6, RD: 8, RH: 3.3, FH: 4, Y0: 8 };
const S = 1024, M = 10;   // atlas region size, inner margin (px)

// ── atlas A: back wall | floor / ceiling | side wall  (each region 1024², with a margin) ─────────────────────────────────────
const atlasA = () => canvasTex("h2_int_A", 2048, 2048, (c) => {
  const reg = (x0, y0, wM, hM, draw) => {   // draw in METRES, y down from the top of the region
    c.save(); c.beginPath(); c.rect(x0, y0, S, S); c.clip();
    c.translate(x0 + M, y0 + M); c.scale((S - 2 * M) / wM, (S - 2 * M) / hM); draw(); c.restore();
    // bleed the margin with the edge colour (no seams at low mip)
  };
  // BACK WALL (6 m × 3.3 m, seen from inside the window): painted wall, a timber-clad core with a glazed door, a framed print, a wall TV,
  //   low storage cabinets with binders, a plant, the skirting and the ceiling line
  reg(0, 0, 6, 3.3, () => {
    const g = c.createLinearGradient(0, 0, 0, 3.3); g.addColorStop(0, "#D9DCD8"); g.addColorStop(1, "#BFC3BF"); c.fillStyle = g; c.fillRect(-1, -1, 8, 5);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "90,90,90" : "255,255,255"},${0.03 + rnd(i + 1) * 0.04})`; c.fillRect(rnd(i + 2) * 6, rnd(i + 3) * 3.3, 0.02, 0.02); }
    // timber core panel 3.4 → 6 m with vertical boards
    c.fillStyle = "#8A6644"; c.fillRect(3.4, 0, 2.6, 3.3);
    for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? "rgba(60,40,20,0.25)" : "rgba(255,220,180,0.08)"; c.fillRect(3.4 + i * 0.1, 0, 0.1, 3.3); c.fillStyle = "rgba(40,25,10,0.55)"; c.fillRect(3.4 + i * 0.1, 0, 0.008, 3.3); }
    // the glazed door in the core (frame, glass, handle)
    c.fillStyle = "#3A3F46"; c.fillRect(4.2, 0.9, 1.0, 2.4); c.fillStyle = "#7E93AA"; c.fillRect(4.26, 0.96, 0.88, 2.34);
    c.fillStyle = "rgba(255,255,255,0.18)"; c.beginPath(); c.moveTo(4.3, 1.0); c.lineTo(4.6, 1.0); c.lineTo(4.3, 1.6); c.fill();
    c.fillStyle = "#C9CED4"; c.fillRect(4.3, 2.0, 0.03, 0.35);
    c.fillStyle = "#E8ECEF"; c.fillRect(4.45, 1.5, 0.5, 0.12);   // the room sign plate on the door
    // framed print (an abstract landscape) on the painted wall
    c.fillStyle = "#1E2228"; c.fillRect(0.45, 0.75, 1.25, 0.9); c.fillStyle = "#F1EFEA"; c.fillRect(0.5, 0.8, 1.15, 0.8);
    const pg = c.createLinearGradient(0, 0.88, 0, 1.52); pg.addColorStop(0, "#9BB4C9"); pg.addColorStop(0.55, "#D7C9A8"); pg.addColorStop(1, "#6F7E5E"); c.fillStyle = pg; c.fillRect(0.6, 0.9, 0.95, 0.6);
    c.fillStyle = "#4D5F45"; c.beginPath(); c.moveTo(0.6, 1.5); c.lineTo(0.85, 1.22); c.lineTo(1.05, 1.36); c.lineTo(1.3, 1.15); c.lineTo(1.55, 1.42); c.lineTo(1.55, 1.5); c.fill();
    // wall TV (dark, a soft UI) and its credenza
    c.fillStyle = "#101318"; c.fillRect(2.0, 0.85, 1.15, 0.66); c.fillStyle = "#24476E"; c.fillRect(2.03, 0.88, 1.09, 0.6);
    c.fillStyle = "rgba(255,255,255,0.75)"; c.fillRect(2.1, 0.95, 0.35, 0.05); for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(160,200,240,${0.5 + i * 0.1})`; c.fillRect(2.12 + i * 0.25, 1.38 - (i + 1) * 0.07, 0.16, (i + 1) * 0.07); }
    // low storage cabinets along the wall with binders on top
    c.fillStyle = "#E4E3DE"; c.fillRect(0.2, 2.35, 3.1, 0.95); for (let i = 0; i < 4; i++) { c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0.2 + i * 0.775, 2.35, 0.01, 0.95); c.fillStyle = "#9CA2A8"; c.fillRect(0.55 + i * 0.775, 2.5, 0.08, 0.015); }
    for (let i = 0; i < 14; i++) { c.fillStyle = ["#2C4A7A", "#B33B3B", "#3E6E4E", "#D9D3C4", "#20262E"][i % 5]; c.fillRect(0.3 + i * 0.075, 2.05, 0.065, 0.3); }
    // a tall plant in a pot by the core
    c.fillStyle = "#5A5550"; c.fillRect(3.05, 2.75, 0.3, 0.55);
    for (let i = 0; i < 40; i++) { const a = rnd(i) * Math.PI - Math.PI, L = 0.25 + rnd(i + 5) * 0.5; c.strokeStyle = ["#3F6B45", "#557F4E", "#2F5638"][i % 3]; c.lineWidth = 0.035; c.beginPath(); c.moveTo(3.2, 2.75); c.quadraticCurveTo(3.2 + Math.cos(a) * L * 0.5, 2.75 - L * 0.9, 3.2 + Math.cos(a) * L, 2.75 - L * 0.6 + Math.sin(a) * 0.1); c.stroke(); }
    // skirting, ceiling shadow line
    c.fillStyle = "#6E6A64"; c.fillRect(0, 3.22, 6, 0.08); c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, 0, 6, 0.05);
  });
  // FLOOR (6 m wide × 8 m deep; v = depth 0 at the glass → 8 at the core): carpet tiles 0.6 m, quarter-turned, a darker runner
  reg(1024, 0, 6, 8, () => {
    c.fillStyle = "#5D6670"; c.fillRect(-1, -1, 8, 10);
    for (let i = 0; i < 10; i++) for (let j = 0; j < 14; j++) {
      const s = i * 31 + j * 7, k = (rnd(s) - 0.5) * 14;
      c.fillStyle = `rgb(${92 + k},${101 + k},${112 + k})`; c.fillRect(i * 0.6, j * 0.6, 0.6, 0.6);
      for (let q = 0; q < 12; q++) { c.fillStyle = `rgba(${(i + j) % 2 ? "255,255,255" : "0,0,0"},0.05)`; (i + j) % 2 ? c.fillRect(i * 0.6, j * 0.6 + q * 0.05, 0.6, 0.02) : c.fillRect(i * 0.6 + q * 0.05, j * 0.6, 0.02, 0.6); }
      c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(i * 0.6, j * 0.6, 0.6, 0.006); c.fillRect(i * 0.6, j * 0.6, 0.006, 0.6);
    }
    c.fillStyle = "rgba(30,36,46,0.35)"; c.fillRect(0, 3.4, 6, 1.2);
  });
  // CEILING (6 m wide × 8 m deep): a 0.6 m grid of acoustic tiles, rows of 1.2 × 0.6 m lit troffers, a sprinkler head per tile row, a diffuser
  reg(0, 1024, 6, 8, () => {
    c.fillStyle = "#B9BDC0"; c.fillRect(-1, -1, 8, 10);
    for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(120,120,120,${0.05 + rnd(i) * 0.06})`; c.fillRect(rnd(i + 1) * 6, rnd(i + 2) * 8, 0.012, 0.012); }
    c.fillStyle = "#8A9097"; for (let x = 0; x <= 6.01; x += 0.6) c.fillRect(x - 0.012, 0, 0.024, 8); for (let z = 0; z <= 8.01; z += 0.6) c.fillRect(0, z - 0.012, 6, 0.024);
    for (const z of [1.2, 3.6, 6.0]) for (const x of [0.6, 3.6]) {
      c.fillStyle = "#C4C9CE"; c.fillRect(x - 0.02, z - 0.02, 1.24, 0.64);
      const g = c.createLinearGradient(x, 0, x + 1.2, 0); g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.5, "#FFFDF8"); g.addColorStop(1, "#FFFFFF"); c.fillStyle = g; c.fillRect(x + 0.04, z + 0.04, 1.12, 0.52);
      c.fillStyle = "rgba(200,205,210,0.7)"; for (let q = 1; q < 6; q++) c.fillRect(x + q * 0.2, z + 0.04, 0.01, 0.52);
    }
    for (const [x, z] of [[2.7, 2.7], [5.1, 5.1], [2.7, 7.5]]) { c.fillStyle = "#C8CDD2"; c.fillRect(x, z, 0.6, 0.6); c.strokeStyle = "#9AA1A8"; c.lineWidth = 0.02; for (let q = 1; q < 4; q++) c.strokeRect(x + q * 0.07, z + q * 0.07, 0.6 - q * 0.14, 0.6 - q * 0.14); }
    c.fillStyle = "#B8BEC4"; for (let x = 0.3; x < 6; x += 1.8) for (let z = 0.3; z < 8; z += 2.4) { c.beginPath(); c.arc(x, z, 0.03, 0, 6.3); c.fill(); }
  });
  // SIDE WALL (8 m deep × 3.3 m; u = depth from the glass): a glass meeting-room partition with a frosted band, then a whiteboard wall
  reg(1024, 1024, 8, 3.3, () => {
    c.fillStyle = "#CDD1D0"; c.fillRect(-1, -1, 10, 5);
    c.fillStyle = "#8C9BAA"; c.fillRect(0.3, 0.1, 4.2, 3.1);
    c.fillStyle = "rgba(240,244,248,0.75)"; c.fillRect(0.3, 1.45, 4.2, 0.45);
    c.fillStyle = "#4A5058"; for (let x = 0.3; x <= 4.51; x += 1.4) c.fillRect(x - 0.025, 0.1, 0.05, 3.1); c.fillRect(0.3, 0.08, 4.2, 0.05); c.fillRect(0.3, 3.17, 4.2, 0.05);
    c.fillStyle = "#3C4652"; c.fillRect(1.2, 2.1, 1.6, 0.06); c.fillRect(1.9, 2.16, 0.1, 1.0);   // the table inside the meeting room
    c.fillStyle = "#F7F8F8"; c.fillRect(5.0, 0.9, 2.4, 1.2); c.strokeStyle = "#9AA2AA"; c.lineWidth = 0.03; c.strokeRect(5.0, 0.9, 2.4, 1.2);
    c.strokeStyle = "rgba(40,80,160,0.6)"; c.lineWidth = 0.02; c.beginPath(); c.moveTo(5.2, 1.8); c.lineTo(5.7, 1.4); c.lineTo(6.2, 1.6); c.lineTo(6.9, 1.1); c.stroke();
    c.fillStyle = "#6E6A64"; c.fillRect(0, 3.22, 8, 0.08);
  });
});

// ── atlas B: the furniture planes (transparent between objects): 2 variants × [near row, far row], each 1024 × 512 (6 m × 3.3 m) ─────────
const atlasB = () => {
  const t = canvasTex("h2_int_B", 2048, 1024, (c) => {
    c.clearRect(0, 0, 2048, 1024);
    const reg = (x0, y0, draw) => { c.save(); c.beginPath(); c.rect(x0, y0, 1024, 512); c.clip(); c.translate(x0 + M, y0 + M * 0.5); c.scale((1024 - 2 * M) / 6, (512 - M) / 3.3); draw(); c.restore(); };
    // y in metres DOWN from the ceiling (3.3) → floor at 3.3
    const Y = (h) => 3.3 - h;
    const desk = (x0, w, seed, people) => {
      // the desk run: top 0.74 m, a modesty panel, legs; on it monitors (lit screens facing us over the user), a lamp, papers
      c.fillStyle = "#2A2E33"; c.fillRect(x0 - 0.02, Y(0.74), 0.04, 0.74); c.fillRect(x0 + w - 0.02, Y(0.74), 0.04, 0.74);
      c.fillStyle = "#4B4F55"; c.fillRect(x0, Y(0.7), w, 0.32);
      c.fillStyle = "#D8D2C4"; c.fillRect(x0 - 0.03, Y(0.76), w + 0.06, 0.035);
      const n = Math.round(w / 1.4);
      for (let k = 0; k < n; k++) {
        const cx = x0 + (k + 0.5) * (w / n), s = seed * 13 + k;
        // monitor on its arm
        c.fillStyle = "#16191D"; c.fillRect(cx - 0.3, Y(1.33), 0.6, 0.37); c.fillRect(cx - 0.02, Y(0.98), 0.04, 0.22);
        const sc = c.createLinearGradient(0, Y(1.31), 0, Y(0.99)); sc.addColorStop(0, "#DCE8F7"); sc.addColorStop(1, "#9FB9DA"); c.fillStyle = sc; c.fillRect(cx - 0.28, Y(1.31), 0.56, 0.33);
        c.fillStyle = "#2B4C7E"; c.fillRect(cx - 0.28, Y(1.31), 0.56, 0.05);
        for (let r = 0; r < 4; r++) { c.fillStyle = "rgba(40,60,90,0.5)"; c.fillRect(cx - 0.24, Y(1.22) + r * 0.05, 0.2 + rnd(s + r) * 0.25, 0.018); }
        if (rnd(s + 9) < 0.5) { c.fillStyle = "#16191D"; c.fillRect(cx + 0.33, Y(1.28), 0.36, 0.3); c.fillStyle = "#C9D6E6"; c.fillRect(cx + 0.35, Y(1.26), 0.32, 0.26); }
        // papers / a mug
        c.fillStyle = "#F2F2EE"; c.fillRect(cx - 0.55, Y(0.79), 0.25, 0.03); c.fillStyle = ["#B33B3B", "#2C4A7A", "#EDEDED"][k % 3]; c.fillRect(cx + 0.45, Y(0.86), 0.07, 0.1);
        // the task chair (mesh back, headrest) with or without its user (seen from behind: hair, shoulders, shirt)
        const px = cx + (rnd(s + 3) - 0.5) * 0.2;
        if (people && rnd(s + 5) < 0.7) {
          const shirt = ["#2E4A6E", "#6B7C8F", "#E7E3DA", "#3F3F44", "#8A5A4A", "#55705E"][Math.floor(rnd(s + 6) * 6)], hair = ["#1E1A17", "#4A3424", "#7A5A3A", "#2A2622", "#9A8E80"][Math.floor(rnd(s + 7) * 5)];
          c.fillStyle = shirt; c.beginPath(); c.moveTo(px - 0.24, Y(0.55)); c.quadraticCurveTo(px - 0.25, Y(1.12), px - 0.12, Y(1.17)); c.lineTo(px + 0.12, Y(1.17)); c.quadraticCurveTo(px + 0.25, Y(1.12), px + 0.24, Y(0.55)); c.fill();
          c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(px - 0.005, Y(1.12), 0.01, 0.5);
          c.fillStyle = "#C9A58A"; c.fillRect(px - 0.045, Y(1.24), 0.09, 0.08);
          c.fillStyle = hair; c.beginPath(); c.ellipse(px, Y(1.32), 0.095, 0.115, 0, 0, 6.3); c.fill();
          c.fillStyle = "#1C1F23"; c.fillRect(px - 0.25, Y(0.55), 0.5, 0.08);
        } else {
          c.fillStyle = "#24282D"; c.beginPath(); c.moveTo(px - 0.23, Y(0.55)); c.lineTo(px - 0.21, Y(1.05)); c.quadraticCurveTo(px, Y(1.12), px + 0.21, Y(1.05)); c.lineTo(px + 0.23, Y(0.55)); c.fill();
          c.strokeStyle = "rgba(120,130,140,0.35)"; c.lineWidth = 0.008; for (let q = 0; q < 10; q++) { c.beginPath(); c.moveTo(px - 0.2, Y(0.6 + q * 0.045)); c.lineTo(px + 0.2, Y(0.6 + q * 0.045)); c.stroke(); }
        }
        c.fillStyle = "#1C1F23"; c.fillRect(px - 0.02, Y(0.47), 0.04, 0.4); c.fillRect(px - 0.3, Y(0.07), 0.6, 0.03);
        c.beginPath(); c.arc(px - 0.29, Y(0.03), 0.03, 0, 6.3); c.arc(px + 0.29, Y(0.03), 0.03, 0, 6.3); c.fill();
      }
    };
    const plant = (x, h) => { c.fillStyle = "#E2DFD8"; c.fillRect(x - 0.18, Y(0.45), 0.36, 0.45); for (let i = 0; i < 30; i++) { const a = rnd(i * 3 + x * 10) * Math.PI, L = h * (0.5 + rnd(i + 7) * 0.5); c.strokeStyle = ["#3F6B45", "#557F4E", "#2F5638"][i % 3]; c.lineWidth = 0.04; c.beginPath(); c.moveTo(x, Y(0.45)); c.quadraticCurveTo(x + Math.cos(a) * 0.2, Y(0.45 + L * 0.8), x + Math.cos(a) * L * 0.45, Y(0.45 + L)); c.stroke(); } };
    // variant 0 near: a desk run across most of the bay, a plant at the end
    reg(0, 0, () => { desk(0.4, 4.2, 1, true); plant(5.3, 0.9); });
    // variant 0 far: a long run further in (smaller in the picture through parallax)
    reg(1024, 0, () => { desk(-0.3, 2.8, 2, true); desk(3.3, 2.9, 3, true); });
    // variant 1 near: a shorter run + a standing filing pedestal + a plant
    reg(0, 512, () => { plant(0.5, 1.1); desk(1.2, 2.8, 4, true); c.fillStyle = "#CFCCC4"; c.fillRect(4.6, Y(1.1), 0.9, 1.1); for (let i = 0; i < 3; i++) { c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(4.6, Y(1.1) + 0.36 * (i + 1), 0.9, 0.008); c.fillStyle = "#8E949A"; c.fillRect(4.95, Y(1.0) + 0.36 * i, 0.2, 0.02); } });
    // variant 1 far: a meeting table with chairs pulled round it
    reg(1024, 512, () => { desk(0.2, 2.8, 5, false); c.fillStyle = "#4E3A2A"; c.fillRect(3.6, Y(0.76), 2.2, 0.05); c.fillRect(4.6, Y(0.72), 0.12, 0.72); for (let i = 0; i < 4; i++) { const px = 3.8 + i * 0.6; c.fillStyle = "#2A2F35"; c.fillRect(px - 0.18, Y(0.95), 0.36, 0.5); c.fillRect(px - 0.02, Y(0.45), 0.04, 0.4); } });
  });
  return t;
};

// ── the material ───────────────────────────────────────────────────────────────────────────────────────────────────────
const FACES = { front: { ax: [1, 0, 0], n: [0, 0, 1], off: 18 }, back: { ax: [-1, 0, 0], n: [0, 0, -1], off: 18 }, right: { ax: [0, 0, -1], n: [1, 0, 0], off: 15 }, left: { ax: [0, 0, 1], n: [-1, 0, 0], off: 15 } };
const mats = new Map();
export const glassMat = ({ face = "front", day = true, lit = 0.9 }) => {
  const key = face + day + lit;
  if (mats.has(key)) return mats.get(key);
  const F = FACES[face];
  const A = atlasA(), B = atlasB();
  for (const t of [A, B]) { t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; }
  const m = new THREE.MeshStandardMaterial({ color: day ? "#2C3A4A" : "#0A1220", roughness: 0.07, metalness: 0.55, envMapIntensity: 0.0 });
  const v3 = (a) => `vec3(${a.map((x) => x.toFixed(3)).join(",")})`;
  m.onBeforeCompile = (s) => {
    s.uniforms.tA = { value: A }; s.uniforms.tB = { value: B };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP2;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvWP2 = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWP2; uniform sampler2D tA; uniform sampler2D tB;
float h2h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
vec4 rgnA(vec2 q, vec2 o, float lod) { q = clamp(q, 0.004, 0.996); return textureLod(tA, vec2((o.x + ${M.toFixed(1)} + q.x * ${(S - 2 * M).toFixed(1)}) / 2048.0, 1.0 - (o.y + ${M.toFixed(1)} + (1.0 - q.y) * ${(S - 2 * M).toFixed(1)}) / 2048.0), lod); }
vec4 rgnB(vec2 q, vec2 o, float lod) { if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return vec4(0.0); return textureLod(tB, vec2((o.x + ${M.toFixed(1)} + q.x * ${(1024 - 2 * M).toFixed(1)}) / 2048.0, 1.0 - (o.y + ${(M * 0.5).toFixed(1)} + (1.0 - q.y) * ${(512 - M).toFixed(1)}) / 1024.0), lod); }
vec3 h2room(vec3 P, out float isRoom) {
  vec3 AX = ${v3(F.ax)}, NN = ${v3(F.n)};
  vec3 D = normalize(P - cameraPosition);
  float u = dot(P, AX) + ${F.off.toFixed(2)}, y = P.y - ${ROOM.Y0.toFixed(2)};
  float cu = floor(u / ${ROOM.RW.toFixed(2)}), cy = floor(y / ${ROOM.FH.toFixed(2)});
  float fu = u / ${ROOM.RW.toFixed(2)} - cu, fy = (y - cy * ${ROOM.FH.toFixed(2)}) / ${ROOM.RH.toFixed(2)};
  float hs = h2h(vec3(cu, cy, ${(face.length * 7.0).toFixed(1)}));
  vec3 r = vec3(dot(D, AX) / ${ROOM.RW.toFixed(2)}, D.y / ${ROOM.RH.toFixed(2)}, dot(D, -NN) / ${ROOM.RD.toFixed(2)});
  if (hs > 0.5) { fu = 1.0 - fu; r.x = -r.x; }
  // mip level from how fast the glass point moves across the screen (≈ texels per pixel at the glass; deeper surfaces are coarser anyway)
  float lod = clamp(log2(length(fwidth(P)) * 160.0 + 1e-4), 0.0, 6.0);
  isRoom = 1.0;
  // the roller blinds: every room its own height (some fully up), slats as fine horizontal lines
  float bl = mix(0.52, 1.02, h2h(vec3(cu * 1.7, cy * 2.3, 5.0)));
  if (fy > 1.0) { return vec3(0.16, 0.17, 0.19); }
  if (fy > bl) { float sl = 0.82 + 0.18 * smoothstep(0.35, 0.5, abs(fract(fy * ${ROOM.RH.toFixed(2)} * 22.0) - 0.5)); return vec3(0.56, 0.58, 0.60) * sl; }
  float tx = r.x > 0.0 ? (1.0 - fu) / r.x : -fu / r.x;
  float ty = r.y > 0.0 ? (1.0 - fy) / r.y : -fy / r.y;
  float tz = 1.0 / max(r.z, 1e-4);
  float t = min(tz, min(tx, ty));
  vec3 col; float depth;
  if (t == tz) { col = rgnA(vec2(fu + r.x * t, fy + r.y * t), vec2(0.0, 0.0), lod + 0.5).rgb; depth = 1.0; }
  else if (t == ty) {
    vec2 q = vec2(fu + r.x * t, r.z * t);
    if (r.y > 0.0) col = rgnA(vec2(q.x, 1.0 - q.y), vec2(0.0, 1024.0), lod + 0.5).rgb * ${day ? "0.62" : "1.0"};   // ceiling (★ F1: by day seen from below it was the white that flattened the upper floors)
    else col = rgnA(vec2(q.x, 1.0 - q.y), vec2(1024.0, 0.0), lod + 0.5).rgb;            // floor
    depth = q.y;
  } else { vec2 q = vec2(r.z * t, fy + r.y * t); col = rgnA(r.x > 0.0 ? q : vec2(q.x, q.y), vec2(1024.0, 1024.0), lod + 0.5).rgb; depth = q.x; }
  // the furniture planes (far first, the near one over it)
  float vb = step(0.5, h2h(vec3(cu * 3.1, cy * 1.3, 9.0)));
  for (int k = 0; k < 2; k++) {
    float zf = k == 0 ? 0.62 : 0.26;
    float tf = zf / max(r.z, 1e-4);
    if (tf < t) {
      vec4 fc = rgnB(vec2(fu + r.x * tf, fy + r.y * tf), vec2(k == 0 ? 1024.0 : 0.0, vb * 512.0), lod + 0.3);
      if (fc.a > 0.5) { col = fc.rgb; depth = zf; t = tf; }
    }
  }
  // the room's light: brighter near the glass and under the troffers, a little falloff deep inside; some rooms dimmer
  float on = mix(0.55, 1.0, step(0.18, h2h(vec3(cu * 5.3, cy * 0.7, 2.0))));
  return col * on * mix(1.0, 0.72, clamp(depth, 0.0, 1.0));
}
`);
    // the glass: base colour dark (the reflection lives in the emissive term below with a fresnel), the room behind added as light
    // ★ F1: by day the scene's key/fill lights' direct specular on this near-mirror (roughness 0.07, Fresnel → 1 at the grazing angle the
    //   pull-out sees the upper floors at) and the room environment's specular washed the top of the tower to a flat white; the glass's
    //   reflection is the emissive term below
    if (day) s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.directSpecular *= 0.12; reflectedLight.indirectSpecular *= 0.15;");
    s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
{
  float isRoom; vec3 room = h2room(vWP2, isRoom);
  vec3 V = normalize(vWP2 - cameraPosition), NN = ${v3(F.n)};
  float cosT = clamp(dot(-V, NN), 0.0, 1.0), fr = min(0.08 + 0.92 * pow(1.0 - cosT, 4.0), ${day ? "0.42" : "1.0"});   // ★ F1: capped by day (seen steeply from below the upper floors went to a flat white sky mirror)
  vec3 R = reflect(V, NN);
  // the reflected world: an overcast sky above the horizon, the street and the towers across it below (soft verticals)
  float ry = R.y;
  vec3 sky = ${day ? "mix(vec3(0.40, 0.47, 0.58), vec3(0.20, 0.28, 0.42), smoothstep(0.0, 0.5, ry))" : "mix(vec3(0.10, 0.16, 0.28), vec3(0.02, 0.05, 0.12), smoothstep(0.0, 0.6, ry))"};
  float bands = smoothstep(0.42, 0.5, fract(atan(R.x, R.z) * 5.3 + 0.3)) * (1.0 - smoothstep(${day ? "0.3, 0.75" : "0.08, 0.32"}, ry));
  // ★ F1: by day the reflected sky carries soft cloud masses and the towers across the street rise high in it (no flat white field)
  float cl = ${day ? "0.5 + 0.5 * sin(R.x * 7.0 + sin(R.y * 9.0) * 1.7) * sin(R.z * 5.0 + R.y * 4.0)" : "0.5"};
  vec3 refl = mix(sky * ${day ? "(0.72 + 0.4 * cl)" : "1.0"}, sky * ${day ? "0.5" : "0.5"}, bands);
  refl = mix(refl, ${day ? "vec3(0.30, 0.33, 0.36)" : "vec3(0.03, 0.04, 0.06)"}, smoothstep(0.0, -0.25, ry));
  // each unitised pane its own slight tilt/tint (real curtain walls are never one mirror), per 1.5 m bay and floor
  float pv = h2h(vec3(floor((dot(vWP2, ${v3(F.ax)}) + 60.0) / 1.5), floor((vWP2.y - 8.0) / 4.0), 3.0));
  refl *= 0.86 + 0.26 * pv;
  float tr = ${day ? "0.34" : "0.9"} * (1.0 - fr);
  totalEmissiveRadiance += room * tr * vec3(0.9, 0.96, 1.0) * ${lit.toFixed(3)} + refl * (${day ? "0.15" : "0.12"} + ${day ? "0.5" : "0.6"} * fr);
}`);
  };
  m.customProgramCacheKey = () => "h2glass" + key;
  mats.set(key, m);
  return m;
};
