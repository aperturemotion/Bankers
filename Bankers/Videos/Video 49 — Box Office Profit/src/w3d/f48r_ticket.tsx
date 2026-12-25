// @ts-nocheck
// ★ V48 revision 1, builder F — THE AIR TICKET (Timur: "make the air ticket more detailed"): a printed card with a real perforated tear line (small holes and a round nick
//   at each end), a stub with a bar code, guilloche paper, FLYING across it, a route with a plane between a wintry town and a tower, printed fields in words; the card has
//   thickness and a soft bend, and lies on its navy paper sleeve. Origin = the tabletop under its centre; the text reads from +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { grain, plain } from "./f48_pbr";

export const TW = 0.285, TH = 0.12;
const PX = 0.0835, T = 0.0007;                                              // the tear line's x (from the centre); the card's thickness
const T_ = (c, s, x, y, px, wt, col, al = "left", tr = 0, max) => { c.font = `${wt} ${px}px ${BODY}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = `${tr}px`; max ? c.fillText(s, x, y, max) : c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; };
const plane = (c, x, y, k, col, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, k); c.fillStyle = col; c.beginPath(); c.moveTo(100, 0); c.bezierCurveTo(98, -10, 82, -12, 66, -12); c.lineTo(28, -12); c.lineTo(-18, -78); c.lineTo(-38, -78); c.lineTo(-14, -12); c.lineTo(-62, -10); c.lineTo(-82, -36); c.lineTo(-98, -36); c.lineTo(-86, 0); c.lineTo(-98, 36); c.lineTo(-82, 36); c.lineTo(-62, 10); c.lineTo(-14, 12); c.lineTo(-38, 78); c.lineTo(-18, 78); c.lineTo(28, 12); c.lineTo(66, 12); c.bezierCurveTo(82, 12, 98, 10, 100, 0); c.fill(); c.restore(); };
const NAVY = "#12305F", RED = "#B4212E", INK = "#14233F", SOFT = "#40516E";
const paper = (c, w, h, base, spk) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? spk : "255,255,255"},${0.05 + 0.05 * rnd(i * 9)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3 + 8 * rnd(i * 5), 2); } };
const cardTex = () => canvasTex("f48r_ticket", 4096, Math.round(4096 * TH / TW), (c, w, h) => {
  const px = (PX + TW / 2) / TW * w, S = w / TW;                            // px: the tear line; S: pixels per metre
  paper(c, w, h, "#F6F0E1", "120,96,52");
  // guilloche: fine interlaced waves, the security paper of a real ticket
  c.lineWidth = 3; for (let k = 0; k < 30; k++) { c.strokeStyle = k % 2 ? "rgba(52,104,176,0.17)" : "rgba(180,33,46,0.09)"; c.beginPath(); for (let x = 0; x <= w; x += 16) { const y = h * 0.56 + Math.sin(x * 0.0042 + k * 0.21) * h * 0.3 * Math.cos(k * 0.105) + (k - 15) * 9; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  // the head band
  const hb = h * 0.17; c.fillStyle = NAVY; c.fillRect(0, 0, w, hb); c.fillStyle = RED; c.fillRect(0, hb, w, 16);
  plane(c, 190, hb / 2, 1.12, "#FFFFFF", -0.42); T_(c, "AIR TICKET", 350, hb * 0.7, 172, 800, "#FFFFFF", "left", 16); T_(c, "WINTER HOLIDAYS", px - 90, hb * 0.66, 116, 600, "#BFD5F2", "right", 10); T_(c, "STUB", px + 100, hb * 0.7, 150, 800, "#FFFFFF", "left", 8); plane(c, w - 130, hb / 2, 0.8, "#FFFFFF", -0.42);
  // FLYING
  let f = 830; c.font = `800 ${f}px ${BODY}`; while (c.measureText("FLYING").width > px - 210) { f -= 6; c.font = `800 ${f}px ${BODY}`; } T_(c, "FLYING", px / 2 - 4, hb + 90 + f * 0.7, f, 800, NAVY, "center");
  const by = hb + 90 + f * 0.7;                                             // FLYING's baseline
  // the route: a snowy town → a tower, a dotted flight path, the plane on it
  const ry = by + 200, x0 = 150, x1 = px - 190; c.fillStyle = INK; for (const [a, b] of [[0, 70], [76, 96], [178, 60]]) { c.fillRect(x0 + a, ry - b, 62, b); c.beginPath(); c.moveTo(x0 + a - 12, ry - b); c.lineTo(x0 + a + 31, ry - b - 46); c.lineTo(x0 + a + 74, ry - b); c.fill(); }
  c.fillStyle = "#F6D58A"; for (const [a, b] of [[20, 46], [96, 66], [96, 34], [198, 38]]) c.fillRect(x0 + a, ry - b, 22, 22);
  c.fillStyle = INK; c.fillRect(x1 + 12, ry - 96, 34, 96); c.beginPath(); c.moveTo(x1 - 20, ry - 150); c.lineTo(x1 + 78, ry - 150); c.lineTo(x1 + 58, ry - 92); c.lineTo(x1, ry - 92); c.fill(); c.fillRect(x1 - 10, ry - 166, 78, 14); c.fillRect(x1 + 26, ry - 196, 6, 32); c.fillStyle = "#F6D58A"; c.fillRect(x1 + 2, ry - 138, 54, 22);
  c.strokeStyle = RED; c.lineWidth = 15; c.lineCap = "round"; c.setLineDash([4, 40]); c.beginPath(); c.moveTo(x0 + 300, ry - 20); c.quadraticCurveTo((x0 + x1) / 2 + 130, ry - 190, x1 - 60, ry - 40); c.stroke(); c.setLineDash([]); plane(c, (x0 + x1) / 2 + 150, ry - 106, 1.7, RED, 0.03);
  c.strokeStyle = "rgba(18,48,95,0.55)"; c.lineWidth = 5; c.beginPath(); c.moveTo(110, ry + 26); c.lineTo(px - 110, ry + 26); c.stroke();
  // printed fields, in words
  const F = [["PASSENGER", "HOLIDAY TRAVELER", 110], ["SEAT", "WINDOW", 1290], ["GATE", "SEE SCREEN", 1880], ["CLASS", "ECONOMY", 2640]]; for (const [a, b, x] of F) { T_(c, a, x, ry + 108, 68, 700, SOFT, "left", 5); T_(c, b, x, ry + 216, 108, 800, INK, "left", 0); }
  // the stub: bar code, fields, a stamp
  const sx = px + 110; T_(c, "FLYING", sx, hb + 250, 200, 800, NAVY, "left", 2, w - sx - 90); T_(c, "SEAT", sx, hb + 350, 62, 700, SOFT, "left", 5); T_(c, "WINDOW", sx, hb + 440, 92, 800, INK, "left"); T_(c, "HOME BY CHRISTMAS", sx, h - 74, 66, 700, RED, "left", 2, w - sx - 90);
  let x = sx; for (let i = 0; x < w - 100; i++) { const q = 7 + 21 * Math.pow(rnd(i * 3 + 5), 1.6); c.fillStyle = "#10192B"; c.fillRect(x, hb + 510, Math.min(q, w - 92 - x), h - hb - 700); x += q + 8 + 17 * rnd(i * 5 + 2); }
  // cut: the tear line's holes, its two nicks, the round corners
  const cutOut = () => { c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; const N = 26; for (let i = 0; i < N; i++) { c.beginPath(); c.arc(px, h * (0.05 + 0.9 * i / (N - 1)), 0.00105 * S, 0, 7); c.fill(); } for (const y of [0, h]) { c.beginPath(); c.arc(px, y, 0.0034 * S, 0, 7); c.fill(); } const r = 0.0036 * S; for (const [x, y, a, b] of [[0, 0, 1, 1], [w, 0, -1, 1], [w, h, -1, -1], [0, h, 1, -1]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + a * r, y); c.quadraticCurveTo(x, y, x, y + b * r); c.closePath(); c.fill(); } c.restore(); };
  // handling: soft wear along the edges, a faint fold
  const e = c.createLinearGradient(0, 0, 0, h); e.addColorStop(0, "rgba(255,255,255,0.10)"); e.addColorStop(0.04, "rgba(0,0,0,0)"); e.addColorStop(0.96, "rgba(0,0,0,0)"); e.addColorStop(1, "rgba(120,86,40,0.20)"); c.fillStyle = e; c.fillRect(0, 0, w, h); cutOut();
});
const sleeveTex = () => canvasTex("f48r_sleeve", 2048, Math.round(2048 * 0.136 / 0.298), (c, w, h) => {
  paper(c, w, h, "#1C4482", "0,0,0"); for (let j = 0; j < 7; j++) for (let i = 0; i < 13; i++) plane(c, 70 + i * 165 + (j % 2) * 82, 60 + j * 150, 0.3, "rgba(190,214,246,0.5)", -0.45);
  c.fillStyle = "#16386E"; c.fillRect(0, 18, w, 76); c.fillStyle = "#EDF3FB"; c.fillRect(0, 12, w, 5); T_(c, "TICKET AND BOARDING PASS", 56, 78, 58, 800, "#EDF3FB", "left", 10); for (let i = 0; i < 3; i++) plane(c, w - 90 - i * 120, 56, 0.4, "#EDF3FB", -0.3);
});
// the bend: the card lifts softly to its two ends, more at the stub's far corner
const lift = (x, z) => 0.0052 * Math.pow(Math.abs(x) / (TW / 2), 2.6) + 0.0046 * Math.pow(Math.max(0, x / (TW / 2)), 3) * Math.pow(Math.max(0, 0.5 - z / TH), 1.2), grad = (x, z) => { const e = 1e-4; return [(lift(x + e, z) - lift(x - e, z)) / (2 * e), (lift(x, z + e) - lift(x, z - e)) / (2 * e)]; };
// one face of the card: an even grid (no T-junctions, so the bend never opens a crack); the holes, nicks and round corners are cut out of the print's alpha
const face = () => { const nx = 110, nz = 40, pos = [], nor = [], uv = [], idx = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = (i / nx - 0.5) * TW, z = (j / nz - 0.5) * TH, [gx, gz] = grad(x, z), v = new THREE.Vector3(-gx, 1, -gz).normalize(); pos.push(x, lift(x, z), z); nor.push(v.x, v.y, v.z); uv.push(i / nx, 1 - j / nz); } for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; };
// its cut edge, all round but for the corners and the two nicks
const edge = () => { const pos = [], nor = [], idx = [], r = 0.0036, n = 0.0034, run = (P, nn) => { P.forEach(([x, z], i) => { const y = lift(x, z), k = pos.length / 3; pos.push(x, y - T, z, x, y, z); nor.push(...nn, ...nn); if (i) idx.push(k - 2, k, k - 1, k - 1, k, k + 1); }); }; const L = (a, b, f, m = 60) => Array.from({ length: m + 1 }, (_, i) => f(a + (b - a) * i / m)); for (const q of [-1, 1]) { run(L(-TW / 2 + r, PX - n, (x) => [x, q * TH / 2]), [0, 0, q]); run(L(PX + n, TW / 2 - r, (x) => [x, q * TH / 2], 24), [0, 0, q]); run(L(-TH / 2 + r, TH / 2 - r, (z) => [q * TW / 2, z], 24), [q, 0, 0]); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g; };
// a paper leaf w × d, cut away where the card covers it (only its edges are ever seen, and no two near-coplanar faces lie over each other)
const sheet = (w, d) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -d / 2); s.lineTo(w / 2, -d / 2); s.lineTo(w / 2, d / 2); s.lineTo(-w / 2, d / 2); s.closePath(); const q = new THREE.Path(), a = TW / 2 - 0.007, y0 = -TH / 2 - 0.0115 + 0.0, y1 = TH / 2 - 0.0225; q.moveTo(-a, y0 + 0.007); q.lineTo(-a, y1); q.lineTo(a, y1); q.lineTo(a, y0 + 0.007); q.closePath(); s.holes.push(q); const g = new THREE.ExtrudeGeometry(s, { depth: 0.0006, bevelEnabled: false }), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / d + 0.5); g.rotateX(-Math.PI / 2); return g; };
export const Ticket = () => {
  const g = useMemo(() => [face(), edge()], []), m = useMemo(() => { const q = grain("painted_plaster_wall", 0.4, { rough: 0.72, ns: 0.05, env: 0.35 }).clone(); q.normalMap = null; q.roughnessMap = null; q.map = cardTex(); q.alphaTest = 0.5; const u = new THREE.MeshStandardMaterial({ color: "#D9CDB2", roughness: 0.9, side: THREE.DoubleSide }); return [q, u]; }, []);
  const sl = useMemo(() => new THREE.MeshStandardMaterial({ map: sleeveTex(), roughness: 0.74, envMapIntensity: 0.4 }), []), leaf = useMemo(() => [[0.3, 0.139], [0.296, 0.136]].map(([a, b]) => sheet(a, b)), []);
  return (<group>
    {/* the sleeve: two leaves of navy paper, the upper one a little short so both edges show */}
    <mesh geometry={leaf[0]} position={[-0.001, 0.0004, -0.0115]} rotation-y={0.004} material={plain("#173B72", 0.8)} />
    <mesh geometry={leaf[1]} position={[-0.001, 0.0024, -0.0125]} rotation-y={0.012} material={sl} />
    <group position={[0.002, 0.0062, 0.0045]} rotation-y={-0.006}><mesh geometry={g[0]} material={m[0]} /><mesh geometry={g[1]} material={m[1]} /></group>
  </group>);
};
