// @ts-nocheck
import { AIR, airPos } from "../src/w3d/f50_towers";
import { poseAt, onScreen, TW, t0, END } from "../src/w3d/f50_lay";
const L = AIR(); console.log("tickets kept", L.length, "of 58");
for (const f of [1231, 1236, 1245, 1258, 1275, 1290, 1312, 1330, 1375, 1400, 1441, 1470]) { const k = poseAt(f); const v = L.filter((o) => f >= o.at && f < o.at + o.fl).map((o) => { const q = onScreen(k, airPos(o, (f - o.at) / o.fl)); return [Math.round(q[0]), Math.round(q[1]), Math.round(TW * q[3])]; }).filter((q) => q[0] > -100 && q[0] < 1180 && q[1] > -100 && q[1] < 1900); console.log(f, v.length, JSON.stringify(v)); }
process.exit(0);
