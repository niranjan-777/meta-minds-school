#!/usr/bin/env python3
"""
Compile separate Pages CMS collection files into static JSON indexes
for zero-build GitHub Pages hosting.

Reads:
  content/events/*.json        -> data/events.json       (newest date first)
  content/gallery/*.json       -> data/gallery.json      (newest date first)
  content/classes/*.json       -> data/classes.json      (ordered ascending)
  content/teachers/*.json      -> data/teachers.json     (ordered ascending)
  content/testimonials/*.json  -> data/testimonials.json (ordered ascending)
Also normalizes leading '/' media paths in data/home.json.
"""

from __future__ import annotations

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content"
DATA_DIR = ROOT / "data"


def normalize_media_path(val: str) -> str:
    v = str(val or "").strip()
    if v.startswith("/uploads/") or v.startswith("/assets/"):
        return v.lstrip("/")
    return v


def load_collection(
    folder: pathlib.Path,
    image_field: str | None = None,
    sort_mode: str = "date_desc",
) -> list[dict]:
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
        if image_field and image_field in item:
            item[image_field] = normalize_media_path(item[image_field])
        items.append(item)

    if sort_mode == "order_asc":
        def order_key(x: dict) -> tuple[float, str]:
            try:
                return (float(x.get("order", 999)), str(x.get("id", "")))
            except (ValueError, TypeError):
                return (999.0, str(x.get("id", "")))
        items.sort(key=order_key)
    else:
        items.sort(key=lambda x: (str(x.get("date", "")), str(x.get("id", ""))), reverse=True)
    return items


def normalize_home_file() -> None:
    home_path = DATA_DIR / "home.json"
    if not home_path.exists():
        return
    data = json.loads(home_path.read_text(encoding="utf-8"))
    for key in ("logoImage", "heroImage", "aboutImage", "campusImage", "testimonialsImage"):
        if key in data:
            data[key] = normalize_media_path(data[key])
    home_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    events = load_collection(CONTENT_DIR / "events", "coverImage", "date_desc")
    gallery = load_collection(CONTENT_DIR / "gallery", "imageUrl", "date_desc")
    classes = load_collection(CONTENT_DIR / "classes", "image", "order_asc")
    teachers = load_collection(CONTENT_DIR / "teachers", "photo", "order_asc")
    testimonials = load_collection(CONTENT_DIR / "testimonials", None, "order_asc")

    outputs = {
        "events.json": events,
        "gallery.json": gallery,
        "classes.json": classes,
        "teachers.json": teachers,
        "testimonials.json": testimonials,
    }
    for filename, payload in outputs.items():
        (DATA_DIR / filename).write_text(
            json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
        )
    normalize_home_file()
    print(
        f"Built data/*.json -> events:{len(events)}, gallery:{len(gallery)}, "
        f"classes:{len(classes)}, teachers:{len(teachers)}, testimonials:{len(testimonials)}"
    )


if __name__ == "__main__":
    main()
