// @ts-nocheck
// ★ V40 builder A — THE HERO APPLE (hook): Timur, 2026-11-30: "make it look like a 3D version of the Apple logo, more closer to that"
//   (his explicit ask overrides the earlier "no logo artwork" brief for this one object). A real-volume apple shaped like the logo's
//   silhouette: taller than wide, two lobes at the top with the stem dip between them (a groove front-to-back), the body tapering to a
//   narrower foot with two small lower lobes, a clean concave BITE scooped out of its right side, and ONE separate leaf tilted up-right
//   above it (not touching). Glossy deep-red skin (clearcoat: a sharp specular from the key) with a subtle speckle, flushing green-red at the
//   shoulders; it still reads as a real apple.  Origin = the body's centre; LOGO.bottom = the geometry's lowest point (measured).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SPUR } from "./a_tree";

export const LOGO = { sx: 0.042, sy: 0.047, sz: 0.039, bite: { c: [0.0575, 0.004, 0.0], r: 0.0305 }, top: 0.04, bottom: -0.045 };
// (rev 3, Timur: "change the apple color from red to like the original Apple logo's color" → then "not … the rainbow … use like more of the
// plain ones that they have"): the plain modern logo finish — polished silver aluminium, a faint fine brushed grain, no stripes, no red
const skinTex = () => canvasTex("l_skin_silver", 1024, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E9EDF2"); g.addColorStop(0.5, "#D5DBE3"); g.addColorStop(1, "#BCC4CE"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "90,100,115"},${0.03 + rnd(i + 1) * 0.05})`; c.fillRect(0, rnd(i + 2) * h, w, 1); }   // fine brushed grain
});
let LG = null, LF2 = null;
/** the apple's body: a deformed sphere (logo silhouette); the BITE is a real chunk taken out of its right side — every point inside the
 *  bite sphere is moved onto that sphere, and those faces become the separate FLESH surface (logoFleshGeo: cream, its own crisp concave
 *  normals), so the outline is genuinely concave there and the background shows where the apple used to be */
const build = () => {
  const NU = 128, NV = 96, P = [], UV = [], IN = [], DEPTH = [];
  const C = new THREE.Vector3(...LOGO.bite.c), R = LOGO.bite.r, v = new THREE.Vector3();
  for (let j = 0; j <= NV; j++) {
    const th = (j / NV) * Math.PI;
    for (let i = 0; i <= NU; i++) {
      const ph = (i / NU) * Math.PI * 2;
      const sx = Math.sin(th) * Math.cos(ph), sy = Math.cos(th), sz = Math.sin(th) * Math.sin(ph);
      // the silhouette: broad shoulders, a tapering lower body
      const k = 1 + 0.07 * sy - 0.16 * Math.max(0, -sy - 0.15) - 0.05 * Math.max(0, -sy - 0.6);
      let x = LOGO.sx * sx * k, z = LOGO.sz * sz * k, y = LOGO.sy * sy;
      // the stem dip (a groove front-to-back between the two top lobes); the foot's dip between its two small lobes
      if (sy > 0) y -= 0.017 * Math.exp(-((sx / 0.34) ** 2) - ((sz / 1.1) ** 2)) * sy ** 0.6;
      else y += 0.009 * Math.exp(-((sx / 0.26) ** 2) - ((sz / 1.0) ** 2)) * (-sy) ** 0.6;
      v.set(x, y, z);
      const d = v.distanceTo(C), inside = d < R;
      if (inside) v.sub(C).multiplyScalar(R / Math.max(1e-6, d)).add(C);
      P.push(v.clone()); UV.push([i / NU, 1 - j / NV]); IN.push(inside); DEPTH.push(inside ? R - d : 0);
    }
  }
  const skinI = [], fleshI = [];
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
    const a = j * (NU + 1) + i, b = a + NU + 1;
    for (const t of [[a, b, a + 1], [b, b + 1, a + 1]]) (t.every((q) => IN[q]) ? fleshI : skinI).push(...t);
  }
  const mk = (ids, flesh) => {
    const pos = [], uv = [], nor = [], col = [];
    for (const q of ids) {
      const p = P[q]; pos.push(p.x, p.y, p.z); uv.push(...UV[q]);
      if (flesh) { const n = C.clone().sub(p).normalize(); nor.push(n.x, n.y, n.z); const k = Math.min(1, DEPTH[q] / 0.004); col.push(0.95 - 0.02 * (1 - k), 0.8 + 0.12 * k, 0.7 + 0.18 * k); }   // a faint blush at the rim
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    if (flesh) { g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); }
    else { const m = mergeVertices(g, 1e-7); m.computeVertexNormals(); return m; }
    return g;
  };
  LG = mk(skinI, false); LF2 = mk(fleshI, true);
  const all = new THREE.BufferGeometry(); all.setAttribute("position", new THREE.Float32BufferAttribute(P.flatMap((p) => [p.x, p.y, p.z]), 3)); all.computeBoundingBox();
  LOGO.bottom = all.boundingBox.min.y; LOGO.top = all.boundingBox.max.y;
};
export const logoAppleGeo = () => { if (!LG) build(); return LG; };
export const logoFleshGeo = () => { if (!LF2) build(); return LF2; };
const fleshMat = () => new THREE.MeshPhysicalMaterial({ color: "#FFF4DE", vertexColors: true, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.22, emissive: new THREE.Color("#F6E8CC"), emissiveIntensity: 0.5, side: THREE.DoubleSide });
// the stem: a thin woody stalk rising from the stem dip (it stays with the apple when it tears)
const STEM_DIP = 0.012;
const stemGeo = () => { const L = LOGO.top + 0.004 - (LOGO.top - STEM_DIP); const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(0, LOGO.top - STEM_DIP - 0.003, 0), new THREE.Vector3(0.001, LOGO.top - STEM_DIP + L * 0.5, 0.0005), new THREE.Vector3(-0.0015, LOGO.top + 0.006, 0)]); return new THREE.TubeGeometry(cv, 12, 0.0017, 6, false); };
// (rev 4, Timur 2026-12-01: "actually hanging from the tree and actually connected to it") while the apple hangs, its stem is a flexible stalk
// from the stem dip to the tree's spur tip (SPUR.j, world): as the apple trembles about its centre the stalk bends, its top stays in the
// spur's bourse knob. It is "hanging" only when <Tree> says so (before the tear) AND the apple sits where the spur expects it.
const _q = new THREE.Quaternion(), _p = new THREE.Vector3();
const hangStem = (position, quaternion) => {
  if (!SPUR.hold || !SPUR.hang || !quaternion) return null;
  const top = [position[0], position[1] + 0.004 + LOGO.top, position[2]];
  if (Math.hypot(top[0] - SPUR.hang[0], top[1] - SPUR.hang[1], top[2] - SPUR.hang[2]) > 0.002) return null;
  _q.copy(quaternion).invert();
  const J = _p.set(SPUR.j[0] - position[0], SPUR.j[1] - position[1], SPUR.j[2] - position[2]).applyQuaternion(_q).clone();   // the joint, apple-local
  const b0 = new THREE.Vector3(0, LOGO.top - STEM_DIP - 0.003, 0), b1 = new THREE.Vector3(0.0005, LOGO.top - STEM_DIP + 0.006, 0.0003);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(_q);   // world-up in apple space: the stalk enters the knob vertically
  const m = J.clone().addScaledVector(up, -0.007);
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([b0, b1, b1.clone().lerp(m, 0.5), m, J.clone().addScaledVector(up, 0.002)]), 16, 0.0017, 6, false);
};
// the leaf: an almond with a bevelled thickness and a midrib crease, tilted up and to the right, floating just above the stem dip
let LF = null;
const leafGeo = () => LF ??= (() => {
  const s = new THREE.Shape(), L = 0.036, W = 0.0125;
  s.moveTo(0, 0); s.bezierCurveTo(W, L * 0.25, W, L * 0.75, 0, L); s.bezierCurveTo(-W, L * 0.75, -W, L * 0.25, 0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.0012, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 3, curveSegments: 24 });
  g.translate(0, 0, -0.0006);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) + 0.006 * (x / W) ** 2 - 0.003 * Math.sin((y / L) * Math.PI)); }   // cupped, curved
  g.computeVertexNormals(); return g;
})();
export const LEAF_AT = { p: [0.011, 0.0, 0.0], rz: -0.72, rx: 0.25 };   // the leaf's foot, set just above the body's top (LOGO.top + gap)
export const logoAppleMat = () => new THREE.MeshPhysicalMaterial({ map: skinTex(), color: "#FFFFFF", roughness: 0.25, metalness: 0.85, clearcoat: 0.6, clearcoatRoughness: 0.14, envMapIntensity: 1.05,   // (rev 3: a touch less glare, so the logo shape reads in the fall)
  emissive: new THREE.Color("#C8D6EA"), emissiveMap: skinTex(), emissiveIntensity: 0.1 });
const leafMat = () => new THREE.MeshPhysicalMaterial({ map: skinTex(), color: "#FFFFFF", roughness: 0.18, metalness: 0.85, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.35, emissive: new THREE.Color("#C8D6EA"), emissiveIntensity: 0.1, side: THREE.DoubleSide });
/** <LogoApple mat /> — the body and its floating leaf, origin at the body's centre */
export const LogoApple = ({ mat, position = [0, 0, 0], quaternion, rotation }) => {
  const lm = useMemo(leafMat, []), fm = useMemo(fleshMat, []), sm = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4A3420", roughness: 0.85 }), []), sg0 = useMemo(stemGeo, []);
  const hs = hangStem(position, quaternion), sg = hs ?? sg0;
  React.useEffect(() => () => { if (hs) hs.dispose(); }, [hs]);
  logoAppleGeo();
  return (
    <group position={position} {...(quaternion ? { quaternion } : { rotation: rotation ?? [0, 0, 0] })}>
      <mesh geometry={logoAppleGeo()} material={mat} castShadow />
      <mesh geometry={logoFleshGeo()} material={fm} castShadow />
      <mesh geometry={sg} material={sm} castShadow />
      <mesh geometry={leafGeo()} material={lm} position={[LEAF_AT.p[0], LOGO.top + 0.0085, 0]} rotation={[LEAF_AT.rx, 0, LEAF_AT.rz]} castShadow />
    </group>
  );
};
