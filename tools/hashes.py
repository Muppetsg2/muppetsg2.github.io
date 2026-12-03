"""
SHA-256 hashes of files in the Downloads folder -> data/hashes.json

This is executed by GitHub Actions before every deployment (.github/workflows/pages.yml).
To run it locally, use `python tools/hashes.py` – you will see exactly what the deployment process sees.

It also validates links: every "Downloads/..." address in the files within the `data` folder must
point to an existing file (case-sensitive). An incorrect address results in an error:
the deployment process stops, and the previous version of the site remains live.
"""
import hashlib
import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
DOWNLOADS = ROOT / "Downloads"


def sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()

hashes = {}
if DOWNLOADS.is_dir():
    for path in sorted(DOWNLOADS.rglob("*")):
        if path.is_file():
            hashes[path.relative_to(ROOT).as_posix()] = sha256(path)

out = ROOT / "data" / "hashes.json"
out.write_text(json.dumps(hashes, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
for name, digest in hashes.items():
    print(f"{digest[:8]}...  {name}")

missing = []
for data_file in sorted((ROOT / "data").glob("*.js")):
    text = data_file.read_text(encoding="utf-8")
    for match in re.finditer(r"""["'`](Downloads/[^"'`]+)["'`]""", text):
        link = unquote(match.group(1))  # "Game%201.0.exe" -> "Game 1.0.exe"
        if link not in hashes:
            missing.append(f"{data_file.name}: {link}")

if missing:
    print("\nNo such file in Downloads (check the name - case matters):")
    for line in missing:
        print("  x", line)
    sys.exit(1)
print(f"\nOK - {len(hashes)} file(s), every Downloads link points to a file.")
