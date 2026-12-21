// GPU box: bundle ONCE for all preview workers →  node scratchpad/gpubundle.mjs <outDir>
import { bundle } from "@remotion/bundler"; import path from "path";
const out = path.resolve(process.argv[2] || "bundle");
await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: out });
console.log("BUNDLED", out);
