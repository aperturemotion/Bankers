// @ts-nocheck
// ★ V48 revision 1, builder B — EVERYTHING ROUND THE TWO RECEIPTS (the receipts themselves live in b48_till and are not touched): the upstand
//   (painted tongue-and-groove boards, skirting, oak post and cap), a full fir swag with ornaments, berries, cones, warm bulbs and a velvet bow,
//   an oak ledge with a gingerbread house, a peppermint jar and wrapped gifts, and the moulded receipt printers.
//   Local metres (the store's frame). WALL.x0 = the upstand's left end: right of the scanner and the customer's screen in every frame.
import React from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, S, once, inst, mtx, merge, at, lathe, fit, curveTube, velvet, Bow, V3 } from "./b48_kit";
import { boxG, Blob } from "./req_kit";
import { mUV, mergeC, twig, firM, balls, bulbs, Gift } from "./b48r_kit";
import { BT, PX, PITCH, PTOP, PZ } from "./b48_lay";

export const WALL = { x0: 0.36, x1: 0.97, top: 1.332, z: -0.159 };          // z = the boards' face
const M = (g, m, p, r, s) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} />;
const oakM = (c = "#B98147") => T("grey_oak_veneer_01", 0.3, { color: c, rough: 0.62, ns: 1.1 });
const steel = (o = {}) => TN("Metal009", 0.35, "#C2CBD6", { metal: 0.95, rough: 0.55, env: 1.1, ns: 0.6, ...o });
const brass = () => TN("Metal009", 0.1, "#DDB25A", { metal: 1, rough: 0.45, env: 1.3, ns: 0.4 });

// ── the upstand ─────────────────────────────────────────────────────────────────────────────────────────────────────────
export const Upstand = () => {
  const { x0, x1, top, z } = WALL, W = x1 - x0, H = top - BT, xc = (x0 + x1) / 2;
  const boards = once("rBoards", () => { const n = 14, w = (W - 0.011) / n, L = []; for (let i = 0; i < n; i++) L.push([mUV(at(bevelBox(w - 0.0009, H - 0.004, 0.014, 0.0032, 4), [x0 + 0.011 + w * (i + 0.5), BT + H / 2, z - 0.007]), { vert: true, off: [rnd(i) * 3, rnd(i * 3) * 3] }), "#fff", 0.9 + 0.2 * rnd(i * 7 + 2)]); return mergeC(L); });
  const paint = once("rPaint", () => { const m = TN("grey_oak_veneer_01", 0.34, "#1D4588", { rough: 0.72, ns: 1.5, env: 0.55 }).clone(); m.vertexColors = true; return m; });
  const trim = TN("grey_oak_veneer_01", 0.34, "#193E7B", { rough: 0.7, ns: 1.3, env: 0.6 });
  return (
    <group>
      {M(boxG(W - 0.02, H - 0.01, 0.006), S("#0A1D3C", 0.9), [xc + 0.008, BT + H / 2, z - 0.017])}
      {M(boards, paint)}
      {M(once("rSkirt", () => mUV(at(bevelBox(W - 0.012, 0.046, 0.013, 0.004, 4), [xc + 0.006, BT + 0.024, z + 0.0065]))), trim)}
      {M(once("rFrieze", () => mUV(at(bevelBox(W - 0.012, 0.026, 0.011, 0.004, 4), [xc + 0.006, top - 0.013, z + 0.0055]))), trim)}
      {M(once("rPost", () => mUV(at(bevelBox(0.0125, H, 0.034, 0.003, 4), [x0 + 0.00625, BT + H / 2, z - 0.009]), { vert: true })), trim)}
      {M(once("rCap", () => mUV(at(bevelBox(W + 0.014, 0.02, 0.056, 0.007, 5), [xc, top + 0.0105, z + 0.004]))), oakM("#C48D50"))}
      {M(once("rCove", () => mUV(at(bevelBox(W + 0.004, 0.008, 0.044, 0.003, 3), [xc, top - 0.003, z + 0.002]))), oakM("#A8743C"))}
      <Swag />
      <Ledge />
    </group>
  );
};

// ── the swag: thick fir on a rope, hung from the cap; it rides above the long receipt and dips over the ledge ─────────────────────────────
const cone = () => once("rCone", () => { const L = [], sc = new THREE.SphereGeometry(1, 8, 6); for (let i = 0; i < 46; i++) { const t = i / 46, a = i * 2.39996, r = 0.0088 * Math.sin(Math.PI * (0.16 + 0.8 * t)) + 0.0008; L.push([at(sc, [Math.cos(a) * r, -0.028 * t, Math.sin(a) * r], [0.5, -a, 0.5], [0.0042, 0.0011, 0.0034]), "#7A4B28", 0.7 + 0.7 * rnd(i)]); } L.push([at(sc, [0, -0.013, 0], [0, 0, 0], [0.006, 0.0135, 0.006]), "#3A2213"]); return mergeC(L); });
const Swag = () => {
  const o = once("rSwag", () => {
    const g = new THREE.Group(), z0 = WALL.z + 0.034, cv = new THREE.CatmullRomCurve3([[0.374, 1.309], [0.43, 1.2965], [0.5, 1.284], [0.58, 1.273], [0.66, 1.2705], [0.74, 1.279], [0.83, 1.297], [0.93, 1.312]].map(([x, y]) => V3(x, y, z0)));
    const L = cv.getLength(), n = Math.round(L * 800), Mx = [], C = [], z = V3(0, 0, 1), cols = ["#2F6B34", "#255A2E", "#3C7C3B", "#1E4A2A", "#4C8A42"];
    for (let i = 0; i < n; i++) {
      const u = (i + rnd(i)) / n, p = cv.getPointAt(Math.min(1, u)), t = cv.getTangentAt(Math.min(1, u)), a = -0.35 + rnd(i * 3 + 1) * Math.PI * 1.35 + Math.PI * 0.9;       // round the rope, mostly front and below
      const d = V3(0, Math.sin(a), -Math.cos(a) * 0.95), q = u < 0.055 ? 1 : i % 2 ? 1 : -1; if (d.z < -0.35) d.z = -0.35;
      const k = 0.35 + 0.65 * rnd(i * 5), dir = d.clone().multiplyScalar(0.62 * k + 0.2).addScaledVector(t, 0.85 * q).normalize(), s = 0.78 + 0.34 * rnd(i * 7);
      Mx.push(new THREE.Matrix4().compose(p.clone().addScaledVector(d, 0.0075 * k), new THREE.Quaternion().setFromUnitVectors(z, dir).multiply(new THREE.Quaternion().setFromAxisAngle(z, rnd(i * 11) * 6.28)), V3(s, s, s)));
      const c = new THREE.Color(cols[Math.floor(rnd(i * 13) * 5)]).multiplyScalar(0.62 + 0.6 * k); C.push("#" + c.getHexString());
    }
    g.add(inst("rSwagT", twig("near", { L: 0.036, n: 32, nl: 0.013, nw: 0.0016, tilt: 0.98, stem: 0.0011 }), firM(), Mx, C));
    g.add(new THREE.Mesh(curveTube([[0.372, 1.309, z0], [0.5, 1.284, z0], [0.66, 1.2705, z0], [0.83, 1.297, z0], [0.93, 1.312, z0]], 0.004, 60, 8), S("#3A2C18", 0.95)));
    const at2 = (u, dy, dz) => { const p = cv.getPointAt(u); return [p.x, p.y + dy, p.z + dz]; };
    const B = [[0.09, "gold", "gloss", 0.0105], [0.185, "red", "gloss", 0.0125], [0.27, "cream", "matte", 0.0105], [0.355, "navy", "gloss", 0.012], [0.43, "gold", "glitter", 0.0115], [0.605, "red", "glitter", 0.012], [0.70, "gold", "gloss", 0.012], [0.79, "navy", "gloss", 0.012], [0.88, "red", "gloss", 0.012]];
    g.add(balls("rswag", B.map(([u, col, fin, r], i) => ({ p: at2(u, -0.0125 - (i % 2) * 0.004, 0.0265), r, col, fin })), 40));
    g.add(bulbs("rswag", Array.from({ length: 17 }, (_, i) => { const u = 0.045 + i * 0.057, s = i % 2 ? 1 : -1; return { p: at2(Math.min(0.99, u), 0.004 + s * 0.0085, 0.0235 + 0.002 * (i % 3)), d: [0.75 * (i % 3 === 0 ? -1 : 1), 0.62 * s, 0.55], s: 0.0145 }; })));
    const be = []; for (let i = 0; i < 9; i++) { const c = at2(0.045 + i * 0.112, 0.006 - (i % 2) * 0.018, 0.026); for (let j = 0; j < 4; j++) be.push(mtx([c[0] + Math.cos(j * 2.4 + i) * 0.0046, c[1] + Math.sin(j * 2.4 + i) * 0.0046, c[2] + (j % 2) * 0.003], [0, 0, 0], 0.0033 + 0.0006 * rnd(i * 5 + j))); }
    g.add(inst("rBerry", once("rBerryG", () => new THREE.SphereGeometry(1, 16, 12)), new THREE.MeshPhysicalMaterial({ color: "#A5121D", roughness: 0.22, clearcoat: 0.8, envMapIntensity: 1.1 }), be));
    const cm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }); for (const [u, r] of [[0.31, 0.5], [0.655, -0.45], [0.75, 0.4]]) { const q = new THREE.Mesh(cone(), cm); q.position.set(...at2(u, 0.004, 0.027)); q.rotation.set(-0.4, 0.3, r); g.add(q); }
    return g;
  });
  return <group><primitive object={o} /><Bow p={[0.612, 1.2745, WALL.z + 0.068]} s={0.27} r={[-0.05, 0, 0]} /></group>;
};

// ── the gingerbread house ───────────────────────────────────────────────────────────────────────────────────────────────────
const crumbTex = () => canvasTex("b48r_ginger", 1024, 1024, (c, w) => {
  c.fillStyle = "#B06A30"; c.fillRect(0, 0, w, w);
  for (let i = 0; i < 260; i++) { const x = rnd(i) * w, y = rnd(i * 3) * w, r = 30 + 90 * rnd(i * 5), g = c.createRadialGradient(x, y, 0, x, y, r), k = rnd(i * 7) > 0.5; g.addColorStop(0, k ? "rgba(214,140,74,0.28)" : "rgba(110,56,20,0.26)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 5200; i++) { const k = rnd(i * 11); c.fillStyle = k > 0.62 ? `rgba(236,178,112,${0.2 + 0.4 * rnd(i)})` : `rgba(74,34,10,${0.2 + 0.45 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 7) * w, 1 + 3.2 * rnd(i * 5), 0, 7); c.fill(); }
});
const Ginger = ({ p, r, s = 1 }) => {
  const o = once("rGinger", () => {
    const g = new THREE.Group(), tx = crumbTex(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1 / 0.05, 1 / 0.05);
    const cookie = new THREE.MeshStandardMaterial({ map: tx, bumpMap: tx, bumpScale: 1.3, roughness: 0.82, envMapIntensity: 0.5 }), ice = new THREE.MeshPhysicalMaterial({ color: "#FFFAF2", roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, envMapIntensity: 0.8 });
    const hw = 0.026, wall = 0.031, ridge = 0.0605, D = 0.021, W3 = [], I = [], sph = new THREE.SphereGeometry(1, 9, 7);
    const gable = new THREE.Shape(); gable.moveTo(-hw, 0); gable.lineTo(hw, 0); gable.lineTo(hw, wall); gable.lineTo(0, ridge); gable.lineTo(-hw, wall); gable.closePath();
    const gg = new THREE.ExtrudeGeometry(gable, { depth: 0.0026, bevelSize: 0.0007, bevelThickness: 0.0007, bevelSegments: 3 });
    W3.push(at(gg, [0, 0, D - 0.0013]), at(gg, [0, 0, -D - 0.0013])); for (const q of [-1, 1]) W3.push(at(bevelBox(0.004, wall, D * 2, 0.0008, 2), [q * (hw - 0.002), wall / 2, 0]));
    const ang = Math.atan2(ridge - wall, hw), len = Math.hypot(ridge - wall, hw) + 0.0085;                                  // roof: two baked slabs, oversailing
    const onRoof = (q, u, z, h) => [q * (Math.cos(ang) * u - 0) + q * Math.sin(ang) * h, ridge + 0.002 - Math.sin(ang) * u + Math.cos(ang) * h, z];   // u from the ridge down the slope, h off the face
    for (const q of [-1, 1]) W3.push(at(bevelBox(len, 0.0036, D * 2 + 0.011, 0.0012, 3), onRoof(q, len / 2 - 0.001, 0, 0), [0, 0, -q * ang]));
    W3.push(at(bevelBox(0.0095, 0.021, 0.0095, 0.0009, 2), [0.0135, 0.0605, -0.006]));
    g.add(new THREE.Mesh(mergeC(W3.map((q, i) => [mUV(q, { off: [i * 0.013, i * 0.007] }), "#fff"])), cookie));
    // piped icing: beads along every edge, scallops on the roof, drips from the eaves, snow round the foot
    const bead = (a, b, r, k = 1) => { const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / (r * 1.5))); for (let i = 0; i <= n; i++) { const t = i / n; I.push(at(sph, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], [0, 0, 0], r * (0.9 + 0.22 * rnd(i * 3 + n)) * k)); } };
    const zf = D + 0.0068, e = len - 0.002;
    for (const q of [-1, 1]) {
      for (const zz of [zf, -zf]) bead(onRoof(q, 0, zz, 0.001), onRoof(q, e, zz, 0.001), 0.00155);
      bead(onRoof(q, e, -zf, 0.0005), onRoof(q, e, zf, 0.0005), 0.0015); bead([q * hw, 0.001, D + 0.0018], [q * hw, wall - 0.002, D + 0.0018], 0.00115); bead([q * hw, 0.001, -D - 0.0018], [q * hw, wall - 0.002, -D - 0.0018], 0.00115);
      for (let i = 0; i < 11; i++) { const l = 0.003 + 0.0042 * rnd(i * 7 + q), zz = -zf + (2 * zf * (i + 0.5)) / 11, a = onRoof(q, e, zz, 0); I.push(at(new THREE.ConeGeometry(0.0011, l, 8), [a[0], a[1] - l / 2 - 0.0004, a[2]], [Math.PI, 0, 0])); }
      for (let i = 0; i < 8; i++) { const l = 0.002 + 0.0036 * rnd(i * 5 + q * 3), a = onRoof(q, (e * (i + 0.6)) / 8.2, zf, 0); I.push(at(new THREE.ConeGeometry(0.0009, l, 8), [a[0], a[1] - l / 2 - 0.0012, a[2]], [Math.PI, 0, 0])); }
      for (let k = 0; k < 4; k++) for (let i = 0; i < 8; i++) I.push(at(sph, onRoof(q, 0.0075 + k * 0.0088, -zf + 0.0036 + ((i + (k % 2 ? 0.5 : 0)) * (2 * zf - 0.0042)) / 8, 0.0019), [0, 0, -q * ang], [0.0046, 0.0009, 0.0029]));
    }
    bead([0, ridge + 0.0042, -zf], [0, ridge + 0.0042, zf], 0.0021);
    I.push(at(bevelBox(0.0115, 0.0032, 0.0115, 0.0014, 3), [0.0135, 0.072, -0.006])); for (let i = 0; i < 4; i++) I.push(at(new THREE.ConeGeometry(0.0009, 0.004 + 0.002 * (i % 2), 8), [0.0092 + i * 0.0029, 0.0688, -0.0006], [Math.PI, 0, 0]));
    // door frame and window frames
    const arch = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (i / 14); arch.push([0.0068 * Math.cos(a), 0.0145 + 0.0068 * Math.sin(a), D + 0.0024]); }
    I.push(curveTube([[0.0068, 0.0005, D + 0.0024], ...arch, [-0.0068, 0.0005, D + 0.0024]], 0.0009, 50, 8));
    const win = (x, y, z, w, h, ry) => { const L = [], b = 0.0008; for (const q of [-1, 1]) { L.push(at(bevelBox(b * 2, h + b * 2, b * 2, b * 0.8, 2), [q * w / 2, 0, 0]), at(bevelBox(w + b * 2, b * 2, b * 2, b * 0.8, 2), [0, q * h / 2, 0])); } L.push(at(bevelBox(b * 1.3, h, b * 1.4, b * 0.6, 2), [0, 0, 0]), at(bevelBox(w, b * 1.3, b * 1.4, b * 0.6, 2), [0, 0, 0]), at(bevelBox(w + 0.005, 0.0022, 0.003, 0.001, 2), [0, -h / 2 - 0.0012, 0.0008])); L.forEach((q) => I.push(at(q, [x, y, z], [0, ry, 0]))); G.push(at(bevelBox(w + b, h + b, 0.0014, 0.0001, 1), [x - Math.sin(ry) * 0.0007, y, z - Math.cos(ry) * 0.0007], [0, ry, 0])); }, G = [];   // ★ the glass is a pane that stands 1 mm proud of the cookie (it lay ON the wall's face and flickered, Timur 2026-12-24)
    win(-0.0163, 0.0165, D + 0.0031, 0.0082, 0.0098, 0); win(0.0163, 0.0165, D + 0.0031, 0.0082, 0.0098, 0); win(-hw - 0.0011, 0.0165, 0.0, 0.0135, 0.012, -Math.PI / 2); win(hw + 0.0011, 0.0165, 0.0, 0.0135, 0.012, Math.PI / 2);
    I.push(at(new THREE.TorusGeometry(0.0046, 0.0011, 10, 32), [0, 0.0395, D + 0.0029])); G.push(at(new THREE.CircleGeometry(0.0044, 24), [0, 0.0395, D + 0.0030]));
    g.add(new THREE.Mesh(merge(G), new THREE.MeshStandardMaterial({ color: "#7A4310", emissive: "#FFB347", emissiveIntensity: 1.1, roughness: 0.2 })));
    // the snowy board it stands on
    I.push(at(bevelBox(0.0665, 0.0036, 0.0605, 0.0016, 4), [0, -0.0018, 0.004])); for (let i = 0; i < 46; i++) { const a = (i / 46) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(q), 5), -0.2); I.push(at(sph, [c * k * 0.0305, 0.0002, 0.004 + q * k * 0.0275], [0, 0, 0], [0.0034, 0.0014 + 0.0012 * rnd(i), 0.0034])); }
    g.add(new THREE.Mesh(merge(I), ice));
    // chocolate door, sweets
    const door = new THREE.Shape(); door.moveTo(-0.006, 0); door.lineTo(0.006, 0); door.lineTo(0.006, 0.0145); door.absarc(0, 0.0145, 0.006, 0, Math.PI, false); door.closePath();
    const K = [[at(new THREE.ExtrudeGeometry(door, { depth: 0.0008, bevelSize: 0.0003, bevelThickness: 0.0004, bevelSegments: 2 }), [0, 0.0004, D + 0.0014]), "#4A2412"]]; for (const x of [-0.0028, 0.0028]) for (const y of [0.0052, 0.0125]) K.push([at(bevelBox(0.0036, 0.0054, 0.001, 0.0004, 2), [x, y, D + 0.0029]), "#6B3519"]);
    K.push([at(sph, [0.0044, 0.0092, D + 0.0036], [0, 0, 0], 0.0009), "#E8B64C"]);
    const sw = ["#C4202E", "#F2B63C", "#2C8A4E", "#2F6FC4", "#F6EFE4"]; const gum = lathe([[0, 0], [0.0027, 0], [0.0029, 0.0008], [0.0023, 0.0031], [0.0012, 0.0041], [0, 0.0043]], 16);
    for (let i = 0; i < 6; i++) K.push([at(gum, [0, ridge + 0.0052, -zf + 0.0035 + i * ((2 * zf - 0.007) / 5)]), sw[i % 4]]);
    for (const [x, z, i] of [[-0.027, 0.0285, 0], [-0.0195, 0.0298, 1], [0.0195, 0.0298, 2], [0.027, 0.0285, 3], [-0.0295, 0.016, 2], [0.0295, 0.016, 0], [-0.0298, 0.004, 1], [0.0298, 0.004, 4]]) K.push([at(gum, [x, 0.0006, z]), sw[i]]);
    for (const q of [-1, 1]) for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) { const a = onRoof(q, 0.012 + k * 0.0088, -zf + 0.0075 + (i + (k % 2 ? 0.5 : 0)) * 0.0118, 0.0031); K.push([at(sph, a, [0, 0, -q * ang], [0.0019, 0.0011, 0.0019]), sw[(i + k) % 4]]); }
    g.add(new THREE.Mesh(mergeC(K), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 1 })));
    const ct = canvasTex("b48r_cane", 256, 256, (c, w) => { c.fillStyle = "#FBF7F2"; c.fillRect(0, 0, w, w); c.fillStyle = "#C2182A"; for (let i = -1; i < 2; i++) { c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w + w * 0.5, 0); c.lineTo(i * w + w * 1.5, w); c.lineTo(i * w + w, w); c.fill(); } }); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(1 / 0.0062, 1 / 0.0076);
    const cm = new THREE.MeshPhysicalMaterial({ map: ct, roughness: 0.25, clearcoat: 0.6 }); for (const q of [-1, 1]) { const P = [[0, 0, 0], [0, 0.006, 0], [0, 0.012, 0]]; for (let i = 0; i <= 7; i++) { const a = Math.PI - (Math.PI * 1.1 * i) / 7; P.push([0.0029 + 0.0029 * Math.cos(a), 0.0148 + 0.0029 * Math.sin(a), 0]); } const m = new THREE.Mesh(curveTube(P, 0.0012, 60, 12), cm); m.position.set(q * 0.0098, 0.0008, D + 0.0052); if (q < 0) m.rotation.y = Math.PI; g.add(m); }
    return g;
  });
  return <group position={p} rotation={r} scale={s}><primitive object={o} position={[0, 0.0036, 0]} /></group>;
};

// ── the peppermint jar ──────────────────────────────────────────────────────────────────────────────────────────────────────
const Jar = ({ p, s = 1 }) => {
  const o = once("rJar", () => {
    const g = new THREE.Group(), R = 0.0185, H = 0.05;
    const sw = canvasTex("b48r_mint", 512, 512, (c, w) => { c.fillStyle = "#FBF6EF"; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); c.fillStyle = "#C2182A"; for (let i = 0; i < 6; i++) { c.save(); c.rotate((i * Math.PI) / 3); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w * 0.2, -w * 0.2, w * 0.02, -w * 0.52); c.lineTo(w * 0.3, -w * 0.44); c.quadraticCurveTo(w * 0.33, -w * 0.16, 0, 0); c.fill(); c.restore(); } });
    const mint = once("rMintG", () => { const q = lathe([[0, -0.0021], [0.0046, -0.0021], [0.0058, -0.0012], [0.0061, 0], [0.0058, 0.0012], [0.0046, 0.0021], [0, 0.0021]], 28), u = q.attributes.uv, P = q.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, 0.5 + P.getX(i) / 0.0125, 0.5 + P.getZ(i) / 0.0125); return q; });
    const L = [], Y = V3(0, 1, 0); for (let k = 0; k < 5; k++) for (let i = 0; i < 7; i++) { const a = ((i + 0.5 * (k % 2)) / 7) * Math.PI * 2 + 0.2 * rnd(k * 7 + i), n = V3(Math.sin(a), 0.28 * (rnd(i * 3 + k) - 0.5), Math.cos(a)).normalize(), rr = R - 0.0052 - 0.0012 * rnd(i + k * 5); L.push(new THREE.Matrix4().compose(V3(n.x * rr, 0.0082 + k * 0.0092 + 0.0012 * rnd(i * 5 + k), n.z * rr), new THREE.Quaternion().setFromUnitVectors(Y, n).multiply(new THREE.Quaternion().setFromAxisAngle(Y, rnd(i * 11 + k) * 6)), V3(1, 1, 1))); }
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.0042 * Math.sqrt(i); L.push(mtx([Math.cos(a) * r, 0.0515 + 0.0016 * rnd(i), Math.sin(a) * r], [0.5 * (rnd(i * 3) - 0.5), 0, 0.5 * (rnd(i * 5) - 0.5)])); }
    g.add(inst("rMint", mint, new THREE.MeshPhysicalMaterial({ map: sw, roughness: 0.24, clearcoat: 0.6 }), L)); g.add(new THREE.Mesh(at(new THREE.CylinderGeometry(0.0085, 0.0085, 0.046, 16), [0, 0.026, 0]), S("#D9B9B4", 0.7)));
    const gl = new THREE.Mesh(lathe([[0, 0.0004], [R * 0.86, 0.0004], [R, 0.003], [R * 1.02, H * 0.5], [R, H], [R * 0.86, H + 0.0045], [R * 0.86, H + 0.0078], [R * 0.93, H + 0.0088]], 56), new THREE.MeshPhysicalMaterial({ color: "#DCEBFA", transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false, side: THREE.DoubleSide })); gl.renderOrder = 3; gl.userData = { noShadow: true }; g.add(gl);
    g.add(new THREE.Mesh(lathe([[0, H + 0.0082], [R * 0.99, H + 0.0082], [R * 1.03, H + 0.0092], [R * 1.03, H + 0.0148], [R * 0.98, H + 0.0162], [R * 0.7, H + 0.0182], [R * 0.2, H + 0.0194], [R * 0.13, H + 0.0208], [R * 0.24, H + 0.023], [R * 0.24, H + 0.0252], [R * 0.12, H + 0.0268], [0, H + 0.027]], 48), brass()));
    g.add(new THREE.Mesh(at(new THREE.TorusGeometry(R * 0.89, 0.0015, 10, 56), [0, H + 0.0058, 0], [Math.PI / 2, 0, 0], [1, 1, 1.7]), velvet()));
    return g;
  });
  return (
    <group position={p} scale={s}>
      <primitive object={o} /><Bow p={[0, 0.0545, 0.0195]} s={0.14} />
      {/* a cream paper label round the belly */}
      <mesh position={[0, 0.0235, 0]} geometry={once("rJL", () => { const q = new THREE.CylinderGeometry(0.0196, 0.0196, 0.0128, 32, 1, true, -0.62, 1.24); return q; })} material={once("rJLm", () => new THREE.MeshStandardMaterial({ roughness: 0.7, map: canvasTex("b48r_mints", 1024, 540, (c, w, h) => { c.fillStyle = "#F8F0DF"; c.fillRect(0, 0, w, h); c.strokeStyle = "#B3202C"; c.lineWidth = 22; c.strokeRect(30, 30, w - 60, h - 60); fit(c, "MINTS", w / 2, h * 0.68, 300, w * 0.78, { color: "#B3202C" }); }) }))} />
    </group>
  );
};
const LY = 1.117;                                          // the ledge's top
const Ledge = () => {
  const z = WALL.z, x0 = 0.536, x1 = 0.945, D = 0.088, zc = z + D / 2;
  return (
    <group>
      {M(once("rLedge", () => mUV(at(bevelBox(x1 - x0, 0.014, D, 0.0048, 5), [(x0 + x1) / 2, LY - 0.007, zc]))), oakM("#C08A4E"))}
      {M(once("rLedge2", () => mUV(at(bevelBox(x1 - x0 - 0.016, 0.0085, D - 0.03, 0.0035, 4), [(x0 + x1) / 2, LY - 0.0178, z + (D - 0.03) / 2]))), oakM("#9A6A36"))}
      <Ginger p={[0.5765, LY + 0.0003, zc + 0.001]} r={[0, 0.5, 0]} s={0.915} />
      <Gift p={[0.6412, LY + 0.0003, zc + 0.002]} r={[0, -0.06, 0]} s={[0.046, 0.0185, 0.044]} pap="plaid" tile={0.034} rib="#D8A743" bow={0} />
      <Jar p={[0.6412, LY + 0.0205, zc + 0.002]} />
      <Gift p={[0.713, LY + 0.0003, zc + 0.002]} r={[0, 0.22, 0]} s={[0.034, 0.036, 0.034]} pap="flakes" tile={0.036} rib="#B3202C" />
      <Gift p={[0.768, LY + 0.0003, zc + 0.002]} r={[0, -0.2, 0]} s={[0.048, 0.026, 0.04]} pap="stars" tile={0.036} rib="#1F5A3C" />
      <Blob p={[0.5765, LY + 0.0008, zc + 0.004]} w={0.085} d={0.08} k={0.5} /><Blob p={[0.6412, LY + 0.0008, zc + 0.004]} w={0.066} d={0.066} k={0.5} />
    </group>
  );
};

// ── the receipt printers: moulded two-tone ABS, a smoked window onto the paper roll, lit keys, screws, vents, feet, a cable ───────────────────────
const abs = (c) => TN("brown_leather", 0.055, c, { rough: 0.62, ns: 0.4, env: 0.8 });
const rr = (w, h, r, K = THREE.Shape) => { const s = new K(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
const WIN = { x: -0.0175, y: 0.0965, w: 0.062, h: 0.027 };
export const Printer = ({ x }) => {
  const w = 0.111, st = steel(), P = React.useMemo(() => once("rPrinter", () => {
    const g = new THREE.Group(), add = (q, m) => g.add(new THREE.Mesh(q, m)), body = abs("#2B323E"), lid = abs("#3A4454"), blk = S("#07090C", 0.9);
    add(mUV(at(bevelBox(w, 0.066, 0.132, 0.009, 6), [0, 0.0375, -0.012])), body);
    add(mUV(at(bevelBox(w - 0.005, 0.006, 0.125, 0.002, 2), [0, 0.0712, -0.012])), blk);                                        // the shadow gap under the lid
    add(mUV(at(bevelBox(w, 0.046, 0.1, 0.007, 5), [0, 0.0967, -0.026])), lid);
    // the lid's front: one moulding with the window cut through it
    const s = rr(w - 0.004, 0.042, 0.0065), hole = rr(WIN.w, WIN.h, 0.004, THREE.Path), pts = hole.getPoints(10).map((q) => new THREE.Vector2(q.x + WIN.x, q.y + (WIN.y - 0.0967))); s.holes.push(new THREE.Path(pts.reverse()));
    add(mUV(at(new THREE.ExtrudeGeometry(s, { depth: 0.0196, bevelSize: 0.002, bevelThickness: 0.0022, bevelSegments: 4, curveSegments: 10 }), [0, 0.0967, 0.0362])), lid);
    // the roll behind it, and the web's edge
    const rt = canvasTex("b48r_roll", 1024, 512, (c, W, H) => { c.fillStyle = "#FBFAF6"; c.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(110,120,140,${0.02 + 0.04 * rnd(i)})`; c.fillRect(0, rnd(i * 3) * H, W, 2); } });
    const Rr = 0.0098, rc = [WIN.x, WIN.y - 0.0024, 0.0445], rg = new THREE.CylinderGeometry(Rr, Rr, 0.045, 56, 1, true); rg.rotateZ(Math.PI / 2); const pm = new THREE.MeshStandardMaterial({ map: rt, roughness: 0.7, emissive: "#FFFFFF", emissiveIntensity: 0.1 }); add(at(rg, rc), pm);
    add(at(bevelBox(0.045, 0.016, 0.0006, 0.0002, 1), [WIN.x, WIN.y + 0.0085, 0.0437]), pm);                              // the web going up to the slot
    add(merge([-1, 1].flatMap((q) => [at(new THREE.CylinderGeometry(Rr + 0.0016, Rr + 0.0016, 0.0016, 44), [rc[0] + q * 0.0238, rc[1], rc[2]], [0, 0, Math.PI / 2]), at(new THREE.CylinderGeometry(0.0034, 0.0034, 0.008, 24), [rc[0] + q * 0.0282, rc[1], rc[2]], [0, 0, Math.PI / 2])])), TN("Metal009", 0.1, "#2F74C6", { metal: 0.25, rough: 0.6, env: 1 }));
    add(at(boxG(0.07, 0.034, 0.002), [WIN.x, WIN.y, 0.0405]), S("#0E1218", 0.85));
    const pane = new THREE.Mesh(at(new THREE.ShapeGeometry(rr(WIN.w - 0.0005, WIN.h - 0.0005, 0.004), 8), [WIN.x, WIN.y, 0.0566]), new THREE.MeshPhysicalMaterial({ color: "#1A2C48", transparent: true, opacity: 0.1, roughness: 0.04, clearcoat: 1, envMapIntensity: 2, depthWrite: false })); pane.renderOrder = 2; pane.userData = { noShadow: true }; add(new THREE.PlaneGeometry(0.0001, 0.0001), blk); g.add(pane);
    // a bright lip round the window
    const lip = rr(WIN.w + 0.0048, WIN.h + 0.0048, 0.0058), lh = rr(WIN.w + 0.002, WIN.h + 0.002, 0.0046, THREE.Path).getPoints(10).map((q) => new THREE.Vector2(q.x, q.y)); lip.holes.push(new THREE.Path(lh.reverse())); add(at(new THREE.ExtrudeGeometry(lip, { depth: 0.0006, bevelSize: 0.0003, bevelThickness: 0.0003, bevelSegments: 2, curveSegments: 10 }), [WIN.x, WIN.y, 0.0576]), steel());
    // finger grips either side of the lid
    add(merge(Array.from({ length: 4 }, (_, i) => at(bevelBox(0.026, 0.0013, 0.0014, 0.0005, 2), [0.0355, 0.0815 + i * 0.003, 0.0586]))), abs("#1C222B"));
    // the base's control strip: a raised bezel, the keys' lit wells, vents, screws, feet
    add(mUV(at(bevelBox(0.084, 0.0215, 0.0034, 0.0016, 3), [0, 0.0235, 0.0545])), abs("#1B212A"));
    add(merge(Array.from({ length: 13 }, (_, i) => at(bevelBox(0.0034, 0.0165, 0.0016, 0.0006, 2), [-0.036 + i * 0.006, 0.0525, 0.0539]))), blk);
    add(merge([[-0.0485, 0.0115], [0.0485, 0.0115]].map(([a, b]) => at(new THREE.CylinderGeometry(0.0024, 0.0026, 0.0014, 24), [a, b, 0.0546], [Math.PI / 2, 0, 0]))), st);
    add(merge([[-0.0485, 0.0115, 0.4], [0.0485, 0.0115, 1.1]].flatMap(([a, b, r]) => [r, r + Math.PI / 2].map((q) => at(boxG(0.0032, 0.0006, 0.0004), [a, b, 0.0556], [0, 0, q])))), blk);
    add(merge([-1, 1].flatMap((a) => [-0.062, 0.038].map((z) => at(new THREE.CylinderGeometry(0.006, 0.0066, 0.0045, 18), [a * 0.044, 0.0025, z])))), S("#0C0E12", 0.95));
    add(merge([-1, 1].flatMap((a) => Array.from({ length: 5 }, (_, i) => at(boxG(0.0012, 0.0016, 0.05), [a * 0.0556, 0.026 + i * 0.006, -0.02])))), blk);
    return g;
  }).clone(), []);
  const word = (k, s, W, H, px, col = "#FFFFFF") => once("rw" + k, () => new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.5, map: canvasTex("b48r_w" + k, W, H, (c, a, b) => fit(c, s, a / 2, b * 0.76, px, a * 0.94, { color: col })), emissive: "#FFFFFF", emissiveIntensity: 0.35, emissiveMap: canvasTex("b48r_w" + k, W, H, () => {}) }));
  const teeth = once("teeth", () => { const s = new THREE.Shape(); s.moveTo(-0.054, 0); for (let i = 0; i < 54; i++) { s.lineTo(-0.054 + i * 0.002 + 0.001, 0.0022); s.lineTo(-0.054 + (i + 1) * 0.002, 0.0008); } s.lineTo(0.054, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.0012, bevelEnabled: false }); });
  const lit = (c, k) => once("rLit" + c + k, () => new THREE.MeshStandardMaterial({ color: "#0B1420", emissive: c, emissiveIntensity: k, roughness: 0.3 })), h = PTOP - BT;
  return (
    <group position={[x, BT, 0]}>
      <primitive object={P} />
      {/* the slot, the steel tear bar and its teeth: exactly where the paper has always left the printer */}
      {M(boxG(w - 0.004, h * 0.3, 0.02), S("#07090C", 0.9), [0, h * 0.8 - 0.008, PZ])}
      {M(boxG(0.108, 0.004, 0.008), st, [0, h - 0.001, PZ + 0.0095])}{M(teeth, st, [0, h + 0.001, PZ + 0.0062])}
      {/* OPEN: the lid's release key, lit from its edge */}
      {M(bevelBox(0.0294, 0.0154, 0.003, 0.0014, 3), lit("#3F9BFF", 1.1), [0.0355, 0.1035, 0.0584])}{M(bevelBox(0.0272, 0.0132, 0.0056, 0.002, 4), TN("Metal009", 0.1, "#1F63BE", { metal: 0.2, rough: 0.55 }), [0.0355, 0.1035, 0.0592])}
      <mesh position={[0.0355, 0.1035, 0.06225]} geometry={once("rOpG", () => new THREE.PlaneGeometry(0.023, 0.0092))} material={word("open", "OPEN", 640, 256, 210)} />
      {/* FEED, and two lamps */}
      {M(bevelBox(0.0314, 0.0144, 0.003, 0.0014, 3), lit("#3F9BFF", 1.0), [-0.0235, 0.0235, 0.0558])}{M(bevelBox(0.0292, 0.0122, 0.0052, 0.002, 4), abs("#39475C"), [-0.0235, 0.0235, 0.0564])}
      <mesh position={[-0.0235, 0.0235, 0.0593]} geometry={once("rFdG", () => new THREE.PlaneGeometry(0.0235, 0.0094))} material={word("feed", "FEED", 640, 256, 210)} />
      {[[0.0055, "#4BE08A", "POWER"], [0.0285, "#5FB0FF", "PAPER"]].map(([lx, c, t]) => <group key={t} position={[lx, 0.0235, 0]}>{M(once("rLed", () => at(new THREE.SphereGeometry(0.0022, 18, 12), [0, 0.0042, 0], [0, 0, 0], [1, 1, 0.6])), lit(c, 1.6), [0, 0, 0.0564])}{M(once("rLedR", () => new THREE.TorusGeometry(0.0027, 0.0005, 8, 24)), st, [0, 0.0042, 0.0563])}<mesh position={[0, -0.0048, 0.0566]} geometry={once("rLtG", () => new THREE.PlaneGeometry(0.0205, 0.0062))} material={word(t, t, 640, 194, 150, "#C9D8EC")} /></group>)}
    </group>
  );
};
export const PrinterDress = () => {
  const cab = S("#14181F", 0.55), y = BT + 0.0045;
  return (
    <group>
      {/* a ribbed rubber mat under the pair */}
      {M(bevelBox(0.262, 0.003, 0.168, 0.0014, 2), TN("brown_leather", 0.05, "#10203A", { rough: 0.9, ns: 0.6 }), [PX, BT - 0.0012, 0.002])}
      {/* the leads: out behind the printers, along the skirting and down through a brass grommet */}
      {M(once("rCabA", () => curveTube([[PX - PITCH / 2 - 0.03, BT + 0.02, -0.075], [PX - PITCH / 2 - 0.045, BT + 0.012, -0.098], [0.424, y, -0.108], [0.405, y, -0.1], [0.396, y, -0.112], [0.3955, BT - 0.01, -0.118]], 0.0023, 70, 10)), cab)}
      {M(once("rCabB", () => curveTube([[PX + PITCH / 2 + 0.03, BT + 0.02, -0.075], [0.63, BT + 0.012, -0.1], [0.68, y, -0.112], [0.76, y, -0.105], [0.83, y, -0.115]], 0.0023, 60, 10)), cab)}
      {M(once("rGrom", () => new THREE.TorusGeometry(0.0062, 0.0018, 10, 30)), brass(), [0.3955, BT, -0.1175], [Math.PI / 2, 0, 0])}
    </group>
  );
};
