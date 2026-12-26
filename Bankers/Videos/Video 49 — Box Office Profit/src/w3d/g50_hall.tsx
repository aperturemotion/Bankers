// @ts-nocheck
// ★ V49 build 2, builder G — THE PALACE LOBBY itself: ivory marble, two gallery fronts carved with acanthus scrolls and film reels in laurel, giant green
//   columns with gilt capitals, balusters, doors to the auditoriums, show cards in gilt frames, sconces, floor and carpet; and the two figures that belong
//   to the building: BREAK-EVEN $2.5B on the upper gallery's front, BREAK-EVEN $1B–$1.5B on the lower one (its lamps come on with the words).
import React, { useMemo } from "react";
import * as THREE from "three";
import { TP, FIG } from "./c48_kit";
import { T, TN, S, PH, rb, boxUV, at, merge, mat4, M, Inst, say, memo, latheS, taper, rnd, canvasTex, v3, relief, IVORY, GREENM, BRONZE, BRASS, GILT, OAK, sweep, face, carved, words, shaft, capital, pedestal, Many, Bag } from "./g50_kit";
import { HALL, Y, COL, T as clock } from "./g50_lay";
import { Drape } from "./g50_drape";
const ZF = HALL.zf, X = HALL.x, H2 = 2.0;
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
const lineM = () => memo("g50line", () => BRASS(0.22).clone());

// ── a gallery front, 2 m high: polished line, egg and dart, beads, the scroll frieze, a cornice, balusters between rosette pedestals, the rail ─────
const OVO = [[0.030, 0], [0.055, 0.012], [0.105, 0.06], [0.128, 0.115], [0.128, 0.150]];
const front = (add, L, { sign = false } = {}) => {
  add(IVORY(1.7), at(boxUV(rb(L, H2 - 0.02, 0.30, 0.004)), [L / 2, H2 / 2, -0.115]));
  add(lineM(), sweep([[0.02, 0], [0.155, 0], [0.155, 0.055], [0.03, 0.062]], 0, L)); add(lineM(), sweep([[0.03, H2 - 0.062], [0.165, H2 - 0.055], [0.165, H2], [-0.27, H2]], 0, L));
  if (sign) return;
  const e = Math.max(1, Math.round(L / 0.150)), b = Math.max(1, Math.round(L / 0.120)), fz = Math.max(0.5, Math.round((L / 1.98) * 2) / 2);
  add(relief("egg", "iv"), at(sweep(OVO, 0, L, e, true), [0, 0.066, 0])); add(relief("bead", "gilt"), at(sweep([[0.125, 0], [0.150, 0.012], [0.150, 0.033], [0.125, 0.045]], 0, L, b, true), [0, 0.218, 0]));
  add(relief("frieze", "iv", 1.25), at(sweep([[0.062, 0], [0.050, 0.10], [0.050, 0.56], [0.066, 0.66]], 0, L, fz), [0, 0.264, 0]));
  add(relief("bead", "gilt"), at(sweep([[0.070, 0], [0.095, 0.012], [0.095, 0.033], [0.070, 0.045]], 0, L, b, true), [0, 0.926, 0]));
  add(relief("leaf", "ivory"), at(sweep([[0.075, 0], [0.095, 0.03], [0.150, 0.075], [0.165, 0.085]], 0, L, Math.max(1, Math.round(L / 0.075)), true), [0, 0.972, 0]));
  add(IVORY(1.7), sweep([[0.165, 1.057], [0.180, 1.062], [0.180, 1.105], [0.02, 1.115]], 0, L)); add(IVORY(1.7), sweep([[0.03, 1.815], [0.12, 1.830], [0.150, 1.855], [0.150, 1.925], [0.12, 1.94]], 0, L));
};
const balG = () => memo("g50bal", () => merge([latheS([[0.050, 0], [0.056, 0.015], [0.050, 0.032], [0.030, 0.045], [0.034, 0.075], [0.060, 0.150], [0.066, 0.200], [0.056, 0.270], [0.034, 0.370], [0.027, 0.440], [0.030, 0.470], [0.046, 0.485], [0.046, 0.500], [0.030, 0.515], [0.034, 0.545], [0.052, 0.565]], 17, 10), boxUV(new THREE.BoxGeometry(0.125, 0.045, 0.125)).clone().translate(0, 0.587, 0)]));
/** balusters and pedestals for a front of length L; m: its matrix */
const railing = (sets, L, m) => { const n = Math.max(1, Math.round(L / 1.98)), q = L / n; for (let i = 0; i <= n; i++) sets.ped.push(m.clone().multiply(mat4([Math.min(L - 0.16, Math.max(0.16, i * q)), 1.465, 0.02]))); for (let i = 0; i < n; i++) { const k = Math.floor((q - 0.42) / 0.155); for (let j = 0; j < k; j++) sets.bal.push(m.clone().multiply(mat4([i * q + 0.21 + ((j + 0.5) * (q - 0.42)) / k, 1.112, 0.035]))); } };
const pedG = () => memo("g50pedG", () => merge([boxUV(rb(0.32, 0.70, 0.24, 0.006))]));
const pedP = () => memo("g50pedP", () => merge([at(face(0.26, 0.26), [0, 0.12, 0.1225]), at(face(0.26, 0.26), [0, -0.17, 0.1225])]));

// ── the sign on the middle of a front: a carved frame of eggs and beads, rosettes at its corners, words of cast metal ───────────────────────
const SW = 4.72, SH = 1.80, BD = 0.215;
const signFrame = (add, kind) => {
  add(IVORY(1.7), at(boxUV(rb(SW + 0.06, SH, 0.10, 0.008)), [0, 0, 0.05])); const a = SW - 2 * BD, b = SH - 2 * BD, e = (l) => Math.round(l / 0.175), P = [[0.10, 0], [0.128, 0.012], [0.178, 0.070], [0.200, 0.125], [0.200, 0.150]], Q = [[0.10, 0], [0.122, 0.010], [0.122, 0.034], [0.10, 0.044]];
  const side = (L, m) => { add(relief("egg", kind), sweep(P, -L / 2, L / 2, e(L), true).applyMatrix4(m)); add(relief("bead", "gilt"), sweep(Q, -L / 2, L / 2, Math.round(L / 0.115), true).applyMatrix4(m.clone().multiply(mat4([0, 0.165, 0])))); add(GILT(), sweep([[0.10, 0], [0.205, 0], [0.205, 0.010], [0.10, 0.012]], -L / 2, L / 2).applyMatrix4(m.clone().multiply(mat4([0, 0.152, 0])))); };
  side(a, mat4([0, -SH / 2, 0])); side(a, mat4([0, SH / 2, 0], [0, 0, Math.PI])); side(b, mat4([-SW / 2, 0, 0], [0, 0, -Math.PI / 2])); side(b, mat4([SW / 2, 0, 0], [0, 0, Math.PI / 2]));
  for (const x of [-1, 1]) for (const y of [-1, 1]) { add(relief("panel", kind), at(carved("panel", BD + 0.03, BD + 0.03, 0.045, { nx: 56, ny: 56, wrap: false }), [x * (SW / 2 - BD / 2), y * (SH / 2 - BD / 2), 0.185])); add(IVORY(1.7), at(boxUV(rb(BD + 0.03, BD + 0.03, 0.09, 0.004)), [x * (SW / 2 - BD / 2), y * (SH / 2 - BD / 2), 0.142])); }
};
const TXT = { hi: [["BREAK-EVEN", 0.225, 0.425], ["$2.5B", 0.605, -0.278], ["FORBES EST.", 0.252, -0.652]], lo: [["BREAK-EVEN", 0.235, 0.385], ["$1B–$1.5B", 0.470, -0.228], ["OTHER EST.", 0.215, -0.612]] };
const haloT = () => canvasTex("g50_halo", 2048, 840, (c, w, h) => { const k = w / SW; c.clearRect(0, 0, w, h); for (const [b, a] of [[80, 0.40], [36, 0.40], [12, 0.45]]) { c.save(); c.shadowColor = `rgba(255,190,90,${a})`; c.shadowBlur = b; c.shadowOffsetX = 4000; for (const [s, cap, y] of TXT.lo) { c.font = `800 ${(cap / 0.7) * k}px ${FIG}`; const W = words(s, cap, 0.05).userData.w * k; c.textAlign = "center"; c.fillStyle = "#fff"; c.save(); c.translate(w / 2 - 4000, h / 2 - y * k); c.scale(W / c.measureText(s).width, 1); c.fillText(s, 0, 0); c.restore(); } c.restore(); } });
/** 0 before the words, 1 with them */
export const litAt = (f) => sm((f - (clock().fig - 5)) / 7);
const HiSign = () => <group position={[0, Y.forbes - H2 / 2 - 0.002, ZF + 0.155]}>
  <Bag k="hisign" fill={(add) => { signFrame(add, "iv"); add(relief("frieze", "ivory", 0.0), at(face(SW - 0.5, SH - 0.5, 0.01, 0.01), [0, 0, 0.101])); }} />
  <M g={face(SW - 2 * BD + 0.02, SH - 2 * BD + 0.02, (SW - 0.4) / 1.7, (SH - 0.4) / 1.7)} m={T("marble014", 1, { color: "#F3E8D2", rough: 0.5, ns: 0.4, env: 0.7 })} p={[0, 0, 0.104]} />
  {TXT.hi.map(([s, cap, y], i) => <M key={i} g={words(s, cap, 0.062, { bevel: 0.009 })} m={BRONZE("#5E3514", 0.42)} p={[0, y, 0.106]} />)}
</group>;
const LoSign = ({ f }) => {
  const k = litAt(f), m = useMemo(() => ({ w: GILT().clone(), b: new THREE.MeshStandardMaterial({ color: "#D8C9A8", roughness: 0.2, metalness: 0.1 }), h: new THREE.MeshBasicMaterial({ map: haloT(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }) }), []);
  m.w.color.set("#5A3C1C").lerp(GILT().color, k); m.w.emissive.set("#FFB23E"); m.w.emissiveIntensity = 0.80 * k; m.b.emissive.set("#FFC765"); m.b.emissiveIntensity = 0.05 + 2.6 * k; m.h.opacity = 0.26 * k;
  const bulbs = useMemo(() => { const o = [], a = SW - 0.02, b = SH - 0.02, nx = 30, ny = 11; for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) o.push(mat4([-a / 2 + (a * i) / nx, (s * b) / 2, 0.222])); for (let i = 1; i < ny; i++) for (const s of [-1, 1]) o.push(mat4([(s * a) / 2, -b / 2 + (b * i) / ny, 0.222])); return o; }, []);
  return <group position={[0, (Y.lo + Y.hi) / 2, ZF + 0.155]}>
    <Drape p={[0, SH / 2 - BD - 0.012, 0.190]} k={(f - (clock().fig - 12)) / 13} w={SW - 2 * BD - 0.03} h={SH - 2 * BD - 0.035} bunch={0.33} folds={9} a0={0.034} a1={0.050} />
    <Bag k="losign" fill={(add) => { signFrame(add, "iv"); }} />
    <M g={face(SW - 2 * BD + 0.02, SH - 2 * BD + 0.02, (SW - 0.4) / 0.9, (SH - 0.4) / 0.9)} m={memo("g50field", () => { const q = GREENM(1).clone(); q.color.multiplyScalar(0.62); return q; })} p={[0, 0, 0.104]} />
    <mesh position={[0, 0, 0.112]} material={m.h} userData={{ noShadow: true }} renderOrder={3} visible={k > 0.001}><planeGeometry args={[SW, (SW * 840) / 2048]} /></mesh>
    {TXT.lo.map(([s, cap, y], i) => <M key={i} g={words(s, cap, 0.05)} m={m.w} p={[0, y, 0.118]} />)}
    <Inst g={memo("g50bulb", () => new THREE.SphereGeometry(0.026, 10, 7))} m={m.b} list={bulbs} /><Inst g={memo("g50bulbC", () => { const g = new THREE.CylinderGeometry(0.030, 0.034, 0.026, 16); g.rotateX(Math.PI / 2); g.translate(0, 0, -0.020); return g; })} m={BRASS()} list={bulbs} />
    <pointLight position={[0, -0.1, 1.5]} color="#FFC46A" intensity={0.01 + 3.0 * k} distance={5.5} decay={1.7} />
  </group>;
};

// ── show cards and sconces ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const cardT = (v) => canvasTex("g50_card" + v, 1024, 1536, (c, w, h) => {
  const P = [["#0B1C3C", "#27508F", "#E9D9B0"], ["#3B0E12", "#8E2A22", "#F2DDB0"], ["#0E2D25", "#2C6A55", "#F0E0B8"]][v], g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, P[0]); g.addColorStop(0.62, P[1]); g.addColorStop(1, P[0]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h * 0.70); for (let i = 0; i < 40; i++) { c.rotate((2 * Math.PI) / 40); c.fillStyle = `rgba(255,232,180,${i % 2 ? 0.07 : 0.025})`; c.beginPath(); c.moveTo(0, 0); c.lineTo(-h * 0.075, -h); c.lineTo(h * 0.075, -h); c.fill(); } c.restore();
  c.strokeStyle = P[2]; c.lineWidth = 8; c.strokeRect(46, 46, w - 92, h - 92); c.lineWidth = 3; c.strokeRect(66, 66, w - 132, h - 132); for (const x of [46, w - 46]) for (const y of [46, h - 46]) { c.fillStyle = P[2]; c.beginPath(); c.arc(x, y, 15, 0, 7); c.fill(); }
  say(c, "NOW PLAYING", w / 2, 250, 74, { w: 800, color: P[2], track: 12 }); c.fillStyle = P[2]; c.fillRect(w / 2 - 190, 296, 380, 5); say(c, "AVENGERS:", w / 2, 720, 168, { w: 800, color: "#FFF6DC", maxW: 850 }); say(c, "DOOMSDAY", w / 2, 900, 178, { w: 800, color: "#FFF6DC", maxW: 850 }); c.fillStyle = P[2]; c.fillRect(w / 2 - 190, 985, 380, 5); say(c, "AUDITORIUM " + (v + 1), w / 2, 1330, 66, { w: 700, color: P[2], track: 6 });
  for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,240,210"},${0.05 * rnd(i * 3.3)})`; c.fillRect(rnd(i * 7.1) * w, rnd(i * 5.3) * h, 2, 2); }
});
const frameG = (w, h, b = 0.11) => memo(`g50fr${w}|${h}|${b}`, () => { const g = []; const P = [[0.0, 0], [0.035, 0.004], [0.075, b * 0.35], [0.060, b * 0.62], [0.030, b * 0.88], [0.022, b]]; const side = (L, m, n) => g.push(sweep(P, -L / 2, L / 2, n, true).applyMatrix4(m)); const nx = Math.round(w / 0.085), ny = Math.round(h / 0.085); side(w, mat4([0, -h / 2, 0]), nx); side(w, mat4([0, h / 2, 0], [0, 0, Math.PI]), nx); side(h, mat4([-w / 2, 0, 0], [0, 0, -Math.PI / 2]), ny); side(h, mat4([w / 2, 0, 0], [0, 0, Math.PI / 2]), ny); for (const x of [-1, 1]) for (const y of [-1, 1]) g.push(at(carved("panel", b * 1.25, b * 1.25, 0.03, { nx: 40, ny: 40, wrap: false }), [x * (w / 2 - b * 0.5), y * (h / 2 - b * 0.5), 0.062])); return merge(g); });
/** a show card in a carved gilt frame, lit by its own little picture lamp */
export const ShowCard = ({ p, ry = 0, w = 0.92, h = 1.36, v = 0 }) => <group position={p} rotation={[0, ry, 0]}><M g={frameG(w, h)} m={relief("leaf", "gilt")} /><M g={face(w - 0.19, h - 0.19)} m={memo("g50cardM" + v, () => new THREE.MeshStandardMaterial({ map: cardT(v), roughness: 0.55, envMapIntensity: 0.5, emissive: "#FFFFFF", emissiveMap: cardT(v), emissiveIntensity: 0.34 }))} p={[0, 0, 0.018]} /></group>;
const sconceG = () => memo("g50sc", () => ({ b: merge([carved("leaf", 0.15, 0.30, 0.030, { nx: 40, ny: 50, wrap: true }).translate(0, 0, 0.012), latheS([[0.0, -0.17], [0.022, -0.16], [0.012, -0.14], [0.03, -0.12]], 12, 12).translate(0, 0, 0.02), ...[-1, 1].map((s) => taper([[0, -0.05, 0.02], [s * 0.05, -0.11, 0.09], [s * 0.12, -0.09, 0.13], [s * 0.135, -0.01, 0.13], [s * 0.135, 0.02, 0.13]], (t) => 0.0085 * (1 - 0.3 * t), 12, 6)), ...[-1, 1].map((s) => latheS([[0.0, 0], [0.030, 0.006], [0.036, 0.018], [0.016, 0.022], [0.014, 0.075], [0.0, 0.078]], 14, 14).translate(s * 0.135, 0.01, 0.13))]), l: merge([-1, 1].map((s) => latheS([[0.0, 0], [0.012, 0.012], [0.016, 0.032], [0.009, 0.062], [0.0, 0.082]], 22, 16).translate(s * 0.135, 0.088, 0.13))), sh: merge([-1, 1].map((s) => { const g = new THREE.CylinderGeometry(0.050, 0.075, 0.13, 28, 1, true); return boxUV(g.translate(s * 0.135, 0.150, 0.13)); })) }));
const shadeM = () => memo("g50shade", () => { const m = TN("rough_linen", 0.08, "#F6E2BC", { rough: 0.95, k: "g50" }).clone(); m.side = THREE.DoubleSide; m.emissive = new THREE.Color("#FFC27A"); m.emissiveIntensity = 0.85; return m; });
export const Sconces = ({ list }) => { const L = useMemo(() => list.map(([p, ry = 0, s = 1]) => mat4(p, [0, ry, 0], [s, s, s])), []); return <Many sets={[{ g: sconceG().b, m: GILT(), list: L }, { g: sconceG().sh, m: shadeM(), list: L }]} />; };

// ── doors: carved oak leaves with rosette and scroll panels, brass plates and a long pull; marble surround with a name over it ────────────────
const doorSet = (add, x, y, z, w, h, ry = 0) => {
  const m = mat4([x, y, z], [0, ry, 0]), A = (mt, g, p, r) => add(mt, at(g, p, r).applyMatrix4(m)), lw = w / 2 - 0.01;
  for (const s of [-1, 1]) { const cx = (s * w) / 4; A(OAK(0.8, "#A8683C"), rb(lw, h, 0.06, 0.004), [cx, h / 2, 0.02], [0, 0, 0]);
    for (const [py, ph, kind] of [[0.17 * h, 0.19 * h, "panel"], [0.42 * h, 0.22 * h, "leaf"], [0.72 * h, 0.27 * h, "panel"]]) { const pw = lw * 0.66; A(relief(kind, "oak", 1.2), carved(kind, pw, ph, 0.028, { nx: 46, ny: 46, reps: kind === "leaf" ? 2 : 1, wrap: kind === "leaf" }), [cx, py, 0.055]); for (const [ox, oy, sx, sy] of [[0, ph / 2 + 0.018, pw + 0.07, 0.022], [0, -ph / 2 - 0.018, pw + 0.07, 0.022], [pw / 2 + 0.018, 0, 0.022, ph + 0.03], [-pw / 2 - 0.018, 0, 0.022, ph + 0.03]]) A(OAK(0.5, "#8A5430"), rb(sx, sy, 0.026, 0.006), [cx + ox, py + oy, 0.058]); }
    A(BRASS(), rb(lw * 0.94, 0.20, 0.006, 0.002), [cx, 0.105, 0.054]); A(BRASS(), rb(0.055, 0.46, 0.008, 0.003), [cx - s * (lw / 2 - 0.05), h * 0.45, 0.054]); A(BRASS(), latheS([[0.0, -0.17], [0.012, -0.165], [0.009, -0.10], [0.013, 0], [0.009, 0.10], [0.012, 0.165], [0.0, 0.17]], 30, 14), [cx - s * (lw / 2 - 0.05), h * 0.45, 0.095]); }
  for (const s of [-1, 1]) { A(IVORY(1.4), rb(0.16, h + 0.02, 0.15, 0.006), [s * (w / 2 + 0.09), h / 2, 0.03]); A(relief("guil", "gilt"), at(sweep([[0, 0], [0.012, 0.01], [0.012, 0.08], [0, 0.09]], -h / 2, h / 2, Math.round(h / 0.36)), [0, 0, 0], [0, 0, Math.PI / 2]), [s * (w / 2 + 0.09) + 0.045, h / 2, 0.106]); }
  A(IVORY(1.4), rb(w + 0.42, 0.34, 0.17, 0.006), [0, h + 0.18, 0.03]); A(relief("egg", "iv"), sweep([[0, 0], [0.02, 0.01], [0.07, 0.05], [0.09, 0.10]], -w / 2 - 0.25, w / 2 + 0.25, Math.round((w + 0.5) / 0.11), true), [0, h + 0.35, 0.10]); A(IVORY(1.4), rb(w + 0.54, 0.05, 0.27, 0.006), [0, h + 0.475, 0.07]);
};

// ── potted palms: a turned bronze pot with a carved band, arching fronds of long leaflets ────────────────────────────────────────────────────
const frondG = () => memo("g50frond", () => {
  const P = [], N = [], C = [], I = [], n = 30, ax = (t) => [0, 0.98 * Math.sin(t * 1.25), 0.95 * (1 - Math.cos(t * 1.62)) * 0.78 + 0.10 * t], q = (t) => v3(ax(t));
  const quad = (a, b, w0, w1, up, c0, c1) => { const d = b.clone().sub(a), s = d.clone().cross(up).normalize(), nn = s.clone().cross(d).normalize(), k = P.length / 3; for (const [p, w, sg, cc] of [[a, w0, -1, c0], [a, w0, 1, c0], [b, w1, 1, c1], [b, w1, -1, c1]]) { const r = p.clone().addScaledVector(s, sg * w); P.push(r.x, r.y, r.z); N.push(nn.x, nn.y, nn.z); C.push(...cc); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  for (let i = 0; i < 16; i++) quad(q(i / 16), q((i + 1) / 16), 0.008 * (1 - i / 18), 0.008 * (1 - (i + 1) / 18), v3([1, 0, 0]), [0.30, 0.36, 0.12], [0.34, 0.42, 0.13]);
  for (let i = 3; i < n; i++) for (const s of [-1, 1]) { const t = i / n, a = q(t), tg = q(Math.min(1, t + 0.02)).sub(q(t - 0.02)).normalize(), L = 0.36 * Math.sin(Math.PI * (0.16 + 0.80 * t)) * (0.92 + 0.16 * rnd(i * 3 + s)), dir = v3([s, 0, 0]).multiplyScalar(0.86).addScaledVector(tg, 0.62).normalize(), up = tg.clone().cross(v3([s, 0, 0])).normalize().multiplyScalar(s); let p = a; const seg = 5, g = 0.75 + 0.4 * rnd(i * 7 + s);
    for (let k = 0; k < seg; k++) { const d2 = dir.clone(); d2.y -= 0.16 + 0.24 * k * (0.6 + 0.5 * t); d2.normalize(); const b = p.clone().addScaledVector(d2, L / seg), w = (u) => 0.0135 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + 0.88 * u)), 0.7); const c = (u) => [0.075 * g + 0.05 * u, 0.185 * g + 0.075 * u, 0.045 * g]; quad(p, b, w(k / seg), k === seg - 1 ? 0.0006 : w((k + 1) / seg), up, c(k / seg), c((k + 1) / seg)); p = b; } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
});
export const Palms = ({ list }) => { const L = useMemo(() => { const fr = [], pot = [], st = []; list.forEach(([x, z, s = 1, y = 0], i) => { pot.push(mat4([x, y, z], [0, i, 0], [s, s, s])); for (let k = 0; k < 17; k++) { const a = k * 2.39996 + i, t = k / 17; fr.push(mat4([x + 0.03 * s * Math.sin(a), y + (0.62 + 0.55 * (1 - t) * 0.6) * s, z + 0.03 * s * Math.cos(a)], [0.50 * t - 0.16, a, 0].map((q, j) => (j === 0 ? q : q)), [s * (0.86 + 0.25 * rnd(k + i * 9)), s * (0.95 + 0.35 * rnd(k * 3 + i)), s * (0.9 + 0.3 * rnd(k * 5))])); } st.push(mat4([x, y, z], [0, i, 0], [s, s, s])); }); return { fr, pot, st }; }, []);
  const m = useMemo(() => { const q = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.42, envMapIntensity: 0.8 }); return q; }, []);
  const potG = memo("g50pot", () => merge([latheS([[0.0, 0], [0.17, 0], [0.18, 0.02], [0.15, 0.05], [0.13, 0.08], [0.19, 0.17], [0.245, 0.30], [0.262, 0.42], [0.250, 0.50], [0.285, 0.535], [0.290, 0.560], [0.255, 0.565], [0.245, 0.52], [0.0, 0.50]], 60, 44)])), band = memo("g50potB", () => carved("guil", 1, 0.115, 0.016, { reps: 5, nx: 420, ny: 20, bend: (x, y, z) => { const a = x * 2 * Math.PI, r = 0.250 + 0.10 * (y + 0.02) + z; return [r * Math.sin(a), 0.385 + y, r * Math.cos(a)]; } })), stem = memo("g50stem", () => merge([0, 1, 2].map((k) => taper([[0.03 * Math.cos(k * 2), 0.50, 0.03 * Math.sin(k * 2)], [0.05 * Math.cos(k * 2 + 0.4), 0.80, 0.05 * Math.sin(k * 2 + 0.4)], [0.03 * Math.cos(k * 2), 1.05, 0.03 * Math.sin(k * 2)]], (t) => 0.026 * (1 - 0.45 * t), 14, 8))));
  return <Many sets={[{ g: potG, m: BRONZE("#8E5C30", 0.5), list: L.pot }, { g: band, m: relief("guil", "gilt"), list: L.pot }, { g: stem, m: T("bark_brown_02", 0.12, { color: "#A8926E" }), list: L.st }, { g: frondG(), m, list: L.fr }]} />; };

// ── floor: ivory marble flags with green cabochons in bronze lines, a green border, the woven carpet ──────────────────────────────────────────
const carpetT = () => { const t = canvasTex("g50_carpet", 2048, 2048, (c, w, h) => {
  c.fillStyle = "#0C3B2B"; c.fillRect(0, 0, w, h); const q = w / 4; const gold = "#B58A42", lt = "#1C5A43";
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (const [ox, oy, k] of [[0.5, 0.5, 0], [0, 0, 1]]) { const x = (i + ox) * q, y = (j + oy) * q; for (const [dx, dy] of k ? [[0, 0], [w, 0], [0, h], [w, h]] : [[0, 0]]) { c.save(); c.translate((x + dx) % (w + q), (y + dy) % (h + q)); if (k) { c.strokeStyle = gold; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 74, 0, 7); c.stroke(); for (let n = 0; n < 5; n++) { const a = (n * 2 * Math.PI) / 5; c.beginPath(); c.arc(42 * Math.cos(a), 42 * Math.sin(a), 15, 0, 7); c.fillStyle = gold; c.fill(); } c.beginPath(); c.arc(0, 0, 11, 0, 7); c.fill(); } else for (let n = 0; n < 8; n++) { c.rotate(Math.PI / 4); c.fillStyle = n % 2 ? lt : gold; c.beginPath(); c.moveTo(0, 18); c.quadraticCurveTo(34, 90, 0, n % 2 ? 190 : 150); c.quadraticCurveTo(-34, 90, 0, 18); c.fill(); } c.restore(); } }
  c.strokeStyle = lt; c.lineWidth = 10; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * q, 0); c.lineTo(i * q + h, h); c.stroke(); c.beginPath(); c.moveTo(i * q + h, 0); c.lineTo(i * q, h); c.stroke(); }
  for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "0,0,0" : "220,230,190"},${0.16 * rnd(i * 3)})`; c.fillRect(rnd(i * 7) * w, rnd(i * 11) * h, 3, 7); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; };
const carpetM = () => memo("g50carpM", () => { const m = TN("Carpet012", 0.45, "#FFFFFF", { rough: 1, ns: 1.6, env: 0.35, k: "g50" }).clone(); const t = carpetT().clone(); t.repeat.set(1 / 1.9, 1 / 1.9); t.needsUpdate = true; m.map = t; return m; });
const floorSets = () => { const dia = [], q = 0.92; for (let i = -5; i <= 5; i++) for (let j = -6; j <= 8; j++) { const x = i * q, z = j * q + 0.4; if (Math.abs(x) < X - 0.4 && z > ZF + 0.5 && z < HALL.zb) dia.push(mat4([x, 0.0015, z], [0, Math.PI / 4, 0])); } return dia; };
const Floor = () => { const dia = useMemo(floorSets, []); return <group>
  <Bag k="floor" fill={(add) => { const pl = (w, d, x, z, y) => { const g = boxUV(new THREE.BoxGeometry(w, 0.04, d)); return at(g, [x, y - 0.02, z]); }; add(IVORY(2.1, "#FFF3DE"), pl(2 * X, HALL.zb - ZF, 0, (HALL.zb + ZF) / 2, 0)); const q = 0.92; for (let i = -5; i < 5; i++) add(BRONZE(), pl(0.010, HALL.zb - ZF - 0.7, (i + 0.5) * q, (HALL.zb + ZF) / 2, 0.0012)); for (let j = -6; j <= 8; j++) add(BRONZE(), pl(2 * X - 0.7, 0.010, 0, (j + 0.5) * q + 0.4, 0.0012)); for (const s of [-1, 1]) { add(GREENM(), pl(0.34, HALL.zb - ZF, s * (X - 0.32), (HALL.zb + ZF) / 2, 0.0025)); } add(GREENM(), pl(2 * X - 1, 0.34, 0, ZF + 0.75, 0.0025));
    add(carpetM(), pl(1.9, 6.2, 0, 1.95, 0.016)); add(BRASS(), pl(0.035, 6.24, 0.97, 1.95, 0.019)); add(BRASS(), pl(0.035, 6.24, -0.97, 1.95, 0.019)); }} />
  <Inst g={memo("g50dia", () => boxUV(new THREE.BoxGeometry(0.24, 0.004, 0.24)))} m={GREENM()} list={dia} ns />
</group>; };

// ── the walls behind and between ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const damask = () => memo("g50dam", () => { const m = T("floral_jacquard", 0.8, { rough: 0.9, ns: 1.4, env: 0.5, k: "g50" }).clone(); m.color = new THREE.Color().setRGB(0.9, 2.3, 1.55, THREE.LinearSRGBColorSpace); return m; });
/** the coffered ceilings, seen from far below: the carved panel with little metal glint, so its fine lines stay still */
const ceilM = () => memo("g50ceil", () => { const m = relief("panel", "iv").clone(); m.metalness = 0.35; m.normalScale.set(0.55, 0.55); m.envMapIntensity = 0.9; return m; });
const Building = () => <Bag k="building" fill={(add) => {
  const wall = (m, L, y) => (mt, g, p, r) => add(mt, (p || r ? at(g, p, r) : g.clone()).applyMatrix4(m.clone().multiply(mat4([0, y, 0]))));
  const farL = mat4([-X, 0, ZF]), farR = mat4([2.42, 0, ZF]), rig = mat4([X, 0, ZF], [0, -Math.PI / 2, 0]), lef = mat4([-X, 0, HALL.zb], [0, Math.PI / 2, 0]), LS = HALL.zb - ZF, sideR = mat4([X, 0, HALL.zb], [0, -Math.PI / 2, 0]);
  const rm = new THREE.Matrix4().makeRotationY(-Math.PI / 2).setPosition(X, 0, ZF);
  for (const y of [Y.lo, 8]) { front(wall(mat4([-2.42, 0, ZF]), 0, y), 4.84, { sign: true }); front(wall(farL, 0, y), X - 2.42); front(wall(farR, 0, y), X - 2.42); front(wall(rm, 0, y), LS); front(wall(lef, 0, y), LS); }
  // back walls of the galleries, their dado, cornice and coffered ceilings
  for (const [y0, y1] of [[Y.lo + 0.95, 8], [8.95, 12.3]]) for (const [w, d, x, z, ry] of [[2 * X + 4, 0.1, 0, ZF - 2.2, 0], [LS + 3, 0.1, X + 2.2, (HALL.zb + ZF) / 2, -Math.PI / 2], [LS + 3, 0.1, -X - 2.2, (HALL.zb + ZF) / 2, Math.PI / 2]]) { const m = mat4([x, 0, z], [0, ry, 0]), A = (mt, g, p, r) => add(mt, at(g, p, r).applyMatrix4(m));
    A(damask(), boxUV(rb(w, y1 - y0, d, 0.002)), [0, (y0 + y1) / 2, 0]); A(OAK(1.1, "#9A6A44"), boxUV(rb(w, 1.05, 0.05, 0.004)), [0, y0 + 0.52, 0.075]); A(relief("leaf", "gilt"), sweep([[0.05, 0], [0.10, 0.03], [0.14, 0.10]], -w / 2, w / 2, Math.round(w / 0.09), true), [0, y1 - 0.24, 0]); A(IVORY(), boxUV(rb(w, 0.14, 0.18, 0.006)), [0, y1 - 0.07, 0.1]); const cl = ry ? LS + 1.5 : 2 * X + 4.4, cx = ry ? (ry < 0 ? 0.75 : -0.75) : 0; A(ceilM(), at(face(cl, 2.2, Math.round(cl / 0.73), 3), [cx, y1 + 0.02, 1.1], [Math.PI / 2, 0, 0])); }   // the side ceilings end where the far one begins: two panels at one height in the corner flickered (1690-1740)
  // ground floor: green plinth, ivory wall, capping under the first front
  for (const [w, x, z, ry] of [[2 * X, 0, ZF - 0.12, 0], [LS, X + 0.12, (HALL.zb + ZF) / 2, -Math.PI / 2], [LS, -X - 0.12, (HALL.zb + ZF) / 2, Math.PI / 2]]) { const m = mat4([x, 0, z], [0, ry, 0]), A = (mt, g, p, r) => add(mt, at(g, p, r).applyMatrix4(m));
    A(IVORY(1.9, "#F7EAD2"), boxUV(rb(w, 4.02, 0.20, 0.002)), [0, 2.0, -0.06]); A(GREENM(), boxUV(rb(w, 0.42, 0.08, 0.006)), [0, 0.21, 0.08]); A(relief("leaf", "ivory"), sweep([[0.045, 0], [0.06, 0.012], [0.085, 0.05], [0.10, 0.06]], -w / 2, w / 2, Math.round(w / 0.06), true), [0, 0.42, 0]); A(relief("leaf", "iv"), sweep([[0.045, 0], [0.09, 0.03], [0.20, 0.18], [0.24, 0.22]], -w / 2, w / 2, Math.round(w / 0.17), true), [0, 3.78, 0]); A(relief("bead", "gilt"), sweep([[0.04, 0], [0.07, 0.012], [0.07, 0.034], [0.04, 0.046]], -w / 2, w / 2, Math.round(w / 0.12), true), [0, 3.735, 0]);
    // sunk panels with a carved rosette over a raised moulding, between flat pilaster strips
    const n = Math.round(w / 1.55), q = w / n; for (let i = 0; i <= n; i++) { const px = -w / 2 + i * q; A(IVORY(1.2), boxUV(rb(0.30, 3.28, 0.07, 0.006)), [px, 2.08, 0.07]); A(relief("guil", "ivory"), at(sweep([[0, 0], [0.008, 0.01], [0.008, 0.13], [0, 0.14]], -1.35, 1.35, 8), [0, 0, 0], [0, 0, Math.PI / 2]), [px + 0.07, 2.05, 0.107]); A(relief("panel", "iv"), carved("panel", 0.28, 0.28, 0.03, { nx: 40, ny: 40, wrap: false }), [px, 3.55, 0.106]); } }
  // the main cornice, the cove and the glass roof's ribs
  for (const [w, x, z, ry] of [[2 * X, 0, ZF, 0], [LS, X, (HALL.zb + ZF) / 2, -Math.PI / 2], [LS, -X, (HALL.zb + ZF) / 2, Math.PI / 2]]) { const m = mat4([x, 12.3, z], [0, ry, 0]), A = (mt, g, p, r) => add(mt, at(g, p, r).applyMatrix4(m)); A(IVORY(), boxUV(rb(w, 0.9, 0.4, 0.01)), [0, 0.45, -0.1]); A(relief("frieze", "iv"), face(w, 0.42, Math.round(w / 1.26), 1), [0, 0.30, 0.106]); A(relief("egg", "iv"), sweep([[0.10, 0], [0.14, 0.01], [0.24, 0.10], [0.28, 0.18]], -w / 2, w / 2, Math.round(w / 0.19), true), [0, 0.56, 0]); A(IVORY(), sweep([[0.28, 0.74], [0.46, 0.75], [0.46, 0.90], [-0.3, 0.92]], -w / 2, w / 2), [0, 0, 0]); }
}} />;
const Railings = () => { const s = useMemo(() => { const o = { bal: [], ped: [] }, LS = HALL.zb - ZF, rm = new THREE.Matrix4().makeRotationY(-Math.PI / 2).setPosition(X, 0, ZF), lm = new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(-X, 0, HALL.zb); for (const y of [Y.lo, 8]) { const u = (m) => m.clone().multiply(mat4([0, y, 0])); railing(o, X - 2.42, u(mat4([-X, 0, ZF]))); railing(o, X - 2.42, u(mat4([2.42, 0, ZF]))); railing(o, LS, u(rm)); railing(o, LS, u(lm)); } return o; }, []);
  return <Many sets={[{ g: balG(), m: IVORY(0.6), list: s.bal }, { g: pedG(), m: IVORY(0.9), list: s.ped }, { g: pedP(), m: relief("panel", "iv"), list: s.ped }]} />; };
/** giant green columns beside the signs, and the small colonnades that carry the galleries */
const Columns = () => { const big = [[-2.70, ZF + 0.36], [2.70, ZF + 0.36]], L = useMemo(() => big.map(([x, z]) => mat4([x, 0, z])), []);
  const small = useMemo(() => { const o = []; for (const y of [Y.hi, 10]) { for (const x of [-1.15, 0, 1.15, -3.5, 3.5, -4.45, 4.45]) o.push([x, y, ZF - 0.08]); for (let k = 0; k <= 6; k++) for (const s of [-1, 1]) o.push([s * (X + 0.08), y, ZF + 0.16 + (k * (HALL.zb - ZF - 0.32)) / 6]); } return o.map((p) => mat4(p)); }, []);
  const r = 0.235, ring = memo("g50ring", () => merge([carved("leaf", 1, 0.26, 0.035, { reps: 12, nx: 220, ny: 24, bend: (x, y, z) => { const a = x * 2 * Math.PI, q = r * 1.0 + 0.012 + 0.03 * (y + 0.13) / 0.26 + z; return [q * Math.sin(a), y, q * Math.cos(a)]; } }), latheS([[r * 0.98, -0.17], [r * 1.12, -0.165], [r * 1.14, -0.145], [r * 1.05, -0.13]], 9, 30), latheS([[r * 1.02, 0.125], [r * 1.2, 0.14], [r * 1.2, 0.165], [r * 1.0, 0.18]], 9, 30)]));
  const sh = memo("g50smallS", () => shaft(0.092, 1.46, { flutes: 14 })), sc = memo("g50smallC", () => capital(0.082, 0.30)), sp = memo("g50smallP", () => pedestal(0.092, 0.22));
  return <Many sets={[{ g: memo("g50bigS", () => shaft(r, 10.6, { flutes: 20, taperK: 0.96 })), m: GREENM(1.1), list: L.map((m) => m.clone().multiply(mat4([0, 0.75, 0]))) }, { g: pedestal(r, 0.42), m: IVORY(0.8), list: L.map((m) => m.clone().multiply(mat4([0, 0.33, 0]))) }, { g: boxUV(rb(r * 3, 0.34, r * 3, 0.01)), m: GREENM(0.7), list: L.map((m) => m.clone().multiply(mat4([0, 0.17, 0]))) },
    { g: ring, m: relief("leaf", "gilt"), list: L.flatMap((m) => [3.86, 6.0, 7.86, 10.0].map((y) => m.clone().multiply(mat4([0, y, 0])))) }, { g: capital(r * 0.96, 0.82), m: relief("leaf", "gilt"), list: L.map((m) => m.clone().multiply(mat4([0, 11.35, 0]))) },
    { g: sh, m: IVORY(0.7), list: small.map((m) => m.clone().multiply(mat4([0, 0.22, 0]))) }, { g: sc, m: relief("leaf", "gilt"), list: small.map((m) => m.clone().multiply(mat4([0, 1.68, 0]))) }, { g: sp, m: IVORY(0.7), list: small }]} />; };
const Doors = () => <group>
  <Bag k="doors" fill={(add) => { for (const x of [-1.62, 1.62]) doorSet(add, x, 0, ZF, 1.22, 2.55); doorSet(add, X, 0, -2.95, 1.22, 2.45, -Math.PI / 2); for (const x of [-1.72, 1.72]) for (const y of [Y.lo + 0.95, 8.95]) doorSet(add, x, y, ZF - 2.15, 0.96, 2.1); }} />
  {[-1.62, 1.62].map((x, i) => <M key={i} g={memo("g50dorn", () => carved("frieze", 1.30, 0.20, 0.014, { reps: 1.5, nx: 460, ny: 60 }))} m={relief("frieze", "gilt")} p={[x, 2.725, ZF + 0.119]} />)}
  <M g={memo("g50dorn", () => null)} m={relief("frieze", "gilt")} p={[X - 0.119, 2.625, -2.95]} r={[0, -Math.PI / 2, 0]} />
</group>;

export const Hall = ({ f }) => <group>
  <Floor /><Building /><Railings /><Columns /><Doors /><HiSign /><LoSign f={f} />
  {[-0.575, 0.575].map((x, i) => [Y.lo + 2.95, 11.0].map((y, j) => <ShowCard key={i + "," + j} p={[x, y - 0.03, ZF - 2.12]} w={0.76} h={1.12} v={(i + j) % 3} />))}
  <ShowCard p={[0, 2.15, ZF + 0.02]} v={2} /><ShowCard p={[3.62, 2.05, ZF + 0.02]} v={0} /><ShowCard p={[-3.62, 2.05, ZF + 0.02]} v={1} /><ShowCard p={[X - 0.02, 2.05, -4.45]} ry={-Math.PI / 2} v={1} /><ShowCard p={[X - 0.02, 2.05, -1.25]} ry={-Math.PI / 2} v={2} /><ShowCard p={[X - 0.02, 2.05, 0.35]} ry={-Math.PI / 2} v={0} />
  <Sconces list={[[[-2.42 + 0.02, 2.2, ZF + 0.05]], [[2.42 - 0.02, 2.2, ZF + 0.05]], [[-0.70, 2.3, ZF + 0.02]], [[0.70, 2.3, ZF + 0.02]], [[X - 0.02, 2.35, -3.78], -Math.PI / 2, 1.2], [[X - 0.02, 2.35, -2.08], -Math.PI / 2, 1.2], [[X - 0.02, 2.35, -0.45], -Math.PI / 2, 1.2], ...[7.0, 11.0].flatMap((y) => [-1.15, 0, 1.15].map((x) => [[x, y, ZF - 2.13], 0, 1.1]))]} />
  <Palms list={[[3.75, -4.55, 1.35], [-3.75, -4.55, 1.35], [4.02, -1.95, 1.25], [-3.9, -1.6, 1.3]]} />
</group>;
