"""Save concise disposal actions from Calgary's public item pages.

Run from waste-guide: python src/data/sync_city_guidance.py
Requires beautifulsoup4: python -m pip install beautifulsoup4

The output keeps destinations and short preparation notes, not entire pages.
Refresh and review it when City instructions change. The original URL remains
available on every item page for full and current guidance.
"""

import json
import re
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen

from bs4 import BeautifulSoup


DATA_DIR = Path(__file__).parent
INDEX = DATA_DIR / "city-index.json"
OUTPUT = DATA_DIR / "city-guidance.json"
STOP_HEADINGS = ("map of ", "explore similar", "for businesses", "page feedback")


def clean(text):
    return " ".join(text.split())


def destinations(text):
    value = text.casefold()
    found = []
    for phrase, label in (
        ("blue cart", "Blue cart"),
        ("green cart", "Green cart"),
        ("black cart", "Black cart"),
        ("community recycling depot", "Community recycling depot"),
        ("household hazardous waste", "Household hazardous waste drop-off"),
        ("eco centre", "City Eco Centre"),
        ("bottle depot", "Bottle depot"),
        ("landfill", "City landfill"),
        ("special drop-off", "Special drop-off"),
    ):
        if phrase in value and label not in found:
            found.append(label)
    if not found and value.startswith(("compost", "put in compost")):
        found.append("Green cart")
    if not found and value.startswith(("garbage", "put in garbage")):
        found.append("Black cart")
    return found


def is_action_heading(text):
    value = text.casefold()
    return bool(destinations(text)) and (
        value.startswith(("put ", "take ", "bring ", "drop ", "return ", "recycle ", "compost ", "garbage "))
        or "drop-off location" in value
    )


def short_preparation(lines):
    """Keep at most 24 words of source wording per page, in complete notes."""
    kept = []
    words_used = 0
    for line in lines:
        words = line.split()
        if not words or len(words) > 24 or words_used + len(words) > 24:
            continue
        if line not in kept:
            kept.append(line)
            words_used += len(words)
    return kept[:3]


def parse_page(html):
    soup = BeautifulSoup(html, "html.parser")
    main = soup.select_one("#cocis-maincontent")
    title_node = main.select_one("h1.coc-content-page-title") if main else None
    if not title_node:
        return None

    title = clean(title_node.get_text(" ", strip=True))
    nodes = list(main.find_all(["h2", "h3", "h4", "p", "li"]))
    start = next(
        (i for i, node in enumerate(nodes) if node.name == "h2" and clean(node.get_text(" ", strip=True)).casefold() == "how to dispose"),
        None,
    )
    if start is None:
        start = next(
            (i for i, node in enumerate(nodes) if node.name in {"h2", "h3"} and is_action_heading(clean(node.get_text(" ", strip=True)))),
            None,
        )
    if start is None:
        start = next((i for i, node in enumerate(nodes) if node is title_node), 0)

    options = []
    preparation_lines = []
    condition = ""
    in_special = False
    for node in nodes[start:]:
        if node.name == "p" and node.find_parent("li"):
            continue
        if node.name == "li" and node.find("li"):
            continue
        line = clean(node.get_text(" ", strip=True))
        if not line:
            continue
        lowered = line.casefold()
        if node.name in {"h2", "h3", "h4"}:
            if lowered.startswith(STOP_HEADINGS):
                break
            if lowered == "special instructions":
                in_special = True
                condition = ""
                continue
            in_special = False
            if is_action_heading(line):
                action = destinations(line)
                option = {"condition": condition, "destinations": action}
                if option not in options:
                    options.append(option)
                condition = ""
            elif node.name == "h3" and not lowered.startswith(("why ", "what ", "how ")):
                condition = line
            else:
                condition = ""
        elif "empty and clean" in lowered and "do not" not in lowered:
            preparation_lines.append("Empty and clean before disposal.")
        elif in_special:
            preparation_lines.append(line)

    if not options:
        # Some older City pages express the destination only as a paragraph.
        for node in nodes[start:]:
            if node.name not in {"p", "li"}:
                continue
            line = clean(node.get_text(" ", strip=True))
            if line.casefold().startswith(("put ", "take ", "bring ", "drop ")) and "do not" not in line.casefold():
                action = destinations(line)
                if action:
                    options.append({"condition": "", "destinations": action})
                    break

    unique_actions = list(dict.fromkeys(label for option in options for label in option["destinations"]))
    if not unique_actions:
        summary = "Disposal action needs review"
    elif len(options) > 1:
        summary = "Disposal options: " + " or ".join(unique_actions)
    else:
        summary = " or ".join(unique_actions)

    return {
        "title": title,
        "summary": summary,
        "options": options,
        "preparation": short_preparation(preparation_lines),
    }


def fetch_page(url):
    if urlparse(url).netloc != "www.calgary.ca":
        raise ValueError(f"Unexpected host: {url}")
    for attempt in range(3):
        try:
            request = Request(url, headers={"User-Agent": "Mozilla/5.0 (student waste-guide prototype)"})
            with urlopen(request, timeout=25) as response:
                html = response.read().decode("utf-8", errors="replace")
            result = parse_page(html)
            if result:
                return url, result, None
            return url, None, "Main item content not found"
        except Exception as exc:
            if attempt == 2:
                return url, None, str(exc)
            time.sleep(attempt + 1)


def main():
    index = json.loads(INDEX.read_text(encoding="utf-8"))
    urls = sorted({entry["url"] for entry in index["entries"]})
    pages = {}
    errors = {}
    with ThreadPoolExecutor(max_workers=4) as pool:
        for number, (url, result, error) in enumerate(pool.map(fetch_page, urls), 1):
            if result:
                pages[url] = result
            else:
                errors[url] = error
            if number % 50 == 0 or number == len(urls):
                print(f"Checked {number}/{len(urls)} City pages", flush=True)

    output = {
        "sourceIndex": index["sourceUrl"],
        "fetchedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "pages": pages,
    }
    if len(pages) < 300:
        raise RuntimeError(f"Only {len(pages)} of {len(urls)} City pages parsed")
    OUTPUT.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    unresolved = [url for url, page in pages.items() if not page["options"]]
    print(f"Saved {len(pages)} pages; {len(unresolved)} need action review; {len(errors)} fetch errors")
    if unresolved:
        print("Unresolved action URLs:")
        for url in unresolved:
            print(url)
    if errors:
        print("Fetch errors:")
        for url, error in errors.items():
            print(url, error)


if __name__ == "__main__":
    main()
