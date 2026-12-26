// node scratchpad/a52_bake_run.mjs   bakes the packed theater's audience into public/a52_people (motions: Rocketbox clips in /home/user/rb_seat)
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url"; import { createRequire } from "module";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), req = createRequire(fs.realpathSync(R + "/node_modules") + "/x.js"), es = req("esbuild");
globalThis.ProgressEvent = class {};
globalThis.window = globalThis; globalThis.self = globalThis; globalThis.document = { createElementNS: () => { const l = {}; return { addEventListener: (n, f) => { l[n] = f; }, removeEventListener() {}, set src(v) { setTimeout(() => l.load && l.load.call(this, {}), 0); }, get src() { return ""; }, width: 1, height: 1 }; } };
globalThis.Request = class { constructor(u) { this.url = u; } }; globalThis.fetch = async (r) => { const u = typeof r === "string" ? r : r.url; return new Response(fs.readFileSync(u), { status: 200 }); };
fs.mkdirSync(R + "/public/a52_people", { recursive: true }); fs.mkdirSync(R + "/out", { recursive: true });
await es.build({ entryPoints: [R + "/scratchpad/a52_bake.ts"], bundle: true, format: "esm", platform: "node", outfile: R + "/out/a52_bake_b.mjs", external: ["fs"], nodePaths: [R + "/node_modules"], logLevel: "error" });
const m = await import(R + "/out/a52_bake_b.mjs"), k = process.argv.slice(2); await m.run("/home/user/bankers/Bankers/Resources/people/models/", R);
