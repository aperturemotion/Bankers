// ★ V48 hook: the tower's fall, solved ONCE offline by a rigid-body engine (Rapier) from the sway's own pose and speed at the release frame, then
//   baked to src/w3d/h48_fall.ts (one pose per film frame), so every render process and the Studio draw exactly the same fall.
//   node scratchpad/h48_fall.mjs <node_modules with @dimforge/rapier3d-compat>   (after: npx esbuild scratchpad/h48_fall_entry.ts … > out/h48_lay.json)
import fs from "fs"; import { createRequire } from "module";
const req = createRequire(process.argv[2] + "/x.js"), R3 = req("@dimforge/rapier3d-compat"); await R3.init();
const d = JSON.parse(fs.readFileSync("out/h48_lay.json")), { BOX, FLOOR, STOOL, T, TAG, a, b, track } = d, N = 62, SUB = 10, dt = 1 / 30 / SUB, RATE = +(process.env.RATE ?? 1.12);
const w = new R3.World({ x: 0, y: -9.81 * RATE * RATE, z: 0 }); w.timestep = dt; w.integrationParameters.numSolverIterations = 12;
const fix = (hx, hy, hz, x, y, z, ry = 0, fr = 0.6) => { const rb = w.createRigidBody(R3.RigidBodyDesc.fixed().setTranslation(x, y, z).setRotation({ x: 0, y: Math.sin(ry / 2), z: 0, w: Math.cos(ry / 2) })); w.createCollider(R3.ColliderDesc.cuboid(hx, hy, hz).setFriction(fr).setRestitution(0.12), rb); return rb; };
fix(6, 0.5, 6, 0, -0.5, 0); fix(6, 3, 0.2, 0, 3, -3.05); fix(STOOL.w / 2, STOOL.y / 2, STOOL.d / 2, 0, STOOL.y / 2, 0, 0, 0.02);
{ const t = w.createRigidBody(R3.RigidBodyDesc.fixed().setTranslation(1.62, 1.2, -1.75)); w.createCollider(R3.ColliderDesc.cone(1.2, 0.85), t); }
const CAM = [0.32, 0.5, 2.95]; { const c = w.createRigidBody(R3.RigidBodyDesc.fixed().setTranslation(...CAM)); w.createCollider(R3.ColliderDesc.capsule(0.35, 0.30).setFriction(0.05).setRestitution(0.1), c); }
const qmul = (p, q) => ({ x: p.w * q.x + p.x * q.w + p.y * q.z - p.z * q.y, y: p.w * q.y - p.x * q.z + p.y * q.w + p.z * q.x, z: p.w * q.z + p.x * q.y - p.y * q.x + p.z * q.w, w: p.w * q.w - p.x * q.x - p.y * q.y - p.z * q.z });
const Q = (q) => ({ x: q[0], y: q[1], z: q[2], w: q[3] }), rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const mk = (p, q, h, dens) => { const rb = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(...p).setRotation(Q(q)).setLinearDamping(0.02).setAngularDamping(0.15).setCcdEnabled(true)); w.createCollider(R3.ColliderDesc.roundCuboid(h[0] - 0.004, h[1] - 0.004, h[2] - 0.004, 0.004).setDensity(dens).setFriction(+(process.env.FR ?? 0.2)).setRestitution(0.16).setActiveEvents(R3.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(60), rb); return rb; };
// the column gives way at the bottom: the stool's paper shim gone, the bottom gifts slide off to the front left while the top goes on to the right
const W0 = +(process.env.W0 ?? 0.5); const kick = (l, y) => { const r = y - STOOL.y; return l === 0 ? [-0.55 * KB, 0, -1.5 * KB] : l === 1 ? [-0.6 * KB, 0.2, -1.7 * KB] : l === 2 ? [0, 0, 0.1] : [(l % 2 ? -0.42 : 0.30) * W0 * r * SP, -0.05, 1.1 * W0 * r]; }; const SP = +(process.env.SP ?? 1); const KB = +(process.env.KB ?? 1);
const boxes = BOX.map((s, i) => { const rb = mk(b[i].p, b[i].q, [s.w / 2, s.h / 2, s.d / 2], 70 + 30 * rnd(i)), k = kick(s.l, s.y);
  const v = [0, 1, 2].map((j) => (b[i].p[j] - a[i].p[j]) * 30 + k[j]); rb.setLinvel({ x: v[0], y: v[1], z: v[2] }, true);
  const dq = qmul(Q(b[i].q), { x: -a[i].q[0], y: -a[i].q[1], z: -a[i].q[2], w: a[i].q[3] }); rb.setAngvel({ x: dq.x * 60 + 0.5 * (rnd(i * 3) - 0.3), y: dq.y * 60 + 0.9 * (rnd(i * 5) - 0.5), z: dq.z * 60 - 0.35 * (rnd(i * 7)) }, true); return rb; });
const floor = FLOOR.map((s, i) => mk(s.p, [0, Math.sin(s.yaw / 2), 0, Math.cos(s.yaw / 2)], [s.w / 2, s.h / 2, s.d / 2], 110));
// the tag: a stiff card on its ribbon (a rope to the top box)
const t0 = track[T.R], t1 = track[T.R - 1], cr = Math.cos(t0.roll), sr = Math.sin(t0.roll), th = TAG.h * 0.415, tc = [t0.e[0] + sr * th, t0.e[1] - cr * th, t0.e[2]];
const tag = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(...tc).setRotation({ x: 0, y: 0, z: Math.sin(t0.roll / 2), w: Math.cos(t0.roll / 2) }).setLinearDamping(0.25).setAngularDamping(0.8).setCcdEnabled(true));
w.createCollider(R3.ColliderDesc.cuboid(TAG.w / 2, TAG.h / 2, 0.006).setDensity(220).setFriction(0.4).setRestitution(0.1), tag); tag.setLinvel({ x: (t0.e[0] - t1.e[0]) * 30, y: 0, z: 0.35 }, true); tag.setAngvel({ x: -0.5, y: 0.7, z: (t0.roll - t1.roll) * 30 }, true);
const topB = BOX[BOX.length - 1]; w.createImpulseJoint(R3.JointData.rope(TAG.len, { x: 0, y: topB.h / 2, z: topB.d / 2 + 0.012 }, { x: 0, y: TAG.h * 0.415, z: 0 }), boxes[boxes.length - 1], tag, true);
const all = [...boxes, ...floor, tag], ev = new R3.EventQueue(true), hits = [], out = [], snap = () => out.push(all.flatMap((r) => { const p = r.translation(), q = r.rotation(); return [p.x, p.y, p.z, q.x, q.y, q.z, q.w]; }));
snap(); for (let f = 1; f <= N; f++) { let F = 0; for (let s = 0; s < SUB; s++) { w.step(ev); ev.drainContactForceEvents((e) => { F = Math.max(F, e.totalForceMagnitude()); }); } hits.push([T.R + f, Math.round(F)]); snap(); }
const clear = boxes.map((r, i) => { let last = 0; out.forEach((o, f) => { const x = o[i * 7], y = o[i * 7 + 1], z = o[i * 7 + 2]; if (Math.abs(x) < 0.45 && z < 0.45 && y > 0.4) last = f; }); return last; });
console.error("rest on/over the stool until R+", clear.join(" ")); console.error("hits", hits.filter((h, i) => h[1] > 250 && h[1] >= (hits[i - 1]?.[1] ?? 0) && h[1] >= (hits[i + 1]?.[1] ?? 0)).map((h) => h.join(":")).join(" "));
const r4 = (x) => Math.round(x * 1e4) / 1e4;
fs.writeFileSync("src/w3d/h48_fall.ts", `// @ts-nocheck\n// baked by scratchpad/h48_fall.mjs (Rapier): per film frame from the release R = ${T.R}, ${BOX.length} tower boxes, ${FLOOR.length} floor boxes, the tag; 7 numbers each (position, quaternion)\nexport const FALL_R = ${T.R};\nexport const FALL = ${JSON.stringify(out.map((o) => o.map(r4)))};\n`);
fs.writeFileSync("out/h48_fall.json", JSON.stringify({ out, d }));
