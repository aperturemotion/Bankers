import fs from "fs"; import { createRequire } from "module";
const R=process.env.MIRROR||"/home/user/m49/H"; const req=createRequire(fs.realpathSync(R+"/node_modules")+"/x.js"); const es=req("esbuild");
globalThis.ProgressEvent=class{};
globalThis.window=globalThis; globalThis.self=globalThis; globalThis.document={createElementNS:()=>{const l={};return{addEventListener:(n,f)=>{l[n]=f},removeEventListener(){},set src(v){setTimeout(()=>l.load&&l.load.call(this,{}),0)},get src(){return ""},width:1,height:1}}};
globalThis.Request=class{constructor(u){this.url=u}}; globalThis.fetch=async(r)=>{const u=typeof r==="string"?r:r.url;return new Response(fs.readFileSync(u),{status:200})};
await es.build({entryPoints:[R+"/scratchpad/h50_bake.ts"],bundle:true,format:"esm",platform:"node",outfile:R+"/out/h50_bake_b.mjs",external:["fs"],nodePaths:[R+"/node_modules"],logLevel:"error"});
const m=await import(R+"/out/h50_bake_b.mjs"); fs.mkdirSync(R+"/public/h50_people",{recursive:true}); await m[process.argv[2] || "run"]("/home/user/bankers/Bankers/Resources/people/models/", R+"/public/h50_people");
