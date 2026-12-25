// @ts-nocheck
// ★ V45 v5 builder H — THE ARMORED CASH TRUCK (generic: no company name or logo; "UNIT 17" stencilled on the rear header).
//   Local frame: the rear face is the plane z = 0, the body runs to −z (cab nose at z ≈ −7.2), x centred, ground y = 0.
//   A box-body armored truck as built: steel box with riveted panel seams (Poly Haven blue_metal_plate normal + roughness under a
//   pale enamel), proud rear corner posts, a header carrying three red ID lamps and the stencilled unit number, DOT red/white
//   conspicuity tape, two rear doors on three barrel hinges each, each with a small thick window and a round gun port; vertical
//   lock rods with cams and keepers top and bottom; the right door's lever handle resting in its keeper under a combination lock
//   box (the dial), a seal through the keeper; a diamond-plate step bumper, tail / turn / reverse lamps, dual rear wheels on steel
//   discs, mud flaps, chassis rails and axle; the cab with its mirrors. Inside: a diamond-plate floor with tie-down rings, steel
//   panelled walls with E-track rails, empty steel shelving both sides, cargo straps hanging, two caged dome lights, the bulkhead
//   with its pass-through window and an extinguisher.
//   Props: doorR / doorL (radians, 0 closed → open, swinging out about the hinges), handle (radians, the lever swung out),
//   cams (0..1, the rod cams turned out of their keepers), light (0..1, the interior lights), snow (bool), wet (bool), tag (bool).
import React, { useMemo } from "react";
import * as THREE from "three";
import { std } from "./kit";
import { h46Tex, pbrMat } from "./h46_tex";
import { uvBox, uvPlane, slab, rivets, line } from "./h46_geo";
import { paintTex, grimeTex, unitTex, tapeTex, dialTex, tagTex, treadTex, TAG_W, TAG_H } from "./h46_print";

// ── dimensions ───────────────────────────────────────────────────────────────────────────────────────────────────────
export const TK = { halfW: 1.22, yFloor: 1.125, yTop: 3.16, zFront: -4.7, open: { x: 0.98, y0: 1.125, y1: 2.86 } };
const DOOR = { w: 0.965, y0: 1.135, y1: 2.855, t: 0.07, zf: 0.03 };     // each leaf; its outer face at z = 0.03
const PIV = 0.99;                                                       // hinge pivot |x|, z = 0.035

// ── materials (module cache) ────────────────────────────────────────────────────────────────────────────────────────
const MC = new Map();
const M = (k, mk) => { if (!MC.has(k)) MC.set(k, mk()); return MC.get(k); };
export const tkMats = (wet) => ({
  paint: M("paint" + wet, () => { const m = new THREE.MeshStandardMaterial({ map: paintTex(), normalMap: h46Tex("blue_metal_plate", "nor_gl"), roughnessMap: h46Tex("blue_metal_plate", "rough"), roughness: wet ? 0.4 : 0.58, metalness: 0.0, envMapIntensity: wet ? 0.7 : 0.45, color: "#62748A" }); m.normalScale = new THREE.Vector2(2.6, 2.6); return m; }),
  grime: M("grime", () => new THREE.MeshStandardMaterial({ map: grimeTex(), transparent: true, depthWrite: false, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 })),
  inner: M("inner", () => { const m = pbrMat("blue_metal_plate", [1, 1], { color: "#C9D3DA", metalness: 0.12, envMapIntensity: 0.4, normalScale: 1.4 }, "inner"); return m; }),
  floor: M("floor", () => new THREE.MeshStandardMaterial({ map: h46Tex("DiamondPlate008A", "diff", [1, 1], [0, 0], "DiamondPlate008A_diff_1k.jpg"), normalMap: h46Tex("DiamondPlate008A", "nor_gl"), roughnessMap: h46Tex("DiamondPlate008A", "rough"), metalnessMap: h46Tex("DiamondPlate008A", "metal", [1, 1], [0, 0], "DiamondPlate008A_metal_1k.jpg"), metalness: 0.45, roughness: 1, color: "#D4D9DD", envMapIntensity: 0.6 })),
  black: M("black", () => pbrMat("rusty_painted_metal", [1, 1], { color: "#2A2D31", noMap: true, metalness: 0.0, envMapIntensity: 0.5, normalScale: 0.7 }, "black")),
  steel: M("steel", () => std("#C9CED3", 0.28, 1)),
  dsteel: M("dsteel", () => std("#7D848B", 0.4, 1)),
  chrome: M("chrome", () => std("#E2E6EA", 0.14, 1)),
  rubber: M("rubber", () => new THREE.MeshStandardMaterial({ color: "#141414", roughness: 0.92, metalness: 0, bumpMap: treadTex(), bumpScale: 3 })),
  rubberF: M("rubberF", () => std("#121212", 0.85, 0)),
  wheel: M("wheel", () => std("#D9DADB", 0.35, 0.8)),
  glass: M("glass", () => new THREE.MeshPhysicalMaterial({ color: "#0B1622", roughness: 0.04, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6 })),
  tape: M("tape", () => new THREE.MeshStandardMaterial({ map: tapeTex(), roughness: 0.35, metalness: 0.1, emissive: "#ffffff", emissiveMap: tapeTex(), emissiveIntensity: 0.07, polygonOffset: true, polygonOffsetFactor: -2 })),
  unit: M("unit", () => new THREE.MeshStandardMaterial({ map: unitTex(), transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 })),
  red: M("red", () => new THREE.MeshStandardMaterial({ color: "#5A0A0C", emissive: "#FF2A1E", emissiveIntensity: 1.6, roughness: 0.2 })),
  redDim: M("redDim", () => new THREE.MeshStandardMaterial({ color: "#6A0F12", emissive: "#FF2A1E", emissiveIntensity: 0.55, roughness: 0.2 })),
  amber: M("amber", () => new THREE.MeshStandardMaterial({ color: "#6A3A05", emissive: "#FFA51F", emissiveIntensity: 1.4, roughness: 0.2 })),
  clear: M("clear", () => new THREE.MeshStandardMaterial({ color: "#C9CED6", emissive: "#FFFFFF", emissiveIntensity: 0.06, roughness: 0.12 })),
  dial: M("dial", () => std("#ffffff", 0.35, 0.6, { map: dialTex() })),
  strap: M("strap", () => std("#D9A21C", 0.8, 0)),
  ext: M("ext", () => std("#B3161B", 0.35, 0.1)),
  seal: M("seal", () => std("#C21F28", 0.45, 0)),
  tag: M("tag", () => std("#ffffff", 0.72, 0, { map: tagTex() })),
  tagBack: M("tagBack", () => std("#E9E6DD", 0.8, 0)),
  snow: M("snowM", () => pbrMat("snow_02", [1, 1], { color: "#F4F8FF", normalScale: 0.8 }, "snow")),
  domeOff: M("domeOff", () => new THREE.MeshStandardMaterial({ color: "#D8DCE2", roughness: 0.3, emissive: "#EAF2FF", emissiveIntensity: 0 })),
  eTrack: M("eTrack", () => std("#9AA3AB", 0.35, 0.9)),
});

// ── one rear door leaf, built in its hinge frame (pivot at the origin; the leaf extends toward −side·x… i.e. to the centre) ─────
const DoorLeaf = ({ side, m, handle = 0, cams = 0, tag = false, snow = false }) => {
  const s = side;                                            // −1 left leaf (pivot at x = −0.99), +1 right leaf (pivot at x = +0.99)
  const w = DOOR.w, h = DOOR.y1 - DOOR.y0, cx = -s * (0.025 + w / 2), cy = (DOOR.y0 + DOOR.y1) / 2;
  const zc = DOOR.zf - DOOR.t / 2 - 0.035;                   // leaf centre z in the pivot frame (pivot z = 0.035)
  const zFace = DOOR.zf - 0.035;                             // outer face z in the pivot frame (= −0.005)
  // positions on the face, from truck-frame x (closed): X(xt) → leaf-local x
  const X = (xt) => xt - s * PIV;
  const rv = useMemo(() => {
    const p = [], ins = 0.035, x0 = cx - w / 2 + ins, x1 = cx + w / 2 - ins, y0 = DOOR.y0 + ins, y1 = DOOR.y1 - ins, z = zFace;
    p.push(...line([x0, y0, z], [x1, y0, z], 0.075), ...line([x0, y1, z], [x1, y1, z], 0.075), ...line([x0, y0, z], [x0, y1, z], 0.075), ...line([x1, y0, z], [x1, y1, z], 0.075));
    // the middle panel seam (a horizontal stiffener line)
    p.push(...line([x0, 1.8, z], [x1, 1.8, z], 0.075));
    return rivets(p, m.dsteel, 0.0075, "z");
  }, [s]);
  const winX = X(s * 0.55), rodX = X(s * 0.25);
  return (
    <group>
      {/* the leaf: painted steel, rounded edges */}
      <mesh geometry={slab(w, h, DOOR.t, 0.008)} material={m.paint} position={[cx, cy, zc]} />
      <primitive object={rv} />
      {/* stiffener strap across the middle */}
      <mesh geometry={uvBox(w - 0.03, 0.05, 0.012, 2)} material={m.paint} position={[cx, 1.8, zFace + 0.006]} />
      {/* the small thick window: a steel bezel standing proud, the dark laminated glass inside it */}
      <group position={[winX, 2.38, zFace]}>
        {[[0, 0.175, 0.3, 0.05], [0, -0.175, 0.3, 0.05], [0.125, 0, 0.05, 0.4], [-0.125, 0, 0.05, 0.4]].map(([x, y, ww, hh], i) => <mesh key={i} geometry={slab(ww, hh, 0.03, 0.006)} material={m.dsteel} position={[x, y, 0.015]} />)}
        <mesh material={m.glass} position={[0, 0, 0.008]}><planeGeometry args={[0.2, 0.3]} /></mesh>
        {[[-0.11, 0.155], [0.11, 0.155], [-0.11, -0.155], [0.11, -0.155]].map(([x, y], i) => <mesh key={i} material={m.steel} position={[x, y, 0.032]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.009, 0.009, 0.006, 6]} /></mesh>)}
      </group>
      {/* the gun port: a round steel cover on a pivot bolt, its finger tab */}
      <group position={[winX, 2.0, zFace]}>
        <mesh material={m.dsteel} position={[0, 0, 0.006]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.085, 0.085, 0.012, 48]} /></mesh>
        <mesh material={m.steel} position={[0, 0, 0.016]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.07, 0.074, 0.008, 48]} /></mesh>
        <mesh material={m.chrome} position={[0, 0.055, 0.024]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.012, 0.012, 0.012, 16]} /></mesh>
        <mesh material={m.dsteel} position={[0, -0.085, 0.02]}><boxGeometry args={[0.04, 0.03, 0.012]} /></mesh>
      </group>
      {/* the lock rod: guides, the rod (turns with the handle), its cams top and bottom */}
      <group position={[rodX, 0, zFace + 0.04]}>
        <group rotation={[0, -s * handle, 0]}>
          <mesh material={m.chrome} position={[0, cy, 0]}><cylinderGeometry args={[0.016, 0.016, h + 0.05, 20]} /></mesh>
          {[DOOR.y0 + 0.03, DOOR.y1 - 0.03].map((y, i) => <mesh key={i} material={m.dsteel} position={[s * 0.035, y, 0]}><boxGeometry args={[0.07, 0.03, 0.03]} /></mesh>)}
          {/* the lever: a forged bar from the rod toward the hinge side, rounded grip at its end */}
          <group position={[0, 1.56, 0]}>
            <mesh material={m.dsteel} position={[0, 0, 0]}><boxGeometry args={[0.06, 0.07, 0.04]} /></mesh>
            <mesh material={m.chrome} position={[s * 0.17, 0, 0.012]}><boxGeometry args={[0.3, 0.032, 0.026]} /></mesh>
            <mesh material={m.rubberF} position={[s * 0.29, 0, 0.012]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, 0.1, 20]} /></mesh>
          </group>
        </group>
        {/* rod guides (fixed to the leaf) */}
        {[1.3, 1.95, 2.55].map((y, i) => <mesh key={i} material={m.dsteel} position={[0, y, -0.02]}><boxGeometry args={[0.07, 0.04, 0.03]} /></mesh>)}
        {/* the keepers on the header and the sill (fixed to the body, drawn here at the closed pose only for the leaf's rod cam reach) */}
      </group>
      {/* the handle keeper (a U bracket the lever drops into), with the hasp eye the seal passes through */}
      <group position={[X(s * 0.52), 1.56, zFace]}>
        <mesh material={m.dsteel} position={[0, -0.035, 0.03]}><boxGeometry args={[0.07, 0.012, 0.06]} /></mesh>
        <mesh material={m.dsteel} position={[0, 0.035, 0.03]}><boxGeometry args={[0.07, 0.012, 0.06]} /></mesh>
        <mesh material={m.dsteel} position={[s * 0.04, 0, 0.012]}><boxGeometry args={[0.012, 0.082, 0.024]} /></mesh>
        <mesh material={m.dsteel} position={[0, -0.06, 0.05]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.014, 0.005, 8, 20]} /></mesh>
      </group>
      {/* the right leaf: the combination lock box above the keeper, the astragal over the centre seam */}
      {s > 0 && (
        <>
          <group position={[X(0.6), 1.79, zFace]}>
            <mesh geometry={slab(0.2, 0.2, 0.08, 0.012)} material={m.dsteel} position={[0, 0, 0.04]} />
            <mesh material={m.dial} position={[0, 0, 0.092]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.055, 0.058, 0.02, 48]} /></mesh>
            <mesh material={m.dial} position={[0, 0, 0.104]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.022, 0.024, 0.016, 32]} /></mesh>
            <mesh material={m.chrome} position={[0, 0.072, 0.083]}><boxGeometry args={[0.006, 0.018, 0.006]} /></mesh>
            {[[-0.08, 0.08], [0.08, 0.08], [-0.08, -0.08], [0.08, -0.08]].map(([x, y], i) => <mesh key={i} material={m.steel} position={[x, y, 0.082]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.008, 0.008, 0.006, 6]} /></mesh>)}
          </group>
          <mesh geometry={slab(0.07, h - 0.01, 0.016, 0.004)} material={m.paint} position={[X(0.0), cy, zFace + 0.008]} />
        </>
      )}
      {/* tape: a red/white band across the leaf's foot */}
      <mesh material={m.tape} geometry={uvPlane(w - 0.06, 0.05, 0.6)} position={[cx, 1.24, zFace + 0.0035]} />
      {/* the seal and its tag (June only): a red pull-tight strap through the keeper's eye, a moulded lock body, the card */}
      {tag && s > 0 && <SealTag m={m} x={X(0.52)} z={zFace} />}
    </group>
  );
};
// the tag hangs from the keeper eye at (x, 1.50); a tiny sway keeps it alive (pure function of nothing but its pose — it is static)
const SealTag = ({ m, x, z }) => (
  <group position={[x, 1.5, z + 0.05]}>
    <mesh material={m.seal} position={[0, -0.035, 0]}><boxGeometry args={[0.008, 0.07, 0.003]} /></mesh>
    <mesh material={m.seal} position={[0, -0.08, 0.003]}><boxGeometry args={[0.03, 0.03, 0.014]} /></mesh>
    <group position={[0.05, -0.095 - TAG_H / 2, 0.012]} rotation={[0.06, 0, 0.012]}>
      <mesh material={m.tag}><planeGeometry args={[TAG_W, TAG_H]} /></mesh>
      <mesh material={m.tagBack} position={[0, 0, -0.0012]} rotation={[0, Math.PI, 0]}><planeGeometry args={[TAG_W, TAG_H]} /></mesh>
      <mesh material={m.seal} position={[-0.05, TAG_H / 2 + 0.006, 0]}><boxGeometry args={[0.03, 0.016, 0.004]} /></mesh>
    </group>
  </group>
);

// ── wheels ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Wheel = ({ m, x, z, outer }) => (
  <group position={[x, 0.5, z]} rotation={[0, 0, -Math.PI / 2]}>
    <mesh material={m.rubber}><cylinderGeometry args={[0.5, 0.5, 0.25, 64, 1, true]} /></mesh>
    <mesh material={m.rubberF} position={[0, 0.125, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.3, 0.5, 64]} /></mesh>
    <mesh material={m.rubberF} position={[0, -0.125, 0]} rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[0.3, 0.5, 64]} /></mesh>
    {outer && (
      <group position={[0, Math.sign(x) * 0.12, 0]}>
        <mesh material={m.wheel} rotation={[Math.sign(x) > 0 ? 0 : Math.PI, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.02, 64]} /></mesh>
        <mesh material={m.dsteel} position={[0, Math.sign(x) * 0.03, 0]}><cylinderGeometry args={[0.1, 0.12, 0.06, 32]} /></mesh>
        {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} material={m.chrome} position={[Math.cos(a) * 0.15, Math.sign(x) * 0.022, Math.sin(a) * 0.15]}><cylinderGeometry args={[0.016, 0.016, 0.03, 6]} /></mesh>; })}
        {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.3; return <mesh key={i} material={m.black} position={[Math.cos(a) * 0.235, Math.sign(x) * 0.012, Math.sin(a) * 0.235]}><cylinderGeometry args={[0.035, 0.035, 0.012, 20]} /></mesh>; })}
      </group>
    )}
  </group>
);

// ── the truck ─────────────────────────────────────────────────────────────────────────────────────────────────────────
export const ArmoredTruck = ({ doorR = 0, doorL = 0, handleR = 0, handleL = 0, light = 0, snow = false, wet = false, tag = false }) => {
  const m = tkMats(wet);
  const hw = TK.halfW, zF = TK.zFront, L = -zF;
  const rearRivets = useMemo(() => {
    const p = [];
    for (const sx of [-1, 1]) { p.push(...line([sx * 1.11, 1.05, 0.012], [sx * 1.11, 3.1, 0.012], 0.075)); }
    p.push(...line([-0.95, 3.1, 0.012], [0.95, 3.1, 0.012], 0.075));
    return rivets(p, m.dsteel, 0.0075, "z");
  }, []);
  const sideRivets = useMemo(() => {
    const p = [];
    for (const sx of [-1, 1]) { const x = sx * (hw + 0.002); for (const y of [1.06, 3.0]) p.push(...line([x, y, -0.2], [x, y, zF + 0.1], 0.08)); for (let z = -0.6; z > zF; z -= 1.0) p.push(...line([x, 1.06, z], [x, 3.0, z], 0.08)); }
    return [rivets(p.filter((q) => q[0] > 0), m.dsteel, 0.0075, "x"), rivets(p.filter((q) => q[0] < 0), m.dsteel, 0.0075, "-x")];
  }, []);
  const wallMats = (sx) => (sx > 0 ? [m.paint, m.inner, m.paint, m.paint, m.paint, m.paint] : [m.inner, m.paint, m.paint, m.paint, m.paint, m.paint]);
  const lightOn = light > 0.5;
  const domeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D8DCE2", roughness: 0.3, emissive: "#EAF2FF", emissiveIntensity: 0 }), []);
  domeMat.emissiveIntensity = 2.2 * light;
  return (
    <group>
      {/* ── the box body ── */}
      {[-1, 1].map((sx) => <mesh key={sx} geometry={uvBox(0.12, 2.0, L - 0.12, 2)} material={wallMats(sx)} position={[sx * (hw - 0.06), 2.0, (zF - 0.12) / 2]} />)}
      <mesh geometry={uvBox(2 * hw + 0.03, 0.18, L - 0.06, 2)} material={[m.paint, m.paint, m.paint, m.inner, m.paint, m.paint]} position={[0, 3.07, (zF - 0.06) / 2]} />
      <mesh geometry={uvBox(2.2, 0.125, L - 0.25, 0.6)} material={[m.black, m.black, m.floor, m.black, m.black, m.black]} position={[0, 1.0625, (zF + 0.15 - 0.10) / 2 - 0.0]} />
      <mesh geometry={uvBox(2.2, 1.88, 0.15, 2)} material={[m.inner, m.inner, m.inner, m.inner, m.inner, m.paint]} position={[0, 2.055, zF + 0.075]} />
      {/* the base rail under the box */}
      <mesh geometry={uvBox(2 * hw, 0.1, L, 1)} material={m.black} position={[0, 0.95, zF / 2]} />
      {[-1, 1].map((sx) => <mesh key={"g" + sx} material={m.grime} geometry={uvPlane(L - 0.12, 0.5, 2)} position={[sx * (hw + 0.004), 1.25, (zF - 0.12) / 2]} rotation={[0, sx * Math.PI / 2, 0]} />)}
      {/* ── the rear frame: corner posts, header, sill ── */}
      {[-1, 1].map((sx) => <mesh key={"p" + sx} geometry={slab(0.255, 2.16, 0.14, 0.01)} material={m.paint} position={[sx * 1.1075, 2.07, -0.06]} />)}
      <mesh geometry={uvBox(1.96, 0.29, 0.14, 2)} material={m.paint} position={[0, 3.005, -0.06]} />
      <mesh geometry={uvBox(1.96, 0.13, 0.14, 0.6)} material={[m.black, m.black, m.floor, m.black, m.black, m.black]} position={[0, 1.065, -0.06]} />
      <primitive object={rearRivets} />
      <primitive object={sideRivets[0]} /><primitive object={sideRivets[1]} />
      {/* the stencilled unit number on the header, the three red ID lamps above it, the clearance lamps at the corners */}
      <mesh material={m.unit} position={[0, 2.95, 0.0135]}><planeGeometry args={[0.62, 0.155]} /></mesh>
      {[-0.22, 0, 0.22].map((x) => <group key={x} position={[x, 3.09, 0.012]}><mesh material={m.black} position={[0, 0, 0.004]}><boxGeometry args={[0.1, 0.05, 0.008]} /></mesh><mesh geometry={slab(0.075, 0.032, 0.022, 0.008)} material={m.red} position={[0, 0, 0.016]} /></group>)}
      {[-1, 1].map((sx) => <mesh key={"cl" + sx} geometry={slab(0.06, 0.08, 0.03, 0.01)} material={m.red} position={[sx * 1.15, 3.08, 0.03]} />)}
      {/* the conspicuity tape: down both posts, along the sill, under the roof edge */}
      {[-1, 1].map((sx) => <mesh key={"tv" + sx} material={m.tape} geometry={uvPlane(1.6, 0.05, 0.6)} position={[sx * 1.17, 1.95, 0.0135]} rotation={[0, 0, Math.PI / 2]} />)}
      <mesh material={m.tape} geometry={uvPlane(2.3, 0.05, 0.6)} position={[0, 0.955, 0.0055 + 0.002]} />
      {[-1, 1].map((sx) => <mesh key={"ts" + sx} material={m.tape} geometry={uvPlane(L - 0.3, 0.05, 0.6)} position={[sx * (hw + 0.008), 1.15, zF / 2 - 0.05]} rotation={[0, sx * Math.PI / 2, 0]} />)}
      {/* cargo lamps on the post tops, pointing down behind the truck */}
      {[-1, 1].map((sx) => <group key={"cg" + sx} position={[sx * 1.1, 2.86, 0.06]}><mesh geometry={slab(0.12, 0.07, 0.06, 0.01)} material={m.black} /><mesh material={m.clear} position={[0, -0.036, 0.0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[0.09, 0.04]} /></mesh></group>)}
      <CargoLight />
      {/* ── the doors ── */}
      <group position={[-PIV, 0, 0.035]} rotation={[0, -doorL, 0]}><DoorLeaf side={-1} m={m} handle={handleL} /></group>
      <group position={[PIV, 0, 0.035]} rotation={[0, doorR, 0]}><DoorLeaf side={1} m={m} handle={handleR} tag={tag} /></group>
      {/* the hinge knuckles and frame leaves (knuckles turn with nothing: they stay on the pivots) */}
      {[-1, 1].map((sx) => [1.35, 2.0, 2.62].map((y) => (
        <group key={sx + "h" + y} position={[sx * PIV, y, 0.035]}>
          <mesh material={m.dsteel}><cylinderGeometry args={[0.028, 0.028, 0.17, 24]} /></mesh>
          <mesh material={m.dsteel} position={[0, 0.093, 0]}><cylinderGeometry args={[0.012, 0.018, 0.016, 16]} /></mesh>
          <mesh material={m.dsteel} position={[sx * 0.075, 0, -0.018]}><boxGeometry args={[0.12, 0.13, 0.012]} /></mesh>
          {[-0.04, 0.04].map((dy) => <mesh key={dy} material={m.steel} position={[sx * 0.09, dy, -0.01]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.011, 0.011, 0.008, 12]} /></mesh>)}
        </group>
      )))}
      {/* door leaves' hinge straps (on each leaf, turning with it) */}
      {[-1, 1].map((sx) => (
        <group key={"st" + sx} position={[sx * PIV, 0, 0.035]} rotation={[0, sx > 0 ? doorR : -doorL, 0]}>
          {[1.35, 2.0, 2.62].map((y) => <mesh key={y} material={m.dsteel} position={[-sx * 0.12, y, 0.0]}><boxGeometry args={[0.2, 0.1, 0.012]} /></mesh>)}
        </group>
      ))}
      {/* the rod keepers on the header and the sill (cam catches) */}
      {[-0.25, 0.25].map((x) => [1.03, 2.93].map((y) => <mesh key={x + "k" + y} material={m.dsteel} position={[x, y, 0.045]}><boxGeometry args={[0.09, 0.05, 0.05]} /></mesh>))}
      {/* ── under the rear: the light bar, the step bumper, the underride posts ── */}
      <mesh geometry={uvBox(2.38, 0.16, 0.06, 1)} material={m.black} position={[0, 0.83, -0.02]} />
      {[-1, 1].map((sx) => (
        <group key={"lt" + sx}>
          <mesh material={m.red} position={[sx * 1.02, 0.83, 0.012]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.058, 0.058, 0.02, 40]} /></mesh>
          <mesh material={m.chrome} position={[sx * 1.02, 0.83, 0.006]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.062, 0.008, 10, 40]} /></mesh>
          <mesh material={m.amber} position={[sx * 0.86, 0.83, 0.012]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.05, 0.02, 40]} /></mesh>
          <mesh material={m.clear} position={[sx * 0.72, 0.83, 0.012]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.04, 0.04, 0.02, 40]} /></mesh>
          <mesh material={m.black} position={[sx * 0.62, 0.62, 0.05]}><boxGeometry args={[0.08, 0.3, 0.08]} /></mesh>
        </group>
      ))}
      <mesh geometry={uvBox(2.0, 0.14, 0.34, 0.6)} material={[m.black, m.black, m.floor, m.black, m.black, m.black]} position={[0, 0.48, 0.13]} />
      <mesh material={m.tape} geometry={uvPlane(1.9, 0.05, 0.6)} position={[0, 0.48, 0.3035]} />
      {snow && <mesh geometry={slab(1.96, 0.3, 0.035, 0.015)} material={m.snow} position={[0, 0.565, 0.12]} rotation={[-Math.PI / 2, 0, 0]} />}
      {/* ── chassis: rails, the rear axle and its differential, mud flaps ── */}
      {[-1, 1].map((sx) => <mesh key={"r" + sx} geometry={uvBox(0.09, 0.25, 7.0, 1)} material={m.black} position={[sx * 0.45, 0.78, -3.55]} />)}
      <mesh material={m.black} position={[0, 0.5, -1.35]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 1.7, 24]} /></mesh>
      <mesh material={m.black} position={[0, 0.5, -1.35]}><sphereGeometry args={[0.19, 32, 20]} /></mesh>
      {[-1, 1].map((sx) => <mesh key={"mf" + sx} material={m.rubberF} position={[sx * 0.85, 0.52, -0.72]}><boxGeometry args={[0.56, 0.6, 0.012]} /></mesh>)}
      {[-1, 1].map((sx) => <mesh key={"mb" + sx} material={m.dsteel} position={[sx * 0.85, 0.84, -0.72]}><boxGeometry args={[0.6, 0.04, 0.04]} /></mesh>)}
      {/* ── wheels: duals at the rear, singles at the front ── */}
      {[-1, 1].map((sx) => <React.Fragment key={"w" + sx}><Wheel m={m} x={sx * 0.72} z={-1.35} /><Wheel m={m} x={sx * 0.985} z={-1.35} outer /><Wheel m={m} x={sx * 0.98} z={-6.1} outer /></React.Fragment>)}
      {/* ── the cab (behind the box: its shoulders, mirrors on their arms) ── */}
      <mesh geometry={slab(2.24, 1.7, 2.4, 0.08)} material={m.paint} position={[0, 1.85, -5.95]} />
      <mesh geometry={slab(2.1, 0.9, 1.2, 0.08)} material={m.paint} position={[0, 1.35, -7.3]} />
      {[-1, 1].map((sx) => <mesh key={"cw" + sx} material={m.glass} position={[sx * 1.125, 2.25, -6.1]} rotation={[0, sx * Math.PI / 2, 0]}><planeGeometry args={[1.2, 0.6]} /></mesh>)}
      {[-1, 1].map((sx) => (
        <group key={"mi" + sx} position={[sx * 1.12, 2.1, -4.95]}>
          <mesh material={m.dsteel} position={[sx * 0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.015, 0.015, 0.36, 12]} /></mesh>
          <mesh geometry={slab(0.18, 0.36, 0.06, 0.02)} material={m.black} position={[sx * 0.4, 0.05, 0]} />
          <mesh material={m.glass} position={[sx * 0.4, 0.05, 0.031]}><planeGeometry args={[0.15, 0.32]} /></mesh>
        </group>
      ))}
      {/* side marker lamps (amber) and a small thick side window near the front of the box */}
      {[-1, 1].map((sx) => [-0.4, -2.4, -4.4].map((z) => <mesh key={sx + "am" + z} geometry={slab(0.035, 0.07, 0.03, 0.008)} material={m.amber} position={[sx * (hw + 0.012), 1.32, z]} rotation={[0, Math.PI / 2, 0]} />))}
      {[-1, 1].map((sx) => <group key={"sw" + sx} position={[sx * (hw + 0.006), 2.45, -3.9]} rotation={[0, sx * Math.PI / 2, 0]}><mesh geometry={slab(0.32, 0.24, 0.02, 0.006)} material={m.dsteel} /><mesh material={m.glass} position={[0, 0, 0.0115]}><planeGeometry args={[0.24, 0.16]} /></mesh></group>)}
      {/* ── on the roof: the drip rails, the escape hatch on its hinges, two vents, the radio antenna ── */}
      {[-1, 1].map((sx) => <mesh key={"dr" + sx} geometry={uvBox(0.04, 0.04, L - 0.1, 1)} material={m.dsteel} position={[sx * (hw + 0.02), TK.yTop - 0.01, (zF - 0.06) / 2]} />)}
      <group position={[0, TK.yTop, -2.6]}>
        <mesh geometry={slab(0.78, 0.78, 0.07, 0.02)} material={m.paint} position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={slab(0.66, 0.66, 0.05, 0.015)} material={m.paint} position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]} />
        {[-0.2, 0.2].map((x) => <mesh key={x} material={m.dsteel} position={[x, 0.07, 0.4]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, 0.14, 16]} /></mesh>)}
        <mesh material={m.dsteel} position={[0, 0.125, -0.25]}><boxGeometry args={[0.16, 0.03, 0.05]} /></mesh>
      </group>
      {[-1.0, -3.9].map((z) => <mesh key={"v" + z} geometry={slab(0.32, 0.32, 0.12, 0.03)} material={m.dsteel} position={[0.55, TK.yTop + 0.06, z]} rotation={[-Math.PI / 2, 0, 0]} />)}
      <mesh material={m.black} position={[-0.8, TK.yTop + 0.02, -4.2]}><cylinderGeometry args={[0.05, 0.06, 0.04, 20]} /></mesh>
      <mesh material={m.black} position={[-0.8, TK.yTop + 0.42, -4.2]}><cylinderGeometry args={[0.005, 0.008, 0.8, 8]} /></mesh>
      {/* ── the roof's snow (December) ── */}
      {snow && <mesh geometry={slab(2.42, 4.55, 0.11, 0.045)} material={m.snow} position={[0, TK.yTop + 0.04, (zF - 0.06) / 2]} rotation={[-Math.PI / 2, 0, 0]} />}
      {/* ── the interior ── */}
      <Interior m={m} domeMat={domeMat} />
      {light > 0.01 && (
        <pointLight position={[0, 2.82, -2.0]} intensity={3.2 * light} distance={6.5} decay={2} color="#E4EEFF" castShadow shadow-mapSize-width={512} shadow-mapSize-height={512} shadow-bias={-0.002} shadow-camera-near={0.05} shadow-camera-far={7} />
      )}
    </group>
  );
};

// the truck's own rear work lamps: one warm spot down onto the ground behind the doors (no shadow: the key casts the shadows)
const CargoLight = () => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 0, 2.6); return o; }, []);
  return (<><primitive object={tgt} /><spotLight position={[0, 3.0, 0.35]} target={tgt} color="#FFD9A6" intensity={14} angle={0.95} penumbra={0.75} decay={2} distance={11} /></>);
};
const Interior = ({ m, domeMat }) => {
  const zF = TK.zFront + 0.15, zR = -0.13, xi = 1.1;
  return (
    <group>
      {/* E-track rails on both walls (two rows) */}
      {[-1, 1].map((sx) => [1.62, 2.38].map((y) => (
        <group key={sx + "e" + y}>
          <mesh material={m.eTrack} position={[sx * (xi - 0.008), y, (zF + zR) / 2]}><boxGeometry args={[0.008, 0.12, -zF + zR - 0.1]} /></mesh>
          {Array.from({ length: 21 }, (_, i) => <mesh key={i} material={m.black} position={[sx * (xi - 0.0125), y, zR - 0.15 - i * 0.2]}><boxGeometry args={[0.002, 0.065, 0.11]} /></mesh>)}
        </group>
      )))}
      {/* the shelving: steel angle uprights, three empty steel shelves with front lips, both sides */}
      {[-1, 1].map((sx) => (
        <group key={"sh" + sx}>
          {[-0.95, -2.35, -3.75].map((z) => [0.71, 1.07].map((x) => <mesh key={z + "u" + x} material={m.dsteel} position={[sx * x, 2.04, z]}><boxGeometry args={[0.04, 1.82, 0.04]} /></mesh>))}
          {[1.5, 2.02, 2.54].map((y) => (
            <group key={y}>
              <mesh material={m.dsteel} position={[sx * 0.89, y, -2.35]}><boxGeometry args={[0.4, 0.022, 2.86]} /></mesh>
              <mesh material={m.steel} position={[sx * 0.69, y + 0.025, -2.35]}><boxGeometry args={[0.012, 0.07, 2.86]} /></mesh>
            </group>
          ))}
        </group>
      ))}
      {/* cargo straps hanging from the upper E-track (yellow webbing, a ratchet buckle on each) */}
      {[[-1, -0.55, 0.05], [-1, -1.55, -0.04], [1, -0.7, -0.06], [1, -3.2, 0.04]].map(([sx, z, a], i) => (
        <group key={"s" + i} position={[sx * (xi - 0.03), 2.38, z]} rotation={[a, 0, 0]}>
          <mesh material={m.strap} position={[0, -0.36, 0]}><boxGeometry args={[0.004, 0.72, 0.05]} /></mesh>
          <mesh material={m.chrome} position={[-sx * 0.01, -0.5, 0]}><boxGeometry args={[0.03, 0.12, 0.06]} /></mesh>
          <mesh material={m.dsteel} position={[0, 0, 0]}><boxGeometry args={[0.02, 0.04, 0.06]} /></mesh>
        </group>
      ))}
      {/* tie-down rings in the floor */}
      {[[-0.6, -1.0], [0.6, -1.0], [-0.6, -3.6], [0.6, -3.6]].map(([x, z], i) => <group key={"d" + i} position={[x, TK.yFloor + 0.006, z]}><mesh material={m.dsteel} rotation={[-Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.05, 0.012, 24]} /></mesh><mesh material={m.chrome} position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.035, 0.008, 10, 24]} /></mesh></group>)}
      {/* two caged dome lights on the ceiling */}
      {[-1.4, -3.3].map((z) => (
        <group key={"dl" + z} position={[0, 2.975, z]}>
          <mesh material={m.dsteel} position={[0, -0.01, 0]}><cylinderGeometry args={[0.11, 0.11, 0.02, 40]} /></mesh>
          <mesh material={domeMat} position={[0, -0.02, 0]}><sphereGeometry args={[0.085, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /></mesh>
          {[0, 1, 2, 3].map((k) => <mesh key={k} material={m.dsteel} position={[0, -0.02, 0]} rotation={[0, (k * Math.PI) / 4, 0]}><torusGeometry args={[0.095, 0.004, 6, 40, Math.PI]} /></mesh>)}
        </group>
      ))}
      {/* the bulkhead: the pass-through window to the cab (sliding steel shutter half open), an extinguisher on its bracket */}
      <group position={[0, 2.35, zF + 0.002]}>
        <mesh geometry={slab(0.5, 0.32, 0.03, 0.006)} material={m.dsteel} position={[0, 0, 0.015]} />
        <mesh material={m.glass} position={[0, 0, 0.032]}><planeGeometry args={[0.42, 0.24]} /></mesh>
        <mesh geometry={slab(0.24, 0.26, 0.012, 0.004)} material={m.steel} position={[0.1, 0, 0.042]} />
      </group>
      <group position={[0.72, 1.12 + 0.35, zF + 0.1]}>
        <mesh material={m.ext}><cylinderGeometry args={[0.075, 0.075, 0.5, 40]} /></mesh>
        <mesh material={m.ext} position={[0, 0.25, 0]}><sphereGeometry args={[0.075, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={m.black} position={[0, 0.36, 0]}><cylinderGeometry args={[0.02, 0.025, 0.08, 16]} /></mesh>
        <mesh material={m.dsteel} position={[0, 0.05, -0.08]}><boxGeometry args={[0.1, 0.04, 0.03]} /></mesh>
      </group>
    </group>
  );
};
