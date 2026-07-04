'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, ChevronUp, Trophy, Clock, XCircle } from 'lucide-react';
import { useExamResults } from '@/hooks/useExamResults';
import { words } from '@/data/words';

export default function ExamHistoryPage() {
  const { exams, isLoaded } = useExamResults();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Stats
  const totalExams = exams.length;
  const bestScore = totalExams > 0
    ? Math.max(...exams.map((e) => Math.round((e.score / e.total) * 100)))
    : 0;
  const avgScore = totalExams > 0
    ? Math.round(exams.reduce((sum, e) => sum + (e.score / e.total) * 100, 0) / totalExams)
    : 0;

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/exam"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Exam
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Exam History</h1>
        </div>
      </div>

      {/* Summary stats */}
      {totalExams > 0 && (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-foreground">{totalExams}</p>
            <p className="text-xs text-muted-foreground">Exams Taken</p>
          </div>
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-status-mastered">{bestScore}%</p>
            <p className="text-xs text-muted-foreground">Best Score</p>
          </div>
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-gold-500">{avgScore}%</p>
            <p className="text-xs text-muted-foreground">Average</p>
          </div>
        </div>
      )}

      {/* Score trend (last 10 exams as bars) */}
      {exams.length > 1 && (
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
            Score Trend
          </h2>
          <div className="bg-card border border-card-border rounded-2xl p-4">
            <div className="flex items-end gap-1.5 h-20">
              {exams.slice(0, 10).reverse().map((exam) => {
                const pct = Math.round((exam.score / exam.total) * 100);
                return (
                  <div
                    key={exam.id}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-[10px] text-muted-foreground">{pct}%</span>
                    <div
                      className={`w-full rounded-t-sm ${
                        pct >= 80
                          ? 'bg-status-mastered'
                          : pct >= 50
                          ? 'bg-gold-500'
                          : 'bg-rose'
                      }`}
                      style={{ height: `${Math.max(pct * 0.6, 4)}px` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Exam list */}
      {exams.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
            All Results
          </h2>
          {exams.map((exam) => {
            const pct = Math.round((exam.score / exam.total) * 100);
            const isExpanded = expandedId === exam.id;
            const wrongWords = exam.wrongWordIds
              .map((id) => words.find((w) => w.id === id))
              .filter(Boolean);
            const date = new Date(exam.date);

            return (
              <div
                key={exam.id}
                className="bg-card border border-card-border rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : exam.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        pct >= 80
                          ? 'bg-status-mastered/10'
                          : pct >= 50
                          ? 'bg-gold-500/10'
                          : 'bg-rose/10'
                      }`}
                    >
                      <Trophy
                        className={`w-5 h-5 ${
                          pct >= 80
                            ? 'text-status-mastered'
                            : pct >= 50
                            ? 'text-gold-500'
                            : 'text-rose'
                        }`}
                      />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-foreground">
                        {pct}% — {exam.score}/{exam.total}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {date.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}{' '}
                        · {exam.mode === 'mcq' ? 'MCQ' : 'Fill-blank'} ·{' '}
                        <Clock className="w-3 h-3 inline" />{' '}
                        {Math.floor(exam.timeTaken / 60)}:{(exam.timeTaken % 60).toString().padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>

                {isExpanded && wrongWords.length > 0 && (
                  <div className="px-4 pb-4 space-y-2 border-t border-card-border pt-3">
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                      Wrong answers ({wrongWords.length})
                    </p>
                    {wrongWords.map((w) =>
                      w ? (
                        <Link
                          key={w.id}
                          href={`/words/${w.word.toLowerCase()}`}
                          className="flex items-center gap-2 text-sm hover:text-gold-500 transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5 text-rose flex-shrink-0" />
                          <span className="font-medium">{w.word}</span>
                          <span className="text-muted-foreground">— {w.meaning}</span>
                        </Link>
                      ) : null
                    )}
                  </div>
                )}

                {isExpanded && wrongWords.length === 0 && (
                  <div className="px-4 pb-4 border-t border-card-border pt-3">
                    <p className="text-sm text-status-mastered">Perfect score! No wrong answers.</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-card border border-card-border rounded-2xl p-8 text-center">
          <p className="text-muted-foreground">No exams taken yet.</p>
          <Link
            href="/exam"
            className="inline-block mt-4 px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-full transition-colors text-sm"
          >
            Take your first exam
          </Link>
        </div>
      )}
    </div>
  );
}
