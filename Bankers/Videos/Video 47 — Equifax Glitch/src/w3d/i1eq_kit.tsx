// @ts-nocheck
// ★ V47 builder I — small shared pieces for THE SCORE AT HOME (office 809–945, kitchen 1189–1366, living room 1856–2078).
//   Geometry helpers (bevelled boxes, lathes), the real household props reused only as types (each room places its OWN instances, never
//   the same framing twice), and the print helpers (Figtree via fonts3d BODY, through kit.canvasTex — the font-race-safe path).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { pbr, grain } from "./i1eq_pbr";

export const FIG = BODY;   // Figtree — the one sign face of the film
export const NAVY = "#0B1F3A", BLUE = "#1F5FB8", INK = "#14213A", RED = "#C8102E";

// a bevelled box from its extents (x0..x1, y0..y1, z0..z1)
const _bx = new Map();
export const bx = (x0, x1, y0, y1, z0, z1, r = 0.003, seg = 2) => {
  const k = [x0, x1, y0, y1, z0, z1, r, seg].join("|");
  if (_bx.has(k)) return _bx.get(k);
  const w = x1 - x0, h = y1 - y0, d = z1 - z0;
  const g = new RoundedBoxGeometry(w, h, d, seg, Math.max(0.0002, Math.min(r, w / 2.2, h / 2.2, d / 2.2)));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  _bx.set(k, g);
  return g;
};
export const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
export const Mx = ({ g, m, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], ...rest }) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} {...rest} />;

// ── canvas helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
/** Figtree text, optionally tracked (letterSpacing in px) */
export const ft = (c, s, x, y, px, wt = 700, color = INK, align = "left", track = 0) => {
  c.font = `${wt} ${px}px ${FIG}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, x, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
/** generic unreadable small print: soft grey bars of word-like lengths (never letters) */
export const greek = (c, x, y, w, lines, lh, px, seed, color = "rgba(40,52,74,0.55)", blur = 1.2) => {
  c.save(); c.filter = `blur(${blur}px)`; c.fillStyle = color;
  for (let l = 0; l < lines; l++) {
    let cx = x; const end = x + w * (l === lines - 1 ? 0.35 + 0.5 * rnd(seed + l) : 0.86 + 0.14 * rnd(seed + l * 3));
    let k = 0;
    while (cx < end) { const ww = px * (1.2 + 3.6 * rnd(seed * 7 + l * 31 + k)); c.fillRect(cx, y + l * lh - px * 0.62, Math.min(ww, end - cx), px * 0.62); cx += ww + px * 0.45; k++; }
  }
  c.restore();
};
/** paper fibre / mottling (deterministic) */
export const fibre = (c, w, h, seed, n = 1800, a = 0.035) => {
  for (let i = 0; i < n; i++) { c.fillStyle = `rgba(90,80,60,${a * rnd(seed + i)})`; c.fillRect(rnd(seed + i * 3.1) * w, rnd(seed + i * 7.7) * h, 1 + 2 * rnd(i), 1); }
};

// ── real household props (each room places its own) ─────────────────────────────────────────────────────────────────────
/** a ceramic mug (glazed, a handle), sitting on y = 0 */
export const Mug = ({ color = "#2E4E7E", p = [0, 0, 0], ry = 0, coffee = true }) => {
  const G = useMemo(() => {
    const body = lathe([[0, 0], [0.036, 0], [0.039, 0.003], [0.04, 0.09], [0.0415, 0.095], [0.0375, 0.095], [0.036, 0.088], [0.035, 0.01], [0, 0.008]], 72);
    const handle = new THREE.TorusGeometry(0.022, 0.006, 16, 48, Math.PI * 1.1); handle.rotateZ(-Math.PI * 0.55); handle.translate(0.042, 0.05, 0);
    const top = new THREE.CircleGeometry(0.0352, 48).rotateX(-Math.PI / 2).translate(0, 0.072, 0);
    return { body, handle, top };
  }, []);
  const M = useMemo(() => ({
    glaze: new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.15, side: THREE.DoubleSide }),
    coffee: new THREE.MeshPhysicalMaterial({ color: "#24130A", roughness: 0.1, clearcoat: 1 }),
  }), [color]);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={G.body} material={M.glaze} />
      <mesh geometry={G.handle} material={M.glaze} />
      {coffee && <mesh geometry={G.top} material={M.coffee} />}
    </group>
  );
};
/** a ballpoint pen lying on y = 0 along x */
export const Pen = ({ p = [0, 0, 0], ry = 0, color = "#10182A" }) => {
  const G = useMemo(() => {
    const barrel = new THREE.CylinderGeometry(0.0045, 0.0045, 0.12, 48).rotateZ(Math.PI / 2);
    const tip = new THREE.ConeGeometry(0.0045, 0.016, 48).rotateZ(Math.PI / 2).translate(0.068, 0, 0);
    const clip = new THREE.BoxGeometry(0.04, 0.0012, 0.0022).translate(-0.04, 0.0049, 0);
    const end = new THREE.CylinderGeometry(0.0047, 0.0047, 0.012, 48).rotateZ(Math.PI / 2).translate(-0.064, 0, 0);
    return { barrel, tip, clip, end };
  }, []);
  const M = useMemo(() => ({ b: new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 1 }), s: new THREE.MeshStandardMaterial({ color: "#C9CED6", roughness: 0.25, metalness: 1 }) }), [color]);
  return (
    <group position={[p[0], p[1] + 0.0045, p[2]]} rotation={[0, ry, 0]}>
      <mesh geometry={G.barrel} material={M.b} /><mesh geometry={G.tip} material={M.s} /><mesh geometry={G.clip} material={M.s} /><mesh geometry={G.end} material={M.s} />
    </group>
  );
};
/** a potted plant (terracotta pot, soil, broad glossy leaves on stems — a rubber plant), standing on y = 0 */
export const Plant = ({ p = [0, 0, 0], s = 1, seed = 3, potColor = "#B86A4B" }) => {
  const G = useMemo(() => {
    const pot = lathe([[0, 0], [0.07, 0], [0.074, 0.006], [0.09, 0.15], [0.097, 0.152], [0.097, 0.17], [0.088, 0.17], [0.084, 0.158], [0, 0.155]], 72);
    const soil = new THREE.CircleGeometry(0.084, 48).rotateX(-Math.PI / 2).translate(0, 0.16, 0);
    const leaves = [], stems = [];
    for (let i = 0; i < 17; i++) {
      const a = i * 2.39996 + seed, h = 0.2 + 0.42 * (i / 17) + 0.05 * rnd(seed + i), out = 0.05 + 0.1 * rnd(seed * 3 + i);
      const lx = Math.cos(a) * out, lz = Math.sin(a) * out;
      const st = new THREE.CylinderGeometry(0.0025, 0.003, h - 0.15, 8); st.translate(0, (h - 0.15) / 2 + 0.15, 0);
      st.applyMatrix4(new THREE.Matrix4().makeShear(0, 0, lx / (h - 0.15), lz / (h - 0.15), 0, 0)); stems.push(st);
      const lf = new THREE.SphereGeometry(1, 20, 12);
      const ps = lf.attributes.position;
      for (let k = 0; k < ps.count; k++) { const z = ps.getZ(k); ps.setY(k, ps.getY(k) * 0.08 + 0.12 * z * z); ps.setX(k, ps.getX(k) * (1 - 0.35 * Math.max(0, z))); }
      const L = 0.075 + 0.04 * rnd(seed + i * 5);
      lf.scale(L * 0.42, L, L).translate(0, 0, L * 0.9);
      lf.rotateX(-0.35 - 0.5 * rnd(seed + i * 9)); lf.rotateY(-a + Math.PI / 2); lf.translate(lx, h, lz);
      lf.computeVertexNormals(); leaves.push(lf);
    }
    return { pot, soil, leaves: mergeGeometries(leaves), stems: mergeGeometries(stems) };
  }, [seed]);
  const M = useMemo(() => ({
    pot: grain("concrete_floor_02", [0.6, 0.4], { color: potColor, rough: 0.9, ns: 0.8, extra: { side: THREE.DoubleSide } }),
    soil: new THREE.MeshStandardMaterial({ color: "#2A2119", roughness: 1 }),
    leaf: new THREE.MeshPhysicalMaterial({ color: "#2F5A35", roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3, side: THREE.DoubleSide }),
    stem: new THREE.MeshStandardMaterial({ color: "#3F5A2E", roughness: 0.7 }),
  }), [potColor]);
  return (
    <group position={p} scale={[s, s, s]}>
      <mesh geometry={G.pot} material={M.pot} /><mesh geometry={G.soil} material={M.soil} />
      <mesh geometry={G.stems} material={M.stem} /><mesh geometry={G.leaves} material={M.leaf} />
    </group>
  );
};
const TITLES = [["WALDEN", "THOREAU"], ["MOBY-DICK", "MELVILLE"], ["THE ODYSSEY", "HOMER"], ["EMMA", "AUSTEN"], ["DUBLINERS", "JOYCE"], ["WEALTH OF NATIONS", "SMITH"], ["WORLD ATLAS", "MAPS"], ["HOME FINANCE", "GUIDE"], ["BIRDS OF AMERICA", "AUDUBON"], ["MIDDLEMARCH", "ELIOT"], ["LITTLE WOMEN", "ALCOTT"], ["DRACULA", "STOKER"], ["WAR AND PEACE", "TOLSTOY"], ["THE ILIAD", "HOMER"], ["HARD TIMES", "DICKENS"], ["LEAVES OF GRASS", "WHITMAN"]];
/** book spines: an atlas of cloth/paper spines with blurred (unreadable) titles and rules */
export const spineTex = (key, seed) => canvasTex(key + "_t", 1024, 1024, (c, w, h) => {
  const cols = ["#1E3A5F", "#6B2D2D", "#2F4F3A", "#D8D0BC", "#33302C", "#8A6A3A", "#3D4A6B", "#B7B0A0", "#5A1F2B", "#244B63", "#E6E1D3", "#4B3B2A"];
  for (let i = 0; i < 16; i++) {
    const x = (i % 16) * 64; const col = cols[Math.floor(rnd(seed + i) * cols.length)];
    c.fillStyle = col; c.fillRect(x, 0, 64, h);
    const lg = c.createLinearGradient(x, 0, x + 64, 0); lg.addColorStop(0, "rgba(0,0,0,0.35)"); lg.addColorStop(0.18, "rgba(255,255,255,0.10)"); lg.addColorStop(0.5, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(0,0,0,0.38)");
    c.fillStyle = lg; c.fillRect(x, 0, 64, h);
    const light = ["#D8D0BC", "#B7B0A0", "#E6E1D3"].includes(col);
    c.fillStyle = light ? "rgba(30,30,30,0.6)" : "rgba(230,205,150,0.75)";
    c.fillRect(x + 6, 60, 52, 4); c.fillRect(x + 6, h - 70, 52, 4);
    // the title and author, set along the spine (real words, gilt on cloth / black on light paper)
    const T = TITLES[(i + seed) % TITLES.length];
    c.save(); c.translate(x + 32, h * 0.52); c.rotate(Math.PI / 2); c.textAlign = "center"; c.textBaseline = "middle";
    c.font = `700 ${T[0].length > 16 ? 26 : 32}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = "2px"; c.fillText(T[0], -60, 0);
    c.font = `500 20px ${FIG}`; c.fillText(T[1], 330, 0); if ("letterSpacing" in c) c.letterSpacing = "0px"; c.restore();
    c.fillRect(x + 22, h - 120, 20, 3);
  }
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${0.05 * rnd(seed + i)})`; c.fillRect(rnd(i * 1.3 + seed) * w, rnd(i * 2.7 + seed) * h, 2, 1); }
});
/** a row of books standing on a shelf from x0 to x1 at height y (books face +z), with a leaning one and a stack — deterministic */
export const bookRow = (x0, x1, y, z, depth, seed, maxH = 0.27) => {
  const items = []; let x = x0, i = 0;
  while (x < x1 - 0.02) {
    const t = 0.018 + 0.03 * rnd(seed + i * 1.7), hh = maxH * (0.72 + 0.28 * rnd(seed + i * 2.3)), d = depth * (0.75 + 0.22 * rnd(seed + i * 4.1));
    if (x + t > x1) break;
    items.push({ x: x + t / 2, y: y + hh / 2, z: z - depth / 2 + d / 2, t, h: hh, d, u: Math.floor(rnd(seed + i * 5.9) * 16) });
    x += t + 0.0015; i++;
    if (i > 3 && rnd(seed + i * 7.3) < 0.08) x += 0.05;   // a gap
  }
  return items;
};
/** an InstancedMesh of books from bookRow() items (static: built once) with the spine atlas on the +z face */
export const Books = ({ items, tex }) => {
  const { geo, mat, cover } = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 1, 1);
    const mat = [new THREE.MeshStandardMaterial({ color: "#E9E2D0", roughness: 0.95 }), new THREE.MeshStandardMaterial({ color: "#E9E2D0", roughness: 0.95 }),
      new THREE.MeshStandardMaterial({ color: "#E9E2D0", roughness: 0.95 }), new THREE.MeshStandardMaterial({ color: "#E9E2D0", roughness: 0.95 }),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), new THREE.MeshStandardMaterial({ color: "#2A2A2A", roughness: 0.9 })];
    return { geo: g, mat, cover: null };
  }, [tex]);
  const ref = useMemo(() => {
    const im = new THREE.InstancedMesh(geo, mat, items.length);
    const uvOff = new Float32Array(items.length);
    items.forEach((b, i) => { im.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(b.x, b.y, b.z), new THREE.Quaternion(), new THREE.Vector3(b.t, b.h, b.d))); });
    im.instanceMatrix.needsUpdate = true;
    // each book shows its own spine cell: a per-instance colour is not enough, so the +z face UVs are remapped per instance via a shader hook
    const off = new THREE.InstancedBufferAttribute(new Float32Array(items.map((b) => b.u / 16)), 1);
    geo.setAttribute("spineU", off);
    mat[4].onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float spineU;").replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv = vec2(spineU + uv.x / 16.0, uv.y);\n#endif");
    };
    mat[4].customProgramCacheKey = () => "ieq_spine";
    return im;
  }, [geo, mat, items]);
  return <primitive object={ref} />;
};
