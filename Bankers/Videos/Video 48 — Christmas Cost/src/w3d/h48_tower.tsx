// @ts-nocheck
// ★ V48 HOOK "THE FALLING GIFT TOWER" — the tower itself (room units, floor y = 0): twelve wrapped presents on an oak stool, the big card tag on its ribbon
//   (CHRISTMAS / +9.1%), the plane ticket pinched under the bottom gift, five presents on the floor. While it stands the poses come from h48_lay.ts;
//   from the release frame R they are the baked rigid-body fall (h48_fall.ts). Everything is a pure function of f.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, built, rb, bow, papers, Lm, tagGeo, tagShape, sprigGeo, sprigMat, mesh, cardBase, txt, FIG } from "./a48_kit";
import { T as PBR } from "./req_kit";
import { tagTex } from "./a48_house";
import { BOX, FLOOR, STOOL, TAG, TICKET, T, stand, tagTrack, ticketOut, ticketAt, hangAt } from "./h48_lay";
import { FALL, FALL_R } from "./h48_fall";

// ── five more papers (1024 px a 0.5 m tile) ───────────────────────────────────────────────────────────────────────────────
const holly = (c, x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); for (const q of [-1, 1]) { c.save(); c.scale(q, 1); c.rotate(-0.35); c.fillStyle = "#1F5A3A"; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.28, -s * 0.12, s * 0.34, -s * 0.36); c.quadraticCurveTo(s * 0.62, -s * 0.12, s * 0.7, -s * 0.3); c.quadraticCurveTo(s * 0.92, -s * 0.06, s * 1.12, 0); c.quadraticCurveTo(s * 0.92, s * 0.06, s * 0.7, s * 0.3); c.quadraticCurveTo(s * 0.62, s * 0.12, s * 0.34, s * 0.36); c.quadraticCurveTo(s * 0.28, s * 0.12, 0, 0); c.fill(); c.strokeStyle = "#8FBE9C"; c.lineWidth = s * 0.035; c.beginPath(); c.moveTo(s * 0.08, 0); c.lineTo(s, 0); c.stroke(); c.restore(); } for (const [i, j] of [[-0.12, 0.06], [0.12, 0.06], [0, -0.12]]) { c.fillStyle = "#B81F2A"; c.beginPath(); c.arc(i * s, j * s, s * 0.13, 0, 7); c.fill(); c.fillStyle = "rgba(255,235,225,0.8)"; c.beginPath(); c.arc(i * s - s * 0.04, j * s - s * 0.05, s * 0.03, 0, 7); c.fill(); } c.restore(); };
const cane = (c, x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); c.lineCap = "round"; const p = () => { c.beginPath(); c.moveTo(0, s); c.lineTo(0, -s * 0.35); c.arc(s * 0.34, -s * 0.35, s * 0.34, Math.PI, 0); c.lineTo(s * 0.68, -s * 0.12); }; c.strokeStyle = "#F7F1E8"; c.lineWidth = s * 0.27; p(); c.stroke(); c.strokeStyle = "#7E1019"; c.lineWidth = s * 0.27; c.lineCap = "butt"; c.setLineDash([s * 0.13, s * 0.19]); p(); c.stroke(); c.restore(); };
const P2 = {
  winter: (c, w, h) => { c.fillStyle = "#173E78"; c.fillRect(0, 0, w, h); const tr = (x, y, r) => { c.fillStyle = "#EEF3FA"; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x, y - r + k * r * 0.38); c.lineTo(x - r * (0.26 + 0.12 * k), y - r * 0.42 + k * r * 0.44); c.lineTo(x + r * (0.26 + 0.12 * k), y - r * 0.42 + k * r * 0.44); c.fill(); } c.fillStyle = "#B9C9DF"; c.fillRect(x - r * 0.06, y + r * 0.9, r * 0.12, r * 0.24); }, ho = (x, y, r) => { c.fillStyle = "#C8313B"; c.fillRect(x - r * 0.6, y - r * 0.2, r * 1.2, r); c.fillStyle = "#EEF3FA"; c.beginPath(); c.moveTo(x - r * 0.82, y - r * 0.14); c.lineTo(x, y - r); c.lineTo(x + r * 0.82, y - r * 0.14); c.fill(); c.fillStyle = "#FFD88A"; for (const i of [-0.38, 0.12]) c.fillRect(x + i * r, y + r * 0.08, r * 0.26, r * 0.3); }; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const x = ((i + (j % 2) / 2) * 204.8 + 70) % w, y = j * 341 + 190; (i + j) % 3 === 1 ? ho(x, y, 74) : tr(x, y - 10, 92); } c.fillStyle = "#EEF3FA"; for (let i = 0; i < 150; i++) { c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 7) * h, 3 + 5 * rnd(i), 0, 7); c.fill(); } },
  holly: (c, w, h) => { c.fillStyle = "#F3ECDC"; c.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(150,120,70,${0.05 + 0.06 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 6, 2); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) holly(c, ((i + (j % 2) / 2) * 256 + 90) % w, j * 256 + 130, 88, (i * 2 + j) * 0.7); for (let i = 0; i < 40; i++) { c.fillStyle = "#C9A050"; c.beginPath(); c.arc(rnd(i * 13) * w, rnd(i * 17) * h, 7, 0, 7); c.fill(); } },
  check: (c, w, h) => { c.fillStyle = "#EFE8D8"; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(24,82,56,0.62)"; for (let i = 0; i < 8; i++) { c.fillRect(i * 128, 0, 64, h); c.fillRect(0, i * 128, w, 64); } c.fillStyle = "rgba(200,160,80,0.9)"; for (let i = 0; i < 8; i++) { c.fillRect(i * 128 + 94, 0, 5, h); c.fillRect(0, i * 128 + 94, w, 5); } },
  candy: (c, w, h) => { c.fillStyle = "#B9232E"; c.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) cane(c, ((i + (j % 2) / 2) * 256 + 80) % w, j * 256 + 118, 72, i % 2 ? 0.35 : -0.35); for (let i = 0; i < 60; i++) { c.fillStyle = "rgba(255,240,230,0.85)"; c.beginPath(); c.arc(rnd(i * 13 + 2) * w, rnd(i * 19) * h, 5, 0, 7); c.fill(); } },
  goldred: (c, w, h) => { c.fillStyle = "#D9B566"; c.fillRect(0, 0, w, h); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const x = ((i + (j % 2) / 2) * 170.7 + 60) % w, y = j * 170.7 + 85; c.fillStyle = (i + j) % 2 ? "#B3202A" : "#FBEFCB"; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 23 : 54; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); } },
};
let _p2 = null;
// matt wrapping paper: with the kit's gloss a tipping box flared pale for a few frames (seen on the test clip, 109–117)
const matt = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => { const c = m.clone(); const g = k === "p_gold" || k === "p_goldred"; c.roughness = g ? 0.5 : 0.82; c.clearcoat = 0; c.specularIntensity = g ? 0.8 : 0.3; c.envMapIntensity = g ? 0.9 : 0.55; return [k, c]; }));
const papersH = () => (_p2 ??= matt({ ...papers(), ...Object.fromEntries(Object.entries(P2).map(([k, fn]) => { const t = canvasTex("h48_paper_" + k, 1024, 1024, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); const g = k === "goldred"; return ["p_" + k, new THREE.MeshPhysicalMaterial({ map: t, vertexColors: true, roughness: g ? 0.3 : 0.44, metalness: g ? 0.45 : 0, clearcoat: 0.4, clearcoatRoughness: 0.32, normalMap: PBR("painted_plaster_wall", 0.9, { color: "#FFFFFD" }).normalMap, normalScale: new THREE.Vector2(0.4, 0.4) })]; })) }));

// a wrapped present centred on the origin: paper with folded ends, a taped seam, satin ribbon with stitched edges, a bow on its front or top
const wrap = (m, b, i) => {
  const { w, h, d } = b, bw = Math.min(0.062, 0.03 + 0.045 * w), dark = "#E4DAC6", edge = new THREE.Color(b.rib).multiplyScalar(0.72).getStyle();
  rb(m, "p_" + b.paper, [0, 0, 0], [w, h, d], "#FFFFFF", { rad: 0.009, seg: 3, uo: [rnd(i * 9) * 0.5, rnd(i * 7) * 0.5] });
  for (const s of [-1, 1]) {   // the folded ends: two flaps meeting in a point, a lip that throws a line of shadow
    const X = s * (w / 2 + 0.0006); for (const q of [-1, 1]) { const g = new THREE.BufferGeometry(), a = [X, q * h * 0.48, -d * 0.48], e = [X, q * h * 0.48, d * 0.48], t = [X + s * 0.0035, q * h * 0.02, 0]; const V = s * q > 0 ? [a, e, t] : [e, a, t]; g.setAttribute("position", new THREE.Float32BufferAttribute(V.flat(), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(V.flatMap((v) => [v[2], v[1]]), 2)); g.computeVertexNormals(); m.add("p_" + b.paper, g, new THREE.Matrix4(), q > 0 ? "#FFFFFF" : dark, {}); }
  }
  const front = b.bow !== "top";
  // the upright band: front, back, top, bottom; its darker woven edges
  rb(m, "satin", [0, 0, 0], [bw, h + 0.007, d + 0.007], b.rib, { rad: 0.003 }); for (const s of [-1, 1]) rb(m, "satin", [s * bw * 0.44, 0, 0], [0.0022, h + 0.0092, d + 0.0092], edge, { rad: 0.0008 });
  if (front) { rb(m, "satin", [0, 0, 0], [w + 0.010, bw, d + 0.010], b.rib, { rad: 0.003 }); for (const s of [-1, 1]) rb(m, "satin", [0, s * bw * 0.44, 0], [w + 0.0122, 0.0022, d + 0.0122], edge, { rad: 0.0008 }); }
  else { rb(m, "satin", [0, 0, 0], [w + 0.010, h + 0.010, bw], b.rib, { rad: 0.003 }); }
  const s = Math.min(0.17, 0.42 * Math.min(w, front ? h * 1.25 : d));
  if (b.bow === "front") { m.st.push(m.M); m.M = m.M.clone().multiply(Lm([0, 0, d / 2 + 0.006], [1, 1, 0.8], [Math.PI / 2, 0, 0])); bow(m, [0, 0, 0], s, b.rib, 0.35 + 0.3 * rnd(i)); m.pop(); }
  if (b.bow === "top") bow(m, [0, h / 2 + 0.006, 0], Math.min(0.15, 0.45 * Math.min(w, d)), b.rib, 0.5);
  if (b.bow === "none") { m.sph("satin", [0, 0, d / 2 + 0.012], [bw * 0.62, bw * 0.5, 0.014], b.rib, { seg: 16 }); for (const [a, l] of [[0.5, 0.13], [-0.65, 0.11]]) { rb(m, "satin", [Math.sin(a) * l * 0.5, -Math.cos(a) * l * 0.5, d / 2 + 0.012], [bw * 0.55, l, 0.002], b.rib, { r: [0.04, 0, a], rad: 0.0008 }); } }
};
const SPRIG = new Set([1, 9]);   // two of them carry a sprig of fir, berries and a small gold bell under the knot
const giftGroup = (b, i) => {
  const g = built((m) => { wrap(m, b, i); if (SPRIG.has(i)) { for (let k = 0; k < 5; k++) m.sph("ball", [0.035 * Math.cos(k * 2.2), 0.028 * Math.sin(k * 2.2) - 0.02, b.d / 2 + 0.035], 0.0095, "#C01F2A", { seg: 10 }); m.sph("gold", [0.0, -0.062, b.d / 2 + 0.034], [0.019, 0.02, 0.019], "#E0B452", { seg: 18 }); m.cyl("gold", [0, -0.078, b.d / 2 + 0.034], 0.021, 0.006, "#E0B452", { seg: 20 }); } }, papersH());
  if (SPRIG.has(i)) g.add(mesh(sprigGeo(Array.from({ length: 9 }, (_, k) => { const a = -0.3 + k * 0.72; return [0, 0, b.d / 2 + 0.012, Math.cos(a), Math.sin(a) * 0.8, 0.22, 0.13 + 0.03 * rnd(k), 0.6 + 0.4 * rnd(k * 3)]; })), sprigMat(0)));
  return g;
};
const Q = new THREE.Quaternion(), V = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1);
const M4 = (p, q) => new THREE.Matrix4().compose(V.set(...p).clone(), Q.set(...q).clone(), ONE);
const NB = BOX.length, NF = FLOOR.length;
const poseBox = (f, i) => { if (f < FALL_R) { if (i < NB) { const s = stand(f)[i]; return M4(s.p, s.q); } const b = FLOOR[i - NB]; return M4(b.p, [0, Math.sin(b.yaw / 2), 0, Math.cos(b.yaw / 2)]); } const o = FALL[Math.min(FALL.length - 1, f - FALL_R)]; return M4(o.slice(i * 7, i * 7 + 3), o.slice(i * 7 + 3, i * 7 + 7)); };

// ── the tag and its ribbon ──────────────────────────────────────────────────────────────────────────────────────────────────
const EY = TAG.h * 0.415;                                                       // eyelet above the card's centre
const tagPose = (f) => { if (f < FALL_R) { const t = tagTrack()[f], m = new THREE.Matrix4().makeRotationZ(t.roll).multiply(new THREE.Matrix4().makeRotationY(t.spin)), o = new THREE.Vector3(0, -EY, 0).applyMatrix4(m); return m.setPosition(t.e[0] + o.x, t.e[1] + o.y, t.e[2] + o.z); } const o = FALL[Math.min(FALL.length - 1, f - FALL_R)], k = (NB + NF) * 7; return M4(o.slice(k, k + 3), o.slice(k + 3, k + 7)); };
const RS = 18;
const BigTag = ({ f }) => {
  const G = useMemo(() => {
    const g = tagGeo(TAG.w, TAG.h, 0.006), mk = (z, flip) => { const sg = new THREE.ShapeGeometry(tagShape(TAG.w, TAG.h), 20), sp = sg.attributes.position, su = sg.attributes.uv; for (let i = 0; i < sp.count; i++) su.setXY(i, (flip ? -1 : 1) * sp.getX(i) / TAG.w + 0.5, sp.getY(i) / TAG.h + 0.5); sg.translate(0, 0, z); return sg; };
    const face = new THREE.MeshStandardMaterial({ map: tagTex(), roughness: 0.8 });
    const back = new THREE.MeshStandardMaterial({ side: THREE.BackSide, roughness: 0.92, map: canvasTex("h48_tagback", 1536, 955, (c, w, h) => { c.fillStyle = "#C08F5C"; c.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${i % 2 ? "76,48,22" : "240,210,166"},${0.06 + 0.1 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 4 + 16 * rnd(i * 7), 2); } c.strokeStyle = "#F6ECDA"; c.lineWidth = 8; c.setLineDash([28, 18]); c.strokeRect(70, 215, w - 140, h - 285); c.setLineDash([]); holly(c, w / 2, h * 0.6, 190, 0); }) });
    const edge = new THREE.MeshStandardMaterial({ color: "#D9CCB2", roughness: 0.9 });
    const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array((RS + 1) * 6), 3)); rg.setAttribute("uv", new THREE.Float32BufferAttribute(Array.from({ length: RS + 1 }, (_, i) => [0, i * 0.8, 1, i * 0.8]).flat(), 2)); const I = []; for (let i = 0; i < RS; i++) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } rg.setIndex(I);
    const ring = new THREE.TorusGeometry(TAG.h * 0.04, 0.0042, 10, 32); ring.translate(0, EY, 0.0075);
    return { g, front: mk(0.0066), back: mk(-0.0006, true), face, bk: back, edge, rg, ring, knot: built((m) => { bow(m, [0, EY + 0.012, 0.012], 0.07, "#A81F2A", 0, { loops: 0, tilt: [Math.PI / 2, 0, 0] }); }) };
  }, []);
  const m = tagPose(f), A = f < FALL_R ? new THREE.Vector3(...hangAt(f)) : new THREE.Vector3(0, BOX[NB - 1].h / 2, BOX[NB - 1].d / 2 + 0.012).applyMatrix4(poseBox(f, NB - 1)), B = new THREE.Vector3(0, EY, 0.004).applyMatrix4(m);
  // the ribbon: straight while it carries the card, a hanging curve when it goes slack; 14 mm satin facing the camera
  const L = A.distanceTo(B), sag = Math.sqrt(Math.max(0, TAG.len * TAG.len - L * L)) * 0.42, p = G.rg.attributes.position, tw = f < FALL_R ? tagTrack()[f].spin : 0;
  for (let i = 0; i <= RS; i++) { const u = i / RS, x = A.x + (B.x - A.x) * u, y = A.y + (B.y - A.y) * u - sag * 4 * u * (1 - u), z = A.z + (B.z - A.z) * u, a = tw * u, c = Math.cos(a) * 0.008, s = -Math.sin(a) * 0.008; p.setXYZ(i * 2, x - c, y, z - s); p.setXYZ(i * 2 + 1, x + c, y, z + s); }
  p.needsUpdate = true; G.rg.computeVertexNormals(); G.rg.computeBoundingSphere();
  const sat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#A81F2A", roughness: 0.42, side: THREE.DoubleSide }), []), brass = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D9A94E", roughness: 0.25, metalness: 0.9 }), []);
  return <group><mesh geometry={G.rg} material={sat} frustumCulled={false} /><group matrixAutoUpdate={false} matrix={m}><mesh geometry={G.g} material={G.edge} scale={[0.9995, 0.9995, 1]} /><mesh geometry={G.front} material={G.face} /><mesh geometry={G.back} material={G.bk} /><mesh geometry={G.ring} material={brass} /><primitive object={G.knot} /></group></group>;
};

// ── the plane ticket: an airline ticket jacket ──────────────────────────────────────────────────────────────────────────────
export const TBLUE = "#0F4C97";
const plane = (c, x, y, s, a, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, s, s * 0.125, 0, 0, 7); c.fill(); for (const q of [-1, 1]) { c.beginPath(); c.moveTo(s * 0.24, 0); c.lineTo(-s * 0.28, q * s * 0.86); c.lineTo(-s * 0.5, q * s * 0.86); c.lineTo(-s * 0.18, 0); c.fill(); c.beginPath(); c.moveTo(-s * 0.68, 0); c.lineTo(-s * 0.94, q * s * 0.36); c.lineTo(-s * 1.08, q * s * 0.36); c.lineTo(-s * 0.9, 0); c.fill(); } c.restore(); };
const ticketTex = () => canvasTex("h48_ticket", 2944, 1536, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w * 0.3, h); g.addColorStop(0, "#1658AC"); g.addColorStop(0.6, TBLUE); g.addColorStop(1, "#0B3C7C"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.save(); c.globalAlpha = 0.10; for (let i = 0; i < 9; i++) { c.strokeStyle = "#FFFFFF"; c.lineWidth = 26; c.beginPath(); c.arc(w * 0.93, h * 1.25, 340 + i * 190, Math.PI, 1.62 * Math.PI); c.stroke(); } c.restore();   // the globe's circles in the varnish
  c.fillStyle = "#E3B44E"; c.fillRect(0, h * 0.475, w, 22); c.fillStyle = "#FFFFFF"; c.fillRect(0, h * 0.475 + 34, w, 9);
  plane(c, w * 0.80, h * 0.245, 330, -0.42, "#FFFFFF");
  txt(c, "ROUND TRIP", 150, h * 0.30, 235, { w: 800, color: "#FFFFFF", track: 8, align: "left" });
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 9; c.setLineDash([34, 26]); c.beginPath(); c.moveTo(170, h * 0.385); c.lineTo(w * 0.6, h * 0.385); c.stroke(); c.setLineDash([]); for (const x of [170, w * 0.6]) { c.fillStyle = "#E3B44E"; c.beginPath(); c.arc(x, h * 0.385, 26, 0, 7); c.fill(); }
  let px = 470; c.font = `800 ${px}px ${FIG}`; px = Math.min(px, (px * (w - 260)) / (c.measureText("PLANE TICKET").width + 11 * 6)); txt(c, "PLANE TICKET", w / 2, h * 0.735 + px * 0.355, px, { w: 800, color: "#FFFFFF", track: 6 });
  for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${i % 2 ? "255,255,255" : "4,20,48"},${0.02 + 0.045 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3 + 14 * rnd(i * 11), 2); }
  c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 6; c.strokeRect(22, 22, w - 44, h - 44);
});
const ticketBack = () => canvasTex("h48_ticketb", 1472, 768, (c, w, h) => { c.fillStyle = "#EFE9DA"; c.fillRect(0, 0, w, h); c.fillStyle = TBLUE; c.fillRect(0, 0, w, 130); plane(c, 150, 66, 60, -0.4, "#FFFFFF"); for (let i = 0, x = 90; x < w - 520; i++) { const q = 4 + 13 * rnd(i * 3); c.fillStyle = "#14202F"; c.fillRect(x, 230, q, 330); x += q + 5 + 11 * rnd(i * 7); } txt(c, "BOARDING PASS", 90, 690, 92, { w: 800, color: "#14325F", align: "left" }); txt(c, "24A", w - 240, 440, 190, { w: 800, color: "#14325F" }); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(120,95,60,${0.04 + 0.06 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 6, 2); } });
const NU = 24, NV = 40, ZE = STOOL.d / 2 - 0.004, RA = 0.011;
const PlaneTicket = ({ f }) => {
  const G = useMemo(() => { const g = new THREE.PlaneGeometry(1, 1, NU, NV); return { g, a: new THREE.MeshStandardMaterial({ map: ticketTex(), color: "#7E7E7E", emissive: "#FFFFFF", emissiveMap: ticketTex(), emissiveIntensity: 0.30, roughness: 0.75, envMapIntensity: 0.3, side: THREE.FrontSide }), b: new THREE.MeshStandardMaterial({ map: (() => { const t = ticketBack(); t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; return t; })(), roughness: 0.85, side: THREE.BackSide }) }; }, []);
  const { R } = T(), p = G.g.attributes.position, { w, h } = TICKET; let m = new THREE.Matrix4();
  if (f < R) {
    const out = ticketOut(f), buz = 0.0016 * Math.sin(f * 1.9);
    for (let j = 0; j <= NV; j++) { const a = out - (1 - j / NV) * h, th = Math.min(Math.PI / 2, Math.max(0, a / RA)), over = Math.max(0, a - RA * Math.PI / 2), y = STOOL.y + 0.0012 - RA + RA * Math.cos(th) - over * 0.985, z = ZE + (a < 0 ? a : RA * Math.sin(th)) + over * 0.10 + 0.5 * over * over + buz * over * 8;
      for (let i = 0; i <= NU; i++) { const u = i / NU - 0.5; p.setXYZ(j * (NU + 1) + i, u * w, y, z - 0.35 * u * u * Math.max(0, a) * 0.12); } }
  } else {
    const [x, y, z, rx, ry, rz] = ticketAt(f), e = f - R, k = 0.34 * Math.sin(e * 0.42) * Math.max(0, 1 - e / 40) + 0.05;
    m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")).setPosition(x, y, z);
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const u = i / NU - 0.5, v = 0.5 - j / NV; p.setXYZ(j * (NU + 1) + i, u * w, v * h, k * (u * u * w * 0.9 - 0.02) + 0.25 * k * v * v * h); }
  }
  p.needsUpdate = true; G.g.computeVertexNormals(); G.g.computeBoundingSphere();
  return <group matrixAutoUpdate={false} matrix={m}><mesh geometry={G.g} material={G.a} frustumCulled={false} /><mesh geometry={G.g} material={G.b} frustumCulled={false} /></group>;
};

// ── the oak stool ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const stoolGroup = () => built((m) => {
  const { y, w, d } = STOOL, c = "#A9764C", c2 = "#8E5E3A";
  rb(m, "wood", [0, y - 0.02, 0], [w, 0.04, d], "#D9A877", { rad: 0.012, seg: 4 }); rb(m, "lap", [0, y - 0.052, 0], [w - 0.05, 0.026, d - 0.05], c2, { rad: 0.006 });
  for (const s of [-1, 1]) { rb(m, "lap", [0, y - 0.115, s * (d / 2 - 0.06)], [w - 0.16, 0.105, 0.022], c, { rad: 0.004 }); rb(m, "lap", [s * (w / 2 - 0.06), y - 0.115, 0], [0.022, 0.105, d - 0.16], c, { rad: 0.004 });
    for (const t of [-1, 1]) { const x = s * (w / 2 - 0.06), z = t * (d / 2 - 0.06); rb(m, "lap", [x, y - 0.115, z], [0.062, 0.115, 0.062], c, { rad: 0.006 }); const prof = [[0, 0.026], [0.02, 0.031], [0.045, 0.024], [0.07, 0.034], [0.12, 0.03], [0.18, 0.022], [0.235, 0.028], [0.25, 0.034], [0.27, 0.026], [0.288, 0.03]]; const g = new THREE.LatheGeometry(prof.map(([a, r]) => new THREE.Vector2(r, a)), 28); m.add("lap", g, Lm([x, 0, z]), c); } }
  rb(m, "lap", [0, 0.1, 0], [w - 0.12, 0.022, 0.03], c2, { rad: 0.004 }); for (const s of [-1, 1]) rb(m, "lap", [s * (w / 2 - 0.06), 0.1, 0], [0.026, 0.026, d - 0.14], c2, { rad: 0.004 });
}, {});

export const Tower = ({ f }) => {
  const gs = useMemo(() => [...BOX, ...FLOOR].map((b, i) => giftGroup(b, i)), []), stool = useMemo(stoolGroup, []);
  return <group><primitive object={stool} />{gs.map((g, i) => <group key={i} matrixAutoUpdate={false} matrix={poseBox(f, i)}><primitive object={g} /></group>)}<BigTag f={f} /><PlaneTicket f={f} /></group>;
};
