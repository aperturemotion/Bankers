// @ts-nocheck
import * as D from "../src/w3d/e49_dockcam";
import { imgStep } from "../src/w3d/cameq_glide";
const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=(a)=>Math.hypot(...a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
export const proj=(k,p)=>{let fw=sub(k.target,k.pos);const L=nrm(fw);fw=fw.map(v=>v/L);let r=cross(fw,[0,1,0]);const l=nrm(r);r=r.map(v=>v/l);const up=cross(r,fw),rel=sub(p,k.pos),z=dot(rel,fw),th=Math.tan(k.fov*Math.PI/360);return[Math.round(540+dot(rel,r)/(z*th)*960),Math.round(960-dot(rel,up)/(z*th)*960),+z.toFixed(2)]};
let prev=null;
for(let f=D.A;f<=D.E+8;f++){const k=D.pose(f);const s=prev?imgStep(prev,k):0;prev=k;
 if((f-D.A)%8===0||f===D.E||f===D.DOOR1){const x=D.O[0]+D.caseX(f),y=D.CY,w=.3,h=.46,z=.105;const P=(a,b,c=z)=>proj(k,[x+a,y+b,c]).slice(0,2).join(",");
  const X=D.O[0]+D.XT+.1; const Q=(yy,zz)=>proj(k,[X,D.BED+yy,zz]).join(",");
  const cap=Math.abs(proj(k,[x,y+.236+.1,z+.002])[1]-proj(k,[x,y+.236+.1-.1067,z+.002])[1]);
  console.log(f,"v",s.toFixed(1),"case",P(-w,h),P(w,0),"cap",cap,"x",D.caseX(f).toFixed(2),"door",D.doorH(f).toFixed(2),"open TL/BR",Q(2.25,1.15),Q(0,1.15),Q(2.25,-1.15),Q(0,-1.15));}}
