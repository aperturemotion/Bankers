// @ts-nocheck
// ★ V48 builder E — a twin-engine narrow-body airliner (33 m, 34 m span), no airline: white skin with panel lines, a navy fin and a navy cheat
//   line, window rows, doors, a cockpit, real engines (lip, fan, spinner, core), flap fairings, gear. Local axes: nose at x = 0 pointing −x,
//   tail +x, port (left) side +z; y = 0 is the fuselage centre line, the ground is at y = −GROUND.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { S, TN } from "./req_kit";
import { loft, lathe, Bar, V } from "./e48_kit";

export const PL = { L: 33, R: 1.975, GROUND: 3.85 };
const { L, R } = PL;
const rAt = (s) => { if (s < 6) { const t = Math.max(0, s / 6); return Math.max(0.02, R * Math.pow(1 - Math.pow(1 - t, 2.1), 0.62)); } if (s > 21) { const t = (s - 21) / 12; return R * (1 - 0.9 * Math.pow(t, 1.75)); } return R; };
const cAt = (s) => { if (s < 6) { const t = s / 6; return -0.5 * (1 - t) * (1 - t); } if (s > 21) { const t = (s - 21) / 12; return 1.32 * Math.pow(t, 1.75); } return 0; };
const CW = 4096, CH = 2048;
const X = (s) => (s / L) * CW, Y = (deg) => (1 - deg / 360) * CH;
const both = (fn) => { fn((d) => d); fn((d) => 360 - d); };
const WIN_D = 99;   // the window row's angle from the belly
const doors = [[4.6, 0.86, 74, 126], [28.2 - 3.4, 0.8, 76, 124]];
const poly = (c, pts, map) => { c.beginPath(); pts.forEach(([s, d], i) => (i ? c.lineTo(X(s), Y(map(d))) : c.moveTo(X(s), Y(map(d))))); c.closePath(); };
const COCK = [[[1.42, 176.5], [1.5, 152], [2.34, 153], [2.3, 176.5]], [[1.53, 148], [1.86, 127], [2.7, 131], [2.39, 149]], [[1.98, 124], [2.52, 114], [3.12, 122], [2.78, 128]]];
const skinTex = () => canvasTex("e48_skin_v3", CW, CH, (c, w, h) => {
  c.fillStyle = "#E9EDF2"; c.fillRect(0, 0, w, h);
  // the belly: a cool grey
  both((m) => { c.fillStyle = "#AEB8C6"; const a = Y(m(0)), b = Y(m(48)); c.fillRect(0, Math.min(a, b), w, Math.abs(a - b)); });
  // weathering: faint streaks aft of every frame
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(70,84,104,${0.035 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 40 + 160 * rnd(i * 5), 1 + 2 * rnd(i * 11)); }
  // panel joints: frames every 1.6 m, stringers
  c.strokeStyle = "rgba(50,64,88,0.5)"; c.lineWidth = 1.6;
  for (let s = 2.9; s < 32; s += 1.6) { c.beginPath(); c.moveTo(X(s), 0); c.lineTo(X(s), h); c.stroke(); }
  both((m) => [52, 80, 126, 152].forEach((d) => { c.beginPath(); c.moveTo(X(3), Y(m(d))); c.lineTo(X(31), Y(m(d))); c.stroke(); }));
  // the navy cheat line under the windows, tapering at the nose
  both((m) => { c.fillStyle = "#12417E"; c.beginPath(); c.moveTo(X(1.2), Y(m(80))); c.lineTo(X(5), Y(m(75))); c.lineTo(X(24), Y(m(75))); c.lineTo(X(33), Y(m(112))); c.lineTo(X(33), Y(m(92))); c.lineTo(X(24), Y(m(63))); c.lineTo(X(5), Y(m(63))); c.closePath(); c.fill();
    c.fillStyle = "#6FA2DC"; c.beginPath(); c.moveTo(X(2.2), Y(m(63))); c.lineTo(X(24), Y(m(60.5))); c.lineTo(X(33), Y(m(89))); c.lineTo(X(33), Y(m(86))); c.lineTo(X(24), Y(m(57.5))); c.lineTo(X(5), Y(m(57.5))); c.closePath(); c.fill(); });
  // cabin windows
  both((m) => { for (let s = 6.3; s < 27.5; s += 0.533) { if (doors.some((d) => Math.abs(s - d[0]) < 0.7)) continue; const x = X(s), y = Y(m(WIN_D)); c.fillStyle = "#B9C3D0"; c.beginPath(); c.ellipse(x, y, 17, 26, 0, 0, 7); c.fill(); c.fillStyle = "#1A2434"; c.beginPath(); c.ellipse(x, y, 13, 21, 0, 0, 7); c.fill(); } });
  // doors: outline, sill plate, small window
  both((m) => doors.forEach(([s, dw, a, b]) => { const x = X(s - dw / 2), ww = X(dw), y0 = Math.min(Y(m(a)), Y(m(b))), hh = Math.abs(Y(m(a)) - Y(m(b))); c.strokeStyle = "rgba(28,40,60,0.85)"; c.lineWidth = 4; c.beginPath(); c.roundRect(x, y0, ww, hh, 16); c.stroke(); c.fillStyle = "#1A2434"; c.beginPath(); c.ellipse(x + ww / 2, Y(m(106)), 9, 13, 0, 0, 7); c.fill(); }));
  // the cockpit glazing in its dark frame
  both((m) => COCK.forEach((q) => { poly(c, q, m); c.fillStyle = "#0A111C"; c.fill(); c.strokeStyle = "#2B3543"; c.lineWidth = 7; c.stroke(); }));
  // access panels, static ports and rivet rows round the nose
  both((m) => { c.strokeStyle = "rgba(46,60,84,0.55)"; c.lineWidth = 2.5; [[2.3, 92, 0.5, 9], [3.3, 70, 0.6, 12], [3.5, 100, 0.36, 7], [1.7, 60, 0.42, 14], [5.6, 58, 0.5, 9]].forEach(([s, d, ds, dd]) => { const y = Math.min(Y(m(d)), Y(m(d + dd))); c.strokeRect(X(s), y, X(ds), Math.abs(Y(m(d)) - Y(m(d + dd)))); });
    c.fillStyle = "rgba(50,62,84,0.5)"; for (let s = 1.05; s < 31; s += 0.075) for (const d of [53.5, 81.5, 127.5, 153.5]) c.fillRect(X(s), Y(m(d)), 2, 2); c.fillStyle = "#8C97A6"; [[2.05, 84], [2.35, 80]].forEach(([s, d]) => { c.beginPath(); c.arc(X(s), Y(m(d)), 9, 0, 7); c.fill(); }); });
  // the radome joint
  c.strokeStyle = "rgba(40,54,76,0.6)"; c.lineWidth = 3; c.beginPath(); c.moveTo(X(0.95), 0); c.lineTo(X(0.95), h); c.stroke();
});
// roughness (g): paint 0.42, glass 0.06
const roughTex = () => { const t = canvasTex("e48_skinr_v2", 2048, 1024, (c, w, h) => {
  c.setTransform(0.5, 0, 0, 0.5, 0, 0); c.fillStyle = "rgb(0,112,0)"; c.fillRect(0, 0, CW, CH);
  for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(0,${90 + 70 * rnd(i)},0,0.35)`; c.fillRect(rnd(i * 3) * CW, rnd(i * 7) * CH, 60 + 200 * rnd(i * 5), 3 + 20 * rnd(i * 11)); }
  both((m) => { COCK.forEach((q) => { poly(c, q, m); c.fillStyle = "rgb(0,14,0)"; c.fill(); }); for (let s = 6.3; s < 27.5; s += 0.533) { c.fillStyle = "rgb(0,20,0)"; c.beginPath(); c.ellipse(X(s), Y(m(WIN_D)), 13, 21, 0, 0, 7); c.fill(); } });
  c.setTransform(1, 0, 0, 1, 0, 0);
}); t.colorSpace = THREE.NoColorSpace; return t; };
// lit cabin windows (a warm cabin at dusk): some shades half down
const litTex = () => canvasTex("e48_skine_v2", CW, CH, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  let i = 0; both((m) => { for (let s = 6.3; s < 27.5; s += 0.533, i++) { if (doors.some((d) => Math.abs(s - d[0]) < 0.7)) continue; const k = rnd(i * 13 + 5); if (k < 0.12) continue; c.save(); c.beginPath(); c.ellipse(X(s), Y(m(WIN_D)), 12, 20, 0, 0, 7); c.clip(); c.fillStyle = k > 0.75 ? "#8F6E3E" : "#E3B06A"; const up = m(1) === 1; const yy = Y(m(WIN_D)); c.fillRect(X(s) - 20, k > 0.6 ? (up ? yy - 2 : yy - 30) : yy - 30, 40, k > 0.6 ? 32 : 60); c.restore(); } });
  both((m) => COCK.forEach((q) => { poly(c, q, m); c.fillStyle = "#1B2430"; c.fill(); }));
});
// the wing skin: metal grey, spar and panel lines, control-surface gaps
const wingTex = () => canvasTex("e48_wing_v1", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#B4BDC9"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(60,72,92,${0.06 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 2 + 3 * rnd(i), 20 + 90 * rnd(i * 5)); }
  c.strokeStyle = "rgba(48,60,80,0.45)"; c.lineWidth = 2; for (let i = 1; i < 16; i++) { c.beginPath(); c.moveTo((i / 16) * w, 0); c.lineTo((i / 16) * w, h); c.stroke(); }
  c.lineWidth = 3; [0.12, 0.3, 0.7, 0.88].forEach((v) => { c.beginPath(); c.moveTo(0, v * h); c.lineTo(w, v * h); c.stroke(); });
});
const airfoil = (x0, y0, z0, ch, th, vert = false) => {
  const n = 14, top = [], bot = [];
  for (let i = 0; i <= n; i++) { const t = 0.5 * (1 + Math.cos((Math.PI * i) / n)); const y = 5 * th * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4); top.push([t, y]); bot.push([t, -y * (vert ? 1 : 0.75)]); }
  const lp = [...top, ...bot.reverse().slice(1)];
  return lp.map(([t, y]) => (vert ? [x0 + t * ch, y0, z0 + y * ch] : [x0 + t * ch, y0 + y * ch, z0]));
};
const wingG = (secs, sgn, vert = false) => loft(secs.map((q) => airfoil(q[0], q[1], q[2] * sgn, q[3], q[4], vert)), { capB: true });
export const WING = [[10.6, -1.2, 1.2, 7.4, 0.14], [13.3, -0.72, 6.4, 4.6, 0.12], [15.9, -0.25, 11.5, 3.0, 0.11], [18.6, 0.28, 16.6, 1.55, 0.1], [19.2, 0.75, 17.1, 1.2, 0.09], [20.4, 2.3, 17.6, 0.62, 0.08]];
export const ENG = { x: 9.5, y: -2.02, z: 5.75, r: 1.14 };
const double = (m) => { const x = m.clone(); x.side = THREE.DoubleSide; return x; };

const Engine = ({ z, m }) => {
  const outer = useMemo(() => lathe([[0.93, 0.0], [1.0, -0.02], [1.06, 0.04], [1.1, 0.16]], 64), []);
  const cowl = useMemo(() => lathe([[1.1, 0.16], [1.17, 0.6], [1.19, 1.2], [1.15, 2.1], [1.03, 2.95], [0.98, 3.05], [0.9, 2.95], [0.88, 2.6]], 64), []);
  const inner = useMemo(() => lathe([[0.93, 0.0], [0.88, 0.12], [0.87, 0.5], [0.88, 0.95]], 64), []);
  const core = useMemo(() => lathe([[0.62, 2.3], [0.6, 3.3], [0.44, 3.95], [0.38, 3.95], [0.34, 3.6]], 48), []);
  const plug = useMemo(() => lathe([[0.3, 3.5], [0.26, 4.0], [0.02, 4.7]], 32), []);
  const fan = useMemo(() => { const g = []; for (let i = 0; i < 30; i++) { const b = new THREE.BoxGeometry(0.6, 0.014, 0.17); b.translate(0.56, 0, 0); b.rotateX(0.75); b.rotateY((i / 30) * Math.PI * 2); g.push(b); } return mergeGeometries(g); }, []);
  const spin = useMemo(() => lathe([[0.001, -0.42], [0.09, -0.36], [0.2, -0.2], [0.27, 0]], 40), []);
  return (
    <group position={[ENG.x, ENG.y, z]} rotation={[0, 0, -Math.PI / 2]}>
      <mesh geometry={outer} material={m.lip} /><mesh geometry={cowl} material={m.cowl} /><mesh geometry={inner} material={m.inner} />
      <mesh position={[0, 0.9, 0]} geometry={useMemo(() => new THREE.CircleGeometry(0.89, 48).rotateX(Math.PI / 2), [])} material={m.black} />
      <mesh position={[0, 0.72, 0]} geometry={fan} material={m.blade} /><mesh position={[0, 0.72, 0]} geometry={spin} material={m.spin} />
      <mesh geometry={core} material={m.core} /><mesh geometry={plug} material={m.core} />
      <mesh position={[0, 2.4, 0]} geometry={useMemo(() => new THREE.RingGeometry(0.58, 0.9, 48).rotateX(-Math.PI / 2), [])} material={m.black} />
    </group>
  );
};
const Wheel = ({ p, r, w, m }) => <group position={p} rotation={[Math.PI / 2, 0, 0]}><mesh geometry={useMemo(() => lathe([[r * 0.5, -w / 2], [r * 0.86, -w / 2], [r * 0.97, -w * 0.36], [r, -w * 0.15], [r, w * 0.15], [r * 0.97, w * 0.36], [r * 0.86, w / 2], [r * 0.5, w / 2]], 40), [])} material={m.tyre} /><mesh geometry={useMemo(() => new THREE.CylinderGeometry(r * 0.52, r * 0.52, w * 0.8, 32), [])} material={m.hub} /></group>;

/** gear: true for the parked aeroplane; lit: warm cabin windows */
export const Airliner = ({ p = [0, 0, 0], ry = 0, rz = 0, gear = true, lit = 0.9, night = false, ns = false }) => {
  const m = useMemo(() => {
    const met = (c, r, k) => TN("Metal009", 0.8, c, { rough: r, metal: k, ns: 0.25 });
    return {
      skin: new THREE.MeshPhysicalMaterial({ map: skinTex(), roughnessMap: roughTex(), roughness: 1, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.18, emissive: "#FFFFFF", emissiveMap: litTex(), emissiveIntensity: lit, envMapIntensity: 0.9 }),
      wing: double(new THREE.MeshStandardMaterial({ map: wingTex(), roughness: 0.42, metalness: 0.35 })),
      navy: double(TN("Metal009", 1.2, "#12417E", { rough: 0.4, metal: 0.1, ns: 0.2 })), lip: double(met("#D7DDE6", 0.22, 0.95)), cowl: double(met("#E3E8EF", 0.4, 0.15)),
      inner: double(met("#7E8896", 0.5, 0.4)), core: double(met("#6A5F55", 0.38, 0.9)), blade: met("#565F6C", 0.35, 0.85), spin: double(met("#22272F", 0.4, 0.5)), black: double(S("#0A0C10", 0.9)),
      strut: met("#C9D0D9", 0.35, 0.8), tyre: S("#15171A", 0.9), hub: met("#AEB6C0", 0.4, 0.8), white: met("#DDE3EA", 0.45, 0.1),
    };
  }, []);
  const g = useMemo(() => {
    const ss = [0.004, 0.03, 0.09, 0.2, 0.36, 0.6, 0.9, 1.25, 1.65, 2.1, 2.6, 3.2, 3.9, 4.7, 5.4, 6, 9, 13, 17, 21, 22.5, 24, 25.5, 27, 28.5, 30, 31.2, 32.2, 32.8, 33];
    const n = 56, rings = ss.map((s) => [...Array(n + 1)].map((_, j) => { const a = (j / n) * Math.PI * 2, r = rAt(s); return [s, cAt(s) - Math.cos(a) * r, Math.sin(a) * r]; }));
    const body = loft(rings, { capB: true, us: ss.map((s) => s / L) });
    // the wing-body fairing under the belly
    const fr = [9.4, 10.2, 11.5, 13.5, 16, 18, 19.6, 20.6].map((s) => { const t = (s - 9.4) / 11.2, k = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t))), 0.55); return [...Array(33)].map((_, j) => { const a = (j / 32) * Math.PI * 2; return [s, -1.25 - Math.cos(a) * (0.35 + 0.75 * k), Math.sin(a) * (0.6 + 1.55 * k)]; }); });
    const fair = [];
    for (const [z, x, y, l] of [[3.1, 16.6, -1.55, 2.2], [8.4, 17.4, -0.85, 2.5], [11.6, 18.1, -0.5, 2.0]]) for (const s of [1, -1]) { const e = new THREE.SphereGeometry(1, 20, 14); e.scale(l, 0.2, 0.16); e.translate(x + 0.6, y, z * s); fair.push(e); }
    const pyl = []; for (const s of [1, -1]) pyl.push(loft([[ENG.x + 0.9, ENG.y + 1.12, 0.05, 2.4], [ENG.x + 2.0, ENG.y + 1.3, 0.16, 3.6], [ENG.x + 3.4, -0.72, 0.15, 3.0]].map(([x, y, t, ch]) => airfoil(x, y, ENG.z * s, ch, t / ch * 1.6, true)), { capB: true }));
    return {
      body, fairing: loft(fr), wings: [wingG(WING, 1), wingG(WING, -1)], flaps: mergeGeometries(fair), pyl: mergeGeometries(pyl),
      fin: loft([[24.4, 1.4, 0, 6.6, 0.1], [26.2, 2.6, 0, 5.2, 0.1], [29.6, 7.3, 0, 2.5, 0.09], [29.9, 7.6, 0, 2.1, 0.08]].map((q) => airfoil(q[0], q[1], q[2], q[3], q[4], true)), { capB: true }),
      stabs: [1, -1].map((s) => wingG([[28.0, 0.95, 0.3, 3.7, 0.1], [31.4, 1.5, 6.1, 1.4, 0.09]], s)),
    };
  }, []);
  const G = -PL.GROUND;
  return (
    <group position={p} rotation={[0, ry, rz]} userData={{ noShadow: ns }}>
      <mesh geometry={g.body} material={m.skin} /><mesh geometry={g.fairing} material={m.white} />
      {g.wings.map((w, i) => <mesh key={i} geometry={w} material={m.wing} />)}
      {g.stabs.map((w, i) => <mesh key={i} geometry={w} material={m.wing} />)}
      <mesh geometry={g.fin} material={m.navy} /><mesh geometry={g.flaps} material={m.white} /><mesh geometry={g.pyl} material={m.white} />
      <Engine z={ENG.z} m={m} /><Engine z={-ENG.z} m={m} />
      {/* wing-tip lights: red to port, green to starboard; a white tail light */}
      {[[18.6, 0.3, 16.7, "#FF4A3A"], [18.6, 0.3, -16.7, "#4BE08A"], [33.05, 1.32, 0, "#FFFFFF"]].map(([x, y, z, c], i) => <mesh key={i} position={[x, y, z]} userData={{ noShadow: true }}><sphereGeometry args={[0.07, 12, 8]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>)}
      {gear && (
        <group>
          <Bar a={[4.55, -1.7, 0]} b={[4.4, G + 0.38, 0]} r={0.09} m={m.strut} /><Bar a={[5.5, -1.75, 0]} b={[4.45, G + 1.0, 0]} r={0.045} m={m.strut} /><Bar a={[4.4, G + 0.38, -0.3]} b={[4.4, G + 0.38, 0.3]} r={0.05} m={m.strut} />
          {[-0.25, 0.25].map((z) => <Wheel key={z} p={[4.4, G + 0.38, z]} r={0.38} w={0.2} m={m} />)}
          {[-0.36, 0.36].map((z) => <V key={z} s={[1.5, 0.62, 0.03]} p={[5.1, -2.12, z]} m={m.white} bev={0.01} />)}
          {[-3.8, 3.8].map((z) => <group key={z}><Bar a={[17.1, -1.05, z * 1.04]} b={[17.1, G + 0.58, z]} r={0.13} m={m.strut} /><Bar a={[17.0, -1.2, z * 0.5]} b={[17.1, G + 1.5, z]} r={0.06} m={m.strut} /><Bar a={[17.1, G + 0.58, z - 0.5]} b={[17.1, G + 0.58, z + 0.5]} r={0.08} m={m.strut} />{[-0.44, 0.44].map((d) => <Wheel key={d} p={[17.1, G + 0.58, z + d]} r={0.58} w={0.4} m={m} />)}</group>)}
        </group>
      )}
    </group>
  );
};
