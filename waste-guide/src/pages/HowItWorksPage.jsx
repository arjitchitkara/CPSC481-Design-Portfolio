import { PageLayout, UnderDevelopment, NAV } from "../components";

export default function HowItWorksPage() {
  return (
    <PageLayout title="How it works" links={[NAV.home, NAV.askAI]}>
      <UnderDevelopment screen="How it works" />
    </PageLayout>
  );
}
