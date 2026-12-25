// @ts-nocheck
// ★ V48 builder F — THE PACKED SUITCASE on the pan: a vintage tan-leather case lying open (hollow tray and lid, linen lining, brass corner caps, latches,
//   hinges, folding brass stays, stitched leather bands, a carry handle with a card tag TRAVEL). Folded knitwear and a gift are thrown in; the lid falls, meets the
//   heap, presses it down and shuts (revision 1: f48r_lid.ts); two hasps flip over their keepers; a scarf's end hangs out, pinched under the rim.
//   lid = its angle (rad), latch = [1 thrown back … 0 down] × 2, scarf = the free end's swing (m). Local coords: y 0 = the pan's floor, centred on x, z = 0, front +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { Parts, worldUV } from "./ceq_kit";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain, plain, tileTex } from "./f48_pbr";
import { brassM, brassD } from "./f48_balance";
import { soft, SHUT } from "./f48r_lid";
import { Stitches } from "./f48r_geo";

export const CS = { hw: 0.19, hd: 0.13, h: 0.104, lid: 0.046, r: 0.026, t: 0.007 };
export const TAG = [-0.004, 0.047, CS.hd + 0.0225];                          // the tag's centre, case-local
const rrShape = (hw, hd, r) => { const s = new THREE.Shape(); s.moveTo(-hw + r, -hd); s.lineTo(hw - r, -hd); s.absarc(hw - r, -hd + r, r, -Math.PI / 2, 0); s.lineTo(hw, hd - r); s.absarc(hw - r, hd - r, r, 0, Math.PI / 2); s.lineTo(-hw + r, hd); s.absarc(-hw + r, hd - r, r, Math.PI / 2, Math.PI); s.lineTo(-hw, -hd + r); s.absarc(-hw + r, -hd + r, r, Math.PI, 1.5 * Math.PI); return s; };
const wall = (hw, hd, r, t, y0, y1, bev = 0.0016) => { const s = rrShape(hw - bev, hd - bev, r), q = rrShape(hw - t, hd - t, Math.max(0.004, r - t)); s.holes.push(new THREE.Path(q.getPoints(10).reverse())); const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0 - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 10 }); g.rotateX(-Math.PI / 2); g.translate(0, y0 + bev, 0); return worldUV(g); };
const slab = (hw, hd, r, y0, y1) => { const g = new THREE.ExtrudeGeometry(rrShape(hw, hd, r), { depth: y1 - y0, bevelEnabled: false, curveSegments: 10 }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); return worldUV(g); };
// the crowned lid top: a grid folded into the rounded outline, raised by crown + bulge
const crownAt = (x, z, k) => { const u = x / CS.hw, v = z / CS.hd; return (0.004 + 0.027 * k) * Math.pow(Math.max(0, 1 - u * u), 0.7) * Math.pow(Math.max(0, 1 - v * v), 0.7); };
const domeG = (y, k, flip) => { const { hw, hd, r } = CS, nx = 36, nz = 26, pos = [], uv = [], idx = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { let x = (i / nx * 2 - 1) * hw, z = (j / nz * 2 - 1) * hd; const cx = hw - r, cz = hd - r, dx = Math.abs(x) - cx, dz = Math.abs(z) - cz; if (dx > 0 && dz > 0) { const m = Math.max(dx, dz) / Math.hypot(dx, dz); x = Math.sign(x) * (cx + dx * m); z = Math.sign(z) * (cz + dz * m); } pos.push(x, y + crownAt(x, z, k), z); uv.push(x, z); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; flip ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
const bandG = (x0, w, y, k) => { const pos = [], idx = [], uv = [], n = 40, H = 0.0024, hd = CS.hd + 0.0004; for (let i = 0; i <= n; i++) { const z = (i / n * 2 - 1) * hd; [[-1, 0], [-1, H], [1, H], [1, 0]].forEach(([s, h]) => { pos.push(x0 + s * w / 2, y + crownAt(x0, z, k) + h, z); uv.push(s * w / 2 + h, z); }); if (i < n) for (let j = 0; j < 3; j++) { const a = i * 4 + j, b = a + 4; idx.push(a, a + 1, b, a + 1, b + 1, b); } } const g0 = new THREE.BufferGeometry(); g0.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g0.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g0.setIndex(idx); const g = g0.toNonIndexed(); g.computeVertexNormals(); return g; };
const travelTex = () => canvasTex("f48_travel", 2048, 1126, (c, w, h) => {
  c.fillStyle = "#F3EAD6"; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,92,50" : "255,252,240"},${0.09 * rnd(i * 2)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 2 + 9 * rnd(i * 5), 2); }
  c.strokeStyle = "#0B1F3A"; c.lineWidth = 12; c.strokeRect(150, 64, w - 214, h - 128); c.lineWidth = 4; c.strokeRect(172, 86, w - 258, h - 172);
  c.fillStyle = "#0B1F3A"; c.textAlign = "center"; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = "10px"; c.font = `800 392px ${BODY}`; c.fillText("TRAVEL", w / 2 + 46, 566);
  c.fillStyle = "#A81E2B"; c.font = `700 148px ${BODY}`; c.fillText("HOME FOR CHRISTMAS".slice(0, 18), w / 2 + 44, 850, w - 420); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const knit = (k, base, dark, hi) => tileTex("knit_" + k, 512, 0.05, (c, w, h) => { c.fillStyle = dark; c.fillRect(0, 0, w, h); const n = 8, s = w / n; for (let j = -1; j <= n; j++) for (let i = 0; i < n; i++) for (const q of [-1, 1]) { c.save(); c.translate(i * s + s / 2 + q * s * 0.23, j * s + s / 2); c.rotate(q * -0.48); const g = c.createLinearGradient(-s * 0.2, 0, s * 0.2, 0); g.addColorStop(0, dark); g.addColorStop(0.45, hi); g.addColorStop(1, base); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, s * 0.215, s * 0.62, 0, 0, 7); c.fill(); c.restore(); } });
const KN = { blue: ["#355F9C", "#1A335C", "#5B86C4"], red: ["#A32A33", "#541018", "#CC5158"], cream: ["#BFB298", "#857658", "#D8CDB6"], green: ["#2F6B4C", "#143524", "#4E9270"], white: ["#E4E0D6", "#A9A496", "#FBF9F4"], grey: ["#8793A5", "#4B5566", "#AEB9C9"] };
export const wool = (k, tint = "#FFFFFF") => grain("Fabric030", 0.08, { color: tint, rough: 1, ns: 1.1, env: 0.25, map: knit(k, ...KN[k]) });
/** a folded sweater: three soft layers with a rolled front fold and a ribbed hem, w × d, h thick, on y = 0 */
export const Folded = ({ w = 0.165, d = 0.2, h = 0.042, k = "blue" }) => {
  const g = useMemo(() => { const P = new Parts(), n = 3, t = h / n; for (let i = 0; i < n; i++) { const q = new RoundedBoxGeometry(w - 0.006 * (i % 2), t * 1.08, d - 0.005 * i, 6, t * 0.5), p = q.attributes.position; for (let v = 0; v < p.count; v++) { const x = p.getX(v), z = p.getZ(v); p.setY(v, p.getY(v) + 0.0022 * Math.sin(x * 60 + i * 2) * Math.cos(z * 45 + i) - 0.18 * (x * x + z * z) * (i === n - 1 ? 1 : 0.4)); } q.computeVertexNormals(); q.translate(0.002 * (i - 1), t * (i + 0.5), 0.003 * (1 - i)); P.geo("m", worldUV(q)); }
    const roll = new THREE.CapsuleGeometry(h * 0.44, w - h * 1.0, 10, 20); roll.rotateZ(Math.PI / 2); roll.translate(0, h * 0.48, d / 2 - h * 0.28); P.geo("m", worldUV(roll)); return P.build().m; }, []);
  return <mesh geometry={g} material={wool(k)} />;
};
// the lid over the tray: its hinge line, and the height of a lid point (local y, seen above the tray's z) at the angle a
const HY = CS.h + 0.0012, HZ = -CS.hd - 0.003, lidY = (yl, z, a) => HY + yl * Math.cos(a) + ((z - HZ + yl * Math.sin(a)) / Math.cos(a)) * Math.sin(a);
/** the packed heap under the lid: top = the gift's top (0.1575 at rest), k = how far the knitwear under it is squeezed (1 = not), tilt = the gift leaning with the lid.
 *  The lid's pocket board (local y 0.0303) meets the gift's back edge first; nothing ever stands through the lid. */
export const heapAt = (a) => { const T0 = 0.1575; if (a > 0.6) return { top: T0, k: 1, tilt: 0 }; const D = Math.PI / 180, q = Math.max(0, Math.min(1, (18.5 * D - a) / (11 * D))), tilt = 0.6 * a * q * q * (3 - 2 * q), top = T0 - soft(T0 - (lidY(0.0303, -0.0717, a) + tilt * 0.06 - 0.0012), 0.0014); return { top, k: (top - 0.045) / (T0 - 0.045), tilt }; };
// a scarf hanging out over the front edge: a wool strip with folds and a fringe; it gives way under the lid's rim and stays pinched there
const Scarf = ({ lid, sw }) => {
  const k = heapAt(lid).k, n = 0.0175, thin = lid > 0.4 ? 1 : (n - soft(n - (lidY(-0.0004, 0.127, lid) - CS.h - 0.0004), 0.0012)) / n;
  const nu = 26, nv = 60, W = 0.062, wid = (u, j) => (u - 0.5) * W * (1 + 0.08 * Math.sin(j * 0.09)), wave = (u, j) => 0.0032 * (1 + Math.sin(u * 15 + j * 0.03));
  const g = useMemo(() => {
    const y = (v) => 0.009 + (v - 0.009) * k, r = CS.h + 0.0004, cv = new THREE.CatmullRomCurve3([[0, y(0.1), 0.0], [0, y(0.112), 0.07], [0, r + 0.0042 + 0.0072 * thin, 0.1192], [0, r + 0.0001 + 0.0075 * thin, 0.1342], [0, 0.0915, 0.1402], [0, 0.06, 0.1425 + sw * 0.3], [0, 0.026, 0.147 + sw]].map((p) => new THREE.Vector3(...p)));
    const pos = [], uv = [], idx = []; for (let j = 0; j <= nv; j++) { const c = cv.getPointAt(j / nv), T = cv.getTangentAt(j / nv), N = new THREE.Vector3(0, T.z, -T.y); if (N.y < 0 && N.z < 0) N.negate(); const e = Math.max(0, 1 - Math.pow((c.z - 0.127) / 0.013, 2)) * (c.y > 0.095 ? 1 : 0), flat = 1 - (1 - 0.55 * thin) * (thin < 0.999 ? e * (1 - thin) / 0.87 : 0); for (let i = 0; i <= nu; i++) { const u = i / nu, fold = wave(u, j) * flat; pos.push(wid(u, j), c.y + N.y * fold, c.z + Math.abs(N.z) * fold); uv.push(u * W, j / nv * 0.24); } }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; }, [k, thin, sw]);
  const fr = useMemo(() => { const P = new Parts(); for (let i = 0; i <= nu; i += 2) { const q = new THREE.CylinderGeometry(0.0013, 0.0008, 0.024, 6); q.rotateX(0.05); q.translate(wid(i / nu, nv), 0.026 - 0.0115, 0.147 + wave(i / nu, nv)); P.geo("m", worldUV(q)); } return P.build().m; }, []);
  const m = useMemo(() => { const q = wool("green").clone(); q.side = THREE.DoubleSide; return q; }, []);
  return <group position={[-0.128, 0, 0]}><mesh geometry={g} material={m} frustumCulled={false} /><mesh geometry={fr} material={m} position-z={sw} /></group>;
};
// the folding brass stays: two flat links each side, from the tray's wall to the lid's; they stand straight while the lid is open and fold forward as it shuts
const STAY = 0.0905, Stays = ({ lid, m }) => {
  const g = useMemo(() => { const P = new Parts(); P.box("m", -0.0008, 0.0008, -0.0032, 0.0032, -0.003, STAY + 0.003, 0.0006); return P.build().m; }, []);
  const A = [0.092, -0.03], c = Math.cos(lid), s = Math.sin(lid), B = [HY + 0.02 * c + 0.1 * s, HZ - 0.02 * s + 0.1 * c];   // [y, z]
  const dy = B[0] - A[0], dz = B[1] - A[1], d = Math.min(2 * STAY - 1e-5, Math.hypot(dy, dz)), hgt = Math.sqrt(STAY * STAY - d * d / 4), E = [(A[0] + B[0]) / 2 - (dz / d) * hgt, (A[1] + B[1]) / 2 + (dy / d) * hgt];
  const link = (P, Q, x, key) => <mesh key={key} geometry={g} material={m} position={[x, P[0], P[1]]} rotation-x={-Math.atan2(Q[0] - P[0], Q[1] - P[1])} />;
  return <>{[-1, 1].flatMap((q) => [link(A, E, q * 0.1782, "a" + q), link(E, B, q * 0.1764, "b" + q)])}{[-1, 1].flatMap((q) => [A, E, B].map((p, i) => <mesh key={q + "p" + i} position={[q * 0.1773, p[0], p[1]]} rotation-z={Math.PI / 2} material={m}><cylinderGeometry args={[0.0028, 0.0028, 0.0052, 16]} /></mesh>))}</>;
};
const CROWN = 0.22;                                                         // the lid is one stiff, slightly crowned board: it never changes shape
export const Suitcase = ({ lid: a = SHUT, latch = [0, 0], scarf = 0, children }) => {
  const { hw, hd, h, lid, r, t } = CS;
  const lea = pbr("brown_leather", 0.22, { color: "#FFC48C", gain: 2.6, rough: 0.85, ns: 0.8, env: 0.5 }), leaD = pbr("brown_leather", 0.12, { color: "#D08A58", gain: 1.1, rough: 0.8, ns: 0.8, env: 0.6 }), lin = pbr("rough_linen", 0.12, { color: "#E8C48A", gain: 1.1, ns: 1.6, env: 0.2, two: true }), lin2 = pbr("rough_linen", 0.08, { color: "#B98F58", ns: 1.8, env: 0.2 }), B = brassM(), D = brassD();
  const G = useMemo(() => {
    const T = new Parts(), L = new Parts(), H = new Parts();
    T.geo("lea", wall(hw, hd, r, t, 0.001, h)); T.geo("lea", slab(hw - 0.003, hd - 0.003, r, 0.001, 0.006)); T.geo("lin", wall(hw - t + 0.0004, hd - t + 0.0004, r - t, 0.0022, 0.006, h - 0.006, 0.0005)); T.geo("lin", slab(hw - t - 0.001, hd - t - 0.001, r - t, 0.006, 0.008));
    T.geo("leaD", wall(hw - 0.0094, hd - 0.0094, r - 0.0094, 0.0014, h - 0.012, h + 0.0032, 0.0004));   // the tray's inner lip: it stands up into the lid, so the shut seam is dark
    L.geo("lea", wall(hw, hd, r, t, 0, lid)); L.geo("lin", wall(hw - t + 0.0004, hd - t + 0.0004, r - t, 0.0022, 0.005, lid - 0.001, 0.0005));
    T.geo("leaD", wall(hw + 0.0016, hd + 0.0016, r, 0.0055, h - 0.009, h + 0.0004, 0.0008)); L.geo("leaD", wall(hw + 0.0016, hd + 0.0016, r, 0.0055, -0.0004, 0.009, 0.0008));   // the bound edges
    for (const x of [-0.128, 0.128]) { for (const s of [-1, 1]) { T.box("leaD", x - 0.014, x + 0.014, 0.002, h - 0.009, s * (hd + 0.0012) - 0.0013, s * (hd + 0.0012) + 0.0013, 0.0008); L.box("leaD", x - 0.014, x + 0.014, 0.009, lid + 0.004, s * (hd + 0.0012) - 0.0013, s * (hd + 0.0012) + 0.0013, 0.0008); } }
    L.box("lin2", -hw + 0.016, hw - 0.016, lid - 0.0135, lid - 0.0085, -hd + 0.012, 0.012, 0.002); L.box("leaD", -hw + 0.014, hw - 0.014, lid - 0.0155, lid - 0.008, 0.008, 0.02, 0.0018);   // the lid's linen pocket with its bound edge
    // corner caps: pressed brass over the four corners, top and bottom
    const cap = (P, y0, y1) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const g = new THREE.CylinderGeometry(r + 0.0022, r + 0.0022, y1 - y0, 24, 1, true, sx > 0 ? (sz > 0 ? 0 : Math.PI / 2) : (sz > 0 ? 1.5 * Math.PI : Math.PI), Math.PI / 2); g.translate(sx * (hw - r), (y0 + y1) / 2, sz * (hd - r)); P.geo("brass", worldUV(g)); } };
    cap(T, 0.001, 0.026); cap(L, lid - 0.022, lid + 0.003);
    // latches: plate and hasp on the lid, keeper on the tray; hinges at the back; handle lugs
    for (const x of [-0.082, 0.082]) { T.box("brass", x - 0.013, x + 0.013, h - 0.037, h - 0.011, hd + 0.0005, hd + 0.004, 0.001); T.box("brassD", x - 0.0034, x + 0.0034, h - 0.0135, h - 0.0095, hd + 0.004, hd + 0.0108, 0.0012); L.box("brass", x - 0.012, x + 0.012, 0.0095, 0.031, hd + 0.0005, hd + 0.004, 0.001); L.rodX("brassD", x - 0.0118, x + 0.0118, 0.0125, hd + 0.0072, 0.0024, 16); for (const [u, v] of [[-0.0085, 0.027], [0.0085, 0.027]]) { const q = new THREE.SphereGeometry(0.0014, 10, 8); q.scale(1, 1, 0.6); q.translate(x + u, v, hd + 0.0042); L.geo("brassD", worldUV(q)); } }
    // the hasp, hanging from its pin at y = 0: a pressed plate with a slot over the keeper and a turned-out lip
    { const q = new THREE.Shape(), w = 0.0082; q.moveTo(-w, 0.001); q.lineTo(w, 0.001); q.lineTo(w, -0.031); q.quadraticCurveTo(w, -0.0385, 0, -0.0385); q.quadraticCurveTo(-w, -0.0385, -w, -0.031); q.closePath(); const o = new THREE.Path(); o.moveTo(-0.0042, -0.0215); o.lineTo(-0.0042, -0.0275); o.lineTo(0.0042, -0.0275); o.lineTo(0.0042, -0.0215); o.closePath(); q.holes.push(o); const e = new THREE.ExtrudeGeometry(q, { depth: 0.0012, bevelEnabled: true, bevelThickness: 0.0005, bevelSize: 0.0005, bevelSegments: 2, curveSegments: 14 }); e.translate(0, 0, 0.0006); H.geo("brass", worldUV(e)); H.box("brassD", -0.006, 0.006, -0.0385, -0.0355, 0.0018, 0.0052, 0.0012); H.rodX("brassD", -0.0062, 0.0062, -0.006, 0.0024, 0.0011, 12); }
    for (const x of [-0.09, 0.09]) T.rodX("brass", x - 0.018, x + 0.018, h, -hd - 0.003, 0.0036, 16);
    for (const s of [-1, 1]) { T.box("brass", s * 0.052 - 0.009, s * 0.052 + 0.009, 0.066, 0.088, hd + 0.0005, hd + 0.0035, 0.001); const q = new THREE.TorusGeometry(0.0072, 0.0019, 10, 24); q.translate(s * 0.052, 0.0715, hd + 0.008); T.geo("brassD", worldUV(q)); }
    const hc = new THREE.CatmullRomCurve3([[-0.052, 0.066, 0.139], [-0.05, 0.048, 0.1425], [-0.032, 0.039, 0.1445], [0, 0.0365, 0.1455], [0.032, 0.039, 0.1445], [0.05, 0.048, 0.1425], [0.052, 0.066, 0.139]].map((p) => new THREE.Vector3(...p))); const hg = new THREE.TubeGeometry(hc, 70, 0.0062, 16); T.geo("leaD", worldUV(hg));
    return { T: T.build(), L: L.build(), H: H.build() };
  }, []);
  const dome = useMemo(() => ({ out: domeG(lid, CROWN), inn: domeG(lid - 0.004, CROWN, true), b: [bandG(-0.128, 0.028, lid + 0.0006, CROWN), bandG(0.128, 0.028, lid + 0.0006, CROWN)] }), []);
  // thread: round the two bound edges and down both sides of every leather band
  const [seamT, seamL] = useMemo(() => { const F = [0, 0, 1], e = hd + 0.0017, b = hd + 0.0026, X = hw - r, row = (y) => [{ straight: 1, pts: [[-X, y, e], [X, y, e]], n: F }, ...[-1, 1].map((q) => ({ straight: 1, pts: [[q * (hw + 0.0017), y, -hd + r], [q * (hw + 0.0017), y, hd - r]], n: [q, 0, 0] }))], band = (y0, y1) => [-0.128, 0.128].flatMap((x) => [-0.0112, 0.0112].map((d) => ({ straight: 1, pts: [[x + d, y0, b], [x + d, y1, b]], n: F }))); return [[...row(h - 0.0066), ...band(0.028, h - 0.011)], [...row(0.0058), ...band(0.011, lid - 0.024)]]; }, []);
  const M = { lea, leaD, lin, lin2, brass: B, brassD: D };
  const card = useMemo(() => [0, 1, 2, 3, 4, 5].map((i) => i === 4 ? new THREE.MeshStandardMaterial({ map: travelTex(), roughness: 0.82 }) : plain("#E9DDC2", 0.9)), []);
  return (<group>
    <ShadeLayer build={(s) => s.floor("rect", [0.004, 0.0006, 0.006], 2 * hw + 0.07, 2 * hd + 0.07, 0, 0.8)} />
    {Object.entries(G.T).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}
    {children}
    <Scarf lid={a} sw={scarf} /><Stays lid={a} m={B} /><Stitches seams={seamT} />
    {/* the tag on its leather loop, hanging before the handle */}
    <group position={TAG} rotation={[-0.06, 0, 0.035]}>
      <mesh material={card}><boxGeometry args={[0.1, 0.055, 0.0012]} /></mesh>
      <mesh position={[-0.0432, 0, 0.0009]} material={B} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.0036, 0.0036, 0.001, 24]} /></mesh>
      <mesh position={[-0.043, 0.004, -0.006]} rotation={[0.2, 1.45, 0]} material={leaD}><torusGeometry args={[0.0088, 0.0014, 8, 28]} /></mesh>
    </group>
    <group position={[0, h + 0.0012, -hd - 0.003]} rotation-x={-a}><group position={[0, 0, hd + 0.003]}>
      {Object.entries(G.L).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}
      <mesh geometry={dome.out} material={lea} /><mesh geometry={dome.inn} material={lin} />{dome.b.map((g, i) => <mesh key={i} geometry={g} material={leaD} />)}<Stitches seams={seamL} />
      {[-0.082, 0.082].map((x, i) => <group key={x} position={[x, 0.0125, hd + 0.0072]} rotation-x={-latch[i] * 3.02}><mesh geometry={G.H.brass} material={B} /><mesh geometry={G.H.brassD} material={D} /></group>)}
    </group></group>
  </group>);
};
