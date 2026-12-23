// @ts-nocheck
// ★ V48 builder B — THE CHRISTMAS BASKET: a real woven willow basket (44 stakes, woven rows that pass in front of and behind them, a roped rim,
//   two handles, a velvet bow) with a bed of crinkle-cut paper, and the 13 things that drop into it one by one.
//   Local metres: the basket's foot on y = 0, centre x = z = 0, its front toward +z.
import React from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01, smoother } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, S, once, inst, mtx, merge, at, lathe, fit, flake, fir, curveTube, tube, Bow, V3 } from "./b48_kit";
import { boxG } from "./req_kit";

export const BK = { a0: 0.225, b0: 0.15, a1: 0.268, b1: 0.186, h: 0.132, bed: 0.116 };
// the plan curve: a rounded rectangle (superellipse), sampled evenly by arc length; u in 0…1 → point + outward normal
const plan = (a, b, n) => {
  const M = 2000, P = []; for (let i = 0; i <= M; i++) { const t = (i / M) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); P.push([a * Math.sign(c) * Math.pow(Math.abs(c), 0.52), b * Math.sign(s) * Math.pow(Math.abs(s), 0.52)]); }
  const L = [0]; for (let i = 1; i <= M; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const out = []; let j = 0; for (let i = 0; i < n; i++) { const w = (i / n) * L[M]; while (L[j + 1] < w) j++; const k = (w - L[j]) / Math.max(1e-9, L[j + 1] - L[j]); out.push([P[j][0] + (P[j + 1][0] - P[j][0]) * k, P[j][1] + (P[j + 1][1] - P[j][1]) * k]); }
  return out.map((p, i) => { const q = out[(i + 1) % n], r = out[(i - 1 + n) % n], tx = q[0] - r[0], tz = q[1] - r[1], l = Math.hypot(tx, tz); return { x: p[0], z: p[1], nx: tz / l, nz: -tx / l }; });
};
const ab = (y) => { const t = y / BK.h; return [BK.a0 + (BK.a1 - BK.a0) * t, BK.b0 + (BK.b1 - BK.b0) * t]; };
const willow = (c) => T("grey_oak_veneer_01", 0.12, { color: c, rough: 0.75, ns: 1.4 });
const wicker = () => once("wicker", () => {
  const g = new THREE.Group(), ST = 44, N = ST * 7, rows = [[], [], []], R = 0.0048;
  for (let k = 0; k < 14; k++) {
    const y = 0.012 + k * 0.0083, [a, b] = ab(y), C = plan(a, b, N);
    const P = C.map((p, i) => { const o = 0.0052 * Math.cos((Math.PI * ST * i) / N + k * Math.PI); return V3(p.x + p.nx * o, y + 0.0007 * Math.sin(i * 0.7 + k * 3), p.z + p.nz * o); });
    rows[Math.floor(rnd(k * 7) * 3)].push(tube(P, C.map((p) => V3(p.nx, 0, p.nz)), R * (0.92 + 0.14 * rnd(k)), 7, true));
  }
  ["#C08A52", "#AE7640", "#CD9A62"].forEach((c, i) => rows[i].length && g.add(new THREE.Mesh(merge(rows[i]), willow(c))));
  // the stakes
  const S0 = plan(...ab(0), ST), S1 = plan(...ab(BK.h), ST), st = [];
  S0.forEach((p, i) => { const q = S1[i], P = [], n = []; for (let j = 0; j <= 4; j++) { const t = j / 4; P.push(V3(p.x + (q.x - p.x) * t, t * BK.h, p.z + (q.z - p.z) * t)); n.push(V3(p.nx, 0, p.nz)); } st.push(tube(P, n, 0.0036, 6, false)); });
  g.add(new THREE.Mesh(merge(st), willow("#9A6736")));
  // roped rims: three strands twisted round the edge
  const rope = (y, A, r, tw, c) => { const C = plan(A[0], A[1], 420), L = []; for (let s = 0; s < 3; s++) L.push(tube(C.map((p, i) => { const f = (i / 420) * Math.PI * 2 * tw + (s * Math.PI * 2) / 3; return V3(p.x + p.nx * Math.cos(f) * r, y + Math.sin(f) * r, p.z + p.nz * Math.cos(f) * r); }), C.map((p) => V3(p.nx, 0, p.nz)), r * 0.95, 7, true)); g.add(new THREE.Mesh(merge(L), willow(c))); };
  rope(BK.h, ab(BK.h), 0.0062, 34, "#B67E46"); rope(0.007, ab(0), 0.005, 30, "#A06C3A");
  // two side handles: twisted willow arches bound at the rim
  const hs = [];
  for (const sd of [-1, 1]) for (let s = 0; s < 3; s++) {
    const P = [], n = []; for (let i = 0; i <= 70; i++) { const t = i / 70, a = Math.PI * t, f = t * Math.PI * 2 * 7 + (s * Math.PI * 2) / 3, z = -0.062 * Math.cos(a), y = BK.h - 0.018 + 0.085 * Math.sin(a), o = 0.005; P.push(V3(sd * (BK.a1 + 0.006 + 0.012 * Math.sin(a)) + Math.cos(f) * o, y + Math.sin(f) * o * Math.sin(a), z + Math.sin(f) * o * Math.cos(a))); n.push(V3(1, 0, 0.01)); }
    hs.push(tube(P, n, 0.0047, 7, false));
  }
  g.add(new THREE.Mesh(merge(hs), willow("#B67E46")));
  // the inside lining (hessian) and the floor, so no daylight shows through
  const Cn = 120, lo = plan(BK.a0 - 0.012, BK.b0 - 0.012, Cn), hi = plan(BK.a1 - 0.014, BK.b1 - 0.014, Cn), pos = [], uv = [], idx = [];
  for (let i = 0; i <= Cn; i++) { const p = lo[i % Cn], q = hi[i % Cn]; pos.push(p.x, 0.006, p.z, q.x, BK.h - 0.004, q.z); uv.push(i * 0.013, 0, i * 0.013, BK.h); if (i < Cn) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); lg.setIndex(idx); lg.computeVertexNormals();
  g.add(new THREE.Mesh(lg, T("hessian_230", 0.12, { color: "#D8C29A", extra: { side: THREE.DoubleSide } })));
  return g;
});
// crinkle-cut paper: folded strips heaped over a low mound
const crinkle = () => once("crinkle", () => {
  const strip = (() => { const g = new THREE.PlaneGeometry(0.075, 0.0042, 14, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, (Math.round(((p.getX(i) + 0.0375) / 0.075) * 14) % 2 ? 1 : -1) * 0.0021); g.rotateX(-Math.PI / 2); return g.toNonIndexed(); })();
  strip.computeVertexNormals();
  const M = [], C = [], cols = ["#E6D3AC", "#D9C093", "#F1E5C9", "#C9AC78", "#B7313B"];
  for (let i = 0; i < 1500; i++) {
    const a = i * 2.39996, q = Math.sqrt(rnd(i * 3 + 1)), c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), 3.6) + Math.pow(Math.abs(s), 3.6), -1 / 3.6);
    const x = c * k * q * (BK.a1 - 0.05), z = s * k * q * (BK.b1 - 0.05);
    M.push(mtx([x, BK.bed - 0.012 + 0.014 * (1 - q * q) + rnd(i * 5) * 0.012, z], [(rnd(i * 7) - 0.5) * 1.1, rnd(i * 11) * 6.3, (rnd(i * 13) - 0.5) * 0.7])); C.push(cols[Math.floor(rnd(i * 17) * 4.35)]);
  }
  const g = new THREE.Group(); g.add(inst("crk", strip, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.85, side: THREE.DoubleSide }), M, C));
  const m = new THREE.SphereGeometry(1, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2); g.add(new THREE.Mesh(at(m, [0, BK.bed - 0.03, 0], [0, 0, 0], [BK.a1 - 0.03, 0.024, BK.b1 - 0.03]), T("hessian_230", 0.1, { color: "#BFA673" })));
  return g;
});

// ── the 13 things (each: base centre at the origin, facing +z) ──────────────────────────────────────────────────────────────
const mat = (k, o) => once("m|" + k, () => new THREE.MeshStandardMaterial(o));
const M = (g, m, p, r, s) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} />;
const gold = () => TN("Metal009", 0.1, "#E2B557", { metal: 1, rough: 0.45, env: 1.4, ns: 0.4 });
const chrome = () => TN("Metal009", 0.1, "#D5DCE6", { metal: 1, rough: 0.4, env: 1.3, ns: 0.4 });

const Toy = () => {                                       // a painted wooden truck, side on
  const red = T("grey_oak_veneer_01", 0.1, { color: "#E2483A", rough: 0.55, ns: 0.8 }), oak = T("grey_oak_veneer_01", 0.12, { color: "#EBC08A", rough: 0.6 }), bl = T("grey_oak_veneer_01", 0.1, { color: "#2F74C6", rough: 0.55, ns: 0.8 });
  return (
    <group>
      {M(bevelBox(0.128, 0.013, 0.05, 0.003, 2), oak, [0, 0.023, 0])}
      {M(bevelBox(0.036, 0.046, 0.05, 0.007, 3), red, [0.036, 0.053, 0])}{M(bevelBox(0.018, 0.02, 0.048, 0.005, 3), red, [0.063, 0.04, 0])}
      {M(bevelBox(0.022, 0.019, 0.0515, 0.002, 2), mat("tg", { color: "#BFD9F2", roughness: 0.1, envMapIntensity: 1.4 }), [0.038, 0.06, 0])}
      {M(bevelBox(0.07, 0.024, 0.006, 0.002, 2), bl, [-0.024, 0.042, 0.022])}{M(bevelBox(0.07, 0.024, 0.006, 0.002, 2), bl, [-0.024, 0.042, -0.022])}{M(bevelBox(0.006, 0.024, 0.038, 0.002, 2), bl, [-0.057, 0.042, 0])}
      {[[-0.03, 0.05, 0.004], [-0.012, 0.052, -0.006], [-0.042, 0.05, -0.01]].map((p, i) => <mesh key={i} position={p} geometry={once("tb", () => new THREE.SphereGeometry(0.0115, 18, 12))} material={[red, oak, bl][i]} />)}
      {[-0.036, 0.042].flatMap((x) => [-1, 1].map((s) => <group key={x + "" + s} position={[x, 0.0165, s * 0.029]} rotation={[Math.PI / 2, 0, 0]}>{M(once("tw", () => new THREE.CylinderGeometry(0.0165, 0.0165, 0.01, 32)), mat("tyre", { color: "#23272E", roughness: 0.7 }))}{M(once("th", () => new THREE.CylinderGeometry(0.0075, 0.0075, 0.0125, 20)), oak)}</group>))}
    </group>
  );
};
const RingBox = () => {
  const v = T("velour_velvet", 0.06, { color: "#2A6FD0", rough: 0.9 }), sat = mat("satin", { color: "#F4EFE6", roughness: 0.45 });
  return (
    <group scale={1.12}>
      {M(bevelBox(0.058, 0.028, 0.054, 0.006, 3), v, [0, 0.014, 0])}{M(bevelBox(0.05, 0.008, 0.046, 0.003, 3), sat, [0, 0.0285, 0])}
      <group position={[0, 0.029, -0.027]} rotation={[-0.32, 0, 0]}>{M(bevelBox(0.058, 0.05, 0.02, 0.006, 3), v, [0, 0.025, -0.008])}{M(bevelBox(0.049, 0.041, 0.004, 0.002, 2), sat, [0, 0.025, 0.003])}</group>
      {M(once("ringG", () => new THREE.TorusGeometry(0.0125, 0.0019, 14, 48)), gold(), [0, 0.041, 0.002])}
      {M(once("gemG", () => { const g = lathe([[0, 0], [0.0068, 0.0072], [0.0045, 0.0105], [0, 0.0105]], 8).toNonIndexed(); g.computeVertexNormals(); return g; }), mat("gem", { color: "#F2F8FF", roughness: 0.02, metalness: 0.35, envMapIntensity: 2.6 }), [0, 0.0525, 0.002])}
    </group>
  );
};
const caneTex = () => { const t = canvasTex("b48cane", 256, 256, (c, w) => { c.fillStyle = "#FBF7F2"; c.fillRect(0, 0, w, w); c.fillStyle = "#C81E2C"; for (let i = -1; i < 2; i++) { c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w + w * 0.45, 0); c.lineTo(i * w + w * 1.45, w); c.lineTo(i * w + w, w); c.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 0.034, 1 / 0.044); return t; };
const Candy = () => {
  const g = once("caneG", () => { const p = [[0, 0, 0], [0, 0.05, 0], [0, 0.1, 0], [0, 0.15, 0]]; for (let i = 0; i <= 8; i++) { const a = Math.PI - (Math.PI * 1.08 * i) / 8; p.push([0.027 + 0.027 * Math.cos(a), 0.172 + 0.027 * Math.sin(a), 0]); } return curveTube(p, 0.007, 90, 14); });
  const m = mat("cane", { map: caneTex(), roughness: 0.22 });
  return <group>{M(g, m, [-0.006, 0, 0], [0, 0, 0.13])}{M(g, m, [0.004, 0, 0.012], [0, 0.5, -0.06])}{M(g, m, [0.0, 0, -0.012], [0, Math.PI - 0.4, 0.02])}<Bow p={[0.002, 0.085, 0.022]} s={0.42} col="#1F7A46" />{M(once("cb", () => new THREE.CylinderGeometry(0.017, 0.017, 0.011, 24)), S("#1F7A46", 0.7), [0.001, 0.085, 0])}</group>;
};
const hamTex = () => canvasTex("b48ham", 1024, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D98A4E"); g.addColorStop(0.5, "#B9562F"); g.addColorStop(1, "#8A3322"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,205,140" : "90,25,12"},${0.05 + 0.12 * rnd(i * 3)})`; c.beginPath(); c.ellipse(rnd(i * 5) * w, rnd(i * 7) * h, 6 + 26 * rnd(i * 9), 4 + 14 * rnd(i * 11), rnd(i) * 3, 0, 7); c.fill(); }
  const st = 64; for (const [col, lw, o] of [["rgba(80,20,8,0.9)", 9, 0], ["rgba(255,214,150,0.55)", 4, 7]]) { c.strokeStyle = col; c.lineWidth = lw; for (let i = -16; i < 40; i++) { c.beginPath(); c.moveTo(i * st + o, 0); c.lineTo(i * st + h + o, h); c.moveTo(i * st + o, h); c.lineTo(i * st + h + o, 0); c.stroke(); } }
  c.fillStyle = "#2E130A"; for (let i = 0; i < 33; i++) for (let j = 0; j < 17; j++) if ((i + j) % 2 === 0) { c.beginPath(); c.arc(i * 32, j * 32, 6, 0, 7); c.fill(); }
});
const Ham = () => (                                      // a glazed, scored, clove-studded ham on the bone
  <group scale={0.8}>
    {M(once("hamG", () => { const g = new THREE.SphereGeometry(0.072, 56, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = x / 0.072; const k = 1 - 0.3 * Math.max(0, t); p.setXYZ(i, x * 1.22, Math.max(y, -0.06) * k * 0.95, z * k); } g.computeVertexNormals(); g.translate(0, 0.058, 0); return g; }), once("hamM", () => new THREE.MeshPhysicalMaterial({ map: hamTex(), bumpMap: hamTex(), bumpScale: 1.2, roughness: 0.33, clearcoat: 0.55, clearcoatRoughness: 0.25 })))}
    {M(once("hbone", () => lathe([[0, -0.02], [0.011, -0.02], [0.0095, 0.022], [0.015, 0.032], [0.013, 0.043], [0, 0.041]], 20)), mat("bone", { color: "#EADFC6", roughness: 0.6 }), [0.086, 0.062, 0], [0, 0, -Math.PI / 2 + 0.25])}
  </group>
);
const birdTex = () => canvasTex("b48bird", 1024, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#7E3510"); g.addColorStop(0.35, "#A5501B"); g.addColorStop(0.6, "#BF6E2C"); g.addColorStop(1, "#D99A52"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { const d = rnd(i); c.fillStyle = d > 0.55 ? `rgba(255,214,140,${0.05 + 0.1 * rnd(i * 3)})` : `rgba(92,36,8,${0.05 + 0.14 * rnd(i * 3)})`; c.beginPath(); c.ellipse(rnd(i * 5) * w, rnd(i * 7) * h, 2 + 16 * rnd(i * 9) * rnd(i), 2 + 9 * rnd(i * 11) * rnd(i), rnd(i * 2) * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 260; i++) { c.fillStyle = "rgba(40,60,20,0.75)"; c.fillRect(rnd(i * 13) * w, rnd(i * 17) * h, 5, 2.5); }
});
const Turkey = () => {
  const m = once("birdM", () => new THREE.MeshPhysicalMaterial({ map: birdTex(), bumpMap: birdTex(), bumpScale: 0.9, roughness: 0.36, clearcoat: 0.45, clearcoatRoughness: 0.3 }));
  const leg = once("legG", () => lathe([[0, -0.012], [0.02, -0.006], [0.03, 0.014], [0.028, 0.036], [0.016, 0.062], [0.0095, 0.08], [0, 0.082]], 28));
  const frill = once("frill", () => { const L = [new THREE.CylinderGeometry(0.0115, 0.0115, 0.02, 18)]; for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; L.push(at(new THREE.TorusGeometry(0.006, 0.0014, 6, 12), [Math.cos(a) * 0.009, 0.013, Math.sin(a) * 0.009], [0, -a, 0])); } return merge(L); });
  return (
    <group scale={0.85}>
      {M(once("birdG", () => { const g = new THREE.SphereGeometry(1, 60, 44), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const br = 1 + 0.12 * Math.max(0, y) * (1 - Math.abs(z)); x *= 0.098 * (1 - 0.12 * Math.max(0, x)); z *= 0.07; y = Math.max(y, -0.82) * 0.062 * br - 0.007 * Math.exp(-z * z * 14000) * Math.max(0, y); p.setXYZ(i, x, y, z); } g.computeVertexNormals(); g.translate(0, 0.051, 0); return g; }), m)}
      {[[0.05, 0.052, 0.052, 1], [0.05, 0.052, -0.052, -1]].map(([x, y, z, s]) => <group key={s} position={[x, y, z]} rotation={[s * 0.25, 0, -1.05]}>{M(leg, m)}{M(frill, mat("frill", { color: "#F7F3EA", roughness: 0.85 }), [0, 0.09, 0])}</group>)}
      {[1, -1].map((s) => <mesh key={s} geometry={once("wingG", () => { const g = new THREE.SphereGeometry(1, 28, 18); g.scale(0.036, 0.018, 0.013); return g; })} material={m} position={[-0.045, 0.06, s * 0.066]} rotation={[0, s * 0.15, 0.45]} />)}
    </group>
  );
};
const ticketTex = () => canvasTex("b48tick", 2048, 860, (c, w, h) => {
  c.fillStyle = "#F7F9FC"; c.fillRect(0, 0, w, h); c.fillStyle = "#005DC8"; c.fillRect(0, 0, w, 200);
  fit(c, "PLANE TICKET", 80, 146, 128, 1150, { color: "#FFFFFF", align: "left" }); fit(c, "BOARDING PASS", w - 60, 130, 80, 440, { color: "#FFFFFF", align: "right" });
  const lab = (a, b, x, y, m) => { fit(c, a, x, y, 50, m, { color: "#5A708F", align: "left", w: 600 }); fit(c, b, x, y + 104, 104, m, { color: "#0B2547", align: "left" }); };
  lab("PASSENGER", "TRAVELER", 80, 310, 620); lab("FROM", "WORK", 80, 580, 420); lab("TO", "HOME", 820, 580, 420); lab("CLASS", "ECONOMY", 800, 310, 560);
  c.fillStyle = "#005DC8"; c.save(); c.translate(630, 640); c.rotate(Math.PI / 2); c.scale(1.5, 1.5); c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(10, -50, 10, -20); c.lineTo(62, 18); c.lineTo(62, 30); c.lineTo(10, 14); c.lineTo(8, 44); c.lineTo(24, 58); c.lineTo(24, 66); c.lineTo(0, 58); c.lineTo(-24, 66); c.lineTo(-24, 58); c.lineTo(-8, 44); c.lineTo(-10, 14); c.lineTo(-62, 30); c.lineTo(-62, 18); c.lineTo(-10, -20); c.quadraticCurveTo(-10, -50, 0, -60); c.fill(); c.restore();
  c.setLineDash([18, 16]); c.strokeStyle = "#8FA6C6"; c.lineWidth = 7; c.beginPath(); c.moveTo(1490, 210); c.lineTo(1490, h); c.stroke(); c.setLineDash([]);
  let x = 1560; for (let i = 0; x < w - 90; i++) { const b = 5 + Math.floor(rnd(i * 3) * 4) * 5; c.fillStyle = "#0B2547"; c.fillRect(x, 290, b, 430); x += b + 6 + Math.floor(rnd(i * 5) * 3) * 6; }
  fit(c, "GATE COPY", 1770, 800, 56, 420, { color: "#0B2547" });
});
const card = (key, w, h, d, tex, edge = "#EEF1F5", rough = 0.55) => { const e = S(edge, 0.8), f = once("cm|" + key, () => new THREE.MeshStandardMaterial({ map: tex, roughness: rough })); return <mesh geometry={once("cg|" + key, () => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); return g; })} material={[e, e, e, e, f, f]} />; };
const Ticket = () => card("tick", 0.172, 0.0722, 0.0012, ticketTex());
const GasCan = () => {
  const red = once("canM", () => new THREE.MeshPhysicalMaterial({ color: "#C9211E", roughness: 0.42, clearcoat: 0.25, normalMap: T("brown_leather", 0.12).normalMap, normalScale: new THREE.Vector2(0.35, 0.35) })), blk = mat("blk", { color: "#1B1E24", roughness: 0.6 });
  return (
    <group>
      {M(bevelBox(0.152, 0.15, 0.09, 0.016, 5), red, [0, 0.075, 0])}{M(bevelBox(0.156, 0.012, 0.094, 0.005, 3), red, [0, 0.026, 0])}{M(bevelBox(0.156, 0.012, 0.094, 0.005, 3), red, [0, 0.128, 0])}
      {M(once("canH", () => curveTube([[-0.052, 0.143, 0], [-0.052, 0.176, 0], [-0.035, 0.19, 0], [0.004, 0.19, 0], [0.02, 0.178, 0], [0.022, 0.143, 0]], 0.0095, 50, 16)), red)}
      {M(once("canN", () => new THREE.CylinderGeometry(0.019, 0.021, 0.02, 28)), blk, [0.052, 0.158, 0])}
      {M(once("canS", () => curveTube([[0.052, 0.16, 0], [0.054, 0.19, 0], [0.066, 0.212, 0], [0.086, 0.232, 0]], 0.0105, 40, 16, (t) => 1 - 0.35 * t)), mat("yel", { color: "#E8B320", roughness: 0.5 }))}
      <mesh position={[0, 0.0775, 0.0458]} geometry={once("canL", () => new THREE.PlaneGeometry(0.118, 0.074))} material={once("canLm", () => new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvasTex("b48gas", 1024, 642, (c, w, h) => { c.fillStyle = "#F6F2E6"; c.fillRect(0, 0, w, h); c.fillStyle = "#1B1E24"; c.fillRect(0, h * 0.64, w, h * 0.36); fit(c, "GASOLINE", w / 2, h * 0.46, 260, w * 0.9, { color: "#C9211E" }); fit(c, "FUEL CAN", w / 2, h * 0.89, 130, w * 0.8, { color: "#F6F2E6" }); }) }))} />
    </group>
  );
};
const Book = () => {
  const cl = once("bookM", () => new THREE.MeshStandardMaterial({ roughness: 0.6, normalMap: T("rough_linen", 0.06).normalMap, normalScale: new THREE.Vector2(0.4, 0.4), map: canvasTex("b48book", 1024, 1490, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#143A72"); g.addColorStop(0.6, "#3E79C2"); g.addColorStop(1, "#C9DEF5"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#E3BE6A"; c.lineWidth = 12; c.strokeRect(44, 44, w - 88, h - 88);
    c.fillStyle = "#F2F7FD"; c.beginPath(); c.moveTo(50, h * 0.8); c.quadraticCurveTo(w * 0.35, h * 0.7, w - 50, h * 0.8); c.lineTo(w - 50, h - 50); c.lineTo(50, h - 50); c.fill();
    fir(c, w * 0.24, h * 0.86, 430, "#17492F"); fir(c, w * 0.72, h * 0.88, 560, "#1D5938"); fir(c, w * 0.47, h * 0.84, 330, "#2A6B46");
    for (let i = 0; i < 90; i++) { c.fillStyle = "rgba(255,255,255,0.85)"; c.beginPath(); c.arc(60 + rnd(i) * (w - 120), 60 + rnd(i * 3) * h * 0.72, 3 + 5 * rnd(i * 5), 0, 7); c.fill(); }
    fit(c, "WINTER", w / 2, 330, 250, w * 0.8, { color: "#F7E3AE" }); fit(c, "TALES", w / 2, 560, 250, w * 0.7, { color: "#F7E3AE" });
  }) })), sp = S("#0F2F60", 0.6);
  return <group>{M(boxG(0.106, 0.154, 0.019), T("white_planks_clean", 0.02, { color: "#F3EAD6" }), [0.001, 0.08, 0])}<mesh position={[0, 0.08, 0.0112]} geometry={once("bkf", () => new THREE.BoxGeometry(0.11, 0.16, 0.0024))} material={[sp, sp, sp, sp, cl, sp]} />{M(boxG(0.11, 0.16, 0.0024), sp, [0, 0.08, -0.0112])}{M(bevelBox(0.0034, 0.16, 0.0248, 0.0015, 2), sp, [-0.0548, 0.08, 0])}</group>;
};
// the sweater: folded flat with its ribbed collar at the top, a stranded (Fair Isle) yoke, standing against the back rim
const sweaterTex = () => canvasTex("b48knit", 1400, 1600, (c, w, h) => {
  const nx = 70, ny = 100, sx = w / nx, sy = h / ny, navy = "#1E4B8F", cr = "#F4EEE0", rd = "#B8303A";
  const pat = (i, j) => {
    const a = ((i % 14) + 14) % 14;
    if (j > 94 || j < 3) return i % 2 ? cr : "#DDD3BF";
    if (j === 22 || j === 24 || j === 54 || j === 56) return cr; if (j === 23 || j === 55) return i % 2 ? rd : cr;
    if (j >= 27 && j <= 51) { const x = a - 7, y = j - 39, d = Math.abs(x) + Math.abs(y); if (Math.abs(y) <= 6 && (x === 0 || y === 0 || Math.abs(x) === Math.abs(y)) && d <= 9) return cr; if (d === 7 || d === 11) return rd; }
    if (j > 58 && (i + (j % 8 === 0 ? 0 : 4)) % 8 === 0 && j % 4 === 0) return cr;
    return navy;
  };
  c.fillStyle = "#12305F"; c.fillRect(0, 0, w, h);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {      // each stitch: a V of two leaning loops
    const x = i * sx, y = j * sy; c.fillStyle = pat(i, j);
    for (const s of [-1, 1]) { c.save(); c.translate(x + sx / 2 + s * sx * 0.23, y + sy * 0.5); c.rotate(s * -0.42); c.beginPath(); c.ellipse(0, 0, sx * 0.23, sy * 0.72, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(6,18,42,0.32)"; c.lineWidth = 1.6; c.stroke(); c.restore(); }
  }
});
const Sweater = () => {
  const m = once("swM", () => new THREE.MeshStandardMaterial({ map: sweaterTex(), bumpMap: sweaterTex(), bumpScale: 1.5, roughness: 0.95 })), wool = TN("knitted_fleece", 0.14, "#1E4B8F", { rough: 1, ns: 1.6 });
  return (
    <group scale={[1.06, 1.2, 1]}>
      {M(once("swG", () => { const g = new THREE.BoxGeometry(0.2, 0.225, 0.04, 40, 44, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.1, y = p.getY(i) / 0.1125, z = p.getZ(i); const e = Math.sqrt(Math.max(0.05, (1 - Math.pow(Math.abs(x), 7)) * (1 - Math.pow(Math.abs(y), 7)))); const neck = y > 0.3 ? 0.022 * Math.exp(-x * x * 9) * ((y - 0.3) / 0.7) : 0; p.setXYZ(i, p.getX(i) * (1 - 0.03 * y * y), p.getY(i) - neck, z * (0.35 + 0.65 * e) + 0.0025 * Math.sin(x * 5 + y * 3) * e); } g.computeVertexNormals(); g.translate(0, 0.1125, 0); return g; }), [wool, wool, wool, wool, m, wool])}
      {/* the sleeves folded across behind, their cuffs showing at the sides */}
      {[-1, 1].map((s) => <mesh key={s} geometry={bevelBox(0.03, 0.15, 0.022, 0.01, 4)} material={wool} position={[s * 0.098, 0.115, -0.012]} rotation={[0, 0, s * 0.05]} />)}
      {/* the ribbed roll collar */}
      {M(once("collarG", () => { const P = [], n = []; for (let i = 0; i < 160; i++) { const a = (i / 160) * Math.PI * 2, r = 1 + 0.045 * (i % 4 < 2 ? 1 : -1); P.push(V3(Math.cos(a) * 0.042, 0.214 + (Math.sin(a) > 0 ? -0.013 : 0.008) * Math.abs(Math.sin(a)) + 0.0015 * (r - 1), Math.sin(a) * 0.017)); n.push(V3(Math.cos(a), 0, Math.sin(a))); } return tube(P, n, 0.0088, 10, true, (t) => 1 + 0.1 * Math.sin(t * Math.PI * 2 * 40)); }), TN("knitted_fleece", 0.1, "#E9E0CC", { rough: 1, ns: 1.6 }))}
    </group>
  );
};
const Perfume = () => (
  <group scale={1.12}>
    {M(bevelBox(0.046, 0.05, 0.026, 0.005, 4), once("scent", () => new THREE.MeshPhysicalMaterial({ color: "#E9A56C", roughness: 0.05, clearcoat: 1, envMapIntensity: 1.8 })), [0, 0.025, 0])}
    {M(once("pn", () => new THREE.CylinderGeometry(0.007, 0.007, 0.008, 24)), gold(), [0, 0.054, 0])}{M(bevelBox(0.021, 0.024, 0.021, 0.003, 3), gold(), [0, 0.07, 0])}
    <mesh position={[0, 0.024, 0.0136]} geometry={once("pl", () => new THREE.PlaneGeometry(0.036, 0.022))} material={once("plm", () => new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvasTex("b48perf", 1024, 626, (c, w, h) => { c.fillStyle = "#FBF4E6"; c.fillRect(0, 0, w, h); c.strokeStyle = "#C9A25A"; c.lineWidth = 14; c.strokeRect(28, 28, w - 56, h - 56); fit(c, "PERFUME", w / 2, h * 0.5, 220, w * 0.84, { color: "#5A2E1C" }); fit(c, "WINTER ROSE", w / 2, h * 0.75, 100, w * 0.74, { color: "#8A5A2A", w: 600 }); }) }))} />
  </group>
);
const Cider = () => (
  <group>
    {M(once("cbG", () => lathe([[0, 0], [0.034, 0], [0.0385, 0.004], [0.0385, 0.135], [0.036, 0.158], [0.022, 0.19], [0.0145, 0.215], [0.0138, 0.262], [0.016, 0.264], [0.016, 0.27], [0, 0.271]], 48)), once("cbM", () => new THREE.MeshPhysicalMaterial({ color: "#234F2E", roughness: 0.08, clearcoat: 1, envMapIntensity: 1.6 })))}
    {M(once("cbF", () => lathe([[0.0165, 0.205], [0.0153, 0.222], [0.0148, 0.262], [0.017, 0.265], [0.0168, 0.272], [0.011, 0.28], [0, 0.281]], 40)), gold())}
    <mesh geometry={once("cbL", () => { const g = new THREE.CylinderGeometry(0.0389, 0.0389, 0.084, 48, 1, true, -1.35, 2.7); g.translate(0, 0.077, 0); return g; })} material={once("cbLm", () => new THREE.MeshStandardMaterial({ roughness: 0.6, map: canvasTex("b48cid", 1280, 1024, (c, w, h) => { c.fillStyle = "#F4E9CF"; c.fillRect(0, 0, w, h); c.fillStyle = "#24482E"; c.fillRect(0, 0, w, 60); c.fillRect(0, h - 60, w, 60); fit(c, "SPARKLING", w / 2, 250, 130, w * 0.62, { color: "#24482E" }); fit(c, "CIDER", w / 2, 500, 300, w * 0.66, { color: "#B9252F" }); c.fillStyle = "#C0262F"; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(w / 2 + s * 52, 740, 88, 112, s * -0.18, 0, 7); c.fill(); } c.strokeStyle = "#4A2A12"; c.lineWidth = 16; c.beginPath(); c.moveTo(w / 2, 650); c.quadraticCurveTo(w / 2 + 8, 600, w / 2 + 44, 575); c.stroke(); c.fillStyle = "#3A7A3A"; c.beginPath(); c.ellipse(w / 2 + 84, 606, 60, 24, -0.4, 0, 7); c.fill(); fit(c, "ALCOHOL FREE", w / 2, 925, 80, w * 0.6, { color: "#24482E", w: 700 }); }) }))} />
  </group>
);
const KeyCard = () => <group>
  <group position={[0.004, 0.018, -0.002]}>{card("key", 0.086, 0.054, 0.0009, canvasTex("b48key", 1280, 804, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#0E3A79"); g.addColorStop(1, "#3E79C2"); c.fillStyle = g; c.fillRect(0, 0, w, h); fit(c, "ROOM KEY", w / 2, 190, 180, w * 0.86, { color: "#FFFFFF" }); }), "#DCE4EE", 0.3)}</group>
  {card("sleeve", 0.092, 0.052, 0.0016, canvasTex("b48slv", 1280, 724, (c, w, h) => { c.fillStyle = "#F5EBD2"; c.fillRect(0, 0, w, h); c.strokeStyle = "#B98C3E"; c.lineWidth = 16; c.strokeRect(40, 40, w - 80, h - 80); fit(c, "HOTEL", w / 2, 400, 330, w * 0.8, { color: "#0E3A79" }); fit(c, "KEY CARD", w / 2, 590, 130, w * 0.7, { color: "#B98C3E" }); }), "#E8DBBB", 0.7)}
</group>;
const dialTex = () => canvasTex("b48dial", 1024, 1024, (c, w) => {
  c.fillStyle = "#0E2F62"; c.fillRect(0, 0, w, w); c.save(); c.translate(w / 2, w / 2);
  for (let i = 0; i < 60; i++) { c.save(); c.rotate((i * Math.PI) / 30); c.fillStyle = "#F2F6FB"; i % 5 ? c.fillRect(-3, -468, 6, 26) : c.fillRect(-13, -468, 26, 92); c.restore(); }
  for (const [a, l, t] of [[-1.05, 250, 34], [1.05, 380, 24]]) { c.save(); c.rotate(a); c.fillStyle = "#F2F6FB"; c.fillRect(-t / 2, -l, t, l + 50); c.restore(); }
  c.fillStyle = "#E2B557"; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); c.restore();
});
const WatchBox = () => {
  const lth = T("brown_leather", 0.1, { color: "#C98A5A", rough: 0.7 }), sat = mat("satin", { color: "#F4EFE6", roughness: 0.45 }), strap = T("brown_leather", 0.05, { color: "#5A2E18", rough: 0.6 });
  return (
    <group>
      {M(bevelBox(0.088, 0.038, 0.078, 0.005, 3), lth, [0, 0.019, 0])}{M(bevelBox(0.078, 0.006, 0.068, 0.002, 2), sat, [0, 0.0385, 0])}
      <group position={[0, 0.039, -0.038]} rotation={[-0.28, 0, 0]}>{M(bevelBox(0.088, 0.062, 0.017, 0.005, 3), lth, [0, 0.031, -0.009])}{M(bevelBox(0.076, 0.05, 0.003, 0.001, 2), sat, [0, 0.031, 0.001])}</group>
      {/* the watch stands round its cushion, dial to the front */}
      <group position={[0, 0.062, 0.006]} rotation={[-0.35, 0, 0]}>
        {M(once("cush", () => { const g = new THREE.CylinderGeometry(0.0205, 0.0205, 0.03, 32); g.rotateZ(Math.PI / 2); g.scale(1, 1.1, 0.72); return g; }), sat)}
        {M(once("strapG", () => { const g = new THREE.TorusGeometry(0.0228, 0.0016, 8, 64); g.rotateY(Math.PI / 2); g.scale(5.6, 1.08, 0.74); return g; }), strap)}
        {M(once("caseG", () => { const g = lathe([[0, 0], [0.0165, 0], [0.018, 0.002], [0.018, 0.005], [0.016, 0.0072], [0.0152, 0.0066]], 48); g.rotateX(Math.PI / 2); return g; }), chrome(), [0, 0, 0.0158])}
        <mesh position={[0, 0, 0.0216]} geometry={once("dialG", () => new THREE.CircleGeometry(0.0154, 48))} material={once("dialM", () => new THREE.MeshPhysicalMaterial({ map: dialTex(), roughness: 0.55, clearcoat: 0.25, envMapIntensity: 0.4 }))} />
        {M(once("crown", () => { const g = new THREE.CylinderGeometry(0.0024, 0.0024, 0.004, 14); g.rotateZ(Math.PI / 2); return g; }), chrome(), [0.0198, 0, 0.0195])}
      </group>
    </group>
  );
};

// the order they fall in, and where each one ends up (feet on the paper bed, against the rim or on a neighbour)
const BD = BK.bed;
export const ITEMS = [
  { id: "sweater", C: Sweater, p: [-0.122, BD - 0.004, -0.116], r: [-0.13, 0.05, 0.03] },
  { id: "gascan", C: GasCan, p: [0.090, BD, -0.122], r: [0, -0.06, 0] },
  { id: "turkey", C: Turkey, p: [-0.092, BD + 0.002, -0.004], r: [0, -0.12, 0] },
  { id: "cider", C: Cider, p: [0.206, BD - 0.004, -0.075], r: [-0.05, -0.15, -0.04] },
  { id: "ham", C: Ham, p: [0.116, BD + 0.004, -0.012], r: [0, -0.1, 0] },
  { id: "book", C: Book, p: [-0.046, BD + 0.004, -0.0785], r: [-0.1, 0.06, 0.04] },
  { id: "candy", C: Candy, p: [-0.218, BD, 0.03], r: [-0.05, 0.25, 0.06] },
  { id: "toy", C: Toy, p: [0.181, BD, 0.080], r: [0, 0.08, 0.0] },
  { id: "ticket", C: Ticket, p: [-0.196, BD + 0.076, -0.070], r: [-0.16, 0.08, 0.07] },
  { id: "watch", C: WatchBox, p: [0.071, BD, 0.127], r: [0, -0.03, 0] },
  { id: "keycard", C: KeyCard, p: [-0.085, BD + 0.003, 0.140], r: [-0.2, 0.06, 0.05] },
  { id: "perfume", C: Perfume, p: [-0.007, BD, 0.128], r: [0, 0.12, 0] },
  { id: "ring", C: RingBox, p: [-0.172, BD, 0.119], r: [0, 0.06, 0] },
];
const G9 = 0.0109, H0 = 1.15;                             // gravity in m/frame², the height each thing is let go from
/** land[i] = the frame item i touches down. Free fall, one small hop, at rest on the pile. */
export const Basket = ({ f, land }) => (
  <group>
    <primitive object={wicker()} />
    <primitive object={crinkle()} />
    <Bow p={[0, 0.094, BK.b1 + 0.002]} r={[-0.22, 0, 0]} s={0.62} />
    {ITEMS.map((it, i) => {
      const T0 = Math.sqrt((2 * H0) / G9), t = f - land[i];
      if (t < -T0) return null;
      let y = 0, k = 0;
      if (t < 0) { y = H0 - 0.5 * G9 * (t + T0) * (t + T0); k = clamp01(-t / T0); }
      else { const v = 0.034, d = (2 * v) / G9; if (t < d) y = v * t - 0.5 * G9 * t * t; }
      const tw = (rnd(i * 7 + 2) - 0.5) * 1.5 * k, tz = (rnd(i * 11 + 5) - 0.5) * 1.1 * k, tx = (rnd(i * 13 + 1) - 0.5) * 0.8 * k;
      return <group key={it.id} position={[it.p[0], it.p[1] + y, it.p[2]]} rotation={[it.r[0] + tx, it.r[1] + tw, it.r[2] + tz]}><it.C /></group>;
    })}
  </group>
);
