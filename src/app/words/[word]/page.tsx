'use client';

import { useParams, useRouter } from 'next/navigation';
import { useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  BookmarkCheck,
  Check,
} from 'lucide-react';
import { words } from '@/data/words';
import { useWordProgress } from '@/hooks/useWordProgress';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SpacedRepetitionTimeline } from '@/components/ui/SpacedRepetitionTimeline';
import { WordImage } from '@/components/ui/WordImage';
import { MeaningHighlight } from '@/components/ui/MeaningHighlight';
import { EtymologyBreakdown } from '@/components/ui/EtymologyBreakdown';
import { WordPartsStrip } from '@/components/ui/WordPartsStrip';
import { recordActivity } from '@/components/ui/DailyStreak';

export default function WordDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = (params.word as string).toLowerCase();

  const { isLoaded, getWordProgress, markAsLearned, markReviewed } =
    useWordProgress();

  const wordIndex = useMemo(
    () => words.findIndex((w) => w.word.toLowerCase() === slug),
    [slug]
  );

  const word = words[wordIndex];
  const prevWord = wordIndex > 0 ? words[wordIndex - 1] : null;
  const nextWord = wordIndex < words.length - 1 ? words[wordIndex + 1] : null;

  const navigatePrev = useCallback(() => {
    if (prevWord) router.push(`/words/${prevWord.word.toLowerCase()}`);
  }, [prevWord, router]);

  const navigateNext = useCallback(() => {
    if (nextWord) router.push(`/words/${nextWord.word.toLowerCase()}`);
  }, [nextWord, router]);

  // Keyboard shortcuts: ← → arrow keys, also swipe support via browser back/forward
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      // Don't trigger if lightbox or any overlay is open
      if (document.querySelector('[data-lightbox]')) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigatePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateNext();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigatePrev, navigateNext]);

  // Swipe support for mobile
  useEffect(() => {
    let startX = 0;
    let startY = 0;

    function handleTouchStart(e: TouchEvent) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }

    function handleTouchEnd(e: TouchEvent) {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      // Only trigger if horizontal swipe is dominant and long enough
      if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx > 0) navigatePrev();
        else navigateNext();
      }
    }

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [navigatePrev, navigateNext]);

  if (!word) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-muted-foreground text-lg">Word not found.</p>
        <Link
          href="/words"
          className="text-gold-500 hover:underline text-sm font-medium"
        >
          Back to all words
        </Link>
      </div>
    );
  }

  const progress = isLoaded ? getWordProgress(word.id) : null;
  const isNew = !progress || progress.status === 'new';
  const isDue =
    progress?.nextReviewAt &&
    progress.nextReviewAt.split('T')[0] <=
      new Date().toISOString().split('T')[0];

  function handleMarkLearned() {
    markAsLearned(word.id);
    recordActivity();
  }

  function handleReviewed() {
    markReviewed(word.id, true);
    recordActivity();
    // Auto-advance to next word after a short delay
    if (nextWord) {
      setTimeout(() => {
        router.push(`/words/${nextWord.word.toLowerCase()}`);
      }, 600);
    }
  }

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-2xl mx-auto space-y-8">
      {/* Back link + word number */}
      <div className="flex items-center justify-between">
        <Link
          href="/words"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          All Words
        </Link>
        <span className="text-sm text-muted-foreground font-medium">
          {wordIndex + 1} / {words.length}
        </span>
      </div>

      {/* Word Header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {word.word}
          </h1>
          {progress && <StatusBadge status={progress.status} />}
        </div>

        {/* Pronunciation & Difficulty */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground italic">
            /{word.pronunciation}/
          </span>
          <span className="inline-block text-xs text-muted-foreground uppercase tracking-wider">
            {word.difficulty}
          </span>
        </div>

        {/* Word parts — always visible */}
        <WordPartsStrip word={word.word} />
      </div>

      {/* Word Image */}
      <WordImage word={word.word} keyword={word.imageKeyword} />

      {/* Meaning */}
      <div className="space-y-3">
        <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          Meaning
        </h2>
        <MeaningHighlight meaning={word.meaning} explanation={word.explanation} />
      </div>

      {/* Example Sentence */}
      <div className="space-y-2">
        <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          Example
        </h2>
        <blockquote className="text-base text-foreground/80 leading-relaxed italic border-l-2 border-gold-500 pl-4">
          &ldquo;{word.sentence}&rdquo;
        </blockquote>
      </div>

      {/* Etymology Breakdown */}
      <EtymologyBreakdown word={word.word} />

      {/* Spaced Repetition Timeline */}
      <div className="space-y-3">
        <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          Learning Progress
        </h2>
        <div className="bg-card border border-card-border rounded-2xl p-5">
          <SpacedRepetitionTimeline
            currentStage={progress?.stage ?? 0}
          />
        </div>
      </div>

      {/* Action Button */}
      {isLoaded && (
        <div>
          {isNew ? (
            <button
              onClick={handleMarkLearned}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-2xl transition-colors"
            >
              <BookmarkCheck className="w-5 h-5" />
              Mark as Learned
            </button>
          ) : isDue ? (
            <button
              onClick={handleReviewed}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-status-mastered hover:bg-status-mastered/90 text-white font-semibold rounded-2xl transition-colors"
            >
              <Check className="w-5 h-5" />
              Reviewed
            </button>
          ) : progress?.status === 'mastered' ? (
            <div className="bg-status-mastered/10 border border-status-mastered/30 rounded-2xl p-4 text-center">
              <p className="text-status-mastered font-semibold">
                You&apos;ve mastered this word!
              </p>
            </div>
          ) : (
            <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
              <p className="text-muted-foreground text-sm">
                Next review:{' '}
                {progress?.nextReviewAt
                  ? new Date(progress.nextReviewAt).toLocaleDateString(
                      'en-US',
                      { month: 'short', day: 'numeric' }
                    )
                  : '—'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Prev / Next Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-card-border">
        {prevWord ? (
          <button
            onClick={navigatePrev}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="font-medium">{prevWord.word}</span>
            <kbd className="hidden md:inline-block ml-1 px-1.5 py-0.5 text-[10px] bg-muted rounded border border-card-border">←</kbd>
          </button>
        ) : (
          <div />
        )}
        {nextWord ? (
          <button
            onClick={navigateNext}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <kbd className="hidden md:inline-block mr-1 px-1.5 py-0.5 text-[10px] bg-muted rounded border border-card-border">→</kbd>
            <span className="font-medium">{nextWord.word}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
