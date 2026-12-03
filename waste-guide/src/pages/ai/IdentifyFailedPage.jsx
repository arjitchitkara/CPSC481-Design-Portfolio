import { Button, Card, NAV, PageLayout } from "../../components";
import "./ai.css";

export default function IdentifyFailedPage() {
  return (
    <PageLayout
      title="We couldn’t identify that item"
      subtitle="Choose another way to get the right disposal guidance."
      links={[NAV.home, NAV.askAI]}
    >
      <div className="grid-3 ai-recovery">
        <Card title="Take another photo" icon="↻">
          <p>Use brighter light and show the whole item.</p>
          <Button to="/identify">Retake photo</Button>
        </Card>
        <Card title="Search by name" icon="?">
          <p>Return to the main search bar and enter a few simple words.</p>
          <Button to="/" variant="dark">Back to search</Button>
        </Card>
        <Card title="Ask Waste Guide AI" icon="AI">
          <p>Explain what it is made of and how it was used.</p>
          <Button to="/ai" variant="dark">Ask AI</Button>
        </Card>
      </div>
    </PageLayout>
  );
}
