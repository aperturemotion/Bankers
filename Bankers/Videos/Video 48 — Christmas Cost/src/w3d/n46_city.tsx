// @ts-nocheck
// ★ V45 v5 builder N — shared street pieces for the two night streets (news, dec4): the scene fog, a reflection streak on a wet surface,
//   a spot light with a real target, and a row of brick buildings across the street (brick PBR, cornices, lit and dark windows with
//   frames and blinds, ground-floor shop fronts) that sinks into the blue fog behind the hero.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";
import { Kit } from "./bld_kit";
import { BODY } from "./fonts3d";
import { pbr } from "./n46_tex";

// the scene's fog density and environment (night: a dim image-based fill, so wet and glossy surfaces show the lamps, not a white room),
// set only while the camera is at THIS place (within 150 m of the group's origin): a neighbouring station mounted for its last frames
// keeps its own settings
const HOUSE_ENV = 0.55;   // kit.tsx Setup's scene.environmentIntensity (put back when the camera leaves)
export const FogAt = ({ density, env = 0.12 }) => {
  const ref = React.useRef(null);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ scene, camera }) => {
    const g = ref.current; if (!g) return;
    g.getWorldPosition(v);
    if (v.distanceTo(camera.position) > 150) { if (scene.environmentIntensity === env) scene.environmentIntensity = HOUSE_ENV; return; }
    if (scene.fog) scene.fog.density = density;
    scene.environmentIntensity = env;
  }, -2);
  const { scene } = useThree();
  React.useEffect(() => () => { if (scene.environmentIntensity === env) scene.environmentIntensity = HOUSE_ENV; }, []);
  return <group ref={ref} />;
};

// a spot light whose target lives in the same group (so it follows the station's origin)
export const Spot = ({ position, target, ...p }) => {
  const tgt = useMemo(() => new THREE.Object3D(), []);
  tgt.position.set(...target);
  return (<><primitive object={tgt} /><spotLight position={position} target={tgt} {...p} /></>);
};

// ── a light's reflection lying on a wet surface from its foot toward the lens ───────────────────────────────────────────
const streakTex = () => canvasTex("n46_streak", 128, 512, (c, w, h) => {
  const img = c.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h, along = Math.pow(1 - v, 1.1) * (0.75 + 0.25 * Math.sin(v * 61) * Math.sin(v * 23 + 1.1));
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1), edge = Math.pow(Math.sin(Math.PI * u), 2.2), band = 0.65 + 0.2 * Math.sin(u * 31 + 0.8) * Math.sin(u * 11) + 0.15 * Math.sin(u * 83 + v * 4);
      const a = Math.max(0, Math.min(1, edge * along * band)), o = (y * w + x) * 4; d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(a * 255);
    }
  }
  c.putImageData(img, 0, 0);
});
export const WetStreak = ({ foot, len, wid, color, opacity, y = 0.01 }) => {
  const tex = useMemo(streakTex, []);
  const ref = React.useRef(null);
  useFrame(({ camera }) => {
    const m = ref.current; if (!m || !m.parent) return;
    m.parent.updateWorldMatrix(true, false);
    const c = camera.position.clone().applyMatrix4(new THREE.Matrix4().copy(m.parent.matrixWorld).invert());
    const dx = c.x - foot[0], dz = c.z - foot[1], d = Math.hypot(dx, dz) || 1, L = Math.max(0.01, Math.min(len, d * 0.9)), ux = dx / d, uz = dz / d;
    m.position.set(foot[0] + (ux * L) / 2, y, foot[1] + (uz * L) / 2);
    m.rotation.set(-Math.PI / 2, 0, Math.atan2(ux, uz) + Math.PI);
    m.scale.set(wid, L, 1);
  }, -2);
  return (
    <mesh ref={ref} renderOrder={3} userData={{ noShadow: true }}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} polygonOffset polygonOffsetFactor={-3} polygonOffsetUnits={-3} />
    </mesh>
  );
};

// ── the buildings across the street ───────────────────────────────────────────────────────────────────────────────────
// a window: the painted frame and sash bars, the glass, and behind it a lit room (warm or cool, a blind or curtains) or a dark one
const winTex = (kind) => canvasTex("n46_win" + kind, 128, 192, (c, w, h) => {
  c.fillStyle = "#C9C2B2"; c.fillRect(0, 0, w, h);   // frame
  const gx = 10, gy = 10, gw = w - 20, gh = h - 20;
  if (kind === 0) { c.fillStyle = "#0B1220"; c.fillRect(gx, gy, gw, gh); const g = c.createLinearGradient(gx, gy, gx + gw, gy + gh); g.addColorStop(0, "rgba(120,150,190,0.25)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(gx, gy, gw, gh); }
  else {
    const warm = kind === 1, g = c.createLinearGradient(0, gy, 0, gy + gh);
    g.addColorStop(0, warm ? "#FFD49A" : "#BFD6F5"); g.addColorStop(1, warm ? "#C07A3C" : "#5B7FB5"); c.fillStyle = g; c.fillRect(gx, gy, gw, gh);
    if (kind === 1) { c.fillStyle = "rgba(90,50,20,0.55)"; c.fillRect(gx, gy, gw * 0.22, gh); c.fillRect(gx + gw * 0.78, gy, gw * 0.22, gh); }   // curtains
    else { for (let y = gy; y < gy + gh * 0.45; y += 6) { c.fillStyle = "rgba(230,236,245,0.55)"; c.fillRect(gx, y, gw, 4); } }                   // a blind half down
  }
  c.fillStyle = "#B8B1A1"; c.fillRect(gx, gy + gh * 0.5 - 4, gw, 8); c.fillRect(w / 2 - 3, gy, 6, gh);   // sash bars
});
const shopTex = (word, hue) => canvasTex("n46_shop_" + word, 1024, 384, (c, w, h) => {
  c.fillStyle = "#101826"; c.fillRect(0, 0, w, h);
  c.fillStyle = hue; c.fillRect(0, 0, w, 110);
  c.font = `800 74px ${BODY}`; c.fillStyle = "#F4F1E8"; c.textAlign = "center"; c.fillText(word, w / 2, 82);
  const g = c.createLinearGradient(0, 130, 0, h); g.addColorStop(0, "#FFE2B4"); g.addColorStop(1, "#6E5236"); c.fillStyle = g; c.fillRect(30, 130, w - 60, h - 150);
  for (let i = 0; i < 7; i++) { c.fillStyle = `rgba(60,40,25,${0.35 + 0.2 * rnd(i)})`; c.fillRect(60 + i * 135, 210 + 40 * rnd(i + 3), 90, 150); }   // shelves and goods in silhouette
  c.fillStyle = "#2A2E36"; c.fillRect(w / 2 - 4, 130, 8, h - 150);
});
const SHOPS = [["DELI", "#7A1E1E"], ["PHARMACY", "#0B4DA3"], ["COFFEE", "#2E3B2A"], ["LAUNDROMAT", "#1E3A66"], ["BAKERY", "#5A3A1E"]];
/** a row of buildings whose fronts face −z at z = z0, from x0 to x1 */
export const Facades = ({ z0 = 18, x0 = -40, x1 = 40, seed = 1, tint = "#8D8F9E" }) => {
  const built = useMemo(() => {
    const k = new Kit(), wins = new Kit(), shops = [];
    let x = x0, b = 0;
    while (x < x1) {
      const bw = 7 + 6 * rnd(seed * 31 + b), bh = 14 + 16 * rnd(seed * 17 + b + 3), floors = Math.floor((bh - 4.4) / 3.2), bays = Math.max(2, Math.floor(bw / 2.1));
      k.box("brick", bw - 0.05, bh, 10, x + bw / 2, bh / 2, z0 + 5);
      k.box("stone", bw + 0.1, 0.45, 0.55, x + bw / 2, bh - 0.4, z0 - 0.2);           // the cornice
      k.box("stone", bw - 0.05, 0.25, 0.3, x + bw / 2, 4.3, z0 - 0.1);                 // the band over the shop front
      for (let fl = 0; fl < floors; fl++) for (let i = 0; i < bays; i++) {
        const wx = x + (bw / bays) * (i + 0.5), wy = 5.6 + fl * 3.2, r = rnd(seed * 101 + b * 13 + fl * 7 + i);
        wins.box(r < 0.34 ? "w1" : r < 0.5 ? "w2" : "w0", 1.05, 1.65, 0.04, wx, wy, z0 - 0.025, 0, { keepUV: true });
        k.box("stone", 1.25, 0.12, 0.16, wx, wy - 0.9, z0 - 0.08);                       // the sill
        k.box("stone", 1.2, 0.2, 0.08, wx, wy + 0.92, z0 - 0.04);                        // the lintel
      }
      shops.push({ x: x + bw / 2, w: bw - 1.2, i: (seed + b) % SHOPS.length });
      x += bw; b++;
    }
    return { k: k.build(null, { brick: 1, stone: 1 / 1.5 }), w: wins.build(null, {}), shops };
  }, []);
  const m = useMemo(() => ({
    brick: pbr("red_brick_03", { tile: 1.25, tint, nScale: 1.3 }),
    stone: pbr("granite_tile", { tile: 1.5, tint: "#B9BDC6" }),
    w0: new THREE.MeshStandardMaterial({ map: winTex(0), roughness: 0.15, metalness: 0.3 }),
    w1: new THREE.MeshStandardMaterial({ map: winTex(1), emissiveMap: winTex(1), emissive: "#FFFFFF", emissiveIntensity: 1.1, roughness: 0.3 }),
    w2: new THREE.MeshStandardMaterial({ map: winTex(2), emissiveMap: winTex(2), emissive: "#FFFFFF", emissiveIntensity: 0.9, roughness: 0.3 }),
  }), []);
  const shopM = useMemo(() => built.shops.map((s) => { const t = shopTex(...SHOPS[s.i]); return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#FFFFFF", emissiveIntensity: 0.6, roughness: 0.4 }); }), []);
  return (
    <group>
      {built.k.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}
      {built.w.map((b, i) => <mesh key={"w" + i} geometry={b.geometry} material={m[b.key]} />)}
      {built.shops.map((s, i) => <mesh key={"s" + i} material={shopM[i]} position={[s.x, 2.1, z0 - 0.03]} rotation={[0, Math.PI, 0]}><planeGeometry args={[s.w, 3.3]} /></mesh>)}
    </group>
  );
};
