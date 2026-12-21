// @ts-nocheck
// ★ V40 rev 1 builder E — TIMES SQUARE STREET LIFE around the Nasdaq MarketSite (Timur, 2026-11-30: "a lot more detailed and more realistic
//   — I really like the idea itself"): the street level the crane now comes down to. Local coords of e_nasdaq.tsx (host block x < 0, z < 0;
//   the avenue x 9–26 along z; the cross street z 9–24 along x; the plaza beyond).
//   · NYC TAXIS (generic yellow sedans: body, glasshouse, wheels with hubs, the roof sign, head/tail lamps), stopped at the lights
//   · a Con Ed STEAM STACK (the orange-and-white striped chimney on the avenue) with steam rolling up off it (sprites, by frame)
//   · lit STOREFRONTS on the ground floors (generic shop words in plain type: DELI · PHARMACY · GIFTS · PIZZA · COFFEE · THEATRE TICKETS),
//     glazing onto lit interiors, mullions, sign bands, awnings
//   · RELIEF on 4 Times Square's base: stone piers, floor bands and the cornice under the setback, so the facade is not a flat print
//   · more Times Square BILLBOARDS: generic, wordless picture ads (a city at dusk, a coast, mountains, light abstracts), framed in steel
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, Glow, clamp01 } from "./kit";
import { Kit, kitMat, srgbTex } from "./bld_kit";
import { BODY } from "./fonts3d";
import { ShadeLayer, MovingBlob } from "./e_shade";
import { LightPool } from "./e_fx";

const SANS = `"Liberation Sans", "Arial", sans-serif`;

// ── taxis ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const roofSignTex = () => canvasTex("e_ts_roof", 512, 128, (c, w, h) => {
  c.fillStyle = "#F7F1DA"; c.fillRect(0, 0, w, h);
  c.font = `800 86px ${SANS}`; c.fillStyle = "#1A1A1A"; c.textAlign = "center"; c.fillText("TAXI", w / 2, 98);
});
const doorTex = () => canvasTex("e_ts_door", 1024, 256, (c, w, h) => {
  c.fillStyle = "#E9B31D"; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(w * 0.5 - 2, 0, 4, h);   // the door shut line
  c.font = `800 64px ${SANS}`; c.fillStyle = "#1B1B1B"; c.textAlign = "center"; c.fillText("NYC TAXI", w * 0.5, 150);
  c.fillStyle = "#1B1B1B"; c.fillRect(60, 196, w - 120, 6);   // the checker-band line
});
export const Taxi = ({ position, ry = 0 }) => {
  const m = useMemo(() => ({
    body: new THREE.MeshPhysicalMaterial({ color: "#E8B21C", roughness: 0.35, metalness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
    door: new THREE.MeshPhysicalMaterial({ map: doorTex(), roughness: 0.35, metalness: 0.2, clearcoat: 0.8 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#0C1626", roughness: 0.05, metalness: 0.4, clearcoat: 1 }),
    tyre: new THREE.MeshStandardMaterial({ color: "#121418", roughness: 0.85 }),
    hub: new THREE.MeshStandardMaterial({ color: "#B9C2CE", roughness: 0.25, metalness: 0.9 }),
    trim: new THREE.MeshStandardMaterial({ color: "#1A1D22", roughness: 0.5 }),
    sign: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: roofSignTex(), emissiveIntensity: 0.9 }),
    head: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#EAF2FF", emissiveIntensity: 2.2 }),
    tail: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FF2A20", emissiveIntensity: 1.4 }),
  }), []);
  const g = useMemo(() => ({ low: new RoundedBoxGeometry(4.9, 0.72, 1.86, 3, 0.18), cab: new RoundedBoxGeometry(2.55, 0.62, 1.66, 3, 0.16) }), []);
  return (
    <group position={position} rotation={[0, ry, 0]}>
      <mesh geometry={g.low} material={m.body} position={[0, 0.62, 0]} />
      {/* the door print on both flanks (5 mm proud of the body's flat side) */}
      {[-1, 1].map((s) => <mesh key={s} material={m.door} position={[0.05, 0.66, s * 0.936]} rotation={[0, s < 0 ? Math.PI : 0, 0]}><planeGeometry args={[2.9, 0.46]} /></mesh>)}
      <mesh geometry={g.cab} material={m.glass} position={[-0.25, 1.24, 0]} />
      <mesh material={m.body} position={[-0.25, 1.56, 0]}><boxGeometry args={[2.2, 0.06, 1.5]} /></mesh>
      {/* bumpers, grille, lamps */}
      <mesh material={m.trim} position={[2.47, 0.42, 0]}><boxGeometry args={[0.1, 0.2, 1.8]} /></mesh>
      <mesh material={m.trim} position={[-2.47, 0.42, 0]}><boxGeometry args={[0.1, 0.2, 1.8]} /></mesh>
      <mesh material={m.trim} position={[2.46, 0.72, 0]}><boxGeometry args={[0.04, 0.18, 0.8]} /></mesh>
      {[-0.66, 0.66].map((z) => <mesh key={"h" + z} material={m.head} position={[2.455, 0.76, z]}><boxGeometry args={[0.03, 0.12, 0.32]} /></mesh>)}
      {[-0.7, 0.7].map((z) => <mesh key={"t" + z} material={m.tail} position={[-2.455, 0.78, z]}><boxGeometry args={[0.03, 0.14, 0.3]} /></mesh>)}
      {/* the roof sign */}
      <mesh material={m.trim} position={[-0.25, 1.61, 0]}><boxGeometry args={[0.95, 0.04, 0.22]} /></mesh>
      <mesh material={m.sign} position={[-0.25, 1.74, 0]}><boxGeometry args={[0.9, 0.22, 0.26]} /></mesh>
      {/* wheels */}
      {[[1.5, 1], [1.5, -1], [-1.45, 1], [-1.45, -1]].map(([x, s], i) => (
        <group key={i} position={[x, 0.33, s * 0.86]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh material={m.tyre}><cylinderGeometry args={[0.33, 0.33, 0.24, 24]} /></mesh>
          <mesh material={m.hub} position={[0, s * 0.125, 0]}><cylinderGeometry args={[0.19, 0.19, 0.01, 20]} /></mesh>
        </group>
      ))}
      <Glow position={[2.6, 0.76, 0.66]} size={0.9} color="#EAF2FF" opacity={0.45} />
      <Glow position={[2.6, 0.76, -0.66]} size={0.9} color="#EAF2FF" opacity={0.45} />
      <Glow position={[-2.6, 0.78, 0]} size={1.3} color="#FF4030" opacity={0.25} />
      <MovingBlob p={[0, 0.012, 0]} w={5.4} d={2.3} k={0.55} kind="rect" />
    </group>
  );
};
// four cabs at the lights on the avenue (heading −z, toward the camera's right), one turning off the cross street
export const TAXIS = [[16, 0, 10.8, Math.PI], [7, 0, 15, Math.PI], [12, 0, 3.5, Math.PI / 2], [17.6, 0, -6, Math.PI / 2], [23, 0, 31, Math.PI / 2], [12, 0, 31, Math.PI / 2]];

// ── the steam stack ─────────────────────────────────────────────────────────────────────────────────────────────────────
const stripeTex = () => canvasTex("e_ts_stripe", 128, 512, (c, w, h) => {
  for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#F2F2EE" : "#F06A1C"; c.fillRect(0, (i * h) / 8, w, h / 8); }
  c.fillStyle = "rgba(0,0,0,0.12)"; for (let i = 0; i < 400; i++) c.fillRect(rnd(i) * w, rnd(i + 3) * h, 2, 2);
});
const puffTex = () => canvasTex("e_ts_puff", 128, 128, (c, w, h) => {
  for (let k = 0; k < 7; k++) { const x = w * (0.3 + 0.4 * rnd(k)), y = h * (0.3 + 0.4 * rnd(k + 9)), r = w * (0.18 + 0.14 * rnd(k + 4));
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); }
});
export const STEAM_AT = [14, 0, 13.4];   // a street stack in the crossing, in front of the tower's foot (its steam kept below the screen's figure)
export const SteamStack = ({ f = 0 }) => {
  const m = useMemo(() => ({
    stripe: new THREE.MeshStandardMaterial({ map: stripeTex(), roughness: 0.6 }),
    cap: new THREE.MeshStandardMaterial({ color: "#2A2E36", roughness: 0.5, metalness: 0.5 }),
    puff: puffTex(),
  }), []);
  const N = 12, CYC = 110;
  return (
    <group position={STEAM_AT}>
      <mesh material={m.cap} position={[0, 0.06, 0]}><cylinderGeometry args={[0.62, 0.66, 0.12, 24]} /></mesh>
      <mesh material={m.stripe} position={[0, 1.6, 0]}><cylinderGeometry args={[0.36, 0.4, 3.0, 24, 1, true]} /></mesh>
      <mesh material={m.cap} position={[0, 3.12, 0]}><cylinderGeometry args={[0.38, 0.38, 0.06, 24, 1, true]} /></mesh>
      {Array.from({ length: N }, (_, i) => {
        const t = (((f + (i * CYC) / N) % CYC) + CYC) % CYC / CYC;   // 0..1 through its life
        const y = 3.2 + 3.6 * t, s = 1.0 + 3.2 * t, op = 0.42 * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - t * 0.4);
        const dx = 1.2 * t * t + 0.25 * Math.sin(i * 1.7 + t * 4), dz = 0.35 * Math.sin(i * 2.3 + t * 3);
        return (
          <sprite key={i} position={[dx, y, dz]} scale={[s, s, s]}>
            <spriteMaterial map={m.puff} color="#D4E2F6" transparent opacity={op} depthWrite={false} rotation={i * 1.3 + t * 0.8} />
          </sprite>
        );
      })}
      <MovingBlob p={[0, 0.17, 0]} w={1.6} d={1.6} k={0.45} />
    </group>
  );
};

// ── storefronts ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const SHOPS = [["DELI", "#0E2A52", "#FFD9A0"], ["PHARMACY", "#0B4DA3", "#E8F2FF"], ["GIFTS · SOUVENIRS", "#3A1E4E", "#FFE2C0"], ["PIZZA", "#0E2A52", "#FFC98A"], ["COFFEE", "#22324E", "#FFE0B0"], ["THEATRE TICKETS", "#0B2547", "#DDEBFF"]];
const shopTex = (i, lit) => canvasTex(`e_ts_shop${i}${lit ? "e" : "c"}`, 1024, 512, (c, w, h) => {
  const [word, band, glow] = SHOPS[i % SHOPS.length];
  c.fillStyle = lit ? "#000" : "#1A2232"; c.fillRect(0, 0, w, h);
  // the sign band (letters lit)
  c.fillStyle = lit ? "#000" : band; c.fillRect(0, 0, w, 120);
  c.font = `800 ${word.length > 10 ? 64 : 84}px ${BODY}`; c.textAlign = "center"; c.fillStyle = lit ? "#F4F8FF" : "#DCE6F4";
  if ("letterSpacing" in c) c.letterSpacing = "6px"; c.fillText(word, w / 2, 92); if ("letterSpacing" in c) c.letterSpacing = "0px";
  // the glazing onto a lit interior: shelves of stock, ceiling lights, the counter
  const gx = 30, gy = 150, gw = w - 60, gh = h - 170;
  if (lit) {
    const g = c.createLinearGradient(0, gy, 0, gy + gh); g.addColorStop(0, glow); g.addColorStop(1, "#5A4A3A"); c.globalAlpha = 0.85; c.fillStyle = g; c.fillRect(gx, gy, gw, gh); c.globalAlpha = 1;
    for (let s = 0; s < 4; s++) { c.fillStyle = "rgba(40,30,20,0.55)"; c.fillRect(gx, gy + 70 + s * 70, gw, 8); for (let k = 0; k < 26; k++) { c.fillStyle = `hsla(${(rnd(i * 50 + s * 30 + k) * 360) | 0},55%,55%,0.7)`; c.fillRect(gx + 10 + k * 36, gy + 40 + s * 70, 22, 30); } }
    for (let k = 0; k < 6; k++) { c.fillStyle = "rgba(255,255,255,0.95)"; c.fillRect(gx + 40 + k * 160, gy + 8, 90, 8); }
  } else { c.fillStyle = "#0B1220"; c.fillRect(gx, gy, gw, gh); }
  // mullions and the door
  c.fillStyle = lit ? "#000" : "#3A4558"; for (let k = 0; k <= 4; k++) c.fillRect(gx + (k * gw) / 4 - 6, gy, 12, gh);
  c.fillRect(gx, gy, gw, 10);
});
// [x, z, ry, width, shop index]: planes standing 5 cm off the wall, 0.2–5 m up
const FRONTS = [
  // the host block, beside the cylinder (x = 0 face, facing +x; z = 0 face, facing +z)
  [0.05, -15, Math.PI / 2, 9, 0], [0.05, -26, Math.PI / 2, 9, 1], [0.05, -37, Math.PI / 2, 9, 2],
  [-15, 0.05, 0, 9, 3], [-26, 0.05, 0, 9, 4], [-37, 0.05, 0, 9, 5],
  // the east block across the avenue (x = 32 face, facing −x)
  [31.95, -4, -Math.PI / 2, 11, 5], [31.95, -16, -Math.PI / 2, 10, 0], [31.95, -28, -Math.PI / 2, 10, 4], [31.95, -40, -Math.PI / 2, 10, 1],
  // the south block across the cross street (z = 30 face, facing −z)
  [-4, 29.95, Math.PI, 11, 2], [-16, 29.95, Math.PI, 10, 3], [-28, 29.95, Math.PI, 10, 0], [-40, 29.95, Math.PI, 10, 4],
  // the far corner across the plaza (z = 66, x = 66 faces)
  [80, 65.95, Math.PI, 12, 1], [65.95, 80, -Math.PI / 2, 12, 3],
];
export const Storefronts = () => {
  const items = useMemo(() => FRONTS.map(([x, z, ry, w, i]) => ({ x, z, ry, w, m: new THREE.MeshStandardMaterial({ map: shopTex(i, false), emissiveMap: shopTex(i, true), emissive: "#FFFFFF", emissiveIntensity: 0.85, roughness: 0.4 }) })), []);
  const awning = useMemo(() => new THREE.MeshStandardMaterial({ color: "#14284C", roughness: 0.7 }), []);
  return (
    <group>
      {items.map((s, k) => (
        <group key={k} position={[s.x, 0, s.z]} rotation={[0, s.ry, 0]}>
          <mesh material={s.m} position={[0, 2.75, 0]}><planeGeometry args={[s.w, 4.6]} /></mesh>
          {k % 2 === 0 && <mesh material={awning} position={[0, 3.95, 0.55]} rotation={[0.35, 0, 0]}><boxGeometry args={[s.w * 0.9, 0.05, 1.2]} /></mesh>}
          <LightPool position={[0, 0.18, 1.6]} r={2.6} sx={s.w / 5.2} sz={0.6} color="#FFD9A8" opacity={0.12} />
        </group>
      ))}
    </group>
  );
};

// ── relief on 4 Times Square's base: piers, floor bands, the cornice (merged) ─────────────────────────────────────────────
export const HostRelief = () => {
  const built = useMemo(() => {
    const k = new Kit();
    const zs = [], xs = [];
    for (let z = -9.6; z > -40; z -= 3.3) zs.push(z);
    for (let x = -9.6; x > -40; x -= 3.3) xs.push(x);
    // the x = 0 face (its piers stand 0.34 deep, their back 1 cm inside the wall)
    for (const z of zs) k.box("pier", 0.34, 38.2, 0.55, 0.16, 6.0 + 19.1, z);
    for (let y = 6.2; y < 44; y += 4.0) k.box("band", 0.26, 0.32, 31, 0.12, y, -24.6);
    for (const x of xs) k.box("pier", 0.55, 38.2, 0.34, x, 6.0 + 19.1, 0.16);
    for (let y = 6.2; y < 44; y += 4.0) k.box("band", 31, 0.32, 0.26, -24.6, y, 0.12);
    // the cornice under the setback, the street storey's fascia
    k.box("band", 0.9, 1.1, 31, 0.44, 43.6, -24.6); k.box("band", 31, 1.1, 0.9, -24.6, 43.6, 0.44);
    k.box("pier", 0.5, 0.9, 31, 0.24, 5.6, -24.6); k.box("pier", 31, 0.9, 0.5, -24.6, 5.6, 0.24);
    return k.build((x, y, z, nx, ny) => [0, ny < -0.5 ? 0.5 : 0.75 + 0.25 * Math.min(1, y / 40)], { pier: 1 / 4, band: 1 / 4 });
  }, []);
  const mats = useMemo(() => ({ pier: kitMat({ color: "#56637A", roughness: 0.6, metalness: 0.2 }), band: kitMat({ color: "#6E7C94", roughness: 0.5, metalness: 0.3 }) }), []);
  return <>{built.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} />)}</>;
};

// ── picture billboards (generic: no words, no brands) ───────────────────────────────────────────────────────────────────
const scene = (i) => srgbTex(`e_ts_ad${i}`, 384, 512, (c, w, h) => {
  const kind = i % 4;
  if (kind === 0) {   // a city skyline at dusk
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A2350"); g.addColorStop(0.6, "#4D8ED9"); g.addColorStop(1, "#F2B37A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 18; k++) { const bw = 14 + rnd(i * 40 + k) * 30, bh = 80 + rnd(i * 30 + k) * 220, x = (k / 18) * w; c.fillStyle = "#081A36"; c.fillRect(x, h - bh, bw, bh); for (let q = 0; q < 12; q++) if (rnd(k * 31 + q + i) < 0.4) { c.fillStyle = "rgba(255,214,150,0.85)"; c.fillRect(x + 3 + (q % 2) * (bw / 2), h - bh + 10 + Math.floor(q / 2) * 20, 4, 6); } }
  } else if (kind === 1) {   // a coast: sea, a white wave line, a pale sky
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#B3CEEF"); g.addColorStop(0.45, "#7FB4F2"); g.addColorStop(0.5, "#1D5BB0"); g.addColorStop(1, "#0A2E66"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 6; for (let k = 0; k < 5; k++) { c.beginPath(); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * (0.6 + k * 0.08) + 8 * Math.sin(x / 30 + k)); c.stroke(); }
    const sg = c.createRadialGradient(w * 0.7, h * 0.25, 0, w * 0.7, h * 0.25, 70); sg.addColorStop(0, "rgba(255,240,210,1)"); sg.addColorStop(1, "rgba(255,240,210,0)"); c.fillStyle = sg; c.fillRect(0, 0, w, h);
  } else if (kind === 2) {   // mountains under a clear sky
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1B4F9C"); g.addColorStop(1, "#CFE2FA"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    [["#5F86C0", 0.55], ["#2E5A9A", 0.68], ["#16335F", 0.82]].forEach(([col, base], k) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 16) c.lineTo(x, h * base - 90 * Math.abs(Math.sin(x / (60 + k * 25) + k * 2))); c.lineTo(w, h); c.fill(); });
    c.fillStyle = "#F4F8FF"; c.beginPath(); c.moveTo(w * 0.42, h * 0.32); c.lineTo(w * 0.5, h * 0.24); c.lineTo(w * 0.58, h * 0.33); c.fill();
  } else {   // a light abstract
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#062B63"); g.addColorStop(1, "#4D8ED9"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 9; k++) { c.strokeStyle = `rgba(${k % 3 ? "179,206,239" : "255,210,160"},${0.35 + 0.3 * rnd(k + i)})`; c.lineWidth = 10 + rnd(k) * 18; c.beginPath(); c.arc(w * rnd(k * 3 + i), h * rnd(k * 7 + i), 60 + rnd(k + 5) * 160, 0, Math.PI * (1 + rnd(k))); c.stroke(); }
  }
});
// [cx, cy, cz, w, h, ry]
const ADS = [
  [0.4, 14, -18, 12, 14, Math.PI / 2], [-18, 14, 0.4, 12, 14, 0],            // on the host block's two faces beside the cylinder
  [32 - 0.4, 22, -46, 12, 20, -Math.PI / 2],
  [-8, 40, 30 - 0.4, 16, 14, Math.PI],
  [66 - 0.4, 40, 102, 16, 26, -Math.PI / 2], [100, 30, 66 - 0.4, 18, 30, Math.PI],
];
export const PictureAds = () => {
  const items = useMemo(() => ADS.map((b, i) => ({ b, m: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: scene(i), emissiveIntensity: 0.85 }) })), []);
  const frame = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1E2838", roughness: 0.5, metalness: 0.6 }), []);
  const lamp = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#DCEBFF", emissiveIntensity: 1.2 }), []);
  return (
    <group>
      {items.map(({ b: [x, y, z, w, h, ry], m }, i) => (
        <group key={i} position={[x, y, z]} rotation={[0, ry, 0]}>
          <mesh material={frame} position={[0, 0, -0.2]}><boxGeometry args={[w + 0.6, h + 0.6, 0.32]} /></mesh>
          <mesh material={m} position={[0, 0, -0.02]}><planeGeometry args={[w, h]} /></mesh>
          {/* the light rail along the top edge */}
          <mesh material={lamp} position={[0, h / 2 + 0.42, 0.2]}><boxGeometry args={[w, 0.12, 0.12]} /></mesh>
        </group>
      ))}
    </group>
  );
};
