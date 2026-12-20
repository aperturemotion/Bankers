// @ts-nocheck
// ★ V45 v5 (2026-12-19 evening) builder N — THE ELECTRONICS-SHOP WINDOW ON A SNOWY NIGHT (station `dec4`, "Then, on December 4, both
//   stocks fell on the same day, and more than $36 billion of his fortune disappeared.")
//   A real city shop front: a dark-brick façade (Poly Haven dark_brick_wall) with lit flats above, a granite stall riser, a bronze window
//   frame, the lit fascia CITY ELECTRONICS (an invented, neutral name), the recessed glass door; beside it the closed neighbour behind its
//   roll-down shutter (painted_metal_shutter). In the window: a walnut display platform and console, a slatted walnut back wall, five TVs
//   of different sizes (65″, 65″, 85″, 55″, 32″) — thin black bezels, blade feet, a pedestal, wall arms — with price cards that carry
//   no figures. Outside: snow falling (n46_snow), snow piled on the sill and the kerb, the slushy street (asphalt_snow), the pavement
//   (concrete_pavement) under a skin of snow; the glass carries the street's reflection and frost in its corners.
//   Every TV is a real display: its picture changes with a fast roll (6 f), each picture drawn from its state key only.
//   Local coords: the façade on z = 0 facing +z (the street); the window x −2.4…2.4, y 0.6…3.4; the camera on the pavement / kerb.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01, smoother, Glow, Sky } from "./kit";
import { Kit } from "./bld_kit";
import { BODY, FIGURE } from "./fonts3d";
import { wAt } from "./windows";
import { LightPool } from "./e_fx";
import { pbr, useN46Invalidate } from "./n46_tex";
import { FogAt, Spot, Facades } from "./n46_city";
import { Snow } from "./n46_snow";

// ── the TVs ───────────────────────────────────────────────────────────────────────────────────────────────────────────
// id, screen w × h (m), centre [x, y, z], mount, group (which stock it shows on "both"/"stocks")
export const TVS = [
  { id: "A", w: 1.43, h: 0.805, c: [-1.22, 2.66, -1.52], mount: "wall", g: "spx", card: null },
  { id: "B", w: 1.43, h: 0.805, c: [-1.22, 1.66, -1.18], mount: "feet", g: "tsla", card: "4K ULTRA HD" },
  { id: "C", w: 1.875, h: 1.055, c: [1.08, 1.98, -1.05], mount: "pedestal", g: "big", card: "OLED" },
  { id: "D", w: 1.21, h: 0.68, c: [1.28, 3.0, -1.56], mount: "wall", g: "tsla", card: null },
  { id: "F", w: 0.705, h: 0.4, c: [0.08, 3.02, -1.62], mount: "wall", g: "spx", card: null },
];
export const PLAT_Y = 0.62;          // the display platform's top
const CONSOLE = { x0: -2.12, x1: -0.32, y1: 1.2, z0: -1.55, z1: -0.82 };

// the program: which picture each TV shows when (film frames via wAt)
export const SHOPT = () => ({ dec4: wAt("december 4,", 1570), both: wAt("both", 1600), stocks: wAt("stocks", 1600), d36: wAt("$36 billion", 1680) });
const ROLL = 6;
const eventsOf = (tv) => {
  const t = SHOPT();
  const ev = [[-999, "idle"], [t.dec4, "date"]];
  if (tv.g === "spx") ev.push([t.both, "spx"]);
  if (tv.g === "tsla" || tv.g === "big") ev.push([t.stocks, "tsla"]);
  if (tv.g === "big") ev.push([t.d36, "m36"]);
  return ev;
};
// a TV's state at f: the picture before and after its last change, and the roll 0..1 (the roll ends 1 frame after the word's first frame)
export const tvState = (tv, f) => {
  let cur = "idle", prev = "idle", t = 1;
  for (const [at, k] of eventsOf(tv)) { const a = at - (ROLL - 1); if (f < a) break; prev = cur; cur = k; t = clamp01((f - a) / ROLL); }
  return { cur, prev, t: smoother(t) };
};

const NAVY = "#05193A", RED = "#FF4B3E", WH = "#FFFFFF", LBL = "#B3CEEF";
const capOf = (c, font, weight) => { c.save(); c.font = `${weight} 100px ${font}`; const m = c.measureText("H"); c.restore(); return (m.actualBoundingBoxAscent || 72) / 100; };
// set s centred at x, baseline y, cap height cap (px), never wider than maxW (squeezed horizontally to fit)
const say = (c, s, x, y, cap, { font = BODY, weight = 800, color = WH, track = 0.04, maxW = 1e9, align = "center" } = {}) => {
  const px = cap / capOf(c, font, weight);
  c.font = `${weight} ${px}px ${font}`; if ("letterSpacing" in c) c.letterSpacing = `${px * track}px`;
  const mw = c.measureText(s).width, k = Math.min(1, maxW / mw);
  c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  c.save(); c.translate(x, y); c.scale(k, 1); c.fillText(s, 0, 0); c.restore();
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return mw * k;
};
// the pictures. w × h canvas px; M = px per metre of screen
const ground = (c, w, h, top = "#0A2E66", bot = NAVY) => {
  const g = c.createLinearGradient(0, 0, w * 0.3, h); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(127,180,242,0.08)"; c.lineWidth = Math.max(1, w / 900);
  for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo((i * w) / 12, 0); c.lineTo((i * w) / 12, h); c.stroke(); }
  for (let j = 1; j < 7; j++) { c.beginPath(); c.moveTo(0, (j * h) / 7); c.lineTo(w, (j * h) / 7); c.stroke(); }
};
const falling = (c, x0, y0, x1, y1, seed, color) => {   // an intraday line drifting down to the close (no axis figures)
  c.strokeStyle = color; c.lineWidth = Math.max(2, (x1 - x0) / 260); c.lineJoin = "round"; c.beginPath();
  for (let i = 0; i <= 120; i++) { const u = i / 120, v = 0.12 + 0.72 * Math.pow(u, 1.15) + 0.07 * Math.sin(u * 37 + seed) * Math.sin(u * 11 + seed * 2) + 0.035 * Math.sin(u * 91 + seed); const X = x0 + u * (x1 - x0), Y = y0 + v * (y1 - y0); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
  c.stroke();
  const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, color.replace("1)", "0.25)")); g.addColorStop(1, "rgba(0,0,0,0)");
};
export const picture = (key, c, w, h, M, tv) => {
  const cx = w / 2, mW = w * 0.88;
  switch (key) {
    case "idle": {   // the shop's demo loop at rest: the markets channel ident
      ground(c, w, h, "#0B3A7E", "#041633");
      say(c, "MARKETS", cx, h * 0.47, 0.1 * M, { color: WH, track: 0.3, maxW: mW });
      c.fillStyle = "rgba(179,206,239,0.85)"; c.fillRect(cx - 0.25 * M, h * 0.47 + 0.05 * M, 0.5 * M, Math.max(2, 0.006 * M));
      say(c, "LIVE", cx, h * 0.47 + 0.13 * M, 0.035 * M, { color: LBL, track: 0.4, weight: 700 });
      return;
    }
    case "date": {
      ground(c, w, h);
      const big = Math.min(0.235, tv.h * 0.3) * M;
      say(c, "FRIDAY", cx, h * 0.5 - big * 0.78, big * 0.36, { color: LBL, track: 0.3, maxW: mW });
      say(c, "DECEMBER 4", cx, h * 0.5 + big * 0.5, big, { font: FIGURE, weight: 400, color: WH, track: 0.03, maxW: mW });
      say(c, "2026", cx, h * 0.5 + big * 1.25, big * 0.36, { color: LBL, track: 0.3, maxW: mW });
      return;
    }
    case "spx": case "tsla": {
      ground(c, w, h, "#0A2652", "#040F22");
      const spx = key === "spx", pad = w * 0.06;
      // ★ v6 (Timur: "the line is too close to $410.59 / to the orange text"): the rule sits just under the header, and the price
      //   is set at least 0.32 of its own cap below the rule (smaller on the small TV), the ▼ line and the chart follow under it
      const lab = Math.min(0.07, tv.h * 0.09) * M, price = Math.min(0.225, tv.h * 0.24) * M;
      say(c, spx ? "SPACEX" : "TESLA", pad, lab * 1.9, lab, { color: WH, align: "left", track: 0.12 });
      if (spx) say(c, "NASDAQ: SPCX", w - pad, lab * 1.9, lab * 0.62, { color: LBL, align: "right", track: 0.14, weight: 700 });
      say(c, "DECEMBER 4, 2026", w - pad, spx ? lab * 2.95 : lab * 1.9, lab * 0.62, { color: LBL, align: "right", track: 0.14, weight: 700 });
      const ruleY = spx ? lab * 3.5 : lab * 2.6;
      c.fillStyle = "rgba(179,206,239,0.35)"; c.fillRect(pad, ruleY, w - 2 * pad, Math.max(2, 0.004 * M));
      const pY = Math.max(h * 0.6, ruleY + price * 1.32);
      say(c, spx ? "$131.54" : "$410.59", cx, pY, price, { font: FIGURE, weight: 400, color: RED, track: 0.02, maxW: mW });
      // ▼ ABOUT −5% / −3%
      const sub = price * 0.36, sw = say(c, spx ? "ABOUT \u22125%" : "ABOUT \u22123%", cx + sub * 0.6, pY + sub * 1.75, sub, { color: RED, track: 0.06, maxW: mW });
      const tx = cx - sw / 2 - sub * 0.25, ty = pY + sub * 1.75; c.fillStyle = RED; c.beginPath(); c.moveTo(tx - sub * 0.9, ty - sub); c.lineTo(tx, ty - sub); c.lineTo(tx - sub * 0.45, ty); c.closePath(); c.fill();
      falling(c, pad, Math.max(h * 0.76, ty + sub * 0.6), w - pad, h * 0.95, spx ? 1.3 : 4.1, "rgba(255,75,62,1)");
      return;
    }
    case "m36": {
      ground(c, w, h, "#0A2E66", "#03122B");
      // ★ v6 (Timur: "the FORBES credit and its line overlap LOST IN ONE DAY"): the stack re-spaced top to bottom in metres of
      //   screen, so the credit and its rule sit clearly under the caption: date 0.12, MORE THAN 0.30, $36 BILLION 0.595,
      //   LOST IN ONE DAY 0.75, rule 0.835, FORBES 0.92 (of a 1.055 m tall screen; 0.135 m clear below)
      const big = 0.235 * M, yL = 0.75 * M;
      say(c, "DECEMBER 4, 2026", cx, 0.12 * M, 0.05 * M, { color: LBL, track: 0.22, weight: 700 });
      say(c, "MORE THAN", cx, 0.3 * M, 0.085 * M, { color: WH, track: 0.16 });
      say(c, "$36 BILLION", cx, 0.595 * M, big, { font: FIGURE, weight: 400, color: RED, track: 0.02, maxW: mW });
      say(c, "LOST IN ONE DAY", cx, yL, 0.085 * M, { color: WH, track: 0.12, maxW: mW });
      c.fillStyle = "rgba(179,206,239,0.4)"; c.fillRect(cx - 0.3 * M, yL + 0.085 * M, 0.6 * M, Math.max(2, 0.004 * M));
      say(c, "FORBES", cx, yL + 0.17 * M, 0.045 * M, { color: LBL, track: 0.34, weight: 700 });
      return;
    }
  }
};
// one TV screen: a canvas redrawn only when its state key changes
const Screen = ({ tv, f }) => {
  const s = useMemo(() => {
    const W = tv.w > 1.3 ? 2048 : 1024, H = Math.round((W * tv.h) / tv.w);
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    // matte anti-glare panel: no hot spot from the window light (Timur 12/20, the 58 s glare)
    const m = new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: tex, emissiveIntensity: 1.0, roughness: 0.75, metalness: 0.0 });
    return { cv, tex, m, last: null, M: W / tv.w };
  }, []);
  const st = tvState(tv, f), key = `${st.prev}|${st.cur}|${Math.round(st.t * 24)}`;
  if (key !== s.last) {
    const draw = (c, w, h) => {
      c.setTransform(1, 0, 0, 1, 0, 0);
      const one = (k, dy) => { c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.translate(0, dy); picture(k, c, w, h, s.M, tv); c.restore(); };
      if (st.t >= 1 || st.prev === st.cur) one(st.cur, 0); else { one(st.prev, -st.t * h); one(st.cur, (1 - st.t) * h); }
    };
    // via the font-safe path: a fresh tab may not have the house faces yet
    canvasDraw(s.cv, draw, () => { s.tex.needsUpdate = true; });
    s.tex.needsUpdate = true; s.last = key;
  }
  return <mesh material={s.m} position={[0, 0, 0.032]} userData={{ noShadow: true }}><planeGeometry args={[tv.w, tv.h]} /></mesh>;
};
import { fontSafeDraw } from "./kit";
const canvasDraw = (cv, draw, redo) => fontSafeDraw("n46_tv", cv, (c, w, h) => draw(c, w, h), redo);

const bevel = (w, h, d, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 4 }); g.translate(0, 0, -d / 2); return g; };
const cardTex = (word) => canvasTex("n46_card_" + word, 512, 320, (c, w, h) => {
  c.fillStyle = "#F4F2EC"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#0B4DA3"; c.fillRect(0, 0, w, 70);
  c.font = `800 40px ${BODY}`; c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.fillText("NEW", w / 2, 50);
  c.font = `800 56px ${BODY}`; c.fillStyle = "#14181F"; c.fillText(word, w / 2, 175);
  c.font = `600 30px ${BODY}`; c.fillStyle = "#4A5260"; c.fillText("ASK INSIDE", w / 2, 250);
  c.strokeStyle = "#C9C4B6"; c.lineWidth = 4; c.strokeRect(10, 80, w - 20, h - 90);
});
const TV = ({ tv, f, m }) => {
  const g = useMemo(() => ({ body: bevel(tv.w + 0.026, tv.h + 0.026, 0.045, 0.008), back: bevel(tv.w * 0.62, tv.h * 0.55, 0.05, 0.02) }), []);
  const [x, y, z] = tv.c, foot = y - tv.h / 2 - 0.013;
  return (
    <group position={[x, y, z]}>
      <mesh geometry={g.body} material={m.bezel} />
      <mesh geometry={g.back} material={m.back} position={[0, -0.02, -0.045]} />
      <Screen tv={tv} f={f} />
      {/* the maker's tiny logo bar under the screen (no word) and the status light */}
      <mesh material={m.chrome} position={[0, -tv.h / 2 - 0.0075, 0.031]}><boxGeometry args={[0.05, 0.004, 0.002]} /></mesh>
      {tv.mount === "feet" && [-1, 1].map((s) => (
        <group key={s} position={[s * tv.w * 0.38, -tv.h / 2 - 0.013, 0]}>
          <mesh material={m.chrome} position={[0, -(foot - (tv.id === "B" ? CONSOLE.y1 : PLAT_Y)) / 2, 0.02]} rotation={[0.15 * 0, 0, s * 0.35]}><boxGeometry args={[0.025, foot - (tv.id === "B" ? CONSOLE.y1 : PLAT_Y), 0.03]} /></mesh>
          <mesh material={m.chrome} position={[s * ((foot - (tv.id === "B" ? CONSOLE.y1 : PLAT_Y)) * 0.18), -(foot - (tv.id === "B" ? CONSOLE.y1 : PLAT_Y)) + 0.006, 0.05]}><boxGeometry args={[0.07, 0.012, 0.24]} /></mesh>
        </group>
      ))}
      {tv.mount === "pedestal" && <>
        <mesh material={m.chrome} position={[0, -(foot - PLAT_Y) / 2 - tv.h / 2 - 0.013, -0.06]}><boxGeometry args={[0.1, foot - PLAT_Y, 0.035]} /></mesh>
        <mesh material={m.chrome} position={[0, -(foot - PLAT_Y) - tv.h / 2 - 0.013 + 0.008, -0.02]}><boxGeometry args={[0.62, 0.016, 0.34]} /></mesh>
      </>}
      {tv.mount === "wall" && <mesh material={m.chrome} position={[0, 0, -0.1]}><boxGeometry args={[0.36, 0.26, 0.09]} /></mesh>}
    </group>
  );
};
// the price cards (no figures) on little acrylic stands on the platform, in front of their TVs
const Cards = () => {
  const items = useMemo(() => TVS.filter((t) => t.card).map((t) => ({ t, m: new THREE.MeshStandardMaterial({ map: cardTex(t.card), roughness: 0.6 }) })), []);
  return items.map(({ t, m }) => {
    const x = t.id === "B" ? t.c[0] - 0.45 : t.c[0] + t.w * 0.32, base = t.id === "B" ? CONSOLE.y1 : PLAT_Y, z = t.id === "B" ? CONSOLE.z1 - 0.08 : Math.min(-0.16, t.c[2] + 0.2);
    return (
      <group key={t.id} position={[x, base, z]} rotation={[-0.25, t.id === "C" ? -0.1 : 0.08, 0]}>
        <mesh material={m} position={[0, 0.085, 0]}><boxGeometry args={[0.2, 0.125, 0.004]} /></mesh>
        <mesh position={[0, 0.006, -0.02]}><boxGeometry args={[0.12, 0.012, 0.06]} /><meshStandardMaterial color="#C8D2DE" roughness={0.1} metalness={0.3} /></mesh>
      </group>
    );
  });
};

// ── the shop front ────────────────────────────────────────────────────────────────────────────────────────────────────
const WX0 = -2.42, WX1 = 2.42, WY0 = 0.6, WY1 = 3.42, GLASS_Z = -0.14;
const fasciaTex = () => canvasTex("n46_fascia", 2048, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E1C33"); g.addColorStop(1, "#071224"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.font = `800 112px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "20px"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.shadowColor = "rgba(160,205,255,0.9)"; c.shadowBlur = 26; c.fillStyle = "#EAF4FF"; c.fillText("ELECTRONICS", w * 0.453, 168);
  c.shadowBlur = 0; if ("letterSpacing" in c) c.letterSpacing = "0px";
});
// the street behind the camera, as the glass reflects it: a dark band, warm windows and street lamps as soft discs, a passing cab
const reflTex = () => canvasTex("n46_refl", 1024, 640, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(60,90,140,0.25)"); g.addColorStop(0.55, "rgba(20,35,60,0.1)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { const x = rnd(i * 3 + 11) * w, y = h * (0.04 + 0.3 * rnd(i * 3 + 12)), r = 5 + 14 * rnd(i * 3 + 13), warm = rnd(i + 99) < 0.6; const gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, warm ? "rgba(255,200,130,0.85)" : "rgba(170,205,255,0.75)"); gg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = gg; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  // (the two street lamps' discs were left out: in the window they sat over the big TV's copy)
  c.fillStyle = "rgba(233,178,29,0.35)"; c.fillRect(w * 0.55, h * 0.72, w * 0.3, h * 0.06);   // a cab going by, smeared
  // a long diagonal sheen across the pane
  const s = c.createLinearGradient(0, 0, w, h); s.addColorStop(0.3, "rgba(0,0,0,0)"); s.addColorStop(0.42, "rgba(150,180,220,0.25)"); s.addColorStop(0.5, "rgba(0,0,0,0)"); c.fillStyle = s; c.fillRect(0, 0, w, h);
  // frost creeping in from the lower corners and the foot of the pane
  const fr = (x, y, r) => { const gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, "rgba(225,235,250,0.65)"); gg.addColorStop(0.5, "rgba(225,235,250,0.22)"); gg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = gg; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  fr(0, h, 210); fr(w, h, 230); for (let i = 0; i < 14; i++) fr(rnd(i + 50) * w, h, 40 + 60 * rnd(i + 51));
  for (let i = 0; i < 900; i++) { const x = rnd(i + 2000) * w, y = h - Math.pow(rnd(i + 2001), 2.5) * h * 0.35; c.fillStyle = `rgba(230,240,255,${0.15 + 0.3 * rnd(i + 2002)})`; c.fillRect(x, y, 1.5, 1.5); }
});
const ShopFront = () => {
  const built = useMemo(() => {
    const k = new Kit();
    // the façade around the shop (brick), up to the first-floor windows and the cornice
    k.box("brick", 3.6, 14, 0.5, -4.2 - 1.8 + 0.0, 7, -0.25 + 0.0);
    k.box("brick", 7.4, 14 - 4.55, 0.5, 0.35, 4.55 + (14 - 4.55) / 2, -0.25);
    k.box("brick", 2.2, 14, 0.5, 5.15, 7, -0.25);
    // the pier between window and door, the stall riser under the window (granite), the reveal
    k.box("granite", WX1 - WX0 + 0.3, WY0, 0.32, (WX0 + WX1) / 2, WY0 / 2, -0.06);
    k.box("granite", 0.5, 4.55, 0.38, WX1 + 0.4, 4.55 / 2, -0.07);
    k.box("granite", 0.24, 4.55, 0.38, WX0 - 0.27, 4.55 / 2, -0.07);
    // the bronze window frame: head, sill, jambs, a transom bar
    k.box("bronze", WX1 - WX0, 0.09, 0.12, (WX0 + WX1) / 2, WY1 + 0.045, GLASS_Z + 0.02);
    k.box("bronze", WX1 - WX0, 0.07, 0.16, (WX0 + WX1) / 2, WY0 + 0.035, GLASS_Z + 0.04);
    for (const x of [WX0 + 0.04, WX1 - 0.04]) k.box("bronze", 0.08, WY1 - WY0, 0.12, x, (WY0 + WY1) / 2, GLASS_Z + 0.02);
    // the reveal (the window sits 14 cm back in the wall): the soffit and the sides
    k.box("granite", WX1 - WX0 + 0.2, 0.12, 0.2, (WX0 + WX1) / 2, WY1 + 0.15, 0.0);
    // the fascia's frame and the cornice over the shop front
    k.box("bronze", 7.6, 0.08, 0.3, 0.35, 3.62, 0.08); k.box("bronze", 7.6, 0.08, 0.3, 0.35, 4.5, 0.08);
    k.box("granite", 7.8, 0.22, 0.42, 0.35, 4.62, 0.1);
    // the recessed door to the right: its frame
    k.box("bronze", 0.07, 2.4, 0.1, 2.98, 1.2, -0.9); k.box("bronze", 0.07, 2.4, 0.1, 3.88, 1.2, -0.9); k.box("bronze", 0.97, 0.08, 0.1, 3.43, 2.44, -0.9);
    k.box("granite", 1.2, 0.02, 1.0, 3.43, 0.01, -0.5);
    // the upper floors' windows (sills and lintels; the panes are the lit flats below)
    for (const wx of [-4.6, -2.6, -0.6, 1.4, 3.4]) for (const wy of [5.9, 9.1, 12.3]) { k.box("granite", 1.25, 0.12, 0.2, wx, wy - 0.92, 0.07); k.box("granite", 1.2, 0.22, 0.1, wx, wy + 0.95, 0.02); }
    return k.build(null, { brick: 1 / 1.1, granite: 1 / 1.4, bronze: 2 });
  }, []);
  const m = useMemo(() => ({
    brick: pbr("dark_brick_wall", { tile: 1, tint: "#A6A9B8", nScale: 1.3 }),
    granite: pbr("granite_tile", { tile: 1, tint: "#8E96A6" }),
    bronze: new THREE.MeshStandardMaterial({ color: "#3A2E22", roughness: 0.35, metalness: 0.8 }),
    fascia: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: fasciaTex(), emissiveIntensity: 1.0, roughness: 0.4 }),
    refl: new THREE.MeshBasicMaterial({ map: reflTex(), transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }),
    door: new THREE.MeshBasicMaterial({ map: reflTex(), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false }),
  }), []);
  const flats = useMemo(() => {
    const k = new Kit();
    [-4.6, -2.6, -0.6, 1.4, 3.4].forEach((wx, i) => [5.9, 9.1, 12.3].forEach((wy, j) => k.box(rnd(i * 7 + j * 3 + 2) < 0.45 ? "on" : "off", 1.05, 1.65, 0.04, wx, wy, 0.02, 0, { keepUV: true })));
    return k.build(null, {});
  }, []);
  const fm = useMemo(() => ({ on: new THREE.MeshStandardMaterial({ map: flatWin(true), emissiveMap: flatWin(true), emissive: "#FFFFFF", emissiveIntensity: 1.0, roughness: 0.3 }), off: new THREE.MeshStandardMaterial({ map: flatWin(false), roughness: 0.15, metalness: 0.3 }) }), []);
  return (
    <group>
      {built.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}
      {flats.map((b, i) => <mesh key={"f" + i} geometry={b.geometry} material={fm[b.key]} />)}
      <mesh material={m.fascia} position={[0.35, 4.06, 0.235]}><planeGeometry args={[7.4, 0.8]} /></mesh>
      {/* the window glass: the street's reflection and the frost, additive over the display (no sorting against anything) */}
      <mesh material={m.refl} position={[0, (WY0 + WY1) / 2, GLASS_Z]} renderOrder={5} userData={{ noShadow: true }}><planeGeometry args={[WX1 - WX0 - 0.1, WY1 - WY0 - 0.06]} /></mesh>
      <mesh material={m.door} position={[3.43, 1.2, -0.9]} renderOrder={5} userData={{ noShadow: true }}><planeGeometry args={[0.84, 2.32]} /></mesh>
      {/* the shop's lit interior seen through the door */}
      <mesh position={[3.43, 1.3, -3.0]}><planeGeometry args={[1.6, 2.8]} /><meshBasicMaterial color="#3D5D8C" /></mesh>
    </group>
  );
};
const flatWin = (on) => canvasTex("n46_flat" + (on ? 1 : 0), 128, 192, (c, w, h) => {
  c.fillStyle = "#C8C2B4"; c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 10, 0, h - 10);
  if (on) { g.addColorStop(0, "#FFD8A0"); g.addColorStop(1, "#B5733A"); } else { g.addColorStop(0, "#1A2A44"); g.addColorStop(1, "#080F1C"); }
  c.fillStyle = g; c.fillRect(10, 10, w - 20, h - 20);
  if (on) { c.fillStyle = "rgba(80,45,20,0.5)"; c.fillRect(10, 10, 26, h - 20); c.fillRect(w - 36, 10, 26, h - 20); }
  c.fillStyle = "#B5AE9F"; c.fillRect(10, h / 2 - 4, w - 20, 8); c.fillRect(w / 2 - 3, 10, 6, h - 20);
});
// the display inside the window: platform, console, slatted back wall, the low ceiling with its spots
const Display = () => {
  const built = useMemo(() => {
    const k = new Kit();
    k.box("wood", WX1 - WX0, 0.08, 1.75, (WX0 + WX1) / 2, PLAT_Y - 0.04, -1.0);                                  // the platform
    k.box("wood", CONSOLE.x1 - CONSOLE.x0, CONSOLE.y1 - PLAT_Y, CONSOLE.z1 - CONSOLE.z0, (CONSOLE.x0 + CONSOLE.x1) / 2, (PLAT_Y + CONSOLE.y1) / 2, (CONSOLE.z0 + CONSOLE.z1) / 2);
    k.box("dark", 0.02, 0.02, 0.01, 0, 0, 0);
    for (let i = 0; i < 34; i++) k.box("wood", 0.12, 3.0, 0.04, WX0 + 0.08 + i * 0.145, PLAT_Y + 1.5, -1.86);                // the slatted back wall
    k.box("dark", WX1 - WX0 + 0.2, 3.1, 0.04, 0, PLAT_Y + 1.5, -1.92);                                              // behind the slats
    k.box("dark", WX1 - WX0 + 0.2, 0.06, 1.9, 0, WY1 + 0.1, -0.95);                                                // the ceiling
    for (const x of [-1.9, -0.6, 0.6, 1.9]) k.add("can", new THREE.CylinderGeometry(0.05, 0.05, 0.05, 24), [x, WY1 + 0.045, -0.6]);
    return k.build(null, { wood: 1 / 1.2, dark: 1, can: 1 });
  }, []);
  const m = useMemo(() => ({
    wood: pbr("smoked_walnut_veneer", { tile: 1.2, tint: "#5E4334", rough: 0.9 }),
    dark: pbr("smoked_walnut_veneer", { tile: 1.2, tint: "#2A2220", rough: 1, key: "dark" }),
    can: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFF1DC", emissiveIntensity: 1.6 }),
  }), []);
  return <group>{built.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}</group>;
};
// the closed neighbour: its roll-down shutter in a steel frame, a padlocked bottom rail
const Neighbour = () => {
  const m = useMemo(() => ({ sh: pbr("painted_metal_shutter", { tile: 1.6, tint: "#8A93A3", metal: 0.4, rough: 0.9 }), box: new THREE.MeshStandardMaterial({ color: "#2A313C", roughness: 0.5, metalness: 0.6 }) }), []);
  return (
    <group position={[-6.1, 0, 0]}>
      <mesh material={m.sh} position={[0, 1.72, 0.07]}><planeGeometry args={[3.2, 3.4]} /></mesh>
      <mesh material={m.box} position={[0, 3.62, 0.14]}><boxGeometry args={[3.4, 0.4, 0.3]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} material={m.box} position={[s * 1.66, 1.7, 0.1]}><boxGeometry args={[0.1, 3.42, 0.12]} /></mesh>)}
      <mesh material={m.box} position={[0, 0.05, 0.1]}><boxGeometry args={[3.2, 0.06, 0.1]} /></mesh>
    </group>
  );
};
// the pavement, the kerb, the street; snow banked on the sill, at the wall's foot and along the kerb
const Ground = () => {
  const built = useMemo(() => {
    const k = new Kit();
    k.box("pave", 30, 0.14, 4.6, 0, -0.07, 2.3);
    k.box("kerb", 30, 0.16, 0.24, 0, -0.08, 4.72);
    return k.build(null, { pave: 1 / 2.4, kerb: 1 });
  }, []);
  const m = useMemo(() => ({
    pave: pbr("concrete_pavement", { tile: 1, tint: "#C9CED8", wet: 0.35 }),
    kerb: pbr("granite_tile", { tile: 1, tint: "#A4ACB8" }),
  }), []);
  const road = useMemo(() => pbr("asphalt_snow", { world: true, tile: 2.6, tint: "#B4BCCA", wet: 0.25, nScale: 1.2 }), []);
  const snow = useMemo(() => pbr("snow_02", { world: true, tile: 1.6, tint: "#E8EEF6", rough: 1, nScale: 0.8 }), []);
  // snow drifts as soft mounds (a half capsule laid along a line)
  const drift = (len, r, h) => { const g = new THREE.CapsuleGeometry(r, len, 6, 24); g.rotateZ(Math.PI / 2); g.scale(1, h / r, 1); return g; };
  const G = useMemo(() => ({ sill: drift(4.6, 0.11, 0.05), foot: drift(1.8, 0.16, 0.07), kerb: drift(24, 0.28, 0.12), kerb2: drift(6, 0.2, 0.09) }), []);
  return (
    <group>
      {built.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}
      <mesh material={road} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.16, 30]}><planeGeometry args={[80, 50.4]} /></mesh>
      <mesh geometry={G.sill} material={snow} position={[0, WY0 + 0.005, 0.02]} />
      <mesh geometry={G.foot} material={snow} position={[-4.6, 0.0, 0.12]} />
      <mesh geometry={G.foot} material={snow} position={[5.0, 0.0, 0.12]} />
      <mesh geometry={G.kerb} material={snow} position={[-2, -0.02, 5.0]} />
      <mesh geometry={G.kerb2} material={snow} position={[6, 0.0, 4.4]} />
      {/* a skin of fresh snow on the pavement in patches, lying 6 mm over the stone */}
      {[[-3.6, 1.6, 1.4], [2.4, 3.1, 1.1], [-0.8, 3.6, 0.9], [4.6, 1.2, 1.2], [-6.2, 3.4, 1.6]].map(([x, z, r], i) => (
        <mesh key={i} material={snow} position={[x, 0.006, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.6, 1, 1]}><circleGeometry args={[r, 40]} /></mesh>
      ))}
    </group>
  );
};

export const SHOP_FOG = 0.03;
export const ShopSet = ({ f }) => { useN46Invalidate(); return (
  <group>
    <FogAt density={SHOP_FOG} env={0.1} />
    <Sky zenith="#020C1E" mid="#07244B" horizon="#35649F" />
    <Ground />
    <ShopFront />
    <Display />
    <Neighbour />
    {TVS.map((tv) => <TV key={tv.id} tv={tv} f={f} m={TVM()} />)}
    <Cards />
    {/* across the street, behind the camera (seen in the opening's edges and lighting the scene's back) */}
    <group rotation={[0, Math.PI, 0]} position={[0, 0, 0]}><Facades z0={-17} seed={3} tint="#7E8496" /></group>
    <Snow f={f} box={{ c: [0.4, 3.3, 3.8], s: [11, 7.2, 8.4] }} n={9000} size={0.05} fog={SHOP_FOG} />
    <Snow f={f} box={{ c: [0, 6, 14], s: [30, 14, 16] }} n={9000} size={0.07} fog={SHOP_FOG} speed={0.9} />
    {/* the light: the window's own glow on the snow and the pavement, the display's ceiling spots, a street lamp over the kerb */}
    <pointLight position={[0, 2.0, 1.6]} intensity={3} distance={6} decay={1.6} color="#8FB8F0" />
    <Spot position={[-0.4, 3.32, -0.5]} target={[-1.2, 1.7, -1.6]} angle={0.9} penumbra={0.9} intensity={2.2} distance={5} decay={1.5} color="#FFD9A8" />
    <Spot position={[1.4, 3.32, -0.4]} target={[1.1, 0.6, -1.0]} angle={0.9} penumbra={0.9} intensity={2.2} distance={5} decay={1.5} color="#FFD9A8" />
    <Spot position={[1.8, 7.2, 5.2]} target={[0.2, 0, 1.8]} angle={0.75} penumbra={0.8} intensity={60} distance={20} decay={1.5} color="#FFCB8E" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0006} />
    <LightPool position={[0, 0.012, 1.3]} r={2.4} sx={1.6} color="#7FAEEB" opacity={0.18} />
    <LightPool position={[0.8, 0.012, 3.2]} r={3} color="#FFC07A" opacity={0.12} />
  </group>
); };
let _tvm = null;
const TVM = () => (_tvm ??= {
  bezel: new THREE.MeshStandardMaterial({ color: "#0B0D10", roughness: 0.32, metalness: 0.5 }),
  back: new THREE.MeshStandardMaterial({ color: "#16191E", roughness: 0.6, metalness: 0.3 }),
  chrome: new THREE.MeshStandardMaterial({ color: "#9AA3AF", roughness: 0.22, metalness: 0.95 }),
});
