// @ts-nocheck
// ★ V46 v2 (2026-12-21) — THE CLEAN KIT. Timur: "Keep a consistent, clean, a little bit more minimalist style … plus Jakarta Sans … keep that
//   font consistent … Make sure everything's aligned … Don't put it on this 3D television thing … floating text, 3D, like good looking, clean".
//   Every station in v2 builds its signs, figures, walls and floors from THIS file, so the film has ONE design system (CLAUDE.md 2026-12-21).
//
//   Text3D     — extruded 3-D type in Plus Jakarta Sans (TTF in public/fonts, OFL). Centred on its anchor. Geometry cached per string, so a
//                count-up (a string per frame) builds each string once. Deterministic: depends only on the props.
//   printTex   — a canvas print in Plus Jakarta Sans on the ONE plate style (kit canvasTex: font-race safe).
//   Plate      — the ONE sign: a thin rounded slab with a printed face (white-on-ink or ink-on-white). Use it for every label.
//   MetalWall, CleanFloor, Desk — plain quiet surroundings (brushed steel / matte paint / light oak), no busy textures.
//   PAL        — the palette. cash = CASH, Treasury bills = TBILL, every label = INK on PAPER or PAPER on INK, accent = ACCENT only.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { TTFLoader } from "three/examples/jsm/loaders/TTFLoader.js";
import { Font } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { canvasTex } from "./kit";
import { JAKARTA } from "../bnx/fonts";

export const PAL = {
  INK: "#16202e",        // text and dark plates
  PAPER: "#f4f1ea",      // light plates, paper
  STEEL: "#9aa1a8",      // vault steel, walls
  STEEL_DK: "#5d646c",
  WALL: "#c9ccd0",       // plain painted / brushed wall
  FLOOR: "#8d9095",      // polished concrete
  OAK: "#b48a5f",        // the one table wood (light oak, plain)
  CASH: "#7fa06a",       // banknote green
  TBILL: "#2f5d8a",      // Treasury bills: ONE colour, everywhere
  // ★ Timur 2026-12-21 evening: light Bankers blue (#005DC8 family, "pretty light, nothing too crazy") behind the filing, the desk scenes,
  //   the conveyor/fill bay and the opening vault; the end stays grey.
  BLUE_WALL: "#b3cdf0",  // a light-blue brushed wall (reads a little deeper under metalness)
  BLUE_FOG: "#c3d8f2",   // the bay haze / background
  BLUE_DESK: "#4a86d4",  // the desk top that was oak
  BILL_INK: "#0d2f5c",   // navy print on the white Treasury bill
  ACCENT: "#e0a83a",     // the one accent (a figure that matters), sparingly
  WHITE: "#ffffff",
};

// ---------- the font (three Font from the TTF; one per weight; loaded once per tab) ----------
const FONT = {};
const WEIGHT_FILE = { 600: "SemiBold", 700: "Bold", 800: "ExtraBold" };
// family: "figtree" (default — Timur 2026-12-21 evening: back to the Bankers font) | "jakarta" (only the $352 billion and $42M PER DAY figures)
const FAMILY_FILE = { figtree: "Figtree", jakarta: "PlusJakartaSans" };
export const jakartaFont = (weight = 700, family = "figtree") => {
  const w = WEIGHT_FILE[weight] ? weight : 700;
  const fam = FAMILY_FILE[family] ? family : "figtree";
  const key = fam + w;
  if (FONT[key]) return FONT[key];
  const rec = { font: null };
  FONT[key] = rec;
  const h = delayRender("ttf " + key);
  new TTFLoader().load(staticFile(`fonts/${FAMILY_FILE[fam]}-${WEIGHT_FILE[w]}.ttf`), (json) => { rec.font = new Font(json); continueRender(h); },
    undefined, (e) => { console.error("jakarta ttf", e); continueRender(h); });
  return rec;
};
// preload all three at import, so no station mounts a font mid-render (a font arriving one frame late = a one-frame pop)
[600, 700, 800].forEach((w) => { try { jakartaFont(w, "figtree"); jakartaFont(w, "jakarta"); } catch (e) {} });

const GEO = new Map();
const textGeo = (str, weight, size, depth, bevel, family = "figtree") => {
  const key = [str, weight, size, depth, bevel, family].join("|");
  if (GEO.has(key)) return GEO.get(key);
  const rec = jakartaFont(weight, family);
  if (!rec.font) return null;
  const g = new TextGeometry(str, { font: rec.font, size, depth, curveSegments: 6, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.6, bevelSegments: 2 });
  g.computeBoundingBox();
  const bb = g.boundingBox;
  g.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, -depth / 2);
  g.computeBoundingBox();
  GEO.set(key, g);
  return g;
};

/** Extruded type. align: "center" (default) | "left" | "right" — the anchor is the centre / left edge / right edge of the line's box.
 *  size is the cap-ish height in metres (font units: size = em). color/metal/rough: matte by default (Fern-like). */
export const Text3D = ({ text, size = 0.2, depth = 0.04, bevel = 0.004, weight = 700, color = PAL.INK, metalness = 0.1, roughness = 0.55,
  align = "center", position = [0, 0, 0], rotation = [0, 0, 0], opacity = 1, castShadow = true, emissive = "#000000", emissiveIntensity = 0, family = "figtree" }) => {
  const g = textGeo(String(text), weight, size, depth, bevel, family);
  if (!g) return null;
  const bb = g.boundingBox, wdt = bb.max.x - bb.min.x;
  const dx = align === "left" ? wdt / 2 : align === "right" ? -wdt / 2 : 0;
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={g} position={[dx, 0, 0]} castShadow={castShadow} receiveShadow>
        <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} transparent={opacity < 1} opacity={opacity}
          emissive={emissive} emissiveIntensity={emissiveIntensity} />
      </mesh>
    </group>
  );
};
/** the width of a Text3D string in metres (for aligning several lines on one edge) */
export const text3DWidth = (text, size = 0.2, weight = 700, depth = 0.04, bevel = 0.004, family = "figtree") => {
  const g = textGeo(String(text), weight, size, depth, bevel, family); if (!g) return 0;
  return g.boundingBox.max.x - g.boundingBox.min.x;
};

// ---------- printing (canvas) ----------
/** lines: [{ t, px, weight = 700, color, track = 0 }], drawn centred (or left at pad when align "left"), vertically centred as a block. */
export const printTex = (key, lines, { w = 2048, h = 1024, bg = PAL.PAPER, align = "center", pad = 120, gap = 0.28 } = {}) =>
  canvasTex("clean46_" + key, w, h, (ctx, W, H) => {
    if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); } else ctx.clearRect(0, 0, W, H);
    const tot = lines.reduce((a, l, i) => a + l.px + (i ? l.px * gap : 0), 0);
    let y = (H - tot) / 2;
    ctx.textBaseline = "top";
    lines.forEach((l, i) => {
      if (i) y += l.px * gap;
      ctx.font = `${l.weight || 700} ${l.px}px ${JAKARTA}`;
      if ("letterSpacing" in ctx) ctx.letterSpacing = (l.track || 0) + "px";
      ctx.fillStyle = l.color || PAL.INK;
      ctx.textAlign = align === "left" ? "left" : "center";
      // fit: shrink a line that would overrun the plate
      const max = W - pad * 2; let px = l.px;
      while (ctx.measureText(l.t).width > max && px > 10) { px -= 4; ctx.font = `${l.weight || 700} ${px}px ${JAKARTA}`; }
      ctx.fillText(l.t, align === "left" ? pad : W / 2, y + (l.px - px) / 2);
      y += l.px;
    });
  });

/** THE one sign. size [w, h] in metres; dark = paper text on ink (default light: ink on paper). Lines as printTex. */
export const Plate = ({ id, lines, size = [1.2, 0.5], dark = false, position = [0, 0, 0], rotation = [0, 0, 0], thick = 0.03, align = "center" }) => {
  const [W, H] = size;
  const px = 1024, tex = useMemo(() => printTex(id + (dark ? "_d" : "_l"),
    lines.map((l) => ({ ...l, color: l.color || (dark ? PAL.PAPER : PAL.INK) })),
    { w: Math.round(px * W / H), h: px, bg: dark ? PAL.INK : PAL.PAPER, align }), [id, dark, W, H]);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow><boxGeometry args={[W, H, thick]} /><meshStandardMaterial color={dark ? PAL.INK : PAL.PAPER} roughness={0.6} /></mesh>
      <mesh position={[0, 0, thick / 2 + 0.002]}><planeGeometry args={[W * 0.985, H * 0.97]} /><meshStandardMaterial map={tex} roughness={0.6} /></mesh>
    </group>
  );
};

// ---------- quiet surroundings ----------
const brushed = () => canvasTex("clean46_brushed", 1024, 1024, (ctx, W, H) => {
  // deterministic fine horizontal brushing (seeded), very low contrast — reads as metal, never as a pattern
  let s = 1234567; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  ctx.fillStyle = "#808080"; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) { const y = r() * H, a = 0.03 + r() * 0.05; ctx.fillStyle = r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; ctx.fillRect(0, y, W, 1 + r()); }
});
/** a plain brushed-steel wall (or painted when paint=true), w × h, facing +z */
export const MetalWall = ({ w = 12, h = 6, position = [0, 3, -3], rotation = [0, 0, 0], color = PAL.WALL, paint = false }) => {
  const t = useMemo(() => { if (paint) return null; const b = brushed().clone(); b.wrapS = b.wrapT = THREE.RepeatWrapping; b.repeat.set(w / 3, h / 3); b.needsUpdate = true; return b; }, [w, h, paint]);
  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={[w, h]} />
      <meshStandardMaterial color={color} roughness={paint ? 0.85 : 0.42} metalness={paint ? 0 : 0.55} roughnessMap={t || null} />
    </mesh>
  );
};
export const CleanFloor = ({ w = 20, d = 20, y = 0, color = PAL.FLOOR }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
    <planeGeometry args={[w, d]} /><meshStandardMaterial color={color} roughness={0.7} metalness={0.05} />
  </mesh>
);
/** a plain modern desk: light-oak top on two steel legs; top surface at y = h */
export const Desk = ({ w = 2.4, d = 1.1, h = 0.76, position = [0, 0, 0], top = PAL.OAK }) => (
  <group position={position}>
    <mesh position={[0, h - 0.02, 0]} castShadow receiveShadow><boxGeometry args={[w, 0.04, d]} /><meshStandardMaterial color={top} roughness={0.55} /></mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[s * (w / 2 - 0.12), (h - 0.04) / 2, 0]} castShadow><boxGeometry args={[0.05, h - 0.04, d * 0.85]} /><meshStandardMaterial color={PAL.STEEL_DK} metalness={0.6} roughness={0.4} /></mesh>
    ))}
  </group>
);

// ---------- motion helpers ----------
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
/** exponential ease-out (fast start, long soft settle) — Timur's "exponential, singular axis" move */
export const expoOut = (x) => { x = clamp01(x); return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x); };
export const expoInOut = (x) => { x = clamp01(x); if (x <= 0) return 0; if (x >= 1) return 1; return x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2; };
/** count-up label: value from a→b over [f0, f1] with expoOut, formatted by fmt */
export const countUp = (f, f0, f1, a, b, fmt = (v) => Math.round(v).toLocaleString("en-US")) => fmt(a + (b - a) * expoOut((f - f0) / Math.max(1, f1 - f0)));

/** ★ THE FLOATING FIGURE (used by BOTH $42M PER DAY moments — inflow and perday — so they are identical).
 *  A big extruded value with a small unit line under it, centred on `position`, facing +z. The value counts up from `from` to `to`
 *  over [f0, f1] (expoOut) then holds; the unit line fades in over the first 8 f. fmt turns the number into the printed string. */
/** ★ V46 v3 (Timur 2026-12-21: back to the v1 3-D film; only "$42 million per day" changes — no split-flap cards, the clean
 *  floating figure instead). v = the integer millions shown; light type with a soft glow so it reads in the navy fog. */
export const Figure42 = ({ v = 42, size = 0.8, a = 1, color = "#f4f7fb", unitColor = "#a9cbf3" }) => (
  <group>
    <Text3D text={"$" + v + "M"} size={size} depth={size * 0.22} bevel={size * 0.012} weight={800} color={color} position={[0, size * 0.32, 0]}
      family="jakarta" emissive="#ffffff" emissiveIntensity={0.28} metalness={0.05} roughness={0.5} />
    <Text3D text="PER DAY" size={size * 0.3} depth={size * 0.06} bevel={0} weight={600} color={unitColor} opacity={a} position={[0, -size * 0.55, 0]}
      family="jakarta" emissive={unitColor} emissiveIntensity={0.3} />
  </group>
);
export const FigureFloat = ({ f, f0, f1, from = 0, to, fmt = (v) => "$" + Math.round(v) + "M", unit = "PER DAY", size = 0.42,
  position = [0, 1.6, 0], rotation = [0, 0, 0], color = PAL.INK, unitColor = PAL.STEEL_DK }) => {
  const val = fmt(from + (to - from) * expoOut((f - f0) / Math.max(1, f1 - f0)));
  const a = clamp01((f - f0) / 8);
  if (f < f0) return null;
  return (
    <group position={position} rotation={rotation}>
      <Text3D text={val} size={size} depth={size * 0.22} bevel={size * 0.012} weight={800} color={color} position={[0, size * 0.32, 0]} family="jakarta" />
      {unit ? <Text3D text={unit} size={size * 0.3} depth={size * 0.06} bevel={0} weight={600} color={unitColor} opacity={a} position={[0, -size * 0.55, 0]} family="jakarta" /> : null}
    </group>
  );
};
