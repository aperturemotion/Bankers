// @ts-nocheck
// ★ V40 builder A — THE APPLE CRATE (hook): a small slatted wooden fruit crate — four corner posts, three side slats a side with real gaps,
//   a slatted floor on two runners, nail heads at every slat end, rough-sawn grain, a stencilled APPLES on its long sides — and, hung from a
//   nail on its front by a loop of string, a manila shipping tag with "$800" written on it (reinforced hole, ruled line).
//   Local frame: the crate's foot centre on the floor, its front facing +z. CRATE.floorTop = the top of its floor (an apple rests there).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { Shade } from "./a_shade";

export const CRATE = { w: 0.46, d: 0.32, h: 0.27, post: 0.03, slatT: 0.012, floorTop: 0.036 };
export const TAG8 = { w: 0.055, h: 0.095 };
const woodTex = (key, tone) => canvasTex("c_wood_" + key, 512, 128, (c, w, h) => {
  c.fillStyle = tone; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const y = rnd(i + tone.length) * h; c.strokeStyle = `rgba(${rnd(i) < 0.5 ? "70,45,25" : "235,205,160"},${0.12 + rnd(i + 2) * 0.2})`; c.lineWidth = 0.8 + rnd(i + 3) * 2; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x / 50 + i) * 2); c.stroke(); }
  for (let i = 0; i < 3; i++) { c.fillStyle = "rgba(60,35,18,0.45)"; c.beginPath(); c.ellipse(rnd(i + 70) * w, rnd(i + 71) * h, 6, 3, 0, 0, Math.PI * 2); c.fill(); }   // knots
  for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(40,25,10,${rnd(i + 9) * 0.12})`; c.fillRect(rnd(i + 5) * w, rnd(i + 6) * h, 3, 1); }   // rough-sawn fibres
});
const stencilTex = () => canvasTex("c_stencil", 1024, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.fillStyle = "rgba(25,30,45,0.88)"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 150px ${BODY}`;
  if ("letterSpacing" in c) c.letterSpacing = "28px"; c.fillText("APPLES", w / 2, h / 2 + 8); if ("letterSpacing" in c) c.letterSpacing = "0px";
  // stencil bridges: thin gaps through the letters, and a little over-spray
  c.globalCompositeOperation = "destination-out"; for (let x = 60; x < w; x += 118) c.fillRect(x, h * 0.46, 7, 18); c.globalCompositeOperation = "source-over";
  for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(25,30,45,${rnd(i) * 0.12})`; c.fillRect(150 + rnd(i + 1) * (w - 300), 30 + rnd(i + 2) * (h - 60), 1.5, 1.5); }
});
export const tag800Tex = () => canvasTex("c_tag800b", 600, 1036, (c, w, h) => {
  c.fillStyle = "#E3C996"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4200; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,90,40" : "250,235,200"},${0.04 + rnd(i + 31) * 0.07})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1 + rnd(i + 3) * 3, 1.2); }   // fibres
  for (let i = 0; i < 160; i++) { c.strokeStyle = `rgba(110,80,35,${0.05 + rnd(i + 7) * 0.08})`; c.lineWidth = 1; c.beginPath(); const x = rnd(i + 8) * w, y = rnd(i + 9) * h; c.moveTo(x, y); c.lineTo(x + 6 + rnd(i + 10) * 18, y + (rnd(i + 11) - 0.5) * 4); c.stroke(); }
  // worn, darkened edges
  const eg = (x0, y0, x1, y1) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "rgba(120,85,35,0.35)"); g.addColorStop(1, "rgba(120,85,35,0)"); return g; };
  c.fillStyle = eg(0, 0, 40, 0); c.fillRect(0, 0, 40, h); c.fillStyle = eg(w, 0, w - 40, 0); c.fillRect(w - 40, 0, 40, h); c.fillStyle = eg(0, h, 0, h - 40); c.fillRect(0, h - 40, w, 40);
  // the reinforcement patch round the hole (a printed paler ring; the real patch is its own disc on the mesh)
  c.fillStyle = "#D2B47C"; c.beginPath(); c.arc(w / 2, 120, 64, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(90,65,25,0.45)"; c.lineWidth = 3; c.beginPath(); c.arc(w / 2, 120, 64, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#2A2216"; c.beginPath(); c.arc(w / 2, 120, 22, 0, Math.PI * 2); c.fill();
  // the printed form
  c.fillStyle = "#3A3428"; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.font = `700 30px "Liberation Sans", sans-serif`;
  c.fillText("No.", 70, 238); c.fillRect(136, 240, 180, 2.5);   // a blank number field (no invented serial)
  c.fillStyle = "rgba(58,52,40,0.9)"; c.fillRect(60, 258, w - 120, 3);
  // "$800" in blue marker, a little slanted
  c.save(); c.translate(w / 2, 520); c.rotate(-0.04); c.fillStyle = "#1C2A55"; c.textAlign = "center"; c.font = `italic 700 200px "Liberation Sans", sans-serif`; c.fillText("$800", 0, 0);
  c.fillRect(-170, 40, 340, 7); c.restore();
  // ruled fields
  c.fillStyle = "#3A3428"; c.font = `700 30px "Liberation Sans", sans-serif`;
  [["TO", 680], ["FROM", 780], ["VIA", 880]].forEach(([t, y]) => { c.fillText(t, 70, y); c.fillRect(70 + c.measureText(t).width + 14, y + 2, w - 140 - c.measureText(t).width - 14, 2.5); });
  c.font = `400 22px "Liberation Sans", sans-serif`; c.textAlign = "center"; c.fillText("SHIPPING TAG  ·  MADE IN U.S.A.", w / 2, h - 50);
  // a faint fold crease and a thumb smudge
  c.strokeStyle = "rgba(255,245,220,0.35)"; c.lineWidth = 2; c.beginPath(); c.moveTo(20, 610); c.lineTo(w - 20, 600); c.stroke();
  c.strokeStyle = "rgba(110,80,35,0.18)"; c.beginPath(); c.moveTo(20, 612); c.lineTo(w - 20, 602); c.stroke();
  const sm = c.createRadialGradient(470, 930, 4, 470, 930, 60); sm.addColorStop(0, "rgba(90,70,40,0.16)"); sm.addColorStop(1, "rgba(90,70,40,0)"); c.fillStyle = sm; c.fillRect(380, 850, 180, 160);
});
// the tag's cut shape (clipped top corners), its UVs across its face
export const TAG_HOLE = { y: TAG8.h / 2 - 0.011, r: 0.0026 };   // tag-local hole centre (matches the texture's hole at v = 120 / 1036)
const tagGeo = () => {
  const s = new THREE.Shape(), W = TAG8.w / 2, H = TAG8.h / 2, k = 0.014;
  s.moveTo(-W, -H); s.lineTo(W, -H); s.lineTo(W, H - k); s.lineTo(W - k, H); s.lineTo(-W + k, H); s.lineTo(-W, H - k); s.lineTo(-W, -H);
  const hole = new THREE.Path(); hole.absarc(0, TAG_HOLE.y, TAG_HOLE.r, 0, Math.PI * 2, true); s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.0008, bevelEnabled: false, curveSegments: 20 });
  const uv = g.attributes.uv, pos = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / TAG8.w + 0.5, pos.getY(i) / TAG8.h + 0.5);
  return g;
};
// the reinforcement patch: a thin card ring glued on each face round the hole
const patchGeo = () => { const s = new THREE.Shape(); s.absarc(0, 0, 0.0062, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, TAG_HOLE.r, 0, Math.PI * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: 0.0003, bevelEnabled: false, curveSegments: 24 }); };
/** where the tag's face centre is (crate-local), for the camera's last push */
export const TAG_AT = [0.11, 0.155, CRATE.d / 2 + CRATE.slatT + 0.008];
export const TAG_TILT = 0.05;
export const Crate = ({ position = [0, 0, 0] }) => {
  const { w, d, h, post, slatT } = CRATE;
  const M = useMemo(() => {
    const mk = (k, tone) => { const t = woodTex(k, tone); t.wrapS = t.wrapT = THREE.RepeatWrapping; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, color: "#FFFFFF" }); };
    const st = stencilTex();
    return { slat: mk("a", "#B08A5E"), slat2: mk("b", "#A47E54"), post: mk("c", "#9A744C"), nail: new THREE.MeshStandardMaterial({ color: "#3A3A3E", roughness: 0.4, metalness: 0.8 }),
      stencil: new THREE.MeshStandardMaterial({ map: st, transparent: true, alphaTest: 0.25, depthWrite: false, roughness: 0.9 }),
      tag: new THREE.MeshStandardMaterial({ map: tag800Tex(), roughness: 0.85 }), string: new THREE.MeshStandardMaterial({ color: "#D9CDB2", roughness: 0.9 }), patch: new THREE.MeshStandardMaterial({ color: "#CDAE74", roughness: 0.8 }) };
  }, []);
  const slatH = 0.064, gap = 0.012, ys = [0.06, 0.06 + slatH + gap, 0.06 + 2 * (slatH + gap)];
  const tg = useMemo(tagGeo, []);
  const TAG_ROT = new THREE.Euler(-TAG_TILT, 0, 0.06);
  const tagPt = (x, y, z) => new THREE.Vector3(x, y, z).applyEuler(TAG_ROT).add(new THREE.Vector3(...TAG_AT));   // tag-local → crate-local
  const string = useMemo(() => {
    const nail = new THREE.Vector3(TAG_AT[0], ys[2] + slatH * 0.5, d / 2 + slatT + 0.004);
    const T = 0.0008, hy = TAG_HOLE.y;
    const front = tagPt(0, hy, T + 0.0016), mid = tagPt(0, hy, T / 2), back = tagPt(0, hy - 0.0005, -0.0016);
    const ny = nail.y, gap = (front.y + ny) / 2;
    const cv = new THREE.CatmullRomCurve3([
      nail.clone().add(new THREE.Vector3(-0.002, 0.002, 0.0035)),                 // round the nail shank (front)
      new THREE.Vector3(front.x - 0.003, gap, front.z + 0.0012),                  // down the front of the tag
      tagPt(0, hy + TAG_HOLE.r * 0.9, T + 0.0012),                                // over the top lip of the hole
      front, mid, back,                                                           // THROUGH the hole, front → back
      tagPt(0, hy + TAG_HOLE.r * 0.9, -0.0012),                                   // round the lip behind
      new THREE.Vector3(back.x + 0.003, gap, back.z - 0.0008),                    // up behind the tag
      nail.clone().add(new THREE.Vector3(0.002, 0.002, -0.0015)),                 // round the nail shank (behind)
      nail.clone().add(new THREE.Vector3(-0.002, 0.002, 0.0035)),
    ], true, "centripetal");
    return { g: new THREE.TubeGeometry(cv, 120, 0.00085, 6, true), nail, knot: nail.clone().add(new THREE.Vector3(0.0015, 0.0005, 0.0045)) };
  }, []);
  const patch = useMemo(patchGeo, []);
  const shade = useMemo(() => { const s = new Shade(); s.floor("rect", [0, 0.0009, 0], w + 0.12, d + 0.12, 0, 0.6); return s.meshes(); }, []);
  const S = (key, s, p, m) => <mesh key={key} position={p} material={m}><boxGeometry args={s} /></mesh>;
  const parts = [];
  // corner posts
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.push(S(`p${sx}${sz}`, [post, h, post], [sx * (w / 2 - post / 2), h / 2, sz * (d / 2 - post / 2)], M.post));
  // long-side slats (front +z / back −z), end slats (±x) — each 5 mm proud of the posts' outer faces, never flush with them
  ys.forEach((y, i) => {
    for (const sz of [-1, 1]) parts.push(S(`l${i}${sz}`, [w + 0.006, slatH, slatT], [0, y + slatH / 2, sz * (d / 2 + slatT / 2 + 0.001)], i % 2 ? M.slat2 : M.slat));
    for (const sx of [-1, 1]) parts.push(S(`e${i}${sx}`, [slatT, slatH, d - 0.004], [sx * (w / 2 + slatT / 2 + 0.001), y + slatH / 2, 0], i % 2 ? M.slat : M.slat2));
  });
  // the floor: two runners under four floor slats
  for (const sz of [-1, 1]) parts.push(S(`r${sz}`, [w - 0.01, 0.024, 0.04], [0, 0.012, sz * (d / 2 - 0.04)], M.post));
  for (let k = 0; k < 4; k++) parts.push(S(`f${k}`, [0.1, 0.012, d - 0.01], [-w / 2 + 0.065 + k * 0.11, 0.024 + 0.006, 0], k % 2 ? M.slat : M.slat2));
  // nail heads: two at each end of every side slat
  const nails = [];
  ys.forEach((y) => { for (const sz of [-1, 1]) for (const sx of [-1, 1]) for (const dy of [0.018, -0.018]) nails.push([sx * (w / 2 - post / 2), y + slatH / 2 + dy, sz * (d / 2 + slatT + 0.0015)]); });
  return (
    <group position={position}>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      {parts}
      {nails.map((p, i) => <mesh key={"n" + i} position={p} rotation-x={Math.PI / 2} material={M.nail}><cylinderGeometry args={[0.0035, 0.0035, 0.002, 8]} /></mesh>)}
      {/* the stencil on the back long side (the front carries the tag) — decal 4 mm proud of the slats */}
      <mesh position={[0, 0.06 + 1.5 * slatH + gap, -(d / 2 + slatT + 0.006)]} rotation-y={Math.PI} material={M.stencil} renderOrder={2}><planeGeometry args={[0.36, 0.09]} /></mesh>
      <mesh position={[-(w / 2 + slatT + 0.006), 0.06 + 1.5 * slatH + gap, 0]} rotation-y={-Math.PI / 2} material={M.stencil} renderOrder={2}><planeGeometry args={[0.27, 0.07]} /></mesh>
      {/* the nail the tag hangs on, the string loop, the tag */}
      <mesh position={string.nail} rotation-x={Math.PI / 2} material={M.nail}><cylinderGeometry args={[0.003, 0.003, 0.012, 8]} /></mesh>
      <mesh geometry={string.g} material={M.string} />
      <mesh position={string.knot} material={M.string}><sphereGeometry args={[0.0024, 10, 8]} /></mesh>
      <group position={TAG_AT} rotation={[-TAG_TILT, 0, 0.06]}>
        <mesh geometry={tg} material={M.tag} castShadow receiveShadow />
        <mesh geometry={patch} material={M.patch} position={[0, TAG_HOLE.y, 0.0008]} />
        <mesh geometry={patch} material={M.patch} position={[0, TAG_HOLE.y, -0.0003]} />
      </group>
    </group>
  );
};
