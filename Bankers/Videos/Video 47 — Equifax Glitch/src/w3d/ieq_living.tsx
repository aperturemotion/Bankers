// @ts-nocheck
// ★ V47 builder I — QUESTION (1856–2078): "So be honest. How often do you check your credit score? Tell us below."
//   A LIVING ROOM AT NIGHT, its own place: grey-oak plank floor, a blue wool rug, a blue linen three-seat sofa with cushions and a knitted
//   throw, a walnut coffee table (a stack of books, a mug, a TV remote, a stoneware bowl) with a phone lying face up, a brass floor lamp
//   with a linen shade (the warm practical), a side table, two framed prints over the sofa, a curtained window to the night.
//   The phone lights up on "check" (1916): a generic app card, CHECK / YOUR / SCORE (no brand, no clock, no numbers).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, ease } from "./kit";
import { DustMotes } from "./mx";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain } from "./ieq_pbr";
import { bx, lathe, Mx, rr, ft, greek, fibre, Mug, Plant, spineTex, NAVY, INK } from "./ieq_kit";
import { wAt } from "./windows";

export const TT = 0.42;                                  // the coffee table's top surface
export const PH = { w: 0.0715, h: 0.1468, t: 0.0078, c: [0.1, TT, 0.06], yaw: 0.14 };   // the phone, lying face up, its top toward −z
// a point on the phone's glass (u −0.5…0.5 across, v −0.5 bottom … 0.5 top)
export const phPt = (u, v, dy = 0) => {
  const x = u * PH.w, z = -v * PH.h, c = Math.cos(PH.yaw), s = Math.sin(PH.yaw);
  return [PH.c[0] + x * c + z * s, PH.c[1] + PH.t + dy, PH.c[2] - x * s + z * c];
};
const BW = -2.1;   // the back wall
const ROD2 = new THREE.CylinderGeometry(0.012, 0.012, 1.9, 32).rotateZ(Math.PI / 2);
const BOWL = lathe([[0, 0], [0.05, 0], [0.052, 0.004], [0.1, 0.05], [0.104, 0.058], [0.099, 0.06], [0.094, 0.052], [0.048, 0.01], [0, 0.009]], 96);

// ── the phone's screen: off (black glass) and the lit app card ───────────────────────────────────────────────────────────────
const SW = 900, SH = 1848;
const screenTex = () => canvasTex("ieq_phone_on", SW, SH, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#123A73"); g.addColorStop(0.55, "#0B2550"); g.addColorStop(1, "#071631"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const rg = c.createRadialGradient(w * 0.7, h * 0.2, 10, w * 0.7, h * 0.2, w); rg.addColorStop(0, "rgba(77,142,217,0.45)"); rg.addColorStop(1, "rgba(77,142,217,0)"); c.fillStyle = rg; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(255,255,255,0.75)"; rr(c, w / 2 - 70, 34, 140, 40, 20); c.fill();     // the camera island
  c.fillStyle = "#05070C"; rr(c, w / 2 - 66, 38, 132, 32, 16); c.fill();
  // the app card
  const x0 = 54, x1 = w - 54, y0 = 420, y1 = 1440;
  c.save(); c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = 40; c.shadowOffsetY = 12; c.fillStyle = "#F7F9FC"; rr(c, x0, y0, x1 - x0, y1 - y0, 56); c.fill(); c.restore();
  c.fillStyle = "#1F5FB8"; rr(c, x0 + 56, y0 + 56, 96, 96, 24); c.fill();
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 10; c.lineCap = "round"; c.beginPath(); c.moveTo(x0 + 78, y0 + 122); c.lineTo(x0 + 100, y0 + 100); c.lineTo(x0 + 116, y0 + 114); c.lineTo(x0 + 134, y0 + 84); c.stroke();
  greek(c, x0 + 176, y0 + 112, 360, 1, 30, 30, 3, "rgba(20,33,58,0.55)", 1.6);
  ft(c, "CHECK", w / 2, y0 + 400, 196, 800, NAVY, "center", 2);
  ft(c, "YOUR", w / 2, y0 + 610, 196, 800, NAVY, "center", 2);
  ft(c, "SCORE", w / 2, y0 + 820, 196, 800, NAVY, "center", 2);
  c.fillStyle = "#1F5FB8"; rr(c, x0 + 120, y1 - 140, x1 - x0 - 240, 92, 46); c.fill();
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 12; c.beginPath(); c.moveTo(w / 2 - 22, y1 - 116); c.lineTo(w / 2 + 14, y1 - 94); c.lineTo(w / 2 - 22, y1 - 72); c.stroke();
  c.fillStyle = "rgba(255,255,255,0.6)"; rr(c, w / 2 - 150, h - 44, 300, 12, 6); c.fill();   // the home bar
});

const Phone = ({ f }) => {
  const G = useMemo(() => ({
    body: bx(-PH.w / 2, PH.w / 2, 0, PH.t, -PH.h / 2, PH.h / 2, 0.0035, 4),
    glass: (() => { const s = new THREE.Shape(); const w = PH.w - 0.0016, h = PH.h - 0.0016, r = 0.0095; s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      const g = new THREE.ShapeGeometry(s, 16); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); g.rotateX(-Math.PI / 2); return g; })(),
    btn: bx(-0.0008, 0.0008, 0.0025, 0.0055, -0.02, 0.0, 0.0006),
  }), []);
  const fCheck = wAt("check", 1905);
  const on = ease(f, fCheck - 6, fCheck);
  const M = useMemo(() => ({
    frame: new THREE.MeshStandardMaterial({ color: "#3A4352", roughness: 0.28, metalness: 1 }),
    off: new THREE.MeshPhysicalMaterial({ color: "#05070B", roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.2 }),
    on: new THREE.MeshBasicMaterial({ map: screenTex(), transparent: true, depthWrite: false, toneMapped: true, color: "#E9EEF6", polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  }), []);
  M.on.opacity = on;
  return (
    <group position={PH.c} rotation={[0, PH.yaw, 0]}>
      <mesh geometry={G.body} material={M.frame} />
      <mesh geometry={G.glass} material={M.off} position={[0, PH.t + 0.0003, 0]} />
      {on > 0.001 && <mesh geometry={G.glass} material={M.on} position={[0, PH.t + 0.0006, 0]} renderOrder={3} />}
      <mesh geometry={G.btn} material={M.frame} position={[PH.w / 2, 0, -0.02]} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0004, 0], PH.w + 0.02, PH.h + 0.02, 0, 0.6)} />
    </group>
  );
};

const Room = () => {
  const M = useMemo(() => ({
    floor: pbr("grey_oak_veneer_01", [1.2, 4], { color: "#B7A795", ns: 0.7, rough: 0.9, env: 0.35, rot: Math.PI / 2 }),
    rug: pbr("Carpet012", [2.6, 1.8], { color: "#8CA2C6", ns: 1.2, env: 0.15 }),
    wall: pbr("painted_plaster_wall", [2.4, 1.4], { color: "#5E7698", ns: 0.7, env: 0.25 }),
    wallS: pbr("painted_plaster_wall", [2.4, 1.4], { color: "#587092", ns: 0.7, env: 0.25 }),
    trim: grain("white_oak_veneer", [1, 0.2], { color: "#E9EDF2", rough: 0.55, ns: 0.25, env: 0.4 }),
    curtain: pbr("rough_linen", [1.4, 2.4], { color: "#C9D4E4", ns: 1.0, env: 0.2, extra: { side: THREE.DoubleSide } }),
    night: new THREE.MeshBasicMaterial({ color: "#0A1A36", fog: false }),
    frame: new THREE.MeshStandardMaterial({ color: "#1B1712", roughness: 0.5 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
  }), []);
  const art = (k, cols) => canvasTex("ieq_art" + k, 512, 640, (c, w, h) => {
    c.fillStyle = "#F2EEE6"; c.fillRect(0, 0, w, h); c.fillStyle = "#E8E2D6"; c.fillRect(40, 40, w - 80, h - 80);
    c.save(); c.filter = "blur(10px)"; cols.forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.ellipse(80 + rnd(k + i) * 350, 120 + rnd(k * 3 + i) * 420, 60 + 100 * rnd(i + k), 40 + 70 * rnd(i * 2 + k), rnd(i) * 3, 0, 7); c.fill(); }); c.restore();
    fibre(c, w, h, k, 1500, 0.04);
  });
  const artM = useMemo(() => [new THREE.MeshStandardMaterial({ map: art(1, ["#294A78", "#7FA3D0", "#C9A46A", "#1B2E4C"]), roughness: 0.8 }), new THREE.MeshStandardMaterial({ map: art(2, ["#3D6A9E", "#E0C79A", "#1F3354", "#9BB5D6"]), roughness: 0.8 })], []);
  const curtainGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.55, 2.3, 64, 8); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.04 * Math.sin((x + 0.3) * 40) + 0.015 * Math.sin((x + 0.3) * 13 + y * 0.5)); }
    g.computeVertexNormals(); return g;
  }, []);
  return (
    <group>
      <Mx g={bx(-3, 3, -0.02, 0, BW, 3, 0.002)} m={M.floor} />
      <Mx g={bx(-1.3, 1.3, 0, 0.012, -0.95, 0.95, 0.004)} m={M.rug} />
      <Mx g={bx(-3, 1.35, 0, 2.7, BW - 0.15, BW, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(2.45, 3, 0, 2.7, BW - 0.15, BW, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(1.35, 2.45, 0, 0.75, BW - 0.15, BW, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(1.35, 2.45, 2.2, 2.7, BW - 0.15, BW, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(-3.15, -3, 0, 2.7, BW - 0.15, 3, 0.002)} m={M.wallS} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(-3, 3, 2.7, 2.8, BW - 0.15, 3, 0.002)} m={M.wallS} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(-3, 1.35, 0, 0.12, BW, BW + 0.018, 0.004)} m={M.trim} />
      {/* the window to the night: lining, sill, sash bars, the dark beyond, curtains */}
      <mesh position={[1.9, 1.48, BW - 0.6]} material={M.night}><planeGeometry args={[1.6, 1.8]} /></mesh>
      {[[1.35, 1.39], [2.41, 2.45], [1.88, 1.92]].map(([a, b], i) => <Mx key={i} g={bx(a, b, 0.75, 2.2, BW - 0.15, BW - 0.06, 0.004)} m={M.trim} />)}
      {[[0.75, 0.8], [2.15, 2.2], [1.46, 1.5]].map(([a, b], i) => <Mx key={"h" + i} g={bx(1.35, 2.45, a, b, BW - 0.15, BW - 0.06, 0.004)} m={M.trim} />)}
      <Mx g={bx(1.3, 2.5, 0.72, 0.75, BW - 0.15, BW + 0.05, 0.006)} m={M.trim} />
      <mesh geometry={ROD2} material={M.brass} position={[1.9, 2.4, BW + 0.1]} />
      {[1.03, 2.77].map((x, i) => <mesh key={i} geometry={curtainGeo} material={M.curtain} position={[x, 1.22, BW + 0.12]} />)}
      {/* two framed prints over the sofa */}
      {[[-0.85, 0], [-0.05, 1]].map(([x, k]) => (
        <group key={k} position={[x, 1.62, BW + 0.02]}>
          <Mx g={bx(-0.29, 0.29, -0.36, 0.36, 0, 0.03, 0.004)} m={M.frame} />
          <mesh position={[0, 0, 0.031]} material={artM[k]}><planeGeometry args={[0.52, 0.66]} /></mesh>
        </group>
      ))}
      <ShadeLayer build={(s) => { s.edge([0, 0.002, BW + 0.02], [1, 0, 0], [0, 0, 1], 6, 0.3, 0.45); }} />
    </group>
  );
};

const Sofa = () => {
  const M = useMemo(() => ({
    lin: pbr("rough_linen", [1.6, 1.0], { color: "#71839F", ns: 1.1, rough: 1, env: 0.2 }),
    linD: pbr("rough_linen", [1.6, 1.0], { color: "#62738E", ns: 1.1, rough: 1, env: 0.2 }),
    cush: pbr("Fabric030", [0.6, 0.6], { color: "#E3DCCD", ns: 1.0, rough: 1 }),
    cushB: pbr("rough_linen", [0.6, 0.6], { color: "#2E4A78", ns: 1.0, rough: 1 }),
    throw: pbr("Fabric030", [1.2, 1.2], { color: "#C9B58F", ns: 1.4, rough: 1 }),
    leg: new THREE.MeshStandardMaterial({ color: "#2A1E14", roughness: 0.5 }),
  }), []);
  const Z0 = -1.95, Z1 = -1.0, X0 = -1.15, X1 = 1.15;
  // a square throw pillow: a sphere pushed out to a rounded square, thick in the middle, pinched at the seams and corners
  const pillow = useMemo(() => { const g = new THREE.SphereGeometry(1, 48, 32); g.rotateX(Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i); const z = p.getZ(i); const r = Math.hypot(x, y), m = Math.max(Math.abs(x), Math.abs(y)); if (m > 1e-4) { const f = Math.pow(r / m, 0.88); x *= f; y *= f; } const k = Math.max(0.12, (1 - Math.pow(Math.abs(x), 3)) * (1 - Math.pow(Math.abs(y), 3))); p.setXYZ(i, x * 0.22, y * 0.22, z * 0.085 * Math.pow(k, 0.6)); } g.computeVertexNormals(); return g; }, []);
  const throwGeo = useMemo(() => { const g = new THREE.PlaneGeometry(0.6, 0.9, 40, 60); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.02 * Math.sin(x * 22 + y * 3) + 0.01 * Math.sin(y * 31)); } g.computeVertexNormals(); return g; }, []);
  return (
    <group>
      <Mx g={bx(X0, X1, 0.1, 0.4, Z0 + 0.12, Z1, 0.05, 4)} m={M.linD} />
      {[0, 1, 2].map((i) => <Mx key={i} g={bx(X0 + 0.17 + i * 0.6 + 0.004, X0 + 0.17 + (i + 1) * 0.6 - 0.004 - (i === 2 ? 0 : 0), 0.4, 0.5, Z0 + 0.3, Z1 + 0.02, 0.045, 5)} m={M.lin} />)}
      <Mx g={bx(X0 + 0.17, X1 - 0.17, 0.4, 0.92, Z0 + 0.05, Z0 + 0.3, 0.06, 5)} m={M.lin} />
      {[0, 1, 2].map((i) => <Mx key={"b" + i} g={bx(X0 + 0.18 + i * 0.6 + 0.004, X0 + 0.18 + (i + 1) * 0.6 - 0.006, 0.5, 0.88, Z0 + 0.3, Z0 + 0.46, 0.06, 5)} m={M.lin} r={[-0.08, 0, 0]} />)}
      {[X0, X1 - 0.17].map((x, i) => <Mx key={"a" + i} g={bx(x, x + 0.17, 0.1, 0.66, Z0 + 0.05, Z1, 0.06, 5)} m={M.lin} />)}
      {[[X0 + 0.06, Z0 + 0.12], [X1 - 0.06, Z0 + 0.12], [X0 + 0.06, Z1 - 0.06], [X1 - 0.06, Z1 - 0.06]].map(([x, z], i) => <mesh key={i} position={[x, 0.05, z]} material={M.leg}><cylinderGeometry args={[0.018, 0.013, 0.1, 24]} /></mesh>)}
      <mesh geometry={pillow} material={M.cush} position={[X0 + 0.42, 0.72, Z0 + 0.52]} rotation={[-0.25, 0.25, 0.08]} />
      <mesh geometry={pillow} material={M.cushB} position={[X1 - 0.42, 0.72, Z0 + 0.52]} rotation={[-0.25, -0.3, -0.1]} />
      <mesh geometry={pillow} material={M.cushB} position={[X0 + 0.68, 0.7, Z0 + 0.56]} rotation={[-0.3, 0.1, -0.12]} scale={[0.85, 0.85, 1]} />
      <mesh geometry={throwGeo} material={M.throw} position={[X1 - 0.08, 0.56, Z1 - 0.38]} rotation={[-Math.PI / 2, 0, Math.PI / 2 + 0.1]} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.014, (Z0 + Z1) / 2], X1 - X0 + 0.2, Z1 - Z0 + 0.2, 0, 0.6)} />
    </group>
  );
};

const CoffeeTable = () => {
  const M = useMemo(() => ({
    top: pbr("american_walnut_veneer", [1.1, 0.6], { color: "#A47A57", rough: 0.7, ns: 0.6, env: 0.5, phys: { clearcoat: 0.4, clearcoatRoughness: 0.3 } }),
    legM: pbr("american_walnut_veneer", [0.1, 0.4], { color: "#8D6646", rough: 0.75, ns: 0.5, rot: Math.PI / 2 }),
    remote: new THREE.MeshStandardMaterial({ color: "#1A1C20", roughness: 0.45 }),
    btn: new THREE.MeshStandardMaterial({ color: "#3A3E46", roughness: 0.5 }),
    bowl: grain("concrete_floor_02", [0.4, 0.3], { color: "#5C6A7E", rough: 0.7, ns: 0.8, extra: { side: THREE.DoubleSide } }),
  }), []);
  const tex = spineTex("ieq_spines_liv", 29);
  const bookM = useMemo(() => ({ a: new THREE.MeshStandardMaterial({ color: "#E7E1D2", roughness: 0.9 }), c1: new THREE.MeshStandardMaterial({ color: "#1E3A5F", roughness: 0.75 }), c2: new THREE.MeshStandardMaterial({ color: "#B8A98C", roughness: 0.75 }) }), []);
  const X = 0.58, Z = 0.33;
  return (
    <group>
      <Mx g={bx(-X, X, TT - 0.035, TT, -Z, Z, 0.008, 3)} m={M.top} />
      <Mx g={bx(-X + 0.06, X - 0.06, 0.12, 0.14, -Z + 0.06, Z - 0.06, 0.004)} m={M.top} />
      {[[-X + 0.04, -Z + 0.04], [X - 0.04, -Z + 0.04], [-X + 0.04, Z - 0.04], [X - 0.04, Z - 0.04]].map(([x, z], i) => <Mx key={i} g={bx(x - 0.022, x + 0.022, 0, TT - 0.035, z - 0.022, z + 0.022, 0.004)} m={M.legM} />)}
      {/* two books stacked on the lower shelf and two on top, a remote, a bowl */}
      <group position={[-0.3, TT, -0.12]} rotation={[0, 0.2, 0]}>
        <Mx g={bx(-0.12, 0.12, 0, 0.03, -0.16, 0.16, 0.002)} m={bookM.c1} />
        <Mx g={bx(-0.115, 0.115, 0.002, 0.028, -0.155, 0.17, 0.001)} m={bookM.a} />
        <Mx g={bx(-0.1, 0.1, 0.03, 0.052, -0.135, 0.135, 0.002)} m={bookM.c2} />
      </group>
      <Mx g={bx(0.1, 0.42, 0.14, 0.17, -0.18, 0.06, 0.002)} m={bookM.c2} />
      <Mx g={bx(0.12, 0.4, 0.17, 0.192, -0.17, 0.05, 0.002)} m={bookM.c1} />
      <group position={[-0.17, TT, 0.17]} rotation={[0, -0.5, 0]}>
        <Mx g={bx(-0.02, 0.02, 0, 0.016, -0.085, 0.085, 0.006, 3)} m={M.remote} />
        {[0, 1, 2, 3, 4].map((i) => <Mx key={i} g={bx(-0.012, 0.012, 0.016, 0.0185, -0.06 + i * 0.026, -0.05 + i * 0.026, 0.002)} m={M.btn} />)}
        <ShadeLayer build={(s) => s.floor("rect", [0, 0.0004, 0], 0.06, 0.19, 0, 0.5)} />
      </group>
      <mesh position={[0.38, TT, -0.14]} geometry={BOWL} material={M.bowl} />
      <ShadeLayer build={(s) => { s.floor("rect", [0, 0.014, 0], 2 * X + 0.1, 2 * Z + 0.1, 0, 0.55); s.floor("blob", [0.38, TT + 0.0004, -0.14], 0.24, 0.24, 0, 0.5); s.floor("rect", [-0.3, TT + 0.0004, -0.12], 0.27, 0.35, 0.2, 0.5); }} />
    </group>
  );
};

const FloorLamp = () => {
  const G = useMemo(() => ({
    base: lathe([[0, 0], [0.16, 0], [0.165, 0.008], [0.15, 0.025], [0.02, 0.03], [0, 0.03]], 96),
    pole: new THREE.CylinderGeometry(0.011, 0.011, 1.42, 32),
    shade: new THREE.CylinderGeometry(0.19, 0.23, 0.3, 96, 1, true),
  }), []);
  const M = useMemo(() => ({
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
    shadeO: pbr("rough_linen", [1.4, 0.5], { color: "#F2E5CC", ns: 0.8, extra: { side: THREE.FrontSide, emissive: new THREE.Color("#FFB866"), emissiveIntensity: 0.6 } }),
    shadeI: new THREE.MeshBasicMaterial({ color: "#FFD9A0", side: THREE.BackSide }),
  }), []);
  return (
    <group position={[1.45, 0.012, -1.45]}>
      <mesh geometry={G.base} material={M.brass} />
      <mesh geometry={G.pole} material={M.brass} position={[0, 0.74, 0]} />
      <mesh geometry={G.shade} material={M.shadeO} position={[0, 1.55, 0]} />
      <mesh geometry={G.shade} material={M.shadeI} position={[0, 1.55, 0]} />
      <pointLight position={[0, 1.5, 0]} color="#FFC27A" intensity={3.2} distance={8} decay={2} />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.002, 0], 0.5, 0.5, 0, 0.5)} />
    </group>
  );
};

const SideTable = () => {
  const M = useMemo(() => ({ wood: pbr("american_walnut_veneer", [0.4, 0.4], { color: "#9C7452", rough: 0.7, ns: 0.6 }) }), []);
  return (
    <group position={[-1.5, 0.012, -1.35]}>
      <mesh position={[0, 0.27, 0]} material={M.wood}><cylinderGeometry args={[0.24, 0.24, 0.03, 72]} /></mesh>
      <mesh position={[0, 0.13, 0]} material={M.wood}><cylinderGeometry args={[0.03, 0.05, 0.26, 32]} /></mesh>
      <mesh position={[0, 0.01, 0]} material={M.wood}><cylinderGeometry args={[0.16, 0.17, 0.02, 64]} /></mesh>
      <Plant p={[0, 0.285, 0]} s={0.9} seed={8} potColor="#E8E2D6" />
    </group>
  );
};

export const LivingSet = ({ f }) => (
  <group>
    <Room />
    <Sofa />
    <CoffeeTable />
    <Phone f={f} />
    <Mug p={[-0.02, TT, -0.17]} ry={0.6} color="#2E4E7E" />
    <FloorLamp />
    <SideTable />
    <DustMotes f={f} position={[1.2, 1.3, -1.2]} box={[1.0, 1.2, 0.8]} n={60} size={0.007} color="#FFD9A8" opacity={0.3} seed={12} />
  </group>
);
