// OWNER: Search person · Screens 2–5 and 17 (results + No Matches)
import { useSearchParams } from "react-router-dom";
import { PageLayout, SearchBar, HelpPanel, Button, UnderDevelopment, NAV } from "../../components";
import { searchItems } from "../../data";

export default function SearchResultsPage() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const results = searchItems(q); // TODO(Search): render these as result cards

  return (
    <PageLayout
      title="Search results"
      subtitle={q ? `Showing results for “${q}”` : "Search for an item"}
      links={[NAV.home, NAV.backToSearch, NAV.askAI]}
    >
      <div className="with-sidebar">
        <div className="stack">
          <SearchBar key={q} initialValue={q} />
          <UnderDevelopment
            screen={`Result cards (${results.length} match${results.length === 1 ? "" : "es"} found)`}
            owner="Search person"
          />
        </div>
        <HelpPanel
          title="Not the right item?"
          text="Take a photo or describe the item to Waste Guide AI for help identifying it."
          actions={<Button to="/ai">Go to Waste Guide AI</Button>}
        />
      </div>
    </PageLayout>
  );
}
