// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) builder T — THE NASDAQ MARKETSITE LED WRAP as a real display.
//   · The wrap is ONE continuous curved screen (no trim rings): the copy ROWS of the station's layout plus idle segments that fill every
//     other part of the 249° arc from the top of the street storey to the roof.
//   · Real pixel structure: the content is drawn clean on a canvas (≈160 px per metre); the lamps come from a tiled LAMP MASK in the
//     shader (16 × 16 SMD lamps per 0.48 m cabinet, the cabinet's dark border), sampled in METRES (attribute aM), mipmapped — so up close
//     the lamps and cabinet seams read, from afar they average to a smooth emissive picture. Unlit (MeshBasicMaterial): it IS the light.
//   · A row's copy changes like a real display: the old copy rolls up out of the row and the new one rolls up in (ROLL_F frames, eased).
//     Each row's canvas is drawn deterministically from its STATE KEY (content ids + quantised roll) and only redrawn when the key changes
//     (Remotion seeks at random and renders in chunks: nothing is carried between frames except that cache).
import * as THREE from "three";
import { canvasTex, clamp01, smoother } from "./kit";
import { BODY, FIGURE } from "./fonts3d";

export const AX = [-1.5, -1.5];             // the cylinder's axis (x, z) — the set's local coords (host block x < 0, z < 0)
export const R_LED = 7.5;
export const LED_Y0 = 7.0, LED_Y1 = 43.0;
export const PHI0 = (-79.5 * Math.PI) / 180, PHIL = (249 * Math.PI) / 180;   // three's cylinder angle θ: x = sin θ, z = cos θ; the corner = 45°
export const PXM = 160;                     // canvas px per metre of screen
export const ROLL_F = 6;                    // a copy change: 6 frames
const D2R = Math.PI / 180;

// ── where things are ────────────────────────────────────────────────────────────────────────────────────────────────────
// a point on the screen's face: θ (degrees, three convention), height y, standing `out` metres off the face → local [x, y, z]
export const onWrap = (thDeg, y, out = 0) => { const t = thDeg * D2R, r = R_LED + out; return [AX[0] + r * Math.sin(t), y, AX[1] + r * Math.cos(t)]; };
// a camera position in front of θ at distance d from the face (horizontal), height y, swung sideways by `side` degrees round the axis
export const camAt = (thDeg, d, y) => onWrap(thDeg, y, d);

// ── the lamp mask: one cabinet (0.48 m) = 16 × 16 lamps ────────────────────────────────────────────────────────────────────
export const CAB = 0.48;
const lampTex = () => {
  const t = canvasTex("n46_lamp", 256, 256, (c, w, h) => {
    c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
    const n = 16, p = w / n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i * p, y = j * p;
      // an SMD lamp: a bright rounded square with a soft halo, in a black louvre
      const g = c.createRadialGradient(x + p / 2, y + p / 2, 0, x + p / 2, y + p / 2, p * 0.62);
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.55, "rgba(235,240,255,0.92)"); g.addColorStop(0.8, "rgba(120,130,150,0.25)"); g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g; c.fillRect(x + 1, y + 1, p - 2, p - 2);
    }
    // the louvre shades: a dark line under every lamp row
    c.fillStyle = "rgba(0,0,0,0.55)"; for (let j = 1; j <= n; j++) c.fillRect(0, j * p - 2, w, 2);
    // the cabinet's border (a darker seam on two edges; tiles make it all four)
    c.fillStyle = "#000"; c.fillRect(0, 0, w, 3); c.fillRect(0, 0, 3, h);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
};
let LAMP = null;
// the average of the mask (its smallest mip) — the shader divides by it so the picture's brightness is the same near and far
const MASK_MEAN = 0.5;
/** the LED material: map = the row's content; `gain` its brightness */
export const ledMat = (map, gain = 1.35) => {
  if (!LAMP) LAMP = lampTex();
  const m = new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1, 1, 1) });
  m.userData.gain = { value: gain };
  m.onBeforeCompile = (s) => {
    s.uniforms.lampMap = { value: LAMP }; s.uniforms.lampGain = m.userData.gain;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aM;\nvarying vec2 vM;")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvM = aM;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D lampMap;\nuniform float lampGain;\nvarying vec2 vM;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        vec3 lampK = texture2D(lampMap, vM / ${CAB.toFixed(3)}).rgb;
        // no moiré: where a lamp covers fewer than ~5 screen pixels the lamps blend to their mean (a camera resolves them only up close);
        // the cabinet seams (every 0.48 m) stay as a fine antialiased dark grid until they too are sub-pixel
        vec2 cq = vM / ${CAB.toFixed(3)}; vec2 dq = fwidth(cq);
        float lpp = max(dq.x, dq.y) * 16.0;
        lampK = mix(lampK, vec3(${MASK_MEAN.toFixed(3)}), smoothstep(0.1, 0.24, lpp));
        vec2 ed = min(fract(cq), 1.0 - fract(cq));
        vec2 sl = 1.0 - smoothstep(vec2(0.004), vec2(0.004) + dq * 1.2, ed);
        float seam = max(sl.x, sl.y) * (1.0 - smoothstep(0.01, 0.03, max(dq.x, dq.y)));
        lampK *= 1.0 - 0.4 * seam;
        // the lit picture through the lamps, plus the unlit lamps' own faint grey-blue and the black louvres
        diffuseColor.rgb = (diffuseColor.rgb * ${(1 / MASK_MEAN).toFixed(3)} * lampGain + vec3(0.018, 0.024, 0.034)) * lampK + vec3(0.004, 0.005, 0.008);`);
  };
  m.customProgramCacheKey = () => "n46_led";
  return m;
};

// ── geometry: a cylinder segment θ ∈ [ta, tb] (degrees), y ∈ [y0, y1], radius r; uv 0..1 over the segment; aM in metres ─────────
export const segGeo = (ta, tb, y0, y1, r = R_LED) => {
  const n = Math.max(2, Math.ceil(Math.abs(tb - ta) / 1.25));
  const pos = [], nor = [], uv = [], am = [], idx = [];
  for (let j = 0; j <= 1; j++) for (let i = 0; i <= n; i++) {
    const t = (ta + ((tb - ta) * i) / n) * D2R, y = j ? y1 : y0;
    pos.push(r * Math.sin(t), y, r * Math.cos(t)); nor.push(Math.sin(t), 0, Math.cos(t));
    uv.push(i / n, j); am.push(R_LED * t, y);
  }
  for (let i = 0; i < n; i++) { const a = i, b = i + 1, c = i + n + 1, d = i + n + 2; idx.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("aM", new THREE.Float32BufferAttribute(am, 2));
  g.setIndex(idx); g.computeBoundingSphere();
  return g;
};

// ── the idle picture between messages: a calm dark-navy field with a soft, broad vertical gradient (what the wrap shows at rest under
//    the copy). Periodic in both directions (cosines over the tile), so the tile repeats without a seam; much quieter than any copy.
export const IDLE_W = 32, IDLE_H = 24;   // metres per tile
export const idleTex = (season) => {
  const t = canvasTex(`n46_idle2_${season}`, 512, 384, (c, w, h) => {
    const img = c.createImageData(w, h), d = img.data;
    const base = season === "dec" ? [4, 26, 62] : [6, 34, 82], lift = season === "dec" ? [10, 30, 52] : [12, 38, 66];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const v = 0.5 + 0.5 * Math.cos((y / h) * 6.2832), u = 0.5 + 0.5 * Math.cos((x / w) * 6.2832 + 1.3);
      const k = 0.65 * v * v + 0.35 * u * v;
      const i = (y * w + x) * 4;
      d[i] = base[0] + lift[0] * k; d[i + 1] = base[1] + lift[1] * k; d[i + 2] = base[2] + lift[2] * k; d[i + 3] = 255;
    }
    c.putImageData(img, 0, 0);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true;
  return t;
};
/** idle geometry: like segGeo but uv in metres / tile (continuous across segments) */
export const idleGeo = (ta, tb, y0, y1) => {
  const g = segGeo(ta, tb, y0, y1);
  const am = g.attributes.aM.array, uv = g.attributes.uv.array;
  for (let i = 0; i < uv.length / 2; i++) { uv[2 * i] = am[2 * i] / IDLE_W; uv[2 * i + 1] = am[2 * i + 1] / IDLE_H; }
  return g;
};

// ── type helpers (sizes in METRES of cap height; the canvas knows its px per metre) ─────────────────────────────────────────
const capRatio = new Map();
const capOf = (c, weight, fam) => {
  const key = weight + "|" + fam;
  if (capRatio.has(key)) return capRatio.get(key);
  c.save(); c.font = `${weight} 100px ${fam}`; const m = c.measureText("H"); c.restore();
  const r = (m.actualBoundingBoxAscent || 72) / 100; capRatio.set(key, r); return r;
};
/** set `s` centred on x with its baseline at yb (px); cap height capPx; never wider than maxW px (shrinks to fit). Returns the cap px used. */
export const say = (c, s, x, yb, capPx, { font = BODY, weight = 800, color = "#FFFFFF", track = 0.04, maxW = 1e9, align = "center", squeeze = 1 } = {}) => {
  const fam = font, r = capOf(c, weight, fam), sq = squeeze;
  let px = capPx / r;
  c.font = `${weight} ${px}px ${fam}`; if ("letterSpacing" in c) c.letterSpacing = `${px * track}px`;
  const mw = c.measureText(s).width * sq; if (mw > maxW) { px *= maxW / mw; c.font = `${weight} ${px}px ${fam}`; if ("letterSpacing" in c) c.letterSpacing = `${px * track}px`; }
  c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  c.save(); c.translate(x, 0); c.scale(sq, 1); c.fillText(s, 0, yb); c.restore();
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return px * r;
};
/** a counter in tabular figures: every digit on the same advance, commas/$ narrower, centred on x. Returns the cap px used. */
export const counter = (c, s, x, yb, capPx, { color = "#FFFFFF", maxW = 1e9, font = FIGURE, weight = 400, squeeze = 0.8 } = {}) => {
  const r = capOf(c, weight, font), sq = squeeze;
  let px = capPx / r;
  const adv = () => { c.font = `${weight} ${px}px ${font}`; let dw = 0; for (const d of "0123456789") dw = Math.max(dw, c.measureText(d).width); return { dw: dw * 1.02 * sq, cw: c.measureText(",").width * 1.15 * sq, sw: c.measureText("$").width * 1.05 * sq }; };
  const width = (a) => [...s].reduce((t, ch) => t + (ch === "," || ch === "." ? a.cw : ch === "$" ? a.sw : a.dw), 0);
  let a = adv(); const w0 = width(a); if (w0 > maxW) { px *= maxW / w0; a = adv(); }
  const W = width(a); let cx = x - W / 2;
  c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "alphabetic";
  for (const ch of s) { const w = ch === "," || ch === "." ? a.cw : ch === "$" ? a.sw : a.dw; c.save(); c.translate(cx + w / 2, yb); c.scale(sq, 1); c.fillText(ch, 0, 0); c.restore(); cx += w; }
  return { cap: px * r, w: W };
};
/** a thin rule */
export const rule = (c, x0, x1, y, th, color = "rgba(179,206,239,0.9)") => { c.fillStyle = color; c.fillRect(x0, y - th / 2, x1 - x0, th); };

// ── a copy ROW ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// row: { id, y0, y1, ta, tb (degrees: the copy segment), thc (the copy's centre θ), span (degrees the copy may use), events: [[frame, key]] }
// content(key, c, w, h, ctx) draws that copy; ctx = { cx (px), maxW (px), M (px per metre) }. "" = the row's own blank (the row's base).
/** the row's state at frame f: the copy before and after the last change, and its roll 0..1 */
export const rowState = (row, f) => {
  let cur = "", prev = "", t = 1;
  for (const [at, key] of row.events) {
    const a = at - (row.lead ?? ROLL_F - 1), b = a + (row.dur ?? ROLL_F);   // ends 1 frame after the word's first frame
    if (f < a) break;
    prev = cur; cur = key; t = clamp01((f - a) / (b - a));
  }
  return { cur, prev, t: smoother(t) };
};
/** draw a row's canvas for its state (the old copy rolling up and out, the new rolling up in) */
export const drawRow = (c, w, h, row, st, content, bg) => {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  bg(c, w, h);
  const span = (row.span ?? 70) * D2R * R_LED * PXM;
  const ctx = { cx: ((row.thc - row.ta) / (row.tb - row.ta)) * w, maxW: span, M: PXM, w, h };
  const one = (key, dy) => { if (!key) return; c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.translate(0, dy); content(key, c, w, h, ctx); c.restore(); };
  if (st.t >= 1 || !st.prev) { if (st.t >= 1) one(st.cur, 0); else one(st.cur, (1 - st.t) * h); }
  else { one(st.prev, -st.t * h); one(st.cur, (1 - st.t) * h); }
};
/** quantised key of a row's state (a roll in 24 steps) */
export const rowKey = (row, st) => `${row.id}|${st.prev}|${st.cur}|${Math.round(st.t * 24)}`;
