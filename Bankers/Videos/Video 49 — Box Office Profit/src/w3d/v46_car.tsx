// @ts-nocheck
// ★ V46 story rebuild, builder V — A RED TESLA MODEL S ON A WET STREET AT NIGHT (station CAR). Started from d45_car's profile method and
//   reshaped toward the Model S: real size (4.97 × 1.96 × 1.445 m, wheelbase 2.96 m), the smooth body-colour nose with NO grille, the
//   chrome "T" badge on the nose, the low black intake, slim swept headlamps with their LED strips lit, the long black glass roof, the
//   chrome window line, flush door handles, aero wheels, the fastback and the little ducktail. The body is the extruded side profile,
//   then bent in plan (a rounded nose, tapered tail) and given tumblehome, so it reads as a car body, not a slab.
//   The street: wet asphalt (the "mirror world" under a part-transparent road: the car, the shopfronts and the street lamp reflected,
//   strongest in the puddles), a kerb and pavement, shopfronts and lit windows beyond, one warm street lamp — real things only.
//   Local frame: the car's wheelbase centre on the ground at [0, 0, 0], its nose toward +x; the kerb along z −2.3.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox } from "./mx";
import { ENV_MATS } from "./v46_cash";
import { asphaltTex, puddleTex, facadeTex, teslaT } from "./v46_tex2";

export const CAR = { L: 4.97, W: 1.96, WB: 1.48, WR: 0.352 };
const HW = 0.98;
// plan and section shaping (z multiplier at x, y)
const tz = (x, y) => {
  let k = 1;
  if (x > 1.75) k *= 1 - 0.3 * Math.pow((x - 1.75) / 0.72, 2);
  if (x < -1.95) k *= 1 - 0.12 * Math.pow((-1.95 - x) / 0.62, 2);
  if (y > 0.8) k *= 1 - 0.07 * Math.min(1, (y - 0.8) / 0.2);
  return k;
};
// the nose's centre-line curve (also used to seat the badge and the intake)
const NOSE = [[2.02, 0.79], [2.26, 0.715], [2.39, 0.64], [2.45, 0.54], [2.465, 0.44], [2.43, 0.33], [2.32, 0.22]].map(([x, y]) => new THREE.Vector2(x, y));
const noseCurve = new THREE.SplineCurve(NOSE);
const warp = (g, sideZ = HW, plan = true) => {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let nx = x;
    if (plan && x > 1.6) nx = x - 0.09 * Math.pow(z / sideZ, 2) * Math.min(1, (x - 1.6) / 0.6);   // the nose rounds back toward its corners
    if (plan && x < -2.1) nx = x + 0.07 * Math.pow(z / sideZ, 2) * Math.min(1, (-2.1 - x) / 0.4);
    p.setXYZ(i, nx, y, z * tz(x, y));
  }
  p.needsUpdate = true; g.computeVertexNormals();
  return g;
};
let _g = null;
const geo = () => {
  if (_g) return _g;
  const { WB, WR } = CAR;
  const b = new THREE.Shape();
  b.moveTo(-2.44, 0.24);
  b.splineThru([[-2.53, 0.34], [-2.555, 0.55], [-2.54, 0.8], [-2.5, 0.93], [-2.45, 0.985]].map(([x, y]) => new THREE.Vector2(x, y)));
  b.splineThru([[-2.1, 0.975], [-1.0, 0.965], [0.2, 0.955], [1.0, 0.925], [1.6, 0.86], [2.02, 0.79]].map(([x, y]) => new THREE.Vector2(x, y)));
  b.splineThru(NOSE.slice(1));
  b.lineTo(WB + 0.43, 0.2); b.absarc(WB, 0.33, 0.43, -0.3, Math.PI + 0.3, false);
  b.lineTo(-WB + 0.43, 0.19); b.absarc(-WB, 0.33, 0.43, -0.3, Math.PI + 0.3, false);
  b.lineTo(-2.44, 0.24);
  const bt = 0.21, bs = 0.12;
  const body = warp(new THREE.ExtrudeGeometry(b, { depth: CAR.W - 2 * bt, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelOffset: -bs, bevelSegments: 8, curveSegments: 40 }).translate(0, 0, -(CAR.W - 2 * bt) / 2));
  // the glasshouse (all black glass on a Model S): screen, the long glass roof, the fastback to the ducktail
  const c = new THREE.Shape();
  c.moveTo(0.98, 0.9);
  c.splineThru([[0.62, 1.12], [0.2, 1.36], [-0.3, 1.445], [-0.95, 1.415], [-1.6, 1.27], [-2.2, 1.0]].map(([x, y]) => new THREE.Vector2(x, y)));
  c.lineTo(-2.2, 0.9); c.lineTo(0.98, 0.9);
  const cw = 1.6, ct = 0.2, cs = 0.11;
  const cabin = new THREE.ExtrudeGeometry(c, { depth: cw - 2 * ct, bevelEnabled: true, bevelThickness: ct, bevelSize: cs, bevelOffset: -cs, bevelSegments: 8, curveSegments: 40 }).translate(0, 0, -(cw - 2 * ct) / 2);
  { const p = cabin.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); let k = 1 - 0.2 * Math.max(0, Math.min(1, (y - 0.95) / 0.5)); if (x > 0.5) k *= 1 - 0.08 * ((x - 0.5) / 0.5); if (x < -1.6) k *= 1 - 0.1 * ((-1.6 - x) / 0.6); p.setZ(i, p.getZ(i) * k); } p.needsUpdate = true; cabin.computeVertexNormals(); }
  // a wheel: the tyre (a lathe, rounded shoulders), the aero disc, its five raised fins, the hub cap
  const tp = [[0.24, -0.122], [0.31, -0.126], [WR - 0.02, -0.112], [WR, -0.075], [WR, 0.075], [WR - 0.02, 0.112], [0.31, 0.126], [0.24, 0.122]].map(([r, y]) => new THREE.Vector2(r, y));
  const tyre = new THREE.LatheGeometry(tp, 64); tyre.rotateX(Math.PI / 2);
  const disc = new THREE.CylinderGeometry(0.242, 0.242, 0.03, 64); disc.rotateX(Math.PI / 2);
  const lip = new THREE.TorusGeometry(0.236, 0.012, 10, 64);
  const fin = new THREE.BoxGeometry(0.16, 0.05, 0.012); fin.translate(0.13, 0, 0);
  const cap = new THREE.CylinderGeometry(0.05, 0.055, 0.02, 32); cap.rotateX(Math.PI / 2);
  return (_g = { body, cabin, tyre, disc, lip, fin, cap });
};
// a point on the nose's centre line where it passes height y (searching the curve), and its outward normal
const nosePoint = (y) => {
  let best = 0, bd = 9;
  for (let i = 0; i <= 400; i++) { const p = noseCurve.getPoint(i / 400); const d = Math.abs(p.y - y); if (d < bd) { bd = d; best = i / 400; } }
  const p = noseCurve.getPoint(best), t = noseCurve.getTangent(best);
  return { p, n: new THREE.Vector2(-t.y, t.x) };
};

// seat a decal on the body: cast a ray, build a matrix whose z is the surface normal and whose x follows `along`
const seat = (mesh, o, d, along, lift = 0.004) => {
  const rc = new THREE.Raycaster(new THREE.Vector3(...o), new THREE.Vector3(...d).normalize());
  const hit = rc.intersectObject(mesh, false)[0];
  if (!hit) return new THREE.Matrix4().makeTranslation(0, -50, 0);
  const n = hit.face.normal.clone().normalize();
  const a = new THREE.Vector3(...along); a.sub(n.clone().multiplyScalar(a.dot(n))).normalize();
  const b = n.clone().cross(a);
  const m = new THREE.Matrix4().makeBasis(a, b, n);
  m.setPosition(hit.point.clone().add(n.multiplyScalar(lift)));
  return m;
};
const decals = (body) => {
  const mesh = new THREE.Mesh(body, new THREE.MeshBasicMaterial()); mesh.updateMatrixWorld(true);
  // each headlamp: a ribbon laid ON the body along a path of ray hits (the dark lens), and a thin lit LED line along its lower edge
  const ribbon = (sgn, w, lift, shift) => {
    const P = [], Q = [];
    for (let k = 0; k <= 14; k++) {
      const u = k / 14, x = 2.37 - u * 0.4, z = sgn * (0.42 + u * 0.4);
      const rc = new THREE.Raycaster(new THREE.Vector3(x + 0.5, 1.15, z), new THREE.Vector3(-0.5, -0.75, 0).normalize());
      const hit = rc.intersectObject(mesh, false)[0]; if (!hit) continue;
      P.push(hit.point.clone()); Q.push(hit.face.normal.clone().normalize());
    }
    const pos = [], idx = [];
    P.forEach((p, i) => {
      const t = (i < P.length - 1 ? P[i + 1].clone().sub(p) : p.clone().sub(P[i - 1])).normalize();
      let bn = Q[i].clone().cross(t).normalize(); if (bn.y < 0) bn.negate();
      const c0 = p.clone().add(Q[i].clone().multiplyScalar(lift)).add(bn.clone().multiplyScalar(shift));
      pos.push(...c0.clone().add(bn.clone().multiplyScalar(w / 2)).toArray(), ...c0.clone().add(bn.clone().multiplyScalar(-w / 2)).toArray());
      if (i) { const q = 2 * i; idx.push(q - 2, q - 1, q, q - 1, q + 1, q); }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  };
  const lamps = [1, -1].map((sg) => ({ lens: ribbon(sg, 0.07, 0.004, 0.01), drl: ribbon(sg, 0.011, 0.0065, -0.012) }));
  return {
    badge: seat(mesh, [3.0, 0.7, 0], [-1, -0.2, 0], [0, 0, -1], 0.004),
    intake: [-0.21, 0, 0.21].map((z) => seat(mesh, [3.0, 0.355, z], [-1, 0, 0], [0, 0, -1], 0.004)),
    lamps,
  };
};
let MM = null;
const mats = () => {
  if (MM) return MM;
  MM = {
    paint: new THREE.MeshPhysicalMaterial({ color: "#A0101A", metalness: 0.35, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.035, envMapIntensity: 0.9 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#05080E", metalness: 0.4, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.0 }),
    tyre: new THREE.MeshStandardMaterial({ color: "#0D0F13", roughness: 0.85, envMapIntensity: 0.2 }),
    wheel: new THREE.MeshStandardMaterial({ color: "#3A4048", roughness: 0.32, metalness: 0.85, envMapIntensity: 0.7 }),
    wheelHi: new THREE.MeshStandardMaterial({ color: "#B9C1CB", roughness: 0.22, metalness: 0.95, envMapIntensity: 0.8 }),
    dark: new THREE.MeshStandardMaterial({ color: "#07090D", roughness: 0.55, metalness: 0.2, envMapIntensity: 0.3 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#DCE3EC", roughness: 0.12, metalness: 1, envMapIntensity: 1 }),
    lens: new THREE.MeshPhysicalMaterial({ color: "#0B111A", metalness: 0.5, roughness: 0.06, clearcoat: 1, envMapIntensity: 1 }),
    drl: new THREE.MeshBasicMaterial({ color: "#F2F7FF", toneMapped: false }),
    drl2: new THREE.MeshBasicMaterial({ color: "#F2F7FF", toneMapped: false, side: THREE.DoubleSide }),
    lens2: new THREE.MeshPhysicalMaterial({ color: "#0B111A", metalness: 0.5, roughness: 0.06, clearcoat: 1, envMapIntensity: 1, side: THREE.DoubleSide }),
    seam: new THREE.MeshStandardMaterial({ color: "#2A0508", roughness: 0.6 }),
    badge: new THREE.MeshStandardMaterial({ map: teslaT(), alphaTest: 0.5, metalness: 1, roughness: 0.14, color: "#FFFFFF", envMapIntensity: 1.2 }),
  };
  for (const m of Object.values(MM)) if (!m.isMeshBasicMaterial) ENV_MATS.add(m);
  return MM;
};

export const ModelS = ({ mirror = false }) => {
  const g = geo(), M = mats(), { WB, WR } = CAR;
  const dec = useMemo(() => decals(g.body), []);
  const side = (x, y) => HW * tz(x, y);
  return (
    <group>
      <mesh geometry={g.body} material={M.paint} />
      <mesh geometry={g.cabin} material={M.glass} />
      {/* the wheel wells' dark liners and the floor pan */}
      <mesh material={M.dark} position={[0, 0.45, 0]}><boxGeometry args={[4.1, 0.5, CAR.W - 0.5]} /></mesh>
      {/* the chrome window line along each side, at the belt */}
      {[1, -1].map((s) => <mesh key={"wl" + s} material={M.chrome} position={[-0.6, 0.985, s * 0.79]} rotation={[0, 0, 0.012]}><boxGeometry args={[2.95, 0.014, 0.012]} /></mesh>)}
      {/* door shut lines and the flush handles (on the flat of the doors) */}
      {[1, -1].map((s) => [0.9, -0.28, -1.5].map((x, i) => <mesh key={s + "d" + i} material={M.seam} position={[x, 0.56, s * (side(x, 0.56) + 0.0015)]}><boxGeometry args={[0.008, 0.5, 0.004]} /></mesh>))}
      {[1, -1].map((s) => [0.58, -0.62].map((x, i) => <mesh key={s + "h" + i} material={M.chrome} position={[x, 0.79, s * (side(x, 0.79) + 0.002)]}><boxGeometry args={[0.24, 0.026, 0.004]} /></mesh>))}
      {/* the nose: the badge on the centre line, the low black intake, the swept headlamps with their lit LED strips — each seated
          on the body's real surface (found by a ray at build time), 3–5 mm proud along its normal */}
      <group matrixAutoUpdate={false} matrix={dec.badge}><mesh material={M.badge}><planeGeometry args={[0.105, 0.105]} /></mesh></group>
      {dec.intake.map((m, i) => <group key={"it" + i} matrixAutoUpdate={false} matrix={m}><mesh material={M.dark} geometry={bevelBox(0.215, 0.095, 0.01, 0.004)} /></group>)}
      {dec.lamps.map((l, i) => (
        <group key={"hl" + i}>
          <mesh geometry={l.lens} material={M.lens2} />
          <mesh geometry={l.drl} material={M.drl2} />
        </group>
      ))}
      {/* the mirrors on their black stalks */}
      {[1, -1].map((s) => (
        <group key={"mi" + s} position={[0.78, 1.04, s * 0.92]}>
          <mesh material={M.paint} scale={[1, 0.62, 1.5]}><sphereGeometry args={[0.075, 24, 16]} /></mesh>
          <mesh material={M.dark} position={[0.03, -0.035, -s * 0.09]} rotation={[s * 0.45, 0, 0]}><boxGeometry args={[0.06, 0.025, 0.14]} /></mesh>
        </group>
      ))}
      {/* the wheels (front pair turned a little toward the kerb, as a parked car) */}
      {[[WB, 1], [WB, -1], [-WB, 1], [-WB, -1]].map(([x, s], i) => (
        <group key={i} position={[x, WR, s * (HW - 0.15)]} rotation={[0, (s > 0 ? 0 : Math.PI) + (x > 0 ? -0.12 : 0), 0]}>
          <mesh geometry={g.tyre} material={M.tyre} />
          <mesh geometry={g.disc} material={M.wheel} position={[0, 0, 0.085]} />
          <mesh geometry={g.lip} material={M.wheelHi} position={[0, 0, 0.1]} />
          {[0, 1, 2, 3, 4].map((q) => <mesh key={q} geometry={g.fin} material={M.wheelHi} position={[0, 0, 0.106]} rotation={[0, 0, (q * 2 * Math.PI) / 5 + 0.4]} />)}
          <mesh geometry={g.cap} material={M.dark} position={[0, 0, 0.11]} />
        </group>
      ))}
    </group>
  );
};

// ── the street ──────────────────────────────────────────────────────────────────────────────────────────────────────────
let SM = null;
const smats = () => {
  if (SM) return SM;
  const rep = (t, r) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(r[0], r[1]); c.needsUpdate = true; return c; };
  SM = {
    road: new THREE.MeshStandardMaterial({ map: rep(asphaltTex(), [10, 6]), alphaMap: rep(puddleTex(), [5, 3]), transparent: true, opacity: 0.93, roughness: 0.22, metalness: 0.2, envMapIntensity: 0.45, depthWrite: true }),
    kerb: new THREE.MeshStandardMaterial({ color: "#5A6576", roughness: 0.6, envMapIntensity: 0.3 }),
    pave: new THREE.MeshStandardMaterial({ map: rep(asphaltTex(), [8, 1.2]), color: "#7D8796", roughness: 0.35, metalness: 0.1, envMapIntensity: 0.4 }),
    facade: new THREE.MeshStandardMaterial({ map: facadeTex(), emissiveMap: facadeTex(), emissive: "#FFFFFF", emissiveIntensity: 0.85, roughness: 0.7, envMapIntensity: 0.2 }),
    pole: new THREE.MeshStandardMaterial({ color: "#141C28", roughness: 0.5, metalness: 0.6, envMapIntensity: 0.4 }),
    lamp: new THREE.MeshBasicMaterial({ color: "#FFD8A0", toneMapped: false }),
    line: new THREE.MeshStandardMaterial({ color: "#C9CED6", roughness: 0.4, envMapIntensity: 0.3 }),
  };
  for (const m of Object.values(SM)) if (!m.isMeshBasicMaterial) ENV_MATS.add(m);
  return SM;
};
const KERB_Z = -2.3;
const StreetLamp = ({ x, z }) => {
  const S = smats();
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.15 + 2.6, 0]} material={S.pole}><cylinderGeometry args={[0.06, 0.08, 5.2, 24]} /></mesh>
      <mesh position={[0, 5.3, 0.55]} rotation={[Math.PI / 2, 0, 0]} material={S.pole}><cylinderGeometry args={[0.035, 0.035, 1.1, 16]} /></mesh>
      <mesh position={[0, 5.28, 1.1]} material={S.pole} geometry={bevelBox(0.26, 0.09, 0.5, 0.02)} />
      <mesh position={[0, 5.225, 1.1]} material={S.lamp}><boxGeometry args={[0.2, 0.01, 0.42]} /></mesh>
    </group>
  );
};
/** the things on the street that the wet road mirrors */
const Upper = ({ mirror }) => {
  const S = smats();
  return (
    <group>
      <ModelS mirror={mirror} />
      <mesh position={[-2, 6, -7.6]} material={S.facade}><planeGeometry args={[24, 12]} /></mesh>
      <StreetLamp x={-1.6} z={KERB_Z - 0.5} />
      <StreetLamp x={-17} z={KERB_Z - 0.5} />
    </group>
  );
};
const markNoShadow = (o) => { if (o) o.traverse((q) => { if (q.isMesh) { q.userData.noShadow = true; q.castShadow = false; q.receiveShadow = false; } }); };
export const Street = () => {
  const S = smats();
  return (
    <group>
      <Upper />
      {/* the mirror world under the wet road (y flipped): the car, the shopfronts, the lamps */}
      <group scale={[1, -1, 1]} ref={markNoShadow}><Upper mirror /></group>
      {/* the road (part-transparent: the reflection shows through, most in the standing water) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]} material={S.road} ref={(o) => { if (o) { o.receiveShadow = true; o.userData.noShadow = true; } }}><planeGeometry args={[40, 24]} /></mesh>
      {/* a dashed centre line far out in the road */}
      {[-14, -9, -4, 1, 6, 11].map((x) => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.004, 4.6]} material={S.line}><planeGeometry args={[3, 0.12]} /></mesh>)}
      {/* the kerb and the pavement up to the shopfronts */}
      <mesh geometry={bevelBox(40, 0.15, 0.22, 0.02)} material={S.kerb} position={[0, 0.075, KERB_Z - 0.11]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.151, (KERB_Z - 0.22 - 7.6) / 2]} material={S.pave}><planeGeometry args={[40, 7.6 + KERB_Z - 0.22 + 0.0001]} /></mesh>
      {/* the light: the street lamp's warm pool, the shopfronts' spill */}
      <pointLight position={[-1.6, 5.1, KERB_Z + 0.6]} color="#FFC98A" intensity={22} distance={14} decay={2} />
      <pointLight position={[-4, 1.8, -6.6]} color="#FFD7A8" intensity={5} distance={9} decay={2} />
    </group>
  );
};
