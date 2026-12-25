// @ts-nocheck
// ★ V49 builder C — THE BUDGET DOOR and its corridor, late at night. Local coords (metres): the door's face is z 0, its middle x 0; the corridor comes from +z.
//   Left of the door (x −1.6 … −0.6) the passage runs on to z −8: a sconce far off, landscape paintings (from Poly Haven panoramas, CC0, painted over), a cleaner's cart.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { T, TN, S, PH, STEEL, BRASS, M, Inst, IMG, FIG, say, grainPx, rb, boxes, cyl, lathe, tube, at, mat4, merge, memo, boxUV, Blob } from "./c49_kit";
import { GLYPH } from "./c49_glyph";
import { BILLS, BN } from "./c49_bills";

export const KH = { x: 0.335, y: 0.80, z: 0.008 };            // the keyhole
export const GREEN = "#8FE59E";
const RW = 0.80, LW = -1.6, CO = -0.6, CEIL = 2.72, ZE = -8, ZF = 4.6;
const cache = new Map(); const one = (k, fn) => { if (!cache.has(k)) cache.set(k, fn()); return cache.get(k); };
const wal = () => T("walnut_veneer", 1.1, { color: "#8A5E43", env: 0.8, rough: 0.82, ns: 0.32 });
const walD = () => T("walnut_veneer", 0.9, { color: "#7A5239", env: 0.8, rough: 0.8, ns: 0.3 });
const paper = () => T("floral_jacquard", 0.62, { color: "#5FC0A6", gain: 1.7, env: 0.5, ns: 0.7, rough: 0.85 });
const brass = (r = 0.34) => TN("Metal009", 0.2, "#D9A84E", { metal: 1, rough: r, ns: 0.22, env: 2.6 });

// ── a run of wall along +x from 0 to L (front face z 0, looking +z): skirting, raised panels, dado rail, wallpaper, cornice ─────────────────────
const Wall = ({ p, ry, L }) => {
  const G = useMemo(() => {
    const n = Math.max(1, Math.round(L / 0.72)), w = L / n, fr = [[L / 2, 0.09, 0.012, L, 0.18, 0.024], [L / 2, 0.245, 0.006, L, 0.13, 0.012], [L / 2, 1.0, 0.006, L, 0.12, 0.012]], pa = [], mo = [];
    for (let i = 0; i <= n; i++) fr.push([Math.min(L - 0.045, Math.max(0.045, i * w)), 0.62, 0.006, 0.09, 0.66, 0.012]);
    for (let i = 0; i < n; i++) { const x = (i + 0.5) * w; pa.push([x, 0.62, 0.004, w - 0.19, 0.5, 0.012]); for (const [a, b, c, d] of [[x, 0.62 + 0.285, w - 0.1, 0.016], [x, 0.62 - 0.285, w - 0.1, 0.016], [x - w / 2 + 0.058, 0.62, 0.016, 0.57], [x + w / 2 - 0.058, 0.62, 0.016, 0.57]]) mo.push([a, b, 0.012, c, d, 0.014]); }
    return { fr: boxes(fr, 0.003), pa: boxes(pa, 0.006), mo: boxes(mo, 0.004), cap: boxes([[L / 2, 1.075, 0.022, L, 0.03, 0.05], [L / 2, 1.05, 0.014, L, 0.03, 0.03], [L / 2, CEIL - 0.05, 0.03, L, 0.1, 0.07], [L / 2, CEIL - 0.13, 0.014, L, 0.05, 0.034]], 0.006), pp: boxes([[L / 2, 1.85, -0.03, L, 1.7, 0.06]]), bk: boxes([[L / 2, 0.55, -0.03, L, 1.1, 0.058]]) };
  }, []);
  return <group position={p} rotation={[0, ry, 0]}><M g={G.fr} m={wal()} /><M g={G.pa} m={walD()} /><M g={G.mo} m={wal()} /><M g={G.cap} m={wal()} /><M g={G.pp} m={paper()} /><M g={G.bk} m={walD()} /></group>;
};
const Painting = ({ p, ry = 0, tex, w = 0.8, h = 0.56, light = false }) => {
  const G = useMemo(() => { const b = 0.075, s = new THREE.Shape(); const L = []; for (const [cx, cy, l, r] of [[0, h / 2 + b / 2, w + 2 * b, 0], [0, -h / 2 - b / 2, w + 2 * b, 0], [-w / 2 - b / 2, 0, h, 1], [w / 2 + b / 2, 0, h, 1]]) for (const [o, t, d] of [[0, b, 0.026], [0.018, b * 0.42, 0.042], [-0.026, b * 0.2, 0.034]]) { const sx = r ? Math.sign(cx) : 0, sy = r ? 0 : Math.sign(cy); L.push([cx + sx * o, cy + sy * o, d / 2, r ? t : l, r ? l : t, d]); } return boxes(L, 0.004); }, []);
  return <group position={p} rotation={[0, ry, 0]}><M g={G} m={TN("Metal009", 0.2, "#B98A3C", { metal: 0.9, rough: 0.5, ns: 0.5, env: 1.8 })} /><mesh position={[0, 0, 0.012]}><planeGeometry args={[w, h]} /><meshPhysicalMaterial map={IMG(tex)} roughness={0.55} clearcoat={0.25} clearcoatRoughness={0.35} envMapIntensity={0.6} /></mesh>
    {light && <group position={[0, h / 2 + 0.14, 0]}><M g={tube([[0, 0, 0], [0, 0.05, 0.05], [0, 0.05, 0.13], [0, 0.02, 0.17]], 0.006, 20, 8)} m={brass()} /><M g={cyl(0.02, 0.02, 0.34, 20)} m={brass()} p={[0, 0.015, 0.18]} r={[0, 0, Math.PI / 2]} /></group>}</group>;
};

// ── the door ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const DW = 0.43, DH = 2.08, GAP = 0.024, CAPH = 0.088, EM = CAPH / 0.7;
const letterG = () => memo("c49bud", () => {
  const sh = (cmds) => { const sp = new THREE.ShapePath(); for (const [t, ...a] of cmds) { const v = a.map((x) => x * EM); if (t === "M") sp.moveTo(v[0], v[1]); else if (t === "L") sp.lineTo(v[0], v[1]); else if (t === "Q") sp.quadraticCurveTo(v[0], v[1], v[2], v[3]); else if (t === "C") sp.bezierCurveTo(...v); else if (t === "Z") sp.currentPath.closePath(); } return sp.toShapes(false); };
  const tr = 0.012, W = [..."BUDGET"].reduce((a, c) => a + GLYPH[c].w * EM + tr, -tr); let x = -W / 2; const l = [];
  for (const ch of "BUDGET") { let s = sh(GLYPH[ch].c); if (!s.length || s.some((q) => THREE.ShapeUtils.area(q.getPoints()) < 0 && false)) s = sh(GLYPH[ch].c); const g = new THREE.ExtrudeGeometry(s, { depth: 0.007, bevelEnabled: true, bevelSize: 0.0016, bevelThickness: 0.0018, bevelSegments: 3, curveSegments: 10 }); g.translate(x, 0, 0); l.push(g); x += GLYPH[ch].w * EM + tr; }
  return boxUV(merge(l));
});
const keyShape = (k = 1) => { const p = new THREE.Path(), r = 0.0142 * k, y0 = 0.013; const a0 = -Math.PI / 2 + 0.52, a1 = -Math.PI / 2 - 0.52; p.absarc(KH.x, KH.y + y0, r, a0, a1 + 2 * Math.PI, false); p.lineTo(KH.x - 0.0125 * k, KH.y - 0.033 * k); p.lineTo(KH.x + 0.0125 * k, KH.y - 0.033 * k); p.closePath(); return p; };
const green = () => canvasTex("c49_green", 1024, 1024, (c, w, h) => { const g = c.createRadialGradient(w / 2, h * 0.45, 20, w / 2, h / 2, w * 0.7); g.addColorStop(0, "#8AD79A"); g.addColorStop(0.35, "#6CC581"); g.addColorStop(1, "#4DB26A"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(24,104,58,0.35)"; c.lineWidth = 7; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = (i + 0.5) * 256, y = (j + 0.5) * 256; c.beginPath(); c.moveTo(x - 24, y); c.lineTo(x + 24, y); c.moveTo(x, y - 24); c.lineTo(x, y + 24); c.stroke(); } });
const blank = () => canvasTex("c49_blank", 1600, 420, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#F6F0DF"); g.addColorStop(1, "#E2D8BF"); c.fillStyle = g; c.fillRect(0, 0, w, h); grainPx(c, w, h, 12, 5000, 0.07); for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(110,92,60,${0.05 + 0.13 * rnd(i)})`; c.lineWidth = 1 + 2 * rnd(i * 3); const x = rnd(i * 7) * w, y = rnd(i * 5) * h, a = rnd(i * 11) * 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120 * Math.cos(a), y + 30 * Math.sin(a)); c.stroke(); } const e = c.createLinearGradient(0, 0, 0, h); e.addColorStop(0, "rgba(60,44,20,0.4)"); e.addColorStop(0.14, "rgba(60,44,20,0)"); c.fillStyle = e; c.fillRect(0, 0, w, h); });
const Door = () => {
  const G = useMemo(() => {
    const th = 0.045, z = -th / 2, L = [], P = [], Mo = [], y0 = GAP;
    // rails and stiles, the right stile split round the keyhole
    L.push([-0.35, (y0 + 0.98) / 2, z, 0.16, 0.98 - y0, th], [-0.385, (0.98 + DH) / 2, z, 0.09, DH - 0.98, th], [0.385, (0.98 + DH) / 2, z, 0.09, DH - 0.98, th], [0, 2.005, z, 0.68, 0.15, th], [0, 0.905, z, 0.54, 0.15, th], [0, 0.13, z, 0.54, 0.212, th], [0, 0.533, z, 0.1, 0.62, th]);
    L.push([0.35, (KH.y + 0.045 + 0.98) / 2, z, 0.16, 0.98 - KH.y - 0.045, th], [0.35, (y0 + KH.y - 0.045) / 2, z, 0.16, KH.y - 0.045 - y0, th], [(0.27 + KH.x - 0.02) / 2, KH.y, z, KH.x - 0.02 - 0.27, 0.09, th], [(0.43 + KH.x + 0.02) / 2, KH.y, z, 0.43 - KH.x - 0.02, 0.09, th]);
    const pan = (cx, cy, w, h, flat) => { P.push([cx, cy, -0.024, w + 0.02, h + 0.02, 0.018]); if (!flat) P.push([cx, cy, -0.014, w - 0.09, h - 0.09, 0.014]); for (const [a, b, c, d] of [[cx, cy + h / 2 - 0.007, w, 0.014], [cx, cy - h / 2 + 0.007, w, 0.014], [cx - w / 2 + 0.007, cy, 0.014, h], [cx + w / 2 - 0.007, cy, 0.014, h]]) Mo.push([a, b, -0.007, c, d, 0.022]); };
    pan(0, 1.455, 0.68, 0.95, true); pan(-0.16, 0.533, 0.22, 0.594); pan(0.16, 0.533, 0.22, 0.594);
    // casing, plinth blocks, the transom window over the door
    const C = [[-DW - 0.055, 1.33, 0.012, 0.1, 2.66, 0.04], [DW + 0.055, 1.33, 0.012, 0.1, 2.66, 0.04], [0, DH + 0.045, 0.01, 2 * DW, 0.07, 0.05], [0, 2.625, 0.012, 2 * DW + 0.24, 0.08, 0.05], [0, 2.665, 0.02, 2 * DW + 0.3, 0.03, 0.08], [-DW - 0.055, 0.12, 0.018, 0.115, 0.24, 0.05], [DW + 0.055, 0.12, 0.018, 0.115, 0.24, 0.05], [-DW - 0.022, 1.33, 0.03, 0.02, 2.62, 0.024], [DW + 0.022, 1.33, 0.03, 0.02, 2.62, 0.024], [0, 2.37, 0, 0.03, 0.42, 0.03]];
    const esc = new THREE.Shape(); const X = KH.x, W = 0.037, y1 = KH.y - 0.062, y2 = KH.y + 0.20, r = 0.012; esc.moveTo(X - W + r, y1); esc.lineTo(X + W - r, y1); esc.quadraticCurveTo(X + W, y1, X + W, y1 + r); esc.lineTo(X + W, y2 - W); esc.absarc(X, y2 - W, W, 0, Math.PI, false); esc.lineTo(X - W, y1 + r); esc.quadraticCurveTo(X - W, y1, X - W + r, y1); esc.holes.push(keyShape());
    const eg = new THREE.ExtrudeGeometry(esc, { depth: 0.0045, bevelEnabled: true, bevelSize: 0.0012, bevelThickness: 0.0016, bevelSegments: 3, curveSegments: 28 }); eg.translate(0, 0, 0.0016);
    const pts = keyShape().getPoints(24), tp = [], tu = [], ti = []; pts.forEach((q, i) => { const s = 1.0; tp.push(q.x, q.y, 0.004, KH.x + (q.x - KH.x) * s, KH.y + (q.y - KH.y) * s, -0.06); if (i < pts.length - 1) { const k = i * 2; ti.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }); const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3)); tg.setIndex(ti); tg.computeVertexNormals();
    const F = [[0, 0.043, 0.326, 0.012], [0, -0.043, 0.326, 0.012], [-0.157, 0, 0.012, 0.098], [0.157, 0, 0.012, 0.098]].map(([x, y, w, h]) => [x, y, -0.004, w, h, 0.012]);
    return { L: boxes(L, 0.002), P: boxes(P, 0.004), Mo: boxes(Mo, 0.004), C: boxes(C, 0.005), esc: boxUV(eg), tun: tg, pf: boxes(F, 0.003) };
  }, []);
  const scr = (x, y, z, r = 0.005) => <group position={[x, y, z]}><M g={memo("c49scr" + r, () => { const g = new THREE.SphereGeometry(r, 16, 8, 0, 6.283, 0, 1.2); g.rotateX(Math.PI / 2); g.scale(1, 1, 0.45); return g; })} m={brass(0.3)} /><M g={memo("c49slot" + r, () => new THREE.BoxGeometry(r * 1.7, r * 0.22, r * 0.3))} m={S("#2A1B0A", 0.9)} p={[0, 0, r * 0.32]} r={[0, 0, x * 40]} /></group>;
  return (
    <group>
      <M g={G.L} m={walD()} /><M g={G.P} m={T("walnut_veneer", 0.7, { color: "#6E4833", env: 0.8, rough: 0.74, ns: 0.28 })} /><M g={G.Mo} m={wal()} /><M g={G.C} m={wal()} />
      {/* brass letters, the empty plate, the lock */}
      <M g={letterG()} m={one("bletter", () => { const m = brass(0.36).clone(); m.envMapIntensity = 4.6; m.emissive = new THREE.Color("#6B4611"); m.emissiveIntensity = 0.45; return m; })} p={[0, 1.205, -0.0085]} />
      <group position={[0, 1.082, 0]}><M g={G.pf} m={brass(0.32)} /><mesh position={[0, 0, -0.011]}><planeGeometry args={[0.306, 0.078]} /><meshPhysicalMaterial map={blank()} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.2} envMapIntensity={0.7} /></mesh>{[-0.157, 0.157].map((x) => [-0.043, 0.043].map((y) => <group key={x + "" + y}>{scr(x, y, 0.0025, 0.0045)}</group>))}</group>
      <M g={G.esc} m={brass(0.46)} />{scr(KH.x, KH.y - 0.051, 0.008, 0.004)}{scr(KH.x, KH.y + 0.186, 0.008, 0.004)}
      <mesh geometry={G.tun} material={one("tun", () => new THREE.MeshBasicMaterial({ color: "#2F8A4C", side: THREE.DoubleSide, fog: false, toneMapped: false }))} userData={{ noShadow: true }} />
      <M g={memo("c49knob", () => { const g = lathe([[0, 0], [0.026, 0], [0.027, 0.004], [0.013, 0.010], [0.0105, 0.024], [0.016, 0.031], [0.027, 0.041], [0.0295, 0.052], [0.024, 0.062], [0.012, 0.067], [0, 0.068]], 48); g.rotateX(Math.PI / 2); return g; })} m={brass(0.24)} p={[KH.x, KH.y + 0.118, 0.007]} />
      {[-1, 1].map((s) => [0.35, 1.72].map((y) => <M key={s + "" + y} g={cyl(0.008, 0.008, 0.09, 16)} m={s < 0 ? brass() : one("nil", () => new THREE.MeshBasicMaterial({ visible: false }))} p={[-DW - 0.001, y, 0.006]} />))}
      {/* the lit room behind: seen through the keyhole, under the door and as a dim glow in the frosted transom */}
      <mesh position={[0, 1.2, -0.12]} userData={{ noShadow: true }}><planeGeometry args={[1.0, 2.5]} /><meshBasicMaterial color="#04100B" fog={false} /></mesh>
      <mesh position={[KH.x, KH.y, -0.10]} userData={{ noShadow: true }}><planeGeometry args={[0.5, 0.5]} /><meshBasicMaterial map={green()} toneMapped={false} fog={false} /></mesh>
      <mesh position={[0, 0.02, -0.07]} userData={{ noShadow: true }}><planeGeometry args={[0.86, 0.06]} /><meshBasicMaterial color={GREEN} toneMapped={false} fog={false} /></mesh>
      <mesh position={[0, 2.35, -0.006]}><planeGeometry args={[0.86, 0.46]} /><primitive attach="material" object={one("trans", () => new THREE.MeshPhysicalMaterial({ map: canvasTex("c49_frost", 1024, 512, (c, w, h) => { const g = c.createRadialGradient(w * 0.6, h * 1.1, 30, w * 0.6, h, w * 0.7); g.addColorStop(0, "#6FBE86"); g.addColorStop(1, "#153A2A"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "210,255,225" : "4,24,16"},${0.05 + 0.09 * rnd(i * 3)})`; c.beginPath(); c.arc(rnd(i * 5) * w, rnd(i * 7) * h, 2 + 5 * rnd(i * 9), 0, 7); c.fill(); } }), emissiveMap: null, color: "#8FC8A6", roughness: 0.62, clearcoat: 0.12, emissive: "#1F5A3A", emissiveIntensity: 0.32 }))} /></mesh>
    </group>
  );
};

// ── the bills ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const FROM = ["VISUAL EFFECTS HOUSE", "CAMERA RENTALS", "SET CONSTRUCTION", "COSTUME WORKSHOP", "STUNT TEAM", "MUSIC RECORDING", "LOCATION CATERING", "LIGHTING HIRE"];
const PAP = ["#F4F0E4", "#E9DDC0", "#F6F4EE", "#DCE6EC", "#F0E3C6", "#F5F1E8", "#E4EADB", "#EFE9DC"];
const envT = (k) => canvasTex("c49_env" + k, 1800, 1000, (c, w, h) => {
  c.fillStyle = PAP[k]; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${rnd(i + k) < 0.5 ? "110,92,60" : "255,255,255"},${0.02 + 0.05 * rnd(i * 3)})`; c.fillRect(rnd(i * 7 + k) * w, rnd(i * 5) * h, 2 + 14 * rnd(i), 1.5); }
  // the diagonal seams of the back flap show faintly through; soft creases
  c.strokeStyle = "rgba(90,74,46,0.12)"; c.lineWidth = 5; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.42, h * 0.42); c.moveTo(w, h); c.lineTo(w * 0.58, h * 0.42); c.stroke();
  const L = (s, x, y, px, o = {}) => say(c, s, x, y, px, { align: "left", color: "#1B2430", ...o });
  L(FROM[k], 78, 124, 62, { w: 800, color: ["#0F4A97", "#7C1F22", "#1F5A44", "#5A2A6E", "#A0442A", "#23406E", "#3C6A2E", "#1B2430"][k] }); L("ACCOUNTS DEPARTMENT", 78, 178, 36, { w: 600, color: "#4A5564" }); c.fillStyle = "rgba(27,36,48,0.5)"; c.fillRect(78, 202, 520, 3);
  // the window: glassine over the bill's address block
  const X = 100, Y = 590, W = 760, H = 300; c.fillStyle = "#FBFAF4"; c.beginPath(); c.roundRect(X, Y, W, H, 34); c.fill(); c.save(); c.clip();
  L("THE PRODUCER", X + 52, Y + 84, 46, { w: 700 }); L("STUDIO OFFICES, BUDGET ROOM", X + 52, Y + 142, 40, { w: 500 }); L("STUDIO LOT", X + 52, Y + 196, 40, { w: 500 }); L("PAYMENT DUE", X + 52, Y + 262, 40, { w: 800, color: "#B3202C" });
  const g = c.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0.25, "rgba(255,255,255,0)"); g.addColorStop(0.42, "rgba(214,232,240,0.55)"); g.addColorStop(0.52, "rgba(255,255,255,0.05)"); g.addColorStop(1, "rgba(150,170,180,0.18)"); c.fillStyle = g; c.fillRect(X, Y, W, H); c.restore(); c.strokeStyle = "rgba(60,60,50,0.4)"; c.lineWidth = 5; c.beginPath(); c.roundRect(X, Y, W, H, 34); c.stroke();
  // postage frank
  c.strokeStyle = "#25406E"; c.lineWidth = 6; c.strokeRect(w - 420, 60, 340, 170); say(c, "POSTAGE", w - 250, 132, 52, { w: 800, color: "#25406E" }); say(c, "PAID", w - 250, 200, 58, { w: 900, color: "#25406E", track: 8 });
  // the stamp
  c.save(); c.translate(w - 560, 520); c.scale(1.42, 1.42); c.rotate(-0.14 + 0.09 * (rnd(k * 9) - 0.5)); c.strokeStyle = "#C21E2B"; c.lineWidth = 15; c.beginPath(); c.roundRect(-345, -118, 690, 236, 22); c.stroke(); c.lineWidth = 5; c.beginPath(); c.roundRect(-322, -95, 644, 190, 14); c.stroke(); say(c, "INVOICE", 0, 52, 150, { w: 900, color: "#C21E2B", track: 7 }); c.globalAlpha = 0.5; for (let i = 0; i < 520; i++) { c.fillStyle = PAP[k]; const r = 1 + 6 * rnd(i * 3 + k) ** 3; c.beginPath(); c.arc((rnd(i * 5 + k) - 0.5) * 700, (rnd(i * 7 + k) - 0.5) * 250, r, 0, 7); c.fill(); } c.restore();
  c.strokeStyle = "rgba(80,66,40,0.22)"; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
});
const billG = () => memo("c49bill", () => {
  const nx = 22, nz = 12, W = 0.135, D = 0.075, P = [], U = [], I = [], top = (x, z) => 0.0008 + 0.0026 * Math.pow(Math.max(0, 1 - (x / W) ** 6), 0.7) * Math.pow(Math.max(0, 1 - (z / D) ** 6), 0.7) + 0.0004 * Math.sin(x * 60) * Math.sin(z * 70);
  for (const s of [1, -1]) { const b = P.length / 3; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = -W + (2 * W * i) / nx, z = -D + (2 * D * j) / nz; P.push(x, s * top(x, z), z); U.push(i / nx, 1 - j / nz); if (i < nx && j < nz) { const k = b + j * (nx + 1) + i; s > 0 ? I.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2) : I.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
});
/** t = the bake's own frame (0 = the word "Then"); between two frames the pose is mixed, before its launch a bill is not there */
export const Bills = ({ t }) => (
  <group>{BILLS.map(([k0, ...q], i) => { const n = q.length / 7, u = Math.max(0, Math.min(n - 1.001, t - k0)); if (t < k0) return null; const a = Math.floor(u), r = u - a, g = (j) => (q[a * 7 + j] * (1 - r) + q[Math.min(n - 1, a + 1) * 7 + j] * r) / 10000; const Q = new THREE.Quaternion(g(3), g(4), g(5), g(6)).normalize();
    return <mesh key={i} geometry={billG()} material={one("bill" + (i % 8), () => new THREE.MeshStandardMaterial({ map: envT(i % 8), roughness: 0.72, envMapIntensity: 0.6, emissive: "#FFFFFF", emissiveMap: envT(i % 8), emissiveIntensity: 0.16 }))} position={[g(0), g(1) + 0.0012, g(2)]} quaternion={Q.toArray()} />; })}</group>
);

// ── the cleaner's cart ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Cart = ({ p, ry }) => {
  const gr = TN("Metal009", 0.4, "#5F7180", { rough: 0.6, metal: 0.05, ns: 0.2, env: 0.8 }), dk = S("#23292E", 0.7), wh = S("#E8E6DE", 0.6);
  const bottle = (x, z, col, y = 0.92) => <group key={x + "" + z} position={[x, y, z]}><M g={memo("c49bot", () => lathe([[0, 0], [0.036, 0], [0.04, 0.02], [0.04, 0.13], [0.018, 0.18], [0.014, 0.2], [0, 0.2]], 24))} m={PH(col, { roughness: 0.25, clearcoat: 0.7 })} /><M g={memo("c49trg", () => merge([at(new THREE.BoxGeometry(0.03, 0.035, 0.07), [0, 0.225, 0.012]), at(new THREE.BoxGeometry(0.012, 0.05, 0.012), [0, 0.19, 0.04], [0.4, 0, 0])]))} m={wh} /></group>;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={useMemo(() => boxes([[0, 0.16, 0, 0.5, 0.05, 0.92], [0, 0.5, -0.12, 0.48, 0.03, 0.62], [0, 0.9, -0.12, 0.48, 0.035, 0.62], ...[-1, 1].flatMap((a) => [[a * 0.225, 0.55, 0.17, 0.035, 0.78, 0.035], [a * 0.225, 0.62, -0.42, 0.035, 0.95, 0.035]]), [0, 1.08, -0.42, 0.48, 0.035, 0.035], [0, 0.95, 0.19, 0.48, 0.06, 0.02], [0.235, 0.95, -0.12, 0.02, 0.06, 0.62], [-0.235, 0.95, -0.12, 0.02, 0.06, 0.62]], 0.006), [])} m={gr} />
      <M g={memo("c49cbag", () => { const g = new THREE.CylinderGeometry(0.2, 0.15, 0.66, 28, 10, true), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), y = q.getY(i), k = 1 + 0.06 * Math.sin(a * 5 + y * 7) + 0.03 * Math.sin(a * 11); q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k * 0.72); } g.computeVertexNormals(); return boxUV(g); })} m={T("rough_linen", 0.5, { color: "#E2B32E", extra: { side: THREE.DoubleSide } })} p={[0, 0.54, 0.35]} />
      {bottle(-0.15, 0.06, "#2C8FC9")}{bottle(-0.04, 0.05, "#3FAE6A")}{bottle(0.08, 0.07, "#D9542E")}{[0, 1, 2].map((i) => <M key={i} g={cyl(0.055, 0.055, 0.1, 24)} m={wh} p={[0.13 - i * 0.12, 0.57, 0.06]} r={[Math.PI / 2, 0, 0]} />)}<M g={rb(0.2, 0.09, 0.24, 0.02)} m={T("rough_linen", 0.3, { color: "#7FB7D6" })} p={[-0.08, 0.965, -0.2]} />
      <M g={cyl(0.013, 0.013, 1.45, 12)} m={T("fine_grained_wood", 0.4, { color: "#D8A468", gain: 1.6 })} p={[0.19, 0.93, 0.46]} r={[-0.1, 0, 0.05]} /><M g={memo("c49mop", () => merge(Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = 0.03 + 0.05 * rnd(i); return tube([[0, 0, 0], [r * Math.cos(a), 0.03, r * Math.sin(a)], [r * 1.5 * Math.cos(a), -0.12 - 0.08 * rnd(i * 3), r * 1.5 * Math.sin(a)]], 0.006, 8, 5); })))} m={T("hessian_230", 0.1, { color: "#EDE6D4", gain: 1.4 })} p={[0.155, 1.66, 0.39]} />
      {[[-0.2, 0.36], [0.2, 0.36], [-0.2, -0.38], [0.2, -0.38]].map(([x, z]) => <M key={x + "" + z} g={cyl(0.06, 0.06, 0.035, 24)} m={dk} p={[x, 0.062, z]} r={[0, 0, Math.PI / 2]} />)}<Blob p={[0, 0.006, 0]} w={0.9} d={1.4} k={0.6} />
    </group>
  );
};

// ── the whole place ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const worn = () => canvasTex("c49_worn", 512, 2048, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const u = (rnd(i) + rnd(i * 3) + rnd(i * 5)) / 3, x = w * (0.5 + (u - 0.5) * 1.6 + 0.04 * Math.sin(i / 900)); c.fillStyle = rnd(i * 9) < 0.66 ? `rgba(170,196,178,${0.03 + 0.05 * rnd(i * 7)})` : `rgba(6,16,16,${0.04 + 0.06 * rnd(i * 7)})`; const r = 2 + 7 * rnd(i * 11) ** 2; c.beginPath(); c.ellipse(x, rnd(i * 13) * h, r * 0.6, r * 1.3, 0, 0, 7); c.fill(); } });
const spillT = () => canvasTex("c49_spill", 512, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x / (w - 1)) * 2 - 1, v = y / (h - 1), sp = 0.62 + 0.38 * v, a = Math.pow(Math.max(0, 1 - (u / sp) ** 2), 1.1) * Math.exp(-v * 3.6) * (1 - v), o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = 255 * a; } c.putImageData(im, 0, 0); });
export const Hall = React.memo(() => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.4, 0, (ZF + ZE) / 2]} geometry={useMemo(() => { const g = new THREE.PlaneGeometry(2.6, ZF - ZE); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.6, uv.getY(i) * (ZF - ZE)); return g; }, [])} material={T("Carpet012", 0.85, { color: "#A8E0C4", gain: 1.5, env: 0.3, ns: 1.2 })} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.35, 0.003, 2.3]} userData={{ noShadow: true }} receiveShadow renderOrder={1}><planeGeometry args={[1.5, 4.6]} /><meshStandardMaterial map={worn()} transparent depthWrite={false} roughness={1} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0045, 0.72]} userData={{ noShadow: true }} renderOrder={2}><planeGeometry args={[1.5, 1.4]} /><meshBasicMaterial map={spillT()} color="#7FE596" transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} fog={false} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[-0.4, CEIL, (ZF + ZE) / 2]} geometry={useMemo(() => { const g = new THREE.PlaneGeometry(2.6, ZF - ZE); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.6, uv.getY(i) * (ZF - ZE)); return g; }, [])} material={T("painted_plaster_wall", 1.8, { color: "#B9D8CB", env: 0.4 })} />
    <M g={useMemo(() => boxes([1.9, -1.9, -3.9, -5.9].map((z) => [-0.4, CEIL - 0.07, z, 2.6, 0.14, 0.16]), 0.008), [])} m={wal()} />
    <Wall p={[LW, 0, ZF]} ry={Math.PI / 2} L={ZF - ZE} /><Wall p={[LW, 0, ZE]} ry={0} L={CO - LW} /><Wall p={[CO, 0, ZE]} ry={-Math.PI / 2} L={-ZE - 0.04} /><Wall p={[RW, 0, 0]} ry={-Math.PI / 2} L={ZF} />
    {/* the wall round the door */}
    <M g={useMemo(() => boxes([[(CO - DW - 0.02) / 2, 1.36, -0.03, -DW - 0.02 - CO, CEIL, 0.06], [(RW + DW + 0.02) / 2, 1.36, -0.03, RW - DW - 0.02, CEIL, 0.06], [0, 2.69, -0.03, 2 * DW + 0.1, 0.12, 0.06]]), [])} m={paper()} />
    <M g={useMemo(() => boxes([[0.67, 0.52, 0.004, 0.26, 1.04, 0.012], [0.67, 0.09, 0.014, 0.26, 0.18, 0.024], [0.67, 1.06, 0.018, 0.26, 0.04, 0.046], [-0.567, 1.35, -0.03, 0.068, 2.7, 0.075]], 0.004), [])} m={wal()} />
    <Door />
    <Painting p={[LW + 0.012, 1.58, -2.75]} ry={Math.PI / 2} tex="paint_hills.jpg" w={0.86} h={0.6} /><Painting p={[LW + 0.012, 1.58, -4.7]} ry={Math.PI / 2} tex="paint_lake.jpg" w={0.86} h={0.6} /><Painting p={[-1.1, 1.6, ZE + 0.012]} tex="paint_mesa.jpg" w={0.62} h={0.44} light />
    <Painting p={[RW - 0.012, 1.58, 1.35]} ry={-Math.PI / 2} tex="paint_mesa.jpg" w={0.86} h={0.6} />
    {/* the one lamp: a sconce on the left wall */}
    <group position={[LW + 0.02, 1.86, -6.0]}><M g={rb(0.02, 0.24, 0.1, 0.006)} m={brass()} /><M g={tube([[0, -0.05, 0], [0.07, -0.07, 0], [0.12, -0.03, 0], [0.12, 0.01, 0]], 0.008, 24, 8)} m={brass()} /><M g={memo("c49shade", () => lathe([[0.05, 0], [0.075, 0.02], [0.095, 0.14], [0.09, 0.14], [0.07, 0.02], [0.05, 0.004]], 32))} m={one("shade", () => new THREE.MeshBasicMaterial({ color: "#FFE2AE", toneMapped: false, fog: false, side: THREE.DoubleSide }))} p={[0.12, 0.01, 0]} ns /></group>
    <Glow position={[LW + 0.16, 1.94, -6.0]} size={1.5} color="#FFB45E" opacity={0.55} />
    <Cart p={[-1.2, 0, -3.35]} ry={0.18} />
  </group>
));
