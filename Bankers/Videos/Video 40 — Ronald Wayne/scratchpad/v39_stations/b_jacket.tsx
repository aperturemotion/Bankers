// @ts-nocheck
// ★ V39 builder B — the worn khaki WORK JACKET hanging on a peg on the porch, its front held closed by ONE large safety pin where a
//   button is missing (FACTCHECK row 4: "held his coat together with a safety pin"). A cotton-duck chore coat: a brown corduroy collar,
//   a placket with brass-shank buttons (the third one gone, loose threads), two patch pockets with flaps and a chest pocket, raglan
//   sleeves hanging at its sides, frayed cuffs and hem, faded seams and grime. The pin is a real safety pin: a coiled spring, the
//   pointed leg passing UNDER the cloth between two puckers, the upper leg over it, locked in a stamped clasp head.
//   Frame: hanging point (the loop on the peg) at the origin, the wall at z = 0, the jacket in front (+z), x across, y up.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";

const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const HEM = -0.8;
/** half-width, half-depth of the body at height y (the sleeves are separate) */
// (E, Timur 2026-11-27: "the jacket kind of overlaps with the hanger and with the wall … make it more three-dimensional") the coat now
//   HANGS from the peg: the back of the neck rises over the peg like a tent (the peg and its knob wholly inside the cloth, the cloth's
//   ridge above it), the coat leans back from there so its back rests 6 mm off the clapboards (contact shadow, never through them),
//   and the fronts stand out ~10 cm from the wall with real volume. TOP: the ridge of cloth over the peg.
const TOP = 0.05;
const bodyW = (y) => {
  if (y > -0.2) return 0.04 + 0.18 * Math.pow(ss(TOP, -0.2, y), 0.75);   // the shoulders slope straight down from the peg (no 'neck')
  return 0.22 + 0.055 * ss(-0.2, -0.36, y) + 0.015 * ss(-0.5, HEM, y);
};
const bodyD = (y) => 0.035 + 0.045 * ss(-0.03, -0.3, y) - 0.008 * ss(-0.5, HEM, y);
/** the back plane (resting toward the wall: the wall is at z −0.027 in this frame, the peg board's face at −0.004) */
const backZ = (y) => 0.002 - 0.023 * ss(-0.06, -0.26, y);
/** the front centre (before the folds): out over the peg's knob at the top, ~10 cm off the wall at the pin, a little less at the hem */
const frontC = (y) => y > -0.01 ? 0.12 - 0.015 * ss(0.04, TOP, y) : y > -0.2 ? 0.12 - 0.022 * ss(-0.01, -0.2, y) : 0.098 - 0.026 * ss(-0.45, HEM, y);
const sideZ = (y) => backZ(y) + 0.45 * (frontC(y) - backZ(y));
export const PIN_Y = -0.4;
/** the fold / pin relief added to the front of the body at (x, y) */
const relief = (x, y) => {
  const k = ss(-0.12, -0.5, y);
  const dp = Math.hypot(x / 0.12, (y - PIN_Y) / 0.09);
  let z = (0.009 * Math.sin(x * 38 + 1.3) + 0.006 * Math.sin(x * 71 + 0.4)) * k * (0.6 + 0.4 * ss(-0.4, HEM, y)) * (1 - Math.exp(-dp * dp * 0.8));
  z += 0.012 * Math.exp(-dp * dp) - 0.006 * Math.exp(-Math.pow(Math.hypot(x / 0.05, (y - PIN_Y + 0.05) / 0.05), 2));
  return z;
};
/** the front surface's z at (x, y) (for buttons, the pin, the puckers) */
export const frontZ = (x, y) => { const w = bodyW(y) * 1.0, a = Math.asin(cl(x / w, -1, 1)), front = Math.max(0, Math.cos(a)), S = sideZ(y); return S + Math.cos(a) * (frontC(y) - S) + front * relief(x, y); };
/** the body surface: rings round the jacket, lofted top to hem; folds hang from the shoulders and pull toward the pin */
const bodyGeo = () => {
  const NY = 110, NU = 120, pos = [], uv = [], idx = [];
  for (let j = 0; j <= NY; j++) {
    const v = j / NY, y = TOP + (HEM - TOP) * v;
    const w = bodyW(y), S = sideZ(y), F = frontC(y) - S, B = S - backZ(y);
    for (let i = 0; i <= NU; i++) {
      const u = i / NU, a = (u - 0.5) * Math.PI * 2;   // a = 0 → the front centre
      const front = Math.max(0, Math.cos(a));
      let x = Math.sin(a) * w, z = Math.cos(a) * (Math.cos(a) >= 0 ? F : B);
      if (Math.cos(a) < 0) x *= 1 + 0.12 * (1 - Math.abs(Math.cos(a)));                    // the back flattens toward the wall
      z += front * relief(x, y);
      x *= 1 + 0.03 * ss(-0.6, HEM, y) * Math.sin(u * 20) * (1 - front);                   // the hem waves a little at the sides
      pos.push(x, y, z + S); uv.push(u, 1 - y / HEM);
    }
  }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NU; i++) {
    const a = j * (NU + 1) + i, b = a + NU + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a sleeve: a flattened tube from the shoulder down to the cuff, hanging a little in front, bent at the elbow */
const sleeveGeo = (sd) => {
  const pts = [[0.18, -0.15, 0.075], [0.235, -0.25, 0.072], [0.255, -0.42, 0.064], [0.25, -0.56, 0.055], [0.245, -0.7, 0.046]].map(([x, y, z]) => new THREE.Vector3(sd * x, y, z));
  const curve = new THREE.CatmullRomCurve3(pts);
  const g = new THREE.TubeGeometry(curve, 48, 0.056, 20, false);
  // taper toward the cuff, flatten front-to-back, a few creases at the elbow
  const P = g.attributes.position, N = 48, R = 20;
  for (let s = 0; s <= N; s++) {
    const t = s / N, c = curve.getPointAt(t), taper = 1 - 0.22 * t, crease = 1 + 0.06 * Math.sin(t * 40) * ss(0.4, 0.6, t) * (1 - ss(0.6, 0.8, t)) + 0.025 * Math.sin(t * 23 + sd);
    for (let r = 0; r <= R; r++) {
      const k = s * (R + 1) + r;
      const dx = P.getX(k) - c.x, dy = P.getY(k) - c.y, dz = P.getZ(k) - c.z;
      P.setXYZ(k, c.x + dx * taper * crease * 1.05, c.y + dy * taper * crease, c.z + dz * taper * 0.78);
    }
  }
  // (E) the drawing runs ACROSS the sleeve in x and DOWN it in y (the seam, the elbow, the cuff band): TubeGeometry's uv is the other
  // way round (u along the tube), which laid the cuff band down the sleeve's length — swap it (v = 1 at the shoulder)
  const UVa = g.attributes.uv; for (let i = 0; i < UVa.count; i++) { const a = UVa.getX(i), b = UVa.getY(i); UVa.setXY(i, b, 1 - a); }
  g.computeVertexNormals();
  return { g, end: pts[pts.length - 1], dir: curve.getTangentAt(1) };
};
// ── the cloth: cotton duck, khaki, worn ───────────────────────────────────────────────────────────────────────────────────
const duckDraw = (c, w, h) => {
  c.fillStyle = "#937F5A"; c.fillRect(0, 0, w, h);
  // twill: fine diagonal ribs
  for (let i = -h; i < w; i += 3) { c.strokeStyle = `rgba(${rnd(i) < 0.5 ? "70,58,38" : "210,196,160"},${0.03 + rnd(i + 1) * 0.03})`; c.lineWidth = 1.1; c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke(); }
  for (let i = 0; i < 60000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "60,48,30" : "220,208,176"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  // fading / soiling: lighter worn patches, darker grime
  for (let i = 0; i < 40; i++) { const x = rnd(i * 7) * w, y = rnd(i * 11) * h, r = 30 + rnd(i * 3) * 120; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i) < 0.6 ? "rgba(225,212,176,0.16)" : "rgba(60,46,28,0.16)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
};
const stitch = (c, x0, y0, x1, y1, col = "rgba(214,190,120,0.9)") => { c.strokeStyle = col; c.lineWidth = 2.2; c.setLineDash([7, 5]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); };
const jacketTex = () => canvasTex("b_jacket_v2", 2048, 2048, (c, w, h) => {
  duckDraw(c, w, h);
  const U = (u) => u * w, V = (v) => (1 - v) * h;     // v = 1 at the collar, 0 at the hem
  // side seams, the yoke across the back/shoulders
  for (const u of [0.24, 0.76]) { c.fillStyle = "rgba(60,46,28,0.35)"; c.fillRect(U(u) - 2, 0, 4, h); stitch(c, U(u) + 8, 0, U(u) + 8, h); }
  c.fillStyle = "rgba(60,46,28,0.3)"; c.fillRect(0, V(0.78), w, 4); stitch(c, 0, V(0.78) + 9, w, V(0.78) + 9);
  // the front placket (a little right of centre): the overlap edge, two rows of topstitching
  const px = U(0.5) + 6;
  c.fillStyle = "rgba(40,30,18,0.55)"; c.fillRect(px - 3, V(0.97), 5, h);
  c.fillStyle = "rgba(230,218,184,0.18)"; c.fillRect(px + 3, V(0.97), 10, h);
  stitch(c, px + 22, V(0.95), px + 22, h); stitch(c, px - 26, V(0.95), px - 26, h);
  // where the pin pulls the fronts together they gape just below it: a sliver of the dark blanket lining
  const pv = V(1 + PIN_Y / 0.8);
  c.fillStyle = "#2A2420"; c.beginPath(); c.moveTo(px - 2, pv + 18); c.quadraticCurveTo(px + 9, pv + 70, px - 1, pv + 130); c.quadraticCurveTo(px - 8, pv + 70, px - 2, pv + 18); c.fill();
  c.fillStyle = "#3E2A22"; c.beginPath(); c.moveTo(px - 1, pv - 14); c.quadraticCurveTo(px + 6, pv - 50, px, pv - 86); c.quadraticCurveTo(px - 5, pv - 50, px - 1, pv - 14); c.fill();
  // the missing button's place: a worn spot, loose threads
  c.strokeStyle = "rgba(50,40,26,0.8)"; c.lineWidth = 2;
  for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(px - 24, pv + (k - 3) * 2); c.bezierCurveTo(px - 30 + k * 3, pv + 10 + k * 4, px - 40 - k * 2, pv + 16, px - 36 - k * 5, pv + 28 + k * 3); c.stroke(); }
  // patch pockets with flaps (lower front, both sides) and a chest pocket
  const pocket = (u0, u1, v0, v1, flap) => {
    const x0 = U(u0), x1 = U(u1), y0 = V(v1), y1 = V(v0);
    c.fillStyle = "rgba(60,46,28,0.22)"; c.fillRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6);
    c.fillStyle = "rgba(180,162,120,0.35)"; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    stitch(c, x0 + 8, y0, x0 + 8, y1 - 8); stitch(c, x1 - 8, y0, x1 - 8, y1 - 8); stitch(c, x0 + 8, y1 - 8, x1 - 8, y1 - 8);
    if (flap) { c.fillStyle = "rgba(150,132,96,0.55)"; c.fillRect(x0 - 6, y0 - 6, x1 - x0 + 12, 52); c.fillStyle = "rgba(40,30,18,0.5)"; c.fillRect(x0 - 6, y0 + 44, x1 - x0 + 12, 4); stitch(c, x0, y0 + 36, x1, y0 + 36); }
    // worn corners
    for (const [x, y] of [[x0, y1], [x1, y1]]) { c.fillStyle = "rgba(230,218,184,0.35)"; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); }
  };
  pocket(0.34, 0.45, 0.13, 0.34, true); pocket(0.55, 0.66, 0.13, 0.34, true); pocket(0.37, 0.45, 0.58, 0.69, true);
  // the hem: a band, frayed threads; grime at the hem and round the pockets
  c.fillStyle = "rgba(60,46,28,0.3)"; c.fillRect(0, h - 46, w, 4); stitch(c, 0, h - 30, w, h - 30);
  for (let i = 0; i < 900; i++) { c.strokeStyle = `rgba(${rnd(i) < 0.5 ? "230,218,186" : "90,74,48"},0.6)`; c.lineWidth = 1.5; const x = rnd(i + 1) * w; c.beginPath(); c.moveTo(x, h - 12); c.lineTo(x + (rnd(i + 2) - 0.5) * 8, h - rnd(i + 3) * 16); c.stroke(); }
  const gr = c.createLinearGradient(0, h - 260, 0, h); gr.addColorStop(0, "rgba(50,40,26,0)"); gr.addColorStop(1, "rgba(50,40,26,0.3)"); c.fillStyle = gr; c.fillRect(0, h - 260, w, 260);
  // an old oil stain, a mended tear with darker thread
  c.fillStyle = "rgba(50,38,22,0.22)"; c.beginPath(); c.ellipse(U(0.6), V(0.5), 40, 28, 0.4, 0, 7); c.fill();
  c.strokeStyle = "rgba(70,54,34,0.45)"; c.lineWidth = 1.5; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(U(0.42) + k * 5 + rnd(k) * 3, V(0.45) - 6 - rnd(k + 1) * 3); c.lineTo(U(0.42) + k * 5 + 2, V(0.45) + 6); c.stroke(); }
});
const sleeveTex = () => canvasTex("b_sleeve", 512, 1024, (c, w, h) => {
  duckDraw(c, w, h);
  c.fillStyle = "rgba(60,46,28,0.35)"; c.fillRect(0, 0, 3, h); stitch(c, 10, 0, 10, h);
  // elbow wear, the cuff band, fraying at the cuff
  c.fillStyle = "rgba(225,212,176,0.22)"; c.beginPath(); c.ellipse(w * 0.25, h * 0.55, 90, 140, 0, 0, 7); c.fill();
  c.fillStyle = "rgba(60,46,28,0.35)"; c.fillRect(0, h - 90, w, 5); stitch(c, 0, h - 70, w, h - 70); stitch(c, 0, h - 20, w, h - 20);
  c.fillStyle = "rgba(40,30,18,0.3)"; c.fillRect(0, h - 90, w, 90);
  for (let i = 0; i < 400; i++) { c.strokeStyle = "rgba(230,218,186,0.6)"; c.lineWidth = 1.5; const x = rnd(i + 1) * w; c.beginPath(); c.moveTo(x, h - 3); c.lineTo(x + (rnd(i + 2) - 0.5) * 8, h - rnd(i + 3) * 14); c.stroke(); }
});
/** (E) the cotton-duck weave as a bump map (tiled fine): over-under warp and weft, slubs */
const weaveTex = () => { const t = canvasTex("e_duckweave", 256, 256, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  const p = 8;
  for (let y = 0; y < h; y += p) for (let x = 0; x < w; x += p) {
    const over = ((x + y) / p) % 2 === 0;
    const g = over ? c.createLinearGradient(x, y, x + p, y) : c.createLinearGradient(x, y, x, y + p);
    g.addColorStop(0, "#3A3A3A"); g.addColorStop(0.5, "#E8E8E8"); g.addColorStop(1, "#3A3A3A");
    c.fillStyle = g; c.fillRect(x + 0.5, y + 0.5, p - 1, p - 1);
  }
  for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "0,0,0"},0.15)`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2 + rnd(i) * 14, 2); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.repeat.set(70, 70); return t; };
/** a red-and-black blanket plaid (the lining of a Vermont chore coat) */
const liningTex = () => { const t = canvasTex("e_lining", 256, 256, (c, w, h) => {
  c.fillStyle = "#5A1E1A"; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 4; k++) { c.fillStyle = "rgba(14,10,10,0.55)"; c.fillRect(k * 64, 0, 28, h); c.fillRect(0, k * 64, w, 28); }
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,120,100"},${rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); return t; };
const corduroyTex = () => { const t = canvasTex("b_cord", 256, 64, (c, w, h) => { c.fillStyle = "#4A3424"; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 6) { c.fillStyle = "rgba(120,92,64,0.6)"; c.fillRect(x, 0, 3, h); c.fillStyle = "rgba(20,14,8,0.5)"; c.fillRect(x + 4, 0, 1.5, h); } for (let i = 0; i < 2000; i++) { c.fillStyle = `rgba(200,170,130,${rnd(i) * 0.12})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1); return t; };
// ── the safety pin ──────────────────────────────────────────────────────────────────────────────────────────────────────
let PING = null;
const pinGeo = () => PING ??= (() => {
  const L = 0.112, r = 0.0021, R = 0.0072;
  // the spring coil: 1¾ turns about the pin's z axis at x = 0
  const coil = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = -Math.PI / 2 + t * Math.PI * 3.5; return new THREE.Vector3(Math.cos(a) * R * 0.95 - R * 0.1, Math.sin(a) * R, (t - 0.5) * 0.0055); }));
  // the upper leg: from the coil's top over to the clasp, a slight bow
  const upper = new THREE.CatmullRomCurve3([[-0.0007, R, 0.0027], [0.03, R * 0.8, 0.0035], [0.07, R * 0.55, 0.0032], [L - 0.008, R * 0.4, 0.0022], [L - 0.002, R * 0.15, 0.0008]].map((p) => new THREE.Vector3(...p)));
  // the pointed leg: from the coil's bottom straight to the clasp (its middle goes under the cloth: drawn in two visible pieces)
  const lowerA = new THREE.CatmullRomCurve3([[-0.0007, -R, -0.0027], [0.012, -R * 0.85, -0.0016], [0.026, -R * 0.75, -0.0045]].map((p) => new THREE.Vector3(...p)));
  const lowerB = new THREE.CatmullRomCurve3([[0.074, -R * 0.5, -0.0045], [0.09, -R * 0.42, -0.0012], [L - 0.004, -R * 0.3, 0.0]].map((p) => new THREE.Vector3(...p)));
  const tube = (c, n, rad = r) => new THREE.TubeGeometry(c, n, rad, 10, false);
  const head = new RoundedBoxGeometry(0.019, 0.0215, 0.0082, 3, 0.0032); head.translate(L + 0.003, 0, 0.0008);
  const headLip = new RoundedBoxGeometry(0.004, 0.017, 0.0045, 2, 0.0015); headLip.translate(L - 0.006, 0, -0.0018);
  const capS = new THREE.SphereGeometry(r, 10, 8);
  return { coil: tube(coil, 80, r * 0.95), upper: tube(upper, 40), lowerA: tube(lowerA, 12), lowerB: tube(lowerB, 16), head, headLip, capS, R, L };
})();
export const SafetyPin = ({ position, rotation = [0, 0, 0], scale = 1 }) => {
  const g = pinGeo();
  const m = useMemo(() => new THREE.MeshStandardMaterial({ color: "#E8ECF2", metalness: 1, roughness: 0.12, envMapIntensity: 2.2 }), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={g.coil} material={m} castShadow />
      <mesh geometry={g.upper} material={m} castShadow />
      <mesh geometry={g.lowerA} material={m} castShadow />
      <mesh geometry={g.lowerB} material={m} castShadow />
      <mesh geometry={g.head} material={m} castShadow />
      <mesh geometry={g.headLip} material={m} />
    </group>
  );
};
// ── (E) patch pockets and flaps in 3-D, laid ON the front surface (its own uv onto the same cloth drawing, so the drawn stitching and
//   wear sit on them), a rolled edge all round; the flap stands a little proud and overhangs the pocket's mouth ─────────────────────
const uvAt = (x, y) => { const w = bodyW(y); return [0.5 + Math.asin(cl(x / w, -1, 1)) / (Math.PI * 2), 1 - y / HEM]; };
const patchGeo = (x0, x1, y0, y1, lift, edge = 0.0035, lip = 0) => {
  const NX = 14, NY = 12, pos = [], uv = [], idx = [];
  const P = (x, y, up) => [x, y, frontZ(x, y) + up];
  // the top face
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
    const x = x0 + (x1 - x0) * (i / NX), y = y0 + (y1 - y0) * (j / NY), l = lift + lip * (1 - j / NY);
    const p = P(x, y, l); pos.push(...p); uv.push(...uvAt(x, y));
  }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c2 = a + NX + 1, d = c2 + 1; idx.push(a, b, c2, b, d, c2); }
  // the rolled edges down to the coat
  const ring = [];
  for (let i = 0; i <= NX; i++) ring.push([x0 + (x1 - x0) * (i / NX), y0]);
  for (let j = 1; j <= NY; j++) ring.push([x1, y0 + (y1 - y0) * (j / NY)]);
  for (let i = NX - 1; i >= 0; i--) ring.push([x0 + (x1 - x0) * (i / NX), y1]);
  for (let j = NY - 1; j >= 1; j--) ring.push([x0, y0 + (y1 - y0) * (j / NY)]);
  const base = pos.length / 3;
  ring.forEach(([x, y]) => { const l = lift + lip * (1 - (y - y0) / (y1 - y0)); pos.push(...P(x, y, l)); uv.push(...uvAt(x, y)); pos.push(...P(x, y, l - edge - 0.002)); uv.push(...uvAt(x, y)); });
  for (let k = 0; k < ring.length; k++) { const a = base + k * 2, b = base + ((k + 1) % ring.length) * 2; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
const POCKETS = [
  // [x0, x1, y0 (bottom), y1 (top)] — the lower patch pockets (both sides) and the chest pocket, where the drawing has them
  { x0: -0.2355, x1: -0.0862, y0: -0.696, y1: -0.528, flap: true },
  { x0: 0.0862, x1: 0.2355, y0: -0.696, y1: -0.528, flap: true },
  { x0: -0.184, x1: -0.078, y0: -0.336, y1: -0.248, flap: true }
];
// ── the jacket ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const Jacket = () => {
  const geo = useMemo(() => {
    // the collar roll: a soft corduroy tube round the neck opening, riding just outside the cloth over the peg
    const yR = TOP - 0.012, wR = bodyW(yR) * 1.25, S = sideZ(yR), F = frontC(yR) - S + 0.01, Bb = S - backZ(yR) + 0.004;
    const ring = Array.from({ length: 33 }, (_, i) => { const a = (i / 32) * Math.PI * 2; return new THREE.Vector3(Math.sin(a) * wR, yR + 0.004 * Math.cos(a), S + Math.cos(a) * (Math.cos(a) >= 0 ? F : Bb)); });
    const roll = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring, true), 64, 0.011, 10, true);
    // the inverted V where the fronts part at the hem (lining showing): a thin patch just proud of the front
    const px0 = 0.0075, yA = -0.715, pts = [[px0, yA], [px0 - 0.03, HEM + 0.004], [px0 + 0.034, HEM + 0.004]];
    const hemV = new THREE.BufferGeometry(); hemV.setAttribute("position", new THREE.Float32BufferAttribute(pts.flatMap(([x, y]) => [x, y, frontZ(x, y) + 0.0035]), 3)); hemV.setIndex([0, 1, 2]); hemV.computeVertexNormals();
    return { body: bodyGeo(), L: sleeveGeo(-1), R: sleeveGeo(1), roll, hemV };
  }, []);
  const pk = useMemo(() => POCKETS.map((q) => ({ pocket: patchGeo(q.x0, q.x1, q.y0, q.y1, 0.0035), flap: patchGeo(q.x0 - 0.006, q.x1 + 0.006, q.y1 - 0.045, q.y1 + 0.006, 0.0075, 0.005, 0.003) })), []);
  const mats = useMemo(() => ({
    body: new THREE.MeshPhysicalMaterial({ map: jacketTex(), bumpMap: weaveTex(), bumpScale: 0.6, roughness: 0.93, sheen: 0.6, sheenRoughness: 0.7, sheenColor: new THREE.Color("#C9B48A"), side: THREE.FrontSide }),
    sleeve: new THREE.MeshPhysicalMaterial({ map: sleeveTex(), bumpMap: weaveTex(), bumpScale: 0.6, roughness: 0.93, sheen: 0.6, sheenRoughness: 0.7, sheenColor: new THREE.Color("#C9B48A") }),
    patch: new THREE.MeshPhysicalMaterial({ map: jacketTex(), bumpMap: weaveTex(), bumpScale: 0.6, roughness: 0.93, sheen: 0.6, sheenRoughness: 0.7, sheenColor: new THREE.Color("#C9B48A"), side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 }),
    cuff: new THREE.MeshPhysicalMaterial({ map: sleeveTex(), bumpMap: weaveTex(), bumpScale: 0.6, roughness: 0.95, color: "#B8A888", sheen: 0.5, sheenColor: new THREE.Color("#C9B48A") }),
    cord: new THREE.MeshStandardMaterial({ map: corduroyTex(), roughness: 0.95, side: THREE.DoubleSide }),
    lining: new THREE.MeshStandardMaterial({ color: "#2E2622", roughness: 0.95, side: THREE.DoubleSide }),
    button: new THREE.MeshStandardMaterial({ color: "#7A6038", roughness: 0.35, metalness: 0.7 }),
    buttonHi: new THREE.MeshStandardMaterial({ color: "#A88A58", roughness: 0.25, metalness: 0.85 }),
    loop: new THREE.MeshStandardMaterial({ color: "#3A2A1C", roughness: 0.9 }),
    liningIn: new THREE.MeshStandardMaterial({ map: liningTex(), roughness: 0.95, side: THREE.BackSide }),
    liningIn2: new THREE.MeshStandardMaterial({ map: liningTex(), roughness: 0.95, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })
  }), []);
  // the collar: a folded corduroy band lying on the shoulders, rising to the hanging loop, its two points framing the placket's top
  const collar = useMemo(() => {
    const N = 24, pos = [], uv = [], idx = [];
    for (const sd of [-1, 1]) {
      const base = pos.length / 3;
      for (let i = 0; i <= N; i++) {
        const t = i / N;   // 0 at the back of the neck (the loop), 1 at the collar point
        const ix = sd * (0.012 + 0.03 * Math.sin(t * Math.PI / 2)), iy = -0.012 - 0.11 * t;               // inner edge (the neckline)
        const ox = sd * (0.06 + 0.06 * Math.sin(t * Math.PI * 0.6) - 0.02 * t * t), oy = -0.03 - 0.12 * t - 0.03 * t * t;   // outer edge (the fold)
        for (const [x, y, u] of [[ix, iy, 0], [ox, oy, 1]]) { pos.push(x, y, frontZ(x, y) + 0.007 + 0.005 * (1 - u)); uv.push(u, t * 3); }
      }
      for (let i = 0; i < N; i++) { const a0 = base + i * 2; if (sd > 0) idx.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2); else idx.push(a0, a0 + 2, a0 + 1, a0 + 1, a0 + 2, a0 + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  }, []);
  const px = 0.0075;   // the placket line (a little right of centre)
  const surfZ = frontZ;
  return (
    <group>
      <mesh geometry={geo.body} material={mats.body} castShadow receiveShadow />
      <mesh geometry={geo.L.g} material={mats.sleeve} castShadow receiveShadow />
      <mesh geometry={geo.R.g} material={mats.sleeve} castShadow receiveShadow />
      {[geo.L, geo.R].map((s, i) => <mesh key={i} position={s.end} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), s.dir)} material={mats.lining}><cylinderGeometry args={[0.04, 0.04, 0.004, 16]} /></mesh>)}
      <mesh geometry={collar} material={mats.cord} castShadow />
      {/* the collar's rolled edge */}
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.085, -0.095, frontZ(sd * 0.085, -0.095) + 0.006]} rotation-z={sd * 0.35} scale={[0.55, 1, 0.4]} material={mats.cord}><cylinderGeometry args={[0.012, 0.012, 0.16, 10]} /></mesh>)}
      {/* (E) the blanket lining on the inside of the coat (seen at the neck and the hem), the collar's roll round the neck over the peg,
          the fronts parting below the last button to show the lining's edge */}
      <mesh geometry={geo.body} material={mats.liningIn} />
      <mesh geometry={geo.hemV} material={mats.liningIn2} />
      {/* buttons down the placket; the third is gone (the pin) */}
      {[-0.13, -0.265, -0.535, -0.67].map((y) => (
        <group key={y} position={[px + 0.016, y, surfZ(px + 0.016, y) + 0.003]}>
          {/* a stamped brass work-coat button: a rolled rim, a domed cap, a worn highlight; its thread shank under it */}
          <mesh rotation-x={Math.PI / 2} material={mats.button}><cylinderGeometry args={[0.0105, 0.0108, 0.0035, 20]} /></mesh>
          <mesh position={[0, 0, 0.0018]} material={mats.button}><torusGeometry args={[0.0094, 0.0013, 6, 22]} /></mesh>
          <mesh position={[0, 0, 0.0012]} scale={[1, 1, 0.35]} material={mats.buttonHi}><sphereGeometry args={[0.0082, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        </group>
      ))}
      {/* the patch pockets and their flaps (with a button each), in 3-D on the coat */}
      {POCKETS.map((q, i) => (
        <group key={"pk" + i}>
          <mesh geometry={pk[i].pocket} material={mats.patch} castShadow receiveShadow />
          {q.flap && <mesh geometry={pk[i].flap} material={mats.patch} castShadow receiveShadow />}
          {q.flap && <mesh position={[(q.x0 + q.x1) / 2, q.y1 - 0.03, surfZ((q.x0 + q.x1) / 2, q.y1 - 0.03) + 0.011]} rotation-x={Math.PI / 2} material={mats.button}><cylinderGeometry args={[0.0075, 0.0078, 0.003, 16]} /></mesh>}
        </group>
      ))}
      {/* the cuff bands */}
      {[geo.L, geo.R].map((s, i) => <mesh key={"cf" + i} position={s.end.clone().sub(s.dir.clone().multiplyScalar(0.03))} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), s.dir)} scale={[1.05, 1, 0.8]} material={mats.cuff} castShadow><cylinderGeometry args={[0.047, 0.045, 0.06, 20, 1, true]} /></mesh>)}
      {/* the safety pin across the closure where the button was: coil on the left front, clasp on the right */}
      <SafetyPin position={[-0.062, PIN_Y + 0.004, surfZ(0, PIN_Y) + 0.0052]} rotation={[0, 0, 0.07]} scale={1.2} />
      {/* the cloth puckers where the pin's point goes in and comes out */}
      {[[-0.03, PIN_Y - 0.0045], [0.026, PIN_Y - 0.0005]].map(([x, y], i) => <mesh key={i} position={[x, y, surfZ(x, y) - 0.001]} scale={[1.5, 0.8, 0.55]} material={mats.body}><sphereGeometry args={[0.008, 12, 8]} /></mesh>)}
    </group>
  );
};
const contactTex = () => canvasTex("e_coat_contact2", 256, 320, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h / 2); c.scale(1, h / w);
  const g = c.createRadialGradient(0, 0, 2, 0, 0, w / 2); g.addColorStop(0, "rgba(0,0,0,0.42)"); g.addColorStop(0.55, "rgba(0,0,0,0.3)"); g.addColorStop(0.8, "rgba(0,0,0,0.1)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, w / 2, 0, 7); c.fill(); c.restore();
});
// ── THE WATCH CAP on the third peg (rev 2026-11-29, Timur: "fix the hat … it's like basically upside down, and there's something coming
//   out of the bottom of the hat, like a cone … realistic and detailed … actually hanging"). An EMPTY knit beanie hung the way a person
//   hangs one: its opening hooked over the peg, the turned-up rib cuff on top tented over the peg's knob, the soft body collapsing
//   flat under it (two layers of knit pressed together, ≈ 2 cm thick) and hanging straight down from the peg in soft folds, the
//   stockinette crown ending in a flattened ROUND end (no gathering point, no pom, nothing below it), a little closer to the clapboards
//   than the peg's tip; a soft contact shadow on the wall behind it. PegRail frame: the board's face at z 0.022, the wall at z −0.001,
//   the third peg at x 0.54 (knob centre ≈ (0.54, 0.011, 0.109), radius 0.017).
const CAP = { x: 0.54, top: 0.052, cuffFoot: -0.014, yc: -0.17, rc: 0.085 };   // the crown's round end: centre yc, radius rc (bottom −0.255)
const CAP_BOT = CAP.yc - CAP.rc;
// the flattened half-width: ≈ 10 cm across most of its length, rounding off at the crown (a semicircle in the wall's plane)
const capW = (y) => { const base = 0.097 + 0.004 * ss(CAP.top, CAP.cuffFoot, y); if (y >= CAP.yc) return base; const q = (CAP.yc - y) / CAP.rc; return base * Math.sqrt(Math.max(0, 1 - q * q)) + 0.0015; };
// back and front faces: tented over the peg at the top (back on the board's face, front over the knob), then collapsing to a flat
// two-layer hang under the peg, nearer the wall at the crown
const capBack = (y) => 0.027 + 0.008 * ss(-0.02, -0.1, y) - 0.006 * ss(-0.12, CAP_BOT, y);
const capFront = (y) => 0.134 - 0.07 * ss(0.0, -0.09, y) - 0.012 * ss(-0.09, -0.2, y) - 0.012 * ss(-0.18, CAP_BOT, y);
const capRing = (y, a, grow = 0) => {
  const S = 0.5 * (capBack(y) + capFront(y)), D = 0.5 * (capFront(y) - capBack(y)), sn = Math.sin(a), c = Math.cos(a);
  const flat = 1 - ss(0.0, -0.07, y);                                         // round over the peg, flat pouch below
  const ex = 0.35 + 0.65 * flat;                                              // superellipse: boxy flat sides once collapsed
  const fold = (0.0045 * Math.sin(a * 3 + y * 55) + 0.003 * Math.sin(y * 90 + 1.3)) * ss(-0.03, -0.1, y) * Math.max(0, c);   // soft folds down the front
  const w = capW(y) + grow;
  return [CAP.x + Math.sign(sn) * Math.pow(Math.abs(sn), ex) * w, y + 0.004 * Math.cos(sn * 2.2) * ss(-0.05, -0.15, y), S + c * (D + grow) + fold];
};
const capLoft = (y0, y1, grow, NY = 40, NU = 48, close = false) => {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= NY; j++) { const y = y0 + (y1 - y0) * (j / NY); for (let i = 0; i <= NU; i++) { const a = (i / NU) * Math.PI * 2; pos.push(...capRing(y, a, grow)); uv.push((i / NU) * 7, (CAP.top - y) * 22); } }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  if (close) { const c0 = pos.length / 3; const yb = y1; pos.push(CAP.x, yb - 0.0008, 0.5 * (capBack(yb) + capFront(yb))); uv.push(0.5, 0.5); for (let i = 0; i < NU; i++) { const a = NY * (NU + 1) + i; idx.push(a, c0, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** knit textures: the cuff's 1×1 rib (vertical ribs) and the crown's stockinette (rows of little V stitches); colour + bump */
const knitDraw = (rib, bump) => (c, w, h) => {
  c.fillStyle = bump ? "#606060" : "#2E3E58"; c.fillRect(0, 0, w, h);
  if (rib) {
    for (let x = 0; x < w; x += 16) { const g = c.createLinearGradient(x, 0, x + 16, 0); g.addColorStop(0, bump ? "#202020" : "rgba(30,8,8,0.55)"); g.addColorStop(0.5, bump ? "#F0F0F0" : "rgba(150,170,200,0.3)"); g.addColorStop(1, bump ? "#202020" : "rgba(30,8,8,0.55)"); c.fillStyle = g; c.fillRect(x, 0, 16, h); }
    for (let y = 0; y < h; y += 8) { c.fillStyle = bump ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.12)"; c.fillRect(0, y, w, 2); }
  } else {
    for (let y = 0; y < h; y += 12) for (let x = 0; x < w; x += 12) {
      for (const sd of [-1, 1]) { c.fillStyle = bump ? "#E8E8E8" : "rgba(140,160,190,0.35)"; c.beginPath(); c.ellipse(x + 6 + sd * 2.6, y + 6, 2.6, 5.4, sd * 0.45, 0, 7); c.fill(); }
      c.fillStyle = bump ? "#101010" : "rgba(20,6,6,0.5)"; c.fillRect(x + 5.5, y, 1, 12);
    }
  }
  for (let i = 0; i < 2500; i++) { c.fillStyle = bump ? `rgba(255,255,255,${rnd(i) * 0.2})` : `rgba(${rnd(i) < 0.5 ? "10,14,24" : "190,200,215"},${rnd(i + 1) * 0.14})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.5, 1.5); }   // fuzz / pilling
};
const knitTex = (rib, bump) => { const t = canvasTex(`e_knit2_${rib ? "rib" : "st"}${bump ? "B" : ""}`, 256, 256, knitDraw(rib, bump)); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (bump) t.colorSpace = THREE.NoColorSpace; return t; };
const WatchCap = () => {
  const g = useMemo(() => {
    const body = capLoft(CAP.cuffFoot + 0.004, CAP_BOT + 0.0015, 0, 64, 56, true);
    const cuff = capLoft(CAP.top, CAP.cuffFoot, 0.0065, 18, 56);
    // the cuff's turned-up fold along its foot, and the rolled top edge round the opening (the peg goes in under it)
    const ringTube = (y, grow, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 56 }, (_, i) => new THREE.Vector3(...capRing(y, (i / 56) * Math.PI * 2, grow))), true), 112, r, 8, true);
    return { body, cuff, lip: ringTube(CAP.cuffFoot, 0.0075, 0.0055), top: ringTube(CAP.top, 0.004, 0.0058) };
  }, []);
  const m = useMemo(() => {
    const wool = (rib) => new THREE.MeshPhysicalMaterial({ map: knitTex(rib, false), bumpMap: knitTex(rib, true), bumpScale: 1.4, roughness: 0.96, sheen: 0.8, sheenRoughness: 0.8, sheenColor: new THREE.Color("#9AAAC4"), side: THREE.DoubleSide });
    return { st: wool(false), rib: wool(true), shadow: new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, depthWrite: false, color: "#000000", opacity: 0.8 }) };
  }, []);
  return (
    <group>
      <mesh geometry={g.body} material={m.st} castShadow receiveShadow />
      <mesh geometry={g.cuff} material={m.rib} castShadow receiveShadow />
      <mesh geometry={g.lip} material={m.rib} castShadow />
      <mesh geometry={g.top} material={m.rib} castShadow />
      <mesh position={[CAP.x + 0.012, -0.11, 0.0015]} renderOrder={2} material={m.shadow}><planeGeometry args={[0.27, 0.36]} /></mesh>
    </group>
  );
};
/** the peg rail on the wall (a board with three Shaker pegs), the jacket on the first peg, a wool cap on the third */
export const PegRail = ({ withJacket = true }) => {
  const mats = useMemo(() => ({ wood: new THREE.MeshStandardMaterial({ color: "#7A5A3C", roughness: 0.55 }), cap: new THREE.MeshStandardMaterial({ color: "#5A2A26", roughness: 0.95 }), capBand: new THREE.MeshStandardMaterial({ color: "#2A2A30", roughness: 0.9 }) }), []);
  const peg = useMemo(() => new THREE.LatheGeometry([[0.001, 0.0], [0.012, 0.0], [0.011, 0.04], [0.009, 0.07], [0.016, 0.085], [0.017, 0.095], [0.012, 0.105], [0.001, 0.108]].map(([r, y]) => new THREE.Vector2(r, y)), 16), []);
  return (
    <group>
      <mesh position={[0.25, 0, 0.011]} material={mats.wood} castShadow receiveShadow><boxGeometry args={[0.95, 0.09, 0.022]} /></mesh>
      {[0, 0.27, 0.54].map((x) => <mesh key={x} geometry={peg} position={[x, 0, 0.02]} rotation-x={Math.PI / 2 - 0.12} material={mats.wood} castShadow />)}
      {withJacket && <group position={[0, -0.01, 0.026]}><Jacket /></group>}
      {/* (E) the coat's soft contact shadow on the clapboards where its back rests near them */}
      {withJacket && <mesh position={[0, -0.43, 0.0015]} renderOrder={2}><planeGeometry args={[0.78, 0.98]} /><meshBasicMaterial map={contactTex()} transparent depthWrite={false} color="#000000" /></mesh>}
      {/* (E) the knitted watch cap hung on the third peg by its folded cuff: the peg goes in under the cuff, the cap droops down the wall */}
      <WatchCap />
    </group>
  );
};
