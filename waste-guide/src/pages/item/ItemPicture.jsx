import CityPhoto from "../search/CityPhoto.jsx";

const pictures = {
  "used-motor-oil": {
    file: "used-motor-oil.jpg",
    alt: "Two motor-oil containers",
    author: "Hundehalter",
    source: "2oilcontainers_no_brand.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  dresser: {
    file: "dresser.jpg",
    alt: "A wooden chest of drawers",
    author: "Amcbride",
    source: "ChestOfDrawers.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "cardboard-box": {
    file: "cardboard-box.png",
    alt: "An illustration of a cardboard box",
    author: "JOGOS Public Assets",
    source: "Cardboard_box.png",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "disposable-coffee-cup": {
    file: "disposable-coffee-cup.jpg",
    alt: "A disposable paper coffee cup",
    author: "Henry Söderlund",
    source: "Smiling_paper_coffee_cup.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  "pizza-box": {
    file: "pizza-box.jpg",
    alt: "An open cardboard takeout box containing pizza",
    author: "Snowjam",
    source: "Take_Out_Pizza_in_Box.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export default function ItemPicture({ item }) {
  const picture = pictures[item.id];

  if (!picture) return <CityPhoto item={item} />;

  return (
    <figure style={{ margin: "16px 0 0" }}>
      <img
        src={`${import.meta.env.BASE_URL}images/items/${picture.file}`}
        alt={picture.alt}
        loading="lazy"
        style={{
          display: "block",
          width: "100%",
          height: 220,
          objectFit: "contain",
          background: "#f3f5f7",
          borderRadius: 4,
        }}
      />

      <figcaption
        style={{ marginTop: 8, fontSize: 12, lineHeight: 1.5 }}
      >
        Illustrative image ·{" "}
        <a
          href={`https://commons.wikimedia.org/wiki/File:${picture.source}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {picture.author} / Wikimedia Commons
        </a>
        {" · "}
        <a
          href={picture.licenseUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {picture.license}
        </a>
        {" · Unmodified"}
      </figcaption>
    </figure>
  );
}
