// node scratchpad/b50_bake_run.mjs            bakes everything into public/b50_walk + src/w3d/b50_data.ts
// node scratchpad/b50_bake_run.mjs A B        only prints the numbers of these variants
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url"; import { createRequire } from "module";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), req = createRequire(fs.realpathSync(R + "/node_modules") + "/x.js"), es = req("esbuild");
globalThis.ProgressEvent = class {};
globalThis.window = globalThis; globalThis.self = globalThis; globalThis.document = { createElementNS: () => { const l = {}; return { addEventListener: (n, f) => { l[n] = f; }, removeEventListener() {}, set src(v) { setTimeout(() => l.load && l.load.call(this, {}), 0); }, get src() { return ""; }, width: 1, height: 1 }; } };
globalThis.Request = class { constructor(u) { this.url = u; } }; globalThis.fetch = async (r) => { const u = typeof r === "string" ? r : r.url; return new Response(fs.readFileSync(u), { status: 200 }); };
fs.mkdirSync(R + "/public/b50_walk", { recursive: true }); fs.mkdirSync(R + "/out", { recursive: true });
await es.build({ entryPoints: [R + "/scratchpad/b50_bake.ts"], bundle: true, format: "esm", platform: "node", outfile: R + "/out/b50_bake_b.mjs", external: ["fs"], nodePaths: [R + "/node_modules"], logLevel: "error" });
const m = await import(R + "/out/b50_bake_b.mjs"), k = process.argv.slice(2); await m.run("/home/user/bankers/Bankers/Resources/people/models/", R, k.length ? k : null);
