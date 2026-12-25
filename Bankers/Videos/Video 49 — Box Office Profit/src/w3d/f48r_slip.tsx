// @ts-nocheck
// ★ V48 revision 1, builder F — A PAIR OF HOUSE SLIPPERS (Timur: "fix them so they actually look like real [slippers]"). Built the way one is made: a foot-shaped
//   grooved rubber sole, a stitched welt, a suede band round the foot, a woollen tartan upper that swells over a rounded toe and runs back round the heel, the open
//   mouth with a shearling collar, the fleece lining going down inside it, a cupped fleece footbed. Right foot = side 1, left = −1 (mirrored in shape, not by scale).
//   Local: y 0 = the shelf, toe at +z (0.137), heel at −z (−0.137); 27 cm long, 10 cm wide.
import React, { useMemo } from "react";
import * as THREE from "three";
import { worldUV } from "./ceq_kit";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain, tileTex } from "./f48_pbr";
import { Stitches, Tufts, tuftTube } from "./f48r_geo";

// the outline of a right foot's sole, medial side −x
const OUT = [[0, -0.134], [-0.022, -0.128], [-0.033, -0.109], [-0.036, -0.075], [-0.035, -0.035], [-0.039, 0.005], [-0.046, 0.045], [-0.049, 0.078], [-0.044, 0.106], [-0.027, 0.127], [-0.002, 0.1345], [0.022, 0.129], [0.041, 0.111], [0.05, 0.084], [0.051, 0.052], [0.047, 0.012], [0.041, -0.032], [0.038, -0.075], [0.034, -0.109], [0.022, -0.128]];
const NS = 144, W0 = 0.0145, CZ = -0.045;                                   // samples round the foot; the welt's top; the mouth's centre
const outline = (sd) => { const cv = new THREE.CatmullRomCurve3(OUT.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, "centripetal"), P = cv.getSpacedPoints(NS).slice(0, NS); return P.map((p, i) => { const a = P[(i + 1) % NS], b = P[(i + NS - 1) % NS], t = new THREE.Vector2(a.x - b.x, a.z - b.z).normalize(); let n = [-t.y, t.x]; if (n[0] * p.x + n[1] * (p.z - 0.01) < 0) n = [-n[0], -n[1]]; return [p.x * sd, p.z, n[0] * sd, n[1]]; }); };
const ringShape = (O, e) => new THREE.Shape(O.map(([x, z, nx, nz]) => new THREE.Vector2(x + nx * e, -(z + nz * e))));
const slab = (O, e, y0, y1, b) => { const g = new THREE.ExtrudeGeometry(ringShape(O, e - b), { depth: Math.max(0.0004, y1 - y0 - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3 }); g.rotateX(-Math.PI / 2); g.translate(0, y0 + b, 0); return worldUV(g); };
const smooth = (g) => { g.computeVertexNormals(); return g; };
// the mouth's edge in the direction of an outline point: an oval, low at the heel, high over the instep
const mouth = (x, z) => { const a = Math.atan2(x, z - CZ), c = Math.cos(a), s = Math.sin(a), rz = c > 0 ? 0.065 : 0.0735, r = 1 / Math.sqrt((s / 0.0315) ** 2 + (c / rz) ** 2); return [s * r, 0.037 + 0.031 * Math.pow((1 + c) / 2, 1.7), CZ + c * r, a]; };
const build = (sd) => {
  const O = outline(sd), NT = 26, bez = (a, b, c, d, t) => { const q = 1 - t; return q * q * q * a + 3 * q * q * t * b + 3 * q * t * t * c + t * t * t * d; };
  // the upper: from the welt up and over to the mouth's edge. k = inset (0 outside, > 0 the lining's face)
  const at = (i, t, k) => { const [ox, oz, nx, nz] = O[i % NS], [mx, my, mz, a] = mouth(ox, oz), toe = Math.pow(Math.max(0, Math.cos(a)), 6), dx = ox - mx, dz = oz - mz, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    const o = [ox - nx * (0.0008 + k), W0 - 0.001, oz - nz * (0.0008 + k)], p1 = [ox + nx * (0.0035 - k), W0 + 0.021 + 0.021 * toe - k * 0.6, oz + nz * (0.0035 - k)], reach = 0.38 * L + 0.012 * toe, p2 = [mx + ux * reach, my + 0.002 - 0.004 * toe - k, mz + uz * reach], m = [mx + ux * k * 0.4, my - k * 0.9, mz + uz * k * 0.4];
    return [bez(o[0], p1[0], p2[0], m[0], t), bez(o[1], p1[1], p2[1], m[1], t), bez(o[2], p1[2], p2[2], m[2], t), ux, uz, mx, mz]; };
  const shell = (k, t0, t1, out = 0) => { const pos = [], uv = [], idx = [], n = 26; for (let i = 0; i <= NS; i++) { const row = []; for (let j = 0; j <= n; j++) row.push(at(i, t0 + (t1 - t0) * j / n, k)); let a = 0; const len = [0]; for (let j = n; j > 0; j--) { a += Math.hypot(row[j][0] - row[j - 1][0], row[j][1] - row[j - 1][1], row[j][2] - row[j - 1][2]); len.push(a); } for (let j = 0; j <= n; j++) { const p = row[j], [, , nx, nz] = O[i % NS], q = len[n - j]; pos.push(p[0] + nx * out, p[1], p[2] + nz * out); uv.push(p[5] + p[3] * q, p[6] + p[4] * q); } }   // the cloth unrolled from the mouth: the tartan stays straight over the toe and turns down its sides
    for (let i = 0; i < NS; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; sd < 0 ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); smooth(g); const N = g.attributes.normal; for (let j = 0; j <= n; j++) { const a = j, b = NS * (n + 1) + j, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } return g; };
  // the footbed: a fleece cushion, cupped at the heel and hollowed under the arch
  const bed = (() => { const pos = [], uv = [], idx = [], n = 9; for (let i = 0; i <= NS; i++) { const [x, z, nx, nz] = O[i % NS], zc = Math.max(-0.095, Math.min(0.09, z * 0.92)), ex = x - nx * 0.0055, ez = z - nz * 0.0055; for (let j = 0; j <= n; j++) { const t = j / n; pos.push(ex * (1 - t), 0.0172 + 0.0085 * Math.pow(1 - t, 2.6) + 0.0006 * Math.sin(ex * 160 + ez * 90) * (1 - t), ez + (zc - ez) * t); uv.push(pos[pos.length - 3], pos[pos.length - 1]); } } for (let i = 0; i < NS; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; sd > 0 ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); smooth(g); for (let i = 0; i <= NS; i++) for (const [j, k] of [[n, 1], [n - 1, 0.85], [n - 2, 0.55]]) { const q = i * (n + 1) + j, N = g.attributes.normal, v = new THREE.Vector3(N.getX(q), N.getY(q), N.getZ(q)).lerp(new THREE.Vector3(0, Math.sign(N.getY(i * (n + 1) + 3)), 0), k).normalize(); N.setXYZ(q, v.x, v.y, v.z); } return g; })();   // no crease where the rings meet along the middle
  const rim = []; for (let i = 0; i < NS; i += 3) { const [x, z] = O[i], [mx, my, mz] = mouth(x, z); rim.push([mx, my + 0.0008, mz]); }
  const at3 = (t, d) => O.filter((_, i) => i % 3 === 0).map((_, i) => { const p = at(i * 3, t, 0), [, , nx, nz] = O[i * 3]; return [p[0] + nx * d, p[1] + d * 0.4, p[2] + nz * d]; });
  const weltLine = O.filter((_, i) => i % 3 === 0).map(([x, z, nx, nz]) => [x + nx * 0.0036, W0 + 0.0003, z + nz * 0.0036]);
  const up = (p) => { const [mx, , mz] = mouth(p.x, p.z); return [p.x - mx, 0.05, p.z - mz]; };
  return { sole: slab(O, 0.0036, 0, 0.0048, 0.0014), sole2: slab(O, 0.0026, 0.0044, 0.0066, 0.0004), sole3: slab(O, 0.0036, 0.0062, 0.0112, 0.0014), welt: slab(O, 0.0058, 0.0108, W0, 0.0012), upper: shell(0, 0, 0.95), band: shell(0, 0, 0.17, 0.0011), lining: shell(0.0045, 0, 1), bed, rim, tufts: tuftTube(rim, 0.0068, { closed: true, step: 0.0038, n: 9, size: 0.0039 }),
    seams: [{ pts: weltLine, closed: true, n: [0, 1, 0] }, { pts: at3(0.15, 0.0014), closed: true, n: (p) => { const [mx, , mz] = mouth(p.x, p.z); return [p.x - mx, 0.02, p.z - mz]; } }], seamTop: [{ pts: at3(0.86, 0.0004), closed: true, n: up }] };
};
const TARTAN = { red: ["#8C151F", "rgba(12,24,56,0.78)", "rgba(240,228,202,0.9)", "rgba(20,70,50,0.75)"], blue: ["#23487F", "rgba(9,19,44,0.66)", "rgba(244,236,218,0.9)", "rgba(196,46,54,0.9)"] };
const tartan = (k) => tileTex("slip_" + k, 1024, 0.05, (c, N) => { const [base, dark, line, acc] = TARTAN[k]; c.fillStyle = base; c.fillRect(0, 0, N, N); for (const v of [0, 1]) { const d = (a, w, q) => { c.fillStyle = q; v ? c.fillRect(a, 0, w, N) : c.fillRect(0, a, N, w); }; d(60, 330, dark); d(120, 26, acc); d(306, 26, acc); d(212, 24, line); d(690, 20, line); d(738, 20, line); }
  // the wool's twill: fine diagonal threads and a little fuzz
  for (let i = -N; i < N; i += 8) { c.strokeStyle = "rgba(255,255,255,0.075)"; c.lineWidth = 3; c.beginPath(); c.moveTo(i, 0); c.lineTo(i + N, N); c.stroke(); c.strokeStyle = "rgba(0,0,0,0.13)"; c.lineWidth = 2; c.beginPath(); c.moveTo(i + 4, 0); c.lineTo(i + 4 + N, N); c.stroke(); } });
const G = {};
export const Slipper = ({ side = 1, k = "blue" }) => {
  const g = (G[side] ??= build(side));
  const wool = useMemo(() => { const m = grain("Fabric030", 0.06, { color: "#FFFFFF", rough: 1, ns: 0.9, env: 0.22 }).clone(); m.map = tartan(k); m.side = THREE.DoubleSide; return m; }, []);
  const rubber = grain("brown_leather", 0.05, { color: "#2B221D", rough: 0.95, ns: 0.35, env: 0.35 }), rubD = grain("brown_leather", 0.05, { color: "#17120F", rough: 1, ns: 0.3, env: 0.2 }), suede = grain("velour_velvet", 0.05, { color: "#7A4A2B", rough: 1, ns: 0.9, env: 0.2 }), weltM = grain("brown_leather", 0.06, { color: "#B98455", rough: 0.85, ns: 0.5, env: 0.4 });
  const fleece = pbr("curly_teddy_natural", 0.11, { color: "#FFF6E8", gain: 1.25, rough: 1, ns: 1.8, env: 0.22, two: true });
  return (<group><mesh geometry={g.sole} material={rubber} /><mesh geometry={g.sole2} material={rubD} /><mesh geometry={g.sole3} material={rubber} /><mesh geometry={g.welt} material={weltM} />
    <mesh geometry={g.bed} material={fleece} /><mesh geometry={g.lining} material={fleece} /><mesh geometry={g.upper} material={wool} /><mesh geometry={g.band} material={suede} />
    <Tufts list={g.tufts} color="#F6ECDA" /><Stitches seams={g.seams} L={0.0036} pitch={0.0058} r={0.00045} color="#F0DDB6" /><Stitches seams={g.seamTop} L={0.0034} pitch={0.0056} r={0.0004} color="#F4E8CF" /></group>);
};
