"""
Where the real AI call goes. OWNER: AI + photo person.

Right now no provider is connected, so the app uses scripted replies.
To connect one (OpenAI, Gemini, Claude, ...):
  1. pip install that provider's package and add it to requirements.txt
  2. put your key in server/.env as AI_API_KEY=...   (never commit .env)
  3. fill in get_ai_reply() below and set PROVIDER_READY = True

Never put the API key in the React code. Anything in React can be seen by anyone
who opens the site. That is why this call lives in Flask.
"""

import os

PROVIDER_READY = False  # set to True once get_ai_reply() calls a real provider


def is_ai_enabled():
    return PROVIDER_READY and bool(os.environ.get("AI_API_KEY"))


def build_system_prompt(item, items):
    """Role prompt for the model, with our City data so answers match the app."""
    known = "\n".join(
        f"- {i['name']}: {i['whereItGoes']} Preparation: {i['preparation']}" for i in items
    )
    focus = f"\nThe user is currently asking about: {item['name']}." if item else ""
    return (
        "You are Waste Guide AI for the City of Calgary's What Goes Where tool. "
        "Tell residents which cart an item goes in (blue = recycling, green = food and yard waste, "
        "black = garbage) or whether it must go to an Eco Centre. "
        "Answer in 2 to 4 short, plain sentences. If you are not sure, say so and suggest "
        "searching by name or contacting 311. Use this City data first:\n"
        f"{known}{focus}"
    )


def get_ai_reply(message, history, item, items):
    """
    Return the AI's reply as a string.

    message  the user's latest message
    history  earlier messages: [{"role": "user" | "assistant", "content": "..."}]
    item     the matched item dict, or None
    items    all items (used in the system prompt)
    """
    system_prompt = build_system_prompt(item, items)  # noqa: F841  used once a provider is added
    # TODO(AI): call your provider here with system_prompt + history + message and return its text.
    raise NotImplementedError("No AI provider connected yet")
