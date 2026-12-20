// @ts-nocheck
// ★ V45 v5 builder A — THE CASH WAREHOUSE (station "closing", 419–613): what $1.1 trillion in cash looks like.
//   A dim distribution warehouse: a worn concrete floor (cracks, stains, saw-cut joints, yellow aisle lines), block walls with steel
//   cladding above, I-beam columns, aisles of blue-and-orange selective pallet racking four levels high, every bay holding shrink-wrapped
//   pallets of banded $100 bricks, LED high-bays under the roof trusses that switch on row by row; in front, the staging lane: one lone
//   pallet under its work light (the opening close-up: the $10,000 strap on a $100 bundle), two double-stacked pallets of cash with their
//   placards (BLOOMBERG, FORBES), a forklift parked under the big industrial wall clock (4:00 at the closing bell), and an amber LED
//   message board hung from the trusses (ELON MUSK, $1.1 TRILLION).
//   Surfaces: concrete_floor_damaged_01, concrete_block_wall, box_profile_metal_sheet, rough_wood (Poly Haven), Metal009 (ambientCG) —
//   CC0, public/tex/SOURCES_A.md. The bundles are the real $100 scan with the ABA $10,000 strap (a_tower, money.tsx).
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, Glow, rnd, clamp01, smoother } from "./kit";
import { bevelBox, DustMotes } from "./mx";
import { FIGURE, BODY } from "./fonts3d";
import { BUN, faceTex, longSideTex, shortSideTex, STRAP } from "./a_tower";
import { billEdgeTex } from "./money";
import { aud } from "../bnx/aud";
import { delayRender, continueRender } from "remotion";
import { FONTS_READY } from "../bnx/fonts";
import { useA46Invalidate, apbr } from "./a46_pbr";
import { Spot } from "./a46_studio";

const ns = { noShadow: true };
// ── the plan (station-local metres) ──────────────────────────────────────────────────────────────────────────────────────
export const PAL = { w: 1.2, d: 1.0, h: 0.144 };
export const LOADH = 8 * (10 * BUN.t + 0.003);             // eight bricks of ten bundle layers = 0.896 m
export const UNIT = PAL.h + LOADH + 0.004;                  // one pallet + load (stacked units sit on each other's top)
export const STACK_A = [-0.68, 0, 0], STACK_B = [0.68, 0, 0];   // the two double-stacked pallets in the staging lane
export const HERO_PAL = [0.25, 0, 1.75];                    // the lone pallet under the work light
export const COLUMN = [0, 0, -1.6];                         // the I-beam column carrying the clock, behind the hung board
export const CLOCK = { p: [0, 4.36, -1.6 + 0.155 + 0.045], r: 0.42 };
export const BOARD = { p: [0, 3.12, -0.85], cols: 128, rows: 48, pitch: 0.021 };
export const PLACARD = { w: 1.0, h: 0.62, y: 1.79 };
export const FORK = { p: [-2.35, 0, 1.2], ry: 0.55 };
const RACK = { bay: 2.85, z0: -2.6, nb: 10, levels: [0, 1.62, 3.24, 4.86], depth: 1.05, top: 6.3 };
const RUNS = [-3.2, -4.35, 3.2, 4.35];                       // the aisle face of each run (x); runs extend away from the aisle
const HB_ROWS = [-4.2, -9.2, -14.2, -19.2, -24.2, -29.2];

// ── materials (built once; each takes the scene environment explicitly so its envMapIntensity counts) ─────────────────────
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    floor: apbr("concrete_floor_damaged_01", [14, 18], { color: "#8B97A6", rough: 1, ns: 1.1, env: 0.25 }),
    block: apbr("concrete_block_wall", [22, 1.4], { color: "#7D8796", rough: 1, ns: 1.2, env: 0.2 }),
    clad: apbr("box_profile_metal_sheet", [14, 2.2], { color: "#6F7C8E", rough: 0.85, metal: 0.4, ns: 1.0, env: 0.3, gray: true }),
    cladSide: apbr("box_profile_metal_sheet", [18, 2.2], { color: "#6F7C8E", rough: 0.85, metal: 0.4, ns: 1.0, env: 0.3, gray: true }),
    rackBlue: apbr("Metal009", [0.3, 3], { color: "#1F4FA8", rough: 0.5, metal: 0.35, ns: 0.4, env: 0.45 }),
    beamOrange: apbr("Metal009", [3, 0.2], { color: "#E8661C", rough: 0.48, metal: 0.3, ns: 0.4, env: 0.45 }),
    steel: apbr("Metal009", [0.5, 4], { color: "#59606A", rough: 0.55, metal: 0.6, ns: 0.5, env: 0.4 }),
    yellow: apbr("Metal009", [1, 1], { color: "#F2B21B", rough: 0.55, metal: 0, ns: 0.25, env: 0.3 }),
    yellowDark: apbr("Metal009", [1, 1], { color: "#C98E12", rough: 0.5, metal: 0.25, ns: 0.25, env: 0.4 }),
    black: apbr("Metal009", [1, 1], { color: "#16181C", rough: 0.6, metal: 0.4, ns: 0.3, env: 0.35 }),
    wood: apbr("rough_wood", [1.2, 0.35], { color: "#D9B98A", rough: 1, ns: 1.0, env: 0.2 }),
    woodEnd: apbr("rough_wood", [0.3, 0.3], { color: "#B89060", rough: 1, ns: 1.0, env: 0.2, rot: Math.PI / 2 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#121316", roughness: 0.88 }),
    roof: new THREE.MeshStandardMaterial({ color: "#0C1422", roughness: 0.95 }),
    lampOff: new THREE.MeshStandardMaterial({ color: "#2A3038", roughness: 0.4, metalness: 0.3 }),
  };
  return M;
};
const EnvFix = ({ root: ref }) => {
  const { scene } = useThree();
  useFrame(() => {
    const env = scene.environment; if (!env) return;
    const all = [...Object.values(M || {}), ...Object.values(MM || {}).flat(), ...PM];
    for (const m of all) if (m && m.isMaterial && !m.isMeshBasicMaterial && m.envMap !== env) { m.envMap = env; m.needsUpdate = true; }
    // and every other lit material under the warehouse group (inline ones): the env at 0.2 unless the material set its own
    ref.current?.traverse((o) => { if (!o.isMesh) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!m || m.isMeshBasicMaterial || m.transparent || !("envMap" in m) || m.envMap === env || m.isSpriteMaterial) continue;
      if (m.envMapIntensity === 1) m.envMapIntensity = 0.2; m.envMap = env; m.needsUpdate = true; } });
  }, -2);
  return null;
};

// ── money: the bundle materials (a_tower's real $100 face + strap), a pallet load's visible shell as one instanced mesh ──────
let MM = null;
const moneyMats = () => {
  if (MM) return MM;
  const ls = longSideTex(), ss = shortSideTex(), ft = faceTex();
  const long = new THREE.MeshStandardMaterial({ map: ls, roughness: 0.84, envMapIntensity: 0.12 });
  const short = new THREE.MeshStandardMaterial({ map: ss, roughness: 0.86, envMapIntensity: 0.12 });
  const face = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.78, envMapIntensity: 0.14 });
  MM = { list: [short, short, face, face, long, long], core: new THREE.MeshStandardMaterial({ color: "#1E2626", roughness: 0.95 }) };
  return MM;
};
const BGEO = new THREE.BoxGeometry(BUN.w * 0.985, BUN.t * 0.95, BUN.d * 0.97);
// a load: 8 bricks; even bricks lie long-side along x (7 × 15), odd bricks along z (18 × 6) — the cross-stacking a real pallet gets
const brickGrid = (b) => (b % 2 === 0 ? { nx: 7, nz: 15, sx: BUN.w, sz: BUN.d, rot: 0 } : { nx: 18, nz: 6, sx: BUN.d, sz: BUN.w, rot: Math.PI / 2 });
export const heroSlot = { a: 9, b: 5 };                      // the top layer's bundle the film opens on (front row, middle)
const layerY = (L) => Math.floor(L / 10) * (10 * BUN.t + 0.003) + (L % 10 + 0.5) * BUN.t;
/** the hero bundle's centre in load coords (load base at y 0) */
export const heroLocal = () => { const g = brickGrid(7); return [-g.nx * g.sx / 2 + (heroSlot.a + 0.5) * g.sx, layerY(79), -g.nz * g.sz / 2 + (heroSlot.b + 0.5) * g.sz]; };
const buildLoad = (seed, skipHero) => {
  const items = [];
  for (let L = 0; L < 80; L++) {
    const g = brickGrid(Math.floor(L / 10)), top = L === 79;
    for (let a = 0; a < g.nx; a++) for (let b = 0; b < g.nz; b++) {
      const ring = a === 0 || a === g.nx - 1 || b === 0 || b === g.nz - 1;
      if (!ring && !top) continue;
      if (skipHero && top && a === heroSlot.a && b === heroSlot.b) continue;
      items.push([-g.nx * g.sx / 2 + (a + 0.5) * g.sx, layerY(L), -g.nz * g.sz / 2 + (b + 0.5) * g.sz, g.rot, L * 401 + a * 31 + b]);
    }
  }
  const m = new THREE.InstancedMesh(BGEO, moneyMats().list, items.length);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
  items.forEach(([x, y, z, r, k], n) => {
    const s = seed * 7919 + k;
    _V.set(x + (rnd(s) - 0.5) * 0.0016, y, z + (rnd(s + 7) - 0.5) * 0.0016);
    _Q.setFromEuler(_E.set(0, r + (rnd(s + 19) < 0.5 ? Math.PI : 0) + (rnd(s + 3) - 0.5) * 0.008, 0)); _M.compose(_V, _Q, _S); m.setMatrixAt(n, _M);   // bundles lie either way round, as stacked by hand
    _C.set("#C5CFDA").multiplyScalar(0.86 + rnd(s + 11) * 0.14); m.setColorAt(n, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.frustumCulled = false; m.userData.noShadow = true; m.receiveShadow = true;
  return m;
};
// the wood pallet (block pallet, 1.2 × 1.0: seven deck boards, three stringer boards, nine blocks, three bottom boards)
const palletGeo = (() => {
  let G = null;
  return () => (G ??= {
    top: new RoundedBoxGeometry(PAL.w, 0.022, 0.1, 2, 0.004), cross: new RoundedBoxGeometry(0.1, 0.022, PAL.d, 2, 0.004),
    block: new RoundedBoxGeometry(0.145, 0.078, 0.1, 2, 0.006), bottom: new RoundedBoxGeometry(PAL.w, 0.022, 0.1, 2, 0.004),
  });
})();
export const Pallet = () => {
  const m = mats(), G = palletGeo(), out = [];
  for (let k = 0; k < 7; k++) out.push(<mesh key={"t" + k} geometry={G.top} material={m.wood} position={[0, 0.133, -PAL.d / 2 + 0.05 + k * ((PAL.d - 0.1) / 6)]} rotation={[0, 0, (rnd(k + 3) - 0.5) * 0.004]} />);
  [-1, 0, 1].forEach((i) => out.push(<mesh key={"c" + i} geometry={G.cross} material={m.wood} position={[i * (PAL.w / 2 - 0.05), 0.111, 0]} />));
  [-1, 0, 1].forEach((i) => [-1, 0, 1].forEach((j) => out.push(<mesh key={"b" + i + j} geometry={G.block} material={m.woodEnd} position={[i * (PAL.w / 2 - 0.0725), 0.061, j * (PAL.d / 2 - 0.05)]} />)));
  [-1, 0, 1].forEach((j) => out.push(<mesh key={"u" + j} geometry={G.bottom} material={m.wood} position={[0, 0.011, j * (PAL.d / 2 - 0.05)]} />));
  return <group>{out}</group>;
};
// the stretch film round a load: a faint glossy shell with crinkles (one transparent surface per load, never two overlapping in a pallet)
const wrapNormal = () => canvasTex("a46_wrapnorm", 512, 512, (c, w, h) => {
  c.fillStyle = "rgb(128,128,255)"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 180; i++) {
    const x = rnd(i * 3.3) * w, a = 0.1 + rnd(i * 5.1) * 0.35, wd = 2 + rnd(i * 7.9) * 10;
    c.fillStyle = `rgba(${rnd(i) < 0.5 ? 90 : 170},128,255,${a})`; c.fillRect(x, 0, wd, h);
  }
  for (let i = 0; i < 40; i++) { const y = rnd(i * 9.1) * h; c.fillStyle = `rgba(128,${rnd(i + 2) < 0.5 ? 100 : 156},255,0.25)`; c.fillRect(0, y, w, 3 + rnd(i) * 8); }
});
let WRAP = null;
const wrapMat = () => (WRAP ??= (() => { const t = wrapNormal(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.repeat.set(2, 1);
  return new THREE.MeshPhysicalMaterial({ color: "#DCE7F5", transparent: true, opacity: 0.16, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, normalMap: t, normalScale: new THREE.Vector2(0.6, 0.6), depthWrite: false, envMapIntensity: 1.2 }); })());
/** one pallet with its load and film (base at y 0). hero: leave the opening bundle out of the instancing (HeroBundle draws it) */
export const CashUnit = ({ seed = 1, hero = false, wrap = true }) => {
  const inst = useMemo(() => buildLoad(seed, hero), [seed, hero]);
  const core = useMemo(() => new THREE.BoxGeometry(1.06, LOADH - 0.03, 0.9), []);
  const film = useMemo(() => new THREE.BoxGeometry(PAL.w + 0.024, LOADH + 0.05, PAL.d + 0.024), []);
  return (
    <group>
      <Pallet />
      <group position={[0, PAL.h + 0.001, 0]}>
        <primitive object={inst} />
        <mesh geometry={core} material={moneyMats().core} position={[0, (LOADH - 0.03) / 2, 0]} />
        {wrap && <mesh geometry={film} material={wrapMat()} position={[0, (LOADH + 0.05) / 2 - 0.035, 0]} renderOrder={2} userData={ns} />}
      </group>
    </group>
  );
};

// ── the hero bundle (opening close-up): a crisp top face — the $100 scan with the mustard ABA strap printed $10,000 ──────────
//   the bundle lies with its long side along z (the odd brick's layout), so the strap crosses the frame and its type reads level
const heroCanvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
const HERO = { tex: null, ready: false };
const drawHero = (img) => {
  const c = heroCanvas; c.width = 1300; c.height = 3072;   // x = the bundle's width (66 mm), y = its length (156 mm), far end at the top
  const g = c.getContext("2d"), w = c.width, h = c.height;
  g.fillStyle = "#E4E8DF"; g.fillRect(0, 0, w, h);
  // the note, turned to run along the length (portrait on the left at the far end)
  g.save(); g.translate(w / 2, h / 2); g.rotate(-Math.PI / 2); g.imageSmoothingQuality = "high";
  try { g.drawImage(img, -h / 2, -w / 2, h, w); } catch (e) {}
  g.restore();
  // fine intaglio texture and paper fibre over the scan (a 2.8× magnified note must not read as a blurry photo)
  for (let i = 0; i < 26000; i++) { const x = rnd(i * 1.3) * w, y = rnd(i * 2.9 + 1) * h; g.fillStyle = `rgba(${rnd(i + 5) < 0.5 ? "30,50,40" : "255,255,250"},${0.04 + rnd(i + 7) * 0.05})`; g.fillRect(x, y, 1 + rnd(i + 2) * 2, 1); }
  g.strokeStyle = "rgba(20,45,35,0.05)"; g.lineWidth = 1;
  for (let y = 0; y < h; y += 5) { g.beginPath(); g.moveTo(0, y + 2 * Math.sin(y / 37)); g.lineTo(w, y + 2 * Math.sin(y / 37 + 2)); g.stroke(); }
  // the strap: a band across the middle of the length (38 mm of 156 → 24 %)
  const sh = h * 0.245, sy = (h - sh) / 2;
  const gr = g.createLinearGradient(0, sy, 0, sy + sh); gr.addColorStop(0, STRAP.c0); gr.addColorStop(0.5, STRAP.c1); gr.addColorStop(1, STRAP.c0);
  g.fillStyle = gr; g.fillRect(0, sy, w, sh);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,250,230" : "90,60,10"},${rnd(i + 1) * 0.08})`; g.fillRect(rnd(i + 3) * w, sy + rnd(i + 9) * sh, 1 + rnd(i + 4) * 6, 1); }
  g.fillStyle = "rgba(255,250,232,0.8)"; g.fillRect(0, sy + 18, w, 7); g.fillRect(0, sy + sh - 25, w, 7);
  g.fillStyle = "rgba(60,40,5,0.35)"; g.fillRect(0, sy, w, 4); g.fillRect(0, sy + sh - 4, w, 4);
  g.fillStyle = STRAP.ink; g.textAlign = "center"; g.textBaseline = "alphabetic";
  let fpx = Math.round(sh * 0.5); g.font = `400 ${fpx}px ${FIGURE}`; if ("letterSpacing" in g) g.letterSpacing = "6px";
  const fw = g.measureText("$10,000").width; if (fw > w * 0.9) { fpx = Math.floor(fpx * (w * 0.9) / fw); g.font = `400 ${fpx}px ${FIGURE}`; }
  g.fillText("$10,000", w / 2, sy + sh * 0.62); if ("letterSpacing" in g) g.letterSpacing = "0px";
  g.font = `700 ${Math.round(sh * 0.085)}px ${BODY}`; if ("letterSpacing" in g) g.letterSpacing = "8px";
  g.fillText("TEN THOUSAND DOLLARS", w / 2, sy + sh * 0.8); if ("letterSpacing" in g) g.letterSpacing = "0px";
};
if (heroCanvas) {
  const img = new Image();
  const hd = delayRender("a46 hero bill");
  const done = () => FONTS_READY.then(() => { drawHero(img); HERO.ready = true; if (HERO.tex) { HERO.tex.image = heroCanvas; HERO.tex.needsUpdate = true; } continueRender(hd); });
  img.onload = done; img.onerror = done; img.src = aud("bill100.png");
}
const heroTex = () => {
  if (!HERO.tex) { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; if (HERO.ready) { t.image = heroCanvas; t.needsUpdate = true; } HERO.tex = t; }
  return HERO.tex;
};
export const HeroBundle = ({ position }) => {
  const mm = moneyMats();
  const g = useMemo(() => ({ body: new THREE.BoxGeometry(BUN.d * 0.97, BUN.t * 0.95, BUN.w * 0.985), top: new THREE.PlaneGeometry(BUN.d * 0.97, BUN.w * 0.985) }), []);
  const top = useMemo(() => new THREE.MeshStandardMaterial({ map: heroTex(), roughness: 0.74, envMapIntensity: 0.4 }), []);
  const hide = useMemo(() => new THREE.MeshBasicMaterial({ visible: false }), []);
  const side = mm.list[4], end = mm.list[0];
  // body faces: +x/−x the long sides (with the strap), +y hidden (the crisp plane is the top), −y face, +z/−z the short ends
  const strapSide = useMemo(() => new THREE.MeshStandardMaterial({ color: STRAP.c0, roughness: 0.7 }), []);
  return (
    <group position={position}>
      <mesh geometry={g.body} material={[side, side, hide, mm.list[2], end, end]} />
      <mesh geometry={g.top} material={top} rotation-x={-Math.PI / 2} position={[0, BUN.t * 0.475 + 0.0004, 0]} />
      {/* the strap's wrap down the two long sides (2 mm proud) */}
      {[-1, 1].map((s) => <mesh key={s} position={[s * (BUN.d * 0.485 + 0.0011), 0, 0]} material={strapSide}><boxGeometry args={[0.0012, BUN.t * 0.96, BUN.w * 0.24]} /></mesh>)}
    </group>
  );
};

// ── the placards: printed sheets taped to the film of each stack's upper load ─────────────────────────────────────────────
const placardTex = (name) => canvasTex("a46_placard_" + name, 1600, 992, (c, w, h) => {
  c.fillStyle = "#F3F1EA"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,110,90" : "255,255,255"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 1 + rnd(i + 4) * 3); }
  // a printed border
  c.strokeStyle = "#0E1E3A"; c.lineWidth = 10; c.strokeRect(46, 46, w - 92, h - 92); c.lineWidth = 3; c.strokeRect(66, 66, w - 132, h - 132);
  c.fillStyle = "#0E1E3A"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  let px = 400; c.font = `400 ${px}px ${FIGURE}`; if ("letterSpacing" in c) c.letterSpacing = `${px * 0.04}px`;
  const tw = c.measureText(name).width; px = Math.min(px * ((w - 260) / tw), 300); c.font = `400 ${px}px ${FIGURE}`; if ("letterSpacing" in c) c.letterSpacing = `${px * 0.04}px`;
  c.fillText(name, w / 2, 130 + px * 0.86);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = "#1C5FD0"; c.fillRect(150, h * 0.62, w - 300, 10);
  c.fillStyle = "#0E1E3A"; c.font = `700 70px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "16px";
  c.fillText("NET WORTH", w / 2, h * 0.62 + 110); c.font = `600 56px ${BODY}`; c.fillText("JUNE 12, 2026", w / 2, h * 0.62 + 200);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  // clear tape over the four corners
  [[0, 0], [w, 0], [0, h], [w, h]].forEach(([x, y], i) => { c.save(); c.translate(x, y); c.rotate((i % 2 ? -1 : 1) * 0.78); c.fillStyle = "rgba(235,228,200,0.55)"; c.fillRect(-90, -28, 180, 56); c.restore(); });
});
const PM = [];   // the placards' materials, under EnvFix so their envMapIntensity counts (unlit before their lamps)
export const Placard = ({ name, position }) => {
  const mat = useMemo(() => { const m = new THREE.MeshStandardMaterial({ map: placardTex(name), color: "#DAD6CC", roughness: 0.72, envMapIntensity: 0.06 }); PM.push(m); return m; }, [name]);
  return <mesh position={position} material={mat} rotation-x={-0.02}><planeGeometry args={[PLACARD.w, PLACARD.h]} /></mesh>;
};

// ── the industrial wall clock (steel case, white dial, black batons and numerals, a red sweep second hand) ─────────────────
const dialTex = () => canvasTex("a46_dial", 2048, 2048, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2;
  c.fillStyle = "#F6F6F2"; c.beginPath(); c.arc(cx, cy, R, 0, 6.283); c.fill();
  const g = c.createRadialGradient(cx, cy, R * 0.6, cx, cy, R); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.1)"); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 6.283); c.fill();
  c.fillStyle = "#111";
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * 6.283, big = i % 5 === 0, L = big ? R * 0.13 : R * 0.05, W = big ? R * 0.035 : R * 0.012;
    c.save(); c.translate(cx, cy); c.rotate(a); c.fillRect(-W / 2, -R * 0.93, W, L); c.restore();
  }
  c.font = `700 ${R * 0.2}px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle";
  for (let n = 1; n <= 12; n++) { const a = (n / 12) * 6.283; c.fillText(String(n), cx + Math.sin(a) * R * 0.66, cy - Math.cos(a) * R * 0.66 + R * 0.01); }
});
const Hand = ({ len, w, back = 0.08, color, z, angle }) => (
  <group rotation-z={-angle} position={[0, 0, z]}>
    <mesh position={[0, (len - back) / 2, 0]}><boxGeometry args={[w, len + back, 0.004]} /><meshStandardMaterial color={color} roughness={0.45} metalness={0.2} /></mesh>
  </group>
);
export const WallClock = ({ secs }) => {
  const m = mats();
  const dial = useMemo(() => new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.5, envMapIntensity: 0.4 }), []);
  // secs: seconds after 3:59:00. The minute hand steps (a real slave-clock jump, eased over 3 f) when the second hand passes 12.
  const s = ((secs % 60) + 60) % 60;
  const mStep = secs >= 60 ? smoother(Math.min(1, (secs - 60) / 0.1)) : 0;
  const mAng = ((59 + mStep) / 60) * Math.PI * 2, hAng = ((3 + (59 + mStep) / 60) / 12) * Math.PI * 2, sAng = (s / 60) * Math.PI * 2;
  const R = CLOCK.r;
  return (
    <group position={CLOCK.p}>
      <mesh rotation-x={Math.PI / 2} material={m.steel}><cylinderGeometry args={[R + 0.03, R + 0.03, 0.09, 64]} /></mesh>
      <mesh position={[0, 0, 0.046]} material={m.black}><torusGeometry args={[R + 0.012, 0.022, 12, 64]} /></mesh>
      <mesh position={[0, 0, 0.047]} material={dial}><circleGeometry args={[R - 0.005, 64]} /></mesh>
      <Hand len={R * 0.52} w={0.03} color="#0E0E0E" z={0.054} angle={hAng} />
      <Hand len={R * 0.8} w={0.022} color="#0E0E0E" z={0.061} angle={mAng} />
      <Hand len={R * 0.86} w={0.008} back={0.12} color="#C8231E" z={0.068} angle={sAng} />
      <mesh position={[0, 0, 0.072]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.016, 0.016, 0.01, 24]} /><meshStandardMaterial color="#C8231E" roughness={0.4} /></mesh>
      {/* the conduit from the column */}
      <mesh position={[0, R + 0.25, -0.02]} material={m.steel}><cylinderGeometry args={[0.012, 0.012, 0.44, 12]} /></mesh>
    </group>
  );
};

// ── the amber LED message board (a real dot-matrix: 128 × 48 lamps at 21 mm), content wiped in column by column ─────────────
const CELL = 12;
const glyphMask = (() => {
  return () => {
    // render the two lines once into a 128 × 48 grid (a lamp is on where the type covers ≥ 45 % of its cell)
    const W = BOARD.cols, H = BOARD.rows, S = 8, c = document.createElement("canvas"); c.width = W * S; c.height = H * S;
    const x = c.getContext("2d"), lines = [];
    const draw = (txt, top, capCells, font) => {
      x.clearRect(0, 0, c.width, c.height); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic";
      let px = 100; x.font = font(px); const cap = x.measureText("H").actualBoundingBoxAscent || px * 0.72; px *= (capCells * S) / cap; x.font = font(px);
      const tw = x.measureText(txt).width; if (tw > (W - 4) * S) { px *= ((W - 4) * S) / tw; x.font = font(px); }
      x.fillText(txt, (W * S) / 2, (top + capCells) * S);
      const d = x.getImageData(0, 0, c.width, c.height).data, on = new Uint8Array(W * H);
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let s = 0; for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) s += d[((j * S + v) * c.width + i * S + u) * 4 + 3]; on[j * W + i] = s / (S * S * 255) >= 0.45 ? 1 : 0; }
      return on;
    };
    lines.push(draw("ELON MUSK", 5, 13, (p) => `800 ${p}px ${BODY}`));
    lines.push(draw("$1.1 TRILLION", 24, 20, (p) => `800 ${p}px ${BODY}`));
    return lines;
  };
})();
// one texture per (line 1 columns, line 2 columns) state, quantised to 16 steps of the wipe — never redrawn when unchanged
const boardTex = (c1, c2) => canvasTex(`a46_board_${c1}_${c2}`, BOARD.cols * CELL, BOARD.rows * CELL, (c, w, h) => {
  const L = c1 + c2 > 0 ? glyphMask() : [new Uint8Array(BOARD.cols * BOARD.rows), new Uint8Array(BOARD.cols * BOARD.rows)], W = BOARD.cols;
  c.fillStyle = "#07080A"; c.fillRect(0, 0, w, h);
  for (let j = 0; j < BOARD.rows; j++) for (let i = 0; i < W; i++) {
    const on = (L[0][j * W + i] && i < c1) || (L[1][j * W + i] && i < c2);
    const x = i * CELL + CELL / 2, y = j * CELL + CELL / 2;
    if (on) {
      const g = c.createRadialGradient(x, y, 0, x, y, CELL * 0.62); g.addColorStop(0, "#FFF1C8"); g.addColorStop(0.45, "#FFB23A"); g.addColorStop(1, "rgba(255,140,20,0)");
      c.fillStyle = g; c.fillRect(x - CELL, y - CELL, CELL * 2, CELL * 2);
    } else { c.fillStyle = "#1B1A18"; c.beginPath(); c.arc(x, y, CELL * 0.32, 0, 6.283); c.fill(); }
  }
});
const boardMats = new Map();
const boardMat = (c1, c2) => { const k = c1 + "_" + c2; if (!boardMats.has(k)) boardMats.set(k, new THREE.MeshBasicMaterial({ map: boardTex(c1, c2), toneMapped: false })); return boardMats.get(k); };
export const LedBoard = ({ w1, w2 }) => {
  const m = mats();
  const q = (w) => Math.round(clamp01(w) * 16) * (BOARD.cols / 16);   // columns lit (16 steps)
  const bw = BOARD.cols * BOARD.pitch, bh = BOARD.rows * BOARD.pitch;
  return (
    <group position={BOARD.p}>
      <mesh material={m.black} geometry={bevelBox(bw + 0.12, bh + 0.12, 0.12, 0.012, 3)} />
      <mesh position={[0, 0, 0.0605]} material={boardMat(q(w1), q(w2))} userData={ns}><planeGeometry args={[bw, bh]} /></mesh>
      {/* the hanging chains and their shackles to the roof truss */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * (bw / 2 - 0.2), bh / 2 + 0.06 + 2.6, 0]} material={m.steel}><cylinderGeometry args={[0.009, 0.009, 5.2, 8]} /></mesh>
          <mesh position={[s * (bw / 2 - 0.2), bh / 2 + 0.1, 0]} material={m.steel} rotation-y={Math.PI / 2}><torusGeometry args={[0.035, 0.009, 8, 20]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ── the high-bay lamps (a finned driver housing over a round LED face) ─────────────────────────────────────────────────────
const HighBay = ({ p, on }) => {
  const m = mats();
  const face = useMemo(() => new THREE.MeshBasicMaterial({ color: "#FFF6E6", toneMapped: false }), []);
  return (
    <group position={p}>
      <mesh position={[0, 0.9, 0]} material={m.steel}><cylinderGeometry args={[0.008, 0.008, 1.8, 6]} /></mesh>
      <mesh position={[0, 0.05, 0]} material={m.black}><cylinderGeometry args={[0.12, 0.17, 0.1, 40]} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0.02 + i * 0.022, 0]} material={m.black}><torusGeometry args={[0.165 - i * 0.01, 0.006, 6, 40]} /></mesh>)}
      <mesh position={[0, -0.03, 0]} material={m.steel}><cylinderGeometry args={[0.24, 0.2, 0.05, 48]} /></mesh>
      <mesh position={[0, -0.0565, 0]} rotation-x={Math.PI / 2} material={on > 0.02 ? face : m.lampOff} userData={ns}><circleGeometry args={[0.215, 48]} /></mesh>
      {on > 0.02 && <Glow position={[0, -0.12, 0]} size={1.1} color="#FFE7C0" opacity={0.6 * on} />}
    </group>
  );
};

// ── pallet racking: blue upright frames, orange step beams, cash pallets in every bay (far pallets are simplified loads) ───────
const cashSideTex = () => canvasTex("a46_cashside", 1024, 1024, (c, w, h) => {
  // the load's aisle face: long sides of bundles (156 mm) in rows of 10.9 mm, the mustard straps in the middle of each, brick gaps
  const cols = 1.2 / 0.156, rows = 82, cw = w / cols, rh = h / rows;
  c.fillStyle = "#3A4440"; c.fillRect(0, 0, w, h);
  for (let r = 0; r < rows; r++) for (let k = 0; k < Math.ceil(cols); k++) {
    const x = k * cw + (r % 20 < 10 ? 0 : cw * 0.5) - cw * 0.5, y = r * rh;
    const t = 0.8 + rnd(r * 13 + k) * 0.2;
    c.fillStyle = `rgb(${Math.round(196 * t)},${Math.round(206 * t)},${Math.round(190 * t)})`; c.fillRect(x + 1, y + 0.6, cw - 2, rh - 1.2);
    c.fillStyle = r % 2 ? "#C49A3C" : "#B98F33"; c.fillRect(x + cw * 0.39, y + 0.6, cw * 0.22, rh - 1.2);
    if (r % 10 === 9) { c.fillStyle = "rgba(10,14,14,0.7)"; c.fillRect(0, y + rh - 1, w, 2); }
  }
});
const palletSideTex = () => canvasTex("a46_palletside", 512, 64, (c, w, h) => {
  c.fillStyle = "#1B1712"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#A78358"; c.fillRect(0, 0, w, h * 0.16); c.fillRect(0, h * 0.84, w, h * 0.16);
  [0, 0.44, 0.88].forEach((u) => { c.fillStyle = "#8F6E46"; c.fillRect(u * w, h * 0.16, w * 0.12, h * 0.68); });
});
const RackRun = ({ x, dir }) => {
  // dir: +1 the run extends toward +x from its aisle face at x, −1 toward −x. Columns, beams, braces and loads are instanced.
  const m = mats();
  const parts = useMemo(() => {
    const cols = [], beams = [], braces = [], loads = [];
    const xs = [x, x + dir * RACK.depth];
    for (let k = 0; k <= RACK.nb; k++) {
      const z = RACK.z0 - k * RACK.bay;
      for (const cx of xs) cols.push([cx, RACK.top / 2, z]);
      for (let yb = 0.5; yb < RACK.top; yb += 1.1) braces.push([x + dir * RACK.depth / 2, yb, z, 0]), braces.push([x + dir * RACK.depth / 2, yb + 0.55, z, 1]);
    }
    for (let k = 0; k < RACK.nb; k++) {
      const zc = RACK.z0 - (k + 0.5) * RACK.bay;
      RACK.levels.forEach((ly, li) => {
        if (li > 0) for (const cx of xs) beams.push([cx, ly - 0.06, zc]);
        for (const s of [-1, 1]) if (rnd(k * 17 + li * 5 + x * 3) > 0.06) loads.push([x + dir * RACK.depth / 2, ly + (li ? 0.005 : 0), zc + s * 0.66, rnd(k * 7 + li + s)]);
      });
    }
    const mk = (geo, mat, list, set) => { const im = new THREE.InstancedMesh(geo, mat, list.length); const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1); list.forEach((it, i) => { set(it, V, E); Q.setFromEuler(E); M4.compose(V, Q, S); im.setMatrixAt(i, M4); }); im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im; };
    const colGeo = new THREE.BoxGeometry(0.08, RACK.top, 0.075), beamGeo = new THREE.BoxGeometry(0.05, 0.12, RACK.bay - 0.09), braceGeo = new THREE.BoxGeometry(Math.hypot(RACK.depth, 0.55), 0.03, 0.03);
    const loadGeo = new THREE.BoxGeometry(1.0, LOADH, 1.18), palGeo = new THREE.BoxGeometry(1.0, PAL.h, 1.2);
    const cs = cashSideTex(); const loadMat = [new THREE.MeshStandardMaterial({ map: cs, roughness: 0.55, envMapIntensity: 0.15 }), new THREE.MeshStandardMaterial({ map: cs, roughness: 0.55, envMapIntensity: 0.15 }),
      new THREE.MeshStandardMaterial({ color: "#B9C4C0", roughness: 0.5 }), new THREE.MeshStandardMaterial({ color: "#2A3030", roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ map: cs, roughness: 0.55, envMapIntensity: 0.15 }), new THREE.MeshStandardMaterial({ map: cs, roughness: 0.55, envMapIntensity: 0.15 })];
    const ps = palletSideTex(); const palMat = new THREE.MeshStandardMaterial({ map: ps, roughness: 0.95 });
    return {
      cols: mk(colGeo, m.rackBlue, cols, (it, V, E) => { V.set(...it); E.set(0, 0, 0); }),
      beams: mk(beamGeo, m.beamOrange, beams, (it, V, E) => { V.set(...it); E.set(0, 0, 0); }),
      braces: mk(braceGeo, m.rackBlue, braces, (it, V, E) => { V.set(it[0], it[1], it[2]); E.set(0, 0, it[3] ? 0.48 : -0.48); }),
      loads: mk(loadGeo, loadMat, loads, (it, V, E) => { V.set(it[0], it[1] + PAL.h + LOADH / 2 + 0.002, it[2]); E.set(0, (it[3] - 0.5) * 0.03, 0); }),
      pals: mk(palGeo, palMat, loads, (it, V, E) => { V.set(it[0], it[1] + PAL.h / 2, it[2]); E.set(0, (it[3] - 0.5) * 0.03, 0); }),
      loadMat,
    };
  }, [x, dir]);
  return (<group><primitive object={parts.cols} /><primitive object={parts.beams} /><primitive object={parts.braces} /><primitive object={parts.loads} /><primitive object={parts.pals} /></group>);
};

// ── the building: floor (with saw-cut joints and painted aisle lines), block-and-cladding walls, roof trusses, I-beam columns ──
const floorMarks = () => canvasTex("a46_floormarks", 2048, 2048, (c, w, h) => {
  // a 40 × 40 m decal (transparent): yellow lane lines either side of the staging lane and the aisle, worn; saw-cut joints every 6 m
  c.clearRect(0, 0, w, h);
  const X = (m) => ((m + 20) / 40) * w, Z = (m) => ((m + 32) / 40) * h;   // x −20…20, z −32…8 (canvas top = −32)
  c.strokeStyle = "rgba(10,12,16,0.55)"; c.lineWidth = 3;
  for (let m = -18; m <= 18; m += 6) { c.beginPath(); c.moveTo(X(m), 0); c.lineTo(X(m), h); c.stroke(); }
  for (let m = -30; m <= 8; m += 6) { c.beginPath(); c.moveTo(0, Z(m)); c.lineTo(w, Z(m)); c.stroke(); }
  const lane = (x0, z0, x1, z1) => {
    for (let i = 0; i < 160; i++) {
      const t0 = i / 160, t1 = (i + 1) / 160, a = 0.55 + 0.4 * rnd(i * 3 + x0);
      c.strokeStyle = `rgba(236,190,40,${a})`; c.lineWidth = 9;
      c.beginPath(); c.moveTo(X(x0 + (x1 - x0) * t0), Z(z0 + (z1 - z0) * t0)); c.lineTo(X(x0 + (x1 - x0) * t1), Z(z0 + (z1 - z0) * t1)); c.stroke();
    }
  };
  lane(-2.95, -30, -2.95, 6); lane(2.95, -30, 2.95, 6); lane(-2.95, 5.6, 2.95, 5.6);
  // tyre marks and scuffs
  for (let i = 0; i < 70; i++) { const x = X(-2.5 + rnd(i) * 5), z = Z(-28 + rnd(i + 9) * 32); c.strokeStyle = `rgba(12,12,14,${0.05 + rnd(i + 3) * 0.08})`; c.lineWidth = 6 + rnd(i + 5) * 10; c.beginPath(); c.moveTo(x, z); c.quadraticCurveTo(x + (rnd(i + 2) - 0.5) * 120, z + 200, x + (rnd(i + 7) - 0.5) * 80, z + 420); c.stroke(); }
});
const Building = () => {
  const m = mats();
  const marks = useMemo(() => new THREE.MeshStandardMaterial({ map: floorMarks(), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), []);
  const trusses = [];
  for (let z = 4; z > -33; z -= 6) trusses.push(z);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -12]} material={m.floor} receiveShadow><planeGeometry args={[40, 50]} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, -12]} material={marks} userData={ns} renderOrder={1}><planeGeometry args={[40, 40]} /></mesh>
      {/* walls: block to 2.6 m, cladding above to the eaves (8.8 m) */}
      <mesh position={[0, 1.3, -32]} material={m.block} userData={ns}><planeGeometry args={[40, 2.6]} /></mesh>
      <mesh position={[0, 5.7, -32]} material={m.clad} userData={ns}><planeGeometry args={[40, 6.2]} /></mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 11, 1.3, -12]} rotation-y={-s * Math.PI / 2} material={m.block} userData={ns}><planeGeometry args={[50, 2.6]} /></mesh>
          <mesh position={[s * 11, 5.7, -12]} rotation-y={-s * Math.PI / 2} material={m.cladSide} userData={ns}><planeGeometry args={[50, 6.2]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 8.8, -12]} rotation-x={Math.PI / 2} material={m.roof} userData={ns}><planeGeometry args={[40, 50]} /></mesh>
      {/* the roof trusses: a bottom chord, a top chord and verticals, every 6 m */}
      {trusses.map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[0, 7.4, 0]} material={m.steel} userData={ns}><boxGeometry args={[22, 0.16, 0.12]} /></mesh>
          <mesh position={[0, 8.5, 0]} material={m.steel} userData={ns}><boxGeometry args={[22, 0.16, 0.12]} /></mesh>
          {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[-10 + i * 1.82, 7.95, 0]} rotation-z={i % 2 ? 0.6 : -0.6} material={m.steel} userData={ns}><boxGeometry args={[0.06, 1.35, 0.06]} /></mesh>)}
        </group>
      ))}
    </group>
  );
};
const IColumn = ({ p }) => {
  const m = mats();
  return (
    <group position={p}>
      <mesh position={[0, 4.4, 0.14]} material={m.steel}><boxGeometry args={[0.3, 8.8, 0.025]} /></mesh>
      <mesh position={[0, 4.4, -0.14]} material={m.steel}><boxGeometry args={[0.3, 8.8, 0.025]} /></mesh>
      <mesh position={[0, 4.4, 0]} material={m.steel}><boxGeometry args={[0.016, 8.8, 0.26]} /></mesh>
      {/* (no foot guard: it showed through the gap between the two stacks, dead centre in the settled framing) */}
    </group>
  );
};

// ── the forklift (counterbalance, LPG-yellow): chassis, counterweight, overhead guard, seat and wheel, mast, carriage, forks ─────
const Wheel = ({ p, r, w }) => {
  const m = mats();
  return (
    <group position={p} rotation-z={Math.PI / 2}>
      <mesh material={m.rubber}><cylinderGeometry args={[r, r, w, 48]} /></mesh>
      <mesh position={[0, w / 2 + 0.002, 0]} material={m.yellowDark}><cylinderGeometry args={[r * 0.55, r * 0.55, 0.01, 32]} /></mesh>
      <mesh position={[0, -w / 2 - 0.002, 0]} material={m.yellowDark}><cylinderGeometry args={[r * 0.55, r * 0.55, 0.01, 32]} /></mesh>
    </group>
  );
};
const BEACON = new THREE.MeshBasicMaterial({ color: "#FF9A1F", toneMapped: false });
export const Forklift = () => {
  const m = mats();
  const lift = 0.42;
  return (
    <group position={FORK.p} rotation-y={FORK.ry}>
      <mesh position={[0, 0.58, -0.05]} material={m.yellow} geometry={bevelBox(1.08, 0.66, 1.55, 0.05, 3)} />
      <mesh position={[0, 0.66, -0.86]} material={m.yellowDark} geometry={bevelBox(1.12, 0.82, 0.42, 0.12, 4)} />
      <mesh position={[0, 0.95, -0.15]} material={m.black} geometry={bevelBox(0.5, 0.12, 0.5, 0.04, 3)} />
      <mesh position={[0, 1.22, -0.38]} rotation-x={-0.15} material={m.black} geometry={bevelBox(0.48, 0.45, 0.1, 0.04, 3)} />
      <mesh position={[0, 1.32, 0.38]} rotation-x={-0.9} material={m.black}><torusGeometry args={[0.16, 0.018, 10, 40]} /></mesh>
      <mesh position={[0, 1.12, 0.48]} rotation-x={0.6} material={m.black}><cylinderGeometry args={[0.025, 0.03, 0.4, 12]} /></mesh>
      {/* the overhead guard */}
      {[[-0.47, 0.46], [0.47, 0.46], [-0.47, -0.62], [0.47, -0.62]].map(([x, z], i) => <mesh key={i} position={[x, 1.55, z]} rotation-x={i < 2 ? 0.08 : 0} material={m.black}><boxGeometry args={[0.06, 1.25, 0.06]} /></mesh>)}
      <mesh position={[0, 2.18, -0.08]} material={m.black}><boxGeometry args={[1.0, 0.05, 1.2]} /></mesh>
      {[-0.3, -0.1, 0.1, 0.3].map((x) => <mesh key={x} position={[x, 2.215, -0.08]} material={m.black}><boxGeometry args={[0.04, 0.02, 1.16]} /></mesh>)}
      <mesh position={[0.38, 2.24, -0.56]} material={BEACON}><cylinderGeometry args={[0.04, 0.045, 0.07, 20]} /></mesh>
      {/* the mast (two channels, crossheads), the carriage plate and the two forks; the pallet of cash on them */}
      {[-0.33, 0.33].map((x) => <mesh key={x} position={[x, 1.25, 0.82]} material={m.steel}><boxGeometry args={[0.08, 2.3, 0.12]} /></mesh>)}
      <mesh position={[0, 2.35, 0.82]} material={m.steel}><boxGeometry args={[0.74, 0.08, 0.1]} /></mesh>
      <mesh position={[0, 0.35, 0.82]} material={m.steel}><boxGeometry args={[0.74, 0.08, 0.1]} /></mesh>
      <mesh position={[0, lift + 0.32, 0.92]} material={m.black}><boxGeometry args={[0.92, 0.5, 0.04]} /></mesh>
      {[-0.28, 0.28].map((x) => (
        <group key={x} position={[x, lift, 0.96]}>
          <mesh position={[0, 0.3, 0]} material={m.black}><boxGeometry args={[0.1, 0.6, 0.045]} /></mesh>
          <mesh position={[0, 0.0, 0.55]} material={m.black}><boxGeometry args={[0.1, 0.045, 1.1]} /></mesh>
        </group>
      ))}
      <group position={[0, lift + 0.0235 - 0.022, 1.5]} rotation-y={Math.PI / 2}><CashUnit seed={9} wrap={false} /></group>
      <Wheel p={[0.47, 0.3, 0.52]} r={0.3} w={0.22} /><Wheel p={[-0.47, 0.3, 0.52]} r={0.3} w={0.22} />
      <Wheel p={[0.46, 0.24, -0.62]} r={0.24} w={0.18} /><Wheel p={[-0.46, 0.24, -0.62]} r={0.24} w={0.18} />
    </group>
  );
};

// ── the whole warehouse. on: the lighting state at story frame f (row ignitions, the two stack lamps, the board's wipes) ──────
export const Warehouse = ({ f, st }) => {
  useA46Invalidate();
  const heroP = useMemo(() => { const h = heroLocal(); return [HERO_PAL[0] + h[0], PAL.h + 0.001 + h[1], HERO_PAL[2] + h[2]]; }, []);
  const rowsOn = HB_ROWS.map((_, i) => st.row(i));
  const root = useRef(null);
  return (
    <group ref={root}>
      <EnvFix root={root} />
      <Building />
      {RUNS.map((x, i) => <RackRun key={i} x={x} dir={x < 0 ? -1 : 1} />)}
      <IColumn p={COLUMN} />
      <WallClock secs={st.secs} />
      <Forklift />
      {/* the staging lane: two double-stacked pallets of cash, their placards; the lone pallet under its work light */}
      {[STACK_A, STACK_B].map((p, i) => (
        <group key={i} position={p}>
          <CashUnit seed={11 + i * 2} />
          <group position={[0, UNIT, 0]} rotation-y={Math.PI}><CashUnit seed={12 + i * 2} /></group>
          <Placard name={i === 0 ? "FORBES" : "BLOOMBERG"} position={[0, PLACARD.y, PAL.d / 2 + 0.025]} />
        </group>
      ))}
      <group position={HERO_PAL}><CashUnit seed={5} hero /></group>
      <HeroBundle position={heroP} />
      <LedBoard w1={st.w1} w2={st.w2} />
      {/* the high-bays: rows down the aisle, then the two over the staging lane */}
      {HB_ROWS.map((z, i) => [-1.9, 1.9].map((x) => <HighBay key={z + "_" + x} p={[x, 6.6, z]} on={rowsOn[i]} />))}
      <HighBay p={[-0.7, 5.6, 1.1]} on={st.b} />
      <HighBay p={[0.7, 5.6, 1.1]} on={st.a} />
      <HighBay p={[0.6, 5.6, 3.4]} on={1} />
      {/* the light itself: one wide spot per lit row; the two stack lamps; the work light over the lone pallet; the board's amber spill */}
      {HB_ROWS.map((z, i) => <Spot key={"L" + i} position={[0, 6.5, z]} aim={[0, 0, z - 0.5]} angle={0.55} penumbra={0.8} distance={16} decay={1.5} intensity={34 * rowsOn[i]} color="#FFE9C9" />)}
      <Spot position={[-0.7, 5.5, 1.6]} aim={[-0.68, 1.6, 0.3]} angle={0.42} penumbra={0.6} distance={10} decay={1.3} intensity={30 * st.b} color="#FFE6C0" />
      <Spot position={[0.7, 5.5, 1.6]} aim={[0.68, 1.6, 0.3]} angle={0.42} penumbra={0.6} distance={10} decay={1.3} intensity={30 * st.a} color="#FFE6C0" />
      <Spot position={[HERO_PAL[0], 5.4, HERO_PAL[2] + 0.45]} aim={[HERO_PAL[0], 1.0, HERO_PAL[2]]} angle={0.2} penumbra={0.7} distance={9} decay={1.3} intensity={34} color="#FFE2B8" />
      <Spot position={[0, 6.3, 0.6]} aim={[0, 4.36, -1.4]} angle={0.3} penumbra={0.7} distance={8} decay={1.3} intensity={9 * rowsOn[0]} color="#FFEBD0" />
      <pointLight position={[0, 3.1, -0.3]} color="#FFA640" intensity={6 * Math.max(st.w1 > 0 ? 1 : 0, 0)} distance={4} decay={1.8} />
      <DustMotes f={f} position={[HERO_PAL[0], 2.6, HERO_PAL[2]]} box={[1.6, 4.4, 1.6]} n={90} size={0.012} color="#FFE3B8" opacity={0.45} seed={4} />
    </group>
  );
};
