import { Link, useSearchParams } from "react-router-dom";
import { PageLayout, NAV } from "../../components";
import { getDirectoryItems } from "../../data";
import "./home.css";

const alphabet = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "#"];
const directoryItems = getDirectoryItems();

function itemLetter(item) {
  const first = item.name.trim().charAt(0).toUpperCase();
  return /^[A-Z]$/.test(first) ? first : "#";
}

const groups = Object.fromEntries(alphabet.map((letter) => [letter, []]));
for (const item of directoryItems) groups[itemLetter(item)].push(item);
const availableLetters = alphabet.filter((letter) => groups[letter].length > 0);

export default function AZDirectoryPage() {
  const [params] = useSearchParams();
  const requestedLetter = (params.get("letter") || "A").toUpperCase();
  const letter = availableLetters.includes(requestedLetter) ? requestedLetter : "A";
  const entries = groups[letter];

  return (
    <PageLayout
      title="Browse items A–Z"
      subtitle={`Explore ${directoryItems.length.toLocaleString()} items by name.`}
      links={[NAV.home, NAV.backToSearch, NAV.askAI]}
    >
      <nav className="directory-alphabet" aria-label="Browse by letter">
        {availableLetters.map((choice) => (
          <Link
            key={choice}
            to={`/a-z?letter=${encodeURIComponent(choice)}`}
            className={`directory-alphabet__letter${choice === letter ? " directory-alphabet__letter--selected" : ""}`}
            aria-current={choice === letter ? "page" : undefined}
            aria-label={`${choice === "#" ? "Numbers and symbols" : choice}, ${groups[choice].length} ${groups[choice].length === 1 ? "item" : "items"}`}
          >
            {choice === "#" ? "0–9" : choice}
          </Link>
        ))}
      </nav>

      <div className="directory-heading">
        <h2>{letter === "#" ? "Numbers and symbols" : letter}</h2>
        <p>{entries.length} {entries.length === 1 ? "item" : "items"}</p>
      </div>
      <p className="directory-note">City of Calgary items open their official instructions in a new tab.</p>

      {entries.length ? (
        <ul className="directory-list">
          {entries.map((item) => (
            <li key={item.id || `${item.cityUrl}-${item.name}`}>
              {item.cityUrl ? (
                <a href={item.cityUrl} target="_blank" rel="noreferrer">
                  <span>{item.name}</span>
                  <span className="directory-list__source">Calgary.ca ↗</span>
                </a>
              ) : (
                <Link to={`/item/${item.id}`}>
                  <span>{item.name}</span>
                  <span className="directory-list__source">View instructions</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No items under this letter.</p>
      )}
    </PageLayout>
  );
}
