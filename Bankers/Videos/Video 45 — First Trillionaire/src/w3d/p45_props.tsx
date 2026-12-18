// @ts-nocheck
// ★ V45 SHARED PROPS (integrator-owned; builders IMPORT these, never copy or edit — CLAUDE.md rule 22: a prop that recurs is ONE component).
//   · LOOK            the one palette of THE EXCHANGE (brass, steel, marble, warm practical) so six rooms read as one building
//   · brass()/steel()/darkSteel()/enamel()   the shared materials (cached)
//   · Rocket45        the generic launch-vehicle model (NO logo, NO livery of a real vehicle): 1 unit tall at scale 1, base at y 0
//   · CertStack45     a stack of share certificates (p45_cert.ts print on top, cut paper edges on the sides), base at y 0
//   · CertSheet45     one certificate sheet (0.30 × 0.20 m), lying flat, face up (+y), long side along x
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { certTex45 } from "./p45_cert";

export const LOOK = {
  brass: "#C9A24B", brassDark: "#8A6A2A", steel: "#9FB2C8", steelDark: "#2A3B52", navy: "#0A2247", navyDeep: "#061630",
  blue: "#005DC8", blueLight: "#7FB4F2", warm: "#FFC97A", paper: "#F3EFE0", ink: "#141C26", red: "#C0392B",
  marbleFloor: "#0B1D3A", wall: "#12305C",
};
const _m = {};
export const brass = (rough = 0.28) => (_m["b" + rough] ??= new THREE.MeshStandardMaterial({ color: LOOK.brass, metalness: 1, roughness: rough }));
export const steel = (rough = 0.32) => (_m["s" + rough] ??= new THREE.MeshStandardMaterial({ color: LOOK.steel, metalness: 1, roughness: rough }));
export const darkSteel = (rough = 0.45) => (_m["d" + rough] ??= new THREE.MeshStandardMaterial({ color: LOOK.steelDark, metalness: 0.9, roughness: rough }));
export const enamel = (color = "#F4F6F8", rough = 0.32) => (_m["e" + color + rough] ??= new THREE.MeshPhysicalMaterial({ color, metalness: 0, roughness: rough, clearcoat: 0.6, clearcoatRoughness: 0.25 }));

// ── the rocket ───────────────────────────────────────────────────────────────────────────────
// A generic two-stage launch vehicle as a desk/display MODEL: white enamel body, a dark interstage band, an ogive fairing with a seam,
// four swept fins, a ribbed engine section with a cluster of bells, raceway conduits and small rivet rings. No lettering, no logo.
// Height 1 (base of the bells at y 0, nose tip at y 1), body radius 0.045. `flame` 0…1 draws the exhaust plume below y 0 (additive cones).
const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
let _rk = null;
const rocketGeo = () => {
  if (_rk) return _rk;
  const R = 0.045;
  const body = lathe([[0, 0.085], [R * 0.9, 0.085], [R, 0.1], [R, 0.56], [R * 0.985, 0.562], [R * 0.985, 0.6], [R, 0.602], [R, 0.74]], 72);
  const band = lathe([[R * 1.012, 0.562], [R * 1.012, 0.6]], 72);
  const nose = lathe([[R * 1.13, 0.74], [R * 1.16, 0.75], [R * 1.16, 0.86], [R * 1.08, 0.91], [R * 0.86, 0.95], [R * 0.55, 0.98], [R * 0.22, 0.997], [0, 1]], 72);
  const noseFlare = lathe([[R, 0.725], [R * 1.13, 0.74]], 72);
  const skirt = lathe([[R * 0.93, 0.05], [R * 1.02, 0.06], [R * 1.02, 0.085], [R * 0.9, 0.085]], 72);
  const bell = lathe([[0.006, 0.052], [0.008, 0.04], [0.013, 0.018], [0.0165, 0], [0.0152, 0], [0.012, 0.018], [0.007, 0.04], [0.005, 0.052]], 40);
  const ring = new THREE.TorusGeometry(R * 1.005, 0.0012, 8, 72);
  const fin = (() => {
    const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.062, -0.012); s.lineTo(0.07, 0.02); s.lineTo(0.02, 0.15); s.lineTo(0, 0.17); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.005, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2 }); g.translate(0, 0, -0.0025); return g;
  })();
  const race = new THREE.BoxGeometry(0.006, 0.44, 0.004);
  _rk = { body, band, nose, noseFlare, skirt, bell, ring, fin, race, R };
  return _rk;
};
const plumeMat = (color, o) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
export const Rocket45 = ({ scale = 1, position = [0, 0, 0], rotation = [0, 0, 0], flame = 0, f = 0, shadows = true }) => {
  const g = rocketGeo();
  const white = enamel("#F2F4F7", 0.3), dark = enamel("#1A2230", 0.4), metal = steel(0.3), bellM = darkSteel(0.35);
  const pm = useMemo(() => [plumeMat("#FFE9B8", 0.9), plumeMat("#FFB04A", 0.55), plumeMat("#7FB4F2", 0.28)], []);
  const cones = useMemo(() => [new THREE.ConeGeometry(0.013, 0.26, 32, 1, true), new THREE.ConeGeometry(0.024, 0.42, 32, 1, true), new THREE.ConeGeometry(0.036, 0.6, 32, 1, true)], []);
  const fl = Math.max(0, Math.min(1, flame));
  // the plume lives: length and width breathe on incommensurate sines (never a strobe: ≤ 6 % a frame)
  const flick = 1 + 0.05 * Math.sin(f * 1.31) + 0.035 * Math.sin(f * 2.17 + 1.3);
  const cs = shadows;
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={g.body} material={white} castShadow={cs} receiveShadow />
      <mesh geometry={g.band} material={dark} castShadow={cs} />
      <mesh geometry={g.noseFlare} material={white} castShadow={cs} />
      <mesh geometry={g.nose} material={white} castShadow={cs} receiveShadow />
      <mesh geometry={g.skirt} material={dark} castShadow={cs} />
      {[0.1, 0.3, 0.45, 0.74, 0.86].map((y) => <mesh key={y} geometry={g.ring} material={metal} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} />)}
      {[0, 1, 2, 3].map((k) => (
        <group key={k} rotation={[0, (k * Math.PI) / 2 + Math.PI / 4, 0]}>
          <mesh geometry={g.fin} material={dark} position={[g.R * 0.98, 0.075, 0]} castShadow={cs} />
        </group>
      ))}
      {[0.6, 2.2].map((a) => <mesh key={a} geometry={g.race} material={white} position={[Math.cos(a) * (g.R + 0.002), 0.33, Math.sin(a) * (g.R + 0.002)]} rotation={[0, -a + Math.PI / 2, 0]} />)}
      {/* the engine cluster: one centre bell and eight round it */}
      <mesh geometry={g.bell} material={bellM} position={[0, 0, 0]} castShadow={cs} />
      {Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * Math.PI * 2; return <mesh key={k} geometry={g.bell} material={bellM} position={[Math.cos(a) * 0.029, 0, Math.sin(a) * 0.029]} scale={0.82} castShadow={cs} />; })}
      {fl > 0.01 && (
        <group position={[0, 0.004, 0]} scale={[0.6 + 0.4 * fl, fl * flick, 0.6 + 0.4 * fl]}>
          {cones.map((c, i) => <mesh key={i} geometry={c} material={pm[i]} position={[0, -[0.13, 0.21, 0.3][i], 0]} rotation={[Math.PI, 0, 0]} renderOrder={6} />)}
          <pointLight position={[0, -0.06, 0]} color="#FFB869" intensity={0.9 * fl} distance={0.9} decay={2} />
        </group>
      )}
    </group>
  );
};

// ── certificates ─────────────────────────────────────────────────────────────────────────────
export const CERT = { w: 0.3, d: 0.2 };   // metres (long side along x)
const edgeTex = (co) => canvasTex("p45_certedge_" + co, 512, 512, (c, w, h) => {
  c.fillStyle = "#E9E3D0"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { c.globalAlpha = 0.18 + 0.3 * rnd(y * 1.7 + 3); c.fillStyle = rnd(y + 11) > 0.86 ? (co === "tesla" ? "#8A2331" : "#1B4F8F") : "#8F8770"; c.fillRect(0, y, w, 1); }
  c.globalAlpha = 1;
  for (let k = 0; k < 60; k++) { c.globalAlpha = 0.06; c.fillStyle = "#3A3524"; c.fillRect(rnd(k * 5.1) * w, 0, 1 + rnd(k) * 2, h); }
  c.globalAlpha = 1;
});
/** a stack of `sheets` certificates (≈ 0.11 mm a sheet → h = sheets × 0.00011 unless `height` is given). The top sheet carries the print.
 *  jitter: the top few sheets sit a hair askew (a real stack). Base at y 0. */
export const CertStack45 = ({ co = "spacex", sheets = 2000, height, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, loose = 5, seed = 1, shadows = true }) => {
  const h = height ?? sheets * 0.00011;
  const top = certTex45(co);
  const mats = useMemo(() => {
    const e = edgeTex(co).clone(); e.wrapS = e.wrapT = THREE.RepeatWrapping; e.repeat.set(1, Math.max(1, h / 0.05)); e.needsUpdate = true;
    const side = new THREE.MeshStandardMaterial({ map: e, roughness: 0.9, metalness: 0 });
    const face = new THREE.MeshStandardMaterial({ map: top, roughness: 0.78, metalness: 0 });
    const under = new THREE.MeshStandardMaterial({ color: "#E9E3D0", roughness: 0.9 });
    return [side, side, face, under, side, side];
  }, [co, h]);
  const block = useMemo(() => new THREE.BoxGeometry(CERT.w, Math.max(0.0005, h - loose * 0.0012), CERT.d), [h, loose]);
  const sheet = useMemo(() => new THREE.BoxGeometry(CERT.w, 0.0009, CERT.d), []);
  const hb = Math.max(0.0005, h - loose * 0.0012);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={block} material={mats} position={[0, hb / 2, 0]} castShadow={shadows} receiveShadow />
      {Array.from({ length: loose }, (_, k) => (
        <mesh key={k} geometry={sheet} material={mats} position={[(rnd(seed * 7 + k) - 0.5) * 0.006, hb + 0.0006 + k * 0.0012, (rnd(seed * 13 + k) - 0.5) * 0.005]} rotation={[0, (rnd(seed * 3 + k) - 0.5) * 0.035, 0]} castShadow={shadows} receiveShadow />
      ))}
    </group>
  );
};
export const CertSheet45 = ({ co = "spacex", position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const top = certTex45(co);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: top, roughness: 0.78 }), [top]);
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(CERT.w, CERT.d); g.rotateX(-Math.PI / 2); return g; }, []);
  return <mesh geometry={geo} material={mat} position={position} rotation={rotation} scale={scale} castShadow receiveShadow />;
};
