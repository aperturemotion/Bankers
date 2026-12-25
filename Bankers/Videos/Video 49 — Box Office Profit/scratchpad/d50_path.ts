// checks the film's path against the towers and the camera; prints the lead's place on screen
import { table, sampleS, leadAt, LEN, BW, FOOT } from "../src/w3d/d50_film";
import { TOWERS, KEEP } from "../src/w3d/d50_castle";
import { ST, KEYS, HOME } from "../src/w3d/bo_castle";
import { WIN, wAt } from "../src/w3d/windows";
import * as THREE from "three";
const T = table(), W = WIN().castle; console.log("len", T.len.toFixed(1), "m, q", T.qlen.toFixed(1), "window", W, "home", HOME);
const obs = [...TOWERS.map(([x, z, r], i) => [`tower${i}`, x, z, r + 0.55, 60]), ["keep", KEEP.x, KEEP.z, KEEP.R + 1.35, 33], ["keepspire", KEEP.x, KEEP.z, 4.9, 60], ["turL", -5.75, -0.35, 1.45, 28], ["turR", 5.75, -0.35, 1.45, 28], ["fleche", 9.25, -8.2, 1.0, 29]] as any[];
for (const [n, x, z, r, top] of obs) { let m = 1e9, at = 0; for (let s = 0; s < T.len; s += 0.1) { const o = sampleS(s); for (const k of [-1, 0, 1]) { const p = o.p.clone().addScaledVector(o.d, k * o.w / 2); if (p.y < top) { const d = Math.hypot(p.x - x, p.z - z) - r; if (d < m) { m = d; at = s; } } } } console.log(n, "clear", m.toFixed(2), "at s", at.toFixed(1)); }
const sh = ST.shots(); const cam = new THREE.PerspectiveCamera(52, 1080 / 1920, 0.05, 600), K = 0.25;
const DR = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const px = (f, p) => { const k = sh[f - W.start], d = DR(f); cam.fov = k.fov; cam.position.set(k.pos[0] + d[0], k.pos[1] + d[1], k.pos[2] + d[2]); cam.lookAt(k.target[0], k.target[1], k.target[2]); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); const v = new THREE.Vector3(2000 + p.x * K, p.y * K, p.z * K).project(cam); return [Math.round((v.x + 1) * 540), Math.round((1 - v.y) * 960), v.z < 1]; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
for (let f = W.start + 1; f <= W.end; f += f < HOME + 2 ? 3 : 4) { const k = sh[f - W.start], c = V((k.pos[0] - 2000) / K, k.pos[1] / K, k.pos[2] / K), sL = leadAt(f, W.start, HOME), o = sampleS(sL); let near = 1e9; for (let s = Math.max(0, sL - 30); s < sL; s += 0.3) { const q = sampleS(s); if (o.q - q.q < LEN) near = Math.min(near, q.p.distanceTo(c)); }
  const zb = 1.3, cap = (y0, h) => { const a = px(f, V(0, y0, zb)), b = px(f, V(0, y0 + h, zb)); return Math.abs(a[1] - b[1]); }; const y1 = FOOT + 0.045 * BW + 0.543 * BW * 0.5;
  console.log(f, "cam", c.toArray().map((x) => x.toFixed(1)).join(), "lead", px(f, o.p).slice(0, 2).join(), "w", o.w.toFixed(1), "nearest film", near.toFixed(1), "| $540M mid", px(f, V(0, y1, zb))[1], "cap", cap(y1, 1.17), "| DISNEY top", px(f, V(0, y1 + 4.45 + 1.4, zb))[1], "| deck", px(f, V(0, 0, 0))[1], "| gate top", px(f, V(0, 7.4, 0))[1], "side", px(f, V(2.9, 3, 0))[0]); }
const PI = 19 / 35; console.log("steps in pictures:", Array.from({ length: HOME - W.start }, (_, i) => { const f = W.start + 1 + i, q = (x) => sampleS(leadAt(x, W.start, HOME)).q; return ((q(f) - q(f - 1)) / PI).toFixed(2); }).join(" ")); console.log("metres:", Array.from({ length: HOME - W.start }, (_, i) => (leadAt(W.start + 1 + i, W.start, HOME) - leadAt(W.start + i, W.start, HOME)).toFixed(1)).join(" "));
process.exit(0);
