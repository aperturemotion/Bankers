// @ts-nocheck
// ★ V46 builder B — THE BARS: A DAYLIT STONE GALLERY (station bars, the film's light frame). Local frame: floor y 0, the two loads on
//   twin steel pallets at x = ±PX, their fronts facing +z; the back wall's face at z = WALL.z. Pale marble floor (CC0 marble014),
//   white plaster walls (CC0 white_plaster_02) with a Bankers-blue painted dado (CC0 painted_plaster_wall), stone pilasters and
//   skirting, brushed-steel trim (CC0 Metal009); the pallets: galvanised diamond-plate decks (CC0 DiamondPlate008A) on blue-painted
//   steel frames (CC0 blue_metal_plate). The printed things: a paper band round each load (CASH ≈ $3.0B / the BNSF logo and $1.7B)
//   and a blue enamel sign on the wall (PER QUARTER / AFTER TAX).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, clamp01 } from "./kit";
import { FIGURE, BODY } from "./fonts3d";
import { pbr, preload } from "./b47_pbr";
import { MoneyLoad, loadSize } from "./b47_money";
import { drawSeal } from "./b47_seal";

preload(["Fabric030", "marble014", "white_plaster_02", "painted_plaster_wall", "Metal009", "DiamondPlate008A", "blue_metal_plate"]);
// the two loads: 3 × 3 bricks wide, 26 and 15 courses (26 : 15 = 1.733 — the brief's 3.0 : 1.729 = 1.735, 0.1 % apart)
export const LOADS = { bi: 3, bj: 3, cL: 26, cR: 15 };
export const PAL_H = 0.15;                          // the steel pallet's deck top
export const PX = 0.66;                             // each load's centre, ± x
export const WALL = { z: -1.75, dado: 0.95 };
export const SIGN = { y: 4.0, w: 2.36, h: 0.98, z: WALL.z + 0.045 };
const LS = loadSize(LOADS.bi, LOADS.bj, LOADS.cL);
// the bands: centre heights above the deck, height
export const BANDS = { L: { y: 1.62, h: 0.66 }, R: { y: 1.06, h: 0.66 } };

// ── the steel pallet: a galvanised diamond-plate deck on a blue channel frame with three runners and four feet ─────────────────────
let PM = null;
const palletMats = () => {
  if (PM) return PM;
  PM = {
    deck: new THREE.MeshStandardMaterial({ ...pbr("DiamondPlate008A", 2, 2), color: "#E2E6EA", metalness: 0.35, roughness: 0.5 }),
    frame: new THREE.MeshStandardMaterial({ ...pbr("blue_metal_plate", 1, 0.25), color: "#3E78D0", metalness: 0.25, roughness: 0.45 }),
    foot: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 0.5, 0.5), color: "#9AA3AD", metalness: 0.9, roughness: 0.38 }),
  };
  return PM;
};
const SteelPallet = ({ w = 1.1, d = 1.1 }) => {
  const M = palletMats();
  const G = useMemo(() => ({
    deck: new RoundedBoxGeometry(w, 0.008, d, 2, 0.003),
    sideX: new RoundedBoxGeometry(w, 0.075, 0.05, 2, 0.006),
    sideZ: new RoundedBoxGeometry(0.05, 0.075, d - 0.1, 2, 0.006),
    runner: new RoundedBoxGeometry(0.09, 0.06, d - 0.12, 2, 0.006),
    foot: new RoundedBoxGeometry(0.12, 0.012, 0.12, 2, 0.004),
  }), [w, d]);
  const out = [];
  out.push(<mesh key="deck" geometry={G.deck} material={M.deck} position={[0, PAL_H - 0.004, 0]} />);
  [-1, 1].forEach((k) => out.push(<mesh key={"x" + k} geometry={G.sideX} material={M.frame} position={[0, PAL_H - 0.0455, k * (d / 2 - 0.025)]} />));
  [-1, 1].forEach((k) => out.push(<mesh key={"z" + k} geometry={G.sideZ} material={M.frame} position={[k * (w / 2 - 0.025), PAL_H - 0.0455, 0]} />));
  [-1, 0, 1].forEach((k) => out.push(<mesh key={"r" + k} geometry={G.runner} material={M.frame} position={[k * (w / 2 - 0.12), 0.042, 0]} />));
  [-1, 1].forEach((i) => [-1, 1].forEach((j) => out.push(<mesh key={"f" + i + j} geometry={G.foot} material={M.foot} position={[i * (w / 2 - 0.12), 0.006, j * (d / 2 - 0.12)]} />)));
  return <group>{out}</group>;
};
// ── the paper bands (heavy cream stock, navy print; the front face printed, the sides plain with a rule) ──────────────────────
const paper = (c, w, h, seed) => {
  c.fillStyle = "#E4DECF"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "120,105,80" : "255,255,255"},${rnd(i + 1 + seed) * 0.06})`; c.fillRect(rnd(i + 2 + seed) * w, rnd(i + 3 + seed) * h, 2, 2); }
  c.fillStyle = "#0E3E86"; c.fillRect(0, 22, w, 10); c.fillRect(0, h - 32, w, 10);
};
const fit = (c, s, maxW, px, fam, weight = 400) => { let p = px; c.font = `${weight} ${p}px ${fam}`; while (c.measureText(s).width > maxW && p > 20) { p -= 4; c.font = `${weight} ${p}px ${fam}`; } return p; };
const bandL = () => canvasTex("b47_bandL", 2048, 1424, (c, w, h) => {
  paper(c, w, h, 11);
  c.fillStyle = "#0E3E86"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "40px";
  c.font = `700 250px ${BODY}`; c.fillText("CASH", w / 2 + 20, 400);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  fit(c, "≈ $3.0B", w * 0.9, 900, FIGURE); c.fillText("≈ $3.0B", w / 2, 1270);
});
// the BNSF mark: the orange circle with its white swoosh (two curved strokes sweeping up to the right), then the bold "BNSF"
export const drawBNSF = (c, x, y, H) => {
  const OR = "#F26F21";
  c.save();
  // the circle mark
  const r = H * 0.5, cx = x + r, cy = y + r;
  c.fillStyle = OR; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
  c.fillStyle = "#FFFFFF";
  // the swoosh: a white crescent sweeping from lower left to upper right
  c.beginPath();
  c.moveTo(cx - r * 1.1, cy + r * 0.38);
  c.bezierCurveTo(cx - r * 0.3, cy + r * 0.05, cx + r * 0.35, cy - r * 0.2, cx + r * 1.1, cy - r * 0.62);
  c.lineTo(cx + r * 1.1, cy - r * 0.30);
  c.bezierCurveTo(cx + r * 0.4, cy + r * 0.05, cx - r * 0.25, cy + r * 0.32, cx - r * 1.1, cy + r * 0.62);
  c.closePath(); c.fill();
  c.restore();
  // the wordmark: heavy, slightly extended capitals
  c.fillStyle = OR; c.textAlign = "left"; c.textBaseline = "alphabetic";
  c.font = `900 ${Math.round(H * 1.02)}px ${BODY}`;
  c.save(); c.translate(x + H * 1.18, y + H * 0.9); c.scale(1.12, 1); c.fillText("BNSF", 0, 0); c.restore();
  c.restore();
};
const bandR = () => canvasTex("b47_bandR", 2048, 1424, (c, w, h) => {
  paper(c, w, h, 37);
  // the logo row, centred
  const H = 380; c.font = `900 ${Math.round(H * 1.02)}px ${BODY}`;
  const lw = H * 1.18 + c.measureText("BNSF").width * 1.12;
  drawBNSF(c, (w - lw) / 2, 70, H);
  c.fillStyle = "#0E3E86"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  fit(c, "$1.7B", w * 0.86, 820, FIGURE); c.fillText("$1.7B", w / 2, 1270);
});
const bandSide = () => canvasTex("b47_bandSide", 512, 356, (c, w, h) => { paper(c, w, h, 5); });
const BandMesh = ({ tex, w, d, y, h, vis }) => {
  const M = useMemo(() => {
    const t = tex.clone(); t.needsUpdate = true;
    const s = bandSide().clone(); s.needsUpdate = true;
    const front = new THREE.MeshStandardMaterial({ map: t, roughness: 0.86 });
    const side = new THREE.MeshStandardMaterial({ map: s, roughness: 0.86 });
    const edge = new THREE.MeshStandardMaterial({ color: "#D9D2C2", roughness: 0.9 });
    return { arr: [side, side, edge, edge, front, side], t, s };
  }, [tex]);
  // the band is shown up to the load's current top (vis = 0..1 of its height): its print is clipped, not squashed
  const v = clamp01(vis);
  if (v <= 0.01) return null;
  M.t.repeat.set(1, v); M.t.offset.set(0, 0); M.s.repeat.set(1, v);
  return <mesh material={M.arr} position={[0, y - h / 2 + (h * v) / 2, 0]} scale={[1, v, 1]}><boxGeometry args={[w + 0.014, h, d + 0.014]} /></mesh>;
};
/** one load on its pallet; shown = 0..1 of its height (growth) */
export const BarLoad = ({ x, courses, kind, seed, band, tex, shown }) => {
  const S = loadSize(LOADS.bi, LOADS.bj, courses);
  const top = S.h * clamp01(shown);
  const vis = (top - (band.y - band.h / 2)) / band.h;
  return (
    <group position={[x, 0, 0]}>
      <SteelPallet />
      <group position={[0, PAL_H + 0.001, 0]}>
        <MoneyLoad bi={LOADS.bi} bj={LOADS.bj} courses={courses} kind={kind} seed={seed} shown={shown} />
        <BandMesh tex={tex} w={S.w} d={S.d} y={band.y} h={band.h} vis={vis} />
      </group>
    </group>
  );
};
export const bandTexL = bandL, bandTexR = bandR;

// ── the wall sign: Bankers-blue enamel in a brushed-steel frame on four standoffs ────────────────────────────────────────────────
const signTex = () => canvasTex("b47_sign", 2048, 850, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0F4592"); g.addColorStop(1, "#0A3473");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i + 70) * 0.025})`; c.fillRect(rnd(i + 71) * w, rnd(i + 72) * h, 2, 2); }
  c.strokeStyle = "rgba(220,232,250,0.85)"; c.lineWidth = 6; c.strokeRect(34, 34, w - 68, h - 68);
  c.lineWidth = 2; c.strokeRect(50, 50, w - 100, h - 100);
  c.fillStyle = "#F4F7FC"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "18px";
  fit(c, "PER QUARTER", w * 0.84, 330, FIGURE); c.fillText("PER QUARTER", w / 2 + 9, 395);
  fit(c, "AFTER TAX", w * 0.84, 330, FIGURE); c.fillText("AFTER TAX", w / 2 + 9, 760);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
let SM = null;
const signMats = () => {
  if (SM) return SM;
  const face = new THREE.MeshStandardMaterial({ map: signTex(), roughness: 0.32, metalness: 0.1, envMapIntensity: 0.6, transparent: true });
  const frame = new THREE.MeshStandardMaterial({ ...pbr("Metal009", 2, 0.4), color: "#D5DAE0", metalness: 0.95, roughness: 0.3, transparent: true });
  SM = { face, frame };
  return SM;
};
/** the sign; o = 0..1 (it arrives on "After tax," with a 6-f fade and a 5-cm settle) */
export const WallSign = ({ o }) => {
  const M = signMats();
  if (o <= 0.003) return null;
  M.face.opacity = o; M.frame.opacity = o;
  const op = o >= 0.999;
  M.face.transparent = !op; M.frame.transparent = !op; M.face.depthWrite = op; M.frame.depthWrite = op;
  const dy = 0.05 * (1 - o);
  return (
    <group position={[0, SIGN.y + dy, SIGN.z]}>
      <mesh material={M.frame}><boxGeometry args={[SIGN.w + 0.07, SIGN.h + 0.07, 0.03]} /></mesh>
      <mesh material={M.face} position={[0, 0, 0.0185]}><planeGeometry args={[SIGN.w, SIGN.h]} /></mesh>
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([i, j]) => <mesh key={i + "" + j} material={M.frame} position={[i * (SIGN.w / 2 - 0.07), j * (SIGN.h / 2 - 0.07), 0.024]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.018, 0.018, 0.012, 24]} /></mesh>)}
    </group>
  );
};

// ── the gallery: floor, back wall with pilasters, dado and skirting, a stone cornice, two tall daylight windows at the sides ─────
let RM = null;
const roomMats = () => {
  if (RM) return RM;
  RM = {
    floor: new THREE.MeshStandardMaterial({ ...pbr("marble014", 5, 5), color: "#F1EEE8", roughness: 0.32, envMapIntensity: 0.8 }),
    wall: new THREE.MeshStandardMaterial({ normalMap: pbr("white_plaster_02", 3, 2).normalMap, color: "#F2F0EA", roughness: 0.9 }),
    dado: new THREE.MeshStandardMaterial({ ...pbr("painted_plaster_wall", 3, 0.5), color: "#1F4F9A", roughness: 0.7 }),
    stone: new THREE.MeshStandardMaterial({ ...pbr("marble014", 0.6, 2), color: "#E8E3D8", roughness: 0.45 }),
    trim: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 4, 0.2), color: "#D0D6DE", metalness: 0.9, roughness: 0.32 }),
    glass: new THREE.MeshBasicMaterial({ color: "#E9F2FF" }),
    mull: new THREE.MeshStandardMaterial({ color: "#F4F4F2", roughness: 0.6 }),
  };
  return RM;
};
const Window = ({ x, z, ry }) => {
  const M = roomMats();
  // a tall window in a side wall: bright daylit glass, white mullions and transoms, a stone sill (proud of the wall)
  const W = 1.5, Hh = 4.2, y0 = 0.9;
  return (
    <group position={[x, 0, z]} rotation-y={ry}>
      <mesh material={M.glass} position={[0, y0 + Hh / 2, 0.012]}><planeGeometry args={[W, Hh]} /></mesh>
      {[-1, 0, 1].map((k) => <mesh key={"v" + k} material={M.mull} position={[k * (W / 2 - (k === 0 ? 0 : 0.03)), y0 + Hh / 2, 0.045]}><boxGeometry args={[0.06, Hh, 0.06]} /></mesh>)}
      {[0, 1, 2, 3, 4].map((k) => <mesh key={"h" + k} material={M.mull} position={[0, y0 + 0.03 + k * ((Hh - 0.06) / 4), 0.045]}><boxGeometry args={[W, 0.06, 0.06]} /></mesh>)}
      <mesh material={M.stone} position={[0, y0 - 0.04, 0.11]}><boxGeometry args={[W + 0.2, 0.08, 0.22]} /></mesh>
    </group>
  );
};
export const Gallery = () => {
  const M = roomMats();
  const zW = WALL.z;
  return (
    <group>
      <mesh material={M.floor} rotation-x={-Math.PI / 2} position={[0, 0, 3]}><planeGeometry args={[14, 16]} /></mesh>
      {/* the back wall: plaster above the dado, blue dado, a steel chair rail, a stone skirting */}
      <mesh material={M.wall} position={[0, 3.9, zW]}><planeGeometry args={[14, 6.1]} /></mesh>
      <mesh material={M.dado} position={[0, WALL.dado / 2 + 0.06, zW + 0.004]}><planeGeometry args={[14, WALL.dado - 0.12]} /></mesh>
      <mesh material={M.trim} position={[0, WALL.dado, zW + 0.02]}><boxGeometry args={[14, 0.05, 0.04]} /></mesh>
      <mesh material={M.stone} position={[0, 0.07, zW + 0.03]}><boxGeometry args={[14, 0.14, 0.06]} /></mesh>
      {/* stone pilasters framing the sign, and the cornice band above */}
      {[-1.78, 1.78, -4.4, 4.4].map((x) => (
        <group key={x} position={[x, 0, zW]}>
          <mesh material={M.stone} position={[0, 3.45, 0.06]}><boxGeometry args={[0.46, 6.9, 0.12]} /></mesh>
          <mesh material={M.stone} position={[0, 0.2, 0.09]}><boxGeometry args={[0.56, 0.4, 0.18]} /></mesh>
          <mesh material={M.stone} position={[0, 4.95, 0.1]}><boxGeometry args={[0.56, 0.16, 0.2]} /></mesh>
        </group>
      ))}
      <mesh material={M.stone} position={[0, 5.25, zW + 0.1]}><boxGeometry args={[14, 0.26, 0.2]} /></mesh>
      <mesh material={M.wall} position={[0, 6.95, 3]} rotation-x={Math.PI / 2}><planeGeometry args={[14, 16]} /></mesh>
      {/* the side walls, each with two tall daylight windows */}
      {[-1, 1].map((k) => (
        <group key={k}>
          <mesh material={M.wall} position={[k * 5.2, 3.5, 3]} rotation-y={-k * Math.PI / 2}><planeGeometry args={[16, 7]} /></mesh>
          <Window x={k * 5.2} z={0.6} ry={-k * Math.PI / 2} />
          <Window x={k * 5.2} z={4.0} ry={-k * Math.PI / 2} />
        </group>
      ))}
    </group>
  );
};

// ── brass stanchions with a navy velvet rope in front of the loads (CC0 Metal009 brass, Fabric030 velvet weave) ─────────────────
let STM = null;
const stMats = () => {
  if (STM) return STM;
  STM = {
    brass: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 1, 1), color: "#D2AE62", metalness: 1, roughness: 0.24 }),
    rope: new THREE.MeshStandardMaterial({ ...pbr("Fabric030", 8, 1), color: "#1A3F86", roughness: 0.9 }),
  };
  return STM;
};
export const Stanchions = ({ z = 1.45, xs = [-1.62, 1.62] }) => {
  const M = stMats();
  const ropes = useMemo(() => xs.slice(0, -1).map((x0, i) => {
    const x1 = xs[i + 1], pts = [];
    for (let k = 0; k <= 24; k++) { const t = k / 24, x = x0 + 0.06 + (x1 - x0 - 0.12) * t; pts.push(new THREE.Vector3(x, 0.9 - 0.22 * Math.sin(Math.PI * t), z)); }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.018, 16, false);
  }), [z]);
  return (
    <group>
      {xs.map((x) => (
        <group key={x} position={[x, 0, z]}>
          <mesh material={M.brass} position={[0, 0.012, 0]}><cylinderGeometry args={[0.16, 0.17, 0.024, 64]} /></mesh>
          <mesh material={M.brass} position={[0, 0.04, 0]}><cylinderGeometry args={[0.06, 0.11, 0.035, 64]} /></mesh>
          <mesh material={M.brass} position={[0, 0.49, 0]}><cylinderGeometry args={[0.024, 0.028, 0.9, 48]} /></mesh>
          <mesh material={M.brass} position={[0, 0.95, 0]}><sphereGeometry args={[0.05, 48, 24]} /></mesh>
          <mesh material={M.brass} position={[0, 0.9, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.022, 0.022, 0.12, 32]} /></mesh>
        </group>
      ))}
      {ropes.map((g, i) => <mesh key={i} geometry={g} material={M.rope} />)}
    </group>
  );
};
export const LOAD_W = LS.w;
