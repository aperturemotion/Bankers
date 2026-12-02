import { appleAt, HOOK_DEBUG } from "../src/w3d/st_hook";
const out = [];
for (let f = 50; f <= 270; f += 2) { const a = appleAt(f); out.push([f, ...a.p.map((v) => +v.toFixed(3))]); }
console.log(JSON.stringify({ dbg: HOOK_DEBUG(), path: out }));
