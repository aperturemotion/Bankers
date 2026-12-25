// @ts-nocheck
import * as B from "../src/w3d/e49_bowl";
const S=B.SEATLIST;const h=S.list[S.hero];console.log("raw",S.raw,"cut lit/dark",S.before,S.after,"total",S.list.length,"hero idx",S.hero,JSON.stringify(h),JSON.stringify(B.at(B.BAYS[h.bi],h.d,h.u)));
B.BAYS.forEach((b,i)=>{const p=B.at(b,0,0),q=B.at(b,0,1);console.log(i,b.k,p.x.toFixed(1),p.z.toFixed(1),"→",q.x.toFixed(1),q.z.toFixed(1))});
console.log("tier tops",[0,1,2,3].map(t=>B.rowY(t,B.TIERS[t].rows-1)),B.GANG);
