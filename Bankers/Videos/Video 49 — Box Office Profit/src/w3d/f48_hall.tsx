// @ts-nocheck
// ★ V48 builder F — THE FRONT HALL at night: a navy panelled door with nine panes (the snowy street and a lamp outside), painted wainscot, plaster, oak boards and
//   a runner; a walnut console with a lower shelf, a lit table lamp, a framed coast painting, a fir garland. On it: an airline ticket jacket (FLYING), car keys on a
//   leather tray with a tag (DRIVING), a mug of cocoa (HOME); on the shelf a pair of tartan slippers between a willow basket and a child's winter boots
//   (revision 1: f48r_ticket, f48r_mug, f48r_slip, f48r_shelf). The back wall's face is z = HW.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { BODY } from "./fonts3d";
import { Parts, worldUV } from "./ceq_kit";
import { ShadeLayer } from "./b_shade41";
import { paintingCoast } from "./i2eq_lprint";
import { pbr, grain, plain, tileTex, F48Redraw } from "./f48_pbr";
import { brassM, brassD } from "./f48_balance";
import { NightGarden } from "./f48_out";
import { Slipper } from "./f48r_slip";
import { Ticket } from "./f48r_ticket";
import { CocoaMug } from "./f48r_mug";
import { Basket, Boots } from "./f48r_shelf";

export const HW = -0.35, CT = 0.84, SH = 0.33;                               // wall face, console top, shelf top
export const LAMP = [-0.13, CT, -0.17], TICKET = [0.135, CT, -0.056], KEYS = [0.425, CT, -0.085], MUG = [0.27, CT, -0.232], DOORX = -1.02;
const lathe = (pts, seg = 72) => { const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.4, p.getY(i)); return g; };
const Room = () => {
  const G = useMemo(() => {
    const P = new Parts(), z = HW, dw = 0.46, dh = 2.08, dx = DOORX;
    const seg = (x0, x1) => { P.box("plaster", x0, x1, 0.98, 2.75, z - 0.14, z); P.box("wain", x0, x1, 0, 0.98, z - 0.14, z); P.box("trim", x0, x1, 0, 0.15, z, z + 0.02, 0.004); P.box("trim", x0, x1, 0.15, 0.166, z, z + 0.013, 0.003); P.box("trim", x0, x1, 0.955, 0.985, z, z + 0.03, 0.009); P.box("trim", x0, x1, 0.93, 0.955, z, z + 0.017, 0.005); P.box("trim", x0, x1, 2.63, 2.75, z, z + 0.07, 0.014); P.box("trim", x0, x1, 2.59, 2.63, z, z + 0.03, 0.007);
      const n = Math.max(1, Math.round((x1 - x0) / 0.5)), w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const a = x0 + i * w + 0.05, b = x0 + (i + 1) * w - 0.05; P.box("wain", a + 0.035, b - 0.035, 0.265, 0.835, z, z + 0.011, 0.007); for (const [p, q, r, s] of [[a, b, 0.23, 0.246], [a, b, 0.854, 0.87], [a, a + 0.016, 0.246, 0.854], [b - 0.016, b, 0.246, 0.854]]) P.box("trim", p, q, r, s, z, z + 0.015, 0.005); } };
    seg(-2.6, dx - dw - 0.0); seg(dx + dw, 2.4); P.box("plaster", dx - dw, dx + dw, dh, 2.75, z - 0.14, z); P.box("trim", dx - dw, dx + dw, 2.63, 2.75, z, z + 0.07, 0.014); P.box("trim", dx - dw, dx + dw, 2.59, 2.63, z, z + 0.03, 0.007);
    for (const s of [-1, 1]) { P.box("trim", dx + s * (dw + 0.045) - 0.055, dx + s * (dw + 0.045) + 0.055, 0, dh + 0.02, z - 0.13, z + 0.026, 0.005); P.box("trim", dx + s * (dw + 0.085) - 0.012, dx + s * (dw + 0.085) + 0.012, 0, dh + 0.02, z + 0.02, z + 0.036, 0.005); } P.box("trim", dx - dw - 0.13, dx + dw + 0.13, dh + 0.005, dh + 0.12, z - 0.13, z + 0.032, 0.005); P.box("trim", dx - dw - 0.16, dx + dw + 0.16, dh + 0.12, dh + 0.15, z, z + 0.06, 0.009);
    // the door: stiles, rails, two raised lower panels, a 3 × 3 light above, its beads
    const f0 = z - 0.075, f1 = z - 0.03, L = dx - dw + 0.012, R = dx + dw - 0.012, st = 0.115; P.box("door", L, L + st, 0.012, dh - 0.006, f0, f1, 0.003); P.box("door", R - st, R, 0.012, dh - 0.006, f0, f1, 0.003); P.box("door", L + st, R - st, 0.012, 0.24, f0, f1, 0.003); P.box("door", L + st, R - st, 0.9, 1.05, f0, f1, 0.003); P.box("door", L + st, R - st, dh - 0.12, dh - 0.006, f0, f1, 0.003); P.box("door", dx - 0.05, dx + 0.05, 0.24, 0.9, f0, f1, 0.003);
    for (const [a, b] of [[L + st, dx - 0.05], [dx + 0.05, R - st]]) { P.box("door", a, b, 0.24, 0.9, f0 + 0.01, f1 - 0.016); P.box("door", a + 0.05, b - 0.05, 0.29, 0.85, f1 - 0.017, f1 - 0.003, 0.008); for (const [p, q, r, s] of [[a, b, 0.24, 0.254], [a, b, 0.886, 0.9], [a, a + 0.014, 0.254, 0.886], [b - 0.014, b, 0.254, 0.886]]) P.box("door", p, q, r, s, f1 - 0.016, f1 - 0.002, 0.005); }
    const gx0 = L + st, gx1 = R - st, gy0 = 1.05, gy1 = dh - 0.12, cw = (gx1 - gx0) / 3, ch = (gy1 - gy0) / 3; for (const i of [1, 2]) P.box("door", gx0 + i * cw - 0.012, gx0 + i * cw + 0.012, gy0, gy1, f0 + 0.006, f1 - 0.004, 0.004); for (const j of [1, 2]) for (const i of [0, 1, 2]) P.box("door", gx0 + i * cw + (i ? 0.0125 : 0), gx0 + (i + 1) * cw - (i < 2 ? 0.0125 : 0), gy0 + j * ch - 0.012, gy0 + j * ch + 0.012, f0 + 0.007, f1 - 0.005, 0.004);
    P.box("brass", R - 0.095, R - 0.03, 0.93, 1.17, f1, f1 + 0.007, 0.003); for (const y of [0.25, 1.05, 1.85]) P.cyl("brass", L - 0.004, y - 0.05, y + 0.05, f1 + 0.006, 0.008, 0.008, 20); P.box("wood", dx - dw, dx + dw, 0, 0.016, z - 0.14, z + 0.03, 0.004);
    // the console: a thick top with a moulded edge, an apron with two drawers, tapered legs, the shelf
    const a = -0.34, b = 0.94, zb = HW + 0.022, zf = 0.055; P.box("wood", a - 0.03, b + 0.03, CT - 0.03, CT, zb, zf + 0.025, 0.007); P.box("dk", a - 0.012, b + 0.012, CT - 0.041, CT - 0.03, zb, zf + 0.01, 0.004); P.box("wood", a + 0.01, b - 0.01, CT - 0.138, CT - 0.041, zb, zf - 0.008, 0.003);
    for (const [p, q] of [[a + 0.06, 0.285], [0.315, b - 0.06]]) { P.box("dk", p, q, CT - 0.128, CT - 0.052, zf - 0.008, zf + 0.004, 0.004); } for (const x of [a + 0.022, b - 0.022]) for (const zz of [zb + 0.022, zf - 0.02]) { P.box("wood", x - 0.022, x + 0.022, 0.0, CT - 0.041, zz - 0.022, zz + 0.022, 0.004); }
    P.box("wood", a - 0.006, b + 0.006, SH - 0.026, SH, zb, zf + 0.022, 0.005);
    // the painting's frame over the console
    const X = 0.36, Y = 1.8, fr = (m, ow, oh, iw, ih, z0, z1, r) => { P.box(m, X - ow, X + ow, Y + ih, Y + oh, z0, z1, r); P.box(m, X - ow, X + ow, Y - oh, Y - ih, z0, z1, r); P.box(m, X - ow, X - iw, Y - ih, Y + ih, z0, z1, r); P.box(m, X + iw, X + ow, Y - ih, Y + ih, z0, z1, r); }; const w = HW + 0.002; fr("dk", 0.3, 0.365, 0.262, 0.327, w, w + 0.034, 0.009); fr("brass", 0.265, 0.33, 0.253, 0.318, w, w + 0.028, 0.003); fr("linen", 0.256, 0.321, 0.222, 0.287, w, w + 0.02, 0.003); P.box("linen", X - 0.24, X + 0.24, Y - 0.3, Y + 0.3, w, w + 0.012);
    return P.build();
  }, []);
  const floor = useMemo(() => worldUV(new THREE.PlaneGeometry(6, 4.4).rotateX(-Math.PI / 2).translate(0, 0, 1.7)), []);
  const wood = pbr("american_walnut_veneer", 0.7, { color: "#94694A", rough: 0.55, env: 0.6 }), dk = pbr("smoked_walnut_veneer", 0.6, { color: "#C08A66", gain: 0.45, rough: 0.55, env: 0.6 });
  const M = { plaster: pbr("painted_plaster_wall", 1.5, { color: "#5E7CA8", ns: 1.4, env: 0.25 }), wain: grain("fine_grained_wood", 0.8, { color: "#CFD8E4", rough: 0.6, ns: 0.4, env: 0.4 }), trim: grain("fine_grained_wood", 0.8, { color: "#E2E8F0", rough: 0.5, ns: 0.35, env: 0.4 }), door: grain("fine_grained_wood", 0.7, { color: "#132C54", rough: 0.45, ns: 0.55, env: 0.6 }), brass: brassM(), wood, dk, linen: pbr("rough_linen", 0.25, { color: "#E9E2D2" }) };
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#A8C0E0", transparent: true, opacity: 0.08, roughness: 0.04, clearcoat: 1, depthWrite: false }), []);
  const pic = useMemo(() => new THREE.MeshStandardMaterial({ map: paintingCoast(), roughness: 0.55, bumpMap: paintingCoast(), bumpScale: 0.6 }), []);
  const rug = useMemo(() => { const m = grain("Carpet012", [9, 5], { color: "#FFFFFF", rough: 1, ns: 1.4, env: 0.1 }).clone(); m.map = canvasTex("f48_runner", 2048, 1024, (c, w, h) => { c.fillStyle = "#6E1C26"; c.fillRect(0, 0, w, h); c.strokeStyle = "#D9C08C"; c.lineWidth = 18; c.strokeRect(44, 44, w - 88, h - 88); c.lineWidth = 6; c.strokeRect(120, 120, w - 240, h - 240); c.fillStyle = "#152E54"; for (let x = 150; x < w - 120; x += 74) for (const y of [82, h - 82]) { c.save(); c.translate(x, y); c.rotate(0.785); c.fillRect(-15, -15, 30, 30); c.restore(); } for (let i = 0; i < 6; i++) { const x = 300 + i * 290; for (const [r, k] of [[150, "#152E54"], [112, "#D9C08C"], [92, "#8E2A33"], [44, "#D9C08C"]]) { c.fillStyle = k; c.beginPath(); c.moveTo(x, h / 2 - r * 1.7); c.lineTo(x + r, h / 2); c.lineTo(x, h / 2 + r * 1.7); c.lineTo(x - r, h / 2); c.fill(); } } for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,240,210"},0.07)`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3, 7); } }); return m; }, []);
  return (<group>{Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} userData={k === "plaster" ? { noShadow: true } : undefined} receiveShadow />)}
    <mesh geometry={floor} material={pbr("plank_flooring_04", 1.6, { color: "#C89A72", rough: 0.75, env: 0.4 })} receiveShadow />
    <mesh position={[0.1, 0.006, 0.78]} material={rug}><boxGeometry args={[2.6, 0.01, 1.05]} /></mesh>
    <mesh position={[DOORX, 1.5, HW - 0.052]} material={glass} renderOrder={6} userData={{ noShadow: true }}><planeGeometry args={[0.68, 0.92]} /></mesh>
    <mesh position={[0.36, 1.8, HW + 0.0165]} material={pic}><planeGeometry args={[0.45, 0.58]} /></mesh>
    <group position={[DOORX + 0.385, 1.0, HW - 0.022]}><mesh rotation-x={Math.PI / 2} position={[0, 0, 0.02]} material={brassM()}><cylinderGeometry args={[0.009, 0.012, 0.04, 24]} /></mesh><mesh position={[0, 0, 0.056]} scale={[1, 1, 0.8]} material={brassM()}><sphereGeometry args={[0.029, 36, 24]} /></mesh><mesh rotation-x={Math.PI / 2} position={[0, 0.115, 0.006]} material={brassM()}><cylinderGeometry args={[0.017, 0.019, 0.012, 32]} /></mesh></group>
    {[-0.02, 0.6].map((x) => <mesh key={x} material={brassM()} position={[x, CT - 0.09, 0.068]}><sphereGeometry args={[0.012, 24, 16]} /></mesh>)}
    <ShadeLayer build={(s) => { s.edge([0, 0.002, HW + 0.02], [1, 0, 0], [0, 0, 1], 5, 0.35, 0.6); s.floor("rect", [0.3, 0.013, -0.13], 1.5, 0.7, 0, 0.6); s.edge([0.3, CT + 0.0012, HW + 0.024], [1, 0, 0], [0, 0, 1], 1.3, 0.09, 0.4); s.edge([0.3, SH + 0.0012, HW + 0.024], [1, 0, 0], [0, 0, 1], 1.26, 0.2, 0.6);
      s.floor("blob", [LAMP[0], CT + 0.0014, LAMP[2]], 0.24, 0.24, 0, 0.6); s.floor("blob", [MUG[0] + 0.006, CT + 0.0014, MUG[2] + 0.004], 0.155, 0.155, 0, 0.65); s.floor("rect", [KEYS[0] + 0.003, CT + 0.0014, KEYS[2] + 0.004], 0.255, 0.205, -0.1, 0.6); }} />
  </group>);
};
const Lamp = () => {
  const g = useMemo(() => ({ foot: lathe([[0.0001, 0], [0.062, 0], [0.064, 0.006], [0.058, 0.014], [0.04, 0.018], [0.0001, 0.018]]), body: lathe([[0.0001, 0.018], [0.036, 0.018], [0.04, 0.026], [0.03, 0.036], [0.05, 0.06], [0.07, 0.1], [0.076, 0.135], [0.068, 0.172], [0.045, 0.205], [0.026, 0.222], [0.024, 0.236], [0.0001, 0.236]], 96), neck: lathe([[0.0001, 0.236], [0.02, 0.236], [0.022, 0.244], [0.01, 0.25], [0.009, 0.3], [0.014, 0.304], [0.014, 0.33], [0.0001, 0.33]]) }), []);
  const sh = useMemo(() => { const m = pbr("rough_linen", [9, 3], { color: "#FFF1D6", two: true, env: 0.2 }).clone(); m.emissive = new THREE.Color("#FFB566"); m.emissiveIntensity = 0.95; m.emissiveMap = canvasTex("f48_shade", 16, 256, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#8A8A8A"); q.addColorStop(0.55, "#FFFFFF"); q.addColorStop(1, "#9A9A9A"); c.fillStyle = q; c.fillRect(0, 0, w, h); }); return m; }, []);
  const glaze = grain("Metal009", 0.5, { color: "#1E4580", rough: 0.35, ns: 0.05, env: 0.9, phys: { clearcoat: 1, clearcoatRoughness: 0.08 } });
  return (<group position={LAMP}><mesh geometry={g.foot} material={brassM()} /><mesh geometry={g.body} material={glaze} /><mesh geometry={g.neck} material={brassD()} />
    <mesh position={[0, 0.405, 0]} material={sh} userData={{ noShadow: true }}><cylinderGeometry args={[0.105, 0.155, 0.21, 72, 1, true]} /></mesh>{[[0.51, 0.1055], [0.3, 0.1555]].map(([y, r]) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2} material={brassM()} userData={{ noShadow: true }}><torusGeometry args={[r, 0.003, 10, 72]} /></mesh>)}
    <mesh position={[0, 0.52, 0]} material={brassM()}><sphereGeometry args={[0.009, 20, 14]} /></mesh><mesh position={[0, 0.51, 0]} rotation-z={Math.PI / 2} material={brassD()} userData={{ noShadow: true }}><cylinderGeometry args={[0.002, 0.002, 0.21, 8]} /></mesh>
    <mesh position={[0, 0.375, 0]} userData={{ noShadow: true }}><sphereGeometry args={[0.028, 24, 16]} /><meshBasicMaterial color="#FFE3B0" toneMapped={false} /></mesh></group>);
};
const T_ = (c, s, x, y, px, wt, col, al = "center", tr = 0) => { c.font = `${wt} ${px}px ${BODY}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = `${tr}px`; c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; };
const top6 = (tex, edge, r = 0.8) => { const e = plain(edge, 0.85); return [e, e, new THREE.MeshStandardMaterial({ map: tex, roughness: r }), e, e, e]; };
const drvTex = () => canvasTex("f48_drv", 2048, 800, (c, w, h) => { c.fillStyle = "#8A4F2B"; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.55 ? "50,22,8" : "230,170,120"},0.13)`; c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 7) * h, 2 + 6 * rnd(i * 5), 0, 7); c.fill(); } c.strokeStyle = "#E8C79A"; c.lineWidth = 11; c.setLineDash([38, 22]); c.strokeRect(58, 58, w - 116, h - 116); c.setLineDash([]); T_(c, "DRIVING", w / 2 + 5, 522, 372, 800, "#2A1206", "center", 6); T_(c, "DRIVING", w / 2, 515, 372, 800, "#FFF0D8", "center", 6); });
/** the tray (always there) and the bunch of car keys (thrown into it) */
export const Tray = () => { const G = useMemo(() => { const P = new Parts(); P.box("m", -0.108, 0.108, 0, 0.005, -0.082, 0.082, 0.002); for (const s of [-1, 1]) { P.box("m", -0.11, 0.11, 0, 0.021, s * 0.082 - 0.004, s * 0.082 + 0.004, 0.0035); P.box("m", s * 0.107 - 0.004, s * 0.107 + 0.004, 0, 0.021, -0.082, 0.082, 0.0035); } return P.build(); }, []); return (<group><mesh geometry={G.m} material={pbr("brown_leather", 0.14, { color: "#7C97C4", gain: 1.2, rough: 0.8, env: 0.5 })} />{[-1, 1].flatMap((a) => [-1, 1].map((b) => <mesh key={a + "" + b} position={[a * 0.1065, 0.022, b * 0.0815]} scale={[1, 0.5, 1]} material={brassM()}><sphereGeometry args={[0.0052, 20, 14]} /></mesh>))}</group>); };
export const Keys = () => {
  const G = useMemo(() => { const fob = new THREE.Shape(); fob.absellipse(0, 0, 0.0185, 0.034, 0, Math.PI * 2, false); const fg = new THREE.ExtrudeGeometry(fob, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.003, bevelSegments: 6, curveSegments: 48 }); fg.rotateX(-Math.PI / 2); fg.translate(0, 0.004, 0);
    const k = new THREE.Shape(); k.moveTo(-0.0036, 0); k.lineTo(-0.0036, 0.042); k.lineTo(0, 0.047); k.lineTo(0.0036, 0.042); for (let i = 0; i < 6; i++) { k.lineTo(0.0036 - 0.0014 * (i % 2 ? 1 : 0.2), 0.039 - i * 0.0052); k.lineTo(0.0036, 0.0365 - i * 0.0052); } k.lineTo(0.0036, 0); k.closePath(); const kb = new THREE.ExtrudeGeometry(k, { depth: 0.0018, bevelEnabled: true, bevelThickness: 0.0003, bevelSize: 0.0003, bevelSegments: 1 }); kb.rotateX(-Math.PI / 2);
    const hd = new THREE.Shape(); hd.absarc(0, -0.0095, 0.0125, 0, Math.PI * 2, false); const ho = new THREE.Path(); ho.absarc(0, -0.0155, 0.0036, 0, Math.PI * 2, true); hd.holes.push(ho); const kh = new THREE.ExtrudeGeometry(hd, { depth: 0.003, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0008, bevelSegments: 2, curveSegments: 32 }); kh.rotateX(-Math.PI / 2); return { fg, kb, kh }; }, []);
  const steel = grain("Metal009", 0.06, { color: "#C9D2DE", metal: 1, rough: 0.5, ns: 0.3, env: 1.3 }), blk = grain("brown_leather", 0.06, { color: "#15181E", rough: 0.6, ns: 0.25, env: 0.7 }), tag = useMemo(() => top6(drvTex(), "#6B3A1E", 0.7), []);
  const key = (p, ry, y) => <group position={[p[0], y, p[1]]} rotation-y={ry}><mesh geometry={G.kb} material={steel} /><mesh geometry={G.kh} material={blk} /></group>;
  return (<group><mesh position={[-0.0, 0.0028, 0.033]} rotation={[0, 0.05, 0]} material={tag}><boxGeometry args={[0.134, 0.0038, 0.0523]} /></mesh><mesh position={[0.0, 0.0065, -0.006]} rotation={[Math.PI / 2 - 0.12, 0, 0]} material={steel}><torusGeometry args={[0.0155, 0.0013, 12, 48]} /></mesh>
    {key([-0.03, -0.026], 1.05, 0.0006)}{key([-0.012, -0.034], 0.35, 0.0052)}
    <group position={[0.052, 0, -0.036]} rotation-y={-0.75}><mesh geometry={G.fg} material={blk} />{[[-0.013, "L"], [0.0, "U"], [0.013, "T"]].map(([z, t]) => <mesh key={t} position={[0, 0.0143, z]} scale={[1, 0.25, 0.7]} material={plain("#3A424E", 0.5)}><sphereGeometry args={[0.0074, 24, 14]} /></mesh>)}</group></group>);
};
const Garland = () => {
  const { pts, leds, red } = useMemo(() => { const pts = [], leds = [], red = [], at = (u) => { const x = -0.33 + 1.26 * u; return [x, CT - 0.024 - 0.014 * Math.abs(Math.sin(u * Math.PI * 3)), 0.098]; }; for (let i = 0; i < 250; i++) { const [x, y, z] = at(i / 249), a = rnd(i * 7) * 6.283; pts.push([x, y + Math.sin(a) * 0.008, z + Math.abs(Math.cos(a)) * 0.008, (i % 2 ? 1 : -1) * 1, Math.sin(a) * 0.42 + 0.06, Math.abs(Math.cos(a)) * 0.6]); } for (let i = 0; i < 34; i++) { const [x, y, z] = at((i + 0.5) / 34); leds.push([x, y + 0.018 * (rnd(i) - 0.5), z + 0.024]); } for (let i = 0; i < 26; i++) { const [x, y, z] = at((i + 0.2) / 26); red.push([x, y - 0.006 + 0.02 * (rnd(i * 5) - 0.5), z + 0.021]); } return { pts, leds, red }; }, []);
  const inst = (L, r, m) => { const o = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 14, 10), m, L.length); L.forEach((p, i) => o.setMatrixAt(i, new THREE.Matrix4().makeTranslation(...p))); o.userData.noShadow = true; return o; };
  const a = useMemo(() => inst(leds, 0.0032, new THREE.MeshBasicMaterial({ color: "#FFDD98", toneMapped: false })), []), b = useMemo(() => inst(red, 0.0052, new THREE.MeshStandardMaterial({ color: "#A81722", roughness: 0.25 })), []);
  // the fir: many fine needles in two rows down every twig, dark inside, lighter at the tips
  const fir = useMemo(() => { const g = new THREE.ConeGeometry(0.00085, 1, 4, 1); g.scale(1, 1, 0.55); g.translate(0, 0.5, 0); const per = 26, o = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.62, envMapIntensity: 0.4 }), pts.length * per), c = new THREE.Color(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), K = ["#17311F", "#234A2E", "#2F6040", "#3F7550"]; let k = 0;
    pts.forEach(([x, y, z, dx, dy, dz], i) => { const d = new THREE.Vector3(dx, dy, dz).normalize(), s = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0.1, 0.3, 1)).normalize(), t = new THREE.Vector3().crossVectors(d, s); for (let j = 0; j < per; j++) { const u = j / per, a = (j % 2 ? 1 : -1) * (0.55 + 0.5 * rnd(i * 7 + j)), w = (rnd(i * 11 + j * 3) - 0.5) * 1.5, n = d.clone().multiplyScalar(0.72).addScaledVector(s, a).addScaledVector(t, w * 0.6).normalize(); q.setFromUnitVectors(Y, n); o.setMatrixAt(k, new THREE.Matrix4().compose(new THREE.Vector3(x + d.x * u * 0.046, y + d.y * u * 0.046, z + d.z * u * 0.046), q, new THREE.Vector3(1, 0.013 + 0.009 * rnd(i * 3 + j * 5), 1))); c.set(K[Math.min(3, Math.floor(u * 2.4 + rnd(i * 5 + j) * 1.8))]); o.setColorAt(k, c); k++; } });
    o.frustumCulled = false; return o; }, []);
  return <><primitive object={fir} /><primitive object={a} /><primitive object={b} /></>;
};
export const Hall = ({ f, f0 = 0, children }) => (<group>
  <F48Redraw /><Room /><Lamp /><Garland />
  <group position={KEYS} rotation-y={0.1}><Tray /></group><group position={MUG}><CocoaMug f={f} /></group>
  {/* the lower shelf: the slippers in the middle, the basket and the child's boots either side of them */}
  <group position={[0.243, SH + 0.0006, -0.066]} rotation-y={-0.09}><Slipper side={-1} k="red" /></group><group position={[0.36, SH + 0.0006, -0.074]} rotation-y={0.15}><Slipper side={1} k="red" /></group>
  <group position={[0.06, SH + 0.0006, -0.052]} rotation-y={0.12}><Basket /></group><group position={[0.529, SH + 0.0006, -0.034]} rotation-y={-0.06}><Boots /></group>
  <ShadeLayer build={(s) => { const y = SH + 0.0013; s.floor("rect", [0.246, y, -0.062], 0.165, 0.36, -0.09, 0.8); s.floor("rect", [0.363, y, -0.07], 0.165, 0.36, 0.15, 0.8); s.floor("rect", [0.061, y, -0.056], 0.27, 0.29, 0.12, 0.8); s.floor("rect", [0.49, y, -0.036], 0.12, 0.27, -0.18, 0.8); s.floor("rect", [0.582, y, -0.046], 0.12, 0.27, 0.14, 0.8); }} />
  <NightGarden f={f} f0={f0} p={[DOORX, -0.35, HW - 0.35]} firs={[[-2.2, -7.2, 4.6, 3], [-5.6, -6.6, 4.4, 8], [-1.0, -8.6, 5.2, 13], [-7.6, -8.4, 5.4, 21]]} house={[-12.6, 0, -19]} lamp={[-3.5, -5.3]} night={0.66} snowBox={{ c: [-2.4, 2, -4.4], s: [11, 5.5, 8] }} />
  <pointLight position={[LAMP[0], CT + 0.36, LAMP[2]]} intensity={0.75} distance={3.4} decay={2} color="#FFC07A" />
  <pointLight position={[LAMP[0] + 0.12, CT + 0.27, LAMP[2] + 0.2]} intensity={0.22} distance={2} decay={2} color="#FFC58A" />
  <pointLight position={[0.3, 0.72, 0.5]} intensity={0.22} distance={1.4} decay={2} color="#FFD2A0" />
  <Glow position={[LAMP[0], CT + 0.4, LAMP[2] - 0.165]} size={0.9} color="#FFB45E" opacity={0.28} />
  {children}
</group>);
export { Ticket };
