// @ts-nocheck
// ★ V47 ChristmasCost, builder H — THE OPERATIONS ROOM on floor 2 of the Equifax tower (hook, fund).
//   A real network-operations room: navy carpet tiles, a suspended acoustic-tile ceiling with LED troffers, painted walls with acoustic
//   panels, ladder cable trays with cable bundles along both side walls, three rows of console desks (oak-laminate tops, steel legs, modesty
//   panels) facing a MONITOR WALL of 4 × 6 tiled 55-inch screens (the middle 2 × 2 is one display), dual 27-inch monitors on arms at every
//   position, keyboards, mice, desk phones, headsets, mugs, mesh office chairs, a jacket over one chair. Nobody at the desks (night shift
//   gone home); their traces stay.
//   The glitch: on "wrong" (34) ONE line of code on the hero monitor (front row) flickers red (2–3 f on/off, then stays red); on "credit
//   scores" (44–62) the wall's score tiles flip red one by one from the left; the central display counts flipped scores up to 4,000,000
//   SCORES (lands on "4 million", 94). On "Equifax agreed" (151) the whole monitor wall powers down (8 f) — the station's one light change.
//   Local coords = the tower's (heq_tower OPS): floor y 12, ceiling 15.45, back wall z 3, the facade glass at z 15.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, fontSafeDraw, rnd, ease, clamp01 } from "./kit";
import { Kit } from "./bld_kit";
import { BODY } from "./fonts3d";
import { pbr, useHeqInvalidate } from "./heq_pbr";
import { OPS, TW } from "./heq_tower";

const Y0 = OPS.y0, CEIL = 15.45;
export const WALL = { cols: 6, rows: 4, tw: 1.215, th: 0.69, x0: 0, y0: 12.5, z: 3.16 };   // the monitor wall (tile = 55" incl. 3 mm bezels)
export const HERO_MON = { x: -1.51, y: Y0 + 1.12, z: 11.941 };                             // the hero monitor's screen centre (front row)
export const T_RED = 34;            // "wrong": the code line goes red
export const T_SPREAD = [44, 62];   // "credit scores": the tiles flip
export const T_COUNT = [44, 94];    // the count to 4,000,000 (lands on "4 million")
export const T_DARK = [151, 159];   // "Equifax agreed": the wall powers down
// the red line's designed flicker (on/off on twos and threes), then held red
export const codeRed = (f) => (f >= 34 && f <= 36) || (f >= 39 && f <= 41) || f >= 44;

// ── the screens' content ───────────────────────────────────────────────────────────────────────────────────────────────
// a score tile (drawn in greys; the material colour tints it blue, or red when the score has flipped): header bar with small label bars,
// a bar meter, the score as a BLURRED digit block (never a readable number), rows of history bars
const tileTex = (v) => canvasTex("heq_tile" + v, 1024, 576, (c, w, h) => {
  c.fillStyle = "#0B0D11"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#2A2E36"; c.fillRect(0, 0, w, 56);
  for (let i = 0; i < 4; i++) { c.fillStyle = "rgba(220,226,235,0.55)"; c.fillRect(24 + i * 120, 20, 60 + rnd(v * 9 + i) * 40, 14); }
  c.fillStyle = "rgba(220,226,235,0.85)"; c.fillRect(w - 90, 18, 66, 20);
  // the gauge
  const cx = 250, cy = 330, R = 170;
  // a flat bar meter under the value (no dial: the film's one dial is the macro scene's)
  c.fillStyle = "#30343C"; c.fillRect(cx - R, cy + 120, 2 * R, 26);
  const fr = 0.35 + rnd(v * 3 + 1) * 0.55; c.fillStyle = "#F2F4F8"; c.fillRect(cx - R, cy + 120, 2 * R * fr, 26);
  // the score: a bright value block (no digits: nothing printed outside the allowlist)
  c.fillStyle = "#F4F6FA"; const bw = 120 + Math.floor(rnd(v + 5) * 50);
  c.beginPath(); c.roundRect ? c.roundRect(cx - bw / 2, cy - 34, bw, 72, 14) : c.rect(cx - bw / 2, cy - 34, bw, 72); c.fill();
  c.fillStyle = "rgba(220,226,235,0.5)"; c.fillRect(cx - 50, cy + 80, 100, 12);
  // history bars and table rows on the right
  for (let i = 0; i < 12; i++) { const bh = 30 + rnd(v * 13 + i) * 150; c.fillStyle = "rgba(235,238,244,0.75)"; c.fillRect(500 + i * 40, 300 - bh, 24, bh); }
  c.fillStyle = "rgba(235,238,244,0.35)"; c.fillRect(490, 302, 480, 3);
  for (let r = 0; r < 6; r++) { c.fillStyle = `rgba(220,226,235,${r % 2 ? 0.18 : 0.3})`; c.fillRect(500, 340 + r * 34, 440, 22); c.fillStyle = "rgba(245,247,250,0.6)"; c.fillRect(510, 346 + r * 34, 120 + rnd(v * 7 + r) * 160, 10); }
  c.strokeStyle = "rgba(255,255,255,0.08)"; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
});
// the hero monitor: a code editor (gutter, syntax-coloured token runs as soft bars, no legible text); one line red when broken
const CODE = (() => { const out = []; let ind = 0; for (let i = 0; i < 30; i++) { const r = rnd(i * 17 + 3); if (r < 0.16 && ind > 0) ind--; else if (r > 0.78 && ind < 4) ind++; const toks = []; let n = 1 + Math.floor(rnd(i * 5 + 1) * 5); for (let t = 0; t < n; t++) toks.push([40 + rnd(i * 11 + t) * 190, Math.floor(rnd(i * 29 + t) * 5)]); out.push({ ind, toks, blank: rnd(i * 3 + 9) < 0.1 }); } return out; })();
export const RED_LINE = 13;
const codeTex = (red) => canvasTex("heq_code" + (red ? "R" : "N"), 2048, 1200, (c, w, h) => {
  c.fillStyle = "#151A24"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#1D2330"; c.fillRect(0, 0, w, 60); c.fillStyle = "#232B3A"; c.fillRect(0, 60, 150, h - 60);
  for (let i = 0; i < 5; i++) { c.fillStyle = i === 1 ? "#2B3446" : "#1D2330"; c.fillRect(160 + i * 260, 8, 250, 52); c.fillStyle = "rgba(200,210,226,0.5)"; c.fillRect(185 + i * 260, 28, 140, 12); }
  const COL = ["#7FB4F2", "#C9D4E4", "#E8C88A", "#8FD3C8", "#A9B6CC"];
  const lh = 36;
  CODE.forEach((ln, i) => {
    const y = 80 + i * lh;
    if (red && i === RED_LINE) { c.fillStyle = "#5C1018"; c.fillRect(150, y - 4, w - 150, lh); c.fillStyle = "#FF3B3B"; c.fillRect(150, y - 4, 8, lh); }
    c.fillStyle = red && i === RED_LINE ? "#FF7A7A" : "rgba(140,152,172,0.55)"; c.fillRect(70, y + 10, 50, 11);
    if (ln.blank) return;
    let x = 190 + ln.ind * 64;
    ln.toks.forEach(([tw, k]) => { c.fillStyle = red && i === RED_LINE ? "#FF5A5A" : COL[k]; c.globalAlpha = 0.9; const rr = 6; c.beginPath(); c.roundRect ? c.roundRect(x, y + 6, tw, 18, rr) : c.rect(x, y + 6, tw, 18); c.fill(); c.globalAlpha = 1; x += tw + 22; });
  });
  // the cursor, the minimap strip, the status bar
  c.fillStyle = "#1B2130"; c.fillRect(w - 120, 60, 120, h - 60);
  for (let i = 0; i < 80; i++) { c.fillStyle = (red && Math.abs(i - 34) < 2) ? "#FF4D4D" : "rgba(160,176,200,0.35)"; c.fillRect(w - 110, 70 + i * 12, 30 + rnd(i) * 70, 6); }
  c.fillStyle = red ? "#8E1722" : "#2A5EAC"; c.fillRect(0, h - 40, w, 40);
});
// other desk monitors: dashboards and terminals in four variants
const deskTex = (v) => canvasTex("heq_desk" + v, 1024, 600, (c, w, h) => {
  c.fillStyle = v % 2 ? "#0E1420" : "#131A26"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#22406E"; c.fillRect(0, 0, w, 34);
  if (v === 0 || v === 2) {
    for (let i = 0; i < 6; i++) { const x = 30 + (i % 3) * 330, y = 60 + Math.floor(i / 3) * 270; c.fillStyle = "#18233A"; c.fillRect(x, y, 300, 240); c.strokeStyle = "#7FB4F2"; c.lineWidth = 5; c.beginPath(); for (let k = 0; k < 14; k++) { const yy = y + 200 - rnd(v * 50 + i * 14 + k) * 150; k ? c.lineTo(x + 12 + k * 20, yy) : c.moveTo(x + 12, yy); } c.stroke(); }
  } else {
    for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(${i % 5 === 0 ? "127,180,242" : "190,204,224"},0.6)`; c.fillRect(30 + (i % 4) * 8, 50 + i * 20, 120 + rnd(v * 30 + i) * 520, 9); }
  }
});
// the central display: SCORES with the count (redrawn only when the shown value changes; drawn from f only)
const COUNT_W = 2048, COUNT_H = 1164;
export const countAt = (f) => {
  if (f < T_COUNT[0]) return 0;
  const x = clamp01((f - T_COUNT[0]) / (T_COUNT[1] - T_COUNT[0]));
  const e = 1 - Math.pow(1 - x, 2.4);
  if (x >= 1) return 4000000;
  return Math.min(3999999, Math.round((4000000 * e) / 1037) * 1037 + (f % 7) * 13);
};
const drawCount = (c, w, h, v) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A1C3A"); g.addColorStop(1, "#06122A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(127,180,242,0.25)"; c.lineWidth = 6; c.strokeRect(40, 40, w - 80, h - 80);
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "-6px";
  c.font = `800 400px ${BODY}`;
  if (v > 0) c.fillText(v.toLocaleString("en-US"), w / 2, h * 0.56);  // before the count starts the number field is dark (no "0 SCORES")
  if ("letterSpacing" in c) c.letterSpacing = "40px";
  c.font = `800 170px ${BODY}`; c.fillStyle = "#DCE8FA";
  c.fillText("SCORES", w / 2 + 20, h * 0.84);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = "#E0353F"; c.fillRect(w / 2 - 180, h * 0.62, 360, 12);
};

// ── the room ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const ROWS = [6.6, 9.2, 11.8];   // the desks' front edges (the monitor side, toward the wall), z
const POS = [-3.6, -1.2, 1.2, 3.6];  // workstation centres along each row
export const OpsRoom = ({ f, darkAt = null }) => {
  useHeqInvalidate();
  const m = useMemo(() => ({
    carpet: pbr("Carpet012", { tile: 1.2, world: true, tint: "#9AA6BC", rough: 1 }),
    ceil: pbr("OfficeCeiling001", { tile: 3.6, world: true, tint: "#E4E8EE" }),
    wall: pbr("painted_plaster_wall", { tile: 2.5, world: true, tint: "#9BA6B6" }),
    panel: pbr("Fabric030", { tile: 0.8, world: true, tint: "#3D4E68" }),
    oak: pbr("grey_oak_veneer_01", { tile: 1.0, world: true, tint: "#D8CCBC" }),
    steel: pbr("Metal009", { tile: 0.6, world: true, tint: "#5C6672", metal: 0.8, rough: 0.55 }),
    alu: pbr("Metal009", { tile: 0.5, world: true, tint: "#B9C2CC", metal: 0.85, rough: 0.45 }),
    black: new THREE.MeshStandardMaterial({ color: "#17191D", roughness: 0.45, metalness: 0.2 }),
    plastic: new THREE.MeshStandardMaterial({ color: "#2B2E33", roughness: 0.6 }),
    mesh: pbr("Fabric030", { tile: 0.25, world: true, tint: "#2C3036" }),
    cable: new THREE.MeshStandardMaterial({ color: "#3B5F8E", roughness: 0.7 }),
    cable2: new THREE.MeshStandardMaterial({ color: "#C9CCD1", roughness: 0.6 }),
    tray: pbr("Metal009", { tile: 0.4, world: true, tint: "#9AA3AD", metal: 0.85, rough: 0.5 }),
    troffer: new THREE.MeshBasicMaterial({ color: "#F4F7FB" }),
    mug: new THREE.MeshStandardMaterial({ color: "#EDEDEA", roughness: 0.35 }),
    jacket: pbr("Fabric030", { tile: 0.3, world: true, tint: "#2E3A4E" }),
    paper: new THREE.MeshStandardMaterial({ color: "#EEF0EC", roughness: 0.9 }),
  }), []);
  // the static room, merged per material
  const geo = useMemo(() => {
    const k = new Kit();
    // acoustic fabric panels on the side walls, a skirting, the wall's frame behind the screens
    for (const sx of [-1, 1]) for (let z = 4.2; z < 14.5; z += 1.6) k.box("panel", 0.05, 1.3, 1.4, sx * (OPS.x1 - 0.03), Y0 + 1.75, z);
    for (const sx of [-1, 1]) k.box("steel", 0.02, 0.1, 12, sx * (OPS.x1 - 0.01), Y0 + 0.05, 9);
    k.box("steel", 18, 0.1, 0.02, 0, Y0 + 0.05, OPS.z0 + 0.01);
    k.box("black", WALL.cols * WALL.tw + 0.16, WALL.rows * WALL.th + 0.16, 0.12, 0, WALL.y0 + (WALL.rows * WALL.th) / 2, OPS.z0 + 0.07);
    // a low equipment credenza under the wall
    k.box("steel", 7.6, 0.4, 0.5, 0, Y0 + 0.2, OPS.z0 + 0.3);
    // the ladder cable trays along both side walls (rails + rungs), drop rods to the ceiling, cable bundles in the trays
    for (const sx of [-1, 1]) {
      const x = sx * (OPS.x1 - 0.55), y = CEIL - 0.42;
      k.box("tray", 0.03, 0.08, 11.8, x - 0.22, y, 9); k.box("tray", 0.03, 0.08, 11.8, x + 0.22, y, 9);
      for (let z = 3.3; z < 14.8; z += 0.3) k.box("tray", 0.44, 0.02, 0.025, x, y - 0.03, z);
      for (let z = 3.6; z < 14.8; z += 1.5) { k.box("tray", 0.012, 0.4, 0.012, x - 0.22, y + 0.24, z); k.box("tray", 0.012, 0.4, 0.012, x + 0.22, y + 0.24, z); }
      for (let q = 0; q < 7; q++) { const cg = new THREE.CylinderGeometry(0.018 + rnd(q) * 0.01, 0.018 + rnd(q) * 0.01, 11.8, 12); k.add(q % 3 ? "cable" : "cable2", cg, [x - 0.17 + q * 0.055, y - 0.0, 9], [Math.PI / 2, 0, 0]); }
    }
    // the console desks: oak-laminate top on steel legs, a modesty panel, a cable spine; dual monitors on a pole arm, keyboard, mouse, phone
    ROWS.forEach((z, ri) => {
      k.box("oak", 9.8, 0.035, 0.82, 0, Y0 + 0.74, z + 0.41);
      k.box("steel", 9.8, 0.45, 0.02, 0, Y0 + 0.42, z + 0.05);
      for (const x of [-4.85, -2.4, 0, 2.4, 4.85]) { k.box("steel", 0.06, 0.72, 0.7, x, Y0 + 0.36, z + 0.41); }
      k.box("steel", 9.6, 0.08, 0.12, 0, Y0 + 0.66, z + 0.12);   // the cable spine
      POS.forEach((px, pi) => {
        // the pole and the dual arm
        k.add("alu", new THREE.CylinderGeometry(0.02, 0.02, 0.5, 24), [px, Y0 + 1.0, z + 0.045]);
        k.add("alu", new THREE.CylinderGeometry(0.045, 0.045, 0.015, 32), [px, Y0 + 0.765, z + 0.05]);
        k.box("alu", 1.15, 0.03, 0.03, px, Y0 + 1.12, z + 0.08);
        // the monitors' housings (screens are separate meshes)
        for (const s of [-1, 1]) {
          const mx = px + s * 0.31;
          k.box("plastic", 0.62, 0.37, 0.035, mx, Y0 + 1.12, z + 0.12, s * -0.08);
        }
        // keyboard, mouse, desk phone, papers
        k.box("plastic", 0.44, 0.022, 0.14, px, Y0 + 0.768, z + 0.5);
        k.box("plastic", 0.06, 0.025, 0.1, px + 0.32, Y0 + 0.77, z + 0.52);
        if ((ri + pi) % 2 === 0) { k.box("plastic", 0.2, 0.06, 0.18, px - 0.6, Y0 + 0.79, z + 0.36, 0.3); k.box("plastic", 0.18, 0.03, 0.06, px - 0.6, Y0 + 0.835, z + 0.31, 0.3); }
        if ((ri * 3 + pi) % 3 === 1) k.box("paper", 0.21, 0.004, 0.297, px + 0.62, Y0 + 0.76, z + 0.45, -0.2);
      });
    });
    // the ceiling's LED troffers (600 × 1200, 20 mm proud of the tiles)
    for (let x = -7.2; x <= 7.2; x += 2.4) for (let z = 4.8; z <= 13.8; z += 3) k.box("troffer", 0.6, 0.02, 1.2, x, CEIL - 0.012, z);
    return k.build(null, {});
  }, []);
  // the chairs (a five-star base, gas lift, seat, mesh back, arms) — one merged chair geometry, instanced
  const chairs = useMemo(() => {
    const ck = new Kit();
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; ck.box("black", 0.32, 0.03, 0.05, Math.cos(a) * 0.16, 0.07, Math.sin(a) * 0.16, -a); ck.add("black", new THREE.SphereGeometry(0.03, 16, 12), [Math.cos(a) * 0.31, 0.03, Math.sin(a) * 0.31]); }
    ck.add("alu", new THREE.CylinderGeometry(0.025, 0.03, 0.36, 24), [0, 0.26, 0]);
    ck.box("black", 0.5, 0.07, 0.48, 0, 0.47, 0); ck.box("mesh", 0.48, 0.04, 0.46, 0, 0.52, 0);
    ck.box("black", 0.46, 0.58, 0.04, 0, 0.86, 0.25); ck.box("mesh", 0.42, 0.52, 0.012, 0, 0.86, 0.226);
    for (const s of [-1, 1]) { ck.box("black", 0.04, 0.2, 0.04, s * 0.26, 0.62, 0.02); ck.box("black", 0.06, 0.03, 0.26, s * 0.26, 0.73, 0.02); }
    const parts = ck.build(null, {});
    const list = [];
    ROWS.forEach((z, ri) => POS.forEach((px, pi) => { const s = ri * 10 + pi; list.push([px + (rnd(s) - 0.5) * 0.3, Y0, z + 1.25 + rnd(s + 1) * 0.25, (rnd(s + 2) - 0.5) * 0.7]); }));
    return parts.map((p) => {
      const im = new THREE.InstancedMesh(p.geometry, m[p.key], list.length);
      list.forEach(([x, y, z, r], i) => im.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r, 0)), new THREE.Vector3(1, 1, 1))));
      im.instanceMatrix.needsUpdate = true;
      return im;
    });
  }, []);
  // the desk screens (fronts), the hero code screen
  const screens = useMemo(() => {
    const out = [];
    ROWS.forEach((z, ri) => POS.forEach((px, pi) => [-1, 1].forEach((s) => {
      const hero = ri === 2 && pi === 1 && s === -1;
      out.push({ hero, x: px + s * 0.31, y: Y0 + 1.12, z: z + 0.1405, ry: s * -0.08, v: (ri * 8 + pi * 2 + (s > 0 ? 1 : 0)) % 4 });
    })));
    return out;
  }, []);
  const deskMats = useMemo(() => [0, 1, 2, 3].map((v) => new THREE.MeshBasicMaterial({ map: deskTex(v), color: "#C9D6EA" })), []);
  const heroMat = useMemo(() => ({ N: new THREE.MeshBasicMaterial({ map: codeTex(false), color: "#E6EDF7" }), R: new THREE.MeshBasicMaterial({ map: codeTex(true), color: "#E6EDF7" }) }), []);
  // the monitor wall tiles: one material per tile (its colour = blue → red, → black when the wall goes dark)
  const tiles = useMemo(() => {
    const out = [];
    for (let r = 0; r < WALL.rows; r++) for (let c = 0; c < WALL.cols; c++) {
      if ((c === 2 || c === 3) && (r === 1 || r === 2)) continue;   // the central display
      const x = -(WALL.cols * WALL.tw) / 2 + (c + 0.5) * WALL.tw, y = WALL.y0 + (r + 0.5) * WALL.th;
      // flip order: a wave from the left edge (col 0, row 2) across the wall; four tiles stay blue
      const d = Math.hypot(c - 0, (r - 2) * 1.2) / 6.2, keep = [[5, 0], [4, 3], [1, 0], [5, 2]].some(([a, b]) => a === c && b === r);
      out.push({ x, y, t: keep ? 1e9 : T_SPREAD[0] + Math.round(d * (T_SPREAD[1] - T_SPREAD[0] - 6)), mat: new THREE.MeshBasicMaterial({ map: tileTex((r * 6 + c) % 5), color: "#6FA8FF" }) });
    }
    return out;
  }, []);
  const count = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = COUNT_W; cv.height = COUNT_H;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    return { cv, tex, mat: new THREE.MeshBasicMaterial({ map: tex, color: "#FFFFFF" }), last: null };
  }, []);
  // ── per frame (all from f) ──
  const dark = darkAt ? ease(f, darkAt[0], darkAt[1]) : 0;
  const BLUE = new THREE.Color("#6FA8FF"), RED = new THREE.Color("#FF4545"), BLK = new THREE.Color("#000000");
  for (const t of tiles) { const k = ease(f, t.t, t.t + 6); t.mat.color.copy(BLUE).lerp(RED, k).lerp(BLK, dark); }
  const v = countAt(f);
  const key = "c" + v;
  if (count.last !== key) { fontSafeDraw("heq_count", count.cv, (c, w, h) => drawCount(c, w, h, v), () => { count.tex.needsUpdate = true; }); count.tex.needsUpdate = true; count.last = key; }
  count.mat.color.setScalar(1 - dark);
  const glowK = 1 - dark;
  const cw = 2 * WALL.tw - 0.006, chh = 2 * WALL.th - 0.006;
  return (
    <group>
      {/* the shell: carpet, ceiling, walls (no shadows from the shell: the key comes in through the glass) */}
      <mesh material={m.carpet} rotation={[-Math.PI / 2, 0, 0]} position={[0, Y0 + 0.001, 9]} userData={{ noShadow: false }}><planeGeometry args={[18, 12]} /></mesh>
      <mesh material={m.ceil} rotation={[Math.PI / 2, 0, 0]} position={[0, CEIL, 9]} userData={{ noShadow: true }}><planeGeometry args={[18, 12]} /></mesh>
      <mesh material={m.wall} position={[0, (Y0 + CEIL) / 2, OPS.z0]} userData={{ noShadow: true }}><planeGeometry args={[18, CEIL - Y0]} /></mesh>
      <mesh material={m.wall} position={[OPS.x0, (Y0 + CEIL) / 2, 9]} rotation={[0, Math.PI / 2, 0]} userData={{ noShadow: true }}><planeGeometry args={[12, CEIL - Y0]} /></mesh>
      <mesh material={m.wall} position={[OPS.x1, (Y0 + CEIL) / 2, 9]} rotation={[0, -Math.PI / 2, 0]} userData={{ noShadow: true }}><planeGeometry args={[12, CEIL - Y0]} /></mesh>
      <mesh material={m.black} position={[0, (CEIL + OPS.y1) / 2, TW.z1 - 0.12]} userData={{ noShadow: true }}><planeGeometry args={[18, OPS.y1 - CEIL]} /></mesh>
      {geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} userData={b.key === "troffer" ? { noShadow: true } : undefined} />)}
      {chairs.map((im, i) => <primitive key={"ch" + i} object={im} />)}
      {/* a jacket over the chair behind the hero position, a mug and a headset on the hero desk */}
      {(() => { const sd = 21, cx = -1.2 + (rnd(sd) - 0.5) * 0.3, cz = ROWS[2] + 1.25 + rnd(sd + 1) * 0.25, r = (rnd(sd + 2) - 0.5) * 0.7; return (
        <group position={[cx, Y0, cz]} rotation={[0, r, 0]}>
          <mesh material={m.jacket} position={[0, 0.98, 0.3]} rotation={[0.08, 0, 0]}><boxGeometry args={[0.5, 0.36, 0.05]} /></mesh>
          <mesh material={m.jacket} position={[0, 1.165, 0.25]}><boxGeometry args={[0.48, 0.03, 0.1]} /></mesh>
          <mesh material={m.jacket} position={[0, 0.95, 0.2]} rotation={[-0.05, 0, 0]}><boxGeometry args={[0.46, 0.4, 0.03]} /></mesh>
        </group>); })()}
      <mesh material={m.mug} position={[-2.05, Y0 + 0.806, ROWS[2] + 0.42]}><cylinderGeometry args={[0.042, 0.038, 0.1, 48]} /></mesh>
      <mesh material={m.mug} position={[-0.48, Y0 + 0.806, ROWS[1] + 0.4]}><cylinderGeometry args={[0.042, 0.038, 0.1, 48]} /></mesh>
      <mesh material={m.black} position={[-0.75, Y0 + 0.77, ROWS[2] + 0.36]} rotation={[-Math.PI / 2, 0, 0.4]}><torusGeometry args={[0.085, 0.012, 12, 48, Math.PI]} /></mesh>
      {/* the desk screens */}
      {screens.map((s, i) => (
        <mesh key={"s" + i} position={[s.x + Math.sin(s.ry) * 0.0205, s.y, s.z + 0.001]} rotation={[0, s.ry, 0]} material={s.hero ? (codeRed(f) ? heroMat.R : heroMat.N) : deskMats[s.v]} userData={{ noShadow: true }}>
          <planeGeometry args={[0.596, 0.336]} />
        </mesh>
      ))}
      {/* the monitor wall: tiles and the central display (faces at z 3.135, 5 mm in front of the frame) */}
      {tiles.map((t, i) => <mesh key={"t" + i} material={t.mat} position={[t.x, t.y, OPS.z0 + 0.135]} userData={{ noShadow: true }}><planeGeometry args={[WALL.tw - 0.006, WALL.th - 0.006]} /></mesh>)}
      <mesh material={count.mat} position={[0, WALL.y0 + 2 * WALL.th, OPS.z0 + 0.135]} userData={{ noShadow: true }}><planeGeometry args={[cw, chh]} /></mesh>
      {/* the screens' light on the room (dims with the wall) */}
      {glowK > 0.01 && <pointLight position={[0, 13.9, 4.4]} color="#7FA6E8" intensity={9 * glowK} distance={13} decay={1.6} />}
    </group>
  );
};

// ── the floor-2 front glass in front of the room: 12 panes between the mullions; the hero pane (x −1.5…0) fades away before the dive ──
export const OpsGlass = ({ f, openFrom = 28, openTo = 36 }) => {
  const mats = useMemo(() => ({
    g: new THREE.MeshStandardMaterial({ color: "#8FA9CC", transparent: true, opacity: 0.2, roughness: 0.04, metalness: 0.7, envMapIntensity: 0.35, depthWrite: false }),
    h: new THREE.MeshStandardMaterial({ color: "#8FA9CC", transparent: true, opacity: 0.2, roughness: 0.04, metalness: 0.7, envMapIntensity: 0.35, depthWrite: false }),
  }), []);
  mats.h.opacity = 0.2 * (1 - ease(f, openFrom, openTo));
  const panes = [];
  for (let i = 0; i < 12; i++) { const x0 = OPS.x0 + i * 1.5; panes.push({ x: x0 + 0.75, hero: Math.abs(x0 + 1.5) < 0.01 }); }
  return (
    <group>
      {panes.map((p, i) => (p.hero && mats.h.opacity < 0.004) ? null : (
        <mesh key={i} material={p.hero ? mats.h : mats.g} position={[p.x, (OPS.y0 + OPS.y1) / 2, TW.z1 - 0.002]} userData={{ noShadow: true }}><planeGeometry args={[1.43, 3.1]} /></mesh>
      ))}
    </group>
  );
};
