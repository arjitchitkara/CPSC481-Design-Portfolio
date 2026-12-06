import { useParams } from "react-router-dom";
import { Button, Card, PageLayout, NAV } from "../../components";
import { getCityGuidance, getCityGuidanceDate, getCityItem } from "../../data";
import NotFoundPage from "../NotFoundPage.jsx";
import "./home.css";

const dropOffDestinations = new Set([
  "Household hazardous waste drop-off",
  "City Eco Centre",
  "Bottle depot",
  "City landfill",
  "Special drop-off",
]);

export default function CityItemPage() {
  const { id } = useParams();
  const item = getCityItem(id);
  if (!item) return <NotFoundPage />;

  const guidance = getCityGuidance(item.cityUrl);
  const options = guidance?.options || [];
  const preparation = guidance?.preparation || [];
  const needsDropOff = options.some((option) => option.destinations.some((destination) => dropOffDestinations.has(destination)));
  const savedDate = new Date(getCityGuidanceDate()).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "America/Edmonton",
  });

  return (
    <PageLayout
      title={item.name}
      subtitle="City of Calgary household disposal guidance"
      links={[NAV.backToSearch, NAV.askAI]}
    >
      <div className="city-detail">
        <section className="city-detail__summary" aria-label="Disposal action">
          <h2>Where it goes</h2>
          <p>{guidance?.summary || "Disposal action needs review"}</p>
        </section>

        {options.length > 1 || options[0]?.condition ? (
          <div className="city-detail__options">
            {options.map((option, index) => (
              <Card key={`${option.condition}-${index}`} title={option.condition || (options.length > 1 ? `Option ${index + 1}` : "Disposal method")}>
                <p className="city-detail__destination">{option.destinations.join(" or ")}</p>
              </Card>
            ))}
          </div>
        ) : options.length === 0 ? (
          <Card title="Check before disposing">
            <p>The saved City page did not provide a clear disposal action for this item. Use the original City instructions below.</p>
          </Card>
        ) : null}

        {preparation.length > 0 && (
          <Card title="Preparation and exceptions">
            <ul className="city-detail__preparation">
              {preparation.map((step) => <li key={step}>{step}</li>)}
            </ul>
          </Card>
        )}

        {needsDropOff && (
          <Card title="Drop-off details">
            <p>Locations and hours are being added to this prototype. Check the current City instructions before making a trip.</p>
          </Card>
        )}

        <div className="city-detail__source">
          <p>Guidance saved from Calgary.ca on {savedDate}. City instructions may change.</p>
          <Button href={item.cityUrl}>Read current City instructions</Button>
        </div>
      </div>
    </PageLayout>
  );
}
