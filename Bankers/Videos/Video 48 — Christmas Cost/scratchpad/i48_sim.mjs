// ★ V48 hook "the cracking ice": the break, solved ONCE offline (Rapier rigid bodies + water: buoyancy, drag) from the sag's own pose at the release frame R, then
//   baked to src/w3d/i48_fall.ts (one pose per film frame), so every render process and the Studio draw exactly the same break.
//   npx esbuild scratchpad/i48_entry.ts --bundle --platform=node --format=cjs --outfile=<tmp>/i48_entry.cjs && node <tmp>/i48_entry.cjs > <tmp>/i48_lay.json
//   node scratchpad/i48_sim.mjs <node_modules with @dimforge/rapier3d-compat> <tmp>/i48_lay.json
import fs from "fs"; import { createRequire } from "module";
const req = createRequire(process.argv[2] + "/x.js"), R3 = req("@dimforge/rapier3d-compat"); await R3.init();
const d = JSON.parse(fs.readFileSync(process.argv[3])), { cells, live, GIFTS, T, HT, LEVEL } = d, N = T.cut - T.R + 9, SUB = 12, dt = 1 / 30 / SUB, G = 9.81;
const E = (k, v) => +(process.env[k] ?? v), rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const w = new R3.World({ x: 0, y: -G, z: 0 }); w.timestep = dt; w.integrationParameters.numSolverIterations = 10;
const qe = (rx, ry, rz) => { const c = Math.cos, s = Math.sin, a = rx / 2, b = ry / 2, e = rz / 2; const qy = [0, s(b), 0, c(b)], qx = [s(a), 0, 0, c(a)], qz = [0, 0, s(e), c(e)], m = (p, q) => [p[3] * q[0] + p[0] * q[3] + p[1] * q[2] - p[2] * q[1], p[3] * q[1] - p[0] * q[2] + p[1] * q[3] + p[2] * q[0], p[3] * q[2] + p[0] * q[1] - p[1] * q[0] + p[2] * q[3], p[3] * q[3] - p[0] * q[0] - p[1] * q[1] - p[2] * q[2]]; return m(m(qx, qz), qy); };   // tilt, then the box's own turn
const rot = (q, v) => { const [x, y, z, s] = q, [a, b, c] = v, tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); return [a + s * tx + y * tz - z * ty, b + s * ty + z * tx - x * tz, c + s * tz + x * ty - y * tx]; };
const B = [];
const body = (o) => { const [p0, p1] = o.pose, q = qe(p1.rx, o.yaw ?? 0, p1.rz), up = rot(q, [0, o.hy, 0]); const c = o.plate ? [o.c[0], p1.y + HT / 2, o.c[1]] : [o.c[0] + up[0], HT + p1.y + up[1] + 0.001, o.c[1] + up[2]];
  const rb = w.createRigidBody(R3.RigidBodyDesc.dynamic().setTranslation(...c).setRotation({ x: q[0], y: q[1], z: q[2], w: q[3] }).setCcdEnabled(true).setDominanceGroup(o.kase ? 20 : 0)); const cd = o.col.setFriction(0.12).setRestitution(0.05); const vol0 = o.vol; cd.setMass(o.vol * 1000 * o.rho); if (o.id === 0) cd.setCollisionGroups(0x00020009); else if (o.kase) cd.setCollisionGroups(0x00040009); else cd.setCollisionGroups(o.plate ? 0x0001ffff : 0x0008ffff);   // the tag's own block slips past the big present
  w.createCollider(cd, rb);
  rb.setLinvel({ x: o.v[0], y: o.v[1], z: o.v[2] }, true); rb.setAngvel({ x: o.w[0], y: o.w[1], z: o.w[2] }, true); B.push({ rb, ...o, m: o.vol * 1000 * o.rho, vol: vol0 }); };
// the pieces of ice: those under a load are driven down first, the others get a small push outwards
for (const i of live) { const c = cells[i], [x, z] = c.c, pts = []; for (const p of c.V) for (const y of [-HT / 2 + 0.004, HT / 2 - 0.004]) pts.push((p.x - x) * 0.965, y, (p.z - z) * 0.965);
  const near = Math.exp(-((x * x + (z - 0.36) ** 2) / 0.22)), heap = Math.exp(-((x * x) / 0.7 + (z + 1.2) ** 2 / 0.9)); const r = Math.hypot(x, z + 0.4) + 0.2;
  body({ id: i, plate: true, c: c.c, pose: c.pose, col: R3.ColliderDesc.convexHull(new Float32Array(pts)), vol: c.area * HT * 0.93, rho: 0.9, hy: HT / 2, A: c.area, v: [0.25 * x / r + 0.2 * (rnd(i * 3) - 0.5), -E("VI", 2.5) * near - E("VH", 5) * heap - 0.25 * rnd(i * 5), 0.25 * (z + 0.4) / r], w: [2.2 * (rnd(i * 7) - 0.5) + 1.2 * z * near, 0.8 * (rnd(i * 9) - 0.5), 2.2 * (rnd(i * 11) - 0.5) - 1.6 * x], drag: 1.3 }); if (i === 0) { B[B.length - 1].calm = true; B[B.length - 1].rb.setAngvel({ x: 0.5, y: 0.12, z: -0.35 }, true); B[B.length - 1].rb.setLinvel({ x: -0.25, y: -E("V0", 2.2), z: -0.35 }, true); } }
// rev 3: they drown: a little heavier than water, each its own weight, so they go under, slow down and keep sinking at their own pace
GIFTS.forEach((g, i) => g.hero
  ? body({ id: "g" + i, c: [g.x, g.z], yaw: g.yaw, pose: d.g[i], col: R3.ColliderDesc.roundCuboid(g.w / 2 - 0.012, g.h / 2 - 0.012, g.d / 2 - 0.012, 0.012), vol: g.w * g.h * g.d, rho: E("RH", 1.03), hy: g.h / 2, A: g.w * g.d, v: [E("VHX", -0.05), -E("VH0", 1.55), E("VHZ", 0.0)], w: [E("WX", 1.75), E("WY", 0.5), E("WZ", -0.30)], drag: E("DH", 1.0), kase: true })
  : body({ id: "g" + i, c: [g.x, g.z], yaw: g.yaw, pose: d.g[i], col: R3.ColliderDesc.roundCuboid(g.w / 2 - 0.01, g.h / 2 - 0.01, g.d / 2 - 0.01, 0.01), vol: g.w * g.h * g.d, rho: E("RG", 1.02) + E("RS", 0.14) * rnd(i * 17 + 2), hy: g.h / 2, A: g.w * g.d, gift: true, v: [0.5 * (rnd(i * 3) - 0.5), -E("VG", 2.0) - 0.8 * rnd(i * 5), 0.35 * (rnd(i * 13) - 0.3)], w: [2.4 * (rnd(i * 7) - 0.5), 1.4 * (rnd(i * 9) - 0.5), 2.4 * (rnd(i * 11) - 0.5)], drag: E("DG", 1.0) }));
// the rest of the lake's plate stays; the diver's place is kept clear
for (const c of cells) if (!c.live) { const [x, z] = c.c, pts = []; for (const p of c.V) for (const y of [0, HT]) pts.push((p.x - x) * 0.985, y, (p.z - z) * 0.985); const rb = w.createRigidBody(R3.RigidBodyDesc.fixed().setTranslation(x, 0, z)); w.createCollider(R3.ColliderDesc.convexHull(new Float32Array(pts)).setFriction(0.1), rb); }
{ const rb = w.createRigidBody(R3.RigidBodyDesc.fixed().setTranslation(0, -1.9, 1.95)); w.createCollider(R3.ColliderDesc.capsule(1.0, 0.62).setFriction(0.02), rb); }
const out = [], snap = () => out.push(B.flatMap(({ rb }) => { const p = rb.translation(), q = rb.rotation(); return [p.x, p.y, p.z, q.x, q.y, q.z, q.w]; }));
snap(); let t = 0;
for (let f = 1; f <= N; f++) { for (let s = 0; s < SUB; s++) { t += dt; w.step();
    for (const b of B) { const { rb, m, vol, hy, A } = b, p = rb.translation(), v = rb.linvel(), o = rb.angvel(), q = rb.rotation(); const uy = 1 - 2 * (q.x * q.x + q.z * q.z), ext = Math.abs(uy) * hy + (1 - Math.abs(uy)) * Math.sqrt(A) * 0.5; const sub = Math.max(0, Math.min(1, (LEVEL - (p.y - ext)) / (2 * ext)));
      const on = b.gift ? Math.min(1, t / E("TG", 0.6)) ** 2 : 1, am = 1 + 0.5 * sub * (1 / (m / (vol * 1000)));   // added mass: the water that has to move with it
      const Fb = 1000 * vol * G * sub * on; const sp = Math.hypot(v.x, v.y, v.z), kd = 0.5 * 1000 * b.drag * A * sub * sp; const kq = Math.min(kd / (m * am), 0.5 / dt);
      const ay = (Fb - m * G) / (m * am) + G; rb.setLinvel({ x: v.x - kq * v.x * dt, y: v.y + (ay - kq * v.y) * dt, z: v.z - kq * v.z * dt }, true); const kr = Math.min(1, (b.kase ? E("RD", 1.9) : b.calm ? 1.2 : 1.6) * sub * dt); rb.setAngvel({ x: o.x * (1 - kr), y: o.y * (1 - kr), z: o.z * (1 - kr) }, true); 
      // no slab of ice may stand between the lens and the big present: the water it drives aside carries them out to the left and right, and up
      if (b.plate) { const dx = p.x - 0.1, W = E("CW", 0.85), z0 = E("CZ", 0.45); if (p.z > z0 && p.y < -0.12 && Math.abs(dx) < W) { const k = (1 - Math.abs(dx) / W * 0.6) * Math.min(1, (p.z - z0) / 0.15) * Math.min(1, t * 8), u = rb.linvel(); rb.setLinvel({ x: u.x + (dx < 0 ? -1 : 1) * E("CX", 26) * k * dt, y: u.y + E("CY", 5) * k * dt, z: u.z }, true); } } } } snap(); }
const at = (id) => { const i = B.findIndex((b) => b.id === id); return [0, 6, 12, 18, 24, 32, 40, 50, 60, 70, 79].map((f) => out[f].slice(i * 7, i * 7 + 3).map((x) => x.toFixed(2)).join(",")); };
for (const id of ["g10", 0, "g0", "g1", "g2", "g5"]) console.error(id, at(id).join(" | "));
const r4 = (x) => Math.round(x * 1e4) / 1e4;
fs.writeFileSync("src/w3d/i48_fall.ts", `// @ts-nocheck\n// baked by scratchpad/i48_sim.mjs (Rapier + water): per film frame from the release R = ${T.R}: ${live.length} pieces of ice (ORDER), ${GIFTS.length} presents (the last is the big one); 7 numbers each\n// (position of the middle, quaternion)\nexport const FALL_R = ${T.R};\nexport const ORDER = ${JSON.stringify(live)};\nexport const FALL = ${JSON.stringify(out.map((o) => o.map(r4)))};\n`);
