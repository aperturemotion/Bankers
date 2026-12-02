// @ts-nocheck
// ★ V41 builder B — THE DESK (news + why). A dark walnut desk at night in an Omaha office: a green-shaded banker's lamp (the warm practical,
//   its own shadow), a leather blotter, a fountain pen, an inkstand, two leather books; behind it an empty leather chair and a window onto the
//   blue night (the city's lit windows deep in the haze). Nobody is in the room — no person, no photo, no likeness.
//   NEWS: the morning newspaper on the blotter and a neat stack of engraved BERKSHIRE HATHAWAY INC. Class A share certificates under the lamp.
//   WHY: the July 14, 2026 news release on the blotter, a pen that underlines "my children are unfortunately growing older", and three brass
//   desk name plates SUSIE · 73 / HOWARD · 71 / PETER · 68 whose ages land on their words.
//   ★ Rule 20 (Timur, 2026-12-02: "properly lit, so nice shadows"): the station key from the upper left casts crisp shadow-map shadows (its
//   shadow box fitted to the desk's subject, and DeskKeyTune trims the kit's 2-cm normal bias to 2 mm so paper-thin things still cast);
//   the lamp's warm spot casts its own shadow; soft contact shadows under every object (b_shade41); the station rim separates the desk.
//   Desk-local metres: origin on the floor under the desk's centre, the visitor's side (the camera's side) toward +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clamp01, smoother, rnd } from "./kit";
import { ShadeLayer } from "./b_shade41";
import {
  walnutTex, leatherTex, leatherBump, carpetTex, plasterTex, brassTex, nightTex,
  NEWS, newspaperTex, newsUnderTex, CERT, certEdgeTex, REL, REL_AT, releaseTex, PLATE, plateTex, ageTex, PLATE_AGE_X,
  REL_FOLD, REL_CLIP, INLAY, inlayTex, inlayMR, inlayBump,
} from "./b_tex41";
import { Room } from "./b_room41";
import { Chair } from "./b_chair41";
import { NamePlate as SharedPlate } from "./c_plate41";
import { certTex } from "./b_cert41";

export const TOP = 0.76;                 // the desk top's surface
export const BLOT = { c: [-0.02, 0.06], w: 0.86, d: 0.58, t: 0.004 };
export const PAPER_Y = TOP + BLOT.t + 0.0012;
// where things lie (desk-local x, z, yaw)
export const NP_AT = { c: [-0.2, 0.06], yaw: 0.04 };
export const CT_AT = { c: [0.235, 0.045], yaw: 0, n: 14, t: 0.00062 };
export const RL_AT = { c: [-0.01, 0.08], yaw: -0.03 };
export const LAMP_AT = [0.56, -0.27];
export const PL_AT = { z: -0.315, xs: [-0.212, 0, 0.212], yaw: [0.12, 0.04, -0.04] };
/** a point on a flat sheet lying at height y: (u across, v down the page from its top edge, which faces −z) */
export const sheetPt = (at, W, H, u, v, y) => {
  const x = (u - 0.5) * W, z = (v - 0.5) * H, c = Math.cos(at.yaw), s = Math.sin(at.yaw);
  return [at.c[0] + x * c + z * s, y, at.c[1] - x * s + z * c];
};
export const newsPt = (u, v) => sheetPt(NP_AT, NEWS.w, NEWS.h, u, v, PAPER_Y + 0.002);
export const certTopY = TOP + BLOT.t + CT_AT.n * CT_AT.t + 0.0003;
export const certPt = (u, v) => sheetPt(CT_AT, CERT.w, CERT.h, u, v, certTopY);
export const relPt = (u, v) => sheetPt(RL_AT, REL.w, REL.h, u, v, PAPER_Y);
export const relPx = (x, y) => relPt(x / REL.px[0], y / REL.px[1]);
// the plates' row (their brass faces' centres)
export const PLATE_FACE_Y = TOP + 0.03;
export const platePt = (i) => [PL_AT.xs[i], PLATE_FACE_Y, PL_AT.z + 0.03];

// ── the key's shadow, tuned for paper on a desk ────────────────────────────────────────────────────────────────────────────
// The kit's key uses normalBias 0.02 m — right for a street, but it lifts the lookup 2 cm off the blotter, so a newspaper or a 9-mm stack
// of certificates casts nothing. Only THIS station's key (its target within 6 m of the desk) gets a 2-mm normal bias.
const _v = new THREE.Vector3(), _o = new THREE.Vector3();
export const DeskKeyTune = ({ origin }) => {
  const { scene } = useThree();
  useFrame(() => {
    _o.set(origin[0], origin[1], origin[2]);
    scene.traverse((o) => {
      if (!o.isDirectionalLight || !o.castShadow || !o.target) return;
      o.target.getWorldPosition(_v);
      if (_v.distanceTo(_o) > 6) return;
      o.shadow.normalBias = 0.0022; o.shadow.bias = -0.00025; o.shadow.radius = 3;
    });
  }, -2);
  return null;
};

// ── shared materials ──────────────────────────────────────────────────────────────────────────────────────────────────────
const useM = () => useMemo(() => {
  const nb = (t, r) => { const x = t.clone(); x.source = t.source; x.repeat.set(r[0], r[1]); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.needsUpdate = true; return x; };
  return {
    walnut: new THREE.MeshPhysicalMaterial({ map: walnutTex([1, 1], 3), roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.22 }),
    walnutSide: new THREE.MeshPhysicalMaterial({ map: walnutTex([0.6, 1], 5), roughness: 0.38, clearcoat: 0.4, clearcoatRoughness: 0.3 }),
    walnutDark: new THREE.MeshStandardMaterial({ map: walnutTex([0.5, 0.5], 7), color: "#8A7060", roughness: 0.45 }),
    blotter: new THREE.MeshStandardMaterial({ map: leatherTex("blot", "#20402F", [1.6, 1.1]), bumpMap: leatherBump([3, 2]), bumpScale: 0.6, roughness: 0.62, envMapIntensity: 0.5 }),
    blotRail: new THREE.MeshStandardMaterial({ map: leatherTex("rail", "#1B2A22", [0.4, 1.4]), bumpMap: leatherBump([1, 3]), bumpScale: 0.5, roughness: 0.5 }),
    gild: new THREE.MeshStandardMaterial({ color: "#C9A55A", roughness: 0.3, metalness: 0.9 }),
    brass: new THREE.MeshStandardMaterial({ map: brassTex(), color: "#E4C17A", roughness: 0.28, metalness: 0.88 }),
    oxblood: new THREE.MeshStandardMaterial({ map: leatherTex("ox", "#4A1A16", [2, 2]), bumpMap: leatherBump([3, 3]), bumpScale: 0.8, roughness: 0.48 }),
    bookA: new THREE.MeshStandardMaterial({ map: leatherTex("bka", "#1C2E4E", [1, 1]), roughness: 0.55 }),
    bookB: new THREE.MeshStandardMaterial({ map: leatherTex("bkb", "#3B1E16", [1, 1]), roughness: 0.55 }),
    pages: new THREE.MeshStandardMaterial({ color: "#E7DFC9", roughness: 0.9 }),
    blackMetal: new THREE.MeshStandardMaterial({ color: "#16181D", roughness: 0.35, metalness: 0.6 }),
    resin: new THREE.MeshPhysicalMaterial({ color: "#0B0E14", roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#B9CCE0", roughness: 0.05, metalness: 0, transmission: 0, transparent: true, opacity: 0.45, clearcoat: 1, depthWrite: false }),
    ink: new THREE.MeshStandardMaterial({ color: "#0C1838", roughness: 0.15, metalness: 0.1 }),
    china: new THREE.MeshPhysicalMaterial({ color: "#EEF1F4", roughness: 0.2, clearcoat: 0.7 }),
    coffee: new THREE.MeshStandardMaterial({ color: "#2A160C", roughness: 0.1 }),
    carpet: new THREE.MeshStandardMaterial({ map: carpetTex([6, 6]), roughness: 0.95 }),
    plaster: new THREE.MeshStandardMaterial({ map: plasterTex([4, 2]), roughness: 0.9 }),
    panel: new THREE.MeshStandardMaterial({ map: walnutTex([2, 1], 9), color: "#9A8070", roughness: 0.42 }),
    trim: new THREE.MeshStandardMaterial({ color: "#E8EDF4", roughness: 0.5 }),
    night: new THREE.MeshBasicMaterial({ map: nightTex(), fog: false, color: "#C8D6EA" }),
    sash: new THREE.MeshStandardMaterial({ color: "#2A3446", roughness: 0.45, metalness: 0.2 }),
    paperEdge: new THREE.MeshStandardMaterial({ map: certEdgeTex(), roughness: 0.85 }),
    newsUnder: new THREE.MeshStandardMaterial({ map: newsUnderTex(), roughness: 0.9 }),
  };
}, []);
const rbox = (w, h, d, r = 0.006, s = 3) => new RoundedBoxGeometry(w, h, d, s, r);

// ── the room and the chair: REV 1 → b_room41.tsx (wainscot, window, wall) and b_chair41.tsx (the tufted leather chair) ─────────────

// ── the desk: a figured-walnut executive desk, the top with a moulded edge, two panelled pedestals and a modesty panel ──────────────
const DESK = { w: 1.9, d: 0.92 };
const Desk = ({ M }) => {
  const G = useMemo(() => ({ top: rbox(DESK.w, 0.045, DESK.d, 0.012, 4), lip: rbox(DESK.w - 0.04, 0.03, DESK.d - 0.04, 0.008, 3), ped: rbox(0.46, 0.66, 0.86, 0.01, 3), panel: rbox(0.36, 0.24, 0.02, 0.006, 3), modesty: rbox(0.96, 0.5, 0.03, 0.006, 3) }), []);
  return (
    <group>
      <mesh geometry={G.top} material={M.walnut} position={[0, TOP - 0.0225, 0]} />
      <mesh geometry={G.lip} material={M.walnutSide} position={[0, TOP - 0.06, 0]} />
      {[-0.7, 0.7].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh geometry={G.ped} material={M.walnutSide} position={[0, 0.375, 0]} />
          {/* raised panels on the visitor side, a brass escutcheon on each */}
          {[0.22, 0.52].map((y, j) => <mesh key={j} geometry={G.panel} material={M.walnut} position={[0, y, 0.435]} />)}
          <mesh material={M.walnutDark} position={[0, 0.025, 0]}><boxGeometry args={[0.44, 0.05, 0.84]} /></mesh>
        </group>
      ))}
      <mesh geometry={G.modesty} material={M.walnutSide} position={[0, 0.43, 0.3]} />
      <ShadeLayer build={(s) => {
        s.floor("rect", [0, 0.004, 0], DESK.w + 0.12, DESK.d + 0.12, 0, 0.6);
        s.edge([0, TOP - 0.083, 0.43], [1, 0, 0], [0, -1, 0], DESK.w - 0.1, 0.1, 0.35);   // the shade under the top's overhang on the front
      }} />
    </group>
  );
};

// ── the blotter: REV 1 — ONE continuous green leather inlay, its gilt tooling in the texture (b_tex41 inlayTex): no rails, no strips,
//    no seam, nothing stacked or coplanar (Timur, 46 s: "there's a division between the green layers … so it's one full layer") ────────
const Blotter = () => {
  const g = useMemo(() => rbox(INLAY.w, BLOT.t, INLAY.d, 0.0018, 3), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: inlayTex(), metalnessMap: inlayMR(), roughnessMap: inlayMR(), metalness: 1, roughness: 1,
    bumpMap: inlayBump(), bumpScale: 0.55, envMapIntensity: 0.55 }), []);
  return <mesh geometry={g} material={mat} position={[BLOT.c[0], TOP + BLOT.t / 2, BLOT.c[1]]} />;
};

// ── the banker's lamp: brass base and stem, the green cased-glass shade (warm lining), the warm spot that casts its own shadow ──────
export const BankersLamp = ({ aim, k = 1 }) => {
  const m = useMemo(() => ({
    brass: new THREE.MeshStandardMaterial({ color: "#C8A050", roughness: 0.24, metalness: 0.92 }),
    shade: new THREE.MeshPhysicalMaterial({ color: "#13532D", roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.06, emissive: "#1E7A40", emissiveIntensity: 0.28 }),
    lining: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.78, 0.48), side: THREE.BackSide }),
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.5, 0.9) }),
  }), []);
  const H = 0.36, X = LAMP_AT[0], Z = LAMP_AT[1];
  const tgt = useMemo(() => new THREE.Object3D(), []);
  tgt.position.set(aim[0], aim[1], aim[2]);
  return (
    <group>
      <group position={[X, TOP, Z]}>
        <mesh material={m.brass} position={[0, 0.011, 0]} scale={[1.35, 1, 1]}><cylinderGeometry args={[0.075, 0.084, 0.022, 48]} /></mesh>
        <mesh material={m.brass} position={[0, 0.03, 0]} scale={[1.35, 1, 1]}><sphereGeometry args={[0.06, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={m.brass} position={[0, 0.2, 0]}><cylinderGeometry args={[0.008, 0.01, 0.34, 20]} /></mesh>
        <mesh material={m.brass} position={[0, 0.072, 0]}><torusGeometry args={[0.016, 0.004, 10, 24]} /></mesh>
        {/* the harp to the shade's ends */}
        <mesh material={m.brass} position={[0, H + 0.02, 0.0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.0055, 0.0055, 0.24, 12]} /></mesh>
        <group position={[0, H - 0.005, 0.045]} rotation={[0.22, 0, 0]}>
          <mesh material={m.shade} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.075, 0.075, 0.30, 56, 1, true, 0, Math.PI]} /></mesh>
          <mesh material={m.lining} rotation={[0, 0, Math.PI / 2]} userData={{ noShadow: true }}><cylinderGeometry args={[0.071, 0.071, 0.292, 56, 1, true, 0, Math.PI]} /></mesh>
          {[-0.151, 0.151].map((x, i) => <mesh key={i} material={m.brass} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.077, 0.077, 0.005, 56, 1, false, 0, Math.PI]} /></mesh>)}
          {[-0.151, 0.151].map((x, i) => <mesh key={i} material={m.brass} position={[x, 0, 0]}><boxGeometry args={[0.005, 0.004, 0.156]} /></mesh>)}
          <mesh material={m.bulb} rotation={[0, 0, Math.PI / 2]} position={[0, -0.018, 0]} userData={{ noShadow: true }}><cylinderGeometry args={[0.013, 0.013, 0.17, 16]} /></mesh>
          {/* the pull chain */}
          <mesh material={m.brass} position={[0.06, -0.06, 0.04]}><cylinderGeometry args={[0.0011, 0.0011, 0.06, 6]} /></mesh>
          <mesh material={m.brass} position={[0.06, -0.093, 0.04]}><sphereGeometry args={[0.005, 12, 8]} /></mesh>
        </group>
      </group>
      <primitive object={tgt} />
      <spotLight position={[X, TOP + H - 0.04, Z + 0.05]} target={tgt} angle={0.95} penumbra={0.75} intensity={3.6 * k} distance={2.6} decay={2} color="#FFC890"
        castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0005} shadow-normalBias={0.002} shadow-camera-near={0.03} shadow-camera-far={2.6} />
      <pointLight position={[X, TOP + H + 0.06, Z]} intensity={0.25 * k} distance={0.9} decay={2} color="#FFD7A0" />
    </group>
  );
};

// ── the fountain pen (black resin, gold bands and nib); local: the nib's tip at the origin, the barrel along +y ──────────────────
const Pen = ({ M, pos, quat }) => (
  <group position={pos} quaternion={quat}>
    <mesh material={M.gild} position={[0, 0.006, 0]}><coneGeometry args={[0.0042, 0.013, 20, 1]} /></mesh>
    <mesh material={M.resin} position={[0, 0.024, 0]}><cylinderGeometry args={[0.0052, 0.0045, 0.024, 24]} /></mesh>
    <mesh material={M.gild} position={[0, 0.0365, 0]}><cylinderGeometry args={[0.0057, 0.0057, 0.0025, 24]} /></mesh>
    <mesh material={M.resin} position={[0, 0.082, 0]}><cylinderGeometry args={[0.0062, 0.0056, 0.088, 24]} /></mesh>
    <mesh material={M.resin} position={[0, 0.128, 0]}><sphereGeometry args={[0.0062, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    {/* the posted cap's band and clip */}
    <mesh material={M.gild} position={[0, 0.112, 0]}><cylinderGeometry args={[0.0066, 0.0066, 0.004, 24]} /></mesh>
    <mesh material={M.gild} position={[0, 0.1, 0.0068]}><boxGeometry args={[0.0022, 0.04, 0.0014]} /></mesh>
  </group>
);
const _Y = new THREE.Vector3(0, 1, 0);
const penQuat = (dir) => new THREE.Quaternion().setFromUnitVectors(_Y, new THREE.Vector3(...dir).normalize());

// ── a flat sheet with a slight life (corners lift, an optional fold ridge): a subdivided plane, shadow from both sides ───────────────
const sheetGeo = (W, H, { ridge = 0, lift = 0.0015, nx = 24, ny = 32 } = {}) => {
  const g = new THREE.PlaneGeometry(W, H, nx, ny); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) / W + 0.5, v = p.getZ(i) / H + 0.5;
    const corner = Math.pow(Math.max(0, Math.abs(u - 0.5) - 0.3) / 0.2, 2) * Math.pow(Math.max(0, Math.abs(v - 0.5) - 0.25) / 0.25, 1.5);
    p.setY(i, lift * corner * 2 + ridge * Math.exp(-Math.pow((v - 0.5) / 0.035, 2)));
  }
  g.computeVertexNormals();
  return g;
};
const paperMat = (map, rough = 0.86) => new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: 0, shadowSide: THREE.DoubleSide, envMapIntensity: 0.35 });

// ── NEWS: the newspaper ─────────────────────────────────────────────────────────────────────────────────────────────────────
const Newspaper = ({ M }) => {
  const g = useMemo(() => sheetGeo(NEWS.w, NEWS.h, { ridge: 0.0035, lift: 0.002, nx: 30, ny: 56 }), []);
  const mat = useMemo(() => paperMat(newspaperTex(), 0.9), []);
  return (
    <group position={[NP_AT.c[0], PAPER_Y, NP_AT.c[1]]} rotation={[0, NP_AT.yaw, 0]}>
      {/* the sections under the front page: their edges show (a few mm of newsprint) */}
      <mesh material={M.newsUnder} position={[0.003, 0.0011, 0.002]} geometry={useMemo(() => rbox(NEWS.w - 0.002, 0.0022, NEWS.h - 0.003, 0.0008, 1), [])} />
      <mesh geometry={g} material={mat} position={[0, 0.0024, 0]} />
    </group>
  );
};
// ── NEWS: the certificate stack (each engraved sheet its own volume, a little out of square) ─────────────────────────────────
const CertStack = ({ M }) => {
  const mats = useMemo(() => { const top = paperMat(certTex(), 0.78); return [M.paperEdge, M.paperEdge, top, M.paperEdge, M.paperEdge, M.paperEdge]; }, []);
  const geo = useMemo(() => new THREE.BoxGeometry(CERT.w, CT_AT.t * 0.92, CERT.h), []);
  return (
    <group position={[CT_AT.c[0], TOP + BLOT.t + 0.0002, CT_AT.c[1]]} rotation={[0, CT_AT.yaw, 0]}>
      {Array.from({ length: CT_AT.n }, (_, i) => {
        const top = i === CT_AT.n - 1;
        const dx = top ? 0 : (rnd(i * 3 + 1) - 0.5) * 0.004, dz = top ? 0 : (rnd(i * 5 + 2) - 0.5) * 0.004, ry = top ? 0 : (rnd(i * 7 + 3) - 0.5) * 0.02;
        return <mesh key={i} geometry={geo} material={mats} position={[dx, CT_AT.t * (i + 0.5), dz]} rotation={[0, ry, 0]} />;
      })}
    </group>
  );
};
// ── WHY: the release sheet, the underline, the name plates ─────────────────────────────────────────────────────────────────
// REV 1 (Timur, 40 s: "make the paper … a lot more detailed … the paper itself, the design of it"): the sheet is real paper — unfolded from a
// tri-fold (two soft creases, each panel bowing a little), its upper-right corner lifting off the blotter (≈ 11 mm, casting a real shadow
// plus a soft contact shade), a steel gem paper clip on its top edge (the inner loop under the sheet, the outer loop over it).
/** the sheet's height above PAPER_Y at (u across, v down) — the geometry, the clip and the underline all read it */
export const relH = (u, v) => {
  let h = 0.0004;
  const k = Math.min(2, Math.max(0, Math.floor(v * 3)));
  const v0 = k === 0 ? 0 : REL_FOLD[k - 1], v1 = k === 2 ? 1 : REL_FOLD[k];
  h += 0.0009 * Math.sin(Math.PI * Math.min(1, Math.max(0, (v - v0) / (v1 - v0))));        // each panel bows; the creases stay down
  const t = Math.max(0, (u - 0.62) / 0.38 + (0.2 - v) / 0.2 - 1);                              // the lifted upper-right corner (in view in every shot)
  h += 0.011 * t * t;
  return h;
};
export const relSurf = (u, v, dy = 0) => sheetPt(RL_AT, REL.w, REL.h, u, v, PAPER_Y + relH(u, v) + dy);
const relSheetGeo = () => {
  const W = REL.w, H = REL.h, g = new THREE.PlaneGeometry(W, H, 44, 160); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, relH(p.getX(i) / W + 0.5, p.getZ(i) / H + 0.5));
  g.computeVertexNormals();
  return g;
};
/** the gem clip: three legs and three bends (mm; x across, l along it from beyond the sheet's top edge inward), the outer loop over the sheet */
const clipGeo = () => {
  const pts = [], lay = [];   // lay: 0 under the sheet, 1 over it
  const seg = (a, b, L) => { const n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5)); for (let i = 0; i < n; i++) { const t = i / n; pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); lay.push(typeof L === "function" ? L(t) : L); } };
  const arc = (c, r, a0, a1, L) => { const n = 14; for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n; pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); lay.push(typeof L === "function" ? L(i / n) : L); } };
  seg([-1.3, 10], [-1.3, 27], 0); arc([0, 27], 1.3, Math.PI, 0, 0);
  seg([1.3, 27], [1.3, 4], 0); arc([-0.85, 4], 2.15, 0, -Math.PI, (t) => t);           // round the sheet's edge, under → over
  seg([-3.0, 4], [-3.0, 31], 1); arc([0, 31], 3.0, Math.PI, 0, 1);
  seg([3.0, 31], [3.0, 12], 1); pts.push([3.0, 12]); lay.push(1);
  const th = 0.06, R = 0.00045;
  const v3 = pts.map(([x, l], i) => {
    const xr = x * Math.cos(th) - (l - 7) * Math.sin(th), lr = x * Math.sin(th) + (l - 7) * Math.cos(th);
    const u = REL_CLIP.x / REL.px[0] + xr / 1000 / REL.w, v = lr / 1000 / REL.h;
    const top = PAPER_Y + relH(Math.min(1, Math.max(0, u)), Math.min(1, Math.max(0, v))) + 0.0006, under = PAPER_Y - 0.0006;
    const P = sheetPt(RL_AT, REL.w, REL.h, u, v, under + (top - under) * lay[i]);
    return new THREE.Vector3(...P);
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v3, false, "centripetal"), 420, R, 8, false);
};
const Release = () => {
  const g = useMemo(relSheetGeo, []);
  const mat = useMemo(() => paperMat(releaseTex(), 0.8), []);
  const clip = useMemo(clipGeo, []);
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D3D8DF", roughness: 0.2, metalness: 1 }), []);
  return (
    <group>
      <mesh geometry={g} material={mat} position={[RL_AT.c[0], PAPER_Y, RL_AT.c[1]]} rotation={[0, RL_AT.yaw, 0]} />
      <mesh geometry={clip} material={steel} />
    </group>
  );
};
// ═══ // PLATES — the current plate (builder B's V41 plate, unchanged in rev 1; the integrator replaces it with C's shared NamePlate) ═══
const NamePlate = ({ M, name, age, k, i }) => {
  const G = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(-0.035, 0); s.lineTo(0.035, 0); s.lineTo(0.006, 0.052); s.lineTo(-0.035, 0.052); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 3, curveSegments: 4 });
    g.translate(0, 0, -0.1); g.rotateY(-Math.PI / 2); g.computeVertexNormals();
    return g;
  }, []);
  const mats = useMemo(() => {
    const face = new THREE.MeshStandardMaterial({ map: plateTex(name), roughness: 0.3, metalness: 0.72, emissive: "#FFB866", emissiveIntensity: 0 });
    const edge = new THREE.MeshStandardMaterial({ color: "#C9A055", roughness: 0.28, metalness: 0.9 });
    const dec = new THREE.MeshStandardMaterial({ map: ageTex(age), transparent: true, opacity: 0, depthWrite: false, roughness: 0.3, metalness: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    return { face, edge, all: [edge, edge, edge, edge, face, edge], dec };
  }, [name, age]);
  const e = clamp01(k);
  mats.dec.opacity = smoother(e);
  mats.face.emissiveIntensity = 0.32 * Math.sin(Math.PI * Math.min(1, e * 1.0)) * (e < 1 ? 1 : 0) + 0.05 * e;
  // the sloped face: centre at (z 0.0205, y 0.026) of the profile, normal (0, 0.5, 0.866) → the brass plate 1.2 mm proud of it
  const n = [0, Math.sin(Math.atan2(0.029, 0.052)), Math.cos(Math.atan2(0.029, 0.052))];
  const tilt = -Math.atan2(0.029, 0.052);
  const pc = [0, 0.026 + n[1] * 0.0022, 0.0205 + n[2] * 0.0022];
  return (
    <group position={[PL_AT.xs[i], TOP, PL_AT.z]} rotation={[0, PL_AT.yaw[i], 0]}>
      <mesh geometry={G} material={M.walnut} />
      <group position={pc} rotation={[tilt, 0, 0]}>
        <mesh material={mats.all} geometry={useMemo(() => new THREE.BoxGeometry(PLATE.w, PLATE.h, 0.0016), [])} />
        <mesh material={mats.dec} position={[(PLATE_AGE_X - 0.5) * PLATE.w, 0, 0.0011]} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[PLATE.h * (256 / 284), PLATE.h]} /></mesh>
      </group>
      {/* the felt foot's shadow line */}
      <mesh material={M.blackMetal} position={[0, 0.0012, 0]}><boxGeometry args={[0.198, 0.0024, 0.068]} /></mesh>
    </group>
  );
};

// ── the rest of the desk's things: an inkstand, two leather books, a cup and saucer ───────────────────────────────────────────
const Dressing = ({ M }) => (
  <group>
    {/* the inkstand: a brass tray with two cut-glass wells and a pen rest */}
    <group position={[-0.66, TOP, -0.26]} rotation={[0, 0.15, 0]}>
      <mesh material={M.brass} position={[0, 0.006, 0]} geometry={useMemo(() => rbox(0.26, 0.012, 0.13, 0.004, 3), [])} />
      {[-0.06, 0.06].map((x, i) => (
        <group key={i} position={[x, 0.012, -0.015]}>
          <mesh material={M.glass} position={[0, 0.026, 0]}><cylinderGeometry args={[0.03, 0.033, 0.052, 8]} /></mesh>
          <mesh material={M.ink} position={[0, 0.02, 0]}><cylinderGeometry args={[0.024, 0.024, 0.03, 16]} /></mesh>
          <mesh material={M.brass} position={[0, 0.058, 0]}><cylinderGeometry args={[0.022, 0.024, 0.012, 24]} /></mesh>
        </group>
      ))}
      <mesh material={M.brass} position={[0, 0.02, 0.045]}><boxGeometry args={[0.22, 0.008, 0.012]} /></mesh>
    </group>
    {/* two leather-bound books, one on the other */}
    <group position={[-0.72, TOP, 0.05]} rotation={[0, -0.25, 0]}>
      <mesh material={M.pages} position={[0.004, 0.019, 0]}><boxGeometry args={[0.15, 0.034, 0.22]} /></mesh>
      <mesh material={M.bookA} position={[0, 0.002, 0]} geometry={useMemo(() => rbox(0.162, 0.004, 0.232, 0.0015, 2), [])} />
      <mesh material={M.bookA} position={[0, 0.0365, 0]} geometry={useMemo(() => rbox(0.162, 0.004, 0.232, 0.0015, 2), [])} />
      <mesh material={M.bookA} position={[-0.079, 0.019, 0]} geometry={useMemo(() => rbox(0.01, 0.038, 0.232, 0.004, 2), [])} />
      <group position={[0.01, 0.0385, 0.01]} rotation={[0, 0.3, 0]}>
        <mesh material={M.pages} position={[0.003, 0.014, 0]}><boxGeometry args={[0.13, 0.024, 0.19]} /></mesh>
        <mesh material={M.bookB} position={[0, 0.002, 0]} geometry={useMemo(() => rbox(0.14, 0.004, 0.2, 0.0015, 2), [])} />
        <mesh material={M.bookB} position={[0, 0.0265, 0]} geometry={useMemo(() => rbox(0.14, 0.004, 0.2, 0.0015, 2), [])} />
        <mesh material={M.bookB} position={[-0.068, 0.014, 0]} geometry={useMemo(() => rbox(0.01, 0.028, 0.2, 0.004, 2), [])} />
      </group>
    </group>
    {/* a cup and saucer */}
    <group position={[0.72, TOP, 0.2]}>
      <mesh material={M.china} position={[0, 0.004, 0]}><cylinderGeometry args={[0.075, 0.06, 0.008, 40]} /></mesh>
      <mesh material={M.china} position={[0, 0.042, 0]}><cylinderGeometry args={[0.044, 0.032, 0.068, 40, 1, true]} /></mesh>
      <mesh material={M.china} position={[0, 0.009, 0]}><cylinderGeometry args={[0.032, 0.03, 0.004, 32]} /></mesh>
      <mesh material={M.coffee} position={[0, 0.066, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.042, 32]} /></mesh>
      <mesh material={M.china} position={[0.05, 0.045, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.016, 0.0045, 10, 20, Math.PI]} /></mesh>
    </group>
  </group>
);

/**
 * The whole set. mode "news" | "why".
 *   news: { }    why: { ages: [k0, k1, k2] (0 → 1 each plate's age lands), pen: { pos, dir }, line: 0..1 (the underline drawn), glow: 0..1 }
 */
export const DeskSet = ({ mode, origin, ages = [0, 0, 0], pen, line = 0, glow = 0 }) => {
  const M = useM();
  const key = REL_AT.key;
  const k0 = relPx(key.x0, key.y + 17), k1 = relPx(key.x1, key.y + 17);
  return (
    <group>
      <DeskKeyTune origin={origin} />
      <Room />
      <Chair />
      <Desk M={M} />
      <Blotter />
      <Dressing M={M} />
      {mode === "news" && <Newspaper M={M} />}
      {mode === "news" && <CertStack M={M} />}
      {mode === "news" && <Pen M={M} pos={newsPt(0.86, 0.9).map((v, i) => (i === 1 ? PAPER_Y + 0.0085 : v))} quat={penQuat([Math.cos(2.5), 0.03, -Math.sin(2.5)])} />}
      {mode === "news" && <BankersLamp aim={[0.22, TOP, 0.03]} />}
      {mode === "why" && <Release />}
      {mode === "why" && <BankersLamp aim={[0.02, TOP, -0.12]} />}
      {/* ═══ // PLATES — BEGIN (integrator: swap in C's shared NamePlate from c_plate41.tsx here; keep positions/timings) ═══════════════
           plate i (SUSIE · 73, HOWARD · 71, PETER · 68): base on the desk top at [PL_AT.xs[i], TOP, PL_AT.z] desk-local (+ the station origin),
           yaw PL_AT.yaw[i]; size ≈ 0.20 w × 0.052 h × 0.07 d (wedge base), brass face PLATE.w × PLATE.h tilted back 29°; ages[i] = 0 → 1 as
           each age lands (st_why: from wAt(age word) − 3 over 9 f). */}
      {mode === "why" && ["SUSIE", "HOWARD", "PETER"].map((n, i) => <SharedPlate key={n} name={n} age={["73", "71", "68"][i]} glow={0.6 * ages[i]} position={[PL_AT.xs[i], TOP, PL_AT.z]} rotation={[0, PL_AT.yaw[i], 0]} scale={0.6} />)}   {/* rev 1: C's shared NamePlate (the boardroom's), each age lights on its word */}
      {/* ═══ // PLATES — END ═══════════════════════════════════════════════════════════════════════════════════════════════════════ */}
      {mode === "why" && pen && <Pen M={M} pos={pen.pos} quat={penQuat(pen.dir)} />}
      {mode === "why" && line > 0.002 && (() => {
        const L = Math.hypot(k1[0] - k0[0], k1[2] - k0[2]) * line, a = Math.atan2(-(k1[2] - k0[2]), k1[0] - k0[0]);
        const c = [k0[0] + Math.cos(a) * L / 2, PAPER_Y + relH(0.4, (key.y + 17) / REL.px[1]) + 0.0004, k0[2] - Math.sin(a) * L / 2];
        return <mesh material={M.ink} position={c} rotation={[0, a, 0]} userData={{ noShadow: true }}><boxGeometry args={[L, 0.0003, 0.0011]} /></mesh>;
      })()}
      {mode === "why" && glow > 0.001 && <pointLight position={[(k0[0] + k1[0]) / 2, PAPER_Y + 0.09, (k0[2] + k1[2]) / 2 + 0.01]} intensity={0.35 * glow} distance={0.3} decay={2} color="#FFE2B0" />}
      <ShadeLayer deps={[mode]} build={(s) => {
        s.floor("rect", [BLOT.c[0], TOP + 0.0006, BLOT.c[1]], BLOT.w + 0.14, BLOT.d + 0.04, 0, 0.35);
        s.floor("blob", [LAMP_AT[0], TOP + 0.0006, LAMP_AT[1]], 0.3, 0.24, 0, 0.55);
        s.floor("rect", [-0.66, TOP + 0.0006, -0.26], 0.3, 0.17, 0.15, 0.5);
        s.floor("rect", [-0.72, TOP + 0.0006, 0.05], 0.2, 0.27, -0.25, 0.5);
        s.floor("blob", [0.72, TOP + 0.0006, 0.2], 0.19, 0.19, 0, 0.45);
        if (mode === "news") {
          s.floor("rect", [CT_AT.c[0] + 0.006, TOP + BLOT.t + 0.0006, CT_AT.c[1] - 0.004], CERT.w + 0.03, CERT.h + 0.03, CT_AT.yaw, 0.55);
          s.floor("rect", [NP_AT.c[0] + 0.004, TOP + BLOT.t + 0.0006, NP_AT.c[1] - 0.002], NEWS.w + 0.02, NEWS.h + 0.02, NP_AT.yaw, 0.3);
        } else {
          s.floor("rect", [RL_AT.c[0] + 0.003, TOP + BLOT.t + 0.0006, RL_AT.c[1]], REL.w + 0.014, REL.h + 0.014, RL_AT.yaw, 0.25);
          { const q = sheetPt(RL_AT, REL.w, REL.h, 0.92, 0.06, TOP + BLOT.t + 0.0006); s.floor("blob", [q[0] + 0.008, q[1], q[2] - 0.006], 0.06, 0.045, RL_AT.yaw + 0.5, 0.35); }   // under the lifted corner
          // PLATES (contact shades) — BEGIN
          PL_AT.xs.forEach((x, i) => s.floor("rect", [x + 0.008, TOP + 0.0006, PL_AT.z - 0.012], 0.25, 0.11, PL_AT.yaw[i], 0.6));
          // PLATES (contact shades) — END
        }
      }} />
    </group>
  );
};
