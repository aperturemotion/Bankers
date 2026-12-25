// @ts-nocheck
// ★ V49 builder E — THE CINEMA-DRIVE CASE: a rugged moulded shipping case standing on its hinge edge, lid to the front (+z), handle on top.
//   0.60 × 0.46 × 0.21 m, origin = the middle of its foot. Moulded lid and base with a double lip and gasket, ribs, corner blocks with hex bolts and
//   washers, two throw latches, a rubber grip on steel brackets, hinge knuckles, a pressure valve, feet. Prints are vinyl labels on the lid.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Batch, TN, T, S, canvasTex, rnd, cap, mat4, FIG, mUV } from "./e49_kit";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export const CS = { w: 0.60, h: 0.46, d: 0.21 };

// moulded polymer: the colour with scuffs, handling grime and edge wear baked in (one tile = 0.7 m)
export const polyTex = (col, seed) => canvasTex("e49_poly_" + col + seed, 1024, 1024, (c, w, h) => {
  c.fillStyle = col; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd(i + seed) * w, y = rnd(i * 3 + seed) * h, r = 20 + 130 * rnd(i * 7 + seed), g = c.createRadialGradient(x, y, 0, x, y, r), d = rnd(i * 11 + seed) > 0.45; g.addColorStop(0, d ? "rgba(16,18,24,0.10)" : "rgba(255,244,228,0.075)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  c.lineCap = "round";
  for (let i = 0; i < 210; i++) { const x = rnd(i * 13 + seed) * w, y = rnd(i * 17 + seed) * h, a = (rnd(i * 19 + seed) - 0.5) * 1.3 + (rnd(i) > 0.7 ? 1.4 : 0), l = 14 + 150 * Math.pow(rnd(i * 23 + seed), 2.4); c.strokeStyle = rnd(i * 29) > 0.4 ? `rgba(255,248,238,${0.10 + 0.34 * rnd(i * 31)})` : `rgba(14,16,22,${0.12 + 0.3 * rnd(i * 37)})`; c.lineWidth = 0.7 + 2.1 * rnd(i * 41); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 0.5 * l * Math.cos(a) + 5, y + 0.5 * l * Math.sin(a) - 4, x + l * Math.cos(a), y + l * Math.sin(a)); c.stroke(); }
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,250,240" : "10,12,18"},${0.05 + 0.16 * rnd(i * 5)})`; c.fillRect(rnd(i * 7 + seed) * w, rnd(i * 9 + seed) * h, 1 + 3 * rnd(i * 3), 1 + 2 * rnd(i * 4)); }
});
const poly = (col, seed) => { const t = polyTex(col, seed).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 0.7, 1 / 0.7); t.offset.set(rnd(seed) , rnd(seed * 3)); t.needsUpdate = true; return TN("brown_leather", 0.16, "#FFFFFF", { map: t, rough: 0.78, ns: 0.42, noRough: true, env: 1.0 }); };
const POLY = {}; export const polyM = (c, seed = 1) => (POLY[c + seed] ??= poly(c, seed));

// ── the vinyl labels ───────────────────────────────────────────────────────────────────────────────────────────────────────
const wear = (c, w, h, sd, k = 1) => { for (let i = 0; i < 150; i++) { c.strokeStyle = `rgba(${rnd(i * 3 + sd) > 0.5 ? "70,80,96" : "255,255,255"},${k * (0.05 + 0.2 * rnd(i * 5 + sd))})`; c.lineWidth = 1 + 2 * rnd(i * 7); const x = rnd(i * 11 + sd) * w, y = rnd(i * 13 + sd) * h, l = 20 + 170 * Math.pow(rnd(i * 17 + sd), 2), a = rnd(i * 19 + sd) * 6.28; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l * Math.cos(a), y + l * 0.4 * Math.sin(a)); c.stroke(); } for (let i = 0; i < 40; i++) { const x = rnd(i + sd) * w, y = rnd(i * 2 + sd) * h, r = 40 + 170 * rnd(i * 4 + sd), g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(96,92,84,${0.055 * k})`); g.addColorStop(1, "rgba(96,92,84,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } };
const NAVY = "#0A2140", RED = "#C3221F";
// a broken-glass pictogram: the shipping FRAGILE mark (a stemmed glass)
const glass = (c, x, y, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.30 * s, y - 0.5 * s); c.lineTo(x + 0.30 * s, y - 0.5 * s); c.quadraticCurveTo(x + 0.30 * s, y + 0.02 * s, x + 0.05 * s, y + 0.09 * s); c.lineTo(x + 0.05 * s, y + 0.38 * s); c.lineTo(x + 0.24 * s, y + 0.45 * s); c.lineTo(x + 0.24 * s, y + 0.5 * s); c.lineTo(x - 0.24 * s, y + 0.5 * s); c.lineTo(x - 0.24 * s, y + 0.45 * s); c.lineTo(x - 0.05 * s, y + 0.38 * s); c.lineTo(x - 0.05 * s, y + 0.09 * s); c.quadraticCurveTo(x - 0.30 * s, y + 0.02 * s, x - 0.30 * s, y - 0.5 * s); c.fill(); c.strokeStyle = "#FFFFFF"; c.lineWidth = 0.045 * s; c.beginPath(); c.moveTo(x + 0.02 * s, y - 0.5 * s); c.lineTo(x - 0.07 * s, y - 0.36 * s); c.lineTo(x + 0.05 * s, y - 0.28 * s); c.lineTo(x - 0.02 * s, y - 0.14 * s); c.stroke(); };
export const LB = { w: 0.476, h: 0.346 };
/** the lead case: DIGITAL CINEMA DRIVE / $357M / FORBES EST. / FRAGILE, THEATER COPY */
export const heroLabel = () => canvasTex("e49_hero_label", 2856, 2076, (c, w, h) => {   // 6000 px a metre
  c.fillStyle = "#F3F1EA"; c.beginPath(); c.roundRect(0, 0, w, h, 70); c.fill(); c.save(); c.clip();
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 330); cap(c, "DIGITAL CINEMA DRIVE", w / 2, 226, 128, { color: "#F7F5EF", track: 0.045, maxW: w - 260 });
  cap(c, "$357M", w / 2, 1130, 640, { color: NAVY, w: 900, track: -0.012, maxW: w - 220 });
  cap(c, "FORBES EST.", w / 2, 1520, 236, { color: NAVY, w: 800, track: 0.05, maxW: w - 300 });
  c.fillStyle = RED; c.fillRect(0, 1690, w, h - 1690); glass(c, 190, 1884, 250, "#FFFFFF"); c.strokeStyle = RED; cap(c, "FRAGILE", 360, 1940, 124, { color: "#FFFFFF", align: "left", track: 0.05 }); cap(c, "THEATER COPY", w - 130, 1940, 124, { color: "#FFFFFF", align: "right", track: 0.03 });
  c.restore(); c.strokeStyle = "rgba(10,33,64,0.35)"; c.lineWidth = 8; c.beginPath(); c.roundRect(10, 10, w - 20, h - 20, 64); c.stroke(); wear(c, w, h, 5, 0.8);
});
/** the other cases */
export const sideLabel = (k = 0) => canvasTex("e49_side_label" + k, 1428, 1038, (c, w, h) => {
  c.fillStyle = "#EDEBE3"; c.beginPath(); c.roundRect(0, 0, w, h, 36); c.fill(); c.save(); c.clip();
  c.fillStyle = [NAVY, "#7A1B18", "#22405F"][k % 3]; c.fillRect(0, 0, w, 460); cap(c, "DIGITAL", w / 2, 208, 132, { color: "#F5F3EC", track: 0.04 }); cap(c, "CINEMA DRIVE", w / 2, 400, 132, { color: "#F5F3EC", track: 0.01, maxW: w - 120 });
  cap(c, "THEATER COPY", w / 2, 640, 104, { color: NAVY, track: 0.03, maxW: w - 140 }); c.fillStyle = RED; c.fillRect(60, 730, w - 120, 240); glass(c, 180, 850, 180, "#FFFFFF"); cap(c, "FRAGILE", w / 2 + 70, 912, 128, { color: "#FFFFFF", track: 0.08 });
  c.restore(); wear(c, w, h, 21 + k * 9, 1);
});
const tapeT = () => canvasTex("e49_tape", 1024, 128, (c, w, h) => { c.fillStyle = RED; c.fillRect(0, 0, w, h); for (const x of [256, 768]) cap(c, "FRAGILE", x, 92, 56, { color: "#FFFFFF", track: 0.1 }); wear(c, w, h, 3, 1); });

const lblM = {}; const label = (t, k) => (lblM[k] ??= new THREE.MeshStandardMaterial({ map: t, roughness: 0.46, metalness: 0, envMapIntensity: 0.8, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
const sideM = (key, t) => (lblM[key] ??= new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }));

export const caseMats = (col, seed) => ({ poly: polyM(col, seed), black: TN("brown_leather", 0.1, "#23262C", { rough: 0.7, ns: 0.4, noRough: true }), rubber: S("#17181B", 0.92), steel: T("Metal009", 0.35, { color: "#D3D9E0", metal: 0.95, rough: 0.62, env: 1.3 }), bolt: S("#C9CFD6", 0.3, 1), dark: S("#0E1014", 0.9) });
const bolt = (B, x, y, z, r = 0.0085) => { B.cyl("steel", [x, y, z + 0.0012], r * 1.55, r * 1.55, 0.0024, [Math.PI / 2, 0, 0], 18); B.cyl("bolt", [x, y, z + 0.0055], r, r, 0.0065, [Math.PI / 2, rnd(x * 91 + y * 37) * 3, 0], 6); };

/** the closed case standing upright: a batch in its own frame */
const closed = () => {
  const B = new Batch(), { w: W, h: H, d: D } = CS, zP = 0.034, lidD = D / 2 - zP, basD = D / 2 + zP;   // the parting line sits toward the lid
  B.rbox("poly", [0, H / 2 + 0.004, zP + lidD / 2 + 0.003], [W, H - 0.008, lidD - 0.006], 0.026, [0, 0, 0], 5); B.rbox("poly", [0, H / 2 + 0.004, zP - basD / 2 - 0.003], [W, H - 0.008, basD - 0.006], 0.03, [0, 0, 0], 5);
  B.rbox("poly", [0, H / 2 + 0.004, zP + 0.0095], [W + 0.016, H + 0.006, 0.0125], 0.005); B.rbox("poly", [0, H / 2 + 0.004, zP - 0.0095], [W + 0.016, H + 0.006, 0.0125], 0.005); B.rbox("dark", [0, H / 2 + 0.004, zP], [W + 0.004, H - 0.006, 0.008], 0.002);
  const F = D / 2;   // lid face
  // the lid's ribs: one stout rib each side of the label field, a frame of short ribs above and below it
  for (const s of [-1, 1]) { B.rbox("poly", [s * 0.268, H / 2 + 0.004, F + 0.002], [0.02, H * 0.60, 0.016], 0.006, [0, 0, 0], 3); for (let i = 0; i < 3; i++) B.rbox("poly", [s * (W / 2 + 0.001), H * (0.32 + 0.19 * i), F - 0.026], [0.012, 0.052, 0.034], 0.004); }
  for (let i = 0; i < 7; i++) for (const y of [0.027, H - 0.019]) B.rbox("poly", [-0.165 + i * 0.055, y, F + 0.001], [0.034, 0.013, 0.013], 0.005, [0, 0, 0], 3);
  for (let i = 0; i < 6; i++) B.rbox("poly", [-0.21 + i * 0.084, H / 2, -F - 0.001], [0.022, H * 0.78, 0.014], 0.005);
  // moulded corner blocks, each bolted
  for (const sx of [-1, 1]) for (const sy of [0, 1]) for (const [z, dz] of [[F - 0.022, 0.06], [-F + 0.026, 0.066]]) { const x = sx * (W / 2 - 0.034), y = sy ? H - 0.032 : 0.04; B.rbox("black", [x + sx * 0.006, y + (sy ? 0.007 : -0.005), z + (z > 0 ? 0.002 : -0.002)], [0.082, 0.078, dz], 0.017, [0, 0, 0], 4); if (z > 0) bolt(B, x + sx * 0.004, y, F + 0.0125, 0.0095); }
  // throw latches over the lip, on the top edge; a hasp eye beside each
  for (const x of [-0.17, 0.17]) { B.rbox("black", [x, H + 0.012, zP], [0.078, 0.02, 0.07], 0.006, [0, 0, 0], 3); B.rbox("black", [x, H - 0.022, F + 0.006], [0.07, 0.062, 0.017], 0.006, [0.1, 0, 0], 3); B.rbox("steel", [x, H + 0.0225, zP + 0.002], [0.05, 0.004, 0.05], 0.0015); B.rod("steel", [x - 0.041, H + 0.012, zP - 0.018], [x + 0.041, H + 0.012, zP - 0.018], 0.004); bolt(B, x - 0.024, H - 0.026, F + 0.0145, 0.0042); bolt(B, x + 0.024, H - 0.026, F + 0.0145, 0.0042); }
  // the grip
  for (const x of [-0.085, 0.085]) { B.rbox("steel", [x, H + 0.012, -0.012], [0.026, 0.02, 0.04], 0.004); B.rod("bolt", [x - 0.017, H + 0.017, -0.012], [x + 0.017, H + 0.017, -0.012], 0.0045); }
  B.tube("black", [[-0.085, H + 0.012, -0.012], [-0.083, H + 0.034, -0.012], [-0.066, H + 0.047, -0.012], [0, H + 0.05, -0.012], [0.066, H + 0.047, -0.012], [0.083, H + 0.034, -0.012], [0.085, H + 0.012, -0.012]], 0.0088, 40, 10);
  for (let i = 0; i < 9; i++) B.cyl("rubber", [-0.048 + i * 0.012, H + 0.0495, -0.012], 0.0118, 0.0118, 0.0075, [0, 0, Math.PI / 2], 14);
  // hinge knuckles at the foot, the pressure valve, side grips, feet
  for (const x of [-0.17, 0, 0.17]) B.cyl("steel", [x, 0.006, zP], 0.0075, 0.0075, 0.075, [0, 0, Math.PI / 2], 12);
  for (const s of [-1, 1]) { B.rbox("black", [s * (W / 2 + 0.008), H * 0.52, -0.03], [0.014, 0.15, 0.03], 0.006); bolt(B, s * (W / 2 + 0.0) , H * 0.9, -F - 0.004, 0.006); }
  B.cyl("steel", [0.236, 0.10, F + 0.002], 0.0125, 0.0125, 0.009, [Math.PI / 2, 0, 0], 20); B.cyl("dark", [0.236, 0.10, F + 0.0075], 0.0062, 0.0062, 0.003, [Math.PI / 2, 0, 0], 14);
  return B;
};
let _c = null; const closedG = () => (_c ??= closed().geos());
const TEXM = {};
/** a standing case; hero = the lead case with the figure on its lid */
export const Case = ({ p = [0, 0, 0], ry = 0, col = "#1C2026", seed = 1, hero = false, lbl = 0, rx = 0 }) => {
  const G = closedG(), M = useMemo(() => caseMats(col, seed), [col, seed]);
  const lm = hero ? label(heroLabel(), "hero") : label(sideLabel(lbl), "side" + lbl);
  const [lw, lh] = hero ? [LB.w, LB.h] : [0.40, 0.29];
  return (
    <group position={p} rotation={[rx, ry, 0]}>
      {Object.keys(G).map((k) => <mesh key={k} geometry={G[k]} material={M[k]} />)}
      <mesh position={[0, CS.h / 2 + (hero ? 0.006 : 0.004), CS.d / 2 + 0.0016]} material={lm}><planeGeometry args={[lw, lh]} /></mesh>
      {!hero && <mesh position={[0, CS.h / 2 + 0.17, -CS.d / 2 - 0.009]} rotation={[0, Math.PI, 0]} material={sideM("tape", tapeT())}><planeGeometry args={[0.4, 0.05]} /></mesh>}
    </group>
  );
};

// ── the open case: lying on its back, the lid thrown back, convoluted foam in the lid, the drive in its cut-out in the base ────
const eggFoam = (w, h) => { const nx = 40, ny = 30, g = new THREE.PlaneGeometry(w, h, nx * 2, ny * 2), q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, 0.0085 * (Math.sin((q.getX(i) / w) * nx * Math.PI * 0.62) * Math.sin((q.getY(i) / h) * ny * Math.PI * 0.62))); g.computeVertexNormals(); return g; };
const driveT = () => canvasTex("e49_drive", 1024, 700, (c, w, h) => { c.fillStyle = "#C9CED4"; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(255,255,255,${0.12 * rnd(i)})`; c.fillRect(0, rnd(i * 3) * h, w, 1); } c.fillStyle = "#F6F4EE"; c.beginPath(); c.roundRect(90, 80, w - 180, h - 160, 24); c.fill(); c.fillStyle = NAVY; c.fillRect(90, 80, w - 180, 210); cap(c, "DIGITAL", w / 2, 170, 58, { color: "#FFFFFF", track: 0.05 }); cap(c, "CINEMA DRIVE", w / 2, 262, 58, { color: "#FFFFFF", track: 0.03 }); cap(c, "FEATURE FILM", w / 2, 390, 56, { color: NAVY }); cap(c, "THEATER COPY", w / 2, 500, 56, { color: NAVY }); cap(c, "HANDLE WITH CARE", w / 2, 580, 34, { color: RED, track: 0.05 }); });
export const OpenCase = ({ p, r = [0, 0, 0], col = "#2B5E9E", seed = 4 }) => {
  const g = useMemo(() => {
    const B = new Batch(), { w: W, h: H } = CS, D = 0.135, t = 0.016;   // base tray: opening up (+y), hinge edge at z = −H/2
    B.rbox("poly", [0, 0.008, 0], [W, 0.016, H], 0.007); for (const s of [-1, 1]) { B.rbox("poly", [s * (W / 2 - t / 2), D / 2, 0], [t, D, H], 0.007, [0, 0, 0], 3); B.rbox("poly", [0, D / 2, s * (H / 2 - t / 2)], [W, D, t], 0.007, [0, 0, 0], 3); }
    for (const s of [-1, 1]) { B.rbox("poly", [s * (W / 2 + 0.002), D - 0.008, 0], [0.022, 0.013, H + 0.016], 0.005); B.rbox("poly", [0, D - 0.008, s * (H / 2 + 0.002)], [W + 0.016, 0.013, 0.022], 0.005); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.rbox("black", [sx * (W / 2 - 0.028), 0.038, sz * (H / 2 - 0.028)], [0.076, 0.072, 0.076], 0.017, [0, 0, 0], 4);
    for (let i = 0; i < 6; i++) B.rbox("poly", [-0.2 + i * 0.08, D * 0.45, H / 2 + 0.002], [0.02, 0.07, 0.012], 0.004); for (const x of [-0.17, 0.17]) B.rbox("black", [x, D * 0.62, H / 2 + 0.009], [0.07, 0.05, 0.018], 0.006); B.tube("black", [[-0.08, D * 0.6, H / 2 + 0.006], [-0.07, D * 0.6, H / 2 + 0.034], [0.07, D * 0.6, H / 2 + 0.034], [0.08, D * 0.6, H / 2 + 0.006]], 0.009, 30, 10);
    // the foam block: four slabs round the drive's cut-out, its floor lower
    const y = D - 0.022, fw = W - 2 * t - 0.004, fh = H - 2 * t - 0.004, cw = 0.235, ch = 0.165, fd = 0.075;
    for (const s of [-1, 1]) { B.box("foam", [s * (cw / 2 + (fw / 2 - cw / 2) / 2), y - fd / 2, 0], [fw / 2 - cw / 2, fd, fh]); B.box("foam", [0, y - fd / 2, s * (ch / 2 + (fh / 2 - ch / 2) / 2)], [cw, fd, fh / 2 - ch / 2]); }
    B.box("foamD", [0, y - fd + 0.01, 0], [cw, 0.02, ch]);
    B.rbox("alu", [0, y - 0.022, 0], [cw - 0.018, 0.036, ch - 0.016], 0.006, [0, 0, 0], 3); B.rbox("black", [0, y - 0.022, ch / 2 - 0.012], [0.07, 0.022, 0.012], 0.002); for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.cyl("bolt", [sx * (cw / 2 - 0.02), y - 0.0033, sz * (ch / 2 - 0.02)], 0.004, 0.004, 0.002);
    for (const x of [-0.045, 0.045]) B.rbox("strap", [x * 2.0, y - 0.0005, 0], [0.022, 0.004, ch + 0.05], 0.0015);
    // the lid, thrown back 105°
    const L = new Batch(), ld = 0.07; L.rbox("poly", [0, 0, 0.008], [W, H, 0.016], 0.007); for (const s of [-1, 1]) { L.rbox("poly", [s * (W / 2 - t / 2), 0, ld / 2], [t, H, ld], 0.007); L.rbox("poly", [0, s * (H / 2 - t / 2), ld / 2], [W, t, ld], 0.007); L.rbox("poly", [s * (W / 2 + 0.002), 0, ld - 0.006], [0.02, H + 0.016, 0.012], 0.005); L.rbox("poly", [0, s * (H / 2 + 0.002), ld - 0.006], [W + 0.016, 0.02, 0.012], 0.005); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) L.rbox("black", [sx * (W / 2 - 0.028), sy * (H / 2 - 0.028), 0.028], [0.076, 0.076, 0.06], 0.017, [0, 0, 0], 4);
    L.add("foam", eggFoam(fw, fh), mat4([0, 0, ld - 0.026])); L.box("foam", [0, 0, ld - 0.05], [fw, fh, 0.03]);
    const M = { ...caseMats(col, seed), foam: TN("clean_asphalt", 0.22, "#3A3F47", { rough: 1, ns: 0.9, noRough: true, env: 0.5 }), foamD: S("#1C1F24", 1), alu: T("Metal009", 0.4, { color: "#DDE2E8", metal: 0.85, rough: 0.55, env: 1.2 }), strap: S("#B4231E", 0.8) };
    const G = new THREE.Group(); G.add(B.group(M)); const lg = L.group(M), a = (15 * Math.PI) / 180; lg.position.set(0, D + Math.cos(a) * H / 2 - 0.004, -H / 2 - 0.03 - Math.sin(a) * H / 2); lg.rotation.x = -a; G.add(lg);
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(cw - 0.03, ch - 0.028), new THREE.MeshStandardMaterial({ map: driveT(), roughness: 0.45, metalness: 0.1 })); lab.rotation.x = -Math.PI / 2; lab.position.set(0, y - 0.0015, 0); G.add(lab);
    return G;
  }, []);
  return <group position={p} rotation={r}><primitive object={g} /></group>;
};
