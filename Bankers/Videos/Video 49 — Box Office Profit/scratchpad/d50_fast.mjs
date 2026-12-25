// Stills with the scene kept loaded between frames (one page, one browser): cd <mirror>; node /dev/shm/m49/fast.mjs [--scale 0.4] f1 f2 …  → STILL_OUT/f<frame>.png
import { createRequire } from "module"; import fs from "fs"; import path from "path";
const rq = createRequire(process.cwd() + "/x.js"), { bundle } = rq("@remotion/bundler"), { selectComposition, renderFrames } = rq("@remotion/renderer");
let scale = 0.5; const X = (process.env.OFF ?? "").split(";"), F = [], a = process.argv.slice(2); for (let i = 0; i < a.length; i++) a[i] === "--scale" ? (scale = +a[++i]) : F.push(+a[i]);
const OUT = process.env.STILL_OUT ?? "out/v"; fs.mkdirSync(OUT, { recursive: true });
const ent = path.resolve("src/_stills_d50.tsx");
const code = `// @ts-nocheck
import "./bnx/fontlocal"; import React from "react"; import { registerRoot, Composition, Freeze, useCurrentFrame } from "remotion"; import { RonaldWayne } from "./w3d/Main"; import { TOTAL, FPS } from "./w3d/take";
const S = ({ list, off = [] }) => { const i = useCurrentFrame(); globalThis.__d50 = off[Math.min(i, off.length - 1)] || ""; return <Freeze frame={list[Math.min(i, list.length - 1)]}><RonaldWayne solo="picture" /></Freeze>; };
registerRoot(() => <Composition id="Stills" component={S} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ list: [0] }} />);
`;
if (!fs.existsSync(ent) || fs.readFileSync(ent, "utf8") !== code) fs.writeFileSync(ent, code);
const t0 = Date.now(), browserExecutable = process.env.CHROME_BIN || undefined, port = +(process.env.PORT_STILL ?? 3860);
const serveUrl = await bundle({ entryPoint: ent, symlinkPublicDir: true }), tb = Date.now() - t0;
try {
  const o = { onBrowserLog: (l) => { if (/D50|rror/.test(l.text)) console.log("   ·", l.text.slice(0, 300)); }, serveUrl, inputProps: { list: F, off: X }, port, browserExecutable, timeoutInMilliseconds: 300000, chromiumOptions: { gl: "swangle" } };
  const composition = await selectComposition({ ...o, id: "Stills" }), dir = fs.mkdtempSync(path.join(process.env.TMPDIR || "/tmp", "fast-"));
  let last = Date.now(); console.log(`bundle ${Math.round(tb / 1000)}s`);
  await renderFrames({ ...o, composition, outputDir: dir, imageFormat: "png", frameRange: [0, F.length - 1], concurrency: 1, scale, muted: true, onStart: () => {}, onFrameUpdate: (n, _e, ms) => console.log(`  ${n}: ${Math.round(ms)} ms`),
    onFrameBuffer: undefined, onArtifact: undefined });
  const fs_ = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort(); fs_.forEach((f, i) => { fs.copyFileSync(path.join(dir, f), `${OUT}/f${F[i]}${X.length > 1 ? "_" + i : ""}.png`); console.log(`wrote ${OUT}/f${F[i]}${X.length > 1 ? "_" + i : ""}.png  @frame ${F[i]}`); });
  fs.rmSync(dir, { recursive: true, force: true }); console.log(`${F.length} stills in ${Math.round((Date.now() - t0) / 1000)}s (drawing ${Math.round((Date.now() - last) / 1000)}s)`);
} finally { fs.rmSync(serveUrl, { recursive: true, force: true }); }
process.exit(0);
