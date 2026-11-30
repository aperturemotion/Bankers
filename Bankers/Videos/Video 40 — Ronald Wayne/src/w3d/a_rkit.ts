// @ts-nocheck
// (helpers copied from V38 i_couple.tsx: lofts, grids, the skinned accumulator, tiles, the head shape, two-bone IK)
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
const DR = false, MQ = false; const DR_COL = {};
const PI = Math.PI, TAU = 2 * PI;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const AX = { x: v3(1, 0, 0), y: v3(0, 1, 0), z: v3(0, 0, 1) };
const qa = (ax, a) => new THREE.Quaternion().setFromAxisAngle(AX[ax], a);
const qm = (...qs) => qs.reduce((acc, q) => acc.multiply(q), new THREE.Quaternion());
const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };

const segD = (p, [a, b]) => {
  const ab = b.clone().sub(a), t = cl(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()));
  return p.distanceTo(a.clone().addScaledVector(ab, t));
};

// ── geometry: grids, lofts, and the per-material skinned accumulator ───────────────────────────────────────────────────────────
// a grid surface: pt(i, j) for i ∈ 0..nu (around), j ∈ 0..nv (along); wrap = the i seam is closed (normals averaged)
const mkGeo = (P, UV, nu, nv, wrap) => {
  const I = [];
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
    I.push(a, c, b, b, c, d);
  }
  // outward winding: the signed volume about the centroid must be positive
  let cx = 0, cy = 0, cz = 0; const n = P.length / 3;
  for (let k = 0; k < n; k++) { cx += P[3 * k]; cy += P[3 * k + 1]; cz += P[3 * k + 2]; }
  cx /= n; cy /= n; cz /= n;
  let vol = 0;
  for (let t = 0; t < I.length; t += 3) {
    const A = [P[3 * I[t]] - cx, P[3 * I[t] + 1] - cy, P[3 * I[t] + 2] - cz], Bv = [P[3 * I[t + 1]] - cx, P[3 * I[t + 1] + 1] - cy, P[3 * I[t + 1] + 2] - cz], C = [P[3 * I[t + 2]] - cx, P[3 * I[t + 2] + 1] - cy, P[3 * I[t + 2] + 2] - cz];
    vol += A[0] * (Bv[1] * C[2] - Bv[2] * C[1]) - A[1] * (Bv[0] * C[2] - Bv[2] * C[0]) + A[2] * (Bv[0] * C[1] - Bv[1] * C[0]);
  }
  if (vol < 0) for (let t = 0; t < I.length; t += 3) { const x = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = x; }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  if (wrap) {
    const N = g.attributes.normal;
    for (let j = 0; j <= nv; j++) {
      const a = j * (nu + 1), b = a + nu;
      const x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1;
      N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l);
    }
  }
  return g;
};
const grid = (nu, nv, pt, uvf, wrap = true) => {
  const P = [], UV = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const p = pt(i / nu, j / nv); P.push(p[0], p[1], p[2]);
    const uv = uvf ? uvf(i / nu, j / nv, p) : [i / nu, j / nv]; UV.push(uv[0], uv[1]);
  }
  return mkGeo(P, UV, nu, nv, wrap);
};
// a loft: rings [{ c:[x,y,z], sec:(θ)→[a,b], t?:tangent, f?:front reference }]; θ = 0 is the front (+b); UVs in METRES (u around, v along)
const CR = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); };
const densify = (rings0, sub) => {
  // coincident rings (e.g. her knee: y = −0.4 and −S.thigh) would make the spline loop back on itself: keep only the first
  const rings = rings0.filter((r, i) => i === 0 || Math.hypot(r.c[0] - rings0[i - 1].c[0], r.c[1] - rings0[i - 1].c[1], r.c[2] - rings0[i - 1].c[2]) > 0.003);
  const n = rings.length, out = [];
  const R = (i) => rings[Math.max(0, Math.min(n - 1, i))];
  for (let r = 0; r < n - 1; r++) for (let q = 0; q < sub; q++) {
    const t = q / sub; if (q === 0) { out.push(rings[r]); continue; }
    const a = R(r - 1), b = R(r), c = R(r + 1), d = R(r + 2);
    const lv = (k) => (b[k] && c[k] ? b[k].map((v, i) => lerp(v, c[k][i], t)) : b[k] ?? c[k]);
    out.push({ c: [0, 1, 2].map((i) => CR(a.c[i], b.c[i], c.c[i], d.c[i], t)), t: lv("t"), f: lv("f"),
      sec: (th) => { const A = a.sec(th), Bq = b.sec(th), Cq = c.sec(th), Dq = d.sec(th); return [CR(A[0], Bq[0], Cq[0], Dq[0], t), CR(A[1], Bq[1], Cq[1], Dq[1], t)]; } });
  }
  out.push(rings[n - 1]);
  return out;
};
const loft = (rings, nu, opts = {}) => {
  if (DR && !opts.raw) { rings = densify(rings, 3); nu *= 2; }
  const P = [], UV = [];
  let vacc = 0;
  const n = rings.length;
  for (let r = 0; r < n; r++) {
    const R = rings[r], c = v3(...R.c);
    let T;
    if (R.t) T = v3(...R.t).normalize();
    else {
      let a = r, b = r;
      do { a = Math.max(0, a - 1); b = Math.min(n - 1, b + 1); T = v3(...rings[b].c).sub(v3(...rings[a].c)); } while (T.lengthSq() < 1e-10 && (a > 0 || b < n - 1));
      if (T.lengthSq() < 1e-10) T = v3(0, 1, 0); T.normalize();
    }
    const F = v3(...(R.f ?? opts.f ?? [0, 0, 1]));
    const Zv = F.clone().sub(T.clone().multiplyScalar(F.dot(T))).normalize();
    const Xv = T.clone().cross(Zv);
    if (r > 0) vacc += c.distanceTo(v3(...rings[r - 1].c)) + 0.0001;
    let ua = 0, last = null;
    for (let i = 0; i <= nu; i++) {
      const th = (opts.th0 ?? 0) + (i / nu) * (opts.span ?? TAU);
      const [a, b] = R.sec(th);
      const p = c.clone().addScaledVector(Xv, a).addScaledVector(Zv, b);
      if (last) ua += p.distanceTo(last); last = p;
      P.push(p.x, p.y, p.z); UV.push(opts.uv ? opts.uv[0] : opts.uTheta ? (i / nu) * opts.uTheta : ua, opts.uv ? opts.uv[1] : vacc);
    }
  }
  return mkGeo(P, UV, nu, n - 1, opts.span == null);
};
// cross-sections
const se = (w, f, b, n = 2.4, zo = 0, xo = 0) => (th) => {
  const s = Math.sin(th), c = Math.cos(th), e = 2 / n;
  return [xo + w * Math.sign(s) * Math.abs(s) ** e, zo + (c >= 0 ? f : b) * Math.sign(c) * Math.abs(c) ** e];
};
const circ = (r, rz = r, zo = 0, xo = 0) => (th) => [xo + r * Math.sin(th), zo + rz * Math.cos(th)];
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// the accumulator: per material, positions/normals/uv/colour + 4 skin influences per vertex
class Acc {
  constructor(segs) { this.segs = segs; this.m = {}; }
  add(mat, g, M, bones, color = "#ffffff", uvConst = null, shade = null) {
    const k = (this.m[mat] ??= { p: [], n: [], uv: [], c: [], si: [], sw: [], i: [] });
    const base = k.p.length / 3, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
    const nm = new THREE.Matrix3().getNormalMatrix(M), flip = M.determinant() < 0;
    const [cr, cg, cb] = col(DR ? DR_COL[color] ?? color : color);
    for (let i = 0; i < P.count; i++) {
      const p = v3(P.getX(i), P.getY(i), P.getZ(i)).applyMatrix4(M), n = v3(N.getX(i), N.getY(i), N.getZ(i)).applyMatrix3(nm).normalize();
      // rev 6 dressed: the undersides of the plain clothes (hems' inner lips) take a little occlusion, or they read as a pale lining
      const ao = (DR && mat !== "mq" ? 1 - 0.5 * cl(-n.y * 1.4) : 1) * (shade ? shade(p, n) : 1);
      k.p.push(p.x, p.y, p.z); k.n.push(n.x, n.y, n.z); k.c.push(cr * ao, cg * ao, cb * ao);
      if (MQ) k.uv.push(ao, 0.5);   // rev 6: the mannequins' u carries the occlusion (their aoMap is a black → white ramp; no textures use uv)
      else if (uvConst) k.uv.push(uvConst[0], uvConst[1]); else k.uv.push(U.getX(i), U.getY(i));
      let w;
      if (typeof bones === "number") w = [[bones, 1]];
      else if (typeof bones === "function") w = bones(p);
      else {
        w = bones.map(([b, bias]) => [b, bias / Math.max(1e-6, segD(p, this.segs[b])) ** 4]);
        w.sort((a, b) => b[1] - a[1]); w = w.slice(0, 4);
      }
      const s = w.reduce((a, q) => a + q[1], 0) || 1;
      for (let j = 0; j < 4; j++) { k.si.push(w[j] ? w[j][0] : 0); k.sw.push(w[j] ? w[j][1] / s : 0); }
    }
    const I = g.index.array;
    for (let t = 0; t < I.length; t += 3) flip ? k.i.push(base + I[t], base + I[t + 2], base + I[t + 1]) : k.i.push(base + I[t], base + I[t + 1], base + I[t + 2]);
  }
  meshes(mats, skeleton) {
    const out = [];
    for (const [name, k] of Object.entries(this.m)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(k.uv, 2));
      g.setAttribute("color", new THREE.Float32BufferAttribute(k.c, 3));
      g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(k.si, 4));
      g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(k.sw, 4));
      g.setIndex(k.i);
      const m = new THREE.SkinnedMesh(g, mats[name]);
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      m.bind(skeleton, new THREE.Matrix4());
      out.push(m);
    }
    return out;
  }
  tris() { return Object.values(this.m).reduce((a, k) => a + k.i.length / 3, 0); }
}
const T4 = (p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => new THREE.Matrix4().compose(v3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r, "YXZ")), v3(...s));

// ── textures: grey-scale tiles (the garment's hue is its vertex colour), each with a matching bump map; UVs are metres ─────────────
const bumpCache = new Map();
const tile = (key, px, metres, draw) => {
  const map = canvasTex("cpl_" + key, px, px, draw);
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(1 / metres, 1 / metres);
  if (!bumpCache.has(key)) {
    const b = new THREE.CanvasTexture(map.image); b.colorSpace = THREE.NoColorSpace; b.wrapS = b.wrapT = THREE.RepeatWrapping;
    b.repeat.set(1 / metres, 1 / metres); b.needsUpdate = true; bumpCache.set(key, b);
  }
  return { map, bump: bumpCache.get(key) };
};
const pix = (c, w, h, fn) => {
  const im = c.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fn(x, y), o = 4 * (y * w + x); const g = Math.round(cl(v) * 255); im.data[o] = im.data[o + 1] = im.data[o + 2] = g; im.data[o + 3] = 255; }
  c.putImageData(im, 0, 0);
};
const hn = (x, y) => rnd(x * 7.13 + y * 311.7);   // hashed noise
const TEX = {
  // diamond quilting: puffed cells, sunken stitch lines (5 cm diamonds)
  quilt: () => tile("quilt", 512, 0.2, (c, w, h) => pix(c, w, h, (x, y) => {
    const p = w / 4, a = ((x + y) % p + p) % p, b = ((x - y) % p + p) % p;
    const d = Math.min(a, p - a, b, p - b) / (p / 2);
    const stitch = Math.min(a, p - a) < 1.4 || Math.min(b, p - b) < 1.4 ? ((x + y) % 6 < 3 ? 0.42 : 0.6) : 1;
    return (0.66 + 0.34 * Math.sqrt(cl(d * 2.2))) * stitch * (0.95 + 0.05 * hn(x, y));
  })),
  // a wool twill: fine diagonal wales + fibre noise
  wool: () => tile("wool", 256, 0.05, (c, w, h) => pix(c, w, h, (x, y) => 0.82 + 0.08 * Math.sin((x + y) * TAU / 6) + 0.1 * hn(x, y))),
  twill: () => tile("twill", 256, 0.035, (c, w, h) => pix(c, w, h, (x, y) => 0.85 + 0.07 * Math.sin((x - 2 * y) * TAU / 8) + 0.08 * hn(x, y))),
  // herringbone tweed with flecks
  tweed: () => tile("tweed", 256, 0.05, (c, w, h) => pix(c, w, h, (x, y) => {
    const band = Math.floor(x / 32) % 2 ? 1 : -1;
    return 0.72 + 0.12 * Math.sin((y + band * x) * TAU / 10) + (hn(x, y) > 0.97 ? 0.25 : 0.08 * hn(x + 3, y));
  })),
  // corduroy: vertical wales
  cord: () => tile("cord", 128, 0.03, (c, w, h) => pix(c, w, h, (x, y) => 0.7 + 0.3 * Math.abs(Math.sin(x * TAU / 16)) + 0.04 * hn(x, y))),
  // a rib knit with two thin stripes per repeat (the colour stripes come from the map: dark rows)
  knit: () => tile("knit", 256, 0.14, (c, w, h) => pix(c, w, h, (x, y) => {
    const rib = 0.82 + 0.16 * Math.abs(Math.sin(x * TAU / 12)) * (0.8 + 0.2 * Math.sin(y * TAU / 8));
    const stripe = (y > 150 && y < 162) || (y > 172 && y < 178) ? 0.42 : 1;
    return rib * stripe;
  })),
  hair: () => tile("hair", 256, 0.04, (c, w, h) => pix(c, w, h, (x, y) => 0.72 + 0.28 * hn(Math.floor(x / 2), Math.floor(y / 40 + x * 0.13)) * (0.8 + 0.2 * Math.sin(y / 9 + x)))),
  leather: () => tile("leather", 256, 0.06, (c, w, h) => pix(c, w, h, (x, y) => 0.88 + 0.1 * hn(Math.floor(x / 3), Math.floor(y / 3)) - 0.06 * hn(x, y))),
};
const headPt = (S, lon, lat) => {
  const { rx, ry, rz } = S.R;
  const cx = Math.cos(lat) * Math.sin(lon), cy = Math.sin(lat), cz = Math.cos(lat) * Math.cos(lon);
  let x = cx * rx, y = cy * ry, z = cz * rz;
  if (cy < -0.05) { const k = (-cy - 0.05) / 0.95; x *= 1 - (S.fem ? 0.34 : 0.24) * k * k; if (cz < 0.2) z *= 1 - 0.42 * k * cl((0.2 - cz) / 0.6); }
  if (cz > 0) z *= 1 - 0.14 * cx * cx;
  if (cz < 0 && cy > -0.3) z *= 1.04;
  const g = (a, b, la, lb) => Math.exp(-(((wrapA(lon - a)) / la) ** 2) - ((lat - b) / lb) ** 2);
  z += 0.0045 * (g(0.32, 0.15, 0.22, 0.05) + g(-0.32, 0.15, 0.22, 0.05));
  z -= 0.0065 * (g(0.4, 0.035, 0.12, 0.06) + g(-0.4, 0.035, 0.12, 0.06));
  const cb = 0.004 * (g(0.66, -0.16, 0.22, 0.12) + g(-0.66, -0.16, 0.22, 0.12));
  x += Math.sign(x) * cb; z += cb * 0.6;
  z += 0.0042 * g(0, -0.6, 0.2, 0.05) + 0.0065 * g(0, -1.0, 0.24, 0.16);
  return [x, y, z];
};
const faceUV = (lon, lat) => [0.5 + lon / TAU, 0.5 + lat / PI];
const SKIN_UV = [0.5, 0.97];   // a plain patch of the skin map (the crown): for the neck, hands, ears, nose
const basisQ = (down, fwd) => {
  const y = down.clone().multiplyScalar(-1).normalize();
  const z = fwd.clone().sub(y.clone().multiplyScalar(fwd.dot(y))).normalize();
  const x = y.clone().cross(z);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
};
const ik2 = (H, A, a, b, pole) => {
  const d0 = A.clone().sub(H), d = Math.min(d0.length(), (a + b) * 0.9995), u = d0.clone().normalize();
  const ca = cl((a * a + d * d - b * b) / (2 * a * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
  const w = pole.clone().sub(u.clone().multiplyScalar(pole.dot(u))).normalize();
  return H.clone().addScaledVector(u, a * ca).addScaledVector(w, a * sa);
};
export { PI, TAU, cl, sm, lerp, v3, AX, qa, qm, col, segD, mkGeo, grid, loft, se, circ, wrapA, Acc, T4, tile, pix, hn, TEX, headPt, faceUV, SKIN_UV, ik2, basisQ };
