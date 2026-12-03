"""Refresh the local search index from Calgary's public What Goes Where A-Z list.

Run from the waste-guide folder: python src/data/sync_city_index.py
This downloads only the A-Z listing, not every individual disposal page.
"""

import json
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen


SOURCE_URL = "https://www.calgary.ca/waste/what-goes-where/a-to-z-listing.html"
OUTPUT = Path(__file__).with_name("city-index.json")


class ItemLinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_list = False
        self.depth = 0
        self.link = None
        self.text = []
        self.items = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "div" and attributes.get("id") == "AtoZ-list":
            self.in_list = True
            self.depth = 1
            return
        if not self.in_list:
            return
        if tag == "div":
            self.depth += 1
        elif tag == "a":
            href = attributes.get("href", "")
            if href.startswith("/waste/what-goes-where/") and href.endswith(".html"):
                self.link = href
                self.text = []

    def handle_data(self, data):
        if self.link is not None:
            self.text.append(data)

    def handle_endtag(self, tag):
        if not self.in_list:
            return
        if tag == "a" and self.link is not None:
            name = " ".join("".join(self.text).split())
            url = urljoin(SOURCE_URL, self.link)
            if name and urlparse(url).netloc == "www.calgary.ca":
                self.items.append({"name": name, "url": url})
            self.link = None
            self.text = []
        elif tag == "div":
            self.depth -= 1
            if self.depth == 0:
                self.in_list = False


def main():
    request = Request(SOURCE_URL, headers={"User-Agent": "Mozilla/5.0 (compatible; student waste-guide index)"})
    with urlopen(request, timeout=30) as response:
        page = response.read().decode("utf-8")

    parser = ItemLinkParser()
    parser.feed(page)
    if len(parser.items) < 500:
        raise RuntimeError(f"Only {len(parser.items)} items found; City page structure may have changed")

    unique = {(item["name"].casefold(), item["url"]): item for item in parser.items}
    entries = sorted(unique.values(), key=lambda item: item["name"].casefold())
    index = {
        "sourceUrl": SOURCE_URL,
        "fetchedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "entries": entries,
    }
    OUTPUT.write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {len(entries)} A-Z names to {OUTPUT}")


if __name__ == "__main__":
    main()
