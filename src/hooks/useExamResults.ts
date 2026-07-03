'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ExamResult } from '@/types';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth-context';

const STORAGE_KEY = 'wordvault_exams';

function loadLocalExams(): ExamResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalExams(exams: ExamResult[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
}

export function useExamResults() {
  const { user } = useAuth();
  const [exams, setExams] = useState<ExamResult[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (user) {
      loadFromSupabase();
    } else {
      setExams(loadLocalExams());
      setIsLoaded(true);
    }

    async function loadFromSupabase() {
      const { data, error } = await supabase
        .from('exam_results')
        .select('*')
        .eq('user_id', user!.id)
        .order('date', { ascending: false });

      if (error) {
        console.error('Failed to load exams:', error);
        setExams(loadLocalExams());
      } else {
        setExams(
          (data ?? []).map((row) => ({
            id: row.id,
            date: row.date,
            score: row.score,
            total: row.total,
            timeTaken: row.time_taken,
            wrongWordIds: row.wrong_word_ids,
            mode: row.mode,
          }))
        );
      }
      setIsLoaded(true);
    }
  }, [user]);

  const saveExam = useCallback(
    async (exam: Omit<ExamResult, 'id'>) => {
      const id = crypto.randomUUID();
      const newExam: ExamResult = { ...exam, id };

      setExams((prev) => [newExam, ...prev]);

      if (user) {
        await supabase.from('exam_results').insert({
          id,
          user_id: user.id,
          date: exam.date,
          score: exam.score,
          total: exam.total,
          time_taken: exam.timeTaken,
          wrong_word_ids: exam.wrongWordIds,
          mode: exam.mode,
        });
      } else {
        const updated = [newExam, ...loadLocalExams()];
        saveLocalExams(updated);
      }

      return newExam;
    },
    [user]
  );

  return { exams, isLoaded, saveExam };
}
