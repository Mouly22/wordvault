'use client';

import { useParams, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
      {/* Back link */}
      <Link
        href="/words"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        All Words
      </Link>

      {/* Word Header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {word.word}
          </h1>
          {progress && <StatusBadge status={progress.status} />}
        </div>

        {/* Difficulty */}
        <span className="inline-block text-xs text-muted-foreground uppercase tracking-wider">
          {word.difficulty}
        </span>
      </div>

      {/* Unsplash Image */}
      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-card border border-card-border">
        <Image
          src={`https://source.unsplash.com/800x450/?${encodeURIComponent(word.imageKeyword)}`}
          alt={word.word}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Meaning */}
      <div className="space-y-2">
        <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          Meaning
        </h2>
        <p className="text-lg text-foreground leading-relaxed">
          {word.meaning}
        </p>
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
          <Link
            href={`/words/${prevWord.word.toLowerCase()}`}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="font-medium">{prevWord.word}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextWord ? (
          <Link
            href={`/words/${nextWord.word.toLowerCase()}`}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="font-medium">{nextWord.word}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
