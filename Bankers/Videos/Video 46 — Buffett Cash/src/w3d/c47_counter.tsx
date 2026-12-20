// @ts-nocheck
// ★ V46 builder C — THE CASH COUNTER (stand-in until V publishes the hook's counter design to /dev/shm/m46/SHARED): a real split-flap
//   display — four flap cells ($, tens, ones, M) in a navy steel housing with a brass bezel, on two steel posts, an engraved brass PER DAY
//   plate under the flaps and a hooded lamp over it. Each change is a real flap: the old top half folds down over 7 f (≤ 26°/f), the new
//   bottom half lands. The reading is a pure function of f (flips = [{ cell, at, from, to }]).
//   Local frame: the face toward +z, the flaps' centre at (0, CNT.y, 0); posts to the floor.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01, Glow } from "./kit";
import { bevelBox } from "./mx";
import { cpbr } from "./c47_pbr";
import { plateText } from "./c47_tex";
import { FIGURE } from "./fonts3d";

export const CNT = { y: 2.95, cw: 0.36, ch: 0.54, gap: 0.04, n: 4 };
const FLIP = 7;
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    paint: cpbr("painted_metal_shutter", [0.6, 0.6], { color: "#22406E", metal: 0.4, rough: 0.7, env: 0.6 }),
    brass: cpbr("Metal009", [0.6, 0.3], { color: "#C9A25A", metal: 0.95, rough: 0.36, env: 1.0 }),
    steel: cpbr("Metal009", [0.5, 2], { color: "#AEB8C4", metal: 0.9, rough: 0.5, env: 0.8 }),
    recess: new THREE.MeshStandardMaterial({ color: "#07090D", roughness: 0.9 }),
  };
  return M;
};
// a flap card: the character in Anton, off-white on near-black, a hairline split; drawn once per character
const cardTex = (ch) => canvasTex("c47_flap_" + ch, 512, 768, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1A1C21"); g.addColorStop(0.5, "#121418"); g.addColorStop(1, "#1A1C21");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#F3EEE2"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `400 600px ${FIGURE}`;
  c.fillText(ch, w / 2, h / 2 + 22);
  c.fillStyle = "#000"; c.fillRect(0, h / 2 - 3, w, 6);
  c.fillStyle = "rgba(255,255,255,0.06)"; c.fillRect(0, h / 2 + 3, w, 2);
});
// half-card geometry: top (v 0.5 → 1) or bottom (v 0 → 0.5), hinged at y 0
const halfGeo = (top) => {
  const g = new THREE.PlaneGeometry(CNT.cw, CNT.ch / 2);
  g.translate(0, top ? CNT.ch / 4 : -CNT.ch / 4, 0);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, top ? 0.5 + uv.getY(i) * 0.5 : uv.getY(i) * 0.5);
  return g;
};
const HG = {};
const hg = (top) => (HG[top] ??= halfGeo(top));
const FM = {};
const flapMat = (ch) => (FM[ch] ??= new THREE.MeshStandardMaterial({ map: cardTex(ch), roughness: 0.55, side: THREE.DoubleSide }));

/** what a cell shows at f: { cur (fully shown), next, phase 0..1 } given its flips sorted by at */
const cellState = (flips, cell, f, init) => {
  let cur = init;
  for (const fl of flips.filter((x) => x.cell === cell).sort((a, b) => a.at - b.at)) {
    if (f >= fl.at + FLIP) { cur = fl.to; continue; }
    if (f >= fl.at) return { cur, next: fl.to, ph: (f - fl.at) / FLIP };
    break;
  }
  return { cur, next: null, ph: 0 };
};
const Cell = ({ st }) => {
  const { cur, next, ph } = st;
  const topCh = next ?? cur, botCh = cur;
  // the moving flap: 0–0.5 the old top folds down (0 → 90°); 0.5–1 the new bottom falls into place (−90° → 0)
  let flap = null;
  if (next) {
    if (ph < 0.5) flap = <mesh geometry={hg(true)} material={flapMat(cur)} rotation={[(Math.PI / 2) * (ph / 0.5), 0, 0]} position={[0, 0, 0.012]} />;
    else flap = <mesh geometry={hg(false)} material={flapMat(next)} rotation={[(-Math.PI / 2) * (1 - (ph - 0.5) / 0.5), 0, 0]} position={[0, 0, 0.012]} />;
  }
  return (
    <group>
      <mesh geometry={hg(true)} material={flapMat(topCh)} position={[0, 0.003, 0]} />
      <mesh geometry={hg(false)} material={flapMat(botCh)} position={[0, -0.003, 0]} />
      {flap}
      {/* the axle pins either side */}
      {[-1, 1].map((k) => <mesh key={k} position={[k * (CNT.cw / 2 + 0.012), 0, 0.01]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 0.024, 16]} /><meshStandardMaterial color="#8C939C" metalness={0.9} roughness={0.4} /></mesh>)}
    </group>
  );
};

export const Counter = ({ f, init = ["$", "0", "0", "M"], flips = [], perDay = 1, mount = "posts", y = CNT.y }) => {
  const Y = y;
  const K = mats();
  const W = CNT.n * CNT.cw + (CNT.n - 1) * CNT.gap, HW = W + 0.36, HH = CNT.ch + 1.15;
  const pd = useMemo(() => plateText("perday", "PER DAY", 1536, 420, 380, FIGURE, 22), []);
  const x0 = -W / 2 + CNT.cw / 2;
  return (
    <group>
      {/* posts and base plates (or two arms back to a wall) */}
      {mount === "wall" && [-0.6, 0.6].map((x) => <mesh key={"arm" + x} material={K.steel} position={[x, Y - 0.12, -0.75]} geometry={bevelBox(0.1, 0.16, 1.2, 0.01, 2)} />)}
      {mount === "posts" && [-0.7, 0.7].map((x) => <group key={x}>
        <mesh material={K.steel} position={[x, (Y - HH / 2 + 0.2) / 2, -0.12]} geometry={bevelBox(0.16, Y - HH / 2 + 0.2, 0.16, 0.012, 2)} />
        <mesh material={K.steel} position={[x, 0.008, -0.05]} geometry={bevelBox(0.32, 0.016, 0.32, 0.004, 2)} />
        {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([i, j]) => <mesh key={i + "" + j} material={K.brass} position={[x + i * 0.12, 0.024, -0.05 + j * 0.12]}><cylinderGeometry args={[0.014, 0.014, 0.016, 12]} /></mesh>)}
      </group>)}
      <group position={[0, Y - 0.12, 0]}>
        {/* the housing, the brass bezel round the window, the recess */}
        <mesh material={K.paint} position={[0, 0, -0.16]} geometry={bevelBox(HW, HH, 0.3, 0.03, 3)} />
        <mesh material={K.brass} position={[0, 0.12, 0.0]} geometry={bevelBox(W + 0.2, CNT.ch + 0.2, 0.03, 0.012, 2)} />
        <mesh material={K.recess} position={[0, 0.12, 0.012]}><planeGeometry args={[W + 0.1, CNT.ch + 0.1]} /></mesh>
        {/* the flaps */}
        {[0, 1, 2, 3].map((i) => <group key={i} position={[x0 + i * (CNT.cw + CNT.gap), 0.12, 0.03]}><Cell st={cellState(flips, i, f, init[i])} /></group>)}
        {/* the glass over the window */}
        <mesh position={[0, 0.12, 0.07]} renderOrder={4} userData={{ noShadow: true }}><planeGeometry args={[W + 0.12, CNT.ch + 0.12]} /><meshPhysicalMaterial color="#E8F0FA" transparent opacity={0.08} roughness={0.05} depthWrite={false} /></mesh>
        {/* the PER DAY plate */}
        <group position={[0, -CNT.ch / 2 - 0.33, 0.0]}>
          <mesh material={K.brass} geometry={bevelBox(1.84, 0.56, 0.03, 0.01, 2)} />
          <mesh position={[0, 0, 0.021]} renderOrder={5}><planeGeometry args={[1.78, 1.78 * 420 / 1536]} /><meshStandardMaterial map={pd} transparent opacity={perDay} roughness={0.6} depthWrite={false} /></mesh>
        </group>
        {/* the hooded lamp over the face */}
        <mesh material={K.steel} position={[0, HH / 2 + 0.03, 0.12]} geometry={bevelBox(0.05, 0.06, 0.5, 0.01, 2)} />
        <mesh material={K.paint} position={[0, HH / 2 + 0.03, 0.4]} rotation={[0.5, 0, 0]}><cylinderGeometry args={[0.07, 0.2, 0.16, 48, 1, true]} /></mesh>
      </group>
    </group>
  );
};
