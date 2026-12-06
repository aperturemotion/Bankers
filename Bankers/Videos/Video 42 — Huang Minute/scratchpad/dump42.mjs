// rev 21: dump Main11's timeline (shots, texts, FX, sound cues, bed cuts, word onsets) as JSON for the sound pass and the sweeps.
//   node scratchpad/dump42.mjs > out.json
import { build } from "esbuild";
const r = await build({
  stdin: { contents: `import * as M from "./src/er/Main11.tsx"; import { WORDS } from "./src/er/take.ts";
    const T = M.TEXTLIST.map((t) => ({ from: t.from, to: t.to }));
    console.log(JSON.stringify({ shots: M.SHOTLIST.map(({ k, card, from, to, look, enter, start }) => ({ k, card, from, to, look, enter, start })), texts: T, fx: M.FXLIST.map(({ at, kind, d, k }) => ({ at, kind, d, k })), sfx: M.SFXLIST, bedCuts: M.BEDCUTS, words: WORDS }));`,
    resolveDir: process.cwd(), loader: "tsx" },
  bundle: true, platform: "node", format: "esm", write: false, jsx: "automatic", loader: { ".tsx": "tsx", ".ts": "ts", ".png": "empty", ".jpg": "empty", ".css": "empty" },
  logLevel: "error",
});
const code = r.outputFiles[0].text;
const { writeFileSync } = await import("fs"); const f = "/tmp/dump42_bundle.mjs"; writeFileSync(f, code);
await import(f);
