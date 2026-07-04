import { useState } from 'react';

const PLACEHOLDERS = {
  situationship: "Paste the texts. The 'we should hang soon' messages. The 2am 'u up?' The silence after you asked what you are...",
  friendship: "Describe the dynamic. Who initiates? What happens when you're struggling vs. when they need something?",
  job: "Paste Slack messages, email threads, or describe the pattern — the scope creep, the ghost manager, the stolen credit...",
  family: "What's the dynamic? The guilt trips, the comparisons, what happens when you set a boundary...",
  roommate: "The passive-aggressive notes, the dishes, the guests, the bills — lay it out.",
};

export default function FreeTextInput({ category, categoryMeta, onSubmit, onBack, onTyping }) {
  const [text, setText] = useState('');
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    setText(e.target.value);
    setCharCount(e.target.value.length);
    if (e.target.value.length % 50 === 0) onTyping?.();
  };

  const handleSubmit = () => {
    if (text.trim().length < 20) return;
    onSubmit(text.trim());
  };

  return (
    <section className="panel text-panel">
      <div className="panel-header">
        <span className="panel-step">TESTIMONY</span>
        <h2>Submit Your Evidence</h2>
        <p className="panel-desc">
          {categoryMeta?.investigator_title} — describe the situation in your own words.
          Paste messages if you have them. The more detail, the sharper the diagnosis.
        </p>
      </div>

      <div className="text-input-wrap">
        <label htmlFor="testimony" className="sr-only">Your testimony</label>
        <textarea
          id="testimony"
          className="testimony-input"
          placeholder={PLACEHOLDERS[category] || 'Describe the situation...'}
          value={text}
          onChange={handleChange}
          rows={10}
        />
        <div className="text-meta">
          <span className={`char-count ${charCount >= 100 ? 'char-good' : ''}`}>
            {charCount} characters
          </span>
          {charCount >= 100 && <span className="char-hint">Signal density: elevated</span>}
        </div>
      </div>

      <details className="safety-notice">
        <summary>If you're describing danger, abuse, or self-harm — pause here.</summary>
        <p>
          This tool is not a crisis service. If you are in immediate danger, please
          reach out to a professional. <a href="https://www.thehotline.org" target="_blank" rel="noopener noreferrer">National Domestic Violence Hotline</a>: 1-800-799-7233.
          <br />
          <strong>You don't need to finish this investigation to get help.</strong>
        </p>
      </details>

      <div className="text-actions">
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={handleSubmit}
          disabled={text.trim().length < 20}
        >
          Submit to Lab
        </button>
      </div>

      <p className="text-privacy">
        Your testimony is analyzed for patterns, not stored for training.
        Be honest — we can't diagnose what you won't describe.
      </p>
    </section>
  );
}
