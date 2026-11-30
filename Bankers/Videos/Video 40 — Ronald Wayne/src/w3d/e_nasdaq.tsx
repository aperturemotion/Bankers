// @ts-nocheck
// ★ V40 builder E — THE NASDAQ MARKETSITE TOWER, Times Square, at night (station `cost`). CLAUDE.md landmark rule: the real building —
//   the seven-storey curved LED cylinder that wraps the corner of 4 Times Square (Broadway at 43rd Street), its screen running from the
//   second storey to the roof, the street-level MarketSite studio behind curved glass, and the tower of 4 Times Square rising over it
//   into the fog. Around it: the avenue and the cross street (asphalt, kerbs, wide sidewalks, zebra crossings, dashed lane lines), NYC
//   street lights and signal poles, and the neighbouring blocks with their own (generic, wordless) LED billboards, all closing in blue fog.
//   Metres; ground y 0; the host block occupies x < 0, z < 0; the cylinder's axis stands just inside that corner at AX.
//   The LED wrap is built as six horizontal bands of real LED modules (e_led.ts lamp grid, the house face Figtree as its type); each band
//   can ROLL from its idle picture to its line (a texture with the two rows stacked, scrolled up through the band — the way such a sign
//   changes copy), so the copy lands on its spoken word without redrawing a texture:
//     NASDAQ (static) · NOV 27, 2026 · APPLE · RECORD CLOSE · $5.2 TRILLION · a slow crawl "TIMES SQUARE · NEW YORK" at the foot.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { rnd, Glow, clamp01 } from "./kit";
import { Kit, kitMat, srgbTex, flatTex } from "./bld_kit";
import { ledPanel } from "./e_led";
import { BODY } from "./fonts3d";
import { LightPool, LightWash } from "./e_fx";
import { ShadeLayer } from "./e_shade";
import { Taxi, TAXIS, SteamStack, Storefronts, HostRelief, PictureAds } from "./e_times";

export const AX = [-1.5, -1.5];            // the cylinder's axis (x, z)
export const R_LED = 7.5;                  // the screen's radius
export const LED_Y0 = 7.0, LED_Y1 = 43.0;  // the screen from the top of the street storey to the roof (seven storeys)
const PHI0 = (-79.5 * Math.PI) / 180, PHIL = (249 * Math.PI) / 180;   // the arc outside the host block (three's cylinder angle; front = 45°)
const TILE_DEG = 124;                      // one copy of the artwork spans 124° of the wrap (repeated round it, like the real screen's runs)
const REP = 249 / TILE_DEG;
// the bands (bottom → top): [y0, y1, id]
export const BANDS = [
  [7.25, 9.15, "crawl"],
  [9.55, 18.55, "trillion"],
  [18.95, 23.55, "record"],
  [23.95, 33.05, "apple"],
  [33.45, 38.55, "date"],
  [38.95, 42.8, "nasdaq"],
];
export const bandY = (id) => { const b = BANDS.find((q) => q[2] === id); return (b[0] + b[1]) / 2; };
const PXM = 1024 / ((TILE_DEG * Math.PI / 180) * R_LED);   // texture px per metre round the wrap (≈ 63)

// ── the LED artwork ──────────────────────────────────────────────────────────────────────────────────────────────────────
// the idle picture: slow Bankers-blue light ribbons (the screen's own ambient loop, wordless)
const ribbons = (o, w, h, seed) => {
  const g = o.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#041A3C"); g.addColorStop(1, "#0A3A7E"); o.fillStyle = g; o.fillRect(0, 0, w, h);
  for (let k = 0; k < 7; k++) {
    const a = 0.25 + 0.5 * rnd(seed + k), ph = rnd(seed + 3 * k) * 6.28, fr = 1.2 + rnd(seed + 7 * k) * 1.6, th = h * (0.06 + 0.1 * rnd(seed + 9 * k));
    const col = k % 3 === 0 ? "rgba(179,206,239," : k % 3 === 1 ? "rgba(77,142,217," : "rgba(127,180,242,";
    for (let x = 0; x <= w; x += 4) {
      const y = h * (0.5 + 0.36 * a * Math.sin((x / w) * Math.PI * 2 * fr + ph));
      const gg = o.createLinearGradient(0, y - th, 0, y + th); gg.addColorStop(0, col + "0)"); gg.addColorStop(0.5, col + (0.22 + 0.25 * rnd(seed + k * 13)) + ")"); gg.addColorStop(1, col + "0)");
      o.fillStyle = gg; o.fillRect(x, y - th, 4, th * 2);
    }
  }
};
const plate = (o, w, h, a = "#062B63", b = "#0B4FA8") => { const g = o.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); o.fillStyle = g; o.fillRect(0, 0, w, h); };
const FIT = 0.5;   // the copy spans at most half a tile (62° of the wrap), so it reads whole from the front
const type = (o, s, x, y, px, color = "#FFFFFF", w = 800, track = 0.02) => {
  o.font = `${w} ${px}px ${BODY}`; if ("letterSpacing" in o) o.letterSpacing = `${px * track}px`;
  const mw = o.measureText(s).width, lim = o.canvas.width * FIT; if (mw > lim) { px = px * lim / mw; o.font = `${w} ${px}px ${BODY}`; } o.fillStyle = color; o.textAlign = "center"; o.textBaseline = "alphabetic";
  if ("letterSpacing" in o) o.letterSpacing = `${px * track}px`; o.fillText(s, x, y); if ("letterSpacing" in o) o.letterSpacing = "0px";
};
const ART = {
  nasdaq: (o, w, h) => { plate(o, w, h, "#03204A", "#08397A"); type(o, "NASDAQ", w / 2, h * 0.73, h * 0.62, "#FFFFFF", 800, 0.14); },
  date: (o, w, h) => { plate(o, w, h, "#062B63", "#0A4594"); type(o, "NOV 27, 2026", w / 2, h * 0.74, h * 0.6, "#FFFFFF", 800, 0.06); },
  apple: (o, w, h) => { plate(o, w, h, "#05275C", "#0B4DA3"); type(o, "APPLE", w / 2, h * 0.79, h * 0.66, "#FFFFFF", 800, 0.08); },
  record: (o, w, h) => { plate(o, w, h, "#0B4DA3", "#062B63"); type(o, "RECORD CLOSE", w / 2, h * 0.74, h * 0.58, "#CFE2FA", 800, 0.08); },
  trillion: (o, w, h) => {
    plate(o, w, h, "#05275C", "#0A3F88");
    type(o, "$5.2", w / 2, h * 0.6, h * 0.56, "#FFFFFF", 800, 0.02);
    type(o, "TRILLION", w / 2, h * 0.9, h * 0.25, "#B3CEEF", 800, 0.2);
  },
};
const CRAWL = "NASDAQ MARKETSITE   •   TIMES SQUARE   •   ";
// a band texture: rows stacked [idle above, copy below] (2 rows) or one row; drawn as LED modules; repeats round the wrap
const bandTex = (id, hM) => {
  const w = 1024, rh = Math.round(hM * PXM), two = id !== "nasdaq" && id !== "crawl";
  const h = two ? rh * 2 : rh;
  const t = srgbTex(`e_ndq_${id}`, w, h, (c) => {
    if (id === "crawl") {
      ledPanel(c, 0, 0, w, rh, (o, ww, hh) => { plate(o, ww, hh, "#031A3E", "#062B63"); o.font = `700 ${hh * 0.6}px ${BODY}`; o.fillStyle = "#B3CEEF"; o.textAlign = "left"; o.textBaseline = "alphabetic";
        // rev 1: a whole number of copies per tile (the tile repeats round the wrap — a partial copy left a seam: "TIM|NASDAQ")
        const n = Math.max(1, Math.round(ww / o.measureText(CRAWL).width)), px = hh * 0.6 * ww / (n * o.measureText(CRAWL).width); o.font = `700 ${px}px ${BODY}`;
        for (let k = 0; k < n; k++) o.fillText(CRAWL, (k * ww) / n, hh * 0.5 + px * 0.36); }, { p: 3, dot: 3, seams: 4 });
      return;
    }
    if (!two) { ledPanel(c, 0, 0, w, rh, (o, ww, hh) => ART[id](o, ww, hh), { p: 3, dot: 3, seams: 4 }); return; }
    ledPanel(c, 0, 0, w, rh, (o, ww, hh) => ribbons(o, ww, hh, id.length * 17 + 5), { p: 3, dot: 3, seams: 4 });
    ledPanel(c, 0, rh, w, rh, (o, ww, hh) => ART[id](o, ww, hh), { p: 3, dot: 3, seams: 4 });
  });
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(REP, two ? 0.5 : 1);
  // the copy's centre (texture u 0.5 of a tile) sits on the wrap's front (geometry u 0.5): 0.5·REP + offset ≡ 0.5
  t.offset.set(((0.5 - 0.5 * REP) % 1 + 1) % 1, two ? 0.5 : 0);
  return { t, two };
};

// ── the host building's facade: a glass-and-stone grid, sparse lit offices (tiling 16 m × 16 m: 4 floors × 5 bays) ────────────────
const facadeTex = (lit) => srgbTex(`e_ndq_fac_${lit ? "e" : "c"}`, 512, 512, (c, w, h) => {
  const fl = 4, bays = 5, fh = h / fl, bw = w / bays;
  c.fillStyle = lit ? "#000000" : "#3A4659"; c.fillRect(0, 0, w, h);   // the stone grid
  for (let j = 0; j < fl; j++) for (let i = 0; i < bays; i++) {
    const x = i * bw + 7, y = j * fh + 18, ww = bw - 14, hh = fh - 32, k = j * 7 + i * 3;
    if (lit) {
      const on = rnd(k + 41) < 0.2, warm = rnd(k + 5) < 0.4;
      c.fillStyle = on ? (warm ? "rgba(255,206,150,0.85)" : "rgba(190,215,250,0.75)") : "rgba(20,40,80,0.35)"; c.fillRect(x, y, ww, hh);
      if (on) { c.fillStyle = "rgba(0,0,0,0.5)"; for (let m = 1; m < 3; m++) c.fillRect(x + (ww * m) / 3 - 1, y, 2, hh); }
    } else {
      const g = c.createLinearGradient(x, y, x + ww, y + hh); g.addColorStop(0, "#1A2E4C"); g.addColorStop(1, "#0D1A30"); c.fillStyle = g; c.fillRect(x, y, ww, hh);
      c.fillStyle = "#2E3C52"; for (let m = 1; m < 3; m++) c.fillRect(x + (ww * m) / 3 - 1.5, y, 3, hh);   // mullions
      c.fillStyle = "#56647A"; c.fillRect(x - 7, y + hh + 6, ww + 14, 4);                                    // the spandrel's sill
    }
  }
});
// a generic, wordless billboard: soft colour fields in the blue family with one warm accent (Times Square's walls of light, never a brand)
const boardTex = (i) => srgbTex(`e_ndq_bb${i}`, 256, 384, (c, w, h) => {
  const hues = [["#0A3F88", "#4D8ED9"], ["#062B63", "#7FB4F2"], ["#0B2547", "#2E6FC4"], ["#0B4DA3", "#B3CEEF"], ["#1B3A66", "#5F86C0"]];
  const [a, b] = hues[i % hues.length];
  const g = c.createLinearGradient(0, 0, w * rnd(i + 3), h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 5; k++) { const rg = c.createRadialGradient(w * rnd(i * 9 + k), h * rnd(i * 5 + k), 0, w * rnd(i * 9 + k), h * rnd(i * 5 + k), w * (0.2 + 0.4 * rnd(i + k)));
    rg.addColorStop(0, k === 2 && i % 2 ? "rgba(255,196,130,0.55)" : "rgba(220,236,255,0.45)"); rg.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = rg; c.fillRect(0, 0, w, h); }
});
// the street-level studio seen through the curved glass: a lit room with rows of blue screens over desks and warm ceiling lights
const studioTex = () => srgbTex("e_ndq_studio", 1024, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#3B4F6E"); g.addColorStop(0.55, "#1C2C46"); g.addColorStop(1, "#0F1A2C"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { const x = i * (w / 24) + 8; c.fillStyle = "rgba(255,226,180,0.9)"; c.fillRect(x, 8, w / 24 - 16, 7); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 30; i++) {
    const x = i * (w / 30) + 4, y = 92 + r * 58, ww = w / 30 - 8;
    const sg = c.createLinearGradient(x, y, x, y + 34); sg.addColorStop(0, "#9CC6FA"); sg.addColorStop(1, "#2D6BC2"); c.fillStyle = sg; c.fillRect(x, y, ww, 34);
    c.fillStyle = "#0A1220"; c.fillRect(x + ww / 2 - 2, y + 34, 4, 10);
  }
  c.fillStyle = "#3A2C22"; c.fillRect(0, 196, w, 16); c.fillStyle = "#5C4636"; c.fillRect(0, 196, w, 3);   // the desk run
});
const signTex = () => srgbTex("e_ndq_sign", 2048, 128, (c, w, h) => {
  c.fillStyle = "#0B1526"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#EAF2FF"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "10px";
  // rev 1: each copy fits its half of the band with air either side (they ran into each other: "MARKETSITENASDAQ")
  let px = h * 0.56; c.font = `700 ${px}px ${BODY}`; while (c.measureText("NASDAQ MARKETSITE").width > w * 0.36 && px > 20) { px -= 2; c.font = `700 ${px}px ${BODY}`; }
  for (let k = 0; k < 2; k++) c.fillText("NASDAQ MARKETSITE", w * (0.25 + 0.5 * k), h * 0.5 + px * 0.36);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const asphaltTex = () => srgbTex("e_ndq_asph", 512, 512, (c, w, h) => {
  c.fillStyle = "#1E2632"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const v = 20 + rnd(i) * 40; c.fillStyle = `rgba(${v},${v + 6},${v + 16},${0.25 + rnd(i + 9) * 0.35})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1.6, 1.6); }
  for (let k = 0; k < 6; k++) { c.strokeStyle = "rgba(8,12,20,0.35)"; c.lineWidth = 1.5; c.beginPath(); let x = rnd(k + 70) * w, y = rnd(k + 80) * h; c.moveTo(x, y); for (let s = 0; s < 8; s++) { x += (rnd(k * 9 + s) - 0.5) * 70; y += (rnd(k * 5 + s) - 0.3) * 60; c.lineTo(x, y); } c.stroke(); }
});
const paveTex = () => srgbTex("e_ndq_pave", 512, 512, (c, w, h) => {
  c.fillStyle = "#5B6573"; c.fillRect(0, 0, w, h);
  const n = 4, s = w / n;   // 1.5 m flags
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = rnd(i * 7 + j * 13); c.fillStyle = `rgb(${84 + v * 18},${92 + v * 18},${104 + v * 18})`; c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); }
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(30,36,48,${0.08 + rnd(i) * 0.12})`; c.fillRect(rnd(i + 3) * w, rnd(i + 4) * h, 1.5, 1.5); }
});

// ── the scene's fog: a 40-m tower needs a thinner haze than a room (the default 0.03 left the wrap 70 % fog at 36 m); it still closes every
//    distance (60 m: 51 %, 100 m: 86 %, 140 m: 98 %). Only while the camera is at this station (the fog is rebuilt by World3D every frame).
export const NDQ_FOG = 0.011;
// high over the square the haze thickens (the crane comes down OUT of it, and the exit rises back INTO it): + HIGH_FOG from 45 m to 95 m up
export const HIGH_FOG = 0.032;
export const FogAt = ({ origin, density, extra = 0, reach = 260 }) => {
  const { scene, camera } = useThree();
  useFrame(() => {
    if (!scene.fog) return;
    const p = camera.position, d = Math.hypot(p.x - origin[0], p.z - origin[2]);
    const u = Math.max(0, Math.min(1, (p.y - 45) / 50)), k = u * u * (3 - 2 * u);
    if (d < reach) scene.fog.density = density + HIGH_FOG * k + extra;
  }, -2);
  return null;
};

// ── the LED tower itself ─────────────────────────────────────────────────────────────────────────────────────────────────
// roll: { date, apple, record, trillion } in 0..1 (0 = idle row, 1 = the copy); crawl: metres the foot crawl has run
export const LedTower = ({ roll, crawl = 0 }) => {
  const parts = useMemo(() => {
    const bands = BANDS.map(([y0, y1, id]) => {
      const { t, two } = bandTex(id, y1 - y0);
      const m = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 1.25, roughness: 0.35, metalness: 0.0 });
      const g = new THREE.CylinderGeometry(R_LED, R_LED, y1 - y0, 160, 1, true, PHI0, PHIL);
      return { id, y: (y0 + y1) / 2, g, m, t, two };
    });
    const steel = new THREE.MeshStandardMaterial({ color: "#1A2230", roughness: 0.45, metalness: 0.7 });
    const trim = new THREE.MeshStandardMaterial({ color: "#7E8EA6", roughness: 0.3, metalness: 0.85 });
    const core = new THREE.CylinderGeometry(R_LED - 0.12, R_LED - 0.12, LED_Y1 - LED_Y0 + 0.6, 96, 1, true, PHI0, PHIL);
    // the module-row trims in the gaps between bands, the roof cornice and the soffit over the street storey
    const rings = [];
    for (let i = 0; i < BANDS.length - 1; i++) rings.push([(BANDS[i][1] + BANDS[i + 1][0]) / 2, 0.22, R_LED + 0.06]);
    rings.push([LED_Y1 + 0.5, 0.9, R_LED + 0.28]); rings.push([LED_Y1 + 1.06, 0.22, R_LED + 0.38]);
    rings.push([LED_Y0 - 0.35, 0.7, R_LED + 0.3]);
    const ringG = rings.map(([y, h, r]) => { const g = new THREE.CylinderGeometry(r, r, h, 160, 1, false, PHI0, PHIL); g.translate(0, y, 0); return g; });
    return { bands, steel, trim, core, ringG };
  }, []);
  // the rolls: each two-row band scrolls its copy up from below (offset.y 0.5 → 0)
  for (const b of parts.bands) {
    if (b.two) b.t.offset.y = 0.5 * (1 - clamp01(roll[b.id] ?? 0));
    if (b.id === "crawl") b.t.offset.x = ((0.5 - 0.5 * REP + crawl / ((TILE_DEG * Math.PI / 180) * R_LED)) % 1 + 1) % 1;
  }
  return (
    <group position={[AX[0], 0, AX[1]]}>
      <mesh geometry={parts.core} material={parts.steel} position={[0, (LED_Y0 + LED_Y1) / 2, 0]} />
      {parts.bands.map((b) => <mesh key={b.id} geometry={b.g} material={b.m} position={[0, b.y, 0]} />)}
      {parts.ringG.map((g, i) => <mesh key={i} geometry={g} material={i >= parts.ringG.length - 3 && i < parts.ringG.length - 1 ? parts.steel : parts.trim} />)}
      {/* the roof over the cylinder (seen from the crane down): a flat steel deck with a parapet lip */}
      <mesh position={[0, LED_Y1 + 1.18, 0]} rotation={[-Math.PI / 2, 0, 0]} material={parts.steel}><circleGeometry args={[R_LED + 0.36, 96, PHI0 - Math.PI / 2, PHIL]} /></mesh>
    </group>
  );
};

// ── the street storey: curved glass over the lit studio, mullions, the MarketSite name band, the entrance canopy ─────────────────
const StreetStorey = () => {
  const m = useMemo(() => {
    const glass = new THREE.MeshPhysicalMaterial({ color: "#9FC0E8", roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.22, envMapIntensity: 1.4, depthWrite: false, side: THREE.DoubleSide });
    const studio = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: (() => { const t = studioTex(); t.repeat.set(2.2, 1); return t; })(), emissiveIntensity: 0.95, side: THREE.BackSide });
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

// ── the district: the host block + tower, the neighbouring blocks with billboards, streets, pavements, crossings, furniture ─────
const SW = 9;           // sidewalk width round the host block
const AVE = [9, 26];    // the avenue (x span), running along z
const XST = [9, 24];    // the cross street (z span), running along x
const District = () => {
  const built = useMemo(() => {
    const k = new Kit();
    // the host block (4 Times Square's base, to the screen's roof) and its tower, set back 3 m, into the fog
    k.box("fac", 40, 44.4, 40, -20, 22.2, -20);
    k.box("fac", 34, 128, 34, -21, 44.4 + 64, -21);
    k.box("stone", 34.6, 1.2, 34.6, -21, 44.4 + 0.6, -21);                 // the setback's coping
    for (let i = 0; i < 6; i++) k.box("stone", 0.9, 127.6, 0.9, -4, 44.4 + 63.8, -4 - i * 6.6);   // the tower's piers (x face)
    for (let i = 1; i < 6; i++) k.box("stone", 0.9, 127.6, 0.9, -4 - i * 6.6, 44.4 + 63.8, -4);   // … and the z face
    // the neighbours (each a block with a lit facade; their billboards are added below)
    const blocks = [
      [32, 70, -60, 3, 74],                                     // east of the avenue
      [-70, 3, 30, 70, 62], [66, 110, 66, 110, 96],            // south of the cross street; across the open plaza (the 'bowtie'), far off
    ];
    for (const [x0, x1, z0, z1, h] of blocks) if (h > 0) k.box("fac", x1 - x0, h, z1 - z0, (x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    // pavements (0.16 m), kerbs (granite edge)
    const pave = (x0, x1, z0, z1) => k.box("pave", x1 - x0, 0.16, z1 - z0, (x0 + x1) / 2, 0.08, (z0 + z1) / 2);
    pave(0, SW, -90, SW); pave(-90, 0, 0, SW);                                  // round the host block (corner plaza)
    pave(AVE[1], AVE[1] + 6, -90, XST[0]); pave(AVE[1], AVE[1] + 6, XST[1], 90); pave(AVE[1] + 6, 90, XST[1], XST[1] + 6); pave(AVE[1] + 6, 66, XST[1] + 6, 66);   // the pedestrian plaza
    pave(-90, 3, XST[1], XST[1] + 6); pave(3, AVE[0], XST[1], 90); pave(AVE[1] + 6, 90, 3, XST[0]);
    // kerb stones along the street edges
    const kerbX = (x, z0, z1) => k.box("kerb", 0.22, 0.18, z1 - z0, x, 0.09, (z0 + z1) / 2);
    const kerbZ = (z, x0, x1) => k.box("kerb", x1 - x0, 0.18, 0.22, (x0 + x1) / 2, 0.09, z);
    kerbX(SW + 0.11, -90, SW); kerbZ(SW + 0.11, -90, SW);
    kerbX(AVE[1] - 0.11, -90, XST[0]); kerbX(AVE[1] - 0.11, XST[1], 90); kerbZ(XST[1] - 0.11, -90, AVE[0]); kerbZ(XST[1] - 0.11, AVE[1], 90);
    // zebra crossings (white bars 0.6 m wide), lane dashes
    for (let i = 0; i < 12; i++) k.box("paint", 0.55, 0.012, 3.6, AVE[0] + 0.8 + i * 1.45, 0.006, XST[0] - 2.4);
    for (let i = 0; i < 12; i++) k.box("paint", 0.55, 0.012, 3.6, AVE[0] + 0.8 + i * 1.45, 0.006, XST[1] + 2.4 - 0.2);
    for (let i = 0; i < 10; i++) k.box("paint", 3.6, 0.012, 0.55, AVE[0] - 2.4 + 0.0, 0.006, XST[0] + 0.9 + i * 1.4);
    for (let i = 0; i < 10; i++) k.box("paint", 3.6, 0.012, 0.55, AVE[1] + 2.2 - 0.2, 0.006, XST[0] + 0.9 + i * 1.4);
    for (const x of [14.7, 20.3]) for (let z = -88; z < XST[0] - 5; z += 9) k.box("paint", 0.14, 0.012, 3, x, 0.006, z);
    for (const x of [14.7, 20.3]) for (let z = XST[1] + 5; z < 88; z += 9) k.box("paint", 0.14, 0.012, 3, x, 0.006, z);
    for (let x = -88; x < AVE[0] - 5; x += 9) k.box("paint", 3, 0.012, 0.14, x, 0.006, 16.5);
    for (let x = AVE[1] + 6; x < 88; x += 9) k.box("paint", 3, 0.012, 0.14, x, 0.006, 16.5);
    // stop lines
    k.box("paint", 17, 0.012, 0.4, (AVE[0] + AVE[1]) / 2, 0.006, XST[0] - 5.0);
    // the canopy over the studio entrance on the cross-street side (a steel slab on two posts)
    return k.build((x, y, z, nx, ny, nz) => [0, ny < -0.5 ? 0.55 : 0.6 + 0.4 * Math.min(1, y / 6)], { fac: 1 / 16, pave: 1 / 6, kerb: 1, paint: 1, stone: 1 / 4 });
  }, []);
  const mats = useMemo(() => ({
    fac: kitMat({ map: facadeTex(false), emissiveMap: facadeTex(true), emissive: "#FFFFFF", emissiveIntensity: 0.75, roughness: 0.35, metalness: 0.25 }),
    stone: kitMat({ color: "#5E6B80", roughness: 0.7 }),
    pave: kitMat({ map: paveTex(), roughness: 0.82 }),
    kerb: kitMat({ color: "#8C96A6", roughness: 0.6 }),
    paint: kitMat({ color: "#D9E2EE", roughness: 0.7 }),
  }), []);
  const ground = useMemo(() => { const t = asphaltTex(); t.repeat.set(40, 40); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.62, metalness: 0.05 }); }, []);
  return (
    <group>
      <mesh material={ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[240, 240]} /></mesh>
      {built.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}
    </group>
  );
};

// generic billboards on the neighbours' faces toward the crossing (emissive, wordless, framed in steel 0.3 m off the wall)
const BOARDS = [
  // [cx, cy, cz, w, h, ry]  (ry: 0 faces +z, −π/2 faces −x, π/2 faces +x)
  [32 - 0.35, 16, -14, 14, 18, -Math.PI / 2], [32 - 0.35, 40, -26, 16, 12, -Math.PI / 2], [32 - 0.35, 30, -6, 8, 30, -Math.PI / 2],
  [-20, 18, 30 - 0.35, 18, 14, Math.PI], [-46, 22, 30 - 0.35, 14, 20, Math.PI], [42, 22, 3 + 0.35, 14, 26, 0],
  [80, 30, 66 - 0.35, 18, 24, Math.PI], [66 - 0.35, 24, 84, 14, 20, -Math.PI / 2], [32 - 0.35, 60, -30, 20, 10, -Math.PI / 2],
];
const Billboards = () => {
  const items = useMemo(() => BOARDS.filter((b) => b[3] > 0).map((b, i) => ({ b, m: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: boardTex(i), emissiveIntensity: 0.9 }) })), []);
  const frame = useMemo(() => new THREE.MeshStandardMaterial({ color: "#222C3C", roughness: 0.5, metalness: 0.6 }), []);
  return (
    <group>
      {items.map(({ b: [x, y, z, w, h, ry], m }, i) => (
        <group key={i} position={[x, y, z]} rotation={[0, ry, 0]}>
          <mesh material={frame} position={[0, 0, -0.18]}><boxGeometry args={[w + 0.5, h + 0.5, 0.3]} /></mesh>
          <mesh material={m} position={[0, 0, -0.02]}><planeGeometry args={[w, h]} /></mesh>
        </group>
      ))}
    </group>
  );
};
// lamp posts on the pavements: [x, z, arm dx, arm dz] (the arm reaches over the roadway)
const LAMPS = [[SW - 0.7, -14, 1, 0], [SW - 0.7, -36, 1, 0], [-14, SW - 0.7, 0, 1], [-36, SW - 0.7, 0, 1], [AVE[1] + 0.7, -10, -1, 0], [AVE[1] + 0.7, -32, -1, 0], [-12, XST[1] + 0.7, 0, -1], [AVE[1] + 0.7, XST[1] + 10, -1, 0]];
// NYC street furniture: lamp posts (octagonal pole, mast arm, a cool LED head) and signal poles with three-lamp heads
const Furniture = () => {
  const g = useMemo(() => {
    const k = new Kit();
    const heads = [];
    for (const [x, z, dx, dz] of LAMPS) {
      k.add("pole", new THREE.CylinderGeometry(0.09, 0.14, 8.6, 8), [x, 4.3, z]);
      k.add("pole", new THREE.CylinderGeometry(0.24, 0.28, 0.6, 8), [x, 0.3 + 0.16, z]);
      // arm toward the street
      const toStreet = [dx, dz];
      const ax = x + toStreet[0] * 1.6, az = z + toStreet[1] * 1.6;
      k.box("pole", Math.abs(toStreet[0]) * 3.2 + 0.1, 0.1, Math.abs(toStreet[1]) * 3.2 + 0.1, ax, 8.5, az);
      const hx = x + toStreet[0] * 3.1, hz = z + toStreet[1] * 3.1;
      k.box("pole", 0.7, 0.16, 0.36, hx, 8.42, hz);
      heads.push([hx, 8.3, hz]);
    }
    const sig = [[SW - 0.5, XST[0] - 0.5], [AVE[1] + 0.5, XST[0] - 0.5], [AVE[1] + 0.5, XST[1] + 0.5], [SW - 0.5, XST[1] + 0.5]];
    const sigHeads = [];
    for (const [x, z] of sig) {
      k.add("pole", new THREE.CylinderGeometry(0.1, 0.13, 4.2, 8), [x, 2.1, z]);
      k.box("sig", 0.38, 1.1, 0.3, x, 3.6, z + (z < XST[0] + 1 ? 0.3 : -0.3));
      sigHeads.push([x, 3.95, z + (z < XST[0] + 1 ? 0.47 : -0.47)]);
    }
    return { geo: k.build(null), heads, sigHeads };
  }, []);
  const mats = useMemo(() => ({ pole: kitMat({ color: "#3A4558", roughness: 0.5, metalness: 0.6 }), sig: kitMat({ color: "#1E2633", roughness: 0.6, metalness: 0.4 }) }), []);
  return (
    <group>
      {g.geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}
      {g.heads.map((p, i) => <group key={i}><Glow position={p} size={1.6} color="#DCE8FA" opacity={0.55} /><LightPool position={[p[0], 0.18, p[2]]} r={3.4} color="#BFD6FF" opacity={0.14} /></group>)}
      {g.sigHeads.map((p, i) => <Glow key={"s" + i} position={p} size={0.45} color={i % 2 ? "#7FE0A8" : "#FF6A4A"} opacity={0.7} />)}
    </group>
  );
};

// ── the whole set ────────────────────────────────────────────────────────────────────────────────────────────────────────
export const NasdaqSet = ({ roll, crawl, f = 0 }) => (
  <group>
    <District />
    <HostRelief />
    <Storefronts />
    <PictureAds />
    {TAXIS.map(([x, y, z, ry], i) => <Taxi key={i} position={[x, y, z]} ry={ry} />)}
    <SteamStack f={f} />
    <Billboards />
    <Furniture />
    <StreetStorey />
    <LedTower roll={roll} crawl={crawl} />
    {/* the screen's light on the street and the studio's warm spill on the corner plaza */}
    <pointLight position={[AX[0] + 13, 14, AX[1] + 13]} intensity={60} distance={44} decay={1.4} color="#5F9BEA" />
    <pointLight position={[AX[0] + 5.6, 2.6, AX[1] + 5.6]} intensity={6} distance={12} decay={1.6} color="#FFD9A8" />
    <LightPool position={[AX[0] + 9, 0.18, AX[1] + 9]} r={9} sx={1.2} color="#4D8ED9" opacity={0.32} />
    <LightPool position={[AX[0] + 7, 0.18, AX[1] + 7]} r={3.6} color="#FFD9A8" opacity={0.14} />
    <LightWash position={[AX[0] + 2, 26, -0.6]} w={10} h={30} color="#4D8ED9" opacity={0.0} />
    {/* contact shadows: the cylinder's foot on the pavement, the host block's wall feet, the lamp and signal poles */}
    <ShadeLayer build={(s) => {
      s.floor("blob", [AX[0] + 1.2, 0.17, AX[1] + 1.2], 16.5, 16.5, 0, 0.42);
      s.edge([0.01, 0.17, -45], [0, 0, 1], [1, 0, 0], 90, 1.6, 0.45);
      s.edge([-45, 0.17, 0.01], [1, 0, 0], [0, 0, 1], 90, 1.6, 0.45);
      for (const [x, z] of LAMPS) s.floor("blob", [x, 0.17, z], 0.9, 0.9, 0, 0.5);
    }} />
  </group>
);
