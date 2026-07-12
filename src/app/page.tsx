'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { words } from '@/data/words';
import { useWordProgress } from '@/hooks/useWordProgress';
import { useTheme } from '@/lib/theme-context';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { StatCard } from '@/components/ui/StatCard';
import { DailyStreak } from '@/components/ui/DailyStreak';
import { WordCard } from '@/components/ui/WordCard';

const STORAGE_URL = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/word-images`;

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Home() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const { isLoaded, getStats, getDueWords, getWordProgress } = useWordProgress();
  const stats = getStats(words.length);
  const dueWordIds = getDueWords(words.map((w) => w.id));
  const dueWords = words.filter((w) => dueWordIds.includes(w.id));
  const percentage = Math.round((stats.mastered / stats.total) * 100);

  // Word of the day — deterministic based on date
  const wordOfDay = useMemo(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    return words[dayOfYear % words.length];
  }, []);

  // Recently learned words (last 4)
  const recentWords = useMemo(() => {
    return words
      .filter((w) => {
        const p = getWordProgress(w.id);
        return p.status !== 'new' && p.learnedAt;
      })
      .sort((a, b) => {
        const pa = getWordProgress(a.id);
        const pb = getWordProgress(b.id);
        return (pb.learnedAt ?? '').localeCompare(pa.learnedAt ?? '');
      })
      .slice(0, 4);
  }, [getWordProgress]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            {getGreeting()}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Master 333 words. One day at a time.
          </p>
        </div>
        <div className="flex items-center gap-3 mt-1">
          <DailyStreak />
          <Link
            href={dueWords.length > 0 ? '/review' : '/words?filter=new'}
            className="hidden md:inline-flex items-center gap-2 py-2.5 px-5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-full transition-colors text-sm"
          >
            Start Today&apos;s Session
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Word of the Day — hero card */}
      <Link
        href={`/words/${wordOfDay.word.toLowerCase()}`}
        className="group block relative rounded-3xl overflow-hidden border border-card-border hover:border-gold-500/40 transition-all hover:shadow-xl"
      >
        <div className="relative h-48 md:h-56 overflow-hidden">
          {/* Animated ocean wave background */}
          <style>{`
            @keyframes wave-drift-1 { 0%,100% { transform: translateX(0); } 50% { transform: translateX(-30px); } }
            @keyframes wave-drift-2 { 0%,100% { transform: translateX(0); } 50% { transform: translateX(40px); } }
            @keyframes wave-drift-3 { 0%,100% { transform: translateX(0); } 50% { transform: translateX(-20px); } }
            .wave-1 { animation: wave-drift-1 6s ease-in-out infinite; }
            .wave-2 { animation: wave-drift-2 8s ease-in-out infinite; }
            .wave-3 { animation: wave-drift-3 10s ease-in-out infinite; }
          `}</style>
          <div className="absolute inset-0">
            <svg className="absolute inset-0 w-[120%] h-full -left-[10%]" viewBox="0 0 1440 320" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? "#1e293b" : "#e0e7ff"} />
                  <stop offset="50%" stopColor={isDark ? "#334155" : "#c7d2fe"} />
                  <stop offset="100%" stopColor={isDark ? "#d97706" : "#f59e0b"} />
                </linearGradient>
                <linearGradient id="wave-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={isDark ? "#1e293b" : "#dbeafe"} />
                  <stop offset="100%" stopColor={isDark ? "#f59e0b" : "#fbbf24"} />
                </linearGradient>
              </defs>
              <rect width="1440" height="320" fill={isDark ? "#0f172a" : "#eef2ff"} />
              <path className="wave-1" fill="url(#wave-grad-2)" fillOpacity={isDark ? "0.3" : "0.5"}
                d="M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,154.7C672,149,768,171,864,186.7C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
              <path className="wave-2" fill="url(#wave-grad-1)" fillOpacity={isDark ? "0.35" : "0.4"}
                d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,208C960,192,1056,160,1152,154.7C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
              <path className="wave-3" fill={isDark ? "#f59e0b" : "#fcd34d"} fillOpacity={isDark ? "0.15" : "0.35"}
                d="M0,256L48,261.3C96,267,192,277,288,272C384,267,480,245,576,234.7C672,224,768,224,864,234.7C960,245,1056,267,1152,261.3C1248,256,1344,224,1392,208L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
            </svg>
          </div>

          {/* Word image overlay */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${STORAGE_URL}/${wordOfDay.word.toLowerCase()}.png`}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${isDark ? 'opacity-30 mix-blend-overlay' : 'opacity-20 mix-blend-multiply'}`}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-gold-500" />
              <span className="text-xs text-gold-500 font-semibold uppercase tracking-wider">
                Word of the Day
              </span>
            </div>
            <h2 className={`font-serif text-3xl md:text-4xl font-bold drop-shadow-lg ${isDark ? 'text-white' : 'text-navy-900'}`}>
              {wordOfDay.word}
            </h2>
            <p className={`text-sm mt-1 max-w-md drop-shadow ${isDark ? 'text-white/80' : 'text-navy-700'}`}>
              {wordOfDay.meaning}
            </p>
          </div>
        </div>
      </Link>

      {/* Progress + Stats */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center">
        <div className="flex flex-col items-center">
          <ProgressRing
            percentage={percentage}
            mastered={stats.mastered}
            total={stats.total}
            size={180}
            strokeWidth={12}
          />
          <p className="text-sm text-muted-foreground mt-2">Mastered so far</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatCard value={stats.total} label="Total Words" href="/words" />
          <StatCard
            value={stats.mastered}
            label="Mastered"
            colorClass="text-status-mastered"
            href="/words?filter=mastered"
          />
          <StatCard
            value={stats.reviewing}
            label="In Review"
            colorClass="text-status-reviewing"
            href="/words?filter=reviewing"
          />
          <StatCard
            value={dueWordIds.length}
            label="Due Today"
            colorClass="text-rose"
            href="/review"
          />
        </div>
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href={dueWords.length > 0 ? '/review' : '/words?filter=new'}
          className="md:hidden flex-1 flex items-center justify-center gap-2 py-3.5 px-6 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-2xl transition-colors"
        >
          Start Today&apos;s Session
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/words"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 bg-card border border-card-border hover:border-gold-500/40 text-foreground font-semibold rounded-2xl transition-colors"
        >
          Browse All 333 Words
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Words Due Today */}
      {dueWords.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Words due today</h2>
            <span className="text-sm text-muted-foreground">
              {dueWords.length} words
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {dueWords.slice(0, 8).map((w) => (
              <WordCard
                key={w.id}
                word={w}
                status={getWordProgress(w.id).status}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Learned */}
      {recentWords.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Recently learned</h2>
            <Link href="/words?filter=reviewing" className="text-sm text-gold-500 hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {recentWords.map((w) => (
              <WordCard
                key={w.id}
                word={w}
                status={getWordProgress(w.id).status}
              />
            ))}
          </div>
        </section>
      )}

      {/* Explore — when nothing is due */}
      {dueWords.length === 0 && recentWords.length === 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Start exploring</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {words.slice(0, 8).map((w) => (
              <WordCard
                key={w.id}
                word={w}
                status={getWordProgress(w.id).status}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
