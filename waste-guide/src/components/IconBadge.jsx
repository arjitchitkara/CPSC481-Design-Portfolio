/**
 * Small round badge (the ✓ ? ▣ AI circles in our prototype).
 * color: "blue" (default) | "red"
 */
export default function IconBadge({ color = "blue", children }) {
  return (
    <span className={`icon-badge${color === "red" ? " icon-badge--red" : ""}`} aria-hidden="true">
      {children}
    </span>
  );
}
