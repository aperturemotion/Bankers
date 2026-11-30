// @ts-nocheck
// ★ V40 builder A — THE BALANCE SCALE (line): a big antique brass beam balance on a dark stone plinth — a stepped round foot, a turned and
//   fluted column with a capital, a fork holding the beam's pivot pin, a tapered beam with a central boss and finial ends, a long pointer
//   swinging across an engraved scale arc, and at each end a hook with THREE real chains (instanced links) down to a spun brass pan.
//   Left pan: a block of real banded $100 bundles with a band printed $500 BILLION. Right pan: five $100 bills fanned out, held at their foot
//   by a paper band printed $500. The pans hang as pendulums from the beam's ends (their swing integrated frame by frame from the beam's
//   motion), the chains follow them. scaleState(theta, swingL, swingR) gives every attachment point for the station's camera.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { aud } from "../bnx/aud";
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { BundleBlock, Band, blockSize } from "./a_bundles";
import { Shade } from "./a_shade";

export const SC = { plinth: { w: 1.0, h: 0.95, d: 0.7 }, pivotY: 1.85, half: 0.52, hang: 0.56, panR: 0.27, needle: 0.32 };
// ── the beam's geometry as a function of its angle (+ = left end DOWN) and the pans' swing angles (about z, + = toward +x) ───────────
export const scaleState = (th, sl = 0, sr = 0) => {
  const c = Math.cos(th), s = Math.sin(th), P = [0, SC.pivotY, 0];
  const hookL = [P[0] - SC.half * c, P[1] - SC.half * s - 0.03, 0], hookR = [P[0] + SC.half * c, P[1] + SC.half * s - 0.03, 0];
  const pan = (h, sw) => [h[0] + Math.sin(sw) * SC.hang, h[1] - Math.cos(sw) * SC.hang, 0];
  return { hookL, hookR, panL: pan(hookL, sl), panR: pan(hookR, sr) };
};
// ── the $100 scan, plain (a bill in the pan), preloaded once ────────────────────────────────────────────────────────────────────────
const BILL = { tex: null, img: null };
if (typeof document !== "undefined") {
  const img = new Image(), hd = delayRender("img bill100 scale");
  img.onload = () => { if (BILL.tex) { BILL.tex.image = img; BILL.tex.needsUpdate = true; } continueRender(hd); }; img.onerror = () => continueRender(hd);
  img.src = aud("bill100.png"); BILL.img = img;
}
const billTex = () => { if (!BILL.tex) { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (BILL.img?.complete) { t.image = BILL.img; t.needsUpdate = true; } BILL.tex = t; } return BILL.tex; };
// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const stoneTex = () => canvasTex("s_stone", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#222B39"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30000; i++) { const k = rnd(i); c.fillStyle = k < 0.55 ? `rgba(0,0,0,${0.2 + rnd(i + 1) * 0.25})` : k < 0.95 ? `rgba(110,125,150,${0.06 + rnd(i + 1) * 0.1})` : `rgba(210,220,235,${0.08 + rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.5, 1.5); }
  c.strokeStyle = "rgba(150,165,190,0.06)"; for (let v = 0; v < 10; v++) { c.beginPath(); let x = rnd(v + 50) * w, y = rnd(v + 51) * h; c.moveTo(x, y); for (let k = 0; k < 10; k++) { x += (rnd(v * 7 + k) - 0.4) * 80; y += (rnd(v * 9 + k) - 0.5) * 60; c.lineTo(x, y); } c.stroke(); }
});
const arcTex = () => canvasTex("s_arc", 1024, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D9B86E"); g.addColorStop(1, "#A07A34"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#2A1C08";
  for (let k = -10; k <= 10; k++) { const x = w / 2 + k * (w * 0.042), L = k === 0 ? h * 0.62 : k % 5 === 0 ? h * 0.45 : h * 0.28; c.fillRect(x - (k === 0 ? 4 : 2), 10, k === 0 ? 8 : 4, L); }
  c.font = `700 44px ${BODY}`; c.textAlign = "center"; [-10, -5, 5, 10].forEach((k) => c.fillText(String(Math.abs(k)), w / 2 + k * (w * 0.042), h * 0.86));
});
const bandPaperTex = () => canvasTex("s_band500", 512, 1024, (c, w, h) => {
  c.fillStyle = "#F1E9D6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(120,100,60,${rnd(i) * 0.06})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1.5, 1.5); }
  c.fillStyle = "#2C5FA8"; c.fillRect(0, 0, w, 40); c.fillRect(0, h - 40, w, 40);
  c.save(); c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2); c.fillStyle = "#1C2A55"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = `400 300px ${FIGURE}`; c.fillText("$500", 0, 10); c.restore();
});
// ── geometries ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
let GEO = null;
const geos = () => {
  if (GEO) return GEO;
  const base = SC.plinth.h;
  // the column: stepped foot, dome, fluted-looking shaft (a ribbed lathe), collar, capital, fork seat
  const col = lathe([[0.001, base], [0.2, base], [0.2, base + 0.03], [0.17, base + 0.035], [0.17, base + 0.06], [0.13, base + 0.07], [0.1, base + 0.13], [0.06, base + 0.17], [0.05, base + 0.2],
    ...Array.from({ length: 24 }, (_, i) => [0.038 + (i % 2) * 0.004, base + 0.22 + i * 0.025]), [0.05, base + 0.83], [0.065, base + 0.85], [0.05, base + 0.87], [0.04, SC.pivotY - 0.06], [0.06, SC.pivotY - 0.045], [0.001, SC.pivotY - 0.04]], 40);
  // a pan: a shallow spun dish with a rolled rim, flat floor (contents rest at y = PAN_FLOOR)
  // (rev 2, Timur: "the money sinks into the golden plate") the flat floor now reaches r 0.238 — the $500 BILLION block's corners (r 0.227)
  // and the fanned bills rest on it; the old floor was flat only to r 0.11 and the block's corners cut into the sloping wall
  const pan = lathe([[0.001, -0.045], [0.24, -0.045], [0.255, -0.036], [0.265, -0.018], [SC.panR, 0.0], [SC.panR + 0.006, 0.004], [SC.panR - 0.004, 0.006], [0.258, -0.014], [0.249, -0.03], [0.238, -0.039], [0.001, -0.039]], 72);
  // a chain link (a stretched torus)
  const link = new THREE.TorusGeometry(0.009, 0.0022, 6, 12); link.scale(1, 1.6, 1);
  GEO = { col, pan, link };
  return GEO;
};
export const PAN_FLOOR = -0.039;
let MT = null;
const mats = () => {
  if (MT) return MT;
  const st = stoneTex(); st.wrapS = st.wrapT = THREE.RepeatWrapping;
  MT = {
    brass: new THREE.MeshStandardMaterial({ color: "#C9A24E", roughness: 0.27, metalness: 0.92, envMapIntensity: 1.25 }),
    brassD: new THREE.MeshStandardMaterial({ color: "#A8823C", roughness: 0.35, metalness: 0.9, envMapIntensity: 1.1 }),
    stone: new THREE.MeshStandardMaterial({ map: st, roughness: 0.28, metalness: 0.05, envMapIntensity: 0.8 }),
    stoneD: new THREE.MeshStandardMaterial({ color: "#0F141C", roughness: 0.5 }),
    arc: new THREE.MeshStandardMaterial({ map: arcTex(), roughness: 0.3, metalness: 0.7, side: THREE.DoubleSide }),
    bill: new THREE.MeshStandardMaterial({ map: billTex(), roughness: 0.75, color: "#F0F2EC" }),
    billEdge: new THREE.MeshStandardMaterial({ color: "#DCE2D3", roughness: 0.85 }),
    band: new THREE.MeshStandardMaterial({ map: bandPaperTex(), roughness: 0.8 }),
  };
  return MT;
};
// the chains: 3 per pan, links laid along the straight line from the hook to a rim point (alternating 90°)
const LINKS = 20;
const Chains = ({ st }) => {
  const G = geos(), M = mats();
  const im = useMemo(() => { const m = new THREE.InstancedMesh(G.link, M.brass, LINKS * 6); m.frustumCulled = false; return m; }, []);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _Q2 = new THREE.Quaternion(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0), ax = new THREE.Vector3();
  let k = 0;
  for (const [hook, pc] of [[st.hookL, st.panL], [st.hookR, st.panR]]) for (let j = 0; j < 3; j++) {
    const a = (j / 3) * Math.PI * 2 + Math.PI / 6, rim = new THREE.Vector3(pc[0] + Math.cos(a) * (SC.panR - 0.01), pc[1] + 0.002, pc[2] + Math.sin(a) * (SC.panR - 0.01));
    const h = new THREE.Vector3(...hook), d = rim.clone().sub(h); const L = d.length(); d.normalize();
    _Q.setFromUnitVectors(up, d);
    for (let i = 0; i < LINKS; i++, k++) {
      _V.copy(h).addScaledVector(d, ((i + 0.5) / LINKS) * L);
      _Q2.setFromAxisAngle(ax.copy(d), (i % 2) * Math.PI / 2 + j * 0.4); _Q2.multiply(_Q);
      _M.compose(_V, _Q2, _S); im.setMatrixAt(k, _M);
    }
  }
  im.instanceMatrix.needsUpdate = true;
  return <primitive object={im} />;
};
// five $100 bills fanned from a common foot, held by a paper band (the band's printed face up, its text readable from the front)
export const BILLS = { n: 5, spread: 0.16 };
const BillFan = () => {
  const M = mats();
  const geo = useMemo(() => new THREE.BoxGeometry(0.156, 0.0002, 0.066), []);
  const ms = [M.billEdge, M.billEdge, M.bill, M.billEdge, M.billEdge, M.billEdge];
  return (
    <group>
      {Array.from({ length: BILLS.n }, (_, i) => {
        const a = (i - (BILLS.n - 1) / 2) * BILLS.spread;
        // each bill pivots about its left end (x = −0.075 in the fan's frame), stacked 1.5 mm apart
        return <group key={i} position={[-0.075, 0.0003 + i * 0.0006, 0]} rotation-y={-a}><mesh geometry={geo} material={ms} position={[0.078, 0, 0]} /></group>;
      })}
      {/* the band round the bills' foot: a closed paper loop (thin box shell), printed face on top */}
      <mesh position={[-0.05, 0.0045, 0]} material={[M.billEdge, M.billEdge, M.band, M.billEdge, M.billEdge, M.billEdge]}><boxGeometry args={[0.04, 0.009, 0.074]} /></mesh>
    </group>
  );
};
// the fan sits in the right pan turned −90° (the bills point at the viewer, the band's text reads left to right across the band)
export const FAN_AT = [0.0, PAN_FLOOR + 0.0006, 0.02];
/** the band's printed top (pan-local) */
export const BAND500_LOCAL = [FAN_AT[0], FAN_AT[1] + 0.0091, FAN_AT[2] - 0.05];
// inset panel mouldings (12 mm proud) on the plinth's four faces
const PlinthPanels = ({ P, m }) => {
  const y0 = 0.17, y1 = P.h - 0.12, bar = 0.022, t = 0.012, ym = (y0 + y1) / 2, hh = y1 - y0;
  const faces = [[0, P.d / 2, 0, P.w], [0, -P.d / 2, Math.PI, P.w], [P.w / 2, 0, Math.PI / 2, P.d], [-P.w / 2, 0, -Math.PI / 2, P.d]];
  return (<group>{faces.map(([x, z, ry, fw], i) => { const iw = fw - 0.16; return (
    <group key={i} position={[x, 0, z]} rotation-y={ry}>
      <mesh position={[0, y1, t / 2]} material={m}><boxGeometry args={[iw, bar, t]} /></mesh>
      <mesh position={[0, y0, t / 2]} material={m}><boxGeometry args={[iw, bar, t]} /></mesh>
      <mesh position={[-iw / 2 + bar / 2, ym, t / 2]} material={m}><boxGeometry args={[bar, hh - bar, t]} /></mesh>
      <mesh position={[iw / 2 - bar / 2, ym, t / 2]} material={m}><boxGeometry args={[bar, hh - bar, t]} /></mesh>
    </group>); })}</group>);
};
/** <Scale st theta /> — the whole balance on its plinth, the money in its pans */
export const Scale = ({ st, theta }) => {
  const G = geos(), M = mats(), P = SC.plinth;
  const shade = useMemo(() => { const s = new Shade(); s.floor("rect", [0, 0.011, 0], P.w + 0.2, P.d + 0.2, 0, 0.6); return s.meshes(); }, []);
  const blk = blockSize(2, 5, 14);
  return (
    <group>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      {/* the plinth: a recessed kick, the stone body, an overhanging cap */}
      <mesh position={[0, 0.03, 0]} material={M.stoneD}><boxGeometry args={[P.w - 0.06, 0.07, P.d - 0.06]} /></mesh>
      <mesh position={[0, (0.055 + P.h - 0.04) / 2, 0]} material={M.stone}><boxGeometry args={[P.w, P.h - 0.04 - 0.055, P.d]} /></mesh>
      <mesh position={[0, P.h - 0.025, 0]} material={M.stone}><boxGeometry args={[P.w + 0.06, 0.05, P.d + 0.06]} /></mesh>
      <mesh position={[0, P.h - 0.06, 0]} material={M.stoneD}><boxGeometry args={[P.w + 0.025, 0.022, P.d + 0.025]} /></mesh>
      <mesh position={[0, 0.085, 0]} material={M.stone}><boxGeometry args={[P.w + 0.03, 0.03, P.d + 0.03]} /></mesh>
      <PlinthPanels P={P} m={M.brassD} />
      {/* the column, the fork and the pivot pin */}
      <mesh geometry={G.col} material={M.brass} />
      {[-1, 1].map((s) => <mesh key={s} position={[0, SC.pivotY + 0.005, s * 0.03]} material={M.brassD}><boxGeometry args={[0.05, 0.1, 0.012]} /></mesh>)}
      <mesh position={[0, SC.pivotY, 0]} rotation-x={Math.PI / 2} material={M.brassD}><cylinderGeometry args={[0.008, 0.008, 0.085, 12]} /></mesh>
      {/* the scale arc behind the pointer's tip (fixed to the column) */}
      <mesh position={[0, SC.pivotY - SC.needle + 0.01, -0.03]} material={M.arc}><planeGeometry args={[0.26, 0.065]} /></mesh>
      {/* the beam: tapered arms, a central boss, finials, hooks; the pointer hangs from the boss */}
      <group position={[0, SC.pivotY, 0]} rotation-z={theta}>
        <mesh material={M.brass}><boxGeometry args={[2 * SC.half, 0.03, 0.022]} /></mesh>
        <mesh position={[0, 0.018, 0]} material={M.brass}><boxGeometry args={[2 * SC.half * 0.7, 0.012, 0.016]} /></mesh>
        <mesh rotation-x={Math.PI / 2} material={M.brassD}><cylinderGeometry args={[0.045, 0.045, 0.04, 28]} /></mesh>
        {[-1, 1].map((s) => <mesh key={"f" + s} position={[s * (SC.half + 0.02), 0, 0]} material={M.brass}><sphereGeometry args={[0.024, 18, 14]} /></mesh>)}
        {[-1, 1].map((s) => <mesh key={"h" + s} position={[s * SC.half, -0.022, 0]} material={M.brassD}><torusGeometry args={[0.012, 0.003, 8, 16]} /></mesh>)}
        <mesh position={[0, -SC.needle / 2, 0.016]} material={M.brassD}><boxGeometry args={[0.008, SC.needle, 0.004]} /></mesh>
        <mesh position={[0, -SC.needle + 0.01, 0.016]} rotation-z={Math.PI} material={M.brassD}><coneGeometry args={[0.009, 0.03, 8]} /></mesh>
      </group>
      <Chains st={st} />
      {/* the pans and what lies in them */}
      <group position={st.panL}>
        <mesh geometry={G.pan} material={M.brass} />
        <BundleBlock nx={2} nz={5} layers={14} seed={21} position={[0, PAN_FLOOR + 0.0006, 0]} />
        <Band text="$500 BILLION" w={blk.w} d={blk.d} y={PAN_FLOOR + blk.h * 0.52} h={0.075} px={200} key2="b500b" />
      </group>
      <group position={st.panR}>
        <mesh geometry={G.pan} material={M.brass} />
        <group position={FAN_AT} rotation-y={-Math.PI / 2}><BillFan /></group>
      </group>
    </group>
  );
};
