// @ts-nocheck
// ★ V45 v5 builder A — THE NASDAQ MARKETSITE BROADCAST STUDIO ON LISTING DAY (station "listing", 257–419).
//   The real thing at 4 Times Square: the curved floor-to-ceiling LED video wall (0.5-m LED cabinets with their seams), a glossy dark
//   stone floor with the wall reflected in it, the presenters' podium with the Nasdaq name lit on its front, a broadcast camera on its
//   pedestal in the foreground, two box trusses under the black ceiling with rows of studio fixtures (fresnels / PARs with yokes,
//   barn doors, safety cables), blue-and-white confetti drifting down through the light (deterministic from f), confetti on the floor.
//   The wall's content arrives one item at a time on its word (a real LED-wall wipe, 6 f, left to right):
//   JUNE 12, 2026 ("June 12,") · the SpaceX wordmark ("SpaceX's") · NASDAQ: SPCX ("Nasdaq,") · FIRST TRADE ("hundred") · $150.00 ("fifty").
//   Surfaces: Marble012 (ambientCG, tinted near-black, polished) floor; fabric_pattern_07 (Poly Haven) acoustic walls; Metal009 (ambientCG)
//   brushed aluminium truss / podium trim / camera pedestal; every map CC0 (public/tex/SOURCES_A.md).
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, Glow, rnd, clamp01, smoother } from "./kit";
import { bevelBox, Shaft } from "./mx";
import { FIGURE, BODY } from "./fonts3d";
import { useA46Invalidate, apbr } from "./a46_pbr";

// ── the plan (station-local metres) ──────────────────────────────────────────────────────────────────────────────────────
export const SW = { R: 10, th: (62 * Math.PI) / 180, y0: 0.32, y1: 6.62, ceil: 7.1 };   // the LED wall: a cylinder arc about the origin
const ns = { noShadow: true };
// the wall's items (centre height, height, width in metres; key = their canvas). The price is the biggest type.
export const ITEMS = {
  date: { y: 4.95, h: 0.62, w: 3.1 },
  spacex: { y: 4.05, h: 0.95, w: 3.3 },
  ticker: { y: 3.22, h: 0.52, w: 3.0 },
  first: { y: 2.73, h: 0.3, w: 1.9 },
  price: { y: 2.12, h: 0.86, w: 2.75 },
};
export const PODIUM = { p: [-1.05, 0, -6.4], ry: 0.16 };
export const PEDCAM = { p: [-2.7, 0, -2.3], ry: 0.42 };

// a strip of the curved wall (inside face toward the origin): θ from −z toward +x; u runs left → right as seen from the centre
const arcStrip = (R, th0, th1, y0, y1, seg, u0 = 0, u1 = 1) => {
  const pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, th = th0 + (th1 - th0) * t, s = Math.sin(th), c = Math.cos(th);
    for (const [y, v] of [[y0, 0], [y1, 1]]) { pos.push(R * s, y, -R * c); nor.push(-s, 0, c); uv.push(u0 + (u1 - u0) * t, v); }
  }
  for (let i = 0; i < seg; i++) { const a = i * 2; idx.push(a, a + 2, a + 3, a, a + 3, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
};

// ── the logos, drawn by hand (no downloads) ──────────────────────────────────────────────────────────────────────────────
// the Nasdaq wordmark: lower-case "nasdaq" in a heavy geometric sans with the chevron mark (two angled bars and a short tail) before it
export const drawNasdaq = (c, x, y, px, color = "#FFFFFF") => {
  c.save(); c.fillStyle = color; c.textBaseline = "alphabetic"; c.textAlign = "left";
  const s = px / 100;
  // the mark: a chunky chevron of three parallelograms (the "N"-like bracket of the current Nasdaq mark)
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 * s, y); c.lineTo(x + 44 * s, y - 62 * s); c.lineTo(x + 28 * s, y - 62 * s); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x + 30 * s, y); c.lineTo(x + 46 * s, y); c.lineTo(x + 74 * s, y - 62 * s); c.lineTo(x + 58 * s, y - 62 * s); c.closePath(); c.fill();
  c.globalAlpha = 0.75; c.beginPath(); c.moveTo(x + 60 * s, y); c.lineTo(x + 76 * s, y); c.lineTo(x + 86 * s, y - 22 * s); c.lineTo(x + 70 * s, y - 22 * s); c.closePath(); c.fill(); c.globalAlpha = 1;
  c.font = `800 ${px}px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = `${-0.02 * px}px`;
  c.fillText("nasdaq", x + 98 * s, y);
  const w = 98 * s + c.measureText("nasdaq").width;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.restore();
  return w;
};
// the SpaceX wordmark: wide, square-cut capitals, the X's rising stroke running on into the long tapered swoosh that arcs back over the word
export const drawSpaceX = (c, cx, base, capH, color = "#FFFFFF") => {
  c.save(); c.fillStyle = color; c.strokeStyle = color;
  const em = capH / 0.72;
  c.font = `700 ${em}px ${BODY}`; c.textBaseline = "alphabetic"; c.textAlign = "left";
  if ("letterSpacing" in c) c.letterSpacing = `${0.06 * em}px`;
  const sx = 1.42;                                          // the extended (wide) letterforms
  const wS = c.measureText("SPACE").width * sx, wX = capH * 0.95, gap = 0.1 * em;
  const total = wS + gap + wX, x0 = cx - total / 2;
  c.save(); c.translate(x0, base); c.scale(sx, 1); c.fillText("SPACE", 0, 0); c.restore();
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  const xa = x0 + wS + gap, t = capH * 0.15;              // the X: two strokes; the falling one is plain
  const bar = (ax, ay, bx, by, w0, w1) => {
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    c.beginPath(); c.moveTo(ax + nx * w0 / 2, ay + ny * w0 / 2); c.lineTo(bx + nx * w1 / 2, by + ny * w1 / 2); c.lineTo(bx - nx * w1 / 2, by - ny * w1 / 2); c.lineTo(ax - nx * w0 / 2, ay - ny * w0 / 2); c.closePath(); c.fill();
  };
  bar(xa, base - capH, xa + wX, base, t, t);
  // the rising stroke from the lower left; above the X it carries on as the swoosh: a tapering arc up and back over SPACE
  bar(xa, base, xa + wX * 0.62, base - capH * 0.66, t, t * 0.9);
  c.beginPath();
  const p0 = [xa + wX * 0.62, base - capH * 0.66];
  const tip = [x0 + wS * 0.18, base - capH * 1.42];
  const ctl1 = [xa + wX * 1.25, base - capH * 1.55], ctl2 = [x0 + wS * 0.55, base - capH * 1.95];
  // outer edge then inner edge (the band thins to a point)
  c.moveTo(p0[0] + t * 0.45, p0[1] + t * 0.2);
  c.bezierCurveTo(ctl1[0] + t * 0.9, ctl1[1], ctl2[0], ctl2[1] - t * 0.6, tip[0], tip[1]);
  c.bezierCurveTo(ctl2[0], ctl2[1] + t * 0.35, ctl1[0] - t * 0.4, ctl1[1] + t * 0.8, p0[0] - t * 0.45, p0[1] - t * 0.2);
  c.closePath(); c.fill();
  c.restore();
  return total;
};

// ── the wall: base picture (the listing-day graphic that is up before the first word) ──────────────────────────────────────
const LEDBLUE = "#0A4FC4";
const wallBaseTex = () => canvasTex("a46_wallbase", 4096, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#04163F"); g.addColorStop(0.45, "#0A3A9A"); g.addColorStop(1, "#05205A");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // soft diagonal light bands (the house motion graphic, frozen)
  for (let i = 0; i < 14; i++) {
    const x = rnd(i * 3.1) * w, wd = 60 + rnd(i * 5.3) * 260, a = 0.04 + rnd(i * 7.7) * 0.08;
    c.save(); c.translate(x, 0); c.transform(1, 0, -0.55, 1, 0, 0);
    const gg = c.createLinearGradient(0, 0, wd, 0); gg.addColorStop(0, "rgba(120,190,255,0)"); gg.addColorStop(0.5, `rgba(120,190,255,${a})`); gg.addColorStop(1, "rgba(120,190,255,0)");
    c.fillStyle = gg; c.fillRect(0, 0, wd, h); c.restore();
  }
  // the listing-day graphic: a star field over the Earth's limb (the planet's night side below, a thin lit atmosphere along the curve)
  // faint blue nebula clouds behind the stars
  for (let i = 0; i < 9; i++) { const x = rnd(i * 13.7 + 5) * w, y = h * (0.15 + 0.5 * rnd(i * 3.3 + 1)), r = 180 + rnd(i * 9.1) * 320; const ng = c.createRadialGradient(x, y, 0, x, y, r); ng.addColorStop(0, `rgba(90,160,255,${0.08 + 0.08 * rnd(i)})`); ng.addColorStop(1, "rgba(90,160,255,0)"); c.fillStyle = ng; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 1600; i++) { const x = rnd(i + 11) * w, y = rnd(i + 17) * h * 0.86, r = rnd(i + 29) < 0.08 ? 4.2 : 2.1; c.fillStyle = `rgba(215,232,255,${0.35 + 0.6 * rnd(i + 23)})`; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
  const R0 = w * 0.32, cy0 = h * 0.8 + R0;
  c.save(); c.beginPath(); c.arc(w / 2, cy0, R0, 0, 6.283); c.closePath(); c.clip();
  const pg = c.createLinearGradient(0, h * 0.75, 0, h); pg.addColorStop(0, "#0B3C8C"); pg.addColorStop(0.08, "#062457"); pg.addColorStop(1, "#020B22");
  c.fillStyle = pg; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) { const x = w / 2 + (rnd(i + 401) - 0.5) * 2 * R0, y = h * 0.8 + rnd(i + 409) * h * 0.2; c.fillStyle = `rgba(255,205,140,${0.15 + 0.35 * rnd(i + 3)})`; c.fillRect(x, y, 2, 2); }   // city lights on the night side
  c.restore();
  c.save(); c.shadowColor = "rgba(120,200,255,1)"; c.shadowBlur = 40; c.strokeStyle = "rgba(170,225,255,0.95)"; c.lineWidth = 5;
  c.beginPath(); c.arc(w / 2, cy0, R0, Math.PI * 1.0, Math.PI * 2.0); c.stroke();
  c.shadowBlur = 90; c.strokeStyle = "rgba(60,150,255,0.5)"; c.lineWidth = 22; c.beginPath(); c.arc(w / 2, cy0 - 14, R0, Math.PI * 1.0, Math.PI * 2.0); c.stroke(); c.restore();
  // the middle panel where the listing type sits: a deeper field with a thin light frame
  const mx = w / 2, mw = w * 0.17;
  const cg = c.createRadialGradient(mx, h * 0.48, 10, mx, h * 0.48, mw); cg.addColorStop(0, "rgba(10,80,210,0.55)"); cg.addColorStop(1, "rgba(4,22,63,0)");
  c.fillStyle = cg; c.fillRect(mx - mw, 0, mw * 2, h);
  // the Nasdaq name on both wings (the studio's own signage), and a slim ticker band near the foot
  const wing = (x) => { c.globalAlpha = 0.92; drawNasdaq(c, x, h * 0.56, 150, "#FFFFFF"); c.globalAlpha = 1; };
  wing(w * 0.06); wing(w * 0.79);
  c.fillStyle = "rgba(2,12,36,0.9)"; c.fillRect(0, h * 0.92, w, h * 0.07);
  c.fillStyle = "rgba(120,190,255,0.8)"; c.fillRect(0, h * 0.92, w, 3); c.fillRect(0, h * 0.99 - 3, w, 3);
  c.font = `700 40px ${BODY}`; c.fillStyle = "rgba(230,240,255,0.92)"; c.textBaseline = "middle";
  for (let x = 30; x < w; x += 700) { drawNasdaq(c, x, h * 0.955 + 16, 36, "rgba(230,240,255,0.92)"); c.fillText("MARKETSITE", x + 260, h * 0.955); }
  // the LED cabinet seams: every 0.5 m (the wall is 2 R θ ≈ 21.6 m wide, 5.38 m high)
  const arcLen = 2 * SW.R * SW.th, hm = SW.y1 - SW.y0;
  c.fillStyle = "rgba(0,0,0,0.24)";
  for (let m = 0.5; m < arcLen; m += 0.5) c.fillRect(Math.round((m / arcLen) * w) - 1, 0, 2, h);
  for (let m = 0.5; m < hm; m += 0.5) c.fillRect(0, Math.round((1 - m / hm) * h) - 1, w, 2);
});
// one item's canvas (transparent ground, white type with a faint LED bloom)
const PXW = { date: 2048, spacex: 2048, ticker: 2048, first: 1536, price: 3072 };
export const CAPS = {};   // measured cap heights in metres (for the report)
const itemTex = (id) => {
  const it = ITEMS[id], W = PXW[id], H = Math.round((W * it.h) / it.w);
  return canvasTex("a46_item_" + id, W, H, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.shadowColor = "rgba(140,200,255,0.75)"; c.shadowBlur = h * 0.06;
    c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "alphabetic";
    const fit = (s, font, maxW, maxCap, track = 0) => {
      let px = 400; c.font = font(px); if ("letterSpacing" in c) c.letterSpacing = `${px * track}px`;
      const mm = c.measureText("H"), cap0 = mm.actualBoundingBoxAscent || px * 0.72;
      px = (px * maxCap) / cap0; c.font = font(px); if ("letterSpacing" in c) c.letterSpacing = `${px * track}px`;
      const tw = c.measureText(s).width; if (tw > maxW) { px *= maxW / tw; c.font = font(px); if ("letterSpacing" in c) c.letterSpacing = `${px * track}px`; }
      return { px, cap: (c.measureText("H").actualBoundingBoxAscent || px * 0.72) };
    };
    if (id === "date") {
      const f = fit("JUNE 12, 2026", (p) => `400 ${p}px ${FIGURE}`, w * 0.94, h * 0.78, 0.03);
      c.fillText("JUNE 12, 2026", w / 2, h * 0.5 + f.cap / 2); CAPS.date = (f.cap / h) * it.h;
    } else if (id === "spacex") {
      const capH = h * 0.4; drawSpaceX(c, w / 2, h * 0.86, capH); CAPS.spacex = (capH / h) * it.h;
    } else if (id === "ticker") {
      const f = fit("NASDAQ: SPCX", (p) => `800 ${p}px ${BODY}`, w * 0.94, h * 0.7, 0.04);
      c.fillText("NASDAQ: SPCX", w / 2, h * 0.5 + f.cap / 2); CAPS.ticker = (f.cap / h) * it.h;
    } else if (id === "first") {
      c.fillStyle = "#9CCBFF";
      const f = fit("FIRST TRADE", (p) => `700 ${p}px ${BODY}`, w * 0.78, h * 0.62, 0.22);
      c.fillText("FIRST TRADE", w / 2 + f.px * 0.11, h * 0.5 + f.cap / 2); CAPS.first = (f.cap / h) * it.h;
      // two short rules either side
      c.shadowBlur = 0; c.fillRect(w * 0.02, h * 0.5 - 3, w * 0.06, 6); c.fillRect(w * 0.92, h * 0.5 - 3, w * 0.06, 6);
    } else if (id === "price") {
      const f = fit("$150.00", (p) => `400 ${p}px ${FIGURE}`, w * 0.95, h * 0.84, 0.03);
      c.fillText("$150.00", w / 2, h * 0.5 + f.cap / 2); CAPS.price = (f.cap / h) * it.h;
    }
    if ("letterSpacing" in c) c.letterSpacing = "0px";
  });
};
// the wipe: the item's strip grows from its left edge (geometry cached per 1/40 step; u follows, so the type never squashes)
const stripCache = new Map();
const itemGeo = (id, rev) => {
  const q = Math.max(1, Math.round(clamp01(rev) * 40)), k = id + q;
  if (stripCache.has(k)) return stripCache.get(k);
  const it = ITEMS[id], R = SW.R - 0.012, half = it.w / 2 / R, r = q / 40;
  const g = arcStrip(R, -half, -half + 2 * half * r, it.y - it.h / 2, it.y + it.h / 2, Math.max(2, Math.round(48 * r)), 0, r);
  stripCache.set(k, g); return g;
};
const itemMats = {};
const itemMat = (id) => (itemMats[id] ??= new THREE.MeshBasicMaterial({ map: itemTex(id), transparent: true, depthWrite: false, toneMapped: false, fog: true, side: THREE.DoubleSide }));
const WallItem = ({ id, rev }) => (rev <= 0.001 ? null : <mesh geometry={itemGeo(id, rev)} material={itemMat(id)} renderOrder={3} userData={ns} />);
// the wipe's leading edge: a thin bright LED column that travels with it (a real wall's transition), only while it moves
const edgeMat = new THREE.MeshBasicMaterial({ color: "#BFE0FF", transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
const WipeEdge = ({ id, rev }) => {
  if (rev <= 0.02 || rev >= 0.98) return null;
  const it = ITEMS[id], R = SW.R - 0.014, half = it.w / 2 / R, th = -half + 2 * half * rev;
  return <mesh position={[R * Math.sin(th), it.y, -R * Math.cos(th)]} rotation={[0, -th, 0]} material={edgeMat} renderOrder={4} userData={ns}><planeGeometry args={[0.035, it.h * 1.04]} /></mesh>;
};

// ── materials (built once) ────────────────────────────────────────────────────────────────────────────────────────────────
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    floor: apbr("Marble012", [6, 6], { color: "#1B2230", rough: 0.32, ns: 0.35, env: 0.5 }),
    fabric: apbr("fabric_pattern_07", [10, 2], { color: "#121C33", rough: 1, ns: 1.2, env: 0.12 }),
    ceil: apbr("fabric_pattern_07", [10, 10], { color: "#070C17", rough: 1, ns: 1, env: 0.08 }),
    alu: apbr("Metal009", [1, 4], { color: "#C9D2DC", rough: 0.55, metal: 0.9, env: 0.9 }),
    blackMetal: apbr("Metal009", [1, 2], { color: "#1A1D23", rough: 0.62, metal: 0.55, env: 0.35 }),
    plinth: apbr("Metal009", [8, 0.3], { color: "#0E1420", rough: 0.45, metal: 0.7, env: 0.5 }),
    lacquer: new THREE.MeshPhysicalMaterial({ color: "#0B2E78", roughness: 0.22, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.9 }),
    lens: new THREE.MeshBasicMaterial({ color: "#FFF4DE", toneMapped: false }),
    lensBlue: new THREE.MeshBasicMaterial({ color: "#BFDBFF", toneMapped: false }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#0A0F18", roughness: 0.05, metalness: 0.2, clearcoat: 1, envMapIntensity: 1.2 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#121316", roughness: 0.85 }),
    wallBase: new THREE.MeshBasicMaterial({ map: wallBaseTex(), toneMapped: false, fog: true }),
  };
  return M;
};

// ── the curved LED wall with its plinth and the acoustic wings ───────────────────────────────────────────────────────────
const Wall = () => {
  const m = mats();
  const g = useMemo(() => ({
    led: arcStrip(SW.R, -SW.th, SW.th, SW.y0, SW.y1, 160),
    plinth: arcStrip(SW.R - 0.05, -SW.th - 0.01, SW.th + 0.01, 0, SW.y0, 120),
    lip: arcStrip(SW.R - 0.06, -SW.th - 0.01, SW.th + 0.01, SW.y0 - 0.03, SW.y0 + 0.012, 120),
    head: arcStrip(SW.R - 0.05, -SW.th - 0.01, SW.th + 0.01, SW.y1, SW.ceil, 120),
    wingL: arcStrip(SW.R + 0.2, -SW.th - 1.0, -SW.th - 0.005, 0, SW.ceil, 60),
    wingR: arcStrip(SW.R + 0.2, SW.th + 0.005, SW.th + 1.0, 0, SW.ceil, 60),
  }), []);
  // the plinth's lip and the bezel under the wall: tinted, on their own radii (never coplanar)
  return (
    <group>
      <mesh geometry={g.led} material={m.wallBase} userData={ns} />
      <mesh geometry={g.plinth} material={m.plinth} userData={ns} />
      <mesh geometry={g.lip} material={m.alu} userData={ns} />
      <mesh geometry={g.head} material={m.fabric} userData={ns} />
      <mesh geometry={g.wingL} material={m.fabric} userData={ns} />
      <mesh geometry={g.wingR} material={m.fabric} userData={ns} />
    </group>
  );
};

// ── the floor: polished dark stone + its reflection (a 20 % reflector a few mm above, transparent, under everything else) ────
const Floor = () => {
  const m = mats();
  const refl = useMemo(() => {
    const sh = { ...Reflector.ReflectorShader, fragmentShader: Reflector.ReflectorShader.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0 )", "blendOverlay( base.rgb, color ), 0.3 )") };
    const r = new Reflector(new THREE.CircleGeometry(12.5, 96), { textureWidth: 540, textureHeight: 960, color: 0x9AA6B8, clipBias: 0.003, multisample: 0, shader: sh });
    r.material.transparent = true; r.material.depthWrite = false; r.material.polygonOffset = true; r.material.polygonOffsetFactor = -1; r.material.polygonOffsetUnits = -1;
    r.rotation.x = -Math.PI / 2; r.position.set(0, 0.004, -3); r.userData.noShadow = true; r.renderOrder = 1;
    return r;
  }, []);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -3]} material={m.floor} receiveShadow><circleGeometry args={[13, 96]} /></mesh>
      <primitive object={refl} />
      {/* the ceiling (black acoustic fabric) — it never casts the key's shadow */}
      <mesh rotation-x={Math.PI / 2} position={[0, SW.ceil, -3]} material={m.ceil} userData={ns}><circleGeometry args={[13, 64]} /></mesh>
    </group>
  );
};

// ── a box truss (four chords, ladder rungs, zig-zag lacing) across the studio, with its fixtures ─────────────────────────────
const Truss = ({ z, y = 6.25, x0 = -6.5, x1 = 6.5 }) => {
  const m = mats();
  const geo = useMemo(() => {
    const parts = [], s = 0.29, r = 0.024, L = x1 - x0;
    const cyl = (a, b, rr) => {
      const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), len = d.length();
      const g = new THREE.CylinderGeometry(rr, rr, len, 10, 1);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
      g.applyQuaternion(q); g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return g;
    };
    const C = [[-s / 2, -s / 2], [s / 2, -s / 2], [s / 2, s / 2], [-s / 2, s / 2]];
    for (const [cy, cz] of C) parts.push(cyl([x0, cy, cz], [x1, cy, cz], r));
    const step = 0.5;
    for (let x = x0; x < x1 - 0.01; x += step) {
      for (let k = 0; k < 4; k++) { const a = C[k], b = C[(k + 1) % 4]; parts.push(cyl([x, a[0], a[1]], [x, b[0], b[1]], 0.011)); parts.push(cyl([x, a[0], a[1]], [x + step, b[0], b[1]], 0.01)); }
    }
    return mergeGeometries(parts);
  }, [z, y, x0, x1]);
  return <mesh geometry={geo} material={m.alu} position={[0, y, z]} />;
};

// a studio fresnel / PAR on its yoke, hung from the truss's bottom chord, aimed at `aim` (station-local)
const Fixture = ({ p, aim, blue = false }) => {
  const m = mats();
  const q = useMemo(() => {
    const d = new THREE.Vector3(aim[0] - p[0], aim[1] - p[1], aim[2] - p[2]).normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d);
  }, [p[0], p[1], p[2], aim[0], aim[1], aim[2]]);
  const e = useMemo(() => new THREE.Euler().setFromQuaternion(q), [q]);
  return (
    <group position={p}>
      {/* the clamp and the yoke */}
      <mesh position={[0, 0.03, 0]} material={m.blackMetal} geometry={bevelBox(0.08, 0.06, 0.1, 0.008, 2)} />
      <mesh position={[0, -0.05, 0]} material={m.blackMetal}><cylinderGeometry args={[0.012, 0.012, 0.1, 10]} /></mesh>
      <group position={[0, -0.12, 0]} rotation={e}>
        <mesh position={[-0.15, 0, 0]} material={m.blackMetal} geometry={bevelBox(0.018, 0.26, 0.04, 0.005, 2)} />
        <mesh position={[0.15, 0, 0]} material={m.blackMetal} geometry={bevelBox(0.018, 0.26, 0.04, 0.005, 2)} />
        <mesh position={[0, 0.13, 0]} material={m.blackMetal} geometry={bevelBox(0.32, 0.02, 0.04, 0.005, 2)} />
        {/* the can, its cooling fins, the lens and the barn doors */}
        <mesh position={[0, -0.02, 0]} material={m.blackMetal}><cylinderGeometry args={[0.12, 0.13, 0.32, 48]} /></mesh>
        {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0, 0.06 - i * 0.04, 0]} material={m.blackMetal}><torusGeometry args={[0.128, 0.006, 6, 48]} /></mesh>)}
        <mesh position={[0, -0.185, 0]} rotation-x={Math.PI / 2} material={m.blackMetal}><torusGeometry args={[0.12, 0.014, 8, 48]} /></mesh>
        <mesh position={[0, -0.181, 0]} rotation-x={Math.PI / 2} material={blue ? m.lensBlue : m.lens} userData={ns}><circleGeometry args={[0.108, 48]} /></mesh>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation-y={(i * Math.PI) / 2}>
            <mesh position={[0, -0.23, 0.13]} rotation-x={-0.5} material={m.blackMetal} geometry={bevelBox(0.2, 0.004, 0.11, 0.002, 1)} />
          </group>
        ))}
      </group>
    </group>
  );
};

// ── the presenters' podium: a lacquered Nasdaq-blue lectern with brushed trim, the Nasdaq name lit on its front, a gooseneck mic ──
const podiumFrontTex = () => canvasTex("a46_podiumfront", 1024, 1536, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0C3A96"); g.addColorStop(1, "#061E52"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.025})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  c.fillStyle = "rgba(160,205,255,0.9)"; c.fillRect(60, h * 0.22, w - 120, 4);
  c.save(); const px = 150; c.font = `800 ${px}px ${BODY}`; const tw = 98 * px / 100 + c.measureText("nasdaq").width; c.restore();
  drawNasdaq(c, (w - tw) / 2, h * 0.47, 150, "#FFFFFF");
  c.fillStyle = "rgba(160,205,255,0.9)"; c.fillRect(60, h * 0.56, w - 120, 4);
});
const Podium = () => {
  const m = mats();
  const front = useMemo(() => new THREE.MeshPhysicalMaterial({ map: podiumFrontTex(), roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06, emissive: "#ffffff", emissiveMap: podiumFrontTex(), emissiveIntensity: 0.35, envMapIntensity: 0.9 }), []);
  return (
    <group position={PODIUM.p} rotation-y={PODIUM.ry}>
      {/* the plinth and the body */}
      <mesh position={[0, 0.04, 0]} material={m.alu} geometry={bevelBox(0.82, 0.08, 0.62, 0.012, 3)} />
      <mesh position={[0, 0.6, 0]} material={m.lacquer} geometry={bevelBox(0.7, 1.04, 0.5, 0.02, 4)} />
      {/* the lit front panel (6 mm proud of the body) */}
      <mesh position={[0, 0.6, 0.256]} material={front} geometry={bevelBox(0.6, 0.92, 0.008, 0.003, 2)} />
      {/* the slanted reading desk with its brushed edge */}
      <group position={[0, 1.16, -0.02]} rotation-x={0.26}>
        <mesh material={m.lacquer} geometry={bevelBox(0.78, 0.05, 0.56, 0.015, 3)} />
        <mesh position={[0, 0.0, 0.287]} material={m.alu} geometry={bevelBox(0.8, 0.06, 0.016, 0.006, 2)} />
      </group>
      {/* the gooseneck microphone */}
      <group position={[0.22, 1.2, -0.16]}>
        <mesh material={m.blackMetal}><cylinderGeometry args={[0.03, 0.035, 0.05, 24]} /></mesh>
        <mesh position={[0, 0.16, 0.05]} rotation-x={0.35} material={m.blackMetal}><cylinderGeometry args={[0.006, 0.006, 0.32, 12]} /></mesh>
        <mesh position={[0, 0.31, 0.11]} rotation-x={1.1} material={m.rubber}><cylinderGeometry args={[0.014, 0.011, 0.07, 16]} /></mesh>
      </group>
    </group>
  );
};

// ── a broadcast camera on its studio pedestal (foreground depth) ─────────────────────────────────────────────────────────
const PedCam = () => {
  const m = mats();
  return (
    <group position={PEDCAM.p} rotation-y={PEDCAM.ry}>
      {/* the base: three legs with castors and a steering ring */}
      {[0, 1, 2].map((i) => (
        <group key={i} rotation-y={(i * 2 * Math.PI) / 3}>
          <mesh position={[0, 0.12, 0.28]} material={m.blackMetal} geometry={bevelBox(0.09, 0.07, 0.56, 0.01, 2)} />
          <mesh position={[0, 0.05, 0.54]} rotation-z={Math.PI / 2} material={m.rubber}><cylinderGeometry args={[0.05, 0.05, 0.04, 24]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.2, 0]} rotation-x={Math.PI / 2} material={m.alu}><torusGeometry args={[0.36, 0.012, 8, 64]} /></mesh>
      {/* the column (two telescoping sections) and the head */}
      <mesh position={[0, 0.62, 0]} material={m.blackMetal}><cylinderGeometry args={[0.11, 0.12, 0.84, 32]} /></mesh>
      <mesh position={[0, 1.2, 0]} material={m.alu}><cylinderGeometry args={[0.085, 0.085, 0.36, 32]} /></mesh>
      <mesh position={[0, 1.4, 0]} material={m.blackMetal} geometry={bevelBox(0.26, 0.08, 0.3, 0.01, 2)} />
      {/* the camera body, the long box lens with its hood, the viewfinder, the pan bars */}
      <group position={[0, 1.6, 0]}>
        <mesh material={m.blackMetal} geometry={bevelBox(0.2, 0.26, 0.42, 0.02, 3)} />
        <mesh position={[0, -0.01, -0.36]} material={m.blackMetal} geometry={bevelBox(0.22, 0.22, 0.34, 0.02, 3)} />
        <mesh position={[0, -0.01, -0.56]} rotation-x={Math.PI / 2} material={m.blackMetal}><cylinderGeometry args={[0.1, 0.085, 0.1, 40]} /></mesh>
        <mesh position={[0, -0.01, -0.612]} rotation-x={Math.PI / 2} material={m.glass}><circleGeometry args={[0.078, 40]} /></mesh>
        <mesh position={[0, 0.22, 0.02]} material={m.blackMetal} geometry={bevelBox(0.24, 0.17, 0.2, 0.015, 2)} />
        <mesh position={[0, 0.22, 0.123]} material={m.glass} geometry={bevelBox(0.2, 0.13, 0.006, 0.003, 1)} />
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.24, -0.08, 0.45]} rotation-x={-0.45} material={m.alu}><cylinderGeometry args={[0.014, 0.014, 0.6, 12]} /></mesh>)}
        <mesh position={[0.12, 0.08, 0.2]} material={m.lensBlue} userData={ns}><boxGeometry args={[0.012, 0.012, 0.012]} /></mesh>
      </group>
    </group>
  );
};

// ── confetti: 520 paper pieces drifting down through the light; a further 700 lying on the floor (all deterministic from f) ────
const N_AIR = 520, N_FLOOR = 700;
const CONF = { x: [-4.2, 4.2], y: [0.05, 6.6], z: [-9.0, -1.2] };
const CCOL = ["#FFFFFF", "#F4F7FF", "#2E7CF0", "#0B54D0", "#9CCBFF"];
const confGeo = new THREE.PlaneGeometry(0.026, 0.042);
const confMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.55, side: THREE.DoubleSide, emissive: "#0B2A5A", emissiveIntensity: 0.25 });
const Confetti = ({ f }) => {
  const air = useMemo(() => { const m = new THREE.InstancedMesh(confGeo, confMat, N_AIR); m.frustumCulled = false; m.userData.noShadow = true; const C = new THREE.Color(); for (let i = 0; i < N_AIR; i++) m.setColorAt(i, C.set(CCOL[Math.floor(rnd(i * 3.7) * CCOL.length)])); return m; }, []);
  const ground = useMemo(() => {
    const m = new THREE.InstancedMesh(confGeo, confMat, N_FLOOR); m.frustumCulled = false; m.userData.noShadow = true;
    const C = new THREE.Color(), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < N_FLOOR; i++) {
      const x = CONF.x[0] - 1 + rnd(i * 5.1 + 1) * (CONF.x[1] - CONF.x[0] + 2), z = CONF.z[0] + 0.4 + rnd(i * 2.3 + 7) * (CONF.z[1] - CONF.z[0] + 0.6);
      V.set(x, 0.006 + rnd(i * 9.1) * 0.003, z); Q.setFromEuler(E.set(-Math.PI / 2 + (rnd(i + 4) - 0.5) * 0.3, 0, rnd(i * 1.3) * 6.28)); M4.compose(V, Q, S);
      m.setMatrixAt(i, M4); m.setColorAt(i, C.set(CCOL[Math.floor(rnd(i * 6.1) * CCOL.length)]));
    }
    return m;
  }, []);
  // each falling piece: its own fall speed (0.5–0.8 m/s), a sideways flutter, a tumble ≤ 12°/f; wraps through the volume
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
  const H = CONF.y[1] - CONF.y[0];
  for (let i = 0; i < N_AIR; i++) {
    const a = rnd(i * 1.7 + 3), b = rnd(i * 4.3 + 5), c = rnd(i * 8.9 + 2), v = 0.017 + 0.01 * a;
    const y = CONF.y[0] + ((((b * H - f * v) % H) + H) % H);
    const x = CONF.x[0] + c * (CONF.x[1] - CONF.x[0]) + 0.12 * Math.sin(f / (16 + 10 * a) + i);
    const z = CONF.z[0] + rnd(i * 3.3 + 9) * (CONF.z[1] - CONF.z[0]) + 0.1 * Math.cos(f / (19 + 9 * b) + i * 0.7);
    const sp = 0.06 + 0.12 * c;   // rad per frame (≤ 0.2 rad ≈ 11°)
    V.set(x, y, z); Q.setFromEuler(E.set(f * sp + i, f * sp * 0.7 + i * 2.1, f * sp * 0.4 + i * 0.3)); M4.compose(V, Q, S); air.setMatrixAt(i, M4);
  }
  air.instanceMatrix.needsUpdate = true;
  return (<group><primitive object={air} /><primitive object={ground} /></group>);
};

// a spot light whose target lives in the scene graph (so its matrixWorld is kept up to date)
export const Spot = ({ position, aim, ...rest }) => {
  const t = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...aim); return o; }, [aim[0], aim[1], aim[2]]);
  return (<group><primitive object={t} /><spotLight position={position} target={t} {...rest} /></group>);
};
// ── studio lights (constant through the window; only the station key casts) ─────────────────────────────────────────────
const StudioLights = () => {
  return (
    <group>
      {/* the wall's own spill on the floor and the podium: blue, short range */}
      <pointLight position={[0, 2.8, -8.6]} color="#4A8DFF" intensity={9} distance={9} decay={1.6} />
      <pointLight position={[-4.5, 2.6, -7.6]} color="#3F7EF0" intensity={5} distance={7} decay={1.6} />
      <pointLight position={[4.5, 2.6, -7.6]} color="#3F7EF0" intensity={5} distance={7} decay={1.6} />
      {/* the warm key fixtures on the front truss lighting the podium and the floor */}
      <Spot position={[-0.6, 6.1, -2.6]} aim={[-1.0, 0.6, -6.4]} angle={0.42} penumbra={0.7} intensity={26} distance={12} decay={1.4} color="#FFE7C2" />
      <Spot position={[-3.0, 6.1, -2.6]} aim={[-2.3, 1.2, -2.6]} angle={0.5} penumbra={0.8} intensity={10} distance={10} decay={1.4} color="#FFE7C2" />
    </group>
  );
};

const EnvFix = () => {
  const { scene } = useThree();
  useFrame(() => { const env = scene.environment; if (!env || !M) return; for (const m of Object.values(M)) if (m && !m.isMeshBasicMaterial && m.envMap !== env) { m.envMap = env; m.needsUpdate = true; } }, -2);
  return null;
};
/** the whole studio. rev(id) → 0…1 the wipe of each wall item at story frame f */
export const Studio = ({ f, rev }) => {
  useA46Invalidate();
  const fixturesFront = [-5.2, -3.7, -2.2, -0.75, 0.75, 2.2, 3.7, 5.2];
  const fixturesBack = [-5.6, -4.0, -2.4, -0.8, 0.8, 2.4, 4.0, 5.6];
  return (
    <group>
      <EnvFix />
      <Wall />
      {Object.keys(ITEMS).map((id) => <WallItem key={id} id={id} rev={rev(id)} />)}
      {Object.keys(ITEMS).map((id) => <WipeEdge key={"e" + id} id={id} rev={rev(id)} />)}
      <Floor />
      <Truss z={-3.4} y={5.25} />
      <Truss z={-6.7} y={5.8} x0={-7.4} x1={7.4} />
      {fixturesFront.map((x, i) => <Fixture key={"f" + i} p={[x, 5.25 - 0.145, -3.4]} aim={[x * 0.35, 0.8, -6.8]} />)}
      {fixturesBack.map((x, i) => <Fixture key={"b" + i} p={[x, 5.8 - 0.145, -6.7]} aim={[x * 0.6, 0.0, -2.0]} blue={i % 2 === 1} />)}
      {fixturesFront.map((x, i) => <Glow key={"g" + i} position={[x, 4.83, -3.4 - 0.12]} size={0.7} color="#FFE2B0" opacity={0.55} />)}
      {fixturesBack.map((x, i) => <Glow key={"h" + i} position={[x, 5.42, -6.55]} size={0.6} color={i % 2 ? "#9CC6FF" : "#FFE2B0"} opacity={0.45} />)}
      {[-2.2, -0.75, 0.75, 2.2].map((x, i) => <Shaft key={"s" + i} position={[x * 0.68, 2.7, -5.0]} r0={0.1} r1={0.9} h={4.6} rotation={[0.42, 0, -x * 0.04]} color="#BFD6FF" opacity={0.035} />)}
      <Podium />
      <Confetti f={f} />
      <StudioLights />
    </group>
  );
};
