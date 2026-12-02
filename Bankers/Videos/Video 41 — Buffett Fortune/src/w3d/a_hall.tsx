// @ts-nocheck
// ★ V40 builder A — THE GRAND GALLERY (line, REV2): the balance scale stands as an exhibit in a museum hall at night, in the Bankers blues.
//   · a polished marble floor (pale grey slabs 0.8 m, black diamond cabochons at the joints, veining, clearcoat sheen);
//   · a nave between two colonnades of fluted stone columns (square bases, Doric capitals, an entablature run along each line);
//   · side walls: a walnut-panelled dado (raised panels, skirting, chair rail), a dark blue damask wall above with pilasters, a stepped
//     cornice, gilt-framed generic landscape paintings each under a brass picture light with its warm wash;
//   · the end wall: a tall arched window behind the scale and two smaller ones in the aisles (mullions, transoms, deep reveals, glass)
//     onto the blue night (a moonlit sky over a tree line), with a pale moonlight pool on the floor in front;
//   · a coffered ceiling (beams on a 2 m grid, stepped coffers with rosettes);
//   · around the plinth: four brass stanchions with red velvet ropes; museum benches down the nave.
//   Architecture never casts the key's shadow (userData.noShadow) — only the floor receives it; the near props cast as usual.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { canvasTex, rnd } from "./kit";
import { Shade } from "./a_shade";

export const HALL = { x: 5.2, nave: 1.85, z0: -10, z1: 18, h: 6.2, colZ: [-8.5, -5.5, -2.5, 0.5, 3.5, 6.5, 9.5, 12.5, 15.5], wallT: 0.3 };

// ── textures ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the floor: 4 × 4 slabs (3.2 m) per tile of the texture
const floorTex = () => canvasTex("h_floor", 2048, 2048, (c, w, h) => {
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = rnd(i * 7 + j * 13 + 1);
    const g = c.createLinearGradient(i * s, j * s, (i + 1) * s, (j + 1) * s);
    g.addColorStop(0, `hsl(214, 10%, ${70 + k * 6}%)`); g.addColorStop(1, `hsl(214, 8%, ${64 + k * 6}%)`);
    c.fillStyle = g; c.fillRect(i * s, j * s, s, s);
    // veins: soft grey random walks, a few darker
    for (let v = 0; v < 7; v++) {
      const r0 = i * 100 + j * 31 + v * 7;
      c.strokeStyle = `rgba(70,78,92,${0.08 + rnd(r0) * 0.16})`; c.lineWidth = 0.8 + rnd(r0 + 1) * 2.2;
      c.beginPath(); let x = i * s + rnd(r0 + 2) * s, y = j * s + rnd(r0 + 3) * s; c.moveTo(x, y);
      const a = rnd(r0 + 4) * Math.PI * 2;
      for (let q = 0; q < 26; q++) { x += Math.cos(a + (rnd(r0 + q * 3) - 0.5) * 1.6) * 16; y += Math.sin(a + (rnd(r0 + q * 5) - 0.5) * 1.6) * 16; c.lineTo(x, y); }
      c.stroke();
    }
  }
  for (let i = 0; i < 60000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "40,46,58" : "255,255,255"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  // joints
  c.fillStyle = "rgba(40,44,52,0.55)";
  for (let i = 0; i <= n; i++) { c.fillRect(i * s - 2, 0, 4, h); c.fillRect(0, i * s - 2, w, 4); }
  // black cabochons (diamonds) at every joint crossing
  const d = s * 0.13;
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
    c.save(); c.translate(i * s, j * s); c.rotate(Math.PI / 4);
    c.fillStyle = "#14171D"; c.fillRect(-d / 2, -d / 2, d, d);
    c.strokeStyle = "rgba(160,170,190,0.25)"; c.lineWidth = 2; for (let v = 0; v < 2; v++) { c.beginPath(); c.moveTo(-d / 2, -d / 2 + rnd(i + j + v) * d); c.lineTo(d / 2, -d / 2 + rnd(i * 3 + j + v) * d); c.stroke(); }
    c.strokeStyle = "rgba(40,44,52,0.7)"; c.strokeRect(-d / 2, -d / 2, d, d); c.restore();
  }
});
// the wall above the dado: a dark blue damask (0.8 m repeat)
const damaskTex = () => canvasTex("h_damask", 512, 512, (c, w, h) => {
  c.fillStyle = "#26324A"; c.fillRect(0, 0, w, h);
  const motif = (cx, cy, sc) => {
    c.save(); c.translate(cx, cy); c.scale(sc, sc); c.fillStyle = "rgba(120,140,175,0.13)";
    c.beginPath(); c.moveTo(0, -110); c.bezierCurveTo(60, -70, 70, -10, 0, 40); c.bezierCurveTo(-70, -10, -60, -70, 0, -110); c.fill();
    c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(40, 60, 70, 100, 0, 120); c.bezierCurveTo(-70, 100, -40, 60, 0, 30); c.fill();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -20); c.bezierCurveTo(s * 60, -40, s * 100, 10, s * 80, 50); c.bezierCurveTo(s * 60, 20, s * 30, 10, 0, 10); c.fill(); }
    c.restore();
  };
  motif(w / 2, h / 2, 1.0); motif(0, 0, 1.0); motif(w, 0, 1.0); motif(0, h, 1.0); motif(w, h, 1.0);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.08})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
});
// a walnut raised panel (1.2 m × 0.78 m): stiles and rails, a bevelled field
const panelTex = () => canvasTex("h_panel", 1024, 680, (c, w, h) => {
  const grain = (x0, y0, ww, hh, vert, base) => {
    c.fillStyle = base; c.fillRect(x0, y0, ww, hh);
    for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(${rnd(i) < 0.5 ? "20,10,4" : "120,80,45"},${0.08 + rnd(i + 3) * 0.12})`; c.lineWidth = 1 + rnd(i + 1) * 2; c.beginPath();
      if (vert) { const x = x0 + rnd(i + 2) * ww; c.moveTo(x, y0); c.bezierCurveTo(x + 6, y0 + hh * 0.3, x - 6, y0 + hh * 0.7, x + rnd(i + 4) * 4, y0 + hh); }
      else { const y = y0 + rnd(i + 2) * hh; c.moveTo(x0, y); c.bezierCurveTo(x0 + ww * 0.3, y + 5, x0 + ww * 0.7, y - 5, x0 + ww, y + rnd(i + 4) * 4); }
      c.stroke(); }
  };
  const b = 110;
  grain(0, 0, w, h, true, "#3A2416");
  grain(b + 40, b + 40, w - 2 * b - 80, h - 2 * b - 80, true, "#43291A");
  // the field's bevel: light on top/left, dark on bottom/right
  const x0 = b, y0 = b, x1 = w - b, y1 = h - b, e = 40;
  c.fillStyle = "rgba(255,220,180,0.10)"; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1 - e, y0 + e); c.lineTo(x0 + e, y0 + e); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + e, y0 + e); c.lineTo(x0 + e, y1 - e); c.lineTo(x0, y1); c.closePath(); c.fill();
  c.fillStyle = "rgba(0,0,0,0.32)"; c.beginPath(); c.moveTo(x0, y1); c.lineTo(x1, y1); c.lineTo(x1 - e, y1 - e); c.lineTo(x0 + e, y1 - e); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x1, y0); c.lineTo(x1, y1); c.lineTo(x1 - e, y1 - e); c.lineTo(x1 - e, y0 + e); c.closePath(); c.fill();
  c.strokeStyle = "rgba(0,0,0,0.6)"; c.lineWidth = 4; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
  c.strokeStyle = "rgba(255,220,180,0.12)"; c.lineWidth = 2; c.strokeRect(x0 - 6, y0 - 6, x1 - x0 + 12, y1 - y0 + 12);
});
// a coffer (2 m): the beam's soffit at the edge, three stepped mouldings, a rosette
const cofferTex = () => canvasTex("h_coffer", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#6E7A8E"; c.fillRect(0, 0, w, h);
  const steps = [[60, "#7C889C"], [120, "#5E6A7E"], [150, "#8995A8"], [190, "#55607280"]];
  for (const [m, col] of steps) { c.fillStyle = col; c.fillRect(m, m, w - 2 * m, h - 2 * m); c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 3; c.strokeRect(m, m, w - 2 * m, h - 2 * m); }
  c.fillStyle = "#4E596B"; c.fillRect(230, 230, w - 460, h - 460);
  // the rosette
  c.save(); c.translate(w / 2, h / 2);
  for (let k = 0; k < 12; k++) { c.rotate(Math.PI / 6); c.fillStyle = k % 2 ? "#8A96AA" : "#76829A"; c.beginPath(); c.ellipse(0, -60, 22, 60, 0, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = "#9AA6B8"; c.beginPath(); c.arc(0, 0, 30, 0, Math.PI * 2); c.fill(); c.restore();
  for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.06})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
});
// stone for columns and the entablature (pale, faintly mottled)
const stoneTex = () => canvasTex("h_stone", 512, 512, (c, w, h) => {
  c.fillStyle = "#A4ACB8"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "60,66,80" : "255,255,255"},${rnd(i + 1) * 0.09})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2.5, 2.5); }
});
// the night outside the windows: a moonlit sky, clouds, a dark tree line, a few far lit windows
const nightTex = () => canvasTex("h_night", 2048, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#04122A"); g.addColorStop(0.45, "#0C2C5C"); g.addColorStop(0.72, "#2B5590"); g.addColorStop(1, "#1A3C6C");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(220,232,255,${0.25 + rnd(i) * 0.6})`; const r = rnd(i + 1) < 0.92 ? 1.2 : 2.2; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h * 0.6, r, r); }
  // the moon, off-centre, with a soft halo
  const mx = w * 0.545, my = h * 0.5; const hg = c.createRadialGradient(mx, my, 10, mx, my, 220); hg.addColorStop(0, "rgba(200,220,255,0.5)"); hg.addColorStop(1, "rgba(200,220,255,0)");
  c.fillStyle = hg; c.fillRect(mx - 240, my - 240, 480, 480); c.fillStyle = "#E8EEF8"; c.beginPath(); c.arc(mx, my, 34, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(170,180,200,0.35)"; c.beginPath(); c.arc(mx - 9, my - 6, 9, 0, Math.PI * 2); c.arc(mx + 12, my + 8, 6, 0, Math.PI * 2); c.fill();
  // clouds lit from the moon
  for (let i = 0; i < 40; i++) { const x = rnd(i * 3) * w, y = h * (0.12 + rnd(i * 3 + 1) * 0.35), rw = 120 + rnd(i * 3 + 2) * 260; const cg = c.createRadialGradient(x, y, 4, x, y, rw); cg.addColorStop(0, "rgba(120,150,200,0.22)"); cg.addColorStop(1, "rgba(120,150,200,0)"); c.fillStyle = cg; c.beginPath(); c.ellipse(x, y, rw, rw * 0.22, 0, 0, Math.PI * 2); c.fill(); }
  // far hills and the tree line
  c.fillStyle = "#102748"; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 16) c.lineTo(x, h * 0.75 - Math.sin(x * 0.003) * 22 - Math.sin(x * 0.011 + 2) * 10); c.lineTo(w, h); c.fill();
  c.fillStyle = "#081A33";
  for (let i = 0; i < 160; i++) { const x = rnd(i * 5) * w, r = 20 + rnd(i * 5 + 1) * 50, y = h * 0.8 - rnd(i * 5 + 2) * 40; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.fillRect(x - 4, y, 8, h); }
  c.fillRect(0, h * 0.84, w, h * 0.16);
  // a few far lit windows (small, warm, low)
  for (let i = 0; i < 9; i++) { c.fillStyle = "rgba(255,190,110,0.8)"; c.fillRect(rnd(i + 900) * w, h * (0.83 + rnd(i + 901) * 0.03), 5, 4); }
});
// generic landscapes for the frames (no real artworks): sky, clouds, layered hills, trees, sometimes water
const paintTex = (k) => canvasTex("h_paint" + k, 512, 384, (c, w, h) => {
  const warm = k % 3 === 0, sea = k % 3 === 1;
  const g = c.createLinearGradient(0, 0, 0, h * 0.65);
  g.addColorStop(0, warm ? "#5C7DA8" : "#476B9C"); g.addColorStop(1, warm ? "#E8C892" : "#C8D4DE");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) { const x = rnd(k * 50 + i) * w, y = h * (0.08 + rnd(k * 50 + i + 1) * 0.35), r = 30 + rnd(k * 50 + i + 2) * 70; c.fillStyle = `rgba(255,250,240,${0.18 + rnd(i + k) * 0.25})`; c.beginPath(); c.ellipse(x, y, r, r * 0.35, 0, 0, Math.PI * 2); c.fill(); }
  const layers = [["#6E7E70", 0.55], ["#4E6446", 0.64], ["#38502F", 0.74], ["#2C3E22", 0.86]];
  layers.forEach(([col, y0], li) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * y0 - Math.sin(x * (0.01 + li * 0.004) + k + li) * h * 0.05 - rnd(x + li * 99 + k) * 3); c.lineTo(w, h); c.fill(); });
  if (sea) { const sg = c.createLinearGradient(0, h * 0.7, 0, h); sg.addColorStop(0, "#9AB0C4"); sg.addColorStop(1, "#4A6680"); c.fillStyle = sg; c.fillRect(0, h * 0.72, w, h * 0.28); for (let i = 0; i < 60; i++) { c.fillStyle = "rgba(255,255,255,0.25)"; c.fillRect(rnd(i + k * 9) * w, h * (0.74 + rnd(i + 3 + k) * 0.24), 10 + rnd(i) * 30, 2); } }
  for (let i = 0; i < 9; i++) { const x = rnd(k * 70 + i) * w, y = h * (0.62 + rnd(k * 70 + i + 1) * 0.18), r = 14 + rnd(i + k * 3) * 26; c.fillStyle = "#2A3A1E"; c.fillRect(x - 2, y, 4, r * 1.2); c.fillStyle = i % 2 ? "#3C5428" : "#2F4620"; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.arc(x + r * 0.5, y + r * 0.3, r * 0.7, 0, Math.PI * 2); c.arc(x - r * 0.5, y + r * 0.3, r * 0.7, 0, Math.PI * 2); c.fill(); }
  // brush strokes and craquelure over everything, a yellowed varnish
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,240,210"},${rnd(i + 1) * 0.08})`; c.save(); c.translate(rnd(i + 2) * w, rnd(i + 3) * h); c.rotate(rnd(i + 4) * 3); c.fillRect(0, 0, 8 + rnd(i + 5) * 10, 2); c.restore(); }
  c.fillStyle = "rgba(150,110,40,0.12)"; c.fillRect(0, 0, w, h);
});
const washTex = () => canvasTex("h_wash", 256, 256, (c, w, h) => {
  // a picture light's warm fan: brightest just under the hood, fading down and to the sides
  const id = c.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = (x / w - 0.5) * 2, v = y / h; const a = Math.max(0, 1 - Math.abs(u) / (0.55 + v * 0.45)) * Math.pow(1 - v, 1.6);
    const i = (y * w + x) * 4; id.data[i] = 255; id.data[i + 1] = 255; id.data[i + 2] = 255; id.data[i + 3] = Math.round(255 * Math.min(1, a * 1.2));
  }
  c.putImageData(id, 0, 0);
});
// the moonlight falling through the big window onto the floor: the arch's shape with its glazing bars, soft, fading toward the room
const moonTex = () => canvasTex("h_moon", 256, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,0.0)"); g.addColorStop(0.15, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0.15)");
  c.fillStyle = g; c.fillRect(w * 0.06, 0, w * 0.88, h);
  c.globalCompositeOperation = "destination-out"; c.fillStyle = "rgba(0,0,0,0.9)";
  [1 / 3, 2 / 3].forEach((t) => c.fillRect(w * t - 5, 0, 10, h)); for (let k = 1; k < 6; k++) c.fillRect(0, h * (k / 6), w, 8);
  c.filter = "blur(4px)";
});

const poolTex = () => canvasTex("h_pool", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.5, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
// ── geometry helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g.toNonIndexed(); };
const prep = (g) => { const n = g.index ? g.toNonIndexed() : g; if (!n.attributes.uv) n.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); return n; };
const merge = (list) => mergeGeometries(list.map(prep));
// a box whose UVs follow world size (u along its long horizontal axis, v up), so a texture repeats by metres
const boxM = (w, h, d, x, y, z, per = 1) => {
  const g = new THREE.BoxGeometry(w, h, d); const p = g.attributes.position, uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i));
    const px = p.getX(i) + x, py = p.getY(i) + y, pz = p.getZ(i) + z;
    if (ny > 0.5) uv.setXY(i, px / per, pz / per); else if (nx > 0.5) uv.setXY(i, pz / per, py / per); else uv.setXY(i, px / per, py / per);
  }
  g.translate(x, y, z); return g.toNonIndexed();
};
// a fluted shaft (24 concave flutes), radius r0 at the foot → r1 at the top (slight entasis)
const fluted = (r0, r1, hgt, y0) => {
  const seg = 96, rows = 24, pos = [], idx = [];
  for (let j = 0; j <= rows; j++) {
    const t = j / rows, R = r0 + (r1 - r0) * t + Math.sin(t * Math.PI) * 0.006;
    for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2, fl = Math.pow(Math.abs(Math.cos(a * 12)), 0.6); const rr = R * (1 - 0.045 * (1 - fl)); pos.push(Math.cos(a) * rr, y0 + t * hgt, Math.sin(a) * rr); }
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const uv = []; for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) uv.push(i / seg * 2, j / rows * 4); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g.toNonIndexed();
};
const lathe = (pts, y0 = 0, seg = 48) => { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y + y0)), seg); return g.toNonIndexed(); };

// ── materials ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
let MT = null;
const mats = () => {
  if (MT) return MT;
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); t.anisotropy = 8; return t; };
  const fl = floorTex(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.anisotropy = 8;
  const dm = damaskTex(); dm.wrapS = dm.wrapT = THREE.RepeatWrapping; dm.repeat.set(1 / 0.8, 1 / 0.8);
  const st = stoneTex(); st.wrapS = st.wrapT = THREE.RepeatWrapping;
  const pn = panelTex(); pn.wrapS = pn.wrapT = THREE.RepeatWrapping; pn.repeat.set(1 / 1.2, 1 / 0.78); pn.offset.set(0, -0.2 / 0.78);
  const cf = cofferTex(); cf.wrapS = cf.wrapT = THREE.RepeatWrapping;
  MT = {
    floor: new THREE.MeshPhysicalMaterial({ map: fl, color: "#7E8899", roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9 }),
    wall: new THREE.MeshStandardMaterial({ map: dm, roughness: 0.85, color: "#C4CCD8" }),
    plaster: new THREE.MeshStandardMaterial({ color: "#3A465C", roughness: 0.9 }),
    panel: new THREE.MeshStandardMaterial({ map: pn, roughness: 0.5, color: "#E0D2C4", envMapIntensity: 0.6 }),
    wood: new THREE.MeshStandardMaterial({ color: "#2E1C10", roughness: 0.45, envMapIntensity: 0.6 }),
    stone: new THREE.MeshStandardMaterial({ map: st, roughness: 0.55, color: "#C8CFDA" }),
    trim: new THREE.MeshStandardMaterial({ color: "#8E98AA", roughness: 0.6 }),
    coffer: new THREE.MeshStandardMaterial({ map: cf, roughness: 0.85, color: "#B8C2D2" }),
    beam: new THREE.MeshStandardMaterial({ color: "#76829A", roughness: 0.8 }),
    frameW: new THREE.MeshStandardMaterial({ color: "#1B2432", roughness: 0.5, metalness: 0.2 }),
    glass: new THREE.MeshStandardMaterial({ color: "#8FB0DA", roughness: 0.04, metalness: 0.3, transparent: true, opacity: 0.16, envMapIntensity: 1.6, depthWrite: false }),
    night: new THREE.MeshBasicMaterial({ map: nightTex(), fog: false, toneMapped: false }),
    gilt: new THREE.MeshStandardMaterial({ color: "#B48A3C", roughness: 0.32, metalness: 0.85, envMapIntensity: 1.1 }),
    giltD: new THREE.MeshStandardMaterial({ color: "#6E5220", roughness: 0.45, metalness: 0.8 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C49A48", roughness: 0.3, metalness: 0.9, envMapIntensity: 1.2 }),
    bulb: new THREE.MeshBasicMaterial({ color: "#FFD8A0", toneMapped: false }),
    wash: new THREE.MeshBasicMaterial({ map: washTex(), color: "#FFC88A", transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    pool: new THREE.MeshBasicMaterial({ map: poolTex(), color: "#9FB4D6", transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }),
    moon: new THREE.MeshBasicMaterial({ map: moonTex(), color: "#6F94CC", transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false }),
    rope: new THREE.MeshStandardMaterial({ color: "#7A1220", roughness: 0.75 }),
    leather: new THREE.MeshStandardMaterial({ color: "#1E2430", roughness: 0.55, envMapIntensity: 0.5 }),
  };
  MT.paint = Array.from({ length: 6 }, (_, k) => new THREE.MeshStandardMaterial({ map: paintTex(k), roughness: 0.55, envMapIntensity: 0.4 }));
  return MT;
};

// ── the architecture (merged per material, cached) ────────────────────────────────────────────────────────────────────────────
let ARCH = null;
const PAINTZ = [-6.9, -3.9, -0.9, 2.1, 5.1, 8.1, 11.1, 14.1];   // between the pilasters (on the side walls, centred between columns)
const PILZ = [-8.5, -5.5, -2.5, 0.5, 3.5, 6.5, 9.5, 12.5, 15.5];
const arch = () => {
  if (ARCH) return ARCH;
  const { x: X, z0, z1, h: Hh, wallT } = HALL, L = z1 - z0, zc = (z0 + z1) / 2;
  const G = { wall: [], plaster: [], panel: [], wood: [], stone: [], trim: [], beam: [], frameW: [] };
  for (const s of [-1, 1]) {
    const xi = s * X;   // the wall's inner face
    G.wall.push(boxM(wallT, Hh, L, xi + s * wallT / 2, Hh / 2, zc, 1));
    // dado: skirting, panels, chair rail
    G.wood.push(box(0.05, 0.2, L, xi - s * 0.025, 0.1, zc));
    G.panel.push(boxM(0.03, 0.78, L, xi - s * 0.015, 0.2 + 0.39 + 0.0, zc, 1));
    G.wood.push(box(0.07, 0.07, L, xi - s * 0.035, 1.015, zc));
    G.wood.push(box(0.04, 0.025, L, xi - s * 0.02, 1.06, zc));
    // pilasters (stone, with base and capital) and the cornice
    for (const z of PILZ) {
      G.stone.push(boxM(0.12, Hh - 0.9, 0.5, xi - s * 0.06, (Hh - 0.9) / 2 + 0.0, z, 1));
      G.stone.push(box(0.18, 0.28, 0.62, xi - s * 0.09, 0.14, z));
      G.stone.push(box(0.2, 0.12, 0.66, xi - s * 0.1, Hh - 0.96, z));
    }
    G.trim.push(box(0.16, 0.14, L, xi - s * 0.08, Hh - 0.83, zc));
    G.trim.push(box(0.26, 0.1, L, xi - s * 0.13, Hh - 0.7, zc));
    G.trim.push(box(0.36, 0.12, L, xi - s * 0.18, Hh - 0.59, zc));
    // frames' backing shadows are separate (see Paintings)
  }
  // the front wall (behind the camera)
  G.wall.push(boxM(2 * X + 2 * wallT, Hh, wallT, 0, Hh / 2, z1 + wallT / 2, 1));
  // the end wall with three arched openings (extruded with holes; deep reveals)
  const W = new THREE.Shape(); W.moveTo(-X - wallT, 0); W.lineTo(X + wallT, 0); W.lineTo(X + wallT, Hh); W.lineTo(-X - wallT, Hh); W.lineTo(-X - wallT, 0);
  const archHole = (cx, hw, y0, ys) => { const p = new THREE.Path(); p.moveTo(cx - hw, y0); p.lineTo(cx + hw, y0); p.lineTo(cx + hw, ys); p.absarc(cx, ys, hw, 0, Math.PI, false); p.lineTo(cx - hw, y0); return p; };
  const WIN = [[0, 1.1, 0.7, 4.2]];
  WIN.forEach(([cx, hw, y0, ys]) => W.holes.push(archHole(cx, hw, y0, ys)));
  const ew = new THREE.ExtrudeGeometry(W, { depth: 0.5, bevelEnabled: false, curveSegments: 24 }); ew.translate(0, 0, z0 - 0.5);
  { const p = ew.attributes.position, uv = ew.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getY(i)); }
  G.wall.push(ew.toNonIndexed());
  // end-wall dado and cornice (broken by the windows' sills above it)
  G.panel.push(boxM(2 * X, 0.78, 0.03, 0, 0.59, z0 + 0.015, 1));
  G.wood.push(box(2 * X, 0.2, 0.05, 0, 0.1, z0 + 0.025)); G.wood.push(box(2 * X, 0.07, 0.07, 0, 1.015, z0 + 0.035));
  G.trim.push(box(2 * X, 0.14, 0.16, 0, Hh - 0.83, z0 + 0.08)); G.trim.push(box(2 * X, 0.1, 0.26, 0, Hh - 0.7, z0 + 0.13)); G.trim.push(box(2 * X, 0.12, 0.36, 0, Hh - 0.59, z0 + 0.18));
  // windows: sills, an arch moulding round each opening, the glazing bars (set 0.3 into the reveal)
  const glass = [], gz = z0 - 0.3;
  WIN.forEach(([cx, hw, y0, ys]) => {
    G.stone.push(box(2 * hw + 0.3, 0.08, 0.62, cx, y0 - 0.04, z0 - 0.2));
    const ring = new THREE.Shape(); ring.absarc(cx, ys, hw + 0.16, 0, Math.PI, false); ring.lineTo(cx - hw, ys); ring.absarc(cx, ys, hw, Math.PI, 0, true); ring.lineTo(cx + hw + 0.16, ys);
    const rg = new THREE.ExtrudeGeometry(ring, { depth: 0.06, bevelEnabled: false, curveSegments: 24 }); rg.translate(0, 0, z0); G.stone.push(rg.toNonIndexed());
    for (const s of [-1, 1]) G.stone.push(box(0.16, ys - y0, 0.06, cx + s * (hw + 0.08), (y0 + ys) / 2, z0 + 0.03));
    // glazing bars: 2 mullions, transoms every ~0.6 m, radial bars in the arch, the frame
    const bw = 0.045, bd = 0.06;
    for (const t of [-1 / 3, 1 / 3]) G.frameW.push(box(bw, ys - y0 + hw * Math.sqrt(1 - (t * 2) ** 2 / 4) * 0.98, bd, cx + t * hw * 2 * 0.5 * 2 / 2, (y0 + ys + hw * Math.sqrt(1 - (t * 2) ** 2 / 4) * 0.98) / 2, gz));
    for (let y = y0 + 0.6; y < ys - 0.05; y += 0.62) G.frameW.push(box(2 * hw, bw, bd, cx, y, gz));
    G.frameW.push(box(2 * hw, bw, bd, cx, ys, gz));
    for (const s of [-1, 1]) G.frameW.push(box(0.07, ys - y0, bd, cx + s * (hw - 0.035), (y0 + ys) / 2, gz));
    G.frameW.push(box(2 * hw, 0.07, bd, cx, y0 + 0.035, gz));
    const fr = new THREE.Shape(); fr.absarc(cx, ys, hw, 0, Math.PI, false); fr.lineTo(cx - hw + 0.07, ys); fr.absarc(cx, ys, hw - 0.07, Math.PI, 0, true); fr.lineTo(cx + hw, ys);
    const fg = new THREE.ExtrudeGeometry(fr, { depth: bd, bevelEnabled: false, curveSegments: 24 }); fg.translate(0, 0, gz - bd / 2); G.frameW.push(fg.toNonIndexed());
    for (const a of [Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]) { const b = new THREE.BoxGeometry(bw, hw, bd); b.translate(0, hw / 2, 0); b.rotateZ(a - Math.PI / 2); b.translate(cx, ys, gz); G.frameW.push(b.toNonIndexed()); }
    const gs = new THREE.Shape(); gs.moveTo(cx - hw, y0); gs.lineTo(cx + hw, y0); gs.lineTo(cx + hw, ys); gs.absarc(cx, ys, hw, 0, Math.PI, false); gs.lineTo(cx - hw, y0);
    const gg = new THREE.ShapeGeometry(gs, 24); gg.translate(0, 0, gz - 0.04); glass.push(gg);
  });
  // the colonnades: bases, fluted shafts, capitals, and an entablature along each line
  for (const s of [-1, 1]) {
    const cx = s * HALL.nave;
    for (const z of HALL.colZ) {
      const mv = (g) => { g.translate(cx, 0, z); return g; };
      G.stone.push(box(0.66, 0.2, 0.66, cx, 0.1, z));
      G.stone.push(mv(lathe([[0.001, 0.2], [0.3, 0.2], [0.31, 0.24], [0.3, 0.28], [0.27, 0.3], [0.28, 0.33], [0.26, 0.36], [0.001, 0.36]], 0, 40)));
      G.stone.push(mv(fluted(0.245, 0.215, 4.0, 0.36)));
      G.stone.push(mv(lathe([[0.001, 4.36], [0.225, 4.36], [0.235, 4.4], [0.225, 4.43], [0.24, 4.45], [0.3, 4.52], [0.33, 4.58], [0.001, 4.58]], 0, 40)));
      G.stone.push(box(0.7, 0.1, 0.7, cx, 4.63, z));
    }
    G.stone.push(boxM(0.6, 0.42, L, cx, 4.89, zc, 1));
    G.trim.push(box(0.7, 0.1, L, cx, 5.15, zc));
    G.trim.push(box(0.76, 0.06, L, cx, 5.23, zc));
  }
  // the ceiling beams (2 m grid) under the coffers
  for (let x = -X; x <= X + 1e-6; x += 2.08) G.beam.push(box(0.22, 0.24, L, x, Hh - 0.12, zc));
  for (let z = z0; z <= z1 + 1e-6; z += 2) G.beam.push(box(2 * X, 0.24, 0.22, 0, Hh - 0.12, z));
  const out = {};
  for (const k of Object.keys(G)) out[k] = G[k].length ? merge(G[k]) : null;
  out.glass = mergeGeometries(glass.map((g) => g.toNonIndexed()));
  ARCH = out; return ARCH;
};

// picture lights + frames + paintings on both side walls
const Paintings = () => {
  const M = mats();
  const items = useMemo(() => {
    const out = [];
    for (const s of [-1, 1]) PAINTZ.forEach((z, i) => {
      const k = (i + (s > 0 ? 3 : 0)) % 6, w = 1.5 + rnd(i * 3 + (s > 0 ? 50 : 0)) * 0.5, h = w * 0.72;
      out.push({ p: [s * HALL.x, 2.35 + h / 2, z], ry: -s * Math.PI / 2, w, h, k });
    });
    // the end wall's aisle bays: two tall landscapes flanking the great window
    for (const s of [-1, 1]) out.push({ p: [s * 3.55, 1.45 + 1.0, HALL.z0], ry: 0, w: 1.45, h: 2.0, k: s > 0 ? 4 : 2 });
    return out;
  }, []);
  return (
    <group>
      {items.map(({ p, ry, w, h, k }, i) => {
        const fw = 0.11, fd = 0.08;
        return (
          <group key={i} position={p} rotation-y={ry}>
            {/* in this group: +z points into the room, x along the wall */}
            <mesh position={[0, 0, 0.03]} material={M.paint[k]} userData={{ noShadow: true }}><planeGeometry args={[w, h]} /></mesh>
            {[[0, h / 2 + fw / 2, w + 2 * fw, fw], [0, -h / 2 - fw / 2, w + 2 * fw, fw]].map(([x, yy, ww, hh], j) => <mesh key={"h" + j} position={[x, yy, fd / 2]} material={M.gilt} userData={{ noShadow: true }}><boxGeometry args={[ww, hh, fd]} /></mesh>)}
            {[[-w / 2 - fw / 2], [w / 2 + fw / 2]].map(([x], j) => <mesh key={"v" + j} position={[x, 0, fd / 2]} material={M.gilt} userData={{ noShadow: true }}><boxGeometry args={[fw, h, fd]} /></mesh>)}
            {/* the inner lip (dark gilt), proud of the canvas */}
            {[[0, h / 2 - 0.01, w, 0.02], [0, -h / 2 + 0.01, w, 0.02]].map(([x, yy, ww, hh], j) => <mesh key={"l" + j} position={[x, yy, 0.045]} material={M.giltD} userData={{ noShadow: true }}><boxGeometry args={[ww, hh, 0.03]} /></mesh>)}
            {[[-w / 2 + 0.01], [w / 2 - 0.01]].map(([x], j) => <mesh key={"m" + j} position={[x, 0, 0.045]} material={M.giltD} userData={{ noShadow: true }}><boxGeometry args={[0.02, h, 0.03]} /></mesh>)}
            {/* the picture light: a wall plate, an arm, a brass hood with its warm slit */}
            <mesh position={[0, h / 2 + fw + 0.12, 0.012]} material={M.brass} userData={{ noShadow: true }}><boxGeometry args={[0.12, 0.06, 0.024]} /></mesh>
            <mesh position={[0, h / 2 + fw + 0.16, 0.15]} rotation-x={-0.35} material={M.brass} userData={{ noShadow: true }}><boxGeometry args={[0.02, 0.02, 0.27]} /></mesh>
            <mesh position={[0, h / 2 + fw + 0.2, 0.28]} rotation-z={Math.PI / 2} material={M.brass} userData={{ noShadow: true }}><cylinderGeometry args={[0.045, 0.045, w * 0.55, 20, 1, true, 0, Math.PI]} /></mesh>
            <mesh position={[0, h / 2 + fw + 0.17, 0.28]} material={M.bulb} userData={{ noShadow: true }}><boxGeometry args={[w * 0.5, 0.012, 0.04]} /></mesh>
            {/* the warm wash over the painting and the wall under it (additive) */}
            <mesh position={[0, h / 2 + fw + 0.2 - h * 0.65, 0.1]} material={M.wash} userData={{ noShadow: true }}><planeGeometry args={[w * 1.5, h * 1.3]} /></mesh>
          </group>
        );
      })}
    </group>
  );
};

// a brass stanchion (weighted foot, turned post, ball finial) and the velvet ropes between them
export const STAN = [[-1.1, 0.85], [1.1, 0.85], [1.1, -0.85], [-1.1, -0.85]];
const STAN_H = 0.92;
const Stanchions = () => {
  const M = mats();
  const post = useMemo(() => lathe([[0.001, 0], [0.13, 0], [0.135, 0.012], [0.12, 0.03], [0.06, 0.045], [0.022, 0.06], [0.018, 0.08], [0.018, STAN_H - 0.08], [0.026, STAN_H - 0.07], [0.02, STAN_H - 0.05], [0.001, STAN_H - 0.05]], 0, 32), []);
  const ropes = useMemo(() => {
    const out = [];
    for (let i = 0; i < 3; i++) {   // front, right, left (the back stays open toward the windows)
      const pairs = [[STAN[0], STAN[1]], [STAN[1], STAN[2]], [STAN[3], STAN[0]]][i];
      const [a, b] = pairs, top = STAN_H - 0.1;
      const pts = Array.from({ length: 21 }, (_, j) => { const t = j / 20; return new THREE.Vector3(a[0] + (b[0] - a[0]) * t, top - 0.2 * 4 * t * (1 - t), a[1] + (b[1] - a[1]) * t); });
      out.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.017, 10, false));
    }
    return out;
  }, []);
  const shade = useMemo(() => { const s = new Shade(); STAN.forEach(([x, z]) => s.floor("blob", [x, 0.008, z], 0.42, 0.42, 0, 0.55)); return s.meshes(); }, []);
  return (
    <group>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      {STAN.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh geometry={post} material={M.brass} />
          <mesh position={[0, STAN_H - 0.01, 0]} material={M.brass}><sphereGeometry args={[0.042, 20, 14]} /></mesh>
          <mesh position={[0, STAN_H - 0.1, 0]} material={M.brass}><torusGeometry args={[0.03, 0.007, 8, 18]} /></mesh>
        </group>
      ))}
      {ropes.map((g, i) => <mesh key={i} geometry={g} material={M.rope} />)}
    </group>
  );
};

// museum benches down the nave (leather top on dark walnut legs)
const Bench = ({ z }) => {
  const M = mats();
  return (
    <group position={[0, 0, z]}>
      <mesh position={[0, 0.42, 0]} material={M.leather} userData={{ noShadow: true }}><boxGeometry args={[1.7, 0.08, 0.5]} /></mesh>
      <mesh position={[0, 0.37, 0]} material={M.wood} userData={{ noShadow: true }}><boxGeometry args={[1.62, 0.05, 0.44]} /></mesh>
      {[[-0.75, -0.18], [0.75, -0.18], [-0.75, 0.18], [0.75, 0.18]].map(([x, zz], i) => <mesh key={i} position={[x, 0.175, zz]} material={M.wood} userData={{ noShadow: true }}><boxGeometry args={[0.06, 0.35, 0.06]} /></mesh>)}
    </group>
  );
};

/** <Hall /> — the whole room around the scale (the scale stands at the origin) */
export const Hall = () => {
  const M = mats(), A = arch();
  const { x: X, z0, z1, h: Hh } = HALL, L = z1 - z0, zc = (z0 + z1) / 2;
  const floorGeo = useMemo(() => { const g = new THREE.PlaneGeometry(2 * X, L); g.rotateX(-Math.PI / 2); g.translate(0, 0, zc);
    const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.4) / 3.2, (p.getZ(i) + 0.4) / 3.2); return g; }, []);
  const ceilGeo = useMemo(() => { const g = new THREE.PlaneGeometry(2 * X, L); g.rotateX(Math.PI / 2); g.translate(0, Hh, zc);
    const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + X) / 2.08, (p.getZ(i) - z0) / 2); return g; }, []);
  // contact shades: column bases, the dado foot all round
  const shade = useMemo(() => {
    const s = new Shade();
    for (const sx of [-1, 1]) for (const z of HALL.colZ) s.floor("blob", [sx * HALL.nave, 0.008, z], 1.0, 1.0, 0, 0.5);
    return s.meshes();
  }, []);
  const ns = { noShadow: true };
  // the polished marble's reflection: a mirror pass laid over the floor at low opacity (soft, half resolution)
  const refl = useMemo(() => {
    const sh = { ...Reflector.ReflectorShader, fragmentShader: Reflector.ReflectorShader.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0 )", "blendOverlay( base.rgb, color ), 0.24 )") };
    const r = new Reflector(new THREE.PlaneGeometry(2 * X, L), { textureWidth: 540, textureHeight: 960, color: 0x8A94A4, clipBias: 0.003, multisample: 0, shader: sh });
    r.material.transparent = true; r.material.depthWrite = false;
    r.rotation.x = -Math.PI / 2; r.position.set(0, 0.005, zc); r.userData.noShadow = true; r.renderOrder = 1;
    return r;
  }, []);
  return (
    <group>
      <mesh geometry={floorGeo} material={M.floor} />
      <primitive object={refl} />
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      <mesh geometry={ceilGeo} material={M.coffer} userData={ns} />
      {["wall", "panel", "wood", "stone", "trim", "beam", "frameW"].map((k) => A[k] && <mesh key={k} geometry={A[k]} material={M[k]} userData={ns} />)}
      <mesh geometry={A.glass} material={M.glass} userData={ns} />
      {/* the night beyond the end wall */}
      <mesh position={[0, 5.6, z0 - 9]} material={M.night} userData={ns}><planeGeometry args={[34, 17]} /></mesh>
      {/* the exhibit's soft pool of light on the marble round the plinth */}
      <mesh position={[0, 0.014, 0.15]} rotation-x={-Math.PI / 2} material={M.pool} userData={ns}><planeGeometry args={[3.6, 3.0]} /></mesh>
      {/* moonlight on the floor in front of the big window */}
      <mesh position={[0, 0.011, z0 + 2.6]} rotation-x={-Math.PI / 2} material={M.moon} userData={ns}><planeGeometry args={[2.3, 5.2]} /></mesh>
      <Paintings />
      <Bench z={-5.6} /><Bench z={7.2} />
      <Stanchions />
    </group>
  );
};
