// @ts-nocheck
// ★ V48 revision 1, builder B — THE STORE'S CHRISTMAS TREE: a full fir in whorls of drooping, branched boughs (dark gaps between the tiers, paler
//   tips), ≈ 110 ornaments in three finishes spread evenly from the lowest bough to the star, warm string lights, a velvet ribbon, a faceted
//   gold star, a fur-edged skirt on an oak plinth and wrapped gifts round the foot. Foot of the plinth on y = 0; total height TREE.top.
import React from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, S, once, inst, mtx, at, lathe, velvet, tube, bowGeo, V3 } from "./b48_kit";
import { twig, firM, balls, bulbs, mergeC, mUV, Gift } from "./b48r_kit";
import { Blob } from "./req_kit";

export const TREE = { top: 1.72, r: 0.6, y0: 0.33, y1: 1.49 };
const TIERS = 13;
const build = () => once("rTree", () => {
  const M = [], C = [], tips = [], col = new THREE.Color(), hs = {}, z = V3(0, 0, 1), up = V3(0, 1, 0);
  const put = (p, d, sc, shade, tip) => {
    const q = new THREE.Quaternion().setFromUnitVectors(z, d.clone().normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(z, (rnd(M.length * 3) - 0.5) * 0.7));
    M.push(new THREE.Matrix4().compose(p, q, V3(sc, sc, sc)));
    const h = 0.348 + 0.035 * (rnd(M.length * 7) - 0.5) - (tip ? 0.05 : 0), s = tip ? 0.44 : 0.52, l = shade * (0.86 + 0.28 * rnd(M.length * 5)) * (tip ? 0.33 : 0.215);
    C.push("#" + col.setHSL(h, s, l).getHexString());
  };
  const bough = (az, y, len, rise, droop, t, k) => {
    const ca = Math.cos(az), sa = Math.sin(az), at1 = (s) => { const yy = y + rise * s * len - droop * s * s * len + 0.16 * Math.pow(s, 5) * len; return V3(ca * s * len, yy, sa * s * len); };
    const tan = (s) => at1(Math.min(1, s + 0.04)).sub(at1(Math.max(0, s - 0.04))).normalize(), side = V3(-sa, 0, ca);
    const n = Math.max(3, Math.round(len / 0.05));
    for (let i = 1; i <= n; i++) {
      const s = 0.09 + (0.91 * i) / (n + 0.6), p = at1(s), tg = tan(s), sl = Math.min(0.17, 0.05 + (1 - s) * 0.42 * len), m = Math.max(1, Math.round(sl / 0.055));
      for (const sd of [-1, 1]) {
        const d = tg.clone().multiplyScalar(0.72).addScaledVector(side, sd * 0.75).add(V3(0, -0.1 - 0.1 * rnd(k * 31 + i), 0)).normalize(), pp = p.clone();
        for (let j = 0; j < m; j++) {
          const rr = Math.min(1, s + (j * 0.05) / len), sh = 0.13 + 0.87 * Math.pow(rr, 1.9), last = j === m - 1;
          put(pp, d, (last ? 0.95 : 1.05) * (0.86 + 0.26 * rnd(k * 17 + i * 5 + j)), sh, last && rr > 0.72);
          pp.addScaledVector(d, 0.054); d.y -= 0.05; d.normalize();
        }
      }
      if (i % 2) put(p.clone().add(V3(0, 0.006, 0)), tg.clone().add(V3(0, 0.45, 0)), 0.85, 0.14 + 0.8 * s * s, false);   // the shoots that stand up along the bough
    }
    const e = at1(0.93); put(e, tan(0.97).add(V3(0, 0.12, 0)), 1.1, 1.05, true); put(at1(0.84), tan(0.9), 1.05, 0.95, true);
    return { e: at1(0.97), at1, len };
  };
  let k = 0;
  for (let i = 0; i < TIERS; i++) {
    const t = i / (TIERS - 1), y = TREE.y0 + 0.1 + (TREE.y1 - TREE.y0 - 0.1) * Math.pow(t, 0.94), R = 0.075 + (TREE.r - 0.075) * Math.pow(1 - t, 0.93), nb = Math.round(5 + 12 * (1 - t));
    for (let b = 0; b < nb; b++, k++) {
      const az = ((b + 0.5 * (i % 2)) / nb) * Math.PI * 2 + (rnd(k * 3) - 0.5) * 0.22 + i * 0.7, len = R * (0.9 + 0.2 * rnd(k * 5));
      if (Math.sin(az) < -0.38) continue;                                                              // the boughs behind the trunk: never seen
      const q = bough(az, y + (rnd(k * 7) - 0.5) * 0.03, len, 0.12 + 0.75 * t, 0.42 - 0.12 * t, t, k);
      tips.push({ i, t, az, len, e: q.e, at1: q.at1, b, nb });
    }
  }
  // the leader
  for (let j = 0; j < 14; j++) { const a = j * 2.4, y = TREE.y1 - 0.02 + j * 0.0065; put(V3(0, y, 0), V3(Math.cos(a) * 0.8, 0.75, Math.sin(a) * 0.8), 0.72, 0.8, j % 2 === 0); }
  put(V3(0, TREE.y1 + 0.02, 0), up, 1.1, 0.9, true);
  // the outer envelope (radius at a height), read off the bough tips: ribbon and lights lie on it
  const env = (y) => { const E = []; for (let i = 0; i < TIERS; i++) { const L = tips.filter((q) => q.i === i); E.push([L.reduce((s, q) => s + q.e.y, 0) / L.length, L.reduce((s, q) => s + Math.hypot(q.e.x, q.e.z), 0) / L.length]); } if (y <= E[0][0]) return E[0][1]; for (let i = 1; i < E.length; i++) if (y <= E[i][0]) { const u = (y - E[i - 1][0]) / (E[i][0] - E[i - 1][0]); return E[i - 1][1] + (E[i][1] - E[i - 1][1]) * u; } return 0.05; };
  // the inner boughs: dark, deep-set foliage between the tiers, so the gaps read as depth and never as a hole to the wall
  for (let j = 0; j < 760; j++) { const u = (j + 0.5) / 760, y = TREE.y0 + 0.09 + Math.pow(u, 0.9) * (TREE.y1 - TREE.y0 - 0.12), a = j * 2.39996, r = env(y) * (0.3 + 0.34 * rnd(j * 3)); if (Math.sin(a) < -0.75) continue; put(V3(Math.cos(a) * r, y, Math.sin(a) * r), V3(Math.cos(a), -0.35 + 0.5 * rnd(j * 7), Math.sin(a)), 1.25, 0.17 + 0.22 * rnd(j * 5), false); }
  const g = new THREE.Group();
  g.add(inst("rTr", twig("tree", { L: 0.075, n: 21, nl: 0.034, nw: 0.0048, fold: false, tilt: 0.95, stem: 0.002 }), firM(), M, C));
  // trunk and the dark inside of the tree
  g.add(new THREE.Mesh(mUV(at(new THREE.CylinderGeometry(0.018, 0.042, 1.4, 14), [0, 0.78, 0])), T("bark_brown_02", 0.3)));
  g.add(new THREE.Mesh(at(new THREE.ConeGeometry(0.1, 0.98, 18, 1, true), [0, 0.9, 0]), S("#0C1C12", 1, 0, { envMapIntensity: 0.1 })));
  // ── ornaments: one from (almost) every bough of the upper half, two rows deep lower down; colour and finish walk through the set, sizes shrink upward
  const seq = ["red", "gold", "navy", "cream", "red", "gold", "cream", "navy", "gold", "red"], fin = ["gloss", "matte", "glitter", "gloss", "gloss", "glitter", "matte"], O = []; let o = 0;
  tips.forEach((q, j) => {
    const add = (s, big) => { const p = q.at1(s), r = (0.0225 + 0.0135 * (1 - q.t)) * (0.8 + 0.42 * rnd(j * 13 + (big ? 1 : 0))); O.push({ p: [p.x + Math.cos(q.az) * r * 0.35, p.y - r * 1.12 - 0.008, p.z + Math.sin(q.az) * r * 0.35], r, col: seq[o % seq.length], fin: fin[(o * 3 + q.i) % fin.length] }); o++; };
    if (q.t > 0.45 || (q.b + q.i) % 3 !== 1) add(0.95, true); else add(0.74, false); if (q.t < 0.85 && (q.b * 2 + q.i) % 5 === 0) add(0.66, false);
  });
  for (let j = 0; j < 4; j++) { const a = j * 1.571 + 0.95, y = TREE.y1 - 0.02; O.push({ p: [Math.cos(a) * 0.066, y, Math.sin(a) * 0.066], r: 0.0205, col: seq[j], fin: "gloss" }); }   // right under the star
  g.add(balls("rtree", O.filter((b) => b.p[2] > -0.16), 18));        // the camera only ever sees the front and the flanks
  // ── warm string lights wound up the tree
  const L = [], NL = 170; for (let i = 0; i < NL; i++) { const u = Math.pow((i + 0.5) / NL, 1.18), y = TREE.y1 - 0.02 - u * (TREE.y1 - TREE.y0 - 0.07), a = i * 2.39996 + 0.3, r = env(y) * (0.86 + 0.12 * rnd(i * 3)); L.push({ p: [Math.cos(a) * r, y + 0.012, Math.sin(a) * r], d: [Math.cos(a) * 0.8, 0.5, Math.sin(a) * 0.8], s: 0.03 }); }
  g.add(bulbs("rtree", L.filter((b) => b.p[2] > -0.12)));
  // ── the ribbon: velvet with gold wire edges, tucked into the boughs and draped between the tucks, winding down from the star
  const strip = (h0, h1, dr) => {
    const N = 620, pos = [], idx = [], turns = 3.9, sw = 7;
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = 0.55 + u * Math.PI * 2 * turns, ph = (u * turns * sw) % 1, dp = Math.sin(Math.PI * ph), k = 0.45 + 0.55 * u, y = TREE.y1 - 0.1 - u * (TREE.y1 - TREE.y0 - 0.25) - 0.062 * k * dp;
      const r = env(y + 0.02) * (0.84 + 0.17 * Math.sqrt(dp)) + 0.016 * dp + dr, tw = 0.75 * Math.cos(Math.PI * ph) * (i % 1 ? 1 : 1), hw = 0.0215 * (0.62 + 0.38 * u) * (0.62 + 0.38 * dp);
      for (const s of [h0, h1]) pos.push(Math.cos(a) * (r + s * hw * Math.sin(tw)), y + s * hw * Math.cos(tw), Math.sin(a) * (r + s * hw * Math.sin(tw)));
      if (i < N) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); return mUV(q);
  };
  const rv = velvet("#A3161F"), gw = S("#E2B557", 0.32, 0.75, { side: THREE.DoubleSide });
  g.add(new THREE.Mesh(strip(-0.8, 0.8, 0), rv)); g.add(new THREE.Mesh(strip(0.78, 1, 0.0005), gw)); g.add(new THREE.Mesh(strip(-1, -0.78, 0.0005), gw));
  // ── the star: ten facets a side, brushed gold, on a small bow
  const sp = [], c0 = [0, 0, 0.026], R1 = 0.088, R2 = 0.036, pt = (i) => { const a = (i * Math.PI) / 5 + Math.PI / 2, R = i % 2 ? R2 : R1; return [Math.cos(a) * R, Math.sin(a) * R, 0]; };
  for (let i = 0; i < 10; i++) { const a = pt(i), b = pt(i + 1); sp.push(...a, ...b, ...c0, ...b, ...a, 0, 0, -0.026); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); sg.computeVertexNormals();
  const st = new THREE.Mesh(mUV(sg), TN("Metal009", 0.2, "#F2BF55", { metal: 0.75, rough: 0.5, env: 1.5, ns: 0.5 }).clone()); st.material.emissive = new THREE.Color("#E08A1C"); st.material.emissiveIntensity = 0.5; st.position.set(0, TREE.top - R1, 0.012); g.add(st);
  g.add(new THREE.Mesh(at(new THREE.CylinderGeometry(0.006, 0.012, 0.09, 10), [0, TREE.top - R1 - 0.06, 0]), S("#C99A3E", 0.35, 0.8)));
  // ── plinth and skirt
  g.add(new THREE.Mesh(mUV(lathe([[0, 0], [0.62, 0], [0.64, 0.01], [0.64, 0.085], [0.625, 0.1], [0, 0.1]], 72)), T("grey_oak_veneer_01", 0.6, { color: "#A9783F", rough: 0.7 })));
  const skirt = (r0, r1, y0, y1, fur) => { const N = 180, K = 10, pos = [], idx = []; for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, w = Math.sin(a * 14); for (let j = 0; j <= K; j++) { const u = j / K, r = r0 + (r1 - r0) * u, fold = w * 0.012 * u; pos.push(Math.cos(a) * r, y0 + (y1 - y0) * Math.pow(1 - u, 1.6) + fold + (fur ? 0.018 * Math.sin(Math.PI * u) : 0), Math.sin(a) * r); if (i < N && j < K) { const b = i * (K + 1) + j; idx.push(b, b + 1, b + K + 1, b + 1, b + K + 2, b + K + 1); } } } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); return mUV(q); };
  const vs = velvet("#9A1620").clone(); vs.side = THREE.DoubleSide; g.add(new THREE.Mesh(skirt(0.05, 0.5, 0.115, 0.24), vs));
  g.add(new THREE.Mesh(skirt(0.485, 0.56, 0.113, 0.118, true), T("curly_teddy_natural", 0.16, { color: "#FFFFFF", extra: { side: THREE.DoubleSide } })));
  g.userData.tris = M.length;
  return g;
});
const GIFTS = [   // round the foot, clear of each other; [x, z, turn, w, h, d, paper, ribbon]
  [-0.30, 0.50, 0.3, 0.2, 0.15, 0.17, "flakes", "#B3202C"], [-0.05, 0.60, -0.15, 0.17, 0.11, 0.15, "plaid", "#D8A743"], [0.20, 0.55, 0.2, 0.18, 0.19, 0.16, "stars", "#B3202C"],
  [0.45, 0.38, -0.35, 0.2, 0.13, 0.18, "stripe", "#1F5A3C"], [-0.52, 0.27, 0.55, 0.17, 0.22, 0.17, "stars", "#163F7E"], [0.60, 0.1, 0.4, 0.15, 0.2, 0.15, "flakes", "#D8A743"],
];
export const Tree = ({ p }) => (
  <group position={p}>
    <primitive object={build()} />
    {GIFTS.map(([x, z, a, w, h, d, pap, rib], i) => <Gift key={i} p={[x, Math.hypot(x, z) < 0.62 ? 0.122 : 0.002, z]} r={[0, a, 0]} s={[w, h, d]} pap={pap} rib={rib} tile={0.16} />)}
    <Blob p={[0, 0.007, 0.02]} w={1.9} d={1.7} k={0.62} />
  </group>
);
