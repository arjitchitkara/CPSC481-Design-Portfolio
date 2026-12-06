// OWNER: Search person · Screens 2–5 and 17 (results + No Matches)
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { PageLayout, SearchBar, HelpPanel, Button, Card, IconBadge, NAV } from "../../components";
import { searchItems } from "../../data";
import "./home.css";

function ResultCard({ item }) {
  return (
    <Card className="search-result">
      <div className="search-result__content">
        <IconBadge>{item.letter || item.name.charAt(0)}</IconBadge>
        <div className="search-result__details">
          <h3 className="search-result__title">{item.name}</h3>
          {!item.cityUrl && <p className="search-result__description">{item.description}</p>}
          <p className="search-result__summary">
            {item.cityUrl && <strong>Where it goes: </strong>}
            {item.summary}
          </p>
          {item.cityUrl ? (
            <>
              <Button to={`/city-item/${item.cityId}`} aria-label={`View disposal instructions for ${item.name}`}>
                View disposal instructions
              </Button>
              <p className="search-result__source">Based on City of Calgary guidance</p>
            </>
          ) : (
            <Button to={`/item/${item.id}`}>View disposal instructions</Button>
          )}
        </div>
      </div>
    </Card>
  );
}

function ResultsList({ results, query }) {
  const [visibleCount, setVisibleCount] = useState(20);
  const visibleResults = results.slice(0, visibleCount);

  return (
    <>
      <p className="search-results__count" role="status" aria-live="polite">
        {results.length} {results.length === 1 ? "match" : "matches"} for “{query}”
        {results.length > visibleCount && ` · Showing first ${visibleCount}`}
      </p>
      <div className="search-results__list">
        <h2 className="search-results__section">Best match</h2>
        <ResultCard key={visibleResults[0].id || visibleResults[0].cityUrl + visibleResults[0].name} item={visibleResults[0]} />
        {visibleResults.length > 1 && <h2 className="search-results__section">Other matches</h2>}
        {visibleResults.slice(1).map((item) => <ResultCard key={item.id || item.cityUrl + item.name} item={item} />)}
      </div>
      {results.length > visibleCount && (
        <div className="search-results__more">
          <Button onClick={() => setVisibleCount((count) => count + 20)}>Show more results</Button>
        </div>
      )}
    </>
  );
}

export default function SearchResultsPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const q = (params.get("q") || "").trim();
  const results = searchItems(q);
  const hasQuery = q.length > 0;

  useEffect(() => {
    if (q) {
      sessionStorage.setItem("waste-guide-last-search", q);
    } else {
      const previousQuery = sessionStorage.getItem("waste-guide-last-search");
      if (previousQuery) navigate(`/search?q=${encodeURIComponent(previousQuery)}`, { replace: true });
    }
  }, [navigate, q]);

  return (
    <PageLayout
      title="Search results"
      subtitle={hasQuery ? `Showing results for “${q}”` : "Search for an item to see its disposal instructions."}
      links={[NAV.home, NAV.backToSearch, NAV.askAI]}
    >
      <div className="with-sidebar">
        <div className="stack">
          <SearchBar key={`input:${q}`} initialValue={q} placeholder="Search an item, e.g. pizza box" />
          <Link to="/a-z" className="search-directory-link">Browse the full A–Z directory</Link>

          {!hasQuery ? (
            <Card title="Search for an item">
              <p>Enter an item name to see its disposal instructions.</p>
            </Card>
          ) : results.length > 0 ? (
            <ResultsList key={`results:${q}`} results={results} query={q} />
          ) : (
            <Card title="No Matches">
              <p className="sr-only" role="status" aria-live="polite">No matches for “{q}”.</p>
              <p>Try a different item name, browse the A–Z directory, take a photo, or ask Waste Guide AI.</p>
            </Card>
          )}
        </div>

        <HelpPanel
          title="Not the right item?"
          text="Take a photo or describe the item to Waste Guide AI for help identifying it."
          actions={
            <>
              <Button to="/ai">Go to Waste Guide AI</Button>
              <Link to="/identify" className="search-help-photo">Identify with a photo</Link>
            </>
          }
        />
      </div>
    </PageLayout>
  );
}
