// @ts-nocheck
// ★ V41 builder A — THE LINE's props in the calendar vault: 60 years behind, 8 ahead.
//   · YearBlocks: the torn pages of every year since 1965, each year a thick block of torn day pages (0.26 × 0.074 × 0.2 m — 365 sheets),
//     stacked six high as a long low wall along the back wall (left of the door): 1965 … 2026, oldest bottom-left; each block's spine is
//     its pages' edges with a paper band printed with its year; the paper yellows with age; each column's top block shows its last page
//     (DECEMBER 31 of its year). 2026 is the last, short column.
//   · YearCabinet: a walnut wall cabinet of eight cubbies (2 × 4) right after the wall, a fresh calendar pad in each, its card cover stamped
//     2027 … 2034 in gold; a small brass picture light over every cubby, switched on one after another (lit(k) 0..1).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, Glow } from "./kit";
import { SERIF, SANS } from "./print_type";
import { ShadeLayer } from "./a_shade";
import { vaultMats } from "./a_vault";
import { dayOf } from "./a_calendar";

export const YB = { x0: -4.78, w: 0.26, h: 0.074, d: 0.2, gapX: 0.01, gapY: 0.002, zBack: 0.05, courses: 8, y0: 1965, y1: 2026 };
export const colX = (i) => YB.x0 + YB.w / 2 + i * (YB.w + YB.gapX);
export const YB_N = YB.y1 - YB.y0 + 1;   // 62 years
export const blockAt = (yr) => { const n = yr - YB.y0, i = Math.floor(n / YB.courses), j = n % YB.courses; return { i, j, x: colX(i), y: j * (YB.h + YB.gapY) + YB.h / 2, z: YB.zBack + YB.d / 2 }; };
export const CAB = { x: -2.19, y0: 0.5, cw: 0.27, ch: 0.33, t: 0.025, d: 0.22, zBack: 0.03 };
export const CAB_W = 2 * CAB.cw + 3 * CAB.t, CAB_H = 4 * CAB.ch + 5 * CAB.t;
/** the centre of cubby k (0 = 2027 top-left … 7 = 2034 bottom-right), local front plane */
export const cubby = (k) => { const r = Math.floor(k / 2), c = k % 2; return { x: CAB.x - CAB_W / 2 + CAB.t + CAB.cw / 2 + c * (CAB.cw + CAB.t), y: CAB.y0 + CAB_H - CAB.t - CAB.ch / 2 - r * (CAB.ch + CAB.t) }; };

const ageOf = (yr) => (YB.y1 - yr) / (YB.y1 - YB.y0);
const paperOf = (a) => `hsl(${46 - a * 8}, ${20 + a * 30}%, ${76 - a * 14}%)`;
// a block's spine: the pages' torn edges (uneven lines), a paper band with the year
const spineTex = (yr) => canvasTex(`a41_spine_${yr}`, 512, 146, (c, w, h) => {
  const a = ageOf(yr);
  c.fillStyle = paperOf(a); c.fillRect(0, 0, w, h);
  for (let y = 1; y < h; y += 1.6) { c.fillStyle = `rgba(${70 + a * 30},${60 + a * 10},40,${0.12 + rnd(y * 3 + yr) * 0.3})`; c.fillRect(0, y, w, 0.9); }
  for (let i = 0; i < 14; i++) { const y = rnd(i * 9 + yr) * h; c.fillStyle = `rgba(60,48,30,${0.25 + rnd(i + yr) * 0.25})`; c.fillRect(0, y, w, 1.5); }
  for (let i = 0; i < 90; i++) { const y = rnd(i + yr) * h; c.fillStyle = `rgba(255,255,250,${0.2 + rnd(i * 2 + yr) * 0.3})`; c.fillRect(rnd(i * 5 + yr) * w * 0.9, y, 20 + rnd(i * 7) * 90, 1); }
  // the band
  const bw = w * 0.42, bx = (w - bw) / 2;
  c.fillStyle = `hsl(${44 - a * 6}, ${18 + a * 18}%, ${86 - a * 10}%)`; c.fillRect(bx, 0, bw, h);
  c.fillStyle = "rgba(60,45,25,0.3)"; c.fillRect(bx - 2, 0, 2, h); c.fillRect(bx + bw, 0, 2, h);
  c.fillStyle = "#1B2236"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = `700 92px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = "6px";
  c.fillText(String(yr), w / 2 + 3, h / 2 + 5); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const sideTex = (bucket) => canvasTex(`a41_ybside_${bucket}`, 256, 64, (c, w, h) => {
  const a = bucket / 4;
  c.fillStyle = paperOf(a); c.fillRect(0, 0, w, h);
  for (let y = 1; y < h; y += 1.6) { c.fillStyle = `rgba(90,75,50,${0.08 + rnd(y * 3 + bucket) * 0.2})`; c.fillRect(0, y, w, 0.8); }
});
// a column's top block shows its last page, lying flat: DECEMBER 31 (landscape layout: the numeral left, the words right)
const lastPageTex = (yr) => canvasTex(`a41_last_${yr}`, 640, 492, (c, w, h) => {
  const a = ageOf(yr);
  c.fillStyle = paperOf(a * 0.8); c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(120,100,70,${rnd(i + yr) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#121318"; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.font = `700 300px ${SERIF}`; c.fillText("31", 190, 350);
  c.fillStyle = "#B0242B"; c.fillRect(360, 110, 4, 290);
  c.textAlign = "left"; c.font = `700 40px ${SANS}`; c.fillText(dayOf(yr, 11, 31), 388, 170);
  c.fillStyle = "#152542"; c.font = `700 46px ${SERIF}`; c.fillText("DECEMBER", 388, 250);
  c.font = `700 70px ${SERIF}`; c.fillText(String(yr), 388, 350);
  c.fillStyle = "rgba(60,50,40,0.25)"; for (let x = 0; x < w; x += 12) c.fillRect(x, 26, 6, 2);
});
const coverTex = (yr) => canvasTex(`a41_cover_${yr}`, 512, 640, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#173158"); g.addColorStop(1, "#102544");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "120,150,200"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  const gold = c.createLinearGradient(0, 200, 0, 420); gold.addColorStop(0, "#F0D594"); gold.addColorStop(0.5, "#C99A45"); gold.addColorStop(1, "#E8C77E");
  c.strokeStyle = "#C9A04E"; c.lineWidth = 4; c.strokeRect(26, 26, w - 52, h - 52); c.lineWidth = 1.5; c.strokeRect(38, 38, w - 76, h - 76);
  c.fillStyle = gold; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `700 176px ${SERIF}`; c.fillText(String(yr), w / 2, 390);
  c.fillStyle = "#D8B66C"; c.fillRect(110, 430, w - 220, 3);
  c.font = `700 30px ${SANS}`; if ("letterSpacing" in c) c.letterSpacing = "7px"; c.fillText("JANUARY · DECEMBER", w / 2 + 4, 486); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const walnutTex2 = () => canvasTex("a41_walnut2", 1024, 256, (c, w, h) => {
  c.fillStyle = "#3B2619"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) {
    const y0 = rnd(i * 3 + 9) * h, a = 1 + rnd(i) * 5, per = 160 + rnd(i * 7) * 380, ph = rnd(i * 11) * 6;
    c.strokeStyle = i % 3 ? "#1E120B" : "#5C3C26"; c.globalAlpha = 0.08 + rnd(i * 5) * 0.2; c.lineWidth = 0.6 + rnd(i * 13) * 2.2;
    c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin(x / per * 6.28 + ph); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  c.globalAlpha = 1;
});

export const YearBlocks = () => {
  const B = useMemo(() => {
    const geo = new RoundedBoxGeometry(YB.w, YB.h, YB.d, 2, 0.003);
    const sides = [0, 1, 2, 3, 4].map((k) => new THREE.MeshStandardMaterial({ map: sideTex(k), roughness: 0.95 }));
    const items = [];
    for (let yr = YB.y0; yr <= YB.y1; yr++) {
      const b = blockAt(yr), a = ageOf(yr), side = sides[Math.round(a * 4)];
      const isTop = b.j === YB.courses - 1 || yr === YB.y1;
      const front = new THREE.MeshStandardMaterial({ map: spineTex(yr), roughness: 0.92 });
      const top = isTop ? new THREE.MeshStandardMaterial({ map: lastPageTex(yr), roughness: 0.9 }) : side;
      const s = yr * 13;
      items.push({ yr, p: [b.x + (rnd(s) - 0.5) * 0.012, b.y, b.z + (rnd(s + 1) - 0.5) * 0.01], ry: (rnd(s + 2) - 0.5) * 0.035, m: [side, side, top, side, front, side] });
    }
    return { geo, items };
  }, []);
  return (
    <group>
      {B.items.map((it) => <mesh key={it.yr} geometry={B.geo} material={it.m} position={it.p} rotation={[0, it.ry, 0]} />)}
      <ShadeLayer build={(s) => {
        const x0 = YB.x0 - 0.03, x1 = colX(Math.floor((YB_N - 1) / YB.courses)) + YB.w / 2 + 0.03;
        s.floor("rect", [(x0 + x1) / 2 + 0.05, 0.0025, YB.zBack + YB.d / 2 + 0.03], x1 - x0 + 0.12, YB.d + 0.16, 0, 0.6);
        s.edge([(x0 + x1) / 2, 0.0025, YB.zBack + YB.d + 0.002], [1, 0, 0], [0, 0, 1], x1 - x0, 0.14, 0.45);
      }} />
    </group>
  );
};
// the eight fresh pads in the walnut cubby cabinet, a brass picture light over each (lit[k] 0..1)
export const YearCabinet = ({ lit = [] }) => {
  const M = vaultMats();
  const R = useMemo(() => {
    const wal = new THREE.MeshStandardMaterial({ map: walnutTex2(), roughness: 0.4, envMapIntensity: 0.6 });
    const back = new THREE.MeshStandardMaterial({ color: "#1A2C48", roughness: 0.9 });
    const edge = new THREE.MeshStandardMaterial({ color: "#EDE6D6", roughness: 0.95 });
    const covers = Array.from({ length: 8 }, (_, k) => new THREE.MeshStandardMaterial({ map: coverTex(2027 + k), roughness: 0.78, metalness: 0.0, envMapIntensity: 0.25 }));
    const off = new THREE.MeshStandardMaterial({ color: "#8A7E6A", roughness: 0.4, emissive: new THREE.Color("#FFC67A"), emissiveIntensity: 0 });
    const bulbs = Array.from({ length: 8 }, () => off.clone());
    return { wal, back, edge, covers, bulbs,
      hor: new RoundedBoxGeometry(CAB_W, CAB.t, CAB.d, 2, 0.004), ver: new RoundedBoxGeometry(CAB.t, CAB_H, CAB.d, 2, 0.004),
      pad: new RoundedBoxGeometry(0.2, 0.25, 0.045, 2, 0.003), bar: new THREE.CylinderGeometry(0.012, 0.012, 0.17, 20) };
  }, []);
  const zc = CAB.zBack + CAB.d / 2, xL = CAB.x - CAB_W / 2;
  R.bulbs.forEach((m, k) => { m.emissiveIntensity = 2.2 * (lit[k] ?? 0); });
  return (
    <group>
      {/* the carcass: back panel, five shelves, three uprights */}
      <mesh material={R.back} position={[CAB.x, CAB.y0 + CAB_H / 2, CAB.zBack + 0.006]}><boxGeometry args={[CAB_W, CAB_H, 0.012]} /></mesh>
      {Array.from({ length: 5 }, (_, r) => <mesh key={"h" + r} geometry={R.hor} material={R.wal} position={[CAB.x, CAB.y0 + CAB.t / 2 + r * (CAB.ch + CAB.t), zc]} />)}
      {Array.from({ length: 3 }, (_, c) => <mesh key={"v" + c} geometry={R.ver} material={R.wal} position={[xL + CAB.t / 2 + c * (CAB.cw + CAB.t), CAB.y0 + CAB_H / 2, zc]} />)}
      {/* a moulded cornice */}
      <mesh material={R.wal} position={[CAB.x, CAB.y0 + CAB_H + 0.018, zc + 0.008]}><boxGeometry args={[CAB_W + 0.04, 0.036, CAB.d + 0.02]} /></mesh>
      {Array.from({ length: 8 }, (_, k) => {
        const q = cubby(k), floorY = q.y - CAB.ch / 2, lk = lit[k] ?? 0;
        return (
          <group key={k}>
            {/* the pad leaning back against the cubby's back (8°): ivory page edges, the gold-stamped cover */}
            <group position={[q.x, floorY + 0.125 * Math.cos(0.14) + 0.002, CAB.zBack + 0.012 + 0.03 + 0.125 * Math.sin(0.14)]} rotation={[-0.14, 0, 0]}>
              <mesh geometry={R.pad} material={[R.edge, R.edge, R.edge, R.edge, R.covers[k], R.edge]} />
              <mesh material={M.brass} position={[0, 0.112, 0.025]}><boxGeometry args={[0.206, 0.022, 0.008]} /></mesh>
            </group>
            {/* the picture light: a brass bar hood under the shelf above, its bulb strip */}
            <mesh geometry={R.bar} material={M.brass} position={[q.x, q.y + CAB.ch / 2 - 0.016, CAB.zBack + CAB.d - 0.03]} rotation={[0, 0, Math.PI / 2]} />
            <mesh material={R.bulbs[k]} position={[q.x, q.y + CAB.ch / 2 - 0.029, CAB.zBack + CAB.d - 0.034]} userData={{ noShadow: true }}><boxGeometry args={[0.15, 0.006, 0.012]} /></mesh>
            {lk > 0.01 && <pointLight position={[q.x, q.y + CAB.ch / 2 - 0.035, CAB.zBack + CAB.d + 0.01]} color="#FFC27A" intensity={0.2 * lk} distance={0.7} decay={2} />}
            {lk > 0.01 && <Glow position={[q.x, q.y + CAB.ch / 2 - 0.034, CAB.zBack + CAB.d + 0.004]} size={0.12} color="#FFC890" opacity={0.25 * lk} />}
          </group>
        );
      })}
      <ShadeLayer build={(s) => {
        s.edge([CAB.x, CAB.y0 - 0.001, 0.0255], [1, 0, 0], [0, -1, 0], CAB_W + 0.04, 0.12, 0.5);
        s.edge([CAB.x + CAB_W / 2 + 0.001, CAB.y0 + CAB_H / 2, 0.0255], [0, 1, 0], [1, 0, 0], CAB_H, 0.12, 0.45);
        for (let k = 0; k < 8; k++) { const q = cubby(k); s.floor("rect", [q.x, q.y - CAB.ch / 2 + 0.0012, CAB.zBack + 0.07], 0.24, 0.1, 0, 0.45); }
      }} />
    </group>
  );
};
