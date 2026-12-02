// @ts-nocheck
// ★ V41 builder A — THE $53,000,000 PALLET (hook). A real wooden block pallet (1.2 × 1.0 m: seven top boards, three cross boards, nine
//   blocks, three bottom boards — bevelled pine with grain) carrying 53 bricks of $1,000,000 (each brick 100 strapped bundles of $100 notes,
//   2 × 5 × 10 — the real $100 scan with the ABA mustard $10,000 strap, from V40's a_tower), stacked 3 × 3 × 6 with one brick missing from
//   the top course, and a printed paper band round the whole load: $53,000,000. ONE instanced mesh for every visible bundle (built once),
//   a dark core per course that casts the load's shadow.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { FIGURE, BODY } from "./fonts3d";
import { BUN, faceTex, longSideTex, shortSideTex } from "./a_tower";

export const PALLET = { w: 1.2, d: 1.0, h: 0.144 };
export const BRICK = { nx: 2, nz: 5, nl: 10, gap: 0.006 };
const BW = BRICK.nx * BUN.w, BD = BRICK.nz * BUN.d, BH = BRICK.nl * BUN.t;   // 0.312 × 0.33 × 0.109
export const LOAD = { nx: 3, nz: 3, nl: 6, w: 3 * BW + 2 * BRICK.gap, d: 3 * BD + 2 * BRICK.gap, h: 6 * (BH + 0.002) };
const MISSING = [0, 0, 5];   // the 54th slot (back-left of the top course) stays empty: 53 bricks
export const BAND = { y: PALLET.h + 0.33, h: 0.16 };   // the band's centre above the pallet's underside

const pineTex = () => canvasTex("a41_pine", 1024, 128, (c, w, h) => {
  c.fillStyle = "#B9935E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const y0 = rnd(i * 3 + 5) * h, a = 1 + rnd(i) * 4, per = 120 + rnd(i * 7) * 300, ph = rnd(i * 11) * 6;
    c.strokeStyle = i % 4 ? "#8A6638" : "#6E4E28"; c.globalAlpha = 0.12 + rnd(i * 5) * 0.25; c.lineWidth = 0.6 + rnd(i * 13) * 2;
    c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin(x / per * 6.28 + ph); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  c.globalAlpha = 1;
  for (let k = 0; k < 3; k++) { const x = rnd(k + 70) * w, y = rnd(k + 71) * h; const g = c.createRadialGradient(x, y, 0, x, y, 10); g.addColorStop(0, "rgba(80,50,20,0.8)"); g.addColorStop(1, "rgba(80,50,20,0)"); c.fillStyle = g; c.fillRect(x - 12, y - 12, 24, 24); }
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "60,40,20" : "255,240,210"},${rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 1); }
});
const bandTex = () => canvasTex("a41_band53", 2048, 344, (c, w, h) => {
  // a heavy cream paper band, Bankers-blue print: the figure in Anton, two rules, the words in small caps
  c.fillStyle = "#D9D2C2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 8000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,105,80" : "255,255,255"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#0E3E86"; c.fillRect(0, 20, w, 12); c.fillRect(0, h - 32, w, 12);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `400 206px ${FIGURE}`; if ("letterSpacing" in c) c.letterSpacing = "10px";
  c.fillText("$53,000,000", w / 2 + 5, 246); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.font = `700 34px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "12px";
  c.fillText("FIFTY-THREE MILLION DOLLARS", w / 2 + 6, 296); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
let MM = null;
const mats = () => {
  if (MM) return MM;
  const ls = longSideTex(), ss = shortSideTex(), ft = faceTex();
  const long = new THREE.MeshStandardMaterial({ map: ls, roughness: 0.84, envMapIntensity: 0.3 });
  const short = new THREE.MeshStandardMaterial({ map: ss, roughness: 0.86, envMapIntensity: 0.3 });
  const face = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.78, envMapIntensity: 0.45 });
  const bt = bandTex();
  const bandFace = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.85 });
  const bandEdge = new THREE.MeshStandardMaterial({ color: "#E6E0D2", roughness: 0.85 });
  MM = { bundle: [short, short, face, face, long, long], core: new THREE.MeshStandardMaterial({ color: "#26302F", roughness: 0.9 }),
    pine: new THREE.MeshStandardMaterial({ map: pineTex(), roughness: 0.82 }), pineEnd: new THREE.MeshStandardMaterial({ color: "#9E7A48", roughness: 0.9 }),
    band: [bandFace, bandFace, bandEdge, bandEdge, bandFace, bandFace] };
  return MM;
};
// every visible bundle of the 53 bricks (the outer bricks + the top course), one instanced mesh
const buildLoad = () => {
  const M = mats(), items = [];
  for (let L = 0; L < 6; L++) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    if (i === MISSING[0] && j === MISSING[1] && L === MISSING[2]) continue;
    const outer = i !== 1 || j !== 1 || L === 5;
    if (!outer) continue;
    const bx = -LOAD.w / 2 + i * (BW + BRICK.gap), bz = -LOAD.d / 2 + j * (BD + BRICK.gap), by = L * (BH + 0.002);
    for (let l = 0; l < BRICK.nl; l++) for (let a = 0; a < BRICK.nx; a++) for (let b = 0; b < BRICK.nz; b++) {
      // inside a brick only its outer shell can be seen
      if (l !== BRICK.nl - 1 && a > 0 && a < BRICK.nx - 1 && b > 0 && b < BRICK.nz - 1) continue;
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
    _C.set("#B9C5D4").multiplyScalar(0.88 + rnd(s + 11) * 0.12); m.setColorAt(n, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false; m.userData.noShadow = true;
  return m;
};
let LOADM = null;
const PalletWood = () => {
  const M = mats();
  const G = useMemo(() => ({
    top: new RoundedBoxGeometry(PALLET.w, 0.022, 0.1, 2, 0.004),
    cross: new RoundedBoxGeometry(0.1, 0.022, PALLET.d, 2, 0.004),
    block: new RoundedBoxGeometry(0.145, 0.078, 0.1, 2, 0.006),
    bottom: new RoundedBoxGeometry(PALLET.w, 0.022, 0.1, 2, 0.004),
  }), []);
  const out = [];
  // the deck: 7 boards along x (two wide end boards), the cross boards, the blocks, the bottom boards (y from the pallet's underside)
  for (let k = 0; k < 7; k++) out.push(<mesh key={"t" + k} geometry={G.top} material={M.pine} position={[0, 0.133, -PALLET.d / 2 + 0.05 + k * ((PALLET.d - 0.1) / 6)]} rotation={[0, 0, (rnd(k + 3) - 0.5) * 0.004]} />);
  [-1, 0, 1].forEach((i) => out.push(<mesh key={"c" + i} geometry={G.cross} material={M.pine} position={[i * (PALLET.w / 2 - 0.05), 0.111, 0]} />));
  [-1, 0, 1].forEach((i) => [-1, 0, 1].forEach((j) => out.push(<mesh key={"b" + i + j} geometry={G.block} material={M.pineEnd} position={[i * (PALLET.w / 2 - 0.0725), 0.061, j * (PALLET.d / 2 - 0.05)]} />)));
  [-1, 0, 1].forEach((j) => out.push(<mesh key={"u" + j} geometry={G.bottom} material={M.pine} position={[0, 0.011, j * (PALLET.d / 2 - 0.05)]} />));
  return <group>{out}</group>;
};
/** the loaded pallet, its underside at y = 0, centred in x/z */
export const Pallet53 = () => {
  const M = mats();
  if (!LOADM) LOADM = buildLoad();
  const cores = useMemo(() => {
    const g5 = new THREE.BoxGeometry(LOAD.w - 0.03, 5 * (BH + 0.002) - 0.01, LOAD.d - 0.03);
    const gb = new THREE.BoxGeometry(BW - 0.03, BH - 0.01, BD - 0.03);
    return { g5, gb };
  }, []);
  const y0 = PALLET.h + 0.001;
  return (
    <group>
      <PalletWood />
      <group position={[0, y0, 0]}>
        <primitive object={LOADM} />
        <mesh geometry={cores.g5} material={M.core} position={[0, (5 * (BH + 0.002)) / 2, 0]} />
        {[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => (i === MISSING[0] && j === MISSING[1]) ? null :
          <mesh key={i + "_" + j} geometry={cores.gb} material={M.core} position={[-LOAD.w / 2 + i * (BW + BRICK.gap) + BW / 2, 5 * (BH + 0.002) + BH / 2, -LOAD.d / 2 + j * (BD + BRICK.gap) + BD / 2]} />))}
      </group>
      {/* the paper band round the load (8 mm proud; its seam on the back) */}
      <mesh material={M.band} position={[0, BAND.y, 0]}><boxGeometry args={[LOAD.w + 0.012, BAND.h, LOAD.d + 0.012]} /></mesh>
    </group>
  );
};
