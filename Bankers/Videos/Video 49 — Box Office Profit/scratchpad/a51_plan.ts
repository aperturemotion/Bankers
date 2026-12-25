import { giant, G, TM, camAt } from "../src/w3d/a51_lay";
// projects the coin (ellipse box), the roof sign and the marquee into the frame, 1080×1920
const V=(a,b)=>a.map((q,i)=>q-b[i]), dot=(a,b)=>a.reduce((s,q,i)=>s+q*b[i],0), cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], nm=(a)=>{const l=Math.hypot(...a);return a.map(q=>q/l)};
const proj=(c)=>{const F=nm(V(c.target,c.pos)),R=nm(cr(F,[0,1,0])),U=cr(R,F),k=960/Math.tan(c.fov*Math.PI/360);return p=>{const d=V(p,c.pos),z=dot(d,F);return z<0.05?null:[540+k*dot(d,R)/z,960-k*dot(d,U)/z]}};
export const coinPts=(q)=>{const d=[Math.cos(q.h),0,Math.sin(q.h)],n=[Math.sin(q.h),0,-Math.cos(q.h)],u=[n[0]*Math.sin(q.th),Math.cos(q.th),n[2]*Math.sin(q.th)];const P=[];for(let i=0;i<48;i++){const a=i/48*2*Math.PI;P.push([0,1,2].map(j=>[q.x,G.y0,q.z][j]+u[j]*G.R*(1+Math.sin(a))+d[j]*G.R*Math.cos(a)))}return{P,n}};
const box=(P)=>{const q=P.filter(Boolean);if(!q.length)return"behind";const x=q.map(p=>p[0]),y=q.map(p=>p[1]);return `x ${Math.round(Math.min(...x))}…${Math.round(Math.max(...x))} y ${Math.round(Math.min(...y))}…${Math.round(Math.max(...y))}${q.length<P.length?" (cut)":""}`};

import { SG, camIn, counter2 } from "../src/w3d/a51_lay";
for(const f of [0,6,12,20,30,40,46,50,55,60,65,70,77,82,88,92,98,104,108,110,112,114,116,120]){const c=camAt(f),p=proj(c),q=giant(f),{P,n}=coinPts(q),v=nm(V(c.pos,[q.x,4,q.z]));
 const s=box([[-6.8,SG.dd,SG.z],[6.8,SG.dd,SG.z],[-6.8,SG.y1,SG.z],[6.8,SG.y1,SG.z]].map(p)),ct=box([[-6.8,SG.ct.y-.8,SG.z],[6.8,SG.ct.y+.8,SG.z]].map(p));
 console.log(String(f).padStart(3),`coin@(${q.x.toFixed(1)},${q.z.toFixed(1)}) lean ${(q.th*57.3).toFixed(1)} roll ${(q.roll*57.3).toFixed(0)} face ${dot(n,v).toFixed(2)} | ${box(P.map(p))} | sign ${s} | count ${ct} | person1.7@z18 ${box([[0,0,18],[0,1.7,18]].map(p))}`)}
for(const f of [118,122,126,130,134,138,144,150,156,164,175,185,195,203]){const c=camIn(f),p=proj(c),R=.009525,y=1.02;const P=[];for(let i=0;i<40;i++){const a=i/40*6.283;P.push([R*Math.cos(a),y+R+R*Math.sin(a),-4.6])}
 console.log(f,"cent",box(P.map(p)),"screen",box([[-5.8,3.05-3.35,-38],[5.8,3.05+3.35,-38]].map(p)),"ceil@-16",box([[0,13.2,-16]].map(p)),"s",(c.pos[2]+4.6).toFixed(3),"fov",c.fov.toFixed(1))}
