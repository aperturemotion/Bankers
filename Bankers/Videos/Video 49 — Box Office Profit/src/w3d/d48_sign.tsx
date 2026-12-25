// @ts-nocheck
// ★ V48 builder D — THE SIGNS: Figtree prints for the green roadside sign with its electronic insert, the overhead gantry's message board,
//   the pump. An LED face is a canvas: every lamp a dot of the pitch, the lit words over them; `lit` ramps the emissive only.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const say = (c, s, x, y, cap, { w = 800, color = "#FFFFFF", track = 0, align = "center", maxW = 1e9 } = {}) => {
  // cap = cap height in px (Figtree caps = 0.70 em); y = the caps' middle
  let px = cap / 0.7; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillStyle = color; c.font = `${w} ${px}px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = `${track * px}px`;
  const m = c.measureText(s).width; if (m > maxW) { px *= maxW / m; c.font = `${w} ${px}px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = `${track * px}px`; }
  c.fillText(s, x + (align === "center" ? (track * px) / 2 : 0), y + px * 0.35); if ("letterSpacing" in c) c.letterSpacing = "0px"; return (px * 0.7);
};
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
/** the retroreflective green sheet: honeycomb grain, the white border inside the edge, bolts */
export const greenTex = (key, w, h, draw) => canvasTex(key, w, h, (c) => {
  c.fillStyle = "#0B6B45"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = rnd(i) > 0.5 ? "rgba(255,255,255,0.03)" : "rgba(0,20,10,0.06)"; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 3, 3); }
  c.strokeStyle = "#F4F8F5"; c.lineWidth = w * 0.011; rr(c, w * 0.018, w * 0.018, w * 0.964, h - w * 0.036, w * 0.045); c.stroke();
  draw(c, w, h);
});
// LED faces: base = the dark lamps, lit = the words through the lamps
const lampGrid = (c, w, h, p, col) => { c.fillStyle = col; for (let y = p / 2; y < h; y += p) for (let x = p / 2; x < w; x += p) { c.beginPath(); c.arc(x, y, p * 0.3, 0, 6.3); c.fill(); } };
export const ledOff = (key, w, h, p) => canvasTex(key, w, h, (c) => { c.fillStyle = "#07090C"; c.fillRect(0, 0, w, h); lampGrid(c, w, h, p, "#1D2126"); });
export const ledOn = (key, w, h, p, draw, col = "#FFC765") => canvasTex(key, w, h, (c) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h); draw(c, w, h, col);
  // the gaps between the lamps (soft: the words stay solid far off)
  c.globalCompositeOperation = "multiply"; c.fillStyle = "rgb(150,140,130)"; for (let x = 0; x < w; x += p) c.fillRect(x - p * 0.12, 0, p * 0.24, h); for (let y = 0; y < h; y += p) c.fillRect(0, y - p * 0.12, w, p * 0.24); c.globalCompositeOperation = "source-over";
});
/** an LED face w × h metres facing +z; pages: [{ tex, k }] with k = 0…1 this frame */
export const LedFace = ({ w, h, off, pages, gain = 1.5, z = 0 }) => {
  const mats = useMemo(() => pages.map((p) => new THREE.MeshStandardMaterial({ map: off, roughness: 0.55, metalness: 0, emissive: "#FFFFFF", emissiveMap: p.tex, emissiveIntensity: 0 })), []);
  let i = pages.findIndex((p) => p.k > 0); if (i < 0) i = 0; mats[i].emissiveIntensity = gain * pages[i].k;
  return <mesh position={[0, 0, z]} material={mats[i]}><planeGeometry args={[w, h]} /></mesh>;
};
