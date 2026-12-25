import { makeCastle } from "../src/w3d/d50_castle";
import * as THREE from "three";
const t0 = Date.now(), b = makeCastle(); console.log("ms", Date.now() - t0, "tri", Math.round(b.tri));
b.merged.forEach((q) => { q.g.computeBoundingBox(); let bad = 0; const p = q.g.attributes.position.array, n = q.g.attributes.normal.array; for (const v of p) if (!isFinite(v)) bad++; for (const v of n) if (!isFinite(v)) bad++; console.log(q.mat, Math.round(q.g.index.count / 3), "bad", bad, q.g.boundingBox.min.toArray().map((x) => x.toFixed(1)).join(), q.g.boundingBox.max.toArray().map((x) => x.toFixed(1)).join()); });
b.inst.forEach((q) => console.log("  inst", q.mat, q.m.length, "×", Math.round(q.g.index.count / 3), "=", Math.round(q.m.length * q.g.index.count / 3)));
import { makeBridge, makeBank, beds, trees, flowerG, stemG } from "../src/w3d/d50_park";
let sum = b.tri; const c = (n, x) => { sum += x; console.log(n, Math.round(x)); };
c("bridge", makeBridge().tri); c("bank", makeBank().tri); const B = beds(), T = trees(); c("flowers", B.fl.length * (flowerG().index.count + stemG().index.count) / 3); c("greens", T.cyp.length * 1040 + T.ball.length * 760 + T.hed.length * 840); c("film", 460 * 8 * 2); console.log("ALL without guests", Math.round(sum)); process.exit(0);
