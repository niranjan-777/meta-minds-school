#!/usr/bin/env python3
"""
Compile separate Pages CMS collection files into static JSON indexes
for zero-build GitHub Pages hosting.

Reads:
  content/events/*.json  -> data/events.json   (newest date first)
  content/gallery/*.json -> data/gallery.json  (newest date first)

Run locally after editing content/:
  python scripts/build_data.py
(Automatically runs on GitHub Actions during deploy-pages.yml.)
"""

from __future__ import annotations

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT_EVENTS = ROOT / "content" / "events"
CONTENT_GALLERY = ROOT / "content" / "gallery"
DATA_DIR = ROOT / "data"


def normalize_media_path(val: str) -> str:
    v = str(val or "").strip()
    if v.startswith("/uploads/") or v.startswith("/assets/"):
        return v.lstrip("/")
    return v


def load_collection(folder: pathlib.Path, image_field: str) -> list[dict]:
    if not folder.exists():
        return []
    items: list[dict] = []
    for path in sorted(folder.glob("*.json")):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise SystemExit(f"Invalid JSON in {path}: {exc}") from exc
        if not isinstance(data, dict):
            continue
        item = dict(data)
        item.setdefault("id", path.stem)
        if image_field in item:
            item[image_field] = normalize_media_path(item[image_field])
        items.append(item)
    items.sort(key=lambda x: (str(x.get("date", "")), str(x.get("id", ""))), reverse=True)
    return items


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    events = load_collection(CONTENT_EVENTS, "coverImage")
    gallery = load_collection(CONTENT_GALLERY, "imageUrl")

    (DATA_DIR / "events.json").write_text(
        json.dumps(events, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    (DATA_DIR / "gallery.json").write_text(
        json.dumps(gallery, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Built data/events.json ({len(events)} events) and data/gallery.json ({len(gallery)} photos)")


if __name__ == "__main__":
    main()
