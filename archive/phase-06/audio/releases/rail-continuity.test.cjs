const fs=require('fs'),assert=require('assert'),vm=require('vm');
const html=fs.readFileSync('archive/v0.38.13-audio18.1/index.html','utf8');
const orig=fs.readFileSync('archive/v0.38.13-audio18/index.html','utf8');
const a=' // Railway observes the continuous unwrapped rail simulation;',b=' // Authored fixed acoustic signals';
const segment=html.slice(html.indexOf(a),html.indexOf(b));
const rest=s=>s.slice(0,s.indexOf(a))+s.slice(s.indexOf(b)).replace('railRecords.clear();railLastTick=null;meters.rail=[];meters.railVirtual=0;','railRecords.clear();meters.rail=[];');
assert.equal(rest(html),rest(orig),'Unrelated sound and scene are byte-identical');
class Param{constructor(){this.value=0;}setTargetAtTime(v){this.value=v;}}
const starts=[],stops=[];class Node{constructor(){for(const k of ['gain','frequency','Q','positionX','positionY','positionZ','delayTime','playbackRate'])this[k]=new Param();}
 connect(n){return n;}disconnect(){} start(t,offset){starts.push({n:this,offset});}stop(t){stops.push({n:this,t});}}
const ac={currentTime:0};for(const k of ['createBufferSource','createGain','createBiquadFilter','createPanner','createDelay'])ac[k]=()=>new Node();
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const meters={railPasses:0,railDepartures:0,railInverterSkipped:0};const buffers=new Map([['train_roll',{duration:10}],['train_inverter',{duration:12}]]);
const setGain=(p,v)=>p.setTargetAtTime(v);const railBus=new Node();
const ctx={ac,meters,buffers,clamp,smooth,setGain,railBus,console,Math};
vm.createContext(ctx);vm.runInContext(segment+'\n globalThis.api={updateRail,railRecords,railVoices,railRetiring,railContinuity,singingInverter};',ctx);
const api=ctx.api;const train=(id,d)=>({id,track:d,cars:6,dir:1,z:0,v:10,stop:300,state:'run',local:false});
let t1=train(1,20),t2=train(2,21),t3=train(3,22),t4=train(4,15);
const pose=(t,i)=>({p:[t.track,0],k:0});const run=(time,ts)=>{ac.currentTime=time;for(const s of stops.splice(0))if(s.t<=time)s.n.onended?.();else stops.push(s);api.updateRail(0,0,0,300,0,ts,0,pose,10,0);assert(api.railVoices.size<=3);};
run(0,[t1,t2,t3]);const phase0=api.railRecords.get(t3).rollPhase;const rate=api.railRecords.get(t3).rollRate;
run(1,[t1,t2,t3,t4]);assert(api.railVoices.has(t3),'Near tie keeps current voice');
t4.track=1;run(2,[t1,t2,t3,t4]);assert(!api.railVoices.has(t3),'Clearly nearer train wins');
t4.track=100;run(3,[t1,t2,t3,t4]);assert(api.railVoices.has(t3),'Reentry restores train');const phase=api.railRecords.get(t3).rollPhase;
assert(Math.abs(phase-((phase0+rate*3)%10))<1e-8,'Virtual phase maintained during eviction');
assert.equal(api.railContinuity.resumes,1);
let id=5;while(!api.singingInverter({id}))id++;const singer=train(id,25);singer.local=true;singer.v=2;singer.z=2;singer.stop=300;
// Force all old trains clear, allow singing departure.
t1.track=t2.track=t3.track=t4.track=100;
run(4,[singer]);assert(api.railVoices.has(singer));let rec=api.railRecords.get(singer);assert(rec.event&&rec.event.heard);
const event=rec.event,start=event.startAt;
singer.track=100;run(5,[singer]);assert(!api.railVoices.has(singer));singer.track=25;run(6,[singer]);assert(api.railVoices.has(singer));assert.equal(rec.event,event);assert.equal(api.railContinuity.inverterResumes,1);
assert(Math.abs(starts.at(-1).offset-(6-start))<1e-8,'Inverter resumes at logical time, no restart');
run(20,[]);assert.equal(api.railRecords.size,0);
console.log('PASS: identical non-rail code, 3-voice cap, hysteresis, virtual roll phase, inverter reacquisition, record retirement');
console.log(api.railContinuity)
