// @ts-nocheck
// ★ V46 builder B — BANDED $100 BRICKS, STACKED ON A PALLET (bars, honest1). The real $100 scan (public/bill100.png) on every bundle's
//   face, the sheet edges on its sides, a strap round its middle: either the ABA mustard $10,000 strap ("aba") or a cream Treasury
//   strap printed with the Department of the Treasury seal ("tsy" — the T-bill stack of the brief). A load is a grid of $1,000,000
//   bricks (2 × 5 × 10 bundles each, 6 mm between bricks): every bundle of its outer shell is ONE InstancedMesh, built once; growth
//   (the stack rising course by course) only re-poses the top layer and a lid of top faces with fresh matrices each render.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { aud } from "../bnx/aud";
import { FONTS_READY } from "../bnx/fonts";
import { canvasTex, rnd } from "./kit";
import { billEdgeTex } from "./money";
import { FIGURE, BODY } from "./fonts3d";
import { drawSeal } from "./b47_seal";

export const BUN = { w: 0.156, t: 0.0109, d: 0.066 };
export const GAP = 0.006;
// the strap designs: the ABA mustard band of 100 × $100, and the cream Treasury band with the seal
const STRAPS = {
  aba: { c0: "#C49A3C", c1: "#D8B256", ink: "#3A2A0C" },
  tsy: { c0: "#2C6A49", c1: "#3A7D5A", ink: "#F1EAD2" },
  // ★ V46 v2 (b49): the clean cash strap — the same green band, no seal, no print (CLAUDE.md 2026-12-21: no seals, cash = green/white)
  plain: { c0: "#2C6A49", c1: "#3A7D5A", ink: "#F1EAD2" },
};
const IMG = { img: null, ok: false };
const canv = {};
const texs = {};
const drawFace = (kind) => {
  const S = STRAPS[kind];
  const c = canv[kind]; c.width = 1024; c.height = 432;
  const g = c.getContext("2d"), w = c.width, h = c.height;
  g.fillStyle = "#E9ECE6"; g.fillRect(0, 0, w, h);
  try { g.drawImage(IMG.img, 0, 0, w, h); } catch (e) {}
  const sw = w * 0.22, sx = (w - sw) / 2;
  const gr = g.createLinearGradient(sx, 0, sx + sw, 0); gr.addColorStop(0, S.c0); gr.addColorStop(0.5, S.c1); gr.addColorStop(1, S.c0);
  g.fillStyle = gr; g.fillRect(sx, 0, sw, h);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${kind !== "aba" ? "120,110,80" : "255,255,255"},${rnd(i) * 0.07})`; g.fillRect(sx + rnd(i + 3) * sw, rnd(i + 9) * h, 1, 2 + rnd(i + 4) * 5); }
  g.fillStyle = "rgba(255,255,240,0.75)"; g.fillRect(sx + 7, 0, 3, h); g.fillRect(sx + sw - 10, 0, 3, h);
  if (kind === "tsy") {
    // the Treasury seal, centred on the band
    drawSeal(g, w / 2, h / 2, sw * 0.42, S.ink, S.c1, true);
  } else if (kind === "aba") {
    g.save(); g.translate(w / 2, h / 2); g.rotate(-Math.PI / 2);
    g.fillStyle = S.ink; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `400 112px ${FIGURE}`; g.fillText("$10,000", 0, -18);
    g.font = `700 26px ${BODY}`; g.fillText("TEN THOUSAND DOLLARS", 0, 62);
    g.restore();
  }
  const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "rgba(0,0,0,0.12)"); v.addColorStop(0.08, "rgba(0,0,0,0)"); v.addColorStop(0.92, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.14)");
  g.fillStyle = v; g.fillRect(0, 0, w, h);
};
if (typeof document !== "undefined") {
  for (const k of Object.keys(STRAPS)) canv[k] = document.createElement("canvas");
  const img = new Image();
  const hd = delayRender("b47 bill100");
  const done = () => FONTS_READY.then(() => {
    IMG.ok = true;
    for (const k of Object.keys(STRAPS)) { drawFace(k); if (texs[k]) { texs[k].image = canv[k]; texs[k].needsUpdate = true; } }
    continueRender(hd);
  });
  img.onload = done; img.onerror = done;
  IMG.img = img; img.src = aud("bill100.png");
}
const faceTex = (kind) => {
  if (!texs[kind]) {
    const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    if (IMG.ok) { t.image = canv[kind]; t.needsUpdate = true; }
    texs[kind] = t;
  }
  return texs[kind];
};
const longSideTex = (kind) => canvasTex("b47_bun_long_" + kind, 512, 64, (c, w, h) => {
  const S = STRAPS[kind];
  c.drawImage(billEdgeTex().image, 0, 0, w, h);
  const sw = w * 0.22, sx = (w - sw) / 2;
  c.fillStyle = S.c0; c.fillRect(sx, 0, sw, h);
  if (kind === "tsy") { c.fillStyle = S.ink; c.fillRect(sx + 3, 0, 2, h); c.fillRect(sx + sw - 5, 0, 2, h); c.beginPath(); c.arc(w / 2, h / 2, h * 0.32, 0, Math.PI * 2); c.lineWidth = 3; c.strokeStyle = S.ink; c.stroke(); }
  c.fillStyle = "rgba(255,240,200,0.35)"; c.fillRect(sx, 0, sw, 3); c.fillStyle = "rgba(40,25,0,0.35)"; c.fillRect(sx, h - 4, sw, 4);
});
const shortSideTex = () => canvasTex("b47_bun_short", 256, 64, (c, w, h) => { c.drawImage(billEdgeTex().image, 0, 0, w, h); });
const MATS = {};
export const bunMats = (kind) => {
  if (MATS[kind]) return MATS[kind];
  const short = new THREE.MeshStandardMaterial({ map: shortSideTex(), roughness: 0.86, envMapIntensity: 0.3 });
  const long = new THREE.MeshStandardMaterial({ map: longSideTex(kind), roughness: 0.84, envMapIntensity: 0.3 });
  const face = new THREE.MeshStandardMaterial({ map: faceTex(kind), roughness: 0.78, envMapIntensity: 0.45 });
  MATS[kind] = [short, short, face, face, long, long];
  return MATS[kind];
};
const BGEO = new THREE.BoxGeometry(BUN.w * 0.985, BUN.t * 0.95, BUN.d * 0.97);
/** the load's size for bi × bj bricks (each 2 × 5 bundles) and n courses of 10 layers */
export const loadSize = (bi, bj, courses) => ({ w: bi * 2 * BUN.w + (bi - 1) * GAP, d: bj * 5 * BUN.d + (bj - 1) * GAP, h: courses * (10 * BUN.t + 0.002) });
const layerY = (L) => Math.floor(L / 10) * (10 * BUN.t + 0.002) + (L % 10) * BUN.t;   // a layer's underside
const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3();
/** a static description of the load: every outer-shell bundle, sorted by layer, with its base pose */
const buildLoad = (bi, bj, courses, seed) => {
  const S = loadSize(bi, bj, courses), nx = bi * 2, nz = bj * 5, NL = courses * 10, items = [];
  const xOf = (a) => -S.w / 2 + a * BUN.w + Math.floor(a / 2) * GAP + BUN.w / 2;
  const zOf = (b) => -S.d / 2 + b * BUN.d + Math.floor(b / 5) * GAP + BUN.d / 2;
  for (let L = 0; L < NL; L++) for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
    const edge = a === 0 || a === nx - 1 || b === 0 || b === nz - 1;
    if (!edge && L !== NL - 1) continue;
    const s = seed * 7919 + L * 977 + a * 31 + b;
    items.push({ L, x: xOf(a) + (rnd(s) - 0.5) * 0.0018, z: zOf(b) + (rnd(s + 7) - 0.5) * 0.0016, ry: (rnd(s + 3) - 0.5) * 0.01, y: layerY(L), tint: 0.8 + rnd(seed * 61 + Math.floor(L / 10) * 13 + Math.floor(a / 2) * 5 + Math.floor(b / 5)) * 0.14 + rnd(s + 11) * 0.06 });
  }
  // the lid: the interior bundles' top faces, riding on the current top layer while the stack grows
  const lid = [];
  for (let a = 1; a < nx - 1; a++) for (let b = 1; b < nz - 1; b++) { const s = seed * 131 + a * 17 + b; lid.push({ x: xOf(a), z: zOf(b), ry: (rnd(s) - 0.5) * 0.01, tint: 0.88 + rnd(s + 5) * 0.12 }); }
  return { S, NL, items, lid, firstOf: (() => { const f = new Array(NL + 1).fill(items.length); for (let i = items.length - 1; i >= 0; i--) f[items[i].L] = i; for (let L = NL - 1; L >= 0; L--) if (f[L] > f[L + 1]) f[L] = f[L + 1]; return f; })() };
};
const put = (m, n, x, y, z, ry, sy = 1) => { _V.set(x, y, z); _Q.setFromEuler(_E.set(0, ry, 0)); _S.set(1, sy, 1); m.setMatrixAt(n, new THREE.Matrix4().compose(_V, _Q, _S)); };
/**
 * <MoneyLoad bi bj courses kind seed shown /> — the load, its underside at y 0, centred in x/z; shown = 0..1 of its height (the growth).
 * A dark core fills the inside (casts the load's shadow); while growing, the lid of top faces rides the current top.
 */
export const MoneyLoad = ({ bi = 3, bj = 2, courses = 10, kind = "aba", seed = 1, shown = 1 }) => {
  const D = useMemo(() => {
    const L = buildLoad(bi, bj, courses, seed), M = bunMats(kind);
    const m = new THREE.InstancedMesh(BGEO, M, L.items.length);
    const lid = new THREE.InstancedMesh(BGEO, M, L.lid.length);
    const C = new THREE.Color();
    L.items.forEach((it, n) => { C.setScalar(it.tint).multiply(new THREE.Color("#C8D2DC")); m.setColorAt(n, C); });
    L.lid.forEach((it, n) => { C.setScalar(it.tint).multiply(new THREE.Color("#C8D2DC")); lid.setColorAt(n, C); });
    for (const x of [m, lid]) { x.frustumCulled = false; x.castShadow = false; x.receiveShadow = true; x.userData.noShadow = true; if (x.instanceColor) x.instanceColor.needsUpdate = true; }
    const core = new THREE.Mesh(new THREE.BoxGeometry(L.S.w - 0.03, 1, L.S.d - 0.03), new THREE.MeshStandardMaterial({ color: "#2A3330", roughness: 0.9 }));
    return { L, m, lid, core };
  }, [bi, bj, courses, kind, seed]);
  const { L, m, lid, core } = D;
  // the stack's current height in layers (a float): full layers below, one partial layer growing in thickness
  const hl = Math.max(0, Math.min(1, shown)) * L.NL;
  const full = Math.floor(hl), part = hl - full;
  const nFull = L.firstOf[Math.min(full, L.NL)];
  let count = nFull;
  // every visible instance gets a fresh matrix this render (deterministic from `shown` alone)
  for (let n = 0; n < nFull; n++) { const it = L.items[n]; put(m, n, it.x, it.y + BUN.t / 2, it.z, it.ry); }
  if (part > 0.02 && full < L.NL) {
    const a = L.firstOf[full], b = L.firstOf[full + 1];
    for (let n = a; n < b; n++) { const it = L.items[n]; put(m, count, it.x, it.y + (BUN.t * part) / 2, it.z, it.ry, part); count++; }
  }
  m.count = count; m.instanceMatrix.needsUpdate = true;
  const topY = full >= L.NL ? L.S.h : layerY(full) + BUN.t * (part > 0.02 ? part : 0);
  const growing = hl > 0.5 && full < L.NL;
  if (growing) { L.lid.forEach((it, n) => put(lid, n, it.x, topY - BUN.t / 2, it.z, it.ry)); lid.count = L.lid.length; lid.instanceMatrix.needsUpdate = true; } else lid.count = 0;
  const coreH = Math.max(0.001, topY - BUN.t - 0.004);
  return (
    <group>
      <primitive object={m} />
      <primitive object={lid} visible={growing} />
      <primitive object={core} visible={hl > 1.5} scale={[1, coreH, 1]} position={[0, coreH / 2 + 0.002, 0]} />
    </group>
  );
};
/** the load's top at a given `shown` (for the band clip) */
export const loadTop = (bi, bj, courses, shown) => loadSize(bi, bj, courses).h * Math.max(0, Math.min(1, shown));
