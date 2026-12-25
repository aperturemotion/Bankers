// @ts-nocheck
import * as D from "../src/w3d/e49_stadcam";
import * as B from "../src/w3d/e49_bowl";
import { imgStep } from "../src/w3d/cameq_glide";
const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=(a)=>Math.hypot(...a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const proj=(k,p)=>{let fw=sub(k.target,k.pos);const L=nrm(fw);fw=fw.map(v=>v/L);let r=cross(fw,[0,1,0]);const l=nrm(r);r=r.map(v=>v/l);const up=cross(r,fw),rel=sub(p,k.pos),z=dot(rel,fw),th=Math.tan(k.fov*Math.PI/360);return[Math.round(540+dot(rel,r)/(z*th)*960),Math.round(960-dot(rel,up)/(z*th)*960)]};
console.log("hero",B.SEATLIST.hero,B.SEATLIST.before,B.SEATLIST.after,B.SEATLIST.list.length,D.HS.i,D.HS.n,D.H.map(v=>v.toFixed(2)).join(),D.T_SOLD,D.T_FILL,D.T_NEEDS,D.T_43);
let prev=null;
for(let f=D.A;f<=D.E+8;f++){const k=D.poseM(f),kw=D.pose(f);const s=prev?imgStep(prev,kw):0;prev=kw;
 if(process.env.ALL||(f-D.A)%9===0||f===D.E||f===D.T_43){const b=D.BOARD;const P=(p)=>proj(k,p).join(",");const c=D.H;
 console.log(f,"v",s.toFixed(1),"d",k.d.toFixed(2),"pos",k.pos.map(v=>v.toFixed(1)).join(),"board",P([-b.w/2,b.y+b.h/2,b.z]),P([b.w/2,b.y-b.h/2,b.z]),"plate",P(c),"rims",P([-85,33,0]),P([85,33,0]),"near",P([0,33,103]),"lit",Math.round(D.lit(f)));}}
