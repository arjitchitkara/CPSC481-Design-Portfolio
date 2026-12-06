// OWNER: Search person · Screen 1 (Home)
// Starter version so the app runs. Replace or polish as needed.
import { PageLayout, SearchBar, Card, IconBadge, NAV } from "../../components";
import { Link } from "react-router-dom";
import "./home.css";

export default function HomePage() {
  return (
    <PageLayout
      hero
      title="What goes where?"
      subtitle="Search for an item and get clear, local disposal instructions."
      links={[NAV.home, NAV.howItWorks, NAV.askAI]}
    >
      <div className="home-content">
        <SearchBar placeholder="Search an item, e.g. pizza box" />
        <p className="home-search-hint">Try “pizza box,” “coffee cup,” or “used motor oil.”</p>
        <p className="home-browse"><Link to="/a-z">Browse the full A–Z directory</Link></p>
        <div className="grid-2 home-actions">
          <Link to="/identify" className="home-action">
            <Card>
              <div className="card__head">
                <IconBadge>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" focusable="false">
                    <path d="M4 7h4l2-3h4l2 3h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
                    <circle cx="12" cy="13" r="3.25" />
                  </svg>
                </IconBadge>
                <h2 className="card__title">Identify with a photo</h2>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                Upload or take a photo when you do not know the item’s name.
              </p>
            </Card>
          </Link>
          <Link to="/ai" className="home-action">
            <Card>
              <div className="card__head">
                <IconBadge>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                    <path d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H9l-6 4V7a3 3 0 0 1 3-3Z" />
                    <path d="M8 9h8M8 13h5" />
                  </svg>
                </IconBadge>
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
