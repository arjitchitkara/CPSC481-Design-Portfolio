import { getCityPhoto } from "../../data";

export default function CityPhoto({ item }) {
  const photo = getCityPhoto(item);
  if (!photo) return null;
  const [caption, imageUrl] = photo;
  return (
    <figure className="city-photo">
      <div className="city-photo__frame">
        <img src={imageUrl} alt={caption} loading="lazy" referrerPolicy="no-referrer" />
      </div>
      <figcaption>City example: {caption} · <a href={item.cityUrl || item.sourceUrl}>City of Calgary</a></figcaption>
    </figure>
  );
}
