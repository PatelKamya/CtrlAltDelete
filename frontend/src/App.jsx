import { useState, useCallback } from 'react';
import Landing from './components/Landing';
import CategorySelect from './components/CategorySelect';
import InputModeSelect from './components/InputModeSelect';
import QuickQuiz from './components/QuickQuiz';
import FreeTextInput from './components/FreeTextInput';
import AnalysisSequence from './components/AnalysisSequence';
import VerdictReveal from './components/VerdictReveal';
import SafetyMode from './components/SafetyMode';
import EvidenceScanner from './components/EvidenceScanner';
import SignalMeter from './components/SignalMeter';
import './App.css';

const STEPS = {
  LANDING: 'landing',
  CATEGORY: 'category',
  INPUT_MODE: 'input_mode',
  QUIZ: 'quiz',
  TEXT: 'text',
  BOTH_QUIZ: 'both_quiz',
  BOTH_TEXT: 'both_text',
  ANALYZING: 'analyzing',
  VERDICT: 'verdict',
  SAFETY: 'safety',
};

export default function App() {
  const [step, setStep] = useState(STEPS.LANDING);
  const [category, setCategory] = useState(null);
  const [categoryMeta, setCategoryMeta] = useState(null);
  const [inputMode, setInputMode] = useState(null);
  const [answers, setAnswers] = useState({});
  const [freeText, setFreeText] = useState('');
  const [signalStrength, setSignalStrength] = useState(0);
  const [result, setResult] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const bumpSignal = useCallback((amount) => {
    setSignalStrength((prev) => Math.min(95, prev + amount));
  }, []);

  const handleCategorySelect = (cat, meta) => {
    setCategory(cat);
    setCategoryMeta(meta);
    setStep(STEPS.INPUT_MODE);
  };

  const handleInputModeSelect = (mode) => {
    setInputMode(mode);
    setAnswers({});
    setFreeText('');
    setSignalStrength(5);
    setQuestionIndex(0);
    if (mode === 'quiz') setStep(STEPS.QUIZ);
    else if (mode === 'text') setStep(STEPS.TEXT);
    else setStep(STEPS.BOTH_QUIZ);
  };

  const handleQuizComplete = (finalAnswers) => {
    setAnswers(finalAnswers);
    if (inputMode === 'both') {
      setStep(STEPS.BOTH_TEXT);
    } else {
      setStep(STEPS.ANALYZING);
    }
  };

  const handleTextSubmit = (text) => {
    setFreeText(text);
    setStep(STEPS.ANALYZING);
  };

  const handleAnalysisComplete = (analysisResult) => {
    setResult(analysisResult);
    setSignalStrength(analysisResult.signal_strength || 100);
    if (analysisResult.safety_mode) {
      setStep(STEPS.SAFETY);
    } else {
      setStep(STEPS.VERDICT);
    }
  };

  const reset = () => {
    setStep(STEPS.LANDING);
    setCategory(null);
    setCategoryMeta(null);
    setInputMode(null);
    setAnswers({});
    setFreeText('');
    setSignalStrength(0);
    setResult(null);
    setQuestionIndex(0);
  };

  const showScanner = ![STEPS.LANDING, STEPS.SAFETY].includes(step);
  const isAnalyzing = step === STEPS.ANALYZING;

  return (
    <div className={`app ${category ? `category-${category}` : ''}`}>
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <header className="app-header">
        <button type="button" className="logo-btn" onClick={reset}>
          <span className="logo-mark">Ctrl</span>
          <span className="logo-alt">Alt</span>
          <span className="logo-del">Delete</span>
        </button>
        {categoryMeta && step !== STEPS.LANDING && (
          <div className="case-file-badge">
            <span className="badge-label">CASE FILE</span>
            <span className="badge-value">{categoryMeta.investigator_title}</span>
          </div>
        )}
      </header>

      {showScanner && (
        <div className={`scanner-panel ${isAnalyzing ? 'scanner-active' : ''}`}>
          <EvidenceScanner
            signalStrength={signalStrength}
            isAnalyzing={isAnalyzing}
            pulseRate={1 + signalStrength / 50}
          />
          <SignalMeter strength={signalStrength} category={category} />
        </div>
      )}

      <main className="app-main">
        {step === STEPS.LANDING && (
          <Landing onBegin={() => setStep(STEPS.CATEGORY)} />
        )}
        {step === STEPS.CATEGORY && (
          <CategorySelect onSelect={handleCategorySelect} />
        )}
        {step === STEPS.INPUT_MODE && (
          <InputModeSelect
            categoryMeta={categoryMeta}
            onSelect={handleInputModeSelect}
            onBack={() => setStep(STEPS.CATEGORY)}
          />
        )}
        {(step === STEPS.QUIZ || step === STEPS.BOTH_QUIZ) && (
          <QuickQuiz
            category={category}
            onAnswer={(qIdx, total) => {
              setQuestionIndex(qIdx);
              setTotalQuestions(total);
              bumpSignal(12);
            }}
            onComplete={handleQuizComplete}
            onBack={() => setStep(STEPS.INPUT_MODE)}
          />
        )}
        {(step === STEPS.TEXT || step === STEPS.BOTH_TEXT) && (
          <FreeTextInput
            category={category}
            categoryMeta={categoryMeta}
            onSubmit={handleTextSubmit}
            onBack={() =>
              setStep(inputMode === 'both' ? STEPS.BOTH_QUIZ : STEPS.INPUT_MODE)
            }
            onTyping={() => bumpSignal(0.5)}
          />
        )}
        {step === STEPS.ANALYZING && (
          <AnalysisSequence
            category={category}
            inputMode={inputMode}
            answers={answers}
            freeText={freeText}
            onProgress={setSignalStrength}
            onComplete={handleAnalysisComplete}
          />
        )}
        {step === STEPS.VERDICT && result && (
          <VerdictReveal result={result} category={category} onReset={reset} />
        )}
        {step === STEPS.SAFETY && result && (
          <SafetyMode result={result} onReset={reset} />
        )}
      </main>

      {showScanner && totalQuestions > 0 && step !== STEPS.ANALYZING && (
        <footer className="progress-footer">
          <span className="progress-label">
            EVIDENCE LOG {questionIndex}/{totalQuestions}
          </span>
        </footer>
      )}
    </div>
  );
}
