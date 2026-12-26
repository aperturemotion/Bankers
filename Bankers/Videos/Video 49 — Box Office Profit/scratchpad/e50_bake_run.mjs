// V49 builder E — runs scratchpad/e50_bake.ts (the stadium's guests) or, with the word clerk, scratchpad/e50_clerk.ts (the booth's clerk) in Node
import fs from "fs"; import { createRequire } from "module"; import path from "path";
const R=path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."); const req=createRequire(fs.realpathSync(R+"/node_modules")+"/x.js"); const es=req("esbuild");
globalThis.ProgressEvent=class{};
globalThis.window=globalThis; globalThis.self=globalThis; globalThis.document={createElementNS:()=>{const l={};return{addEventListener:(n,f)=>{l[n]=f},removeEventListener(){},set src(v){setTimeout(()=>l.load&&l.load.call(this,{}),0)},get src(){return ""},width:1,height:1}}};
globalThis.Request=class{constructor(u){this.url=u}}; globalThis.fetch=async(r)=>{const u=typeof r==="string"?r:r.url;return new Response(fs.readFileSync(u),{status:200})};
await es.build({entryPoints:[R+"/scratchpad/"+(process.argv[2]==="clerk"?"e50_clerk.ts":"e50_bake.ts")],bundle:true,format:"esm",platform:"node",outfile:R+"/out/e50_bake.mjs",external:["fs"],nodePaths:[R+"/node_modules"],logLevel:"error"});
const m=await import(R+"/out/e50_bake.mjs"); fs.mkdirSync(R+"/public/e50_people",{recursive:true}); await m.run("/home/user/bankers/Bankers/Resources/people/models/", R+"/public/e50_people", R+"/public/f49_hands");
