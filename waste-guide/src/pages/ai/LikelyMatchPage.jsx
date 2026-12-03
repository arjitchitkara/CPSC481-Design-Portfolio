import { useParams } from "react-router-dom";
import { Button, Card, NAV, PageLayout } from "../../components";
import { getItem } from "../../data";
import IdentifyFailedPage from "./IdentifyFailedPage.jsx";
import "./ai.css";

export default function LikelyMatchPage() {
  const { id } = useParams();
  const item = getItem(id);
  if (!item) return <IdentifyFailedPage />;

  return (
    <PageLayout
      title="We found a likely match"
      subtitle="Confirm the item before viewing disposal instructions."
      links={[NAV.backToPhoto, NAV.askAI]}
    >
      <div className="ai-match">
        <div className="ai-match-preview" aria-hidden="true">{item.name}</div>
        <Card title={item.name} className="ai-match-card">
          <p className="ai-match-status">Likely match</p>
          <p>Is this the item in your photo?</p>
          <div className="ai-actions">
            <Button to={`/item/${item.id}`}>Yes, show instructions</Button>
            <Button to="/identify" variant="dark">No, try again</Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}
