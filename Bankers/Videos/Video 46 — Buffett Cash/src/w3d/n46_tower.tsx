// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) builder T — THE NASDAQ MARKETSITE, 4 TIMES SQUARE, AT NIGHT (two seasons of ONE set).
//   Started from V40's e_nasdaq.tsx / e_times.tsx and rebuilt for the "no made-up objects" rule: only the real building and the real
//   street. The seven-storey curved LED wrap on the corner of 4 Times Square (Broadway at 43rd Street) — one continuous screen of LED
//   cabinets (t46_led.ts), its roof crown and its soffit over the street storey; the MarketSite studio behind curved glass at street
//   level; the tower of 4 Times Square rising over it into the fog; the neighbouring blocks with lit windows and wordless billboards; the
//   avenue and the cross street with kerbs, crossings and lane paint; NYC street lights (warm), signal poles, a subway entrance (green
//   railing, two green globe lamps, the stair going down), a Con Ed steam stack.
//   JUNE: wet asphalt after rain (glossy, the screen's light streaking across it toward the lens). DECEMBER: snow falling (t46_snow),
//   a thin snow line on ledges, kerbs, rails and lamp arms, snowy pavements, slushy street, more steam, a colder screen.
//   Local coords: host block x < 0, z < 0; the avenue x 9–26 along z; the cross street z 9–24 along x; the corner plaza beyond.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, Glow, Sky } from "./kit";
import { Kit, kitMat, srgbTex } from "./bld_kit";
import { BODY } from "./fonts3d";
import { LightPool, LightWash } from "./e_fx";
import { ShadeLayer, MovingBlob } from "./e_shade";
import { AX, R_LED, LED_Y0, LED_Y1, PHI0, PHIL, PXM, segGeo, idleGeo, idleTex, ledMat, rowState, rowKey, drawRow, IDLE_W } from "./n46_led";
import { Snow } from "./n46_snow";
import { pbr, useN46Invalidate } from "./n46_tex";
import { Taxi } from "./e_times";

const D2R = Math.PI / 180;
const A0 = PHI0 / D2R, A1 = (PHI0 + PHIL) / D2R;   // the wrap's arc in degrees (−79.5 … 169.5)

// ── the scene's fog (a 40-m tower needs a thinner haze than a room): only while the camera is at this station ──────────────
export const T46_FOG = 0.0105;
export const FogAt = ({ density }) => {
  const { scene } = useThree();
  useFrame(() => { if (scene.fog) scene.fog.density = density; }, -2);
  return null;
};

// ══ THE LED WRAP ═════════════════════════════════════════════════════════════════════════════════════════════════════
// rows: the station's copy rows (t46_led row objects); content(key, c, w, h, ctx) draws a copy; plate(c, w, h, row) a row's ground
const plateDefault = (season) => (c, w, h) => {
  c.fillStyle = season === "dec" ? "#031838" : "#042048"; c.fillRect(0, 0, w, h);
};
export const LedWrap = ({ f, season, rows, content, gain = 1.3 }) => {
  const parts = useMemo(() => {
    const rs = rows.map((row) => {
      const w = Math.round((row.tb - row.ta) * D2R * R_LED * PXM), h = Math.round((row.y1 - row.y0) * PXM);
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      return { row, cv, tex, g: segGeo(row.ta, row.tb, row.y0, row.y1), m: ledMat(tex, gain), last: null };
    });
    // the idle picture everywhere else: the slabs between rows (whole arc) and the sides of each row
    const it = idleTex(season), im = ledMat(it, gain);
    const ys = [...rows].sort((a, b) => a.y0 - b.y0);
    const idle = [];
    let y = LED_Y0;
    for (const r of ys) {
      if (r.y0 > y + 0.001) idle.push(idleGeo(A0, A1, y, r.y0));
      if (r.ta > A0 + 0.01) idle.push(idleGeo(A0, r.ta, r.y0, r.y1));
      if (r.tb < A1 - 0.01) idle.push(idleGeo(r.tb, A1, r.y0, r.y1));
      y = r.y1;
    }
    if (y < LED_Y1 - 0.001) idle.push(idleGeo(A0, A1, y, LED_Y1));
    return { rs, idle, im, it };
  }, []);
  // each row: redraw only when its state key changes. A row's ground is the idle picture itself (the same metres → pixels mapping as the
  // idle segments, so an empty row is invisible); each copy brings its own plate when it rolls in
  const bgFor = (row) => (c, w, h) => {
    const img = parts.it.image, ppm = img.width / IDLE_W, k = PXM / ppm, IW = img.width, IH = img.height;
    const pat = c.createPattern(img, "repeat");
    const x0 = R_LED * row.ta * D2R * ppm, y0 = IH - ppm * row.y1;
    pat.setTransform(new DOMMatrix().scale(k, k).translate(-(((x0 % IW) + IW) % IW), -(((y0 % IH) + IH) % IH)));
    c.fillStyle = pat; c.fillRect(0, 0, w, h);
  };
  for (const p of parts.rs) {
    const st = p.row.stateAt ? p.row.stateAt(f) : rowState(p.row, f);
    const k = rowKey(p.row, st);
    if (k !== p.last) {
      const c = p.cv.getContext("2d");
      drawRow(c, p.cv.width, p.cv.height, p.row, st, content, bgFor(p.row));
      p.tex.needsUpdate = true; p.last = k;
    }
  }
  return (
    <group position={[AX[0], 0, AX[1]]}>
      {parts.rs.map((p) => <mesh key={p.row.id} geometry={p.g} material={p.m} userData={{ noShadow: true }} />)}
      {parts.idle.map((g, i) => <mesh key={"i" + i} geometry={g} material={parts.im} userData={{ noShadow: true }} />)}
    </group>
  );
};

// the wrap's structure: the steel drum behind the cabinets, the roof crown (two steel bands and the parapet), the soffit over the street
// storey, the roof deck. Snow lines on the crown and the soffit in December.
const WrapFrame = ({ season }) => {
  const m = useMemo(() => {
    const steel = new THREE.MeshStandardMaterial({ color: "#1A2230", roughness: 0.42, metalness: 0.75 });
    const trim = new THREE.MeshStandardMaterial({ color: "#8A98AE", roughness: 0.28, metalness: 0.9 });
    const snow = new THREE.MeshStandardMaterial({ color: "#E8EEF7", roughness: 0.85 });
    const arc = (r, h, y, seg = 192, closed = false) => { const g = new THREE.CylinderGeometry(r, r, h, seg, 1, !closed, PHI0, PHIL); g.translate(0, y, 0); return g; };
    return {
      steel, trim, snow,
      core: arc(R_LED - 0.14, LED_Y1 - LED_Y0 + 0.8, (LED_Y0 + LED_Y1) / 2),
      crownA: arc(R_LED + 0.2, 0.62, LED_Y1 + 0.33, 192, true), crownB: arc(R_LED + 0.34, 0.18, LED_Y1 + 0.75, 192, true), crownC: arc(R_LED + 0.1, 0.9, LED_Y1 + 1.3, 192, true),
      soffit: arc(R_LED + 0.26, 0.5, LED_Y0 - 0.27, 192, true),
      snowCrown: arc(R_LED + 0.3, 0.05, LED_Y1 + 0.87, 192, true), snowTop: arc(R_LED + 0.06, 0.06, LED_Y1 + 1.78, 192, true), snowSoffit: arc(R_LED + 0.22, 0.05, LED_Y0 - 0.0, 192, true),
    };
  }, []);
  return (
    <group position={[AX[0], 0, AX[1]]}>
      <mesh geometry={m.core} material={m.steel} />
      <mesh geometry={m.crownA} material={m.steel} />
      <mesh geometry={m.crownB} material={m.trim} />
      <mesh geometry={m.crownC} material={m.steel} />
      <mesh geometry={m.soffit} material={m.trim} />
      <mesh position={[0, LED_Y1 + 1.76, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.steel}><circleGeometry args={[R_LED + 0.1, 128, PHI0 - Math.PI / 2, PHIL]} /></mesh>
      {season === "dec" && <>
        <mesh geometry={m.snowCrown} material={m.snow} />
        <mesh geometry={m.snowTop} material={m.snow} />
      </>}
    </group>
  );
};

// ══ THE STREET STOREY: curved glass over the lit MarketSite studio, mullions, the name band ═══════════════════════════════
const studioTex = () => srgbTex("t46_studio", 1024, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#3B4F6E"); g.addColorStop(0.55, "#1C2C46"); g.addColorStop(1, "#0F1A2C"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { const x = i * (w / 24) + 8; c.fillStyle = "rgba(255,226,180,0.9)"; c.fillRect(x, 8, w / 24 - 16, 7); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 30; i++) {
    const x = i * (w / 30) + 4, y = 92 + r * 58, ww = w / 30 - 8;
    const sg = c.createLinearGradient(x, y, x, y + 34); sg.addColorStop(0, "#9CC6FA"); sg.addColorStop(1, "#2D6BC2"); c.fillStyle = sg; c.fillRect(x, y, ww, 34);
    c.fillStyle = "#0A1220"; c.fillRect(x + ww / 2 - 2, y + 34, 4, 10);
  }
  c.fillStyle = "#3A2C22"; c.fillRect(0, 196, w, 16); c.fillStyle = "#5C4636"; c.fillRect(0, 196, w, 3);
});
const signTex = () => canvasTex("t46_sign", 2048, 128, (c, w, h) => {
  c.fillStyle = "#0B1526"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#EAF2FF"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "10px";
  let px = h * 0.56; c.font = `700 ${px}px ${BODY}`; while (c.measureText("NASDAQ MARKETSITE").width > w * 0.36 && px > 20) { px -= 2; c.font = `700 ${px}px ${BODY}`; }
  for (let k = 0; k < 2; k++) c.fillText("NASDAQ MARKETSITE", w * (0.25 + 0.5 * k), h * 0.5 + px * 0.36);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const StreetStorey = () => {
  const m = useMemo(() => {
    const glass = new THREE.MeshPhysicalMaterial({ color: "#9FC0E8", roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.2, envMapIntensity: 1.2, depthWrite: false, side: THREE.DoubleSide });
    const studio = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: (() => { const t = studioTex(); t.repeat.set(2.2, 1); return t; })(), emissiveIntensity: 0.9, side: THREE.BackSide });
    const sign = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: signTex(), emissiveIntensity: 1.0 });
    const mull = new THREE.MeshStandardMaterial({ color: "#28344A", roughness: 0.4, metalness: 0.7 });
    const floor = new THREE.MeshStandardMaterial({ color: "#2A3446", roughness: 0.5 });
    const kit = new Kit();
    for (let k = 0; k <= 22; k++) { const a = PHI0 + (PHIL * k) / 22, r = 6.98; kit.box("m", 0.12, 5.3, 0.16, r * Math.sin(a), 2.65 + 0.15, r * Math.cos(a), a); }
    const mg = kit.build(null)[0].geometry;
    return { glass, studio, sign, mull, floor, mg };
  }, []);
  return (
    <group position={[AX[0], 0, AX[1]]}>
      <mesh material={m.studio} position={[0, 2.9, 0]}><cylinderGeometry args={[5.2, 5.2, 5.2, 96, 1, true, PHI0, PHIL]} /></mesh>
      <mesh material={m.floor} position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[6.95, 64, PHI0 - Math.PI / 2, PHIL]} /></mesh>
      <mesh material={m.glass} position={[0, 2.8, 0]}><cylinderGeometry args={[7.0, 7.0, 5.3, 128, 1, true, PHI0, PHIL]} /></mesh>
      <mesh geometry={m.mg} material={m.mull} />
      <mesh material={m.sign} position={[0, 5.95, 0]}><cylinderGeometry args={[7.08, 7.08, 0.62, 160, 1, true, PHI0, PHIL]} /></mesh>
      <mesh material={m.mull} position={[0, 5.5, 0]}><cylinderGeometry args={[7.14, 7.14, 0.16, 160, 1, false, PHI0, PHIL]} /></mesh>
      <mesh material={m.mull} position={[0, 6.4, 0]}><cylinderGeometry args={[7.16, 7.16, 0.18, 160, 1, false, PHI0, PHIL]} /></mesh>
    </group>
  );
};

// ══ THE DISTRICT ═════════════════════════════════════════════════════════════════════════════════════════════════════
const facadeTex = (lit, season) => srgbTex(`t46_fac_${lit ? "e" : "c"}_${season}`, 512, 512, (c, w, h) => {
  const fl = 4, bays = 5, fh = h / fl, bw = w / bays;
  c.fillStyle = lit ? "#000000" : "#3A4659"; c.fillRect(0, 0, w, h);
  for (let j = 0; j < fl; j++) for (let i = 0; i < bays; i++) {
    const x = i * bw + 7, y = j * fh + 18, ww = bw - 14, hh = fh - 32, k = j * 7 + i * 3;
    if (lit) {
      const on = rnd(k + 41) < 0.24, warm = rnd(k + 5) < 0.45;
      c.fillStyle = on ? (warm ? "rgba(255,206,150,0.85)" : "rgba(190,215,250,0.75)") : "rgba(20,40,80,0.35)"; c.fillRect(x, y, ww, hh);
      if (on) { c.fillStyle = "rgba(0,0,0,0.5)"; for (let m = 1; m < 3; m++) c.fillRect(x + (ww * m) / 3 - 1, y, 2, hh); c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(x, y, ww, hh * (0.15 + 0.3 * rnd(k + 77))); }
    } else {
      const g = c.createLinearGradient(x, y, x + ww, y + hh); g.addColorStop(0, "#1A2E4C"); g.addColorStop(1, "#0D1A30"); c.fillStyle = g; c.fillRect(x, y, ww, hh);
      c.fillStyle = "#2E3C52"; for (let m = 1; m < 3; m++) c.fillRect(x + (ww * m) / 3 - 1.5, y, 3, hh);
      c.fillStyle = season === "dec" ? "#C9D3E0" : "#56647A"; c.fillRect(x - 7, y + hh + 6, ww + 14, season === "dec" ? 5 : 4);   // the sill (snow on it in December)
    }
  }
});
const boardTex = (i) => srgbTex(`t46_bb${i}`, 256, 384, (c, w, h) => {
  const hues = [["#0A3F88", "#4D8ED9"], ["#062B63", "#7FB4F2"], ["#0B2547", "#2E6FC4"], ["#0B4DA3", "#B3CEEF"], ["#1B3A66", "#5F86C0"]];
  const [a, b] = hues[i % hues.length];
  const g = c.createLinearGradient(0, 0, w * rnd(i + 3), h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 5; k++) { const rg = c.createRadialGradient(w * rnd(i * 9 + k), h * rnd(i * 5 + k), 0, w * rnd(i * 9 + k), h * rnd(i * 5 + k), w * (0.2 + 0.4 * rnd(i + k)));
    rg.addColorStop(0, k === 2 && i % 2 ? "rgba(255,196,130,0.55)" : "rgba(220,236,255,0.45)"); rg.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = rg; c.fillRect(0, 0, w, h); }
});
const asphaltTex = (season) => srgbTex(`t46_asph_${season}`, 512, 512, (c, w, h) => {
  c.fillStyle = season === "dec" ? "#20262F" : "#161C26"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const v = 16 + rnd(i) * 36; c.fillStyle = `rgba(${v},${v + 6},${v + 16},${0.22 + rnd(i + 9) * 0.3})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1.6, 1.6); }
  for (let k = 0; k < 6; k++) { c.strokeStyle = "rgba(6,10,16,0.4)"; c.lineWidth = 1.5; c.beginPath(); let x = rnd(k + 70) * w, y = rnd(k + 80) * h; c.moveTo(x, y); for (let s = 0; s < 8; s++) { x += (rnd(k * 9 + s) - 0.5) * 70; y += (rnd(k * 5 + s) - 0.3) * 60; c.lineTo(x, y); } c.stroke(); }
  if (season === "dec") {   // grey slush in streaks (tyre tracks run along the tile's v)
    for (let i = 0; i < 1400; i++) { const x = rnd(i + 300) * w, y = rnd(i + 301) * h; c.fillStyle = `rgba(150,162,180,${0.05 + rnd(i + 302) * 0.12})`; c.fillRect(x, y, 2 + rnd(i) * 6, 1 + rnd(i + 5) * 3); }
  }
});
// asphalt roughness: wet after rain in June (glossy puddles), slush in December
const asphaltRough = (season) => srgbTex(`t46_asphr_${season}`, 256, 256, (c, w, h) => {
  c.fillStyle = season === "dec" ? "#9A9A9A" : "#5A5A5A"; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 18; k++) { const x = rnd(k + 900) * w, y = rnd(k + 901) * h, r = 10 + rnd(k + 902) * 40; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, season === "dec" ? "#606060" : "#141414"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
});
const paveTex = (season) => srgbTex(`t46_pave_${season}`, 512, 512, (c, w, h) => {
  const dec = season === "dec";
  c.fillStyle = dec ? "#A9B3C2" : "#4E5866"; c.fillRect(0, 0, w, h);
  const n = 4, s = w / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = rnd(i * 7 + j * 13); c.fillStyle = dec ? `rgb(${178 + v * 26},${186 + v * 24},${198 + v * 20})` : `rgb(${74 + v * 16},${82 + v * 16},${94 + v * 16})`; c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); }
  for (let i = 0; i < 9000; i++) { c.fillStyle = dec ? `rgba(110,122,140,${0.05 + rnd(i) * 0.1})` : `rgba(24,30,40,${0.08 + rnd(i) * 0.12})`; c.fillRect(rnd(i + 3) * w, rnd(i + 4) * h, 1.5, 1.5); }
  if (dec) for (let k = 0; k < 40; k++) { const x = rnd(k + 500) * w, y = rnd(k + 501) * h, r = 12 + rnd(k + 502) * 50; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(246,249,253,0.85)"); g.addColorStop(1, "rgba(246,249,253,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
});

const SW = 9, AVE = [9, 26], XST = [9, 24];
export const STREET = { SW, AVE, XST };
const District = ({ season, lit = 0.75 }) => {
  const built = useMemo(() => {
    const k = new Kit();
    k.box("fac", 40, 44.4, 40, -20, 22.2, -20);
    k.box("fac", 34, 128, 34, -21, 44.4 + 64, -21);
    k.box("stone", 34.6, 1.2, 34.6, -21, 44.4 + 0.6, -21);
    for (let i = 0; i < 6; i++) k.box("stone", 0.9, 127.6, 0.9, -4, 44.4 + 63.8, -4 - i * 6.6);
    for (let i = 1; i < 6; i++) k.box("stone", 0.9, 127.6, 0.9, -4 - i * 6.6, 44.4 + 63.8, -4);
    const blocks = [[32, 70, -60, 3, 74], [-70, 3, 30, 70, 62], [66, 110, 66, 110, 96], [32, 66, 30, 66, 0]];
    for (const [x0, x1, z0, z1, h] of blocks) if (h > 0) k.box("fac", x1 - x0, h, z1 - z0, (x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    const pave = (x0, x1, z0, z1) => k.box("pave", x1 - x0, 0.16, z1 - z0, (x0 + x1) / 2, 0.08, (z0 + z1) / 2);
    pave(0, SW, -90, SW); pave(-90, 0, 0, SW);
    // the avenue's east pavement south of the crossing has the subway entrance's opening cut out of it
    pave(AVE[1], AVE[1] + 6, -90, XST[0]); pave(AVE[1], AVE[1] + 6, XST[1], SUBWAY.z - 2.3); pave(AVE[1], AVE[1] + 6, SUBWAY.z + 2.3, 90);
    pave(AVE[1], SUBWAY.x - 1.2, SUBWAY.z - 2.3, SUBWAY.z + 2.3); pave(SUBWAY.x + 1.2, AVE[1] + 6, SUBWAY.z - 2.3, SUBWAY.z + 2.3); pave(AVE[1] + 6, 90, XST[1], XST[1] + 6); pave(AVE[1] + 6, 66, XST[1] + 6, 66);
    pave(-90, 3, XST[1], XST[1] + 6); pave(3, AVE[0], XST[1], 90); pave(AVE[1] + 6, 90, 3, XST[0]);
    const kerbX = (x, z0, z1) => k.box("kerb", 0.22, 0.18, z1 - z0, x, 0.09, (z0 + z1) / 2);
    const kerbZ = (z, x0, x1) => k.box("kerb", x1 - x0, 0.18, 0.22, (x0 + x1) / 2, 0.09, z);
    kerbX(SW + 0.11, -90, SW); kerbZ(SW + 0.11, -90, SW);
    kerbX(AVE[1] - 0.11, -90, XST[0]); kerbX(AVE[1] - 0.11, XST[1], 90); kerbZ(XST[1] - 0.11, -90, AVE[0]); kerbZ(XST[1] - 0.11, AVE[1], 90);
    kerbX(AVE[0] + 0.11, XST[1], 90); kerbZ(XST[0] + 0.11, AVE[1], 90);
    for (let i = 0; i < 12; i++) k.box("paint", 0.55, 0.012, 3.6, AVE[0] + 0.8 + i * 1.45, 0.006, XST[0] - 2.4);
    for (let i = 0; i < 12; i++) k.box("paint", 0.55, 0.012, 3.6, AVE[0] + 0.8 + i * 1.45, 0.006, XST[1] + 2.4 - 0.2);
    for (let i = 0; i < 10; i++) k.box("paint", 3.6, 0.012, 0.55, AVE[0] - 2.4, 0.006, XST[0] + 0.9 + i * 1.4);
    for (let i = 0; i < 10; i++) k.box("paint", 3.6, 0.012, 0.55, AVE[1] + 2.2 - 0.2, 0.006, XST[0] + 0.9 + i * 1.4);
    for (const x of [14.7, 20.3]) for (let z = -88; z < XST[0] - 5; z += 9) k.box("paint", 0.14, 0.012, 3, x, 0.006, z);
    for (const x of [14.7, 20.3]) for (let z = XST[1] + 5; z < 88; z += 9) k.box("paint", 0.14, 0.012, 3, x, 0.006, z);
    for (let x = -88; x < AVE[0] - 5; x += 9) k.box("paint", 3, 0.012, 0.14, x, 0.006, 16.5);
    for (let x = AVE[1] + 6; x < 88; x += 9) k.box("paint", 3, 0.012, 0.14, x, 0.006, 16.5);
    k.box("paint", 17, 0.012, 0.4, (AVE[0] + AVE[1]) / 2, 0.006, XST[0] - 5.0);
    if (season === "dec") {   // snow on the kerb tops and banked along them (the ploughed line)
      const snowX = (x, z0, z1) => k.box("snow", 0.3, 0.06, z1 - z0, x, 0.2, (z0 + z1) / 2);
      const snowZ = (z, x0, x1) => k.box("snow", x1 - x0, 0.06, 0.3, (x0 + x1) / 2, 0.2, z);
      snowX(SW + 0.11, -90, SW - 0.2); snowZ(SW + 0.11, -90, SW - 0.2);
      snowX(AVE[1] - 0.11, -90, XST[0] - 0.2); snowX(AVE[1] - 0.11, XST[1] + 0.2, 90); snowZ(XST[1] - 0.11, -90, AVE[0] - 0.2); snowZ(XST[1] - 0.11, AVE[1] + 0.2, 90);
      k.box("snow", 0.27, 0.05, 31, 0.14, 43.6 + 0.58, -24.6); k.box("snow", 31, 0.05, 0.27, -24.6, 43.6 + 0.58, 0.14);   // the cornice
      k.box("snow", 34.6, 0.05, 34.6, -21, 45.03, -21);                                                                  // the setback coping
    }
    return k.build((x, y, z, nx, ny, nz) => [0, ny < -0.5 ? 0.55 : 0.6 + 0.4 * Math.min(1, y / 6)], { fac: 1 / 16, pave: 1 / 2.4, kerb: 1, paint: 1, stone: 1 / 4, snow: 1 / 1.6 });
  }, []);
  const dec = season === "dec";
  const mats = useMemo(() => ({
    fac: kitMat({ map: facadeTex(false, season), emissiveMap: facadeTex(true, season), emissive: "#FFFFFF", emissiveIntensity: lit, roughness: 0.35, metalness: 0.25 }),
    stone: kitMat({ color: "#5E6B80", roughness: 0.7 }),
    // ★ N (v5): real surfaces — the pavements are concrete pavers under a skin of trodden snow, granite kerbs, snow banks with real snow
    pave: dec ? pbr("concrete_pavement", { tile: 1, tint: "#D2D8E2", rough: 1, nScale: 1.2, env: 1 }) : kitMat({ map: paveTex(season), roughness: 0.45, metalness: 0.15 }),
    kerb: pbr("granite_tile", { tile: 1, tint: "#9AA2B0", nScale: 1.0 }),
    paint: kitMat({ color: dec ? "#AEB8C6" : "#D9E2EE", roughness: dec ? 0.7 : 0.35 }),
    snow: pbr("snow_02", { tile: 1, tint: "#EEF3FA", nScale: 0.9 }),
  }), []);
  // the street: asphalt with slush and tyre-packed snow (Poly Haven asphalt_snow), projected in world metres
  const ground = useMemo(() => (dec ? pbr("asphalt_snow", { world: true, tile: 2.8, tint: "#AEB6C4", wet: 0.2, nScale: 1.3 }) : (() => {
    const t = asphaltTex(season); t.repeat.set(40, 40);
    const r = asphaltRough(season); r.repeat.set(26, 26); r.colorSpace = THREE.NoColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.32, roughnessMap: r, metalness: 0.45, envMapIntensity: 0.8 });
  })()), []);
  return (
    <group>
      <mesh material={ground} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[240, 240]} /></mesh>
      {built.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}
    </group>
  );
};

// relief on 4 Times Square's base (piers, floor bands, the cornice)
const HostRelief = ({ season }) => {
  const built = useMemo(() => {
    const k = new Kit();
    const zs = [], xs = [];
    for (let z = -9.6; z > -40; z -= 3.3) zs.push(z);
    for (let x = -9.6; x > -40; x -= 3.3) xs.push(x);
    for (const z of zs) k.box("pier", 0.34, 38.2, 0.55, 0.16, 6.0 + 19.1, z);
    for (let y = 6.2; y < 44; y += 4.0) k.box("band", 0.26, 0.32, 31, 0.12, y, -24.6);
    for (const x of xs) k.box("pier", 0.55, 38.2, 0.34, x, 6.0 + 19.1, 0.16);
    for (let y = 6.2; y < 44; y += 4.0) k.box("band", 31, 0.32, 0.26, -24.6, y, 0.12);
    k.box("band", 0.9, 1.1, 31, 0.44, 43.6, -24.6); k.box("band", 31, 1.1, 0.9, -24.6, 43.6, 0.44);
    k.box("pier", 0.5, 0.9, 31, 0.24, 5.6, -24.6); k.box("pier", 31, 0.9, 0.5, -24.6, 5.6, 0.24);
    if (season === "dec") {
      for (let y = 6.2; y < 44; y += 4.0) { k.box("snow", 0.26, 0.04, 31, 0.12, y + 0.18, -24.6); k.box("snow", 31, 0.04, 0.26, -24.6, y + 0.18, 0.12); }
      k.box("snow", 0.5, 0.05, 31, 0.24, 6.08, -24.6); k.box("snow", 31, 0.05, 0.5, -24.6, 6.08, 0.24);
    }
    return k.build((x, y, z, nx, ny) => [0, ny < -0.5 ? 0.5 : 0.75 + 0.25 * Math.min(1, y / 40)], { pier: 1 / 4, band: 1 / 4, snow: 1 });
  }, []);
  const mats = useMemo(() => ({ pier: kitMat({ color: "#56637A", roughness: 0.6, metalness: 0.2 }), band: kitMat({ color: "#6E7C94", roughness: 0.5, metalness: 0.3 }), snow: kitMat({ color: "#EEF3FA", roughness: 0.85 }) }), []);
  return <>{built.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}</>;
};

// storefronts on the ground floors (generic shop words in plain type), awnings
const SHOPS = [["DELI", "#0E2A52", "#FFD9A0"], ["PHARMACY", "#0B4DA3", "#E8F2FF"], ["GIFTS", "#3A1E4E", "#FFE2C0"], ["PIZZA", "#0E2A52", "#FFC98A"], ["COFFEE", "#22324E", "#FFE0B0"], ["THEATRE TICKETS", "#0B2547", "#DDEBFF"]];
const shopTex = (i, lit) => canvasTex(`t46_shop${i}${lit ? "e" : "c"}`, 1024, 512, (c, w, h) => {
  const [word, band, glow] = SHOPS[i % SHOPS.length];
  c.fillStyle = lit ? "#000" : "#1A2232"; c.fillRect(0, 0, w, h);
  c.fillStyle = lit ? "#000" : band; c.fillRect(0, 0, w, 120);
  c.font = `800 ${word.length > 10 ? 64 : 84}px ${BODY}`; c.textAlign = "center"; c.fillStyle = lit ? "#F4F8FF" : "#DCE6F4";
  if ("letterSpacing" in c) c.letterSpacing = "6px"; c.fillText(word, w / 2, 92); if ("letterSpacing" in c) c.letterSpacing = "0px";
  const gx = 30, gy = 150, gw = w - 60, gh = h - 170;
  if (lit) {
    const g = c.createLinearGradient(0, gy, 0, gy + gh); g.addColorStop(0, glow); g.addColorStop(1, "#5A4A3A"); c.globalAlpha = 0.85; c.fillStyle = g; c.fillRect(gx, gy, gw, gh); c.globalAlpha = 1;
    for (let s = 0; s < 4; s++) { c.fillStyle = "rgba(40,30,20,0.55)"; c.fillRect(gx, gy + 70 + s * 70, gw, 8); for (let k = 0; k < 26; k++) { c.fillStyle = `hsla(${(rnd(i * 50 + s * 30 + k) * 360) | 0},45%,55%,0.7)`; c.fillRect(gx + 10 + k * 36, gy + 40 + s * 70, 22, 30); } }
    for (let k = 0; k < 6; k++) { c.fillStyle = "rgba(255,255,255,0.95)"; c.fillRect(gx + 40 + k * 160, gy + 8, 90, 8); }
  } else { c.fillStyle = "#0B1220"; c.fillRect(gx, gy, gw, gh); }
  c.fillStyle = lit ? "#000" : "#3A4558"; for (let k = 0; k <= 4; k++) c.fillRect(gx + (k * gw) / 4 - 6, gy, 12, gh);
  c.fillRect(gx, gy, gw, 10);
});
const FRONTS = [
  [0.05, -15, Math.PI / 2, 9, 0], [0.05, -26, Math.PI / 2, 9, 1], [0.05, -37, Math.PI / 2, 9, 2],
  [-15, 0.05, 0, 9, 3], [-26, 0.05, 0, 9, 4], [-37, 0.05, 0, 9, 5],
  [31.95, -4, -Math.PI / 2, 11, 5], [31.95, -16, -Math.PI / 2, 10, 0], [31.95, -28, -Math.PI / 2, 10, 4], [31.95, -40, -Math.PI / 2, 10, 1],
  [-4, 29.95, Math.PI, 11, 2], [-16, 29.95, Math.PI, 10, 3], [-28, 29.95, Math.PI, 10, 0], [-40, 29.95, Math.PI, 10, 4],
  [80, 65.95, Math.PI, 12, 1], [65.95, 80, -Math.PI / 2, 12, 3],
];
const Storefronts = ({ season }) => {
  const items = useMemo(() => FRONTS.map(([x, z, ry, w, i]) => ({ x, z, ry, w, m: new THREE.MeshStandardMaterial({ map: shopTex(i, false), emissiveMap: shopTex(i, true), emissive: "#FFFFFF", emissiveIntensity: 0.85, roughness: 0.4 }) })), []);
  const awning = useMemo(() => new THREE.MeshStandardMaterial({ color: "#14284C", roughness: 0.7 }), []);
  const snow = useMemo(() => new THREE.MeshStandardMaterial({ color: "#EEF3FA", roughness: 0.85 }), []);
  return (
    <group>
      {items.map((s, k) => (
        <group key={k} position={[s.x, 0, s.z]} rotation={[0, s.ry, 0]}>
          <mesh material={s.m} position={[0, 2.75, 0]}><planeGeometry args={[s.w, 4.6]} /></mesh>
          {k % 2 === 0 && <mesh material={awning} position={[0, 3.95, 0.55]} rotation={[0.35, 0, 0]}><boxGeometry args={[s.w * 0.9, 0.05, 1.2]} /></mesh>}
          {k % 2 === 0 && season === "dec" && <mesh material={snow} position={[0, 3.995, 0.56]} rotation={[0.35, 0, 0]}><boxGeometry args={[s.w * 0.88, 0.04, 1.14]} /></mesh>}
          <LightPool position={[0, 0.18, 1.6]} r={2.6} sx={s.w / 5.2} sz={0.6} color="#FFD9A8" opacity={0.12} />
        </group>
      ))}
    </group>
  );
};

// generic, wordless billboards on the neighbours (framed in steel, a light rail on top)
const BOARDS = [
  [32 - 0.35, 16, -14, 14, 18, -Math.PI / 2], [32 - 0.35, 40, -26, 16, 12, -Math.PI / 2], [32 - 0.35, 30, -6, 8, 30, -Math.PI / 2],
  [-20, 18, 30 - 0.35, 18, 14, Math.PI], [-46, 22, 30 - 0.35, 14, 20, Math.PI], [42, 22, 3 + 0.35, 14, 26, 0],
  [80, 30, 66 - 0.35, 18, 24, Math.PI], [66 - 0.35, 24, 84, 14, 20, -Math.PI / 2], [32 - 0.35, 60, -30, 20, 10, -Math.PI / 2],
  [0.4, 14, -18, 12, 14, Math.PI / 2], [-18, 14, 0.4, 12, 14, 0],
];
const Billboards = ({ season }) => {
  const items = useMemo(() => BOARDS.map((b, i) => ({ b, m: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: boardTex(i), emissiveIntensity: 0.85 }) })), []);
  const frame = useMemo(() => new THREE.MeshStandardMaterial({ color: "#222C3C", roughness: 0.5, metalness: 0.6 }), []);
  const lamp = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#DCEBFF", emissiveIntensity: 1.1 }), []);
  const snow = useMemo(() => new THREE.MeshStandardMaterial({ color: "#EEF3FA", roughness: 0.85 }), []);
  return (
    <group>
      {items.map(({ b: [x, y, z, w, h, ry], m }, i) => (
        <group key={i} position={[x, y, z]} rotation={[0, ry, 0]}>
          <mesh material={frame} position={[0, 0, -0.18]}><boxGeometry args={[w + 0.5, h + 0.5, 0.3]} /></mesh>
          {/* ★ v6 (Timur: "the two screens beside the round screen glitch"): the picture stood 1 cm in front of its steel frame's face
              (frame front at −0.03), which the depth buffer cannot separate at 60–90 m — the frame stitched through the picture as the
              camera moved (z-fighting). The picture now stands 8 cm proud of the frame. */}
          <mesh material={m} position={[0, 0, 0.05]}><planeGeometry args={[w, h]} /></mesh>
          <mesh material={lamp} position={[0, h / 2 + 0.4, 0.16]}><boxGeometry args={[w, 0.1, 0.1]} /></mesh>
          {season === "dec" && <mesh material={snow} position={[0, h / 2 + 0.28, -0.18]}><boxGeometry args={[w + 0.46, 0.05, 0.3]} /></mesh>}
        </group>
      ))}
    </group>
  );
};

// ══ STREET FURNITURE ═════════════════════════════════════════════════════════════════════════════════════════════════
// NYC street lights (a tapered steel pole on a cast base, a mast arm over the roadway, a cobra-head luminaire with a warm lens)
export const LAMPS = [[SW - 0.7, -14, 1, 0], [SW - 0.7, -36, 1, 0], [-14, SW - 0.7, 0, 1], [-36, SW - 0.7, 0, 1], [AVE[1] + 0.7, -10, -1, 0], [AVE[1] + 0.7, -32, -1, 0], [-12, XST[1] + 0.7, 0, -1], [AVE[1] + 0.7, XST[1] + 10, -1, 0]];   // (the plaza-corner lamp stood in front of the wrap in the wide dayT shot: left out)
// signal poles at the four corners: [x, z, arm dir x, arm dir z]
export const SIGS = [[SW - 0.5, XST[0] - 0.5, 0, 1], [AVE[1] + 0.5, XST[0] - 0.5, -1, 0], [AVE[1] + 0.5, XST[1] + 0.5, 0, -1], [SW - 0.5, XST[1] + 0.5, 1, 0]];
const Furniture = ({ season, armless = [] }) => {
  const g = useMemo(() => {
    const k = new Kit();
    const heads = [], lenses = [];
    const dec = season === "dec";
    for (const [x, z, dx, dz] of LAMPS) {
      k.add("pole", new THREE.CylinderGeometry(0.085, 0.15, 8.6, 16), [x, 4.3 + 0.16, z]);
      k.add("pole", new THREE.CylinderGeometry(0.26, 0.3, 0.9, 16), [x, 0.45 + 0.16, z]);
      k.add("pole", new THREE.CylinderGeometry(0.2, 0.26, 0.12, 16), [x, 0.96 + 0.16, z]);
      const L = 3.2, ax = x + dx * L / 2, az = z + dz * L / 2;
      k.add("pole", new THREE.CylinderGeometry(0.05, 0.06, L, 10), [ax, 8.62, az], [dz !== 0 ? Math.PI / 2 : 0, 0, dx !== 0 ? Math.PI / 2 : 0]);
      const hx = x + dx * (L + 0.25), hz = z + dz * (L + 0.25);
      const head = new THREE.SphereGeometry(0.42, 24, 12); head.scale(dx !== 0 ? 1.6 : 0.62, 0.32, dz !== 0 ? 1.6 : 0.62);
      k.add("pole", head, [hx, 8.6, hz]);
      lenses.push([hx, 8.5, hz, dx, dz]);
      heads.push([hx, 8.35, hz]);
      if (dec) { k.add("snow", new THREE.CylinderGeometry(0.055, 0.055, L, 10, 1, false, 0, Math.PI), [ax, 8.66, az], [dz !== 0 ? Math.PI / 2 : 0, 0, dx !== 0 ? Math.PI / 2 : 0]); const sc = new THREE.SphereGeometry(0.4, 20, 8, 0, Math.PI * 2, 0, 0.9); sc.scale(dx !== 0 ? 1.55 : 0.6, 0.3, dz !== 0 ? 1.55 : 0.6); k.add("snow", sc, [hx, 8.64, hz]); }
    }
    const sigHeads = [];
    SIGS.forEach(([x, z, dx, dz], si) => {
      if (armless.includes(si)) return; // left out for a station whose framing would put the pole or its heads in front of the wrap or at the frame edge
      k.add("pole", new THREE.CylinderGeometry(0.11, 0.15, 6.4, 16), [x, 3.2 + 0.16, z]);
      k.add("pole", new THREE.CylinderGeometry(0.24, 0.28, 0.5, 16), [x, 0.25 + 0.16, z]);
      const L = 6.5, ax = x + dx * L / 2, az = z + dz * L / 2;
      k.add("pole", new THREE.CylinderGeometry(0.07, 0.09, L, 10), [ax, 6.1, az], [dz !== 0 ? Math.PI / 2 : 0, 0, dx !== 0 ? Math.PI / 2 : 0]);
      // two signal heads hanging off the arm, and one on the pole (yellow-painted housings with visors)
      for (const s of [0.55, 0.95]) {
        const hx = x + dx * L * s, hz = z + dz * L * s;
        k.box("sig", dz !== 0 ? 0.4 : 0.34, 1.15, dz !== 0 ? 0.34 : 0.4, hx, 5.35, hz);
        sigHeads.push([hx - dz * 0, 5.75, hz, dx, dz]);
        if (dec) k.box("snow", dz !== 0 ? 0.4 : 0.34, 0.05, dz !== 0 ? 0.34 : 0.4, hx, 5.95, hz);
      }
      if (dec) k.add("snow", new THREE.CylinderGeometry(0.075, 0.075, L, 10, 1, false, 0, Math.PI), [ax, 6.13, az], [dz !== 0 ? Math.PI / 2 : 0, 0, dx !== 0 ? Math.PI / 2 : 0]);
    });
    return { geo: k.build(null), heads, lenses, sigHeads };
  }, [armless.join(",")]);
  const mats = useMemo(() => ({ pole: kitMat({ color: "#2E3846", roughness: 0.45, metalness: 0.65 }), sig: kitMat({ color: "#C9A227", roughness: 0.55, metalness: 0.3 }), snow: kitMat({ color: "#EEF3FA", roughness: 0.85 }) }), []);
  const lens = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFE2B8", emissiveIntensity: 2.0 }), []);
  const red = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FF4A2E", emissiveIntensity: 1.8 }), []);
  return (
    <group>
      {g.geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}
      {g.lenses.map(([x, y, z, dx, dz], i) => <mesh key={"l" + i} material={lens} position={[x, y, z]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><planeGeometry args={[dx !== 0 ? 0.95 : 0.36, dz !== 0 ? 0.95 : 0.36]} /></mesh>)}
      {g.heads.map((p, i) => <group key={i}><Glow position={p} size={2.2} color="#FFD9A8" opacity={0.5} /><LightPool position={[p[0], 0.18, p[2]]} r={4.2} color="#FFC98A" opacity={0.16} /></group>)}
      {g.sigHeads.map(([x, y, z, dx, dz], i) => <group key={"s" + i}>
        <mesh material={red} position={[x + dz * 0.21 * (dz > 0 ? 1 : -1) * 0, y, z]} userData={{ noShadow: true }}><sphereGeometry args={[0.11, 16, 10]} /></mesh>
        <Glow position={[x, y, z]} size={0.7} color="#FF6A4A" opacity={0.55} />
      </group>)}
    </group>
  );
};

// the subway entrance on the avenue's east pavement: a stair opening with the green-painted railing on three sides and the two green globe
// lamps on their posts at the mouth (the standard NYC kiosk-less entrance), steps going down into a lit passage
export const SUBWAY = { x: 28.9, z: 30.5, ry: 0 };   // the opening's centre; the mouth faces −z (toward the crossing)
const Subway = ({ season }) => {
  const g = useMemo(() => {
    const k = new Kit();
    const W = 2.2, L = 4.4;   // opening
    // railing: posts and two rails on the long sides and the back (≈ 1.05 m)
    for (const s of [-1, 1]) {
      for (let i = 0; i <= 6; i++) k.add("rail", new THREE.CylinderGeometry(0.035, 0.035, 1.05, 10), [s * (W / 2 + 0.05), 0.16 + 0.525, -L / 2 + (L * i) / 6]);
      for (const y of [0.55, 1.05]) k.add("rail", new THREE.CylinderGeometry(0.03, 0.03, L, 10), [s * (W / 2 + 0.05), 0.16 + y, 0], [Math.PI / 2, 0, 0]);
      for (let i = 0; i < 18; i++) k.add("rail", new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), [s * (W / 2 + 0.05), 0.16 + 0.8, -L / 2 + 0.12 + i * (L - 0.24) / 17]);
    }
    for (let i = 0; i <= 3; i++) k.add("rail", new THREE.CylinderGeometry(0.035, 0.035, 1.05, 10), [-W / 2 + (W * i) / 3, 0.16 + 0.525, L / 2 + 0.05]);
    for (const y of [0.55, 1.05]) k.add("rail", new THREE.CylinderGeometry(0.03, 0.03, W + 0.1, 10), [0, 0.16 + y, L / 2 + 0.05], [0, 0, Math.PI / 2]);
    // the globe posts at the mouth
    for (const s of [-1, 1]) { k.add("rail", new THREE.CylinderGeometry(0.06, 0.09, 2.3, 16), [s * (W / 2 + 0.05), 0.16 + 1.15, -L / 2]); k.add("rail", new THREE.CylinderGeometry(0.12, 0.08, 0.14, 16), [s * (W / 2 + 0.05), 0.16 + 2.35, -L / 2]); }
    // the stair mouth: the first steps (the rest drops into the dark passage)
    for (let i = 0; i < 2; i++) k.box("step", W - 0.02, 0.07, 0.32, 0, 0.12 - 0.075 * i, -L / 2 + 0.16 + i * 0.32);
    // the pavement kerb of the opening (granite)
    k.box("kerb", 0.16, 0.24, L + 0.2, -W / 2 - 0.05, 0.1, 0.1); k.box("kerb", 0.16, 0.24, L + 0.2, W / 2 + 0.05, 0.1, 0.1); k.box("kerb", W + 0.26, 0.24, 0.16, 0, 0.1, L / 2 + 0.07);
    if (season === "dec") { for (const s of [-1, 1]) k.add("snow", new THREE.CylinderGeometry(0.034, 0.034, L, 10, 1, false, 0, Math.PI), [s * (W / 2 + 0.05), 0.16 + 1.075, 0], [Math.PI / 2, 0, 0]); }
    return k.build(null, { step: 1, well: 1, kerb: 1 });
  }, []);
  const mats = useMemo(() => ({ rail: kitMat({ color: "#1F5A3A", roughness: 0.45, metalness: 0.5 }), step: kitMat({ color: "#6F7782", roughness: 0.75 }), well: kitMat({ color: "#3A4250", roughness: 0.8 }), kerb: kitMat({ color: "#8C96A6", roughness: 0.6 }), snow: kitMat({ color: "#EEF3FA", roughness: 0.85 }) }), []);
  const globe = useMemo(() => new THREE.MeshStandardMaterial({ color: "#0A2A14", emissive: "#5BE08A", emissiveIntensity: 1.25, roughness: 0.2 }), []);
  const hole = useMemo(() => new THREE.MeshBasicMaterial({ color: "#05080D" }), []);
  return (
    <group position={[SUBWAY.x, 0, SUBWAY.z]} rotation={[0, SUBWAY.ry, 0]}>
      {/* the opening: the stair drops into the dark passage (a black floor 1.2 cm over the street plane, below the pavement's top) */}
      <mesh material={hole} position={[0, 0.012, 0.32]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.38, 3.8]} /></mesh>
      {g.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}
      {[-1, 1].map((s) => <group key={s}>
        <mesh material={globe} position={[s * 1.15, 0.16 + 2.6, -2.2]} userData={{ noShadow: true }}><sphereGeometry args={[0.22, 48, 24]} /></mesh>
        <Glow position={[s * 1.15, 0.16 + 2.6, -2.2]} size={1.4} color="#7FF0A6" opacity={0.45} />
      </group>)}
      <LightPool position={[0, 0.18, -2.6]} r={1.8} color="#7FF0A6" opacity={0.08} />
    </group>
  );
};

// the Con Ed steam stack (orange-and-white striped chimney over a street vent) with steam rolling off it — more, and denser, in the cold
const stripeTex = () => canvasTex("t46_stripe", 128, 512, (c, w, h) => {
  for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#F2F2EE" : "#F06A1C"; c.fillRect(0, (i * h) / 8, w, h / 8); }
  c.fillStyle = "rgba(0,0,0,0.12)"; for (let i = 0; i < 400; i++) c.fillRect(rnd(i) * w, rnd(i + 3) * h, 2, 2);
});
const puffTex = () => canvasTex("t46_puff", 128, 128, (c, w, h) => {
  for (let k = 0; k < 7; k++) { const x = w * (0.3 + 0.4 * rnd(k)), y = h * (0.3 + 0.4 * rnd(k + 9)), r = w * (0.18 + 0.14 * rnd(k + 4));
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); }
});
export const STEAM_AT = [15.2, 0, 14.6];
const SteamStack = ({ f = 0, season }) => {
  const m = useMemo(() => ({ stripe: new THREE.MeshStandardMaterial({ map: stripeTex(), roughness: 0.6 }), cap: new THREE.MeshStandardMaterial({ color: "#2A2E36", roughness: 0.5, metalness: 0.5 }), puff: puffTex(), snow: new THREE.MeshStandardMaterial({ color: "#EEF3FA", roughness: 0.85 }) }), []);
  const dec = season === "dec", N = dec ? 18 : 12, CYC = dec ? 120 : 110;
  return (
    <group position={STEAM_AT}>
      <mesh material={m.cap} position={[0, 0.06, 0]}><cylinderGeometry args={[0.62, 0.66, 0.12, 48]} /></mesh>
      <mesh material={m.stripe} position={[0, 1.6, 0]}><cylinderGeometry args={[0.36, 0.4, 3.0, 48, 1, true]} /></mesh>
      <mesh material={m.cap} position={[0, 3.12, 0]}><cylinderGeometry args={[0.38, 0.38, 0.06, 48, 1, true]} /></mesh>
      {Array.from({ length: N }, (_, i) => {
        const t = (((f + (i * CYC) / N) % CYC) + CYC) % CYC / CYC;
        const y = 3.2 + (dec ? 5.2 : 3.6) * t, s = 1.0 + (dec ? 4.2 : 3.2) * t, op = (dec ? 0.5 : 0.36) * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - t * 0.4);
        const dx = 1.2 * t * t + 0.25 * Math.sin(i * 1.7 + t * 4), dz = 0.35 * Math.sin(i * 2.3 + t * 3);
        return <sprite key={i} position={[dx, y, dz]} scale={[s, s, s]}><spriteMaterial map={m.puff} color="#D4E2F6" transparent opacity={op} depthWrite={false} rotation={i * 1.3 + t * 0.8} /></sprite>;
      })}
      <MovingBlob p={[0, 0.012, 0]} w={1.6} d={1.6} k={0.45} />
    </group>
  );
};

// ══ WET STREET: the screen's light lying across the wet asphalt toward the lens (a reflection streak per light) ═════════════
const streakTex = () => canvasTex("t46_streak", 64, 512, (c, w, h) => {
  // canvas top = the far end (at the light's foot); bright there, fading toward the lens; soft sides; broken by wet-road texture
  for (let y = 0; y < h; y++) {
    const v = y / h, a = Math.pow(1 - v, 1.4) * (0.75 + 0.25 * Math.sin(v * 60) * Math.sin(v * 23));
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, `rgba(255,255,255,${Math.max(0, a)})`); g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g; c.fillRect(0, y, w, 1);
  }
});
// the long variant (a tall lit face seen from down the street): holds its light most of the way to the lens, broken by the road's sheen
const streakLongTex = () => canvasTex("t46_streak_long", 128, 512, (c, w, h) => {
  const img = c.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h, along = (0.35 + 0.65 * Math.pow(1 - v, 0.6)) * (0.78 + 0.22 * Math.sin(v * 71) * Math.sin(v * 29 + 1.3));
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1), edge = Math.pow(Math.sin(Math.PI * u), 1.6);
      // lengthwise streaking: the sheen breaks into bands along the lens direction, as on a wet road
      const band = 0.62 + 0.22 * Math.sin(u * 37.0 + 0.8) * Math.sin(u * 13.0) + 0.16 * Math.sin(u * 91.0 + v * 3.0);
      const a = Math.max(0, Math.min(1, edge * along * band));
      const o = (y * w + x) * 4; d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(a * 255);
    }
  }
  c.putImageData(img, 0, 0);
});
/** a reflection streak on the ground from a light's foot [x, z] toward the camera, `len` long, `wid` wide */
const Streak = ({ foot, len, wid, color, opacity, cam, long = false, reach = 0, ro = 0 }) => {
  const tex = useMemo(long ? streakLongTex : streakTex, [long]);
  const ref = React.useRef<THREE.Mesh>(null);
  // laid out from the camera as it stands when the frame is drawn (the rig has moved it by then), so the streak always runs at the lens
  const place = (c) => {
    const m = ref.current; if (!m) return;
    if (reach) {   // the wrap's own reflection: from its foot on the camera's side, most of the way to the lens
      const cd = Math.hypot(c[0] - AX[0], c[2] - AX[1]) || 1, wx = (c[0] - AX[0]) / cd, wz = (c[2] - AX[1]) / cd;
      foot = [AX[0] + wx * (R_LED + ro), AX[1] + wz * (R_LED + ro)]; len = (cd - R_LED - ro) * reach;
    }
    const dx = c[0] - foot[0], dz = c[2] - foot[1], d = Math.hypot(dx, dz) || 1, L = Math.max(0.01, Math.min(len, d * 0.95));
    const ux = dx / d, uz = dz / d;
    m.position.set(foot[0] + ux * L / 2, 0.02, foot[1] + uz * L / 2);
    m.rotation.set(-Math.PI / 2, 0, Math.atan2(ux, uz) + Math.PI);
    m.scale.set(wid, L, 1);
  };
  useFrame(({ camera }) => place([camera.position.x, camera.position.y, camera.position.z]), -2);
  return (
    <mesh ref={(m) => { ref.current = m; place(cam); }} renderOrder={3} userData={{ noShadow: true }}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} polygonOffset polygonOffsetFactor={-3} polygonOffsetUnits={-3} />
    </mesh>
  );
};
const WetStreaks = ({ season, reach }) => {
  const { camera } = useThree();
  const cam = [camera.position.x, camera.position.y, camera.position.z];
  const k = season === "dec" ? 0.45 : 1;
  // reach (wide street shots): the wrap's reflection starts at its foot on the camera's side and runs on toward the lens, as a tall lit
  // face's reflection does on a wet road; without it the near-wrap streaks keep their close-shot footprint
  return (
    <group>
      {/* the LED wrap: a broad blue band, and two narrower brighter cores */}
      <Streak foot={[AX[0] + 7, AX[1] + 7]} len={30} reach={reach} ro={0.4} wid={reach ? 12 : 12} color={reach ? "#4A8CE6" : "#3D7FD6"} opacity={(reach ? 1 : 0.42) * k} cam={cam} long={!!reach} />
      <Streak foot={[AX[0] + 6.5, AX[1] + 6.5]} len={26} reach={reach} ro={0.2} wid={4} color="#9CC4F5" opacity={(reach ? 0.75 : 0.3) * k} cam={cam} long={!!reach} />
      {LAMPS.map(([x, z, dx, dz], i) => <Streak key={i} foot={[x + dx * 3.45, z + dz * 3.45]} len={9} wid={1.1} color="#FFC98A" opacity={0.3 * k} cam={cam} />)}
      {BOARDS.slice(0, 6).map(([x, y, z, w], i) => <Streak key={"b" + i} foot={[x, z]} len={14} wid={w * 0.7} color="#5F8FD0" opacity={0.14 * k} cam={cam} />)}
    </group>
  );
};

// ══ THE WHOLE SET ════════════════════════════════════════════════════════════════════════════════════════════════════
// props: f, season ("jun" | "dec"), rows, content (the LED program), snowBox (December: the volume the flakes fall in, local coords)
// dawn (the `open` station): the June set (no snow, the street still wet from the night) at blue first light — a paler blue sky with a
// soft light low on the horizon behind the towers, fewer lit windows (dimmer emissive), the street lights still on
// cabs on the December streets (local coords; the avenue x 9–26 runs along z, the cross street z 9–24 along x)
const TAXIS_N = [[17.4, 38, Math.PI / 2], [12.6, 53, -Math.PI / 2], [22.2, 29.5, Math.PI / 2], [40, 12.8, 0], [55, 20.4, Math.PI], [12.4, -4, -Math.PI / 2]];
export const TowerSet = ({ f, season, rows, content, snowBox, fog, armless, reach, dawn = false, snowN }: any) => {
  const dec = season === "dec";
  useN46Invalidate();
  return (
    <group>
      <FogAt density={fog ?? (dec ? T46_FOG * 1.25 : T46_FOG)} />
      {dawn ? <Sky zenith="#0A2A5E" mid="#2D62A6" horizon="#A9C8EC" glowAt={0.5} />
        : <Sky zenith={dec ? "#020C1E" : "#020F24"} mid={dec ? "#07244B" : "#082A57"} horizon={dec ? "#35649F" : "#3F72B4"} />}
      <District season={season} lit={dawn ? 0.32 : 0.75} />
      <HostRelief season={season} />
      <Storefronts season={season} />
      <Billboards season={season} />
      <Furniture season={season} armless={armless} />
      <Subway season={season} />
      <SteamStack f={f} season={season} />
      <StreetStorey />
      <WrapFrame season={season} />
      <LedWrap f={f} season={season} rows={rows} content={content} gain={dec ? 1.2 : 1.3} />
      <WetStreaks season={season} reach={reach} />
      {/* ★ N (v5): snow through the WHOLE window, no one-frame pops (n46_snow): a dense near cloud along the crane path, a veil to the tower */}
      {dec && <Snow f={f} box={{ c: [47, 9, 54], s: [26, 20, 36] }} n={16000} size={0.07} fog={fog ?? T46_FOG * 1.25} />}
      {dec && <Snow f={f} box={{ c: [20, 21, 20], s: [52, 46, 52] }} n={24000} size={0.11} fog={fog ?? T46_FOG * 1.25} speed={0.9} />}
      {/* yellow cabs in the slush: on the avenue and the cross street (a dusting of snow on their roofs) */}
      {dec && TAXIS_N.map(([x, z, ry], i) => <Taxi key={i} position={[x, 0, z]} ry={ry} />)}
      {/* the screen's light on the street and the façades, the studio's warm spill on the corner plaza */}
      <pointLight position={[AX[0] + 13, 16, AX[1] + 13]} intensity={dec ? 55 : 65} distance={48} decay={1.4} color={dec ? "#6FA2EC" : "#5F9BEA"} />
      <pointLight position={[AX[0] + 5.6, 2.6, AX[1] + 5.6]} intensity={6} distance={12} decay={1.6} color="#FFD9A8" />
      <LightPool position={[AX[0] + 10, 0.03, AX[1] + 10]} r={12} sx={1.2} color="#4D8ED9" opacity={dec ? 0.22 : 0.3} />
      <LightPool position={[AX[0] + 7, 0.19, AX[1] + 7]} r={3.6} color="#FFD9A8" opacity={0.14} />
      <LightWash position={[31.6, 14, -2]} w={20} h={28} ry={-Math.PI / 2} color="#4D8ED9" opacity={0.18} />
      <LightWash position={[-2, 14, 29.6]} w={20} h={28} ry={Math.PI} color="#4D8ED9" opacity={0.18} />
      <ShadeLayer build={(s) => {
        s.floor("blob", [AX[0] + 1.2, 0.17, AX[1] + 1.2], 16.5, 16.5, 0, 0.42);
        s.edge([0.01, 0.17, -45], [0, 0, 1], [1, 0, 0], 90, 1.6, 0.45);
        s.edge([-45, 0.17, 0.01], [1, 0, 0], [0, 0, 1], 90, 1.6, 0.45);
        for (const [x, z] of LAMPS) s.floor("blob", [x, 0.17, z], 0.9, 0.9, 0, 0.5);
        SIGS.forEach(([x, z], si) => { if (!(armless ?? []).includes(si)) s.floor("blob", [x, 0.17, z], 0.8, 0.8, 0, 0.5); });
      }} />
    </group>
  );
};
