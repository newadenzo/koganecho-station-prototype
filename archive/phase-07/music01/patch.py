from pathlib import Path
import hashlib
base=Path('base.html').read_bytes()
src=Path('synth-original.html').read_bytes()
assert hashlib.sha256(base).hexdigest()=='42e8d8326ebe7c60074c9ac9e3b40943ccb9f01611e13c2c9ffe41b31b71112c'
assert hashlib.sha256(src).hexdigest()=='085af7789bd87b6ca60d3c8c8f6445fa300ea11776de5679eabe7c006f976921'
s=base.decode()
orig=src.decode()
engine=orig[orig.index('/* ---------- 0. 曲 ----------'):orig.index('/* ---------- 5.5 画面を消しても鳴らす ----------')]
# Preserve all instrument, processing, score data and methods; only use spatial position
# to choose whether an event can occur now. No time-dependent advance of arrangement.
# Original event has both time-derived wild state and position-derived gate eligibility.
# First review retains original event timing and sound engine unchanged.
adapter=Path('adapter.js').read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
rep('<button id="settingsToggle"', '<button id="k96MusicToggle" type="button" aria-pressed="false" title="生成音楽：ヌード黄金">曲 OFF</button><button id="settingsToggle"')
# Shared context: existing environmental output and processing are unchanged.
rep("if(!enabled&&e===epoch&&ac.state==='running')ac.suspend()", "if(!enabled&&e===epoch&&!k96Music.isEnabled()&&ac.state==='running')ac.suspend()")
rep(' return {tick};\n})();',''' return {tick,acquireContext:()=>{if(!ac)init();return ac;},releaseIfIdle:()=>{const e=epoch;setTimeout(()=>{if(ac&&!enabled&&!loading&&e===epoch&&!k96Music.isEnabled()&&ac.state==='running')ac.suspend().catch(()=>{});},260);}};
})();''')
# Context may be shared; environmental visibility handler already suspends on hide and restores own master on show.
rep(' let last=performance.now();function frame(now)', ' const k96Music=(()=>{\n'+engine+'\n'+adapter+'\n})();\n let last=performance.now();function frame(now)')
# Include separate diagnostic namespace in performance export without altering calculations.
rep('PERFORMANCE / v0.38.13','PERFORMANCE / v0.38.13-music01')
rep("koganecho_v0.38.13_perf_", "koganecho_v0.38.13-music01_perf_")
out=Path('koganecho_v0.38.13-music01.html');out.write_bytes(s.encode())
Path('check.js').write_text(s[s.index('<script>')+len('<script>'):s.rindex('</script>')])
print(out, out.stat().st_size,hashlib.sha256(out.read_bytes()).hexdigest())
