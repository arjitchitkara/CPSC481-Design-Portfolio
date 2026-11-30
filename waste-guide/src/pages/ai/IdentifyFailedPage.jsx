// OWNER: AI + photo person · Screen 16
import { PageLayout, UnderDevelopment, NAV } from "../../components";

export default function IdentifyFailedPage() {
  return (
    <PageLayout title="We couldn’t identify that item" subtitle="Choose another way to get the right disposal guidance." links={[NAV.home, NAV.askAI]}>
      <UnderDevelopment screen="We couldn’t identify that item" owner="AI + photo person" />
    </PageLayout>
  );
}
