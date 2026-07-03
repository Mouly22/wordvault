'use client';

import { useState, useEffect, useCallback } from 'react';
import type { WordProgress } from '@/types';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth-context';

const STORAGE_KEY = 'wordvault_progress';

const REVIEW_INTERVALS: Record<number, number> = {
  1: 3,
  2: 7,
  3: 30,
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

// localStorage helpers (fallback for non-logged-in users)
function loadLocalProgress(): Record<string, WordProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLocalProgress(progress: Record<string, WordProgress>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function useWordProgress() {
  const { user } = useAuth();
  const [progress, setProgress] = useState<Record<string, WordProgress>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress — from Supabase if logged in, localStorage otherwise
  useEffect(() => {
    if (user) {
      loadFromSupabase();
    } else {
      setProgress(loadLocalProgress());
      setIsLoaded(true);
    }

    async function loadFromSupabase() {
      const { data, error } = await supabase
        .from('word_progress')
        .select('*')
        .eq('user_id', user!.id);

      if (error) {
        console.error('Failed to load progress:', error);
        setProgress(loadLocalProgress());
      } else {
        const map: Record<string, WordProgress> = {};
        for (const row of data ?? []) {
          map[String(row.word_id)] = {
            status: row.status,
            stage: row.stage,
            learnedAt: row.learned_at,
            nextReviewAt: row.next_review_at,
            reviewCount: row.review_count,
          };
        }
        setProgress(map);
      }
      setIsLoaded(true);
    }
  }, [user]);

  // Save a single word's progress to Supabase
  const saveToSupabase = useCallback(
    async (wordId: number, wp: WordProgress) => {
      if (!user) return;
      await supabase.from('word_progress').upsert(
        {
          user_id: user.id,
          word_id: wordId,
          status: wp.status,
          stage: wp.stage,
          learned_at: wp.learnedAt,
          next_review_at: wp.nextReviewAt,
          review_count: wp.reviewCount,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,word_id' }
      );
    },
    [user]
  );

  const getWordProgress = useCallback(
    (wordId: number): WordProgress => {
      return progress[String(wordId)] ?? getDefaultProgress();
    },
    [progress]
  );

  const markAsLearned = useCallback(
    (wordId: number) => {
      const now = new Date();
      const wp: WordProgress = {
        status: 'reviewing',
        stage: 1,
        learnedAt: now.toISOString(),
        nextReviewAt: addDays(now, REVIEW_INTERVALS[1]),
        reviewCount: 0,
      };
      const updated = { ...progress, [String(wordId)]: wp };
      setProgress(updated);

      if (user) {
        saveToSupabase(wordId, wp);
      } else {
        saveLocalProgress(updated);
      }
    },
    [progress, user, saveToSupabase]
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
        newNextReview = addDays(now, 1);
      }

      const wp: WordProgress = {
        status: newStatus as WordProgress['status'],
        stage: newStage,
        learnedAt: current.learnedAt,
        nextReviewAt: newNextReview,
        reviewCount: current.reviewCount + 1,
      };
      const updated = { ...progress, [String(wordId)]: wp };
      setProgress(updated);

      if (user) {
        saveToSupabase(wordId, wp);
      } else {
        saveLocalProgress(updated);
      }
    },
    [progress, user, saveToSupabase]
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
