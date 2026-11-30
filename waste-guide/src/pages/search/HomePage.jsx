// OWNER: Search person · Screen 1 (Home)
// Starter version so the app runs. Replace or polish as needed.
import { PageLayout, SearchBar, Card, IconBadge, NAV } from "../../components";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <PageLayout
      hero
      title="What goes where?"
      subtitle="Search for an item and get clear, local disposal instructions."
      links={[NAV.home, NAV.howItWorks, NAV.askAI]}
    >
      <div style={{ maxWidth: 660 }} className="stack">
        <SearchBar />
        <div className="grid-2" style={{ marginTop: 32 }}>
          <Link to="/identify" style={{ textDecoration: "none" }}>
            <Card>
              <div className="card__head">
                <IconBadge>?</IconBadge>
                <h2 className="card__title">Identify with a photo</h2>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Upload or take a photo when you do not know the item’s name.
              </p>
            </Card>
          </Link>
          <Link to="/ai" style={{ textDecoration: "none" }}>
            <Card>
              <div className="card__head">
                <IconBadge>✓</IconBadge>
                <h2 className="card__title">Ask Waste Guide AI</h2>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Describe an item or ask a follow-up question about its condition.
              </p>
            </Card>
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
