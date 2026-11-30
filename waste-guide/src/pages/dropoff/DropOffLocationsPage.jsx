// OWNER: Drop-off person · Screen 11
import { PageLayout, UnderDevelopment, NAV } from "../../components";
import { getAllLocations } from "../../data";

export default function DropOffLocationsPage() {
  const locations = getAllLocations(); // TODO(Drop-off): map + location cards
  return (
    <PageLayout title="Drop-off locations" subtitle="Facilities that accept this item" links={[NAV.backToSearch, NAV.askAI]}>
      <UnderDevelopment screen={`Map and ${locations.length} locations`} owner="Drop-off person" />
    </PageLayout>
  );
}
