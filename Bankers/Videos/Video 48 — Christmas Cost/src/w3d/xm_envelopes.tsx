// @ts-nocheck
// ★ V48 builder C — ENVELOPES: "It's a weighted basket. Each item counts by how much households actually spend on it."
//   A kitchen island in the low sun of a winter morning: an oval willow basket lined with a gingham cloth. The enamel plate WEIGHTED BASKET drops onto
//   its rim on "basket."; from "Each" on, household money in cream envelopes falls in, one spending item after another; on each stack the
//   last envelope stands open (flap up, dollar bills showing) and carries the word: GROCERIES, GAS, HOTELS, FLIGHTS, GIFTS. THE STACKS ARE THE BLS WEIGHTS: one envelope = 0.1 of relative importance, so
//   82 / 40 / 13 / 11 / 5 envelopes of one thickness (8.2 : 4.0 : 1.3 : 1.1 : 0.5). Words only, no numbers. One glide, no cut.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { billTex } from "./money";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { C48Redraw, T, TN, TP, S, PH, GL, BRASS, STEEL, rb, boxes, cyl, lathe, tube, at, merge, mat4, M, Inst, Garland, Bauble, Blob, wicker, say, grainPx, snowM, Env, Spot } from "./c48_kit";

const O = [2000, 0, 800], IT = 0.92, W0 = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const NAVY = "#0B1F3A", BH = 0.165, LIN = IT + BH - 0.004;   // the island's top; the basket's height; the cloth's top surface inside it
export const ENV_T = 0.0042, G = 9.81 / 900;                  // one envelope's thickness; gravity in m/frame²
export const ITEMS = [
  { id: "GROCERIES", n: 82, x: -0.224 }, { id: "GAS", n: 40, x: -0.113 }, { id: "HOTELS", n: 13, x: 0.003 }, { id: "FLIGHTS", n: 11, x: 0.119 }, { id: "GIFTS", n: 5, x: 0.2275 },
];
const plateLand = () => wAt("basket.", WIN().envelopes.start) + 1;
/** the packs: ten envelopes at a time (the last pack of a stack is the remainder and carries the card); land = the frame it comes to rest */
export const packs = () => {
  const s = WIN().envelopes.start, t = [wAt("each", s) + 1, wAt("by", s), wAt("much", s), wAt("households", s) + 3, wAt("actually", s) + 1], out = [];
  ITEMS.forEach((it, k) => { let done = 0, i = 0; while (done < it.n) { const n = Math.min(10, it.n - done); out.push({ k, i, n, y: LIN + done * ENV_T, land: t[k] + i * 2.2, last: done + n >= it.n }); done += n; i++; } });
  return out;
};

// ── the money envelopes: cream paper, 0.102 × 0.16 m, soft pillows (thick in the middle, thin at the side folds); the top one shows its flap ──
const paperTex = () => { const t = canvasTex("c48_cream", 1024, 1024, (c, w, h) => { c.fillStyle = "#F3E9D2"; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { c.strokeStyle = rnd(i) < 0.5 ? `rgba(150,120,78,${0.10 * rnd(i * 3)})` : `rgba(255,250,236,${0.22 * rnd(i * 5)})`; c.lineWidth = 1 + rnd(i * 2); const x = rnd(i * 1.7) * w, y = rnd(i * 2.9) * h, a = rnd(i * 7) * 3.14; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 * Math.cos(a), y + 10 * Math.sin(a)); c.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); return t; };
const EW = 0.102, EL = 0.160;
const pillow = (w, l, t, pinch) => {   // a closed lens section swept along z, eased flat at the back fold; front end capped
  const nx = 14, nz = 8, P = [], U = [], I = [], sec = (z) => 1 - 0.55 * Math.pow(Math.abs(z), 6);
  for (const sd of [1, -1]) { const o = P.length / 3; for (let i = 0; i <= nx; i++) for (let k = 0; k <= nz; k++) { const u = (i / nx) * 2 - 1, v = (k / nz) * 2 - 1, h = (pinch + (1 - pinch) * (1 - Math.pow(Math.abs(u), 2.6))) * sec(v); P.push(u * w / 2, sd * h * t / 2, v * l / 2); U.push(u * w / 2, v * l / 2); if (i < nx && k < nz) { const a = o + i * (nz + 1) + k, b = a + 1, c = a + nz + 1, d = c + 1; sd > 0 ? I.push(a, b, c, b, d, c) : I.push(a, c, b, b, c, d); } } }
  for (const k of [0, nz]) { const o = P.length / 3; for (let i = 0; i <= nx; i++) for (const sd of [1, -1]) { const u = (i / nx) * 2 - 1, h = (pinch + (1 - pinch) * (1 - Math.pow(Math.abs(u), 2.6))) * 0.45; P.push(u * w / 2, sd * h * t / 2, (k ? 1 : -1) * l / 2); U.push(u * w / 2, sd * h * t / 2); } for (let i = 0; i < nx; i++) { const a = o + i * 2; k ? I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) : I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  for (const x of [-1, 1]) { const o = P.length / 3; for (let k = 0; k <= nz; k++) for (const sd of [1, -1]) { const v = (k / nz) * 2 - 1, h = pinch * sec(v); P.push(x * w / 2, sd * h * t / 2, v * l / 2); U.push(sd * h * t / 2, v * l / 2); } for (let k = 0; k < nz; k++) { const a = o + k * 2; x > 0 ? I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
let _pg = null; const pillG = () => (_pg ??= pillow(EW, EL, ENV_T * 0.97, 0.3));
// the back of an envelope: side seams, the pointed flap, a round red seal (lies on the top envelope of every stack, point to the camera)
const flapT = () => canvasTex("c48_flapface", 1306, 2048, (c, w, h) => { c.fillStyle = "#F3E9D2"; c.fillRect(0, 0, w, h); grainPx(c, w, h, 5, 6000, 0.05); const ln = (pts, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = "round"; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  ln([[0, h], [w * 0.5, h * 0.62], [w, h]], "#BFA983", 9); c.fillStyle = "#EADDC0"; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * 0.5, h * 0.72); c.lineTo(w, 0); c.fill(); ln([[0, 0], [w * 0.5, h * 0.72], [w, 0]], "#A58D63", 14); ln([[0, 14], [w * 0.5, h * 0.72 + 14], [w, 14]], "rgba(90,66,32,0.25)", 16);
  c.fillStyle = "#B3202C"; c.beginPath(); c.arc(w / 2, h * 0.67, 118, 0, 7); c.fill(); c.strokeStyle = "#8C1420"; c.lineWidth = 12; c.beginPath(); c.arc(w / 2, h * 0.67, 84, 0, 7); c.stroke(); });
export const CROWN = { GROCERIES: [0.170, 0.076, 0.0258], GAS: [0.110, 0.070, 0.0258], HOTELS: [0.1125, 0.070, 0.0238], FLIGHTS: [0.1125, 0.070, 0.0238], GIFTS: [0.098, 0.070, 0.0238] };   // the standing envelope: width, height, letter size (m)
const faceT = (id) => { const [w, h, em] = CROWN[id], k = 2048 / w; return canvasTex("c48_face_" + id, 2048, Math.round(h * k), (c, W, H) => { c.fillStyle = "#F7EFDC"; c.fillRect(0, 0, W, H); grainPx(c, W, H, id.length, 5000, 0.05); c.strokeStyle = "#CDB993"; c.lineWidth = 9; c.beginPath(); c.moveTo(0, H); c.lineTo(W * 0.5, H * 0.70); c.lineTo(W, H); c.stroke(); c.strokeStyle = "#B9A277"; c.lineWidth = 10; c.strokeRect(5, 5, W - 10, H - 10); say(c, id, W / 2, H * 0.55, em * k, { w: 800, color: NAVY, track: 6, maxW: W * 0.92 }); }); };
const linerT = () => { const t = canvasTex("c48_liner", 512, 512, (c, w, h) => { c.fillStyle = "#1F4E8C"; c.fillRect(0, 0, w, h); c.strokeStyle = "#6F97CC"; c.lineWidth = 14; for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64 + 512, 512); c.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 14); return t; };
const crownG = new Map(); const crown = (id) => { if (!crownG.has(id)) { const [w, h] = CROWN[id], fl = new THREE.Shape(); fl.moveTo(-w / 2, 0); fl.quadraticCurveTo(-w * 0.12, 0.036, 0, 0.037); fl.quadraticCurveTo(w * 0.12, 0.036, w / 2, 0); fl.closePath(); const l = new THREE.Shape(); l.moveTo(-w / 2 + 0.006, 0); l.quadraticCurveTo(-w * 0.11, 0.0315, 0, 0.0325); l.quadraticCurveTo(w * 0.11, 0.0315, w / 2 - 0.006, 0); l.closePath();
  const nt = new THREE.PlaneGeometry(w * 0.86, w * 0.86 / 2.35, 10, 1), q = nt.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, 0.0014 * Math.sin(q.getX(i) * 70)); nt.computeVertexNormals();
  crownG.set(id, { body: rb(w, h, 0.0008, 0.0002), face: new THREE.PlaneGeometry(w, h), flap: new THREE.ExtrudeGeometry(fl, { depth: 0.0006, bevelEnabled: false }), liner: new THREE.ShapeGeometry(l, 16), note: nt }); } return crownG.get(id); };
/** the last envelope of a stack, stood open on it: address side to the camera, bills showing above the mouth, the lined flap up behind */
const Crown = ({ id, M0, k }) => { const g = crown(id), [w, h] = CROWN[id], nh = w * 0.86 / 2.35; return <group rotation={[-0.16, 0, 0]}>
  <M g={g.body} m={M0.paper} p={[0, h / 2, 0]} /><mesh geometry={g.face} material={M0.face[k]} position={[0, h / 2, 0.0007]} />
  {[[0.013, -0.0022, 0.02], [0.0165, -0.0044, -0.03]].map(([up, z, r], i) => <mesh key={i} geometry={g.note} material={M0.bill} position={[0.002 * (i ? 1 : -1), h + up - nh / 2, z]} rotation={[0, 0, r]} />)}
  <M g={g.body} m={M0.paper} p={[0, h / 2, -0.0072]} /><M g={g.flap} m={M0.paper} p={[0, h, -0.0076]} r={[-0.1, 0, 0]} /><M g={g.liner} m={M0.liner} p={[0, h + 0.0002, -0.0062]} r={[-0.1, 0, 0]} /></group>; };
const Pack = ({ p, f, M0 }) => {
  const L = useMemo(() => { const e = [], n = [], col = []; for (let i = 0; i < p.n; i++) { const q = p.k * 97 + p.i * 13 + i, x = 0.0052 * (rnd(q) - 0.5), z = 0.011 * (rnd(q * 3) - 0.5), a = 0.075 * (rnd(q * 7) - 0.5), y = (i + 0.5) * ENV_T; e.push(mat4([x, y, z], [0, a, 0])); if (rnd(q * 11) < 0.42) n.push(mat4([x + 0.004 * (rnd(q * 6) - 0.5), y, z + 0.007 + 0.004 * rnd(q * 5)], [0, a, 0])); col.push(["#F8EDD6", "#F1E2C4", "#E6D3AE", "#FBF1DC", "#D8C093"][Math.floor(rnd(q * 9) * 5)]); } return { e, n, col }; }, []);
  const dt = Math.max(0, p.land - f), h = 0.5 * G * dt * dt, y = p.y + h; if (y > 2.35) return null;
  const it = ITEMS[p.k], s = dt > 0 ? Math.min(1, dt / 10) : 0, q = p.k * 5 + p.i, top = L.e[p.n - 1].elements;
  return <group position={[it.x, y, 0]} rotation={[0.16 * s * (rnd(q) - 0.5), 0.5 * s * (rnd(q * 3) - 0.5), 0.12 * s * (rnd(q * 5) - 0.5)]}>
    <Inst g={pillG()} m={M0.env} list={L.e} colors={L.col} />{L.n.length > 0 && <Inst g={rb(0.078, 0.0011, 0.150, 0.0003)} m={M0.note} list={L.n} />}
    {p.last && <><mesh material={M0.flap} position={[top[12], p.n * ENV_T + 0.0004, top[14]]} rotation={[-Math.PI / 2, 0, Math.atan2(top[8], top[0])]}><planeGeometry args={[EW * 0.985, EL * 0.985]} /></mesh>
      <group position={[p.k === 1 ? 0.004 : 0, p.n * ENV_T + 0.0006, -0.012]}><Crown id={it.id} k={p.k} M0={M0} /></group></>}
  </group>;
};
const noteTex = () => { const t = canvasTex("c48_notes", 256, 256, (c, w, h) => { c.fillStyle = "#A9B896"; c.fillRect(0, 0, w, h); grainPx(c, w, h, 4, 900, 0.12); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); return t; };

// ── the basket, its cloth and its plate ──────────────────────────────────────────────────────────────────────────────────────
const A = 0.306, B = 0.196, FL = 1.085;
const clothG = () => {   // a folded gingham cloth laid over a filled basket: flat inside, its edge tucked down along the rim
  const nr = 26, na = 160, P = [], U = [], I = []; for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const r = i / nr, a = (j / na) * 6.283185, x = r * (A * FL - 0.012) * Math.cos(a), z = r * (B * FL - 0.012) * Math.sin(a), e = Math.max(0, (r - 0.84) / 0.16); P.push(x, 0.0022 * Math.sin(x * 31 + z * 12) * Math.sin(z * 40) * Math.max(0, (r - 0.62) / 0.38) - 0.02 * e * e + 0.004 * e * Math.sin(a * 23), z); U.push(x, z); if (i < nr && j < na) { const k = i * (na + 1) + j; I.push(k, k + 1, k + na + 1, k + 1, k + na + 2, k + na + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const PW = 0.35, PHH = 0.138;
const plateT = () => canvasTex("c48_wbplate", 2560, 1010, (c, w, h) => { c.fillStyle = "#F5F0E4"; c.fillRect(0, 0, w, h); grainPx(c, w, h, 8, 5000, 0.035); c.strokeStyle = "#B3202C"; c.lineWidth = 14; c.beginPath(); c.roundRect(44, 44, w - 88, h - 88, 60); c.stroke(); say(c, "WEIGHTED", w / 2, 466, 400, { w: 900, color: NAVY, track: 14, maxW: 2160 }); say(c, "BASKET", w / 2, 858, 400, { w: 900, color: NAVY, track: 14, maxW: 2160 }); });
const Plate = ({ f }) => {
  const g = useMemo(() => { const s = new THREE.Shape(), w = PW / 2, h = PHH / 2, r = 0.011; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    const face = new THREE.ShapeGeometry(s, 12), p = face.attributes.position, u = face.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, 0.5 + p.getX(i) / PW, 0.5 + p.getY(i) / PHH);
    // two brass hooks: from the plate's top edge back over the braided rim (the rim curves away 12 mm at ±0.1 m)
    const hook = (x) => tube([[x, -0.012, 0.0035], [x, 0.008, 0.0035], [x, 0.0205, -0.002], [x, 0.0235, -0.016], [x, 0.0205, -0.031], [x, 0.004, -0.0345]], 0.0022, 30, 8);
    return { body: new THREE.ExtrudeGeometry(s, { depth: 0.0035, bevelEnabled: true, bevelSize: 0.0008, bevelThickness: 0.0008, bevelSegments: 2 }).translate(0, 0, -0.0035), face, hooks: merge([hook(-0.1), hook(0.1)]), sc: merge([-1, 1].map((k) => at(new THREE.SphereGeometry(0.0055, 20, 12), [k * 0.1, -0.0145, 0.002], [0, 0, 0], [1, 1, 0.5]))) }; }, []);
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ map: plateT(), roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2, envMapIntensity: 0.6 }), []);
  const L = plateLand(), dt = Math.max(0, L - f), y = 0.5 * G * dt * dt, u = Math.max(0, f - L); if (y > 1.1) return null;
  const sw = 0.055 * Math.sin(u / 2.3) * Math.exp(-u / 6);   // it rocks once or twice on its hooks and hangs still
  return <group position={[0, IT + BH + 0.0065 + y, B * FL + 0.0225]}><group rotation={[Math.max(-0.0, 0) + Math.abs(sw) * -1, 0, 0]}><group position={[0, -PHH / 2 - 0.004, 0]}>
    <M g={g.body} m={S("#1F4E8C", 0.4)} /><M g={g.face} m={m} p={[0, 0, 0.0018]} /><group position={[0, PHH / 2, 0]}><M g={g.hooks} m={BRASS()} /><M g={g.sc} m={BRASS()} /></group></group></group></group>;
};
const Basket = () => {
  const g = useMemo(() => wicker({ a: A, b: B, h: BH, flare: FL, rows: 19, stakes: 66, th: 0.0046 }), []);
  const hs = useMemo(() => [-1, 1].map((k) => { const pts = []; for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI; pts.push([k * (A * FL + 0.004 + 0.012 * Math.sin(a)), BH - 0.006 + 0.052 * Math.sin(a), 0.055 * Math.cos(a)]); } return tube(pts, 0.0075, 60, 10); }), []);
  const w = (c, ns = 0.7) => TN("rough_wood", 0.07, c, { rough: 0.72, ns, env: 0.6 });
  return <group position={[0, IT, 0]}><M g={g.weave} m={w("#B9824A")} /><M g={g.stakes} m={w("#94602F")} /><M g={g.rim} m={w("#A8713C")} />{hs.map((h, i) => <M key={i} g={h} m={w("#A8713C")} />)}
    <M g={cyl(0.27, 0.27, BH - 0.05, 48)} m={S("#4A3220", 1)} p={[0, (BH - 0.05) / 2 + 0.004, 0]} s={[1, 1, 0.66]} ns />
    <M g={useMemo(clothG, [])} m={T("gingham_check", 0.24, { rough: 1, ns: 1.2, env: 0.5, extra: { side: THREE.DoubleSide } })} p={[0, LIN - IT - 0.0005, 0]} />
    <Blob p={[0, 0.0012, 0]} w={0.82} d={0.6} k={0.62} /></group>;
};

// ── the kitchen ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const skyT = () => canvasTex("c48_ksky", 2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5F8FCB"); g.addColorStop(0.3, "#9CBDE2"); g.addColorStop(0.5, "#DCE3EA"); g.addColorStop(0.62, "#FFE6BF"); g.addColorStop(1, "#FFEFD8"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const x = rnd(i * 3) * w, y = 120 + 430 * rnd(i * 5), W = 120 + 380 * rnd(i * 7), q = c.createRadialGradient(0, 0, 0, 0, 0, W); q.addColorStop(0, `rgba(255,${190 + 40 * rnd(i)},${150 + 60 * rnd(i * 2)},0.22)`); q.addColorStop(1, "rgba(255,200,160,0)"); c.save(); c.translate(x, y); c.scale(1, 0.12); c.fillStyle = q; c.fillRect(-W, -W, 2 * W, 2 * W); c.restore(); }
  const ridge = (y0, a, col, s, k) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 7) c.lineTo(x, y0 + a * Math.sin(x / 260 + s) + a * 0.4 * Math.sin(x / 90 + s * 2) - (Math.round(x / 7) % 2 ? k * (0.5 + 0.5 * rnd(x + s)) : 0)); c.lineTo(w, h); c.fill(); }; ridge(618, 12, "#B99AA6", 1, 0); ridge(640, 7, "#5A6C94", 3, 22); ridge(664, 5, "#F2D9C4", 6, 0); });
const ZB = -2.0;
/** the shelves' load on both sides of the window: plates stood against the tiles, stacked bowls, mugs on hooks, copper pans on a brass rail */
const Dresser = ({ jg, jm, pl }) => {
  const g = useMemo(() => {
    const bowl = lathe([[0, 0], [0.03, 0], [0.032, 0.005], [0.058, 0.026], [0.07, 0.05], [0.067, 0.05], [0.054, 0.028], [0.028, 0.009], [0, 0.008]], 48);
    const mug = merge([lathe([[0, 0], [0.034, 0], [0.037, 0.004], [0.037, 0.078], [0.034, 0.078], [0.034, 0.008], [0, 0.007]], 40), tube([[0.036, 0.064, 0], [0.056, 0.062, 0], [0.063, 0.042, 0], [0.054, 0.02, 0], [0.036, 0.017, 0]], 0.0048, 30, 10)]);
    const pan = merge([at(lathe([[0, 0], [0.062, 0], [0.07, 0.006], [0.074, 0.042], [0.071, 0.042], [0.067, 0.009], [0, 0.004]], 56), [0, 0, 0], [Math.PI / 2, 0, 0])]), hd = merge([at(rb(0.014, 0.12, 0.006, 0.0025), [0, 0.128, 0.034]), at(new THREE.TorusGeometry(0.009, 0.0026, 10, 24), [0, 0.196, 0.034])]);
    const hook = tube([[0, 0.022, 0], [0, 0.012, 0.004], [0, -0.004, 0.002], [0, -0.008, 0.009], [0, 0.0, 0.014]], 0.0022, 24, 8);
    return { bowl, mug, pan, hd, hook };
  }, []);
  const white = PH("#F7F5EF", { roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }), blue = PH("#1F4E8C", { roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }), red = PH("#B3202C", { roughness: 0.25, clearcoat: 1, side: THREE.DoubleSide }), cop = memoCop();
  const Y1 = 1.265, Y2 = 1.635, z0 = ZB + 0.12;
  return <group>{[-1, 1].map((s) => <group key={s}>
    {[[1.0, 0], [1.24, 1], [1.48, 0]].map(([x, i]) => <M key={x} g={pl} m={i ? blue : white} p={[s * x, Y1 + 0.121, ZB + 0.055]} r={[Math.PI / 2 - 0.16, 0, 0]} />)}
    {[0, 1, 2].map((i) => <M key={"b" + i} g={g.bowl} m={i === 1 ? blue : white} p={[s * 1.72, Y1 + i * 0.021, z0]} />)}
    <M g={g.mug} m={red} p={[s * 1.12, Y1, z0 + 0.045]} r={[0, s > 0 ? 0.4 : 2.6, 0]} /><M g={g.mug} m={white} p={[s * 1.36, Y1, z0 + 0.045]} r={[0, 0.5, 0]} />
    <M g={jg} m={jm[s > 0 ? 5 : 4]} p={[s * 1.02, Y2, z0]} /><M g={jg} m={jm[s > 0 ? 3 : 2]} p={[s * 1.19, Y2, z0]} />{[0, 1, 2, 3].map((i) => <M key={"c" + i} g={g.bowl} m={i % 2 ? white : blue} p={[s * 1.42, Y2 + i * 0.021, z0]} />)}
    <M g={cyl(0.006, 0.006, 0.70, 16)} m={BRASS()} p={[s * 1.25, 1.205, ZB + 0.05]} r={[0, 0, Math.PI / 2]} />{[0.915, 1.585].map((x) => <M key={x} g={rb(0.014, 0.014, 0.05, 0.003)} m={BRASS()} p={[s * x, 1.205, ZB + 0.025]} />)}
    {[1.01, 1.17, 1.33, 1.49].map((x, i) => <group key={x} position={[s * x, 1.187, ZB + 0.052]}><M g={g.hook} m={BRASS()} /><group position={[0, -0.156 - 0.009, -0.026]} scale={[0.8, 0.8, 0.8]}><M g={g.pan} m={cop} /><M g={g.hd} m={BRASS()} /></group></group>)}
  </group>)}</group>;
};
let _cop = null; const memoCop = () => (_cop ??= TN("rough_linen", 0.3, "#C46F3E", { rough: 0.32, metal: 0.95, ns: 0.08, env: 1.6, extra: { side: THREE.DoubleSide } }));
/** the back garden in the morning: board fence with snow on its rail, a shed, a bird feeder on its post, two bare trees */
const Garden = () => {
  const g = useMemo(() => {
    const ZF = -8.2, fence = [], cap = []; for (let i = -26; i <= 26; i++) { const x = i * 0.165, h = 1.0 + 0.012 * rnd(i + 40); fence.push([x, 0.6 + h / 2, ZF, 0.15, h, 0.024]); cap.push([x, 0.6 + h + 0.016, ZF, 0.152, 0.034 + 0.012 * rnd(i * 3 + 90), 0.05]); } for (const y of [0.85, 1.38]) fence.push([0, y, ZF + 0.035, 8.8, 0.08, 0.04]); cap.push([0, 1.435, ZF + 0.04, 8.8, 0.028, 0.045]);
    const sx = 1.42, sz = -6.9, shed = []; for (let i = 0; i < 11; i++) shed.push([sx - 0.60 + i * 0.12, 1.15, sz, 0.114, 1.1, 0.03]); const door = [[sx - 0.18, 1.05, sz + 0.03, 0.46, 0.88, 0.03]], trim = [[sx - 0.18, 1.32, sz + 0.05, 0.46, 0.05, 0.016], [sx - 0.18, 0.8, sz + 0.05, 0.46, 0.05, 0.016], [sx + 0.36, 1.25, sz + 0.03, 0.34, 0.34, 0.03], [sx - 0.64, 1.15, sz + 0.01, 0.06, 1.1, 0.06], [sx + 0.64, 1.15, sz + 0.01, 0.06, 1.1, 0.06]], pane = [[sx + 0.36, 1.25, sz + 0.048, 0.27, 0.27, 0.008]];
    const gab = new THREE.Shape(); gab.moveTo(-0.66, 0); gab.lineTo(0, 0.46); gab.lineTo(0.66, 0); gab.closePath(); const gable = new THREE.ExtrudeGeometry(gab, { depth: 0.03, bevelEnabled: false }).translate(sx, 1.7, sz - 0.015), roof = (t, w, y) => merge([-1, 1].map((k) => at(rb(w, t, 1.2, t * 0.4), [sx + k * 0.355, 1.925 + y, sz - 0.42], [0, 0, -k * 0.609])));
    // bare trees: a trunk that forks four times, tapering; snow lies along the upper side of the thicker limbs
    const tree = (X, Z, H, seed) => { const wood = [], sn = []; let n = seed * 50; const grow = (p, d, L, r, lv) => { const q = [p[0] + d[0] * L, p[1] + d[1] * L, p[2] + d[2] * L], b = [p[0] + d[0] * L * 0.5 + 0.05 * L * (rnd(n++) - 0.5), p[1] + d[1] * L * 0.5, p[2] + d[2] * L * 0.5]; wood.push(tubeT(p, b, q, r, r * 0.66, lv > 2 ? 5 : 8)); if (lv > 0 && lv < 4 && Math.abs(d[1]) < 0.86) sn.push(tubeT([p[0], p[1] + r * 0.8, p[2]], [b[0], b[1] + r * 0.72, b[2]], [q[0], q[1] + r * 0.55, q[2]], r * 0.62, r * 0.4, 5)); if (lv >= 5) return; const m = lv < 1 ? 4 : lv < 4 ? 3 : 2; for (let i = 0; i < m; i++) { const a = (i / m) * 6.283 + 6 * rnd(n++), sp = 0.42 + 0.42 * rnd(n++), v = [d[0] + sp * Math.cos(a), d[1] + 0.14, d[2] + sp * Math.sin(a)], l = Math.hypot(...v); grow(q, v.map((t) => t / l), L * (0.62 + 0.18 * rnd(n++)), r * 0.62, lv + 1); } }; grow([X, 0.58, Z], [0.03, 0.998, 0], H, H * 0.075, 0); return { wood: merge(wood), sn: merge(sn) }; };
    const fx = 0.23, fz = -4.3;
    return { fence: boxes(fence, 0.004), cap: boxes(cap, 0.013), shed: merge([boxes(shed, 0.003), gable.toNonIndexed ? gable : gable]), door: boxes(door, 0.003), trim: boxes(trim, 0.003), pane: boxes(pane), roof: roof(0.03, 0.86, 0), rsnow: roof(0.075, 0.87, 0.055), t1: tree(-1.25, -6.6, 0.8, 1), t2: tree(2.3, -7.4, 1.1, 2),
      feed: boxes([[fx, 0.98, fz, 0.035, 0.78, 0.035], [fx, 1.375, fz, 0.26, 0.018, 0.2], [fx, 1.392, fz + 0.095, 0.26, 0.022, 0.012], [fx - 0.105, 1.46, fz, 0.014, 0.16, 0.014], [fx + 0.105, 1.46, fz, 0.014, 0.16, 0.014]], 0.002), froof: merge([-1, 1].map((k) => at(rb(0.185, 0.014, 0.25, 0.004), [fx + k * 0.08, 1.575, fz], [0, 0, -k * 0.6]))), fsnow: merge([-1, 1].map((k) => at(rb(0.175, 0.03, 0.24, 0.013), [fx + k * 0.076, 1.598, fz], [0, 0, -k * 0.6]))), seed: at(rb(0.2, 0.02, 0.15, 0.009), [fx, 1.392, fz]) };
  }, []);
  const snow = snowM(0.8, "#F4F1F2"), bark = TN("bark_brown_02", 0.5, "#8A7565", { rough: 1 });
  return <group><M g={g.fence} m={TN("rough_wood", 0.7, "#B39878", { rough: 0.95 })} ns receiveShadow /><M g={g.cap} m={snow} ns /><M g={g.shed} m={TN("rough_wood", 0.6, "#8E2F2B", { rough: 0.9 })} ns receiveShadow /><M g={g.door} m={TN("rough_wood", 0.6, "#7A2724", { rough: 0.9 })} ns /><M g={g.trim} m={TN("rough_wood", 0.6, "#EFEBE2", { rough: 0.85 })} ns /><M g={g.pane} m={S("#31425E", 0.15)} ns /><M g={g.roof} m={S("#3B3F49", 0.9)} ns /><M g={g.rsnow} m={snow} ns />
    {[g.t1, g.t2].map((t, i) => <group key={i}><M g={t.wood} m={bark} ns /><M g={t.sn} m={snow} ns /></group>)}
    <M g={g.feed} m={TN("rough_wood", 0.3, "#C08F58", { rough: 0.9 })} ns /><M g={g.froof} m={TN("rough_wood", 0.3, "#8A5E38", { rough: 0.9 })} ns /><M g={g.fsnow} m={snow} ns /><M g={g.seed} m={TN("bark_brown_02", 0.1, "#C99B4E", { rough: 1 })} ns /></group>;
};
const tubeT = (a, b, c, r0, r1, seg) => { const g = tube([a, b, c], 1, 5, seg), p = g.attributes.position, cu = new THREE.CatmullRomCurve3([a, b, c].map((v) => new THREE.Vector3(...v))), n = seg + 1; const q = new THREE.Vector3(), rows = p.count / n; for (let i = 0; i < p.count; i++) { const t = Math.floor(i / n) / (rows - 1); cu.getPointAt(Math.min(1, t), q); const k = r0 + (r1 - r0) * t; p.setXYZ(i, q.x + (p.getX(i) - q.x) * k, q.y + (p.getY(i) - q.y) * k, q.z + (p.getZ(i) - q.z) * k); } return g; };
const Room = () => {
  const g = useMemo(() => {
    const x0 = -0.72, x1 = 0.72, y0 = 1.1, y1 = 2.2, z = ZB + 0.03, fr = []; for (const [x, w] of [[x0, 0.055], [0, 0.03], [x1, 0.055]]) fr.push([x, (y0 + y1) / 2, z, w, y1 - y0, 0.06]); for (const [y, h] of [[y0, 0.06], [1.80, 0.03], [y1, 0.06]]) fr.push([0, y, z, 1.44, h, 0.056]);
    fr.push([0, y0 - 0.045, z + 0.06, 1.66, 0.034, 0.18]); for (const s of [-1, 1]) fr.push([s * 0.785, 1.67, z, 0.09, 1.2, 0.05]);
    const cab = [], pan = [], kn = []; for (let i = -5; i <= 5; i++) { const x = i * 0.46; cab.push([x, 0.49, -1.415, 0.445, 0.74, 0.022]); pan.push([x, 0.47, -1.402, 0.30, 0.54, 0.012]); kn.push(mat4([x + (i % 2 ? 0.17 : -0.17), 0.74, -1.386])); } cab.push([0, 0.385, -1.71, 5.2, 0.71, 0.56], [0, 0.485, -1.44, 5.2, 0.80, 0.016]);
    const sh = []; for (const s of [-1, 1]) for (const y of [1.25, 1.62]) { sh.push([s * 1.46, y, ZB + 0.12, 1.2, 0.03, 0.22]); for (const q of [-0.45, 0.45]) sh.push([s * 1.46 + q, y - 0.06, ZB + 0.06, 0.02, 0.1, 0.1]); }
    return { frame: boxes(fr, 0.004), cab: boxes(cab, 0.003), pan: boxes(pan, 0.002), kn, sh: boxes(sh, 0.003), top: boxes([[-1.45, 0.905, -1.69, 2.3, 0.035, 0.64], [1.45, 0.905, -1.69, 2.3, 0.035, 0.64], [0, 0.905, -1.42, 0.62, 0.035, 0.1], [0, 0.905, -1.96, 0.62, 0.035, 0.1]], 0.004), sink: boxes([[0, 0.76, -1.69, 0.6, 0.01, 0.44], [0, 0.84, -1.9, 0.6, 0.17, 0.01], [-0.3, 0.84, -1.69, 0.01, 0.17, 0.44], [0.3, 0.84, -1.69, 0.01, 0.17, 0.44]]),
      wall: boxes([[-1.71, 1.35, ZB - 0.05, 1.9, 2.7, 0.1], [1.71, 1.35, ZB - 0.05, 1.9, 2.7, 0.1], [0, 0.54, ZB - 0.05, 1.56, 1.08, 0.1], [0, 2.48, ZB - 0.05, 1.56, 0.5, 0.1]]), side: boxes([[-2.7, 1.35, 0.2, 0.1, 2.7, 4.5], [2.7, 1.35, 0.2, 0.1, 2.7, 4.5]]), floor: boxes([[0, -0.02, 0.2, 5.4, 0.04, 4.5]]) };
  }, []);
  const jar = useMemo(() => lathe([[0, 0], [0.055, 0], [0.06, 0.006], [0.06, 0.13], [0.052, 0.145], [0.0545, 0.147], [0.0545, 0.166], [0.012, 0.172], [0.014, 0.186], [0, 0.192]], 48), []), pl = useMemo(() => lathe([[0, 0], [0.06, 0], [0.12, 0.014], [0.123, 0.017], [0.06, 0.005], [0, 0.005]], 60), []);
  const word = (s, c) => { const k = "c48_jar" + s; return canvasTex(k, 1024, 460, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); say(x, s, w / 2, 290, 150, { w: 800, color: "#F6F1E6", track: 14 }); }); };
  const jm = useMemo(() => ["FLOUR", "SUGAR", "COFFEE", "TEA", "OATS", "RICE"].map((s, i) => new THREE.MeshPhysicalMaterial({ map: (() => { const t = word(s, i % 2 ? "#1F4E8C" : "#24436F"); t.wrapS = THREE.RepeatWrapping; return t; })(), roughness: 0.25, clearcoat: 0.9 })), []);
  const jg = useMemo(() => { const q = jar.clone(), u = q.attributes.uv, p = q.attributes.position; for (let i = 0; i < u.count; i++) { const j = i % 14; u.setXY(i, 0.5 + ((Math.atan2(p.getX(i), p.getZ(i))) / 6.283) * 2.2, Math.min(0.99, Math.max(0.01, (p.getY(i) - 0.0) / 0.147))); } return q; }, []);
  const paint = TN("white_oak_veneer", 0.6, "#ECE8DE", { rough: 0.55, ns: 0.25, env: 0.6 }), blue = TN("white_oak_veneer", 0.6, "#2C4E80", { rough: 0.5, ns: 0.3, env: 0.6 }), white = PH("#F7F5EF", { roughness: 0.2, clearcoat: 1 });
  return <group>
    <M g={g.wall} m={T("long_white_tiles", 0.62, { color: "#EFF1F2", rough: 0.55, ns: 1, rot: Math.PI / 2, env: 0.8 })} ns receiveShadow /><M g={g.side} m={TN("painted_plaster_wall", 1.2, "#9DB4D4", { rough: 1 })} ns /><M g={g.floor} m={T("herringbone_parquet", 1.4, { color: "#C29A70" })} ns receiveShadow />
    <M g={g.frame} m={paint} ns receiveShadow /><M g={g.cab} m={blue} ns receiveShadow /><M g={g.pan} m={blue} ns receiveShadow /><M g={g.sh} m={T("walnut_veneer", 0.7, { color: "#A97E58" })} /><M g={g.top} m={T("marble016", 1.1, { color: "#F2F1EE", rough: 0.6 })} ns receiveShadow /><M g={g.sink} m={white} ns />
    <Inst g={useMemo(() => new THREE.SphereGeometry(0.014, 20, 14), [])} m={BRASS()} list={g.kn} />
    <M g={useMemo(() => merge([tube([[0, 0.92, -1.93], [0, 1.16, -1.93], [0, 1.25, -1.9], [0, 1.27, -1.83], [0, 1.24, -1.77], [0, 1.17, -1.76]], 0.0115, 60, 14), at(cyl(0.024, 0.027, 0.03, 32), [0, 0.937, -1.93]), ...[-1, 1].flatMap((k) => [at(cyl(0.016, 0.02, 0.05, 28), [k * 0.11, 0.947, -1.93]), at(cyl(0.006, 0.006, 0.075, 16), [k * 0.11, 0.978, -1.93], [0, 0, Math.PI / 2])])]), [])} m={BRASS()} />
    {[["-1", -0.83, 0], ["-1", -0.68, 1], ["1", 0.70, 2], ["1", 0.85, 3]].map(([k, x, i]) => <M key={x} g={jg} m={jm[i]} p={[x, 0.9235, -1.82]} />)}
    <Dresser jg={jg} jm={jm} pl={pl} />
    <Garland pts={[[-0.78, 1.095, ZB + 0.12], [-0.35, 1.11, ZB + 0.13], [0, 1.105, ZB + 0.12], [0.35, 1.11, ZB + 0.13], [0.78, 1.095, ZB + 0.12]]} r={0.045} n={3600} lights={14} berries={16} seed={51} />
    <Bauble p={[0, 1.94, ZB + 0.09]} r={0.036} color="#A81522" /><M g={cyl(0.0012, 0.0012, 0.19, 6)} m={S("#E9D9A6", 0.6)} p={[0, 2.08, ZB + 0.09]} />
    <mesh position={[0, 2.6, -14]} userData={{ noShadow: true }}><planeGeometry args={[13, 6.5]} /><meshBasicMaterial map={skyT()} fog={false} /></mesh>
    <M g={useMemo(() => boxes([[0, 0.55, -7, 14, 0.1, 9.6]]), [])} m={snowM(1.6, "#F3EDEA")} ns receiveShadow /><Garden />
  </group>;
};
const cookieT = () => canvasTex("c48_ginger", 512, 512, (c, w, h) => { c.fillStyle = "#A8642E"; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "80,40,12" : "214,150,84"},${0.25 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 3, 3); } });
const Island = () => {
  const g = useMemo(() => { const drawers = [], pan = [], kn = []; for (let i = -2; i <= 2; i++) { drawers.push([i * 0.44, 0.76, 0.512, 0.42, 0.18, 0.022], [i * 0.44, 0.36, 0.512, 0.42, 0.56, 0.022]); pan.push([i * 0.44, 0.36, 0.526, 0.28, 0.42, 0.01]); kn.push(mat4([i * 0.44, 0.76, 0.535])); }
    const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * 0.6283, r = i % 2 ? 0.017 : 0.034; i ? star.lineTo(r * Math.cos(a), r * Math.sin(a)) : star.moveTo(r * Math.cos(a), r * Math.sin(a)); } star.closePath(); const o = { depth: 0.005, bevelEnabled: true, bevelSize: 0.0025, bevelThickness: 0.002, bevelSegments: 3 };
    const ck = new THREE.ExtrudeGeometry(star, o).rotateX(-Math.PI / 2), ice = tube(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * 0.6283, r = i % 2 ? 0.0135 : 0.027; return [r * Math.cos(a), 0.0078, r * Math.sin(a)]; }), 0.0013, 120, 6, true);
    return { top: boxes([[0, IT - 0.0225, 0.02, 2.5, 0.045, 1.1]], 0.007), body: boxes([[0, 0.47, 0, 2.3, 0.8, 1.0], [0, 0.04, 0, 2.2, 0.08, 0.92]], 0.003), dr: boxes(drawers, 0.003), pan: boxes(pan, 0.002), kn, ck, ice, plate: lathe([[0, 0], [0.07, 0], [0.118, 0.013], [0.121, 0.016], [0.07, 0.005], [0, 0.005]], 64) }; }, []);
  const blue = TN("white_oak_veneer", 0.6, "#2C4E80", { rough: 0.5, ns: 0.3, env: 0.6 }), cm = useMemo(() => new THREE.MeshStandardMaterial({ map: cookieT(), roughness: 0.85 }), []);
  const ck = [[-0.05, 0.02, 0.2], [0.045, 0.035, 1], [0, -0.05, 2.1], [0.006, 0.012, 0.7]];
  return <group>
    <M g={g.top} m={T("white_oak_veneer", 0.9, { color: "#D8A870", rough: 0.8, ns: 0.9 })} /><M g={g.body} m={blue} /><M g={g.dr} m={blue} /><M g={g.pan} m={blue} /><Inst g={useMemo(() => new THREE.SphereGeometry(0.013, 20, 14), [])} m={BRASS()} list={g.kn} />
    <group position={[-0.46, IT, -0.27]}><M g={g.plate} m={PH("#F7F5EF", { roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide })} />{ck.map(([x, z, r], i) => <group key={i} position={[x, i === 3 ? 0.0185 : 0.0078, z]} rotation={[0, r, 0]}><M g={g.ck} m={cm} /><M g={g.ice} m={S("#FBF7F0", 0.6)} /></group>)}<Blob p={[0, 0.0008, 0]} w={0.3} k={0.5} /></group>
    <Garland pts={[[0.36, IT + 0.014, -0.3], [0.47, IT + 0.018, -0.24], [0.6, IT + 0.014, -0.27]]} r={0.04} n={900} lights={0} berries={7} seed={61} /><Bauble p={[0.44, IT + 0.026, -0.13]} r={0.026} color="#1F4E8C" />
  </group>;
};
const Scene = ({ f }) => {
  const w = WIN().envelopes, on = f >= w.start - 8 && f <= w.end + 8;
  const M0 = useMemo(() => { const st = (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.88, envMapIntensity: 0.6, ...o }); return { env: TP(paperTex(), "rough_linen", 0.2, { rough: 0.9, ns: 0.2, env: 0.5 }), paper: TP(paperTex(), "rough_linen", 0.2, { rough: 0.9, ns: 0.2, env: 0.5 }), note: st(noteTex()), bill: st(billTex(), { side: THREE.DoubleSide }), liner: st(linerT(), { side: THREE.DoubleSide }), flap: st(flapT()), face: ITEMS.map((i) => st(faceT(i.id))) }; }, []);
  const P = useMemo(packs, []);
  return <group>
    <C48Redraw /><Env k={0.38} /><Room /><Island /><Basket /><Plate f={f} />{P.map((p, i) => <Pack key={i} p={p} f={f} M0={M0} />)}
    {on && <Spot p={[-1.5, 2.5, 1.5]} to={[0, 1.15, 0]} i={9} color="#FFE3BC" angle={0.32} pen={0.9} />}
    {on && <pointLight position={[0, 2.25, -1.2]} intensity={1.8} distance={4} decay={2} color="#FFC98A" />}
  </group>;
};
const shots = () => {
  const w = WIN().envelopes, P = (t, d, pd, yd) => { const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180; return { pos: W0([t[0] + d * Math.cos(p) * Math.sin(y), t[1] + d * Math.sin(p), t[2] + d * Math.cos(p) * Math.cos(y)]), target: W0(t), fov: 30 }; };
  return glide([P([0.004, 1.075, 0.02], 2.46, 27, 19), P([0.003, 1.105, 0.015], 2.47, 23, 13), P([0, 1.14, 0.005], 2.49, 19, 6), P([0, 1.172, 0], 2.51, 16.4, 0), P([0, 1.175, 0], 2.49, 16.1, -1.2)],
    { a: w.start, e: w.end + 8, settle: { k: 3, f: wAt("actually", w.start) + 4 }, v0: 0.5, ramp: [0.35, 0.5] });
};
export const ST = {
  id: "envelopes", origin: O, get from() { return WIN().envelopes.start - 8; }, get to() { return WIN().envelopes.end + 8; },
  light: { target: [0, 1.1, -0.1], shadowBox: 1.5, keyI: 2.6, keyColor: "#FFD29C", fillI: 0.42, rimI: 0.7, key: [-5, 3.4, 3.2] },
  shots, Scene, sfx: () => [cueAt("f45_set", plateLand(), 14, 0.2), ...[0, 1, 4].map((k) => { const l = packs().filter((q) => q.k === k).pop(); return cueAt("thud", Math.ceil(l.land), 10, k === 0 ? 0.16 : 0.1); })],
};
