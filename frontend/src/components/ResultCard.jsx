import { forwardRef } from 'react';

const CATEGORY_LABELS = {
  situationship: 'Situationship',
  friendship: 'Friendship',
  job: 'Work / Job',
  family: 'Family Dynamic',
  roommate: 'Roommate',
};

const ResultCard = forwardRef(function ResultCard({ result, category }, ref) {
  const date = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div ref={ref} className="result-card">
      <div className="result-card-header">
        <div className="result-logo">
          <span>Ctrl</span><span className="alt">Alt</span><span className="del">Delete</span>
        </div>
        <div className="result-meta">
          <span>CASE #{String(result.session_id || 'XXXX').slice(0, 8).toUpperCase()}</span>
          <span>{date}</span>
        </div>
      </div>

      <div className="result-card-body">
        <span className="result-category">{CATEGORY_LABELS[category] || category}</span>
        <h2 className="result-archetype">{result.archetype?.name}</h2>
        <p className="result-desc">{result.archetype?.description}</p>

        <div className="result-metrics">
          <div className="result-metric result-metric-red">
            <span className="metric-num">{result.red_flags}</span>
            <span className="metric-label">RED FLAGS</span>
          </div>
          <div className="result-metric result-metric-severity">
            <span className="metric-num">{result.severity}</span>
            <span className="metric-label">SEVERITY</span>
          </div>
          <div className="result-metric result-metric-green">
            <span className="metric-num">{result.green_flags}</span>
            <span className="metric-label">GREEN FLAGS</span>
          </div>
        </div>

        <p className="result-verdict">{result.verdict}</p>
      </div>

      <div className="result-card-footer">
        <span>ctrlaltdelete.app</span>
        <span className="result-stamp">VERIFIED TOXICITY REPORT</span>
      </div>
    </div>
  );
});

export default ResultCard;
