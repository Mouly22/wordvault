'use client';

import { useState, useEffect, useCallback } from 'react';
import type { WordProgress } from '@/types';

const STORAGE_KEY = 'wordvault_progress';

const REVIEW_INTERVALS: Record<number, number> = {
  1: 3,  // stage 1 → review after 3 days
  2: 7,  // stage 2 → review after 7 days
  3: 30, // stage 3 → review after 30 days
};

function getDefaultProgress(): WordProgress {
  return {
    status: 'new',
    stage: 0,
    learnedAt: null,
    nextReviewAt: null,
    reviewCount: 0,
  };
}

function addDays(date: Date, days: number): string {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.toISOString();
}

function loadProgress(): Record<string, WordProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: Record<string, WordProgress>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function useWordProgress() {
  const [progress, setProgress] = useState<Record<string, WordProgress>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setIsLoaded(true);
  }, []);

  const getWordProgress = useCallback(
    (wordId: number): WordProgress => {
      return progress[String(wordId)] ?? getDefaultProgress();
    },
    [progress]
  );

  const markAsLearned = useCallback(
    (wordId: number) => {
      const now = new Date();
      const updated: Record<string, WordProgress> = {
        ...progress,
        [String(wordId)]: {
          status: 'reviewing',
          stage: 1,
          learnedAt: now.toISOString(),
          nextReviewAt: addDays(now, REVIEW_INTERVALS[1]),
          reviewCount: 0,
        },
      };
      setProgress(updated);
      saveProgress(updated);
    },
    [progress]
  );

  const markReviewed = useCallback(
    (wordId: number, gotIt: boolean) => {
      const current = progress[String(wordId)] ?? getDefaultProgress();
      const now = new Date();

      let newStage = current.stage;
      let newStatus = current.status;
      let newNextReview: string | null = null;

      if (gotIt) {
        newStage = Math.min(current.stage + 1, 4) as WordProgress['stage'];
        if (newStage === 4) {
          newStatus = 'mastered';
          newNextReview = null;
        } else {
          newStatus = 'reviewing';
          newNextReview = addDays(now, REVIEW_INTERVALS[newStage]);
        }
      } else {
        // Need more practice — reschedule for tomorrow, keep same stage
        newNextReview = addDays(now, 1);
      }

      const updated: Record<string, WordProgress> = {
        ...progress,
        [String(wordId)]: {
          status: newStatus as WordProgress['status'],
          stage: newStage,
          learnedAt: current.learnedAt,
          nextReviewAt: newNextReview,
          reviewCount: current.reviewCount + 1,
        },
      };
      setProgress(updated);
      saveProgress(updated);
    },
    [progress]
  );

  const getDueWords = useCallback(
    (wordIds: number[]): number[] => {
      const today = new Date().toISOString().split('T')[0];
      return wordIds.filter((id) => {
        const p = progress[String(id)];
        if (!p || !p.nextReviewAt) return false;
        return p.nextReviewAt.split('T')[0] <= today;
      });
    },
    [progress]
  );

  const getStats = useCallback(
    (totalWords: number) => {
      let mastered = 0;
      let reviewing = 0;
      let learning = 0;

      for (const p of Object.values(progress)) {
        switch (p.status) {
          case 'mastered':
            mastered++;
            break;
          case 'reviewing':
            reviewing++;
            break;
          case 'learning':
            learning++;
            break;
        }
      }

      return {
        total: totalWords,
        mastered,
        reviewing,
        learning,
        newWords: totalWords - mastered - reviewing - learning,
      };
    },
    [progress]
  );

  return {
    progress,
    isLoaded,
    getWordProgress,
    markAsLearned,
    markReviewed,
    getDueWords,
    getStats,
  };
}
