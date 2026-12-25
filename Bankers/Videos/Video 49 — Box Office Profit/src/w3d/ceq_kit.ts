// @ts-nocheck
// ★ V47 builder C — geometry helpers for the court / rate sheet / cutoff sets. Boxes (optionally bevelled) and cylinders are collected per
//   material and merged into ONE mesh per material (a few draw calls per set). Every box gets WORLD-SCALE UVs (box projection, metres), so a
//   PBR map's repeat is 1 / (metres per tile) on every face and the grain never stretches with a part's size.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex } from "./kit";

/** rewrite uv from position by the dominant normal axis (metres) */
export const worldUV = (g) => {
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (ax >= ay && ax >= az) uv.setXY(i, z, y);
    else if (ay >= az) uv.setXY(i, x, z);
    else uv.setXY(i, x, y);
  }
  uv.needsUpdate = true;
  return g;
};
const toNonIdx = (g) => (g.index ? g.toNonIndexed() : g);
export class Parts {
  constructor() { this.m = {}; }
  add(mat, g) { (this.m[mat] ??= []).push(toNonIdx(g)); return this; }
  /** a box from min/max corners; r > 0 bevels every edge */
  box(mat, x0, x1, y0, y1, z0, z1, r = 0, rot = null) {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0;
    const g = r > 0 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)) : new THREE.BoxGeometry(w, h, d);
    if (rot) { g.rotateX(rot[0] || 0); g.rotateY(rot[1] || 0); g.rotateZ(rot[2] || 0); }
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    worldUV(g);
    return this.add(mat, g);
  }
  /** a box by centre + size, rotated about Y by ry */
  boxC(mat, c, s, ry = 0, r = 0) {
    const g = r > 0 ? new RoundedBoxGeometry(s[0], s[1], s[2], 2, Math.min(r, s[0] / 2.2, s[1] / 2.2, s[2] / 2.2)) : new THREE.BoxGeometry(s[0], s[1], s[2]);
    if (ry) g.rotateY(ry);
    g.translate(c[0], c[1], c[2]); worldUV(g); return this.add(mat, g);
  }
  /** a vertical cylinder (48 segments), uv wrapped in metres around and up */
  cyl(mat, x, y0, y1, z, r0, r1 = r0, seg = 48) {
    const h = y1 - y0, g = new THREE.CylinderGeometry(r1, r0, h, seg, 1, false);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 * Math.PI * Math.max(r0, r1), uv.getY(i) * h);
    g.translate(x, (y0 + y1) / 2, z);
    return this.add(mat, g);
  }
  /** a horizontal cylinder along X from x0 to x1 at (y, z) */
  rodX(mat, x0, x1, y, z, r, seg = 24) {
    const g = new THREE.CylinderGeometry(r, r, x1 - x0, seg, 1, false); g.rotateZ(Math.PI / 2); g.translate((x0 + x1) / 2, y, z); return this.add(mat, g);
  }
  rodZ(mat, z0, z1, x, y, r, seg = 24) {
    const g = new THREE.CylinderGeometry(r, r, z1 - z0, seg, 1, false); g.rotateX(Math.PI / 2); g.translate(x, y, (z0 + z1) / 2); return this.add(mat, g);
  }
  geo(mat, g) { return this.add(mat, g); }
  build() {
    const out = {};
    for (const k of Object.keys(this.m)) {
      const gs = this.m[k].map((g) => { const c = new THREE.BufferGeometry(); for (const a of ["position", "normal", "uv"]) c.setAttribute(a, g.attributes[a]); return c; });
      out[k] = mergeGeometries(gs, false);
    }
    return out;
  }
}
/** a soft dark contact-shadow blob texture (for under objects that sit on surfaces) */
export const blobTex = () => canvasTex("ceq_blob", 128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,0.55)"); g.addColorStop(0.6, "rgba(0,0,0,0.25)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
/** a rounded-rect path */
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
/** blurred unreadable "body text" lines (set dressing): grey strokes of word-like runs, blurred */
export const fauxLines = (c, x, y, w, n, lh, px, color = "rgba(30,40,60,0.55)", seed = 1, blur = 1.6, lastShort = true) => {
  // the strokes are drawn SHARP on a small scratch canvas, then composited ONCE through the blur filter (a filter on every fillRect made
  // the software canvas blur the whole page per stroke — minutes per still)
  const pad = Math.ceil(blur * 3) + 2, tw = Math.ceil(w) + 2 * pad, th = Math.ceil(n * lh + px) + 2 * pad;
  const t = document.createElement("canvas"); t.width = tw; t.height = th; const q = t.getContext("2d");
  q.fillStyle = color;
  for (let i = 0; i < n; i++) {
    let xx = pad; const end = pad + (lastShort && i === n - 1 ? w * 0.55 : w);
    let k = 0;
    while (xx < end) {
      const r = Math.sin((seed * 31 + i * 7.13 + k * 3.7) * 12.9898) * 43758.5453; const fr = r - Math.floor(r);
      const ww = px * (1.2 + 3.8 * fr); if (xx + ww > end) break;
      q.fillRect(xx, pad + px + i * lh - px * 0.5, ww, px * 0.42); xx += ww + px * 0.42; k++;
    }
  }
  c.save(); c.filter = `blur(${blur}px)`; c.drawImage(t, x - pad, y - px - pad); c.restore();
};
