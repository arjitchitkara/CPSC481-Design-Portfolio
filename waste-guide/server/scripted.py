"""
Scripted (non-AI) replies built from the same item data the React app uses.
Used when no AI provider is set up, or as a fallback when the AI call fails.
"""

import json
import re
from pathlib import Path

ITEMS_FILE = Path(__file__).resolve().parent.parent / "src" / "data" / "items.json"

CONDITION_WORDS = ("grease", "greasy", "oil stain", "oily", "food", "dirty", "soiled", "wet", "cheese")
GREETINGS = ("hi", "hello", "hey", "help")


def load_items():
    with open(ITEMS_FILE, encoding="utf-8") as f:
        return json.load(f)


def _words(text):
    return " " + re.sub(r"[^a-z0-9 ]+", " ", text.lower()) + " "


def find_item(message, items):
    """Return the item whose name or synonym appears in the message (longest match wins)."""
    text = _words(message)
    best, best_len = None, 0
    for item in items:
        for term in [item["name"], *item.get("synonyms", [])]:
            term_text = _words(term)
            if term_text in text and len(term_text) > best_len:
                best, best_len = item, len(term_text)
    return best


def scripted_reply(message, item):
    """Return (reply_text, item_id or None)."""
    text = message.lower()

    if item is None:
        if text.strip(" !.?") in GREETINGS:
            return (
                "Hi! Tell me what item you want to get rid of, and I'll tell you which cart "
                "it goes in or where to drop it off.",
                None,
            )
        return (
            "I couldn't match that to an item yet. Try describing what it's made of "
            "(paper, plastic, metal, food) or search for it by name.",
            None,
        )

    if item.get("warning") and item["warning"]["type"] == "warning" and any(w in text for w in CONDITION_WORDS):
        return (f"{item['warning']['text']} {item['whereItGoes']} {item['preparation']}", item["id"])

    reply = f"{item['name']}: {item['whereItGoes']} Before you get rid of it: {item['preparation']}"
    if item.get("needsDropOff"):
        reply += " Tap \"Find drop-off location\" on the item page to see the nearest Eco Centre."
    return reply, item["id"]
