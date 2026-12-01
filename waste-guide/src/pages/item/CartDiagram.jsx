const cartStyles = {
  blue: { color: "#3e659b", label: "Blue cart" },
  green: { color: "#4c7839", label: "Green cart" },
  black: { color: "#292d32", label: "Black cart" },
};

export default function CartDiagram({ item }) {
  const carts = item.carts?.length ? item.carts : [item.cart];

  if (item.cart === "dropoff") {
    return (
      <div
        style={{
          minHeight: 220,
          display: "grid",
          placeContent: "center",
          textAlign: "center",
          background: "#fff0f0",
          padding: 20,
          marginTop: 16,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width="90"
          height="90"
          aria-hidden="true"
          style={{ margin: "0 auto" }}
        >
          <path
            d="M22 44 50 22 78 44V79H22Z"
            fill="none"
            stroke="#a52d3b"
            strokeWidth="5"
          />
          <path
            d="M42 79V57H58V79"
            fill="none"
            stroke="#a52d3b"
            strokeWidth="5"
          />
        </svg>
        <strong>Drop-off only</strong>
        <span>Do not place this item in any cart.</span>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Disposal carts"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 24,
        minHeight: 220,
        padding: 20,
        marginTop: 16,
        background: "#f3f5f7",
      }}
    >
      {carts.map((cart) => {
        const details = cartStyles[cart];

        if (!details) return null;

        return (
          <div key={cart} style={{ textAlign: "center" }}>
            <svg
              viewBox="0 0 100 130"
              width="80"
              height="104"
              aria-hidden="true"
              style={{ display: "block", margin: "0 auto 8px" }}
            >
              <path
                d="M23 30H77L71 108H29Z"
                fill={details.color}
              />
              <rect
                x="17"
                y="20"
                width="66"
                height="12"
                rx="4"
                fill={details.color}
              />
              <path
                d="M35 19V12H65V19"
                fill="none"
                stroke={details.color}
                strokeWidth="6"
              />
              <path
                d="M40 47V91M60 47V91"
                stroke="white"
                strokeOpacity=".5"
                strokeWidth="4"
              />
              <circle cx="33" cy="112" r="8" fill="#182535" />
              <circle cx="67" cy="112" r="8" fill="#182535" />
            </svg>

            <strong>{details.label}</strong>
          </div>
        );
      })}
    </div>
  );
}