"""Check that Engineering Notes metadata and Markdown stay in sync, without dependencies.

The same facts live in several places because GitHub renders plain Markdown while the
web archive renders cards from `_data/engineering.json`:

    title     front matter `title`, the H1, the JSON `title`, the README table row
    summary   front matter `description`, the JSON `summary`
    question  the first paragraph under the H1, the JSON `question`
    related   the link line at the end of the note, the JSON `related`
    reading   README "Recommended reading", the JSON `reading_paths`

Nothing else enforces these pairs, so this script fails when any of them drifts.
"""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
NOTES_DIR = ROOT / "engineering"
DATA_FILE = ROOT / "_data" / "engineering.json"
README = NOTES_DIR / "README.md"

NOTE_LINK = re.compile(r"\(ADR-(\d{3})\.md\)")


def parse_note(path):
    """Return the fields of one note that are duplicated in the metadata file."""
    text = path.read_text(encoding="utf-8")
    front_matter = dict(re.findall(r'^(title|description):\s*"(.*)"\s*$', text, re.M))
    heading = re.search(r"^# (.+)\n\n(.+)$", text, re.M)
    last_line = text.strip().splitlines()[-1]
    return {
        "front_title": front_matter.get("title"),
        "description": front_matter.get("description"),
        "h1": heading.group(1) if heading else None,
        "lead": heading.group(2) if heading else None,
        "footer_ids": NOTE_LINK.findall(last_line),
    }


def check_note(note, category_ids, known_ids, readme_text):
    """Compare one metadata entry with its Markdown file and the README table."""
    note_id = note["id"]
    path = ROOT / note["path"]
    if not path.exists():
        return [f"{note_id}: missing file {note['path']}"]
    if path.name != f"ADR-{note_id}.md":
        return [f"{note_id}: path {note['path']} does not match the id"]

    parsed = parse_note(path)
    errors = []
    if parsed["h1"] is None:
        return [f"{note_id}: no H1 followed by a lead paragraph"]
    # Title chain: "Note 001 · <H1>" in front matter, "<JSON title> — <subtitle>" in the H1.
    if parsed["front_title"] != f"Note {note_id} · {parsed['h1']}":
        errors.append(f"{note_id}: front matter title is not 'Note {note_id} · <H1>'")
    if not parsed["h1"].startswith(note["title"] + " — "):
        errors.append(f"{note_id}: H1 does not start with the JSON title '{note['title']}'")
    if parsed["description"] != note["summary"]:
        errors.append(f"{note_id}: front matter description differs from JSON summary")
    if parsed["lead"] != note["question"]:
        errors.append(f"{note_id}: lead paragraph differs from JSON question")
    if not note["question"].endswith("?"):
        errors.append(f"{note_id}: question must be phrased as a question")
    # Related notes: the Markdown footer serves GitHub readers, the JSON list serves the web cards.
    if parsed["footer_ids"] != note["related"]:
        errors.append(f"{note_id}: footer links {parsed['footer_ids']} differ from JSON related {note['related']}")
    for related_id in note["related"]:
        if related_id == note_id or related_id not in known_ids:
            errors.append(f"{note_id}: invalid related id {related_id}")
    if note["category"] not in category_ids:
        errors.append(f"{note_id}: unknown category {note['category']}")
    if not note.get("tags"):
        errors.append(f"{note_id}: tags are empty")
    if f"| {note_id} | [{parsed['h1']}](ADR-{note_id}.md) |" not in readme_text:
        errors.append(f"{note_id}: README table row is missing or its title differs from the H1")
    return errors


def check_collection(data):
    """Check rules that span the whole archive rather than a single note."""
    errors = []
    ids = [note["id"] for note in data["notes"]]
    duplicates = sorted({note_id for note_id in ids if ids.count(note_id) > 1})
    if duplicates:
        errors.append(f"duplicate note ids: {duplicates}")
    # Every Markdown note needs a metadata entry, otherwise it never appears as a card.
    on_disk = sorted(path.stem.removeprefix("ADR-") for path in NOTES_DIR.glob("ADR-*.md"))
    if on_disk != sorted(ids):
        errors.append(f"notes on disk {on_disk} differ from JSON ids {sorted(ids)}")
    # The index template styles the featured card as a full-width first item.
    featured = [note["id"] for note in data["notes"] if note.get("featured")]
    if len(featured) != 1:
        errors.append(f"exactly one note must be featured, found {featured}")
    return errors


def check_reading_paths(data, readme_text):
    """Compare the reading order in the metadata with the README bullet list."""
    errors = []
    known_ids = {note["id"] for note in data["notes"]}
    json_paths = [track["notes"] for track in data.get("reading_paths", [])]
    for track in json_paths:
        unknown = [note_id for note_id in track if note_id not in known_ids]
        if unknown:
            errors.append(f"reading_paths: unknown note ids {unknown}")
    section = readme_text.split("## Recommended reading", 1)
    readme_paths = []
    if len(section) == 2:
        readme_paths = [NOTE_LINK.findall(line) for line in section[1].splitlines() if line.startswith("- ")]
    if readme_paths != json_paths:
        errors.append(f"reading_paths: README order {readme_paths} differs from JSON {json_paths}")
    return errors


def main():
    data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    readme_text = README.read_text(encoding="utf-8")
    category_ids = {category["id"] for category in data["categories"]}
    known_ids = {note["id"] for note in data["notes"]}

    errors = check_collection(data)
    for note in data["notes"]:
        errors.extend(check_note(note, category_ids, known_ids, readme_text))
    errors.extend(check_reading_paths(data, readme_text))

    if errors:
        print("\n".join(errors))
        sys.exit(1)
    print(f"OK: {len(data['notes'])} notes, {len(data.get('reading_paths', []))} reading paths")


if __name__ == "__main__":
    main()
