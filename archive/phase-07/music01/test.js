const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('koganecho_v0.38.13-music01.html','utf8'),base=fs.readFileSync('base.html','utf8'),orig=fs.readFileSync('synth-original.html','utf8');
const engine=orig.slice(orig.indexOf('/* ---------- 0. 曲 ----------'),orig.indexOf('/* ---------- 5.5 画面を消しても鳴らす ----------'));
assert(html.includes(engine));assert(!html.includes('class Walker'));assert(!html.includes('class Tape'));
let restored=html.replace('<button id="k96MusicToggle" type="button" aria-pressed="false" title="生成音楽：ヌード黄金">曲 OFF</button>','').replace("if(!enabled&&e===epoch&&!k96Music.isEnabled()&&ac.state==='running')ac.suspend()","if(!enabled&&e===epoch&&ac.state==='running')ac.suspend()").replace(/ return \{tick,acquireContext:.*?\n\}\)\(\);/s,' return {tick};\n})();').replace(/ const k96Music=\(\(\)=>\{[\s\S]*?\n\}\)\(\);\n let last=performance.now\(\);function frame\(now\)/,' let last=performance.now();function frame(now)').replace('PERFORMANCE / v0.38.13-music01','PERFORMANCE / v0.38.13').replace('koganecho_v0.38.13-music01_perf_','koganecho_v0.38.13_perf_');
assert.equal(restored,base,'base restored exactly');
class Param{constructor(){this.value=0;}setValueAtTime(v,t){assert(Number.isFinite(v)&&Number.isFinite(t));this.value=v;}setTargetAtTime(v,t,tau){assert(Number.isFinite(v)&&Number.isFinite(t)&&tau>0);this.value=v;}linearRampToValueAtTime(v,t){assert(Number.isFinite(v)&&Number.isFinite(t));this.value=v;}cancelScheduledValues(t){}}
let starts=0,stops=0;
class Node{constructor(){for(const k of ['gain','frequency','Q','detune','pan','delayTime','playbackRate','threshold','knee','ratio','attack','release'])this[k]=new Param();}connect(n){return n;}disconnect(){}start(t=0){assert(Number.isFinite(t));starts++;}stop(t=0){assert(Number.isFinite(t));stops++;}setPeriodicWave(){}}
const ac={currentTime:1,sampleRate:8000,state:'running',destination:new Node(),createBuffer(c,n,sr){const data=Array.from({length:c},()=>new Float32Array(n));return {duration:n/sr,getChannelData:i=>data[i]};},createPeriodicWave(){return {};},resume(){this.state='running';return Promise.resolve();},suspend(){this.state='suspended';return Promise.resolve();}};
for(const k of ['Gain','BiquadFilter','WaveShaper','DynamicsCompressor','Delay','ChannelMerger','Convolver','StereoPanner','Oscillator','BufferSource'])ac['create'+k]=()=>new Node();
const button={textContent:'',setAttribute(){},blur(){},addEventListener(){}};
let interval, wall=0;
let ctx={console,Math,ac,document:{hidden:false,querySelector:()=>button,addEventListener(){}},window:{},performance:{now:()=>wall},z:7,loopStats:{tile:0},inspectionOnly:false,mapZ:z=>z<=0?z:z<14?z*1.23:z+3.22,LOOP_LENGTH:358.12,k96Audio:{acquireContext:()=>ac,releaseIfIdle:()=>{}},setTimeout:f=>{f();return 1;},clearInterval:()=>{},setInterval:f=>{interval=f;return 1;}};
vm.createContext(ctx);vm.runInContext('(()=>{'+engine+'\n'+fs.readFileSync('adapter.js','utf8')+'})()',ctx);
const api=ctx.window.koganechoMusic,snap=()=>api.snapshot();
const walk=(z,tile,sec=.05)=>{ctx.z=z;ctx.loopStats.tile=tile;ac.currentTime+=sec;wall+=sec*1000;interval();assert(!snap().issue,snap().issue);return snap();};
(async()=>{
await api.toggle();assert(snap().enabled&&!snap().active);
let s=walk(-10,0);assert(s.active&&s.index===0&&s.seed===1996);
for(let i=0;i<=1650;i++){s=walk(-.46-i*.1,0);assert.equal(s.index,0);}
s=walk(-165.94999,0);assert.equal(s.tracks,8);
s=walk(192.16999,-1);assert.equal(s.index,0);assert.equal(s.seed,1996);assert.equal(s.tracks,8);
const turn=s.turns;for(let i=0;i<7000;i++){s=walk(185,-1);assert.equal(s.tracks,8);}assert.equal(s.turns,turn,'no time-driven lap');
s=walk(20,-1);assert(s.tracks<=2);s=walk(10,-1);assert(!s.active);
s=walk(-.46,-1);assert.equal(s.index,1);assert.notEqual(s.seed,1996);const second=s.seed;const secondMode=s.mode;
s=walk(-.46,-1);assert.equal(s.seed,second);
s=walk(192,-1);assert.equal(s.index,0);assert.equal(s.seed,1996);
s=walk(10,0);assert(!s.active);s=walk(19,0);assert.equal(s.index,-1);
s=walk(19,0,1);assert(s.underruns>=1);
await api.toggle();assert(!snap().enabled);await api.toggle();assert(snap().enabled);await api.toggle();
console.log('PASS exact base restoration, exact original Engine, 350s stationary, seam, reverse, seed, road, late tick, ON/OFF', {starts,stops,second,secondMode,peakSources:snap().peakSources});
})().catch(e=>{console.error(e);process.exit(1)});
