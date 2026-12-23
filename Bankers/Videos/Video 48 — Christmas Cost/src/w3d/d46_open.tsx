// @ts-nocheck
// ★ V45 v5 builder D — OPEN (1320–1428): A TRADING FLOOR AT BLUE DAWN, THE WORLD-CLOCK WALL AT 9:30 (REBUILD48 "OPEN").
//   "So every morning the market opens, his fortune gets a new price."
//   A big empty trading floor before the bell (station-local metres, the floor on y 0): four long rows of trading desks (light oak
//   veneer tops — Poly Haven grey_oak_veneer_01, CC0 — white pedestals, two or three monitors per seat, keyboards, mesh-back chairs in
//   grey fabric — ambientCG Fabric030), a grey-blue carpet-tile floor (ambientCG Carpet016), a plaster ceiling with long light troughs,
//   tall windows on the left with the blue first light over the city. At the far end the wall: walnut panelling (Poly Haven
//   american_walnut_veneer) carrying a row of five real station clocks with brass bezels and name plates — TOKYO, HONG KONG, NEW YORK
//   (the big one), LONDON, FRANKFURT — and below them the floor's big quote screen.
//   · the clocks run in real time: the second hands sweep, and on "opens," the minute hands step from 29 to 30 (NEW YORK 9:30);
//   · the desks' screens come on row by row from the far wall toward the camera, from "opens,";
//   · the quote screen: SPACEX / NASDAQ: SPCX; MARKET OPEN on "opens,"; $160.95 with CLOSE JUNE 12, 2026 on "fortune"; on "new" it rolls
//     to $152.41 with CLOSE DECEMBER 17, 2026, whole on "price." (each a real close).
//   The camera: one continuous crane — from close on the NEW YORK clock, down and back, to the quote screen above the lit floor.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { smoother, clamp01, rnd, canvasTex, Sky } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { useFace, Face, txt, rrect, width } from "./s46_screens";
import { WIN } from "./windows";
import { T46 } from "./d46_lay";
import { pbr } from "./d46_pbr";
import { ShadeLayer } from "./b_shade41";

export const O46O = [800, 0, 0];
const WALL_Z = -10, XW = 11, ZF = 8, CEIL = 5.6;
const ROWS_Z = [-6.2, -3.6, -1.0, 1.6];          // the desk rows (far → near)
const SEATS_X = Array.from({ length: 12 }, (_, i) => -8.25 + i * 1.5);
const CLK_Y = 4.3, CLOCKS = [
  { x: -1.0, y: 4.78, r: 0.25, city: "TOKYO", h: 23 }, { x: -1.0, y: 3.86, r: 0.25, city: "HONG KONG", h: 22 }, { x: 0, y: 4.3, r: 0.5, city: "NEW YORK", h: 9 },
  { x: 1.0, y: 4.78, r: 0.25, city: "LONDON", h: 14 }, { x: 1.0, y: 3.86, r: 0.25, city: "FRANKFURT", h: 15 },
];
export const QS = { y: 2.35, w: 2.6, h: 1.62 };   // the quote screen (centre height, size)
const B = (x0, x1, y0, y1, z0, z1, r = 0.004) => { const g = new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 2, Math.min(r, (x1 - x0) / 2.2, (y1 - y0) / 2.2, (z1 - z0) / 2.2)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };

// ── time ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** seconds past 9:29:00 at film frame f: real time, 9:30:00 exactly on "opens," */
const secAt = (f) => 60 + (f - T46().opens) / 30;
const handAngles = (f, hour) => {
  const s = secAt(f), sec = ((s % 60) + 60) % 60;
  const minStep = s >= 60 ? 30 : 29;
  // the minute hand steps on the full minute with a small damped spring (≤ 6°/f), like a station clock
  const k = (f - T46().opens);
  const step = k < 0 ? 0 : 1 - Math.exp(-k / 1.6) * Math.cos(k * 0.9);
  const minute = s >= 60 ? 29 + step : 29;
  return { sec: sec * 6, min: minute * 6 + (s >= 60 ? 0 : 0), hour: (hour % 12) * 30 + minute * 0.5, minStep };
};

// ── the clock dial (1024², a station clock: white enamel, bar markers, numerals, the maker-free face) ──────────────────────────
const dialTex = () => canvasTex("d46_dial2", 1024, 1024, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2;
  c.fillStyle = "#0E1420"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(cx, cy - 60, 40, cx, cy, R); g.addColorStop(0, "#FBFAF6"); g.addColorStop(0.85, "#EEEBE3"); g.addColorStop(1, "#D9D5CB");
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R - 4, 0, Math.PI * 2); c.fill();
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0;
    c.save(); c.translate(cx, cy); c.rotate(a); c.fillStyle = "#14161A";
    if (big) c.fillRect(-11, -R + 34, 22, 86); else c.fillRect(-4, -R + 34, 8, 30);
    c.restore();
  }
  c.fillStyle = "#14161A"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `600 92px ${FIGURE}`;
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; c.fillText(String(i), cx + Math.sin(a) * (R - 200), cy - Math.cos(a) * (R - 200) + 4); }
  const v = c.createRadialGradient(cx, cy, R * 0.7, cx, cy, R); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(40,30,10,0.18)");
  c.fillStyle = v; c.beginPath(); c.arc(cx, cy, R - 4, 0, Math.PI * 2); c.fill();
});
const plateTex = (city) => canvasTex("d46_plate_" + city, 1024, 192, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D9B46A"); g.addColorStop(0.5, "#B48A3E"); g.addColorStop(1, "#8E6A2C");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(255,240,200,${0.03 + rnd(i) * 0.05})`; c.fillRect(0, rnd(i * 3) * h, w, 1); }
  c.strokeStyle = "rgba(60,40,10,0.6)"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
  txt(c, city, w / 2, h / 2 + 34, { px: 96, wt: 800, color: "#2A1C06", align: "center", track: 14 });
});
const Clock = ({ k, f, M }) => {
  const C = CLOCKS[k], a = handAngles(f, C.h);
  const G = useMemo(() => {
    const r = C.r;
    const hand = (len, wid, tail) => { const s = new THREE.Shape(); s.moveTo(-wid / 2, -tail); s.lineTo(wid / 2, -tail); s.lineTo(wid * 0.35, len); s.lineTo(-wid * 0.35, len); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: false }); return g; };
    return {
      bezel: new THREE.TorusGeometry(r + 0.02, 0.028, 24, 96), back: new THREE.CylinderGeometry(r + 0.03, r + 0.03, 0.06, 96).rotateX(Math.PI / 2),
      dial: new THREE.CircleGeometry(r, 96),
      hour: hand(r * 0.55, r * 0.085, r * 0.12), min: hand(r * 0.82, r * 0.065, r * 0.14),
      sec: hand(r * 0.86, r * 0.018, r * 0.22), boss: new THREE.CylinderGeometry(r * 0.05, r * 0.05, 0.012, 32).rotateX(Math.PI / 2),
      plate: new RoundedBoxGeometry(r * 1.85, r * 0.34, 0.012, 2, 0.004),
    };
  }, []);
  const pm = useMemo(() => new THREE.MeshStandardMaterial({ map: plateTex(C.city), roughness: 0.35, metalness: 0.7 }), []);
  const R = (deg) => -deg * Math.PI / 180;
  return (
    <group position={[C.x, C.y, WALL_Z + 0.06]}>
      <mesh geometry={G.back} material={M.clockBack} position={[0, 0, -0.01]} />
      <mesh geometry={G.dial} material={M.dial} position={[0, 0, 0.022]} />
      <mesh geometry={G.bezel} material={M.brass} position={[0, 0, 0.024]} />
      <mesh geometry={G.hour} material={M.hand} position={[0, 0, 0.026]} rotation={[0, 0, R(a.hour)]} />
      <mesh geometry={G.min} material={M.hand} position={[0, 0, 0.032]} rotation={[0, 0, R(a.min)]} />
      <mesh geometry={G.sec} material={M.sec} position={[0, 0, 0.038]} rotation={[0, 0, R(a.sec)]} />
      <mesh geometry={G.boss} material={M.sec} position={[0, 0, 0.044]} />
      <mesh geometry={G.plate} material={[M.brass, M.brass, M.brass, M.brass, pm, M.brass]} position={[0, -C.r - C.r * 0.3, 0.0]} />
    </group>
  );
};

// ── the quote screen ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const QW = 2048, QH = Math.round(2048 * QS.h / QS.w);
const quoteState = (f) => {
  const t = T46(), q = (v) => Math.round(v * 50) / 50;
  return { open: q(smoother((f - t.opens) / 6)), p1: q(smoother((f - t.fortune) / 6)), roll: q(smoother((f - t.anew) / 6)) };
};
const priceBlock = (c, price, label, y, alpha) => {
  if (alpha <= 0) return;
  c.save(); c.globalAlpha = alpha;
  txt(c, price, QW / 2, y, { px: 430, wt: 800, color: "#FFFFFF", align: "center", tab: true });
  txt(c, label, QW / 2, y + 170, { px: 92, wt: 700, color: "#9CC3F0", align: "center", track: 8 });
  c.restore();
};
const drawQuote = (c, s) => {
  const w = QW, h = QH;
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#04122A"); g.addColorStop(1, "#020914"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  // the LED pitch
  c.fillStyle = "rgba(0,0,0,0.22)"; for (let y = 0; y < h; y += 6) c.fillRect(0, y, w, 2);
  // header
  txt(c, "SPACEX", 90, 170, { px: 120, wt: 800, color: "#FFFFFF", track: 10 });
  txt(c, "NASDAQ: SPCX", w - 90, 170, { px: 84, wt: 700, color: "#9CC3F0", align: "right", track: 6 });
  c.fillStyle = "#1C3D6E"; c.fillRect(80, 236, w - 160, 5);
  // MARKET OPEN
  if (s.open > 0) {
    c.save(); c.globalAlpha = s.open;
    c.fillStyle = "#38D07A"; c.beginPath(); c.arc(w / 2 - 330, 340, 26, 0, Math.PI * 2); c.fill();
    txt(c, "MARKET OPEN", w / 2 + 30, 372, { px: 96, wt: 800, color: "#FFFFFF", align: "center", track: 12 });
    c.restore();
  }
  // the price (clipped band; the new close rolls up into place)
  const y0 = 880, band = [470, h - 60];
  c.save(); c.beginPath(); c.rect(0, band[0], w, band[1] - band[0]); c.clip();
  const off = (band[1] - band[0]) * 0.75;
  priceBlock(c, "$160.95", "CLOSE  JUNE 12, 2026", y0 - s.roll * off, s.p1 * (1 - s.roll) * (1 - s.roll));
  priceBlock(c, "$152.41", "CLOSE  DECEMBER 17, 2026", y0 + (1 - s.roll) * off, s.roll);
  c.restore();
  // the frame's inner edge
  c.strokeStyle = "#0B1E3A"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
};
const QuoteFace = ({ f }) => {
  const s = quoteState(f);
  const m = useFace("d46quote", QW, QH, JSON.stringify(s), (c) => drawQuote(c, s), 1, true);
  return <Face w={QS.w} h={QS.h} m={m} />;
};

// ── the desks' screens: three kinds of market page with no figures (candles, a depth ladder, a line) ──────────────────────────
const deskTex = (k) => canvasTex("d46_desk_scr_" + k, 512, 320, (c, w, h) => {
  c.fillStyle = "#06162E"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#0E2A52"; c.fillRect(0, 0, w, 26);
  for (let i = 0; i < 4; i++) { c.fillStyle = "rgba(140,190,255,0.5)"; c.fillRect(10 + i * 60, 9, 40, 8); }
  if (k === 0) { // candles
    let y = 180; for (let i = 0; i < 34; i++) { const d = (rnd(i * 3.3) - 0.48) * 30; const up = d < 0; c.fillStyle = up ? "#36C27A" : "#E2505C"; const x = 16 + i * 14; c.fillRect(x + 4, Math.min(y, y + d) - 10, 2, Math.abs(d) + 20); c.fillRect(x, Math.min(y, y + d), 10, Math.max(3, Math.abs(d))); y = Math.max(60, Math.min(280, y + d)); }
  } else if (k === 1) { // a depth ladder: bars only
    for (let i = 0; i < 12; i++) { const r = rnd(i * 7.1); c.fillStyle = i < 6 ? "rgba(54,194,122,0.7)" : "rgba(226,80,92,0.7)"; c.fillRect(i < 6 ? 256 - r * 220 : 256, 40 + i * 22, r * 220, 16); }
    c.fillStyle = "#1C3D6E"; c.fillRect(255, 36, 2, 270);
  } else { // a line with area
    c.beginPath(); let y = 220; c.moveTo(0, h); for (let x = 0; x <= w; x += 8) { y += (rnd(x * 0.31) - 0.5) * 16; y = Math.max(70, Math.min(290, y)); c.lineTo(x, y); } c.lineTo(w, h); c.closePath();
    const g = c.createLinearGradient(0, 60, 0, h); g.addColorStop(0, "rgba(85,194,255,0.45)"); g.addColorStop(1, "rgba(85,194,255,0)"); c.fillStyle = g; c.fill();
    c.strokeStyle = "#7FC8FF"; c.lineWidth = 3; c.beginPath(); y = 220; for (let x = 0; x <= w; x += 8) { y += (rnd(x * 0.31) - 0.5) * 16; y = Math.max(70, Math.min(290, y)); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  for (let y = 0; y < h; y += 40) { c.fillStyle = "rgba(60,100,160,0.18)"; c.fillRect(0, y, w, 1); }
});
const rowOn = (f, r) => { const a = T46().opens + 2 + r * 5; return Math.round(smoother((f - a) / 6) * 20) / 20; };   // far row first

const inst = (geo, mat, mats, castShadow = true) => {
  const m = new THREE.InstancedMesh(geo, mat, mats.length);
  mats.forEach((x, i) => m.setMatrixAt(i, x)); m.instanceMatrix.needsUpdate = true; m.castShadow = castShadow; m.receiveShadow = true;
  return m;
};
const T = (x, y, z, ry = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(1, 1, 1));

const Floor = ({ f, M }) => {
  // per seat: desk top segment, two monitors (three on every third seat), a keyboard, a chair; the desks face the clock wall (−z)
  const D = useMemo(() => {
    const top = new RoundedBoxGeometry(1.48, 0.035, 0.86, 2, 0.006);
    const ped = new RoundedBoxGeometry(0.42, 0.68, 0.7, 2, 0.008);
    const screenWall = new RoundedBoxGeometry(1.48, 0.06, 0.06, 2, 0.01);
    const monBody = mergeGeometries([new RoundedBoxGeometry(0.56, 0.34, 0.03, 2, 0.006), new RoundedBoxGeometry(0.05, 0.22, 0.03, 2, 0.006).translate(0, -0.25, -0.03), new RoundedBoxGeometry(0.22, 0.012, 0.16, 2, 0.004).translate(0, -0.355, -0.02)]);
    const monFace = new THREE.PlaneGeometry(0.535, 0.315);
    const kb = new RoundedBoxGeometry(0.42, 0.016, 0.14, 2, 0.004);
    const seat = new RoundedBoxGeometry(0.5, 0.08, 0.48, 3, 0.03), back = new RoundedBoxGeometry(0.46, 0.52, 0.06, 3, 0.03), post = new THREE.CylinderGeometry(0.025, 0.025, 0.42, 16), star = new THREE.CylinderGeometry(0.3, 0.3, 0.03, 5);
    const desk = [], peds = [], mons = [], faces = [[], [], [], []], kbs = [], seats = [], backs = [], posts = [], stars = [];
    ROWS_Z.forEach((z, r) => SEATS_X.forEach((x, i) => {
      desk.push(T(x, 0.74, z)); if (i % 2 === 0) peds.push(T(x - 0.5, 0.36, z - 0.02));
      const n = i % 3 === 1 ? 3 : 2;
      for (let k = 0; k < n; k++) { const dx = (k - (n - 1) / 2) * 0.575, yaw = n === 3 ? (k - 1) * -0.22 : (k - 0.5) * -0.14; mons.push(T(x + dx, 1.19, z - 0.26, yaw)); faces[r].push(new THREE.Matrix4().multiplyMatrices(T(x + dx, 1.19, z - 0.26, yaw), T(0, 0, 0.0165)).multiply(new THREE.Matrix4().makeRotationY(0)).premultiply(new THREE.Matrix4())); }
      kbs.push(T(x, 0.766, z + 0.14));
      const cz = z + 0.72 + rnd(r * 31 + i) * 0.12, cy = rnd(r * 17 + i * 3) * 0.5 - 0.25;
      seats.push(T(x, 0.47, cz, cy)); backs.push(new THREE.Matrix4().multiplyMatrices(T(x, 0.47, cz, cy), T(0, 0.33, 0.24))); posts.push(T(x, 0.24, cz)); stars.push(T(x, 0.05, cz, cy));
    }));
    return { top, ped, monBody, monFace, kb, seat, back, post, star, desk, peds, mons, faces, kbs, seats, backs, posts, stars, screenWall };
  }, []);
  const meshes = useMemo(() => ({
    desk: inst(D.top, M.oak, D.desk), peds: inst(D.ped, M.white, D.peds), mons: inst(D.monBody, M.bezel, D.mons), kbs: inst(D.kb, M.kb, D.kbs),
    seats: inst(D.seat, M.fabric, D.seats), backs: inst(D.back, M.fabric, D.backs), posts: inst(D.post, M.chrome, D.posts), stars: inst(D.star, M.bezel, D.stars),
  }), []);
  // the screens of each row: three page kinds spread over the row; one material per row whose brightness comes up with the row
  const scr = useMemo(() => ROWS_Z.map((_, r) => {
    const mats = [0, 1, 2].map((k) => new THREE.MeshBasicMaterial({ map: deskTex(k), toneMapped: false, fog: true }));
    const parts = [0, 1, 2].map((k) => D.faces[r].filter((_, i) => (i + r) % 3 === k));
    return parts.map((p, k) => inst(D.monFace, mats[k], p, false));
  }), []);
  ROWS_Z.forEach((_, r) => { const on = rowOn(f, r); scr[r].forEach((m) => m.material.color.setScalar(0.04 + 0.96 * on)); });
  return (
    <group>
      {Object.values(meshes).map((m, i) => <primitive key={i} object={m} />)}
      {scr.flat().map((m, i) => <primitive key={"s" + i} object={m} />)}
      <ShadeLayer build={(s) => { ROWS_Z.forEach((z) => s.floor("rect", [0, 0.004, z], 18.4, 1.1, 0, 0.45)); }} />
    </group>
  );
};

const Hall = ({ M, lit }) => {
  const G = useMemo(() => {
    // the clock wall: walnut panels in fields, a cornice; the quote screen's black frame
    const fields = []; for (let i = -4; i <= 4; i++) fields.push(B(i * 2.2 - 1.05, i * 2.2 + 1.05, 0.12, CEIL - 0.4, WALL_Z + 0.0, WALL_Z + 0.04, 0.01));
    const qframe = B(-QS.w / 2 - 0.08, QS.w / 2 + 0.08, QS.y - QS.h / 2 - 0.08, QS.y + QS.h / 2 + 0.08, WALL_Z + 0.04, WALL_Z + 0.14, 0.012);
    // left wall: tall windows between piers; right wall: oak panelling
    const piers = []; for (let z = WALL_Z; z <= ZF; z += 3) piers.push(B(-XW - 0.1, -XW + 0.25, 0, CEIL, z - 0.3, z + 0.3, 0.01));
    const sill = B(-XW - 0.1, -XW + 0.3, 0, 0.6, WALL_Z, ZF, 0.01), head = B(-XW - 0.1, -XW + 0.3, CEIL - 0.5, CEIL, WALL_Z, ZF, 0.01);
    const mullions = []; for (let z = WALL_Z + 1.5; z <= ZF; z += 3) mullions.push(B(-XW - 0.05, -XW + 0.0, 0.6, CEIL - 0.5, z - 0.02, z + 0.02, 0.004));
    const trans = B(-XW - 0.05, -XW + 0.0, 3.2, 3.24, WALL_Z, ZF, 0.004);
    // ceiling troughs (light lines) along the rows
    const troughs = ROWS_Z.map((z) => B(-9.5, 9.5, CEIL - 0.06, CEIL - 0.01, z - 0.09, z + 0.09, 0.01));
    return { fields: mergeGeometries(fields), qframe, piers: mergeGeometries([...piers, sill, head]), mullions: mergeGeometries([...mullions, trans]), troughs: mergeGeometries(troughs) };
  }, []);
  return (
    <group>
      <mesh material={M.carpet} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, (WALL_Z + ZF) / 2]}><planeGeometry args={[2 * XW, ZF - WALL_Z]} /></mesh>
      <mesh material={M.ceil} rotation={[Math.PI / 2, 0, 0]} position={[0, CEIL, (WALL_Z + ZF) / 2]}><planeGeometry args={[2 * XW, ZF - WALL_Z]} /></mesh>
      <mesh material={M.wall} position={[0, CEIL / 2, WALL_Z - 0.01]}><planeGeometry args={[2 * XW, CEIL]} /></mesh>
      <mesh geometry={G.fields} material={M.walnut} />
      <mesh geometry={G.qframe} material={M.bezel} />
      <mesh material={M.oakWall} position={[XW, CEIL / 2, (WALL_Z + ZF) / 2]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[ZF - WALL_Z, CEIL]} /></mesh>
      <mesh geometry={G.piers} material={M.plasterW} />
      <mesh geometry={G.mullions} material={M.bezel} />
      <mesh geometry={G.troughs} material={M.trough} userData={{ noShadow: true }} />
      {/* the dawn outside the windows: a pale-blue sky over a city of towers, still a few lit windows */}
      <group position={[-60, 0, 0]}>
        {Array.from({ length: 18 }, (_, i) => <mesh key={i} material={M.tower} position={[-rnd(i * 3.1) * 40 - 10, -20 + 25 * rnd(i * 5.3), -40 + i * 6]}><boxGeometry args={[14, 60 + 40 * rnd(i * 7.7), 12]} /></mesh>)}
      </group>
      <Sky zenith="#123A74" mid="#2F66AE" horizon="#8DB6E8" glowAt={0.5} radius={260} />
      {/* the dawn's cool light through the windows; the troughs' soft light over the rows */}
      {lit !== false && <directionalLight position={[-30, 12, 4]} intensity={0.9} color="#9CC2F2" />}   {/* v6: only inside the station's own window — mounted 8 f early/late it lit the rocket pad and the October room (48 s jump) */}
      {ROWS_Z.map((z, i) => <pointLight key={i} position={[0, CEIL - 0.4, z]} intensity={1.1} distance={9} decay={2} color="#DCE6F4" />)}
      <pointLight position={[0, 4.4, WALL_Z + 2.2]} intensity={1.2} distance={6} decay={2} color="#FFD8A8" />
    </group>
  );
};

export const OpenScene46 = ({ f, lit }) => {
  const M = useMemo(() => ({
    carpet: pbr("Carpet016", [2 * XW / 0.9, (ZF - WALL_Z) / 0.9], { color: "#7C8AA2", ns: 1.2, env: 0.2 }),
    ceil: pbr("painted_plaster_wall", [11, 9], { color: "#7A889E", env: 0.1 }),
    wall: pbr("american_walnut_veneer", [6, 2], { color: "#5A3C2A", env: 0.1, rough: 1.4 }),
    walnut: pbr("american_walnut_veneer", [1.6, 2.4], { color: "#9A6A48", ns: 0.8, env: 0.12, rough: 1.3 }),
    oakWall: pbr("grey_oak_veneer_01", [9, 2.4], { color: "#9AA2AE", env: 0.12, rough: 1.3 }),
    oak: pbr("grey_oak_veneer_01", [1.5, 0.86], { color: "#D8D2C6", env: 0.5, phys: { clearcoat: 0.3, clearcoatRoughness: 0.35 } }),
    plasterW: pbr("painted_plaster_wall", [1, 3], { color: "#B9C2CE", env: 0.12 }),
    fabric: pbr("Fabric030", [1, 1], { color: "#5C6678", ns: 1.2, env: 0.2 }),
    white: new THREE.MeshStandardMaterial({ color: "#D9DDE3", roughness: 0.45 }),
    bezel: new THREE.MeshStandardMaterial({ color: "#14161B", roughness: 0.4, metalness: 0.3 }),
    kb: new THREE.MeshStandardMaterial({ color: "#1C1E23", roughness: 0.6 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#C8CDD4", roughness: 0.2, metalness: 0.95 }),
    trough: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.45, 1.55) }),
    tower: new THREE.MeshStandardMaterial({ color: "#2A4A78", roughness: 0.9 }),
    dial: new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.32 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A055", roughness: 0.24, metalness: 0.92 }),
    clockBack: new THREE.MeshStandardMaterial({ color: "#1A1C20", roughness: 0.5, metalness: 0.4 }),
    hand: new THREE.MeshStandardMaterial({ color: "#111216", roughness: 0.35, metalness: 0.4 }),
    sec: new THREE.MeshStandardMaterial({ color: "#C8202A", roughness: 0.35 }),
  }), []);
  return (
    <group>
      <Hall M={M} lit={lit} />
      <Floor f={f} M={M} />
      {CLOCKS.map((_, k) => <Clock key={k} k={k} f={f} M={M} />)}
      <group position={[0, QS.y, WALL_Z + 0.141]}><QuoteFace f={f} /></group>
      <pointLight position={[0, QS.y, WALL_Z + 1.2]} intensity={0.6} distance={4} decay={2} color="#7FB0F0" />
    </group>
  );
};

// ── the camera: one continuous crane from close on the NEW YORK clock, down and back, to the quote screen over the lit floor ────────
const at = (p) => [p[0] + O46O[0], p[1] + O46O[1], p[2] + O46O[2]];
export const shotsOpen = () => {
  const t = T46(), w = WIN().open;
  const clk = [0, CLK_Y, WALL_Z];
  return [
    { a: w.start, b: w.start, cut: true, pos: at([0.05, CLK_Y - 0.02, WALL_Z + 3.7]), target: at([0, CLK_Y - 0.03, WALL_Z]), fov: 24 },
    { a: w.start + 1, b: t.opens + 3, pos: at([0.04, CLK_Y - 0.06, WALL_Z + 3.45]), target: at([0, CLK_Y - 0.05, WALL_Z]), fov: 24 },
    { a: t.opens + 3, b: t.anew, pos: at([0.0, 2.3, WALL_Z + 11.0]), target: at([0, 3.1, WALL_Z]), fov: 38 },
    { a: w.end, b: w.end + 8, pos: at([0.0, 2.26, WALL_Z + 10.5]), target: at([0, 3.06, WALL_Z]), fov: 37 },
  ];
};
