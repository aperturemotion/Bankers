// @ts-nocheck
// ★ V49 builder A, round 2 — the great chandelier: a turned and gilded stem, three tiers of scrolled arms with acanthus, glass pans, candles with flame bulbs, a leaf crown,
//   tents and garlands of cut crystal, long drops, a basket of prisms and a ball below; on its chain under the ceiling's rosette. Metres round [0, 0, 0] = the lower tier.
import * as THREE from "three";
import { Mesher, Lm, lathe, rnd, relief, I4, rake, softTex } from "./a50_kit";
const TAU = Math.PI * 2;
export const CH = { at: [0, 8.95, -24], top: 13.05 };
const octa = () => { const g = new THREE.OctahedronGeometry(1, 0); g.computeVertexNormals(); return g; };
const drop = () => { const g = new THREE.LatheGeometry([[0.001, -1.35], [0.42, -0.72], [0.5, -0.45], [0.30, 0.1], [0.10, 0.62], [0.001, 0.7]].map(([x, y]) => new THREE.Vector2(x, y)), 6).toNonIndexed(); g.computeVertexNormals(); return g; };   // an almond, facetted
export const chandelier = () => {
  const G = new THREE.Group(), m = new Mesher(), W = "#FFFFFF", halo = [], bead = [], almond = [], V = (r, a, y) => [r * Math.cos(a), y, r * Math.sin(a)], put = (L, p, s, k = 1, rz = [0, 0, 0]) => L.push([p, s, k, rz]);
  // the stem
  m.add("gold", lathe([[0.02, -0.98], [0.10, -0.94], [0.15, -0.84], [0.09, -0.74], [0.17, -0.64], [0.34, -0.46], [0.42, -0.30], [0.40, -0.18], [0.24, -0.08], [0.15, 0.06], [0.12, 0.22], [0.20, 0.34], [0.27, 0.50], [0.26, 0.64], [0.13, 0.78], [0.09, 0.92], [0.14, 1.02], [0.24, 1.10], [0.22, 1.22], [0.10, 1.34], [0.08, 1.55], [0.17, 1.66], [0.20, 1.78], [0.10, 1.92], [0.065, 2.2], [0.06, 2.55], [0.12, 2.64], [0.07, 2.74], [0.05, 2.9]], 30), I4, W, {});
  for (const [y, r] of [[-0.30, 0.42], [0.55, 0.275], [1.14, 0.245], [1.76, 0.20]]) for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; m.sph("gold", V(r, a, y), [r * 0.12, r * 0.24, r * 0.12], W, { seg: 6 }); }   // gadroons and bead rows round its swellings
  // chain, canopy
  for (let i = 0; i * 0.115 < CH.top - CH.at[1] - 2.95; i++) m.add("gold", new THREE.TorusGeometry(0.052, 0.014, 6, 12), Lm([0, 2.95 + i * 0.115, 0], [0.75, 1.35, 1], [0, i % 2 ? Math.PI / 2 : 0, 0]), W, {});
  // the arms
  const tiers = [[16, 2.05, 0.05, 0.28, -0.30, 0.040], [12, 1.38, 0.95, 0.20, 0.50, 0.034], [8, 0.80, 1.70, 0.15, 1.18, 0.028]];
  for (const [n, R, y, r0, yh, t] of tiers) {
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * TAU, q = R - r0, P = [[r0, yh], [r0 + q * 0.16, yh - 0.02 * R], [r0 + q * 0.36, yh - 0.20 * R + 0.10], [r0 + q * 0.62, yh - 0.17 * R + 0.10], [r0 + q * 0.88, y - 0.24 * R + 0.20], [R, y - 0.10], [R, y]].map(([r, h]) => new THREE.Vector3(...V(r, a, h)));
      m.add("gold", new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 22, t, 6), I4, W, {});
      // a curl under the arm and two leaves on it
      const c = []; for (let k = 0; k <= 14; k++) { const u = k / 14, b = 0.6 + u * 5.2, rr = 0.13 * R * (1 - 0.72 * u); c.push(new THREE.Vector3(...V(r0 + q * 0.50 + rr * Math.cos(b), a, yh - 0.17 * R + 0.10 + 0.14 * R + rr * Math.sin(b)))); } m.add("gold", new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 18, t * 0.55, 5), I4, W, {});
      for (const [rr, hh, s, tl] of [[r0 + q * 0.30, yh - 0.13 * R + 0.07, 0.10, 0.9], [r0 + q * 0.78, y - 0.24 * R + 0.13, 0.085, -0.8]]) m.sph("gold", V(rr, a, hh), [s * 1.5 * (R / 2 + 0.3), s * 0.30, s * 0.62], W, { seg: 8, r: [0, -a, tl * 0.5] });
      // pan, sleeve, flame
      m.add("glass", lathe([[0.03, -0.035], [0.10, -0.025], [0.155, 0.012], [0.165, 0.035], [0.15, 0.028], [0.095, -0.008], [0.03, -0.018]], 12), Lm(V(R, a, y + 0.02)), W, {}); m.cyl("gold", V(R, a, y + 0.055), 0.034, 0.05, W, { seg: 8 }); m.cyl("wax", V(R, a, y + 0.155), 0.021, 0.17, W, { seg: 8 }); m.add("flame", lathe([[0.004, 0], [0.024, 0.014], [0.037, 0.055], [0.030, 0.105], [0.013, 0.155], [0.001, 0.185]], 8), Lm(V(R, a, y + 0.24)), W, {}); halo.push(V(R, a, y + 0.32));
      for (let k = 0; k < 6; k++) { const b = (k / 6) * TAU, p = V(R, a, y - 0.035); put(bead, [p[0] + 0.155 * Math.cos(b), p[1] + 0.045, p[2] + 0.155 * Math.sin(b)], 0.016, 1); put(almond, [p[0] + 0.155 * Math.cos(b), p[1] - 0.045, p[2] + 0.155 * Math.sin(b)], [0.036, 0.058, 0.036], 1.1, [0, b, 0]); }
    }
    m.add("gold", new THREE.TorusGeometry(R * 0.985, 0.022, 6, 72), Lm([0, y - 0.13, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), W, {});
    // garlands from candle to candle
    for (let i = 0; i < n; i++) { const a0 = ((i + 0.5) / n) * TAU, a1 = ((i + 1.5) / n) * TAU, K = 13; for (let k = 0; k <= K; k++) { const u = k / K, a = a0 + (a1 - a0) * u, sg = 4 * u * (1 - u); put(bead, V(R * (1 + 0.02 * sg), a, y - 0.02 - 0.24 * (R / 2 + 0.25) * sg), 0.022 + 0.008 * sg, 1); } const am = (a0 + a1) / 2; put(almond, V(R * 1.02, am, y - 0.13 - 0.24 * (R / 2 + 0.25)), [0.052, 0.085, 0.052], 1.25, [0, am, 0]); }
  }
  // the leaf crown and the tent of crystal strings from it
  m.add("gold", new THREE.TorusGeometry(0.40, 0.028, 8, 40), Lm([0, 2.45, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), W, {}); m.add("gold", new THREE.TorusGeometry(0.42, 0.018, 6, 40), Lm([0, 2.56, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), W, {});
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; m.sph("gold", V(0.43, a, 2.66), [0.036, 0.13, 0.070], W, { seg: 8, r: [0, -a, -0.35] }); m.sph("gold", V(0.50, a, 2.77), [0.030, 0.030, 0.030], W, { seg: 6 }); }
  const string = (n, r0, y0, r1, y1, sag, K, s0, s1, ph = 0) => { for (let i = 0; i < n; i++) { const a = ((i + ph) / n) * TAU; for (let k = 0; k <= K; k++) { const u = k / K; put(bead, V(r0 + (r1 - r0) * Math.pow(u, 1.25), a, y0 + (y1 - y0) * u - sag * 4 * u * (1 - u) * 0.5), s0 + (s1 - s0) * u, 1); } } };
  string(26, 0.41, 2.44, 1.36, 0.86, 0.34, 26, 0.016, 0.026); string(20, 0.40, 2.42, 0.79, 1.60, 0.12, 12, 0.014, 0.020, 0.5); string(32, 1.40, 0.82, 2.02, -0.06, 0.16, 14, 0.020, 0.028, 0.5); string(36, 1.98, -0.12, 0.62, -0.92, 0.42, 22, 0.028, 0.018);
  // the basket: rings of long prisms, closing on the ball
  for (const [r, y, n, s] of [[1.62, -0.40, 52, 0.056], [1.22, -0.62, 42, 0.056], [0.84, -0.80, 32, 0.054], [0.50, -0.93, 20, 0.05]]) { m.add("gold", new THREE.TorusGeometry(r, 0.015, 5, 60), Lm([0, y + 0.10, 0], [1, 1, 1], [Math.PI / 2, 0, 0]), W, {}); for (let i = 0; i < n; i++) { const a = (i / n) * TAU; put(bead, V(r, a, y + 0.075), 0.022, 1); put(almond, V(r, a, y - 0.03), [s * 0.8, s * 1.75, s * 0.8], 1.1, [0, a, 0]); } }
  put(bead, [0, -1.13, 0], 0.115, 1.2); put(almond, [0, -1.36, 0], [0.09, 0.13, 0.09], 1.3);
  const gold = relief("plain", 0, { lamps: "ceil", metal: 0.8, env: 0.85 }), wax = rake(new THREE.MeshStandardMaterial({ color: "#EFE2C4", roughness: 0.6, emissive: "#8A5A24", emissiveIntensity: 0.7, vertexColors: true }), "ceil"), flame = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.75, 0.95), vertexColors: true, fog: false }); flame.userData = { cast: false, recv: false };
  const glass = new THREE.MeshStandardMaterial({ color: "#D8E2F6", metalness: 0.7, roughness: 0.16, vertexColors: true, side: THREE.DoubleSide, emissive: "#8A5E30", emissiveIntensity: 0.55 }), cry = new THREE.MeshStandardMaterial({ color: "#FFFFFF", metalness: 0.92, roughness: 0.05, emissive: "#66708A", emissiveIntensity: 0.32 }); cry.userData.cry = glass.userData.cry = true;
  const b = m.build({ gold, wax, flame, glass }); for (const c of b.children) { c.userData.noCast = true; if (c.material === flame) c.userData.noShadow = true; } G.add(b);
  for (const [L, g] of [[bead, octa()], [almond, drop()]]) { const im = new THREE.InstancedMesh(g, cry, L.length); L.forEach(([p, s, k, r], i) => { im.setMatrixAt(i, Lm(p, Array.isArray(s) ? s : [s, s * 1.15, s], [0.3 * (rnd(i * 3.3) - 0.5), r[1] + rnd(i * 5.9) * 6.28, 0.3 * (rnd(i * 7.1) - 0.5)])); const q = 0.35 + 1.15 * Math.pow(rnd(i * 2.7), 1.6), c = new THREE.Color(i % 5 === 0 ? "#FFE3B8" : i % 3 === 0 ? "#BFD6FF" : "#FFFFFF").multiplyScalar(q * k); im.setColorAt(i, c); }); im.frustumCulled = false; im.userData.noCast = true; G.add(im); }
  // a small warm bloom at every flame, one merged additive sheet facing the lens
  { const k = 0.30, p = [], uv = [], ix = []; halo.forEach(([x, y, z], i) => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(x + a * k, y + b * k, z + 0.05); uv.push((a + 1) / 2, (b + 1) / 2); } const q = i * 4; ix.push(q, q + 1, q + 2, q, q + 2, q + 3); });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    const h = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: softTex(), color: "#FFB866", transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); h.renderOrder = 4; h.userData.noShadow = true; G.add(h); }
  G.position.set(...CH.at); G.userData.cry = [cry, glass]; return G;
};
