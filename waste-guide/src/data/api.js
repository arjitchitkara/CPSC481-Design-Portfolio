/*
  Calls to our Flask backend (server/app.py).
  In development, Vite forwards anything starting with /api to Flask on port 5000
  (see vite.config.js), so we never hard-code the server address.
*/

/**
 * Send a chat message to Waste Guide AI.
 *
 *   const { reply, itemId } = await sendChatMessage("my pizza box is greasy", history, "pizza-box");
 *
 * message  what the user typed
 * history  earlier messages: [{ role: "user" | "assistant", content: "..." }]
 * itemId   optional item the user came from (e.g. /ai?item=pizza-box)
 *
 * Returns { reply, itemId, source }. itemId is set when the reply is about a
 * known item, so the page can show a "View disposal instructions" button.
 * source is "ai" or "scripted" (scripted = fallback answer, no AI used).
 */
export async function sendChatMessage(message, history = [], itemId = null) {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history, itemId }),
    });
    if (!res.ok) throw new Error(`Server error ${res.status}`);
    return await res.json();
  } catch {
    // Flask is not running or the network failed. Show a friendly message
    // instead of breaking the page (good for the heuristic evaluation too).
    return {
      reply:
        "Sorry, Waste Guide AI is unavailable right now. Try searching for the item by name instead.",
      itemId: null,
      source: "offline",
    };
  }
}
