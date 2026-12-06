// rev 22: dump22.mjs + the FX list (designed flashes, negatives, strobes, black frames) for the MP4 sweep.
import { build } from "esbuild";
const r = await build({
  stdin: { contents: `import * as M from "./src/er/Main11.tsx"; import { M as MED, NF } from "./src/er/media.ts";
    console.log(JSON.stringify({ inner: M.USES ? undefined : undefined, fx: M.FXLIST, shots: M.SHOTLIST.map(({ k, card, from, to, look, enter, start, focus, push, fit, pan, move, step, subj, sa, fill, maxw, maxh, maxs }) => ({ k, card, from, to, look, enter, start, focus, push, fit, pan, move, step, subj, sa, fill, maxw, maxh, maxs })), media: MED, nf: NF }));`,
    resolveDir: process.cwd(), loader: "tsx" },
  bundle: true, platform: "node", format: "esm", write: false, jsx: "automatic", loader: { ".tsx": "tsx", ".ts": "ts", ".png": "empty", ".jpg": "empty", ".css": "empty" },
  logLevel: "error",
});
const { writeFileSync } = await import("fs"); const f = "/tmp/fxdump22_bundle.mjs"; writeFileSync(f, r.outputFiles[0].text);
await import(f);
