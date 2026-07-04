export default function SignalMeter({ strength, category }) {
  const level =
    strength < 25 ? 'nominal' :
    strength < 50 ? 'elevated' :
    strength < 75 ? 'critical' :
    'maximum';

  const labels = {
    nominal: 'SIGNAL: NOMINAL',
    elevated: 'SIGNAL: ELEVATED',
    critical: 'SIGNAL: CRITICAL',
    maximum: 'SIGNAL: MAXIMUM',
  };

  return (
    <div className={`signal-meter signal-${level} ${category ? `meter-${category}` : ''}`}>
      <div className="signal-header">
        <span className="signal-label">{labels[level]}</span>
        <span className="signal-value">{Math.round(strength)}%</span>
      </div>
      <div className="signal-track">
        <div className="signal-fill" style={{ width: `${strength}%` }} />
        <div className="signal-threshold" style={{ left: '25%' }} />
        <div className="signal-threshold" style={{ left: '50%' }} />
        <div className="signal-threshold" style={{ left: '75%' }} />
      </div>
      <div className="signal-legend">
        <span>clean</span>
        <span>suspicious</span>
        <span>compromised</span>
        <span>toxic</span>
      </div>
    </div>
  );
}
