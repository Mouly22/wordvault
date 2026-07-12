'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { words } from '@/data/words';
import { useWordProgress } from '@/hooks/useWordProgress';
import { StatusBadge } from '@/components/ui/StatusBadge';

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function getDateLabel(dateStr: string): string {
  const today = formatDate(new Date());
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = formatDate(tomorrow);

  if (dateStr === today) return 'Today';
  if (dateStr === tomorrowStr) return 'Tomorrow';

  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function isOverdue(dateStr: string): boolean {
  return dateStr < formatDate(new Date());
}

function isToday(dateStr: string): boolean {
  return dateStr === formatDate(new Date());
}

export default function SchedulePage() {
  const { isLoaded, getWordProgress } = useWordProgress();

  const schedule = useMemo(() => {
    const grouped: Record<string, { wordId: number; word: string; status: string }[]> = {};

    for (const w of words) {
      const p = getWordProgress(w.id);
      if (!p.nextReviewAt) continue;

      const dateKey = p.nextReviewAt.split('T')[0];
      if (!grouped[dateKey]) grouped[dateKey] = [];
      grouped[dateKey].push({
        wordId: w.id,
        word: w.word,
        status: p.status,
      });
    }

    // Sort by date
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, wordList]) => ({ date, words: wordList }));
  }, [getWordProgress]);

  const stats = useMemo(() => {
    let overdue = 0;
    let today = 0;
    let upcoming = 0;
    const todayStr = formatDate(new Date());

    for (const entry of schedule) {
      if (entry.date < todayStr) overdue += entry.words.length;
      else if (entry.date === todayStr) today += entry.words.length;
      else upcoming += entry.words.length;
    }

    return { overdue, today, upcoming, total: overdue + today + upcoming };
  }, [schedule]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">My Schedule</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Your 30-day learning roadmap
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
          <p className="font-serif text-2xl font-bold text-rose">{stats.overdue}</p>
          <p className="text-xs text-muted-foreground">Overdue</p>
        </div>
        <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
          <p className="font-serif text-2xl font-bold text-gold-500">{stats.today}</p>
          <p className="text-xs text-muted-foreground">Today</p>
        </div>
        <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
          <p className="font-serif text-2xl font-bold text-status-learning">{stats.upcoming}</p>
          <p className="text-xs text-muted-foreground">Upcoming</p>
        </div>
      </div>

      {/* Timeline */}
      {schedule.length > 0 ? (
        <div className="space-y-6">
          {schedule.map(({ date, words: dateWords }) => {
            const overdue = isOverdue(date);
            const todayHighlight = isToday(date);

            return (
              <div key={date}>
                {/* Date header */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-3 h-3 rounded-full flex-shrink-0 ${
                      overdue
                        ? 'bg-rose'
                        : todayHighlight
                        ? 'bg-gold-500 ring-4 ring-gold-500/20'
                        : 'bg-status-learning'
                    }`}
                  />
                  <h2
                    className={`text-sm font-bold uppercase tracking-wider ${
                      overdue
                        ? 'text-rose'
                        : todayHighlight
                        ? 'text-gold-500'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {getDateLabel(date)}
                  </h2>
                  <span className="text-xs text-muted-foreground">
                    {dateWords.length} word{dateWords.length !== 1 ? 's' : ''}
                  </span>
                  {overdue && (
                    <span className="text-xs bg-rose/10 text-rose px-2 py-0.5 rounded-full font-medium">
                      Overdue
                    </span>
                  )}
                </div>

                {/* Word list */}
                <div className="ml-6 border-l-2 border-card-border pl-4 space-y-2">
                  {dateWords.map((w) => (
                    <Link
                      key={w.wordId}
                      href={`/words/${w.word.toLowerCase()}`}
                      className="flex items-center justify-between p-3 bg-card border border-card-border rounded-xl hover:border-gold-500/30 transition-colors"
                    >
                      <span className="font-serif font-semibold text-foreground">
                        {w.word}
                      </span>
                      <StatusBadge status={w.status as 'reviewing' | 'learning' | 'new' | 'mastered'} />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-card border border-card-border rounded-2xl p-8 text-center space-y-4">
          <p className="text-muted-foreground">
            No words scheduled yet. Start learning to build your review schedule!
          </p>
          <Link
            href="/words"
            className="inline-block px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-full transition-colors text-sm"
          >
            Browse Words
          </Link>
        </div>
      )}
    </div>
  );
}
