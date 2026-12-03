import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, NAV, PageLayout } from "../../components";
import { getItem } from "../../data";
import { identifyPhoto } from "../../data/api.js";
import "./ai.css";

const FORMATS = "image/jpeg,image/png,image/webp";
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

function PhotoPreview({ photo }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    const objectUrl = URL.createObjectURL(photo);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [photo]);

  return url && <img className="ai-photo" src={url} alt="Selected item photo" />;
}

export default function IdentifyPage() {
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const request = useRef(null);
  const navigate = useNavigate();

  useEffect(() => () => request.current?.abort(), []);

  function selectPhoto(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    if (file.size > MAX_PHOTO_BYTES) {
      setPhoto(null);
      setError("Choose a photo that is 8 MB or smaller.");
      return;
    }
    setPhoto(file);
  }

  async function submit(event) {
    event.preventDefault();
    if (!photo || pending) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setError("");
    try {
      const itemId = await identifyPhoto(photo, controller.signal);
      if (controller.signal.aborted) return;
      const item = getItem(itemId);
      navigate(item ? `/identify/match/${item.id}` : "/identify/failed");
    } catch (failure) {
      if (!controller.signal.aborted) setError(failure.message);
    } finally {
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return (
    <PageLayout
      title="Identify an item"
      subtitle="Take a clear photo or upload one from your device."
      links={[NAV.home, NAV.howItWorks]}
    >
      <div className="ai-capture">
        <div className="ai-viewfinder">
          {photo ? <PhotoPreview photo={photo} /> : (
            <>
              <div className="ai-viewfinder-ring" aria-hidden="true" />
              <p>Centre one item in the frame</p>
            </>
          )}
        </div>
        <Card title="Add a photo" className="ai-capture-card">
          <form className="ai-form" onSubmit={submit}>
            <p id="photo-help">Use good lighting and keep labels or distinctive features visible.</p>
            <div className="ai-photo-actions">
              <label className="btn btn--primary ai-picker">
                Open camera
                <input className="sr-only" type="file" accept={FORMATS} capture="environment" disabled={pending} onChange={selectPhoto} aria-describedby="photo-help" />
              </label>
              <label className="btn btn--dark ai-picker">
                Upload from device
                <input className="sr-only" type="file" accept={FORMATS} disabled={pending} onChange={selectPhoto} aria-describedby="photo-help" />
              </label>
            </div>
            {error && <p className="ai-error" role="alert">{error}</p>}
            {photo && (
              <>
                <p>Your photo is sent to Google Gemini for identification.</p>
                <Button type="submit" disabled={pending} full>Identify item</Button>
              </>
            )}
            {pending && <p role="status">Checking your photo…</p>}
          </form>
        </Card>
      </div>
    </PageLayout>
  );
}
