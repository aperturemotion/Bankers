// node scratchpad/mkbundle.mjs <outDir>   the film's bundle for the GPU box (gpuq.mjs) or a local motion check
import { bundle } from "@remotion/bundler"; import path from "path";
const o = path.resolve(process.argv[2]); await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: o, enableCaching: false }); console.log("BUNDLE", o);
