// @ts-nocheck
// ★ V49 builder B — THE TICKET KIOSK: a steel self-service cabinet on a plinth, facing up the street (+x) so the lens sees it from its right side. Lit header,
//   touch screen with a real booking page, card reader, key pad, code scanner, a shelf with the wide ticket slot (its bezel lit), louvres, a lock, feet.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { TN, S, PH, M, Inst, rb, boxes, cyl, merge, at, mat4, say } from "./c48_kit";
import { BM, GLOW, memo, neonM } from "./b49_signs";
import { KIOSK, SLOT, STRIP_H } from "./b49_lay";
const { x: KX, w: KW, d: KD } = KIOSK;
const screen = () => canvasTex("b49_kscreen", 1024, 1280, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E3A86"); g.addColorStop(1, "#08204E"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, 150); say(c, "TICKETS", w / 2, 108, 96, { color: "#0E3A86", w: 900, track: 6 }); say(c, "AVENGERS:", w / 2, 350, 150, { color: "#FFFFFF", w: 900 }); say(c, "DOOMSDAY", w / 2, 500, 150, { color: "#FFFFFF", w: 900 }); c.fillStyle = "#2FB8A6"; c.beginPath(); c.roundRect(110, 620, w - 220, 190, 40); c.fill(); say(c, "PRINTING", w / 2, 745, 100, { color: "#FFFFFF", w: 900 }); say(c, "TAKE YOUR TICKET", w / 2, 940, 74, { color: "#CFE2FF" }); say(c, "FROM THE SLOT BELOW", w / 2, 1030, 60, { color: "#CFE2FF", w: 700 }); c.fillStyle = "#CFE2FF"; c.beginPath(); c.moveTo(w / 2 - 60, 1100); c.lineTo(w / 2 + 60, 1100); c.lineTo(w / 2, 1190); c.fill(); });
const side = () => canvasTex("b49_kside", 1024, 2560, (c, w, h) => {   // the side sheet: painted steel, a printed panel, stains
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#1B4FA6"); g.addColorStop(1, "#164391"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#F4EEDC"; c.fillRect(0, h * 0.05, w, h * 0.012); c.fillRect(0, h * 0.60, w, h * 0.012);
  c.save(); c.translate(w * 0.5, h * 0.335); c.rotate(-Math.PI / 2); say(c, "TICKETS", 0, w * 0.17, w * 0.50, { color: "#F4EEDC", w: 900, track: 14, maxW: h * 0.47 }); c.restore();
  c.fillStyle = "#F4EEDC"; c.beginPath(); c.roundRect(w * 0.16, h * 0.905, w * 0.68, h * 0.05, 14); c.fill(); say(c, "PLEASE KEEP DRY", w * 0.5, h * 0.94, 62, { color: "#164391", maxW: w * 0.6 });
  for (let i = 0; i < 240; i++) { const x = rnd(i * 1.3) * w, y = rnd(i * 2.9) * h, L = 30 + 240 * rnd(i * 4.1); const q = c.createLinearGradient(0, y, 0, y + L); q.addColorStop(0, "rgba(8,14,34,0)"); q.addColorStop(0.4, `rgba(8,14,34,${0.16 * rnd(i)})`); q.addColorStop(1, "rgba(8,14,34,0)"); c.fillStyle = q; c.fillRect(x, y, 2 + 5 * rnd(i * 3), L); }
  for (let i = 0; i < 360; i++) { const x = rnd(i * 3.3) * w, y = rnd(i * 5.9) * h, r = 2 + 7 * rnd(i * 7.7) ** 2; c.fillStyle = "rgba(170,205,255,0.35)"; c.beginPath(); c.ellipse(x, y, r, r * 1.35, 0, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.85)"; c.beginPath(); c.arc(x - r * 0.3, y - r * 0.5, r * 0.28, 0, 7); c.fill(); }
  for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(220,230,250,${0.25 * rnd(i)})`; c.lineWidth = 1 + 2 * rnd(i); const x = rnd(i * 2.2) * w, y = h * (0.6 + 0.4 * rnd(i * 6.1)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 * (rnd(i * 9) - 0.5), y + 40 * (rnd(i * 8) - 0.5)); c.stroke(); }
});
const head = () => canvasTex("b49_khead", 1024, 256, (c, w, h) => { c.fillStyle = "#FFF4D6"; c.fillRect(0, 0, w, h); say(c, "TICKETS", w / 2, h * 0.71, h * 0.62, { color: "#B4232B", w: 900, track: 10, maxW: w * 0.86 }); });
const pad = () => canvasTex("b49_kpad", 256, 320, (c, w, h) => { c.fillStyle = "#20242E"; c.fillRect(0, 0, w, h); ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "OK"].forEach((t, i) => { const x = 14 + (i % 3) * 80, y = 14 + Math.floor(i / 3) * 76; c.fillStyle = t === "OK" ? "#2E9B57" : t === "C" ? "#B5343C" : "#D5DBE6"; c.beginPath(); c.roundRect(x, y, 68, 64, 10); c.fill(); say(c, t, x + 34, y + 46, 40, { color: t.length > 1 || t === "C" ? "#FFFFFF" : "#20242E" }); }); });
export const Kiosk = () => {
  const steel = TN("blue_metal_plate", 1.3, "#2458B4", { rough: 0.55, ns: 0.3 }), dk = TN("Metal009", 0.3, "#4A4F5E", { metal: 0.8, rough: 0.5, ns: 0.2 }), blk = S("#12141B", 0.4, 0.3), fx = KX + KW / 2, sl = SLOT.x;
  const sm = memo("ksideM", () => { const m = TN("blue_metal_plate", 1.3, "#FFFFFF", { rough: 0.5, ns: 0.0, phys: { clearcoat: 0.5, clearcoatRoughness: 0.25 } }).clone(); m.map = side(); m.normalMap = null; m.roughnessMap = null; m.roughness = 0.42; return m; });
  const lv = []; for (let i = 0; i < 9; i++) lv.push(mat4([KX - 0.02, 0.34 + i * 0.032, KD / 2 + 0.007], [0.5, 0, 0]));
  return (
    <group>
      <M g={rb(KW + 0.1, 0.1, KD + 0.1, 0.012)} m={dk} p={[KX, 0.05, 0]} /><M g={memo("kft", () => merge([[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const g = new THREE.CylinderGeometry(0.014, 0.014, 0.03, 10); g.translate(KX + a * (KW / 2 + 0.02), 0.112, b * (KD / 2 + 0.02)); return g; })))} m={S("#C8CEDA", 0.3, 1)} />
      <M g={rb(KW, 0.90, KD, 0.014)} m={steel} p={[KX, 0.55, 0]} />
      <M g={rb(KW * 0.62, 0.72, KD, 0.014)} m={steel} p={[KX - KW * 0.19, 1.36, 0]} />
      <mesh position={[KX, 0.555, KD / 2 + 0.0035]} material={memo("ks1", () => { const m = sm.clone(); m.map = side().clone(); m.map.repeat.set(1, 0.545); m.map.offset.set(0, 0); m.map.needsUpdate = true; return m; })}><planeGeometry args={[KW - 0.03, 0.87]} /></mesh>
      <mesh position={[KX - KW * 0.19, 1.36, KD / 2 + 0.0035]} material={memo("ks2", () => { const m = sm.clone(); m.map = side().clone(); m.map.repeat.set(1, 0.95); m.map.offset.set(0, 0.03); m.map.needsUpdate = true; m.map = canvasTex("b49_kside2", 512, 1280, (c, w, h) => { c.fillStyle = "#1A4CA0"; c.fillRect(0, 0, w, h); c.save(); c.translate(w * 0.5, h * 0.5); c.rotate(-Math.PI / 2); say(c, "TICKETS", 0, w * 0.21, w * 0.60, { color: "#F4EEDC", w: 900, track: 6, maxW: h * 0.86 }); c.restore(); for (let i = 0; i < 260; i++) { const x = rnd(i * 3.3) * w, y = rnd(i * 5.9) * h, r = 1.5 + 5 * rnd(i * 7.7) ** 2; c.fillStyle = "rgba(170,205,255,0.35)"; c.beginPath(); c.ellipse(x, y, r, r * 1.35, 0, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.85)"; c.beginPath(); c.arc(x - r * 0.3, y - r * 0.5, r * 0.28, 0, 7); c.fill(); } }); return m; })}><planeGeometry args={[KW * 0.62 - 0.03, 0.69]} /></mesh>
      <Inst g={memo("klv", () => rb(KW * 0.6, 0.012, 0.018, 0.003))} m={steel} list={lv} /><mesh position={[KX - 0.02, 0.47, KD / 2 + 0.0048]} material={S("#0A0C12", 0.8)}><planeGeometry args={[KW * 0.62, 0.31]} /></mesh>
      <M g={cyl(0.013, 0.013, 0.012, 18)} m={S("#D9DEE6", 0.25, 1)} p={[KX + KW * 0.34, 0.86, KD / 2 + 0.008]} r={[Math.PI / 2, 0, 0]} /><M g={rb(0.003, 0.012, 0.004, 0.001)} m={blk} p={[KX + KW * 0.34, 0.86, KD / 2 + 0.0145]} />
      <M g={rb(KW * 0.62 + 0.1, 0.16, KD + 0.06, 0.02)} m={dk} p={[KX - KW * 0.19, 1.80, 0]} /><mesh position={[KX - KW * 0.19 + (KW * 0.62 + 0.1) / 2 + 0.002, 1.80, 0]} rotation={[0, Math.PI / 2, 0]} material={BM(head(), 1.4)}><planeGeometry args={[KD, 0.12]} /></mesh><mesh position={[KX - KW * 0.19, 1.80, KD / 2 + 0.032]} material={BM(head(), 1.35)}><planeGeometry args={[KW * 0.62 + 0.04, 0.12]} /></mesh>
      <group position={[KX + KW * 0.13, 1.40, 0]} rotation={[0, Math.PI / 2, 0]}><group rotation={[-0.12, 0, 0]}><M g={rb(0.40, 0.50, 0.03, 0.012)} m={blk} p={[0, 0, 0.0]} /><mesh position={[0, 0, 0.0165]} material={BM(screen(), 1.3)}><planeGeometry args={[0.36, 0.45]} /></mesh></group></group>
      <M g={boxes([[fx - 0.02, 1.0, 0, 0.24, 0.034, KD]], 0.006)} m={TN("Metal009", 0.3, "#AEB6C6", { metal: 0.9, rough: 0.45, ns: 0.2 })} />
      <M g={boxes([[sl - 0.017, 1.022, 0, 0.018, 0.02, STRIP_H + 0.07], [sl + 0.017, 1.022, 0, 0.018, 0.02, STRIP_H + 0.07], [sl, 1.022, STRIP_H / 2 + 0.026, 0.05, 0.02, 0.02], [sl, 1.022, -STRIP_H / 2 - 0.026, 0.05, 0.02, 0.02]], 0.004)} m={S("#C9D0DB", 0.28, 1)} /><M g={rb(0.016, 0.004, STRIP_H + 0.03, 0.001)} m={S("#030305", 0.9)} p={[sl, 1.019, 0]} />
      <M g={memo("kled", () => boxes([[sl - 0.031, 1.0215, 0, 0.005, 0.006, STRIP_H + 0.07], [sl + 0.031, 1.0215, 0, 0.005, 0.006, STRIP_H + 0.07]]))} m={neonM("#2FE6C4")} ns />
      <group position={[fx + 0.0, 0.80, 0]} rotation={[0, Math.PI / 2, 0]}><M g={rb(0.12, 0.15, 0.03, 0.008)} m={blk} p={[0.13, 0, 0.005]} /><mesh position={[0.13, 0, 0.0212]} material={BM(pad(), 0.7)}><planeGeometry args={[0.1, 0.125]} /></mesh><M g={rb(0.1, 0.07, 0.05, 0.01)} m={blk} p={[-0.12, 0.03, 0.015]} /><M g={rb(0.066, 0.005, 0.004, 0.001)} m={GLOW("#53E08A", 1.4)} p={[-0.12, 0.03, 0.0415]} ns /></group>
      <M g={merge([at(cyl(0.009, 0.009, 1.7, 8), [KX - KW / 2 - 0.02, 1.2, -KD / 2 + 0.06])])} m={blk} />
    </group>
  );
};
