"""Build a small manifest of Calgary's hosted item-gallery image URLs."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
from bs4 import BeautifulSoup
import json
import re
import time

DATA = Path(__file__).resolve().parent

def fetch(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url, headers={"User-Agent": "Calgary student waste-guide prototype"}), timeout=20) as response:
                return response.read()
        except OSError:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)

def words(label):
    singular = re.sub(r"ies\b", "y", label.casefold())
    singular = re.sub(r"(box|brush|glass|watch)es\b", r"\1", singular)
    return set(re.findall(r"[a-z0-9]+", re.sub(r"(?<!s)s\b", "", singular))) - {"and", "or", "a", "of", "the"}

def gallery(page):
    main = BeautifulSoup(fetch(page), "html.parser").select_one("#cocis-maincontent")
    options = []
    for node in main.find_all(["h2", "div"]) if main else []:
        if node.name == "h2" and re.search("explore similar|how to dispose|for businesses|map of", node.get_text(" ", strip=True), re.I):
            break
        if "background-image" not in node.get("class", []):
            continue
        card = node.find_parent(class_="card")
        title = card.select_one(".card-title") if card else None
        match = re.search(r"url\(['\"]?([^'\")]+)", node.get("style", ""))
        if title and not title.find("a") and match:
            label = " ".join(title.stripped_strings)
            url = urljoin(page, match[1])
            if label and urlparse(url).netloc == "www.calgary.ca":
                options.append((label, url))
    return page, options

def choose(name, options):
    tokens = words(name)
    if not tokens:
        return None
    exact = [photo for photo in options if tokens.issubset(words(photo[0]))]
    return min(exact, key=lambda photo: len(words(photo[0]) - tokens)) if exact else None

def main():
    entries = json.loads((DATA / "city-index.json").read_text(encoding="utf8"))["entries"]
    with ThreadPoolExecutor(max_workers=6) as pool:
        galleries = dict(pool.map(gallery, sorted({e["url"] for e in entries})))
    photos = []
    photo_indexes = {}
    names = {}
    for entry in entries:
        choices = galleries[entry["url"]]
        if not choices:
            continue
        photo = choose(entry["name"], choices)
        if not photo:
            continue
        if photo not in photo_indexes:
            photo_indexes[photo] = len(photos)
            photos.append(list(photo))
        names[entry["name"]] = photo_indexes[photo]
    manifest = {"photos": photos, "items": names}
    (DATA / "city-photos.json").write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8")
    print(f"Saved hosted image URLs for {len(names)} names using {len(photos)} unique examples.")

if __name__ == "__main__":
    main()

