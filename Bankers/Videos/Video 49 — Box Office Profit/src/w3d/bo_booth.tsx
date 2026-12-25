// @ts-nocheck
// ★ V49 builder F — THE TICKET BOOTH (window "booth"): "Here's what almost nobody understands. Box office isn't profit. It isn't even what the studio takes home."
//   A red enamel and cream ticket window on a sunny street, close. The clerk slides a bill out under the glass into the brass tray ("Here's what"); on "Box", "isn't",
//   "profit." and "isn't (even)" four hands each draw one cleanly cut piece away; one small piece is left on "what the studio takes home"; the clerk slides it
//   along the tray and it goes down the brass slot marked STUDIO. One glide: the whole window → the tray → the dark slot (the comic shop opens through a gap).
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { clamp01, smoother, lerp } from "./kit";
import { FIG, T, TN, S, P, B, M, V3, box, cyl, plane, lathe, tube, at, mtx, merge, metre, inst, once, letters, fit, canvasTex, rnd, img, envDay, envBrass, Sun, Hand, FRedraw } from "./f49_kit";
const O = [5000, 0, 0], W0 = WIN().booth, CY = 1.02;   // CY = the counter top's height; everything below is measured from it
const BILL = "bill100.png";                            // the film's one bill: our clean $100 scan
// ── the words ──
const t0 = W0.start, HERE = wAt("Here's", t0), BOX = wAt("Box", t0), ISNT = wAt("isn't", BOX), PROFIT = wAt("profit.", BOX), ISNT2 = wAt("isn't", PROFIT), TAKES = wAt("takes", ISNT2), END = W0.end;

// ── the tray: a brass deal tray sunk in the marble, its floor flat, its sides one smooth sweep ────────────────────────────────────
const TX = 0.02, TZ = 0.055, FX = 0.122, FZ = 0.056, OX = 0.163, OZ = 0.099, DEP = 0.010, SX = 0.1165, SW = 0.0045, SZ = 0.03, SLOT_L = SX - SW;
const sm = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
const HT = (x, z) => { const ax = Math.abs(x - TX), az = Math.abs(z - TZ); const u = clamp01((ax - FX) / (OX - FX)), v = clamp01((az - FZ) / (OZ - FZ)); const q = Math.min(1, Math.hypot(u, v)); return -DEP * (1 - sm(q)); };
const trayGeo = () => once("bt_tray", () => {
  const xs = [], zs = []; const add = (L, a, b, n) => { for (let i = 0; i <= n; i++) L.push(a + ((b - a) * i) / n); };
  add(xs, TX - OX, TX - FX, 44); add(xs, TX - FX + 0.004, SX - SW - 0.002, 40); xs.push(SX - SW, SX + SW, SX + SW + 0.002); add(xs, TX + FX, TX + OX, 44);
  add(zs, TZ - OZ, TZ - FZ, 40); add(zs, TZ - FZ + 0.004, TZ - SZ - 0.002, 10); zs.push(TZ - SZ, TZ + SZ); add(zs, TZ + SZ + 0.002, TZ + FZ, 10); add(zs, TZ + FZ + 0.002, TZ + OZ, 40);
  const pos = [], uv = [], ix = [], nx = xs.length; for (const z of zs) for (const x of xs) { pos.push(x, HT(x, z), z); uv.push(x, -z); }
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < nx - 1; i++) { if (xs[i] >= SX - SW - 1e-9 && xs[i + 1] <= SX + SW + 1e-9 && zs[j] >= TZ - SZ - 1e-9 && zs[j + 1] <= TZ + SZ + 1e-9) continue; const a = j * nx + i, b = a + nx; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const nn = [], q = V3(0, 0, 0), e = 0.0006; for (const z of zs) for (const x of xs) { q.set(HT(x - e, z) - HT(x + e, z), 2 * e, HT(x, z - e) - HT(x, z + e)).normalize(); nn.push(q.x, q.y, q.z); } g.setAttribute("normal", new THREE.Float32BufferAttribute(nn, 3)); return g;
});
const trayMat = () => once("bt_traym", () => {
  const W = 2048, H = 1244, w = 2 * OX, h = 2 * OZ, X = (x) => ((x - (TX - OX)) / w) * W, Y = (z) => ((z - (TZ - OZ)) / h) * H, K = W / w;
  const t = canvasTex("bt_brass", W, H, (c) => {
    c.fillStyle = "#EBC06C"; c.fillRect(0, 0, W, H);
    // darker where nobody's hand reaches, bright where a century of coins slid
    let g = c.createRadialGradient(X(0), Y(0.06), 60, X(0), Y(0.06), W * 0.56); g.addColorStop(0, "rgba(248,226,168,.8)"); g.addColorStop(0.5, "rgba(228,196,124,.3)"); g.addColorStop(1, "rgba(158,116,52,.30)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 120; i++) { const x = rnd(i) * W, y = rnd(i + 400) * H, r = 14 + 80 * rnd(i + 800), k = rnd(i + 77); const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, k > 0.5 ? "rgba(110,66,24,.10)" : "rgba(255,228,170,.12)"); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 1500; i++) { const x = rnd(i * 3) * W, y = rnd(i * 3 + 1) * H, L = 10 + 90 * rnd(i * 7) ** 2, a = (rnd(i * 5) - 0.5) * 0.7 + (rnd(i) > 0.86 ? 1.3 : 0); c.strokeStyle = rnd(i + 9) > 0.45 ? `rgba(255,240,202,${0.1 + 0.22 * rnd(i * 2)})` : `rgba(120,84,36,${0.08 + 0.14 * rnd(i * 2)})`; c.lineWidth = 0.7 + 0.8 * rnd(i * 11); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.5 + 6 * (rnd(i + 3) - 0.5), x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); }
    // STUDIO, cut into the brass at the foot of the slot, upright from the customer's side
    c.save(); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.font = `800 ${0.0125 * K}px ${FIG}`; const tx = X(SX), ty = Y(TZ + SZ + 0.0165); c.fillStyle = "rgba(255,240,200,.95)"; c.fillText("STUDIO", tx + 1.6, ty + 2.6); c.fillStyle = "#3B2309"; c.fillText("STUDIO", tx, ty); c.restore();
  }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1 / w, 1 / h); t.offset.set(-(TX - OX) / w, (TZ + OZ) / h); t.anisotropy = 16;
  const m = T("Metal009", 0.22, { noMap: true, noRough: true, metal: 1, rough: 0.27, ns: 0.05, env: 1.25 }).clone(); m.map = t; m.envMap = envBrass(); m.color.set("#FFFFFF"); return m;
});
const brass = (r = 0.7, tint = "#D9AE62") => once("bt_br" + r + tint, () => { const m = TN("Metal009", 0.3, tint, { metal: 1, noRough: true, rough: r * 0.42, ns: 0.05, env: 1.2 }).clone(); m.envMap = envBrass(); return m; });
const enamel = (c) => once("bt_en" + c, () => { const m = TN("white_plaster_02", 0.7, c, { ns: 0.10, noRough: true, rough: 0.34, env: 0.9, phys: { clearcoat: 1, clearcoatRoughness: 0.06 } }).clone(); m.envMap = envDay(); m.clearcoatNormalMap = m.normalMap; m.clearcoatNormalScale = new THREE.Vector2(0.05, 0.05); return m; });
const RED = () => enamel("#B4121B"), CREAM = () => enamel("#F0E2C2"), DEEP = () => enamel("#7A0C14");
const marble = () => once("bt_mar", () => { const m = T("Marble012", 0.7, { color: "#FFE9CC", gain: 1.3, rough: 0.55, ns: 0.25, env: 0.8, phys: { clearcoat: 0.7, clearcoatRoughness: 0.12 } }).clone(); m.envMap = envDay(); return m; });

// ── the bill: five pieces cut from one sheet ────────────────────────────────────────────────────────────────────────────────
const BW = 0.156, BH = 0.0657, L = 0.031, TT = 0.014, BB = 0.012, BCX = 0, BCZ = TZ;
const PC = { L: [-BW / 2, -BW / 2 + L, -BH / 2, BH / 2], R: [BW / 2 - L, BW / 2, -BH / 2, BH / 2], T: [-BW / 2 + L, BW / 2 - L, -BH / 2, -BH / 2 + TT], B: [-BW / 2 + L, BW / 2 - L, BH / 2 - BB, BH / 2], S: [-BW / 2 + L, BW / 2 - L, -BH / 2 + TT, BH / 2 - BB] };
const curl = (x, z) => 0.0005 + 0.0005 * (1 + Math.sin(x * 62 + 0.8) * Math.cos(z * 70)) + 0.003 * Math.max(0, Math.abs(x) / 0.078 - 0.72);
const billMat = () => once("bt_bill", () => new THREE.MeshStandardMaterial({ map: img(BILL), normalMap: TN("rough_linen", 0.05, "#FFFFFF").normalMap, normalScale: new THREE.Vector2(0.12, 0.12), roughness: 0.82, side: THREE.DoubleSide, envMapIntensity: 0.5, color: "#D3DEC2" }));
const pieceGeo = (k) => once("bt_pc" + k, () => { const [x0, x1, z0, z1] = PC[k], nx = Math.max(6, Math.round((x1 - x0) / 0.0024)), nz = Math.max(4, Math.round((z1 - z0) / 0.0035)), g = new THREE.PlaneGeometry(1, 1, nx, nz), u = g.attributes.uv; const b = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + ((x1 - x0) * i) / nx, z = z0 + ((z1 - z0) * j) / nz; b.push([x, z]); u.setXY(j * (nx + 1) + i, x / BW + 0.5, 0.5 - z / BH); } g.userData.b = b; return g; });
/** lay a piece on the tray: moved by (dx, dz), turned by a about its middle; the studio's piece bends down into the slot */
const LIP = (x, z) => 0.0014 * sm((0.0165 - Math.abs(x - SX)) / 0.0065) * sm((SZ + 0.0125 - Math.abs(z - TZ)) / 0.0065);   // the raised rim round the slot
const Piece = ({ k, dx = 0, dz = 0, a = 0, slot = false }) => {
  const g = pieceGeo(k); const [x0, x1, z0, z1] = PC[k], mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, p = g.attributes.position, ca = Math.cos(a), sa = Math.sin(a), H0 = -DEP;
  g.userData.b.forEach(([bx, bz], i) => { const rx = bx - mx, rz = bz - mz; let x = BCX + mx + dx + rx * ca + rz * sa, z = BCZ + mz + dz - rx * sa + rz * ca, y = HT(x, z) + curl(bx, bz) + LIP(x, z);
    if (slot && x > SLOT_L - 0.001) { const s = x - (SLOT_L - 0.001), r = SW + 0.001, q = s / r; if (q < Math.PI / 2) { x = SLOT_L - 0.001 + r * Math.sin(q); y = H0 + 0.0021 - r * (1 - Math.cos(q)); } else { x = SX; y = H0 + 0.0021 - r - (s - (r * Math.PI) / 2); } }
    p.setXYZ(i, x, y, z); });
  p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  return <mesh geometry={g} material={billMat()} frustumCulled={false} />;
};

// ── glass ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const GZ = -0.012, GW = 0.255, GH = 0.47, AW = 0.207, AH = 0.128, AR = 0.05, GRY = 0.318, GRR = 0.052;
const glassMat = () => once("bt_glass", () => new THREE.ShaderMaterial({ uniforms: { m: { value: img("tex/f49_street/reflection.jpg") }, og: { value: new THREE.Vector3(O[0], CY, O[2]) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: "varying vec3 w; void main(){ vec4 p = modelMatrix*vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",
  fragmentShader: `uniform sampler2D m; uniform vec3 og; varying vec3 w; void main(){ vec3 v = normalize(w-cameraPosition); vec3 r = reflect(v, vec3(0.,0.,1.)); float t = (13. - (w.z-og.z))/max(.05,r.z); vec3 q = w-og + r*t; vec2 uv = vec2(q.x/21.+.5, (q.y+1.02+2.9)/14.); uv.y = clamp(uv.y,.03,.985);
    float f = .055 + .945*pow(1.-abs(v.z),5.); vec3 c = texture2D(m, vec2(1.-fract(uv.x), uv.y)).rgb; gl_FragColor = vec4(c*f*4.0, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` }));
const Glass = () => {
  const g = once("bt_glassg", () => { const s = new THREE.Shape(); s.moveTo(-GW, 0); s.lineTo(-AW, 0); s.lineTo(-AW, AH - AR); s.quadraticCurveTo(-AW, AH, -AW + AR, AH); s.lineTo(AW - AR, AH); s.quadraticCurveTo(AW, AH, AW, AH - AR); s.lineTo(AW, 0); s.lineTo(GW, 0); s.lineTo(GW, GH); s.lineTo(-GW, GH); s.closePath(); const h = new THREE.Path(); h.absarc(0, GRY, GRR, 0, Math.PI * 2, true); s.holes.push(h); return new THREE.ShapeGeometry(s, 32); });
  // the cut edge of 9 mm plate glass: a pale green polished band
  const e = once("bt_glasse", () => { const pts = [[-AW, 0.0005], [-AW, (AH - AR) * 0.5]]; for (let i = 0; i <= 14; i++) { const t = i / 14, q = 1 - t; pts.push([-AW + AR * t * t, (AH - AR) * q * q + 2 * AH * q * t + AH * t * t]); } for (let i = 0; i <= 14; i++) { const t = i / 14, q = 1 - t; pts.push([(AW - AR) * q * q + 2 * AW * q * t + AW * t * t, AH * q * q + 2 * AH * q * t + (AH - AR) * t * t]); } pts.push([AW, (AH - AR) * 0.5], [AW, 0.0005]);
    const pos = [], ix = [], D = 0.0045, prof = [[0, -D], [0.0012, -D * 0.72], [0.0014, 0], [0.0012, D * 0.72], [0, D]]; pts.forEach(([x, y], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; prof.forEach(([o, z]) => pos.push(x + (dy / l) * o, y - (dx / l) * o, z)); }); for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 4; j++) { const p = i * 5 + j, q = p + 5; ix.push(p, q, p + 1, p + 1, q, q + 1); } const g2 = new THREE.BufferGeometry(); g2.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g2.setIndex(ix); g2.computeVertexNormals(); return g2; });
  const em = once("bt_edge", () => new THREE.MeshPhysicalMaterial({ color: "#A9D3C4", roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMap: envDay(), envMapIntensity: 1.2, side: THREE.DoubleSide }));
  return (<group position={[0, 0, GZ]}><mesh geometry={g} material={glassMat()} renderOrder={6} userData={{ noShadow: true }} /><mesh geometry={e} material={em} />{[-1, 1].map((s) => <B key={s} p={[s * (AW + 0.022), 0.008, 0]} s={[0.044, 0.016, 0.018]} m={brass(0.5)} b={0.004} />)}</group>);
};
const dome = (r) => once("bt_dome" + r, () => new THREE.SphereGeometry(r, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2));
const Grille = () => { const plate = once("bt_gr", () => { const s = new THREE.Shape(); s.absarc(0, 0, GRR + 0.001, 0, Math.PI * 2); const hole = (x, y, r) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(h); }; hole(0, 0, 0.0042); [[0.0135, 6], [0.026, 12], [0.0385, 18]].forEach(([R, n], j) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + j * 0.2; hole(R * Math.cos(a), R * Math.sin(a), 0.0044); } }); return metre(new THREE.ExtrudeGeometry(s, { depth: 0.002, bevelEnabled: true, bevelSize: 0.0006, bevelThickness: 0.0006, bevelSegments: 2, curveSegments: 14 })); });
  return (<group position={[0, GRY, GZ]}><M g={plate} m={brass(0.6)} p={[0, 0, 0.004]} /><M g={once("bt_grt", () => new THREE.TorusGeometry(GRR + 0.004, 0.0068, 14, 64))} m={brass(0.5, "#E0B768")} p={[0, 0, 0.004]} />
    {[0, 1, 2, 3].map((i) => <M key={i} g={dome(0.0034)} m={brass(0.4, "#F2D08A")} p={[(GRR + 0.004) * Math.cos(i * 1.571 + 0.785), (GRR + 0.004) * Math.sin(i * 1.571 + 0.785), 0.010]} />)}</group>); };

// ── print ──
const blindT = () => canvasTex("bt_blind", 2048, 960, (c, w, h) => { c.fillStyle = "#1D4A3B"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(${y % 6 ? "255,255,255" : "0,0,0"},.035)`; c.fillRect(0, y, w, 1.5); } c.strokeStyle = "#E9D9AE"; c.lineWidth = 10; c.strokeRect(70, -40, w - 140, h - 70); c.lineWidth = 3; c.strokeRect(94, -40, w - 188, h - 96); fit(c, "TICKETS", w / 2, 300, 230, w * 0.62, { color: "#F3E6C2", track: 0.12 }); });
const openT = () => canvasTex("bt_open", 1024, 512, (c, w, h) => { c.fillStyle = "#F4E8CB"; c.fillRect(0, 0, w, h); c.strokeStyle = "#B4121B"; c.lineWidth = 18; c.strokeRect(34, 34, w - 68, h - 68); fit(c, "OPEN", w / 2, 350, 290, w * 0.78, { color: "#B4121B", track: 0.04 }); });
const tickT = () => canvasTex("bt_tick", 512, 1024, (c, w, h) => { c.fillStyle = "#E9A33A"; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const y = i * 256; c.fillStyle = "rgba(90,40,10,.55)"; for (let x = 8; x < w; x += 22) c.fillRect(x, y - 2, 11, 4); c.strokeStyle = "#7A1D14"; c.lineWidth = 7; c.strokeRect(30, y + 26, w - 60, 204); fit(c, "ADMIT", w / 2, y + 124, 96, 360, { color: "#7A1D14", track: 0.04 }); fit(c, "ONE", w / 2, y + 208, 84, 300, { color: "#7A1D14", track: 0.08 }); } });
const tickM = (k, rot, ry, oy) => once("bt_tm" + k, () => { const t = tickT().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.center.set(0.5, 0.5); t.rotation = rot; t.repeat.set(1, ry); t.offset.set(0, oy); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, side: THREE.DoubleSide }); });

// ── the front ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const rrect = (o, cx, cy, w, h, r) => { o.moveTo(cx - w + r, cy - h); o.lineTo(cx + w - r, cy - h); o.quadraticCurveTo(cx + w, cy - h, cx + w, cy - h + r); o.lineTo(cx + w, cy + h - r); o.quadraticCurveTo(cx + w, cy + h, cx + w - r, cy + h); o.lineTo(cx - w + r, cy + h); o.quadraticCurveTo(cx - w, cy + h, cx - w, cy + h - r); o.lineTo(cx - w, cy - h + r); o.quadraticCurveTo(cx - w, cy - h, cx - w + r, cy - h); return o; };
const slab = (sh, d, bv, y0) => { const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: bv, bevelThickness: bv, bevelSegments: 4, curveSegments: 10 }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); return metre(g.index ? g.toNonIndexed() : g); };
const Front = () => (<group>
  {/* marble counter with a rolled front edge, cut round the tray */}
  <M g={once("bt_ctr", () => { const s = rrect(new THREE.Shape(), 0, 0, 0.95, 0.42, 0.004); s.holes.push(rrect(new THREE.Path(), TX, -TZ + 0.02, OX + 0.004, OZ + 0.004, 0.012)); return slab(s, 0.024, 0.006, -0.0302); })} m={marble()} p={[0, 0, 0.02]} />
  {/* brass flange, screws, the tray, the slot's raised lip and dark throat */}
  <M g={once("bt_fl", () => { const s = rrect(new THREE.Shape(), TX, -TZ, OX + 0.013, OZ + 0.013, 0.016); s.holes.push(rrect(new THREE.Path(), TX, -TZ, OX - 0.003, OZ - 0.003, 0.004)); return slab(s, 0.0011, 0.0009, 0.0006); })} m={brass(0.62, "#CFA357")} />
  <mesh geometry={trayGeo()} material={trayMat()} />
  {[[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1]].map(([a, b], i) => <group key={i} position={[TX + a * (OX + 0.005), 0.0028, TZ + b * (OZ + 0.0055)]} rotation={[0, i * 1.1, 0]}><M g={once("bt_sc", () => lathe([[0.0041, -0.001], [0.0038, 0.0004], [0.0022, 0.0011], [0, 0.0012]], 20))} m={brass(0.45, "#E8C27A")} /><M g={box(0.0062, 0.0004, 0.0009)} m={S("#3A2410", 0.8)} p={[0, 0.0011, 0]} /></group>)}
  <M g={once("bt_lip", () => { const s = rrect(new THREE.Shape(), 0, 0, SW + 0.0042, SZ + 0.0042, 0.002); s.holes.push(rrect(new THREE.Path(), 0, 0, SW + 0.0005, SZ + 0.0005, 0.0006)); return slab(s, 0.0002, 0.0005, 0); })} m={brass(0.42, "#EDC77E")} p={[SX, -DEP + 0.0003, TZ]} />
  <M g={once("bt_thr", () => { const w = 2 * SW, d = 2 * SZ, h = 0.09; return merge([at(plane(d, h), [-SW, -h / 2, 0], [0, Math.PI / 2, 0]), at(plane(d, h), [SW, -h / 2, 0], [0, -Math.PI / 2, 0]), at(plane(w, h), [0, -h / 2, -SZ]), at(plane(w, h), [0, -h / 2, SZ], [0, Math.PI, 0]), at(plane(w, d), [0, -h, 0], [-Math.PI / 2, 0, 0])]); })} m={once("bt_thm", () => new THREE.MeshStandardMaterial({ color: "#171009", roughness: 0.9, side: THREE.DoubleSide, envMapIntensity: 0.05 }))} p={[SX, -DEP - 0.0002, TZ]} />
  {/* window frame: cream enamel with a brass bead; red panels, cream pinstripe, rivets */}
  {[-1, 1].map((s) => <group key={s}>
    <B p={[s * (GW + 0.02), 0.24, 0.004]} s={[0.044, 0.48, 0.05]} m={CREAM()} b={0.007} /><B p={[s * (GW - 0.004), 0.236, 0.018]} s={[0.007, 0.47, 0.012]} m={brass(0.5)} b={0.003} />
    <B p={[s * (GW + 0.042 + 0.33), 0.24, -0.008]} s={[0.66, 0.48, 0.03]} m={RED()} b={0.004} />
    <B p={[s * 0.62, 0.245, 0.012]} s={[0.56, 0.37, 0.016]} m={RED()} b={0.007} />
    {[[0.62, 0.41, 0.5, 0.005], [0.62, 0.08, 0.5, 0.005]].map(([x, y, w, h], i) => <B key={i} p={[s * x, y, 0.0212]} s={[w, h, 0.0016]} m={CREAM()} b={0.0006} />)}{[0.37, 0.87].map((x) => <B key={x} p={[s * x, 0.245, 0.0212]} s={[0.005, 0.335, 0.0016]} m={CREAM()} b={0.0006} />)}
  </group>)}
  <B p={[0, 0.493, 0.004]} s={[1.9, 0.05, 0.056]} m={CREAM()} b={0.008} /><B p={[0, 0.4655, 0.022]} s={[0.52, 0.007, 0.012]} m={brass(0.5)} b={0.003} />
  <primitive object={inst("bt_riv", dome(0.0052), brass(0.45, "#E8C27A"), [...Array(8)].flatMap((_, i) => [-1, 1].map((s) => mtx([s * (GW + 0.02), 0.03 + i * 0.062, 0.0285]))))} />
  {/* the header: BOX OFFICE in raised cream capitals on red enamel, brass trim, a marquee lip of bulbs over it */}
  <B p={[0, 0.62, 0.02]} s={[1.9, 0.205, 0.05]} m={DEEP()} b={0.006} /><B p={[0, 0.62, 0.052]} s={[0.64, 0.158, 0.03]} m={RED()} b={0.012} />
  {[0.6965, 0.5435].map((y) => <B key={y} p={[0, y, 0.068]} s={[0.63, 0.007, 0.007]} m={brass(0.5, "#E0B768")} b={0.003} />)}{[-0.3115, 0.3115].map((x) => <B key={x} p={[x, 0.62, 0.068]} s={[0.007, 0.16, 0.007]} m={brass(0.5, "#E0B768")} b={0.003} />)}
  <M g={letters("BOX OFFICE", 0.088, 0.011, 0.0016, 0.03)} m={CREAM()} p={[0, 0.589, 0.0685]} />
  <B p={[0, 0.752, 0.075]} s={[1.9, 0.07, 0.14]} m={CREAM()} b={0.012} /><B p={[0, 0.752, 0.1435]} s={[1.9, 0.026, 0.008]} m={RED()} b={0.003} /><B p={[0, 0.86, 0.06]} s={[1.9, 0.15, 0.14]} m={RED()} b={0.012} /><B p={[0, 0.95, 0.075]} s={[1.9, 0.04, 0.17]} m={CREAM()} b={0.01} /><B p={[0, 1.3, 0]} s={[1.9, 0.68, 0.1]} m={RED()} b={0.01} />
  <primitive object={inst("bt_bulb", once("bt_bulbg", () => new THREE.SphereGeometry(0.0135, 20, 14)), once("bt_bulbm", () => new THREE.MeshPhysicalMaterial({ color: "#FFF1CF", emissive: "#FFC56B", emissiveIntensity: 0.75, roughness: 0.12, clearcoat: 1, envMap: envDay() })), [...Array(19)].map((_, i) => mtx([(i - 9) * 0.066, 0.703, 0.112])))} />
  <primitive object={inst("bt_sock", cyl(0.0085, 0.011, 0.014, 20), brass(0.5), [...Array(19)].map((_, i) => mtx([(i - 9) * 0.066, 0.715, 0.112])))} />
  {/* below the counter: ribbed red enamel, a cream band, a kick plate, the pavement */}
  <B p={[0, -0.5, 0.33]} s={[1.9, 0.92, 0.06]} m={RED()} b={0.006} />{[...Array(13)].map((_, i) => <B key={i} p={[(i - 6) * 0.145, -0.47, 0.364]} s={[0.02, 0.76, 0.014]} m={CREAM()} b={0.006} />)}<B p={[0, -0.07, 0.372]} s={[1.9, 0.05, 0.03]} m={CREAM()} b={0.006} /><B p={[0, -0.94, 0.37]} s={[1.9, 0.14, 0.02]} m={brass(0.8)} b={0.003} />
  <M g={once("bt_pav", () => metre(new THREE.PlaneGeometry(8, 5).rotateX(-Math.PI / 2).toNonIndexed()))} m={T("concrete_pavement", 1.6, { env: 0.4 })} p={[0, -CY, 2]} />
  {/* the OPEN sign on its chain, hung on the right-hand panel */}
  <group position={[0.415, 0.30, 0.034]}><B p={[0, 0, 0]} s={[0.150, 0.077, 0.006]} m={brass(0.6)} b={0.002} /><M g={plane(0.140, 0.067)} m={P("open", openT(), 0.4)} p={[0, 0, 0.0034]} />{[-1, 1].map((s) => <M key={s} g={once("bt_chain" + s, () => tube([[s * 0.06, 0.036, 0], [s * 0.03, 0.068, 0], [0, 0.1, 0]], 0.0013, 12, 6))} m={brass(0.5)} />)}<M g={once("bt_hook", () => new THREE.SphereGeometry(0.005, 14, 10))} m={brass(0.4)} p={[0, 0.102, 0]} /></group>
</group>);

// ── cloth ──
const cloth = (k) => ({
  bur: () => TN("rough_linen", 0.09, "#7C1730", { ns: 1.6, env: 0.35 }), burd: () => TN("rough_linen", 0.16, "#4C0C1C", { ns: 0.8, env: 0.3 }), burc: () => TN("rough_linen", 0.12, "#E7C27A", { ns: 0.5, env: 0.5 }),
  navy: () => TN("rough_linen", 0.09, "#1E3E86", { ns: 1.8, env: 0.45 }), must: () => TN("knitted_fleece", 0.12, "#E2A126", { ns: 1.2, env: 0.45 }), teal: () => TN("rough_linen", 0.09, "#12806E", { ns: 1.8, env: 0.45 }), white: () => TN("rough_linen", 0.12, "#F3F4F7", { ns: 0.5, env: 0.5 }),
}[k]());
// ── behind the glass: the blind (it hides the clerk's face), the ticket roll, the clerk in a burgundy uniform, cream boards ──────────
const Inside = () => (<group>
  <M g={once("bt_iw", () => metre(plane(1.9, 1.5).toNonIndexed()))} m={T("white_planks_clean", 0.9, { color: "#E9DCC0", env: 0.25 })} p={[0, 0.3, -1.1]} />{[-1, 1].map((s) => <M key={s} g={once("bt_is", () => metre(plane(1.1, 1.5).toNonIndexed()))} m={T("white_planks_clean", 0.9, { color: "#D9CBAE", env: 0.25 })} p={[s * 0.9, 0.3, -0.55]} r={[0, (-s * Math.PI) / 2, 0]} />)}
  <M g={once("bt_blg", () => { const g = new THREE.PlaneGeometry(0.505, 0.243, 40, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.0014 * Math.sin(p.getX(i) * 31) * (0.4 - p.getY(i) * 3)); g.computeVertexNormals(); return g; })} m={once("bt_blm", () => new THREE.MeshStandardMaterial({ map: blindT(), roughness: 0.92, side: THREE.DoubleSide, envMapIntensity: 0.4 }))} p={[0, 0.3525, -0.055]} />
  <B p={[0, 0.228, -0.055]} s={[0.505, 0.016, 0.011]} m={T("american_walnut_veneer", 0.4, { color: "#E0A070" })} b={0.004} /><M g={once("bt_cord", () => tube([[0, 0.219, -0.055], [0, 0.2, -0.055]], 0.0009, 4, 6))} m={S("#E9D9AE", 0.9)} /><M g={once("bt_ring", () => new THREE.TorusGeometry(0.0085, 0.0017, 10, 28))} m={brass(0.4)} p={[0, 0.191, -0.055]} />
  {/* the ticket roll on its brass spindle, a strip of tickets hanging off it */}
  <group position={[-0.215, 0.002, -0.115]} rotation={[0, 0.42, 0]}><B p={[0, 0.004, 0]} s={[0.075, 0.008, 0.07]} m={brass(0.6)} b={0.003} />{[-1, 1].map((s) => <B key={s} p={[s * 0.034, 0.03, 0]} s={[0.004, 0.056, 0.03]} m={brass(0.6)} b={0.0015} />)}
    <M g={once("bt_roll", () => new THREE.CylinderGeometry(0.034, 0.034, 0.054, 60, 1, true).rotateZ(Math.PI / 2))} m={tickM("roll", Math.PI / 2, 0.9, 0)} p={[0, 0.045, 0]} />
    {[-1, 1].map((s) => <M key={s} g={once("bt_rollc", () => new THREE.RingGeometry(0.008, 0.034, 48, 1))} m={once("bt_rollcm", () => new THREE.MeshStandardMaterial({ map: canvasTex("bt_rollc", 512, 512, (c, w) => { c.fillStyle = "#F0D8A8"; c.fillRect(0, 0, w, w); for (let r = 40; r < 256; r += 4) { c.strokeStyle = `rgba(150,84,30,${0.25 + 0.3 * rnd(r)})`; c.lineWidth = 1.5; c.beginPath(); c.arc(256, 256, r, 0, 7); c.stroke(); } }), side: THREE.DoubleSide, roughness: 0.85 }))} p={[s * 0.0271, 0.045, 0]} r={[0, (s * Math.PI) / 2, 0]} />)}
    <M g={once("bt_tong", () => { const g = new THREE.PlaneGeometry(0.054, 1, 1, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = 0.5 - p.getY(i); let y, z; if (t < 0.45) { const q = 0.6 + (t / 0.45) * 0.9; y = 0.045 + 0.0346 * Math.cos(q); z = 0.0346 * Math.sin(q); } else { const q = (t - 0.45) / 0.55; y = 0.045 + 0.0346 * Math.cos(1.5) - 0.036 * smoother(q); z = 0.0346 * Math.sin(1.5) + 0.052 * q; } p.setXYZ(i, p.getX(i), y, z); } g.computeVertexNormals(); return g; })} m={tickM("tong", 0, 0.75, 0)} /></group>
  {/* the clerk, from the chest down, in the booth's shade: a burgundy uniform front with a double row of brass buttons */}
  <group position={[0.0, 0.05, -0.76]}><M g={once("bt_torso", () => { const n = 40, m = 64, pos = [], uv = [], ix = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const t = j / n, a = (i / m) * Math.PI * 2, y = -0.35 + t * 0.85, w = 0.19 + 0.05 * sm(t), d = 0.115 + 0.02 * Math.sin(t * 3), q = 0.004 * Math.sin(y * 46 + 3 * Math.sin(a * 2)) + 0.003 * Math.sin(a * 9 + y * 21); pos.push(Math.cos(a) * (w + q), y, Math.sin(a) * (d + q)); uv.push((i / m) * 1.1, y); } for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const p = j * (m + 1) + i, q = p + m + 1; ix.push(p, q, p + 1, p + 1, q, q + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; })} m={once("bt_torm", () => { const m = cloth("bur").clone(); m.side = THREE.DoubleSide; return m; })} />{[-1, 1].flatMap((s) => [0, 1, 2, 3].map((i) => <M key={s + "" + i} g={dome(0.0095)} m={brass(0.4, "#F0CB80")} p={[s * 0.045, -0.02 + i * 0.075, 0.133]} />))}<B p={[0, 0.1, 0.132]} s={[0.004, 0.6, 0.006]} m={cloth("burd")} /></group>
</group>);

// ── the hands' timing: arrive (eased, set down), hold, drag ─────────────────────────────────────────────────────────────────────
const pull = (f, a, b) => { const t = clamp01((f - a) / (b - a)); return t * t * (2.2 - 1.2 * t); };   // leaves gently, keeps going
const seg = (f, a, b) => smoother((f - a) / (b - a));
const out3 = (f, a, b) => { const t = clamp01((f - a) / (b - a)); return 1 - (1 - t) ** 3; };
// the bill is pushed out under the glass on "Here's what"
const IN_A = HERE - 3, IN_END = IN_A + 0.115 * (END - t0), billIn = (f) => lerp(-0.165, 0, sm((f - IN_A) / (IN_END - IN_A)));
const dT = (f) => pull(f, BOX + 1, BOX + 24), dL = (f) => pull(f, ISNT + 1, ISNT + 21), dR = (f) => pull(f, PROFIT + 1, PROFIT + 21), dB = (f) => pull(f, ISNT2 + 1, ISNT2 + 21);
const S0 = TAKES + 1, S1 = Math.min(END - 5, TAKES + 23);   // the studio's piece slides from "takes" and is down the slot just before the window ends
const sx = (f) => { const t = clamp01((f - S0) / (S1 - S0)); return 0.178 * (0.35 * t * t + 0.65 * sm(t)); };
const tipY = (x, z, ry) => Math.max(...[[-0.03, -0.012], [-0.01, 0], [0.012, 0], [0.03, -0.012]].map(([a, b]) => HT(x + a * Math.cos(ry) + b * Math.sin(ry), z - a * Math.sin(ry) + b * Math.cos(ry)) + LIP(x, z)));
const hands = (f) => {
  const H = [];
  // the clerk (behind the glass)
  { const rest = [-0.03, -0.30, 0.72], zb = BCZ - 0.016 + billIn(f), tz = BCZ + PC.T[2] + TT / 2 + 0.0015, A1 = BOX - 15, D = dT(f), A2 = S0 - 15; let x, z, ry, up = 0;
    if (f < IN_END + 2) [x, z, ry] = [-0.004, zb, 0.02];
    else if (f < A1) { const t = seg(f, IN_END + 2, IN_END + 22); x = lerp(-0.004, rest[0], t); z = lerp(BCZ - 0.016, rest[1], t); ry = lerp(0.02, rest[2], t); up = 0.012 * Math.sin(Math.PI * t); }
    else if (f < A2) { const t = seg(f, A1, BOX); x = lerp(rest[0], 0.004, t) - 0.03 * D; z = lerp(rest[1], tz, t) - 0.30 * D; ry = lerp(rest[2], 0.05, t) + 0.42 * D; up = 0.02 * Math.sin(Math.PI * t); }
    else { const t = seg(f, A2, S0 - 1), q = sx(f); x = lerp(-0.026, -0.031, t) + Math.min(q, 0.128); z = lerp(tz - 0.30, BCZ + (PC.S[2] + PC.S[3]) / 2, t); ry = lerp(0.47, 0.34, t) + 0.42 * clamp01(q / 0.128); up = 0.02 * Math.sin(Math.PI * t) + 0.012 * sm((f - S1 + 5) / 9); }
    H.push({ k: "clerk", p: [x, tipY(x, z, ry) + up - 0.0004, z], ry, cloth: cloth("bur"), cuffMat: cloth("white"), style: "shirt", r1: 0.046, len: 0.33, s0: 0.010 }); }
  // from the left (navy), from the right (mustard knit), from the front (teal)
  const side = (k, t, D, home, dir, ry, go, o) => { if (f < t - 16 || D >= 0.999) return; const a = out3(f, t - 16, t), back = (1 - a) * 0.30, up = 0.05 * (1 - a) ** 1.3; const x = home[0] + dir[0] * (back + D * go), z = home[1] + dir[1] * (back + D * go); H.push({ k, p: [x, tipY(x, z, ry) + up - 0.0004, z], ry, ...o }); };
  side("left", ISNT, dL(f), [PC.L[0] + 0.0175, BCZ + 0.004], DIR.L, Math.PI / 2 + 0.62, GO, { cloth: cloth("navy"), cuffMat: cloth("white"), style: "shirt", s0: -0.002, r1: 0.05 });
  side("right", PROFIT, dR(f), [PC.R[1] - 0.0175, BCZ + 0.004], DIR.R, -Math.PI / 2 - 0.62, GO, { cloth: cloth("must"), style: "knit", s0: 0.002, r1: 0.052 });
  side("near", ISNT2, dB(f), [-0.012, BCZ + PC.B[2] + BB / 2 + 0.006], DIR.B, Math.PI - 0.24, GO, { cloth: cloth("teal"), style: "plain", s0: -0.014, r1: 0.05 });
  return H;
};
const DIR = { L: [-0.84, 0.54], R: [0.84, 0.54], B: [-0.26, 0.966] }, GO = 0.36;
const Scene = ({ f }) => {
  const bi = billIn(f), T1 = dT(f), lit = f > W0.start && f <= W0.end, out = { L: dL(f), R: dR(f), B: dB(f) };
  return (<group position={[0, CY, 0]}><FRedraw />
    {lit && <Sun p={[-1.55, 1.85, 2.35]} i={3.4} c="#FFF0D8" box={1.05} map={3072} />}
    <Front /><Inside />
    {hands(f).map((h) => <Hand key={h.k} {...h} />)}
    <Piece k="T" dz={bi - 0.30 * T1} dx={-0.03 * T1} a={0.42 * T1} />
    {["L", "R", "B"].map((k) => out[k] < 0.999 && <Piece key={k} k={k} dx={GO * DIR[k][0] * out[k]} dz={bi + GO * DIR[k][1] * out[k]} />)}
    {f <= S1 && <Piece k="S" dz={bi} dx={sx(f)} slot={f >= S0} />}
    <Glass /><Grille />
  </group>);
};
// ── the glide: the whole window → the tray, seen from above the customer's shoulder → down to the dark slot ───────────────────────
const w = (x, y, z) => [O[0] + x, CY + y, O[2] + z];
const KEYS = [
  { pos: w(-0.16, 0.66, 2.02), target: w(0.0, 0.27, 0), fov: 34 },
  { pos: w(-0.13, 0.80, 1.22), target: w(0.0, 0.08, 0.03), fov: 34 },
  { pos: w(-0.22, 0.74, 0.70), target: w(0.012, -0.02, 0.078), fov: 34 },
  { pos: w(0.11, 0.60, 0.48), target: w(0.034, -0.012, 0.066), fov: 34 },
  { pos: w(0.145, 0.45, 0.32), target: w(0.094, -0.01, 0.058), fov: 34 },
];
export const ST = { id: "booth", origin: O, from: W0.start - 8, to: W0.end + 8, light: { target: [0, CY, 0], shadowBox: 1.2, keyI: 0.0, fillI: 0.55, rimI: 0.3, rim: [3, 4, -2] },
  shots: () => glide(KEYS, { a: W0.start, e: W0.end + 8, settle: { k: 2, f: Math.round(BOX + 6) }, v0: 1.2, ramp: [0.32, 0.5], report: true }),
  Scene, sfx: () => [
    { s: "n49_bill", at: HERE - 2, dur: 26, vol: 0.424 },      // the bill slides out under the glass
    { s: "ov_paper_unfold", at: BOX + 2, dur: 16, vol: 0.153 }, { s: "ov_paper_unfold", at: PROFIT + 2, dur: 16, vol: 0.153 },   // pieces drawn away
    { s: "n49_slot", at: S1 - 8, dur: 18, vol: 0.463 },        // the last piece goes down the slot
  ] };
