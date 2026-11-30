/**
 * Placeholder for screens that are not built yet.
 * The course allows "stubs" like this for parts we do not implement.
 */
export default function UnderDevelopment({ screen, owner }) {
  return (
    <div className="stub">
      <p>
        <strong>{screen}</strong> is under development.
      </p>
      {owner && <p style={{ marginTop: 6, fontSize: 13 }}>Owner: {owner}</p>}
    </div>
  );
}
