/*
  Team-only page at /dev/components showing every shared part.
  Copy the code from here when building your screens.
  Not part of the real app (remove the route before the final demo).
*/
import {
  PageLayout, Button, Card, IconBadge, HelpPanel, ImagePlaceholder,
  SearchBar, Notice, CartBadge, UnderDevelopment, NAV,
} from "../components";
import { getItem } from "../data";

const Section = ({ name, code, children }) => (
  <section style={{ marginBottom: 40 }}>
    <h2 style={{ fontSize: 18, marginBottom: 6 }}>{name}</h2>
    <pre style={{ fontSize: 12, background: "#fff", border: "1px solid var(--border)", padding: 10, overflowX: "auto", margin: "0 0 12px" }}>
      {code}
    </pre>
    {children}
  </section>
);

export default function ComponentsPreview() {
  const example = getItem("disposable-coffee-cup");

  return (
    <PageLayout
      title="Shared components"
      subtitle="Team reference: every building block, with the code to use it."
      links={[NAV.home, NAV.backToSearch, NAV.askAI]}
    >
      <Section name="PageLayout (wraps every page)" code={`<PageLayout title="Cardboard box" subtitle="A clean, empty box." links={[NAV.backToSearch, NAV.askAI]}>\n  ...page content\n</PageLayout>`}>
        <p style={{ fontSize: 14 }}>This page itself uses it: header, title, subtitle and spacing.</p>
      </Section>

      <Section name="Button" code={`<Button>Primary</Button>\n<Button variant="dark">Dark</Button>\n<Button variant="ghost">Ghost</Button>\n<Button to="/locations">Link to a page</Button>\n<Button href="https://maps.google.com">Open another site</Button>`}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Button>View disposal instructions</Button>
          <Button variant="dark">Upload from device</Button>
          <Button variant="ghost">Ghost button</Button>
          <Button to="/ai">Ask AI →</Button>
        </div>
      </Section>

      <Section name="SearchBar" code={`<SearchBar />\n<SearchBar initialValue="coffee cup" />`}>
        <div style={{ maxWidth: 660 }}><SearchBar /></div>
      </Section>

      <Section name="Card + IconBadge + ImagePlaceholder (grid-2 stacks on phones)" code={`<div className="grid-2">\n  <Card title="Preparation" icon="✓">\n    <p>{item.preparation}</p>\n    <ImagePlaceholder label={item.prepImageLabel} />\n  </Card>\n  <Card title="Where it goes" icon="▣">...</Card>\n</div>`}>
        <div className="grid-2">
          <Card title="Preparation" icon="✓">
            <p style={{ fontSize: 14, marginBottom: 12 }}>{example.preparation}</p>
            <ImagePlaceholder label={example.prepImageLabel} />
          </Card>
          <Card title="Where it goes" icon="▣">
            <p style={{ fontSize: 14, marginBottom: 12 }}>{example.whereItGoes}</p>
            <ImagePlaceholder label={example.whereImageLabel} />
          </Card>
        </div>
      </Section>

      <Section name="HelpPanel" code={`<HelpPanel title="Not the right item?" text="..." actions={<Button to="/ai">Go to Waste Guide AI</Button>} />\n<HelpPanel row text="Still unsure? ..." actions={<><Button to="/locations">Find drop-off location</Button><Button to="/ai">Ask AI →</Button></>} />`}>
        <div className="stack">
          <div style={{ maxWidth: 360 }}>
            <HelpPanel
              title="Not the right item?"
              text="Take a photo or describe the item to Waste Guide AI for help identifying it."
              actions={<Button to="/ai">Go to Waste Guide AI</Button>}
            />
          </div>
          <HelpPanel
            row
            text="Still unsure? Ask Waste Guide AI about this item."
            actions={<><Button to="/locations">Find drop-off location</Button><Button to="/ai">Ask AI →</Button></>}
          />
        </div>
      </Section>

      <Section name="Notice (warnings)" code={`<Notice>Condition changes where this goes.</Notice>\n<Notice type="danger">Never place it in a cart or pour it down a drain.</Notice>`}>
        <div className="stack">
          <Notice>Condition changes where this goes. Grease or food on it means green cart.</Notice>
          <Notice type="danger">Never place it in a cart or pour it down a drain.</Notice>
        </div>
      </Section>

      <Section name="CartBadge" code={`<CartBadge cart="blue" />  // blue | green | black | dropoff`}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <CartBadge cart="blue" /><CartBadge cart="green" /><CartBadge cart="black" /><CartBadge cart="dropoff" />
        </div>
      </Section>

      <Section name="IconBadge" code={`<IconBadge>?</IconBadge>  <IconBadge color="red">O</IconBadge>`}>
        <div style={{ display: "flex", gap: 10 }}>
          <IconBadge>✓</IconBadge><IconBadge>?</IconBadge><IconBadge>▣</IconBadge><IconBadge>AI</IconBadge><IconBadge color="red">O</IconBadge>
        </div>
      </Section>

      <Section name="Chat API (Flask)" code={`import { sendChatMessage } from "../data/api.js";\n\nconst { reply, itemId, source } = await sendChatMessage("my pizza box is greasy", history, "pizza-box");`}>
        <p style={{ fontSize: 14 }}>Needs the Flask server running. See the README, section “Run the backend”.</p>
      </Section>

      <Section name="UnderDevelopment (stub for unfinished parts)" code={`<UnderDevelopment screen="Map" owner="Drop-off person" />`}>
        <UnderDevelopment screen="Example screen" owner="Your name" />
      </Section>
    </PageLayout>
  );
}
