'use client';

import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';

const STREAK_KEY = 'wordvault_streak';

interface StreakData {
  count: number;
  lastDate: string; // YYYY-MM-DD
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function loadStreak(): StreakData {
  if (typeof window === 'undefined') return { count: 0, lastDate: '' };
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) return { count: 0, lastDate: '' };
    return JSON.parse(raw);
  } catch {
    return { count: 0, lastDate: '' };
  }
}

export function recordActivity(): void {
  const today = getToday();
  const streak = loadStreak();

  if (streak.lastDate === today) return; // already recorded today

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  const newStreak: StreakData = {
    count: streak.lastDate === yesterdayStr ? streak.count + 1 : 1,
    lastDate: today,
  };

  localStorage.setItem(STREAK_KEY, JSON.stringify(newStreak));
}

export function DailyStreak() {
  const [streak, setStreak] = useState<StreakData>({ count: 0, lastDate: '' });

  useEffect(() => {
    setStreak(loadStreak());
  }, []);

  if (streak.count === 0) return null;

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[rgba(245,158,11,0.12)] border border-[rgba(245,158,11,0.35)]">
      <Flame className="w-4 h-4 text-gold-500" />
      <span className="text-sm font-bold text-gold-500">{streak.count}</span>
    </div>
  );
}
