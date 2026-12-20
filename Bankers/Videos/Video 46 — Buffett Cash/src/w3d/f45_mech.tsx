// @ts-nocheck
// ★ V45 builder F — THE MEASURE's hardware (poses from f45_plan.ts; print from f45_tex.ts):
//   · Pier          the marble pier with the engraved brass rule, its two guide rods, his fixed index (946) with its arm across the top of his
//                   column, the travelling index (a long brass straightedge that climbs 0 → 368 → 616 → 857 and lies across BOTH columns),
//                   the bracket between the two levels, the two hanging signs, a plumb bob that never quite hangs still
//   · Column        one person's blocks (banded bundles of certificates) + the brass name plate strapped to them
//   · Plinth        navy marble, brass cap and foot, the engraved brass panel
//   · Lift          a brass-rimmed floor hatch (two leaves that drop into the pit), a three-stage hydraulic ram, the deck and its plinth
//   · Gantry        two overhead monorails on wall brackets, two underslung trolleys, each with a pendant and a side clamp (hydraulic jaws)
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rnd, lerp, clamp01, Glow } from "./kit";
import { bevelBox, pendulum, breathe } from "./mx";
import { brass, steel, darkSteel, LOOK } from "./p45_props";
import { marbleTex, marbleLightTex } from "./h_tex";
import { ruleTex, RULE, plinthTex, PANEL, nameTex, NPL, nplW, signTex, signGlowTex, SIGN, bandTex, paperTex, treadTex, washTex } from "./f45_tex";
import { Y0, yOf, X, BLK, COL, TOP, PLINTH, HATCH, TRACK, ARM_Z, sectionPos, deckY, hatchOpen, clampGrip, clampY, trolleyX, trolleySway, idxY, signTopY, signSway, glowK, SIGN_X, SIGN_Z, PEND_TOP, ACT, blockShake, chainSwing } from "./f45_plan";

const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const cyl = (r, h, seg = 48) => new THREE.CylinderGeometry(r, r, h, seg);
const _c = {};
const memo = (k, fn) => (_c[k] ??= fn());
const rep = (t, x, y) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.anisotropy = 8; c.needsUpdate = true; return c; };
// materials
const M = () => memo("mats", () => ({
  navyMarble: new THREE.MeshPhysicalMaterial({ map: rep(marbleTex(), 0.42, 0.42), color: "#C9D6F0", roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.1 }),
  pierMarble: new THREE.MeshPhysicalMaterial({ map: rep(marbleLightTex(), 0.5, 0.5), color: "#5F7EB4", roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.12 }),
  paper: new THREE.MeshStandardMaterial({ map: paperTex(), color: "#E4DDCD", roughness: 0.86 }),
  pad: new THREE.MeshStandardMaterial({ color: "#0E2A55", roughness: 0.85 }),
  pit: new THREE.MeshStandardMaterial({ color: "#060C16", roughness: 0.9 }),
  chrome: new THREE.MeshStandardMaterial({ color: "#C9D6E6", metalness: 1, roughness: 0.16 }),
  tread: new THREE.MeshStandardMaterial({ map: rep(treadTex(), 3, 2), color: "#FFFFFF", metalness: 0.85, roughness: 0.38 }),
  string: new THREE.MeshStandardMaterial({ color: "#D8D2BC", roughness: 0.8 }),
  screw: new THREE.MeshStandardMaterial({ color: "#8A6A2A", metalness: 1, roughness: 0.35 }),
}));
const plateMat = (key, tex, extra = {}) => memo("pm_" + key, () => new THREE.MeshStandardMaterial({ map: tex, color: "#FFFFFF", metalness: 0.55, roughness: 0.36, ...extra }));
// a domed screw head with a slot (for plates and rims)
const screwGeo = () => memo("screw", () => { const g = lathe([[0, 0.006], [0.006, 0.0055], [0.011, 0.003], [0.012, 0]], 20); return g; });
const Screws = ({ pts, axis = "z" }) => (
  <group>
    {pts.map((p, i) => <mesh key={i} geometry={screwGeo()} material={M().screw} position={p} rotation={axis === "z" ? [Math.PI / 2, 0, 0] : [0, 0, 0]} />)}
  </group>
);

// ── a block: a bundle of certificates (cut edges on every side) inside a wide paper band ────────────────────────────────────────
const Block = ({ who, i, pitch, f }) => {
  const body = memo("blk_b_" + pitch.toFixed(4), () => bevelBox(BLK.w, pitch - 0.012, BLK.d, 0.012, 3));
  const band = memo("blk_s_" + pitch.toFixed(4), () => bevelBox(0.3, pitch - 0.002, BLK.d + 0.01, 0.014, 3));
  const bm = memo("bandmat_" + who, () => new THREE.MeshStandardMaterial({ map: bandTex(who), color: "#FFFFFF", roughness: who === "musk" ? 0.34 : 0.5, metalness: who === "musk" ? 0.55 : 0.2 }));
  const s = who.length * 31 + i * 7.7;
  // a hand-squared pile: each block a few millimetres off the one below, a hair of yaw
  const sk = blockShake(who, i, f);      // the pile's shudder when a lift stops or a section lands (upgrade round)
  const dx = (rnd(s) - 0.5) * 0.012 + sk[0], dz = (rnd(s + 1) - 0.5) * 0.008, ry = (rnd(s + 2) - 0.5) * 0.02 + sk[1];
  return (
    <group position={[dx, (i + 0.5) * pitch, dz]} rotation={[0, ry, 0]}>
      <mesh geometry={body} material={M().paper} castShadow receiveShadow />
      <mesh geometry={band} material={bm} castShadow receiveShadow />
    </group>
  );
};
export const Column = ({ who, f }) => {
  const c = COL[who], p = sectionPos(who, f);
  const pw = nplW(who), npl = memo("npl_" + who, () => bevelBox(pw, NPL.h, 0.012, 0.004, 2));
  const strap = memo("npl_strap", () => bevelBox(BLK.w + 0.012, 0.022, BLK.d + 0.04, 0.004, 2));
  const yN = c.h / 2;
  const zN = BLK.d / 2 + 0.032;
  return (
    <group position={[p[0], p[1], 0]}>
      {Array.from({ length: c.n }, (_, i) => <Block key={i} who={who} i={i} pitch={c.pitch} f={f} />)}
      {/* the name plate, hung on two thin brass straps round the pile */}
      <mesh geometry={npl} material={plateMat("name_" + who, nameTex(who))} position={[0, yN, zN]} castShadow receiveShadow />
      {[-1, 1].map((s) => <mesh key={s} geometry={strap} material={brass(0.3)} position={[0, yN + s * (NPL.h / 2 - 0.024), 0]} castShadow />)}
      <Screws pts={[-1, 1].flatMap((sx) => [-1, 1].map((sy) => [sx * (pw / 2 - 0.024), yN + sy * (NPL.h / 2 - 0.024), zN + 0.006]))} />
    </group>
  );
};

// ── a plinth: navy marble on a brass foot, a brass cap, the engraved panel screwed to its face ─────────────────────────────────
export const Plinth = ({ who }) => {
  const g = memo("plinth", () => ({
    body: bevelBox(PLINTH.w - 0.03, PLINTH.h - 0.07, PLINTH.d - 0.03, 0.01, 3),
    foot: bevelBox(PLINTH.w, 0.04, PLINTH.d, 0.008, 3), cap: bevelBox(PLINTH.w, 0.03, PLINTH.d, 0.008, 3),
    bead: bevelBox(PLINTH.w - 0.012, 0.014, PLINTH.d - 0.012, 0.006, 2),
    panel: bevelBox(PANEL.w, PANEL.h, 0.012, 0.004, 2),
  }));
  const h = PLINTH.h, zf = PLINTH.d / 2 - 0.015;
  return (
    <group>
      <mesh geometry={g.foot} material={brass(0.3)} position={[0, 0.02, 0]} castShadow receiveShadow />
      <mesh geometry={g.body} material={M().navyMarble} position={[0, 0.04 + (h - 0.07) / 2, 0]} castShadow receiveShadow />
      <mesh geometry={g.bead} material={brass(0.26)} position={[0, 0.047, 0]} />
      <mesh geometry={g.cap} material={brass(0.26)} position={[0, h - 0.015, 0]} castShadow receiveShadow />
      <mesh geometry={g.panel} material={plateMat("plinth_" + who, plinthTex(who))} position={[0, 0.04 + (h - 0.07) / 2, zf + 0.011]} castShadow receiveShadow />
      <Screws pts={[-1, 1].flatMap((sx) => [-1, 1].map((sy) => [sx * (PANEL.w / 2 - 0.022), 0.04 + (h - 0.07) / 2 + sy * (PANEL.h / 2 - 0.022), zf + 0.017]))} />
    </group>
  );
};

// ── a floor lift ─────────────────────────────────────────────────────────────────────────────
const RAM_R = [0.19, 0.15, 0.115];
export const PIT_D = 5.2;
export const Lift = ({ who, f }) => {
  const x = who === "bezos" ? X.stack : X[who];
  const dk = deckY(who, f), open = hatchOpen(who, f);
  const g = memo("lift", () => {
    const hw = HATCH.w / 2, hd = HATCH.d / 2, r = HATCH.rim;
    const rim = mergeGeometries([
      new THREE.BoxGeometry(HATCH.w + 2 * r, 0.022, r).translate(0, 0.011, hd + r / 2), new THREE.BoxGeometry(HATCH.w + 2 * r, 0.022, r).translate(0, 0.011, -hd - r / 2),
      new THREE.BoxGeometry(r, 0.022, HATCH.d).translate(hw + r / 2, 0.011, 0), new THREE.BoxGeometry(r, 0.022, HATCH.d).translate(-hw - r / 2, 0.011, 0),
    ]);
    // the pit: four dark walls and a floor (the hole in the marble is real: f45_room cuts it)
    const walls = mergeGeometries([
      new THREE.BoxGeometry(HATCH.w + 0.1, PIT_D, 0.05).translate(0, -PIT_D / 2, -hd - 0.025), new THREE.BoxGeometry(HATCH.w + 0.1, PIT_D, 0.05).translate(0, -PIT_D / 2, hd + 0.025),
      new THREE.BoxGeometry(0.05, PIT_D, HATCH.d).translate(-hw - 0.025, -PIT_D / 2, 0), new THREE.BoxGeometry(0.05, PIT_D, HATCH.d).translate(hw + 0.025, -PIT_D / 2, 0),
      new THREE.BoxGeometry(HATCH.w + 0.1, 0.05, HATCH.d + 0.1).translate(0, -PIT_D - 0.025, 0),
    ]);
    const leaf = bevelBox(HATCH.w - 0.012, 0.016, HATCH.d / 2 - 0.008, 0.004, 2);
    const deck = bevelBox(HATCH.w - 0.03, 0.05, HATCH.d - 0.07, 0.006, 2);
    const hinge = cyl(0.009, HATCH.w - 0.1, 16).rotateZ(Math.PI / 2);
    return { rim, walls, leaf, deck, hinge, ram: RAM_R.map((r0) => cyl(r0, 1, 56)), collar: RAM_R.map((r0) => cyl(r0 + 0.016, 0.05, 56)) };
  });
  const hd = HATCH.d / 2, L = HATCH.d / 2 - 0.008, ang = 1.5 * (1 - Math.abs(1 - open));   // a leaf that meets its stop bounces back off it
  const db = dk - 0.062;                       // the deck's underside
  const base = -PIT_D;
  const tops = [0, 1, 2].map((k) => Math.max(base + 0.2 + 0.1 * k, base + (db - base) * (k + 1) / 3));
  const rimScrews = useMemo(() => { const o = []; for (const sz of [-1, 1]) for (let k = 0; k < 5; k++) o.push([-HATCH.w / 2 + (k + 0.5) * HATCH.w / 5, 0.022, sz * (hd + HATCH.rim / 2)]); for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) o.push([sx * (HATCH.w / 2 + HATCH.rim / 2), 0.022, -hd + (k + 0.5) * HATCH.d / 3]); return o; }, []);
  return (
    <group position={[x, 0, 0]}>
      <mesh geometry={g.rim} material={brass(0.3)} castShadow receiveShadow />
      <Screws pts={rimScrews} axis="y" />
      <mesh geometry={g.walls} material={M().pit} userData={{ noShadow: true }} />
      {/* the two leaves: hinged at the front and the back edge, they drop into the pit */}
      <group position={[0, 0.006, hd]} rotation={[-ang, 0, 0]}><mesh geometry={g.leaf} material={M().tread} position={[0, 0, -L / 2 - 0.004]} castShadow receiveShadow /></group>
      <group position={[0, 0.006, -hd]} rotation={[ang, 0, 0]}><mesh geometry={g.leaf} material={M().tread} position={[0, 0, L / 2 + 0.004]} castShadow receiveShadow /></group>
      <mesh geometry={g.hinge} material={brass(0.3)} position={[0, 0.012, hd - 0.002]} />
      <mesh geometry={g.hinge} material={brass(0.3)} position={[0, 0.012, -hd + 0.002]} />
      {/* the ram: three polished stages, a brass gland at the head of each */}
      {[0, 1, 2].map((k) => { const top = tops[k], len = top - base; return (
        <group key={k}>
          <mesh geometry={g.ram[k]} material={M().chrome} position={[0, base + len / 2, 0]} scale={[1, len, 1]} castShadow receiveShadow />
          <mesh geometry={g.collar[k]} material={brass(0.3)} position={[0, top - 0.03, 0]} castShadow />
        </group>
      ); })}
      {/* the deck and the plinth on it */}
      <group position={[0, dk, 0]}>
        <mesh geometry={g.deck} material={darkSteel(0.4)} position={[0, -0.037, 0]} castShadow receiveShadow />
        <mesh geometry={memo("deckplate", () => bevelBox(HATCH.w - 0.04, 0.012, HATCH.d - 0.075, 0.003, 2))} material={brass(0.34)} position={[0, -0.006, 0]} castShadow receiveShadow />
        <Plinth who={who} />
      </group>
    </group>
  );
};

// ── the pier, the rule and its indexes ─────────────────────────────────────────────────────────────────────────────────────────
const PIER = { w: 0.5, d: 0.4, zc: -0.05, top: 5.82 };
const ROD_X = 0.215, ROD_Z = 0.205;
// a signboard lowered on two rods from the front hoist (above the frame); its letters light once it hangs
const SignBoard = ({ kind, f }) => {
  const yTop = signTopY(kind, f), x = SIGN_X[kind] + signSway(kind, f), k = glowK(kind, f);
  const geo = memo("sign", () => bevelBox(SIGN.w, SIGN.h, 0.016, 0.005, 2));
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: signTex(kind), emissiveMap: signGlowTex(kind), emissive: new THREE.Color("#FFD9A0"), emissiveIntensity: 0, color: "#FFFFFF", metalness: 0.35, roughness: 0.4 }), [kind]);
  mat.emissiveIntensity = 1.5 * k;
  const rodL = 4.4, rod = memo("signrod", () => cyl(0.006, rodL, 12));
  const eye = memo("signeye", () => new THREE.TorusGeometry(0.018, 0.005, 10, 28));
  const back = memo("signback", () => mergeGeometries([bevelBox(SIGN.w + 0.03, 0.03, 0.012, 0.004, 2).clone().translate(0, SIGN.h / 2 - 0.05, 0), bevelBox(SIGN.w + 0.03, 0.03, 0.012, 0.004, 2).clone().translate(0, -SIGN.h / 2 + 0.05, 0), bevelBox(0.03, SIGN.h - 0.1, 0.012, 0.004, 2).clone().translate(-SIGN.w * 0.34, 0, 0), bevelBox(0.03, SIGN.h - 0.1, 0.012, 0.004, 2).clone().translate(SIGN.w * 0.34, 0, 0)]));
  return (
    <group position={[x, yTop, SIGN_Z[kind]]}>
      <mesh geometry={geo} material={mat} position={[0, -SIGN.h / 2, 0]} castShadow receiveShadow />
      <mesh geometry={back} material={darkSteel(0.45)} position={[0, -SIGN.h / 2, -0.016]} castShadow />
      {[-1, 1].map((s) => (
        <group key={s} position={[s * SIGN.w * 0.34, 0, -0.016]}>
          <mesh geometry={eye} material={brass(0.3)} position={[0, 0.02, 0]} rotation={[0, Math.PI / 2, 0]} castShadow />
          <mesh geometry={rod} material={brass(0.32)} position={[0, 0.038 + rodL / 2, 0]} castShadow />
        </group>
      ))}
    </group>
  );
};
// the arms' spans (x): his arm runs across his column, the stack and on over both lifts; the travelling straightedge across both columns to the first lift
export const ARM = { his: [X.musk - BLK.w / 2 - 0.12, SIGN_X.more + SIGN.w / 2 - 0.01], idx: [X.musk - BLK.w / 2 - 0.12, SIGN_X.together + SIGN.w / 2 - 0.04] };
export const Pier = ({ f }) => {
  const g = memo("pier", () => {
    const shaft = bevelBox(PIER.w, PIER.top - 0.42, PIER.d, 0.012, 3);
    const base = mergeGeometries([bevelBox(PIER.w + 0.16, 0.3, PIER.d + 0.16, 0.012, 3).clone().translate(0, 0.15, 0), bevelBox(PIER.w + 0.08, 0.12, PIER.d + 0.08, 0.02, 4).clone().translate(0, 0.36, 0)]);
    const cap = mergeGeometries([bevelBox(PIER.w + 0.07, 0.07, PIER.d + 0.07, 0.02, 4), bevelBox(PIER.w + 0.14, 0.06, PIER.d + 0.14, 0.012, 3).clone().translate(0, 0.065, 0)]);
    const finial = lathe([[0, 0], [0.1, 0], [0.105, 0.012], [0.07, 0.03], [0.04, 0.05], [0.05, 0.075], [0.075, 0.11], [0.07, 0.15], [0.04, 0.185], [0.015, 0.21], [0.02, 0.225], [0, 0.245]], 56);
    const plate = bevelBox(RULE.w, RULE.h, 0.014, 0.004, 2);
    const rod = cyl(0.011, RULE.h + 0.1, 24);
    const rodEnd = bevelBox(0.05, 0.04, 0.07, 0.006, 2);
    const shoe = bevelBox(0.07, 0.1, 0.075, 0.008, 3);
    const cross = bevelBox(2 * ROD_X - 0.07, 0.022, 0.016, 0.004, 2);
    const knob = lathe([[0, 0], [0.016, 0], [0.019, 0.004], [0.019, 0.016], [0.014, 0.02], [0.006, 0.022], [0.006, 0.03], [0, 0.03]], 28);
    const hood = lathe([[0.012, 0], [0.03, 0.004], [0.034, 0.03], [0.026, 0.05], [0.01, 0.058], [0, 0.058]], 32);
    const bulb = new THREE.SphereGeometry(0.014, 20, 14);
    return { shaft, base, cap, finial, plate, rod, rodEnd, shoe, cross, knob, hood, bulb };
  });
  const ruleMat = plateMat("rule", ruleTex(), { metalness: 0.6, roughness: 0.32 });
  const lampMat = memo("lampmat", () => new THREE.MeshStandardMaterial({ color: "#FFE2B0", emissive: "#FFC870", emissiveIntensity: 2.4, roughness: 0.4 }));
  const yc = Y0 - RULE.pad + RULE.h / 2, zr = PIER.zc + PIER.d / 2 + 0.012;
  const yi = idxY(f), yh = TOP.musk;
  // arms: flat brass straightedges whose LOWER edge is the level
  const armH = 0.05, armT = 0.014;
  const mkArm = (k, sp) => memo("arm_" + k, () => ({ geo: bevelBox(sp[1] - sp[0], armH, armT, 0.004, 2), xc: (sp[0] + sp[1]) / 2, stand: bevelBox(0.05, 0.05, 0.3, 0.006, 2) }));
  const hisArm = mkArm("his", ARM.his), idxArm = mkArm("idx", ARM.idx);
  const Slider = ({ y, arm, zoff = 0, lamp = 1 }) => {
    const zs = ARM_Z + zoff - armT / 2 - 0.004, sl = zs - (ROD_Z + 0.0375);       // the stand-off from the shoe's face to the arm's back
    return (
      <group position={[0, y, 0]}>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * ROD_X, 0.05, ROD_Z]}>
            <mesh geometry={g.shoe} material={brass(0.26)} castShadow receiveShadow />
            <mesh geometry={g.knob} material={brass(0.3)} position={[s * 0.035, 0, 0]} rotation={[0, 0, -s * Math.PI / 2]} castShadow />
            <mesh geometry={arm.stand} material={brass(0.3)} position={[0, -0.025, 0.0375 + sl / 2]} scale={[1, 1, sl / 0.3]} castShadow />
          </group>
        ))}
        <mesh geometry={g.cross} material={brass(0.24)} position={[0, 0.011, ROD_Z + 0.03]} castShadow />
        <mesh geometry={arm.geo} material={brass(0.24)} position={[arm.xc, armH / 2, ARM_Z + zoff]} castShadow receiveShadow />
        {/* the reading lamp: a small hooded warm bulb over the rule (the film's warm practical, exactly on the level) */}
        <group position={[0, 0.17, ROD_Z + 0.085]} rotation={[0.9, 0, 0]}>
          <mesh geometry={g.hood} material={brass(0.3)} castShadow />
          <mesh geometry={g.bulb} material={lampMat} position={[0, 0.012, 0]} userData={{ noShadow: true }} />
        </group>
        <mesh geometry={memo("lampstem", () => bevelBox(0.012, 0.13, 0.012, 0.003, 2))} material={brass(0.3)} position={[0, 0.1, ROD_Z + 0.045]} castShadow />
        <Glow position={[0, 0.15, ROD_Z + 0.13]} size={0.34 * lamp} color="#FFC070" opacity={0.5} />
      </group>
    );
  };
  // the bracket: a slim gauge bar hung from his arm, exactly $89 BILLION long; the straightedge rises to meet its foot
  const bx = SIGN_X.together, gap = TOP.musk - TOP.page;
  const brk = memo("bracket", () => {
    // a double-headed dimension arrow (between the straightedge's top edge and his arm's lower edge) on a navy enamel gauge plate in a brass edge
    const L = gap - 0.05 - 0.008, hw = 0.065, sw2 = 0.02, hh = 0.11, sh = new THREE.Shape();
    const pts = [[0, L / 2], [hw, L / 2 - hh], [sw2, L / 2 - hh], [sw2, -L / 2 + hh], [hw, -L / 2 + hh], [0, -L / 2], [-hw, -L / 2 + hh], [-sw2, -L / 2 + hh], [-sw2, L / 2 - hh], [-hw, L / 2 - hh]];
    sh.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]); sh.closePath();
    const arrow = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 2 }).translate(0, 0.025, -0.004);
    return { arrow, edge: bevelBox(0.25, gap + 0.03, 0.008, 0.003, 2), field: bevelBox(0.21, gap - 0.04, 0.008, 0.003, 2), mat: new THREE.MeshStandardMaterial({ color: "#0C2A58", roughness: 0.32, metalness: 0.25 }) };
  });
  // the plumb bob: a long cord from a bracket on the capital; it never quite hangs still
  const bob = memo("bob", () => lathe([[0, 0], [0.004, 0.004], [0.02, 0.05], [0.03, 0.09], [0.03, 0.1], [0.022, 0.112], [0.022, 0.126], [0.012, 0.132], [0.012, 0.15], [0, 0.15]], 40));
  const cordL = 4.55, sw = pendulum(f, 131, 0.0075) + 0.002 * breathe(f, 3);
  return (
    <group>
      <mesh geometry={g.base} material={M().navyMarble} position={[0, 0, PIER.zc]} castShadow receiveShadow />
      <mesh geometry={g.shaft} material={M().pierMarble} position={[0, 0.42 + (PIER.top - 0.42) / 2, PIER.zc]} castShadow receiveShadow />
      <mesh geometry={g.cap} material={M().navyMarble} position={[0, PIER.top + 0.035, PIER.zc]} castShadow receiveShadow />
      <mesh geometry={g.finial} material={brass(0.24)} position={[0, PIER.top + 0.13, PIER.zc]} castShadow />
      {/* the rule, screwed to the pier's face; the guide rods either side */}
      <mesh geometry={g.plate} material={ruleMat} position={[0, yc, zr]} castShadow receiveShadow />
      <Screws pts={[[0, yc - RULE.h / 2 + 0.03, zr + 0.007], [0, yc + RULE.h / 2 - 0.03, zr + 0.007]]} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh geometry={g.rod} material={M().chrome} position={[s * ROD_X, yc, ROD_Z]} castShadow />
          <mesh geometry={g.rodEnd} material={brass(0.3)} position={[s * ROD_X, yc + RULE.h / 2 + 0.05, ROD_Z - 0.01]} castShadow />
          <mesh geometry={g.rodEnd} material={brass(0.3)} position={[s * ROD_X, yc - RULE.h / 2 - 0.05, ROD_Z - 0.01]} castShadow />
        </group>
      ))}
      {/* his index, fixed at 946 */}
      <Slider y={yh} arm={hisArm} />
      <mesh geometry={brk.edge} material={brass(0.3)} position={[bx, yh - gap / 2 + 0.015, ARM_Z - 0.046]} castShadow />
      <mesh geometry={brk.field} material={brk.mat} position={[bx, yh - gap / 2, ARM_Z - 0.038]} />
      <mesh geometry={brk.arrow} material={brass(0.22)} position={[bx, yh - gap / 2, ARM_Z - 0.02]} castShadow />
      {/* the travelling index: one straightedge across both columns */}
      <Slider y={yi} arm={idxArm} zoff={0.024} />
      <SignBoard kind="together" f={f} />
      <SignBoard kind="more" f={f} />
      {/* the plumb bob */}
      <mesh geometry={memo("bobarm", () => bevelBox(0.03, 0.03, 0.42, 0.006, 2))} material={brass(0.3)} position={[-0.42, PIER.top - 0.12, PIER.zc + PIER.d / 2 + 0.1]} castShadow />
      <mesh geometry={memo("bobarm2", () => bevelBox(0.2, 0.03, 0.03, 0.006, 2))} material={brass(0.3)} position={[-0.335, PIER.top - 0.12, PIER.zc + 0.06]} castShadow />
      <group position={[-0.42, PIER.top - 0.135, 0.3]} rotation={[0, 0, sw]}>
        <mesh geometry={memo("cord", () => cyl(0.0028, 1, 10))} material={M().string} position={[0, -cordL / 2, 0]} scale={[1, cordL, 1]} />
        <mesh geometry={bob} material={brass(0.22)} position={[0, -cordL - 0.15, 0]} castShadow />
      </group>
    </group>
  );
};

// ── the gantry ───────────────────────────────────────────────────────────────────────────────
export const PIL_X = [-5.1, -2.6, -0.1, 2.4, 4.9, 7.4];
const BRK_X = PIL_X;
export const WALL_Z = -3.2;
// a hand chain: oval links, every other one turned a quarter (one merged mesh; it hangs from y 0 down to −CHAIN_L)
const CHAIN_L = 1.28;
const chainGeo = () => memo("chain", () => {
  const n = 26, pitch = CHAIN_L / n, links = [];
  for (let i = 0; i < n; i++) { const g = new THREE.TorusGeometry(0.02, 0.0055, 8, 20); g.scale(0.72, 1.28, 1); if (i % 2) g.rotateY(Math.PI / 2); g.translate(0, -(i + 0.5) * pitch, 0); links.push(g); }
  return mergeGeometries(links);
});
const Clamp = ({ who, f }) => {
  const zT = who === "zuck" ? TRACK.zB : TRACK.zA;
  const h = COL[who].h, x = trolleyX(who, f), y = clampY(who, f), grip = clampGrip(who, f), sway = trolleySway(who, f);
  const yT = TRACK.y - 0.11;                       // the monorail's lower flange
  const top = y + h - 0.1, bot = y + 0.1, levels = [bot + 0.06, (top + bot) / 2, top - 0.06];
  const zb = zT + 0.09, zf = 0.2, armL = zf - zb;
  const g = memo("clamp_" + who, () => ({
    body: bevelBox(0.5, 0.16, 0.3, 0.02, 3), cheek: bevelBox(0.42, 0.2, 0.022, 0.006, 2), wheel: cyl(0.055, 0.03, 40).rotateX(Math.PI / 2),
    motor: cyl(0.06, 0.2, 32).rotateZ(Math.PI / 2), pend: bevelBox(0.09, 1, 0.09, 0.01, 2), collar: bevelBox(0.13, 0.06, 0.13, 0.01, 2),
    spine: bevelBox(0.07, h - 0.12, 0.05, 0.008, 2), cross: bevelBox(BLK.w + 0.36, 0.06, 0.04, 0.008, 2),
    arm: bevelBox(0.036, 0.07, armL, 0.006, 2), pad: bevelBox(0.03, h - 0.16, 0.44, 0.006, 2), shoe: bevelBox(0.02, h - 0.22, 0.4, 0.005, 2),
    ramB: cyl(0.022, 0.26, 24).rotateZ(Math.PI / 2), ramR: cyl(0.011, 0.24, 20).rotateZ(Math.PI / 2),
  }));
  const jawX = BLK.w / 2 + 0.03 / 2 + 0.07 * (1 - grip);     // pad centre: its inner face meets the block when grip = 1
  const pendTop = PEND_TOP, pendBot = top + 0.02, pendL = pendTop - pendBot;
  return (
    <group position={[x, 0, 0]}>
      {/* the trolley: cheeks over the rail's lower flange, four wheels, a drive motor, the body under the rail */}
      <group position={[0, yT, zT]}>
        {[-1, 1].map((s) => <mesh key={s} geometry={g.cheek} material={darkSteel(0.4)} position={[0, -0.02, s * 0.092]} castShadow />)}
        {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <mesh key={sx + "_" + sz} geometry={g.wheel} material={brass(0.3)} position={[sx * 0.14, 0.066, sz * 0.045]} />))}
        <mesh geometry={g.body} material={darkSteel(0.38)} position={[0, -0.2, 0]} castShadow receiveShadow />
        <mesh geometry={g.motor} material={brass(0.3)} position={[0.12, -0.2, 0.19]} castShadow />
        <mesh geometry={memo("tbolt", () => bevelBox(0.44, 0.03, 0.34, 0.006, 2))} material={brass(0.3)} position={[0, -0.292, 0]} castShadow />
        {/* the hand chain on its outrigger (upgrade round): it swings out behind the trolley as it sets off and rings down after the stop */}
        <mesh geometry={memo("chain_arm", () => bevelBox(0.46, 0.035, 0.035, 0.006, 2))} material={darkSteel(0.4)} position={[-0.45, -0.24, 0.13]} castShadow />
        <group position={[-0.66, -0.262, 0.13]} rotation={[0, 0, chainSwing(who, f)]}>
          <mesh geometry={chainGeo()} material={brass(0.34)} castShadow />
          <mesh geometry={memo("chain_pull", () => lathe([[0, 0], [0.012, 0.004], [0.03, 0.03], [0.034, 0.06], [0.026, 0.085], [0.012, 0.096], [0.012, 0.11], [0, 0.112]], 32))} material={brass(0.24)} position={[0, -CHAIN_L - 0.1, 0]} castShadow />
        </group>
      </group>
      {/* the pendant (it sways a hair as the trolley starts and stops) and the clamp frame it carries */}
      <group position={[0, pendTop, zT]} rotation={[0, 0, sway]}>
        <mesh geometry={g.pend} material={brass(0.3)} position={[0, -pendL / 2, 0]} scale={[1, pendL, 1]} castShadow receiveShadow />
        <mesh geometry={g.collar} material={darkSteel(0.4)} position={[0, -0.03, 0]} castShadow />
        <mesh geometry={g.collar} material={darkSteel(0.4)} position={[0, -pendL + 0.03, 0]} castShadow />
        <group position={[0, -pendTop, -zT]}>
          <mesh geometry={g.spine} material={darkSteel(0.4)} position={[0, (top + bot) / 2, zT + 0.02]} castShadow receiveShadow />
          {levels.map((ly, i) => (
            <group key={i}>
              <mesh geometry={g.cross} material={brass(0.28)} position={[0, ly, zb - 0.02]} castShadow receiveShadow />
              {[-1, 1].map((s) => <mesh key={s} geometry={g.arm} material={brass(0.28)} position={[s * (jawX + 0.035), ly, zb + armL / 2]} castShadow receiveShadow />)}
              {/* the squeeze ram on each crossbar: the rod runs out as the jaw opens */}
              {[-1, 1].map((s) => (
                <group key={"r" + s}>
                  <mesh geometry={g.ramB} material={darkSteel(0.35)} position={[s * 0.2, ly + 0.05, zb - 0.02]} castShadow />
                  <mesh geometry={g.ramR} material={M().chrome} position={[s * (jawX - 0.09), ly + 0.05, zb - 0.02]} />
                </group>
              ))}
            </group>
          ))}
          {[-1, 1].map((s) => (
            <group key={s} position={[s * jawX, (top + bot) / 2, 0]}>
              <mesh geometry={g.pad} material={brass(0.3)} position={[s * 0.012, 0, -0.02]} castShadow receiveShadow />
              <mesh geometry={g.shoe} material={M().pad} position={[-s * 0.008, 0, -0.02]} />
            </group>
          ))}
        </group>
      </group>
    </group>
  );
};
export const Gantry = ({ f }) => {
  const g = memo("gantry", () => {
    const L = TRACK.x1 - TRACK.x0, xc = (TRACK.x0 + TRACK.x1) / 2;
    const beam = (z) => mergeGeometries([
      new THREE.BoxGeometry(L, 0.022, 0.15).translate(xc, TRACK.y - 0.11, z), new THREE.BoxGeometry(L, 0.022, 0.15).translate(xc, TRACK.y + 0.11, z),
      new THREE.BoxGeometry(L, 0.2, 0.02).translate(xc, TRACK.y, z),
    ]);
    const rails = mergeGeometries([beam(TRACK.zA), beam(TRACK.zB)]);
    // wall brackets on the pilasters: a slim arm out over both rails, a brace under it, a hanger down to each rail, a small wall shoe
    const parts = [], shoes = [];
    const armL = TRACK.zA + 0.25 - WALL_Z - 0.13, ya = TRACK.y + 0.34, zw = WALL_Z + 0.13;
    for (const bx of BRK_X) {
      parts.push(new THREE.BoxGeometry(0.07, 0.1, armL).translate(bx, ya, zw + armL / 2));
      const run = armL - 0.7, drop = 0.8, dl = Math.hypot(run, drop), strut = new THREE.BoxGeometry(0.045, 0.05, dl); strut.rotateX(Math.atan2(drop, run)); strut.translate(bx, ya - drop / 2 - 0.05, zw + run / 2 + 0.02); parts.push(strut);
      shoes.push(new THREE.BoxGeometry(0.16, 0.3, 0.05).translate(bx, ya, zw + 0.025), new THREE.BoxGeometry(0.14, 0.2, 0.05).translate(bx, ya - drop - 0.05, zw + 0.025));
      for (const z of [TRACK.zA, TRACK.zB]) { parts.push(new THREE.BoxGeometry(0.04, ya - 0.05 - (TRACK.y + 0.12), 0.04).translate(bx, (ya - 0.05 + TRACK.y + 0.12) / 2, z)); shoes.push(new THREE.BoxGeometry(0.16, 0.026, 0.17).translate(bx, TRACK.y + 0.134, z)); }
    }
    // rail end stops
    for (const z of [TRACK.zA, TRACK.zB]) for (const ex of [TRACK.x0, TRACK.x1]) parts.push(new THREE.BoxGeometry(0.06, 0.3, 0.2).translate(ex, TRACK.y, z));
    // a brass strip along the front edge of each rail's top flange, 6 mm proud
    const L2 = TRACK.x1 - TRACK.x0, xc2 = (TRACK.x0 + TRACK.x1) / 2;
    for (const z of [TRACK.zA, TRACK.zB]) shoes.push(new THREE.BoxGeometry(L2, 0.012, 0.012).translate(xc2, TRACK.y + 0.11, z + 0.081));
    return { rails, brackets: mergeGeometries(parts), shoes: mergeGeometries(shoes) };

  });
  return (
    <group>
      <mesh geometry={g.rails} material={darkSteel(0.42)} castShadow receiveShadow />
      <mesh geometry={g.brackets} material={darkSteel(0.42)} castShadow receiveShadow />
      <mesh geometry={g.shoes} material={brass(0.32)} castShadow receiveShadow />
      <Clamp who="zuck" f={f} />
      <Clamp who="page" f={f} />
    </group>
  );
};

// ── a breath of paper dust where a section is set down (soft pale sprites that spread along the seam and fade) ─────────────────────
const puffTex = () => washTex();
export const Puff = ({ f, at, y, x = X.stack, half = BLK.w / 2, zf = BLK.d / 2, k0 = 1 }) => {
  const t = f - at;
  const mat = useMemo(() => new THREE.SpriteMaterial({ map: puffTex(), color: "#DCE6F6", transparent: true, opacity: 0, depthWrite: false, fog: true }), []);
  if (t < 0 || t > 26) return null;
  const k = 1 - Math.pow(1 - Math.min(1, t / 22), 3), op = 0.2 * k0 * Math.min(1, t / 2) * Math.pow(1 - Math.min(1, t / 26), 1.5);
  mat.opacity = op;
  return (
    <group position={[x, y, 0]}>
      {Array.from({ length: 12 }, (_, i) => {
        const s = i < 6 ? -1 : 1, j = i % 6, r = rnd(i * 3.7 + at), zz = -0.26 + j * 0.115 + (r - 0.5) * 0.05;
        const out = half + 0.02 + k * (0.1 + 0.16 * rnd(i * 1.3 + 2)), up = k * (0.03 + 0.07 * rnd(i * 2.1 + 5)), sz = 0.1 + k * (0.16 + 0.1 * r);
        return <sprite key={i} material={mat} position={[s * out, up, zz + 0.1]} scale={[sz, sz * 0.7, 1]} />;
      })}
      {Array.from({ length: 5 }, (_, i) => { const r = rnd(i * 5.1 + at + 9), sz = 0.09 + k * (0.14 + 0.08 * r); return <sprite key={"f" + i} material={mat} position={[-0.3 + i * 0.15, k * 0.03 * r, zf + 0.03 + k * 0.07 * (0.5 + r)]} scale={[sz, sz * 0.6, 1]} />; })}
    </group>
  );
};
