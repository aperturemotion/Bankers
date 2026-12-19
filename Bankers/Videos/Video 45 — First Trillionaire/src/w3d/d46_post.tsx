// @ts-nocheck
// ★ V45 v5 builder D — POST: THE PHONE IN HIS HAND AT THE WINDOW CORNER (REBUILD48 "POST 868–1001").
//   A real modern phone (thin aluminium frame, rounded glass front and back, the camera bump) held in his right hand (d46_manpose.js
//   solveStand46: hands.js phoneHold, hand-checked). The screen: dark until "twenty-fourth," — then the lock screen with JUL 24 / 2026
//   big; on "posted" the social app's post slides up: the X mark in the bar, a plain avatar circle (no face), the name line ELON MUSK,
//   the post "(Former) / Trillionaire" as big as the screen allows, the date line JUL 24, 2026. The screen's glow lights his hand; the
//   city's lights lie faintly on the glass. Beside him, a brass floor lamp with a linen drum shade (the warm practical of the corner).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { smoother, rnd, canvasTex } from "./kit";
import { BODY } from "./fonts3d";
import { useFace, Face, txt, rrect, width, C as SC } from "./s46_screens";
import { T46 } from "./d46_lay";
import { brushed46 } from "./d46_tex";
import { pbr } from "./d46_pbr";
import { ShadeLayer } from "./b_shade41";
import { PHONE_IN_HAND46 } from "./d46_manpose";

const PW = 1024, PH = 2220;
const q = (v, n = 100) => Math.round(v * n) / n;
const postState = (f) => {
  const t = T46();
  return { on: q(smoother((f - t.jul24) / 6)), card: q(smoother((f - t.posted) / 8)) };
};
// the X mark (a thick and a thin stroke crossing), drawn in a box of size s at (x, y) — the app's own logo in its bar
const xMark = (c, x, y, s, col) => {
  c.save(); c.translate(x, y); c.fillStyle = col;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 0.3, 0); c.lineTo(s, s); c.lineTo(s * 0.7, s); c.closePath(); c.fill();
  c.lineWidth = s * 0.085; c.strokeStyle = col; c.beginPath(); c.moveTo(s * 0.93, s * 0.02); c.lineTo(s * 0.07, s * 0.98); c.stroke();
  c.fillStyle = "#000"; c.beginPath(); c.moveTo(s * 0.33, s * 0.06); c.lineTo(s * 0.4, s * 0.06); c.lineTo(s * 0.94, s * 0.94); c.lineTo(s * 0.87, s * 0.94); c.closePath(); c.fill();
  c.restore();
};
const drawPost = (c, s) => {
  const w = PW, h = PH;
  c.fillStyle = "#000000"; c.fillRect(0, 0, w, h);
  if (s.on > 0) {
    c.save(); c.globalAlpha = s.on * (1 - s.card);
    // the lock screen: a deep blue wallpaper, the date big
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#14427F"); g.addColorStop(0.6, "#0A2654"); g.addColorStop(1, "#04112A");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const r = c.createRadialGradient(w * 0.5, h * 0.36, 30, w * 0.5, h * 0.36, h * 0.6); r.addColorStop(0, "rgba(120,180,255,0.25)"); r.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = r; c.fillRect(0, 0, w, h);
    txt(c, "JUL 24", w / 2, 560, { px: 250, wt: 800, color: "#FFFFFF", align: "center" });
    txt(c, "2026", w / 2, 760, { px: 150, wt: 700, color: "#CFE3FA", align: "center", track: 10 });
    c.fillStyle = "rgba(255,255,255,0.65)"; rrect(c, w / 2 - 150, h - 56, 300, 12, 6); c.fill();
    c.restore();
    if (s.card > 0) {
      // the app: black ground, the bar with the X mark, one post, sliding up into place
      c.save(); c.globalAlpha = s.on * s.card; c.translate(0, (1 - s.card) * 140);
      c.fillStyle = "#000000"; c.fillRect(0, 0, w, h);
      xMark(c, w / 2 - 38, 120, 76, "#FFFFFF");
      c.fillStyle = "#2F3336"; c.fillRect(0, 238, w, 3);
      // the post
      const ax = 70, ay = 330;
      const av = c.createLinearGradient(ax, ay, ax + 150, ay + 150); av.addColorStop(0, "#3B6FB6"); av.addColorStop(1, "#0F2E5E");
      c.fillStyle = av; c.beginPath(); c.arc(ax + 72, ay + 72, 72, 0, Math.PI * 2); c.fill();
      c.strokeStyle = "rgba(255,255,255,0.18)"; c.lineWidth = 3; c.stroke();
      txt(c, "Elon Musk", ax + 180, ay + 62, { px: 66, wt: 800, color: "#E7E9EA" });
      txt(c, "JUL 24, 2026", ax + 180, ay + 132, { px: 48, wt: 500, color: "#8B98A5", tab: true });
      // the two words, as big as the screen allows (both lines fit inside 70 px margins)
      const inner = w - 2 * ax;
      const big = Math.floor(200 * inner / Math.max(width(c, "Trillionaire", 200, 800), width(c, "(Former)", 200, 800), 1));
      txt(c, "(Former)", ax, 560 + big * 0.74, { px: big, wt: 800, color: "#FFFFFF" });
      txt(c, "Trillionaire", ax, 560 + big * 0.74 + big * 1.1, { px: big, wt: 800, color: "#FFFFFF" });
      // the action row (reply, repost, like, views) as plain icons, no counts
      const yy = 560 + big * 1.84 + 140;
      c.fillStyle = "#2F3336"; c.fillRect(ax, yy - 60, inner, 2);
      c.strokeStyle = "#71767B"; c.lineWidth = 7;
      [0, 1, 2, 3].forEach((k) => {
        const cx = ax + 40 + k * (inner - 80) / 3;
        c.beginPath();
        if (k === 0) { rrect(c, cx - 30, yy - 22, 60, 44, 20); }
        else if (k === 1) { c.moveTo(cx - 30, yy + 6); c.lineTo(cx - 30, yy - 16); c.lineTo(cx + 20, yy - 16); c.moveTo(cx + 30, yy - 6); c.lineTo(cx + 30, yy + 16); c.lineTo(cx - 20, yy + 16); }
        else if (k === 2) { c.moveTo(cx, yy + 22); c.bezierCurveTo(cx - 44, yy - 6, cx - 22, yy - 36, cx, yy - 14); c.bezierCurveTo(cx + 22, yy - 36, cx + 44, yy - 6, cx, yy + 22); }
        else { c.moveTo(cx - 24, yy + 22); c.lineTo(cx - 24, yy); c.moveTo(cx - 6, yy + 22); c.lineTo(cx - 6, yy - 18); c.moveTo(cx + 12, yy + 22); c.lineTo(cx + 12, yy - 6); c.moveTo(cx + 30, yy + 22); c.lineTo(cx + 30, yy - 26); }
        c.stroke();
      });
      c.fillStyle = "#2F3336"; c.fillRect(0, yy + 90, w, 3);
      c.fillStyle = "rgba(255,255,255,0.55)"; rrect(c, w / 2 - 150, h - 56, 300, 12, 6); c.fill();
      c.restore();
    }
  }
  // the front camera's punch hole; the display's rounded corners
  c.fillStyle = "#000000"; c.beginPath(); c.arc(w / 2, 58, 22, 0, Math.PI * 2); c.fill();
  c.save(); c.fillStyle = "#000000"; c.beginPath(); c.rect(0, 0, w, h);
  { const x = 4, y = 4, ww = w - 8, hh = h - 8, r = 120; c.moveTo(x + r, y); c.arcTo(x + ww, y, x + ww, y + hh, r); c.arcTo(x + ww, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + ww, y, r); c.closePath(); }
  c.fill("evenodd"); c.restore();
};
export const PostFace46 = ({ f, w, h }) => {
  const s = postState(f);
  const m = useFace("d46post", PW, PH, JSON.stringify(s), (c) => drawPost(c, s), 1, true);
  return <Face w={w} h={h} m={m} />;
};

// the city's lights lying faintly on the glass (a soft additive layer over the screen, fixed to the phone)
const reflTex = () => canvasTex("d46_phone_refl", 256, 512, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) {
    const x = rnd(i * 1.3) * w, y = (0.25 + 0.75 * rnd(i * 2.9)) * h, r = 2 + rnd(i * 4.1) * 9;
    const g = c.createRadialGradient(x, y, 0, x, y, r); const warm = rnd(i * 6.6) < 0.4;
    g.addColorStop(0, warm ? "rgba(255,200,140,0.9)" : "rgba(170,200,255,0.9)"); g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const s = c.createLinearGradient(0, 0, w, h); s.addColorStop(0, "rgba(255,255,255,0)"); s.addColorStop(0.45, "rgba(255,255,255,0)"); s.addColorStop(0.5, "rgba(200,220,255,0.35)"); s.addColorStop(0.56, "rgba(255,255,255,0)");
  c.fillStyle = s; c.fillRect(0, 0, w, h);
});

/** the phone in his right hand: placed by the solved stand pose (pf = { C, q } desk-local) */
export const PhoneInHand46 = ({ f, pf }) => {
  const t = T46();
  const G = useMemo(() => {
    const P = PHONE_IN_HAND46, r = 0.0105, w = P.w - 0.0012, l = P.l - 0.0012;
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -l / 2); s.lineTo(w / 2 - r, -l / 2); s.quadraticCurveTo(w / 2, -l / 2, w / 2, -l / 2 + r);
    s.lineTo(w / 2, l / 2 - r); s.quadraticCurveTo(w / 2, l / 2, w / 2 - r, l / 2); s.lineTo(-w / 2 + r, l / 2);
    s.quadraticCurveTo(-w / 2, l / 2, -w / 2, l / 2 - r); s.lineTo(-w / 2, -l / 2 + r); s.quadraticCurveTo(-w / 2, -l / 2, -w / 2 + r, -l / 2);
    const body = new THREE.ExtrudeGeometry(s, { depth: P.t - 0.0012, bevelEnabled: true, bevelThickness: 0.0006, bevelSize: 0.0006, bevelSegments: 4, curveSegments: 20 });
    body.translate(0, 0, -(P.t - 0.0012) / 2);
    const bump = new RoundedBoxGeometry(0.034, 0.034, 0.0018, 3, 0.0075).translate(-w / 2 + 0.021, l / 2 - 0.021, -P.t / 2 - 0.0008);
    const lens = new THREE.CylinderGeometry(0.0058, 0.0058, 0.0012, 40).rotateX(Math.PI / 2);
    const lenses = mergeGeometries([[-0.008, 0.008], [-0.008, -0.008], [0.008, 0.0]].map(([a, b]) => lens.clone().translate(-w / 2 + 0.021 + a, l / 2 - 0.021 + b, -P.t / 2 - 0.0019)));
    const keys = mergeGeometries([new RoundedBoxGeometry(0.0012, 0.022, 0.0028, 2, 0.0005).translate(w / 2 + 0.0009, 0.03, 0), new RoundedBoxGeometry(0.0012, 0.014, 0.0028, 2, 0.0005).translate(-w / 2 - 0.0009, 0.035, 0)]);
    const SW = P.w - 0.0045, SL = P.l - 0.0058;
    return { body, bump, lenses, keys, SW, SL };
  }, []);
  const M = useMemo(() => {
    const br = brushed46(); const bt = br.clone(); bt.source = br.source; bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(2, 2); bt.needsUpdate = true;
    const rt = reflTex();
    return {
      alu: new THREE.MeshStandardMaterial({ map: bt, color: "#8D96A2", roughness: 0.28, metalness: 0.92 }),
      glass: new THREE.MeshPhysicalMaterial({ color: "#07090D", roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.1 }),
      lens: new THREE.MeshPhysicalMaterial({ color: "#050608", roughness: 0.02, clearcoat: 1, metalness: 0.3 }),
      refl: new THREE.MeshBasicMaterial({ map: rt, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
    };
  }, []);
  const on = smoother((f - t.jul24) / 6);
  return (
    <group position={pf.C} quaternion={pf.q}>
      <mesh geometry={G.body} material={[M.glass, M.alu]} />
      <mesh geometry={G.bump} material={M.glass} />
      <mesh geometry={G.lenses} material={M.lens} />
      <mesh geometry={G.keys} material={M.alu} />
      <group position={[0, 0, PHONE_IN_HAND46.t / 2 + 0.0002]}>
        <PostFace46 f={f} w={G.SW} h={G.SL} />
        <mesh material={M.refl} position={[0, 0, 0.0004]} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[G.SW, G.SL]} /></mesh>
      </group>
      {/* the screen's glow on his hand and shirt (it comes up with the screen) */}
      <pointLight position={[0, 0.0, 0.05]} intensity={0.35 * on} distance={0.45} decay={2} color="#A9C8FF" />
    </group>
  );
};

/** the corner's warm practical: a brass floor lamp with a linen drum shade, standing left of him by the glass */
export const FloorLamp46 = ({ x = 4.35, z = -0.62 }) => {
  const M = useMemo(() => ({
    brass: new THREE.MeshStandardMaterial({ color: "#C49A52", roughness: 0.26, metalness: 0.92 }),
    shade: pbr("Fabric030", [2.2, 0.7], { color: "#F2E2C2", env: 0.3, extra: { side: THREE.DoubleSide, emissive: new THREE.Color("#FFB866"), emissiveIntensity: 0.55 } }),
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.55, 1.0) }),
  }), []);
  const H = 1.52;
  return (
    <group position={[x, 0, z]}>
      <mesh material={M.brass} position={[0, 0.012, 0]}><cylinderGeometry args={[0.15, 0.16, 0.024, 64]} /></mesh>
      <mesh material={M.brass} position={[0, H / 2, 0]}><cylinderGeometry args={[0.011, 0.011, H, 32]} /></mesh>
      <mesh material={M.brass} position={[0, 0.6, 0]}><torusGeometry args={[0.014, 0.004, 12, 32]} /></mesh>
      <mesh material={M.shade} position={[0, H + 0.08, 0]}><cylinderGeometry args={[0.19, 0.21, 0.3, 72, 1, true]} /></mesh>
      <mesh material={M.bulb} position={[0, H + 0.06, 0]} userData={{ noShadow: true }}><sphereGeometry args={[0.04, 24, 16]} /></mesh>
      <pointLight position={[0, H + 0.02, 0]} intensity={1.6} distance={3.2} decay={2} color="#FFC688" />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.003, 0], 0.5, 0.5, 0, 0.6)} />
    </group>
  );
};
