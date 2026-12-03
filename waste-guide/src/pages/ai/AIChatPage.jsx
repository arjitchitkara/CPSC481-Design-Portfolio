import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button, Card, NAV, PageLayout } from "../../components";
import { getItem } from "../../data";
import { sendChatMessage } from "../../data/api.js";
import "./ai.css";

function Conversation({ item }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [itemId, setItemId] = useState(item?.id);
  const transcript = useRef(null);

  useEffect(() => {
    const log = transcript.current;
    log.scrollTop = log.scrollHeight;
  }, [messages, pending]);

  async function send(event) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || pending) return;

    const history = messages.filter((message) => message.source !== "offline")
      .slice(-10).map(({ role, content }) => ({ role, content }));
    setMessages([...messages, { role: "user", content }]);
    setDraft("");
    setPending(true);

    const response = await sendChatMessage(content, history, itemId);
    setMessages((current) => [...current, {
      role: "assistant",
      content: response.reply,
      itemId: response.itemId,
      source: response.source,
    }]);
    if (response.source !== "offline") setItemId(response.itemId);
    setPending(false);
  }

  return (
    <Card className="ai-chat" aria-label="Waste Guide AI conversation">
      <div className="ai-transcript" ref={transcript} role="log" aria-label="Chat messages" tabIndex={0}>
        {messages.map((message, index) => (
          <div key={index} className={`ai-message ai-message--${message.role}`}>
            <span className="sr-only">{message.role === "user" ? "You: " : "Waste Guide AI: "}</span>
            <p>{message.content}</p>
            {getItem(message.itemId) && (
              <Button to={`/item/${message.itemId}`} variant="ghost">
                View disposal instructions
              </Button>
            )}
          </div>
        ))}
        {pending && <p>Getting an answer…</p>}
      </div>
      <form className="ai-composer" onSubmit={send}>
        <label className="sr-only" htmlFor="chat-question">Your question</label>
        <input
          id="chat-question"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={1000}
          placeholder={messages.length ? "Ask about another item…" : item ? `Ask about ${item.name.toLowerCase()}…` : "Ask about an item…"}
          required
        />
        <Button to="/identify" className="btn ai-camera" aria-label="Identify an item with a photo">
          <span aria-hidden="true" />
        </Button>
        <Button type="submit" disabled={pending || !draft.trim()}>Send</Button>
      </form>
    </Card>
  );
}

export default function AIChatPage() {
  const [params] = useSearchParams();
  const item = getItem(params.get("item"));

  return (
    <PageLayout
      title="Waste Guide AI"
      subtitle={item ? `Asking about ${item.name}` : "Ask a disposal question in plain language"}
      links={[NAV.home, NAV.backToSearch]}
    >
      <Conversation key={item?.id || "general"} item={item} />
    </PageLayout>
  );
}
