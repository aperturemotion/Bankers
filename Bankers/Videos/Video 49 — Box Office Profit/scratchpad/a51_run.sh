npx esbuild scratchpad/a51_runplan.ts --bundle --platform=node --format=cjs --outfile=out/a51_runplan.cjs --log-level=error && node out/a51_runplan.cjs ${1:-7} w | cut -c1-200
node -e '
const L=JSON.parse(require("fs").readFileSync("out/a51_run.json","utf8"));
const C=["#C9382F","#E2B13C","#3F6FA8","#D9D2C4","#7C8F52","#8A4B7D","#D9743A","#5E7C8A","#B9A27C","#2F4F6E"],P=["#2E3A52","#4A4238","#3B3F46","#565E6E","#33302E"],K=["#8E1F1C","#1F3E7A","#C79A2A","#2F6B4A"];
let c=0;const o=L.map((p,i)=>({...p,coat:C[(i*3+1)%C.length],pants:P[i%P.length],...(p.v==="R2"||p.v==="R4"?{cape:K[c++%K.length]}:{}),look:i%3===0?[[6+i,16,0.9,0.1]]:[]})).filter((_,i)=>i!==2);   // runner 2 crossed the penny during the hold and was cut off in mid-picture (scratchpad/a51_exit.ts shows who is still in view)
require("fs").writeFileSync("src/w3d/a51_run.ts","// @ts-nocheck\n// made by scratchpad/a51_run.sh: the premiere crowd that runs from the penny (b50 kit; metres of the street, heading 0 = away from us, + to the right)\nexport const RUN = "+JSON.stringify(o,null,0).replace(/\},\{/g,"},\n  {")+";\n")'
