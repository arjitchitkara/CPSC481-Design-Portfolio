import IconBadge from "./IconBadge.jsx";

/**
 * White box used for Preparation, Where it goes, result cards, etc.
 *
 * Props:
 *   title  optional heading inside the card
 *   icon   optional text for the round badge next to the title ("✓", "?", "▣", "AI")
 */
export default function Card({ title, icon, children, className = "", ...rest }) {
  return (
    <section className={`card ${className}`} {...rest}>
      {title && (
        <div className="card__head">
          {icon && <IconBadge>{icon}</IconBadge>}
          <h2 className="card__title">{title}</h2>
        </div>
      )}
      {children}
    </section>
  );
}
