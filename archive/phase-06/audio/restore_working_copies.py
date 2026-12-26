"""Reconstruct original audio01–18 HTML from retained sources and approved audio18; verify SHA-256."""
from pathlib import Path
import base64, hashlib, json, re, sys, zipfile
root=Path(sys.argv[1] if len(sys.argv)>1 else '.')
approved=Path(sys.argv[2]) if len(sys.argv)>2 else root/'releases'/'v0.38.13-audio18.html'
output=Path(sys.argv[3]) if len(sys.argv)>3 else root/'restored'
output.mkdir(parents=True,exist_ok=True)
def digest(b):return hashlib.sha256(b).hexdigest()
s=approved.read_text()
m=re.search(r'const data=\{(?="[^"]+":")',s);data,_=json.JSONDecoder().raw_decode(s[m.end()-1:])
bank={digest((b:=base64.b64decode(v))):b for v in data.values()}
for path in sorted(root.glob('Koganecho1996_audio_master_*.zip')):
 with zipfile.ZipFile(path) as z:
  for n in z.namelist():
   if n.startswith('assets/') and n.lower().endswith('.mp3'):
    b=z.read(n);bank[digest(b)]=b
for item in json.loads((root/'work'/'ORIGINALS.json').read_text()):
 name=item['file'];stem=name.removesuffix('.html')
 src=(root/'work'/f'{stem}.source-only.html').read_text()
 index=json.loads((root/'work'/f'{stem}.audio-index.json').read_text())
 d={x['id']:base64.b64encode(bank[x['sha256']]).decode() for x in index}
 # The empty data object is unique in the archived source.
 if src.count('const data={}')!=1:raise ValueError(f'anchor: {name}')
 raw=src.replace('const data={}','const data='+json.dumps(d,ensure_ascii=False,separators=(',',':')),1).encode()
 if digest(raw)!=item['sha256'] or len(raw)!=item['bytes']:raise ValueError(f'original mismatch: {name}')
 (output/name).write_bytes(raw)
 print('verified',name)
