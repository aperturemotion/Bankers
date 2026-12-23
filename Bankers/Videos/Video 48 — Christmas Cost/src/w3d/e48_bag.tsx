// @ts-nocheck
// ★ V48 builder E — a hard-shell travel case: two ribbed polycarbonate shells, the zip between them, corner guards, a recessed latch, side and top
//   handles, the telescopic trolley handle, four double spinner wheels, and (tag) the airline's looped paper bag tag. Stands on y = 0, front +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { S, TN } from "./req_kit";
import { V, Tube, line, planeIcon } from "./e48_kit";

// the bag tag, printed like the real thing: route, routing words, a barcode
const tagTex = () => canvasTex("e48_bagtag2", 640, 2048, (c, w, h) => {
  c.fillStyle = "#F6F5F0"; c.fillRect(0, 0, w, h); c.fillStyle = "#12417E"; c.fillRect(0, 0, w, 250); planeIcon(c, 110, 125, 150, Math.PI / 2, "#FFFFFF"); line(c, "CHECKED", 210, 165, 80, { align: "left", max: 380 });
  line(c, "DENVER", w / 2, 440, 110, { color: "#10192A", max: 560, w: 900 });
  c.fillStyle = "#10192A"; c.fillRect(40, 500, w - 80, 5);
  let y = 560; for (let i = 0; y < 1180; i++) { const a = 5 + Math.floor(rnd(i * 3 + 1) * 4) * 5; c.fillRect(60, y, w - 120, a); y += a + 6 + Math.floor(rnd(i * 7) * 3) * 5; }
  line(c, "BAG TAG", w / 2, 1330, 84, { color: "#10192A", max: 540 }); line(c, "HOLIDAY TRAVEL", w / 2, 1440, 50, { color: "#10192A", max: 540, w: 700 });
  c.fillRect(40, 1500, w - 80, 5); y = 1550; for (let i = 0; y < 1900; i++) { const a = 5 + Math.floor(rnd(i * 5 + 9) * 4) * 5; c.fillRect(60, y, w - 120, a); y += a + 6 + Math.floor(rnd(i * 11) * 3) * 5; }
});
// the shell's skin: fine pebble, scuffs and rubbed edges (tinted by the shell's colour)
const shellTex = () => { const t = canvasTex("e48_shell", 1024, 1024, (c, w, h) => { c.fillStyle = "#D6D6D6"; c.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = rnd(i * 3) > 0.5; c.fillStyle = v ? `rgba(255,255,255,${0.22 * rnd(i)})` : `rgba(40,40,46,${0.2 * rnd(i)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 2, 2); } for (let i = 0; i < 90; i++) { c.strokeStyle = rnd(i) > 0.4 ? `rgba(255,255,255,${0.12 + 0.25 * rnd(i * 3)})` : `rgba(20,22,28,${0.1 + 0.2 * rnd(i * 3)})`; c.lineWidth = 1 + 1.6 * rnd(i * 5); const x = rnd(i * 7) * w, y = rnd(i * 9) * h, a = rnd(i * 11) * 6.28, L = 20 + 120 * rnd(i * 13); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + 8, y + Math.sin(a) * L * 0.5, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const _sh = {}; const shellM = (color) => (_sh[color] ??= (() => { const m = TN("brown_leather", 0.16, color, { rough: 0.55, ns: 0.5 }).clone(); const t = shellTex().clone(); t.repeat.set(1.3, 1.3); t.needsUpdate = true; m.map = t; m.roughnessMap = null; m.roughness = 0.42; return m; })());
const fragile = () => canvasTex("e48_fragile", 1024, 512, (c, w, h) => { c.fillStyle = "#F4F2EC"; c.fillRect(0, 0, w, h); c.fillStyle = "#B8202C"; c.fillRect(0, 0, w, 330); line(c, "FRAGILE", w / 2, 235, 150, { w: 900, max: 900 }); line(c, "HANDLE WITH CARE", w / 2, 450, 66, { w: 800, color: "#B8202C", max: 900 }); });
const Sticker = ({ p, r = 0, w = 0.13 }) => { const t = fragile(); const m = useMemo(() => new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }), [t]); return <mesh position={p} rotation={[0, 0, r]} geometry={useMemo(() => new THREE.BoxGeometry(w, w / 2, 0.0012), [w])} material={m} />; };
export const BagTag = ({ p, r = [0, 0, 0], w = 0.054 }) => {
  const t = tagTex(); const mt = useMemo(() => new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, side: THREE.DoubleSide }), [t]);
  const g = useMemo(() => { const h = w * 3.2, q = new THREE.PlaneGeometry(w, h, 4, 24); const P = q.attributes.position; for (let i = 0; i < P.count; i++) { const v = 0.5 - P.getY(i) / h; P.setZ(i, 0.018 * Math.sin(v * 2.6) + 0.006 * v); } q.translate(0, -h / 2, 0); q.computeVertexNormals(); return q; }, [w]);
  return <group position={p} rotation={r}><mesh geometry={g} material={mt} /></group>;
};
export const Suitcase = ({ color = "#1C4A86", w = null, h = 0.66, d = null, tag = true, handle = 0 }) => {
  const W = w ?? h * 0.68, D = d ?? h * 0.4, y0 = 0.062;
  const m = useMemo(() => ({ shell: shellM(color), dark: S("#14171C", 0.55, 0.1), zip: TN("Fabric030", 0.05, "#16191E", { rough: 0.85 }), alu: TN("Metal009", 0.2, "#AEB7C2", { rough: 0.32, metal: 0.9 }), tyre: S("#1C1E22", 0.85), hub: S("#5B6470", 0.4, 0.6), loop: S("#F2F1EC", 0.6) }), [color]);
  const [tyreG, hubG] = useMemo(() => [new THREE.CylinderGeometry(0.026, 0.026, 0.016, 28), new THREE.CylinderGeometry(0.014, 0.014, 0.018, 20)], []);
  const ribs = 7, rib = W * 0.8 / ribs;
  return (
    <group>
      <V s={[W, h, D * 0.47]} p={[0, y0 + h / 2, D * 0.255]} m={m.shell} bev={0.055} /><V s={[W, h, D * 0.47]} p={[0, y0 + h / 2, -D * 0.255]} m={m.shell} bev={0.055} />
      <V s={[W - 0.012, h - 0.012, D * 0.12]} p={[0, y0 + h / 2, 0]} m={m.zip} bev={0.02} />
      {[1, -1].map((s) => [...Array(ribs)].map((_, i) => <V key={s + "" + i} s={[rib * 0.62, h * 0.84, 0.014]} p={[(i - (ribs - 1) / 2) * rib, y0 + h / 2, s * (D * 0.49 + 0.003)]} m={m.shell} bev={0.0062} />))}
      {[1, -1].map((s) => [...Array(3)].map((_, i) => <V key={s + "" + i} s={[0.012, h * 0.84, D * 0.09]} p={[s * (W / 2 + 0.002), y0 + h / 2, D * 0.16 + i * D * 0.12 - D * 0.02]} m={m.shell} bev={0.005} />))}
      {[-1, 1].map((sx) => [0, 1].map((t) => <V key={sx + "" + t} s={[0.075, 0.075, D * 0.98]} p={[sx * (W / 2 - 0.031), y0 + (t ? h - 0.031 : 0.031), 0]} m={m.dark} bev={0.036} />))}
      <V s={[0.012, 0.07, 0.04]} p={[W / 2 + 0.006, y0 + h * 0.72, 0]} m={m.alu} />
      <Tube pts={[[-0.075, y0 + h - 0.004, 0], [-0.062, y0 + h + 0.03, 0], [0, y0 + h + 0.036, 0], [0.062, y0 + h + 0.03, 0], [0.075, y0 + h - 0.004, 0]]} r={0.011} m={m.dark} />
      <Tube pts={[[W / 2 - 0.004, y0 + h * 0.36, 0], [W / 2 + 0.03, y0 + h * 0.39, 0], [W / 2 + 0.034, y0 + h * 0.48, 0], [W / 2 + 0.03, y0 + h * 0.57, 0], [W / 2 - 0.004, y0 + h * 0.6, 0]]} r={0.01} m={m.dark} />
      {handle > 0 && <group>{[-1, 1].map((s) => <V key={s} s={[0.02, handle, 0.013]} p={[s * W * 0.24, y0 + h + handle / 2 - 0.01, -D * 0.3]} m={m.alu} bev={0.004} />)}<V s={[W * 0.48 + 0.045, 0.032, 0.028]} p={[0, y0 + h + handle, -D * 0.3]} m={m.dark} bev={0.012} /></group>}
      {[-1, 1].map((sx) => [-1, 1].map((sz) => <group key={sx + "" + sz} position={[sx * (W / 2 - 0.05), 0, sz * (D / 2 - 0.045)]}><V s={[0.056, 0.035, 0.056]} p={[0, y0 + 0.002, 0]} m={m.dark} bev={0.012} />{[-0.013, 0.013].map((q) => <group key={q} position={[q, 0.026, 0.006]} rotation={[0, 0, Math.PI / 2]}><mesh geometry={tyreG} material={m.tyre} /><mesh geometry={hubG} material={m.hub} /></group>)}</group>))}
      {tag && <Sticker p={[-W * 0.16, y0 + h * 0.3, D * 0.49 + 0.0118]} r={0.09} w={W * 0.42} />}
      {tag && <group><Tube pts={[[0.052, y0 + h + 0.044, 0.006], [0.05, y0 + h + 0.052, 0.03], [0.05, y0 + h + 0.03, D * 0.3], [0.05, y0 + h + 0.006, D * 0.5]]} r={0.0045} m={m.loop} /><BagTag p={[0.05, y0 + h + 0.012, D * 0.5 + 0.012]} /></group>}
    </group>
  );
};
// ── THE PACKED LEATHER CASE (the study's suitcase, now at the airport): tan hide body, darker bound edges and seam, two buckled straps pulled tight
//    over a slightly swollen front, brass corner caps, latches and rivets, a stitched handle, the airline's tag looped on it. Stands on y = 0, front +z.
const hideTex = () => { const t = canvasTex("e48_hide", 1024, 1024, (c, w, h) => { c.fillStyle = "#C98F56"; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5) * h, r = 30 + 150 * rnd(i * 7), g = c.createRadialGradient(x, y, 0, x, y, r), a = 0.05 + 0.13 * rnd(i * 11); const k = rnd(i * 13) > 0.5 ? "96,54,24" : "232,178,120"; g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "70,38,16" : "240,196,146"},${0.16 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 2, 2); } for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(${rnd(i) > 0.5 ? "74,40,18" : "244,206,160"},${0.12 + 0.24 * rnd(i * 3)})`; c.lineWidth = 1 + 1.4 * rnd(i * 5); const x = rnd(i * 7) * w, y = rnd(i * 9) * h, a = rnd(i * 11) * 6.28, L = 20 + 130 * rnd(i * 13); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + 10, y + Math.sin(a) * L * 0.5, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
let _hide = null; const hideM = () => (_hide ??= (() => { const m = TN("brown_leather", 0.2, "#A07971", { rough: 0.72, ns: 1.0 }).clone(); m.map = hideTex(); return m; })());
export const LeatherCase = ({ w = 0.68, h = 0.47, d = 0.22 }) => {
  const m = useMemo(() => ({ strap: TN("brown_leather", 0.12, "#40201A", { rough: 0.62, ns: 1.1 }), brass: TN("Metal009", 0.1, "#D0A04C", { rough: 0.28, metal: 0.92, ns: 0.3 }), seam: TN("Fabric030", 0.05, "#2A170C", { rough: 0.9 }), thread: S("#E8CFA2", 0.8), loop: S("#F2F1EC", 0.6), foot: S("#1A1512", 0.8) }), []);
  // the packed case: both faces swell between the edges
  const body = useMemo(() => { const g = new RoundedBoxGeometry(w, h, d, 14, 0.032).clone(); const P = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < P.count; i++) { const x = P.getX(i) / (w / 2), y = P.getY(i) / (h / 2), z = P.getZ(i); const b = 0.02 * Math.pow(Math.max(0, 1 - x * x), 0.8) * Math.pow(Math.max(0, 1 - y * y), 0.8); P.setZ(i, z + Math.sign(z) * b * Math.min(1, Math.abs(z) / (d * 0.4))); uv.setXY(i, P.getX(i) * 1.5 + 0.5, P.getY(i) * 1.5 + 0.5 + (Math.abs(z) < d / 2 - 0.035 ? z * 1.5 : 0)); } g.computeVertexNormals(); return g; }, []);
  const rivet = useMemo(() => new THREE.SphereGeometry(0.0055, 14, 10), []);
  const cap = useMemo(() => new RoundedBoxGeometry(0.075, 0.075, d + 0.008, 5, 0.034), []);
  const bz = (x, y) => d / 2 + 0.02 * Math.pow(Math.max(0, 1 - (x / (w / 2)) ** 2), 0.8) * Math.pow(Math.max(0, 1 - (y / (h / 2)) ** 2), 0.8);
  const straps = useMemo(() => [-0.19, 0.19].map((x) => { const n = 40, R = []; const rc = 0.032, arc = (s, up) => [...Array(9)].map((_, i) => { const q = (up ? i / 8 : 1 - i / 8) * Math.PI / 2, y = s * (h / 2 - rc + (rc + 0.001) * Math.sin(q)); return [y, bz(x, y) - d / 2 + d / 2 - rc + (rc + 0.001) * Math.cos(q)]; }); R.push(...arc(-1, false)); for (let i = 1; i < n; i++) { const y = -h / 2 + rc + (h - 2 * rc) * (i / n); R.push([y, bz(x, y) + 0.001]); } R.push(...arc(1, true)); const pts = [[-h / 2 - 0.004, 0], [-h / 2 - 0.004, 0.024], ...R, [h / 2 + 0.004, 0.024], [h / 2 + 0.004, 0]]; const pos = [], uv = [], idx = [], t = 0.004, hw = 0.019; pts.forEach(([y, z], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], ty = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(ty, tz) || 1, ny = -tz / l, nz = ty / l; [[-hw, 0], [-hw, t], [hw, t], [hw, 0]].forEach(([dx, q]) => { pos.push(x + dx, y + ny * q, z + nz * q); uv.push(dx + q, y + z); }); if (i) for (let j = 0; j < 3; j++) { const p = (i - 1) * 4 + j, q = p + 4; idx.push(p, p + 1, q, p + 1, q + 1, q); } }); const g0 = new THREE.BufferGeometry(); g0.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g0.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g0.setIndex(idx); const g = g0.toNonIndexed(); g.computeVertexNormals(); return g; }), []);
  const strapM = useMemo(() => { const q = m.strap.clone(); q.side = THREE.DoubleSide; return q; }, [m]);
  const cy = h / 2 + 0.012;
  return (
    <group>
      <group position={[0, cy, 0]}>
        <mesh geometry={body} material={hideM()} />
        <V s={[w + 0.004, h + 0.004, 0.012]} p={[0, 0, 0]} m={m.seam} bev={0.005} />{[-0.012, 0.012].map((z) => <V key={z} s={[w + 0.007, h + 0.007, 0.011]} p={[0, 0, z]} m={m.strap} bev={0.005} />)}
        {[-1, 1].map((sx) => [-1, 1].map((sy) => <group key={sx + "" + sy}><mesh position={[sx * (w / 2 - 0.0325), sy * (h / 2 - 0.0325), 0]} geometry={cap} material={m.brass} />{[[-0.02, 0.0], [0.0, -0.02]].map(([a, b], i) => <mesh key={i} position={[sx * (w / 2 - 0.036 + a * 0.6), sy * (h / 2 - 0.036 + b * 0.6), d / 2 + 0.005]} geometry={rivet} material={m.brass} />)}</group>))}
        {straps.map((g, i) => <mesh key={i} geometry={g} material={strapM} />)}
        {[-0.19, 0.19].map((x) => { const y = 0.09, z = bz(x, y) + 0.0075; return <group key={x} position={[x, y, z]}>{[[0.054, 0.007, 0, 0.022], [0.054, 0.007, 0, -0.022], [0.007, 0.05, -0.0235, 0], [0.007, 0.05, 0.0235, 0]].map(([a, b, q, r], k) => <V key={k} s={[a, b, 0.006]} p={[q, r, 0]} m={m.brass} bev={0.0025} />)}<V s={[0.005, 0.03, 0.004]} p={[0, -0.007, 0.004]} m={m.brass} bev={0.0018} /><V s={[0.046, 0.014, 0.005]} p={[0, -0.05, -0.0005]} m={m.strap} bev={0.002} />{[0, 1, 2].map((k) => <mesh key={k} position={[0, -0.085 - k * 0.026, -0.002]} geometry={rivet} scale={[0.6, 0.6, 0.25]} material={m.seam} />)}</group>; })}
        {/* the latches on the top edge and the handle on its brass rings */}
        {[-0.1, 0.1].map((x) => <group key={x} position={[x * 2.62, h / 2 + 0.006, 0]}><V s={[0.05, 0.01, 0.062]} p={[0, 0, 0]} m={m.brass} bev={0.003} /><V s={[0.026, 0.01, 0.03]} p={[0, 0.007, 0.006]} m={m.brass} bev={0.003} /></group>)}
        {[-0.082, 0.082].map((x) => <V key={x} s={[0.026, 0.03, 0.02]} p={[x, h / 2 + 0.014, 0]} m={m.brass} bev={0.005} />)}
        <Tube pts={[[-0.082, h / 2 + 0.024, 0], [-0.072, h / 2 + 0.05, 0], [-0.03, h / 2 + 0.063, 0], [0.03, h / 2 + 0.063, 0], [0.072, h / 2 + 0.05, 0], [0.082, h / 2 + 0.024, 0]]} r={0.0125} m={m.strap} />
        {/* the airline's tag, looped round the handle */}
        <Tube pts={[[0.036, h / 2 + 0.078, -0.002], [0.036, h / 2 + 0.079, 0.018], [0.037, h / 2 + 0.05, d * 0.32], [0.038, h / 2 + 0.018, d * 0.52]]} r={0.005} m={m.loop} />
        <group position={[0.038, h / 2 + 0.022, d * 0.5 + 0.006]} rotation={[-0.03, 0, 0.05]}><BagTag p={[0, 0, 0]} w={0.074} /></group>
      </group>
      {[-1, 1].map((sx) => [-1, 1].map((sz) => <mesh key={sx + "" + sz} position={[sx * (w / 2 - 0.07), 0.008, sz * (d / 2 - 0.05)]} geometry={rivet} scale={[2, 1.4, 2]} material={m.brass} />))}
    </group>
  );
};
