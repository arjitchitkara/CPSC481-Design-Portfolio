import { useParams } from "react-router-dom";
import { Button, Card, CartBadge, PageLayout, NAV } from "../../components";
import { getCityGuidance, getCityGuidanceDate, getCityItem } from "../../data";
import CartDiagram from "../item/CartDiagram.jsx";
import CityPhoto from "./CityPhoto.jsx";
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
  const carts = [...new Set(options.flatMap(option => option.destinations)
    .filter(destination => /^(Blue|Green|Black) cart$/.test(destination))
    .map(destination => destination.split(" ")[0].toLowerCase()))];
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
        <div className="grid-2">
          <Card title="Preparation" icon="✓">
            {preparation.length ? <ul className="city-detail__preparation">{preparation.map(step => <li key={step}>{step}</li>)}</ul> : <p>Check the City instructions for preparation steps.</p>}
            <CityPhoto item={item} />
          </Card>
          <Card title="Where it goes" icon="▣">
            {options.length > 1 || options[0]?.condition
              ? <ul className="city-detail__preparation">{options.map((option,index) => <li key={index}>{option.condition && <strong>{option.condition}: </strong>}{option.destinations.join(" or ")}</li>)}</ul>
              : <p>{guidance?.summary || "Check the City instructions before disposal."}</p>}
            {carts.length > 0 && <><div className="city-detail__badges">{carts.map(cart => <CartBadge key={cart} cart={cart} />)}</div><CartDiagram item={{carts}} /></>}
          </Card>
        </div>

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
