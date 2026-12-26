// Do two surfaces fight for the same spot (z-fighting)? Every frame is drawn twice, the second time with another near plane: nothing may change except where two surfaces lie at one depth.
// PORT_STILL=618x node scratchpad/ztest.mjs <outdir> <scale> f1 f2 …   (then scratchpad/ztest.py <outdir>)
import { createRequire } from "module"; import fs from "fs"; import path from "path";
const rq = createRequire(process.cwd() + "/x.js"), { bundle } = rq("@remotion/bundler"), { selectComposition, renderFrames } = rq("@remotion/renderer");
const [OUT, sc, ...fr] = process.argv.slice(2), F0 = fr.map(Number), G = 6; fs.mkdirSync(OUT, { recursive: true });
const list = [], near = []; for (let i = 0; i < F0.length; i += G) { const g = F0.slice(i, i + G); list.push(...g, ...g); near.push(...g.map(() => 1), ...g.map(() => 1.37)); }
const port = +(process.env.PORT_STILL ?? 3861), ent = path.resolve(`src/_ztest_${port}.tsx`);
fs.writeFileSync(ent, `// @ts-nocheck
import "./bnx/fontlocal"; import React from "react"; import * as THREE from "three"; import { registerRoot, Composition, Freeze, useCurrentFrame } from "remotion"; import { RonaldWayne } from "./w3d/Main"; import { TOTAL, FPS } from "./w3d/take";
const up = THREE.PerspectiveCamera.prototype.updateProjectionMatrix; THREE.PerspectiveCamera.prototype.updateProjectionMatrix = function () { if (this.far === 600) this.near = 0.05 * (window.__zk || 1); return up.call(this); };
const S = ({ list, near }) => { const i = Math.min(useCurrentFrame(), list.length - 1); window.__zk = near[i]; return <Freeze frame={list[i]}><RonaldWayne solo="picture" /></Freeze>; };
registerRoot(() => <Composition id="Z" component={S} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ list: [0], near: [1] }} />);
`);
const old = process.env.OLDHALL; const t0 = Date.now(), serveUrl = await bundle({ entryPoint: ent, symlinkPublicDir: true, webpackOverride: (c) => (old ? { ...c, resolve: { ...c.resolve, alias: { ...(c.resolve?.alias ?? {}), [path.resolve("src/w3d/g50_hall.tsx")]: path.resolve("src/w3d/_g50_hall_old.tsx"), "./g50_hall$": path.resolve("src/w3d/_g50_hall_old.tsx") } } } : c) });
try { const o = { serveUrl, inputProps: { list, near }, port, browserExecutable: process.env.CHROME_BIN || undefined, timeoutInMilliseconds: 300000, chromiumOptions: { gl: "swangle" } }, composition = await selectComposition({ ...o, id: "Z" }), dir = fs.mkdtempSync(path.join(process.env.TMPDIR || "/tmp", "z-"));
  await renderFrames({ ...o, composition, outputDir: dir, imageFormat: "png", frameRange: [0, list.length - 1], concurrency: 1, scale: +sc, muted: true, onStart: () => {}, onFrameUpdate: () => {} });
  fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort().forEach((f, i) => fs.copyFileSync(path.join(dir, f), `${OUT}/z${String(list[i]).padStart(4, "0")}${near[i] === 1 ? "a" : "b"}.png`)); fs.rmSync(dir, { recursive: true, force: true }); console.log(`${list.length} draws in ${Math.round((Date.now() - t0) / 1000)}s`);
} finally { fs.rmSync(serveUrl, { recursive: true, force: true }); fs.rmSync(ent, { force: true }); }
process.exit(0);
