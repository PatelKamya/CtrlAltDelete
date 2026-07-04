export default function Landing({ onBegin }) {
  return (
    <section className="landing">
      <div className="landing-glitch" aria-hidden="true">
        <span>CTRL</span>
        <span>ALT</span>
        <span>DELETE</span>
      </div>

      <h1 className="landing-title">
        <span className="title-line">Every relationship leaves</span>
        <span className="title-line title-accent">a trace.</span>
      </h1>

      <p className="landing-sub">
        CtrlAltDelete is a forensic diagnostic for whatever you're stuck in —
        situationships, friendships, jobs, family, roommates. Answer questions.
        Paste the receipts. We build the case. You get the verdict.
      </p>

      <div className="landing-stats">
        <div className="stat">
          <span className="stat-num">5</span>
          <span className="stat-label">contexts</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-num">0</span>
          <span className="stat-label">judgment on you</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-num">∞</span>
          <span className="stat-label">red flags tracked</span>
        </div>
      </div>

      <button type="button" className="btn-primary btn-glow" onClick={onBegin}>
        Open Case File
      </button>

      <p className="landing-disclaimer">
        We roast situations, never people. If something you describe sounds dangerous,
        we drop the bit immediately.
      </p>
    </section>
  );
}
