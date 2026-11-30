/**
 * Shows which cart an item goes in, with colour + icon + text.
 * cart: "blue" | "green" | "black" | "dropoff"
 */
const CARTS = {
  blue: { icon: "♻", label: "Blue cart" },
  green: { icon: "❦", label: "Green cart" },
  black: { icon: "🗑", label: "Black cart" },
  dropoff: { icon: "📍", label: "Drop-off only" },
};

export default function CartBadge({ cart }) {
  const info = CARTS[cart];
  if (!info) return null;
  return (
    <span className={`cart-badge cart-badge--${cart}`}>
      <span aria-hidden="true">{info.icon}</span>
      {info.label}
    </span>
  );
}
