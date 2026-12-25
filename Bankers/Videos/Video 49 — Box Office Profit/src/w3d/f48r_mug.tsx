// @ts-nocheck
// ★ V48 revision 1, builder F — THE MUG OF HOT CHOCOLATE (Timur: "the marshmallows with the hot chocolate" more detailed): a speckled cream stoneware mug with a thick rolled
//   rim in a knitted red cosy (HOME worked into it between two rows of snow stars, ribbed ends), cocoa with a sheen, a cream swirl and froth at the wall, soft pillow-shaped
//   marshmallows with a powdery skin, some sunk and melting into their own foam, a cinnamon stick, steam. Origin = the tabletop, HOME faces +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { Parts, worldUV } from "./ceq_kit";
import { grain, tileTex } from "./f48_pbr";
import { tube } from "./f48r_geo";

const lathe = (pts, seg = 96) => { const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.3, p.getY(i)); return g; };
const R0 = 0.0475, YC = 0.0895;                                             // the cosy's radius; the cocoa's level
// the cosy's chart: 1 px = 1 stitch is too coarse for the word, so HOME is laid over the stitches and the stitches shade it
const NX = 100, NY = 26;
const star = (x, y) => { const a = Math.abs(x), b = Math.abs(y); return (a < 0.5 && b < 3.5) || (b < 0.5 && a < 3.5) || (Math.abs(a - b) < 0.5 && a < 3.2); };
const cosyDraw = (bump) => (c, w, h) => {
  const s = w / NX, t = h / NY; c.fillStyle = bump ? "#000" : "#4E0A12"; c.fillRect(0, 0, w, h);
  const word = document.createElement("canvas"); word.width = w; word.height = h; const q = word.getContext("2d"); q.fillStyle = "#fff"; q.font = `800 ${h * 0.41}px ${BODY}`; q.textAlign = "center"; q.textBaseline = "alphabetic"; if ("letterSpacing" in q) q.letterSpacing = `${w * 0.004}px`; q.fillText("HOME", w / 2 + w * 0.002, h * 0.5 + h * 0.145);
  const col = (i, j) => { const y = NY - 1 - j; if (y === 6 || y === NY - 7 + 0) return 1; const m = ((i % 10) + 10) % 10 - 4.5; return 0; };
  for (let j = -1; j < NY + 1; j++) for (let i = 0; i < NX; i++) { const on = col(i, j); for (const k of [-1, 1]) { c.save(); c.translate((i + 0.5 + k * 0.235) * s, (j + 0.5) * t); c.rotate(k * -0.42); const g = c.createLinearGradient(-s * 0.24, 0, s * 0.24, 0), L = bump ? ["#2A2A2A", "#FFFFFF"] : on ? ["#CFC4AC", "#FFF9EA"] : ["#861722", "#C42C38"]; g.addColorStop(0, L[0]); g.addColorStop(0.5, L[1]); g.addColorStop(1, L[0]); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, s * 0.25, t * 0.66, 0, 0, 7); c.fill(); c.restore(); } }
  if (bump) return;
  // HOME and the stars: cream wool, shaded by the same stitches
  for (let i = 0; i < 10; i++) for (const y of [h * 0.135, h * 0.865]) { const x = (i + 0.5) * w / 10; q.save(); q.translate(x, y); q.strokeStyle = "#fff"; q.lineCap = "round"; q.lineWidth = h * 0.019; for (let a = 0; a < 8; a++) { q.rotate(Math.PI / 4); q.beginPath(); q.moveTo(0, 0); q.lineTo(0, -h * (a % 2 ? 0.05 : 0.082)); q.stroke(); } q.restore(); }
  const ov = document.createElement("canvas"); ov.width = w; ov.height = h; const o = ov.getContext("2d"); o.fillStyle = "#D8CDB6"; o.fillRect(0, 0, w, h); for (let j = -1; j < NY + 1; j++) for (let i = 0; i < NX; i++) for (const k of [-1, 1]) { o.save(); o.translate((i + 0.5 + k * 0.235) * s, (j + 0.5) * t); o.rotate(k * -0.42); const g = o.createLinearGradient(-s * 0.24, 0, s * 0.24, 0); g.addColorStop(0, "#E6DDCA"); g.addColorStop(0.5, "#FFFCF2"); g.addColorStop(1, "#E6DDCA"); o.fillStyle = g; o.beginPath(); o.ellipse(0, 0, s * 0.25, t * 0.66, 0, 0, 7); o.fill(); o.restore(); }
  o.globalCompositeOperation = "destination-in"; o.drawImage(word, 0, 0); c.drawImage(ov, 0, 0);
};
const cocoaTex = () => canvasTex("f48r_cocoa", 1024, 1024, (c, w, h) => {
  const m = w / 2, g = c.createRadialGradient(m, m, 0, m, m, m); g.addColorStop(0, "#5E2F18"); g.addColorStop(0.72, "#4B2412"); g.addColorStop(0.9, "#6B3A20"); g.addColorStop(1, "#A97B55"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  // the swirl: cream drawn round by a spoon, thinning as it goes
  for (let k = 0; k < 3; k++) for (let i = 0; i < 420; i++) { const t = i / 420, a = t * 9.2 + k * 2.09, r = 40 + t * 400, q = (1 - t * 0.55) * (16 + 10 * Math.sin(a * 1.7 + k)); c.fillStyle = `rgba(${k === 1 ? "214,170,128" : "188,136,96"},${0.13 * (1 - t * 0.5)})`; c.beginPath(); c.ellipse(m + Math.cos(a) * r, m + Math.sin(a) * r, q * 1.5, q * 0.7, a + 1.57, 0, 7); c.fill(); }
  // froth: bubbles along the wall and drifting in
  for (let i = 0; i < 900; i++) { const a = rnd(i * 3) * 6.283, e = Math.pow(rnd(i * 7), 2.6), r = m * (0.985 - 0.42 * e), q = 2.5 + 8 * rnd(i * 5) * (1 - e); c.fillStyle = `rgba(226,190,150,${0.35 + 0.35 * rnd(i)})`; c.beginPath(); c.arc(m + Math.cos(a) * r, m + Math.sin(a) * r, q, 0, 7); c.fill(); c.strokeStyle = "rgba(96,54,28,0.4)"; c.lineWidth = 1.4; c.stroke(); c.fillStyle = "rgba(255,244,226,0.75)"; c.beginPath(); c.arc(m + Math.cos(a) * r - q * 0.3, m + Math.sin(a) * r - q * 0.3, q * 0.28, 0, 7); c.fill(); }
});
const steamFS = `varying vec2 vUv; uniform float uT; float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){ float y=vUv.y; float a=0.; for(int k=0;k<4;k++){ float fk=float(k); float cx=.5+(fk-1.5)*.1+(n(vec2(y*2.3-uT*.5,fk*9.))-.5)*.62*y; float w=.026+.085*y; a+=exp(-pow((vUv.x-cx)/w,2.))*(.35+.95*n(vec2(vUv.x*5.+fk*3.,y*4.5-uT*1.05))); } a*=smoothstep(0.,.12,y)*pow(1.-y,1.25)*smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x); gl_FragColor=vec4(vec3(.82,.88,1.)*a*.15,1.); }`;
// a marshmallow: a soft pillow of a cylinder: rounded shoulders, sides that sag a little, dimpled ends
const mallowG = (r, hh, seed) => { const pr = [], n = 30; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI - Math.PI / 2, c = Math.cos(t), s = Math.sin(t), e = 0.42; pr.push([Math.max(0.00001, r * Math.pow(Math.abs(c), e) * (1 + 0.035 * Math.cos(t * 2))), hh * Math.sign(s) * Math.pow(Math.abs(s), e) * (1 - 0.1 * Math.pow(Math.max(0, 1 - Math.abs(c) * 2.2), 2))]); } const g = lathe(pr, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.035 * Math.sin(x * 420 + seed) * Math.cos(z * 380 + seed * 2) + 0.02 * Math.sin(y * 700 + seed * 3 + x * 300); p.setXYZ(i, x * k, y * (1 + 0.03 * Math.sin(x * 260 + seed)), z * k); } g.computeVertexNormals(); return worldUV(g); };
const puddleG = (r, seed) => { const pos = [0, 0.0016, 0], uv = [0, 0], idx = [], n = 60, m = 5; for (let j = 1; j <= m; j++) for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = r * (1 + 0.12 * Math.sin(a * 3 + seed) + 0.08 * Math.sin(a * 5 + seed * 2) + 0.05 * Math.sin(a * 9 + seed * 3)) * j / m, t = j / m; pos.push(Math.cos(a) * q, 0.0017 * Math.sqrt(Math.max(0, 1 - t * t)) - (j === m ? 0.0004 : 0), Math.sin(a) * q); uv.push(Math.cos(a) * q, Math.sin(a) * q); } for (let i = 0; i < n; i++) idx.push(0, 1 + (i + 1) % n, 1 + i); for (let j = 0; j < m - 1; j++) for (let i = 0; i < n; i++) { const a = 1 + j * n + i, b = 1 + j * n + (i + 1) % n; idx.push(a, b, a + n, b, b + n, a + n); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
// x, z, radius, half height, tilt x, tilt z, turn, how high its middle floats over the cocoa
const MM = [[-0.0155, 0.0125, 0.0108, 0.0092, 0.1, -0.16, 0.4, 0.0052], [0.0135, 0.0165, 0.0102, 0.0088, 1.32, 0.35, 0.5, 0.0046], [0.0035, -0.0085, 0.0112, 0.0094, -0.2, 0.12, 1.4, 0.0062], [-0.0205, -0.0135, 0.0098, 0.0084, 0.16, 0.22, 2.2, 0.0012], [0.0255, -0.0035, 0.0088, 0.0076, 0.2, -0.3, 0.9, -0.0006], [-0.0302, 0.0015, 0.0062, 0.0054, 0.2, 0.3, 1.9, 0.0015]];
// the quill stands in the cup and leans on the inside of the rim, to the back right
const LEAN = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.6 * Math.sin(0.482), Math.cos(0.482), -0.8 * Math.sin(0.482))).toArray();
// a light fall of cocoa powder on the marshmallows
const dust = (c, N) => { c.fillStyle = "#FFF9F0"; c.fillRect(0, 0, N, N); for (let i = 0; i < 1500; i++) { const s = 0.6 + 2.6 * Math.pow(rnd(i * 5), 3); c.fillStyle = `rgba(118,66,34,${0.15 + 0.5 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 3) * N, rnd(i * 7) * N, s * 2, 0, 7); c.fill(); } };
export const CocoaMug = ({ f }) => {
  const G = useMemo(() => {
    const P = new Parts(), body = lathe([[0.0001, 0.002], [0.034, 0.002], [0.0355, 0], [0.0385, 0], [0.041, 0.003], [0.0432, 0.008], [0.0446, 0.018], [0.0452, 0.05], [0.0458, 0.09], [0.0466, 0.0985], [0.0461, 0.1022], [0.0443, 0.1034], [0.0425, 0.1018], [0.0416, 0.097], [0.0412, 0.08], [0.04, 0.012], [0.0001, 0.01]]);
    // the cosy: ribbed top and bottom, a slightly full middle; its print's middle faces +z
    const sk = new THREE.CylinderGeometry(R0, R0, 0.062, 200, 24, true); sk.rotateY(Math.PI); { const p = sk.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 0.031, a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + 0.018 * (1 - y * y) - 0.022 * (1 - (p.getY(i) + 0.031) / 0.062) + 0.0; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } sk.computeVertexNormals(); } sk.translate(0, 0.0515, 0);
    for (const [y, h, r] of [[0.0175, 0.0135, 0.0462], [0.0862, 0.0125, 0.0474]]) for (let i = 0; i < 68; i++) { const a = i / 68 * 6.283, q = new THREE.CapsuleGeometry(0.0022, h - 0.004, 4, 8); q.translate(Math.sin(a) * r, y, Math.cos(a) * r); P.geo("rib", worldUV(q)); }
    const hd = tube([[0.0435, 0.0855, 0], [0.058, 0.0905, 0], [0.073, 0.0845, 0], [0.0795, 0.067, 0], [0.0755, 0.047, 0], [0.062, 0.0305, 0], [0.0425, 0.0245, 0]], 0.0062, 72, 18); hd.scale(1, 1, 1.25); P.geo("mug", worldUV(hd)); P.geo("mug", body);
    // the cinnamon quill: bark rolled in from both sides
    const quill = (() => { const s = new THREE.Shape(), sp = (q, o) => { const L = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = -Math.PI / 2 + q * t * 7.4, r = (0.0034 - 0.0021 * t) + o; L.push([q * 0.0029 + Math.cos(a) * r * 1, Math.sin(a) * r + 0.0]); } return L; }; const A = sp(1, 0.00035), B = sp(1, -0.00035); A.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); B.reverse().forEach(([x, y]) => s.lineTo(x, y)); s.closePath(); const s2 = new THREE.Shape(), C = sp(-1, 0.00035), E = sp(-1, -0.00035); C.forEach(([x, y], i) => (i ? s2.lineTo(x, y) : s2.moveTo(x, y))); E.reverse().forEach(([x, y]) => s2.lineTo(x, y)); s2.closePath(); const Q = new Parts(); for (const q of [s, s2]) { const g = new THREE.ExtrudeGeometry(q, { depth: 0.092, bevelEnabled: false }); g.rotateX(-Math.PI / 2); Q.geo("m", worldUV(g)); } return Q.build().m; })();
    return { ...P.build(), sk, quill, m: MM.map(([, , r, h], i) => mallowG(r, h, i * 1.7)), pd: MM.map(([, , r], i) => puddleG(r * (i < 3 ? 1.22 : 1.42), i * 2.3)) };
  }, []);
  const glaze = useMemo(() => new THREE.MeshPhysicalMaterial({ map: canvasTex("f48r_glaze", 512, 512, (c, w, h) => { c.fillStyle = "#EFE6D2"; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(92,62,34,${0.25 + 0.5 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 7) * h, 0.8 + 2.2 * Math.pow(rnd(i * 5), 3), 0, 7); c.fill(); } }), roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.12, envMapIntensity: 0.6 }), []);
  useMemo(() => { const t = glaze.map; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, 12); }, [glaze]);
  const cosy = useMemo(() => new THREE.MeshStandardMaterial({ map: canvasTex("f48r_cosy", 4096, 850, cosyDraw(false)), bumpMap: canvasTex("f48r_cosyb", 2048, 425, cosyDraw(true)), bumpScale: 1.4, roughness: 0.96, envMapIntensity: 0.22 }), []);
  const cocoa = useMemo(() => new THREE.MeshPhysicalMaterial({ map: cocoaTex(), roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.16, envMapIntensity: 0.7 }), []);
  const mallow = grain("painted_plaster_wall", 0.03, { color: "#F6EBDC", map: tileTex("mallow", 512, 0.028, dust), rough: 1, ns: 0.35, env: 0.3, phys: { sheen: 0.6, sheenRoughness: 0.55, sheenColor: "#FFFFFF" } }), foam = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#E3BE94", roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3, envMapIntensity: 0.5 }), []);
  const st = useMemo(() => new THREE.ShaderMaterial({ vertexShader: "varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: steamFS, uniforms: { uT: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), []); st.uniforms.uT.value = f / 30;
  const red = grain("Fabric030", 0.03, { color: "#A8212D", rough: 1, ns: 1, env: 0.22 });
  return (<group rotation-y={0.02}>
    <mesh geometry={G.mug} material={glaze} /><mesh geometry={G.sk} material={cosy} /><mesh geometry={G.rib} material={red} />
    <mesh position={[0, YC, 0]} rotation-x={-Math.PI / 2} material={cocoa}><circleGeometry args={[0.0414, 80]} /></mesh>
    {MM.map(([x, z, r, h, tx, tz, ry, up], i) => <group key={i} position={[x, YC, z]}><mesh geometry={G.pd[i]} material={foam} position-y={0.0003} /><mesh geometry={G.m[i]} material={mallow} position-y={up} rotation={[tx, ry, tz]} /></group>)}
    <group position={[0.0034, 0.045, -0.0046]} quaternion={LEAN}><mesh geometry={G.quill} material={grain("bark_brown_02", 0.05, { color: "#84451F", rough: 0.95, ns: 0.5, env: 0.3 })} /></group>
    <mesh position={[0, 0.2, 0.008]} material={st} renderOrder={7} userData={{ noShadow: true }}><planeGeometry args={[0.13, 0.2]} /></mesh>
  </group>);
};
