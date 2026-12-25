// @ts-nocheck
// ★ V47 ChristmasCost, builder H — $100,000,000 IN $100 NOTES, AS IT REALLY IS (fund). Copied from V41's a_pallet.tsx and rebuilt:
//   $100M in $100 notes = 1,000,000 notes ≈ 1 tonne ≈ 1.13 m³ = one hundred $1,000,000 bricks (each 100 strapped $10,000 bundles, 2 × 5 × 10).
//   That fits ONE standard block pallet (1.2 × 1.0 m, rated for 1–1.5 t): 3 × 3 bricks a course, twelve courses (the load ≈ 0.94 × 0.99 ×
//   1.33 m; the eight inner slots of the core are empty: 100 bricks, not 108). The load is stretch-wrapped (milky film, a few wraps over the
//   pallet's deck), and a printed paper band round its middle carries $100M (the brief's figure, Figtree, the Bankers sign system).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { BUN, faceTex, longSideTex, shortSideTex } from "./a_tower";

export const PALLET = { w: 1.2, d: 1.0, h: 0.144 };
const BRICK = { nx: 2, nz: 5, nl: 10, gap: 0.006 };
const BW = BRICK.nx * BUN.w, BD = BRICK.nz * BUN.d, BH = BRICK.nl * BUN.t;   // 0.312 × 0.33 × 0.109
const NL = 12;
export const LOAD = { w: 3 * BW + 2 * BRICK.gap, d: 3 * BD + 2 * BRICK.gap, h: NL * (BH + 0.002) };
export const CASH_H = PALLET.h + LOAD.h;                         // ≈ 1.48 m
export const BAND = { y: PALLET.h + 0.62, h: 0.36 };             // the band's centre above the ground

const pineTex = () => canvasTex("heq_pine", 1024, 128, (c, w, h) => {
  c.fillStyle = "#B9935E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const y0 = rnd(i * 3 + 5) * h, a = 1 + rnd(i) * 4, per = 120 + rnd(i * 7) * 300, ph = rnd(i * 11) * 6;
    c.strokeStyle = i % 4 ? "#8A6638" : "#6E4E28"; c.globalAlpha = 0.12 + rnd(i * 5) * 0.25; c.lineWidth = 0.6 + rnd(i * 13) * 2;
    c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin(x / per * 6.28 + ph); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "60,40,20" : "255,240,210"},${rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 1); }
});
// the band: heavy white paper, navy print, the figure big in Figtree ExtraBold between two rules
const bandTex = () => canvasTex("heq_band100m", 2048, 776, (c, w, h) => {
  c.fillStyle = "#EEF0EC"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "110,110,100" : "255,255,255"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#0B1F3A"; c.fillRect(0, 34, w, 16); c.fillRect(0, h - 50, w, 16);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "-4px";
  c.font = `800 560px ${BODY}`;
  c.fillText("$100M", w / 2, h * 0.5 + 200);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
// the stretch film: milky, with fine wrap lines and creases (tiles)
const filmTex = () => { const t = canvasTex("heq_film", 512, 512, (c, w, h) => {
  c.fillStyle = "rgba(235,240,246,0.55)"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${0.05 + rnd(i) * 0.18})`; c.fillRect(0, rnd(i + 3) * h, w, 1 + rnd(i + 5) * 5); }
  for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(255,255,255,${0.08 + rnd(i + 40) * 0.15})`; c.lineWidth = 1 + rnd(i) * 2; c.beginPath(); const x = rnd(i + 9) * w; c.moveTo(x, 0); c.bezierCurveTo(x + 20, h * 0.3, x - 25, h * 0.6, x + 10, h); c.stroke(); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 3); return t; };

let MM = null;
const mats = () => {
  if (MM) return MM;
  const ls = longSideTex(), ss = shortSideTex(), ft = faceTex();
  const long = new THREE.MeshStandardMaterial({ map: ls, roughness: 0.84, envMapIntensity: 0.3 });
  const short = new THREE.MeshStandardMaterial({ map: ss, roughness: 0.86, envMapIntensity: 0.3 });
  const face = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.78, envMapIntensity: 0.45 });
  const bf = new THREE.MeshStandardMaterial({ map: bandTex(), roughness: 0.82 });
  const be = new THREE.MeshStandardMaterial({ color: "#E6E8E4", roughness: 0.85 });
  MM = { bundle: [short, short, face, face, long, long], core: new THREE.MeshStandardMaterial({ color: "#26302F", roughness: 0.9 }),
    pine: new THREE.MeshStandardMaterial({ map: pineTex(), roughness: 0.82 }), pineEnd: new THREE.MeshStandardMaterial({ color: "#9E7A48", roughness: 0.9 }),
    band: [be, be, be, be, bf, bf],
    film: new THREE.MeshStandardMaterial({ map: filmTex(), transparent: true, opacity: 0.55, roughness: 0.18, metalness: 0.0, envMapIntensity: 1.1, depthWrite: false, side: THREE.FrontSide }) };
  return MM;
};
// every visible bundle (the outer bricks of every course + the whole top course), one instanced mesh
let LOADM = null;
const buildLoad = () => {
  const M = mats(), items = [];
  for (let L = 0; L < NL; L++) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const outer = i !== 1 || j !== 1 || L === NL - 1;
    if (!outer) continue;
    const bx = -LOAD.w / 2 + i * (BW + BRICK.gap), bz = -LOAD.d / 2 + j * (BD + BRICK.gap), by = L * (BH + 0.002);
    for (let l = 0; l < BRICK.nl; l++) for (let a = 0; a < BRICK.nx; a++) for (let b = 0; b < BRICK.nz; b++) {
      if (l !== BRICK.nl - 1 && a > 0 && a < BRICK.nx - 1 && b > 0 && b < BRICK.nz - 1) continue;
      // only bundles on the load's outside faces or its top can be seen
      const gx = i * BRICK.nx + a, gz = j * BRICK.nz + b, top = L === NL - 1 && l === BRICK.nl - 1;
      if (!top && gx > 0 && gx < 3 * BRICK.nx - 1 && gz > 0 && gz < 3 * BRICK.nz - 1) continue;
      items.push([bx + (a + 0.5) * BUN.w, by + (l + 0.5) * BUN.t, bz + (b + 0.5) * BUN.d, L * 100 + i * 10 + j, l * 31 + a * 7 + b]);
    }
  }
  const g = new THREE.BoxGeometry(BUN.w * 0.985, BUN.t * 0.95, BUN.d * 0.97);
  const m = new THREE.InstancedMesh(g, M.bundle, items.length);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
  items.forEach(([x, y, z, br, k], n) => {
    const s = br * 997 + k;
    _V.set(x + (rnd(s) - 0.5) * 0.0018, y, z + (rnd(s + 7) - 0.5) * 0.0016);
    _Q.setFromEuler(_E.set(0, (rnd(s + 3) - 0.5) * 0.01, 0)); _M.compose(_V, _Q, _S); m.setMatrixAt(n, _M);
    _C.set("#C3CDD8").multiplyScalar(0.9 + rnd(s + 11) * 0.1); m.setColorAt(n, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false; m.userData.noShadow = true;
  return m;
};
const PalletWood = () => {
  const M = mats();
  const G = useMemo(() => ({
    top: new RoundedBoxGeometry(PALLET.w, 0.022, 0.1, 2, 0.004),
    cross: new RoundedBoxGeometry(0.1, 0.022, PALLET.d, 2, 0.004),
    block: new RoundedBoxGeometry(0.145, 0.078, 0.1, 2, 0.006),
    bottom: new RoundedBoxGeometry(PALLET.w, 0.022, 0.1, 2, 0.004),
  }), []);
  const out = [];
  for (let k = 0; k < 7; k++) out.push(<mesh key={"t" + k} geometry={G.top} material={M.pine} position={[0, 0.133, -PALLET.d / 2 + 0.05 + k * ((PALLET.d - 0.1) / 6)]} rotation={[0, 0, (rnd(k + 3) - 0.5) * 0.004]} />);
  [-1, 0, 1].forEach((i) => out.push(<mesh key={"c" + i} geometry={G.cross} material={M.pine} position={[i * (PALLET.w / 2 - 0.05), 0.111, 0]} />));
  [-1, 0, 1].forEach((i) => [-1, 0, 1].forEach((j) => out.push(<mesh key={"b" + i + j} geometry={G.block} material={M.pineEnd} position={[i * (PALLET.w / 2 - 0.0725), 0.061, j * (PALLET.d / 2 - 0.05)]} />)));
  [-1, 0, 1].forEach((j) => out.push(<mesh key={"u" + j} geometry={G.bottom} material={M.pine} position={[0, 0.011, j * (PALLET.d / 2 - 0.05)]} />));
  return <group>{out}</group>;
};
/** the loaded pallet, its underside at y = 0, centred in x/z; the long side of the pallet (1.2 m) along x */
export const Cash100M = () => {
  const M = mats();
  if (!LOADM) LOADM = buildLoad();
  const cores = useMemo(() => ({ g: new THREE.BoxGeometry(LOAD.w - 0.03, (NL - 1) * (BH + 0.002) - 0.01, LOAD.d - 0.03) }), []);
  const y0 = PALLET.h + 0.001;
  return (
    <group>
      <PalletWood />
      <group position={[0, y0, 0]}>
        <primitive object={LOADM} />
        <mesh geometry={cores.g} material={M.core} position={[0, ((NL - 1) * (BH + 0.002)) / 2, 0]} />
      </group>
      {/* the stretch film (one transparent layer, 12 mm off the load), down over the deck boards */}
      <mesh material={M.film} position={[0, (0.147 + y0 + LOAD.h + 0.02) / 2, 0]} userData={{ noShadow: true }} renderOrder={4}>
        <boxGeometry args={[LOAD.w + 0.024, y0 + LOAD.h + 0.02 - 0.147, LOAD.d + 0.024]} />
      </mesh>
      {/* the printed paper band round the middle (outside the film) */}
      <mesh material={M.band} position={[0, BAND.y, 0]}><boxGeometry args={[LOAD.w + 0.04, BAND.h, LOAD.d + 0.04]} /></mesh>
    </group>
  );
};
