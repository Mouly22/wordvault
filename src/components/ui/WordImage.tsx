'use client';

import { BookOpen } from 'lucide-react';

// Generate a consistent gradient from the word string
function wordToGradient(word: string): { from: string; to: string } {
  const gradients = [
    { from: '#4f46e5', to: '#7c3aed' }, // indigo → violet
    { from: '#0891b2', to: '#6366f1' }, // cyan → indigo
    { from: '#d97706', to: '#f43f5e' }, // amber → rose
    { from: '#059669', to: '#0891b2' }, // emerald → cyan
    { from: '#7c3aed', to: '#db2777' }, // violet → pink
    { from: '#1d4ed8', to: '#7c3aed' }, // blue → violet
    { from: '#b45309', to: '#d97706' }, // amber dark → amber
    { from: '#0d9488', to: '#2563eb' }, // teal → blue
    { from: '#9333ea', to: '#4f46e5' }, // purple → indigo
    { from: '#dc2626', to: '#f59e0b' }, // red → amber
    { from: '#0369a1', to: '#059669' }, // sky → emerald
    { from: '#7e22ce', to: '#be185d' }, // purple → pink
  ];

  let hash = 0;
  for (let i = 0; i < word.length; i++) {
    hash = word.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
}

interface WordImageProps {
  word: string;
  keyword: string;
  className?: string;
}

export function WordImage({ word, keyword, className = '' }: WordImageProps) {
  const { from, to } = wordToGradient(word);

  return (
    <div
      className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden flex items-center justify-center ${className}`}
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
      }}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      {/* Word + keyword display */}
      <div className="relative flex flex-col items-center gap-3 text-white/90">
        <BookOpen className="w-10 h-10 text-white/40" />
        <span className="font-serif text-3xl font-bold tracking-tight text-white">
          {word}
        </span>
        <span className="text-sm text-white/50 italic">{keyword}</span>
      </div>
    </div>
  );
}
