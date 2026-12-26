// music02 visual-only: restore depth behind west-side gaps, not the gaps themselves.
const westVoidBackdrop=[];
{
 const saved=seed, lights={...lightStats}; seed=19963871;
 const clear=(x,z,w,d)=>!collision.some(b=>x+w/2+.25>b[0]&&x-w/2-.25<b[1]&&z+d/2+.25>b[2]&&z-d/2-.25<b[3]);
 function infill(x,a,b,w,h){
  const z=(a+b)/2,d=b-a;
  if(d<1.1 || !clear(x,z,w,d))return false;
  const before=collision.length;
  building(x,z,w,d,h,0);
  westVoidBackdrop.push({x,z,w,d,h,a,b,colliders:collision.length-before});
  return true;
 }
 // Existing negative-side backdrop ends at raw z=-92. Use its own architectural vocabulary.
 // Preserve the corners, empty lots, branch lanes, and all pedestrian collision limits.
 for(const [a,b,x,w,h] of [[-77.4,-71.6,-21.8,9.0,7.8],[-56.4,-51.6,-21.5,9.6,10.2],[-36.4,-34.6,-21.4,8.3,7.2],[-19.4,-14.4,-22.5,8.5,8.5]])infill(x,a,b,w,h);
 for(let a=LOOP_A+.7;a<-92.65;){
  const d=Math.min(ri(7.5,12.4),-92.65-a),w=ri(7.5,10.3),x=ri(-22,-20.5),h=ri(6.6,11.9);
  infill(x,a,a+d,w,h); a+=d+ri(.9,1.6);
 }
 // Behind the gaps in both near rows, stagger small ordinary buildings.
 // Use the actual current footprints, including previous reverse-direction infill.
 const near=identityRecords.filter(r=>r.group==='background'&&r.x< -12&&r.x> -28&&r.w>0&&r.d>0);
 for(const [lo,hi] of [[LOOP_A,-14.4],[29,LOOP_B]]){
  const intervals=near.map(r=>[Math.max(lo,r.z-r.d/2),Math.min(hi,r.z+r.d/2)]).filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]);
  let cursor=lo;
  for(const [a,b] of [...intervals,[hi,hi]]){
   if(a-cursor>.55){
    // A background facade starts behind the remaining visual gap, not across its front.
    const mid=(a+cursor)/2, d=Math.min(10.5,Math.max(4.0,a-cursor+4.5)),z=Math.max(lo+d/2+.08,Math.min(hi-d/2-.08,mid));
    const x=ri(-34,-32),w=ri(5.5,8.0),h=ri(6,10.4);
    infill(x,z-d/2,z+d/2,w,h);
   }
   cursor=Math.max(cursor,b);
  }
 }
 seed=saved;Object.assign(lightStats,lights);
}
