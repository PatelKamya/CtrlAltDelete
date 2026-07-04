import { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas';
import ResultCard from './ResultCard';

function encode(text) {
  return encodeURIComponent(text);
}

const SEVERITY_COLORS = {
  LOW: 'severity-low',
  MODERATE: 'severity-mod',
  HIGH: 'severity-high',
  CRITICAL: 'severity-critical',
};

export default function VerdictReveal({ result, category, onReset }) {
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 100);
    return () => clearTimeout(t);
  }, []);

  const shareUrl = `${window.location.origin}/session/${result.session_id}`;
  const shareText = result.share_text || `CtrlAltDelete: ${result.archetype?.name} — ${result.red_flags} red flags`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleExport = async () => {
    if (!cardRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#0a0a0a',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = `ctrlaltdelete-verdict-${result.archetype?.name?.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error(err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <section className={`panel verdict-panel ${revealed ? 'verdict-revealed' : ''}`}>
      <div className="verdict-flash" aria-hidden="true" />

      <div className="verdict-header">
        <span className="verdict-stamp">VERDICT DELIVERED</span>
        <h2 className="verdict-archetype">{result.archetype?.name}</h2>
        <p className="verdict-archetype-desc">{result.archetype?.description}</p>
      </div>

      <div className="verdict-stats">
        <div className="verdict-stat verdict-stat-red">
          <span className="verdict-stat-num">{result.red_flags}</span>
          <span className="verdict-stat-label">Red Flags</span>
        </div>
        <div className={`verdict-severity ${SEVERITY_COLORS[result.severity] || ''}`}>
          <span className="severity-label">SEVERITY</span>
          <span className="severity-value">{result.severity}</span>
        </div>
        <div className="verdict-stat verdict-stat-green">
          <span className="verdict-stat-num">{result.green_flags}</span>
          <span className="verdict-stat-label">Green Flags</span>
        </div>
      </div>

      <blockquote className="verdict-quote">{result.verdict}</blockquote>

      <div className="evidence-columns">
        {result.red_evidence?.length > 0 && (
          <div className="evidence-col evidence-red">
            <h3>⚑ Flagged Evidence</h3>
            <ul>
              {result.red_evidence.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {result.green_evidence?.length > 0 && (
          <div className="evidence-col evidence-green">
            <h3>✓ Cleared Evidence</h3>
            <ul>
              {result.green_evidence.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="share-section">
        <h3>Share the Verdict</h3>
        <p className="share-desc">Screenshot-ready. Group chat ammunition. Handle responsibly.</p>

        <ResultCard ref={cardRef} result={result} category={category} />

        <div className="share-actions">
          <button type="button" className="btn-primary" onClick={handleExport} disabled={exporting}>
            {exporting ? 'Rendering...' : '↓ Download PNG'}
          </button>
          <button type="button" className="btn-secondary" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy Verdict Text'}
          </button>
          <button type="button" className="btn-secondary" onClick={handleCopyLink}>
            {linkCopied ? 'Link Copied!' : 'Copy Share Link'}
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${encode(shareText)}&url=${encode(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-social btn-social-x"
          >
            Share on X
          </a>
          <a
            href={`https://wa.me/?text=${encode(shareText + ' ' + shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-social btn-social-wa"
          >
            Share on WhatsApp
          </a>
          <button type="button" className="btn-ghost" onClick={onReset}>
            New Case File
          </button>
        </div>
      </div>
    </section>
  );
}
