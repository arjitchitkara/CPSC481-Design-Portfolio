// OWNER: AI + photo person · Screen 15
import { PageLayout, UnderDevelopment, NAV } from "../../components";

export default function LikelyMatchPage() {
  return (
    <PageLayout title="We found a likely match" subtitle="Confirm the item before viewing disposal instructions." links={[NAV.backToPhoto, NAV.askAI]}>
      <UnderDevelopment screen="We found a likely match" owner="AI + photo person" />
    </PageLayout>
  );
}
