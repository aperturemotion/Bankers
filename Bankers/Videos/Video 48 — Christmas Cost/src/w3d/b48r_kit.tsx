// @ts-nocheck
// ★ V48 revision 1, builder B — helpers for the new store dressing: metre UVs on any geometry, vertex-coloured merges, a fir twig with flat blade
//   needles, ornaments (gloss / matte / glitter with cap and loop), warm C7 bulbs in sockets, wrapping papers and a wrapped gift.
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, S, once, inst, mtx, merge, at, lathe, flake, bowGeo, velvet, bulbGlow, V3 } from "./b48_kit";

/** UVs in metres on every face by its main direction; vert = the texture's u runs up the piece (grain along y); off = metre offset */
export const mUV = (g0, { vert = false, off = [0, 0] } = {}) => {
  const g = g0.index ? g0.toNonIndexed() : g0.clone(), p = g.attributes.position, uv = new Float32Array(p.count * 2);
  const a = V3(0, 0, 0), b = V3(0, 0, 0), c = V3(0, 0, 0);
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c);
    const nx = Math.abs(b.x), ny = Math.abs(b.y), nz = Math.abs(b.z);
    for (let j = i; j < i + 3; j++) {
      const x = p.getX(j), y = p.getY(j), z = p.getZ(j); let u, v;
      if (nx >= ny && nx >= nz) { u = z; v = y; } else if (ny >= nz) { u = x; v = z; } else { u = x; v = y; }
      uv[j * 2] = (vert ? v : u) + off[0]; uv[j * 2 + 1] = (vert ? u : v) + off[1];
    }
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
};
/** merge [[geometry, css colour] …] into one geometry with vertex colours */
export const mergeC = (list) => {
  const col = new THREE.Color();
  return mergeGeometries(list.map(([g0, c, k = 1]) => {
    const g = g0.index ? g0.toNonIndexed() : g0.clone(), n = g.attributes.position.count; if (!g.attributes.normal) g.computeVertexNormals();
    for (const a of Object.keys(g.attributes)) if (!["position", "normal", "uv", "color"].includes(a)) g.deleteAttribute(a);
    if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.attributes.color) { const A = new Float32Array(n * 3); col.set(c).multiplyScalar(k); for (let i = 0; i < n; i++) A.set([col.r, col.g, col.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(A, 3)); }
    return g;
  }));
};
/** a fir twig along +z: a woody stem and n flat needles, each a blade folded along its midrib, dark at the root and paler at the tip */
export const twig = (key, { L = 0.05, n = 34, nl = 0.018, nw = 0.0013, fold = true, tilt = 1.0, stem = 0.0011 } = {}) => once("twig|" + key, () => {
  const pos = [], colr = [], X = V3(1, 0, 0), up = V3(0, 0, 0), d = V3(0, 0, 0), w = V3(0, 0, 0), q = V3(0, 0, 0);
  const push = (v, k) => { pos.push(v.x, v.y, v.z); colr.push(k, k, k * (k > 1 ? 0.92 : 1)); };
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, side = i % 4, base = side === 0 ? 0 : side === 1 ? Math.PI : side === 2 ? 0.55 * Math.PI : 0.2 * Math.PI, phi = base + (rnd(i * 7 + 1) - 0.5) * 1.1 + (side === 3 ? (rnd(i) > 0.5 ? 1.8 : 0) : 0);
    const a = tilt * (1 - 0.55 * t * t) * (0.85 + 0.3 * rnd(i * 3)), l = nl * (1 - 0.42 * t) * (0.82 + 0.36 * rnd(i * 5));
    d.set(Math.cos(phi) * Math.sin(a), Math.sin(phi) * Math.sin(a), Math.cos(a)).normalize(); up.set(-Math.sin(phi), Math.cos(phi), 0); w.crossVectors(d, up).normalize(); const f = V3(0, 0, 0).crossVectors(w, d).normalize();
    w.copy(up);
    const b = V3(0, 0, t * L), at2 = (s, k, h = 0) => q.copy(b).addScaledVector(d, l * s).addScaledVector(w, nw * k * 0.5).addScaledVector(f, nw * h).clone();
    const A = at2(0, 0), B = at2(0.3, 1), C = at2(0.3, -1), D = at2(1, 0);
    if (fold) { const R = at2(0.45, 0, 0.32), B2 = at2(0.78, 0.8), C2 = at2(0.78, -0.8); for (const [u, v, x, ka, kb, kc] of [[A, R, B, 0.5, 0.95, 0.8], [A, C, R, 0.5, 0.7, 0.95], [B, R, B2, 0.8, 0.95, 1.05], [C, C2, R, 0.7, 0.95, 0.95], [B2, R, D, 1.05, 0.95, 1.35], [C2, D, R, 0.95, 1.35, 0.95]]) { push(u, ka); push(v, kb); push(x, kc); } }
    else { push(A, 0.45); push(C, 0.8); push(B, 0.8); push(B, 0.8); push(C, 0.8); push(D, 1.3); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(colr, 3)); g.computeVertexNormals();
  // bend the shading normals outward from the stem: a twig then lights as a soft volume, not as glittering shards
  const N = g.attributes.normal, P = g.attributes.position; for (let i = 0; i < N.count; i++) { q.set(P.getX(i), P.getY(i), 0); const r = q.length() || 1; q.multiplyScalar(1 / r); const s = Math.sign(N.getX(i) * q.x + N.getY(i) * q.y) || 1; w.set(N.getX(i) * s * 0.45 + q.x * 0.75, N.getY(i) * s * 0.45 + q.y * 0.75, N.getZ(i) * s * 0.45 + 0.25).normalize(); N.setXYZ(i, w.x, w.y, w.z); }
  if (!stem) return g;
  const st = new THREE.CylinderGeometry(stem * 0.5, stem, L * 1.04, 5, 1, true); st.rotateX(Math.PI / 2); st.translate(0, 0, L * 0.5);
  return mergeC([[g, "#fff"], [st, "#5B4326", 1.6]]);
});
export const firM = () => once("firM", () => new THREE.MeshStandardMaterial({ color: "#FFFFFF", vertexColors: true, roughness: 0.62, side: THREE.DoubleSide, envMapIntensity: 0.55 }));

// ── ornaments: one ball with a cap and a wire loop, in three finishes ─────────────────────────────────────────────────────────
export const BALL = { red: "#B01A26", navy: "#1B4594", gold: "#D8A743", cream: "#F1E6D0" };
const glitTex = () => canvasTex("b48r_glit", 512, 512, (c, w) => { c.fillStyle = "#8A8A8A"; c.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { const v = Math.floor(60 + 195 * rnd(i * 3)); c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(rnd(i) * w, rnd(i * 7) * w, 3, 3); } });
export const ballM = (col, fin) => once("ballM" + col + fin, () => {
  const c = BALL[col];
  if (fin === "gloss") return new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.14, metalness: col === "cream" ? 0.05 : 0.45, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.5 });
  if (fin === "matte") return new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: col === "gold" ? 0.55 : 0.12, envMapIntensity: 0.9 });
  const t = glitTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; const m = t.clone(); m.repeat.set(3, 2); m.colorSpace = THREE.NoColorSpace; m.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.75, bumpMap: m, bumpScale: 2.2, roughnessMap: m, envMapIntensity: 1.7 });
});
export const ballG = (seg = 28) => once("ballG" + seg, () => new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7)));
const capG = () => once("ballCap", () => merge([at(new THREE.CylinderGeometry(0.24, 0.27, 0.2, 12), [0, 1.06, 0]), at(new THREE.TorusGeometry(0.13, 0.03, 4, 10), [0, 1.26, 0])]));
/** balls = [{ p:[x,y,z] centre, r, col, fin }] → one group of instanced balls and caps */
export const balls = (key, list, seg = 28) => once("balls|" + key, () => {
  const g = new THREE.Group(), by = {};
  list.forEach((b) => (by[b.col + "|" + b.fin] ??= []).push(b));
  for (const k of Object.keys(by)) { const [c, f] = k.split("|"); g.add(inst(`bl${key}${k}`, ballG(seg), ballM(c, f), by[k].map((b) => mtx(b.p, [0, b.p[0] * 40, 0], b.r)))); }
  g.add(inst("bc" + key, capG(), TN("Metal009", 0.1, "#D9B25A", { metal: 1, rough: 0.45, env: 1.3, ns: 0.3 }), list.map((b) => mtx(b.p, [0, 0, 0], b.r))));
  return g;
});
// ── a warm C7 bulb: a flame-shaped glass in a small dark-green socket, base at the origin, pointing up +y, 1 unit = its length ──────────
const c7G = () => once("c7G", () => lathe([[0, 0], [0.24, 0.02], [0.33, 0.2], [0.34, 0.36], [0.27, 0.62], [0.13, 0.88], [0, 1]], 12));
const sockG = () => once("sockG", () => merge([at(new THREE.CylinderGeometry(0.22, 0.24, 0.42, 9), [0, -0.19, 0])]));
/** list = [{ p, d:[dx,dy,dz] direction, s length }] */
export const bulbs = (key, list) => once("bulbs|" + key, () => {
  const g = new THREE.Group(), Y = V3(0, 1, 0), M = list.map((b) => new THREE.Matrix4().compose(V3(...b.p), new THREE.Quaternion().setFromUnitVectors(Y, V3(...b.d).normalize()), V3(b.s, b.s, b.s)));
  const o = inst("c7" + key, c7G(), bulbGlow(), M); o.userData = { noShadow: true };
  g.add(o); g.add(inst("c7s" + key, sockG(), S("#17301F", 0.6), M));
  return g;
});

// ── wrapping papers (one tile = 0.12 m at s = 1) and a wrapped gift ───────────────────────────────────────────────────────────
const PAP = {
  flakes: (c, N) => { c.fillStyle = "#143A78"; c.fillRect(0, 0, N, N); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) flake(c, 128 + i * 256, 128 + j * 256, (i + j) % 2 ? 58 : 92, "#E8F0FB", (i + j) % 2 ? 9 : 13); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { c.fillStyle = "#C9D9F0"; c.beginPath(); c.arc(i * 256, j * 256, 13, 0, 7); c.fill(); } },
  plaid: (c, N) => { c.fillStyle = "#A51C28"; c.fillRect(0, 0, N, N); for (let i = 0; i < 4; i++) for (const v of [0, 1]) { const d = (a, w, col) => { c.fillStyle = col; v ? c.fillRect(i * 256 + a, 0, w, N) : c.fillRect(0, i * 256 + a, N, w); }; d(30, 88, "rgba(14,44,92,0.6)"); d(68, 12, "rgba(240,214,140,0.95)"); d(186, 10, "rgba(250,240,220,0.9)"); } },
  stars: (c, N) => { c.fillStyle = "#F4EBD9"; c.fillRect(0, 0, N, N); for (let i = 0; i < 16; i++) { const x = (i % 4) * 256 + 128, y = Math.floor(i / 4) * 256 + ((i % 4) % 2 ? 200 : 72), r = i % 3 ? 46 : 66; c.fillStyle = i % 3 ? "#C99A3E" : "#B3202C"; c.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, q = k % 2 ? r * 0.44 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); } },
  stripe: (c, N) => { c.fillStyle = "#F4EBD9"; c.fillRect(0, 0, N, N); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#1F5A3C" : "#B3202C"; c.fillRect(i * 128 + 24, 0, i % 2 ? 26 : 70, N); } },
};
export const paper = (k, s = 1) => once("pap" + k + s, () => {
  const t = canvasTex("b48r_pap_" + k, 1024, 1024, (c, w) => PAP[k](c, w)); t.wrapS = t.wrapT = THREE.RepeatWrapping; const m = t; m.repeat.set(1, 1);
  const n = T("painted_plaster_wall", 0.3).normalMap;
  return new THREE.MeshPhysicalMaterial({ map: m, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, normalMap: n, normalScale: new THREE.Vector2(0.12, 0.12), envMapIntensity: 0.8 });
});
/** geometry of a gift on y = 0; tile = metres per paper repeat */
export const giftG = (w, h, d, tile) => once(`gift${w}|${h}|${d}|${tile}`, () => { const e = Math.min(w, h, d) * 0.035, g = mUV(at(bevelBox(w, h, d, e, 3), [0, h / 2, 0])), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / tile, u.getY(i) / tile); return g; });
export const Gift = ({ p, r = [0, 0, 0], s: [w, h, d], pap, tile = 0.12, rib = "#B3202C", bow = 1 }) => {
  const b = Math.min(w, d) * 0.13, t = Math.max(0.0008, w * 0.012), rm = velvet(rib);
  return (
    <group position={p} rotation={r}>
      <mesh geometry={giftG(w, h, d, tile)} material={paper(pap)} />
      <mesh geometry={bevelBox(b, h + t * 2, d + t * 2, t, 2)} material={rm} position={[0, h / 2, 0]} /><mesh geometry={bevelBox(w + t * 2, h + t * 2.4, b, t, 2)} material={rm} position={[0, h / 2, 0]} />
      {bow ? <mesh geometry={bowGeo()} material={rm} position={[0, h + w * 0.1 * bow, 0]} rotation={[-0.35, 0, 0]} scale={(w / 0.2) * 0.85 * bow} /> : null}
    </group>
  );
};
