// OWNER: Siddhartha · Item details, screens 6–10
// One reusable template using the group's existing item data.
import { useParams } from "react-router-dom";
import {
  PageLayout,
  Card,
  ImagePlaceholder,
  Notice,
  CartBadge,
  HelpPanel,
  Button,
  NAV,
} from "../../components";
import { getItem } from "../../data";
import NotFoundPage from "../NotFoundPage.jsx";
import ItemPicture from "./ItemPicture.jsx";
import CartDiagram from "./CartDiagram.jsx";

export default function ItemPage() {
  const { id } = useParams();
  const item = getItem(id);

  if (!item) return <NotFoundPage />;

  const itemQuery = encodeURIComponent(item.id);
  const aiPath = `/ai?item=${itemQuery}`;
  const locationsPath = `/locations?item=${itemQuery}`;

  // Mixed-material items display a badge for each relevant cart.
  const carts = item.carts?.length ? item.carts : [item.cart];

  return (
    <PageLayout
      title={item.name}
      subtitle={item.description}
      links={[NAV.backToSearch, NAV.askAI]}
    >
      <section aria-label="Disposal summary" style={{ marginBottom: 24 }}>
        <p>{item.summary}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {carts.map((cart) => (
            <CartBadge key={cart} cart={cart} />
          ))}
        </div>
      </section>

      <div className="grid-2">
        <Card title="Preparation" icon="✓">
          <p>{item.preparation}</p>
          <ItemPicture item={item} />
        </Card>

        <Card title="Where it goes" icon="▣">
          <p>{item.whereItGoes}</p>
          <CartDiagram item={item} />
        </Card>
      </div>

      {item.warning && (
        <div style={{ marginTop: 20 }}>
          <Notice type={item.warning.type}>
            {item.warning.text}
          </Notice>
        </div>
      )}

      <div style={{ marginTop: 24 }}>
        <HelpPanel
          row
          text={
            item.needsDropOff
              ? "This item needs a drop-off location. Find a location or ask Waste Guide AI for help."
              : "Still unsure? Ask Waste Guide AI about this item or find a drop-off location."
          }
          actions={
            <>
              <Button to={locationsPath}>Find drop-off</Button>
              <Button to={aiPath}>Ask AI →</Button>
            </>
          }
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <HelpPanel
          title="Not the right item?"
          text="Take a photo or describe your item to Waste Guide AI for help identifying it."
          actions={
            <Button to={aiPath}>Go to Waste Guide AI</Button>
          }
        />
      </div>
    </PageLayout>
  );
}