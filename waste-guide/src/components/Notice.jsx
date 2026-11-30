/**
 * Warning line, e.g. "Condition changes where this goes" or
 * "Never place it in a cart or pour it down a drain".
 * Always shows an icon AND text so it does not rely on colour alone.
 *
 * Props:
 *   type  "warning" (amber, default) | "danger" (red)
 */
export default function Notice({ type = "warning", children }) {
  return (
    <div className={`notice${type === "danger" ? " notice--danger" : ""}`} role="note">
      <span className="notice__icon" aria-hidden="true">⚠</span>
      <span>{children}</span>
    </div>
  );
}
