// @ts-nocheck
// ★ V49 builder E (build 2) — THE GIANT SCREEN of the stadium film night: a 42 × 29.4 m LED wall built of 1 m cabinets. Its film: the title AVENGERS: DOOMSDAY over a burning sky →
//   a movie ticket as big as the wall: SOLD $1.08B → NEEDS $2.5B FORBES EST. → 43% OF BREAK-EVEN FORBES EST. → cabinet by cabinet the picture of the ticket booth (public/tex/e50_boothplate.jpg).
//   A page changes cabinet by cabinet in 4 frames and stands on its word. In the dive the LED dots grow under the eye, melt into the picture, and at the cut the wall IS the booth's first frame.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, cap, rnd, sm } from "./e49_kit";
import { img } from "./f49_kit";
import { SCR, T_SOLD, T_NEEDS, T_43, T_FLIP, E, distAt, FPX } from "./e49_stadcam";
const W = 2944, H = 2059, INK = "#5A0F12", INK2 = "#7A1D14";
/** the page's canvas over the sky picture: the picture is a texture of its own, so it is laid in by the shader (uniform tS) where the canvas is clear */
const title = () => canvasTex("e50_page0", W, H, (c, w, h) => {
  const g = c.createLinearGradient(0, 380, 0, 1560); g.addColorStop(0, "rgba(16,6,24,0)"); g.addColorStop(0.4, "rgba(16,6,24,0.30)"); g.addColorStop(0.7, "rgba(16,6,24,0.30)"); g.addColorStop(1, "rgba(16,6,24,0)"); c.fillStyle = g; c.fillRect(0, 380, w, 1180);
  cap(c, "AVENGERS:", w / 2, 860, 330, { color: "#FFF6E6", w: 800, track: 0.05, maxW: w - 420 }); cap(c, "DOOMSDAY", w / 2, 1330, 330, { color: "#FFF6E6", w: 800, track: 0.05, maxW: w - 420 });
  c.fillStyle = "#FFC46A"; c.fillRect(w / 2 - 520, 1476, 1040, 8); cap(c, "STADIUM FILM NIGHT", w / 2, 1640, 92, { color: "#FFDFA8", w: 700, track: 0.12 }); });
const ticketPath = (c, w, h) => { const x0 = 84, y0 = 84, x1 = w - 84, y1 = h - 84, r = 104, yp = 1604, q = 74; c.beginPath(); c.moveTo(x0 + r, y0); c.lineTo(x1 - r, y0); c.arc(x1, y0, r, Math.PI, Math.PI / 2, true); c.lineTo(x1, yp - q); c.arc(x1, yp, q, -Math.PI / 2, Math.PI / 2, true); c.lineTo(x1, y1 - r); c.arc(x1, y1, r, -Math.PI / 2, -Math.PI, true); c.lineTo(x0 + r, y1); c.arc(x0, y1, r, 0, -Math.PI / 2, true); c.lineTo(x0, yp + q); c.arc(x0, yp, q, Math.PI / 2, -Math.PI / 2, true); c.lineTo(x0, y0 + r); c.arc(x0, y0, r, Math.PI / 2, 0, true); c.closePath(); };
const ticket = (k, draw) => canvasTex("e50_page" + k, W, H, (c, w, h) => {
  c.save(); c.shadowColor = "rgba(10,2,14,0.75)"; c.shadowBlur = 70; c.shadowOffsetY = 18; ticketPath(c, w, h); c.fillStyle = "#EDB357"; c.fill(); c.restore(); c.save(); ticketPath(c, w, h); c.clip();
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#F8CF86"); g.addColorStop(0.45, "#F1BB62"); g.addColorStop(1, "#DF9A3E"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,240,196" : "120,56,10"},${0.05 + 0.05 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 8 + 120 * rnd(i * 9), 1.5 + 2 * rnd(i)); }
  // a guilloche border, as on real ticket stock
  c.strokeStyle = "rgba(122,29,20,0.42)"; c.lineWidth = 3; for (let j = 0; j < 4; j++) { c.beginPath(); for (let x = 200; x <= w - 200; x += 8) { const y = 196 + 17 * Math.sin(x / 26 + (j * Math.PI) / 2); x === 200 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.beginPath(); for (let x = 200; x <= w - 200; x += 8) { const y = h - 176 + 13 * Math.sin(x / 26 + (j * Math.PI) / 2); x === 200 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
  c.restore();
  c.fillStyle = "rgba(30,8,14,0.9)"; for (let x = 196; x < w - 170; x += 46) { c.beginPath(); c.arc(x, 1604, 9, 0, 7); c.fill(); }          // the perforation
  cap(c, "AVENGERS: DOOMSDAY", w / 2, 352, 84, { color: INK2, w: 700, track: 0.12 });
  cap(c, "ADMIT ONE", w / 2, 1806, 128, { color: INK2, w: 800, track: 0.20 }); for (const s of [-1, 1]) { cap(c, "ROW", w / 2 + s * 1110, 1742, 42, { color: INK2, w: 700, track: 0.1 }); cap(c, "SEAT", w / 2 + s * 1110, 1826, 42, { color: INK2, w: 700, track: 0.1 }); c.fillStyle = INK2; c.fillRect(w / 2 + s * 1110 - 90, 1752, 180, 4); c.fillRect(w / 2 + s * 1110 - 90, 1836, 180, 4); }
  draw(c, w, h); });
const pages = () => [
  title(),
  ticket(1, (c, w) => { cap(c, "SOLD", w / 2, 690, 200, { color: INK2, w: 800, track: 0.10 }); cap(c, "$1.08B", w / 2, 1392, 590, { color: INK, w: 900, track: -0.015, maxW: w - 380 }); }),
  ticket(2, (c, w) => { cap(c, "NEEDS", w / 2, 540, 124, { color: INK2, w: 800, track: 0.10 }); cap(c, "$2.5B", w / 2, 1200, 604, { color: INK, w: 900, track: -0.015, maxW: w - 380 }); cap(c, "FORBES EST.", w / 2, 1506, 160, { color: INK2, w: 800, track: 0.05 }); }),
  ticket(3, (c, w) => { cap(c, "43%", w / 2, 1048, 610, { color: INK, w: 900, track: -0.015, maxW: w - 380 }); cap(c, "OF BREAK-EVEN", w / 2, 1270, 142, { color: INK2, w: 800, track: 0.05 }); cap(c, "FORBES EST.", w / 2, 1488, 140, { color: INK2, w: 800, track: 0.05 }); }),
];
const VS = "varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
const FS = `
  uniform sampler2D tA; uniform sampler2D tB; uniform sampler2D tS; uniform float uK, uPA, uPB, uDot, uRes, uSeam; uniform vec2 uCell, uDots; varying vec2 vU;
  float h21(vec2 p){ return fract(sin(dot(p, vec2(41.31, 289.17))) * 43758.5453); }
  // canvases carry straight alpha drawn on clear black (premultiplied on upload = false): the sky shows where they are clear
  vec3 page(sampler2D t, vec2 u, float plate, vec2 gx, vec2 gy){ vec4 q = textureGrad(t, u, gx, gy); if (plate > 0.5) return q.rgb; vec3 s = textureGrad(tS, u, gx, gy).rgb * vec3(1.62, 1.48, 1.40); return mix(s, q.rgb, q.a); }
  vec3 film(vec2 u, vec2 cell, vec2 gx, vec2 gy){ float c = length((cell + 0.5) / uCell - 0.5) / 0.7071, d = 0.60 * (1.0 - c) + 0.40 * h21(cell); return uK > d ? page(tB, u, uPB, gx, gy) : page(tA, u, uPA, gx, gy); }
  void main(){
    vec2 cell = floor(vU * uCell); vec2 gx = dFdx(vU), gy = dFdy(vU); vec3 q = film(vU, cell, gx, gy);
    vec2 g = fract(vU * uCell), e = fwidth(vU * uCell); vec2 s = min(g, 1.0 - g); float seam = 1.0 - min(smoothstep(0.0, 0.012 + e.x, s.x), smoothstep(0.0, 0.012 + e.y, s.y));
    float cab = 1.0 + (h21(cell + 7.0) - 0.5) * 0.030;
    vec2 dc = (floor(vU * uDots) + 0.5) / uDots; vec3 qd = film(dc, floor(dc * uCell), max(abs(gx), vec2(0.9 / uDots.x, 0.0)), max(abs(gy), vec2(0.0, 0.9 / uDots.y))); vec2 r = (fract(vU * uDots) - 0.5) * 2.0; float aa = fwidth(vU.x * uDots.x) * 2.0; float m = 1.0 - smoothstep(0.80 - aa, 0.80 + aa, length(r));
    vec3 led = qd * m * 1.92 + qd * 0.03;                                  // round emitters on a black face: the same light in fewer square centimetres
    q = mix(q * mix(1.0, cab, uSeam), led, uDot * (1.0 - uRes)); q *= 1.0 - 0.30 * seam * uSeam * (0.18 + 0.82 * 0.030 / (0.030 + e.x));
    gl_FragColor = vec4(q, 1.0);
    #include <colorspace_fragment>
  }`;
export const filmTitle = () => title();
export const PLATE = "tex/e50_boothplate.jpg";
/** the wall's material (also used, standing on the title, by the two relay screens) */
export const wallMat = (dots) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, fog: false, toneMapped: false, uniforms: { tA: { value: null }, tB: { value: null }, tS: { value: img("tex/e50_film.jpg") }, uK: { value: 0 }, uPA: { value: 0 }, uPB: { value: 0 }, uDot: { value: 0 }, uRes: { value: 0 }, uSeam: { value: 1 }, uCell: { value: new THREE.Vector2(42, 29) }, uDots: { value: new THREE.Vector2(dots[0], dots[1]) } } });
export const Board = ({ f }) => {
  const P = useMemo(() => [...pages(), img(PLATE)], []), m = useMemo(() => wallMat([300, 210]), []);
  const cuts = [T_SOLD, T_NEEDS, T_43, T_FLIP], len = [4, 4, 4, 10]; let i = 0; while (i < 4 && f >= cuts[i] - 4) i++;
  const u = m.uniforms, a = Math.max(0, i - 1); u.tA.value = P[a]; u.tB.value = P[i]; u.uPA.value = a === 4 ? 1 : 0; u.uPB.value = i === 4 ? 1 : 0; u.uK.value = i === 0 ? 2 : ((f - (cuts[i - 1] - 4)) / len[i - 1]) * 1.02;
  const pp = ((SCR.w / 300) * FPX) / distAt(f), res = sm((f - (E - 12)) / 10); u.uDot.value = sm((pp - 3.4) / 2.6); u.uRes.value = res; u.uSeam.value = 1 - res;
  return <mesh position={[0, SCR.y, SCR.z]} material={m} userData={{ noShadow: true }}><planeGeometry args={[SCR.w, SCR.h]} /></mesh>;
};
