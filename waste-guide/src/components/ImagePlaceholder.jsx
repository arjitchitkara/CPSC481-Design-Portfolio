/**
 * Grey box standing in for a photo or diagram (e.g. "BLUE CART DIAGRAM").
 * Swap for a real <img> later without changing the layout.
 *
 * Props:
 *   label   text shown in the box
 *   height  in px (default 180)
 *   src     optional real image; if given, it is shown instead
 *   alt     alt text for the real image
 */
export default function ImagePlaceholder({ label, height = 180, src, alt = "" }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt || label}
        style={{ width: "100%", height, objectFit: "cover", display: "block" }}
      />
    );
  }
  return (
    <div className="placeholder" style={{ height }} role="img" aria-label={label}>
      {label}
    </div>
  );
}
