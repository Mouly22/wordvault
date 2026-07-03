'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, PartyPopper, RotateCcw } from 'lucide-react';
import { words } from '@/data/words';
import { useWordProgress } from '@/hooks/useWordProgress';
import { FlashCard } from '@/components/ui/FlashCard';
import { recordActivity } from '@/components/ui/DailyStreak';

export default function ReviewPage() {
  const { isLoaded, getDueWords, getWordProgress, markReviewed, markAsLearned } =
    useWordProgress();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<{ gotIt: boolean; wordId: number }[]>([]);
  const [startTime] = useState(() => Date.now());
  const [completed, setCompleted] = useState(false);

  const dueWordIds = getDueWords(words.map((w) => w.id));

  // Also include words that are still 'new' if nothing is due
  const reviewWords = useMemo(() => {
    if (dueWordIds.length > 0) {
      return words.filter((w) => dueWordIds.includes(w.id));
    }
    // If no words due, pick first 10 new words
    const newWords = words.filter((w) => {
      const p = getWordProgress(w.id);
      return p.status === 'new';
    });
    return newWords.slice(0, 10);
  }, [dueWordIds, getWordProgress]);

  const currentWord = reviewWords[currentIndex];
  const totalCards = reviewWords.length;

  function handleGotIt() {
    if (!currentWord) return;
    const progress = getWordProgress(currentWord.id);
    if (progress.status === 'new') {
      markAsLearned(currentWord.id);
    } else {
      markReviewed(currentWord.id, true);
    }
    recordActivity();
    setResults((r) => [...r, { gotIt: true, wordId: currentWord.id }]);
    advance();
  }

  function handleNeedPractice() {
    if (!currentWord) return;
    const progress = getWordProgress(currentWord.id);
    if (progress.status !== 'new') {
      markReviewed(currentWord.id, false);
    }
    setResults((r) => [...r, { gotIt: false, wordId: currentWord.id }]);
    advance();
  }

  function advance() {
    if (currentIndex + 1 >= totalCards) {
      setCompleted(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  function restart() {
    setCurrentIndex(0);
    setResults([]);
    setCompleted(false);
  }

  // Confetti particles
  const [confetti, setConfetti] = useState<{ id: number; x: number; color: string; delay: number }[]>([]);
  useEffect(() => {
    if (completed) {
      const particles = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: ['#f59e0b', '#10b981', '#6366f1', '#f43f5e', '#3b82f6'][Math.floor(Math.random() * 5)],
        delay: Math.random() * 0.5,
      }));
      setConfetti(particles);
    }
  }, [completed]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (reviewWords.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
        <div className="w-16 h-16 rounded-full bg-status-mastered/10 flex items-center justify-center">
          <PartyPopper className="w-8 h-8 text-status-mastered" />
        </div>
        <h1 className="text-2xl font-bold text-center">All caught up!</h1>
        <p className="text-muted-foreground text-center max-w-sm">
          No words are due for review right now. Go learn some new words!
        </p>
        <Link
          href="/words"
          className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold rounded-2xl transition-colors"
        >
          Browse Words
        </Link>
      </div>
    );
  }

  if (completed) {
    const gotItCount = results.filter((r) => r.gotIt).length;
    const elapsed = Math.round((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;

    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4 relative overflow-hidden">
        {/* Confetti */}
        {confetti.map((p) => (
          <motion.div
            key={p.id}
            className="absolute top-0 w-2 h-2 rounded-full"
            style={{ left: `${p.x}%`, backgroundColor: p.color }}
            initial={{ y: -20, opacity: 1 }}
            animate={{ y: '100vh', opacity: 0, rotate: 360 }}
            transition={{ duration: 2 + Math.random(), delay: p.delay, ease: 'easeIn' }}
          />
        ))}

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="w-20 h-20 rounded-full bg-status-mastered/10 flex items-center justify-center"
        >
          <PartyPopper className="w-10 h-10 text-status-mastered" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-center"
        >
          Session Complete!
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-4 w-full max-w-sm"
        >
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-status-mastered">{gotItCount}</p>
            <p className="text-xs text-muted-foreground">Got it</p>
          </div>
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-rose">{totalCards - gotItCount}</p>
            <p className="text-xs text-muted-foreground">Practice</p>
          </div>
          <div className="bg-card border border-card-border rounded-2xl p-4 text-center">
            <p className="font-serif text-2xl font-bold text-foreground">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </p>
            <p className="text-xs text-muted-foreground">Time</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex gap-3 w-full max-w-sm"
        >
          <button
            onClick={restart}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border border-card-border text-muted-foreground font-semibold hover:bg-card transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Again
          </button>
          <Link
            href="/"
            className="flex-1 py-3 rounded-2xl bg-gold-500 hover:bg-gold-600 text-navy-950 font-semibold text-center transition-colors"
          >
            Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/"
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <span className="text-sm text-muted-foreground font-medium">
          {currentIndex + 1} of {totalCards}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-muted rounded-full mb-8 overflow-hidden">
        <motion.div
          className="h-full bg-gold-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((currentIndex) / totalCards) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Flash card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentWord.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <FlashCard
            word={currentWord}
            onGotIt={handleGotIt}
            onNeedPractice={handleNeedPractice}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
