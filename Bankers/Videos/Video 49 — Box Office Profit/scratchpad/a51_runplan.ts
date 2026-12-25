// picks the runners' lines: random starts and headings, kept only if clear of the penny, the lens, the lamp, the rope posts and each other. → src/w3d/a51_run.ts
import { giant, G, TM, camAt, LAMP } from "../src/w3d/a51_lay";
import { WALK } from "../src/w3d/b50_data"; import fs from "fs";
let s=Number(process.argv[2]||7); const R=()=>{s=(s*16807)%2147483647;return s/2147483647}, U=(a,b)=>a+(b-a)*R();
const V=(a,b)=>a.map((q,i)=>q-b[i]), dot=(a,b)=>a.reduce((s,q,i)=>s+q*b[i],0), cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], nm=(a)=>{const l=Math.hypot(...a);return a.map(q=>q/l)};
const proj=(c)=>{const F=nm(V(c.target,c.pos)),Rr=nm(cr(F,[0,1,0])),Up=cr(Rr,F),k=960/Math.tan(c.fov*Math.PI/360);return p=>{const d=V(p,c.pos),z=dot(d,F);return z<0.05?null:[540+k*dot(d,Rr)/z,960-k*dot(d,Up)/z,z]}};
const C=Array.from({length:112},(_,f)=>camAt(f)), Q=C.map((_,f)=>giant(f)), PR=C.map(proj);
if(process.argv[3]==="coin"){for(const f of [0,10,20,30,40,50,60,70,77])console.log(f,"coin",Q[f].x.toFixed(1),Q[f].z.toFixed(1),"head",(Q[f].h*57.3).toFixed(0),"cam",C[f].pos.map(q=>q.toFixed(1)).join(","))}
const LAST=74, at=(p,f)=>{const d=p.pace*f/30;return [p.x+Math.sin(p.head)*d,p.z-Math.cos(p.head)*d]};
const coinD=(x,z,q)=>{const dx=x-q.x,dz=z-q.z,al=dx*Math.cos(q.h)+dz*Math.sin(q.h),si=Math.abs(-dx*Math.sin(q.h)+dz*Math.cos(q.h));return Math.hypot(Math.max(0,Math.abs(al)-G.R),si-G.T)};
const LB=[[-6.1,13.5],[6.1,13.5]];
const ok=(p,L)=>{let seen=0,big=0;for(let f=0;f<=LAST;f++){const [x,z]=at(p,f);if(coinD(x,z,Q[f])<(f<40?1.5:1.0))return 0;const c=C[f].pos,dc=Math.hypot(x-c[0],z-c[2]);if(dc<4.2){const a=PR[f]([x,1.2,z]);if(a&&a[0]>-260&&a[0]<1340)return 0;if(dc<1.6)return 0}
  if(z<7.4)return 0; if(z<13.5&&Math.abs(Math.abs(x)-0.98)<0.5)return 0; if(Math.hypot(x-LAMP.x,z-LAMP.z)<1.0)return 0; for(const l of LB)if(Math.hypot(x-l[0],z-l[1])<0.8)return 0;
  for(const o of L){const [a,b]=at(o,f);if(Math.hypot(a-x,b-z)<0.95)return 0}
  const a=PR[f]([x,1.0,z]);if(a&&a[0]>40&&a[0]<1040){seen++;big=Math.max(big,1700/a[2])}}
  return seen};
const NAT={}; for(const v of ["R1","R2","R3","R4","R5","R6"])NAT[v]=WALK[v].stride/WALK[v].D;
const ORDER=["R2","R4","R3","R5","R1","R4","R2","R6","R5","R3","R1","R4","R3","R2","R5","R1","R6","R4","R3","R5"];
const L=[]; for(const v of ORDER){let best=null,bs=0;for(let t=0;t<2600;t++){const m=NAT[v]<3.2?U(1.12,1.32):U(0.86,1.02);
  const p={v,x:U(-7,9.5),z:U(8,24),head:0,pace:NAT[v]*m,ph:R(),k:U(.96,1.05),seed:Math.floor(U(1,99)),mir:R()<.4?1:0};
  // away from the penny, then bent toward us and to the left
  const q=Q[6],ax=p.x-q.x,az=p.z-q.z,l=Math.hypot(ax,az)||1; let dx=ax/l*0.55-0.75+U(-.35,.35),dz=az/l*0.3+0.72+U(-.45,.35); p.head=Math.atan2(dx,-dz);
  const n=ok(p,L); if(!n)continue; const a0=PR[0]([p.x,1,p.z]),z0=a0?a0[2]:99; const a20=PR[22](((w)=>[w[0],1,w[1]])(at(p,22))); const sc=n+ (a0&&a0[0]>60&&a0[0]<1000?18:0)+(a20&&a20[0]>60&&a20[0]<1000?14:0)-Math.abs(z0-(7.5+L.length*0.55))*3.2+R()*6; if(sc>bs){bs=sc;best=p}}
  if(best)L.push(best)}
const o=L.map(p=>({...p,x:+p.x.toFixed(2),z:+p.z.toFixed(2),head:+p.head.toFixed(3),pace:+p.pace.toFixed(2),ph:+p.ph.toFixed(2),k:+p.k.toFixed(3)}));
for(const p of o){console.log(p.v,"start",p.x,p.z,"head°",(p.head*57.3).toFixed(0),"pace",p.pace,[0,15,30,45,60].map(f=>{const w=at(p,f),a=PR[f]([w[0],1,w[1]]);return a?`${f}:${Math.round(a[0])}/${Math.round(1700*1.0/a[2]*1)}px`:`${f}:-`}).join(" "))}
if(process.argv[3]!=="coin")fs.writeFileSync("out/a51_run.json",JSON.stringify(o));
