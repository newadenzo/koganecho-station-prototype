const fs=require('fs');const patch=function(s){
 const rep=(a,b)=>{if(s.split(a).length!==2)throw Error("anchor "+a.slice(0,90));s=s.replace(a,b)};
 s=s.replaceAll("v0.29.1","v0.29.2");
 rep('<button id="perfReset">','<label style="display:block;margin-bottom:5px"><input id="chunkCull" type="checkbox" checked> 空間カリング ON</label><button id="perfReset">');
 rep("const perf={enabled:true","const perf={enabled:true");
 rep("function perfBegin(now){","function perfBegin(now){");
 rep("staticBatches:batches.filter(m=>m.count).length,","staticBatches:batches.filter(m=>m.count).length,spatial:{enabled:cullEnabled(),cellSize:CHUNK_SIZE,regions:chunkStats.cells.size,ranges:chunkStats.ranges,visible:perfMean(f.map(x=>x.visibleRanges||0)),tested:perfMean(f.map(x=>x.testedRanges||0))},");
 rep("'Static batches '+d.staticBatches+'   Geometry '+fmt(d.vertexBufferMiB)+' MiB',","'Static batches '+d.staticBatches+'   Geometry '+fmt(d.vertexBufferMiB)+' MiB','Chunks '+d.spatial.regions+' / ranges '+d.spatial.ranges+'  visible '+fmt(d.spatial.visible,0)+'/'+fmt(d.spatial.tested,0),");
 const old="for(let m of batches){for(let i=0;i<m.v.length;i+=11){m.v[i]+=bend(m.v[i+2]);m.v[i+2]=mapZ(m.v[i+2]);}m.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.v),gl.STATIC_DRAW);m.count=m.v.length/11;perf.vertexBytes+=m.v.length*4;m.v=null}";
 rep(old,`// Spatial ownership is independent of material. Each triangle stays whole, and each range
// carries the actual transformed AABB (including triangles crossing cell boundaries).
const CHUNK_SIZE=32,chunkStats={cells:new Set(),ranges:0},chunkCull=document.querySelector('#chunkCull');
const cullEnabled=()=>chunkCull.checked!==false;
chunkCull.onchange=()=>{shadowState.last=-1e9;perfReset();chunkCull.blur();};
let activeCull=null;
function boundsEmpty(){return [Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];}
function extendBounds(b,v,i){for(let k=0;k<3;k++){const n=v[i+k];if(n<b[k])b[k]=n;if(n>b[k+3])b[k+3]=n;}}
function buildStaticRanges(m){
 const v=m.v,n=v.length/11; m.count=n;if(!n){m.ranges=[];return new Float32Array(0);}
 const all=boundsEmpty();for(let i=0;i<v.length;i+=11)extendBounds(all,v,i);
 m.bounds=all;
 // Keep small material batches intact to avoid needless draw-call multiplication.
 const split=n>=900 && (all[3]-all[0]>CHUNK_SIZE||all[5]-all[2]>CHUNK_SIZE);
 const cells=new Map();
 if(!split){const key=Math.floor((all[0]+all[3])/(2*CHUNK_SIZE))+':'+Math.floor((all[2]+all[5])/(2*CHUNK_SIZE));chunkStats.cells.add(key);m.ranges=[{first:0,count:n,b:all,key}];chunkStats.ranges++;return new Float32Array(v);}
 for(let i=0;i<v.length;i+=33){
  const cx=(v[i]+v[i+11]+v[i+22])/3,cz=(v[i+2]+v[i+13]+v[i+24])/3,ix=Math.floor(cx/CHUNK_SIZE),iz=Math.floor(cz/CHUNK_SIZE),key=ix+':'+iz;
  let cell=cells.get(key);if(!cell){cell={key,ix,iz,b:boundsEmpty(),indices:[]};cells.set(key,cell);}cell.indices.push(i);extendBounds(cell.b,v,i);extendBounds(cell.b,v,i+11);extendBounds(cell.b,v,i+22);
 }
 const output=new Float32Array(v.length);let off=0;m.ranges=[];
 for(const c of [...cells.values()].sort((a,b)=>a.iz-b.iz||a.ix-b.ix)){const first=off/11;for(const i of c.indices){for(let j=0;j<33;j++)output[off++]=v[i+j];}m.ranges.push({first,count:off/11-first,b:c.b,key:c.key});chunkStats.cells.add(c.key);}
 chunkStats.ranges+=m.ranges.length;return output;
}
function clipPlanes(m){const row=i=>[m[i],m[i+4],m[i+8],m[i+12]],w=row(3),planes=[];for(let axis=0;axis<3;axis++){let r=row(axis);for(const sign of [1,-1])planes.push(w.map((x,i)=>x+sign*r[i]));}return planes;}
function boxInside(b,planes){
 // Positive vertex test is conservative; margin handles float rounding at boundaries.
 for(const p of planes){const d=p[0]*(p[0]>=0?b[3]:b[0])+p[1]*(p[1]>=0?b[4]:b[1])+p[2]*(p[2]>=0?b[5]:b[2])+p[3];if(d<-.001*(Math.abs(p[0])+Math.abs(p[1])+Math.abs(p[2])+1))return false;}return true;
}
function selectStaticRanges(m){
 if(!m.count)return [];
 if(!activeCull||!m.ranges||!cullEnabled())return [{first:0,count:m.count}];
 const ranges=m.ranges;if(perf.current){perf.current.testedRanges=(perf.current.testedRanges||0)+ranges.length;}
 if(!boxInside(m.bounds,activeCull))return [];
 const result=[];let visibleCount=0,visibleRanges=0;
 for(const r of ranges){if(!boxInside(r.b,activeCull))continue;visibleRanges++;visibleCount+=r.count;const tail=result[result.length-1];if(tail&&tail.first+tail.count===r.first)tail.count+=r.count;else result.push({first:r.first,count:r.count});}
 if(perf.current)perf.current.visibleRanges=(perf.current.visibleRanges||0)+visibleRanges;
 // A full draw can be cheaper than many tiny disjoint draws; conservative fallback.
 if(result.length>3&&visibleCount>m.count*.80)return [{first:0,count:m.count}];
 return result;
}
function drawRanges(ranges){for(const r of ranges){perfDraw(r.count);gl.drawArrays(gl.TRIANGLES,r.first,r.count);}}
for(let m of batches){for(let i=0;i<m.v.length;i+=11){m.v[i]+=bend(m.v[i+2]);m.v[i+2]=mapZ(m.v[i+2]);}const data=buildStaticRanges(m);m.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);perf.vertexBytes+=data.byteLength;m.v=null;}`);
 rep("function drawMesh(m){if(!m.count)return;","function drawMesh(m){const ranges=selectStaticRanges(m);if(!ranges.length)return;");
 rep("perfDraw(m.count);gl.drawArrays(gl.TRIANGLES,0,m.count)}","drawRanges(ranges)}");
 rep("const s=shadowState;if(!m.count||m.surface>2.5)return;","const s=shadowState;if(!m.count||m.surface>2.5)return;const ranges=selectStaticRanges(m);if(!ranges.length)return;");
 rep("gl.vertexAttribPointer(s.uv,2,gl.FLOAT,false,44,24);perfDraw(m.count);gl.drawArrays(gl.TRIANGLES,0,m.count);","gl.vertexAttribPointer(s.uv,2,gl.FLOAT,false,44,24);drawRanges(ranges);");
 rep("for(const m of batches)if(m!==contactMat&&m!==recessMat)castShadow(m);","activeCull=clipPlanes(s.matrix);for(const m of batches)if(m!==contactMat&&m!==recessMat)castShadow(m);activeCull=null;");
 rep("if(!m.count||m.surface>2.5)return;\n const g=aoState.geom;","if(!m.count||m.surface>2.5)return;const ranges=selectStaticRanges(m);if(!ranges.length)return;\n const g=aoState.geom;");
 rep("perfDraw(m.count);gl.drawArrays(gl.TRIANGLES,0,m.count);\n}\nfunction renderAO","drawRanges(ranges);\n}\nfunction renderAO");
 // Far depth plane 32 sufficient for effect 30 + neighbor radius 1.1; preserve same VP for actual rendering
 rep("for(const m of batches)if(m!==contactMat&&m!==recessMat)aoGeometry(m);","activeCull=clipPlanes(mul(perspective(Math.PI/3.05,cv.width/cv.height,.08,32),V));for(const m of batches)if(m!==contactMat&&m!==recessMat)aoGeometry(m);activeCull=null;");
 rep("gl.uniformMatrix4fv(U.vp,false,mul(perspective(Math.PI/3.05,cv.width/cv.height,.08,285),view(x,y,z,yaw,pitch)));","const mainVP=mul(perspective(Math.PI/3.05,cv.width/cv.height,.08,285),view(x,y,z,yaw,pitch));gl.uniformMatrix4fv(U.vp,false,mainVP);");
 rep("perfPassStart('static');pose(0,0,0);","perfPassStart('static');activeCull=clipPlanes(mainVP);pose(0,0,0);");
 rep("drawMesh(recessMat);gl.depthMask(true);","drawMesh(recessMat);activeCull=null;gl.depthMask(true);");
 return s;
};fs.writeFileSync('koganecho_v0.29.2.html',patch(fs.readFileSync('koganecho_v0.29.1.html','utf8')));
