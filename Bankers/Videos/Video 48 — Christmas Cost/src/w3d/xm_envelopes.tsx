// @ts-nocheck
// ★ V48 builder C — ENVELOPES: "It's a weighted basket. Each item counts by how much households actually spend on it."
//   A kitchen island in the last sun of the day: an oval willow basket lined with a gingham cloth. The enamel plate WEIGHTED BASKET drops onto
//   its rim on "basket."; from "Each" on, household money in kraft cash envelopes falls in, one spending item after another, each stack topped
//   by its card: GROCERIES, GAS, HOTELS, FLIGHTS, GIFTS. THE STACKS ARE THE BLS WEIGHTS: one envelope = 0.1 of relative importance, so
//   82 / 40 / 13 / 11 / 5 envelopes of one thickness (8.2 : 4.0 : 1.3 : 1.1 : 0.5). Words only, no numbers. One glide, no cut.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { C48Redraw, T, TN, TP, S, PH, GL, BRASS, STEEL, rb, boxes, cyl, lathe, tube, at, merge, mat4, M, Inst, Garland, Bauble, Blob, wicker, say, grainPx, snowM, Env, Spot, Fir } from "./c48_kit";

const O = [2000, 0, 800], IT = 0.92, W0 = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const NAVY = "#0B1F3A", BH = 0.165, LIN = IT + BH - 0.004;   // the island's top; the basket's height; the cloth's top surface inside it
export const ENV_T = 0.0035, G = 9.81 / 900;                  // one envelope's thickness; gravity in m/frame²
export const ITEMS = [
  { id: "GROCERIES", n: 82, x: -0.2015 }, { id: "GAS", n: 40, x: -0.1005 }, { id: "HOTELS", n: 13, x: 0.0055 }, { id: "FLIGHTS", n: 11, x: 0.1265 }, { id: "GIFTS", n: 5, x: 0.2355 },
];
const plateLand = () => wAt("basket.", WIN().envelopes.start) + 1;
/** the packs: ten envelopes at a time (the last pack of a stack is the remainder and carries the card); land = the frame it comes to rest */
export const packs = () => {
  const s = WIN().envelopes.start, t = [wAt("each", s) + 1, wAt("by", s), wAt("much", s), wAt("households", s) + 3, wAt("actually", s) + 1], out = [];
  ITEMS.forEach((it, k) => { let done = 0, i = 0; while (done < it.n) { const n = Math.min(10, it.n - done); out.push({ k, i, n, y: LIN + done * ENV_T, land: t[k] + i * 2.2, last: done + n >= it.n }); done += n; i++; } });
  return out;
};

// ── the money envelopes ─────────────────────────────────────────────────────────────────────────────────────────────────────
const kraftTex = () => { const t = canvasTex("c48_kraft", 1024, 1024, (c, w, h) => { c.fillStyle = "#C99F6C"; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.strokeStyle = rnd(i) < 0.5 ? `rgba(120,78,38,${0.16 * rnd(i * 3)})` : `rgba(240,212,166,${0.2 * rnd(i * 5)})`; c.lineWidth = 1 + rnd(i * 2); const x = rnd(i * 1.7) * w, y = rnd(i * 2.9) * h, a = rnd(i * 7) * 3.14; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 * Math.cos(a), y + 10 * Math.sin(a)); c.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 7); return t; };
const noteTex = () => { const t = canvasTex("c48_notes", 256, 256, (c, w, h) => { c.fillStyle = "#B9C4A6"; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? "#8FA07C" : "#DDE3CF"; c.fillRect(0, i * 6.4, w, 2 + 2 * rnd(i)); } grainPx(c, w, h, 4, 900, 0.12); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); return t; };
const labT = (s) => canvasTex("c48_lab_" + s, Math.round(labW(s) * 14000), 588, (c, w, h) => { c.fillStyle = "#F5F0E4"; c.fillRect(0, 0, w, h); grainPx(c, w, h, s.length, 2500, 0.05); c.strokeStyle = "#B3202C"; c.lineWidth = 9; c.strokeRect(24, 24, w - 48, h - 48); say(c, s, w / 2, 424, 366, { w: 800, color: NAVY, track: 6, maxW: w - 110 }); });
export const labW = (s) => ({ GROCERIES: 0.158, GAS: 0.082, HOTELS: 0.116, FLIGHTS: 0.116, GIFTS: 0.088 }[s]);
const Pack = ({ p, f, M0 }) => {
  const L = useMemo(() => { const e = [], n = [], col = []; for (let i = 0; i < p.n; i++) { const q = p.k * 97 + p.i * 13 + i, x = 0.0022 * (rnd(q) - 0.5), z = 0.004 * (rnd(q * 3) - 0.5), a = 0.022 * (rnd(q * 7) - 0.5), y = (i + 0.5) * ENV_T; e.push(mat4([x, y, z], [0, a, 0])); n.push(mat4([x, y, z + 0.0095 + 0.003 * rnd(q * 5)], [0, a, 0])); col.push(["#FFFFFF", "#EFE4D4", "#F8EBDA", "#E6D8C4"][Math.floor(rnd(q * 9) * 4)]); } return { e, n, col }; }, []);
  const dt = Math.max(0, p.land - f), h = 0.5 * G * dt * dt, y = p.y + h; if (y > 2.25) return null;
  const it = ITEMS[p.k], s = dt > 0 ? Math.min(1, dt / 10) : 0, q = p.k * 5 + p.i, lw = labW(it.id);
  return <group position={[it.x, y, 0]} rotation={[0.16 * s * (rnd(q) - 0.5), 0.5 * s * (rnd(q * 3) - 0.5), 0.12 * s * (rnd(q * 5) - 0.5)]}>
    <Inst g={rb(0.088, 0.0033, 0.165, 0.0009)} m={M0.kraft} list={L.e} colors={L.col} /><Inst g={rb(0.070, 0.0017, 0.152, 0.0004)} m={M0.note} list={L.n} />
    {p.last && <group position={[0, p.n * ENV_T, 0.055]}>
      <group rotation={[-0.3, 0, 0]}><mesh geometry={rb(lw, 0.042, 0.0008, 0.0002)} material={S("#EFE8D8", 0.9)} position={[0, 0.021, 0]} /><mesh material={M0.lab[p.k]} position={[0, 0.021, 0.0007]}><planeGeometry args={[lw, 0.042]} /></mesh></group>
      <mesh geometry={rb(lw, 0.042, 0.0008, 0.0002)} material={S("#EFE8D8", 0.9)} position={[0, 0.0201, -0.0186]} rotation={[0.3, 0, 0]} />
    </group>}
  </group>;
};

// ── the basket, its cloth and its plate ──────────────────────────────────────────────────────────────────────────────────────
const A = 0.292, B = 0.196, FL = 1.085;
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
const skyT = () => canvasTex("c48_ksky", 2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#4E77B4"); g.addColorStop(0.28, "#A9AFCB"); g.addColorStop(0.42, "#F2BE92"); g.addColorStop(0.6, "#FFD48F"); g.addColorStop(1, "#FFE9C8"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const x = rnd(i * 3) * w, y = 120 + 430 * rnd(i * 5), W = 120 + 380 * rnd(i * 7), q = c.createRadialGradient(0, 0, 0, 0, 0, W); q.addColorStop(0, `rgba(255,${190 + 40 * rnd(i)},${150 + 60 * rnd(i * 2)},0.22)`); q.addColorStop(1, "rgba(255,200,160,0)"); c.save(); c.translate(x, y); c.scale(1, 0.12); c.fillStyle = q; c.fillRect(-W, -W, 2 * W, 2 * W); c.restore(); }
  const ridge = (y0, a, col, s, k) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 7) c.lineTo(x, y0 + a * Math.sin(x / 260 + s) + a * 0.4 * Math.sin(x / 90 + s * 2) - (Math.round(x / 7) % 2 ? k * (0.5 + 0.5 * rnd(x + s)) : 0)); c.lineTo(w, h); c.fill(); }; ridge(618, 12, "#B99AA6", 1, 0); ridge(640, 7, "#5A6C94", 3, 22); ridge(664, 5, "#F2D9C4", 6, 0); });
const ZB = -2.0;
const Room = () => {
  const g = useMemo(() => {
    const x0 = -0.5, x1 = 0.5, y0 = 1.1, y1 = 2.2, z = ZB + 0.03, fr = []; for (const [x, w] of [[x0, 0.055], [0, 0.03], [x1, 0.055]]) fr.push([x, (y0 + y1) / 2, z, w, y1 - y0, 0.06]); for (const [y, h] of [[y0, 0.06], [1.62, 0.03], [y1, 0.06]]) fr.push([0, y, z, 1.0, h, 0.056]);
    fr.push([0, y0 - 0.045, z + 0.06, 1.2, 0.034, 0.18]); for (const s of [-1, 1]) fr.push([s * 0.565, 1.67, z, 0.09, 1.2, 0.05]);
    const cab = [], pan = [], kn = []; for (let i = -5; i <= 5; i++) { const x = i * 0.46; cab.push([x, 0.49, -1.415, 0.445, 0.74, 0.022]); pan.push([x, 0.47, -1.402, 0.30, 0.54, 0.012]); kn.push(mat4([x + (i % 2 ? 0.17 : -0.17), 0.74, -1.386])); } cab.push([0, 0.385, -1.71, 5.2, 0.71, 0.56], [0, 0.485, -1.44, 5.2, 0.80, 0.016]);
    const sh = []; for (const s of [-1, 1]) for (const y of [1.42, 1.78]) { sh.push([s * 1.22, y, ZB + 0.12, 1.1, 0.03, 0.22]); for (const q of [-0.4, 0.4]) sh.push([s * 1.22 + q, y - 0.06, ZB + 0.06, 0.02, 0.1, 0.1]); }
    return { frame: boxes(fr, 0.004), cab: boxes(cab, 0.003), pan: boxes(pan, 0.002), kn, sh: boxes(sh, 0.003), top: boxes([[-1.45, 0.905, -1.69, 2.3, 0.035, 0.64], [1.45, 0.905, -1.69, 2.3, 0.035, 0.64], [0, 0.905, -1.42, 0.62, 0.035, 0.1], [0, 0.905, -1.96, 0.62, 0.035, 0.1]], 0.004), sink: boxes([[0, 0.76, -1.69, 0.6, 0.01, 0.44], [0, 0.84, -1.9, 0.6, 0.17, 0.01], [-0.3, 0.84, -1.69, 0.01, 0.17, 0.44], [0.3, 0.84, -1.69, 0.01, 0.17, 0.44]]),
      wall: boxes([[-1.6, 1.35, ZB - 0.05, 2.1, 2.7, 0.1], [1.6, 1.35, ZB - 0.05, 2.1, 2.7, 0.1], [0, 0.54, ZB - 0.05, 1.12, 1.08, 0.1], [0, 2.48, ZB - 0.05, 1.12, 0.5, 0.1]]), side: boxes([[-2.7, 1.35, 0.2, 0.1, 2.7, 4.5], [2.7, 1.35, 0.2, 0.1, 2.7, 4.5]]), floor: boxes([[0, -0.02, 0.2, 5.4, 0.04, 4.5]]) };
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
    {[["-1", -0.92, 0], ["-1", -0.76, 1], ["1", 0.78, 2], ["1", 0.94, 3]].map(([k, x, i]) => <M key={x} g={jg} m={jm[i]} p={[x, 0.9235, -1.82]} />)}{[[-0.86, 4], [0.9, 5]].map(([x, i]) => <M key={x} g={jg} m={jm[i]} p={[x, 1.436, -1.86]} />)}
    {[[-1.12, 0], [-1.38, 1], [1.16, 2], [1.42, 3]].map(([x, i]) => <M key={x} g={pl} m={i % 2 ? PH("#1F4E8C", { roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }) : PH("#F7F5EF", { roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide })} p={[x, 1.555, -1.935]} r={[Math.PI / 2 - 0.16, 0, 0]} />)}
    <Garland pts={[[-0.56, 1.10, ZB + 0.12], [-0.25, 1.115, ZB + 0.13], [0, 1.11, ZB + 0.12], [0.25, 1.115, ZB + 0.13], [0.56, 1.10, ZB + 0.12]]} r={0.05} n={3000} lights={14} berries={16} seed={51} />
    <Bauble p={[0, 1.94, ZB + 0.09]} r={0.036} color="#A81522" /><M g={cyl(0.0012, 0.0012, 0.19, 6)} m={S("#E9D9A6", 0.6)} p={[0, 2.08, ZB + 0.09]} />
    <mesh position={[0, 2.6, -14]} userData={{ noShadow: true }}><planeGeometry args={[13, 6.5]} /><meshBasicMaterial map={skyT()} fog={false} /></mesh>
    <M g={useMemo(() => boxes([[0, 0.55, -7, 14, 0.1, 9.6]]), [])} m={snowM(1.6, "#F3E3D4")} ns receiveShadow />{[[-1.05, -4.2, 2.0], [0.95, -4.8, 2.5], [-0.35, -7.5, 2.6], [1.9, -6.5, 2.8], [-2.3, -6.4, 3]].map(([x, z, h], i) => <Fir key={i} p={[x, 0.6, z]} h={h} seed={i + 11} />)}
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
  const M0 = useMemo(() => ({ kraft: TP(kraftTex(), "rough_linen", 0.2, { rough: 0.9, ns: 0.2, env: 0.5 }), note: new THREE.MeshStandardMaterial({ map: noteTex(), roughness: 0.9 }), lab: ITEMS.map((i) => new THREE.MeshStandardMaterial({ map: labT(i.id), roughness: 0.85, envMapIntensity: 0.6 })) }), []);
  const P = useMemo(packs, []);
  return <group>
    <C48Redraw /><Env k={0.38} /><Room /><Island /><Basket /><Plate f={f} />{P.map((p, i) => <Pack key={i} p={p} f={f} M0={M0} />)}
    {on && <Spot p={[-1.5, 2.5, 1.5]} to={[0, 1.15, 0]} i={9} color="#FFE3BC" angle={0.32} pen={0.9} />}
    {on && <pointLight position={[0, 2.25, -1.2]} intensity={1.8} distance={4} decay={2} color="#FFC98A" />}
  </group>;
};
const shots = () => {
  const w = WIN().envelopes, P = (t, d, pd, yd) => { const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180; return { pos: W0([t[0] + d * Math.cos(p) * Math.sin(y), t[1] + d * Math.sin(p), t[2] + d * Math.cos(p) * Math.cos(y)]), target: W0(t), fov: 30 }; };
  return glide([P([0.004, 1.065, 0.02], 2.38, 27, 19), P([0.003, 1.088, 0.015], 2.38, 22.5, 13), P([0, 1.115, 0.005], 2.385, 17, 6), P([0, 1.14, 0], 2.39, 13.4, 0), P([0, 1.142, 0], 2.37, 13.1, -1.2)],
    { a: w.start, e: w.end + 8, settle: { k: 3, f: wAt("actually", w.start) + 4 }, v0: 0.5, ramp: [0.35, 0.5] });
};
export const ST = {
  id: "envelopes", origin: O, get from() { return WIN().envelopes.start - 8; }, get to() { return WIN().envelopes.end + 8; },
  light: { target: [0, 1.1, -0.1], shadowBox: 1.5, keyI: 2.6, keyColor: "#FFBE7A", fillI: 0.42, rimI: 0.7, key: [-5, 3.4, 3.2] },
  shots, Scene, sfx: () => [cueAt("f45_set", plateLand(), 14, 0.2), ...[0, 1, 4].map((k) => { const l = packs().filter((q) => q.k === k).pop(); return cueAt("thud", Math.ceil(l.land), 10, k === 0 ? 0.16 : 0.1); })],
};
