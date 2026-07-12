'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { words } from '@/data/words';
import { useExamResults } from '@/hooks/useExamResults';

type ExamMode = 'mcq' | 'fill-blank';
type ExamPhase = 'setup' | 'running' | 'results';

interface Question {
  wordId: number;
  word: string;
  correctAnswer: string;
  options?: string[]; // MCQ only
  sentence?: string;  // Fill-blank only
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateQuestions(count: number, mode: ExamMode): Question[] {
  const selected = shuffleArray(words).slice(0, count);

  return selected.map((w) => {
    if (mode === 'mcq') {
      const wrongOptions = shuffleArray(
        words.filter((o) => o.id !== w.id).map((o) => o.meaning)
      ).slice(0, 3);
      const options = shuffleArray([w.meaning, ...wrongOptions]);
      return {
        wordId: w.id,
        word: w.word,
        correctAnswer: w.meaning,
        options,
      };
    } else {
      const blankedSentence = w.sentence.replace(
        new RegExp(w.word, 'gi'),
        '_____'
      );
      return {
        wordId: w.id,
        word: w.word,
        correctAnswer: w.word.toLowerCase(),
        sentence: blankedSentence,
      };
    }
  });
}

export default function ExamPage() {
  const { saveExam } = useExamResults();
  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [mode, setMode] = useState<ExamMode>('mcq');
  const [questionCount, setQuestionCount] = useState(10);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [startTime, setStartTime] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [fillInput, setFillInput] = useState('');

  // Timer
  useEffect(() => {
    if (phase !== 'running') return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, startTime]);

  const currentQ = questions[currentIdx];

  const wrongWordIds = useMemo(() => {
    return questions
      .filter((q) => {
        const userAnswer = answers[q.wordId];
        if (!userAnswer) return true;
        if (mode === 'mcq') return userAnswer !== q.correctAnswer;
        return userAnswer.toLowerCase().trim() !== q.correctAnswer;
      })
      .map((q) => q.wordId);
  }, [questions, answers, mode]);

  const score = questions.length - wrongWordIds.length;

  function startExam() {
    const qs = generateQuestions(questionCount, mode);
    setQuestions(qs);
    setCurrentIdx(0);
    setAnswers({});
    setStartTime(Date.now());
    setElapsed(0);
    setFillInput('');
    setPhase('running');
  }

  function selectAnswer(answer: string) {
    setAnswers((prev) => ({ ...prev, [currentQ.wordId]: answer }));
    // Auto-advance after brief delay
    setTimeout(() => {
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx((i) => i + 1);
        setFillInput('');
      } else {
        finishExam();
      }
    }, 500);
  }

  function submitFillBlank() {
    if (!fillInput.trim()) return;
    selectAnswer(fillInput.trim().toLowerCase());
  }

  const finishExam = useCallback(() => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    setElapsed(timeTaken);
    setPhase('results');

    // Calculate wrong IDs at this point
    const wrong = questions
      .filter((q) => {
        const userAnswer = answers[q.wordId];
        if (!userAnswer) return true;
        if (mode === 'mcq') return userAnswer !== q.correctAnswer;
        return userAnswer.toLowerCase().trim() !== q.correctAnswer;
      })
      .map((q) => q.wordId);

    saveExam({
      date: new Date().toISOString(),
      score: questions.length - wrong.length,
      total: questions.length,
      timeTaken,
      wrongWordIds: wrong,
      mode,
    });
  }, [startTime, questions, answers, mode, saveExam]);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  // ── SETUP PHASE ──
  if (phase === 'setup') {
    return (
      <div className="px-4 md:px-8 py-6 md:py-10 max-w-lg mx-auto space-y-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Take an Exam</h1>
          <p className="text-muted-foreground text-sm mt-1">Test your vocabulary knowledge</p>
        </div>

        {/* Mode selection */}
        <div className="space-y-3">
          <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Mode</h2>
          <div className="grid grid-cols-2 gap-3">
            {(['mcq', 'fill-blank'] as ExamMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`p-4 rounded-2xl border text-left transition-colors ${
                  mode === m
                    ? 'border-gold-500 bg-gold-500/10'
                    : 'border-card-border bg-card hover:border-gold-500/30'
                }`}
              >
                <p className="font-semibold text-foreground">
                  {m === 'mcq' ? 'Multiple Choice' : 'Fill in the Blank'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {m === 'mcq'
                    ? 'Pick the correct meaning from 4 options'
                    : 'Type the word that fits the sentence'}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Question count */}
        <div className="space-y-3">
          <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
            Questions
          </h2>
          <div className="flex gap-2">
            {[10, 20, 40, 333].map((n) => (
              <button
                key={n}
                onClick={() => setQuestionCount(n)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  questionCount === n
                    ? 'bg-gold-500 text-navy-950'
                    : 'bg-card border border-card-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {n === 333 ? 'All' : n}
              </button>
            ))}
          </div>
        </div>

        {/* Start */}
        <button
          onClick={startExam}
          className="flex items-center justify-center gap-2 w-full py-3.5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-2xl transition-colors"
        >
          Start Exam
          <ArrowRight className="w-4 h-4" />
        </button>

        <Link
          href="/exam/history"
          className="block text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          View past results
        </Link>
      </div>
    );
  }

  // ── RUNNING PHASE ──
  if (phase === 'running' && currentQ) {
    return (
      <div className="px-4 md:px-8 py-6 md:py-10 max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setPhase('setup')}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quit
          </button>
          <span className="text-sm text-muted-foreground font-medium">
            Q{currentIdx + 1} / {questions.length}
          </span>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            {formatTime(elapsed)}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-muted rounded-full mb-8 overflow-hidden">
          <motion.div
            className="h-full bg-gold-500 rounded-full"
            animate={{ width: `${((currentIdx) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {mode === 'mcq' ? (
              <>
                {/* MCQ: show word, pick meaning */}
                <div className="bg-card border border-card-border rounded-2xl p-6 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    What does this word mean?
                  </p>
                  <h2 className="font-serif text-4xl font-bold text-foreground">
                    {currentQ.word}
                  </h2>
                </div>

                <div className="space-y-3">
                  {currentQ.options?.map((opt, i) => {
                    const selected = answers[currentQ.wordId] === opt;
                    const isCorrect = opt === currentQ.correctAnswer;
                    const answered = answers[currentQ.wordId] !== undefined;
                    return (
                      <button
                        key={i}
                        onClick={() => !answered && selectAnswer(opt)}
                        disabled={answered}
                        className={`w-full text-left p-4 rounded-xl border text-sm transition-colors ${
                          answered
                            ? isCorrect
                              ? 'border-status-mastered bg-status-mastered/10 text-foreground'
                              : selected
                              ? 'border-rose bg-rose/10 text-foreground'
                              : 'border-card-border bg-card text-muted-foreground'
                            : 'border-card-border bg-card hover:border-gold-500/30 text-foreground'
                        }`}
                      >
                        <span className="text-muted-foreground mr-2">
                          {String.fromCharCode(97 + i)})
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                {/* Fill-blank: show sentence, type word */}
                <div className="bg-card border border-card-border rounded-2xl p-6">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                    Fill in the blank
                  </p>
                  <p className="text-lg text-foreground leading-relaxed italic">
                    &ldquo;{currentQ.sentence}&rdquo;
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitFillBlank();
                  }}
                  className="flex gap-3"
                >
                  <input
                    type="text"
                    value={fillInput}
                    onChange={(e) => setFillInput(e.target.value)}
                    placeholder="Type the word..."
                    autoFocus
                    className="flex-1 px-4 py-3 bg-card border border-card-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/25"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-xl transition-colors"
                  >
                    Submit
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // ── RESULTS PHASE ──
  if (phase === 'results') {
    const percentage = Math.round((score / questions.length) * 100);
    const wrongWords = questions.filter((q) => wrongWordIds.includes(q.wordId));

    return (
      <div className="px-4 md:px-8 py-6 md:py-10 max-w-lg mx-auto space-y-8">
        {/* Score header */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-2"
        >
          <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${
            percentage >= 80 ? 'bg-status-mastered/10' : percentage >= 50 ? 'bg-gold-500/10' : 'bg-rose/10'
          }`}>
            <Trophy className={`w-10 h-10 ${
              percentage >= 80 ? 'text-status-mastered' : percentage >= 50 ? 'text-gold-500' : 'text-rose'
            }`} />
          </div>
          <h1 className="text-3xl font-bold">{percentage}%</h1>
          <p className="text-muted-foreground">
            {score} of {questions.length} correct
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-status-mastered">{score}</p>
            <p className="text-xs text-muted-foreground">Correct</p>
          </div>
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-rose">{wrongWordIds.length}</p>
            <p className="text-xs text-muted-foreground">Wrong</p>
          </div>
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-foreground">{formatTime(elapsed)}</p>
            <p className="text-xs text-muted-foreground">Time</p>
          </div>
        </div>

        {/* Wrong words */}
        {wrongWords.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Words to review ({wrongWords.length})
            </h2>
            <div className="space-y-2">
              {wrongWords.map((q) => {
                const word = words.find((w) => w.id === q.wordId);
                return (
                  <Link
                    key={q.wordId}
                    href={`/words/${q.word.toLowerCase()}`}
                    className="flex items-start gap-3 p-3 bg-card border border-card-border rounded-xl hover:border-gold-500/30 transition-colors"
                  >
                    <XCircle className="w-4 h-4 text-rose mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground text-sm">{q.word}</p>
                      <p className="text-xs text-muted-foreground">{word?.meaning}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => {
              setPhase('setup');
              setAnswers({});
              setCurrentIdx(0);
            }}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border border-card-border text-muted-foreground font-semibold hover:bg-card transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            New Exam
          </button>
          <Link
            href="/exam/history"
            className="flex-1 py-3 rounded-2xl bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold text-center transition-colors"
          >
            View History
          </Link>
        </div>
      </div>
    );
  }

  return null;
}
