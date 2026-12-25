from pathlib import Path
import argparse
import hashlib
import json
import shutil
import tempfile
import zipfile

def digest(data):
    return hashlib.sha256(data).hexdigest()

root = Path(__file__).resolve().parent
manifest = json.loads((root / "MANIFEST.json").read_text())
parser = argparse.ArgumentParser(description="Recover byte-identical phase-04 capture files.")
parser.add_argument("--output", type=Path, required=True)
args = parser.parse_args()
output = args.output.resolve()
assert not output.exists(), "Use a new output directory."
parts = sorted((x for x in manifest["entries"] if x["path"].startswith("captures/")), key=lambda x: x["path"])
assert len(parts) == manifest["captures_zip"]["parts"]
with tempfile.TemporaryDirectory() as td:
    bundle = Path(td) / "captures.zip"
    with bundle.open("wb") as out:
        for part in parts:
            data = (root / part["path"]).read_bytes()
            assert len(data) == part["bytes"] and digest(data) == part["sha256"], part["path"]
            out.write(data)
    assert digest(bundle.read_bytes()) == manifest["captures_zip"]["sha256"]
    with zipfile.ZipFile(bundle) as archive:
        mapping = json.loads(archive.read("capture-paths.json"))
        for name, entry in mapping.items():
            rel = Path(name)
            assert not rel.is_absolute() and ".." not in rel.parts
            content = archive.read("objects/" + entry["sha256"])
            assert len(content) == entry["bytes"] and digest(content) == entry["sha256"], name
            path = output / rel
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(content)
print(f"Verified and restored {len(mapping)} files into {output}")
