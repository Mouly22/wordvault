'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Word } from '@/types';

interface FlashCardProps {
  word: Word;
  onGotIt: () => void;
  onNeedPractice: () => void;
}

export function FlashCard({ word, onGotIt, onNeedPractice }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Card */}
      <div
        className="w-full cursor-pointer [perspective:1200px]"
        onClick={() => !isFlipped && setIsFlipped(true)}
      >
        <div
          className="relative w-full min-h-[420px] md:min-h-[480px] transition-transform duration-600 [transform-style:preserve-3d]"
          style={{
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transitionDuration: '0.6s',
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Front */}
          <div className="absolute inset-0 rounded-3xl bg-card border border-card-border shadow-lg flex flex-col items-center justify-center p-8 [backface-visibility:hidden]">
            <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider">
              Tap to reveal
            </p>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground tracking-tight text-center">
              {word.word}
            </h2>
            <p className="text-sm text-muted-foreground mt-6 italic">
              /{word.pronunciation}/
            </p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 rounded-3xl bg-card border border-card-border shadow-lg flex flex-col items-center justify-center p-8 overflow-y-auto [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2 text-center">
              {word.word}
            </h3>
            <p className="text-sm text-muted-foreground italic mb-5">
              /{word.pronunciation}/
            </p>
            <div className="w-12 h-0.5 bg-gold-500/30 mb-5" />
            <p className="text-lg text-foreground font-medium text-center leading-relaxed mb-3">
              <span className="bg-gold-500/15 px-1 rounded">
                {word.meaning}
              </span>
            </p>
            {word.explanation && (
              <p className="text-sm text-muted-foreground text-center leading-relaxed mb-5">
                {word.explanation}
              </p>
            )}
            <blockquote className="text-sm text-foreground/70 italic text-center border-l-2 border-gold-500 pl-3 max-w-sm">
              &ldquo;{word.sentence}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      {isFlipped && (
        <motion.div
          className="flex gap-3 mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped(false);
              setTimeout(onNeedPractice, 300);
            }}
            className="flex-1 py-3.5 px-4 rounded-2xl border border-card-border text-muted-foreground font-semibold hover:bg-card transition-colors"
          >
            Need practice
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped(false);
              setTimeout(onGotIt, 300);
            }}
            className="flex-1 py-3.5 px-4 rounded-2xl bg-status-mastered text-white font-semibold hover:bg-status-mastered/90 transition-colors"
          >
            Got it ✓
          </button>
        </motion.div>
      )}
    </div>
  );
}
