// @ts-nocheck
// ★ V48 builder A — shared kit for the hook and the departures hall: PBR materials for merged geometry (vertex-tinted), fir sprigs (canvas needles on
//   crossed cards), snowy firs and the Christmas tree, wreath, garlands, ribbon bows, wrapped presents, snow slabs, soft glow points.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { T, TN, txt, FIG } from "./req_kit";
import { Mesher, Lm, townMats } from "./town_parts";
export { Mesher, Lm, rnd, canvasTex, txt, FIG };

// ── materials ────────────────────────────────────────────────────────────────────────────────────────────────────────
const V = { vertexColors: true };
const snowTex = () => canvasTex("a48_snow", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#E3EBF7"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5) * h, r = 40 + 150 * rnd(i * 7); for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { if (x + ox < -r || x + ox > w + r || y + oy < -r || y + oy > h + r) continue; const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); g.addColorStop(0, i % 2 ? "rgba(250,252,255,0.30)" : "rgba(188,205,232,0.26)"); g.addColorStop(1, "rgba(230,238,250,0)"); c.fillStyle = g; c.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } }
  for (let i = 0; i < 9000; i++) { c.fillStyle = i % 3 ? `rgba(255,255,255,${0.25 + 0.5 * rnd(i)})` : `rgba(168,188,222,${0.12 + 0.2 * rnd(i)})`; const r = 1 + 1.6 * rnd(i * 13); c.fillRect(rnd(i * 17) * w, rnd(i * 19) * h, r, r); }
});
const snowM = (tile, ns) => { const m = T("snow_02", tile, { rough: 0.92, ns, _: "v48snow" }).clone(); const t = snowTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; const c = t.clone(); c.repeat.set(1 / (tile * 1.7), 1 / (tile * 1.7)); c.needsUpdate = true; m.map = c; m.color.set("#EEF3FB"); m.vertexColors = true; return m; };
let _m = null;
export const mats48 = () => {
  if (_m) return _m;
  const P = (n, tile, o = {}) => T(n, tile, { ...o, extra: { ...V, ...(o.extra || {}) } });
  const N = (n, tile, color, o = {}) => { const m = TN(n, tile, color, { ...o, _: "v48" }).clone(); m.vertexColors = true; return m; };
  const tm = townMats();
  const win = tm.win.clone(); win.emissiveIntensity = 1.9;
  const winFar = win;
  _m = {
    snow: snowM(0.95, 1.5), snowS: snowM(0.5, 0.9),
    road: P("asphalt_snow", 2.2, { color: "#9AA8C0", rough: 0.5, env: 1.0 }), wet: P("asphalt_02", 0.8, { color: "#6A7790", rough: 0.16, ns: 0.5, env: 1.8 }),
    siding: tm.siding, brick: P("red_brick_03", 1.1, { color: "#D9CFCB" }), brickD: P("brown_brick_02", 1.2, { color: "#CFC6C2" }),
    stone: P("concrete_floor_worn_001", 1.6, { color: "#C6CBD3" }), shingle: P("grey_roof_01", 1.4, { color: "#8D96A6" }),
    lap: N("fine_grained_wood", 0.9, "#FFFFFF", { rough: 0.62, ns: 0.9 }),
    paint: N("fine_grained_wood", 0.7, "#FFFFFF", { rough: 0.48, ns: 0.4 }),
    bark: P("bark_brown_02", 0.5, { color: "#8A7A6C" }), wood: P("wood_table_001", 0.7, { rough: 0.55, color: "#E8D8C8" }),
    floor: P("plank_flooring_04", 1.7, { color: "#FFE2C0", rough: 0.7 }), plaster: P("painted_plaster_wall", 1.5, { rough: 0.95, ns: 1.2 }),
    rug: P("Carpet012", 0.7, { rough: 1, ns: 1.3 }), velvet: N("velour_velvet", 0.35, "#FFFFFF", { rough: 0.9, ns: 1.2 }), linen: P("rough_linen", 0.25, { rough: 1, extra: { side: THREE.DoubleSide } }),
    metal: N("Metal009", 0.4, "#FFFFFF", { rough: 0.4, metal: 0.75, ns: 0.4 }), iron: N("Metal009", 0.4, "#FFFFFF", { rough: 0.6, metal: 0.35, ns: 0.6 }),
    gold: N("Metal009", 0.3, "#FFFFFF", { rough: 0.25, metal: 0.95, ns: 0.2, env: 1.4 }),
    satin: (() => { const m = TN("Fabric030", 0.05, "#FFFFFF", { rough: 0.42, ns: 0.18, env: 1, _: "satin" }).clone(); m.vertexColors = true; m.side = THREE.DoubleSide; return m; })(),
    knit: P("Fabric030", 0.09, { rough: 1, ns: 1.6 }),
    marble: P("painted_plaster_wall", 2.2, { color: "#FFFFFE", rough: 0.6, ns: 0.8 }), terrazzo: P("concrete_floor_02", 3.6, { rough: 0.42, ns: 0.5, color: "#FFF6EA", env: 0.9 }),
    oak: P("grey_oak_veneer_01", 1.4, { color: "#E2CBB0", rough: 0.6 }), ceil: P("OfficeCeiling001", 2.4, { color: "#DDE4EE" }),
    plate: N("Metal009", 1.2, "#FFFFFF", { rough: 0.5, metal: 0.4, ns: 0.4 }),
    win: winFar,
    car: new THREE.MeshPhysicalMaterial({ ...V, roughness: 0.3, metalness: 0.45, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 2.2 }),
    glassD: new THREE.MeshStandardMaterial({ ...V, roughness: 0.08, metalness: 0.4, envMapIntensity: 1.2 }),
    rubber: new THREE.MeshStandardMaterial({ ...V, roughness: 0.9 }),
    lamp: new THREE.MeshBasicMaterial({ ...V, toneMapped: false }),            // lit things (bulbs, tail lamps, light panels)
    lampFar: new THREE.MeshBasicMaterial({ ...V, toneMapped: false, fog: false }),
    ball: new THREE.MeshPhysicalMaterial({ ...V, roughness: 0.16, metalness: 0.55, clearcoat: 1, envMapIntensity: 1.6 }),
    ice: new THREE.MeshPhysicalMaterial({ ...V, roughness: 0.12, metalness: 0, clearcoat: 1, envMapIntensity: 1.5 }),
  };
  for (const k of ["lamp", "lampFar", "win"]) _m[k].userData.cast = false;
  return _m;
};
/** build a Mesher with these materials plus extra (papers etc.) */
export const built = (fn, extra = {}) => { const m = new Mesher(); fn(m); const g = m.build({ ...mats48(), ...extra }); g.traverse((o) => { if (o.isPoints) o.userData.noShadow = true; if (o.isMesh && o.material.isMeshBasicMaterial) o.userData.noShadow = true; }); return g; };
/** a sub-frame: position, turn, uniform scale */
export const frame = (m, p, ry, s, fn) => { m.st.push(m.M); m.M = m.M.clone().multiply(Lm(p, [s, s, s], [0, ry, 0])); fn(); m.pop(); };

const _rb = {};
export const rbox = (w, h, d, r = 0.01, seg = 2) => (_rb[[w, h, d, r, seg].join("|")] ??= new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.2, h / 2.2, d / 2.2)));
export const rb = (m, mat, p, s, color = "#FFFFFF", o = {}) => m.add(mat, rbox(s[0], s[1], s[2], o.rad ?? 0.01, o.seg ?? 2), Lm(p, [1, 1, 1], o.r ?? [0, o.ry ?? 0, 0]), color, { metric: true, ...o });
export const B48 = (m, mat, p, s, color = "#FFFFFF", o = {}) => m.box(mat, p, s, color, { metric: true, ...o });

// ── fir sprigs: a stem with ~600 needles, on a crossed pair of cards ──────────────────────────────────────────────────
const sprigTex = (snow) => canvasTex("a48_sprig2_" + snow, 768, 1152, (c, w, h) => {
  // a flat fir spray: a stem, ten pairs of side twigs, each set with short separate needles
  c.clearRect(0, 0, w, h); c.lineCap = "round";
  const G = ["#1A3A24", "#23502F", "#2E6238", "#3B7344", "#4F8757", "#183222"]; let q = snow * 1000;
  const twig = (x0, y0, a, L, wd, nl) => {
    const x1 = x0 + Math.sin(a) * L, y1 = y0 - Math.cos(a) * L, N = Math.round(L / 5.2);
    c.strokeStyle = "#4C3A26"; c.lineWidth = wd; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    for (let i = 0; i < N; i++) { q++; const t = (i + 0.5) / N, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, l = nl * (0.7 + 0.45 * rnd(q * 3.1)) * Math.min(1, 0.55 + 2 * (1 - t));
      for (const sd of [-1, 1]) { const b = a + sd * (0.62 + 0.35 * rnd(q * 5.7 + sd)); c.strokeStyle = G[Math.floor(rnd(q * 7.3 + sd) * 6)]; c.lineWidth = 4.2 + 1.8 * rnd(q * 9.1); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(b) * l, y - Math.cos(b) * l); c.stroke(); }
      if (snow && rnd(q * 11.9) < 0.42) { c.fillStyle = ["rgba(238,244,252,1)", "rgba(214,226,244,1)", "rgba(250,252,255,1)"][q % 3]; c.beginPath(); c.ellipse(x, y - 5, 11 + 13 * rnd(q * 13), 7 + 5 * rnd(q * 17), a, 0, 7); c.fill(); } }
  };
  for (let k = 0; k < 10; k++) { const t = (k + 0.3) / 10.6, y = h * (1 - 0.94 * t), L = w * 0.47 * Math.pow(1 - t, 0.62) * Math.min(1, 0.62 + 2.4 * t); for (const sd of [-1, 1]) twig(w / 2, y - (sd > 0 ? 26 : 0), sd * (0.86 + 0.14 * rnd(k * 3 + sd)), L, 6, 50); }
  twig(w / 2, h, 0, h * 0.95, 11, 52);
});
const _sm = {};
export const sprigMat = (snow = 0) => (_sm[snow] ??= (() => { const t = sprigTex(snow); return new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.32, side: THREE.DoubleSide, roughness: 0.75, vertexColors: true }); })());
const crossCard = (() => { const G = {}; return (sg = 2) => { if (G[sg]) return G[sg];   // two crossed quads, base at the origin, growing along +y, slightly cupped
  const mk = (ry) => { const q = new THREE.PlaneGeometry(0.66, 1, sg, sg); q.translate(0, 0.5, 0); const p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.28 * p.getX(i) * p.getX(i) * 1.6 - 0.05 * p.getY(i) * p.getY(i)); q.rotateY(ry); q.computeVertexNormals(); return q; };
  return (G[sg] = mergeGeometries([mk(0), mk(Math.PI / 2)])); }; })();
/** merged sprig cards. list: [x,y,z, dx,dy,dz, size, shade 0..1, roll] */
export const sprigGeo = (list, sg = 2) => {
  const src = crossCard(sg), n = src.attributes.position.count, P = [], N = [], U = [], C = [], I = [];
  const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), d = new THREE.Vector3(), nn = new THREE.Vector3();
  list.forEach((s, k) => {
    d.set(s[3], s[4], s[5]).normalize(); q.setFromUnitVectors(Y, d); q2.setFromAxisAngle(Y, s[8] ?? rnd(k * 3.3) * 6.28); q.multiply(q2);
    const base = P.length / 3, sh = 0.35 + 0.65 * s[7];
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(src.attributes.position, i).multiplyScalar(s[6]).applyQuaternion(q); P.push(v.x + s[0], v.y + s[1], v.z + s[2]);
      nn.fromBufferAttribute(src.attributes.normal, i).applyQuaternion(q).lerp(d, 0.35); nn.y = Math.abs(nn.y) + 0.35; nn.normalize(); N.push(nn.x, nn.y, nn.z);
      U.push(src.attributes.uv.getX(i), src.attributes.uv.getY(i)); C.push(sh, sh, sh);
    }
    for (let i = 0; i < src.index.count; i++) I.push(base + src.index.getX(i));
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeBoundingSphere(); return g;
};
/** a fir: whorls of drooping branches hung with sprigs. Returns { list, tips } (tips = ornament places: [x,y,z, nx,ny,nz, branch length]) */
export const fir = ({ h = 2.2, r = 0.8, y0 = 0.25, whorls = 20, per = 12, card = 0.24, seed = 1, full = 1 }) => {
  const list = [], tips = [];
  for (let w = 0; w < whorls; w++) {
    const t = (w + 0.2) / whorls, y = y0 + (h - y0) * Math.pow(t, 0.94), L = r * Math.pow(1 - t, 0.85) + 0.05 * r, nb = Math.max(4, Math.round(per * (1 - 0.62 * t)));
    for (let b = 0; b < nb; b++) {
      const i = seed * 911 + w * 37 + b, a = (b / nb) * 6.283 + w * 2.4 + (rnd(i) - 0.5) * 0.35, l = L * (0.86 + 0.24 * rnd(i * 3)), up = -0.42 + 0.95 * t;   // droop low, lift high
      const dx = Math.cos(a), dz = Math.sin(a), n = Math.max(2, Math.round((l / card) * 2.1 * full));
      for (let k = 0; k < n; k++) {
        const u = (k + 0.35) / n, rr = l * u, yy = y + up * rr * 0.55 - 0.18 * rr * u, sh = Math.min(1, 0.12 + 0.95 * u);
        list.push([dx * rr, yy, dz * rr, dx, up * 0.6 + 0.12, dz, card * (0.85 + 0.4 * rnd(i * 7 + k)), sh]);
        if (l > card) for (const sd of [-1, 1]) { const aa = a + sd * (0.75 + 0.3 * rnd(i + k)); list.push([dx * rr, yy, dz * rr, Math.cos(aa), up * 0.5 + 0.05, Math.sin(aa), card * (0.62 + 0.35 * rnd(i * 11 + k)) * (1.1 - 0.3 * u), sh * 0.95]); }
      }
      const ye = y + up * l * 0.55 - 0.18 * l; tips.push([dx * l, ye, dz * l, dx, 0.15, dz, l, t]);
    }
  }
  for (let k = 0; k < 7; k++) list.push([0, h - 0.18 + k * 0.02, 0, 0.25 * Math.cos(k * 2.1), 1, 0.25 * Math.sin(k * 2.1), card * 0.85, 0.9]);
  return { list, tips };
};
export const mesh = (g, m, o = {}) => { const x = new THREE.Mesh(g, m); Object.assign(x, o); return x; };
/** sprigs along a path of points [x,y,z] with a thickness (a garland), n per metre */
export const garland = (pts, { thick = 0.09, n = 46, size = 0.15, seed = 1, out = [0, 0, 1] } = {}) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), L = c.getLength(), N = Math.round(L * n), list = [], line = [];
  for (let i = 0; i < N; i++) {
    const u = i / N, p = c.getPointAt(u), t = c.getTangentAt(u), a = rnd(seed + i * 3.7) * 6.283, sd = i % 2 ? 1 : -1;
    const e = new THREE.Vector3(...out), s = new THREE.Vector3().crossVectors(t, e).normalize(), o = s.multiplyScalar(Math.cos(a)).add(e.clone().multiplyScalar(Math.abs(Math.sin(a)) * 0.9));
    list.push([p.x + o.x * thick * 0.3, p.y + o.y * thick * 0.3, p.z + o.z * thick * 0.3, o.x + t.x * sd * 0.8, o.y + t.y * sd * 0.8, o.z + t.z * sd * 0.8, size * (0.75 + 0.5 * rnd(i * 5 + seed)), 0.35 + 0.65 * Math.abs(Math.sin(a))]);
    line.push([p.x, p.y, p.z]);
  }
  return { list, curve: c, L };
};
export const swag = (a, b, drop, k = 9) => Array.from({ length: k }, (_, i) => { const u = i / (k - 1); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - drop * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u]; });

// ── ribbon ───────────────────────────────────────────────────────────────────────────────────────────────────────────
/** a flat band: a curve in the xy plane, its width along z */
const band = (pts, w, seg = 28) => {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))), P = [], U = [], I = [];
  for (let i = 0; i <= seg; i++) { const p = c.getPoint(i / seg), ww = w * (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, Math.max(0, (i / seg) * 1.0))) ** 0.5); P.push(p.x, p.y, -ww / 2, p.x, p.y, ww / 2); U.push(0, (i / seg) * 4, 1, (i / seg) * 4); if (i < seg) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
let _loop = null, _tail = null;
/** a tied satin bow sitting on y = 0: two rings of loops, a knot, two tails; s = its radius */
export const bow = (m, p, s, color, ry = 0, { tails = true, tilt = [0, 0, 0], loops = 1 } = {}) => {
  _loop ??= band([[0, 0], [0.28, 0.3], [0.7, 0.46], [1.0, 0.3], [0.86, 0.08], [0.45, 0.04], [0, 0.02]], 0.34);
  _tail ??= band([[0, 0.02], [0.4, 0.1], [0.75, 0.02], [1.15, 0.06], [1.5, 0.01]], 0.3);
  m.st.push(m.M); m.M = m.M.clone().multiply(Lm(p, [s, s, s], [tilt[0], ry, tilt[2]]));
  const L = loops ? [[0, 0, 1], [Math.PI, 0, 1], [1.05, 0, 0.92], [Math.PI + 1.05, 0, 0.92], [-1.05, 0, 0.92], [Math.PI - 1.05, 0, 0.92], [0.5, 0.42, 0.72], [Math.PI + 0.5, 0.42, 0.72], [-0.55, 0.42, 0.72], [Math.PI - 0.55, 0.42, 0.72]] : [[0, 0, 1], [Math.PI, 0, 1]];
  for (const [a, up, k] of L) m.add("satin", _loop, Lm([0, 0.02 + up * 0.22, 0], [k, k, k], [0, a, up * 0.6]), color, {});
  m.sph("satin", [0, 0.2, 0], [0.13, 0.12, 0.13], color, { seg: 14 });
  if (tails) for (const a of [0.55, Math.PI - 0.5]) m.add("satin", _tail, Lm([0, 0.0, 0], [0.9, 1, 1], [0, -a, 0]), color, {});
  m.pop();
};
// ── wrapping papers (1024 px a 0.5 m tile, printed) ──────────────────────────────────────────────────────────────────
const star = (c, x, y, r, k = 5, q = 0.45) => { c.beginPath(); for (let i = 0; i < 2 * k; i++) { const a = -Math.PI / 2 + (i * Math.PI) / k, R = i % 2 ? r * q : r; c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } c.closePath(); c.fill(); };
const flake = (c, x, y, r, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round"; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, X = Math.cos(a), Y = Math.sin(a); c.beginPath(); c.moveTo(x, y); c.lineTo(x + X * r, y + Y * r); c.stroke(); for (const u of [0.45, 0.72]) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + X * r * u, y + Y * r * u); c.lineTo(x + X * r * u + Math.cos(a + s * 0.9) * r * 0.26, y + Y * r * u + Math.sin(a + s * 0.9) * r * 0.26); c.stroke(); } } };
const pine = (c, x, y, r) => { for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y - r + k * r * 0.45); c.lineTo(x - r * (0.4 + 0.16 * k), y - r * 0.2 + k * r * 0.5); c.lineTo(x + r * (0.4 + 0.16 * k), y - r * 0.2 + k * r * 0.5); c.fill(); } c.fillRect(x - r * 0.08, y + r * 0.7, r * 0.16, r * 0.3); };
const PAPERS = {
  stripe: (c, w, h) => { c.fillStyle = "#F4EFE6"; c.fillRect(0, 0, w, h); for (let i = -8; i < 16; i++) { c.fillStyle = i % 2 ? "#B3202A" : "#C93640"; const x = i * 128; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 62, 0); c.lineTo(x + 62 + h, h); c.lineTo(x + h, h); c.fill(); } },
  flakes: (c, w, h) => { c.fillStyle = "#12356B"; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = (i + (j % 2) / 2 + 0.25) * 256 % w, y = (j + 0.5) * 256; flake(c, x, y, i % 2 ? 84 : 62, "#EAF1FB", 9); c.fillStyle = "#C9D8EE"; c.beginPath(); c.arc((x + 128) % w, y + 20, 9, 0, 7); c.fill(); } },
  stars: (c, w, h) => { c.fillStyle = "#1E4B36"; c.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { c.fillStyle = (i + j) % 2 ? "#D9B25A" : "#EAD08E"; star(c, ((i + (j % 2) / 2) * 205 + 60) % w, j * 205 + 100, (i * 3 + j) % 3 ? 44 : 64); } },
  pines: (c, w, h) => { c.fillStyle = "#C79F6C"; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(90,60,30,${0.08 + 0.1 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 5, 2); } for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? "#F6F1E6" : "#2C5A40"; pine(c, ((i + (j % 2) / 2) * 256 + 100) % w, j * 256 + 130, 82); } },
  dots: (c, w, h) => { c.fillStyle = "#F1EEE8"; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = (i + j) % 3 ? "#C02B35" : "#1F5A3E"; c.beginPath(); c.arc(((i + (j % 2) / 2) * 128 + 40) % w, j * 128 + 64, 27, 0, 7); c.fill(); } },
  plaid: (c, w, h) => { c.fillStyle = "#A61F2B"; c.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) { const x = k * 256; c.fillStyle = "rgba(18,52,38,0.62)"; c.fillRect(x + 20, 0, 92, h); c.fillRect(0, x + 20, w, 92); c.fillStyle = "rgba(240,228,196,0.85)"; c.fillRect(x + 158, 0, 9, h); c.fillRect(0, x + 158, w, 9); c.fillStyle = "rgba(10,20,40,0.5)"; c.fillRect(x + 190, 0, 26, h); c.fillRect(0, x + 190, w, 26); } },
  gold: (c, w, h) => { c.fillStyle = "#C9A050"; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.strokeStyle = "#F4DFA6"; c.lineWidth = 7; const x = i * 128 + 64, y = j * 128 + 64; c.beginPath(); c.moveTo(x, y - 52); c.lineTo(x + 52, y); c.lineTo(x, y + 52); c.lineTo(x - 52, y); c.closePath(); c.stroke(); c.fillStyle = "#8C6828"; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); } },
};
let _pp = null;
export const papers = () => (_pp ??= Object.fromEntries(Object.entries(PAPERS).map(([k, fn]) => {
  const t = canvasTex("a48_paper_" + k, 1024, 1024, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  return ["p_" + k, new THREE.MeshPhysicalMaterial({ map: t, vertexColors: true, roughness: k === "gold" ? 0.3 : 0.46, metalness: k === "gold" ? 0.45 : 0, clearcoat: 0.35, clearcoatRoughness: 0.35, normalMap: T("painted_plaster_wall", 0.9, { color: "#FFFFFD" }).normalMap, normalScale: new THREE.Vector2(0.35, 0.35) })];
})));
/** a wrapped present standing on y (its base), ribbon both ways and a bow */
export const gift = (m, p, s, ry, paper, rib, { bw = 0.055, bs = 0, bowAt = [0, 0], noBow = false } = {}) => {
  m.push(p, ry);
  const [w, h, d] = s;
  rb(m, "p_" + paper, [0, h / 2, 0], [w, h, d], "#FFFFFF", { rad: 0.008, seg: 2, uo: [rnd(p[0] * 9) * 0.5, rnd(p[2] * 7) * 0.5] });
  // the folded paper ends (two triangular creases on each side face)
  rb(m, "satin", [bowAt[0], h / 2 + 0.003, 0], [bw, h + 0.012, d + 0.012], rib, { rad: 0.003 });
  rb(m, "satin", [0, h / 2 + 0.006, bowAt[1]], [w + 0.012, h + 0.024, bw * 0.96], rib, { rad: 0.003 });
  if (!noBow) bow(m, [bowAt[0], h + 0.016, bowAt[1]], bs || Math.min(w, d) * 0.42, rib, 0.5);
  m.pop();
};
// a paper gift tag with one word (or plain): cut corners, a brass eyelet; face +z, standing on its base
export const tagShape = (w, h, c = 0.12) => { const s = new THREE.Shape(), k = h * c * 2; s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2 - k); s.lineTo(w / 2 - k, h / 2); s.lineTo(-w / 2 + k, h / 2); s.lineTo(-w / 2, h / 2 - k); s.closePath(); const hole = new THREE.Path(); hole.absarc(0, h / 2 - h * 0.085, h * 0.032, 0, Math.PI * 2, true); s.holes.push(hole); return s; };
export const tagGeo = (w, h, th = 0.003) => { const g = new THREE.ExtrudeGeometry(tagShape(w, h), { depth: th, bevelEnabled: false, curveSegments: 20 }); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; };
export const cardBase = (c, w, h, seed = 3) => {   // cream cotton card: fibres, a gold line border
  c.fillStyle = "#F5EFE2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "150,125,90" : "255,255,255"},${0.05 + 0.08 * rnd(i * 3 + seed)})`; c.fillRect(rnd(i * 5 + seed) * w, rnd(i * 7 + seed) * h, 3 + 9 * rnd(i * 11), 2); }
};
export const wordTag = (word) => canvasTex("a48_tag_" + word, 1024, 640, (c, w, h) => {
  cardBase(c, w, h, word.length); c.strokeStyle = "#B98E3E"; c.lineWidth = 9; c.strokeRect(46, 150, w - 92, h - 196);
  let px = 250; c.font = `800 ${px}px ${FIG}`; px = Math.min(px, (px * (w - 200)) / c.measureText(word).width);
  txt(c, word, w / 2, 398 + px * 0.36 - 15, px, { w: 800, color: "#7A1620" });
});

// ── a snow slab: a heaped sheet of snow w × d lying on y = 0, soft rounded edges, a few lumps ─────────────────────────
export const slab = (w, d, th, seed = 1, nx = 24, nz = 10, bump = 0.35) => {
  const P = [], U = [], I = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const u = i / nx, v = j / nz, eu = Math.min(u, 1 - u) * w, ev = Math.min(v, 1 - v) * d, e = Math.min(1, Math.min(eu, ev) / (th * 1.1)), f = Math.sqrt(1 - (1 - e) * (1 - e));
    const n = Math.sin(u * w * 2.1 + seed) * Math.cos(v * d * 2.7 + seed * 2) * 0.5 + Math.sin(u * w * 5.3 + seed * 3 + v * d * 3.1) * 0.25;
    const bz = j === 0 || j === nz, bx = i === 0 || i === nx, jz = bz ? Math.min(0.07, d * 0.02) * Math.sin(u * w * 6.1 + seed * 5) * Math.cos(u * w * 2.3 + seed) : 0, jx = bx ? Math.min(0.06, w * 0.02) * Math.sin(v * d * 5.7 + seed * 3) : 0;
    P.push((u - 0.5) * w + jx, th * f * (1 + bump * n), (v - 0.5) * d + jz); U.push(u * w, v * d);
    if (i < nx && j < nz) { const k = j * (nx + 1) + i; I.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
/** soft additive points: list [x,y,z,size,color] in world units, unfogged when far = true */
export const glows = (list, { opacity = 0.8, fog = false } = {}) => {
  const tex = canvasTex("a48_glow", 128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 59); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.12, "rgba(255,255,255,0.62)"); g.addColorStop(0.42, "rgba(255,255,255,0.13)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const by = {}, grp = new THREE.Group(), C = new THREE.Color();
  for (const q of list) (by[q[3].toFixed(3)] ??= []).push(q);
  for (const [s, L] of Object.entries(by)) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(L.flatMap((q) => [q[0], q[1], q[2]]), 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(L.flatMap((q) => { C.set(q[4]); return [C.r, C.g, C.b]; }), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ size: parseFloat(s), map: tex, vertexColors: true, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog })); p.renderOrder = 5; p.userData.noShadow = true; grp.add(p);
  }
  return grp;
};
/** a warm pool of lamp light lying on the ground (additive) */
export const pool = (p, w, d, color, o = 0.35, rx = -Math.PI / 2) => {
  const tex = canvasTex("a48_pool", 256, 256, (c, W, H) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,0.5)"); g.addColorStop(0.7, "rgba(255,255,255,0.12)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex, color, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.x = rx; m.position.set(...p); m.userData.noShadow = true; m.renderOrder = 2; return m;
};
