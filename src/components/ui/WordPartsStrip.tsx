'use client';

import { allEtymology } from '@/data/all-etymology';

interface WordPartsStripProps {
  word: string;
}

export function WordPartsStrip({ word }: WordPartsStripProps) {
  const data = allEtymology[word.toLowerCase()];
  if (!data) return null;

  const { prefix, root, suffix } = data.word_breakdown;

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {prefix && (
        <>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 text-xs">
            <span className="font-bold text-blue-500">{prefix.part}</span>
            <span className="text-blue-500/70">({prefix.meaning})</span>
          </span>
          <span className="text-muted-foreground/30 text-xs">+</span>
        </>
      )}
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gold-500/10 text-xs">
        <span className="font-bold text-gold-500">{root.part}</span>
        <span className="text-gold-500/70">({root.meaning})</span>
      </span>
      {suffix && (
        <>
          <span className="text-muted-foreground/30 text-xs">+</span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-status-mastered/10 text-xs">
            <span className="font-bold text-status-mastered">{suffix.part}</span>
            <span className="text-status-mastered/70">({suffix.meaning})</span>
          </span>
        </>
      )}
    </div>
  );
}
