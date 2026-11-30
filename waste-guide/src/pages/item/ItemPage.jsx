// OWNER: Item pages person · Screens 6–10
// One template for every item. Data comes from src/data/items.json.
import { useParams } from "react-router-dom";
import { PageLayout, UnderDevelopment, NAV } from "../../components";
import { getItem } from "../../data";
import NotFoundPage from "../NotFoundPage.jsx";

export default function ItemPage() {
  const { id } = useParams();
  const item = getItem(id);
  if (!item) return <NotFoundPage />;

  return (
    <PageLayout title={item.name} subtitle={item.description} links={[NAV.backToSearch, NAV.askAI]}>
      {/* TODO(Item pages): Preparation card, Where it goes card, warning, help panel.
          Use <Card>, <ImagePlaceholder>, <Notice>, <CartBadge>, <HelpPanel>, <Button>.
          See /dev/components for examples. */}
      <UnderDevelopment screen="Item details" owner="Item pages person" />
    </PageLayout>
  );
}
