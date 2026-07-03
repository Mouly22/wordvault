'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { words } from '@/data/words';
import { useWordProgress } from '@/hooks/useWordProgress';
import { WordCard } from '@/components/ui/WordCard';
import type { WordStatus } from '@/types';

const filters: { label: string; value: WordStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'New', value: 'new' },
  { label: 'Learning', value: 'learning' },
  { label: 'Reviewing', value: 'reviewing' },
  { label: 'Mastered', value: 'mastered' },
];

export default function WordsPage() {
  return (
    <Suspense>
      <WordsContent />
    </Suspense>
  );
}

function WordsContent() {
  const { isLoaded, getWordProgress } = useWordProgress();
  const searchParams = useSearchParams();
  const initialFilter = (searchParams.get('filter') as WordStatus) || 'all';
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<WordStatus | 'all'>(initialFilter);

  const filteredWords = useMemo(() => {
    return words.filter((w) => {
      // Search filter
      const matchesSearch =
        search === '' ||
        w.word.toLowerCase().includes(search.toLowerCase()) ||
        w.meaning.toLowerCase().includes(search.toLowerCase());

      // Status filter
      if (!matchesSearch) return false;
      if (activeFilter === 'all') return true;

      const progress = getWordProgress(w.id);
      return progress.status === activeFilter;
    });
  }, [search, activeFilter, getWordProgress]);

  // Count per status for filter badges
  const counts = useMemo(() => {
    const c = { all: words.length, new: 0, learning: 0, reviewing: 0, mastered: 0 };
    for (const w of words) {
      const s = getWordProgress(w.id).status;
      c[s]++;
    }
    return c;
  }, [getWordProgress]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          All Words
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {words.length} words from Barron&apos;s GRE High-Frequency list
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search words or meanings..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-card border border-card-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/25 transition-colors"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none">
        {filters.map(({ label, value }) => {
          const isActive = activeFilter === value;
          return (
            <button
              key={value}
              onClick={() => setActiveFilter(value)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-gold-500 text-navy-950'
                  : 'bg-card border border-card-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {label}
              <span
                className={`text-xs ${
                  isActive ? 'text-navy-950/60' : 'text-muted-foreground'
                }`}
              >
                {counts[value]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Word Grid */}
      {filteredWords.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredWords.map((w) => (
            <WordCard
              key={w.id}
              word={w}
              status={getWordProgress(w.id).status}
            />
          ))}
        </div>
      ) : (
        <div className="bg-card border border-card-border rounded-2xl p-12 text-center">
          <p className="text-muted-foreground">
            No words match &ldquo;{search}&rdquo;
            {activeFilter !== 'all' ? ` in ${activeFilter}` : ''}.
          </p>
        </div>
      )}
    </div>
  );
}
