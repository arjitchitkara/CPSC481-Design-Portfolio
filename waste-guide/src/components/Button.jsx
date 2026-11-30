import { Link } from "react-router-dom";

/**
 * One button style for the whole app.
 *
 * Props:
 *   variant  "primary" (blue, default) | "dark" (navy) | "ghost" (outline)
 *   to       pass a route to make it a link, e.g. to="/search?q=oil"
 *   href     pass a full URL to open another site (e.g. Google Maps)
 *   onClick  normal click handler when it is not a link
 *   full     true makes it full width
 */
export default function Button({
  variant = "primary",
  to,
  href,
  onClick,
  full = false,
  type = "button",
  disabled = false,
  children,
  ...rest
}) {
  const className = `btn btn--${variant}${full ? " btn--full" : ""}`;

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
