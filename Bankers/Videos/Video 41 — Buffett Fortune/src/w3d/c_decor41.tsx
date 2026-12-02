// @ts-nocheck
// ★ V41 rev 1 (builder C) — the boardroom's furniture detail (Timur, 2026-12-02: "add more detail to the shelves behind the table";
//   "the lamp hanging from the wall, the golden part glitches off … make it more detailed and more realistic in terms of it hanging").
//   · CREDENZA: a moulded walnut top with an overhang and a cove under it, a base moulding over a recessed plinth, doors with bevelled
//     raised panels inside applied mouldings, brass bail pulls on backplates, brass key escutcheons — and on top: a row of cloth-bound
//     volumes with gilt-stamped spines between brass bookends, a brass carriage clock, a framed engraving of a classical building on a
//     brass easel (no person).
//   · SCONCE: a bevelled brass backplate SUNK 2 mm into the panelling (the old disc's face lay exactly in the panel's plane: the flicker),
//     two screws, a turned boss, a curved arm, a bobèche cup and socket, a three-arm spider holding a pleated linen drum shade with brass
//     binding rings; the bulb hidden — the shade glows from inside (a lit inner sleeve), a soft warm scallop washes the wall.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex } from "./kit";
import { spineTex, clockDialTex, engravingTex, shadeTex } from "./c_tex41";
import { rbox, frameGeo, slabGeo, latheGeo, tubeGeo, ringGeo } from "./c_geo41";

const useDecorMats = () => useMemo(() => ({
  brass: new THREE.MeshStandardMaterial({ color: "#E2C47E", roughness: 0.22, metalness: 1.0, envMapIntensity: 1.2 }),
  brassDk: new THREE.MeshStandardMaterial({ color: "#A9874A", roughness: 0.3, metalness: 1.0, envMapIntensity: 1.0 }),
  gilt: new THREE.MeshStandardMaterial({ color: "#C9A55E", roughness: 0.35, metalness: 0.9, envMapIntensity: 0.9 }),
  pages: new THREE.MeshStandardMaterial({ map: canvasTex("c41r_pages", 64, 256, (c, w, h) => { c.fillStyle = "#E8E0CA"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(90,80,60,${0.08 + ((y * 37) % 11) / 90})`; c.fillRect(0, y, w, 1); } }), roughness: 0.9 }),
  dark: new THREE.MeshStandardMaterial({ color: "#0B0F16", roughness: 0.8 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#D8E6F8", transparent: true, opacity: 0.12, roughness: 0.04, depthWrite: false, envMapIntensity: 1.4 }),
  dial: new THREE.MeshStandardMaterial({ map: clockDialTex(), roughness: 0.45, envMapIntensity: 0.3 }),
  engr: new THREE.MeshStandardMaterial({ map: engravingTex(), roughness: 0.85, envMapIntensity: 0.15 }),
  shadeOut: new THREE.MeshStandardMaterial({ map: shadeTex(), emissiveMap: shadeTex(), emissive: new THREE.Color("#FFC27A"), emissiveIntensity: 0.75, roughness: 0.85 }),
  shadeIn: new THREE.MeshStandardMaterial({ color: "#FFE3B0", emissive: new THREE.Color("#FFC98A"), emissiveIntensity: 2.2, roughness: 0.9, side: THREE.BackSide }),
  wash: new THREE.MeshBasicMaterial({ map: canvasTex("c41r_wash", 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h * 0.42, 4, w / 2, h * 0.5, w / 2); g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.45, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }), color: "#FFB866", transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
}), []);

// ── the credenza ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const Credenza41 = ({ walnut, walnutDk, x0, x1, wallZ, h = 0.74, d = 0.46, children }) => {
  const D = useDecorMats();
  const L = x1 - x0, cx = (x0 + x1) / 2, zc = wallZ + 0.04 + d / 2, zf = zc + d / 2;
  const n = Math.round(L / 0.45), dw = (L - 0.06) / n, dh = h - 0.21, dy = 0.115 + dh / 2;
  const G = useMemo(() => ({
    plinth: rbox(L - 0.08, 0.08, d - 0.06, 0.006, 2),
    base: rbox(L + 0.01, 0.032, d + 0.01, 0.01, 3),
    body: rbox(L - 0.02, h - 0.15, d - 0.02, 0.008, 2),
    cove: rbox(L + 0.012, 0.02, d + 0.012, 0.009, 3),
    top: rbox(L + 0.05, 0.036, d + 0.03, 0.014, 4),
    door: rbox(dw - 0.012, dh, 0.022, 0.004, 2),
    panel: slabGeo(dw - 0.11, dh - 0.11, 0.014, 0.005, 0.004),
    mould: frameGeo(dw - 0.08, dh - 0.08, 0.016, 0.01, 0.002, 0.004),
    bplate: slabGeo(0.054, 0.026, 0.004, 0.001, 0.01),
    bail: tubeGeo(Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return [0.021 * Math.cos(a), -0.02 * Math.sin(a), 0.006 + 0.005 * Math.sin(a)]; }), 0.0026, 32, 8),
    escut: latheGeo([[0, 0], [0.011, 0], [0.011, 0.002], [0.008, 0.004], [0, 0.004]], 24),
  }), [L, d, h, dw, dh]);
  return (
    <group>
      <mesh geometry={G.plinth} material={walnutDk} position={[cx, 0.04, zc - 0.015]} />
      <mesh geometry={G.base} material={walnut} position={[cx, 0.096, zc]} />
      <mesh geometry={G.body} material={walnutDk} position={[cx, 0.08 + (h - 0.15) / 2, zc - 0.005]} />
      <mesh geometry={G.cove} material={walnut} position={[cx, h - 0.046, zc]} />
      <mesh geometry={G.top} material={walnut} position={[cx, h - 0.018, zc + 0.008]} />
      {Array.from({ length: n }, (_, i) => {
        const dx = x0 + 0.03 + dw * (i + 0.5), zd = zf - 0.006, zface = zd + 0.011;
        const pullX = dx + (i % 2 ? -1 : 1) * (dw / 2 - 0.05);
        return (
          <group key={i}>
            <mesh geometry={G.door} material={walnut} position={[dx, dy, zd]} />
            <mesh geometry={G.panel} material={walnut} position={[dx, dy, zface + 0.005]} />
            <mesh geometry={G.mould} material={walnut} position={[dx, dy, zface + 0.004]} />
            <group position={[pullX, dy + 0.03, zface - 0.001]}>
              <mesh geometry={G.bplate} material={D.brassDk} position={[0, 0, 0.002]} />
              <mesh geometry={G.bail} material={D.brass} position={[0, 0, 0.002]} />
            </group>
            <mesh geometry={G.escut} material={D.brass} position={[pullX, dy - 0.05, zface - 0.001]} rotation-x={Math.PI / 2} />
            <mesh position={[pullX, dy - 0.05, zface + 0.0035]} material={D.dark}><planeGeometry args={[0.0035, 0.009]} /></mesh>
          </group>
        );
      })}
      {children}
    </group>
  );
};

// ── the books between brass bookends (x0 → x1 along the wall; standing on y, their spines toward +z at zf) ─────────────────────────────
export const Books = ({ x0, y, zf, n = 9, seed = 0 }) => {
  const D = useDecorMats();
  const books = useMemo(() => {
    const out = []; let x = x0 + 0.012;
    for (let i = 0; i < n; i++) {
      const k = (i + seed) % 12, t = 0.032 + ((k * 7) % 5) * 0.004, hh = 0.25 + ((k * 5) % 4) * 0.012, dd = 0.19 + ((k * 3) % 3) * 0.01;
      const cover = new THREE.MeshStandardMaterial({ color: ["#1E3A5F", "#5A1F24", "#22402F", "#3A2A1C", "#2B2F3A", "#4A3420"][k % 6], roughness: 0.75 });
      const spine = new THREE.MeshStandardMaterial({ map: spineTex(k), roughness: 0.7, envMapIntensity: 0.3 });
      out.push({ x: x + t / 2, t, hh, dd, geo: rbox(t, hh, dd, 0.004, 2), mats: [cover, cover, D.pages, D.pages, spine, D.pages] });
      x += t + 0.0015;
    }
    return { out, x1: x };
  }, [x0, n, seed]);
  const end = (x, s) => (
    <group position={[x, y, zf - 0.1]}>
      <mesh material={D.brass} position={[0, 0.09, 0]}><boxGeometry args={[0.006, 0.18, 0.12]} /></mesh>
      <mesh material={D.brass} position={[s * 0.045, 0.003, 0]}><boxGeometry args={[0.09, 0.006, 0.12]} /></mesh>
      <mesh material={D.brassDk} position={[-s * 0.006, 0.14, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.022, 0.022, 0.008, 32]} /></mesh>
    </group>
  );
  return (
    <group>
      {end(x0 + 0.003, 1)}
      {books.out.map((b, i) => <mesh key={i} geometry={b.geo} material={b.mats} position={[b.x, y + 0.0065 + b.hh / 2, zf - b.dd / 2 - 0.01]} />)}
      {end(books.x1 + 0.004, -1)}
    </group>
  );
};

// ── a brass carriage clock ─────────────────────────────────────────────────────────────────────────────────────────────────────────
export const CarriageClock = ({ p, ry = 0 }) => {
  const D = useDecorMats();
  const G = useMemo(() => ({
    frame: frameGeo(0.1, 0.13, 0.012, 0.075, 0.002, 0.004),
    base: rbox(0.12, 0.016, 0.092, 0.004, 2),
    cornice: rbox(0.116, 0.014, 0.09, 0.004, 2),
    back: rbox(0.088, 0.118, 0.004, 0.001, 1),
    ring: ringGeo(0.036, 0.031, 0.005, 0.001, 64),
    handle: tubeGeo(Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return [0.04 * Math.cos(a), 0.03 * Math.sin(a), 0]; }), 0.003, 40, 8),
  }), []);
  return (
    <group position={p} rotation-y={ry}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <mesh key={i} material={D.brass} position={[sx * 0.05, 0.005, sz * 0.036]}><sphereGeometry args={[0.007, 16, 10]} /></mesh>)}
      <mesh geometry={G.base} material={D.brass} position={[0, 0.016, 0]} />
      {/* the case: a glazed brass frame (one piece) round a dark movement, the dial behind the front glass */}
      <mesh geometry={G.frame} material={D.brass} position={[0, 0.089, 0]} rotation-y={0} />
      <mesh geometry={G.back} material={D.brassDk} position={[0, 0.089, -0.02]} />
      <mesh material={D.brassDk} position={[0, 0.089, 0.006]}><boxGeometry args={[0.078, 0.108, 0.008]} /></mesh>
      <mesh position={[0, 0.098, 0.0115]} material={D.dial}><circleGeometry args={[0.034, 64]} /></mesh>
      <mesh geometry={G.ring} material={D.brass} position={[0, 0.098, 0.0135]} />
      <group position={[0, 0.098, 0.0146]} rotation-z={-1.1}><mesh material={D.dark} position={[0, 0.012, 0]}><boxGeometry args={[0.0028, 0.024, 0.0008]} /></mesh></group>
      <group position={[0, 0.098, 0.0154]} rotation-z={-3.6}><mesh material={D.dark} position={[0, 0.016, 0]}><boxGeometry args={[0.0018, 0.032, 0.0008]} /></mesh></group>
      <mesh position={[0, 0.089, 0.036]} material={D.glass} userData={{ noShadow: true }}><planeGeometry args={[0.078, 0.108]} /></mesh>
      <mesh geometry={G.cornice} material={D.brass} position={[0, 0.161, 0]} />
      <mesh geometry={G.handle} material={D.brass} position={[0, 0.168, 0]} />
    </group>
  );
};

// ── a small framed engraving on a brass easel ────────────────────────────────────────────────────────────────────────────────────────
export const FramedEngraving = ({ p, ry = 0 }) => {
  const D = useDecorMats();
  const G = useMemo(() => ({
    frame: frameGeo(0.25, 0.32, 0.028, 0.024, 0.005, 0.004),
    art: slabGeo(0.25 - 0.05, 0.32 - 0.05, 0.004, 0.0005, 0.001),
    back: slabGeo(0.24, 0.31, 0.004, 0.0008, 0.002),
  }), []);
  const lean = 0.2;
  return (
    <group position={p} rotation-y={ry}>
      {/* the easel: two front legs, a back leg, the ledge */}
      {[-0.07, 0.07].map((x, i) => <mesh key={i} material={D.brassDk} position={[x, 0.16, -0.015]} rotation-x={-lean}><cylinderGeometry args={[0.004, 0.004, 0.33, 10]} /></mesh>)}
      <mesh material={D.brassDk} position={[0, 0.13, -0.09]} rotation-x={0.42}><cylinderGeometry args={[0.004, 0.004, 0.28, 10]} /></mesh>
      <mesh material={D.brass} position={[0, 0.03, 0.012]}><boxGeometry args={[0.2, 0.008, 0.03]} /></mesh>
      <group position={[0, 0.034 + 0.16 * Math.cos(lean), 0.012 - 0.16 * Math.sin(lean) + 0.002]} rotation-x={-lean}>
        <mesh geometry={G.frame} material={D.gilt} />
        <mesh geometry={G.art} material={D.engr} position={[0, 0, 0.012 - 0.006 - 0.002]} />
        <mesh geometry={G.back} material={D.dark} position={[0, 0, -0.012 + 0.0015]} />
      </group>
    </group>
  );
};

// ── the wall sconce ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const Sconce41 = ({ x, y, z0 }) => {
  const D = useDecorMats();
  const G = useMemo(() => ({
    plate: slabGeo(0.08, 0.17, 0.012, 0.003, 0.03),
    boss: latheGeo([[0, 0], [0.026, 0], [0.026, 0.006], [0.018, 0.016], [0.012, 0.022], [0, 0.022]], 32),
    arm: tubeGeo([[0, -0.01, 0.02], [0, -0.03, 0.06], [0, -0.02, 0.11], [0, 0.03, 0.15], [0, 0.09, 0.165]], 0.0075, 48, 12),
    cup: latheGeo([[0, 0.0], [0.012, 0], [0.035, 0.015], [0.04, 0.022], [0.036, 0.024], [0.014, 0.018], [0.012, 0.024], [0.012, 0.075], [0, 0.075]], 40),
    shade: new THREE.CylinderGeometry(0.075, 0.098, 0.165, 64, 1, true),
    sleeve: new THREE.CylinderGeometry(0.072, 0.095, 0.16, 48, 1, true),
    rimT: new THREE.TorusGeometry(0.0755, 0.0028, 8, 64),
    rimB: new THREE.TorusGeometry(0.0985, 0.0028, 8, 64),
    rod: new THREE.CylinderGeometry(0.0022, 0.0022, 1, 8),
    screw: (() => { const q = new THREE.SphereGeometry(0.004, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2); q.rotateX(Math.PI / 2); return q; })(),
  }), []);
  const fy = 0.09, fz = 0.165, sy = fy + 0.075 + 0.06;   // the fitter; the shade's centre
  return (
    <group position={[x, y, z0]}>
      <mesh geometry={G.plate} material={D.brassDk} position={[0, 0, 0.004]} />
      {[-0.058, 0.058].map((yy) => <mesh key={yy} geometry={G.screw} material={D.brass} position={[0, yy, 0.0098]} />)}
      <mesh geometry={G.boss} material={D.brass} position={[0, -0.01, 0.009]} rotation-x={Math.PI / 2} />
      <mesh geometry={G.arm} material={D.brass} />
      <mesh geometry={G.cup} material={D.brass} position={[0, fy, fz]} />
      {/* the spider: three rods from the socket's top to the shade's upper ring */}
      {[0, 1, 2].map((i) => { const a = (i / 3) * Math.PI * 2 + 0.5, r = 0.073, top = sy + 0.0825; const sx = Math.cos(a) * r, sz = Math.sin(a) * r; const L = Math.hypot(sx, sz, top - (fy + 0.075)); const mid = [sx / 2, (top + fy + 0.075) / 2, fz + sz / 2];
        const dir = new THREE.Vector3(sx, top - (fy + 0.075), sz).normalize(); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        return <mesh key={i} geometry={G.rod} material={D.brass} position={mid} quaternion={q} scale={[1, L, 1]} />; })}
      <mesh geometry={G.shade} material={D.shadeOut} position={[0, sy, fz]} userData={{ noShadow: true }} />
      <mesh geometry={G.sleeve} material={D.shadeIn} position={[0, sy, fz]} userData={{ noShadow: true }} />
      <mesh geometry={G.rimT} material={D.brass} position={[0, sy + 0.0825, fz]} rotation-x={Math.PI / 2} />
      <mesh geometry={G.rimB} material={D.brass} position={[0, sy - 0.0825, fz]} rotation-x={Math.PI / 2} />
      {/* the warm scallop the shade throws on the panelling (above and below it) */}
      <mesh position={[0, sy - 0.02, 0.0015]} material={D.wash} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[0.7, 0.95]} /></mesh>
      <pointLight position={[0, sy, fz + 0.03]} intensity={0.7} distance={2.4} decay={2} color="#FFC487" />
    </group>
  );
};
