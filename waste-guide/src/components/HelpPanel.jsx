/**
 * Light blue help box.
 * Used for "Not the right item?" (search results) and
 * "Still unsure? Ask Waste Guide AI about this item." (item pages).
 *
 * Props:
 *   title    optional heading
 *   text     the sentence
 *   actions  buttons to show (pass <Button> elements)
 *   row      true puts text and buttons on one line on desktop (item pages)
 */
export default function HelpPanel({ title, text, actions, row = false }) {
  return (
    <aside className={`help-panel${row ? " help-panel--row" : ""}`}>
      <div>
        {title && <h2 className="help-panel__title">{title}</h2>}
        {text && <p className="help-panel__text">{text}</p>}
      </div>
      {actions && <div className="help-panel__actions">{actions}</div>}
    </aside>
  );
}
