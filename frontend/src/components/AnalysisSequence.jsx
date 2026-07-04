import { useEffect, useState } from 'react';
import { analyzeCase } from '../api/client';

const ANALYSIS_STAGES = [
  { label: 'Initializing forensic scan...', duration: 800 },
  { label: 'Cross-referencing behavioral patterns...', duration: 1000 },
  { label: 'Parsing communication markers...', duration: 1200 },
  { label: 'Calculating red flag density...', duration: 900 },
  { label: 'Identifying green flag anomalies...', duration: 700 },
  { label: 'Matching archetype signature...', duration: 1100 },
  { label: 'Compiling verdict dossier...', duration: 800 },
];

export default function AnalysisSequence({ category, inputMode, answers, freeText, onProgress, onComplete }) {
  const [stage, setStage] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let progressInterval;
    let stageTimeout;

    const runStages = async () => {
      for (let i = 0; i < ANALYSIS_STAGES.length; i++) {
        if (cancelled) return;
        setStage(i);
        setStageProgress(0);

        const { duration } = ANALYSIS_STAGES[i];
        const tickMs = 50;
        const ticks = duration / tickMs;
        let tick = 0;

        await new Promise((resolve) => {
          progressInterval = setInterval(() => {
            tick++;
            const prog = (tick / ticks) * 100;
            setStageProgress(prog);
            onProgress(Math.min(99, ((i + prog / 100) / ANALYSIS_STAGES.length) * 100));

            if (tick >= ticks) {
              clearInterval(progressInterval);
              resolve();
            }
          }, tickMs);
        });
      }

      if (cancelled) return;

      try {
        const result = await analyzeCase({
          category,
          input_mode: inputMode,
          answers: Object.keys(answers).length ? answers : null,
          free_text: freeText || null,
        });
        if (!cancelled) {
          onProgress(100);
          setTimeout(() => onComplete(result), 400);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    };

    stageTimeout = setTimeout(runStages, 300);

    return () => {
      cancelled = true;
      clearInterval(progressInterval);
      clearTimeout(stageTimeout);
    };
  }, [category, inputMode, answers, freeText, onProgress, onComplete]);

  if (error) {
    return (
      <section className="panel">
        <p className="panel-error">Analysis failed: {error}</p>
        <p className="panel-desc">Make sure the backend is running on port 8000.</p>
      </section>
    );
  }

  const current = ANALYSIS_STAGES[stage];

  return (
    <section className="panel analysis-panel">
      <div className="analysis-header">
        <span className="analysis-badge">ANALYSIS IN PROGRESS</span>
        <h2 className="analysis-title">Building Your Case</h2>
      </div>

      <div className="analysis-stage-list">
        {ANALYSIS_STAGES.map((s, i) => (
          <div
            key={i}
            className={`analysis-stage ${i < stage ? 'done' : ''} ${i === stage ? 'active' : ''}`}
          >
            <span className="stage-indicator">
              {i < stage ? '✓' : i === stage ? '◉' : '○'}
            </span>
            <span className="stage-label">{s.label}</span>
            {i === stage && (
              <div className="stage-bar">
                <div className="stage-bar-fill" style={{ width: `${stageProgress}%` }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="analysis-warning">
        Do not close this file. Verdict incoming.
      </p>
    </section>
  );
}
