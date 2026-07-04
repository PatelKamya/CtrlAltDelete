import { useEffect, useState } from 'react';
import { fetchQuestions } from '../api/client';

export default function QuickQuiz({ category, onAnswer, onComplete, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    fetchQuestions(category)
      .then(setQuestions)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category]);

  const q = questions[current];

  const handleSelect = (idx) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);

    const newAnswers = { ...answers, [q.id]: idx };
    setAnswers(newAnswers);
    onAnswer(current + 1, questions.length);

    setTimeout(() => {
      if (current + 1 >= questions.length) {
        onComplete(newAnswers);
      } else {
        setCurrent((c) => c + 1);
        setSelected(null);
        setRevealed(false);
      }
    }, 600);
  };

  if (loading) {
    return (
      <section className="panel">
        <p className="panel-status">Loading interrogation protocol...</p>
      </section>
    );
  }

  if (!q) return null;

  const progress = ((current + (revealed ? 1 : 0)) / questions.length) * 100;

  return (
    <section className="panel quiz-panel">
      <div className="panel-header">
        <span className="panel-step">EVIDENCE {current + 1} OF {questions.length}</span>
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2 className="quiz-question">{q.text}</h2>

      <div className="quiz-options">
        {q.options.map((opt, idx) => {
          const isSelected = selected === idx;
          const optData = opt;
          const isGreen = optData.green || (optData.weight !== undefined && optData.weight < 0);

          return (
            <button
              key={idx}
              type="button"
              className={`quiz-option ${isSelected ? 'selected' : ''} ${revealed && isSelected ? (isGreen ? 'option-green' : 'option-red') : ''}`}
              onClick={() => handleSelect(idx)}
              disabled={revealed}
            >
              <span className="option-marker">{String.fromCharCode(65 + idx)}</span>
              <span className="option-text">{opt.label}</span>
              {revealed && isSelected && (
                <span className="option-verdict">{isGreen ? '✓ logged' : '⚑ flagged'}</span>
              )}
            </button>
          );
        })}
      </div>

      <button type="button" className="btn-ghost" onClick={onBack}>
        ← Abort interrogation
      </button>
    </section>
  );
}
