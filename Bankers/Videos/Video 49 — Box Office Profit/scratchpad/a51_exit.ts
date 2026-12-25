// who is still in the picture when the runners are taken away (f 78)? prints each runner's last frame in view
import { camAt } from "../src/w3d/a51_lay"; import { RUN } from "../src/w3d/a51_run";
const V=(a,b)=>a.map((q,i)=>q-b[i]), dot=(a,b)=>a.reduce((s,q,i)=>s+q*b[i],0), cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], nm=(a)=>{const l=Math.hypot(...a);return a.map(q=>q/l)};
const pj=(c,p)=>{const F=nm(V(c.target,c.pos)),R=nm(cr(F,[0,1,0])),U=cr(R,F),k=960/Math.tan(c.fov*Math.PI/360),d=V(p,c.pos),z=dot(d,F);return z<0.05?null:[540+k*dot(d,R)/z,960-k*dot(d,U)/z,z]};
RUN.forEach((p,i)=>{const S=[];for(let f=0;f<=100;f++){const d=p.pace*f/30,x=p.x+Math.sin(p.head)*d,z=p.z-Math.cos(p.head)*d,c=camAt(f);let vis=false;for(const y of [0.1,1,1.75]){const a=pj(c,[x,y,z]);const m=a?620/a[2]*1.6:0;if(a&&a[0]>-m&&a[0]<1080+m&&a[1]<2100&&a[1]>-100)vis=true}if(vis)S.push(f)}
 console.log(i,p.v,p.coat,"in view",S.length?S[0]+"–"+S[S.length-1]:"never",S[S.length-1]>=78?"  <<<":"")});
import { giant } from "../src/w3d/a51_lay";
for(const i of [2,4,16,18])for(const f of [66,72,78,84]){const p=RUN[i],d=p.pace*f/30,x=p.x+Math.sin(p.head)*d,z=p.z-Math.cos(p.head)*d,a=pj(camAt(f),[x,1.6,z]),q=giant(f);console.log("  runner",i,"f",f,"screen",a&&a.map(v=>+v.toFixed(1)).join(" "),"coin dist to lens",Math.hypot(q.x-camAt(f).pos[0],q.z-camAt(f).pos[2]).toFixed(1))}
