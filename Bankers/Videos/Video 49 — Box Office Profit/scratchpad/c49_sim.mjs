// ★ V49 builder C — the bills under the BUDGET door, solved once with a rigid-body engine (Rapier) and baked: one pose per frame.
//   node scratchpad/c49_sim.mjs <node_modules with @dimforge/rapier3d-compat>   → src/w3d/c49_bills.ts
import fs from "fs"; import { createRequire } from "module";
const req = createRequire(process.argv[2] + "/x.js"), R3 = req("@dimforge/rapier3d-compat"); await R3.init();
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const W = 0.135, D = 0.075, T = 0.0036;                      // half sizes of an envelope (27 × 15 cm, a few sheets inside)
const FPS = 30, SUB = 8, FR = 126;                            // frames from "Then" on
// launch times (s), speed (m/s), x, yaw: one, one, one … then faster and faster
const L = [[0.02, 2.85, -0.13, 0.12], [0.27, 2.55, 0.11, -0.30], [0.47, 2.2, -0.2, 0.34], [0.64, 2.35, 0.05, -0.14], [0.79, 1.9, 0.2, 0.46]];
for (let t = 0.91, i = 0, dt = 0.1; t < 2.4; t += dt, i++, dt = Math.max(0.032, dt * 0.92)) L.push([t, 0.8 + 1.45 * rnd(i * 3 + 2), (rnd(i * 7 + 1) - 0.5) * 0.46, (rnd(i * 5 + 3) - 0.5) * 1.1]);
const w = new R3.World({ x: 0, y: -9.81, z: 0 }); w.timestep = 1 / (FPS * SUB); w.integrationParameters.numSolverIterations = 12;
const fix = (x, y, z, hx, hy, hz, fr = 0.5) => w.createCollider(R3.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z).setFriction(fr).setRestitution(0));
fix(0, -0.1, 0, 4, 0.1, 4, 0.42);                             // the carpet
fix(0, 1.0 + 0.026, -0.026, 0.6, 1.0, 0.026, 0.1);            // the door above its gap
fix(-0.55, 1, -0.05, 0.1, 1, 0.06); fix(0.55, 1, -0.05, 0.1, 1, 0.06); fix(0.77, 1, 1, 0.05, 1, 2);
const hull = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { for (const s of [-1, 1]) hull.push(sx * W, s * 0.0007, sz * D, sx * (W - 0.02), s * T, sz * (D - 0.014)); }
const B = L.map(([t, v, x, yaw], i) => ({ t, v, x, yaw, b: null }));
const poses = B.map(() => []);
for (let f = 0; f < FR; f++) {
  for (let s = 0; s < SUB; s++) {
    const t = (f + s / SUB) / FPS;
    B.forEach((e, i) => {
      if (!e.b && t >= e.t) { const q = { x: 0, y: Math.sin(e.yaw / 2), z: 0, w: Math.cos(e.yaw / 2) }; e.b = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(e.x, 0.0045 + 0.006 * rnd(i * 11), -0.17).setRotation(q).setLinvel((rnd(i * 13) - 0.5) * 0.35, 0, e.v).setAngvel({ x: 0, y: (rnd(i * 17) - 0.5) * 2.2, z: 0 }).setLinearDamping(0.25).setAngularDamping(1.2).setCcdEnabled(true));
        w.createCollider(R3.ColliderDesc.convexHull(new Float32Array(hull)).setDensity(110).setFriction(0.30).setRestitution(0.02), e.b); }
      if (e.b && !e.free) { const p = e.b.translation(); if (p.z < 0.075) { const u = e.b.linvel(); e.b.setLinvel({ x: u.x, y: Math.min(u.y, 0.25), z: Math.max(u.z, e.v * 0.92) }, true); } else e.free = true; }   // pushed until it is through
      if (e.b) { const u = e.b.linvel(), m = 1.1; if (u.y > m) e.b.setLinvel({ x: u.x, y: m, z: u.z }, true); }
    });
    w.step();
  }
  B.forEach((e, i) => { if (!e.b) { poses[i].push(null); return; } const p = e.b.translation(), q = e.b.rotation(); poses[i].push([p.x, p.y, p.z, q.x, q.y, q.z, q.w]); });
}
// report
B.forEach((e, i) => { const p = poses[i][FR - 1]; console.log(i, e.t.toFixed(2), p.slice(0, 3).map((v) => v.toFixed(3)).join(" "), "up", (1 - 2 * (p[3] ** 2 + p[5] ** 2)).toFixed(2)); });
const q16 = (v) => Math.round(v * 10000);
const out = `// @ts-nocheck\n// baked by scratchpad/c49_sim.mjs (Rapier): ${B.length} envelopes, ${FR} frames from the word "Then"; per envelope [first frame, x y z qx qy qz qw … × 10000]\nexport const BN = ${FR};\nexport const BILLS = ${JSON.stringify(poses.map((a) => { const k = a.findIndex(Boolean); return [k, ...a.slice(k).flatMap((p) => p.map(q16))]; }))};\n`;
fs.writeFileSync("src/w3d/c49_bills.ts", out); console.log(B.length, "envelopes", (out.length / 1024).toFixed(0), "KB");
