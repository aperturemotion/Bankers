// @ts-nocheck
// ★ V45 v5, builder V — THE SPACEX SCALE MODELS IN THE VAULT (no cash: "It was never cash in a vault").
//   Real display models, built to the real proportions:
//   · STARSHIP on SUPER HEAVY (1:100 hero on a plinth; 1:200 on the shelves): stainless rings with weld seams, the black hex heat-shield
//     tiles over the windward half and up the nose, two forward and two aft flaps, the vented hot-staging ring, four grid fins, two
//     chines, 33 engine bells, the SPACEX wordmark up the booster;
//   · FALCON 9 (1:144): white, the black interstage, folded landing legs, grid fins, nine engines, the fairing, SPACEX up the stage;
//   · FALCON HEAVY (1:144): the centre core with its upper stage and fairing, two side boosters with their nose cones;
//   each on a black acrylic stand with chrome posts and an engraved brass plate (STARSHIP / FALCON 9 / FALCON HEAVY).
//   Steel boltless shelving in blue paint (CC0 blue_metal_plate), a warm LED strip under each shelf's front lip.
//   ONE InstancedMesh per model part across every shelf (module cache) — the hero shares the same parts.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pbr, pbrNR } from "./v46_pbr";
import { SHIP, SHIP_PROF, SHIP_LEN, shipR, shipTex, shipORM, BOOST, boosterTex, boosterORM, ringTex, gridTex, F9, f9Tex, plateTex } from "./v46_rtex";
import { ENV_V } from "./v46_vdoor";

const SEG = 128;
// a lathe from [y, r, v] samples (u = 0 at +z, increasing toward +x like three's cylinders), its normals from the profile
const lathe = (prof) => {
  const pos = [], nor = [], uv = [], idx = [], n = prof.length;
  for (let j = 0; j <= SEG; j++) {
    const a = (j / SEG) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
    for (let i = 0; i < n; i++) {
      const [y, r, v] = prof[i];
      const p = prof[Math.max(0, i - 1)], q = prof[Math.min(n - 1, i + 1)];
      let dy = q[0] - p[0], dr = q[1] - p[1]; const L = Math.hypot(dy, dr) || 1; dy /= L; dr /= L;
      const nr = dy, ny = -dr;   // perpendicular to the profile, outward
      pos.push(r * s, y, r * c); nor.push(nr * s, ny, nr * c); uv.push(j / SEG, v);
    }
  }
  for (let j = 0; j < SEG; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
};
const T = (g, m) => { g.applyMatrix4(m); return g; };
const mat4 = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(s, s, s));
const mergeAll = (list) => mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)));

// ── materials ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
let MM = null;
const mats = () => {
  if (MM) return MM;
  const nr = (rx, ry) => ({ normalMap: pbrNR("Metal009", rx, ry).normalMap, normalScale: new THREE.Vector2(0.35, 0.35) });
  const ship = new THREE.MeshStandardMaterial({ map: shipTex(), roughnessMap: shipORM(), metalnessMap: shipORM(), roughness: 1, metalness: 1, ...nr(3, 6), envMapIntensity: 1.0 });
  MM = {
    ship,
    boost: new THREE.MeshStandardMaterial({ map: boosterTex(), roughnessMap: boosterORM(), metalnessMap: boosterORM(), roughness: 1, metalness: 1, ...nr(3, 8), envMapIntensity: 1.0 }),
    ring: new THREE.MeshStandardMaterial({ map: ringTex(), roughness: 0.4, metalness: 0.9, envMapIntensity: 0.9 }),
    steel: new THREE.MeshStandardMaterial({ color: "#D3D9E0", roughness: 0.32, metalness: 1.0, ...nr(1, 1), envMapIntensity: 1.0 }),
    tile: new THREE.MeshStandardMaterial({ color: "#14171B", roughness: 0.78, metalness: 0.0, envMapIntensity: 0.5 }),
    engine: new THREE.MeshStandardMaterial({ color: "#3A3F47", roughness: 0.45, metalness: 0.85, envMapIntensity: 0.8 }),
    grid: new THREE.MeshStandardMaterial({ map: gridTex(), roughness: 0.5, metalness: 0.7, envMapIntensity: 0.7 }),
    f9: new THREE.MeshPhysicalMaterial({ map: f9Tex("f9", true), roughness: 0.38, metalness: 0.0, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 0.7 }),
    black: new THREE.MeshStandardMaterial({ color: "#101318", roughness: 0.5, metalness: 0.2, envMapIntensity: 0.6 }),
    acrylic: new THREE.MeshPhysicalMaterial({ color: "#07090D", roughness: 0.08, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 0.9 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#E6EDF6", roughness: 0.1, metalness: 1.0, envMapIntensity: 1.0 }),
    plates: Object.fromEntries(["STARSHIP", "FALCON 9", "FALCON HEAVY"].map((w) => [w, new THREE.MeshStandardMaterial({ map: plateTex(w), roughness: 0.3, metalness: 0.85, envMapIntensity: 0.9 })])),
    shelf: new THREE.MeshStandardMaterial({ ...pbr("blue_metal_plate", 1, 1), color: "#C8D6EA", roughness: 0.85, metalness: 0.6, envMapIntensity: 0.55 }),
    led: new THREE.MeshBasicMaterial({ color: "#FFE2B8", toneMapped: false }),
    plinth: new THREE.MeshStandardMaterial({ ...pbr("blue_metal_plate", 1, 1), color: "#8FA2BF", roughness: 0.9, metalness: 0.4, envMapIntensity: 0.4 }),
    cap: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 1, 1), color: "#C8D2E0", roughness: 0.8, metalness: 0.95, envMapIntensity: 0.8 }),
  };
  for (const [k, m] of Object.entries(MM)) { if (k === "plates") Object.values(m).forEach((q) => ENV_V.add(q)); else if (!m.isMeshBasicMaterial) ENV_V.add(m); }
  return MM;
};

// ── the model parts: [{ g, m (material key or array), local Matrix4 }], in model space (the stand's underside at y 0) ─────────────
const STAND = 0.024, POSTS = 0.02;
let PARTS = null;
const parts = () => {
  if (PARTS) return PARTS;
  const M = mats();
  // ── Starship on Super Heavy, 1:100 ──
  const ss = [];
  const y0 = STAND + POSTS;   // the engine bells' tips
  {
    // the stand: black acrylic base, three chrome posts, the brass plate on the front edge
    ss.push({ g: new THREE.BoxGeometry(0.22, STAND, 0.22), m: "acrylic", L: mat4(0, STAND / 2, 0) });
    const posts = []; for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; posts.push(T(new THREE.CylinderGeometry(0.004, 0.004, POSTS, 16), mat4(0.03 * Math.sin(a), STAND + POSTS / 2, 0.03 * Math.cos(a)))); }
    ss.push({ g: mergeAll(posts), m: "chrome", L: new THREE.Matrix4() });
    ss.push({ g: new THREE.PlaneGeometry(0.096, 0.0168), m: "plate:STARSHIP", L: mat4(0, STAND / 2, 0.1103) });
    // 33 engine bells (20 outer, 10 middle, 3 centre)
    const bells = [], add = (x, z, r) => bells.push(T(new THREE.CylinderGeometry(r * 0.62, r, 0.012, 20, 1, true), mat4(x, y0 + 0.006, z)));
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; add(0.036 * Math.sin(a), 0.036 * Math.cos(a), 0.0042); }
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + 0.3; add(0.019 * Math.sin(a), 0.019 * Math.cos(a), 0.0042); }
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; add(0.006 * Math.sin(a), 0.006 * Math.cos(a), 0.0042); }
    ss.push({ g: mergeAll(bells), m: "engine", L: new THREE.Matrix4() });
    const yb = y0 + 0.012;
    // the booster: its aft dome (dark), the steel barrel (u = 0 at +z)
    ss.push({ g: T(new THREE.CircleGeometry(BOOST.R, 96), mat4(0, yb + 0.0005, 0, Math.PI / 2)), m: "engine", L: new THREE.Matrix4() });
    ss.push({ g: T(new THREE.CylinderGeometry(BOOST.R, BOOST.R, BOOST.H, SEG, 1, true), mat4(0, yb + BOOST.H / 2, 0)), m: "boost", L: new THREE.Matrix4() });
    // two chines and four grid fins
    const ch = []; for (const a of [Math.PI / 2, -Math.PI / 2]) ch.push(T(new THREE.BoxGeometry(0.004, 0.52, 0.007), new THREE.Matrix4().makeRotationY(a).multiply(mat4(0, yb + 0.06 + 0.26, BOOST.R + 0.003))));
    ss.push({ g: mergeAll(ch), m: "steel", L: new THREE.Matrix4() });
    const gf = []; for (const a of [0.62, Math.PI - 0.62, Math.PI + 0.62, -0.62]) gf.push(T(new THREE.BoxGeometry(0.05, 0.007, 0.042), new THREE.Matrix4().makeRotationY(a).multiply(mat4(0, yb + BOOST.H - 0.032, BOOST.R + 0.021))));
    ss.push({ g: mergeAll(gf), m: "grid", L: new THREE.Matrix4() });
    const gfa = []; for (const a of [0.62, Math.PI - 0.62, Math.PI + 0.62, -0.62]) gfa.push(T(new THREE.BoxGeometry(0.012, 0.018, 0.01), new THREE.Matrix4().makeRotationY(a).multiply(mat4(0, yb + BOOST.H - 0.032, BOOST.R + 0.004))));
    ss.push({ g: mergeAll(gfa), m: "engine", L: new THREE.Matrix4() });
    // the vented hot-staging ring
    const yr = yb + BOOST.H;
    ss.push({ g: T(new THREE.CylinderGeometry(BOOST.R + 0.0004, BOOST.R + 0.0004, BOOST.ring, SEG, 1, true), mat4(0, yr + BOOST.ring / 2, 0)), m: "ring", L: new THREE.Matrix4() });
    // the ship (u = 0 at +z; the tiles over u 0.5…1 = the −x half)
    const ys = yr + BOOST.ring;
    ss.push({ g: T(lathe(SHIP_PROF.map(([y, r, s]) => [y, r, s / SHIP_LEN])), mat4(0, ys, 0)), m: "ship", L: new THREE.Matrix4() });
    // flaps at the tile edge (±z): tiled on their −x face (BoxGeometry groups: +x, −x, +y, −y, +z, −z)
    // flaps at the tile edge (±z): a steel flap, its windward (−x) face tiled (a black tile layer 1 mm proud)
    // a flap = a tapered plate (root along the hull, a shorter swept tip), its thickness along x; the tile layer on its −x face
    const flapShape = (h, out, sweep) => { const sh = new THREE.Shape(); sh.moveTo(0, -h / 2); sh.lineTo(0, h / 2); sh.lineTo(out, h / 2 - sweep * h); sh.lineTo(out, -h / 2 + 0.08 * h); sh.lineTo(0, -h / 2); return sh; };
    const flap = (t, h, out, yc, tilt, tileSide, sweep) => {
      const r = shipR(yc), th = tileSide ? 0.0012 : t;
      return [-1, 1].map((sz) => {
        const g = new THREE.ExtrudeGeometry(flapShape(tileSide ? h * 0.96 : h, tileSide ? out * 0.95 : out, sweep), { depth: th, bevelEnabled: false });
        g.translate(0, 0, -th / 2); g.rotateY(-sz * Math.PI / 2);   // out → ±z; the thickness along x
        return T(g, new THREE.Matrix4().makeTranslation(tileSide ? -t / 2 - 0.0004 : 0, ys + yc, sz * (r - 0.002)).multiply(new THREE.Matrix4().makeRotationX(-sz * tilt)));
      });
    };
    const FW = [0.0045, 0.062, 0.026, SHIP.body + 0.04, 0.2], AF = [0.005, 0.1, 0.038, 0.06, 0.0];
    const FWs = 0.35, AFs = 0.2;
    ss.push({ g: mergeAll([...flap(...FW, false, FWs), ...flap(...AF, false, AFs)]), m: "steel", L: new THREE.Matrix4() });
    ss.push({ g: mergeAll([...flap(...FW, true, FWs), ...flap(...AF, true, AFs)]), m: "tile", L: new THREE.Matrix4() });
  }
  // ── Falcon 9, 1:144 ──
  const f9core = (texKey, withUpper) => {
    const out = [];
    const S0 = 0.012 + 0.01, base = S0 + 0.008;   // stand + posts, then the engines
    const prof = [];
    const H = F9.H, top1 = F9.S1 + F9.IS;
    if (withUpper) {
      prof.push([0, F9.R], [top1 + F9.S2, F9.R], [top1 + F9.S2 + 0.006, F9.FR], [top1 + F9.S2 + 0.006 + F9.FB, F9.FR]);
      const y1 = top1 + F9.S2 + 0.006 + F9.FB;
      for (let i = 1; i <= 16; i++) { const t = i / 16; prof.push([y1 + F9.FN * t, F9.FR * Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.2)))]); }
    } else {
      prof.push([0, F9.R], [top1, F9.R]);
      for (let i = 1; i <= 16; i++) { const t = i / 16; prof.push([top1 + 0.042 * t, F9.R * Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.2)))]); }
    }
    out.push({ g: T(lathe(prof.map(([y, r]) => [y, r, y / H])), mat4(0, base, 0)), m: texKey });
    // nine engines (octaweb) and the folded legs, the grid fins
    const e = []; e.push(T(new THREE.CylinderGeometry(0.0022, 0.0034, 0.008, 16, 1, true), mat4(0, S0 + 0.004, 0)));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; e.push(T(new THREE.CylinderGeometry(0.0019, 0.003, 0.008, 16, 1, true), mat4(0.0085 * Math.sin(a), S0 + 0.004, 0.0085 * Math.cos(a)))); }
    out.push({ g: mergeAll(e), m: "engine" });
    const legs = [], fins = [];
    for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + Math.PI / 4; legs.push(T(new THREE.BoxGeometry(0.0045, 0.075, 0.0025), new THREE.Matrix4().makeRotationY(a).multiply(mat4(0, base + 0.04, F9.R + 0.0012)))); fins.push(T(new THREE.BoxGeometry(0.008, 0.0016, 0.006), new THREE.Matrix4().makeRotationY(a).multiply(mat4(0, base + F9.S1 + 0.01, F9.R + 0.003)))); }
    out.push({ g: mergeAll(legs), m: "black" }, { g: mergeAll(fins), m: "black" });
    return out;
  };
  const f9 = [];
  {
    f9.push({ g: new THREE.BoxGeometry(0.07, 0.012, 0.07), m: "acrylic", L: mat4(0, 0.006, 0) });
    const posts = []; for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; posts.push(T(new THREE.CylinderGeometry(0.0022, 0.0022, 0.01, 12), mat4(0.007 * Math.sin(a), 0.017, 0.007 * Math.cos(a)))); }
    f9.push({ g: mergeAll(posts), m: "chrome", L: new THREE.Matrix4() });
    f9.push({ g: new THREE.PlaneGeometry(0.056, 0.0084), m: "plate:FALCON 9", L: mat4(0, 0.006, 0.0353) });
    for (const p of f9core("f9", true)) f9.push({ ...p, L: new THREE.Matrix4() });
  }
  const fh = [];
  {
    fh.push({ g: new THREE.BoxGeometry(0.11, 0.012, 0.07), m: "acrylic", L: mat4(0, 0.006, 0) });
    const posts = []; for (const x of [-0.028, 0, 0.028]) posts.push(T(new THREE.CylinderGeometry(0.0022, 0.0022, 0.01, 12), mat4(x, 0.017, 0)));
    fh.push({ g: mergeAll(posts), m: "chrome", L: new THREE.Matrix4() });
    fh.push({ g: new THREE.PlaneGeometry(0.084, 0.0084), m: "plate:FALCON HEAVY", L: mat4(0, 0.006, 0.0353) });
    for (const p of f9core("f9", true)) fh.push({ ...p, L: new THREE.Matrix4() });
    for (const x of [-0.028, 0.028]) for (const p of f9core("f9", false)) fh.push({ ...p, L: mat4(x, 0, 0) });
  }
  return (PARTS = { ss, f9, fh });
};
const matOf = (k) => {
  const M = mats();
  if (Array.isArray(k)) return k.map((q) => M[q]);
  if (k.startsWith("plate:")) return M.plates[k.slice(6)];
  return M[k];
};

// ── the shelving: boltless steel units 1.0 × 0.45 × 2.4 m, four decks with folded lips, angle uprights; UVs in metres ───────────
export const LEVELS = [0.08, 0.82, 1.56, 2.3];
const boxM = (w, h, d, x, y, z, tile = 0.8) => {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, (uv.getX(i) * dims[f][0]) / tile + x * 0.37, (uv.getY(i) * dims[f][1]) / tile + y * 0.29); }
  g.translate(x, y, z);
  return g.toNonIndexed();
};
let UNIT = null;
const unitGeo = () => {
  if (UNIT) return UNIT;
  const p = [], led = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { p.push(boxM(0.04, 2.4, 0.004, sx * 0.48, 1.2, sz * 0.223)); p.push(boxM(0.004, 2.4, 0.04, sx * 0.498, 1.2, sz * 0.205)); }
  for (const y of LEVELS) {
    p.push(boxM(0.992, 0.004, 0.44, 0, y, 0));
    p.push(boxM(0.992, 0.034, 0.004, 0, y - 0.015, 0.222));
    p.push(boxM(0.992, 0.034, 0.004, 0, y - 0.015, -0.222));
    if (y > 0.5) led.push(boxM(0.94, 0.006, 0.012, 0, y - 0.02, 0.205).toNonIndexed());
  }
  return (UNIT = { frame: mergeGeometries(p), led: mergeGeometries(led) });
};

// what stands on each deck of a unit, left to right (unit-local x), by a fixed layout
const LAYOUTS = [
  [["fh", -0.3], ["ss", 0.02], ["f9", 0.3]],
  [["f9", -0.32], ["f9", -0.16], ["ss", 0.12], ["f9", 0.36]],
  [["ss", -0.26], ["fh", 0.08], ["f9", 0.34]],
  [["f9", -0.34], ["ss", -0.08], ["ss", 0.24]],
];
const TOP = [["f9", -0.3], ["fh", 0.0], ["f9", 0.3]];   // the top deck: nothing as tall as a Starship
const SCALE = { ss: 0.5, f9: 1, fh: 1 };

/** <ModelShelves units={[[x, z, ry], …]} hero={{ x, z, yaw }} /> */
export const ModelShelves = ({ units, hero }) => {
  const M = mats(), U = unitGeo(), PT = parts();
  const inst = useMemo(() => {
    // the placements of each model kind (world-local Matrix4s)
    const place = { ss: [], f9: [], fh: [] };
    units.forEach(([x, z, ry], ui) => {
      const Um = mat4(x, 0, z, 0, ry, 0);
      LEVELS.forEach((y, li) => {
        const lay = li === 3 ? TOP : LAYOUTS[(ui + li) % LAYOUTS.length];
        lay.forEach(([k, lx], mi) => {
          const yaw = k === "ss" ? -0.64 + (((ui * 7 + li * 3 + mi) % 5) - 2) * 0.12 : (((ui * 5 + li + mi) % 5) - 2) * 0.1;
          place[k].push(Um.clone().multiply(mat4(lx, y + 0.0025, 0.03, 0, yaw, 0, SCALE[k])));
        });
      });
    });
    if (hero) place.ss.push(mat4(hero.x, hero.y, hero.z, 0, hero.yaw, 0, 1));
    const out = [];
    for (const k of Object.keys(place)) for (const pt of PT[k]) {
      const n = place[k].length; if (!n) continue;
      const im = new THREE.InstancedMesh(pt.g, matOf(pt.m), n);
      place[k].forEach((P, i) => im.setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(P, pt.L)));
      im.instanceMatrix.needsUpdate = true; im.frustumCulled = false;
      out.push(im);
    }
    // the shelving frames and their LED strips
    const fr = new THREE.InstancedMesh(U.frame, M.shelf, units.length), ld = new THREE.InstancedMesh(U.led, M.led, units.length);
    units.forEach(([x, z, ry], i) => { const m = mat4(x, 0.001, z, 0, ry, 0); fr.setMatrixAt(i, m); ld.setMatrixAt(i, m.clone()); });
    fr.instanceMatrix.needsUpdate = ld.instanceMatrix.needsUpdate = true; fr.frustumCulled = ld.frustumCulled = false;
    ld.userData.noShadow = true;
    out.push(fr, ld);
    return out;
  }, []);
  return <group>{inst.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

/** the hero's plinth: painted steel, a brushed steel cap, an engraved brass plate on its front */
export const Plinth = ({ x, z, h = 0.3 }) => {
  const M = mats();
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.03, 0]} material={M.plinth}><boxGeometry args={[0.5, 0.06, 0.5]} /></mesh>
      <mesh position={[0, h / 2 + 0.03, 0]} material={M.plinth}><boxGeometry args={[0.42, h - 0.06, 0.42]} /></mesh>
      <mesh position={[0, h - 0.015, 0]} material={M.cap}><boxGeometry args={[0.46, 0.03, 0.46]} /></mesh>
      <mesh position={[0, h * 0.55, 0.2102]} material={M.plates.STARSHIP}><planeGeometry args={[0.2, 0.05]} /></mesh>
    </group>
  );
};
