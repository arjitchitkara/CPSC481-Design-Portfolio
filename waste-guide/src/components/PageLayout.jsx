import { useEffect } from "react";
import Header from "./Header.jsx";

/**
 * Wrap every page in this. It adds the header, the page title,
 * the subtitle and the correct spacing for desktop and mobile.
 *
 * Props:
 *   title     page heading (h1)
 *   subtitle  small grey line under the title (optional)
 *   links     header links, e.g. [NAV.home, NAV.backToSearch, NAV.askAI]
 *   hero      true makes the title extra large (used on Home)
 *   children  the page content
 */
export default function PageLayout({ title, subtitle, links = [], hero = false, children }) {
  useEffect(() => {
    document.title = title ? `${title} · What Goes Where` : "What Goes Where";
  }, [title]);

  return (
    <>
      <Header links={links} />
      <main className="page">
        {title && (
          <div className="page__head">
            <h1 className={hero ? "page__title page__title--hero" : "page__title"}>{title}</h1>
            {subtitle && <p className="page__subtitle">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>
    </>
  );
}
