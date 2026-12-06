import { build } from "esbuild";
const keys = process.argv.slice(2);
const r = await build({ stdin: { contents: `import { CREDIT, M } from "./src/er/media.ts"; console.log(JSON.stringify({CREDIT, M}));`, resolveDir: process.cwd(), loader: "ts" },
  bundle: true, platform: "node", format: "esm", write: false, logLevel: "error", loader: { ".png": "empty", ".jpg": "empty" } });
const { writeFileSync } = await import("fs"); const f = "/tmp/credits22_bundle.mjs"; writeFileSync(f, r.outputFiles[0].text);
