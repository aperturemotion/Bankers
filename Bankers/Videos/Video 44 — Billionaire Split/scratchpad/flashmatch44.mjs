// V42 rev 22 FINAL sweep: match every flash.py / tabflicker.py flag to a designed event of Main11 (a shot cut, an FX frame — flash,
// negative, strobe, black gap, negative box — a text layout's start/end, or a spoken word's onset where type is cut on), so only the
// unexplained frames are left to look at by eye.
//   node scratchpad/flashmatch22.mjs <flash.txt> [tabflicker.txt]   (the tools' printed output; frame numbers are read from it)
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "fs";
const r = await build({
  stdin: { contents: `import * as M from "./src/er/Main11.tsx"; import { WORDS } from "./src/er/take.ts";
    globalThis.__D = { fx: M.FXLIST, shots: M.SHOTLIST.map(({ k, card, from, to }) => ({ k: k || card, from, to })),
      texts: M.TEXTLIST.map(({ from, to }) => ({ from, to })), words: WORDS.map((x) => x[1]) };`,
    resolveDir: process.cwd(), loader: "tsx" },
  bundle: true, platform: "node", format: "esm", write: false, jsx: "automatic",
  loader: { ".tsx": "tsx", ".ts": "ts", ".png": "empty", ".jpg": "empty", ".css": "empty" }, logLevel: "error",
});
const f = "/tmp/flashmatch44_bundle.mjs"; writeFileSync(f, r.outputFiles[0].text); await import(f);
const D = globalThis.__D;
const why = (n) => { // n = the frame AFTER the jump (the new picture)
  const out = [];
  for (const s of D.shots) if (Math.abs(s.from - n) <= 2) out.push(`cut ${s.k}@${s.from}`);
  for (const x of D.fx) { const a = x.at, b = x.at + (x.d || 1); if (n >= a - 1 && n <= b + 1) out.push(`${x.kind}@${a}${x.d ? "+" + x.d : ""}`); }
  for (const t of D.texts) { if (Math.abs(t.from - n) <= 2) out.push(`text in@${t.from}`); if (Math.abs(t.to - n) <= 2) out.push(`text out@${t.to}`); }
  if (!out.length) for (const w of D.words) if (Math.abs(w - n) <= 1) { out.push(`word@${w}`); break; }
  return out;
};
for (const file of process.argv.slice(2)) {
  const txt = readFileSync(file, "utf8");
  const frames = new Set();
  for (const m of txt.matchAll(/frame (\d+) -> (\d+)/g)) frames.add(+m[2]);           // flash.py
  for (const m of txt.matchAll(/FLICKER frame (\d+)(?:-(\d+))?/g)) for (let k = +m[1]; k <= +(m[2] ?? m[1]); k++) frames.add(k); // tabflicker.py
  const un = [];
  let matched = 0;
  for (const n of [...frames].sort((a, b) => a - b)) { const w = why(n); if (w.length) matched++; else un.push(n); }
  console.log(`${file.split("/").pop()}: ${frames.size} flagged frames, ${matched} on designed events, unexplained: ${JSON.stringify(un)}`);
  for (const n of un) {
    const s = D.shots.find((s) => n >= s.from && n < s.to);
    console.log(`  ${n}  inside ${s ? `${s.k} [${s.from}-${s.to}]` : "?"}`);
  }
}
