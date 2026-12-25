// @ts-nocheck
// ★ V49 builder F — THE COMIC SHOP'S FURNITURE: display racks full of our own drawn covers, the wire spinner rack, long boxes, tin robots, window, room.
//   Local metres (floor y 0, the camera comes from +z). Everything static is instanced and cached; only the spinner turns (from f).
import React from "react";
import * as THREE from "three";
import { T, TN, S, P, B, M, V3, box, cyl, plane, lathe, tube, at, mtx, merge, metre, inst, once, Blob, fit, canvasTex, rnd, img, FIG } from "./f49_kit";
import { coverAtlas, spineAtlas, cell, COLS, ROWS, COVERS } from "./f49_covers";

// ── printed instances: one material, a different cover (or spine) per instance ───────────────────────────────────────────────────
export const cellMat = (key, tex, sx, sy, o = {}) => once("cm" + key, () => { const m = new THREE.MeshStandardMaterial({ map: tex(), roughness: 0.55, metalness: 0, envMapIntensity: 0.28, ...o }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n { float l = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722)); diffuseColor.rgb = max(vec3(0.), mix(vec3(l), diffuseColor.rgb, 1.36)) * .84; }"); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aCell;").replace("#include <uv_vertex>", `#include <uv_vertex>\n vMapUv = uv * vec2(${sx.toFixed(6)}, ${sy.toFixed(6)}) + aCell;`); }; m.customProgramCacheKey = () => "cell" + sx + sy; return m; });
export const cellInst = (key, geo, mat, list, cells) => once("ci" + key, () => { const g = geo.clone(), a = new Float32Array(list.length * 2); cells.forEach((c, i) => { a[i * 2] = c[0]; a[i * 2 + 1] = c[1]; }); g.setAttribute("aCell", new THREE.InstancedBufferAttribute(a, 2)); const o = new THREE.InstancedMesh(g, mat, list.length); list.forEach((m, i) => o.setMatrixAt(i, m)); o.instanceMatrix.needsUpdate = true; o.frustumCulled = false; return o; });
const INSET = 0.004;   // the atlas has no gutters: sample just inside each cover
export const COVM = (k = "", tint = "#FFFFFF") => cellMat("cov" + k, coverAtlas, (1 - INSET) / COLS, (1 - INSET) / ROWS, { color: tint, side: THREE.FrontSide });
export const SPM = () => cellMat("spn", spineAtlas, 1, 1 / 32, { roughness: 0.5, envMapIntensity: 0.22 });
export const covCell = (i) => { const c = cell(i); return [c[0] + INSET / COLS / 2, c[1] + INSET / ROWS / 2]; };
export const spnCell = (i) => [0, 1 - ((i % 32) + 1) / 32];
export const pageM = () => once("pageM", () => { const t = canvasTex("sh_pages", 256, 256, (c, w, h) => { c.fillStyle = "#F4EEDF"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(${rnd(y) > 0.6 ? "120,96,70" : "190,176,150"},${0.12 + 0.3 * rnd(y + 9)})`; c.fillRect(0, y, w, 1.4); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 70); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }); });
// a comic standing face-out: a slightly bowed cover on a thin block of pages
const CWm = 0.168, CHm = 0.26;
const faceG = () => once("sh_face", () => { const g = new THREE.PlaneGeometry(CWm, CHm, 8, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.0045 - 0.004 * (p.getX(i) / (CWm / 2)) ** 2); g.computeVertexNormals(); return g; });
const blockG = () => box(CWm - 0.003, CHm - 0.003, 0.004, 0);
/** order the covers so no two neighbours match */
const pick = (seed) => { const p = [...Array(32)].map((_, i) => i).sort((a, b) => rnd(a * 3.7 + seed) - rnd(b * 3.7 + seed)); return (i) => p[i % 32]; };
export const Comics = ({ k, list, cells, tint, dark }) => (<><primitive object={inst("sh_blk" + k, blockG(), dark ? S("#8C8474", 0.9) : S("#F2ECDC", 0.9), list.map((m) => m.clone().multiply(mtx([0, 0, -0.0022]))))} /><primitive object={cellInst("sh_cov" + k, faceG(), COVM(dark ? "d" : "", tint), list, cells)} /></>);

const oak = () => T("white_oak_veneer", 1.1, { color: "#FFE3BE", rough: 0.8, env: 0.5, gain: 1.45 }), oakD = () => T("white_oak_veneer", 1.1, { color: "#C9A27A", rough: 0.85, env: 0.35 });
/** a wooden display rack: leaning shelves, a lip, `cols` × `rows` covers face-out. Front faces +z; origin = floor, middle of the front */
export const Rack = ({ k, p, cols, rows, y0 = 0.34, dy = 0.325, dx = 0.187, seed = 1, dark = false, ry = 0 }) => {
  const dp = dark ? 0.165 : 0.24;
  const up = dark ? 0.012 : 0.024, W = cols * dx + (dark ? 0.004 : 0.05), H = y0 + rows * dy + 0.02, wood = dark ? oakD() : oak(), pk = pick(seed), L = [], C = [], boxes = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const y = y0 + r * dy + 0.012, j = r * cols + c; L.push(mtx([(c - (cols - 1) / 2) * dx + 0.004 * (rnd(j + seed) - 0.5), y + (CHm / 2) * Math.cos(0.2), -0.03 - (CHm / 2) * Math.sin(0.2)], [-0.2, 0, 0.018 * (rnd(j * 3 + seed) - 0.5)])); C.push(covCell(pk(j + r * 5))); }
  return (<group position={p} rotation={[0, ry, 0]}>
    <Comics k={k} list={L} cells={C} dark={dark} tint={dark ? "#B4AEA6" : "#FFFFFF"} />
    {[-1, 1].map((s) => <B key={s} p={[s * (W / 2 + up / 2), H / 2, 0.02 - dp / 2]} s={[up, H, dp]} m={wood} b={0.004} />)}
    <B p={[0, H / 2, 0.026 - dp]} s={[W, H, 0.01]} m={wood} b={0} /><B p={[0, H + 0.012, 0.02 - dp / 2]} s={[W + 2 * up + (dark ? 0 : 0.027), 0.026, dp + 0.022]} m={wood} b={0.006} /><B p={[0, 0.08, -0.03]} s={[W, 0.16, 0.02]} m={wood} b={0.003} />
    {[...Array(rows)].map((_, r) => <group key={r}><B p={[0, y0 + r * dy, -0.066]} s={[W, 0.016, 0.142]} m={wood} b={0.003} /><B p={[0, y0 + r * dy + 0.016, 0.004]} s={[W, 0.036, 0.011]} m={wood} b={0.004} /></group>)}
  </group>);
};
const chrome = () => TN("Metal009", 0.3, "#E4E9EF", { metal: 1, rough: 0.45, ns: 0.2, env: 1.2 });
/** the wire spinner: a pole on a round foot, four faces × `rows` pockets, turning slowly */
export const Spinner = ({ p, f, rows = 5 }) => {
  const pk = pick(41), L = [], C = [], W = []; const bar = cyl(0.0022, 0.0022, 1, 8);
  for (let s = 0; s < 4; s++) for (let r = 0; r < rows; r++) { const a = (s * Math.PI) / 2, y = 0.42 + r * 0.3, m0 = mtx([0, 0, 0], [0, a, 0]); L.push(m0.clone().multiply(mtx([0, y + 0.128, 0.128], [-0.13, 0, 0]))); C.push(covCell(pk(s * rows + r)));
    for (const x of [-0.092, 0.092]) W.push(m0.clone().multiply(mtx([x, y + 0.1, 0.12], [-0.13, 0, 0], [1, 0.27, 1])), m0.clone().multiply(mtx([x, y + 0.028, 0.157], [0, 0, 0], [1, 0.07, 1])), m0.clone().multiply(mtx([x, y - 0.006, 0.13], [Math.PI / 2, 0, 0], [1, 0.058, 1])));
    for (const [yy, z] of [[-0.006, 0.104], [-0.006, 0.157], [0.062, 0.157], [0.235, 0.104]]) W.push(m0.clone().multiply(mtx([0, y + yy, z], [0, 0, Math.PI / 2], [1, 0.186, 1]))); W.push(m0.clone().multiply(mtx([0, y + 0.235, 0.055], [Math.PI / 2, 0, 0], [1, 0.1, 1])), m0.clone().multiply(mtx([0, y - 0.006, 0.055], [Math.PI / 2, 0, 0], [1, 0.1, 1]))); }
  return (<group position={p}><M g={once("sh_foot", () => lathe([[0.2, 0], [0.2, 0.012], [0.17, 0.022], [0.03, 0.034], [0.022, 0.06], [0.018, 0.1]], 48))} m={chrome()} /><M g={cyl(0.014, 0.014, 2.0, 20)} m={chrome()} p={[0, 1.0, 0]} /><M g={once("sh_knob", () => new THREE.SphereGeometry(0.03, 24, 16))} m={S("#D8323A", 0.3)} p={[0, 2.02, 0]} />
    <group rotation={[0, 0.55 + f * 0.0042, 0]}><Comics k="spin" list={L} cells={C} /><primitive object={inst("sh_wire", bar, chrome(), W)} /></group><Blob p={[0.03, 0.004, 0.02]} w={0.62} d={0.62} k={0.5} /></group>);
};
/** a plain tin robot, `h` tall */
export const Robot = ({ p, h = 0.16, c = "#D8323A", c2 = "#F2C23A", ry = 0 }) => { const s = h / 0.16, m = TN("Metal009", 0.2, c, { metal: 0.35, rough: 0.5, ns: 0.15, env: 0.9 }), g = TN("Metal009", 0.2, "#C9D2DC", { metal: 0.9, rough: 0.5, ns: 0.15, env: 1 }), y = S(c2, 0.35), k = S("#1B2233", 0.4); return (
  <group position={p} rotation={[0, ry, 0]} scale={s}>{[-1, 1].map((q) => <group key={q}><B p={[q * 0.02, 0.006, 0.004]} s={[0.03, 0.012, 0.042]} m={g} b={0.004} /><M g={cyl(0.008, 0.008, 0.03, 16)} m={g} p={[q * 0.02, 0.025, 0]} /><M g={cyl(0.0065, 0.0065, 0.046, 14)} m={g} p={[q * 0.049, 0.064, 0.006]} r={[-0.25, 0, q * 0.16]} /><M g={once("sh_rs", () => new THREE.SphereGeometry(0.0105, 16, 12))} m={m} p={[q * 0.044, 0.087, 0]} /><M g={once("sh_rh", () => new THREE.TorusGeometry(0.0085, 0.0034, 10, 20, 4.4))} m={m} p={[q * 0.054, 0.036, 0.013]} r={[0, 0, -2.2]} /><M g={once("sh_eye", () => new THREE.SphereGeometry(0.0085, 18, 12))} m={y} p={[q * 0.0145, 0.127, 0.021]} /><M g={once("sh_pup", () => new THREE.SphereGeometry(0.0036, 12, 8))} m={k} p={[q * 0.0145, 0.127, 0.0285]} /><M g={cyl(0.0055, 0.0055, 0.008, 14)} m={g} p={[q * 0.034, 0.126, 0]} r={[0, 0, Math.PI / 2]} /></group>)}
    <B p={[0, 0.068, 0]} s={[0.074, 0.06, 0.046]} m={m} b={0.007} /><B p={[0, 0.07, 0.0235]} s={[0.046, 0.03, 0.004]} m={g} b={0.002} />{[["#E0322E", -0.013], ["#3A8EE0", 0], ["#F2C23A", 0.013]].map(([q, x]) => <M key={x} g={once("sh_dial", () => new THREE.SphereGeometry(0.0042, 14, 10))} m={S(q, 0.3)} p={[x, 0.074, 0.026]} />)}<M g={cyl(0.011, 0.013, 0.01, 20)} m={g} p={[0, 0.102, 0]} /><B p={[0, 0.125, 0]} s={[0.06, 0.04, 0.042]} m={m} b={0.007} /><B p={[0, 0.112, 0.0215]} s={[0.03, 0.005, 0.003]} m={k} b={0.001} /><M g={cyl(0.0015, 0.0015, 0.016, 8)} m={g} p={[0, 0.152, 0]} /><M g={once("sh_ant", () => new THREE.SphereGeometry(0.0045, 14, 10))} m={y} p={[0, 0.162, 0]} /></group>); };
/** a white cardboard long box, comics standing in it, a printed label */
export const LongBox = ({ k, p, label, ry = 0 }) => { const w = 0.2, h = 0.29, d = 0.68, card = T("white_plaster_02", 0.5, { color: "#FFFFFF", noMap: true, ns: 0.15, noRough: true, rough: 0.85, env: 0.4 }), L = [], cs = []; for (let i = 0; i < 74; i++) { L.push(mtx([0.004 * (rnd(i + k) - 0.5), 0.006 + CHm / 2 + 0.012 + 0.014 * rnd(i * 3 + k), d / 2 - 0.03 - i * 0.0086], [-0.12 - 0.04 * rnd(i), 0, 0])); cs.push(COVERS[(i * 7 + k * 5) % 32][rnd(i + k) > 0.45 ? 1 : 1]); } return (
  <group position={p} rotation={[0, ry, 0]}><B p={[0, h * 0.42, d / 2]} s={[w, h * 0.84, 0.006]} m={card} b={0.002} /><B p={[0, h / 2, -d / 2]} s={[w, h, 0.006]} m={card} b={0.002} />{[-1, 1].map((s) => <B key={s} p={[s * (w / 2 - 0.003), h * 0.46, 0]} s={[0.006, h * 0.92, d]} m={card} b={0.002} />)}<B p={[0, 0.004, 0]} s={[w, 0.006, d]} m={card} b={0} />
    <primitive object={inst("sh_lb" + k, box(0.168, CHm, 0.0052, 0), S("#FFFFFF", 0.7), L, cs)} /><M g={cyl(0.0001, 0.0001, 0.0001, 3)} m={card} />
    <M g={plane(0.15, 0.075)} m={P("lb" + label, canvasTex("sh_lb" + label, 1024, 512, (c, W, H) => { c.fillStyle = "#FFD84A"; c.fillRect(0, 0, W, H); c.strokeStyle = "#14264A"; c.lineWidth = 22; c.strokeRect(24, 24, W - 48, H - 48); fit(c, "BACK ISSUES", W / 2, 190, 128, W * 0.8, { color: "#C8222B" }); fit(c, label, W / 2, 420, 220, W * 0.8, { color: "#14264A" }); }), 0.7)} p={[0, h * 0.44, d / 2 + 0.0036]} /></group>); };

export const Room = () => { const wall = T("white_plaster_02", 1.3, { noMap: true, color: "#FFFBF2", ns: 0.35, noRough: true, rough: 0.92, env: 0.7, gain: 1.08 }), trim = S("#FFFFFF", 0.45); const wx0 = -1.62, wx1 = -0.06, wy0 = 0.98, wy1 = 2.42, Z = -2.42;
  const pl = (k, w, h) => once("sh_pl" + k, () => metre(plane(w, h).toNonIndexed()));
  return (<group>
    <M g={once("sh_floor", () => metre(new THREE.PlaneGeometry(6.4, 9.4).rotateX(-Math.PI / 2).toNonIndexed()))} m={T("wood_floor", 1.5, { color: "#FFE9CB", env: 0.5 })} p={[0, 0, 2]} />
    {/* the back wall round the window opening */}
    <M g={pl("a", 1.58, 2.9)} m={wall} p={[wx0 - 0.79, 1.45, Z]} /><M g={pl("b", 3.26, 2.9)} m={wall} p={[wx1 + 1.63, 1.45, Z]} /><M g={pl("c", wx1 - wx0, wy0)} m={wall} p={[(wx0 + wx1) / 2, wy0 / 2, Z]} /><M g={pl("d", wx1 - wx0, 2.9 - wy1)} m={wall} p={[(wx0 + wx1) / 2, (2.9 + wy1) / 2, Z]} />
    {[-1, 1].map((s) => <M key={s} g={pl("s", 9.4, 2.9)} m={wall} p={[s * 3.2, 1.45, 2]} r={[0, (-s * Math.PI) / 2, 0]} ns />)}<M g={pl("f", 6.4, 2.9)} m={wall} p={[0, 1.45, 6.6]} r={[0, Math.PI, 0]} ns />
    <M g={once("sh_ceil", () => metre(new THREE.PlaneGeometry(6.4, 5.2).rotateX(Math.PI / 2).toNonIndexed()))} m={T("white_planks_clean", 1.2, { color: "#FFFFFF", env: 0.6 })} p={[0, 2.9, -0.0]} ns />
    <B p={[0.79, 0.07, Z + 0.012]} s={[4.8, 0.14, 0.022]} m={trim} b={0.004} />
    {/* the window: deep white frame, two mullions and a transom, an oak sill, the street outside in the sun */}
    {[[wx0, (wy0 + wy1) / 2, 0.075, wy1 - wy0 + 0.15], [wx1, (wy0 + wy1) / 2, 0.075, wy1 - wy0 + 0.15], [(wx0 + wx1) / 2, wy1, wx1 - wx0 + 0.15, 0.075], [(wx0 + wx1) / 2, wy0, wx1 - wx0 + 0.15, 0.06]].map(([x, y, w, h], i) => <B key={i} p={[x, y, Z + 0.01]} s={[w, h, 0.12]} m={trim} b={0.008} />)}
    {[1, 2].map((i) => <B key={i} p={[wx0 + ((wx1 - wx0) * i) / 3, (wy0 + wy1) / 2, Z - 0.01]} s={[0.034, wy1 - wy0, 0.05]} m={trim} b={0.006} />)}<B p={[(wx0 + wx1) / 2, 2.02, Z - 0.01]} s={[wx1 - wx0, 0.034, 0.048]} m={trim} b={0.006} /><B p={[(wx0 + wx1) / 2, wy0 + 0.035, Z + 0.10]} s={[wx1 - wx0 + 0.24, 0.03, 0.24]} m={oak()} b={0.007} />
    <M g={plane(20.48, 14.8)} m={once("sh_street", () => new THREE.MeshBasicMaterial({ map: img("tex/f49_street/street.jpg"), color: "#FFFFFF", fog: false, toneMapped: false }))} p={[2.44, 3.75, -20]} ns />
  </group>); };
/** the back room's low beams over the aisle we come from: they keep the two near racks in shade */
export const Aisle = () => (<group><B p={[-0.6, 2.42, 4.62]} s={[5.4, 0.08, 4.2]} m={T("american_walnut_veneer", 1.2, { color: "#8A6A50", env: 0.2 })} b={0} />{[3.1, 4.1, 5.0].map((z) => <B key={z} p={[-0.6, 2.33, z]} s={[5.4, 0.12, 0.09]} m={oakD()} b={0.006} />)}
  <Rack k="nl" p={[-0.024 - 0.4815, 0, 2.72]} cols={5} rows={6} seed={5} dark y0={0.16} /><Rack k="nr" p={[0.060 + 0.4815, 0, 2.72]} cols={5} rows={6} seed={23} dark y0={0.16} /></group>);
