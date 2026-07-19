import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "data" / "topics" / "index.json"

def fail(message):
    print(f"ERROR: {message}")
    sys.exit(1)

with INDEX.open(encoding="utf-8") as f:
    index = json.load(f)

seen = set()
for topic in index["topics"]:
    tid = topic["id"]
    if tid in seen:
        fail(f"duplicate id: {tid}")
    seen.add(tid)

    topic_dir = ROOT / "data" / "topics" / tid
    for name in ["meta.json", "content.md", "tasks.md"]:
        if not (topic_dir / name).exists():
            fail(f"missing {tid}/{name}")

    with (topic_dir / "meta.json").open(encoding="utf-8") as f:
        meta = json.load(f)

    if meta["id"] != tid:
        fail(f"id mismatch: {tid}")
    if meta["review"]["publication_allowed"] and meta["status"] not in {"approved", "published"}:
        fail(f"{tid}: publication_allowed requires approved/published status")
    if not meta["review"]["publication_allowed"] and meta["status"] == "published":
        fail(f"{tid}: published but publication_allowed is false")

print(f"OK: {len(seen)} topics validated")
