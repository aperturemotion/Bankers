// @ts-nocheck
// ★ V49 builder E — THE GIANT SCOREBOARD: a 92 × 57 m LED wall over the open end of the bowl, in a deep steel frame on two lattice legs with cross trusses, catwalks and rails,
//   a clamp-light row under it. Pages: TICKET SALES → SOLD $1.08B → SOLD $1.08B / NEEDS $2.5B FORBES EST. → 43%. A page rolls up in 4 frames and stands on its word.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Batch, T, TN, S, Glo, canvasTex, cap, rnd, mat4, sm, softT } from "./e49_kit";
import { BOARD, T_SOLD, T_NEEDS, T_43 } from "./e49_stadcam";
const W = 2944, HH = 1824, WHITE = "#F6F9FF", GOLD = "#FFC247", ICE = "#A9C8F5";   // 32 px a metre
const ground = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#071A3C"); g.addColorStop(0.55, "#0C2C62"); g.addColorStop(1, "#081D44"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(120,170,240,0.30)"; c.lineWidth = 10; c.strokeRect(44, 44, w - 88, h - 88); };
// the wall is built of cabinets: faint seams, one cabinet a shade off here and there
const seams = (c, w, h) => { for (let x = 0; x < w; x += 92) for (let y = 0; y < h; y += 91.2) if (rnd(x * 3 + y) > 0.72) { c.fillStyle = rnd(x + y * 7) > 0.5 ? "rgba(255,255,255,0.016)" : "rgba(0,0,10,0.03)"; c.fillRect(x, y, 92, 92); } c.fillStyle = "rgba(0,4,16,0.24)"; for (let x = 92; x < w; x += 92) c.fillRect(x - 1, 0, 2, h); for (let y = 91.2; y < h; y += 91.2) c.fillRect(0, y - 1, w, 2); };
const page = (k, draw) => canvasTex("e49_page" + k, W, HH, (c, w, h) => { ground(c, w, h); draw(c, w, h); seams(c, w, h); });
const pages = () => [
  page(0, (c, w, h) => { cap(c, "TICKET", w / 2, 860, 420, { color: WHITE, track: 0.03, maxW: w - 300 }); cap(c, "SALES", w / 2, 1420, 420, { color: WHITE, track: 0.03, maxW: w - 300 }); }),
  page(1, (c, w, h) => { cap(c, "SOLD", w / 2, 560, 260, { color: ICE, track: 0.08 }); cap(c, "$1.08B", w / 2, 1430, 620, { color: WHITE, w: 800, track: -0.01, maxW: w - 250 }); }),
  page(2, (c, w, h) => { const x0 = 170, x1 = w - 170; cap(c, "SOLD", x0, 460, 172, { color: ICE, track: 0.05, align: "left" }); cap(c, "$1.08B", x1, 577, 415, { color: WHITE, w: 800, align: "right" }); c.fillStyle = "rgba(150,190,245,0.55)"; c.fillRect(x0, 722, x1 - x0, 10);
    cap(c, "NEEDS", x0, 1167, 172, { color: ICE, track: 0.03, align: "left" }); cap(c, "$2.5B", x1, 1284, 415, { color: GOLD, w: 800, align: "right" }); cap(c, "FORBES EST.", x1, 1590, 176, { color: ICE, track: 0.03, align: "right" }); }),
  page(3, (c, w, h) => { cap(c, "43%", w / 2, 1235, 960, { color: GOLD, w: 900, track: -0.02, maxW: w - 260 }); cap(c, "OF BREAK-EVEN, FORBES EST.", w / 2, 1610, 168, { color: WHITE, track: 0.02, maxW: w - 280 }); }),
];
const VS = "varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
const FS = "uniform sampler2D tA; uniform sampler2D tB; uniform float uR; varying vec2 vU; void main(){ float y = vU.y - uR; vec4 q = y < 0.0 ? texture2D(tB, vec2(vU.x, y + 1.0)) : texture2D(tA, vec2(vU.x, y)); gl_FragColor = vec4(q.rgb * 1.04, 1.0);\n#include <colorspace_fragment>\n }";
const legs = () => {
  const B = new Batch(), { w, h, y, z } = BOARD, y0 = y - h / 2, y1 = y + h / 2;
  B.rbox("frame", [0, y1 + 1.0, z - 1.6], [w + 4.4, 2.0, 4.4], 0.3); B.rbox("frame", [0, y0 - 1.0, z - 1.6], [w + 4.4, 2.0, 4.4], 0.3); for (const s of [-1, 1]) B.rbox("frame", [s * (w / 2 + 1.1), y, z - 1.6], [2.2, h + 4, 4.4], 0.3); B.box("back", [0, y, z - 2.2], [w, h, 1.6]);
  for (const s of [-1, 1]) for (const dx of [18, 34]) { const X = s * dx, q = (i, yy) => [X + (i & 1 ? 1.9 : -1.9), yy, z - 3.2 - (i & 2 ? 4.2 : 0)]; for (let i = 0; i < 4; i++) B.rod("steel", q(i, 0), q(i, y1 - 2), 0.42, 8); for (let l = 0; l < 10; l++) { const a = (l * (y1 - 2)) / 10, b = ((l + 1) * (y1 - 2)) / 10; for (const [i, j] of [[0, 1], [1, 3], [3, 2], [2, 0]]) { B.rod("steel", q(i, a), q(j, b), 0.17, 6); B.rod("steel", q(i, b), q(j, b), 0.17, 6); } } }
  for (const yy of [y0 - 2.2, y1 + 2.1]) { B.box("cat", [0, yy, z + 0.6], [w + 4, 0.16, 1.7]); for (let i = 0; i <= 40; i++) B.rod("steel", [-(w + 4) / 2 + (i * (w + 4)) / 40, yy, z + 1.4], [-(w + 4) / 2 + (i * (w + 4)) / 40, yy + 1.15, z + 1.4], 0.05, 5); for (const k of [0.6, 1.15]) B.rod("steel", [-(w + 4) / 2, yy + k, z + 1.4], [(w + 4) / 2, yy + k, z + 1.4], 0.055, 6); }
  for (let i = 0; i < 17; i++) { const x = -44 + i * 5.5; B.rbox("head", [x, y1 + 2.7, z + 1.2], [1.2, 0.8, 0.8], 0.1); }
  return B.group({ frame: TN("rusty_painted_metal", 5, "#2F4668", { rough: 0.6, metal: 0.4, ns: 0.4 }), back: S("#1A2536", 0.8), steel: TN("rusty_painted_metal", 2, "#8397B1", { rough: 0.6, metal: 0.4, ns: 0.4 }), cat: S("#48566B", 0.7, 0.3), head: S("#1C2430", 0.5, 0.5) });
};
export const Board = ({ f }) => {
  const g = useMemo(legs, []), P = useMemo(pages, []);
  const m = useMemo(() => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS.replace(/\\n/g, "\n"), uniforms: { tA: { value: null }, tB: { value: null }, uR: { value: 0 } }, fog: false, toneMapped: false }), []);
  const cuts = [T_SOLD, T_NEEDS, T_43]; let i = 0; while (i < 3 && f >= cuts[i] - 2) i++;   // the page coming in (or standing)
  const r = i === 0 ? 1 : sm((f - (cuts[i - 1] - 2)) / 4);
  m.uniforms.tA.value = P[Math.max(0, i - 1)]; m.uniforms.tB.value = P[i]; m.uniforms.uR.value = r;
  const { w, h, y, z } = BOARD;
  return <group><primitive object={g} /><mesh position={[0, y, z + 0.9]} material={m} userData={{ noShadow: true }}><planeGeometry args={[w, h]} /></mesh></group>;
};
