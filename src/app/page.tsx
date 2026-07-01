'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { words } from '@/data/words';
import { useWordProgress } from '@/hooks/useWordProgress';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { StatCard } from '@/components/ui/StatCard';
import { DailyStreak } from '@/components/ui/DailyStreak';
import { WordCard } from '@/components/ui/WordCard';

export default function Home() {
  const { isLoaded, getStats, getDueWords, getWordProgress } = useWordProgress();
  const stats = getStats(words.length);
  const dueWordIds = getDueWords(words.map((w) => w.id));
  const dueWords = words.filter((w) => dueWordIds.includes(w.id));
  const percentage = Math.round((stats.mastered / stats.total) * 100);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-4xl mx-auto space-y-8">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Master 333 words. One day at a time.
          </p>
        </div>
        <DailyStreak />
      </div>

      {/* Progress Ring */}
      <div className="flex justify-center">
        <ProgressRing
          percentage={percentage}
          mastered={stats.mastered}
          total={stats.total}
        />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard value={stats.total} label="Total Words" />
        <StatCard
          value={stats.mastered}
          label="Mastered"
          colorClass="text-status-mastered"
        />
        <StatCard
          value={stats.reviewing}
          label="In Review"
          colorClass="text-status-reviewing"
        />
        <StatCard
          value={dueWordIds.length}
          label="Due Today"
          colorClass="text-rose"
        />
      </div>

      {/* Words Due Today */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Words due today</h2>
          <span className="text-sm text-muted-foreground">
            {dueWords.length} words
          </span>
        </div>

        {dueWords.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {dueWords.slice(0, 8).map((w) => (
              <WordCard
                key={w.id}
                word={w}
                status={getWordProgress(w.id).status}
              />
            ))}
          </div>
        ) : (
          <div className="bg-card border border-card-border rounded-2xl p-8 text-center">
            <p className="text-muted-foreground">
              No words due today. Start learning new words!
            </p>
          </div>
        )}
      </section>

      {/* Start Session CTA */}
      <Link
        href={dueWords.length > 0 ? '/review' : '/words'}
        className="flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-2xl transition-colors"
      >
        {dueWords.length > 0 ? "Start Today's Session" : 'Browse All Words'}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
