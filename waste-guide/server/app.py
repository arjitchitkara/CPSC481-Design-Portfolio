"""
Waste Guide AI backend (Flask).

Run it (see README, "Run the backend"):
    python app.py          -> http://127.0.0.1:5001

Endpoints
    GET  /api/health       -> {"status": "ok", "aiEnabled": true/false}
    POST /api/chat         -> body {"message": "...", "history": [...], "itemId": "pizza-box"}
                              returns {"reply": "...", "itemId": "pizza-box" or null, "source": "ai" | "scripted"}

How replies are made
    1. If an AI provider is set up in ai_provider.py and AI_API_KEY is in server/.env,
       the message goes to the AI with our City data in the prompt.
    2. If not, or if the AI call fails, we answer with a scripted reply built from
       src/data/items.json. This keeps the demo working with no internet or API key.
"""

import os

from dotenv import load_dotenv
from flask import Flask, jsonify, request

from ai_provider import get_ai_reply, is_ai_enabled
from scripted import find_item, load_items, scripted_reply

load_dotenv()

app = Flask(__name__)
ITEMS = load_items()

MAX_MESSAGE_LENGTH = 1000
MAX_HISTORY = 10


@app.get("/api/health")
def health():
    return jsonify(status="ok", aiEnabled=is_ai_enabled())


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    history = data.get("history") or []
    item_id = data.get("itemId")

    if not message:
        return jsonify(error="Type a question first."), 400
    if len(message) > MAX_MESSAGE_LENGTH:
        return jsonify(error="That message is too long. Try a shorter question."), 400
    if not isinstance(history, list):
        history = []
    history = [
        {"role": m.get("role"), "content": str(m.get("content", ""))}
        for m in history[-MAX_HISTORY:]
        if isinstance(m, dict) and m.get("role") in ("user", "assistant")
    ]

    # The item the user is asking about: from the page they came from, or from their words.
    item = next((i for i in ITEMS if i["id"] == item_id), None) or find_item(message, ITEMS)

    if is_ai_enabled():
        try:
            reply = get_ai_reply(message, history, item, ITEMS)
            if reply:
                return jsonify(reply=reply, itemId=item["id"] if item else None, source="ai")
        except Exception as error:  # noqa: BLE001  keep the demo alive if the AI call fails
            app.logger.warning("AI call failed, using scripted reply: %s", error)

    reply, matched_id = scripted_reply(message, item)
    return jsonify(reply=reply, itemId=matched_id, source="scripted")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))  # 5001 because macOS uses 5000 for AirPlay
    app.run(host="127.0.0.1", port=port, debug=True)
