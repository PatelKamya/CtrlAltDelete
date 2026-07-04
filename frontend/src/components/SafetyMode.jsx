export default function SafetyMode({ result, onReset }) {
  return (
    <section className="panel safety-panel">
      <div className="safety-header">
        <span className="safety-badge">PRIORITY OVERRIDE</span>
        <h2>This Isn't a Quiz Result</h2>
      </div>

      <p className="safety-message">{result.safety_message}</p>

      <p className="safety-body">
        What you described goes beyond "toxic vibes" into territory where you deserve
        real support — not a red flag count. We're stopping the investigation here
        because your safety matters more than any verdict.
      </p>

      <div className="safety-resources">
        <h3>Resources That Can Help</h3>
        <ul>
          {(result.resources || []).map((r, i) => (
            <li key={i} className="resource-item">
              <strong>{r.name}</strong>
              <span>{r.contact}</span>
              {r.url && (
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  Visit →
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="safety-reminder">
        <p>
          You are not overreacting for noticing something wrong.
          Trust what you're feeling. Reach out to someone you trust,
          or use one of the resources above.
        </p>
      </div>

      <button type="button" className="btn-ghost" onClick={onReset}>
        Return to home
      </button>
    </section>
  );
}
