"""Check Markdown-relative links and explicit Jekyll permalinks without dependencies."""
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SCOPES = ("career", "projects", "engineering", "activities")
FILES = [ROOT / "README.md", ROOT / "MAINTENANCE.md"]
for scope in SCOPES:
    FILES.extend(sorted((ROOT / scope).rglob("*.md")))

links = re.compile(r"(?<!!)\[[^\]\n]+\]\(([^)\s]+)\)")
routes = {}
errors = []
for file in FILES:
    content = file.read_text(encoding="utf-8")
    route = re.search(r"^permalink:\s*(\S+)\s*$", content, re.M)
    if route:
        value = route.group(1)
        if value in routes:
            errors.append(f"Duplicate permalink {value}: {file.relative_to(ROOT)}")
        routes[value] = file
    for link in links.findall(content):
        parsed = urlsplit(link)
        if parsed.scheme or parsed.netloc or not parsed.path:
            continue
        target = (file.parent / unquote(parsed.path)).resolve()
        if not target.is_relative_to(ROOT) or not target.exists():
            errors.append(f"{file.relative_to(ROOT)}: missing {link}")
if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"OK: {len(FILES)} Markdown files, {len(routes)} explicit permalinks")
