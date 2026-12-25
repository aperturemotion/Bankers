import { build } from "esbuild"; import fs from "fs";
const r = await build({ stdin: { contents: 'import {WIN} from "./src/w3d/windows"; import {WORDS} from "./src/w3d/take"; const W=WIN(); for (const k in W){ const w=W[k]; console.log(k.padEnd(11), w.start+"-"+w.end, ((w.end-w.start)/30).toFixed(1)+"s", WORDS.filter(o=>o.at>=w.start&&o.at<w.end).map(o=>o.t+"@"+o.at).join(" ")); }', resolveDir: process.cwd(), loader: "ts" }, bundle: true, write: false, format: "esm" });
fs.writeFileSync("/dev/shm/_winlist.mjs", r.outputFiles[0].text); await import("/dev/shm/_winlist.mjs?" + Date.now());
