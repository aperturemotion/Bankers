// @ts-nocheck
// ★ V49 builder D — BUILDINGS, in real metres: brick walk-ups with stone bases and cornices, concrete offices with ribbon windows, stepped
//   pre-war towers with piers, curtain-wall towers. Every window is real geometry (frame, sash bar, sill, recessed glass), instanced; roofs carry
//   parapets, water tanks, stair heads, air handlers, vents. Used at 1:30 for the effects stage's miniature city and at 1:1 for the skyline.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { bx, bar, inst, rnd, Lm } from "./d49_kit";

const col = (g, c) => { const C = new THREE.Color(c), a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = C.r; a[i + 1] = C.g; a[i + 2] = C.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
// a unit window 1 × 1 facing +z, its wall face on z = 0
let _f = null, _g = null; const frameG = () => (_f ??= mergeGeometries([box(1.16, 0.1, 0.26, 0, -0.55, 0.11), box(1.1, 0.12, 0.17, 0, 0.55, 0.07), box(0.07, 1, 0.15, -0.465, 0, 0.06), box(0.07, 1, 0.15, 0.465, 0, 0.06), box(0.86, 0.06, 0.1, 0, 0.02, 0.05), box(0.045, 1, 0.09, 0, 0, 0.045)]));
const glassG = () => (_g ??= (() => { const g = new THREE.PlaneGeometry(0.88, 1); g.translate(0, 0, 0.05); return g; })());
export class City {
  constructor() { this.jobs = []; this.fr = []; this.fc = []; this.gl = []; this.gc = []; this.lit = []; this.lc = []; }
  win(M, x, y, z, ry, w, h, frame, r, litK) { const L = M.clone().multiply(Lm([x, y, z], [w, h, 1], [0, ry, 0])); this.fr.push(L); this.fc.push(frame); if (r < litK) { this.lit.push(L); this.lc.push(r < litK * 0.7 ? ["#FFC77A", "#FFB560", "#FFD79C"][Math.floor(r * 997) % 3] : "#BFD8FF"); } else { this.gl.push(L); this.gc.push(["#33475F", "#28384D", "#43607F", "#1E2B3B", "#55738F"][Math.floor(r * 991) % 5]); } }
  /** rows of windows on the asked faces of a w × d box standing from y0 to y1 */
  rows(M, o, w, d, y0, y1, { fh = 3.5, bay = 3, ww = 1.5, wh = 1.9, frame = "#C9C2B4", faces = "zxX", lit = 0.22, seed = 1, skip = 0 }) {
    const nf = Math.max(1, Math.floor((y1 - y0) / fh)), s = (y1 - y0) / nf;
    for (const fc of faces) { const L = fc === "z" || fc === "Z" ? w : d, nb = Math.max(1, Math.round((L - 0.8) / bay)), b = (L - 0.8) / nb;
      for (let j = 0; j < nf; j++) for (let i = 0; i < nb; i++) { const u = -L / 2 + 0.4 + (i + 0.5) * b, y = y0 + (j + 0.5) * s, r = rnd(seed * 71 + j * 13.7 + i * 3.1 + fc.charCodeAt(0)); if (skip && rnd(r * 77) < skip) continue;
        if (fc === "z") this.win(M, u, y, d / 2, 0, ww, wh, frame, r, lit); else if (fc === "Z") this.win(M, u, y, -d / 2, Math.PI, ww, wh, frame, r, lit); else if (fc === "X") this.win(M, w / 2, y, u, Math.PI / 2, ww, wh, frame, r, lit); else this.win(M, -w / 2, y, u, -Math.PI / 2, ww, wh, frame, r, lit); } }
  }
  /** b: { x, z, w, d, h, kind, seed, mini, faces } */
  add(m, b) {
    const { w, d, h, kind, seed: s, mini, faces = "zxX", y0 = 0, lit } = b, M = Lm([b.x, y0, b.z], [1, 1, 1], [0, b.ry || 0, 0]); m.push([b.x, y0, b.z], b.ry || 0);
    const pre = mini ? "m" : "", BR = mini ? ["mbrickR", "mbrickD", "mbrickK"] : ["brickR", "brickD", "brickK"], ST = mini ? "mstone" : "stone", CN = mini ? "mconc" : "concS", RF = mini ? "mroof" : "gravel";
    const roof = (w, d, y, o = {}) => { bx(m, RF, [0, y + 0.06, 0], [w - 0.5, 0.12, d - 0.5], o.rc ?? "#8B8983"); for (const [x, z, a, c] of [[0, d / 2 - 0.16, w, 0.32], [0, -d / 2 + 0.16, w, 0.32], [w / 2 - 0.16, 0, 0.32, d], [-w / 2 + 0.16, 0, 0.32, d]]) { bx(m, o.wall, [x, y + 0.45, z], [a, 0.9, c], o.c); bx(m, ST, [x, y + 0.95, z], [a + 0.12, 0.14, c + 0.12], "#D8D2C6"); } };
    const top = (w, d, y, tank) => {   // what stands on a roof
      const q = (k) => rnd(s * 17 + k * 5.3), sh = [(q(1) - 0.5) * (w - 6), (q(2) - 0.5) * (d - 6)]; bx(m, BR[Math.floor(q(3) * 3)], [sh[0], y + 1.5, sh[1]], [3.4, 2.9, 2.8], "#C9BFB6"); bx(m, ST, [sh[0], y + 3.02, sh[1]], [3.8, 0.18, 3.2], "#A9A59B"); bx(m, "iron", [sh[0], y + 1.1, sh[1] + 1.43], [1.0, 2.0, 0.08], "#4A5768");
      for (let i = 0; i < 2 + Math.floor(q(4) * 3); i++) { const x = (q(10 + i) - 0.5) * (w - 4), z = (q(20 + i) - 0.5) * (d - 4); if (Math.abs(x - sh[0]) < 3.2 && Math.abs(z - sh[1]) < 3) continue; bx(m, "galv", [x, y + 0.95, z], [2.3, 1.3, 1.6], "#B9BEC4"); bx(m, "iron", [x, y + 0.22, z], [2.0, 0.24, 1.3], "#3B414A"); m.cyl("iron", [x + 0.45, y + 1.66, z], 0.52, 0.14, "#2A2E35", { seg: 14 }); m.cyl("iron", [x - 0.6, y + 1.66, z], 0.42, 0.12, "#2A2E35", { seg: 14 }); }
      for (let i = 0; i < 4; i++) { const x = (q(30 + i) - 0.5) * (w - 2), z = (q(40 + i) - 0.5) * (d - 2); m.cyl("galv", [x, y + 0.55, z], 0.16, 1.0, "#9AA0A8", { seg: 8 }); m.cyl("galv", [x, y + 1.1, z], 0.3, 0.18, "#8A9098", { seg: 10 }); }
      if (tank) { const x = -sh[0] * 0.9 + (q(5) - 0.5), z = -sh[1] * 0.9; for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bar(m, "iron", [x + a * 1.05, y, z + c * 1.05], [x + a * 0.95, y + 2.8, z + c * 0.95], 0.1, "#3C3A3A", 6); bx(m, "iron", [x, y + 2.8, z], [2.6, 0.16, 2.6], "#3C3A3A"); m.cyl("plank", [x, y + 4.5, z], 1.35, 3.2, "#B08A64", { seg: 20 }); for (const v of [3.3, 4.2, 5.1, 5.8]) m.cyl("iron", [x, y + v, z], 1.38, 0.07, "#4A4038", { seg: 20 }); m.cyl("rubber", [x, y + 6.6, z], 1.5, 1.0, "#4B443E", { seg: 20, rt: 0.04 }); }
    };
    if (kind === "brick") {
      const wall = BR[Math.floor(rnd(s * 3.3) * 3)], c = ["#FFFFFF", "#E8D9CC", "#D9C4B4", "#C9CCD2"][Math.floor(rnd(s * 7.7) * 4)], b0 = 4.6; bx(m, wall, [0, b0 + (h - b0) / 2, 0], [w, h - b0, d], c); bx(m, ST, [0, b0 / 2, 0], [w + 0.25, b0, d + 0.25], "#CFC7BA");
      bx(m, ST, [0, b0 + 0.18, 0], [w + 0.55, 0.36, d + 0.55], "#E2DBCF"); for (let y = b0 + 14; y < h - 6; y += 14) bx(m, ST, [0, y, 0], [w + 0.3, 0.3, d + 0.3], "#D6CEC0");
      bx(m, ST, [0, h - 0.7, 0], [w + 0.5, 0.35, d + 0.5], "#D6CEC0"); bx(m, ST, [0, h - 0.3, 0], [w + 1.0, 0.45, d + 1.0], "#E0D8CA"); for (let i = 0; i < Math.floor(w / 0.9); i++) bx(m, ST, [-w / 2 + 0.45 + i * 0.9, h - 0.98, d / 2 + 0.28], [0.26, 0.42, 0.34], "#CDC4B5");
      this.rows(M, 0, w, d, b0 + 0.8, h - 1.6, { seed: s, faces, frame: ["#E4DED0", "#3B4754", "#D9D3C5"][Math.floor(rnd(s * 5) * 3)], lit });
      // shop fronts
      const nb = Math.max(2, Math.round(w / 4.5)); for (let i = 0; i < nb; i++) { const bw = (w - 0.8) / nb, x = -w / 2 + 0.4 + (i + 0.5) * bw; bx(m, "glass", [x, 1.75, d / 2 + 0.16], [bw - 0.7, 2.7, 0.06], "#2A3950"); bx(m, "iron", [x, 0.3, d / 2 + 0.2], [bw - 0.5, 0.5, 0.12], "#2E343D"); bx(m, "paint", [x, 3.65, d / 2 + 0.26], [bw - 0.4, 0.75, 0.2], ["#8E2F2A", "#1D4E89", "#2C5E46", "#B07A2C", "#3A3F4A"][Math.floor(rnd(s * 11 + i) * 5)]); if (rnd(s + i * 9) > 0.4) m.box("fabric", [x, 3.05, d / 2 + 0.8], [bw - 0.6, 0.08, 1.35], ["#A8443A", "#2C5A8E", "#E3DCCB", "#3F6E57"][Math.floor(rnd(s * 13 + i) * 4)], { metric: true, r: [0.42, 0, 0] }); }
      roof(w, d, h, { wall, c }); top(w, d, h, rnd(s * 9) > 0.35);
    } else if (kind === "deco") {
      const c = ["#EFE6D6", "#D9CBB6", "#E6E2DA"][s % 3], T = [[1, 0.56], [0.78, 0.24], [0.56, 0.13], [0.36, 0.07]]; let y = 0;
      T.forEach(([k, q], i) => { const tw = w * k, td = d * k, th = h * q, wall = ST; bx(m, wall, [0, y + th / 2, 0], [tw, th, td], c); const nb = Math.max(2, Math.round(tw / 3.1)), nd = Math.max(2, Math.round(td / 3.1));
        for (let j = 0; j <= nb; j++) for (const sg of [1]) bx(m, wall, [-tw / 2 + (j * tw) / nb, y + th / 2, sg * td / 2 + 0.15], [0.7, th + (i ? 0.9 : 0), 0.5], c); for (let j = 0; j <= nd; j++) for (const sg of [-1, 1]) bx(m, wall, [sg * (tw / 2 + 0.15), y + th / 2, -td / 2 + (j * td) / nd], [0.5, th + (i ? 0.9 : 0), 0.7], c);
        this.rows(M, 0, tw, td, y + (i ? 0.6 : 4.8), y + th - 0.8, { seed: s + i * 5, faces, bay: tw / nb, ww: 1.35, wh: 2.1, frame: "#6E6252", lit }); bx(m, wall, [0, y + th - 0.25, 0], [tw + 1.0, 0.5, td + 1.0], "#F3EBDC"); y += th; if (i < 3) roof(tw, td, y, { wall, c }); });
      m.cyl(ST, [0, y + 1.6, 0], w * 0.15, 3.2, c, { seg: 8 }); m.cyl("galv", [0, y + 5.4, 0], w * 0.14, 4.6, "#7FA59A", { seg: 8, rt: 0.06 }); m.cyl("galv", [0, y + 10.5, 0], 0.14, 6.5, "#C9D2DC", { seg: 6 });
      for (let i = 0; i < 3; i++) bx(m, "glass", [(i - 1) * w * 0.28, 2.1, d / 2 + 0.05], [w * 0.2, 3.6, 0.2], "#24344A"); bx(m, "galv", [0, 4.6, d / 2 + 0.9], [w * 0.5, 0.3, 1.9], "#A88D54");
    } else if (kind === "conc") {
      const c = ["#D9DADB", "#C6CCD4", "#D9CFC2"][s % 3], fh = 3.7, n = Math.floor((h - 5) / fh); bx(m, "glass", [0, h / 2, 0], [w - 0.7, h - 0.4, d - 0.7], "#2C3E55");
      for (let j = 0; j <= n; j++) bx(m, CN, [0, 5 + j * fh - 0.6, 0], [w, 1.55, d], c); const nb = Math.round(w / 3.2), nd = Math.round(d / 3.2); for (let i = 0; i <= nb; i++) bx(m, CN, [-w / 2 + (i * w) / nb, h / 2, d / 2 - 0.2], [0.42, h, 0.55], c); for (let i = 0; i <= nd; i++) for (const sg of [-1, 1]) bx(m, CN, [sg * (w / 2 - 0.2), h / 2, -d / 2 + (i * d) / nd], [0.55, h, 0.42], c);
      for (let j = 0; j < n; j++) for (let i = 0; i < nb; i++) if (rnd(s * 31 + j * 7 + i) < (lit ?? 0.22)) { this.lit.push(M.clone().multiply(Lm([-w / 2 + ((i + 0.5) * w) / nb, 5 + j * fh + 1.2, d / 2 - 0.33], [w / nb - 0.6, 1.9, 1]))); this.lc.push("#FFD08A"); }
      bx(m, CN, [0, h + 0.2, 0], [w + 0.2, 1.2, d + 0.2], c); bx(m, RF, [0, h + 0.86, 0], [w - 0.6, 0.12, d - 0.6], "#8B8983"); top(w, d, h + 0.9, false);
    } else {   // curtain wall
      const c = ["#3B5A7C", "#2F6A72", "#4A5A74"][s % 3], fh = 3.9, n = Math.floor(h / fh); bx(m, "glass", [0, h / 2, 0], [w, h, d], c); const nb = Math.round(w / 1.6), nd = Math.round(d / 1.6), al = "#AEB9C6";
      for (let j = 1; j <= n; j++) bx(m, "galv", [0, j * fh, 0], [w + 0.14, 0.34, d + 0.14], "#6E7D90"); for (let i = 0; i <= nb; i++) bx(m, "galv", [-w / 2 + (i * w) / nb, h / 2, d / 2 + 0.06], [0.12, h, 0.22], al); for (let i = 0; i <= nd; i++) for (const sg of [-1, 1]) bx(m, "galv", [sg * (w / 2 + 0.06), h / 2, -d / 2 + (i * d) / nd], [0.22, h, 0.12], al);
      for (let j = 0; j < n; j++) for (let i = 0; i < nb; i++) { const r = rnd(s * 37 + j * 11 + i * 1.7), at = M.clone().multiply(Lm([-w / 2 + ((i + 0.5) * w) / nb, (j + 0.52) * fh, d / 2 + 0.03], [w / nb - 0.14, fh - 0.4, 1])); if (r < (lit ?? 0.2)) { this.lit.push(at); this.lc.push(r < 0.12 ? "#FFD9A2" : "#CFE2FF"); } else if (r > 0.6) { this.gl.push(at); this.gc.push(["#4F7396", "#3A5878", "#6C90AE", "#27405C"][Math.floor(r * 313) % 4]); } }
      bx(m, "galv", [0, h + 0.5, 0], [w + 0.3, 1.0, d + 0.3], "#7C8A9C"); bx(m, RF, [0, h + 1.03, 0], [w - 0.4, 0.1, d - 0.4], "#83827D"); top(w, d, h + 1.05, false); bar(m, "galv", [w * 0.2, h, 0], [w * 0.2, h + 9, 0], 0.12, "#D0D7E0", 6);
    }
    m.pop();
  }
  /** the windows of every building added so far (the walls went into the Mesher). litI = how bright the lit panes are */
  windows(litI = 1.3) {
    const g = new THREE.Group();
    const fm = new THREE.MeshStandardMaterial({ roughness: 0.75 }), gm = new THREE.MeshStandardMaterial({ roughness: 0.12, metalness: 0.5, envMapIntensity: 1.6 }), lm = new THREE.MeshStandardMaterial({ roughness: 0.4, color: "#000000", emissive: "#FFFFFF", emissiveIntensity: litI });
    lm.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n#ifdef USE_COLOR\ntotalEmissiveRadiance *= vColor;\n#endif"); };
    if (this.fr.length) { const o = inst(frameG(), fm, this.fr, this.fc); g.add(o); } if (this.gl.length) { const o = inst(glassG(), gm, this.gl, this.gc); o.castShadow = false; g.add(o); }
    if (this.lit.length) { const o = inst(glassG(), lm, this.lit, this.lc); o.castShadow = false; g.add(o); }
    g.userData.count = [this.fr.length, this.gl.length, this.lit.length]; return g;
  }
}
