"""Generate data.js from the two HIMYM trivia CSVs. Re-run after editing the CSVs."""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).parent
EPISODE_RE = re.compile(r"Season\s+(\d+)\s*,\s*Episode\s+(\d+)", re.IGNORECASE)


def read_csv_skip_blank(path):
    text = path.read_text(encoding="utf-8")
    lines = [ln for ln in text.splitlines() if ln.strip()]
    return list(csv.DictReader(lines))


def load_main():
    rows = []
    for row in read_csv_skip_blank(ROOT / "himym_new_trivia_100.csv"):
        q, a = (row.get("question") or "").strip(), (row.get("answer") or "").strip()
        if not q or not a:
            continue
        season = episode = None
        ep_raw = (row.get("episode") or "").strip()
        m = EPISODE_RE.search(ep_raw)
        if m:
            season, episode = int(m.group(1)), int(m.group(2))
        rows.append({"question": q, "answer": a, "season": season, "episode": episode, "source": None})
    return rows


def load_additional():
    rows = []
    for row in read_csv_skip_blank(ROOT / "himym_additional_trivia.csv"):
        q, a = (row.get("question") or "").strip(), (row.get("answer") or "").strip()
        if not q or not a:
            continue
        src = (row.get("source_url") or "").strip() or None
        rows.append({"question": q, "answer": a, "season": None, "episode": None, "source": src})
    return rows


def main():
    rows = load_main() + load_additional()
    payload = json.dumps(rows, ensure_ascii=False, indent=2)
    (ROOT / "data.js").write_text(f"const QUESTIONS = {payload};\n", encoding="utf-8")
    print(f"Wrote data.js with {len(rows)} questions.")

    # Also emit a self-contained single-file version that can be shared/opened anywhere.
    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    inline_script = f'<script>\nconst QUESTIONS = {payload};\n</script>'
    standalone = index_html.replace('<script src="data.js"></script>', inline_script)
    (ROOT / "himym_trivia.html").write_text(standalone, encoding="utf-8")
    print("Wrote himym_trivia.html (standalone, data embedded).")


if __name__ == "__main__":
    main()
