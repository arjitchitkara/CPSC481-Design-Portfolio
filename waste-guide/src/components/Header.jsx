import { Link } from "react-router-dom";

/**
 * Top bar shown on every page.
 *
 * Props:
 *   links: array of { label, to } shown on the right.
 *          Each page passes its own links, like the Canva screens
 *          (e.g. Home · Back to search · Ask AI).
 */
export default function Header({ links = [] }) {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand" aria-label="What Goes Where home">
          <span className="header__city">CITY OF CALGARY</span>
          <span className="header__app">What Goes Where</span>
        </Link>

        {links.length > 0 && (
          <nav className="header__nav" aria-label="Page navigation">
            {links.map((link, i) => (
              <span key={link.label}>
                {i > 0 && <span className="header__dot" aria-hidden="true">·&nbsp;</span>}
                <Link to={link.to}>{link.label}</Link>
              </span>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
