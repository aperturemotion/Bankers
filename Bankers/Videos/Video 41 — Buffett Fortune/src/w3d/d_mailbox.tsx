// @ts-nocheck
// ★ V40 builder D — a US curbside TUNNEL MAILBOX (the larger T2 size: ≈ 21 × 8½ × 11½ in) on a painted 4×4 post, with a working DOOR
//   (it drops open on "Jobs mailed him a check") and the mail inside. Built after V39's b_mailbox.tsx (B), not imported (that one is
//   snow-covered and solid): here the body is a real SHELL (the profile extruded with its inset as a hole), so the open mouth shows
//   the inside — the floor, the back cap, the envelope lying on the floor. The door: a plate cut to the profile, its curled lip, two
//   reinforcing ribs, U.S. MAIL / APPROVED BY THE POSTMASTER GENERAL embossed (a bump map, real text), the cast pull; the hinge pin
//   along its foot. The red flag (down), the side lettering WAYNE in stick-on hardware-store letters. Galvanised steel, a little dulled.
//   Local frame: the box floor at y = 0, the door at +z (the street side), lettering on +x; the post below (postH = floor height).
//   doorOpen 0..1 rotates the door down about its hinge (1 = lying level, its inner face up: the mail lies on it).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { SANS } from "./print_type";
import { mboxLettersTex } from "./d_tex";

export const MB2 = { L: 0.53, R: 0.108, HB: 0.18, T: 0.0016 };
const { L, R, HB, T } = MB2;
export const MB2_H = HB + R;
export const DOOR_LEN = HB + R;   // the door's length when it lies open (hinge → the top of the arch)

const spangleDraw = (bump) => (c, w, h) => {
  c.fillStyle = bump ? "#808080" : "#A6AFB9"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const cx = rnd(i * 3 + 1) * w, cy = rnd(i * 3 + 2) * h, r = 18 + rnd(i * 5) * 46, n = 5 + Math.floor(rnd(i * 7) * 4), a0 = rnd(i) * 6, v = rnd(i * 11);
    c.fillStyle = bump ? `rgba(${v < 0.5 ? "0,0,0" : "255,255,255"},0.05)` : `rgba(${v < 0.5 ? "150,160,172" : "198,206,216"},${0.25 + rnd(i * 13) * 0.3})`;
    c.beginPath(); for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * Math.PI * 2, rr = r * (0.7 + rnd(i * 17 + k) * 0.5); c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } c.fill();
  }
  for (let i = 0; i < 9000; i++) { c.fillStyle = bump ? `rgba(0,0,0,${rnd(i) * 0.04})` : `rgba(${rnd(i + 3) < 0.5 ? "90,98,108" : "220,226,232"},${rnd(i) * 0.06})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  if (bump) for (let i = 0; i < 5; i++) { const cx = rnd(i * 29 + 4) * w, cy = rnd(i * 31 + 5) * h, r = 30 + rnd(i) * 50; const g = c.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, "rgba(0,0,0,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
};
const tile = (t, s) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(s, s); return t; };
const legend = (c, w, h) => {
  c.textAlign = "center"; c.textBaseline = "middle";
  c.font = `700 74px ${SANS}`; c.fillText("U.S. MAIL", w / 2, h * 0.5);
  c.font = `700 22px ${SANS}`; c.fillText("APPROVED BY THE", w / 2, h * 0.63); c.fillText("POSTMASTER GENERAL", w / 2, h * 0.68);
};
const doorBumpTex = () => canvasTex("d_mb_doorB", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (const [blur, col] of [[6, "rgba(255,255,255,0.5)"], [0, "#FFFFFF"]]) { c.filter = blur ? `blur(${blur}px)` : "none"; c.fillStyle = col; legend(c, w, h); }
  c.filter = "none";
});
const doorTex = () => canvasTex("d_mb_door", 512, 512, (c, w, h) => { spangleDraw(false)(c, w, h); c.fillStyle = "rgba(228,234,242,0.32)"; legend(c, w, h); });
// the door's inside: plain galvanised, a little darker and cleaner (it never sees the weather)
const innerTex = () => canvasTex("d_mb_inner", 256, 256, (c, w, h) => { c.fillStyle = "#8E98A4"; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "60,66,74" : "200,206,214"},${rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); } });
const postTex = () => canvasTex("d_mb_post", 128, 512, (c, w, h) => {
  c.fillStyle = "#E4E0D6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 80; i++) { c.strokeStyle = `rgba(80,70,60,${0.03 + rnd(i) * 0.05})`; c.lineWidth = 1 + rnd(i + 1) * 2; c.beginPath(); const x = rnd(i + 2) * w; c.moveTo(x, 0); c.lineTo(x + (rnd(i + 3) - 0.5) * 8, h); c.stroke(); }
  for (let i = 0; i < 20; i++) { c.fillStyle = `rgba(120,100,80,${0.15 + rnd(i) * 0.2})`; c.fillRect(rnd(i + 4) * w, rnd(i + 5) * h, 3 + rnd(i) * 6, 2 + rnd(i + 6) * 10); }   // paint chips
  const g = c.createLinearGradient(0, h * 0.85, 0, h); g.addColorStop(0, "rgba(60,50,40,0)"); g.addColorStop(1, "rgba(60,50,40,0.5)"); c.fillStyle = g; c.fillRect(0, h * 0.85, w, h * 0.15);   // splash at the foot
});

const profilePts = (inset = 0, n = 28) => {
  const r = R - inset, pts = [[-r, inset], [r, inset], [r, HB]];
  for (let k = 1; k < n; k++) { const a = (k / n) * Math.PI; pts.push([Math.cos(a) * r, HB + Math.sin(a) * r]); }
  pts.push([-r, HB]);
  return pts;
};
const shapeOf = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const pathOf = (pts) => { const s = new THREE.Path(); [...pts].reverse().forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const tubeAlong = (pts, z, radius, closed = true) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, z)), closed, "catmullrom", 0.05), pts.length * 4, radius, 6, closed);
const archPts = (r, y0, n = 20) => Array.from({ length: n + 1 }, (_, k) => { const a = (k / n) * Math.PI; return [Math.cos(a) * r, y0 + Math.sin(a) * r]; });

export const useMailboxParts = () => useMemo(() => {
  const sp = tile(canvasTex("d_mb_galv", 512, 512, spangleDraw(false)), 5), spB = tile(canvasTex("d_mb_galvB", 512, 512, spangleDraw(true)), 5);
  spB.colorSpace = THREE.NoColorSpace;
  const galv = new THREE.MeshStandardMaterial({ color: "#A4ACB6", map: sp, bumpMap: spB, bumpScale: 0.6, roughness: 0.46, metalness: 0.62, envMapIntensity: 0.9 });
  const inside = new THREE.MeshStandardMaterial({ map: innerTex(), roughness: 0.55, metalness: 0.5, side: THREE.DoubleSide });
  inside.userData = {};
  const dB = doorBumpTex(); dB.colorSpace = THREE.NoColorSpace;
  const door = new THREE.MeshStandardMaterial({ color: "#A4ACB6", map: doorTex(), bumpMap: dB, bumpScale: 3, roughness: 0.46, metalness: 0.62, envMapIntensity: 0.9 });
  const doorIn = new THREE.MeshStandardMaterial({ color: "#9AA2AC", map: innerTex(), roughness: 0.5, metalness: 0.5 });
  const letters = new THREE.MeshStandardMaterial({ map: mboxLettersTex(), transparent: true, alphaTest: 0.05, roughness: 0.35, metalness: 0.2, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
  const post = new THREE.MeshStandardMaterial({ map: postTex(), roughness: 0.75 });
  const red = new THREE.MeshStandardMaterial({ color: "#A0301F", roughness: 0.55, metalness: 0.1 });
  const dark = new THREE.MeshStandardMaterial({ color: "#3A3E44", roughness: 0.4, metalness: 0.8 });
  // the shell: outer profile with the inset profile as a hole, extruded the box's length
  const sh = shapeOf(profilePts(0)); sh.holes.push(pathOf(profilePts(T)));
  const body = new THREE.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false, curveSegments: 1 }); body.translate(0, 0, -L / 2);
  const back = new THREE.ShapeGeometry(shapeOf(profilePts(0))); back.translate(0, 0, -L / 2 - 0.0005);
  // the cavity's lining (seen through the open mouth): the inset profile swept along the box as an open tube (no end caps), seen
  // from inside (BackSide), the inner back wall a cap at the far end
  const lining = (() => { const pts = profilePts(T + 0.0004), z0 = -L / 2 + 0.002, z1 = L / 2 - 0.001, pos = [], idx = [];
    pts.forEach(([x, y]) => { pos.push(x, y, z0, x, y, z1); });
    for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length, a = 2 * i, b = 2 * j; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    g.setAttribute("uv", new THREE.Float32BufferAttribute(pos.filter((_, k) => k % 3 !== 1).map((v) => v * 4), 2)); return g; })();
  const backIn = new THREE.ShapeGeometry(shapeOf(profilePts(T))); backIn.translate(0, 0, -L / 2 + 0.0025);
  const galvD = galv.clone(); galvD.side = THREE.DoubleSide;
  // the door (in its own frame: the hinge axis along x at the origin; closed = standing up in the xy plane, its outer face +z)
  const plate = new THREE.ShapeGeometry(shapeOf(profilePts(-0.003))); plate.translate(0, 0, 0.0021);
  { const P = plate.attributes.position, U = plate.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (P.getX(i) + R + 0.003) / (2 * R + 0.006), P.getY(i) / (HB + R + 0.003)); }
  const plateIn = new THREE.ShapeGeometry(shapeOf(profilePts(-0.003))); plateIn.rotateY(Math.PI); plateIn.translate(0, 0, 0.0003);
  const lip = tubeAlong(profilePts(-0.003), 0.0012, 0.0028);
  const ribs = mergeGeometries([0.6, 0.8].map((k) => tubeAlong(archPts(R * k, HB, 18), 0.0026, 0.0017, false)).map((g) => g.toNonIndexed()));
  const beads = mergeGeometries([1, -1].map((sd) => { const g = new THREE.CylinderGeometry(0.0026, 0.0026, L, 8); g.rotateX(Math.PI / 2); g.translate(sd * (R + 0.0008), HB, 0); return g.toNonIndexed(); }));
  const backRim = tubeAlong(profilePts(-0.0015), -L / 2 - 0.001, 0.003);
  const rivets = (() => { const list = [];
    profilePts(-0.0005, 16).forEach(([x, y]) => list.push([x * 1.02, y, -L / 2 + 0.012]));
    for (let k = 0; k < 7; k++) for (const sd of [1, -1]) list.push([sd * (R + 0.0012), 0.012, -L / 2 + 0.04 + k * (L - 0.08) / 6]);
    return mergeGeometries(list.map(([x, y, z]) => { const g = new THREE.SphereGeometry(0.0028, 6, 4); g.scale(1, 1, 0.6); g.translate(x, y, z); return g.toNonIndexed(); })); })();
  return { rivets, galv, galvD, inside, door, doorIn, letters, post, red, dark, body, back, backIn, lining, plate, plateIn, lip, ribs, beads, backRim };
}, []);

/** the mailbox: postH = the box floor's height above the ground; doorOpen 0..1; flagUp 0..1; children = the mail (box-local, floor y 0) */
export const CurbMailbox = ({ postH = 1.06, doorOpen = 0, flagUp = 0, letters = true, children = null, doorChildren = null }) => {
  const S = useMailboxParts();
  const a = doorOpen * Math.PI / 2;
  return (
    <group>
      {/* the 4×4 post, painted cream (chipped), its cap block under the box, a 2×4 brace plate */}
      <mesh position={[0, (postH - 0.06) / 2 - 0.2, -0.04]} material={S.post}><boxGeometry args={[0.089, postH - 0.06 + 0.4, 0.089]} /></mesh>
      <mesh position={[0, postH - 0.03, 0]} material={S.post}><boxGeometry args={[0.14, 0.055, L * 0.8]} /></mesh>
      {[1, -1].map((sd) => (
        <group key={sd} position={[0, postH - 0.1, sd * 0.06 - 0.04]}>
          <mesh position={[0.047, 0, 0]} material={S.galv}><boxGeometry args={[0.004, 0.13, 0.045]} /></mesh>
          <mesh position={[0.05, 0.03, 0]} rotation-z={Math.PI / 2} material={S.dark}><cylinderGeometry args={[0.007, 0.007, 0.006, 10]} /></mesh>
          <mesh position={[0.05, -0.035, 0]} rotation-z={Math.PI / 2} material={S.dark}><cylinderGeometry args={[0.007, 0.007, 0.006, 10]} /></mesh>
        </group>
      ))}
      <group position={[0, postH, 0]}>
        <mesh geometry={S.body} material={S.galv} />
        <mesh geometry={S.lining} material={S.inside} />
        <mesh geometry={S.back} material={S.galvD} />
        <mesh geometry={S.backIn} material={S.doorIn} />
        <mesh geometry={S.beads} material={S.galv} />
        <mesh geometry={S.backRim} material={S.galv} />
        {/* REV1 detail: the rivets round the back cap and along both floor seams, the door's latch catch on the crown */}
        <mesh geometry={S.rivets} material={S.dark} />
        <mesh position={[0, HB + R + 0.002, L / 2 - 0.012]} material={S.galv}><boxGeometry args={[0.03, 0.006, 0.02]} /></mesh>
        {letters && <mesh position={[R + 0.0008, HB * 0.5, -0.02]} rotation-y={Math.PI / 2} material={S.letters}><planeGeometry args={[L * 0.8, L * 0.8 * 0.25]} /></mesh>}
        {/* the red flag on the far side (down), on its riveted pivot plate */}
        <group position={[-R - 0.0015, HB * 0.62, -0.08]}>
          <mesh rotation-y={Math.PI / 2} material={S.galv}><boxGeometry args={[0.05, 0.045, 0.003]} /></mesh>
          <group rotation-x={-flagUp * Math.PI / 2}>
            <mesh position={[-0.006, -0.004, -0.1]} material={S.red}><boxGeometry args={[0.004, 0.013, 0.22]} /></mesh>
            <mesh position={[-0.006, 0.026, -0.19]} material={S.red}><boxGeometry args={[0.004, 0.07, 0.09]} /></mesh>
          </group>
          <mesh position={[-0.006, 0.0, 0.0]} rotation-z={Math.PI / 2} material={S.dark}><cylinderGeometry args={[0.004, 0.004, 0.012, 8]} /></mesh>
        </group>
        {/* the hinge pin along the mouth's foot */}
        <mesh position={[0, -0.001, L / 2 + 0.002]} rotation-z={Math.PI / 2} material={S.galv}><cylinderGeometry args={[0.0035, 0.0035, 2 * R + 0.004, 10]} /></mesh>
        {/* the door, rotating about the hinge (+x axis through the mouth's foot): closed it stands up, open it lies level, inner face up */}
        <group position={[0, 0.002, L / 2]} rotation-x={a}>
          <mesh geometry={S.plate} material={S.door} />
          <mesh geometry={S.plateIn} material={S.doorIn} />
          <mesh geometry={S.lip} material={S.galv} />
          <mesh geometry={S.ribs} material={S.galv} />
          <mesh position={[0, HB + R - 0.012, 0.009]} rotation-x={Math.PI / 2} material={S.dark}><torusGeometry args={[0.012, 0.0034, 8, 16, Math.PI]} /></mesh>
        </group>
        {/* the mail on the open door, in the door's lying frame (y up = the inner face, z out from the hinge) */}
        {doorChildren && <group position={[0, 0, L / 2]}>{doorChildren}</group>}
        {children}
      </group>
    </group>
  );
};
