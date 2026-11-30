import { PageLayout, Button, NAV } from "../components";

export default function NotFoundPage() {
  return (
    <PageLayout title="Page not found" subtitle="We couldn’t find that page or item." links={[NAV.home, NAV.askAI]}>
      <div className="stack" style={{ maxWidth: 420 }}>
        <Button to="/">Back to home</Button>
        <Button to="/ai" variant="dark">Ask Waste Guide AI</Button>
      </div>
    </PageLayout>
  );
}
