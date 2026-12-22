// audio only, a frame range, one or more solo layers in parallel:  node audwin.mjs <outdir> <a> <b> <layer|all> …
import { bundle } from "@remotion/bundler"; import { selectComposition, renderMedia } from "@remotion/renderer"; import path from "path";
const [out, a, b, ...layers] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
await Promise.all(layers.map(async (l, i) => {
  const port = 6170 + i, inputProps = l === "all" ? {} : { solo: l };
  const composition = await selectComposition({ serveUrl, id: "BuffettCash", port, browserExecutable: process.env.CHROME_BIN, inputProps });
  await renderMedia({ serveUrl, composition, codec: "wav", outputLocation: `${out}/${l}.wav`, frameRange: [+a, +b], port, concurrency: 2, browserExecutable: process.env.CHROME_BIN, inputProps });
  console.log(l, "ok");
}));
