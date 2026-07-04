export default function InputModeSelect({ categoryMeta, onSelect, onBack }) {
  return (
    <section className="panel input-mode-panel">
      <div className="panel-header">
        <span className="panel-step">STEP 02</span>
        <h2>Choose Your Evidence Path</h2>
        <p className="panel-desc">
          Investigating <strong>{categoryMeta?.label}</strong>. How deep do you want to go?
        </p>
      </div>

      <div className="mode-grid">
        <button type="button" className="mode-card" onClick={() => onSelect('quiz')}>
          <span className="mode-icon">▸▸</span>
          <span className="mode-title">Quick File</span>
          <span className="mode-desc">
            5 targeted multiple-choice questions. Low effort, high signal.
            Perfect for the group chat debrief.
          </span>
          <span className="mode-time">~2 min</span>
        </button>

        <button type="button" className="mode-card mode-card-accent" onClick={() => onSelect('text')}>
          <span className="mode-icon">⌗</span>
          <span className="mode-title">Deep Dive</span>
          <span className="mode-desc">
            Paste messages, describe the situation, dump the receipts.
            We scan the language for patterns.
          </span>
          <span className="mode-time">~5 min</span>
        </button>

        <button type="button" className="mode-card mode-card-full" onClick={() => onSelect('both')}>
          <span className="mode-icon">◈</span>
          <span className="mode-title">Full Investigation</span>
          <span className="mode-desc">
            Questions first, then your testimony. Maximum evidence density.
            The most accurate verdict.
          </span>
          <span className="mode-time">~7 min</span>
        </button>
      </div>

      <button type="button" className="btn-ghost" onClick={onBack}>
        ← Back to categories
      </button>
    </section>
  );
}
