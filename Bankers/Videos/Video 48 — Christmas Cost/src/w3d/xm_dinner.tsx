// @ts-nocheck
// ★ V48 builder C — DINNER: "Food for hosting, 3%."  The family table on a winter night: white linen, china, a glazed ham with its slices and
//   orange, beans, mashed potatoes, rolls, burning candles, a snowy window with a garland behind. At the cut the cream place card (FOOD) fills
//   the spot of the shop's price tag; as the glide draws back the last dish, an iron skillet of roast potatoes, comes in by its handle (the
//   held end stays outside the frame) and is set down on its wooden trivet; +3% is inked on the card on "3%.".
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { C48Redraw, T, TN, S, GL, BRASS, rb, boxes, cyl, lathe, at, merge, M, Garland, Candle, Halos, Blob, say, grainPx, sm, snowM, Env, Spot, mat4, Fir } from "./c48_kit";
import { Ham, Skillet, Trivet, Beans, Mash, Rolls, Plate, Napkin } from "./c48_food";
import { Snow } from "./c48_snow";

const O = [2000, 0, 400], TY = 0.76, W0 = (p) => [p[0] + O[0], p[1] + O[1] + TY, p[2] + O[2]];   // W0 takes table-top coordinates
const NAVY = "#0B1F3A";
export const CARD = { w: 0.105, h: 0.0925, tilt: 0.16 };
const t3 = () => wAt("3%.", WIN().dinner.start);
const cardTex = (fig) => canvasTex("c48_card" + (fig ? "F" : ""), 2048, 1804, (c, w, h) => { c.fillStyle = "#F5F0E4"; c.fillRect(0, 0, w, h); grainPx(c, w, h, 11, 8000, 0.05); c.strokeStyle = "#B3202C"; c.lineWidth = 16; c.strokeRect(70, 70, w - 140, h - 140); say(c, "FOOD", w / 2, 590, 430, { w: 800, color: NAVY, track: 26 }); if (fig) say(c, "+3%", w / 2, 1424, 860, { w: 900, color: NAVY, maxW: 1780 }); });
const Card = ({ f }) => {
  const m = useMemo(() => { const e = S("#EDE6D6", 0.9), t = new THREE.MeshStandardMaterial({ map: cardTex(false), roughness: 0.85, envMapIntensity: 0.6 }); return { e, box: [e, e, e, e, t, e], fig: new THREE.MeshStandardMaterial({ map: cardTex(true), roughness: 0.85, envMapIntensity: 0.6 }) }; }, []);
  // the ink: written left to right over the four frames up to the word, whole on its first frame
  const n = Math.max(0, Math.min(1, (f - (t3() - 4)) / 4)), W = CARD.w, H = CARD.h;
  const g = useMemo(() => { const q = new THREE.PlaneGeometry(Math.max(0.0001, W * n), H); const u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * n); return q; }, [n]);
  return <group>
    <group rotation={[-CARD.tilt, 0, 0]}><mesh geometry={rbx(W, H, 0.0009)} material={m.box} position={[0, H / 2, 0]} />
      {n > 0 && <mesh geometry={g} material={m.fig} position={[-W / 2 + (W * n) / 2, H / 2, 0.0009]} userData={{ noShadow: true }} receiveShadow />}</group>
    <group position={[0, 0, -2 * H * Math.sin(CARD.tilt)]} rotation={[CARD.tilt, 0, 0]}><mesh geometry={rbx(W, H, 0.0009)} material={m.e} position={[0, H / 2, 0]} /></group>
    <Blob p={[0, 0.0006, -0.012]} w={0.15} d={0.075} k={0.45} />
  </group>;
};
const _r = new Map(); const rbx = (w, h, d) => { const k = w + "|" + h; if (!_r.has(k)) _r.set(k, new THREE.BoxGeometry(w, h, d)); return _r.get(k); };

// ── the view through the window: snow-laden firs, a neighbour's house with lit windows, dusk-blue sky ─────────────────────────
const viewTex = () => canvasTex("c48_dview", 2048, 1536, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#050F24"); g.addColorStop(0.45, "#0E2548"); g.addColorStop(0.62, "#24487C"); g.addColorStop(0.64, "#7F9AC2"); g.addColorStop(1, "#A9BCDA"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const fir = (x, y, H, s, d) => { c.fillStyle = "#2A1E18"; c.fillRect(x - H * 0.02, y - H * 0.1, H * 0.04, H * 0.12); for (let l = 0; l < 9; l++) { const yy = y - H * 0.08 - l * H * 0.1, W = H * 0.27 * (1 - l / 9.6); for (const [col, o, k] of [[d ? "#1A3550" : "#12302E", 0, 1], ["#DCE7F6", -H * 0.018, 0.86]]) { c.fillStyle = col; c.beginPath(); c.moveTo(x, yy - H * 0.15 + o); for (let i = 0; i <= 14; i++) { const u = i / 14 * 2 - 1; c.lineTo(x + u * W * k, yy + (Math.abs(u) * H * 0.035) + (i % 2 ? -H * 0.02 : H * 0.008) * (k === 1 ? 1 : 1.6) + o - (k === 1 ? 0 : H * 0.022)); } c.closePath(); c.globalAlpha = k === 1 ? 1 : 0.78; c.fill(); c.globalAlpha = 1; } } };
  for (let i = 0; i < 26; i++) fir(rnd(i * 3.1) * w, 985 + 20 * rnd(i), 240 + 170 * rnd(i * 5), i, true);
  const house = (x, y, W, H, col) => { c.fillStyle = col; c.fillRect(x, y - H, W, H); c.strokeStyle = "rgba(0,0,0,0.18)"; c.lineWidth = 2; for (let k = 0; k < H; k += 12) { c.beginPath(); c.moveTo(x, y - k); c.lineTo(x + W, y - k); c.stroke(); } c.fillStyle = "#E6EEF9"; c.beginPath(); c.moveTo(x - 30, y - H + 6); c.lineTo(x + W * 0.5, y - H - W * 0.36); c.lineTo(x + W + 30, y - H + 6); c.fill(); c.fillStyle = "#7E2E2A"; c.fillRect(x + W * 0.72, y - H - W * 0.34, 34, 90); c.fillStyle = "#E6EEF9"; c.fillRect(x + W * 0.72 - 4, y - H - W * 0.35, 42, 14);
    for (const [u, v] of [[0.14, 0.62], [0.42, 0.62], [0.72, 0.62], [0.14, 0.16], [0.72, 0.16]]) { const X = x + W * u, Y = y - H * v - 70; c.fillStyle = "#F4F4F0"; c.fillRect(X - 6, Y - 6, 64, 82); const q = c.createLinearGradient(X, Y, X, Y + 70); q.addColorStop(0, "#FFD68C"); q.addColorStop(1, "#E89A44"); c.fillStyle = q; c.fillRect(X, Y, 52, 70); c.fillStyle = "#F4F4F0"; c.fillRect(X + 24, Y, 4, 70); c.fillRect(X, Y + 32, 52, 4); } c.fillStyle = "#8E1E28"; c.fillRect(x + W * 0.43, y - 118, 58, 118); };
  house(1120, 1040, 330, 215, "#3C5678"); house(480, 1030, 290, 190, "#5E3E36");
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(120,150,200,${0.10 * rnd(i)})`; c.fillRect(rnd(i * 1.9) * w, 1060 + rnd(i * 3.7) * 470, 60 + 200 * rnd(i * 2), 3 + 8 * rnd(i * 5)); }
});
const drape = (x0, x1, y0, y1, amp, n, seed) => { const nx = 90, ny = 14, P = [], U = [], I = []; for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const u = i / nx, v = j / ny, z = amp * Math.sin(u * n * 6.283 + 0.6 * Math.sin(v * 3 + seed)) * (0.75 + 0.25 * v) + amp * 0.35 * Math.sin(u * n * 12.9 + seed); P.push(x0 + (x1 - x0) * u, y1 - (y1 - y0) * v, z); U.push(u * (x1 - x0) * 1.7, v * (y1 - y0)); if (i < nx && j < ny) { const k = i * (ny + 1) + j; I.push(k, k + 1, k + ny + 1, k + 1, k + ny + 2, k + ny + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const ZW = -2.6;
const Room = ({ f }) => {
  const G = useMemo(() => {
    const x0 = -0.56, x1 = 0.56, y0 = 0.86, y1 = 2.15, fr = [], v = [[x0, 0.06], [-0.187, 0.024], [0.187, 0.024], [x1, 0.06]];
    for (const [x, w] of v) fr.push([x, (y0 + y1) / 2, ZW + 0.03, w, y1 - y0, 0.06]); for (const [y, h] of [[y0, 0.07], [1.29, 0.024], [1.72, 0.024], [y1, 0.07]]) fr.push([0, y, ZW + 0.03, x1 - x0, h, 0.056]);
    fr.push([0, y0 - 0.045, ZW + 0.08, 1.36, 0.035, 0.2], [0, y0 - 0.09, ZW + 0.03, 1.26, 0.06, 0.05]); for (const s of [-1, 1]) fr.push([s * 0.63, (y0 + y1) / 2, ZW + 0.025, 0.1, y1 - y0 + 0.14, 0.05]);
    const wain = [[0, 0.40, ZW + 0.01, 5, 0.8, 0.02], [0, 0.815, ZW + 0.025, 5, 0.035, 0.06], [0, 0.08, ZW + 0.03, 5, 0.16, 0.05]]; for (let i = -6; i <= 6; i++) wain.push([i * 0.42, 0.45, ZW + 0.024, 0.32, 0.5, 0.014]);
    return { frame: boxes(fr, 0.004), wain: boxes(wain.filter((b) => !(b[1] === 0.815)).concat([[0, 0.79, ZW + 0.025, 5, 0.03, 0.06]]), 0.003), wall: boxes([[-1.55, 1.75, ZW - 0.05, 1.9, 1.9, 0.1], [1.55, 1.75, ZW - 0.05, 1.9, 1.9, 0.1], [0, 2.46, ZW - 0.05, 1.3, 0.55, 0.1], [0, 0.42, ZW - 0.05, 1.3, 0.84, 0.1]]), side: boxes([[-2.5, 1.35, -0.6, 0.1, 2.7, 4.1], [2.5, 1.35, -0.6, 0.1, 2.7, 4.1]]),
      floor: boxes([[0, -0.02, -0.6, 5, 0.04, 4.1]]), yard: boxes([[0, 0.05, -4.2, 5, 0.1, 2.6]]), cl: drape(-1.04, -0.6, 0.02, 2.36, 0.026, 7, 1), cr: drape(0.6, 1.04, 0.02, 2.36, 0.026, 7, 4) };
  }, []);
  const vm = useMemo(() => new THREE.MeshBasicMaterial({ map: viewTex(), fog: false, color: "#D5DDEC" }), []);
  const paint = TN("white_oak_veneer", 0.6, "#E9E4D8", { rough: 0.6, ns: 0.25, env: 0.6 });
  return <group>
    <M g={G.wall} m={TN("floral_jacquard", 0.6, "#3F64A0", { rough: 1, ns: 1.1 })} ns receiveShadow /><M g={G.side} m={TN("floral_jacquard", 0.6, "#3F64A0", { rough: 1, ns: 1.1 })} ns /><M g={G.floor} m={T("herringbone_parquet", 1.4, { color: "#B98F68" })} />
    <M g={G.wain} m={paint} ns receiveShadow /><M g={G.frame} m={paint} ns receiveShadow />
    <mesh position={[0, 1.55, -5.2]} material={vm} userData={{ noShadow: true }}><planeGeometry args={[3.6, 2.7]} /></mesh>
    <M g={G.yard} m={snowM(0.7, "#B9CBE6")} />{[[-0.62, -4.1, 2.1], [0.16, -4.5, 2.35], [0.72, -4.0, 1.75], [-1.2, -4.6, 2.5], [1.35, -4.7, 2.4]].map(([x, z, h], i) => <Fir key={i} p={[x, 0.12, z]} h={h} seed={i + 1} />)}
    {[G.cl, G.cr].map((g, i) => <M key={i} g={g} m={TN("velour_velvet", 0.4, "#7E1A26", { rough: 1, ns: 0.5, env: 0.5, extra: { side: THREE.DoubleSide } })} p={[0, 0, ZW + 0.13]} />)}
    <M g={cyl(0.013, 0.013, 2.3, 20)} m={BRASS()} p={[0, 2.38, ZW + 0.13]} r={[0, 0, Math.PI / 2]} />
    <group position={[0, 0, 0]}><Garland pts={[[-0.62, 0.86, ZW + 0.13], [-0.3, 0.875, ZW + 0.14], [0, 0.87, ZW + 0.13], [0.3, 0.875, ZW + 0.14], [0.62, 0.86, ZW + 0.13]]} r={0.05} n={3400} lights={16} berries={16} seed={31} /></group>
    <Snow f={f} box={{ c: [0, 1.5, -3.8], s: [3, 2.4, 1.8] }} n={1100} size={0.028} opacity={0.85} speed={0.4} />
  </group>;
};
/** a dining chair seen across the table: turned posts, a padded velvet back with brass studs */
const Chair = ({ p, ry = 0 }) => {
  const G = useMemo(() => ({ wood: merge([...[-1, 1].map((s) => at(lathe([[0.017, 0], [0.019, 0.3], [0.016, 0.42], [0.02, 0.44], [0.017, 0.5], [0.0155, 0.9], [0.021, 0.93], [0.014, 0.97], [0.019, 0.985], [0.0001, 1.0]], 24), [s * 0.205, 0, 0])), at(rb(0.41, 0.045, 0.026, 0.008), [0, 0.925, 0]), at(rb(0.41, 0.035, 0.026, 0.008), [0, 0.56, 0]), at(rb(0.44, 0.05, 0.42, 0.01), [0, 0.44, 0.21]), ...[-1, 1].map((s) => at(cyl(0.017, 0.013, 0.42, 20), [s * 0.195, 0.21, 0.39]))]), pad: rb(0.36, 0.32, 0.05, 0.02, 4), seat: rb(0.42, 0.06, 0.4, 0.025, 4), st: (() => { const l = []; for (let i = 0; i <= 14; i++) for (const y of [-0.145, 0.145]) l.push(mat4([-0.165 + 0.33 * i / 14, 0.742 + y, 0.0255])); for (let i = 1; i < 12; i++) for (const x of [-0.165, 0.165]) l.push(mat4([x, 0.597 + 0.29 * i / 12, 0.0255])); return l; })() }), []);
  const vel = TN("quatrefoil_jacquard_fabric", 0.25, "#24508F", { rough: 1, ns: 1, env: 0.6 });
  return <group position={p} rotation={[0, ry, 0]}><M g={G.wood} m={T("smoked_walnut_veneer", 0.6, { color: "#9A7050", rough: 0.6 })} /><M g={G.pad} m={vel} p={[0, 0.742, 0]} /><M g={G.seat} m={vel} p={[0, 0.485, 0.21]} /><Inst2 g={studG()} list={G.st} /></group>;
};
import { Inst } from "./c48_kit";
const Inst2 = ({ g, list }) => <Inst g={g} m={BRASS()} list={list} />;
let _s = null; const studG = () => (_s ??= new THREE.SphereGeometry(0.0055, 12, 8));
const Stick = ({ p, f, seed, h = 0.105 }) => <group position={p}>
  <M g={sticks()} m={BRASS()} /><Candle p={[0, 0.0915, 0]} h={h} f={f} seed={seed} /><Blob p={[0, 0.0008, 0]} w={0.13} k={0.5} />
  <Halos list={useMemo(() => [mat4([0, 0.0915 + h + 0.02, 0])], [])} size={0.2} color="#FF9E48" k={0.55} /></group>;
let _st = null; const sticks = () => (_st ??= lathe([[0, 0], [0.041, 0], [0.043, 0.004], [0.036, 0.009], [0.014, 0.014], [0.009, 0.024], [0.014, 0.032], [0.0085, 0.042], [0.0075, 0.058], [0.0125, 0.066], [0.0145, 0.076], [0.0155, 0.092], [0.0165, 0.093], [0.0125, 0.0935], [0.0115, 0.0885], [0, 0.0885]], 56));

// the skillet's way in: across from the right, then down; at rest on the trivet at `land`; the held handle end is never in frame
export const SK = { x: 0.128, y: 0.0112, z: -0.205 };
export const skPose = (f) => { const w = WIN().dinner, L = w.end - w.start, a = w.start - 10, land = w.start + Math.round(L * 0.5), t = Math.max(0, Math.min(1, (f - a) / (land - a))), x = sm(Math.min(1, t * 1.18)), y = 1 - Math.pow(sm(t), 1.25); return { p: [SK.x + 0.26 * (1 - x), SK.y + 0.15 * y, SK.z + 0.05 * (1 - x)], r: [0, -0.16, 0.07 * y], h: 0.15 * y, land }; };
const Scene = ({ f }) => {
  const w = WIN().dinner, on = f >= w.start - 8 && f <= w.end + 8, k = skPose(f);
  const cloth = useMemo(() => boxes([[0, -0.004, -0.42, 1.9, 0.008, 1.62], [0, -0.16, 0.386, 1.9, 0.32, 0.008], [0, -0.16, -1.226, 1.9, 0.32, 0.008]], 0.003), []);
  const table = useMemo(() => merge([at(rb(1.8, 0.035, 1.55, 0.008), [0, -0.0265, -0.42]), ...[[-0.8, 0.25], [0.8, 0.25], [-0.8, -1.1], [0.8, -1.1]].map(([x, z]) => at(cyl(0.04, 0.028, 0.72, 28), [x, -0.4, z]))]), []);
  return <group>
    <C48Redraw /><Env k={0.3} /><Room f={f} />
    {[[-0.33, 0.05], [0.33, -0.05]].map(([x, r], i) => <Chair key={i} p={[x, 0, -1.42]} ry={r} />)}
    <group position={[0, TY, 0]}>
      <M g={cloth} m={TN("quatrefoil_jacquard_fabric", 0.3, "#E4DED2", { rough: 1, ns: 1.6, env: 0.55 })} /><M g={table} m={T("smoked_walnut_veneer", 0.8, { color: "#9A7050" })} />
      <Card f={f} />
      <Plate p={[0, 0, 0.17]} /><Napkin p={[0, 0.0075, 0.165]} ry={0.12} />
      <Ham p={[0, 0, -0.475]} ry={0.62} />
      <Beans p={[-0.138, 0, -0.2]} r={0.072} /><Trivet p={[SK.x, 0, SK.z]} /><Skillet p={k.p} r={k.r} /><Blob p={[k.p[0], 0.0008, k.p[2]]} w={0.23} k={0.55 * Math.max(0, 1 - k.h / 0.09)} />
      {[-1, 1].map((s) => <Stick key={s} p={[s * 0.19, 0, -0.70]} f={f} seed={s + 2} />)}
      <Rolls p={[-0.33, 0, -0.62]} /><Mash p={[0.335, 0, -0.60]} />
      <Garland pts={[[-0.75, 0.028, -0.86], [-0.35, 0.03, -0.85], [0, 0.034, -0.87], [0.35, 0.03, -0.85], [0.75, 0.028, -0.86]]} r={0.042} n={3000} lights={14} berries={20} seed={41} />
      {[-0.33, 0.33].map((x) => <group key={x}><Plate p={[x, 0, -1.05]} /><Napkin p={[x, 0.0075, -1.05]} ry={0.2} color="#7E1A26" /></group>)}
    </group>
    {on && <Spot p={[-0.75, TY + 1.15, 0.35]} to={[0.02, TY, -0.4]} i={7} color="#FFD6A4" angle={0.62} cast />}
    {on && <pointLight position={[0, TY + 0.34, -0.66]} intensity={0.42} distance={2.6} decay={2} color="#FFA95C" />}
    {on && <pointLight position={[0.5, 2.1, -1.7]} intensity={2.4} distance={4.5} decay={2} color="#FFCB92" />}
  </group>;
};
const shots = () => {
  const w = WIN().dinner, L = w.end - w.start, P = (t, d, pd, yd) => { const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180; return W0([t[0] + d * Math.cos(p) * Math.sin(y), t[1] + d * Math.sin(p), t[2] + d * Math.cos(p) * Math.cos(y)]); };
  const a = [0, 0.044, -0.01], b = [0.002, 0.060, -0.02], c = [0, 0.0775, -0.02], d = [0, 0.078, -0.02];
  return glide([
    { pos: P(a, 0.55, 12, 4), target: W0(a), fov: 38 }, { pos: P(b, 0.67, 13.2, 2.2), target: W0(b), fov: 38 },
    { pos: P(c, 0.785, 14.2, 0.2), target: W0(c), fov: 38 }, { pos: P(d, 0.80, 14.4, -0.4), target: W0(d), fov: 38 },
  ], { a: w.start, e: w.end + 8, settle: { k: 2, f: w.start + Math.round(L * 0.72) }, v0: 0.5, ramp: [0.45, 0.55] });
};
export const ST = {
  id: "dinner", origin: O, get from() { return WIN().dinner.start - 8; }, get to() { return WIN().dinner.end + 8; },
  light: { target: [0, 0.9, -0.4], shadowBox: 1.5, keyI: 0.55, fillI: 0.3, rimI: 0.5, key: [-3, 4, 3] },
  shots, Scene, sfx: () => [cueAt("f45_set", skPose(0).land, 14, 0.4)],
};
