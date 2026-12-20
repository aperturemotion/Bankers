// @ts-nocheck
// ★ V41 rev 1 (builder C) — THE EXECUTIVE NAME PLATE, shared: plan's SUSIE / HOWARD / PETER on the boardroom table and B's "why" desk
//   (SUSIE · 73, HOWARD · 71, PETER · 68 — the integrator wires it there).
//     <NamePlate name="SUSIE" age={73} glow={0..1} />
//   Local origin: the centre of the base's footprint on the surface it stands on (y 0); the face looks toward +z, leaning back 16°.
//   Overall 0.34 m wide × 0.11 m tall × 0.095 m deep. Built as a real desk plate:
//     · a solid ebony base with a chamfered front and a bevelled back (one extruded profile), a brushed-brass inlay strip set in its
//       chamfer (2 mm proud), four felt pads under it (it stands 2 mm off the surface);
//     · a polished brass frame (ONE bevelled extruded frame — no bars meeting at the corners) holding a brushed-brass face 3 mm behind
//       its lip, the name cut into the face and filled with black wax;
//     · `glow`: the cut letters light from behind (an emissive mask of the letters only, warm white-gold) and bloom (an additive halo of
//       the same letters, blurred, 4 mm in front of the face). glow 0 = an ordinary engraved brass plate.
//   No point lights: the plate itself glows (Timur, 2026-12-02: "delete those glows … make the name tags themselves glow").
import React, { useMemo } from "react";
import * as THREE from "three";
import { frameGeo, slabGeo, profileGeo, rbox } from "./c_geo41";
import { plateFaceTex, plateLitTex, plateHaloTex, PLATE_HALO, brushBrass } from "./c_tex41";
import { canvasTex } from "./kit";

export const PLATE = { W: 0.34, D: 0.095, BH: 0.026, FW: 0.31, FH: 0.0775, LEAN: 0.28 };   // base width/depth/height; the face's frame w/h; lean (rad)
const PAD = 0.002;

const useShared = () => useMemo(() => {
  const ebonyTex = canvasTex("c41r_ebony", 512, 128, (c, w, h) => {
    c.fillStyle = "#1A100B"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { const y = (i / 160) * h + Math.sin(i * 1.7) * 3; c.fillStyle = i % 3 ? "rgba(70,40,24,0.22)" : "rgba(0,0,0,0.35)"; c.fillRect(0, y, w, 1 + (i % 2)); }
  });
  const stripTex = canvasTex("c41r_strip", 512, 32, (c, w, h) => brushBrass(c, w, h, 7));
  return {
    ebony: new THREE.MeshStandardMaterial({ map: ebonyTex, color: "#7E6E66", roughness: 0.55, metalness: 0, envMapIntensity: 0.08 }),
    brass: new THREE.MeshStandardMaterial({ map: stripTex, color: "#F2DCA8", roughness: 0.22, metalness: 1.0, envMapIntensity: 1.2 }),
    felt: new THREE.MeshStandardMaterial({ color: "#1B2A1E", roughness: 1 }),
    base: profileGeo([[0.0475, 0], [0.0475, 0.008], [0.03, PLATE.BH], [-0.04, PLATE.BH], [-0.0475, PLATE.BH - 0.007], [-0.0475, 0]], PLATE.W, 0.0018),
    // the inlay strip lies along the chamfer (its normal = the chamfer's)
    strip: rbox(PLATE.W - 0.03, 0.006, 0.003, 0.001, 2),
    frame: frameGeo(PLATE.FW, PLATE.FH, 0.0085, 0.009, 0.0016, 0.003),
    face: slabGeo(PLATE.FW - 0.0185, PLATE.FH - 0.0185, 0.004, 0.0006, 0.001),
    back: slabGeo(PLATE.FW - 0.004, PLATE.FH - 0.004, 0.0025, 0.0008, 0.002),
    pad: new THREE.CylinderGeometry(0.008, 0.008, PAD, 20),
  };
}, []);

export const NamePlate = ({ name, age = null, glow = 0, ...rest }) => {
  const S = useShared();
  const face = useMemo(() => new THREE.MeshStandardMaterial({ map: plateFaceTex(name, age), emissiveMap: plateLitTex(name, age), emissive: new THREE.Color("#FFD9A0"), emissiveIntensity: 0, roughness: 0.3, metalness: 0.9, envMapIntensity: 1.1 }), [name, age]);
  const halo = useMemo(() => new THREE.MeshBasicMaterial({ map: plateHaloTex(name, age), color: "#FFC478", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }), [name, age]);
  const g = Math.max(0, Math.min(1, glow));
  face.emissiveIntensity = 4.2 * g;
  halo.opacity = 1.0 * g;
  // the face's lean: the frame stands in a slot 1 cm behind the chamfer's top edge, its foot 6 mm into the base
  const fy = PAD + PLATE.BH - 0.006, fz = 0.006;
  const c = Math.cos(PLATE.LEAN), s = Math.sin(PLATE.LEAN);
  const chamferA = Math.atan2(PLATE.BH - 0.008, 0.0475 - 0.03);   // the chamfer's rise angle
  return (
    <group {...rest}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <mesh key={i} geometry={S.pad} material={S.felt} position={[sx * (PLATE.W / 2 - 0.02), PAD / 2, sz * (PLATE.D / 2 - 0.016)]} />)}
      <mesh geometry={S.base} material={S.ebony} position={[0, PAD, 0]} />
      {/* the brass inlay along the chamfer, its back 1 mm sunk in, its face 2 mm proud */}
      <mesh geometry={S.strip} material={S.brass} position={[0, PAD + (0.008 + PLATE.BH) / 2 + 0.0006 * Math.cos(chamferA), (0.0475 + 0.03) / 2 + 0.0006 * Math.sin(chamferA)]} rotation-x={-(Math.PI / 2 - chamferA)} />
      {/* the face assembly: leaning back, the frame's bottom edge sunk 6 mm into the base's slot */}
      <group position={[0, fy, fz]} rotation-x={-PLATE.LEAN}>
        <group position={[0, PLATE.FH / 2, 0]}>
          <mesh geometry={S.frame} material={S.brass} />
          <mesh geometry={S.back} material={S.brass} position={[0, 0, -0.00275]} />
          {/* the face, its front 3 mm behind the frame's lip */}
          <mesh geometry={S.face} material={face} position={[0, 0, 0.0045 - 0.003 - 0.002]} />
          {/* the bloom: the lit letters' halo, 4 mm in front of the face (never drawn at glow 0) */}
          {g > 0.002 && <mesh position={[0, 0, 0.0045 + 0.004]} material={halo} renderOrder={5} userData={{ noShadow: true }}><planeGeometry args={[(PLATE.FW - 0.0185) * PLATE_HALO, (PLATE.FH - 0.0185) * PLATE_HALO]} /></mesh>}
        </group>
      </group>
    </group>
  );
};
// geometry (z along the face's normal): frame −4.5 … +4.5 mm; face slab −2.5 … +1.5 mm (3 mm behind the lip); back slab −4.0 … −1.5 mm
// (it overlaps the face's back solidly and stays 0.5 mm in front of the frame's back face — no two faces share a plane).
