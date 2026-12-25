// @ts-nocheck
// ★ V49 rev 2 builder F — THE TICKET PRINTING HOUSE (window "press"): "In 2019, Avengers: Endgame sold $2.8 billion of tickets. Deadline estimated Disney's share at $1.18 billion."
//   We see movie tickets being printed by the thousand and piling up, because the voice says how many tickets the film sold.
//   Out of the dark of a brass mouth a web of red tickets (AVENGERS: ENDGAME, 2019, ADMIT ONE) shoots between rollers; the camera draws back past the old iron press and its show card while
//   bundles of tickets land on the carved oak table: $2.8B TICKETS SOLD on "$2.8 billion", then $1.18B DISNEY'S SHARE, DEADLINE EST. on "$1.18 billion.", the towers exactly 2.797 : 1.18.
//   Out: a wide sheet of cream ticket paper sweeps up across the lens (→ the lobby's cream marble).
import React from "react";
import * as THREE from "three";
import { FRedraw, MAT, canvasTex, clamp01, fibres, once, press, tube, PAPER } from "./f50_kit";
import { O, W0, t0, END, BIL, SHARE, IN, PG0, shots, poseAt } from "./f50_lay";
import { lerp } from "./kit";
import { drawTicket } from "./f50_ticket";
import { Press } from "./f50_press";
import { Towers } from "./f50_towers";
import { Room } from "./f50_room";
// ── the sun: from the upper left, through a tall window (its bars lie soft on the far wall), one fine shadow map ──
const cookie = () => canvasTex("f50_cookie", 512, 512, (c, W, H) => { c.fillStyle = "#000"; c.fillRect(0, 0, W, H); c.filter = "blur(9px)"; c.fillStyle = "#fff"; c.fillRect(20, 20, W - 40, H - 40); c.fillStyle = "rgba(0,0,0,.62)"; for (const x of [92, 420]) c.fillRect(x - 7, 0, 14, H); for (const y of [70, 442]) c.fillRect(0, y - 7, W, 14); c.filter = "none"; });
const SunSpot = () => { const o = once("sunT", () => { const q = new THREE.Object3D(); q.position.set(0.05, 1.12, -0.35); return q; }); return (<><primitive object={o} /><spotLight castShadow position={[-3.6, 4.6, 4.2]} target={o} intensity={3.6} decay={0} distance={0} angle={0.36} penumbra={0.55} color="#FFE9C8" map={cookie()} shadow-mapSize-width={4096} shadow-mapSize-height={4096} shadow-bias={-0.00035} shadow-normalBias={0.004} shadow-radius={2} shadow-camera-near={2.5} shadow-camera-far={12} /></>); };
// ── the sheet of ticket paper that sweeps up across the lens ──
const PD = 0.40, SW = 0.30, SL = 0.62;
const sheetT = () => canvasTex("f50_sweep", 1536, 3174, (c, W, H) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); fibres(c, W, H, 3000, 71, 1.5); press(c, W, H * 0.3, (x) => { const w = 640, h = 640 / 3; for (let r = 0; r < 4; r++) for (let q = -1; q < 3; q++) drawTicket(x, 116 + q * 662 - 120, 40 + r * 226, w, h); }, { seed: 73, k: 1, grain: 0.3 }); c.fillStyle = "rgba(70,40,20,.7)"; for (let i = 0; i < 80; i++) { c.beginPath(); c.arc((i / 80) * W, 40 + 4 * 226 + 26, 3.4, 0, 7); c.fill(); } });
const Sweep = ({ f }) => { if (f < PG0) return null; const k = poseAt(f), t = clamp01((f - PG0) / (END - 1 - PG0)), e = 0.55 * t + 0.45 * t * t * (3 - 2 * t), top = lerp(-0.16, 0.36, e);   // the leading edge, metres above the lens axis
  const g = once("swG", () => new THREE.PlaneGeometry(SW, SL, 24, 80)), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = 1 - Math.floor(i / 25) / 80, u = (i % 25) / 24 - 0.5, y = top - (1 - v) * SL, lead = Math.max(0, v - 0.72) / 0.28; p.setXYZ(i, u * SW, y, 0.016 * Math.sin((1 - v) * 7 + 2.5 * t) + 0.10 * (1 - t) * lead * lead - 0.05 * u * u); } p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...k.pos), new THREE.Vector3(...k.target), new THREE.Vector3(0, 1, 0))), c = new THREE.Vector3(0, 0, -PD).applyQuaternion(q).add(new THREE.Vector3(...k.pos));
  return <group position={c.toArray()} quaternion={q.toArray()}><mesh geometry={g} material={once("swM", () => new THREE.MeshStandardMaterial({ map: sheetT(), side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.3 }))} userData={{ noShadow: true }} frustumCulled={false} /></group>; };
// ── the first frames: we come out through the dark brass slot (the scene before ends going into one) ──
const slotG = () => once("slG", () => { const s = new THREE.Shape([[-3, -3], [3, -3], [3, 3], [-3, 3]].map((p) => new THREE.Vector2(...p))), a = 0.050, b = 0.0125, h = new THREE.Path(); h.absarc(a - b, 0, b, -Math.PI / 2, Math.PI / 2, false); h.absarc(-a + b, 0, b, Math.PI / 2, 1.5 * Math.PI, false); s.holes.push(h); return new THREE.ShapeGeometry(s, 24); });
const rimG = () => once("slR", () => { const a = 0.050, b = 0.0125, L = []; for (let i = 0; i <= 24; i++) { const t = -Math.PI / 2 + (i / 24) * Math.PI; L.push([a - b + b * Math.cos(t), b * Math.sin(t), 0]); } for (let i = 0; i <= 24; i++) { const t = Math.PI / 2 + (i / 24) * Math.PI; L.push([-a + b + b * Math.cos(t), b * Math.sin(t), 0]); } return tube(L, 0.0022, 220, 12, true); });
const SLN = 10;
const Slot = ({ f }) => { const t = (f - W0.start) / SLN; if (t >= 1 || f <= W0.start) return null; const k = poseAt(f), P0 = new THREE.Vector3(...k.pos), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(P0, new THREE.Vector3(...k.target), new THREE.Vector3(0, 1, 0))), c = new THREE.Vector3(0, -0.004 * (1 - t), -0.25).applyQuaternion(q).add(P0), g = 1.02 / Math.pow(1 - t * 0.985, 1.25);
  return <group position={c.toArray()} quaternion={q.toArray()} scale={[g, g, 1]}><mesh geometry={slotG()} material={once("slM", () => new THREE.MeshBasicMaterial({ color: "#050403", fog: false }))} userData={{ noShadow: true, noCast: true }} frustumCulled={false} /><mesh geometry={rimG()} material={MAT.brass()} position={[0, 0, 0.001]} userData={{ noShadow: true, noCast: true }} frustumCulled={false} /></group>; };
const Scene = ({ f }) => { const lit = f > W0.start && f <= W0.end; return (<group><FRedraw />{lit && <SunSpot />}{lit && <hemisphereLight args={["#FFF4E0", "#8A6440", 0.85]} />}{lit && <pointLight position={[0.9, 1.9, 1.6]} intensity={1.1} decay={1.2} distance={6} color="#FFD9A8" />}<Room f={f} /><Press f={f} /><Towers f={f} /><Sweep f={f} /><Slot f={f} /></group>); };
export const ST = { id: "press", origin: O, from: W0.start - 8, to: W0.end + 8, light: { target: [0, 1, 0], shadowBox: 3, keyI: 0.0, fillI: 0.25, rimI: 0.55, rim: [4, 4, -4] },
  shots,
  Scene, sfx: () => [
    { s: "n49_rollers", at: W0.start + 1, dur: 72, vol: 0.30 }, { s: "n49_book3", at: BIL + 1, dur: 14, vol: 0.496 },   // the press runs while the web shoots out; the $2.8B sign lands on its tower
    { s: "n49_book2", at: SHARE + 1, dur: 13, vol: 0.525 }, { s: "n49_page", at: PG0 - 2, dur: 30, vol: 0.365 },       // the $1.18B sign lands; the paper sweeps up
  ] };
