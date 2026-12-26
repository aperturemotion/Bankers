// V49 builder E (round 3) — runs one of the booth's offline scripts in Node: node scratchpad/e50_run.mjs <script.ts> [args…]  (its export run(root, args) is called)
import fs from "fs"; import { createRequire } from "module"; import path from "path";
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."), req = createRequire(fs.realpathSync(R + "/node_modules") + "/x.js"), es = req("esbuild"), [name, ...args] = process.argv.slice(2);
globalThis.ProgressEvent = class {}; globalThis.window = globalThis; globalThis.self = globalThis;
globalThis.document = { createElementNS: () => { const l = {}; return { addEventListener: (n, f) => { l[n] = f; }, removeEventListener() {}, set src(v) { setTimeout(() => l.load && l.load.call(this, {}), 0); }, get src() { return ""; }, width: 1, height: 1 }; } };
globalThis.Request = class { constructor(u) { this.url = u; } }; globalThis.fetch = async (r) => { const u = typeof r === "string" ? r : r.url; return new Response(fs.readFileSync(u), { status: 200 }); };
const out = `${R}/out/${name.replace(/\W/g, "_")}.mjs`; fs.mkdirSync(R + "/out", { recursive: true });
await es.build({ entryPoints: [`${R}/scratchpad/${name}`], bundle: true, format: "esm", platform: "node", outfile: out, external: ["fs", "path", "child_process"], nodePaths: [R + "/node_modules"], logLevel: "error" });
const m = await import(out); await m.run(R, args);
