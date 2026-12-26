/* Phase 7.1: music is a separate output, not part of the environmental mixer. */
function spatialScore(localZ,tile,roadMin,roadMax,period,inspection=false) {
  const length=period-(roadMax-roadMin);
  if(inspection || (localZ>=roadMin && localZ<=roadMax)) return {active:false,pos:0,index:null};
  const forward=localZ<roadMin;
  const pos=Math.max(0,Math.min(1,(roadMin-localZ+(forward?0:period))/length));
  return {active:true,pos,index:forward?-tile:-tile-1};
}
const button=document.querySelector('#k96MusicToggle');
const roadMin=mapZ(-.45),roadMax=mapZ(14.98);
const scores=new Map([[0,1996]]); let high=0,low=0;
function seedFor(index){
  while(high<index){scores.set(high+1,nextSeed(scores.get(high)));high++;}
  while(low>index){scores.set(low-1,nextSeed(low===0?199612:scores.get(low)));low--;}
  return scores.get(index);
}
let enabled=false,engine=null,ac=null,bus=null,interval=null,currentIndex=null,lastSeed=null,position=0,active=false,starting=false,issue=null,underruns=0,lastTick=0,maxGap=0,peakSources=0,turns=0,epoch=0;
let nodes=[],persistentSources=[],lastFrame={active:false,pos:0,index:null};
const level=.45; // independent author-review starting level, not a change to the Engine mix
function state(){return spatialScore(z,loopStats.tile,roadMin,roadMax,LOOP_LENGTH,inspectionOnly);}
function display(){button.textContent=starting?'曲 準備中':enabled?'曲 ON':'曲 OFF';button.setAttribute('aria-pressed',String(enabled));button.disabled=starting;}
function output(value,t,tau=.045){
  if(!bus)return;const p=bus.gain;p.cancelScheduledValues(t);p.setTargetAtTime(value,t,tau);if(value===0)p.setValueAtTime(0,t+tau*6);
}
// Capture the original constructor's persistent graph, including modulation sources.
// All subsequent one-shot sources are already tracked by the original Engine.
function build(){
  nodes=[];persistentSources=[];
  const proxy=new Proxy(ac,{get(target,key){const v=Reflect.get(target,key,target);if(typeof v!=='function')return v;
    if(/^create/.test(String(key)))return (...args)=>{const obj=v.apply(target,args);if(capturing&&obj&&typeof obj.disconnect==='function'){nodes.push(obj);if(typeof obj.stop==='function')persistentSources.push(obj);}return obj;};
    return v.bind(target);
  }});
  let capturing=true;
  try{engine=new Engine(proxy);}finally{capturing=false;}
  bus=ac.createGain();bus.gain.value=0;engine.connect(bus);bus.connect(ac.destination);
}
function stopGraph(){
  if(!engine && !nodes.length)return;
  const old=engine,oldBus=bus,oldNodes=nodes,oldSources=persistentSources;engine=null;bus=null;nodes=[];persistentSources=[];
  const t=ac.currentTime;
  if(oldBus){oldBus.gain.cancelScheduledValues(t);oldBus.gain.setTargetAtTime(0,t,.035);}
  // Retire immediately: stopped oscillators cannot accumulate on repeatedly toggling.
  if(old){for(const [s] of old.srcs)try{s.stop(t+.15);}catch{};for(const s of old.drone?.own||[])try{s.stop(t+.15);}catch{};
    if(old.flare)try{old.unflare();}catch{};
    for(const [n] of old.faded)try{n.disconnect();}catch{};
    for(const n of old.bus)try{n.disconnect();}catch{};}
  for(const s of oldSources)try{s.stop(t+.15);}catch{}
  setTimeout(()=>{for(const n of oldNodes)try{n.disconnect();}catch{};try{old?.out.disconnect();oldBus?.disconnect();}catch{}},180);
}
function begin(index,pos,t){
  const seed=seedFor(index);
  engine.startLap(seed,t,t);
  engine.setPosition(pos,t,true);currentIndex=index;lastSeed=seed;turns++;
}
function tick(){
  if(!enabled||!engine||!ac||ac.state!=='running'||document.hidden)return;
  const wall=performance.now();if(lastTick)maxGap=Math.max(maxGap,wall-lastTick);lastTick=wall;
  const s=lastFrame=state(),now=ac.currentTime,t=now+.035;
  if(!s.active){
    if(active){output(0,now,.045);engine.setPosition(0,t,true);engine.flush(t,.025);engine.calm(t);}
    active=false;position=0;return;
  }
  if(!active||currentIndex!==s.index){
    // On re-entry to the same alley preserve its seed; new traversals get new score.
    if(!active || currentIndex!==s.index)begin(s.index,s.pos,t);
    output(level,t,.08);active=true;
  }else if(engine.done<now-.3){
    // Browser stall: don't burst-play the missed notes. Recover at the current musical phase.
    underruns++;engine.flush(t,.02);engine.startLap(lastSeed,engine.lapT,t,.08);engine.setPosition(s.pos,t,true);
  }
  position=s.pos;
  engine.setPosition(s.pos,t);
  engine.schedule(now+.35);
  // Original flush only reaps faded buses on a later flush; reclaim them during continuous play.
  engine.faded=engine.faded.filter(([n,end])=>{if(end>now)return true;try{n.disconnect();}catch{}return false;});
  peakSources=Math.max(peakSources,engine.srcs.length);
}
async function toggle(){
  if(starting)return;
  if(enabled){enabled=false;epoch++;clearInterval(interval);interval=null;stopGraph();active=false;currentIndex=null;display();button.blur();k96Audio.releaseIfIdle();return;}
  starting=true;issue=null;display();const e=++epoch;
  try{
    ac=k96Audio.acquireContext();await ac.resume();
    // Let the UI paint before generating the Engine's original buffers.
    await new Promise(resolve=>setTimeout(resolve,30));if(e!==epoch)return;
    build();enabled=true;active=false;lastTick=0;tick();interval=setInterval(safeTick,50);
  }catch(err){issue=String(err);console.warn('K96 music:',err);enabled=false;stopGraph();k96Audio.releaseIfIdle();}
  finally{starting=false;display();button.blur();}
}
function safeTick(){try{tick();}catch(err){issue=String(err);console.warn('K96 music tick:',err);enabled=false;clearInterval(interval);interval=null;stopGraph();active=false;display();k96Audio.releaseIfIdle();}}
button.addEventListener('click',toggle);
document.addEventListener('visibilitychange',()=>{
  if(!enabled||!engine)return;
  if(document.hidden){output(0,ac.currentTime,.03);active=false;lastTick=0;ac.suspend().catch(()=>{});}
  else ac.resume().then(safeTick).catch(()=>{});
});
window.koganechoMusic={snapshot:()=>({enabled,starting,active,position,index:currentIndex,seed:lastSeed,mode:engine?.lap?.mode??null,patterns:engine?.lap?.pick??null,tones:engine?.lap?.tone??null,tracks:active?layersAt(position):0,bpm:BPM,level,roadMin,roadMax,period:LOOP_LENGTH,context:ac?.state??'uninitialized',sources:engine?.srcs.length??0,peakSources,turns,underruns,maxGap,issue,zone:state()}),zone:(localZ,tile)=>spatialScore(localZ,tile,roadMin,roadMax,LOOP_LENGTH),toggle};
return {isEnabled:()=>enabled||starting};
