// OWNER: AI + photo person · Screen 14
import { PageLayout, UnderDevelopment, NAV } from "../../components";

export default function IdentifyPage() {
  return (
    <PageLayout title="Identify an item" subtitle="Take a clear photo or upload one from your device." links={[NAV.home, NAV.howItWorks]}>
      <UnderDevelopment screen="Identify an item" owner="AI + photo person" />
    </PageLayout>
  );
}
