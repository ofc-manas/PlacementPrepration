import { useState, useEffect, useCallback } from 'react';
import { aptitudeQuestions, AptitudeTopic } from '../data/aptitudeQuestions';
import { Brain, RotateCcw, ArrowRight, CheckCircle, XCircle, Clock } from 'lucide-react';

const topicLabels: Record<AptitudeTopic, string> = {
  Quantitative: 'Quantitative',
  Logical: 'Logical Reasoning',
  Verbal: 'Verbal',
  DataInterpretation: 'Data Interpretation',
};

const TIMER_SECONDS = 30;

export default function AptitudeTracker() {
  const [activeTopic, setActiveTopic] = useState<AptitudeTopic>('Quantitative');
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizDone, setQuizDone] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timer, setTimer] = useState(TIMER_SECONDS);
  const [scores, setScores] = useState<Record<string, number>>({});

  const questions = aptitudeQuestions.filter((q) => q.topic === activeTopic);

  useEffect(() => {
    const stored = localStorage.getItem('placement_apt_scores');
    if (stored) setScores(JSON.parse(stored));
  }, []);

  useEffect(() => {
    if (!quizStarted || quizDone) return;
    if (timer <= 0) {
      handleAnswer(null);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, quizStarted, quizDone]);

  function startQuiz() {
    setQuizStarted(true);
    setQuizDone(false);
    setCurrentQ(0);
    setSelected(null);
    setAnswers([]);
    setTimer(TIMER_SECONDS);
  }

  const handleAnswer = useCallback((ans: number | null) => {
    const newAnswers = [...answers, ans];
    setAnswers(newAnswers);

    if (currentQ + 1 >= questions.length) {
      finishQuiz(newAnswers);
    } else {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setTimer(TIMER_SECONDS);
    }
  }, [answers, currentQ, questions.length]);

  function finishQuiz(finalAnswers: (number | null)[]) {
    setQuizDone(true);
    setQuizStarted(false);
    const correct = finalAnswers.reduce((acc: number, ans: number | null, i: number) => {
      return ans === questions[i].correct ? acc + 1 : acc;
    }, 0);
    const score = Math.round((correct / questions.length) * 100);
    const newScores = { ...scores, [activeTopic]: score };
    setScores(newScores);
    localStorage.setItem('placement_apt_scores', JSON.stringify(newScores));
  }

  function retry() {
    startQuiz();
  }

  function nextTopic() {
    const topics: AptitudeTopic[] = ['Quantitative', 'Logical', 'Verbal', 'DataInterpretation'];
    const idx = topics.indexOf(activeTopic);
    const next = topics[(idx + 1) % topics.length];
    setActiveTopic(next);
    setQuizDone(false);
    setQuizStarted(false);
  }

  const q = questions[currentQ];
  const correctCount = answers.reduce((acc: number, ans: number | null, i: number) => (ans === questions[i]?.correct ? acc + 1 : acc), 0);
  const wrongCount = answers.length - correctCount;

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Aptitude Tracker</h1>
        <p className="text-slate-400 text-sm mb-6">Practice timed quizzes across key aptitude topics</p>

        {/* Topic Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(Object.keys(topicLabels) as AptitudeTopic[]).map((topic) => (
            <button
              key={topic}
              onClick={() => { setActiveTopic(topic); setQuizDone(false); setQuizStarted(false); }}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                activeTopic === topic ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {topicLabels[topic]}
              {scores[topic] !== undefined && (
                <span className="ml-2 text-xs opacity-70">({scores[topic]}%)</span>
              )}
            </button>
          ))}
        </div>

        {!quizStarted && !quizDone && (
          <div className="glow-card bg-[#111827] rounded-xl p-8 text-center">
            <Brain size={40} className="mx-auto mb-4 text-blue-400" />
            <h2 className="text-xl font-bold text-white mb-2">{topicLabels[activeTopic]}</h2>
            <p className="text-sm text-slate-400 mb-2">{questions.length} questions | {TIMER_SECONDS}s per question</p>
            {scores[activeTopic] !== undefined && (
              <p className="text-sm text-slate-500 mb-4">Best score: {scores[activeTopic]}%</p>
            )}
            <button onClick={startQuiz} className="btn-primary">Start Quiz</button>
          </div>
        )}

        {quizStarted && q && (
          <div className="glow-card bg-[#111827] rounded-xl p-6 animate-fade-in">
            {/* Timer & Progress */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm text-slate-400">Question {currentQ + 1} of {questions.length}</span>
              <div className="flex items-center gap-2">
                <Clock size={14} className={timer <= 10 ? 'text-red-400' : 'text-slate-400'} />
                <div className="relative w-10 h-10">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
                    <circle cx="20" cy="20" r="16" fill="none" stroke="#1E293B" strokeWidth="3" />
                    <circle cx="20" cy="20" r="16" fill="none" stroke={timer <= 10 ? '#EF4444' : '#3B82F6'} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(timer / TIMER_SECONDS) * 100.5} 100.5`} className="transition-all duration-1000" />
                  </svg>
                  <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${timer <= 10 ? 'text-red-400' : 'text-white'}`}>{timer}</span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-slate-800 rounded-full mb-6 overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: `${((currentQ) / questions.length) * 100}%` }} />
            </div>

            {/* Question */}
            <h3 className="text-base font-medium text-white mb-5 leading-relaxed">{q.question}</h3>

            {/* Options */}
            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all text-sm ${
                    selected === i
                      ? 'border-blue-500 bg-blue-500/10 text-blue-300'
                      : 'border-slate-700 bg-[#1E293B] text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <span className="font-medium text-slate-500 mr-2">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleAnswer(selected)}
              disabled={selected === null}
              className="btn-primary mt-6 w-full disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {currentQ + 1 >= questions.length ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        )}

        {quizDone && (
          <div className="space-y-6 animate-fade-in">
            {/* Score Summary */}
            <div className="glow-card bg-[#111827] rounded-xl p-8 text-center">
              <h2 className="text-xl font-bold text-white mb-4">Quiz Complete!</h2>
              <div className="text-5xl font-bold text-white mb-2">
                {correctCount}/{questions.length}
              </div>
              <p className="text-slate-400 text-sm mb-6">Score: {Math.round((correctCount / questions.length) * 100)}%</p>

              <div className="flex items-center justify-center gap-6 mb-6">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle size={18} /> {correctCount} Correct
                </div>
                <div className="flex items-center gap-2 text-red-400">
                  <XCircle size={18} /> {wrongCount} Wrong
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button onClick={retry} className="btn-secondary flex items-center gap-2">
                  <RotateCcw size={16} /> Retry
                </button>
                <button onClick={nextTopic} className="btn-primary flex items-center gap-2">
                  <ArrowRight size={16} /> Next Topic
                </button>
              </div>
            </div>

            {/* Topic-wise Accuracy */}
            <div className="glow-card bg-[#111827] rounded-xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Topic-wise Accuracy</h3>
              <div className="space-y-3">
                {(Object.keys(topicLabels) as AptitudeTopic[]).map((topic) => {
                  const score = scores[topic];
                  return (
                    <div key={topic}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-300">{topicLabels[topic]}</span>
                        <span className="text-xs text-slate-500">{score !== undefined ? `${score}%` : 'Not attempted'}</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: score !== undefined ? `${score}%` : '0%',
                            backgroundColor: score !== undefined ? (score >= 80 ? '#10B981' : score >= 50 ? '#F59E0B' : '#EF4444') : '#475569',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Answer Review */}
            <div className="glow-card bg-[#111827] rounded-xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Answer Review</h3>
              <div className="space-y-3">
                {questions.map((q, i) => {
                  const userAns = answers[i];
                  const isCorrect = userAns === q.correct;
                  return (
                    <div key={q.id} className="p-3 bg-[#1E293B] rounded-lg">
                      <div className="flex items-start gap-2">
                        {isCorrect ? (
                          <CheckCircle size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <div className="text-sm text-slate-300">{q.question}</div>
                          <div className="text-xs text-slate-500 mt-1">
                            Your answer: {userAns !== null ? q.options[userAns] : 'Skipped'}
                            {!isCorrect && ` | Correct: ${q.options[q.correct]}`}
                          </div>
                          <div className="text-xs text-slate-400 mt-1">{q.explanation}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
