from pathlib import Path
import hashlib
p=Path('koganecho_v0.38.13-music01.html')
b=p.read_bytes()
assert hashlib.sha256(b).hexdigest()=='8b2f6d46aa44add55ad72033de79286bae6a83e8139799db9f3033cfd32d9d18'
s=b.decode()
marker='// avenue metric correction: 14m original cross-section'
assert s.count(marker)==1
addition=Path('void-infill.js').read_text()+'\n'
s=s.replace(marker,addition+marker)
s=s.replace('v0.38.13-music01','v0.38.13-music02')
assert s.replace(addition,'').replace('v0.38.13-music02','v0.38.13-music01').encode()==b
out=Path('koganecho_v0.38.13-music02.html');out.write_bytes(s.encode())
Path('check-void.js').write_text(s[s.index('<script>')+8:s.rindex('</script>')])
print(len(out.read_bytes()),hashlib.sha256(out.read_bytes()).hexdigest())
