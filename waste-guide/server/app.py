"""Flask API for Waste Guide chat and photo identification."""

import os
from io import BytesIO
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from PIL import Image, ImageOps

from ai_provider import get_ai_reply, identify_item, is_ai_enabled
from scripted import find_item, load_items, scripted_reply

load_dotenv(Path(__file__).with_name(".env"))

app = Flask(__name__)
ITEMS = load_items()
ITEMS_BY_ID = {item["id"]: item for item in ITEMS}

MAX_MESSAGE_LENGTH = 1000
MAX_HISTORY = 10
MAX_PHOTO_BYTES = 8 * 1024 * 1024
app.config["MAX_CONTENT_LENGTH"] = MAX_PHOTO_BYTES + 64 * 1024


@app.errorhandler(413)
def upload_too_large(_error):
    return jsonify(error="Choose a photo that is 8 MB or smaller."), 413


@app.get("/api/health")
def health():
    return jsonify(status="ok", aiEnabled=is_ai_enabled())


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Send a question as JSON."), 400
    message = data.get("message")
    if not isinstance(message, str) or not message.strip():
        return jsonify(error="Type a question first."), 400
    message = message.strip()
    if len(message) > MAX_MESSAGE_LENGTH:
        return jsonify(error="That message is too long. Try a shorter question."), 400

    history = data.get("history")
    if not isinstance(history, list):
        history = []
    history = [
        {"role": turn["role"], "content": turn["content"][:MAX_MESSAGE_LENGTH]}
        for turn in history[-MAX_HISTORY:]
        if isinstance(turn, dict) and turn.get("role") in ("user", "assistant")
        and isinstance(turn.get("content"), str) and turn["content"].strip()
    ]
    item_id = data.get("itemId")
    item = find_item(message, ITEMS)
    if item is None and isinstance(item_id, str):
        item = ITEMS_BY_ID.get(item_id)

    if is_ai_enabled():
        try:
            reply = get_ai_reply(message, history, item, ITEMS)
            return jsonify(reply=reply, itemId=item["id"] if item else None, source="ai")
        except Exception as error:
            app.logger.warning("AI chat failed (%s). Using scripted reply.", type(error).__name__)

    reply, matched_id = scripted_reply(message, item)
    return jsonify(reply=reply, itemId=matched_id, source="scripted")


def prepare_photo(upload):
    raw = upload.stream.read(MAX_PHOTO_BYTES + 1)
    if len(raw) > MAX_PHOTO_BYTES:
        return None
    with Image.open(BytesIO(raw), formats=["JPEG", "PNG", "WEBP"]) as image:
        if image.width * image.height > 25_000_000 or getattr(image, "is_animated", False):
            raise ValueError("Unsupported image dimensions or animation")
        photo = ImageOps.exif_transpose(image)
        photo.thumbnail((1600, 1600))
        output = BytesIO()
        photo.convert("RGB").save(output, "JPEG", quality=88)
        return output.getvalue()


@app.post("/api/identify")
def identify():
    upload = request.files.get("photo")
    if upload is None:
        return jsonify(error="Choose a photo first."), 400
    try:
        photo = prepare_photo(upload)
    except (OSError, ValueError, Image.DecompressionBombError):
        return jsonify(error="Choose a valid JPEG, PNG or WebP photo under 25 megapixels."), 400
    if photo is None:
        return upload_too_large(None)
    if not is_ai_enabled():
        return jsonify(error="Photo identification is unavailable right now. Try searching by name."), 503
    try:
        item_id = identify_item(photo, ITEMS)
    except Exception as error:
        app.logger.warning("Photo identification failed (%s).", type(error).__name__)
        return jsonify(error="Photo identification is unavailable right now. Try again or search by name."), 502
    return jsonify(itemId=item_id)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", 5001)))
