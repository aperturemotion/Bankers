// @ts-nocheck
// ★ V40 builder A — THE MONEY TOWER (stations hook + line, origin [0,0,0]). A tall GLASS display tower on a dark polished-granite plinth
//   engraved APPLE (plain capitals), filled with real banded $100 bundles in TEN storeys separated by thin glass floors, standing on a dark
//   polished stone floor in the blue fog. "10%" = the TOP storey (one storey of ten) lights from inside in the Bankers blue; a printed band
//   round it reads OVER $500 BILLION (it unrolls from its little paper roll on "$500 billion."). At the plinth's foot: ONE $800 check
//   (p_props <Check which="800" />, hook) — later the contract (p_props <ContractPages />) with the dealer's $500 tag (<PriceTag />) (line).
//
//   Real money, real sizes (1 unit = 1 m): a $100 bundle = 100 notes, 156 × 66 mm × 10.9 mm, the ABA mustard $10,000 strap round its middle.
//   Each storey: 43 layers of 8 × 19 bundles (1.248 × 1.254 × 0.469 m). Only what can be seen is instanced — every layer's outer ring of
//   bundles + the top layer (a dark core box fills the inside, casts the storey's shadow, shows in the hairline gaps). The bundles' faces
//   are public/bill100.png (the real $100 scan) with the strap printed across their middle; their sides are sheets of note paper with the
//   strap band on the long sides. One InstancedMesh for storeys 1–9 (steel-blue), one for the top storey (its own materials: it glows).
//   No coplanar faces: every abutting part overlaps volumes or keeps ≥ 4 mm apart (BUILD40 renderable rules).
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { FONTS_READY } from "../bnx/fonts";
import { aud } from "../bnx/aud";
import { canvasTex, rnd, clamp01, Glow, Sky } from "./kit";
import { billEdgeTex } from "./money";
import { BODY, FIGURE } from "./fonts3d";
import { Check, ContractPages, PriceTag, LETTER, CHECK } from "./p_props";
import { Shade, ShadeLayer } from "./a_shade";

// ── the measurements ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const BUN = { w: 0.156, t: 0.0109, d: 0.066 };            // a $100 bundle (x = long side, y = thickness, z = short side)
export const NX = 6, NZ = 15, LAYERS = 35;
export const STK = { w: NX * BUN.w, d: NZ * BUN.d, h: LAYERS * BUN.t };   // 0.936 × 0.99 × 0.3815
export const PL = { w: 1.5, h: 0.85, cap: 0.05, kick: 0.05, kickIn: 0.03 };  // the plinth (cap overhang 0.04)
export const TW = { half: 0.56, glassT: 0.01, pitch: 0.45, n: 10 };      // the glass shell's outer half-width, storey pitch
export const BASE_Y = PL.h + 0.045;                                          // the tower's steel sill top (the plinth's cap top = 0.85)
export const storeyY = (i) => BASE_Y + i * TW.pitch;                         // storey i's floor (glass floor bottom)
export const TOP_Y = storeyY(TW.n);                                           // 5.395: the glass shell's top
export const TOP_STOREY = { i: TW.n - 1, y0: storeyY(TW.n - 1), y1: TOP_Y }; // the lit storey (4.945 → 5.395)
export const BAND = { y: storeyY(TW.n - 1) + 0.25, h: 0.22, off: TW.half + 0.036, t: 0.004 };   // the printed band (centre y 5.195), just outside the posts
// where things lie at the plinth's foot (local coords; the plinth's front face is at z = +0.75)
export const CHECK_AT = { p: [0.1, 0.0016, 1.24], ry: -0.12 };
export const CONTRACT_AT = { p: [-0.08, 0.0016, 1.32], ry: -0.07, fan: 0.35 };
export const TAG_ON = { x: 0.045, z: 0.07, ry: 0.38 };                       // the tag on page 1 (page-1 local)
/** a point in the check's own frame (x along its long side, z toward its foot) → local */
export const checkPt = (x, z, y = 0) => { const c = Math.cos(CHECK_AT.ry), s = Math.sin(CHECK_AT.ry); return [CHECK_AT.p[0] + c * x + s * z, CHECK_AT.p[1] + y, CHECK_AT.p[2] - s * x + c * z]; };
/** a point in the contract's frame (page 1's centre = 0) → local */
export const contractPt = (x, z, y = 0) => { const c = Math.cos(CONTRACT_AT.ry), s = Math.sin(CONTRACT_AT.ry); return [CONTRACT_AT.p[0] + c * x + s * z, CONTRACT_AT.p[1] + y, CONTRACT_AT.p[2] - s * x + c * z]; };
export const tagPt = () => contractPt(TAG_ON.x, TAG_ON.z, 0.004);
/** the in-plane direction of a frame turned by ry (its local +z, i.e. "toward the reader") */
export const fwd = (ry) => [Math.sin(ry), Math.cos(ry)];
// ── LINE's lot stand (coordinator revision, approved): a small walnut-and-brass display easel standing on the floor on the tower's axis,
//    ~7.45 m in front of the plinth, the three pages (modest fan) leaning back on it 25° from vertical, the $500 tag standing on its ledge
//    against page 1. Its INNER frame = the page plane: x across, +y out of the pages (toward the camera), +z DOWN the slant (the pages'
//    foot); origin on the ledge's top edge. ─────────────────────────────────────────────────────────────────────────────────────────
export const EASEL = { z: 8.2, ledgeY: 0.18, lean: (65 * Math.PI) / 180, fan: 0.15, tag: { x: 0.03, z: -0.0485, ry: 0.06 } };
/** inner (page-plane) point → local */
export const easelPt = (x, y, z) => { const c = Math.cos(EASEL.lean), s = Math.sin(EASEL.lean); return [x, EASEL.ledgeY + y * c - z * s, EASEL.z + y * s + z * c]; };
/** the page plane's normal (toward the camera), local */
export const EASEL_N = [0, Math.cos(EASEL.lean), Math.sin(EASEL.lean)];
export const PAGE1_C = () => easelPt(0, 0.002, -0.1405);
export const easelTagPt = () => easelPt(EASEL.tag.x, 0.0045, EASEL.tag.z);

// ── the $100 scan, preloaded (module level, like money.tsx) and composed with the strap on a canvas once it has loaded ───────────
export const STRAP = { c0: "#C49A3C", c1: "#D8B256", ink: "#3A2A0C" };   // the ABA mustard strap of 100 × $100
const faceCanvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
const FACE = { tex: null, ready: false };
const drawFace = (img) => {
  const c = faceCanvas; c.width = 1024; c.height = 432;
  const g = c.getContext("2d"), w = c.width, h = c.height;
  g.fillStyle = "#E9ECE6"; g.fillRect(0, 0, w, h);
  try { g.drawImage(img, 0, 0, w, h); } catch (e) {}
  // the strap round the middle (22 % of the long side), its printed $10,000 and two white rules
  const sw = w * 0.22, sx = (w - sw) / 2;
  const gr = g.createLinearGradient(sx, 0, sx + sw, 0); gr.addColorStop(0, STRAP.c0); gr.addColorStop(0.5, STRAP.c1); gr.addColorStop(1, STRAP.c0);
  g.fillStyle = gr; g.fillRect(sx, 0, sw, h);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${rnd(i) * 0.07})`; g.fillRect(sx + rnd(i + 3) * sw, rnd(i + 9) * h, 1, 2 + rnd(i + 4) * 5); }
  g.fillStyle = "rgba(255,255,240,0.75)"; g.fillRect(sx + 7, 0, 3, h); g.fillRect(sx + sw - 10, 0, 3, h);
  g.save(); g.translate(w / 2, h / 2); g.rotate(-Math.PI / 2);
  g.fillStyle = STRAP.ink; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `400 112px ${FIGURE}`; g.fillText("$10,000", 0, -18);
  g.font = `700 26px ${BODY}`; if ("letterSpacing" in g) g.letterSpacing = "4px"; g.fillText("TEN THOUSAND DOLLARS", 0, 62); if ("letterSpacing" in g) g.letterSpacing = "0px";
  g.restore();
  // the sides of the stack shade the note's edges a little (a bundle is never perfectly flat)
  const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "rgba(0,0,0,0.12)"); v.addColorStop(0.08, "rgba(0,0,0,0)"); v.addColorStop(0.92, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.14)");
  g.fillStyle = v; g.fillRect(0, 0, w, h);
};
if (faceCanvas) {
  const img = new Image();
  const hd = delayRender("img bill100");
  // ★ V40 rev 3d: the strap's "$10,000" is Anton — draw only once the bill AND the house fonts are loaded (a tab that drew it early kept
  //   the fallback font, and the straps flickered between tabs' frames)
  const done = () => FONTS_READY.then(() => { drawFace(img); FACE.ready = true; if (FACE.tex) { FACE.tex.image = faceCanvas; FACE.tex.needsUpdate = true; } continueRender(hd); });
  img.onload = done;
  img.onerror = done;
  img.src = aud("bill100.png");
}
export const faceTex = () => {
  if (!FACE.tex) {
    const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    if (FACE.ready) { t.image = faceCanvas; t.needsUpdate = true; }
    FACE.tex = t;
  }
  return FACE.tex;
};
// the long side of a bundle: 100 sheets edge-on with the strap band across its middle (canvas x = along the bundle, y = thickness)
export const longSideTex = () => canvasTex("a_bun_long", 512, 64, (c, w, h) => {
  const base = billEdgeTex().image;
  c.drawImage(base, 0, 0, w, h);
  const sw = w * 0.22, sx = (w - sw) / 2;
  c.fillStyle = STRAP.c0; c.fillRect(sx, 0, sw, h);
  c.fillStyle = "rgba(255,240,200,0.35)"; c.fillRect(sx, 0, sw, 3); c.fillStyle = "rgba(40,25,0,0.35)"; c.fillRect(sx, h - 4, sw, 4);
  c.fillStyle = "rgba(40,25,0,0.25)"; c.fillRect(sx - 1, 0, 2, h); c.fillRect(sx + sw - 1, 0, 2, h);
});
export const shortSideTex = () => canvasTex("a_bun_short", 256, 64, (c, w, h) => { c.drawImage(billEdgeTex().image, 0, 0, w, h); });

// ── the bundles: one InstancedMesh per group of storeys (materials: +x/−x short ends, ±y faces, ±z long sides) ─────────────────
const BGEO = new THREE.BoxGeometry(BUN.w * 0.985, BUN.t * 0.95, BUN.d * 0.97);
const moneyMats = (lit) => {
  const em = lit ? { emissive: new THREE.Color("#3D80D8"), emissiveIntensity: 0 } : {};
  const ls = longSideTex(), ss = shortSideTex(), ft = faceTex();
  const long = new THREE.MeshStandardMaterial({ map: ls, color: "#FFFFFF", roughness: 0.84, envMapIntensity: 0.3, ...em });
  const short = new THREE.MeshStandardMaterial({ map: ss, color: "#FFFFFF", roughness: 0.86, envMapIntensity: 0.45, ...em });
  const face = new THREE.MeshStandardMaterial({ map: ft, color: "#FFFFFF", roughness: 0.78, envMapIntensity: 0.5, ...em });
  if (lit) { long.emissiveMap = ls; short.emissiveMap = ss; face.emissiveMap = ft; }
  return { list: [short, short, face, face, long, long], all: [long, short, face] };
};
// the money sits on its glass floor (floor: +0.004 → +0.024 over the storey line; the sill's top is the line itself — no shared planes)
const MONEY_Y0 = 0.0265;
const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
const buildMoney = (storeys, mats, tint) => {
  const items = [];
  for (const i of storeys) {
        for (let L = 0; L < LAYERS; L++) for (let a = 0; a < NX; a++) for (let b = 0; b < NZ; b++) {
      const ring = a === 0 || a === NX - 1 || b === 0 || b === NZ - 1;
      if (!ring && L !== LAYERS - 1) continue;
      items.push([i, L, a, b]);
    }
  }
  const m = new THREE.InstancedMesh(BGEO, mats.list, items.length);
  items.forEach(([i, L, a, b], k) => {
    const s = i * 100003 + L * 997 + a * 31 + b;
    const x = -STK.w / 2 + (a + 0.5) * BUN.w + (rnd(s) - 0.5) * 0.002;   // jitter < the 2.3 mm gap: neighbours never overlap (no coplanar faces)
    const z = -STK.d / 2 + (b + 0.5) * BUN.d + (rnd(s + 7) - 0.5) * 0.0018;
    const y = storeyY(i) + MONEY_Y0 + (L + 0.5) * BUN.t;
    _Q.setFromEuler(_E.set(0, (rnd(s + 3) - 0.5) * 0.012, 0)); _V.set(x, y, z);
    _M.compose(_V, _Q, _S); m.setMatrixAt(k, _M);
    const v = 0.9 + rnd(s + 11) * 0.12;   // paper tone: each bundle a hair different
    _C.set(tint).multiplyScalar(v); m.setColorAt(k, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false; m.userData.noShadow = true;
  return m;
};
// ── the glass, the steel ───────────────────────────────────────────────────────────────────────────────────────────────────────
const rimShader = (col = "#E6F1FF") => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { k: { value: 0.5 }, col: { value: new THREE.Color(col) } },
  vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
  fragmentShader: "uniform float k;\nuniform vec3 col;\nvarying vec3 vN;\nvarying vec3 vV;\nvoid main(){\n float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);\n gl_FragColor = vec4(col * f * k, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"
});
const merge = (parts) => {
  const pos = [], nor = [], uv = [], idx = []; let base = 0;
  for (const g0 of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); uv.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); idx.push(base + i); }
    base += p.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeBoundingSphere(); return g;
};
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
const SILL = TW.half + 0.06;
// the steel: four corner posts, a rail ring at every floor and the top, the sill on the plinth
const steelGeo = () => {
  const P = [], H = TOP_Y - BASE_Y + 0.05, pc = TW.half + 0.014, ps = 0.036;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.push(box(ps, H, ps, sx * pc, BASE_Y + H / 2 - 0.02, sz * pc));
  for (let i = 0; i <= TW.n; i++) {
    const y = storeyY(i) + (i === TW.n ? 0.012 : 0.0125), rh = i === 0 || i === TW.n ? 0.03 : 0.022, rd = 0.022, ro = TW.half + 0.017;
    for (const s of [-1, 1]) {
      P.push(box(2 * pc, rh, rd, 0, y, s * ro));                // front / back rails (end inside the posts)
      P.push(box(rd, rh * 0.98, 2 * (ro - rd / 2) - 0.002, s * ro, y - rh * 0.004, 0));   // side rails (stop short of the front rails: no shared faces)
    }
  }
  P.push(box(2 * SILL, 0.05, 2 * SILL, 0, PL.h + 0.02, 0));   // the sill (its foot sunk 5 mm into the plinth's cap)
  return merge(P);
};
// the glass shell's four vertical sides only (the fresnel rim must not light horizontal faces: they read as lines across the tower)
const sidesGeo = (half, h) => merge([0, Math.PI / 2, Math.PI, -Math.PI / 2].map((ry) => { const g = new THREE.PlaneGeometry(2 * half, h); g.translate(0, 0, half); g.rotateY(ry); return g; }));
// the thin glass floors (10, inside the shell) and the lid
const FW = 2 * (TW.half - 0.015);
const floorsGeo = () => merge([...Array.from({ length: TW.n }, (_, i) => box(FW, 0.02, FW, 0, storeyY(i) + 0.014, 0)), box(FW, 0.016, FW, 0, TOP_Y - 0.012, 0)]);

// ── the band (OVER $500 BILLION) ─────────────────────────────────────────────────────────────────────────────────────────────
const bandDraw = (glow) => (c, w, h) => {
  if (!glow) {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2C5FA8"); g.addColorStop(0.5, "#3A72C2"); g.addColorStop(1, "#2C5FA8");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.05})`; c.fillRect(rnd(i + 3) * w, rnd(i + 9) * h, 2 + rnd(i + 4) * 6, 1); }
  } else { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); }
  const ink = glow ? "#FFFFFF" : "#F4F8FF";
  c.fillStyle = ink; c.fillRect(0, 22, w, 6); c.fillRect(0, h - 28, w, 6);
  c.fillStyle = ink; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `400 214px ${FIGURE}`; if ("letterSpacing" in c) c.letterSpacing = "6px";
  c.fillText("OVER $500 BILLION", w / 2, h / 2 + 78);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
const BAND_LEN = 2 * BAND.off;   // 1.192
const bandTex = (glow) => canvasTex(glow ? "a_band_glow" : "a_band", 2048, 378, bandDraw(glow));
// ── the plinth: dark polished granite, the APPLE engraving on its front face ────────────────────────────────────────────────────
const graniteDraw = (letters) => (c, w, h) => {
  c.fillStyle = "#1B2330"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) {
    const k = rnd(i * 1.3), x = rnd(i + 5) * w, y = rnd(i + 9) * h, s = 1 + rnd(i + 2) * 2.5;
    c.fillStyle = k < 0.55 ? `rgba(0,0,0,${0.2 + rnd(i + 4) * 0.25})` : k < 0.94 ? `rgba(120,135,160,${0.07 + rnd(i + 4) * 0.1})` : `rgba(200,210,226,${0.08 + rnd(i + 4) * 0.12})`;
    c.fillRect(x, y, s, s);
  }
  if (letters) {
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.font = `700 150px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "38px";
    const x = w / 2 + 19, y = h * 0.42 + 55;
    // a V-cut engraving: the upper-left walls dark, the lower-right walls catching the key, the floor of the cut a pale inlay
    c.fillStyle = "rgba(0,0,0,0.9)"; c.fillText("APPLE", x - 3, y - 3);
    c.fillStyle = "rgba(190,204,224,0.5)"; c.fillText("APPLE", x + 3, y + 3);
    c.fillStyle = "#66738A"; c.fillText("APPLE", x, y);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
  }
};
const engraveBump = () => canvasTex("a_plinth_bump", 1024, 512, (c, w, h) => {
  c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h);
  c.textAlign = "center"; c.textBaseline = "alphabetic"; c.font = `700 75px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "19px";
  c.filter = "blur(1.5px)"; c.fillStyle = "#000"; c.fillText("APPLE", w / 2 + 9.5, h * 0.42 + 27.5); c.filter = "none";
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
// ── the floor: polished dark stone tiles (1.2 m), fine speckle, faint veins, hairline joints ────────────────────────────────────
const floorTex = () => canvasTex("a_floor", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#16233A"; c.fillRect(0, 0, w, h);
  for (let t = 0; t < 4; t++) {   // 2 × 2 tiles, each its own tone
    const tx = (t % 2) * w / 2, ty = Math.floor(t / 2) * h / 2;
    c.fillStyle = `rgba(${rnd(t) < 0.5 ? "0,0,0" : "60,80,110"},${0.02 + rnd(t + 3) * 0.03})`; c.fillRect(tx, ty, w / 2, h / 2);
  }
  for (let i = 0; i < 60000; i++) { const k = rnd(i * 2.1); c.fillStyle = k < 0.6 ? `rgba(0,0,0,${0.12 + rnd(i + 1) * 0.18})` : `rgba(150,170,200,${0.025 + rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 5) * w, rnd(i + 7) * h, 1, 1); }
  c.strokeStyle = "rgba(140,165,200,0.035)"; c.lineWidth = 1.2;
  for (let v = 0; v < 14; v++) { c.beginPath(); let x = rnd(v + 40) * w, y = rnd(v + 41) * h; c.moveTo(x, y); for (let s = 0; s < 12; s++) { x += (rnd(v * 31 + s) - 0.4) * 60; y += (rnd(v * 37 + s) - 0.5) * 50; c.lineTo(x, y); } c.stroke(); }
  c.fillStyle = "rgba(0,4,12,0.55)"; c.fillRect(0, 0, w, 2); c.fillRect(0, h / 2 - 1, w, 2); c.fillRect(0, 0, 2, h); c.fillRect(w / 2 - 1, 0, 2, h);
});

const _LITC = new THREE.Color("#5E98E8");
// ── the set ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
let SET = null;
const setRes = () => {
  if (SET) return SET;
  const low = moneyMats(false), top = moneyMats(true);
  const lowMesh = buildMoney([0, 1, 2, 3, 4, 5, 6, 7, 8], low, "#8296AF"), topMesh = buildMoney([TW.n - 1], top, "#8FA3BC");
  const core = new THREE.MeshStandardMaterial({ color: "#1F2A30", roughness: 0.9 });
  const coreGeo = merge(Array.from({ length: TW.n }, (_, i) => box(STK.w - 0.05, STK.h - 0.016, STK.d - 0.05, 0, storeyY(i) + MONEY_Y0 + (STK.h - 0.016) / 2, 0)));
  const steel = new THREE.MeshStandardMaterial({ color: "#6F88A8", roughness: 0.3, metalness: 0.85, envMapIntensity: 1.0 });
  const glass = new THREE.MeshStandardMaterial({ color: "#BCD6F5", transparent: true, opacity: 0.09, roughness: 0.04, metalness: 0.1, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide });
  const glassFloor = new THREE.MeshStandardMaterial({ color: "#A9CBF2", transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.1, envMapIntensity: 1.2, depthWrite: false, emissive: new THREE.Color("#7FB4F2"), emissiveIntensity: 0.25 });
  const tex = (t, r) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(r[0], r[1]); c.needsUpdate = true; return c; };
  const gSide = canvasTex("a_granite", 1024, 512, graniteDraw(false)), gFront = canvasTex("a_granite_front", 2048, 1024, graniteDraw(true));
  const stone = (map, extra = {}) => new THREE.MeshStandardMaterial({ map, color: "#FFFFFF", roughness: 0.26, metalness: 0.05, envMapIntensity: 0.9, ...extra });
  const bodyMats = [stone(gSide), stone(gSide), stone(gSide), stone(gSide), stone(gFront, { bumpMap: engraveBump(), bumpScale: 1.2 }), stone(gSide)];
  const capMat = stone(tex(gSide, [2, 0.15])), kickMat = new THREE.MeshStandardMaterial({ color: "#0B1018", roughness: 0.5 });
  const floor = new THREE.MeshStandardMaterial({ map: tex(floorTex(), [100, 100]), color: "#FFFFFF", roughness: 0.3, metalness: 0.08, envMapIntensity: 0.18 });   // (grazing reflections kept low: from the line's worm's-eye pose a bright floor band read as an edge at the horizon)
  const bandMat = new THREE.MeshStandardMaterial({ map: bandTex(false).clone(), color: "#FFFFFF", roughness: 0.55, emissive: new THREE.Color("#DCEBFF"), emissiveMap: bandTex(true).clone(), emissiveIntensity: 0 });
  for (const t of [bandMat.map, bandMat.emissiveMap]) { t.needsUpdate = true; }
  const bandEdge = new THREE.MeshStandardMaterial({ color: "#2C5FA8", roughness: 0.6 });
  const rollMat = new THREE.MeshStandardMaterial({ color: "#3466B0", roughness: 0.55 });
  const bandGeo = new THREE.BoxGeometry(BAND_LEN, BAND.h, BAND.t), rollGeo = new THREE.CylinderGeometry(1, 1, BAND.h * 0.995, 20);
  const glowVol = new THREE.MeshBasicMaterial({ color: "#4D8ED9", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false });
  SET = { low, top, lowMesh, topMesh, core, coreGeo, steel, steelGeo: steelGeo(), glass, glassFloor, floorsGeo: floorsGeo(), rim: rimShader(), rimTop: rimShader("#B3CEEF"), rimLowGeo: sidesGeo(TW.half + 0.001, TOP_STOREY.y0 - BASE_Y), rimTopGeo: sidesGeo(TW.half + 0.001, TW.pitch - 0.004),
    bodyMats, capMat, kickMat, floor, bandMat, bandEdge, rollMat, glowVol, bandGeo, rollGeo, bandMats: [bandEdge, bandEdge, bandEdge, bandEdge, bandMat, bandEdge] };
  return SET;
};
// one side of the band: a strip `len` long, face +z outward, revealed from its left end (as seen from outside) by k, with the paper roll
const BandSide = ({ k, ry, R }) => {
  const kk = clamp01(k);
  if (kk <= 0.002) return null;
  const len = BAND_LEN * kk, x0 = -BAND_LEN / 2;
  const rr = 0.016 * Math.sqrt(Math.max(0, 1 - kk));   // the roll shrinks as it unrolls (gone at the end — no pop)
  R.bandMat.map.repeat.set(kk, 1); R.bandMat.emissiveMap.repeat.set(kk, 1);   // the strip shows the left kk of its print (never squashed)
  const c = Math.sin(ry), s = Math.cos(ry);
  return (
    <group rotation-y={ry} position={[c * (BAND.off + BAND.t / 2), BAND.y, s * (BAND.off + BAND.t / 2)]}>
      <mesh position={[x0 + len / 2, 0, 0]} scale={[kk, 1, 1]} geometry={R.bandGeo} material={R.bandMats} />
      {rr > 0.0015 && <mesh position={[x0 + len, 0, rr - BAND.t / 2 + 0.002]} scale={[rr, 1, rr]} geometry={R.rollGeo} material={R.rollMat} />}
    </group>
  );
};
// fake contact shadows (soft, leaning with the key from the upper left-front): the plinth's foot, the tower's sill on the cap
const shadeBuild = (s) => {
  const hw = PL.w / 2 - PL.kickIn;
  s.edge([0, 0.001, hw], [1, 0, 0], [0, 0, 1], PL.w + 0.06, 0.22, 0.5);
  s.edge([0, 0.001, -hw], [1, 0, 0], [0, 0, -1], PL.w + 0.06, 0.32, 0.55);
  s.edge([hw, 0.001, 0], [0, 0, 1], [1, 0, 0], PL.w + 0.06, 0.34, 0.55);
  s.edge([-hw, 0.001, 0], [0, 0, 1], [-1, 0, 0], PL.w + 0.06, 0.2, 0.45);
  const cy = PL.h + 0.002;   // just over the cap's top (1.0)
  const q = TW.half + 0.06;
  for (const [p, a, o] of [[[0, cy, q], [1, 0, 0], [0, 0, 1]], [[0, cy, -q], [1, 0, 0], [0, 0, -1]], [[q, cy, 0], [0, 0, 1], [1, 0, 0]], [[-q, cy, 0], [0, 0, 1], [-1, 0, 0]]])
    s.edge(p, a, o, 2 * q + 0.04, 0.1, 0.45);
};
/**
 * <TowerSet lit band check contract /> — the whole set in local coords.
 *   lit 0..1   the top storey's light (Bankers blue from inside)
 *   band 0..1  the band unrolled round the top storey (k), bandGlow 0..1 its letters lit
 *   check / contract: which prop lies at the plinth's foot
 */
export const TowerSet = ({ lit = 0, band = 0, bandGlow = 0, check = false, contract = false, easel = false }) => {
  const R = setRes();
  // the top storey lit from inside: its notes take the Bankers blue (colour) and glow (emissive), never a white bloom
  for (const m of R.top.all) { m.emissiveIntensity = 0.8 * lit; m.color.set("#FFFFFF").lerp(_LITC, 0.75 * lit); }
  R.bandMat.emissiveIntensity = 0.55 * bandGlow;
  R.rimTop.uniforms.k.value = 0.55 + 0.9 * lit;
  R.glowVol.opacity = 0.16 * lit;
  const ty = (TOP_STOREY.y0 + TOP_STOREY.y1) / 2;
  const shade = useMemo(() => { const s = new Shade(); shadeBuild(s); return s.meshes(); }, []);
  return (
    <group>
      <Sky />
      {/* the floor (a big disc of polished tiles: its edge is deep in the fog) */}
      <mesh rotation-x={-Math.PI / 2} material={R.floor} receiveShadow><planeGeometry args={[240, 240]} /></mesh>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      {/* the plinth: recessed kick, the body (APPLE on the front), the overhanging cap */}
      <mesh position={[0, PL.kick / 2, 0]} material={R.kickMat}><boxGeometry args={[PL.w - 2 * PL.kickIn, PL.kick + 0.01, PL.w - 2 * PL.kickIn]} /></mesh>
      <mesh position={[0, PL.kick + (PL.h - PL.cap - PL.kick + 0.012) / 2, 0]} material={R.bodyMats}><boxGeometry args={[PL.w, PL.h - PL.cap - PL.kick + 0.012, PL.w]} /></mesh>
      <mesh position={[0, PL.h - PL.cap / 2, 0]} material={R.capMat}><boxGeometry args={[PL.w + 0.08, PL.cap, PL.w + 0.08]} /></mesh>
      {/* the money: storeys 1–9 steel-blue, the top storey (lit), the dark cores */}
      <primitive object={R.lowMesh} />
      <primitive object={R.topMesh} />
      <mesh geometry={R.coreGeo} material={R.core} />
      {/* the steel frame, the glass floors, the glass shell (x-ray glass, a white fresnel rim) */}
      <mesh geometry={R.steelGeo} material={R.steel} />
      <mesh geometry={R.floorsGeo} material={R.glassFloor} renderOrder={3} userData={{ noShadow: true }} />
      <mesh position={[0, (BASE_Y + 0.014 + TOP_Y) / 2, 0]} material={R.glass} renderOrder={4} userData={{ noShadow: true }}><boxGeometry args={[2 * TW.half, TOP_Y - BASE_Y - 0.014, 2 * TW.half]} /></mesh>
      <mesh position={[0, (BASE_Y + TOP_STOREY.y0) / 2, 0]} geometry={R.rimLowGeo} material={R.rim} renderOrder={5} userData={{ noShadow: true }} />
      <mesh position={[0, ty, 0]} geometry={R.rimTopGeo} material={R.rimTop} renderOrder={5} userData={{ noShadow: true }} />
      {/* the top storey's light: a faint blue volume, glows in the gap between the money and the glass, a point light for the steel */}
      {lit > 0.003 && <>
        <mesh position={[0, ty, 0]} material={R.glowVol} renderOrder={6} userData={{ noShadow: true }}><boxGeometry args={[FW - 0.01, TW.pitch - 0.05, FW - 0.01]} /></mesh>
        {[[-0.52, -0.52], [0.52, -0.52], [-0.52, 0.52], [0.52, 0.52]].map(([x, z], i) => <Glow key={i} position={[x, ty + 0.05, z]} size={0.85} color="#7FB4F2" opacity={0.55 * lit} />)}
        <Glow position={[0, TOP_Y + 0.08, 0]} size={2.6} color="#4D8ED9" opacity={0.35 * lit} />
        <pointLight position={[0, ty, 0]} color="#7FB4F2" intensity={6 * lit} distance={4.5} decay={2} />
        <pointLight position={[0, ty, 1.05]} color="#7FB4F2" intensity={2.2 * lit} distance={3} decay={2} />
      </>}
      {/* the band round the top storey */}
      {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((ry, i) => <BandSide key={i} k={band} ry={ry} R={R} />)}
      {/* at the plinth's foot */}
      {check && <Check which="800" position={CHECK_AT.p} rotation={[0, CHECK_AT.ry, 0]} />}
      {check && <ContactBlob p={[CHECK_AT.p[0], 0.0008, CHECK_AT.p[2]]} w={CHECK.w + 0.03} d={CHECK.h + 0.03} ry={CHECK_AT.ry} k={0.42} />}
      {easel && <LotStand />}
      {contract && <>
        <ContractPages fan={CONTRACT_AT.fan} position={CONTRACT_AT.p} rotation={[0, CONTRACT_AT.ry, 0]} />
        <PriceTag position={tagPt()} rotation={[0, CONTRACT_AT.ry + TAG_ON.ry, 0]} />
        <ContactBlob p={contractPt(0.06, 0.012, -0.0008)} w={LETTER.w + 0.17} d={LETTER.h + 0.06} ry={CONTRACT_AT.ry - 0.02} k={0.45} />
      </>}
    </group>
  );
};
// a soft contact shadow under a flat paper (rect kind: blurred footprint)
// walnut: straight grain with a few darker streaks and pores (canvas), brass: warm polished metal (a small warm accent in the blue world)
const walnutTex = () => canvasTex("a_walnut", 512, 512, (c, w, h) => {
  c.fillStyle = "#5A3A24"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const y = rnd(i) * h, t = 0.6 + rnd(i + 1) * 2.2; c.fillStyle = `rgba(${rnd(i + 2) < 0.5 ? "30,16,8" : "120,80,50"},${0.12 + rnd(i + 3) * 0.2})`;
    c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + 4 * Math.sin(x / 70 + i)); c.lineTo(w, y + t); c.lineTo(0, y + t); c.fill(); }
  for (let i = 0; i < 2200; i++) { c.fillStyle = "rgba(20,10,4,0.35)"; c.fillRect(rnd(i + 9) * w, rnd(i + 7) * h, 2 + rnd(i + 5) * 3, 1); }
});
let ES = null;
const easelRes = () => {
  if (ES) return ES;
  const wt = walnutTex(); wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
  ES = { wood: new THREE.MeshStandardMaterial({ map: wt, color: "#FFFFFF", roughness: 0.42, metalness: 0.0, envMapIntensity: 0.7 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C49A4A", roughness: 0.28, metalness: 0.9, envMapIntensity: 1.1 }) };
  return ES;
};
// a round strut from a to b (local), radius r
const Strut = ({ a, b, r, mat }) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d[0] / L, d[1] / L, d[2] / L));
  return <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} material={mat}><cylinderGeometry args={[r, r * 1.08, L, 14]} /></mesh>;
};
/** the lot stand with the pages and the tag (LINE). Every part overlaps its neighbour's volume or keeps ≥ 1 mm off (no coplanar faces). */
export const LotStand = () => {
  const M = easelRes(), lean = EASEL.lean;
  const top = easelPt(0, -0.0185, -0.25), legTop = (sx) => easelPt(sx * 0.135, 0.012, 0.02);
  const legFoot = (sx) => [sx * 0.15, 0.0, EASEL.z + 0.075], rearFoot = [0, 0.0, EASEL.z - 0.36];
  const shade = useMemo(() => { const sh = new Shade(); sh.floor("rect", [0, 0.0009, EASEL.z - 0.13], 0.46, 0.56, 0, 0.5); for (const p of [legFoot(-1), legFoot(1), rearFoot]) sh.floor("blob", [p[0], 0.001, p[2]], 0.07, 0.07, 0, 0.55); return sh.meshes(); }, []);
  return (
    <group>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      <group position={[0, EASEL.ledgeY, EASEL.z]} rotation-x={lean}>
        {/* the slanted back panel (walnut), its chamfered brass top rail, the ledge and its brass lip */}
        <mesh position={[0, -0.0105, -0.15]} material={M.wood}><boxGeometry args={[0.275, 0.016, 0.34]} /></mesh>
        <mesh position={[0, -0.0105, -0.318]} rotation-z={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.0095, 0.0095, 0.285, 16]} /></mesh>
        <mesh position={[0, 0.0105, 0.012]} material={M.wood}><boxGeometry args={[0.32, 0.045, 0.024]} /></mesh>
        <mesh position={[0, 0.0345, 0.009]} material={M.brass}><boxGeometry args={[0.324, 0.005, 0.03]} /></mesh>
        {/* the pages (page 1 on top) resting on the ledge, leaning on the panel */}
        <ContractPages fan={EASEL.fan} position={[0, 0, -0.1405]} />
        {/* the dealer's $500 tag standing on the ledge against page 1 (its foot inside the lip) */}
        <PriceTag position={[EASEL.tag.x, 0.0042, EASEL.tag.z]} rotation={[0, EASEL.tag.ry, 0]} />
      </group>
      {/* two front legs, a brass stretcher between them, the rear strut on a brass hinge, brass feet */}
      {[-1, 1].map((sx) => <Strut key={sx} a={legTop(sx)} b={legFoot(sx)} r={0.009} mat={M.wood} />)}
      <Strut a={[-0.148, 0.055, EASEL.z + 0.06]} b={[0.148, 0.055, EASEL.z + 0.06]} r={0.0035} mat={M.brass} />
      <Strut a={top} b={rearFoot} r={0.008} mat={M.wood} />
      <mesh position={top} rotation-z={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.011, 0.011, 0.05, 14]} /></mesh>
      {[legFoot(-1), legFoot(1), rearFoot].map((p, i) => <mesh key={i} position={[p[0], 0.007, p[2]]} material={M.brass}><sphereGeometry args={[0.011, 14, 10]} /></mesh>)}
    </group>
  );
};
const ContactBlob = ({ p, w, d, ry, k }) => {
  const m = useMemo(() => { const s = new Shade(); s.floor("rect", [0, 0, 0], w, d, 0, k); return s.meshes()[0]; }, [w, d, k]);
  return <group position={p} rotation-y={ry}><primitive object={m} /></group>;
};
