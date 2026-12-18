// @ts-nocheck
// ★ V41 builder A — THE DAY CALENDAR on the vault wall, above the dock door (hook + line). A real tear-off block calendar:
//   a bevelled walnut backboard, a brushed brass header plate with a YEAR flip-plate (split-flap, white numerals on black enamel), a brass
//   clamp bar over the pad's glued top, the torn stubs of past pages under it, and a thick pad of ivory pages in real day-calendar layout
//   (WEEKDAY in red · MONTH · the big day numeral · YEAR). Pages are bendable meshes hinged at the clamp (curl toward the free edge):
//   · tear(f): the top page (WEDNESDAY · DECEMBER 2 · 2026) peels, rips off and floats down to the floor (lands flat, face up)
//   · riffle(f): the next pages lift in the dock door's draught and fall back flat (THURSDAY · DECEMBER 3 · 2026 stays on top)
//   · year(f): the flip-plate shows 2026 … 2034 (each change a real split-flap flip)
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, clamp01, ease } from "./kit";
import { FIGURE } from "./fonts3d";
import { SERIF, SANS } from "./print_type";
import { ShadeLayer } from "./a_shade";
import { vaultMats } from "./a_vault";

// world placement (the wall's face is z = 0)
export const CAL = { x: 0, y: 3.33, bw: 0.86, bh: 1.4, bt: 0.03 };
export const PAD = { w: 0.66, h: 0.84, top: 3.645, z0: 0.035, t: 0.06 };          // the pad hangs from y = top (under the clamp)
export const HEAD = { w: 0.8, h: 0.3, y: 3.84, z: 0.05, t: 0.03 };
export const FLIP = { w: 0.31, h: 0.13, y: 3.84, z: HEAD.z + HEAD.t / 2 + 0.0125 };
export const PAGE_C = [CAL.x, PAD.top - PAD.h / 2, PAD.z0 + PAD.t + 0.004];         // the page's centre (for the camera)

const DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
export const dayOf = (y, m, d) => DAYS[new Date(Date.UTC(y, m, d)).getUTCDay()];
// ── the page print (1024 × 1303 = 0.66 × 0.84 m) ────────────────────────────────────────────────────────────────────────────────
export const drawPage = (c, w, h, y, m, d, age = 0) => {
  const paper = age > 0 ? `hsl(${44 - age * 6}, ${30 + age * 25}%, ${88 - age * 9}%)` : "#E8E1D0";
  c.fillStyle = paper; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,100,70" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  const s = w / 1024;
  const ink = "#152542", red = "#B0242B";
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  // the weekday band
  c.fillStyle = red; c.font = `700 ${82 * s}px ${SANS}`; if ("letterSpacing" in c) c.letterSpacing = `${14 * s}px`;
  c.fillText(dayOf(y, m, d), w / 2 + 7 * s, 150 * s);
  c.fillStyle = ink; c.font = `700 ${104 * s}px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = `${10 * s}px`;
  c.fillText(MONTHS[m], w / 2 + 5 * s, 300 * s);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = red; c.fillRect(90 * s, 196 * s, w - 180 * s, 5 * s); c.fillRect(90 * s, 332 * s, w - 180 * s, 3 * s);
  // the big numeral
  c.fillStyle = "#121318"; c.font = `700 ${640 * s}px ${SERIF}`;
  c.fillText(String(d), w / 2, 905 * s);
  // the year
  c.fillStyle = ink; c.fillRect(90 * s, 1010 * s, w - 180 * s, 3 * s);
  c.font = `700 ${120 * s}px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = `${16 * s}px`;
  c.fillText(String(y), w / 2 + 8 * s, 1150 * s); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillRect(90 * s, 1190 * s, w - 180 * s, 3 * s);
  // the binding margin: a faint perforation line near the top
  c.fillStyle = "rgba(60,50,40,0.25)"; for (let x = 0; x < w; x += 12 * s) c.fillRect(x, 34 * s, 6 * s, 2 * s);
};
export const pageTex = (y, m, d, age = 0) => canvasTex(`a41_page_${y}_${m}_${d}_${age}`, 1024, 1303, (c, w, h) => drawPage(c, w, h, y, m, d, age));
// the back of a page: plain paper with the print faintly showing through (mirrored)
const backTex = () => canvasTex("a41_pageback", 512, 652, (c, w, h) => {
  c.save(); c.translate(w, 0); c.scale(-1, 1); drawPage(c, w, h, 2026, 11, 2); c.restore();
  c.fillStyle = "rgba(240,236,226,0.9)"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(120,100,70,${rnd(i + 5) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
});
// the pad's cut edges: hundreds of sheets (lines along the pad's face)
const edgeTexV = () => canvasTex("a41_padedgeV", 256, 64, (c, w, h) => {
  c.fillStyle = "#E9E3D4"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(90,80,60,${0.08 + rnd(x) * 0.2})`; c.fillRect(x, 0, 1, h); }
});
const edgeTexH = () => canvasTex("a41_padedgeH", 64, 256, (c, w, h) => {
  c.fillStyle = "#E9E3D4"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(90,80,60,${0.08 + rnd(y + 9) * 0.2})`; c.fillRect(0, y, w, 1); }
});
// the torn stubs: a strip of ragged paper edges (alpha), several layers
const stubTex = () => canvasTex("a41_stubs", 1024, 64, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let L = 0; L < 4; L++) {
    c.fillStyle = ["#EFE9DC", "#F3EEE2", "#E8E1D2", "#F6F2E8"][L];
    c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0);
    let x = w; const base = 18 + L * 9;
    while (x > 0) { const y = base + (rnd(x * 3 + L * 77) - 0.5) * 22 + Math.sin(x / 40 + L) * 6; c.lineTo(x, Math.max(4, Math.min(h - 2, y))); x -= 5 + rnd(x + L) * 9; }
    c.lineTo(0, base); c.closePath(); c.fill();
    c.strokeStyle = "rgba(110,95,70,0.35)"; c.lineWidth = 1; c.stroke();
  }
});
const walnutTex = () => canvasTex("a41_walnut", 512, 1024, (c, w, h) => {
  c.fillStyle = "#3A2418"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) {
    const x0 = rnd(i * 3) * w, a = 2 + rnd(i) * 8, per = 160 + rnd(i * 7) * 380, ph = rnd(i * 11) * 6;
    c.strokeStyle = i % 3 ? "#1E120B" : "#5A3A24"; c.globalAlpha = 0.08 + rnd(i * 5) * 0.2; c.lineWidth = 0.6 + rnd(i * 13) * 2.5;
    c.beginPath(); for (let y = 0; y <= h; y += 8) { const x = x0 + a * Math.sin(y / per * 6.28 + ph); y ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  c.globalAlpha = 1;
});
// brushed brass with an engraved double border (the header plate's face)
const brassFaceTex = () => canvasTex("a41_brassface", 1024, 384, (c, w, h) => {
  c.fillStyle = "#C7A15A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "90,60,20" : "255,240,200"},${0.05 + rnd(i + 1) * 0.09})`; c.fillRect(0, rnd(i + 2) * h, w, 1); }
  c.strokeStyle = "rgba(70,45,15,0.75)"; c.lineWidth = 4; c.strokeRect(22, 22, w - 44, h - 44);
  c.lineWidth = 2; c.strokeRect(36, 36, w - 72, h - 72);
  c.strokeStyle = "rgba(255,240,200,0.5)"; c.lineWidth = 1; c.strokeRect(25, 25, w - 44, h - 44);
  // engraved scroll leaves at the ends
  c.strokeStyle = "rgba(70,45,15,0.7)"; c.lineWidth = 3;
  for (const sx of [1, -1]) { const x0 = sx > 0 ? 110 : w - 110; c.beginPath(); c.arc(x0, h / 2, 34, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(x0, h / 2, 18, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(x0 + sx * 40, h / 2); c.lineTo(x0 + sx * 150, h / 2); c.stroke(); }
});
// the flip-plate numerals: white Anton on black enamel, a split gap across the middle
const flipTex = (yr) => canvasTex(`a41_flip_${yr}`, 512, 216, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1A202B"); g.addColorStop(0.5, "#10141B"); g.addColorStop(0.5, "#1C2330"); g.addColorStop(1, "#121720");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#F2EEE4"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `400 176px ${FIGURE}`;
  if ("letterSpacing" in c) c.letterSpacing = "18px";
  c.fillText(String(yr), w / 2 + 9, h / 2 + 8); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = "#06080C"; c.fillRect(0, h / 2 - 3, w, 6);
});

// ── a bendable page hinged at its top edge (local: hinge at y = 0, the page hangs to y = −h, faces +z) ──────────────────────────────
const NSEG = 28;
const pageGeo = (w, h) => {
  const g = new THREE.PlaneGeometry(w, h, 1, NSEG); g.translate(0, -h / 2, 0);
  g.userData.h = h; return g;
};
/** bend: θ = the free edge's angle (rad, lifting toward +z then up), curl exponent p (bigger = stiffer near the hinge) */
const bendGeo = (g, th, p = 1.8) => {
  const P = g.attributes.position, h = g.userData.h, ds = h / NSEG;
  if (g.userData.th === th) return;
  let y = 0, z = 0;
  for (let r = 0; r <= NSEG; r++) {
    if (r > 0) { const sm = (r - 0.5) / NSEG, ph = th * Math.pow(sm, p); y -= Math.cos(ph) * ds; z += Math.sin(ph) * ds; }
    for (let col = 0; col < 2; col++) { const k = r * 2 + col; P.setY(k, y); P.setZ(k, z); }
  }
  P.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); g.userData.th = th;
};
let PM = null;
const pageMats = () => {
  if (PM) return PM;
  PM = { back: new THREE.MeshStandardMaterial({ map: backTex(), roughness: 0.92, side: THREE.BackSide, emissive: new THREE.Color("#3A3830"), emissiveMap: backTex(), emissiveIntensity: 0.35 }), byKey: new Map() };
  return PM;
};
const frontMat = (y, m, d) => {
  const M = pageMats(), k = `${y}_${m}_${d}`;
  if (!M.byKey.has(k)) M.byKey.set(k, new THREE.MeshStandardMaterial({ map: pageTex(y, m, d), roughness: 0.9, envMapIntensity: 0.25 }));
  return M.byKey.get(k);
};
const Page = ({ d, th = 0, p = 1.8 }) => {
  const g = useMemo(() => pageGeo(PAD.w, PAD.h), []);
  bendGeo(g, th, p);
  const fm = frontMat(2026, 11, d);
  return (
    <group>
      <mesh geometry={g} material={fm} />
      <mesh geometry={g} material={pageMats().back} />
    </group>
  );
};
// ── the split-flap year plate ─────────────────────────────────────────────────────────────────────────────────────────────────────
const halfGeo = (w, h, top) => {
  const g = new THREE.PlaneGeometry(w, h / 2); g.translate(0, top ? h / 4 : -h / 4, 0);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, top ? 0.5 + uv.getY(i) * 0.5 : uv.getY(i) * 0.5);
  return g;
};
const FM = new Map();
const flipMat = (yr) => { if (!FM.has(yr)) FM.set(yr, new THREE.MeshStandardMaterial({ map: flipTex(yr), roughness: 0.35, metalness: 0.1 })); return FM.get(yr); };
/** state: { from, to, k } — k 0..1 the flip's progress */
const FlipPlate = ({ from, to, k }) => {
  const gt = useMemo(() => halfGeo(FLIP.w, FLIP.h, true), []), gb = useMemo(() => halfGeo(FLIP.w, FLIP.h, false), []);
  const a1 = k < 0.5 ? (k / 0.5) * (Math.PI / 2) : Math.PI / 2, a2 = k < 0.5 ? -Math.PI / 2 : -(1 - (k - 0.5) / 0.5) * (Math.PI / 2);
  return (
    <group position={[CAL.x, FLIP.y, FLIP.z]}>
      <mesh geometry={gt} material={flipMat(k > 0 ? to : from)} />
      <mesh geometry={gb} material={flipMat(k >= 1 ? to : from)} />
      {k > 0 && k < 0.5 && <mesh geometry={gt} material={flipMat(from)} rotation={[a1, 0, 0]} position={[0, 0, 0.001]} />}
      {k >= 0.5 && k < 1 && <mesh geometry={gb} material={flipMat(to)} rotation={[a2, 0, 0]} position={[0, 0, 0.001]} />}
    </group>
  );
};
// ── the calendar ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** pages: [{ d, th, p }] from the top page down (the first is in front); torn: the torn page's free pose or null; yr: { from, to, k } */
export const Calendar = ({ pages, torn, yr }) => {
  const M = vaultMats();
  const G = useMemo(() => {
    const board = new RoundedBoxGeometry(CAL.bw, CAL.bh, CAL.bt, 3, 0.008);
    const head = new RoundedBoxGeometry(HEAD.w, HEAD.h, HEAD.t, 3, 0.006);
    const clamp = new RoundedBoxGeometry(PAD.w + 0.05, 0.038, 0.022, 3, 0.006);
    const pad = new THREE.BoxGeometry(PAD.w - 0.004, PAD.h - 0.004, PAD.t);
    const bez = new RoundedBoxGeometry(FLIP.w + 0.036, FLIP.h + 0.034, 0.012, 3, 0.004);
    return { board, head, clamp, pad, bez };
  }, []);
  const mats = useMemo(() => {
    const wal = new THREE.MeshStandardMaterial({ map: walnutTex(), roughness: 0.42, envMapIntensity: 0.6 });
    const brassFace = new THREE.MeshStandardMaterial({ map: brassFaceTex(), color: "#FFFFFF", roughness: 0.32, metalness: 1.0, envMapIntensity: 1.1 });
    const eV = new THREE.MeshStandardMaterial({ map: edgeTexV(), roughness: 0.95 }), eH = new THREE.MeshStandardMaterial({ map: edgeTexH(), roughness: 0.95 });
    const deep = frontMat(2026, 11, 8);
    const stub = new THREE.MeshStandardMaterial({ map: stubTex(), transparent: false, alphaTest: 0.5, roughness: 0.95, side: THREE.DoubleSide });
    const enamel = new THREE.MeshStandardMaterial({ color: "#07090D", roughness: 0.5 });
    return { wal, head: [M.brass, M.brass, M.brass, M.brass, brassFace, M.brass], pad: [eV, eV, eH, eH, deep, eH], stub, enamel };
  }, []);
  const zf = PAD.z0 + PAD.t;   // the pad's front face (the deepest page)
  return (
    <group>
      <mesh geometry={G.board} material={mats.wal} position={[CAL.x, CAL.y, 0.005 + CAL.bt / 2]} />
      {/* brass hanging hooks at the board's top corners */}
      {[-1, 1].map((s) => <mesh key={s} material={M.brass} position={[CAL.x + s * 0.36, CAL.y + CAL.bh / 2 - 0.04, 0.04]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.014, 0.014, 0.012, 20]} /></mesh>)}
      <mesh geometry={G.head} material={mats.head} position={[CAL.x, HEAD.y, HEAD.z]} />
      {/* the flip window: an enamel recess in a brass bezel, the four screws */}
      <mesh geometry={G.bez} material={M.brass} position={[CAL.x, FLIP.y, HEAD.z + HEAD.t / 2 + 0.003]} />
      <mesh material={mats.enamel} position={[CAL.x, FLIP.y, HEAD.z + HEAD.t / 2 + 0.0095]}><boxGeometry args={[FLIP.w + 0.008, FLIP.h + 0.008, 0.002]} /></mesh>
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b], i) => <mesh key={i} material={M.brass} position={[CAL.x + a * (HEAD.w / 2 - 0.035), HEAD.y + b * (HEAD.h / 2 - 0.035), HEAD.z + HEAD.t / 2 + 0.002]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.009, 0.01, 0.006, 16]} /></mesh>)}
      <FlipPlate {...yr} />
      {/* the pad (its front = the deepest page), the clamp bar and its two screws */}
      <mesh geometry={G.pad} material={mats.pad} position={[CAL.x, PAD.top - 0.004 - (PAD.h - 0.004) / 2, PAD.z0 + PAD.t / 2]} />
      <mesh geometry={G.clamp} material={M.brass} position={[CAL.x, PAD.top + 0.006, zf + 0.0125]} />
      {[-1, 1].map((s) => <mesh key={s} material={M.brass} position={[CAL.x + s * 0.3, PAD.top + 0.006, zf + 0.025]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.007, 0.008, 0.005, 16]} /></mesh>)}
      {/* the torn stubs of past pages, just under the clamp, in front of the top page */}
      <mesh material={mats.stub} position={[CAL.x, PAD.top - 0.031, zf + 0.0062]}><planeGeometry args={[PAD.w, 0.042]} /></mesh>
      {/* the hanging pages (top first, so nearest the front) */}
      {pages.map((pg, i) => (
        <group key={pg.d} position={[CAL.x, PAD.top - 0.004, zf + 0.0045 - i * 0.0007]}><Page d={pg.d} th={pg.th} p={pg.p} /></group>
      ))}
      {torn && (
        <group position={torn.pos} rotation={torn.rot}>
          <group position={[0, PAD.h / 2, 0]}><Page d={torn.d} th={torn.th} p={1.6} /></group>
        </group>
      )}
      {/* darkened junctions: the board on the wall, the pad under the header and clamp */}
      <ShadeLayer build={(s) => {
        s.edge([CAL.x, CAL.y - CAL.bh / 2, 0.0025], [1, 0, 0], [0, -1, 0], CAL.bw + 0.04, 0.12, 0.55);
        s.edge([CAL.x + CAL.bw / 2, CAL.y, 0.0025], [0, 1, 0], [1, 0, 0], CAL.bh, 0.1, 0.5);
        s.edge([CAL.x - CAL.bw / 2, CAL.y, 0.0025], [0, 1, 0], [-1, 0, 0], CAL.bh, 0.05, 0.3);
        s.edge([CAL.x, PAD.top - PAD.h - 0.002, 0.0365], [1, 0, 0], [0, -1, 0], PAD.w + 0.02, 0.06, 0.45);
        s.edge([CAL.x, HEAD.y - HEAD.h / 2 - 0.001, 0.0365], [1, 0, 0], [0, -1, 0], HEAD.w, 0.05, 0.4);
      }} />
    </group>
  );
};
// ── the animations (hook frames, keyed by the caller) ─────────────────────────────────────────────────────────────────────────────
/** the torn page: peel [t0, t1], rip at t1, falls and lands flat at tl */
export const tornPose = (f, t0, t1, tl, landZ = 1.55) => {
  const zf = PAD.z0 + PAD.t + 0.0045;
  if (f < t1) return { attached: true, th: 0.85 * ease(f, t0, t1) + 0.04 * Math.sin((f - t0) * 0.9) * ease(f, t0, t0 + 4) };
  const u = clamp01((f - t1) / (tl - t1));
  const th0 = 0.85;
  // the fall: slow start, near-terminal, a soft settle; it drifts out from the wall and sways
  const yU = u < 0.18 ? (u / 0.18) * (u / 0.18) * 0.09 : 0.09 + (u - 0.18) / 0.82 * 0.91;
  const yc0 = PAD.top - 0.004 - PAD.h / 2;
  const yEnd = 0.004;
  const y = yc0 + (yEnd - yc0) * Math.min(1, yU) ;
  const z = zf + (landZ - zf) * (1 - Math.pow(1 - u, 1.6));
  const x = 0.2 * Math.sin(u * Math.PI * 2.2) * (1 - u) + 0.32 * u;
  const flat = ease(u, 0.0, 1.0);
  const rx = -Math.PI / 2 * flat + 0.45 * Math.sin(u * Math.PI * 3) * (1 - u) * u * 3;
  const ry = 0.55 * Math.sin(u * Math.PI * 1.5) * (1 - u);
  const rz = 0.28 * Math.sin(u * Math.PI * 2 + 1) * (1 - u) * Math.min(1, u * 6) + 0.35 * u;
  return { attached: false, pos: [CAL.x + x, Math.max(yEnd, y), z], rot: [rx, ry, rz], th: th0 * (1 - ease(u, 0, 0.9)) };
};
/** the riffle: the pages under the top lift in the draught and fall back (θ never crosses the page above) */
export const riffleTh = (f, a, b, n) => {
  // each page flicks out twice in quick succession (≈ 9 f a flick), the lower pages a beat later and less far
  const out = []; let prev = 9;
  const span = Math.max(20, b - a), per = 9;
  for (let k = 0; k < n; k++) {
    let th = 0;
    for (const c0 of [a + k * 2.2, a + span * 0.45 + k * 2.2]) {
      const x = (f - c0) / per; if (x > 0 && x < 1) th = Math.max(th, (1.35 - k * 0.14) * (0.9 + 0.2 * rnd(k + 41 + c0)) * Math.pow(Math.sin(Math.PI * x), 2));
    }
    th = Math.max(0, Math.min(th, prev - 0.03)); prev = th; out.push(th);
  }
  return out;
};
