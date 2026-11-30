// OWNER: AI + photo person · Screen 13
// Talks to Flask through sendChatMessage() in src/data/api.js.
import { useSearchParams } from "react-router-dom";
import { PageLayout, UnderDevelopment, NAV } from "../../components";
import { getItem } from "../../data";
// import { sendChatMessage } from "../../data/api.js";

export default function AIChatPage() {
  const [params] = useSearchParams();
  const item = getItem(params.get("item")); // item the user came from, if any

  // TODO(AI): keep messages in useState, call sendChatMessage(text, messages, item?.id),
  // then add the reply to the list. Show a "View disposal instructions" button when
  // the reply has an itemId.

  return (
    <PageLayout
      title="Waste Guide AI"
      subtitle={item ? `Asking about: ${item.name}` : "Ask a disposal question in plain language"}
      links={[NAV.home, NAV.backToSearch]}
    >
      <UnderDevelopment screen="Waste Guide AI chat" owner="AI + photo person" />
    </PageLayout>
  );
}
