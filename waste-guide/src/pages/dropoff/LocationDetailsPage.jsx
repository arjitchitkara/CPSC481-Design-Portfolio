// OWNER: Drop-off person · Screen 12
import { useParams } from "react-router-dom";
import { PageLayout, UnderDevelopment, NAV } from "../../components";
import { getLocation } from "../../data";
import NotFoundPage from "../NotFoundPage.jsx";

export default function LocationDetailsPage() {
  const { id } = useParams();
  const location = getLocation(id);
  if (!location) return <NotFoundPage />;

  return (
    <PageLayout title={location.name} subtitle={location.address} links={[NAV.backToLocations, NAV.askAI]}>
      <UnderDevelopment screen="Plan your visit" owner="Drop-off person" />
    </PageLayout>
  );
}
