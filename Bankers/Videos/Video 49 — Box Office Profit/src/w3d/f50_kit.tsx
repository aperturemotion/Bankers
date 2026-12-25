// @ts-nocheck
// ★ V49 rev 2 builder F — helpers of THE TICKET PRINTING HOUSE (window "press"): the PBR loader and metre-UV geometry (copied from f49_kit.tsx, own keys), the carved
//   reliefs (Relief: a dense plane pushed out by its height map, baked by scratchpad/f50_relief.py), a real workshop as reflections (Poly Haven HDRI), CC0 models.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { canvasTex, rnd, clamp01 } from "./kit";
import { VOICE } from "../bnx/fonts";
export const FIG = VOICE; export { canvasTex, rnd, clamp01 };
const loader = new THREE.TextureLoader(); let redraw = null, pending = 0; const held = [], base = {};
/** mounted inside the station: when the last file is in, the canvas is drawn once more before the frame is released */
export const FRedraw = () => { const advance = useThree((s) => s.advance); redraw = () => { advance(performance.now(), true);  }; return null; };
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
export const hold = (label) => { held.push(delayRender("f50 " + label, { timeoutInMilliseconds: 230000 })); pending++; return settle; };
export const img = (path, { srgb = true, repeat = false } = {}) => { const k = path + srgb + repeat; if (base[k]) return base[k]; const done = hold(path); const t = loader.load(staticFile(path), () => { t.needsUpdate = true; done(); }, undefined, () => { console.error("f50 image FAIL " + path); done(); });
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 12; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return (base[k] = t); };
const MINE = new Set(["oak_veneer_01", "old_wood_floor", "wall_bricks_plaster", "wood_table_worn"]), AMB = new Set(["Metal009"]);
const file = (n, k) => (MINE.has(n) ? `tex/f50/${n}/${n}_${k}_1k.jpg` : AMB.has(n) ? `tex/${n}/${{ diff: "color", nor_gl: "normal", rough: "rough" }[k]}.jpg` : `tex/${n}/${n}_${k}_1k.jpg`);
const rep = (t, r, rot = 0) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(r, r); c.rotation = rot; c.needsUpdate = true; return c; };
const mc = new Map(); export const once = (k, fn) => { if (!mc.has(k)) mc.set(k, fn()); return mc.get(k); };
/** what the iron, brass and wet ink see: a real old machine hall with tall windows (Poly Haven machine_shop_01, CC0) */
export const envShop = () => once("env", () => { const done = hold("hdri"); const t = new RGBELoader().load(staticFile("tex/f50/machine_shop_01_1k.hdr"), () => { t.needsUpdate = true; t.needsPMREMUpdate = true; done(); }, undefined, () => { console.error("f50 hdri FAIL"); done(); }); t.image.width = t.image.height = 0; t.mapping = THREE.EquirectangularReflectionMapping; return t; });
/** a full PBR material for metre-UV geometry, one repeat = tile metres. o: color, ns, rough, metal, env, rot, phys {…}, noMap */
export const T = (name, tile = 1, o = {}) => once("T" + name + tile + JSON.stringify(o), () => { const Q = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new Q({ color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMap: envShop(), envMapIntensity: o.env ?? 0.5, map: o.noMap ? null : rep(img(file(name, "diff"), { repeat: true }), 1 / tile, o.rot), normalMap: rep(img(file(name, "nor_gl"), { srgb: false, repeat: true }), 1 / tile, o.rot), roughnessMap: o.noRough ? null : rep(img(file(name, "rough"), { srgb: false, repeat: true }), 1 / tile, o.rot), ...(o.phys || {}), ...(o.extra || {}) });
  m.normalScale.set(o.ns ?? 1, o.ns ?? 1); if (o.gain) m.color.multiplyScalar(o.gain); return m; });
export const TN = (name, tile, color, o = {}) => T(name, tile, { ...o, color, noMap: true });
export const S = (color, rough = 0.6, metal = 0, extra = {}) => once("S" + color + rough + "|" + metal + JSON.stringify(extra), () => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, envMap: envShop(), envMapIntensity: 0.6, ...extra }));
export const P = (key, tex, rough = 0.8, extra = {}) => once("P" + key, () => new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0, envMap: envShop(), envMapIntensity: 0.25, ...extra }));
// ── the house materials ──
export const MAT = {
  oak: () => T("oak_veneer_01", 0.55, { color: "#C98551", rough: 0.72, env: 0.45 }), oakX: () => T("oak_veneer_01", 0.55, { color: "#C98551", rough: 0.72, env: 0.45, rot: Math.PI / 2 }), oakD: () => T("oak_veneer_01", 0.7, { color: "#8A5633", rough: 0.8, env: 0.35, rot: Math.PI / 2 }),
  iron: () => TN("painted_plaster_wall", 0.22, "#1B1E24", { rough: 0.62, metal: 0.35, env: 0.95, ns: 0.95 }), ironL: () => TN("painted_plaster_wall", 0.16, "#2B2F37", { rough: 0.6, metal: 0.55, env: 1.0, ns: 0.5 }),
  brass: () => TN("Metal009", 0.12, "#C9993F", { rough: 0.3, noRough: true, metal: 1, env: 1.2, ns: 0.12 }), brassD: () => TN("Metal009", 0.10, "#8E6528", { rough: 0.42, noRough: true, metal: 1, env: 0.95, ns: 0.22 }),
  steel: () => TN("Metal009", 0.14, "#C9CDD3", { rough: 0.55, metal: 1, env: 1.05, ns: 0.3 }), ink: () => once("ink", () => new THREE.MeshPhysicalMaterial({ color: "#8E0F0B", roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.07, envMap: envShop(), envMapIntensity: 1.0 })),
  rubber: () => S("#17181B", 0.7, 0), gild: () => S("#B98A3A", 0.42, 0.85, { envMapIntensity: 0.9 }), leather: () => T("brown_leather", 0.35, { color: "#B98058", rough: 0.85, env: 0.35 }), paper: () => P("paper", paperT(), 0.92, { color: "#FFFFFF", envMapIntensity: 0.12 }),
};
/** cream ticket stock: fibres, flecks, a slight cloud; tiles */
export const PAPER = "#F2E4C6"; export const fibres = (c, w, h, n = 900, seed = 1, k = 1) => { c.save(); for (let i = 0; i < n; i++) { const x = rnd(i * 3.1 + seed) * w, y = rnd(i * 5.7 + seed) * h, a = rnd(i * 7.3 + seed) * 6.28, L = (6 + 16 * rnd(i * 2.2 + seed)) * k; c.strokeStyle = rnd(i + seed) > 0.5 ? "rgba(120,86,40,.13)" : "rgba(255,255,246,.35)"; c.lineWidth = 0.8 * k; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + 3, y + Math.sin(a) * L * 0.5, x + Math.cos(a + 0.5) * L, y + Math.sin(a + 0.5) * L); c.stroke(); } c.restore(); };
export const paperT = () => canvasTex("f50_paper", 1024, 1024, (c, w, h) => { c.fillStyle = PAPER; c.fillRect(0, 0, w, h); fibres(c, w, h, 2600, 4, 1); });

// ── geometry ──
const _e = new THREE.Euler(); export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const mtx = (p, r = [0, 0, 0], s = [1, 1, 1], ord = "XYZ") => new THREE.Matrix4().compose(V3(...p), new THREE.Quaternion().setFromEuler(_e.set(r[0], r[1], r[2], ord)), V3(...(Array.isArray(s) ? s : [s, s, s])));
export const at = (g, p, r, s) => g.clone().applyMatrix4(mtx(p, r, s));
export const merge = (l) => mergeGeometries(l.map((g) => { const h = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(h.attributes)) if (!["position", "normal", "uv"].includes(k)) h.deleteAttribute(k); return h; }));
/** box-projected UVs in metres (by each face's normal) */
export const metre = (g0) => { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const f = i - (i % 3), nx = Math.abs(n.getX(f)) + Math.abs(n.getX(f + 1)) + Math.abs(n.getX(f + 2)), ny = Math.abs(n.getY(f)) + Math.abs(n.getY(f + 1)) + Math.abs(n.getY(f + 2)), nz = Math.abs(n.getZ(f)) + Math.abs(n.getZ(f + 1)) + Math.abs(n.getZ(f + 2)), x = p.getX(i), y = p.getY(i), z = p.getZ(i); const q = ny >= nx && ny >= nz ? [x, -z] : nx >= nz ? [z, y] : [x, y]; u[i * 2] = q[0]; u[i * 2 + 1] = q[1]; } g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); return g; };
export const box = (w, h, d, r = 0) => once(`b${w}|${h}|${d}|${r}`, () => { r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); return metre(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d)); });
export const plane = (w, h, sx = 1, sy = 1) => new THREE.PlaneGeometry(w, h, sx, sy);
export const cyl = (r0, r1, h, seg = 40, open = false) => once(`c${r0}|${r1}|${h}|${seg}|${open}`, () => { const g = new THREE.CylinderGeometry(r0, r1, h, seg, 1, open), u = g.attributes.uv, C = 2 * Math.PI * Math.max(r0, r1); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * C, u.getY(i) * h); return g; });
/** a cylinder lying along x */
export const roll = (r, L, seg = 48) => once(`r${r}|${L}|${seg}`, () => cyl(r, r, L, seg).clone().rotateZ(Math.PI / 2));
/** a turned form: pts = [radius, y]; UVs in metres */
export const lathe = (key, pts, seg = 40) => once("l" + key, () => { const g = new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 0.3, p.getY(i)); return g; });
export const tube = (pts, r, seg = 40, rad = 10, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V3(...p)), closed), seg, r, rad, closed);
export const torus = (R, r, a = 12, b = 40) => once(`t${R}|${r}|${a}|${b}`, () => new THREE.TorusGeometry(R, r, a, b));
/** a moulding: the profile [[z, y], …] drawn along x for L metres, centred */
export const run = (key, prof, L) => once("run" + key + L, () => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(prof.map(([z, y]) => new THREE.Vector2(z, y))), { depth: L, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -L / 2); g.rotateY(-Math.PI / 2); g.scale(1, 1, 1); return metre(g); });
/** an ogee / cove / bead crown profile of the given height and projection */
export const crownP = (h, d) => { const L = [[0, 0]]; const add = (z, y) => L.push([z * d, y * h]); add(0.12, 0); add(0.12, 0.10); for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; add(0.16 + 0.30 * (1 - Math.cos(a)), 0.12 + 0.30 * Math.sin(a)); } add(0.52, 0.44); for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI; add(0.54 + 0.07 * Math.sin(a), 0.47 + 0.10 * (i / 8)); } add(0.62, 0.60); for (let i = 0; i <= 8; i++) { const t = i / 8; add(0.62 + 0.32 * (t + 0.16 * Math.sin(2 * Math.PI * t)), 0.62 + 0.26 * t); } add(1, 0.90); add(1, 1); add(0, 1); return L; };
export const B = ({ p = [0, 0, 0], s, m, r = [0, 0, 0], b = 0.003 }) => <mesh position={p} rotation={r} geometry={box(s[0], s[1], s[2], b)} material={m} />;
export const M = ({ g, m, p = [0, 0, 0], r = [0, 0, 0], s = 1, ro = 0, ns, nc }) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} renderOrder={ro} userData={ns ? { noShadow: true } : nc ? { noCast: true } : undefined} />;
/** a static InstancedMesh, cached by key */
export const inst = (key, geo, mat, list, cols = null) => once("inst" + key, () => { const o = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length)); list.forEach((m, i) => o.setMatrixAt(i, m)); o.count = list.length; if (cols) { const c = new THREE.Color(); cols.forEach((v, i) => o.setColorAt(i, c.set(v))); } o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere(); return o; });
// ── carved work ──
const relMat = (name, depth, ro) => once("rel" + name + depth + ro, () => { const q = (e, s) => img(`tex/f50/${name}_${e}`, { srgb: s, repeat: true }), mr = q("m.jpg", false); const m = new THREE.MeshStandardMaterial({ map: q("c.jpg", true), normalMap: q("n.jpg", false), aoMap: mr, roughnessMap: mr, metalnessMap: mr, roughness: ro, metalness: 1, displacementMap: q("h.png", false), displacementScale: depth, envMap: envShop(), envMapIntensity: 0.75 }); m.aoMapIntensity = 0.9; return m; });
/** a carved panel w × h metres, its work standing `d` proud; one repeat of the picture = `u` metres wide (default: fits once) */
export const Relief = ({ n, w, h, d = 0.012, u, v, p = [0, 0, 0], r = [0, 0, 0], seg = 0.0035, off = 0, ro = 1 }) => { const g = once(`rg${n}|${w}|${h}|${u}|${v}|${seg}|${off}`, () => { const q = new THREE.PlaneGeometry(w, h, Math.max(1, Math.round(w / seg)), Math.max(1, Math.round(h / seg))), a = q.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, off + a.getX(i) * (u ? w / u : 1), a.getY(i) * (v ? h / v : 1)); return q; }); return <mesh geometry={g} material={relMat(n, d, ro)} position={p} rotation={r} frustumCulled={false} />; };
// ── contact shadows ──
const blobT = () => canvasTex("f50_blob", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.45, "rgba(0,0,0,.62)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const boxShT = () => canvasTex("f50_blobbox", 256, 256, (c, w, h) => { c.filter = "blur(20px)"; c.fillStyle = "#000"; c.fillRect(48, 48, w - 96, h - 96); c.filter = "none"; });
export const Blob = ({ p, w, d, k = 0.45, ry = 0, sq = false }) => { const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: sq ? boxShT() : blobT(), transparent: true, opacity: k, depthWrite: false, color: "#0B0805" }), [k, sq]); return <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} geometry={once("blobplane", () => plane(1, 1))} scale={[w, d, 1]} material={mat} userData={{ noShadow: true }} renderOrder={2} />; };
// ── print ──
export const fit = (c, s, x, y, px, maxW, { w = 800, color = "#17130F", align = "center", track = 0 } = {}) => { const set = (p) => { c.font = `${w} ${p}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = `${track * p}px`; }; set(px); const m = c.measureText(s).width; if (m > maxW) { px = (px * maxW) / m; set(px); } c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; return px; };
/** letterpress: draws `fn` on its own layer, eats specks and faint wood grain out of the ink, then prints it on the sheet */
export const press = (c, w, h, fn, { seed = 1, k = 1, grain = 0.5 } = {}) => { const q = document.createElement("canvas"); q.width = w; q.height = h; const x = q.getContext("2d"); fn(x); x.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 2600; i++) { const r = (0.5 + 1.7 * Math.pow(rnd(i * 1.7 + seed), 6) * 3) * k; x.fillStyle = `rgba(0,0,0,${0.25 + 0.6 * rnd(i * 4.4 + seed)})`; x.beginPath(); x.arc(rnd(i * 2.9 + seed) * w, rnd(i * 6.1 + seed) * h, r, 0, 7); x.fill(); }
  for (let i = 0; i < h / (3.2 * k); i++) { x.fillStyle = `rgba(0,0,0,${grain * 0.22 * rnd(i * 8.7 + seed)})`; x.fillRect(0, i * 3.2 * k + 2 * rnd(i + seed), w, (0.6 + 1.4 * rnd(i * 3.3 + seed)) * k); } x.globalCompositeOperation = "source-over"; c.drawImage(q, 0, 0); };
// ── CC0 models ──
export const loadModel = (id) => once("glb" + id, () => { const rec = { scene: null, cbs: [] }, done = hold("model " + id); new GLTFLoader().load(staticFile(`m50/${id}/${id}.gltf`), (g) => { g.scene.traverse((o) => { if (o.isMesh) { o.material.envMap = envShop(); o.material.envMapIntensity = 0.7; if (o.material.map) o.material.map.anisotropy = 8; } }); rec.scene = g.scene; rec.cbs.splice(0).forEach((k) => k()); setTimeout(done, 60); }, undefined, (e) => { console.error("f50 model FAIL " + id + " " + e); done(); }); return rec; });
export const Model = ({ id, p = [0, 0, 0], r = [0, 0, 0], s = 1, k = "" }) => { const rec = loadModel(id); const [, up] = React.useState(0); React.useEffect(() => { if (!rec.scene) rec.cbs.push(() => up((n) => n + 1)); }, []); if (!rec.scene) return null; const o = once("mdl" + id + k, () => rec.scene.clone(true)); return <group position={p} rotation={r} scale={s}><primitive object={o} /></group>; };
