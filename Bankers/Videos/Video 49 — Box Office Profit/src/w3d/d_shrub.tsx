// @ts-nocheck
// ★ V40 REV2 builder D — a DETAILED SHRUB (Timur, 2026-11-30: "make the bush a bit more detailed on second 47"): real branching (a few
//   main stems forking twice from a woody base), dense leaf clusters (alpha-tested leaf-spray cards, every leaf drawn: blade, midrib,
//   light edge) in varied greens, a few dead bare twigs poking out, a ring of bark mulch at its foot with loose chips. The leaf cards cast
//   their real (alpha-tested) shadow; a fake contact shadow is added by the caller's ShadeLayer. Built into a Mesher with shrubMats().
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";

// one leaf spray (512²): a forked green twig with ~46 small elliptic leaves along it, each with a darker midrib and a lighter rim
const leafTex = () => canvasTex("d_leafspray_v1", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const twigs = [];
  // the twig: a main stem from the bottom centre, three side shoots
  const main = [[w * 0.5, h * 0.98], [w * 0.48, h * 0.55], [w * 0.52, h * 0.1]];
  twigs.push(main);
  for (const [t, sx, sy] of [[0.7, 0.18, 0.42], [0.55, 0.82, 0.3], [0.35, 0.22, 0.12], [0.25, 0.8, 0.62]]) {
    const y0 = h * (0.98 - t * 0.88), x0 = w * 0.5;
    twigs.push([[x0, y0], [(x0 + w * sx) / 2, (y0 + h * sy) / 2 + 10], [w * sx, h * sy]]);
  }
  c.strokeStyle = "#5A4A3A"; c.lineCap = "round";
  twigs.forEach((tw, i) => { c.lineWidth = i ? 4 : 7; c.beginPath(); c.moveTo(tw[0][0], tw[0][1]); c.quadraticCurveTo(tw[1][0], tw[1][1], tw[2][0], tw[2][1]); c.stroke(); });
  // the leaves along each twig (alternate sides), larger toward the base, a few at the tips
  let k = 0;
  const leaf = (x, y, a, L, tone) => {
    c.save(); c.translate(x, y); c.rotate(a);
    const W = L * 0.42;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(W, -L * 0.45, 0, -L); c.quadraticCurveTo(-W, -L * 0.45, 0, 0); c.closePath();
    const g = c.createLinearGradient(-W, 0, W, 0);
    g.addColorStop(0, `rgb(${tone[0] - 18},${tone[1] - 16},${tone[2] - 14})`); g.addColorStop(0.5, `rgb(${tone[0]},${tone[1]},${tone[2]})`); g.addColorStop(1, `rgb(${tone[0] + 22},${tone[1] + 24},${tone[2] + 16})`);
    c.fillStyle = g; c.fill();
    c.strokeStyle = "rgba(230,240,220,0.35)"; c.lineWidth = 1.5; c.stroke();
    c.strokeStyle = "rgba(40,50,30,0.55)"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -L * 0.92); c.stroke();
    for (let q = 1; q < 4; q++) { const yy = -L * q * 0.22; c.lineWidth = 0.8; c.beginPath(); c.moveTo(0, yy); c.lineTo(W * 0.55, yy - L * 0.12); c.moveTo(0, yy); c.lineTo(-W * 0.55, yy - L * 0.12); c.stroke(); }
    c.restore();
  };
  twigs.forEach((tw, i) => {
    const n = i ? 9 : 14;
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n, u = 1 - t;
      const x = u * u * tw[0][0] + 2 * u * t * tw[1][0] + t * t * tw[2][0], y = u * u * tw[0][1] + 2 * u * t * tw[1][1] + t * t * tw[2][1];
      const dx = 2 * u * (tw[1][0] - tw[0][0]) + 2 * t * (tw[2][0] - tw[1][0]), dy = 2 * u * (tw[1][1] - tw[0][1]) + 2 * t * (tw[2][1] - tw[1][1]);
      const ang = Math.atan2(dy, dx) + Math.PI / 2, side = j % 2 ? 1 : -1;
      const L = (i ? 52 : 64) * (1.1 - t * 0.45) * (0.85 + rnd(k * 7 + 3) * 0.3);
      const v = rnd(k * 13 + 1);
      const tone = [Math.round(150 + v * 40), Math.round(175 + v * 35), Math.round(140 + v * 30)];
      leaf(x, y, ang + side * (0.75 + rnd(k * 5) * 0.4), L, tone); k++;
    }
    leaf(tw[2][0], tw[2][1], Math.atan2(tw[2][1] - tw[1][1], tw[2][0] - tw[1][0]) + Math.PI / 2, i ? 40 : 48, [170, 196, 156]);
  });
});
const barkTex = () => canvasTex("d_twigbark", 256, 256, (c, w, h) => {
  c.fillStyle = "#8A7A68"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "40,30,20" : "200,190,170"},${0.08 + rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 2, 6 + rnd(i + 5) * 18); }
});
const mulchTex = () => { const t = canvasTex("d_mulch", 512, 512, (c, w, h) => {
  c.fillStyle = "#4A3426"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const x = rnd(i * 3) * w, y = rnd(i * 3 + 1) * h, a = rnd(i * 3 + 2) * Math.PI, L = 6 + rnd(i + 9) * 20, W = 2 + rnd(i + 11) * 5, v = rnd(i + 13);
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `rgb(${Math.round(70 + v * 70)},${Math.round(48 + v * 48)},${Math.round(32 + v * 30)})`; c.fillRect(-L / 2, -W / 2, L, W);
    c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(-L / 2, W / 2 - 1, L, 1.5); c.restore();
  }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

let SM = null;
export const shrubMats = () => {
  if (SM) return SM;
  SM = {
    leaf: new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.5, side: THREE.DoubleSide, vertexColors: true, roughness: 0.72, metalness: 0 }),
    twig: new THREE.MeshStandardMaterial({ map: barkTex(), vertexColors: true, roughness: 0.92 }),
    mulch: new THREE.MeshStandardMaterial({ map: mulchTex(), vertexColors: true, roughness: 0.97 }),
  };
  SM.mulch.userData.cast = false;
  return SM;
};

const Y = new THREE.Vector3(0, 1, 0);
// a cylinder from point a to point b (radii ra at a, rb at b) — a twig segment
const seg = (m, a, b, ra, rb, color) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length();
  const g = new THREE.CylinderGeometry(rb, ra, L, 6, 1, true);
  const M = new THREE.Matrix4().compose(new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), new THREE.Quaternion().setFromUnitVectors(Y, d.normalize()), new THREE.Vector3(1, 1, 1));
  m.add("twig", g, M, color);
};
const card = (m, p, s, rot, color) => m.add("leaf", new THREE.PlaneGeometry(1, 1), new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(s, s, 1)), color);

/** a shrub with its base at (x, y0, z): crown half-widths rx, rz, height h. pal: leaf tints (multiply the drawn greens) */
export const shrub = (m, x, z, rx, h, seed = 1, o = {}) => {
  const rz = o.rz ?? rx * 0.9, y0 = o.y0 ?? 0, pal = o.pal ?? ["#6E9A86", "#5E8A78", "#7AA48C", "#577E6E", "#82A892", "#6A8C70"];
  const R = (k) => rnd(seed * 97 + k);
  // the mulch ring (its top 22 mm above the ground) and loose chips on it
  if (o.mulch !== false) {
    const mr = Math.max(rx, rz) * 1.3;
    m.add("mulch", new THREE.CylinderGeometry(mr, mr + 0.04, 0.022, 28), new THREE.Matrix4().makeTranslation(x, y0 + 0.011, z), "#FFFFFF");
    for (let k = 0; k < 26; k++) { const a = R(k) * Math.PI * 2, r = mr * (0.4 + R(k + 40) * 0.62); m.box("mulch", [x + Math.cos(a) * r, y0 + 0.026, z + Math.sin(a) * r], [0.03 + R(k + 3) * 0.03, 0.008, 0.012 + R(k + 5) * 0.012], "#D8C8B8", { r: [0, R(k + 7) * 3, 0.15] }); }
  }
  // the woody base and main stems: each rises and leans out, forks into two or three shoots that reach the crown's shell
  const nStem = 6 + Math.floor(R(1) * 3), tips = [];
  for (let k = 0; k < nStem; k++) {
    const a = (k / nStem) * Math.PI * 2 + R(k + 10) * 0.6, lean = 0.25 + R(k + 20) * 0.35;
    const b0 = [x + Math.cos(a) * 0.03, y0, z + Math.sin(a) * 0.03];
    const b1 = [x + Math.cos(a) * rx * lean, y0 + h * (0.38 + R(k + 30) * 0.12), z + Math.sin(a) * rz * lean];
    seg(m, b0, b1, 0.016, 0.011, "#8A7A6A");
    const nf = 2 + Math.floor(R(k + 50) * 2);
    for (let q = 0; q < nf; q++) {
      const a2 = a + (q - (nf - 1) / 2) * 0.7 + (R(k * 5 + q) - 0.5) * 0.4, up = 0.55 + R(k * 7 + q) * 0.4;
      const b2 = [x + Math.cos(a2) * rx * (0.5 + 0.35 * (1 - up)), y0 + h * (0.55 + up * 0.38), z + Math.sin(a2) * rz * (0.5 + 0.35 * (1 - up))];
      seg(m, b1, b2, 0.009, 0.005, "#94846E");
      tips.push(b2);
      // a third-order twig off each fork
      const b3 = [b2[0] + Math.cos(a2 + 0.8) * rx * 0.25, b2[1] + h * 0.06, b2[2] + Math.sin(a2 + 0.8) * rz * 0.25];
      seg(m, b2, b3, 0.005, 0.003, "#9A8A74"); tips.push(b3);
    }
  }
  // the leaf clusters: on the crown's shell (dense), some inside (darker, filling the gaps), and at every twig tip
  const n = Math.round(70 + rx * rz * h * 700);
  for (let k = 0; k < n; k++) {
    const u = R(k * 3 + 100) * 2 - 1, a = R(k * 3 + 101) * Math.PI * 2, r = Math.sqrt(1 - u * u);
    const inner = k % 4 === 0, shell = inner ? 0.35 + R(k + 300) * 0.35 : 0.72 + R(k + 301) * 0.32;
    const py = y0 + h * 0.55 + u * h * 0.47 * shell;
    if (py < y0 + 0.12) continue;
    const p = [x + Math.cos(a) * r * rx * shell, py, z + Math.sin(a) * r * rz * shell];
    const s = (0.14 + R(k + 500) * 0.1) * Math.min(1.4, Math.max(0.7, (rx + h) * 0.9));
    const top = u > 0.35 ? 0.05 : 0, base = new THREE.Color(pal[Math.floor(R(k + 700) * pal.length)]).offsetHSL((R(k + 800) - 0.5) * 0.03, 0, inner ? -0.12 : top - 0.03 + (R(k + 900) - 0.5) * 0.06);
    const yaw = R(k + 600) * Math.PI * 2;
    card(m, p, s, [R(k + 610) * 1.2 - 0.6, yaw, R(k + 620) * 6.28], base.getStyle());
    card(m, [p[0], p[1] + 0.01, p[2]], s * 0.9, [-Math.PI / 2 + R(k + 630) * 0.8, yaw + 1.3, R(k + 640) * 6.28], base.clone().offsetHSL(0, 0, 0.02).getStyle());
  }
  tips.forEach((tp, k) => card(m, tp, 0.16 + R(k + 1500) * 0.06, [R(k + 1510) - 0.5, R(k + 1520) * 6.28, R(k + 1530) * 6.28], new THREE.Color(pal[k % pal.length]).getStyle()));
  // a few dead twigs: bare, pale grey, poking out past the leaves (some with a small fork)
  const nd = o.dead ?? 5;
  for (let k = 0; k < nd; k++) {
    const a = R(k + 2000) * Math.PI * 2, el = 0.6 + R(k + 2010) * 0.7;
    const a0 = [x + Math.cos(a) * rx * 0.45, y0 + h * (0.35 + R(k + 2020) * 0.3), z + Math.sin(a) * rz * 0.45];
    const a1 = [x + Math.cos(a) * rx * (1.0 + R(k + 2030) * 0.1), a0[1] + Math.sin(el) * h * 0.3, z + Math.sin(a) * rz * (1.0 + R(k + 2030) * 0.1)];
    seg(m, a0, a1, 0.0028, 0.0012, "#9A9288");
    const mid = [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2, (a0[2] + a1[2]) / 2];
    seg(m, mid, [mid[0] + Math.cos(a + 0.9) * 0.06, mid[1] + 0.06, mid[2] + Math.sin(a + 0.9) * 0.06], 0.0018, 0.001, "#A49C90");
  }
};
