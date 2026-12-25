// @ts-nocheck
// ★ V48 builder F — THE STUDY by the fire: a walnut-panelled room (raised-and-fielded panels, mouldings, cornice), a brick fireplace with burning logs on iron
//   dogs, a marble and walnut chimneypiece with a fir garland, candles and stockings, a painting between two sconces, a tall sash window with velvet drapes
//   and the snowy night garden, bookshelves, a parquet floor, and the leather-topped library table the balance stands on (its top y = TT).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { BODY } from "./fonts3d";
import { Parts, worldUV } from "./ceq_kit";
import { ShadeLayer } from "./b_shade41";
import { bookRow, Books } from "./ieq_kit";
import { Needles } from "./r2eq_parts";
import { Sconce41 } from "./c_decor41";
import { paintingLake } from "./i2eq_lprint";
import { pbr, grain, plain, F48Redraw } from "./f48_pbr";
import { brassM, brassD } from "./f48_balance";
import { wool } from "./f48_suitcase";
import { NightGarden } from "./f48_out";

export const TT = 0.76, FX = 0.7, BW = -2.4, CB = -2.2;                      // table top; fireplace x; back wall face; chimney-breast face
const OP = { hw: 0.475, y0: 0.07, y1: 0.84 };
const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const FS = `varying vec2 vUv; uniform float uT; uniform float uS; uniform float uA;
float h(vec2 p){ p = fract(p*vec2(123.34,345.45)); p += dot(p,p+34.345); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return .55*n(p)+.28*n(p*2.1+3.1)+.17*n(p*4.3+7.7); }
void main(){ vec2 p=vUv; float s=0.;
 float w=(fb(vec2(p.x*4.+uS,p.y*3.2-uT*1.5))-.5);
 for(int i=0;i<6;i++){ float k=float(i); float cx=.13+.148*k+.03*sin(uS*3.+k*2.1); float hh=(.42+.46*h(vec2(k,uS)))*(.72+.42*n(vec2(uT*.75+k*7.3,uS)))*(1.-.75*abs(cx-.5));
  float y=p.y/hh; if(y<1.){ float x=p.x+w*.34*pow(y,1.2)+.035*sin(uT*2.1+k*1.9+p.y*8.)*y; float wd=(.085+.03*h(vec2(uS,k)))*pow(1.-y,.62)*smoothstep(-.12,.16,y)*(1.+.5*w); float d=abs(x-cx)/max(wd,.001); s+=smoothstep(1.,.15,d)*(1.-.55*y); } }
 s*=.72+.7*fb(vec2(p.x*7.-uS,p.y*5.-uT*2.4));
 vec3 c=mix(vec3(.55,.07,.01),vec3(1.,.42,.06),smoothstep(.05,.5,s)); c=mix(c,vec3(1.,.8,.36),smoothstep(.45,1.05,s)); c=mix(c,vec3(1.,.95,.78),smoothstep(1.,1.7,s));
 gl_FragColor=vec4(c*smoothstep(.02,.42,s)*uA,1.); }`;
const Flames = ({ f }) => {
  const ms = useMemo(() => [[1.7, -2.5, 1.1], [4.2, -2.42, 0.95], [8.9, -2.34, 0.7]].map(([s, z, a]) => ({ z, m: new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uS: { value: s }, uA: { value: a } } }) })), []);
  ms.forEach((q, i) => { q.m.uniforms.uT.value = f / 30 * (1 + 0.1 * i) + i * 5; });
  return <>{ms.map((q, i) => <mesh key={i} position={[FX + (i - 1) * 0.03, 0.15 + 0.37 - 0.05 * i, q.z]} material={q.m} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[0.84, 0.74 - 0.1 * i]} /></mesh>)}</>;
};
const Logs = () => {
  const bark = pbr("bark_brown_02", [2, 1.5], { color: "#6A5648", ns: 1.6 }), end = pbr("wood_table_001", [1, 1], { color: "#A9865F" }), iron = grain("Metal009", 0.2, { color: "#1C1D20", metal: 0.6, rough: 0.8 });
  const coal = useMemo(() => { const g = new THREE.IcosahedronGeometry(0.017, 0), n = 330, o = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false }), n), c = new THREE.Color(); for (let i = 0; i < n; i++) { const x = (rnd(i * 3) - 0.5) * 0.66, z = (rnd(i * 5) - 0.5) * 0.24; o.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, 0.085 + 0.045 * rnd(i * 7) * (1 - Math.abs(x) * 1.6), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(i) * 6, rnd(i * 2) * 6, 0)), new THREE.Vector3(0.6 + rnd(i * 11), 0.5 + 0.5 * rnd(i * 13), 0.6 + rnd(i * 17)))); o.setColorAt(i, c.set(["#FF6A14", "#C2360A", "#5A1405", "#1A0E0B", "#241613", "#120B0A", "#33140B", "#FF9A3A"][Math.floor(rnd(i * 19) * 8)])); } o.userData.noShadow = true; return o; }, []);
  const L = (p, r, len, rad) => <group position={p} rotation={r}><mesh material={[bark, end, end]}><cylinderGeometry args={[rad, rad * 1.08, len, 26, 6]} /></mesh></group>;
  return (<group position={[FX, 0, -2.42]}>
    <primitive object={coal} />
    {L([0, 0.185, -0.08], [0, 0, Math.PI / 2], 0.7, 0.056)}{L([-0.02, 0.18, 0.05], [0, 0.07, Math.PI / 2 + 0.03], 0.66, 0.049)}{L([0.03, 0.27, -0.02], [0.1, -0.2, Math.PI / 2 - 0.08], 0.58, 0.043)}
    {[-0.22, 0.22].map((x) => <group key={x} position={[x, 0, 0]}><mesh material={iron} position={[0, 0.122, 0]}><boxGeometry args={[0.02, 0.018, 0.36]} /></mesh><mesh material={iron} position={[0, 0.185, 0.185]}><cylinderGeometry args={[0.0105, 0.014, 0.23, 14]} /></mesh><mesh material={brassD()} position={[0, 0.315, 0.185]}><sphereGeometry args={[0.024, 24, 16]} /></mesh>{[-0.15, 0.15].map((z) => <mesh key={z} material={iron} position={[0, 0.09, z]}><boxGeometry args={[0.02, 0.05, 0.02]} /></mesh>)}</group>)}
  </group>);
};
const TITLES = ["HISTORY", "ATLAS", "LETTERS", "POEMS", "GARDENS", "VOYAGES", "ESSAYS", "COMMERCE", "ALMANAC", "NATURE", "SKETCHES", "LAW", "STARS", "MUSIC", "TRADE", "RIVERS"];
const spines = () => canvasTex("f48_spines", 2048, 1024, (c, w, h) => { const cols = ["#5A1F22", "#1E3354", "#23402F", "#6B4A24", "#33291F", "#7A2E26", "#2B4468", "#4A3A26"]; TITLES.forEach((t, i) => { const x = i * 128; c.fillStyle = cols[(i * 5) % 8]; c.fillRect(x, 0, 128, h); for (let k = 0; k < 500; k++) { c.fillStyle = `rgba(${rnd(k + i) < 0.5 ? "0,0,0" : "255,220,170"},0.07)`; c.fillRect(x + rnd(k * 3 + i) * 124, rnd(k * 7 + i) * h, 4, 3); } const g = c.createLinearGradient(x, 0, x + 128, 0); g.addColorStop(0, "rgba(0,0,0,0.5)"); g.addColorStop(0.3, "rgba(255,255,255,0.1)"); g.addColorStop(1, "rgba(0,0,0,0.5)"); c.fillStyle = g; c.fillRect(x, 0, 128, h); c.fillStyle = "#D9B566"; for (const y of [70, 88, 250, 268, 760, 778, 930, 948]) c.fillRect(x + 6, y, 116, y % 5 ? 5 : 9); c.save(); c.translate(x + 64, 514); c.rotate(Math.PI / 2); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 66px ${BODY}`; c.fillText(t, 0, 4, 440); c.restore(); }); });
const pick = [[-0.16, 0.14], [0.08, 0.22]];
const Room = () => {
  const wal = pbr("american_walnut_veneer", 0.9, { color: "#8C6448", rough: 0.62, env: 0.45 }), walD = pbr("smoked_walnut_veneer", 0.8, { color: "#775240", rough: 0.55, env: 0.5 }), brick = pbr("dark_brick_wall", 0.85, { color: "#C08A74" }), marb = pbr("marble016", 0.8, { color: "#DDE3EA", rough: 0.55, env: 0.7 });
  const { G, shade } = useMemo(() => {
    const P = new Parts(), sh = [];
    // a panelled run on a face z = zf: backing, stiles and rails, a raised field with its moulding per bay
    const run = (x0, x1, y0, y1, zf, n, rows) => { P.box("wal", x0, x1, y0, y1, zf - 0.05, zf); const bw = (x1 - x0) / n; for (let i = 0; i <= n; i++) P.box("wal", Math.max(x0, x0 + i * bw - 0.045), Math.min(x1, x0 + i * bw + 0.045), y0, y1, zf, zf + 0.014, 0.002);
      for (let j = 0; j < rows.length; j++) { const [a, b] = rows[j]; for (let i = 0; i < n; i++) { const X0 = x0 + i * bw + 0.045, X1 = x0 + (i + 1) * bw - 0.045; P.box("walD", X0 + 0.045, X1 - 0.045, a + 0.045, b - 0.045, zf, zf + 0.013, 0.009); for (const [p, q, r, s] of [[X0, X1, a, a + 0.018], [X0, X1, b - 0.018, b], [X0, X0 + 0.018, a + 0.018, b - 0.018], [X1 - 0.018, X1, a + 0.018, b - 0.018]]) P.box("mould", p, q, r, s, zf, zf + 0.021, 0.006); }
        const nx = rows[j + 1] ? rows[j + 1][0] : y1; for (let i = 0; i < n; i++) P.box("wal", x0 + i * bw + 0.045, x0 + (i + 1) * bw - 0.045, b, nx, zf, zf + 0.0135, 0.002); } };
    const low = [[0.2, 0.86]], up = [[1.02, 2.62]];
    // left wall (round the window), right wall
    run(-2.6, -1.98, 0, 3, BW, 1, [...low, ...up]); run(-0.78, -0.3, 0, 3, BW, 1, [...low, ...up]); run(-1.98, -0.78, 0, 0.66, BW, 2, [[0.2, 0.6]]); run(-1.98, -0.78, 2.52, 3, BW, 2, [[2.56, 2.72]]);
    run(FX + 1, 2.75, 0, 3, BW, 1, [...low, ...up]);
    // side walls, plain-panelled
    for (const s of [-1, 1]) { P.box("wal", s * 2.68 - 0.08, s * 2.68 + 0.08, 0, 3, BW, 3.4); for (let z = BW + 0.4; z < 3.2; z += 0.62) { P.box("mould", s * 2.6 - 0.018, s * 2.6 + 0.018, 0.2, 2.62, z - 0.27, z - 0.25, 0.005); P.box("mould", s * 2.6 - 0.018, s * 2.6 + 0.018, 0.2, 2.62, z + 0.25, z + 0.27, 0.005); P.box("walD", s * 2.6 - 0.012, s * 2.6 + 0.012, 0.26, 2.56, z - 0.21, z + 0.21, 0.006); } }
    for (const [a, b, z] of [[-2.6, -0.3, BW], [FX - 1, FX + 1, CB], [FX + 1, 2.75, BW]]) { P.box("mould", a, b, 2.78, 2.86, z, z + 0.05, 0.012); P.box("mould", a, b, 2.86, 3, z, z + 0.11, 0.02); if (a !== FX - 1) { P.box("mould", a, b, 0, 0.13, z, z + 0.03, 0.006); P.box("mould", a, b, 0.93, 0.965, z, z + 0.034, 0.009); } sh.push([a, b, z]); }
    // the chimney breast: panelled above the shelf, brick firebox, marble slips, walnut pilasters, frieze and shelf, a stone hearth
    P.box("wal", FX - 1, FX - 0.62, 0, 1.3, BW - 0.3, CB); P.box("wal", FX + 0.62, FX + 1, 0, 1.3, BW - 0.3, CB); P.box("wal", FX - 0.62, FX + 0.62, 0.97, 1.3, BW - 0.3, CB); run(FX - 1, FX + 1, 1.3, 3, CB, 3, [[1.38, 2.66]]); P.box("wal", FX - 1, FX - 0.99, 0, 3, BW, CB); P.box("wal", FX + 0.99, FX + 1, 0, 3, BW, CB);
    P.box("brick", FX - 0.62, FX - OP.hw, 0, OP.y1 + 0.1, BW - 0.32, CB - 0.02); P.box("brick", FX + OP.hw, FX + 0.62, 0, OP.y1 + 0.1, BW - 0.32, CB - 0.02); P.box("brick", FX - 0.62, FX + 0.62, 0, 1.3, BW - 0.36, BW - 0.24); P.box("brick", FX - OP.hw, FX + OP.hw, OP.y1 + 0.0, OP.y1 + 0.1, BW - 0.32, CB - 0.02); P.box("brick", FX - OP.hw, FX + OP.hw, 0, 0.066, BW - 0.3, CB);
    P.box("marb", FX - 0.62, FX - OP.hw, 0.06, 0.97, CB - 0.02, CB + 0.012, 0.004); P.box("marb", FX + OP.hw, FX + 0.62, 0.06, 0.97, CB - 0.02, CB + 0.012, 0.004); P.box("marb", FX - OP.hw, FX + OP.hw, OP.y1, 0.97, CB - 0.02, CB + 0.012, 0.004); P.box("marb", FX - 0.86, FX + 0.86, 0, 0.062, CB - 0.01, CB + 0.42, 0.008);
    for (const s of [-1, 1]) { const x = FX + s * 0.71; P.box("walD", x - 0.09, x + 0.09, 0.062, 0.2, CB, CB + 0.075, 0.006); P.box("wal", x - 0.078, x + 0.078, 0.2, 1.0, CB, CB + 0.052, 0.004); for (let k = -2; k <= 2; k++) P.box("walD", x + k * 0.027 - 0.008, x + k * 0.027 + 0.008, 0.25, 0.95, CB + 0.05, CB + 0.06, 0.005); P.box("walD", x - 0.09, x + 0.09, 1.0, 1.04, CB, CB + 0.075, 0.008); P.box("wal", x - 0.08, x + 0.08, 1.04, 1.2, CB, CB + 0.06, 0.004); P.box("walD", x - 0.035, x + 0.035, 1.07, 1.17, CB + 0.058, CB + 0.068, 0.012); }
    P.box("wal", FX - 0.63, FX + 0.63, 0.972, 1.2, CB, CB + 0.036, 0.004); P.box("walD", FX - 0.5, FX + 0.5, 1.02, 1.16, CB + 0.034, CB + 0.044, 0.01); for (let i = 0; i < 38; i++) P.box("mould", FX - 0.8 + i * 0.0425, FX - 0.8 + i * 0.0425 + 0.024, 1.2, 1.228, CB, CB + 0.09, 0.002);
    P.box("mould", FX - 0.86, FX + 0.86, 1.228, 1.25, CB, CB + 0.16, 0.007); P.box("wal", FX - 0.93, FX + 0.93, 1.25, 1.292, CB, CB + 0.25, 0.01);
    // the painting's gilt frame, liner; the window: reveal, casing, sill, two sashes with bars
    const fr = (m, ow, oh, iw, ih, z0, z1, r) => { const X = FX, Y = 1.86; P.box(m, X - ow, X + ow, Y + ih, Y + oh, z0, z1, r); P.box(m, X - ow, X + ow, Y - oh, Y - ih, z0, z1, r); P.box(m, X - ow, X - iw, Y - ih, Y + ih, z0, z1, r); P.box(m, X + iw, X + ow, Y - ih, Y + ih, z0, z1, r); };
    const Z = CB + 0.024; fr("gilt", 0.31, 0.38, 0.285, 0.355, Z, Z + 0.052, 0.01); fr("gilt", 0.29, 0.36, 0.262, 0.332, Z, Z + 0.036, 0.012); fr("gilt", 0.268, 0.338, 0.256, 0.326, Z, Z + 0.044, 0.004); fr("linen", 0.26, 0.33, 0.232, 0.302, Z, Z + 0.028, 0.003); P.box("linen", FX - 0.25, FX + 0.25, 1.54, 2.18, Z, Z + 0.018);
    const [a, b, c, d] = [-1.9, -0.86, 0.74, 2.44], zf = BW + 0.016; P.box("trim", a - 0.09, a, c, d + 0.0, BW - 0.2, zf + 0.022, 0.004); P.box("trim", b, b + 0.09, c, d, BW - 0.2, zf + 0.022, 0.004); P.box("trim", a - 0.1, b + 0.1, d, d + 0.1, BW - 0.2, zf + 0.03, 0.005); P.box("trim", a - 0.13, b + 0.13, c - 0.05, c, BW - 0.2, zf + 0.08, 0.008); P.box("trim", a - 0.1, b + 0.1, c - 0.12, c - 0.05, BW - 0.01, zf + 0.018, 0.004);
    const mid = (c + d) / 2; for (const [y0, y1, z] of [[c, mid + 0.02, BW - 0.09], [mid - 0.02, d, BW - 0.13]]) { P.box("trim", a, a + 0.05, y0, y1, z, z + 0.034, 0.003); P.box("trim", b - 0.05, b, y0, y1, z, z + 0.034, 0.003); P.box("trim", a + 0.05, b - 0.05, y0, y0 + 0.055, z, z + 0.034, 0.003); P.box("trim", a + 0.05, b - 0.05, y1 - 0.045, y1, z, z + 0.034, 0.003); const w = (b - a - 0.1) / 3; for (const i of [1, 2]) P.box("trim", a + 0.05 + i * w - 0.009, a + 0.05 + i * w + 0.009, y0 + 0.055, y1 - 0.045, z + 0.006, z + 0.028, 0.002); const ym = (y0 + y1) / 2 + 0.005; for (const i of [0, 1, 2]) P.box("trim", a + 0.05 + i * w + (i ? 0.0095 : 0), a + 0.05 + (i + 1) * w - (i < 2 ? 0.0095 : 0), ym - 0.009, ym + 0.009, z + 0.007, z + 0.027, 0.002); }
    P.box("snow", a - 0.04, b + 0.04, c - 0.0, c + 0.05, BW - 0.24, BW - 0.135, 0.018);
    // the bookcase right of the chimney breast
    const bx0 = FX + 1.03, bx1 = 2.58; P.box("walD", bx0, bx0 + 0.035, 0, 2.7, BW + 0.02, BW + 0.32, 0.003); P.box("walD", bx1 - 0.035, bx1, 0, 2.7, BW + 0.02, BW + 0.32, 0.003); for (let i = 0; i < 7; i++) P.box("walD", bx0 + 0.035, bx1 - 0.035, 0.1 + i * 0.41, 0.128 + i * 0.41, BW + 0.02, BW + 0.31, 0.003); P.box("mould", bx0 - 0.03, bx1 + 0.02, 2.68, 2.76, BW + 0.02, BW + 0.36, 0.012);
    return { G: P.build(), shade: sh };
  }, []);
  const books = useMemo(() => Array.from({ length: 6 }, (_, i) => bookRow(FX + 1.075, 2.53, 0.1295 + i * 0.41, BW + 0.17, 0.24, 31 + i * 17, 0.31)).flat(), []);
  const floor = useMemo(() => worldUV(new THREE.PlaneGeometry(5.4, 6).rotateX(-Math.PI / 2).translate(0, 0, 0.55)), []), ceil = useMemo(() => worldUV(new THREE.PlaneGeometry(5.4, 6).rotateX(Math.PI / 2).translate(0, 3, 0.55)), []);
  const drape = useMemo(() => { const g = new THREE.PlaneGeometry(0.34, 2.36, 70, 24), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), t = (y + 1.18) / 2.36, pinch = 1 - 0.32 * Math.exp(-Math.pow((t - 0.36) / 0.13, 2)); p.setX(i, x * pinch); p.setZ(i, 0.034 * Math.sin((x + 0.2) * 74) * (0.75 + 0.25 * t) + 0.01 * Math.sin(x * 31 + y * 2)); uv.setXY(i, x, y); } g.computeVertexNormals(); return g; }, []);
  const M = { wal, walD, mould: walD, brick, marb, trim: grain("fine_grained_wood", 0.6, { color: "#5A3A28", rough: 0.55, ns: 0.6 }), gilt: brassM(), linen: pbr("rough_linen", 0.25, { color: "#E9E2D2" }), snow: pbr("snow_02", 0.8, { color: "#DCE8FA" }) };
  const velvet = grain("velour_velvet", 0.35, { color: "#14264A", rough: 1, ns: 1.6, env: 0.12, two: true, phys: { sheen: 0.35, sheenColor: "#6E90CC", sheenRoughness: 0.5 } });
  const pic = useMemo(() => new THREE.MeshStandardMaterial({ map: paintingLake(), roughness: 0.5, bumpMap: paintingLake(), bumpScale: 0.6 }), []);
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#A8C0E0", transparent: true, opacity: 0.1, roughness: 0.04, clearcoat: 1, depthWrite: false }), []);
  return (<group>
    {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} userData={k === "wal" ? { noShadow: true } : undefined} receiveShadow />)}
    <mesh geometry={floor} material={pbr("herringbone_parquet", 1.1, { color: "#A98464", rough: 0.6, env: 0.5 })} receiveShadow />
    <mesh geometry={ceil} material={pbr("painted_plaster_wall", 1.4, { color: "#C9C2B6" })} userData={{ noShadow: true }} />
    <Books items={books} tex={spines()} />
    <mesh position={[FX, 1.86, CB + 0.0445]} material={pic}><planeGeometry args={[0.47, 0.61]} /></mesh>
    <mesh position={[-1.38, 1.59, BW - 0.11]} material={glass} userData={{ noShadow: true }} renderOrder={6}><planeGeometry args={[1.02, 1.68]} /></mesh>
    <mesh position={[-1.38, 2.64, BW + 0.12]} rotation-z={Math.PI / 2} material={brassD()}><cylinderGeometry args={[0.014, 0.014, 1.62, 24]} /></mesh>
    {[-2.17, -0.59].map((x) => <group key={x}><mesh geometry={drape} material={velvet} position={[x + (x < -1 ? 0.06 : -0.06), 1.45, BW + 0.12]} /><mesh material={brassD()} position={[x < -1 ? -2.19 : -0.57, 2.64, BW + 0.12]}><sphereGeometry args={[0.026, 24, 16]} /></mesh></group>)}
    <Sconce41 x={FX - 0.68} y={1.72} z0={CB + 0.024} /><Sconce41 x={FX + 0.68} y={1.72} z0={CB + 0.024} />
    <ShadeLayer build={(s) => { shade.forEach(([a, b, z]) => { s.edge([(a + b) / 2, 0.002, z + 0.03], [1, 0, 0], [0, 0, 1], b - a, 0.3, 0.55); s.edge([(a + b) / 2, 2.78, z + 0.0225], [1, 0, 0], [0, -1, 0], b - a, 0.16, 0.5); }); s.edge([FX, 1.228, CB + 0.046], [1, 0, 0], [0, -1, 0], 1.6, 0.1, 0.5); s.edge([FX, 1.294, CB + 0.0225], [1, 0, 0], [0, 1, 0], 1.8, 0.1, 0.45); s.floor("rect", [FX, 1.5, CB + 0.0225], 0.001, 0.001, 0, 0); }} />
  </group>);
};
const Candle = ({ p, h = 0.16 }) => (<group position={p}><mesh material={brassD()} position={[0, 0.012, 0]}><cylinderGeometry args={[0.012, 0.036, 0.024, 32]} /></mesh><mesh material={brassD()} position={[0, 0.032, 0]}><cylinderGeometry args={[0.019, 0.012, 0.018, 24]} /></mesh><mesh material={grain("painted_plaster_wall", 0.3, { color: "#F1E7D2", rough: 0.6, ns: 0.2 })} position={[0, 0.04 + h / 2, 0]}><cylinderGeometry args={[0.0105, 0.012, h, 24]} /></mesh>
  <mesh position={[0, 0.058 + h, 0]} scale={[1, 2.3, 1]} userData={{ noShadow: true }}><sphereGeometry args={[0.0072, 16, 12]} /><meshBasicMaterial color="#FFDF9C" toneMapped={false} /></mesh><Glow position={[0, 0.06 + h, 0]} size={0.17} color="#FFB45A" opacity={0.5} /></group>);
// a knitted stocking: a padded, rounded body with a darker heel and toe, a turned-down ribbed white cuff, a wool loop over a brass hook
const Stocking = ({ p, k = "red", ry = 0 }) => {
  const G = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.05, 0); s.lineTo(0.05, 0); s.bezierCurveTo(0.052, -0.1, 0.048, -0.17, 0.054, -0.215); s.bezierCurveTo(0.073, -0.225, 0.118, -0.23, 0.126, -0.262); s.bezierCurveTo(0.132, -0.3, 0.088, -0.312, 0.03, -0.308); s.bezierCurveTo(-0.03, -0.306, -0.06, -0.285, -0.056, -0.235); s.bezierCurveTo(-0.048, -0.16, -0.052, -0.08, -0.05, 0);
    const body = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.026, bevelSize: 0.02, bevelOffset: -0.012, bevelSegments: 10, curveSegments: 24 }); { const q = body.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i); q.setZ(i, q.getZ(i) + 0.0035 * Math.sin(y * 46 + x * 20) + 0.0025 * Math.sin(x * 60 - y * 18)); } body.computeVertexNormals(); }
    const cuff = new THREE.CylinderGeometry(0.066, 0.07, 0.072, 96, 10, false); { const q = cuff.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), a = Math.atan2(z, x), e = 1 + 0.03 * Math.cos(a * 34) - 0.1 * Math.pow(Math.abs(y) / 0.036, 6); q.setXYZ(i, x * e, y, z * e * 0.62); } cuff.computeVertexNormals(); }
    return { body: worldUV(body), cuff: worldUV(cuff) }; }, []);
  return (<group position={p} rotation-y={ry}><mesh geometry={G.body} material={wool(k, "#B89C9C")} /><mesh geometry={G.cuff} position={[0, -0.02, 0.004]} material={wool("white")} />
    <mesh position={[-0.04, 0.035, 0.004]} rotation-y={0.5} material={wool("white")}><torusGeometry args={[0.021, 0.0042, 12, 32]} /></mesh>
    <mesh position={[-0.04, 0.053, -0.014]} rotation-x={Math.PI / 2} material={brassD()}><cylinderGeometry args={[0.0042, 0.0042, 0.055, 16]} /></mesh><mesh position={[-0.04, 0.053, 0.016]} material={brassD()}><sphereGeometry args={[0.0085, 20, 14]} /></mesh></group>);
};
const Mantel = () => {
  const { pts, balls, leds } = useMemo(() => { const pts = [], balls = [], leds = []; const at = (u) => { const x = FX - 0.9 + 1.8 * u, sw = 0.1 * Math.abs(Math.sin(u * Math.PI * 3)); return [x, 1.268 - sw, CB + 0.262]; }; for (let i = 0; i < 330; i++) { const u = i / 329, [x, y, z] = at(u), a = rnd(i * 7) * 6.283; pts.push([x + (rnd(i) - 0.5) * 0.02, y + Math.sin(a) * 0.014, z + Math.abs(Math.cos(a)) * 0.016, (i % 2 ? 1 : -1) * 0.8, Math.sin(a) * 0.8, Math.abs(Math.cos(a)) * 0.8 + 0.1]); } for (let i = 0; i < 13; i++) { const [x, y, z] = at((i + 0.5) / 13); balls.push([x, y - 0.03, z + 0.03, i % 3]); } for (let i = 0; i < 46; i++) { const [x, y, z] = at((i + 0.5) / 46); leds.push([x, y + 0.03 * (rnd(i * 3) - 0.5), z + 0.036]); } return { pts, balls, leds }; }, []);
  const led = useMemo(() => { const o = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0042, 10, 8), new THREE.MeshBasicMaterial({ color: "#FFDD98", toneMapped: false }), leds.length); leds.forEach((p, i) => o.setMatrixAt(i, new THREE.Matrix4().makeTranslation(...p))); o.userData.noShadow = true; return o; }, []);
  const bm = ["#A81E2B", "#C9A24E", "#23477F"].map((c) => plain(c, 0.22, 0.55, { envMapIntensity: 1.4 }));
  return (<group><Needles pts={pts} per={11} seed={5} len={1.25} /><primitive object={led} />{balls.map(([x, y, z, k], i) => <mesh key={i} position={[x, y, z]} material={bm[k]}><sphereGeometry args={[0.018, 28, 18]} /></mesh>)}
    {[[-0.78, 0.17], [-0.66, 0.12], [0.66, 0.14], [0.78, 0.19]].map(([x, h]) => <Candle key={x} p={[FX + x, 1.2925, CB + 0.12]} h={h} />)}
    <Stocking p={[FX - 0.71, 1.17, CB + 0.262]} k="red" ry={0.06} /><Stocking p={[FX + 0.71, 1.17, CB + 0.262]} k="green" ry={-0.05} /></group>);
};
const Table = () => {
  const wood = pbr("wood_table_001", 0.9, { color: "#E0A87E", gain: 1.8, rough: 0.7, env: 0.5 }), dk = pbr("smoked_walnut_veneer", 0.7, { color: "#C08A66", gain: 0.42, rough: 0.6, env: 0.6 });
  const G = useMemo(() => { const P = new Parts(), w = 0.98, d = 0.47; P.box("wood", -w, w, TT - 0.036, TT - 0.0008, -d, d, 0.009); P.box("dk", -w + 0.02, w - 0.02, TT - 0.048, TT - 0.036, -d + 0.02, d - 0.02, 0.004); P.box("lea", -w + 0.075, w - 0.075, TT - 0.004, TT, -d + 0.075, d - 0.075); for (const [a, b, c, e] of [[-w + 0.09, w - 0.09, d - 0.095, d - 0.09], [-w + 0.09, w - 0.09, -d + 0.09, -d + 0.095], [-w + 0.09, -w + 0.095, -d + 0.095, d - 0.095], [w - 0.095, w - 0.09, -d + 0.095, d - 0.095]]) P.box("gilt", a, b, TT - 0.001, TT + 0.0007, c, e);
    P.box("wood", -w + 0.07, w - 0.07, TT - 0.17, TT - 0.048, -d + 0.06, d - 0.06, 0.004); for (const x of [-0.5, 0.5]) P.box("dk", x - 0.33, x + 0.33, TT - 0.152, TT - 0.064, d - 0.062, d - 0.05, 0.005); return P.build(); }, []);
  const leg = useMemo(() => { const g = new THREE.LatheGeometry([[0.0001, 0], [0.024, 0], [0.03, 0.02], [0.022, 0.05], [0.026, 0.07], [0.036, 0.25], [0.042, 0.42], [0.03, 0.46], [0.044, 0.48], [0.044, 0.5], [0.032, 0.52], [0.04, 0.6]].map(([a, b]) => new THREE.Vector2(a, b)), 48); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.24, p.getY(i)); return g; }, []);
  const M = { wood, dk, gilt: brassM(), lea: grain("brown_leather", 0.3, { color: "#1F4B39", rough: 0.85, ns: 0.8, env: 0.5 }) };
  return (<group>{Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}{[-0.86, 0.86].flatMap((x) => [-0.36, 0.36].map((z) => <mesh key={x + "" + z} geometry={leg} material={wood} position={[x, 0, z]} />))}{[-0.62, -0.38, 0.38, 0.62].map((x) => <mesh key={x} material={brassM()} position={[x, TT - 0.108, 0.43]}><sphereGeometry args={[0.013, 20, 14]} /></mesh>)}
    <ShadeLayer build={(s) => s.floor("rect", [0, 0.003, 0], 2.4, 1.3, 0, 0.7)} /></group>);
};
export const Study = ({ f, f0 = 0, children }) => (<group>
  <F48Redraw /><Room /><Logs /><Flames f={f} /><Mantel /><Table />
  <NightGarden f={f} f0={f0} p={[-1.38, -0.35, -2.75]} firs={[[-1.5, -7.2, 4.6, 3], [0.9, -7.8, 5.2, 8], [2.3, -6.6, 3.6, 13], [-3.4, -8.4, 5.4, 21], [-0.35, -10.4, 5.6, 27]]} house={[2.4, 0, -14]} lamp={[-0.25, -5.4]} />
  <Glow position={[FX, 0.42, CB - 0.02]} size={1.5} color="#FF8A3C" opacity={0.3} />
  <group position={[0, TT, 0]}>{children}</group>
  <pointLight position={[FX, 0.5, CB + 0.3]} intensity={3.6} distance={5.5} decay={2} color="#FF8E44" />
  <pointLight position={[FX, 0.42, BW + 0.02]} intensity={1.6} distance={1.3} decay={2} color="#FF7A2A" />
  <pointLight position={[-1.38, 1.7, BW + 0.5]} intensity={0.7} distance={3} decay={2} color="#86AEEE" />
</group>);
