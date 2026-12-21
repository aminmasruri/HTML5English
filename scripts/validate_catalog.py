#!/usr/bin/env python3
"""
Validate MyInspiraNotes catalog integrity:
1. Checks data/site-data.json is valid JSON.
2. Checks data/site-data.js matches data/site-data.json exactly.
3. Verifies every lesson in menuTree exists in lessons and has valid package files.
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSON_PATH = os.path.join(ROOT, "data", "site-data.json")
JS_PATH = os.path.join(ROOT, "data", "site-data.js")


def collect_lessons(topics, out):
    for t in topics or []:
        for lid in t.get("lessons", []):
            out.append(lid)
        collect_lessons(t.get("topics", []), out)


def main():
    errors = []

    if not os.path.exists(JSON_PATH):
        print("ERROR: data/site-data.json not found")
        return 1

    with open(JSON_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    if not os.path.exists(JS_PATH):
        errors.append("data/site-data.js not found")
    else:
        with open(JS_PATH, "r", encoding="utf-8") as f:
            js_text = f.read()
        marker = "window.MYIN_DEFAULT_DATA ="
        idx = js_text.find(marker)
        if idx == -1:
            errors.append("data/site-data.js is missing window.MYIN_DEFAULT_DATA assignment")
        else:
            payload = js_text[idx + len(marker):].strip().rstrip(";").strip()
            try:
                js_data = json.loads(payload)
                if js_data != data:
                    errors.append("data/site-data.js is out of sync with data/site-data.json")
            except json.JSONDecodeError as exc:
                errors.append(f"data/site-data.js JSON parse error: {exc}")

    lessons = data.get("lessons", {})
    referenced = []
    for subj in data.get("menuTree", []):
        collect_lessons(subj.get("topics", []), referenced)

    for lid in referenced:
        if lid not in lessons:
            errors.append(f"menuTree references missing lesson id '{lid}'")

    for lid, meta in lessons.items():
        if meta.get("deliveryMode") == "package":
            pkg_rel = meta.get("packagePath", "")
            pkg_dir = os.path.join(ROOT, pkg_rel.replace("/", os.sep))
            for req in ("lesson.json", "slides.html"):
                req_path = os.path.join(pkg_dir, req)
                if not os.path.exists(req_path):
                    errors.append(f"Lesson '{lid}' missing required file: {pkg_rel}/{req}")
            lj_path = os.path.join(pkg_dir, "lesson.json")
            if os.path.exists(lj_path):
                try:
                    with open(lj_path, "r", encoding="utf-8") as f:
                        json.load(f)
                except json.JSONDecodeError as exc:
                    errors.append(f"Lesson '{lid}' invalid lesson.json: {exc}")
            if meta.get("hasJs") and not os.path.exists(os.path.join(pkg_dir, "lesson.js")):
                errors.append(f"Lesson '{lid}' hasJs=true but lesson.js is missing")
            if meta.get("hasCss") and not os.path.exists(os.path.join(pkg_dir, "lesson.css")):
                errors.append(f"Lesson '{lid}' hasCss=true but lesson.css is missing")

    if errors:
        print("Catalog validation FAILED:")
        for err in errors:
            print(f"  - {err}")
        return 1

    print(
        f"Catalog validation PASSED: {len(data.get('menuTree', []))} subjects, "
        f"{len(lessons)} lessons verified and synced."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
