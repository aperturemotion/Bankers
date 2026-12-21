// @ts-nocheck
// ★ V45 v6 builder H (Timur: "make the building with the billboard a lot more detailed, a lot more interesting") — THE BRICK OFFICE /
//   APARTMENT BUILDING ACROSS THE STREET, carrying the SPCX LED board. All static (no light changes: everything at its final level).
//   · the facade: a real brick shell (Poly Haven brown_brick_02, colour + normal + roughness, ~0.65 m a tile) with every window a
//     real hole 0.34 m deep (an extruded shape: brick returns in the reveals); limestone trim (concrete_floor_worn_001 maps under a
//     pale stone tint): a base course, storey bands, a projecting sill and a flat lintel with a keystone at every window, a frieze,
//     dentils, a bed moulding, the cornice's corona and cap, a brick parapet with its coping; snow on every ledge;
//   · each window: painted timber frame (jambs, head, sill rail), a mullion and a transom, a thin pane of glass (physical, reflecting);
//     behind it a real ROOM (a box seen from inside: back wall, side walls, ceiling, floor, each a painted canvas of that room type:
//     an office with ceiling tiles and LED panels, a whiteboard and a pinboard; a flat with a framed print, a bookshelf, a floor-lamp
//     pool; a den lit by a television), lit warm / neutral or dark, in a scattered, uneven pattern; pendant lamps hang in the rooms
//     (3D), a few tall plants stand at the glass; venetian blinds (up, half, full, slats open or shut), curtains and sheers vary;
//   · through-wall AC sleeves under some sills, a few window AC units, two Juliet railings, a downpipe and wall vents;
//   · the board's real mounting: it stands 0.85 m off the wall on two steel columns with base plates, outriggers and knee braces,
//     a rear service catwalk (galvanised grating on brackets, toe boards, end guard rails) under it, and four flood lights on arms
//     over it, lit from the first frame.
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, canvasTex, rnd, Glow } from "./kit";
import { h46Tex, pbrMat } from "./h46_tex";
import { uvBox, uvPlane, slab } from "./h46_geo";

// ── the grid ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const WW = 1.4, WH = 1.9, D = 0.34;                  // opening, reveal depth
const RW = 2.3, RH = 2.96, RD = 3.6;                 // room box
const X0 = -23.5, X1 = 24.5, Y0 = 3.95, Y1 = 23.3;   // the brick shell
const colX = (c) => 0.5 + c * 2.4, rowY = (r) => 5.2 + r * 3.0;
const COLS = Array.from({ length: 19 }, (_, i) => i - 9), ROWS = [0, 1, 2, 3, 4, 5];

const MC = new Map();
const M = (k, mk) => { if (!MC.has(k)) MC.set(k, mk()); return MC.get(k); };
const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; };

// ── canvas paintings of the rooms (512², one per face and room type) ─────────────────────────────────────────────────
const noise = (c, w, h, n, seed, a, dark = "0,0,0", light = "255,255,255") => {
  for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${rnd(seed + i) > 0.5 ? light : dark},${a * (0.4 + rnd(seed + i * 3))})`; const s = 1 + rnd(seed + i * 5) * 4; c.fillRect(rnd(seed + i * 7) * w, rnd(seed + i * 11) * h, s, s); }
};
// a soft light pool: radial gradient
const pool = (c, x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const vign = (c, w, h, a) => { const g = c.createRadialGradient(w / 2, h * 0.35, w * 0.2, w / 2, h * 0.5, w * 0.85); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, w, h); };
// metres → px on a face of (fw × fh) metres drawn on 512²; y from the floor up
const F = (fw, fh) => ({ X: (m) => (m / fw) * 512, Y: (m) => (1 - m / fh) * 512, S: (m) => (m / fw) * 512, T: (m) => (m / fh) * 512 });

const BASE = { office: "#D8D6D0", home: "#CDB89C", den: "#6E6157" };
const backTex = (type) => canvasTex("h46b_back_" + type, 512, 512, (c, w, h) => {
  const { X, Y, S, T } = F(RW, RH);
  c.fillStyle = BASE[type]; c.fillRect(0, 0, w, h); noise(c, w, h, 900, 3, 0.03);
  // skirting
  c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, Y(0.1), w, T(0.1));
  if (type === "office") {
    // a whiteboard in an aluminium frame, marker scribbles, the tray; a wall clock; low grey cabinets
    c.fillStyle = "#8E9296"; c.fillRect(X(0.3) - 4, Y(2.05) - 4, S(1.25) + 8, T(0.95) + 8);
    c.fillStyle = "#F3F3F0"; c.fillRect(X(0.3), Y(2.05), S(1.25), T(0.95));
    c.strokeStyle = "rgba(30,60,140,0.55)"; c.lineWidth = 3;
    for (let k = 0; k < 5; k++) { c.beginPath(); const y = Y(1.9 - k * 0.15); c.moveTo(X(0.42), y); for (let x = 0.42; x < 0.42 + 0.5 + rnd(k) * 0.5; x += 0.04) c.lineTo(X(x), y + Math.sin(x * 60 + k) * 3); c.stroke(); }
    c.strokeStyle = "rgba(170,40,40,0.55)"; c.beginPath(); c.moveTo(X(1.1), Y(1.35)); c.lineTo(X(1.25), Y(1.75)); c.lineTo(X(1.4), Y(1.5)); c.stroke();
    c.fillStyle = "#7B7F84"; c.fillRect(X(0.3), Y(1.1), S(1.25), T(0.04));
    c.fillStyle = "#2B2B2B"; c.beginPath(); c.arc(X(1.9), Y(2.35), S(0.14), 0, 7); c.fill();
    c.fillStyle = "#F2F0EA"; c.beginPath(); c.arc(X(1.9), Y(2.35), S(0.12), 0, 7); c.fill();
    c.strokeStyle = "#222"; c.lineWidth = 3; c.beginPath(); c.moveTo(X(1.9), Y(2.35)); c.lineTo(X(1.9) + 10, Y(2.35) - 14); c.moveTo(X(1.9), Y(2.35)); c.lineTo(X(1.9) - 12, Y(2.35) + 3); c.stroke();
    c.fillStyle = "#6F747A"; c.fillRect(0, Y(0.75), w, T(0.65));
    c.fillStyle = "rgba(0,0,0,0.3)"; for (let x = 0; x < 2.3; x += 0.46) c.fillRect(X(x), Y(0.75), 2, T(0.65));
    c.fillStyle = "#4E5155"; c.fillRect(0, Y(0.77), w, T(0.03));
    pool(c, w / 2, 0, w * 0.7, "255,255,250", 0.25);
  } else if (type === "home") {
    // a big framed print, a bookshelf of spines, a floor lamp's pool of warm light, a picture-rail line
    c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(0, Y(2.55), w, 3);
    c.fillStyle = "#2B231D"; c.fillRect(X(0.35), Y(2.15), S(1.0), T(0.78));
    c.fillStyle = "#EEE8DC"; c.fillRect(X(0.39), Y(2.11), S(0.92), T(0.7));
    const P = [["#2F4B6E", 0.47, 2.0, 0.4, 0.35], ["#C4793A", 0.82, 1.95, 0.4, 0.5], ["#D9C9A0", 0.52, 1.62, 0.3, 0.2], ["#7A2E2A", 0.86, 1.62, 0.28, 0.12]];
    for (const [col, x, y, ww, hh] of P) { c.fillStyle = col; c.fillRect(X(x), Y(y), S(ww), T(hh)); }
    c.fillStyle = "#5A3F2A"; c.fillRect(X(1.55), Y(2.2), S(0.7), T(2.2));
    for (let s = 0; s < 5; s++) {
      const y0 = 0.1 + s * 0.42; c.fillStyle = "#3A281A"; c.fillRect(X(1.58), Y(y0 + 0.38), S(0.64), T(0.38));
      let x = 1.6; let i = 0; while (x < 2.18) { const bw = 0.025 + rnd(s * 50 + i) * 0.03, bh = 0.24 + rnd(s * 50 + i + 7) * 0.12; const cols = ["#7D2A24", "#2C4A6B", "#C9B48A", "#3E5A3A", "#D8D2C4", "#5A3A5E", "#A0602A"]; c.fillStyle = cols[Math.floor(rnd(s * 50 + i + 3) * cols.length)]; if (rnd(s * 9 + i) > 0.12) c.fillRect(X(x), Y(y0 + bh), S(bw), T(bh)); x += bw + 0.004; i++; }
      c.fillStyle = "#6B4D34"; c.fillRect(X(1.55), Y(y0), S(0.7), T(0.03));
    }
    pool(c, X(0.15), Y(1.7), S(1.1), "255,200,120", 0.55);
    pool(c, w / 2, 0, w * 0.8, "255,230,190", 0.3);
  } else {
    // the den: dark walls, a picture, the television's blue spill rising up the wall from below the sill line
    c.fillStyle = "#2A221D"; c.fillRect(X(0.7), Y(2.2), S(0.9), T(0.6));
    c.fillStyle = "#4A5A6A"; c.fillRect(X(0.74), Y(2.16), S(0.82), T(0.52));
    c.fillStyle = "#151515"; c.fillRect(X(0.45), Y(1.32), S(1.4), T(0.8));
    c.fillStyle = "#6E9BE0"; c.fillRect(X(0.48), Y(1.29), S(1.34), T(0.74));
    pool(c, X(1.15), Y(0.9), S(1.6), "120,160,255", 0.55);
    pool(c, X(2.1), Y(1.5), S(0.6), "255,170,90", 0.35);
  }
  vign(c, w, h, type === "den" ? 0.55 : 0.4);
});
const sideTex = (type) => canvasTex("h46b_side_" + type, 512, 512, (c, w, h) => {
  const { X, Y, S, T } = F(RD, RH);
  c.fillStyle = BASE[type]; c.fillRect(0, 0, w, h); noise(c, w, h, 900, 17, 0.03);
  c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, Y(0.1), w, T(0.1));
  if (type === "office") {
    c.fillStyle = "#A37B4E"; c.fillRect(X(1.3), Y(2.0), S(1.0), T(0.7)); c.strokeStyle = "#5A5A5A"; c.lineWidth = 4; c.strokeRect(X(1.3), Y(2.0), S(1.0), T(0.7));
    for (let i = 0; i < 9; i++) { c.fillStyle = ["#FFFFFF", "#F6E27A", "#BFE0F7", "#F7C9D0"][i % 4]; c.fillRect(X(1.36 + rnd(i) * 0.8), Y(1.95 - rnd(i + 9) * 0.45), S(0.12), T(0.15)); }
    c.fillStyle = "#6F747A"; c.fillRect(0, Y(0.75), w, T(0.65));
  } else if (type === "home") {
    for (let i = 0; i < 3; i++) { c.fillStyle = "#2B231D"; c.fillRect(X(0.9 + i * 0.55), Y(1.9 + (i % 2) * 0.12), S(0.4), T(0.5)); c.fillStyle = ["#A9B7A0", "#D9B38C", "#8FA6BF"][i]; c.fillRect(X(0.93 + i * 0.55), Y(1.87 + (i % 2) * 0.12), S(0.34), T(0.44)); }
    pool(c, X(0.5), Y(1.7), S(1.2), "255,200,120", 0.3);
  } else {
    pool(c, X(1.6), Y(0.8), S(1.4), "120,160,255", 0.35);
  }
  vign(c, w, h, type === "den" ? 0.55 : 0.35);
});
const ceilTex = (type) => canvasTex("h46b_ceil_" + type, 512, 512, (c, w, h) => {
  if (type === "office") {
    c.fillStyle = "#E4E2DC"; c.fillRect(0, 0, w, h); noise(c, w, h, 1500, 31, 0.04);
    const s = (0.6 / RW) * 512; c.fillStyle = "rgba(90,90,85,0.45)";
    for (let x = 0; x < w; x += s) c.fillRect(x, 0, 2, h); for (let y = 0; y < h; y += (0.6 / RD) * 512) c.fillRect(0, y, w, 2);
    for (const y of [0.3, 0.68]) { pool(c, w / 2, y * h, 160, "255,255,245", 0.55); c.fillStyle = "#8E8E8A"; c.fillRect(w / 2 - s / 2 - 3, y * h - 0.6 / RD * 256 - 3, s + 6, (0.6 / RD) * 512 + 6); c.fillStyle = "#FFFFFF"; c.fillRect(w / 2 - s / 2, y * h - 0.6 / RD * 256, s, (0.6 / RD) * 512); }
    c.fillStyle = "#BDBDB8"; c.beginPath(); c.arc(w * 0.2, h * 0.5, 7, 0, 7); c.fill();
  } else if (type === "home") {
    c.fillStyle = "#E6DCCB"; c.fillRect(0, 0, w, h); noise(c, w, h, 1200, 37, 0.03);
    pool(c, w / 2, h / 2, w * 0.55, "255,225,170", 0.55);
    c.strokeStyle = "rgba(0,0,0,0.16)"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.strokeStyle = "rgba(0,0,0,0.12)"; c.lineWidth = 3; c.beginPath(); c.arc(w / 2, h / 2, 40, 0, 7); c.stroke();
  } else {
    c.fillStyle = "#4C443D"; c.fillRect(0, 0, w, h); noise(c, w, h, 900, 41, 0.03);
    pool(c, w / 2, h * 0.75, w * 0.7, "110,150,240", 0.35);
  }
  vign(c, w, h, 0.35);
});
const floorTex = (type) => canvasTex("h46b_floor_" + type, 512, 512, (c, w, h) => {
  if (type === "home") {
    c.fillStyle = "#7A5638"; c.fillRect(0, 0, w, h);
    for (let x = 0, i = 0; x < w; x += 38, i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,220,170" : "40,20,10"},${0.05 + rnd(i * 3) * 0.1})`; c.fillRect(x, 0, 38, h); c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(x, 0, 2, h); }
    c.fillStyle = "#8C3A2E"; c.fillRect(w * 0.2, h * 0.25, w * 0.6, h * 0.45);
  } else {
    c.fillStyle = type === "office" ? "#5E646C" : "#3A3330"; c.fillRect(0, 0, w, h); noise(c, w, h, 4000, 43, 0.08);
  }
  vign(c, w, h, 0.5);
});
const NONE = new THREE.MeshBasicMaterial({ visible: false });
// lit rooms are drawn without the scene's navy haze (a lit window punches through the dawn haze; the haze would grey it to the facade's tone)
const roomMats = (type, lit) => M("room_" + type + lit, () => {
  const b = (map) => new THREE.MeshBasicMaterial({ map, color: "#ffffff", side: THREE.BackSide, fog: !lit });
  const side = b(sideTex(type));
  return [side, side, b(ceilTex(type)), b(floorTex(type)), NONE, b(backTex(type))];
});

// ── venetian blind slats, curtain folds, AC grilles ─────────────────────────────────────────────────────────────────
const slatAlpha = (open) => rep(canvasTex("h46b_slat_" + open, 64, 256, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 8; k++) { c.fillStyle = "#fff"; c.fillRect(0, k * 32 + (open ? 9 : 1), w, open ? 21 : 30); }
}));
const slatMap = () => rep(canvasTex("h46b_slatmap", 64, 256, (c, w, h) => {
  for (let k = 0; k < 8; k++) { const g = c.createLinearGradient(0, k * 32, 0, k * 32 + 32); g.addColorStop(0, "#9A9A96"); g.addColorStop(0.35, "#F2F1EC"); g.addColorStop(0.8, "#D9D8D2"); g.addColorStop(1, "#77766F"); c.fillStyle = g; c.fillRect(0, k * 32, w, 32); }
}));
const foldMap = (seed) => canvasTex("h46b_fold" + seed, 256, 64, (c, w, h) => {
  for (let x = 0; x < w; x++) { const v = 0.72 + 0.28 * Math.sin(x / (9 + seed) + Math.sin(x / 23) * 1.5); const k = Math.round(255 * v); c.fillStyle = `rgb(${k},${k},${k})`; c.fillRect(x, 0, 1, h); }
});
const grille = () => rep(canvasTex("h46b_grille", 256, 256, (c, w, h) => {
  c.fillStyle = "#C9C6BE"; c.fillRect(0, 0, w, h);
  for (let y = 18; y < h - 14; y += 10) { c.fillStyle = "#4A4A46"; c.fillRect(14, y, w - 28, 4); c.fillStyle = "#F0EEE8"; c.fillRect(14, y + 4, w - 28, 2); }
  c.strokeStyle = "#8A8780"; c.lineWidth = 6; c.strokeRect(5, 5, w - 10, h - 10);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0.6, "rgba(80,60,40,0)"); g.addColorStop(1, "rgba(80,60,40,0.3)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
}));
const grating = () => rep(canvasTex("h46b_grating", 128, 128, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h); c.fillStyle = "#fff";
  for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 4, h); for (let y = 0; y < h; y += 32) c.fillRect(0, y, w, 3);
}));

const mats = () => ({
  brick: M("brick", () => pbrMat("brown_brick_02", [1, 1], { color: "#C7B3A2", normalScale: 1.5 }, "bldgBrick")),
  lime: M("lime", () => pbrMat("concrete_floor_worn_001", [1, 1], { color: new THREE.Color(2.2, 2.05, 1.8), normalScale: 0.9 }, "bldgLime")),
  frame: M("frame", () => std("#E4E0D6", 0.5, 0.0)),
  glass: M("glass", () => new THREE.MeshPhysicalMaterial({ color: "#8FA2B6", transparent: true, opacity: 0.1, roughness: 0.04, metalness: 0.0, envMapIntensity: 0.7, depthWrite: false })),
  iron: M("iron", () => pbrMat("rusty_painted_metal", [1, 1], { color: "#1C1E21", noMap: true, metalness: 0.5, normalScale: 0.5 }, "bldgIron")),
  galv: M("galv", () => pbrMat("rusty_painted_metal", [1, 1], { color: "#9AA0A6", noMap: true, metalness: 0.75, roughness: 0.55, normalScale: 0.4 }, "bldgGalv")),
  steel: M("steel", () => pbrMat("rusty_painted_metal", [1, 1], { color: "#3C4248", noMap: true, metalness: 0.55, normalScale: 0.6 }, "bldgSteel")),
  gratingM: M("grating", () => new THREE.MeshStandardMaterial({ color: "#A3A8AD", metalness: 0.7, roughness: 0.5, alphaMap: grating(), alphaTest: 0.5, side: THREE.DoubleSide })),
  ac: M("ac", () => std("#D4D0C6", 0.55, 0.2)),
  acFront: M("acf", () => std("#ffffff", 0.6, 0.3, { map: grille() })),
  snow: M("snow", () => pbrMat("snow_02", [1, 1], { color: "#EEF3FB", normalScale: 0.9 }, "bldgSnow")),
  // lit / dark furnishings
  blindLit: M("blindLit", () => new THREE.MeshBasicMaterial({ fog: false, color: "#E9C892", map: slatMap(), alphaMap: slatAlpha(true), alphaTest: 0.5, side: THREE.DoubleSide })),
  blindLitShut: M("blindLitS", () => new THREE.MeshBasicMaterial({ fog: false, color: "#D9B47C", map: slatMap(), alphaMap: slatAlpha(false), alphaTest: 0.5, side: THREE.DoubleSide })),
  blindDark: M("blindDark", () => new THREE.MeshStandardMaterial({ color: "#B9BEC6", map: slatMap(), alphaMap: slatAlpha(true), alphaTest: 0.5, roughness: 0.6, side: THREE.DoubleSide })),
  blindDarkShut: M("blindDarkS", () => new THREE.MeshStandardMaterial({ color: "#AEB3BB", map: slatMap(), alphaMap: slatAlpha(false), alphaTest: 0.5, roughness: 0.6, side: THREE.DoubleSide })),
  rail: M("brail", () => std("#D8D6D0", 0.5, 0.3)),
  curtLit: M("curtLit", () => new THREE.MeshBasicMaterial({ fog: false, color: "#B9784A", map: foldMap(0), side: THREE.DoubleSide })),
  curtLit2: M("curtLit2", () => new THREE.MeshBasicMaterial({ fog: false, color: "#8C9A7A", map: foldMap(3), side: THREE.DoubleSide })),
  curtDark: M("curtDark", () => new THREE.MeshStandardMaterial({ color: "#3E4656", map: foldMap(1), roughness: 0.95, side: THREE.DoubleSide })),
  sheerLit: M("sheerLit", () => new THREE.MeshBasicMaterial({ fog: false, color: "#FFE6C0", map: foldMap(5), transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide })),
  sheerDark: M("sheerDark", () => new THREE.MeshStandardMaterial({ color: "#C8CED8", map: foldMap(5), transparent: true, opacity: 0.55, roughness: 0.9, depthWrite: false, side: THREE.DoubleSide })),
  lampLit: M("lampLit", () => new THREE.MeshBasicMaterial({ fog: false, color: "#FFF4DC" })),
  lampWarm: M("lampWarm", () => new THREE.MeshBasicMaterial({ fog: false, color: "#FFD9A0" })),
  shadeLit: M("shadeLit", () => new THREE.MeshBasicMaterial({ fog: false, color: "#E8B878", side: THREE.DoubleSide })),
  lampOff: M("lampOff", () => new THREE.MeshBasicMaterial({ color: "#20242A" })),
  silh: M("silh", () => new THREE.MeshBasicMaterial({ color: "#1A1511" })),
  silhGreen: M("silhG", () => new THREE.MeshBasicMaterial({ color: "#1C2516" })),
  cable: M("cable", () => new THREE.MeshBasicMaterial({ color: "#2A2622" })),
  lens: M("lens", () => new THREE.MeshBasicMaterial({ color: "#FFF6E6", toneMapped: false })),
});

// ── instancing helper: items [{ p, s?, r?, c? }] ───────────────────────────────────────────────────────────────────
const inst = (geo, mat, items) => {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, items.length));
  m.count = items.length;
  const o = new THREE.Object3D();
  items.forEach((it, i) => {
    o.position.set(it.p[0], it.p[1], it.p[2]); o.rotation.set(...(it.r || [0, 0, 0])); o.scale.set(...(it.s || [1, 1, 1])); o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
    if (it.c) m.setColorAt(i, new THREE.Color(it.c[0], it.c[1], it.c[2]));
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.frustumCulled = false; m.userData.noShadow = true;
  return m;
};

// ── which windows exist, and what is behind each (deterministic; the ones the camera frames beside the board are set by hand) ──
//   type: office | home | den; lit: 0 dark, else a brightness; dress: none | up | half | full | fullShut | curt | sheer
const HAND = {
  "-1,1": { type: "office", lit: 1.15, dress: "half" }, "0,1": { type: "home", lit: 0, dress: "curt" }, "1,1": { type: "home", lit: 1.2, dress: "sheer", plant: true },
  "-1,4": { type: "home", lit: 0, dress: "fullShut" }, "0,4": { type: "home", lit: 1.25, dress: "curt", plant: true }, "1,4": { type: "office", lit: 0, dress: "up" },
  "-1,5": { type: "office", lit: 1.05, dress: "up" }, "0,5": { type: "den", lit: 1.1, dress: "half" }, "1,5": { type: "home", lit: 0, dress: "sheer" },
  "-1,0": { type: "home", lit: 0, dress: "half" }, "0,0": { type: "office", lit: 1.1, dress: "full" }, "1,0": { type: "home", lit: 1.15, dress: "curt" },
  "-2,1": { type: "home", lit: 0, dress: "none" }, "2,1": { type: "office", lit: 0, dress: "half" }, "-2,4": { type: "office", lit: 1.1, dress: "half" }, "2,4": { type: "den", lit: 1.0, dress: "none" },
};
export const windowsOf = (B) => {
  const out = [];
  for (const c of COLS) for (const r of ROWS) {
    const x = colX(c), y = rowY(r);
    if (Math.abs(x - B.x) < B.w / 2 + 0.9 && Math.abs(y - B.y) < B.h / 2 + 1.1) continue;
    const k = c * 13 + r * 7 + 101, h = HAND[`${c},${r}`];
    const type = h?.type ?? (r <= 1 || rnd(k) > 0.55 ? (rnd(k + 1) > 0.25 ? "office" : "den") : rnd(k + 2) > 0.2 ? "home" : "den");
    const lit = h ? h.lit : rnd(k + 3) > 0.58 ? 0.85 + rnd(k + 4) * 0.4 : 0;
    const d = rnd(k + 5);
    const dress = h?.dress ?? (type === "office" ? (d < 0.3 ? "up" : d < 0.6 ? "half" : d < 0.8 ? "full" : "fullShut") : (d < 0.2 ? "none" : d < 0.45 ? "curt" : d < 0.7 ? "sheer" : d < 0.85 ? "half" : "fullShut"));
    out.push({ c, r, x, y, type, lit, dress, plant: h?.plant ?? (type === "home" && lit > 0 && rnd(k + 6) > 0.6 && dress !== "fullShut"), k });
  }
  return out;
};

// ── the brick shell with real openings ──────────────────────────────────────────────────────────────────────────────
const shellGeo = (wins, tile) => {
  const s = new THREE.Shape(); s.moveTo(X0, Y0); s.lineTo(X1, Y0); s.lineTo(X1, Y1); s.lineTo(X0, Y1); s.lineTo(X0, Y0);
  for (const w of wins) { const p = new THREE.Path(), a = w.x - WW / 2, b = w.x + WW / 2, lo = w.y - WH / 2, hi = w.y + WH / 2; p.moveTo(a, lo); p.lineTo(a, hi); p.lineTo(b, hi); p.lineTo(b, lo); p.lineTo(a, lo); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: false, curveSegments: 1 });
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile); uv.needsUpdate = true;
  return g;
};

// ── a flood light on its arm (arm from the board's top frame out over the face, the head tilted back down at the screen) ──
const Flood = ({ x, y, zw, zo, m, dec }) => (
  <group position={[x, y, 0]}>
    <mesh geometry={uvBox(0.08, 0.08, zo - zw, 1)} material={m.steel} position={[0, 0, (zw + zo) / 2]} />
    <mesh material={m.steel} position={[0, -0.1, zo - 0.02]}><boxGeometry args={[0.05, 0.2, 0.05]} /></mesh>
    <group position={[0, -0.22, zo]} rotation={[2.45, 0, 0]}>
      <mesh geometry={slab(0.42, 0.3, 0.14, 0.02)} material={m.iron} />
      {Array.from({ length: 6 }, (_, i) => <mesh key={i} material={m.iron} position={[-0.175 + i * 0.07, 0, -0.1]}><boxGeometry args={[0.012, 0.26, 0.06]} /></mesh>)}
      <mesh material={m.lens} position={[0, 0, 0.0705]}><planeGeometry args={[0.36, 0.24]} /></mesh>
      <Glow position={[0, 0, 0.16]} size={0.9} color="#FFE9C8" opacity={0.5} />
    </group>
    {dec && <mesh geometry={slab(0.1, zo - zw, 0.03, 0.012)} material={m.snow} position={[0, 0.05, (zw + zo) / 2]} rotation={[-Math.PI / 2, 0, 0]} />}
  </group>
);

export const FarBuilding = ({ FZ, B, boardMaterial, dec = true, groundMat }) => {
  const m = mats();
  const wins = useMemo(() => windowsOf(B), []);
  const objs = useMemo(() => {
    const o = [];
    // the shell
    const shell = new THREE.Mesh(shellGeo(wins, 0.65), m.brick); shell.position.set(0, 0, FZ - D); shell.userData.noShadow = true; o.push(shell);
    // ── trim: sills, lintels, keystones (instanced limestone), the snow on sills
    const sills = wins.map((w) => ({ p: [w.x, w.y - WH / 2 - 0.055, FZ + 0.04] }));
    o.push(inst(uvBox(1.74, 0.11, 0.3, 1.2), m.lime, sills));
    o.push(inst(uvBox(1.82, 0.32, 0.08, 1.2), m.lime, wins.map((w) => ({ p: [w.x, w.y + WH / 2 + 0.16, FZ + 0.04] }))));
    o.push(inst(uvBox(0.24, 0.36, 0.12, 1.2), m.lime, wins.map((w) => ({ p: [w.x, w.y + WH / 2 + 0.18, FZ + 0.06] }))));
    if (dec) {
      o.push(inst(slab(1.7, 0.2, 0.035, 0.015), m.snow, wins.map((w) => ({ p: [w.x, w.y - WH / 2 + 0.012, FZ + 0.1], r: [-Math.PI / 2, 0, 0] }))));
      o.push(inst(slab(1.78, 0.06, 0.025, 0.01), m.snow, wins.map((w) => ({ p: [w.x, w.y + WH / 2 + 0.33, FZ + 0.045], r: [-Math.PI / 2, 0, 0] }))));
    }
    // ── the window joinery: jambs, head, bottom rail, mullion, transom (painted timber), then the glass
    const zf = FZ - 0.22;
    o.push(inst(new THREE.BoxGeometry(0.08, WH, 0.12), m.frame, wins.flatMap((w) => [{ p: [w.x - WW / 2 + 0.04, w.y, zf] }, { p: [w.x + WW / 2 - 0.04, w.y, zf] }])));
    o.push(inst(new THREE.BoxGeometry(WW - 0.16, 0.08, 0.12), m.frame, wins.flatMap((w) => [{ p: [w.x, w.y + WH / 2 - 0.04, zf] }, { p: [w.x, w.y - WH / 2 + 0.05, zf], s: [1, 1.3, 1.1] }])));
    o.push(inst(new THREE.BoxGeometry(0.06, WH - 0.16, 0.09), m.frame, wins.map((w) => ({ p: [w.x, w.y, zf + 0.005] }))));
    o.push(inst(new THREE.BoxGeometry(WW - 0.16, 0.055, 0.09), m.frame, wins.map((w) => ({ p: [w.x, w.y + 0.42, zf + 0.005] }))));
    o.push(inst(new THREE.PlaneGeometry(WW - 0.1, WH - 0.1), m.glass, wins.map((w) => ({ p: [w.x, w.y, zf - 0.01] }))));
    // ── the rooms (one instanced box per type; lit ones in their light's colour, dark ones nearly black and cool)
    const roomGeo = new THREE.BoxGeometry(RW, RH, RD);
    for (const type of ["office", "home", "den"]) for (const litK of [true, false]) {
      const list = wins.filter((w) => w.type === type && (w.lit > 0) === litK).map((w) => {
        const warm = type === "office" ? [1.0, 0.9, 0.72] : type === "home" ? [1.0, 0.66, 0.36] : [0.75, 0.75, 1.0];
        const c = w.lit > 0 ? warm.map((v) => v * w.lit * 1.15) : [0.012, 0.016, 0.024].map((v) => v * (0.8 + rnd(w.k + 9) * 0.6));
        return { p: [w.x, w.y - 1.75 + RH / 2, FZ - D - RD / 2 - 0.002], c };
      });
      if (list.length) o.push(inst(roomGeo, roomMats(type, litK), list));
    }
    // ── lamps in the rooms: office linear pendants, home drum pendants (lit or off), plants at the glass
    const ceil = (w) => w.y - 1.75 + RH;
    const offices = wins.filter((w) => w.type === "office"), homes = wins.filter((w) => w.type === "home");
    const zr = FZ - D - 1.5;
    o.push(inst(new THREE.BoxGeometry(1.3, 0.05, 0.16), m.lampLit, offices.filter((w) => w.lit > 0).map((w) => ({ p: [w.x, ceil(w) - 0.55, zr] }))));
    o.push(inst(new THREE.BoxGeometry(1.3, 0.05, 0.16), m.lampOff, offices.filter((w) => !(w.lit > 0)).map((w) => ({ p: [w.x, ceil(w) - 0.55, zr] }))));
    o.push(inst(new THREE.BoxGeometry(1.34, 0.035, 0.18), m.iron, offices.map((w) => ({ p: [w.x, ceil(w) - 0.515, zr] }))));
    o.push(inst(new THREE.CylinderGeometry(0.004, 0.004, 0.53, 4), m.cable, offices.flatMap((w) => [{ p: [w.x - 0.5, ceil(w) - 0.25, zr] }, { p: [w.x + 0.5, ceil(w) - 0.25, zr] }])));
    const drum = new THREE.CylinderGeometry(0.24, 0.27, 0.26, 32, 1, true);
    o.push(inst(drum, m.shadeLit, homes.filter((w) => w.lit > 0).map((w) => ({ p: [w.x + 0.2, ceil(w) - 0.75, zr - 0.3] }))));
    o.push(inst(drum, m.lampOff, homes.filter((w) => !(w.lit > 0)).map((w) => ({ p: [w.x + 0.2, ceil(w) - 0.75, zr - 0.3] }))));
    o.push(inst(new THREE.CircleGeometry(0.25, 32), m.lampWarm, homes.filter((w) => w.lit > 0).map((w) => ({ p: [w.x + 0.2, ceil(w) - 0.86, zr - 0.3], r: [Math.PI / 2, 0, 0] }))));
    o.push(inst(new THREE.CylinderGeometry(0.004, 0.004, 0.62, 4), m.cable, homes.map((w) => ({ p: [w.x + 0.2, ceil(w) - 0.31, zr - 0.3] }))));
    // ── a few silhouettes against lit rooms: a tall filing cabinet / a shelf unit against the side wall
    o.push(inst(new THREE.BoxGeometry(0.5, 1.9, 0.6), m.silh, wins.filter((w) => w.lit > 0 && w.type === "office" && rnd(w.k + 21) > 0.5).map((w) => ({ p: [w.x + RW / 2 - 0.3, w.y - 1.75 + 0.95, FZ - D - 1.2] }))));
    // ── the stone bands, the base course, the cornice (with dentils), the parapet coping, snow on top of each
    const L = X1 - X0 + 0.3, cx = (X0 + X1) / 2;
    const band = (y, h, d, z) => { const me = new THREE.Mesh(uvBox(L, h, d, 1.5), m.lime); me.position.set(cx, y, z); return me; };
    for (const r of [0, 1, 2, 3, 4]) { o.push(band(rowY(r) + 1.5, 0.24, 0.14, FZ + 0.05)); }
    o.push(band(Y0 + 0.2, 0.4, 0.24, FZ + 0.08));
    o.push(band(21.7, 0.32, 0.1, FZ + 0.03));
    o.push(inst(uvBox(0.12, 0.15, 0.16, 1), m.lime, Array.from({ length: Math.floor(L / 0.3) }, (_, i) => ({ p: [X0 + 0.1 + i * 0.3, 21.935, FZ + 0.08] }))));
    o.push(band(22.07, 0.12, 0.48, FZ + 0.2));
    o.push(band(22.27, 0.28, 0.84, FZ + 0.38));
    o.push(band(22.45, 0.08, 0.92, FZ + 0.42));
    o.push(band(23.38, 0.16, 0.5, FZ - 0.05));
    if (dec) {
      for (const r of [0, 1, 2, 3, 4]) { const s = new THREE.Mesh(slab(L, 0.16, 0.03, 0.012), m.snow); s.position.set(cx, rowY(r) + 1.62 + 0.012, FZ + 0.08); s.rotation.x = -Math.PI / 2; o.push(s); }
      const s1 = new THREE.Mesh(slab(L, 0.85, 0.06, 0.025), m.snow); s1.position.set(cx, 22.5, FZ + 0.42); s1.rotation.x = -Math.PI / 2; o.push(s1);
      const s2 = new THREE.Mesh(slab(L, 0.22, 0.04, 0.015), m.snow); s2.position.set(cx, Y0 + 0.415, FZ + 0.12); s2.rotation.x = -Math.PI / 2; o.push(s2);
    }
    return o;
  }, []);

  // ── blinds / curtains / sheers per window (React meshes; materials and geometries shared) ──
  const dress = wins.map((w) => {
    const zb = FZ - D + 0.04, lit = w.lit > 0, key = `${w.c},${w.r}`;
    const top = w.y + WH / 2 - 0.02, iw = WW - 0.04;
    const out = [];
    if (["up", "half", "full", "fullShut"].includes(w.dress)) {
      const drop = { up: 0.12, half: 0.85, full: WH - 0.06, fullShut: WH - 0.06 }[w.dress];
      const mat = w.dress === "fullShut" ? (lit ? m.blindLitShut : m.blindDarkShut) : lit ? m.blindLit : m.blindDark;
      out.push(<mesh key={key + "b"} geometry={uvPlane(iw, drop, 0.4)} material={w.dress === "up" ? (lit ? m.blindLitShut : m.blindDarkShut) : mat} position={[w.x, top - drop / 2, zb]} />);
      out.push(<mesh key={key + "h"} material={m.rail} position={[w.x, top + 0.01, zb]}><boxGeometry args={[iw, 0.05, 0.05]} /></mesh>);
      out.push(<mesh key={key + "w"} material={m.rail} position={[w.x, top - drop - 0.01, zb]}><boxGeometry args={[iw, 0.025, 0.035]} /></mesh>);
    } else if (w.dress === "curt" || w.dress === "sheer") {
      const cm = lit ? (rnd(w.k + 30) > 0.5 ? m.curtLit : m.curtLit2) : m.curtDark;
      const pw = 0.3 + rnd(w.k + 31) * 0.15;
      for (const s of [-1, 1]) out.push(<mesh key={key + "c" + s} material={cm} position={[w.x + s * (iw / 2 - pw / 2 + 0.06), w.y - 0.06, zb - 0.02]}><planeGeometry args={[pw, WH + 0.1]} /></mesh>);
      if (w.dress === "sheer") out.push(<mesh key={key + "s"} material={lit ? m.sheerLit : m.sheerDark} position={[w.x, w.y - 0.04, zb]}><planeGeometry args={[iw, WH - 0.02]} /></mesh>);
      out.push(<mesh key={key + "r"} material={m.iron} position={[w.x, top + 0.04, zb - 0.02]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, iw + 0.3, 8]} /></mesh>);
    }
    return out;
  });

  // ── AC: through-wall sleeves under some sills, window units in a few lower sashes (never on the hand-set windows by the board)
  //   (the sleeves sit in the brick pier to the right of their window, clear of bands, sills and the downpipe's pier)
  const sleeves = wins.filter((w) => !HAND[`${w.c},${w.r}`] && w.c !== 2 && w.c !== 9 && rnd(w.k + 40) > 0.8).concat(wins.filter((w) => `${w.c},${w.r}` === "-1,1" || `${w.c},${w.r}` === "-1,5"));
  const units = wins.filter((w) => !HAND[`${w.c},${w.r}`] && !sleeves.includes(w) && rnd(w.k + 41) > 0.86 && w.dress !== "sheer");
  const rails = wins.filter((w) => !HAND[`${w.c},${w.r}`] && w.r === 5 && rnd(w.k + 42) > 0.6);

  // ── the board's mounting (in the board group's frame: x, y about the board centre, z from the wall face)
  const zb0 = 0.85, zbd = 0.32, zf = zb0 + zbd;   // cabinet back, depth, front
  const hw = B.w / 2 + 0.18, hh = B.h / 2 + 0.18;
  const cw = -hh - 0.12;                             // catwalk floor level
  // two real spot lights from the flood bar down onto the screen's frame and the brick around it (static, on from the first frame)
  const spots = useMemo(() => [-1.4, 1.4].flatMap((x) => {
    const l = new THREE.SpotLight("#FFE6C4", 30, 9, 0.75, 0.6, 2); l.position.set(x, hh + 0.1, zf + 1.05); l.target.position.set(x * 1.3, -hh, zf - 0.6); l.castShadow = false;
    return [l, l.target];
  }), []);
  return (
    <group>
      {/* the ground floor's stone and the roof edge behind the parapet */}
      <mesh geometry={uvBox(48, Y0, 3, 1.5)} material={groundMat} position={[0.5, Y0 / 2, FZ - 1.5]} />
      {objs.map((ob, i) => <primitive key={i} object={ob} />)}
      {dress}
      {sleeves.map((w) => (
        <group key={"sl" + w.c + w.r} position={[w.x + 1.2, w.y - 0.55, FZ]}>
          <mesh geometry={slab(0.7, 0.44, 0.14, 0.01)} material={m.ac} position={[0, 0, 0.05]} />
          <mesh material={m.acFront} position={[0, 0, 0.121]}><planeGeometry args={[0.64, 0.38]} /></mesh>
          {dec && <mesh geometry={slab(0.68, 0.12, 0.025, 0.01)} material={m.snow} position={[0, 0.232, 0.06]} rotation={[-Math.PI / 2, 0, 0]} />}
          <mesh material={m.iron} position={[0, -0.25, 0.08]}><boxGeometry args={[0.5, 0.03, 0.06]} /></mesh>
        </group>
      ))}
      {units.map((w) => (
        <group key={"un" + w.c + w.r} position={[w.x - 0.33, w.y - WH / 2 + 0.22, FZ - 0.08]}>
          <mesh geometry={slab(0.62, 0.4, 0.6, 0.02)} material={m.ac} />
          <mesh material={m.acFront} position={[0, 0, 0.302]}><planeGeometry args={[0.56, 0.34]} /></mesh>
          {dec && <mesh geometry={slab(0.6, 0.4, 0.04, 0.015)} material={m.snow} position={[0, 0.215, 0.12]} rotation={[-Math.PI / 2, 0, 0]} />}
          {[-0.25, 0.25].map((x) => <mesh key={x} material={m.iron} position={[x, -0.24, 0.2]} rotation={[0.7, 0, 0]}><boxGeometry args={[0.03, 0.03, 0.3]} /></mesh>)}
        </group>
      ))}
      {rails.map((w) => (
        <group key={"jr" + w.c + w.r} position={[w.x, w.y - WH / 2, FZ + 0.16]}>
          {[0.02, 0.86].map((y) => <mesh key={y} material={m.iron} position={[0, y, 0]}><boxGeometry args={[1.56, 0.035, 0.035]} /></mesh>)}
          {Array.from({ length: 13 }, (_, i) => <mesh key={i} material={m.iron} position={[-0.72 + i * 0.12, 0.44, 0]}><boxGeometry args={[0.016, 0.84, 0.016]} /></mesh>)}
          {[-0.78, 0.78].map((x) => <mesh key={x} material={m.iron} position={[x, 0.44, -0.08]}><boxGeometry args={[0.03, 0.86, 0.16]} /></mesh>)}
        </group>
      ))}
      {/* a cast-iron downpipe with its hopper head and brackets, at the right of the board bay */}
      <group position={[6.5, 0, FZ + 0.12]}>
        <mesh material={m.iron} position={[0, 12.6, 0]}><cylinderGeometry args={[0.065, 0.065, 17.4, 20]} /></mesh>
        <mesh material={m.iron} position={[0, 21.4, 0.02]}><boxGeometry args={[0.32, 0.3, 0.24]} /></mesh>
        {[5, 8, 11, 14, 17, 20].map((y) => <mesh key={y} material={m.iron} position={[0, y, -0.06]}><boxGeometry args={[0.16, 0.05, 0.12]} /></mesh>)}
      </group>
      {/* ── the LED board and its steel ── */}
      <group position={[B.x, B.y, FZ]}>
        {/* the cabinet: a black steel box with a bezel, the screen on its face */}
        <mesh geometry={slab(B.w + 0.36, B.h + 0.36, zbd, 0.03)} material={m.iron} position={[0, 0, zb0 + zbd / 2]} />
        <mesh material={boardMaterial} position={[0, 0, zf + 0.006]}><planeGeometry args={[B.w, B.h]} /></mesh>
        {/* the bezel lips */}
        {[[0, hh - 0.04, B.w + 0.36, 0.08], [0, -hh + 0.04, B.w + 0.36, 0.08], [hw - 0.04, 0, 0.08, B.h + 0.36], [-hw + 0.04, 0, 0.08, B.h + 0.36]].map(([x, y, w, h], i) => <mesh key={i} material={m.steel} position={[x, y, zf + 0.02]}><boxGeometry args={[w, h, 0.04]} /></mesh>)}
        {/* two steel columns (W sections: web + flanges) between wall and cabinet, base plates and anchor bolts */}
        {[-1.7, 1.7].map((x) => (
          <group key={x} position={[x, 0, 0.42]}>
            <mesh geometry={uvBox(0.02, B.h + 0.5, 0.24, 1)} material={m.steel} />
            {[-0.12, 0.12].map((z) => <mesh key={z} geometry={uvBox(0.2, B.h + 0.5, 0.02, 1)} material={m.steel} position={[0, 0, z]} />)}
            {[-1, 1].map((s) => <group key={s} position={[0, s * (B.h / 2 + 0.2), 0]}>
              {/* outrigger to the wall, base plate on the brick */}
              <mesh geometry={uvBox(0.16, 0.2, 0.42, 1)} material={m.steel} position={[0, 0, -0.21]} />
              <mesh geometry={uvBox(0.42, 0.42, 0.025, 1)} material={m.steel} position={[0, 0, -0.41]} />
              {[[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].map(([bx, by], i) => <mesh key={i} material={m.galv} position={[bx, by, -0.39]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.018, 0.018, 0.04, 6]} /></mesh>)}
            </group>)}
          </group>
        ))}
        {/* cross bracing between the columns */}
        {[1, -1].map((s) => <mesh key={s} geometry={uvBox(0.05, Math.hypot(3.4, B.h) , 0.05, 1)} material={m.steel} position={[0, 0, 0.42]} rotation={[0, 0, s * Math.atan2(3.4, B.h)]} />)}
        {/* the rear service catwalk: brackets off the wall, galvanised grating, toe boards, end guard rails */}
        {[-2.6, -0.9, 0.9, 2.6].map((x) => (
          <group key={x} position={[x, cw, 0]}>
            <mesh geometry={uvBox(0.06, 0.1, 1.25, 1)} material={m.steel} position={[0, -0.06, 0.63]} />
            <mesh geometry={uvBox(0.05, 0.95, 0.05, 1)} material={m.steel} position={[0, -0.24, 0.46]} rotation={[1.18, 0, 0]} />
            <mesh geometry={uvBox(0.2, 0.5, 0.02, 1)} material={m.steel} position={[0, -0.22, 0.01]} />
          </group>
        ))}
        <mesh material={m.gratingM} position={[0, cw, 0.63]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[B.w + 1.1, 1.24]} /></mesh>
        {[[0, 1.25], [0, 0.03]].map(([x, z], i) => <mesh key={i} geometry={uvBox(B.w + 1.1, 0.1, 0.02, 1)} material={m.galv} position={[x, cw + 0.05, z]} />)}
        {[-1, 1].map((s) => <group key={s} position={[s * (B.w / 2 + 0.53), cw, 0.63]}>
          <mesh geometry={uvBox(0.02, 0.1, 1.24, 1)} material={m.galv} position={[0, 0.05, 0]} />
          {[-0.55, 0.55].map((z) => <mesh key={z} material={m.galv} position={[0, 0.55, z]}><cylinderGeometry args={[0.022, 0.022, 1.1, 10]} /></mesh>)}
          {[0.55, 1.08].map((y) => <mesh key={y} material={m.galv} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.02, 0.02, 1.14, 10]} /></mesh>)}
        </group>)}
        {dec && <mesh geometry={slab(B.w + 1.0, 0.3, 0.03, 0.012)} material={m.snow} position={[0, cw + 0.015, 1.06]} rotation={[-Math.PI / 2, 0, 0]} />}
        {/* conduit from the cabinet into the wall */}
        <mesh material={m.galv} position={[hw - 0.3, -hh - 0.02, zb0 / 2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.03, 0.03, zb0, 10]} /></mesh>
        {/* snow on the cabinet's top */}
        {dec && <mesh geometry={slab(B.w + 0.3, zbd + 0.02, 0.06, 0.025)} material={m.snow} position={[0, hh + 0.03, zb0 + zbd / 2]} rotation={[-Math.PI / 2, 0, 0]} />}
        {/* the four flood lights on arms off the top frame, aimed back down at the screen; lit from the first frame */}
        {[-2.1, -0.7, 0.7, 2.1].map((x) => <Flood key={x} x={x} y={hh + 0.28} zw={zb0} zo={zf + 1.05} m={m} dec={dec} />)}
        {spots.map((o, i) => <primitive key={"sp" + i} object={o} />)}
        {[-1.4, 1.4].map((x) => <mesh key={x} geometry={uvBox(0.1, 0.36, 0.1, 1)} material={m.steel} position={[x * 1.5, hh + 0.14, zb0 + 0.05]} />)}
        <mesh geometry={uvBox(4.6, 0.08, 0.08, 1)} material={m.steel} position={[0, hh + 0.28, zb0 + 0.04]} />
      </group>
    </group>
  );
};
