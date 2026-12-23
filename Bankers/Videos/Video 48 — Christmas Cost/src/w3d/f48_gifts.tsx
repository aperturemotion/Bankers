// @ts-nocheck
// ★ V48 builder F — SMALL WRAPPED GIFTS (patterned paper, satin ribbon, a tied bow or a flat band, some with a small card tag) and their toss onto the pan:
//   each is lobbed in on a free-fall parabola and lands ON its word, resting on the pan or on the gifts under it.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { worldUV, Parts } from "./ceq_kit";
import { grain, tileTex, plain } from "./f48_pbr";
import { MovingBlob } from "./b_shade41";

const N = 1024;
const flake = (c, x, y, r, col) => { c.strokeStyle = col; c.lineWidth = r * 0.1; c.lineCap = "round"; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const L = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, y + Math.sin(a) * u + Math.cos(a) * v]; c.beginPath(); c.moveTo(x, y); c.lineTo(...L(r, 0)); for (const u of [0.45, 0.72]) for (const s of [-1, 1]) { c.moveTo(...L(r * u, 0)); c.lineTo(...L(r * (u + 0.2), s * r * 0.22)); } c.stroke(); } };
const PAPERS = {
  stripe: (c) => { c.fillStyle = "#F3EBDD"; c.fillRect(0, 0, N, N); for (let i = -8; i < 17; i++) { c.fillStyle = i % 4 === 0 ? "#2C6A47" : "#A81E2B"; const w = i % 4 === 0 ? 22 : 62; c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128 + w, 0); c.lineTo(i * 128 + w + N, N); c.lineTo(i * 128 + N, N); c.fill(); } },
  flake: (c) => { c.fillStyle = "#17386B"; c.fillRect(0, 0, N, N); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) flake(c, 128 + i * 256, 128 + j * 256, (i + j) % 2 ? 62 : 92, "#E8F0FB"); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { c.fillStyle = "#C9D9F0"; c.beginPath(); c.arc(i * 256, j * 256, 12, 0, 7); c.fill(); } },
  holly: (c) => { c.fillStyle = "#215A3E"; c.fillRect(0, 0, N, N); for (let i = 0; i < 16; i++) { const x = 128 + (i % 4) * 256, y = 128 + Math.floor(i / 4) * 256, r = (i % 3) * 1.1; c.save(); c.translate(x, y); c.rotate(r); for (const s of [-1, 1]) { c.fillStyle = "#8FBF8E"; c.beginPath(); c.moveTo(0, 0); for (let k = 0; k <= 4; k++) c.quadraticCurveTo(s * (12 + k * 20), -24, s * (24 + k * 20), -14 - (k % 2) * 16); for (let k = 4; k >= 0; k--) c.quadraticCurveTo(s * (12 + k * 20), 24, s * (4 + k * 20), 14 + (k % 2) * 14); c.fill(); } c.fillStyle = "#D43A3A"; for (const [a, b] of [[-12, 10], [12, 12], [0, -10]]) { c.beginPath(); c.arc(a, b, 15, 0, 7); c.fill(); } c.restore(); } },
  gold: (c) => { c.fillStyle = "#C9A25A"; c.fillRect(0, 0, N, N); for (let i = 0; i < 32; i++) { const x = (i % 8) * 128 + 64, y = Math.floor(i / 8) * 256 + (i % 2 ? 192 : 64), r = 34; c.fillStyle = "#FBF1D8"; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, q = k % 2 ? r * 0.42 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); } },
  plaid: (c) => { c.fillStyle = "#9C1F2B"; c.fillRect(0, 0, N, N); for (let i = 0; i < 4; i++) for (const v of [0, 1]) { const d = (a, w, col) => { c.fillStyle = col; v ? c.fillRect(i * 256 + a, 0, w, N) : c.fillRect(0, i * 256 + a, N, w); }; d(30, 86, "rgba(18,52,38,0.62)"); d(66, 12, "rgba(240,214,140,0.9)"); d(180, 8, "rgba(250,240,220,0.85)"); d(204, 8, "rgba(250,240,220,0.85)"); } for (let i = 0; i < N; i += 4) { c.fillStyle = "rgba(0,0,0,0.06)"; c.fillRect(0, i, N, 1); } },
  kraft: (c) => { c.fillStyle = "#B78B5E"; c.fillRect(0, 0, N, N); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "80,50,24" : "230,200,160"},0.16)`; c.fillRect(rnd(i * 3) * N, rnd(i * 7) * N, 3 + 12 * rnd(i * 5), 1.4); } for (let i = 0; i < 9; i++) flake(c, 170 + (i % 3) * 341, 170 + Math.floor(i / 3) * 341, 72, "#F6EEE0"); },
};
export const paper = (k) => grain("painted_plaster_wall", 0.22, { color: "#FFFFFF", rough: 0.62, ns: 0.14, env: 0.5, map: tileTex("wrap_" + k, N, 0.16, PAPERS[k]) });
const satin = (col) => grain("Fabric030", 0.03, { color: col, rough: 0.55, ns: 0.18, env: 0.9, phys: { sheen: 1, sheenColor: "#FFFFFF", sheenRoughness: 0.35 } });
export const tagTex = (t) => canvasTex("f48_tag_" + t, 1024, 576, (c, w, h) => { c.fillStyle = "#F6EFE0"; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(120,96,60,${0.06 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 4, 2); } c.strokeStyle = "#A81E2B"; c.lineWidth = 10; c.strokeRect(34, 34, w - 68, h - 68); let px = 236; c.font = `800 ${px}px ${BODY}`; while (c.measureText(t).width > w - 190 && px > 80) { px -= 6; c.font = `800 ${px}px ${BODY}`; } c.fillStyle = "#0B1F3A"; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillText(t, w / 2, h / 2 + px * 0.35); });
let BOW = null;
const bowGeo = () => {
  if (BOW) return BOW; const P = new Parts();
  for (const [a, s] of [[0, 1], [Math.PI, 1], [0.9, 0.82], [Math.PI + 0.9, 0.82], [2.1, 0.7], [Math.PI + 2.1, 0.7]]) {
    const pos = [], idx = [], uv = [];
    for (let i = 0; i <= 20; i++) { const t = i / 20 * Math.PI * 2, r = 0.0165 * s * (1 - Math.cos(t)), y = 0.0025 + 0.0125 * s * Math.sin(t) * (0.35 + 0.65 * Math.sin(t / 2)) + 0.0035 * s * (1 - Math.cos(t)) + 0.006; const hw = 0.0068 * s * (0.55 + 0.45 * Math.min(1, r / 0.02)); for (const k of [-1, 1]) { pos.push(r, y, k * hw); uv.push(i * 0.004, k * hw); } if (i < 20) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); q.rotateY(a); q.computeVertexNormals(); P.geo("m", q);
  }
  const k = new THREE.SphereGeometry(0.0066, 16, 12); k.scale(1, 0.9, 1); k.translate(0, 0.006, 0); P.geo("m", k);
  return (BOW = P.build().m);
};
/** a gift w × h × d standing on y = 0 */
export const Gift = ({ s: [w, h, d], paper: pk, ribbon = "#B3202C", bow = true, tag = null, bs = 1 }) => {
  const box = useMemo(() => worldUV(new RoundedBoxGeometry(w, h, d, 3, 0.0022)).translate(0, h / 2, 0), []);
  const rib = useMemo(() => { const P = new Parts(), t = 0.0009, b = Math.min(0.0085, w * 0.1); P.box("m", -b, b, -0.0002, h + t, -d / 2 - t, d / 2 + t, 0.0004); P.box("m", -w / 2 - t, w / 2 + t, -0.0002, h + t * 0.9, -b, b, 0.0004); return P.build().m; }, []);
  const rm = satin(ribbon), rm2 = useMemo(() => { const m = rm.clone(); m.side = THREE.DoubleSide; return m; }, [rm]);
  const tm = useMemo(() => tag && [0, 1, 2, 3, 4, 5].map((i) => i === 4 ? new THREE.MeshStandardMaterial({ map: tagTex(tag), roughness: 0.8 }) : plain("#EFE6D3", 0.9)), []);
  return (<group>
    <mesh geometry={box} material={paper(pk)} /><mesh geometry={rib} material={rm} />
    {bow && <mesh geometry={bowGeo()} material={rm2} position={[0, h + 0.0008, 0]} scale={bs} rotation-y={0.5} />}
    {tag && <group position={[w * 0.1, h * 0.5, d / 2 + 0.0042]} rotation={[-0.04, 0, -0.09]}><mesh material={tm}><boxGeometry args={[0.056, 0.0315, 0.0009]} /></mesh><mesh position={[-0.02, 0.0205, -0.0008]} rotation-z={0.5} material={plain("#C9B48C", 0.8)}><cylinderGeometry args={[0.0006, 0.0006, 0.02, 6]} /></mesh></group>}
  </group>);
};
const G_ = 9.81 / 900;   // m per frame²
/** a lob by someone beside the camera: up from under the frame, over the table's edge, through the stirrup, down ONTO its place at `land`
 *  (vy = the speed it lands with; vx, vz = where it comes from). null = not thrown yet */
export const fallAt = (f, land, { n = 25, vx = 0, vz = 0.07, vy = 0.0766 } = {}) => {
  const u = land - f; if (u > n) return null;
  if (u <= 0) { const t = -u; return { o: [0, t < 7 ? 0.005 * Math.sin(Math.PI * t / 7) : 0, 0], r: 0 }; }
  return { o: [vx * u, vy * u - 0.5 * G_ * u * u, vz * u], r: u / n };
};
export const Falling = ({ f, land, p, ry = 0, spin = [2.4, 1.1, -1.6], opt, foot, children }) => {
  const q = fallAt(f, land, opt); if (!q) return null;
  return (<group>
    <group position={[p[0] + q.o[0], p[1] + q.o[1], p[2] + q.o[2]]} rotation={[spin[0] * q.r, ry + spin[1] * q.r, spin[2] * q.r]}>{children}</group>
    {foot && <MovingBlob p={[p[0] + 0.004, p[1] + 0.0012, p[2] + 0.003]} w={foot[0] * 1.55} d={foot[1] * 1.55} ry={ry} k={q.r > 0.16 ? 0 : 0.62 * (1 - q.r / 0.16)} kind="rect" />}
  </group>);
};
