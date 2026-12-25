const fs=require('fs');const patch=function(s){
const rep=(a,b)=>{if(s.split(a).length!==2)throw Error("anchor "+a.slice(0,90));s=s.replace(a,b)};
s=s.replaceAll("v0.29.4","v0.29.5");
rep('<button id="perfReset">','<label style="display:block;margin-bottom:5px"><input id="passMerge" type="checkbox" checked> 影・AO専用バッチ ON</label><button id="perfReset">');
rep("vertexBufferMiB:perf.vertexBytes/1048576,","vertexBufferMiB:perf.vertexBytes/1048576,passMesh:{enabled:passMergeEnabled(),groups:passGeometry.groups.length,triangles:passGeometry.triangles,bufferMiB:passGeometry.bytes/1048576,uniqueVertices:passGeometry.unique},");
rep("'Static batches '+d.staticBatches+'   Geometry '+fmt(d.vertexBufferMiB)+' MiB',","'Static batches '+d.staticBatches+'   Geometry '+fmt(d.vertexBufferMiB)+' MiB','Pass mesh '+d.passMesh.groups+' groups  +'+fmt(d.passMesh.bufferMiB)+' MiB',");
const old="for(let m of batches){for(let i=0;i<m.v.length;i+=11){m.v[i]+=bend(m.v[i+2]);m.v[i+2]=mapZ(m.v[i+2]);}const data=buildStaticRanges(m);m.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);perf.vertexBytes+=data.byteLength;m.v=null;}";
rep(old,`// Shadow/AO share a compact indexed position+normal stream for opaque static geometry.
// Foliage cutouts and the original full material buffers are retained unmodified.
const passMergeControl=document.querySelector('#passMerge');
const passMergeEnabled=()=>passMergeControl.checked!==false&&passGeometry.ready;
passMergeControl.onchange=()=>{shadowState.last=-1e9;perfReset();passMergeControl.blur();};
const passGeometry={groups:[],triangles:0,unique:0,bytes:0,ready:false};
const PASS_CELL_SIZE=16,passCells=new Map();
const opaquePassMaterial=m=>m!==contactMat&&m!==recessMat&&!(m.surface>2.5)&&m.foliage!==1;
function addPassSource(m,data){
 if(!opaquePassMaterial(m)||!m.count)return;
 // Group whole triangles using the transformed centroid. Source arrays are held
 // only until the compact GPU buffers are created, then released.
 for(let i=0;i<data.length;i+=33){
  const ix=Math.floor((data[i]+data[i+11]+data[i+22])/(3*PASS_CELL_SIZE)),iz=Math.floor((data[i+2]+data[i+13]+data[i+24])/(3*PASS_CELL_SIZE)),key=ix+':'+iz;
  let cell=passCells.get(key);if(!cell){cell={ix,iz,parts:new Map()};passCells.set(key,cell);}
  let offsets=cell.parts.get(data);if(!offsets){offsets=[];cell.parts.set(data,offsets);}offsets.push(i);
 }
}
function uploadPassGroup(v,used,idx,count,b){
 if(!count)return;
 const vertices=v.subarray(0,used*6),indices=idx.subarray(0,count);let vb=gl.createBuffer(),ib=gl.createBuffer();if(!vb||!ib)throw Error('pass geometry buffer allocation');
 const mesh={vb,ib,count,b};passGeometry.groups.push(mesh);
 gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
 if(gl.getError()!==gl.NO_ERROR)throw Error('pass geometry upload');
 passGeometry.bytes+=vertices.byteLength+indices.byteLength;passGeometry.triangles+=count/3;passGeometry.unique+=used;
}
function buildPassGeometry(){
 // 16-bit indices on WebGL1, even where the uint index extension is absent.
 // Maximum 18,000 whole triangles per group; at most 54,000 distinct vertices.
 const max=54000;
 try{for(const cell of [...passCells.values()].sort((a,b)=>a.iz-b.iz||a.ix-b.ix)){
  let v=new Float32Array(max*6),idx=new Uint16Array(max),seen=new Map(),n=0,k=0,b=boundsEmpty();
  const flush=()=>{uploadPassGroup(v,n,idx,k,b);n=0;k=0;b=boundsEmpty();seen.clear();};
  for(const [data,offsets] of cell.parts){
   for(const i of offsets){
    if(k+3>max)flush();
    for(let corner=0;corner<3;corner++){
     const j=i+corner*11;let key=data[j]+','+data[j+1]+','+data[j+2]+','+data[j+3]+','+data[j+4]+','+data[j+5],id=seen.get(key);
     if(id===undefined){id=n++;seen.set(key,id);for(let c=0;c<6;c++)v[id*6+c]=data[j+c];extendBounds(b,data,j);}
     idx[k++]=id;
    }
   }
  }
  flush();
 }
 passGeometry.ready=passGeometry.groups.length>0;
 }catch(e){console.warn('Opaque pass batching fallback',String(e));for(const m of passGeometry.groups){gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib);}passGeometry.groups=[];passGeometry.bytes=0;passGeometry.unique=0;passGeometry.triangles=0;passGeometry.ready=false;passMergeControl.checked=false;}
 finally{passCells.clear();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);}
}
function drawOpaquePass(kind){
 const shadow=kind==='shadow',g=shadow?shadowState:aoState.geom;
 gl.uniform3f(g.u.offset,0,0,0);gl.uniform2f(g.u.rot,1,0);gl.uniform1f(g.u.cutout,0);
 const pa=shadow?g.a:g.a.p,uv=shadow?g.uv:g.a.uv;
 gl.enableVertexAttribArray(pa);gl.disableVertexAttribArray(uv);gl.vertexAttrib2f(uv,0,0);
 if(!shadow)gl.enableVertexAttribArray(g.a.n);
 for(const m of passGeometry.groups){
  if(cullEnabled()&&activeCull&&!boxInside(m.b,activeCull))continue;
  gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.vertexAttribPointer(pa,3,gl.FLOAT,false,24,0);
  if(!shadow)gl.vertexAttribPointer(g.a.n,3,gl.FLOAT,false,24,12);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);perfDraw(m.count);gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT,0);
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);
}
for(let m of batches){for(let i=0;i<m.v.length;i+=11){m.v[i]+=bend(m.v[i+2]);m.v[i+2]=mapZ(m.v[i+2]);}const data=buildStaticRanges(m);m.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);perf.vertexBytes+=data.byteLength;addPassSource(m,data);m.v=null;}
buildPassGeometry();`);
rep("activeCull=clipPlanes(s.matrix);for(const m of batches)if(m!==contactMat&&m!==recessMat)castShadow(m);","activeCull=clipPlanes(s.matrix);if(passMergeEnabled())drawOpaquePass('shadow');for(const m of batches)if(m!==contactMat&&m!==recessMat&&(!passMergeEnabled()||!opaquePassMaterial(m)))castShadow(m);");
rep("activeCull=clipPlanes(mul(perspective(Math.PI/3.05,cv.width/cv.height,.08,32),V));for(const m of batches)if(m!==contactMat&&m!==recessMat)aoGeometry(m);","activeCull=clipPlanes(mul(perspective(Math.PI/3.05,cv.width/cv.height,.08,32),V));if(passMergeEnabled())drawOpaquePass('ao');for(const m of batches)if(m!==contactMat&&m!==recessMat&&(!passMergeEnabled()||!opaquePassMaterial(m)))aoGeometry(m);");
return s;
};fs.writeFileSync('koganecho_v0.29.5.html',patch(fs.readFileSync('koganecho_v0.29.4.html','utf8')));
