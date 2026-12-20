// @ts-nocheck
// ★ V45 REBUILD builder D — THE DESK AT NIGHT (desk-local metres, d46_lay). A figured-walnut desk before the window wall; on it, one by one:
//   two 16:10 monitors on aluminium stands (thin graphite bezels, brushed back housings, a cable each; builder S's faces on the glass),
//   a green banker's lamp (the warm practical, its own shadow), a tooled leather blotter, a smartphone lying face up (aluminium frame,
//   black glass, camera bump), the tear-off desk calendar (b45's tent calendar, its leaves turning over the rings), and later the share
//   certificates (p45_props: CertSheet45, CertStack45 — imported, not forked). Nothing here performs: the calendar's leaves turn, the
//   screens change copy (S), the phone wakes with a buzz. Lighting is constant: the lamp's warm spot, each monitor's cool spill.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { smoother, clamp01, rnd } from "./kit";
import { bevelBox, DustMotes } from "./mx";
import { walnutTex, inlayTex, inlayMR, inlayBump, INLAY } from "./b_tex41";
import { ShadeLayer } from "./b_shade41";
import { DeskKeyTune } from "./b_desk41";
import { brass, steel, CertSheet45, CertStack45, CERT } from "./p45_props";
import { padEdge, leatherTex } from "./b45_tex";
import { ChartFace, QuoteFace, PhoneFace } from "./s46_screens";
import { calPage46, leafBack46, PAGE46, brushed46 } from "./d46_tex";
import { pbr, pbrNormal } from "./d46_pbr";
import { Keyboard46, Mouse46, Cup46, Pen46, Books46, Plant46, Notepad46 } from "./d46_props";
import {
  O46, TOP46, DESK46, MON46, monL, monR, monPt, PHONE46, CAL46, LAMP46, BLOT46, PAPER_Y46, CERTS46, STACK46, T46, LEAVES46, DEC46,
} from "./d46_lay";

const rbox = (w, h, d, r = 0.004, s = 3) => new RoundedBoxGeometry(w, h, d, s, r);

// ── the desk ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Desk = ({ M }) => {
  const G = useMemo(() => ({
    top: rbox(DESK46.w, 0.045, DESK46.d, 0.012, 4), lip: rbox(DESK46.w - 0.04, 0.03, DESK46.d - 0.04, 0.008, 3),
    ped: rbox(0.46, 0.66, DESK46.d - 0.06, 0.01, 3), drawer: rbox(0.4, 0.19, 0.02, 0.006, 3), modesty: rbox(0.96, 0.5, 0.03, 0.006, 3),
  }), []);
  return (
    <group>
      <mesh geometry={G.top} material={M.walnut} position={[0, TOP46 - 0.0225, 0]} />
      <mesh geometry={G.lip} material={M.walnutSide} position={[0, TOP46 - 0.06, 0]} />
      {[-0.7, 0.7].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh geometry={G.ped} material={M.walnutSide} position={[0, 0.375, 0]} />
          {[0.15, 0.36, 0.57].map((y, j) => <mesh key={j} geometry={G.drawer} material={M.walnut} position={[0, y, (DESK46.d - 0.06) / 2 + 0.008]} />)}
          {[0.15, 0.36, 0.57].map((y, j) => <mesh key={"p" + j} material={M.brass} position={[0, y + 0.05, (DESK46.d - 0.06) / 2 + 0.024]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.006, 0.006, 0.1, 16]} /></mesh>)}
        </group>
      ))}
      <mesh geometry={G.modesty} material={M.walnutSide} position={[0, 0.43, -0.3]} />
      <ShadeLayer build={(s) => {
        s.floor("rect", [0, 0.004, 0], DESK46.w + 0.12, DESK46.d + 0.12, 0, 0.6);
        s.edge([0, TOP46 - 0.083, DESK46.d / 2 - 0.02], [1, 0, 0], [0, -1, 0], DESK46.w - 0.1, 0.1, 0.35);
      }} />
    </group>
  );
};

// ── the blotter: V41's ONE continuous tooled leather inlay, at 0.8 scale ─────────────────────────────────────────────────────
const Blotter = () => {
  const g = useMemo(() => rbox(BLOT46.w, BLOT46.t, BLOT46.d, 0.0018, 3), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: inlayTex(), metalnessMap: inlayMR(), roughnessMap: inlayMR(), metalness: 1, roughness: 1,
    bumpMap: inlayBump(), bumpScale: 0.8, envMapIntensity: 0.6, normalMap: pbrNormal("brown_leather", [1.6, 1.0]), normalScale: new THREE.Vector2(1.8, 1.8) }), []);   // ★ v6: the leather grain reads (Timur: "more texturized")
  return <mesh geometry={g} material={mat} position={[BLOT46.x, TOP46 + BLOT46.t / 2, BLOT46.z]} />;
};

// ── the banker's lamp (V41's, placed by LAMP46): brass base and stem, green cased-glass shade, warm lining, the warm spot ───────────
const Lamp = ({ aim }) => {
  const m = useMemo(() => ({
    brass: new THREE.MeshStandardMaterial({ color: "#C8A050", roughness: 0.24, metalness: 0.92 }),
    shade: new THREE.MeshPhysicalMaterial({ color: "#13532D", roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.06, emissive: "#1E7A40", emissiveIntensity: 0.3 }),
    lining: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.78, 0.48), side: THREE.BackSide }),
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.5, 0.9) }),
  }), []);
  const H = 0.36, X = LAMP46.x, Z = LAMP46.z;
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...aim); return o; }, [aim[0], aim[1], aim[2]]);
  // the shade turned a little toward the blotter
  const yaw = -0.6;   // v7: clear of the left monitor (shade end ≈7 cm from its left edge)
  return (
    <group>
      <group position={[X, TOP46, Z]} rotation={[0, yaw, 0]}>
        <mesh material={m.brass} position={[0, 0.011, 0]} scale={[1.35, 1, 1]}><cylinderGeometry args={[0.075, 0.084, 0.022, 64]} /></mesh>
        <mesh material={m.brass} position={[0, 0.03, 0]} scale={[1.35, 1, 1]}><sphereGeometry args={[0.06, 48, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={m.brass} position={[0, 0.2, 0]}><cylinderGeometry args={[0.008, 0.01, 0.34, 24]} /></mesh>
        <mesh material={m.brass} position={[0, 0.072, 0]}><torusGeometry args={[0.016, 0.004, 12, 32]} /></mesh>
        <mesh material={m.brass} position={[0, H + 0.02, 0.0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.0055, 0.0055, 0.24, 16]} /></mesh>
        <group position={[0, H - 0.005, 0.045]} rotation={[0.22, 0, 0]}>
          <mesh material={m.shade} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.075, 0.075, 0.30, 64, 1, true, 0, Math.PI]} /></mesh>
          <mesh material={m.lining} rotation={[0, 0, Math.PI / 2]} userData={{ noShadow: true }}><cylinderGeometry args={[0.071, 0.071, 0.292, 64, 1, true, 0, Math.PI]} /></mesh>
          {[-0.151, 0.151].map((x, i) => <mesh key={i} material={m.brass} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.077, 0.077, 0.005, 64, 1, false, 0, Math.PI]} /></mesh>)}
          {[-0.151, 0.151].map((x, i) => <mesh key={"r" + i} material={m.brass} position={[x, 0, 0]}><boxGeometry args={[0.005, 0.004, 0.156]} /></mesh>)}
          <mesh material={m.bulb} rotation={[0, 0, Math.PI / 2]} position={[0, -0.018, 0]} userData={{ noShadow: true }}><cylinderGeometry args={[0.013, 0.013, 0.17, 16]} /></mesh>
          <mesh material={m.brass} position={[0.06, -0.06, 0.04]}><cylinderGeometry args={[0.0011, 0.0011, 0.06, 6]} /></mesh>
          <mesh material={m.brass} position={[0.06, -0.093, 0.04]}><sphereGeometry args={[0.005, 12, 8]} /></mesh>
        </group>
      </group>
      <primitive object={tgt} />
      <spotLight position={[X + 0.02, TOP46 + H - 0.04, Z + 0.06]} target={tgt} angle={0.95} penumbra={0.8} intensity={3.4} distance={2.6} decay={2} color="#FFC890"
        castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0005} shadow-normalBias={0.002} shadow-camera-near={0.03} shadow-camera-far={2.6} />
      <pointLight position={[X, TOP46 + H + 0.06, Z]} intensity={0.22} distance={0.9} decay={2} color="#FFD7A0" />
    </group>
  );
};

// ── a monitor: graphite bezel strips round S's face, a back plate, the brushed rear housing, the stand, the cable ─────────────
const Monitor = ({ m, Face, f, M }) => {
  const W = MON46.w, Hh = MON46.h, bz = MON46.bez, chin = 0.016;
  const G = useMemo(() => {
    const strips = mergeGeometries([
      rbox(W + 2 * bz, bz, 0.0105, 0.0015, 2).translate(0, Hh / 2 + bz / 2, -0.0028),
      rbox(W + 2 * bz, chin, 0.0105, 0.0015, 2).translate(0, -Hh / 2 - chin / 2, -0.0028),
      rbox(bz, Hh, 0.0105, 0.0015, 2).translate(-W / 2 - bz / 2, 0, -0.0028),
      rbox(bz, Hh, 0.0105, 0.0015, 2).translate(W / 2 + bz / 2, 0, -0.0028),
    ]);
    const plate = rbox(W + 2 * bz, Hh + bz + chin, 0.008, 0.002, 2).translate(0, (chin - bz) / -2, -0.012);
    const hump = rbox(0.36, 0.23, 0.03, 0.01, 4).translate(0, -0.03, -0.031);
    const neck = rbox(0.055, 0.40, 0.014, 0.004, 3).translate(0, -(MON46.y - TOP46) + 0.2 + 0.004, -0.083);
    const hinge = rbox(0.07, 0.05, 0.04, 0.008, 3).translate(0, -0.04, -0.064);
    const base = rbox(0.25, 0.008, 0.19, 0.004, 3).translate(0, -(MON46.y - TOP46) + 0.004, -0.06);
    const cable = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.05, -0.1, -0.046), new THREE.Vector3(0.07, -0.2, -0.07), new THREE.Vector3(0.08, -(MON46.y - TOP46) + 0.03, -0.12),
      new THREE.Vector3(0.09, -(MON46.y - TOP46) + 0.006, -0.2), new THREE.Vector3(0.1, -(MON46.y - TOP46) + 0.006, -(DESK46.d / 2 + MON46.z) + 0.02),
      new THREE.Vector3(0.1, -(MON46.y - TOP46) - 0.08, -(DESK46.d / 2 + MON46.z) - 0.04),
    ], false, "centripetal"), 64, 0.0035, 10, false);
    return { strips, plate, hump, neck, hinge, base, cable };
  }, []);
  const c = monPt(m, 0.5, 0.5), spillAt = monPt(m, 0.5, 0.5, 0.32);
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(c[0] + Math.sin(m.yaw) * 0.5, TOP46, c[2] + Math.cos(m.yaw) * 0.5); return o; }, []);
  return (
    <group>
      <group position={[m.x, MON46.y, MON46.z]} rotation={[0, m.yaw, 0]}>
        <Face f={f} w={W} h={Hh} />
        <mesh geometry={G.strips} material={M.bezel} />
        <mesh geometry={G.plate} material={M.bezel} />
        <mesh geometry={G.hump} material={M.alu} />
        <mesh geometry={G.neck} material={M.alu} />
        <mesh geometry={G.hinge} material={M.bezel} />
        <mesh geometry={G.base} material={M.alu} />
        <mesh geometry={G.cable} material={M.cable} />
        {/* the glass: a faint reflection layer 5 mm proud of the face */}
        <mesh material={M.screenGlass} position={[0, 0, 0.005]} userData={{ noShadow: true }} renderOrder={2}><planeGeometry args={[W, Hh]} /></mesh>
      </group>
      <primitive object={tgt} />
      {/* the screen's cool spill on the desk, the papers and the lamp (constant) */}
      <spotLight position={spillAt} target={tgt} angle={1.1} penumbra={1} intensity={0.8} distance={1.8} decay={2} color="#8DB6F2" />
    </group>
  );
};

// ── the phone: an extruded rounded slab (aluminium sides, black glass), lying face up on its camera bump ──────────────────────
const Phone = ({ f, M }) => {
  const t = T46();
  const G = useMemo(() => {
    const P = PHONE46, r = 0.0105, w = P.w - 0.0012, l = P.l - 0.0012;
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -l / 2); s.lineTo(w / 2 - r, -l / 2); s.quadraticCurveTo(w / 2, -l / 2, w / 2, -l / 2 + r);
    s.lineTo(w / 2, l / 2 - r); s.quadraticCurveTo(w / 2, l / 2, w / 2 - r, l / 2); s.lineTo(-w / 2 + r, l / 2);
    s.quadraticCurveTo(-w / 2, l / 2, -w / 2, l / 2 - r); s.lineTo(-w / 2, -l / 2 + r); s.quadraticCurveTo(-w / 2, -l / 2, -w / 2 + r, -l / 2);
    const g = new THREE.ExtrudeGeometry(s, { depth: P.t - 0.0012, bevelEnabled: true, bevelThickness: 0.0006, bevelSize: 0.0006, bevelSegments: 3, curveSegments: 16 });
    g.rotateX(-Math.PI / 2); g.translate(0, 0.0006, 0);
    const bump = rbox(0.032, 0.0016, 0.032, 0.006, 3).translate(-P.w / 2 + 0.022, -0.0008, -P.l / 2 + 0.022);
    const lens = new THREE.CylinderGeometry(0.0055, 0.0055, 0.0014, 32);
    // the screen's rounded corners: four black fillets (square minus quarter disc) just above the face (the face itself is a plain rectangle)
    const SW = PHONE46.glassW - 0.003, SL = 0.14, rc = 0.0078, fs = new THREE.Shape();
    fs.moveTo(SW / 2, SL / 2 - rc); fs.lineTo(SW / 2, SL / 2); fs.lineTo(SW / 2 - rc, SL / 2); fs.absarc(SW / 2 - rc, SL / 2 - rc, rc, Math.PI / 2, 0, true);
    const one = new THREE.ShapeGeometry(fs, 12);
    const fillets = mergeGeometries([[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => { const q = one.clone(); q.scale(a, b, 1); if (a * b < 0) { const ix = q.index.array; for (let i = 0; i < ix.length; i += 3) { const t0 = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t0; } } return q; }));
    return { body: g, bump, lens, fillets, SW, SL };
  }, []);
  // a gentle buzz against the desk when it wakes (sub-millimetre, decaying over ~10 f)
  const buzz = 0;   // ★ v5: the phone lies dark on the desk in PEAK (it is in his hand in POST)
  const tilt = Math.atan2(0.0016, PHONE46.l * 0.75);
  return (
    <group position={[PHONE46.x + buzz, TOP46 + BLOT46.t + 0.0017, PHONE46.z]} rotation={[0, PHONE46.yaw, 0]}>
      <group rotation={[tilt, 0, 0]}>
        <mesh geometry={G.body} material={[M.phoneGlass, M.phoneAlu]} />
        <mesh geometry={G.bump} material={M.phoneAlu} />
        <group position={[0, PHONE46.t + 0.0007, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <PhoneFace f={f} w={G.SW} h={G.SL} />
          <mesh geometry={G.fillets} material={M.phoneGlass} position={[0, 0, 0.0003]} userData={{ noShadow: true }} />
        </group>
      </group>
    </group>
  );
};

// ── the tear-off calendar (b45's tent calendar, d46 leaves) ───────────────────────────────────────────────────────────────────
const TILT = 15 * Math.PI / 180, BH = 0.257, BT = 0.008, PAD = 0.006;
const RC = [0.253, -0.004], RR = 0.016, PEND = -331 * Math.PI / 180, HOLE = (52 / 1236) * PAGE46.h, SEG = 14;
const BIG = new Set(["JUNE12", "JUNE16", "DECEMBER4"]);
const leafMat = (() => { const C = {}; return (L) => { const k = L[1] + L[2]; if (C[k]) return C[k]; const t = calPage46(L[0], L[1], L[2], BIG.has(k)); t.anisotropy = 16; return (C[k] = new THREE.MeshStandardMaterial({ map: t, roughness: 0.82, envMapIntensity: 0.35 })); }; })();
/** the calendar's state at frame f: the pad's face, the turning leaves (with their progress), the leaves down on the back board */
const calState = (f) => {
  const t = T46();
  const seq = LEAVES46, flips = t.flipsJun;   // ★ v5 PEAK: FRIDAY JUNE 12 → TUESDAY JUNE 16, four leaves over on "Four days later,"
  let n = 0; const moving = [], down = [];
  flips.forEach(([a, b], k) => { if (f >= a) n = k + 1; if (f >= a && f <= b + 8) moving.push([seq[k], (f - a) / (b - a), f - b]); else if (f > b + 8) down.push(seq[k]); });
  return { face: seq[n], moving, down };
};
const Leaf = ({ L, u, after, geo, back, idx = 0 }) => {
  const uu = smoother(clamp01(u));
  const lift = after > 0 ? 0.05 * Math.exp(-after / 5) * Math.abs(Math.sin(after / 2.6)) : 0;
  const phi = PEND * uu + lift - idx * 0.02, beta = Math.PI * uu;
  const A = [RC[0] + RR * Math.sin(beta), RC[1] + RR * Math.cos(beta)];
  // each turning leaf bows against the air: its own geometry, rebuilt for this frame (a new BufferGeometry per render)
  const g = useMemo(() => { const x = new THREE.PlaneGeometry(PAGE46.w, PAGE46.h, 1, SEG); x.translate(0, HOLE - PAGE46.h / 2, 0); return x; }, []);
  const bow = 1.6 * Math.sin(Math.PI * uu) * (1 - 0.35 * uu);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const s = Math.max(0, -P.getY(i)); P.setZ(i, -bow * s * s); }
  P.needsUpdate = true; g.computeVertexNormals();
  return (
    <group position={[0, A[0], A[1]]} rotation={[phi, 0, 0]}>
      <mesh geometry={g} material={leafMat(L)} />
      <mesh geometry={g} material={back} />
    </group>
  );
};
const Calendar = ({ f }) => {
  const M = useMemo(() => ({
    back: new THREE.MeshStandardMaterial({ map: leafBack46(), roughness: 0.85, side: THREE.BackSide, envMapIntensity: 0.3 }),
    edge: new THREE.MeshStandardMaterial({ map: padEdge(), roughness: 0.9 }),
    leather: new THREE.MeshStandardMaterial({ map: leatherTex(), roughness: 0.62, envMapIntensity: 0.5 }),
  }), []);
  const B = brass(0.26), BP = brass(0.2);
  const st = calState(f);
  const ring = useMemo(() => { const g = new THREE.TorusGeometry(RR, 0.0017, 12, 56); g.rotateY(Math.PI / 2); return g; }, []);
  const ball = useMemo(() => new THREE.SphereGeometry(0.0075, 20, 14), []);
  const faceMats = [M.edge, M.edge, M.edge, M.edge, leafMat(st.face), M.edge];
  return (
    <group position={[CAL46.x, TOP46, CAL46.z]} rotation={[0, CAL46.yaw, 0]}>
      <group position={[0, 0.0026, 0]} rotation={[-TILT, 0, 0]}>
        <mesh geometry={useMemo(() => bevelBox(0.215, BH, BT, 0.003, 3), [])} material={M.leather} position={[0, BH / 2, -BT / 2]} />
        <mesh position={[0, 0.0155 + PAGE46.h / 2, PAD / 2]} material={faceMats}><boxGeometry args={[PAGE46.w, PAGE46.h, PAD]} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} geometry={ring} material={BP} position={[s * PAGE46.holeX, RC[0], RC[1]]} />)}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0, BH - 0.002, -BT / 2]} material={B}><cylinderGeometry args={[0.0046, 0.0046, 0.2, 24]} /></mesh>
        {[-1, 1].map((s) => <mesh key={"k" + s} geometry={ball} material={BP} position={[s * 0.104, BH - 0.002, -BT / 2]} />)}
        <group position={[0, BH, -BT / 2]} rotation={[2 * TILT, 0, 0]}>
          <mesh geometry={useMemo(() => bevelBox(0.215, BH, BT, 0.003, 3), [])} material={M.leather} position={[0, -BH / 2, -0.0005]} />
        </group>
        {st.down.map((L, i) => <Leaf key={"d" + L[2]} L={L} u={1} after={99} back={M.back} idx={st.down.length - i} />)}
        {st.moving.map(([L, u, after]) => <Leaf key={"m" + L[2]} L={L} u={u} after={after} back={M.back} />)}
      </group>
      {[0.001, -2 * BH * Math.sin(TILT) + 0.003].map((z, i) => (
        <group key={i} position={[0, 0, z - 0.004]}>
          <mesh geometry={useMemo(() => bevelBox(0.232, 0.011, 0.02, 0.003, 3), [])} material={B} position={[0, 0.0075, 0]} />
          {[-1, 1].map((s) => <mesh key={s} geometry={ball} material={BP} position={[s * 0.106, 0.008, i ? -0.008 : 0.008]} />)}
        </group>
      ))}
      {[-1, 1].map((s) => <mesh key={"sp" + s} geometry={useMemo(() => bevelBox(0.005, 0.005, 2 * BH * Math.sin(TILT) - 0.02, 0.0015, 2), [])} material={steel(0.3)} position={[s * 0.111, 0.0075, -BH * Math.sin(TILT) - 0.002]} />)}
    </group>
  );
};

// ── the whole set ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const useM = () => useMemo(() => {
  const br = brushed46(); const bt = br.clone(); bt.source = br.source; bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(2, 2); bt.needsUpdate = true;
  return {
    // ★ v5: real walnut veneer (Poly Haven walnut_veneer, CC0): colour + normal + roughness, the grain ~1 m per repeat, lacquered
    walnut: pbr("walnut_veneer", [1.9, 0.84], { color: "#8A5A3C", ns: 0.9, env: 0.55, phys: { clearcoat: 0.55, clearcoatRoughness: 0.22 } }),
    walnutSide: pbr("walnut_veneer", [0.5, 0.7], { color: "#7A4E34", ns: 0.9, env: 0.5, rot: Math.PI / 2, phys: { clearcoat: 0.45, clearcoatRoughness: 0.3 } }),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A55A", roughness: 0.3, metalness: 0.9 }),
    bezel: new THREE.MeshStandardMaterial({ color: "#121419", roughness: 0.42, metalness: 0.35 }),
    alu: new THREE.MeshStandardMaterial({ map: bt, color: "#B4BCC8", roughness: 0.34, metalness: 0.88 }),
    cable: new THREE.MeshStandardMaterial({ color: "#0C0D10", roughness: 0.55 }),
    screenGlass: new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", roughness: 0.03, metalness: 0, transparent: true, opacity: 0.05, depthWrite: false, envMapIntensity: 1.2 }),
    phoneAlu: new THREE.MeshStandardMaterial({ map: bt, color: "#7E8794", roughness: 0.3, metalness: 0.9 }),
    phoneGlass: new THREE.MeshPhysicalMaterial({ color: "#05070A", roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.1 }),
  };
}, []);

/** f = the film frame; certs: "none" | "sheets" | "stack" */
export const DeskScene46 = ({ f, certs = "none" }) => {
  const M = useM();
  return (
    <group>
      <DeskKeyTune origin={O46} />
      <Desk M={M} />
      <Blotter />
      <Lamp aim={[-0.25, TOP46, 0.15]} />
      <Monitor m={monL} Face={ChartFace} f={f} M={M} />
      <Monitor m={monR} Face={QuoteFace} f={f} M={M} />
      {f <= T46().W.post.start && <Phone f={f} M={M} />}
      <Calendar f={f} />
      <Keyboard46 /><Mouse46 /><Cup46 /><Pen46 /><Books46 /><Plant46 /><Notepad46 />
      {certs === "sheets" && <CertSheet45 co="spacex" position={[CERTS46.spacex.x, PAPER_Y46, CERTS46.spacex.z]} rotation={[0, CERTS46.spacex.yaw, 0]} />}
      {certs === "sheets" && <CertSheet45 co="tesla" position={[CERTS46.tesla.x, PAPER_Y46, CERTS46.tesla.z]} rotation={[0, CERTS46.tesla.yaw, 0]} />}
      {certs === "stack" && <CertStack45 co="spacex" height={STACK46.h} loose={6} seed={4} position={[STACK46.x, TOP46 + BLOT46.t + 0.0002, STACK46.z]} rotation={[0, STACK46.yaw, 0]} />}
      <DustMotes f={f} position={[-0.4, 1.0, 0.0]} box={[0.6, 0.45, 0.5]} n={60} size={0.004} opacity={0.35} seed={46} speed={0.4} />
      <ShadeLayer deps={[certs]} build={(s) => {
        s.floor("rect", [BLOT46.x, TOP46 + 0.0006, BLOT46.z], BLOT46.w + 0.08, BLOT46.d + 0.04, 0, 0.35);
        s.floor("blob", [LAMP46.x, TOP46 + 0.0006, LAMP46.z], 0.3, 0.24, 0, 0.55);
        for (const m of [monL, monR]) s.floor("rect", [m.x - Math.sin(m.yaw) * 0.06, TOP46 + 0.0006, MON46.z - 0.06], 0.3, 0.23, m.yaw, 0.55);
        s.floor("rect", [PHONE46.x, TOP46 + BLOT46.t + 0.0006, PHONE46.z], PHONE46.w + 0.02, PHONE46.l + 0.02, PHONE46.yaw, 0.6);
        s.floor("rect", [CAL46.x, TOP46 + 0.0006, CAL46.z - 0.06], 0.27, 0.2, CAL46.yaw, 0.55);
        if (certs === "sheets") for (const c of [CERTS46.spacex, CERTS46.tesla]) s.floor("rect", [c.x + 0.004, TOP46 + BLOT46.t + 0.0006, c.z - 0.003], CERT.w + 0.02, CERT.d + 0.02, c.yaw, 0.3);
        if (certs === "stack") s.floor("rect", [STACK46.x + 0.006, TOP46 + BLOT46.t + 0.0006, STACK46.z - 0.004], CERT.w + 0.04, CERT.d + 0.04, STACK46.yaw, 0.6);
      }} />
    </group>
  );
};
