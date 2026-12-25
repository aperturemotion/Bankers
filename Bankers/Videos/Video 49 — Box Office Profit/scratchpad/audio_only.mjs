// the film's audio alone (solo "audio", no WebGL) → out/rprev_audio.wav
import path from "path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comp = await selectComposition({ serveUrl, id: "BoxOfficeProfit", port: 5997, inputProps: { solo: "audio" } });
await renderMedia({ serveUrl, composition: { ...comp, props: { ...comp.props, solo: "audio" } }, codec: "wav", outputLocation: process.env.AOUT ?? "out/rprev_audio.wav", port: 5997, inputProps: { solo: "audio" }, concurrency: 1 });
console.log("AUDIO done");
