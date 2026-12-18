// @ts-nocheck
// ★ V45 builder E — THE MULTIPLYING MACHINE (lesson, part 2): "It's a number of shares times today's price. Change the price, and the
//   fortune changes with it."  A blued-steel-and-brass calculating machine, 0.98 m wide and 1.36 m tall, laid out for the 9:16 frame:
//     top row      SHARES (a brass magazine of share certificates, clamped, a locking pin, the flag UNCHANGED)   ×   TODAY'S PRICE (a dial:
//                  LOWER — HIGHER, the marks JUN 12 and DEC 17, a blued needle)
//     the window   the exposed train under ONE pane of glass: the crank's pinion A(12) → B(30) · B′(16) → C(28) · C′(14) → D(28) · D′(14) →
//                  E(21): four reductions, 13.1 : 1, each stage on its own layer; a balance wheel that never stops (the machine is alive)
//     =  FORTUNE   the legend, and under it the register: $ and 13 ivory number wheels with their commas ($1,100,000,000,000)
//   Everything is driven from ONE state object `A` (the station computes it from the take): crank angle, needle, pin, flag, wheels.
//   Machine-local coordinates: y 0 = the bench top, the front face at z +0.20, x 0 = the centre line.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { bevelBox } from "./mx";
import { CertSheet45, brass, steel, darkSteel, LOOK } from "./p45_props";
import { FIGURE } from "./fonts3d";
import { plateTex, plateGlow, dialTex, wheelTex, DIAL, faceTex, glassTex, shutterTex } from "./e45_tex";
import { STAGES, SHAFTS, NSHAFT, train, toothPts } from "./e45_gears";

export const MC = { W: 0.98, y0: 0.08, y1: 1.36, zf: 0.2, D: 0.4 };
// ── the FORTUNE register's cells ────────────────────────────────────────────────────────────────────────────────────────
export const REG = (() => {
  const cell = 0.0584, lead = 1.38 * cell, gap = 0.34 * cell, total = cell + lead + 12 * cell + 3 * gap;
  const xL = -total / 2, y = 0.27, R = 0.175, half = 0.059;
  const dollar = xL + cell / 2, leadX = xL + cell + lead / 2;
  const xs = [], commas = [];
  let x = xL + cell + lead;
  for (let g = 0; g < 4; g++) { for (let k = 0; k < 3; k++) { xs.push(x + cell / 2); x += cell; } if (g < 3) { commas.push(x + gap / 2); x += gap; } }
  const slide = leadX + lead / 2 - 0.004 - (cell - 0.008) / 2 - dollar;
  // the shutter that closes the window the $ leaves: from the window's left edge to 4 mm under the $'s home position
  const shX0 = xL + 0.0005, shX1 = dollar + slide - (cell - 0.008) / 2 + 0.004;
  return { cell, lead, gap, total, xL, y, R, half, dollar, leadX, xs, commas, zc: 0.192 - R, slide, shX: (shX0 + shX1) / 2, shW: shX1 - shX0, shH: 2 * half + 0.006, shUp: 2 * half + 0.009 };
})();
// ── the gear train (the numbers live in e45_gears.ts) ──
const gearGeo = (N, MOD, thick, spokes) => {
  const pts = toothPts(N, MOD), s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  const r = (MOD * N) / 2, rim = r - 1.15 * MOD - 0.009, hub = 0.016;
  if (spokes && rim > hub + 0.012) {
    const w = (2 * Math.PI) / spokes, pad = 0.5 * (0.011 / ((rim + hub) / 2));
    for (let k = 0; k < spokes; k++) {
      const a0 = k * w + pad, a1 = (k + 1) * w - pad, h = new THREE.Path();
      h.absarc(0, 0, rim, a0, a1, false); h.absarc(0, 0, hub, a1 - pad * 0.4, a0 + pad * 0.4, true); h.closePath();
      s.holes.push(h);
    }
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: thick - 0.0012, bevelEnabled: true, bevelThickness: 0.0006, bevelSize: 0.0005, bevelSegments: 1, curveSegments: 10 });
  g.translate(0, 0, -(thick - 0.0012) / 2);
  return g;
};
// ── small print ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const tileTex = (key, ch) => canvasTex("e45_tile_" + key, 256, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#EDE7D3"); g.addColorStop(0.5, "#F7F2E2"); g.addColorStop(1, "#E3DCC6"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(90,80,50,${rnd(i) * 0.04})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); }
  c.fillStyle = "#0E1B33";
  if (ch === "$") {
    // the same figure height as the wheels' numerals (0.096 m of the tile's 0.114 m); the $'s own strokes overhang it a little
    c.font = `400 200px ${FIGURE}`; c.textAlign = "center"; c.textBaseline = "alphabetic";
    const cap = h * 0.80, px = (200 * cap) / (c.measureText("0").actualBoundingBoxAscent || 175); c.font = `400 ${px}px ${FIGURE}`;
    const m = c.measureText("$"), mw = m.width, sq = Math.min(1, (w * 0.84) / mw), up = m.actualBoundingBoxAscent || cap, dn = m.actualBoundingBoxDescent || 0;
    c.save(); c.translate(w / 2, h / 2 + (up - dn) / 2); c.scale(sq, 1); c.fillText("$", 0, 0); c.restore();
  } else {                                                       // the comma: a dot and its tail, at the foot of the figures
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.3;
    c.beginPath(); c.arc(cx, cy - r * 0.2, r, 0, 6.29); c.fill();
    c.beginPath(); c.moveTo(cx + r, cy - r * 0.2); c.quadraticCurveTo(cx + r * 0.9, cy + r * 2.1, cx - r * 1.0, cy + r * 3.0); c.lineTo(cx - r * 0.3, cy + r * 0.5); c.closePath(); c.fill();
  }
});
const perlTex = () => canvasTex("e45_perlage", 1024, 512, (c, w, h) => {
  c.fillStyle = "#6F7F96"; c.fillRect(0, 0, w, h);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 24; i++) {
    const x = i * 44 + (j % 2) * 22, y = j * 44, g = c.createRadialGradient(x, y, 2, x, y, 30);
    g.addColorStop(0, "rgba(235,242,255,0.5)"); g.addColorStop(0.6, "rgba(120,140,170,0.25)"); g.addColorStop(1, "rgba(30,44,66,0.5)");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 30, 0, 6.29); c.fill();
  }
});
const lerp = (a, b, t) => a + (b - a) * t;
// two constant, shadowless spots that belong to the machine: the warm pool the hood throws on the FORTUNE row, and a cool raking light
// from the upper left that models the face (bezels, screws, plates stand out of it). Neither follows the camera or changes in time.
const RegLamp = () => {
  const T1 = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, REG.y - 0.02, 0.19); return o; }, []);
  const T2 = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0.1, 0.72, 0.2); return o; }, []);
  return (
    <group>
      <primitive object={T1} /><primitive object={T2} />
      <spotLight position={[0, 0.74, 1.0]} target={T1} color="#FFD9A8" intensity={1.15} angle={0.56} penumbra={1} decay={2} distance={2.2} />
      <spotLight position={[-1.7, 1.75, 1.15]} target={T2} color="#DCE8FF" intensity={7} angle={0.5} penumbra={0.9} decay={2} distance={4.2} />
    </group>
  );
};
// ── the machine ─────────────────────────────────────────────────────────────────────────────────────────────────────────
// A = { crank (rad, + = anticlockwise from the front), needle (deg, clockwise from straight up), pin (m above its seat), flag (0…1),
//       spin (0…1, the ×), glow: { shares, times, price, fortune }, wheels: { lead, d: [12 digit positions] }, dollar (0…1), wob: [5], f }
export const Machine = ({ A }) => {
  const M = useMemo(() => {
    const casing = new THREE.MeshPhysicalMaterial({ color: "#1A3358", metalness: 0.7, roughness: 0.36, clearcoat: 0.55, clearcoatRoughness: 0.22 });
    const dark = new THREE.MeshStandardMaterial({ color: "#0A1626", metalness: 0.6, roughness: 0.55 });
    const blued = new THREE.MeshPhysicalMaterial({ color: "#1C3F86", metalness: 1, roughness: 0.22, clearcoat: 0.4 });
    const ivory = new THREE.MeshPhysicalMaterial({ color: "#EFE9D6", roughness: 0.4, clearcoat: 0.4, clearcoatRoughness: 0.3 });
    const paper = new THREE.MeshStandardMaterial({ color: "#E6E0CC", roughness: 0.9 });
    const ebony = new THREE.MeshPhysicalMaterial({ color: "#0B0D12", roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 });
    // the pane: ONE transparent layer. Its faint tint and its fixed reflection (two diagonal streaks of the room's window light) are
    // painted into the pane's own alpha + emissive maps — it never depends on the view, so it can never flicker
    const gt = glassTex();
    const glass = new THREE.MeshBasicMaterial({ color: "#DCE9FF", transparent: true, alphaMap: gt, depthWrite: false });
    const ft = faceTex(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(1 / MC.W, 1 / (MC.y1 - MC.y0)); ft.offset.set(0.5, -MC.y0 / (MC.y1 - MC.y0)); ft.needsUpdate = true;
    const face = new THREE.MeshPhysicalMaterial({ map: ft, metalness: 0.62, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.24 });
    const st = shutterTex();
    const shutter = new THREE.MeshStandardMaterial({ map: st, metalness: 0.85, roughness: 0.36, emissive: "#FFFFFF", emissiveMap: st, emissiveIntensity: 0.1 });
    const lens = new THREE.MeshPhysicalMaterial({ color: "#DCEBFF", roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false });
    const lampGlow = new THREE.MeshStandardMaterial({ color: "#4A3414", emissive: "#FFD49A", emissiveIntensity: 2.2, roughness: 0.5 });
    const pt = perlTex(); const perl = new THREE.MeshStandardMaterial({ map: pt, metalness: 0.85, roughness: 0.42, color: "#93A6C4" });
    const wt = wheelTex(false), wl = wheelTex(true); wt.wrapS = wl.wrapS = THREE.RepeatWrapping;
    const wheel = new THREE.MeshStandardMaterial({ map: wt, roughness: 0.46, emissive: "#FFFFFF", emissiveMap: wt, emissiveIntensity: 0.2 });
    const wheelL = new THREE.MeshStandardMaterial({ map: wl, roughness: 0.46, emissive: "#FFFFFF", emissiveMap: wl, emissiveIntensity: 0.2 });
    const tl = (key, ch) => { const t = tileTex(key, ch); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.46, emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0.2 }); };
    const dial = new THREE.MeshPhysicalMaterial({ map: dialTex(), roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.12, emissive: "#FFFFFF", emissiveMap: dialTex(), emissiveIntensity: 0.1 });
    const plate = (key, lines, w, h) => new THREE.MeshStandardMaterial({ map: plateTex(key, lines, w, h), metalness: 0.9, roughness: 0.34, emissive: "#FFD08A", emissiveMap: plateGlow(key, lines, w, h), emissiveIntensity: 0 });
    return {
      casing, dark, blued, ivory, paper, ebony, glass, face, shutter, lens, lampGlow, perl, wheel, wheelL, dollar: tl("dollar", "$"), comma: tl("comma", ","), dial,
      pShares: plate("shares", [{ t: "NUMBER OF", px: 58, y: 0.335, track: 14 }, { t: "SHARES", px: 128, y: 0.86, track: 14 }], 1024, 270),
      pPrice: plate("price", [{ t: "TODAY\u2019S", px: 58, y: 0.335, track: 14 }, { t: "PRICE", px: 128, y: 0.86, track: 14 }], 1024, 270),
      pFortune: plate("fortune", [{ t: "FORTUNE", px: 158, y: 0.79, track: 22 }], 1536, 234),
      pFlag: plate("unch", [{ t: "UNCHANGED", px: 106, y: 0.76, track: 8 }], 800, 190),
      gilt: new THREE.MeshStandardMaterial({ color: "#F0CB6E", metalness: 0.75, roughness: 0.26, emissive: "#7A5510", emissiveIntensity: 0.55 }),
      jewel: new THREE.MeshStandardMaterial({ color: "#5A1408", emissive: "#FF7A3A", emissiveIntensity: 1.6, roughness: 0.2 }),
      ring: () => new THREE.MeshStandardMaterial({ color: "#3A2A10", emissive: "#FFC97A", emissiveIntensity: 0, roughness: 0.5 }),
    };
  }, []);
  const R2 = useMemo(() => ({ times: M.ring(), eq: M.ring() }), []);
  const B = brass(0.28), Bs = brass(0.42), S = steel(0.3), DS = darkSteel(0.45);
  const G = useMemo(() => {
    const { W, y0, y1 } = MC, H = y1 - y0;
    // the front plate: one sheet with the gear window and the register's windows cut out of it
    const s = new THREE.Shape(); s.moveTo(-W / 2, y0); s.lineTo(W / 2, y0); s.lineTo(W / 2, y1); s.lineTo(-W / 2, y1); s.closePath();
    const hole = (x0, x1, ya, yb, r = 0.004) => { const h = new THREE.Path(); h.moveTo(x0 + r, ya); h.lineTo(x1 - r, ya); h.quadraticCurveTo(x1, ya, x1, ya + r); h.lineTo(x1, yb - r); h.quadraticCurveTo(x1, yb, x1 - r, yb); h.lineTo(x0 + r, yb); h.quadraticCurveTo(x0, yb, x0, yb - r); h.lineTo(x0, ya + r); h.quadraticCurveTo(x0, ya, x0 + r, ya); s.holes.push(h); };
    hole(-0.42, 0.42, 0.475, 0.845, 0.008);
    const hw = REG.cell / 2 - 0.0025;
    hole(REG.xL + 0.0025, REG.xL + REG.cell + REG.lead - 0.0025, REG.y - REG.half, REG.y + REG.half);
    REG.xs.forEach((x) => hole(x - hw, x + hw, REG.y - REG.half, REG.y + REG.half));
    const front = new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.001, bevelSegments: 2, curveSegments: 6 });
    front.translate(0, 0, MC.zf - 0.005);
    const frame = (w, h, bar, depth, r = 0.004) => {
      const f = new THREE.Shape(); f.moveTo(-w / 2, -h / 2); f.lineTo(w / 2, -h / 2); f.lineTo(w / 2, h / 2); f.lineTo(-w / 2, h / 2); f.closePath();
      const q = new THREE.Path(); const a = w / 2 - bar, b = h / 2 - bar; q.moveTo(-a, -b); q.lineTo(-a, b); q.lineTo(a, b); q.lineTo(a, -b); q.closePath(); f.holes.push(q);
      return new THREE.ExtrudeGeometry(f, { depth: depth - 0.002, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.0012, bevelSegments: 2 });
    };
    // the ×: one casting (a saltire), and the dial's bezel (a turned ring)
    const xs = new THREE.Shape(), a = 0.052, b = 0.011;
    [[b, b], [a, b], [a, -b], [b, -b], [b, -a], [-b, -a], [-b, -b], [-a, -b], [-a, b], [-b, b], [-b, a], [b, a]].forEach(([x, y], i) => (i ? xs.lineTo(x, y) : xs.moveTo(x, y))); xs.closePath();
    const cross = new THREE.ExtrudeGeometry(xs, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 3 }); cross.rotateZ(Math.PI / 4);
    const bez = new THREE.LatheGeometry([[0.188, 0], [0.186, 0.012], [0.179, 0.023], [0.168, 0.026], [0.1595, 0.021], [0.1565, 0.01]].map(([r, z]) => new THREE.Vector2(r, z)), 96); bez.rotateX(Math.PI / 2);
    const ns = new THREE.Shape();
    [[0, 0.112], [0.0032, 0.03], [0.0058, 0.006], [0.0045, -0.016], [0.0105, -0.03], [0.0075, -0.043], [0, -0.047], [-0.0075, -0.043], [-0.0105, -0.03], [-0.0045, -0.016], [-0.0058, 0.006], [-0.0032, 0.03]].forEach(([x, y], i) => (i ? ns.lineTo(x, y) : ns.moveTo(x, y))); ns.closePath();
    const needle = new THREE.ExtrudeGeometry(ns, { depth: 0.0014, bevelEnabled: true, bevelThickness: 0.0005, bevelSize: 0.0005, bevelSegments: 1 });
    const drum = (w) => { const g = new THREE.CylinderGeometry(REG.R, REG.R, w, 96, 1, true); g.rotateZ(-Math.PI / 2); return g; };
    const gears = STAGES.map((st) => ({ a: st.noA ? null : gearGeo(st.n1, st.m, 0.011, 0), b: gearGeo(st.n2, st.m, 0.009, st.n2 >= 28 ? 6 : st.n2 >= 20 ? 5 : 0) }));
    // a corner plate of the face (a quarter fan with a scalloped inner edge), an oil can's body, the loupe's ring, the lamp's hood
    const cs = new THREE.Shape(); cs.moveTo(0, 0); cs.lineTo(0.082, 0); cs.quadraticCurveTo(0.074, 0.03, 0.05, 0.034); cs.quadraticCurveTo(0.046, 0.046, 0.034, 0.05); cs.quadraticCurveTo(0.03, 0.074, 0, 0.082); cs.closePath();
    const corner = new THREE.ExtrudeGeometry(cs, { depth: 0.003, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.001, bevelSegments: 2, curveSegments: 12 });
    const can = new THREE.LatheGeometry([[0, 0], [0.04, 0], [0.042, 0.004], [0.042, 0.012], [0.04, 0.016], [0.039, 0.05], [0.036, 0.058], [0.014, 0.092], [0.011, 0.098], [0.011, 0.108], [0.0135, 0.11], [0.0135, 0.118], [0.009, 0.121], [0, 0.121]].map(([r, y]) => new THREE.Vector2(r, y)), 64);
    const hs = new THREE.Shape(); hs.moveTo(0, 0); hs.lineTo(0.004, 0.012); hs.lineTo(0.03, 0.02); hs.lineTo(0.05, 0.008); hs.lineTo(0.05, 0.004); hs.lineTo(0.03, 0.015); hs.lineTo(0.007, 0.008); hs.lineTo(0.004, 0); hs.closePath();
    const hood = new THREE.ExtrudeGeometry(hs, { depth: REG.total + 0.03, bevelEnabled: false }); hood.rotateY(-Math.PI / 2); hood.translate((REG.total + 0.03) / 2, 0, 0);
    // the balance wheel: a rim on three arms
    const bs = new THREE.Shape(); bs.absarc(0, 0, 0.04, 0, 6.2832, false);
    for (let k = 0; k < 3; k++) { const h = new THREE.Path(), a0 = (k * 2 * Math.PI) / 3 + 0.14, a1 = ((k + 1) * 2 * Math.PI) / 3 - 0.14; h.absarc(0, 0, 0.029, a0, a1, false); h.absarc(0, 0, 0.009, a1 - 0.5, a0 + 0.5, true); h.closePath(); bs.holes.push(h); }
    const bal = new THREE.ExtrudeGeometry(bs, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0008, bevelSegments: 1, curveSegments: 48 });
    const screw = new THREE.SphereGeometry(0.0062, 16, 10); screw.scale(1, 1, 0.45);
    return { front, frame, cross, bez, needle, drumN: drum(REG.cell - 0.003), drumL: drum(REG.lead - 0.003), gears, bal, screw, corner, can, hood };
  }, []);
  const frames = useMemo(() => ({
    win: G.frame(0.884, 0.414, 0.024, 0.012), reg: G.frame(REG.total + 0.05, 2 * REG.half + 0.05, 0.02, 0.011), mag: G.frame(0.3, 0.215, 0.019, 0.01),
  }), []);
  // ── state ──
  M.pShares.emissiveIntensity = 1.9 * A.glow.shares; M.pPrice.emissiveIntensity = 1.9 * A.glow.price; M.pFortune.emissiveIntensity = 1.9 * A.glow.fortune;
  M.pFlag.emissiveIntensity = 1.9 * A.flag + 2.6 * (A.glint ?? 0); R2.times.emissiveIntensity = 2.4 * A.glow.times; R2.eq.emissiveIntensity = 2.4 * A.glow.fortune;
  const th = train(A.crank).map((t, i) => t + (A.wob?.[i] ?? 0));
  const { W, y0, y1, zf } = MC, H = y1 - y0, yc = (y0 + y1) / 2;
  const MAG = [-0.285, 1.105], DL = [0.285, 1.16], XS = [-0.012, 1.135];
  const screws = [];
  for (let k = 0; k <= 8; k++) for (const sx of [-1, 1]) screws.push([sx * (W / 2 - 0.034), y0 + 0.03 + (k * (H - 0.06)) / 8]);
  for (let k = 1; k < 6; k++) for (const y of [y0 + 0.022, y1 - 0.02]) screws.push([-W / 2 + 0.034 + (k * (W - 0.068)) / 6, y]);
  const bal = 0.75 * Math.sin((2 * Math.PI * A.f) / 26);                               // the balance: ±43°, 26 f a swing
  return (
    <group>
      {/* feet, base, cornice */}
      {[-1, 1].map((sx) => [-1, 1].map((sz) => <mesh key={sx + "" + sz} position={[sx * 0.43, 0.011, sz * 0.2]} material={B}><cylinderGeometry args={[0.03, 0.036, 0.022, 32]} /></mesh>))}
      <mesh geometry={bevelBox(1.0, 0.058, 0.5, 0.008)} material={DS} position={[0, 0.051, 0]} />
      <mesh geometry={bevelBox(1.01, 0.012, 0.51, 0.004)} material={B} position={[0, 0.03, 0]} />
      <mesh geometry={bevelBox(1.0, 0.03, 0.46, 0.008)} material={DS} position={[0, y1 + 0.016, 0]} />
      <mesh geometry={bevelBox(1.01, 0.01, 0.47, 0.004)} material={B} position={[0, y1 + 0.006, 0]} />
      {[-1, 1].map((sx) => <mesh key={"fin" + sx} position={[sx * 0.45, y1 + 0.046, 0.17]} material={B}><sphereGeometry args={[0.016, 32, 20]} /></mesh>)}
      {/* the shell (open at the front) and its front plate */}
      <mesh geometry={bevelBox(W, H, 0.012, 0.003)} material={M.casing} position={[0, yc, -0.194]} />
      {[-1, 1].map((sx) => <mesh key={"sd" + sx} geometry={bevelBox(0.012, H, MC.D - 0.012, 0.003)} material={M.casing} position={[sx * (W / 2 - 0.006), yc, -0.006]} />)}
      {[y0 + 0.006, y1 - 0.006].map((y) => <mesh key={"tb" + y} geometry={bevelBox(W - 0.024, 0.012, MC.D - 0.012, 0.003)} material={M.casing} position={[0, y, -0.006]} />)}
      <mesh geometry={G.front} material={M.face} />
      {[-1, 1].map((sx) => <mesh key={"st" + sx} geometry={bevelBox(0.02, H + 0.004, 0.02, 0.004)} material={B} position={[sx * (W / 2 - 0.004), yc, zf - 0.004]} />)}
      {screws.map(([x, y], i) => <mesh key={"sc" + i} geometry={G.screw} material={B} position={[x, y, zf + 0.0005]} />)}

      {/* ── SHARES: the magazine of certificates, clamped; the locking pin; the flag ── */}
      <group position={[MAG[0], MAG[1], 0]}>
        <mesh geometry={bevelBox(0.3, 0.215, 0.01, 0.003)} material={Bs} position={[0, 0, zf + 0.005]} />
        <mesh geometry={bevelBox(0.272, 0.187, 0.022, 0.0015)} material={M.paper} position={[0, 0, zf + 0.0215]} />
        <group position={[0.004, 0.004, zf + 0.0385]} rotation={[0, 0, 0.028]}><CertSheet45 co="tesla" rotation={[Math.PI / 2, 0, 0]} scale={0.84} /></group>
        <CertSheet45 co="spacex" position={[0, 0, zf + 0.0445]} rotation={[Math.PI / 2, 0, 0]} scale={0.84} />
        <mesh geometry={frames.mag} material={B} position={[0, 0, zf + 0.05]} />
        {[-1, 1].map((sx) => [-1, 1].map((sy) => <mesh key={sx + "p" + sy} position={[sx * 0.1405, sy * 0.098, zf + 0.03]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.0055, 0.0055, 0.04, 20]} /></mesh>))}
        {[-1, 1].map((sx) => [-1, 1].map((sy) => <mesh key={sx + "n" + sy} position={[sx * 0.1405, sy * 0.098, zf + 0.0615]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.009, 0.009, 0.005, 6]} /></mesh>))}
        {/* the lock: a guide on the case, a lug on the clamp frame, the pin through both */}
        <mesh geometry={bevelBox(0.046, 0.018, 0.058, 0.003)} material={B} position={[0.094, 0.177, zf + 0.029]} />
        <mesh geometry={bevelBox(0.046, 0.026, 0.02, 0.003)} material={B} position={[0.094, 0.1205, zf + 0.05]} />
        <group position={[0.094, 0.112 + A.pin, zf + 0.05]}>
          <mesh position={[0, 0.0375, 0]} material={S}><cylinderGeometry args={[0.0052, 0.0052, 0.075, 24]} /></mesh>
          <mesh position={[0, 0.082, 0]} material={B}><cylinderGeometry args={[0.0135, 0.0135, 0.014, 32]} /></mesh>
          <mesh position={[0, 0.0915, 0]} material={B}><sphereGeometry args={[0.0075, 24, 14]} /></mesh>
        </group>
        {/* the flag: hinged on the clamp frame's top edge, lying back until the pin is home */}
        <group position={[-0.052, 0.1085, zf + 0.054]} rotation={[(Math.PI / 2) * (1 - A.flagAng), 0, 0]}>
          <mesh geometry={bevelBox(0.19, 0.045, 0.004, 0.0015)} material={[Bs, Bs, Bs, Bs, M.pFlag, Bs]} position={[0, 0.0245, 0]} />
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={S}><cylinderGeometry args={[0.003, 0.003, 0.2, 16]} /></mesh>
        </group>
      </group>
      <mesh geometry={bevelBox(0.31, 0.082, 0.006, 0.002)} material={[B, B, B, B, M.pShares, B]} position={[MAG[0], 0.91, zf + 0.003]} />

      {/* ── × ── */}
      <group position={[XS[0], XS[1], 0]}>
        <mesh position={[0, 0, zf + 0.004]} rotation={[Math.PI / 2, 0, 0]} material={M.dark}><cylinderGeometry args={[0.07, 0.07, 0.008, 64]} /></mesh>
        <mesh position={[0, 0, zf + 0.009]} material={R2.times}><torusGeometry args={[0.064, 0.0032, 12, 72]} /></mesh>
        <mesh geometry={G.cross} material={B} position={[0, 0, zf + 0.011]} rotation={[0, 0, (Math.PI / 2) * A.spin]} />
      </group>

      {/* ── TODAY'S PRICE: the dial and its needle ── */}
      <group position={[DL[0], DL[1], 0]}>
        <mesh geometry={G.bez} material={B} position={[0, 0, zf]} />
        <mesh position={[0, 0, zf + 0.014]} material={M.dial}><circleGeometry args={[0.1575, 96]} /></mesh>
        <group position={[0, 0, zf + 0.0205]} rotation={[0, 0, (-A.needle * Math.PI) / 180]}><mesh geometry={G.needle} material={M.blued} /></group>
        <mesh position={[0, 0, zf + 0.02]} rotation={[Math.PI / 2, 0, 0]} material={B}><cylinderGeometry args={[0.012, 0.014, 0.012, 32]} /></mesh>
        <mesh position={[0, 0, zf + 0.027]} material={S}><sphereGeometry args={[0.006, 20, 12]} /></mesh>
      </group>
      <mesh geometry={bevelBox(0.31, 0.082, 0.006, 0.002)} material={[B, B, B, B, M.pPrice, B]} position={[DL[0], 0.91, zf + 0.003]} />

      {/* ── the gear window ── */}
      <mesh position={[0, 0.66, 0.062]} material={M.perl}><boxGeometry args={[0.86, 0.39, 0.004]} /></mesh>
      {[[0, 0.851, 0.86, 0.012], [0, 0.469, 0.86, 0.012]].map(([x, y, w, h], i) => <mesh key={"lh" + i} position={[x, y, 0.127]} material={DS}><boxGeometry args={[w, h, 0.126]} /></mesh>)}
      {[-1, 1].map((sx) => <mesh key={"lv" + sx} position={[sx * 0.426, 0.66, 0.127]} material={DS}><boxGeometry args={[0.012, 0.37, 0.126]} /></mesh>)}
      <mesh geometry={frames.win} material={B} position={[0, 0.66, zf]} />
      <mesh position={[0, 0.66, zf - 0.0025]} material={M.glass} userData={{ noShadow: true }}><planeGeometry args={[0.842, 0.372]} /></mesh>
      {SHAFTS.map(([x, y], i) => {
        const drv = STAGES.map((st, k) => ({ st, k })).filter(({ st }) => st.from === i && !st.noA), drn = STAGES.map((st, k) => ({ st, k })).filter(({ st }) => st.to === i);
        const zTop = Math.max(...drv.map(({ st }) => st.z), ...drn.map(({ st }) => st.z)) + 0.012;
        return (
          <group key={"sh" + i} position={[x, y, 0]}>
            <mesh position={[0, 0, 0.066]} rotation={[Math.PI / 2, 0, 0]} material={B}><cylinderGeometry args={[0.011, 0.013, 0.006, 32]} /></mesh>
            <mesh position={[0, 0, (0.064 + zTop) / 2]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.0042, 0.0042, zTop - 0.064, 20]} /></mesh>
            <group rotation={[0, 0, th[i]]}>
              {drv.map(({ st, k }) => <mesh key={"a" + k} geometry={G.gears[k].a} material={i % 2 ? B : S} position={[0, 0, st.z]} />)}
              {drn.map(({ st, k }) => <mesh key={"b" + k} geometry={G.gears[k].b} material={st.noA ? S : i % 2 ? B : Bs} position={[0, 0, st.z]} />)}
              {i > 0 && <mesh position={[0, 0, zTop]} rotation={[Math.PI / 2, 0, 0]} material={M.blued}><cylinderGeometry args={[0.007, 0.007, 0.004, 6]} /></mesh>}
            </group>
          </group>
        );
      })}
      {/* the crank: its shaft comes through a brass bush in the glass */}
      <group position={[SHAFTS[0][0], SHAFTS[0][1], 0]}>
        <mesh position={[0, 0, zf + 0.004]} rotation={[Math.PI / 2, 0, 0]} material={B}><cylinderGeometry args={[0.017, 0.02, 0.02, 40]} /></mesh>
        <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.0062, 0.0062, 0.1, 24]} /></mesh>
        <group rotation={[0, 0, A.crank + 1.05]}>
          <mesh position={[0, 0, zf + 0.052]} rotation={[Math.PI / 2, 0, 0]} material={B}><cylinderGeometry args={[0.016, 0.016, 0.014, 32]} /></mesh>
          <mesh geometry={bevelBox(0.094, 0.017, 0.008, 0.003)} material={B} position={[0.038, 0, zf + 0.052]} />
          <mesh position={[0.076, 0, zf + 0.052]} rotation={[Math.PI / 2, 0, 0]} material={B}><cylinderGeometry args={[0.012, 0.012, 0.012, 32]} /></mesh>
          <mesh position={[0.076, 0, zf + 0.083]} rotation={[Math.PI / 2, 0, 0]} material={M.ebony}><cylinderGeometry args={[0.011, 0.0135, 0.05, 32]} /></mesh>
          <mesh position={[0.076, 0, zf + 0.108]} material={M.ebony}><sphereGeometry args={[0.0128, 24, 16]} /></mesh>
        </group>
      </group>
      {/* the balance (the machine's pulse): it swings the whole time */}
      <group position={[-0.31, 0.545, 0]}>
        <mesh position={[0, 0, 0.066]} rotation={[Math.PI / 2, 0, 0]} material={B}><cylinderGeometry args={[0.011, 0.013, 0.006, 32]} /></mesh>
        <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.003, 0.003, 0.07, 16]} /></mesh>
        <group rotation={[0, 0, bal]}><mesh geometry={G.bal} material={M.gilt} position={[0, 0, 0.116]} /><mesh position={[0.0345, 0, 0.1275]} material={M.blued}><sphereGeometry args={[0.0042, 12, 8]} /></mesh><mesh position={[-0.0345, 0, 0.1275]} material={M.blued}><sphereGeometry args={[0.0042, 12, 8]} /></mesh></group>
        <mesh geometry={bevelBox(0.014, 0.07, 0.006, 0.002)} material={S} position={[0, 0.03, 0.138]} />
        <mesh position={[0, 0, 0.1435]} material={M.jewel}><sphereGeometry args={[0.0048, 16, 10]} /></mesh>
        <mesh position={[0, 0.062, 0.1]} rotation={[Math.PI / 2, 0, 0]} material={S}><cylinderGeometry args={[0.005, 0.005, 0.072, 16]} /></mesh>
      </group>

      {/* ── = FORTUNE ── */}
      {[0.016, -0.016].map((dy) => <mesh key={"eq" + dy} geometry={bevelBox(0.092, 0.019, 0.014, 0.004)} material={B} position={[-0.335, 0.41 + dy, zf + 0.007]} />)}
      <mesh geometry={bevelBox(0.5, 0.074, 0.006, 0.002)} material={[B, B, B, B, M.pFortune, B]} position={[0.06, 0.41, zf + 0.003]} />

      {/* ── the FORTUNE register ── */}
      <mesh geometry={frames.reg} material={B} position={[0, REG.y, zf]} />
      <mesh position={[REG.dollar, REG.y, 0.186]} material={M.dark}><boxGeometry args={[REG.cell - 0.001, 2 * REG.half + 0.01, 0.004]} /></mesh>
      <mesh geometry={bevelBox(REG.cell - 0.008, 2 * REG.half - 0.004, 0.003, 0.001)} material={[M.ivory, M.ivory, M.ivory, M.ivory, M.dollar, M.ivory]} position={[lerp(REG.dollar, REG.dollar + REG.slide, A.dollar), REG.y, zf + 0.0005]} />
      <mesh geometry={G.drumL} material={M.wheelL} position={[REG.leadX, REG.y, REG.zc]} rotation={[(-A.wheels.lead * 2 * Math.PI) / 10, 0, 0]} />
      {REG.xs.map((x, i) => <mesh key={"w" + i} geometry={G.drumN} material={M.wheel} position={[x, REG.y, REG.zc]} rotation={[(-(A.wheels.d[i] ?? 0) * 2 * Math.PI) / 10, 0, 0]} />)}
      {REG.commas.map((x, i) => <mesh key={"cm" + i} geometry={bevelBox(0.0165, 0.036, 0.003, 0.001)} material={[M.ivory, M.ivory, M.ivory, M.ivory, M.comma, M.ivory]} position={[x, REG.y - 0.044, zf + 0.0005]} />)}
      {/* the SHUTTER: an engraved brass blind behind the front plate. It hangs above the $'s window, out of sight, and drops home (one
          small rebound on its sill) as the leading 1 turns away — so when the $ slides up to the 9 the window it leaves is closed */}
      <mesh geometry={bevelBox(REG.shW, REG.shH, 0.0012, 0.0003)} material={[Bs, Bs, Bs, Bs, M.shutter, Bs]} position={[REG.shX, REG.y + (A.shutter ?? REG.shUp), 0.193]} />

      {/* ── the register's lamp: a brass hood on two brackets over the row, its warm strip hidden under the lip (the pool it throws
          on the wheels is the spot below: constant, no shadow) ── */}
      <mesh geometry={G.hood} material={B} position={[0, 0.3555, zf + 0.002]} />
      <mesh geometry={bevelBox(REG.total - 0.02, 0.004, 0.02, 0.0015)} material={M.lampGlow} position={[0, 0.3595, zf + 0.026]} rotation={[0.3, 0, 0]} />
      {[-1, 1].map((sx) => <mesh key={"hb" + sx} geometry={bevelBox(0.008, 0.024, 0.05, 0.002)} material={B} position={[sx * (REG.total / 2 + 0.019), 0.3685, zf + 0.027]} />)}
      <RegLamp />

      {/* ── the face as a made thing: top and bottom rails, scalloped corner plates under their screws, screws on the legend plates ── */}
      {[y0 + 0.006, y1 - 0.006].map((y) => <mesh key={"rl" + y} geometry={bevelBox(W - 0.03, 0.016, 0.016, 0.004)} material={B} position={[0, y, zf - 0.002]} />)}
      {[[-1, -1, 0], [1, -1, Math.PI / 2], [1, 1, Math.PI], [-1, 1, -Math.PI / 2]].map(([sx, sy, r], i) => (
        <group key={"cp" + i} position={[sx * (W / 2 - 0.016), sy > 0 ? y1 - 0.016 : y0 + 0.016, zf + 0.0008]} rotation={[0, 0, r]}>
          <mesh geometry={G.corner} material={Bs} />
          {[[0.02, 0.02], [0.058, 0.012], [0.012, 0.058]].map(([x, y], k) => <mesh key={k} geometry={G.screw} material={S} position={[x, y, 0.0042]} />)}
        </group>
      ))}
      {[[MAG[0], 0.91, 0.31], [DL[0], 0.91, 0.31], [0.06, 0.41, 0.5]].map(([x, y, w], i) => [-1, 1].map((sx) => <mesh key={"ps" + i + sx} geometry={G.screw} material={S} position={[x + sx * (w / 2 - 0.012), y, zf + 0.0065]} />))}

      {/* ── near the lens, on the bench in front of the machine: the clerk's oil can and a stand loupe ── */}
      <group position={[-0.385, 0, 0.335]} rotation={[0, 0.5, 0]}>
        <mesh geometry={G.can} material={Bs} castShadow />
        <mesh position={[0.0, 0.019, 0]} material={Bs}><torusGeometry args={[0.0405, 0.0022, 10, 64]} /></mesh>
        <group position={[0.012, 0.1, 0]} rotation={[0, 0, -1.0]}>
          <mesh position={[0, 0.065, 0]} material={B} castShadow><cylinderGeometry args={[0.0022, 0.0048, 0.13, 20]} /></mesh>
          <mesh position={[0, 0.133, 0]} material={S}><cylinderGeometry args={[0.0014, 0.0022, 0.008, 16]} /></mesh>
        </group>
        <mesh geometry={bevelBox(0.05, 0.005, 0.012, 0.002)} material={S} position={[-0.026, 0.112, 0]} rotation={[0, 0, 0.5]} />
      </group>
      <group position={[0.385, 0, 0.33]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.005, 0]} material={B} castShadow><cylinderGeometry args={[0.034, 0.038, 0.01, 48]} /></mesh>
        <mesh position={[0, 0.012, 0]} material={Bs}><cylinderGeometry args={[0.012, 0.016, 0.006, 32]} /></mesh>
        <mesh position={[0, 0.047, 0]} material={S} castShadow><cylinderGeometry args={[0.0035, 0.0035, 0.07, 16]} /></mesh>
        <mesh position={[0, 0.084, 0]} material={B}><sphereGeometry args={[0.0075, 20, 14]} /></mesh>
        <group position={[0, 0.132, 0.006]} rotation={[-0.42, 0, 0]}>
          <mesh material={B} castShadow><torusGeometry args={[0.046, 0.0055, 16, 72]} /></mesh>
          <mesh material={M.lens} userData={{ noShadow: true }}><circleGeometry args={[0.0445, 64]} /></mesh>
          <mesh position={[0.05, -0.012, 0]} rotation={[0, 0, 0.9]} material={M.ebony}><cylinderGeometry args={[0.005, 0.0065, 0.05, 20]} /></mesh>
        </group>
      </group>
    </group>
  );
};
