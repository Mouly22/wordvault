'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Word, WordStatus } from '@/types';
import { StatusBadge } from './StatusBadge';

const STORAGE_URL = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/word-images`;

function wordToGradient(word: string): string {
  const gradients = [
    'from-indigo-500 to-violet-600',
    'from-cyan-500 to-indigo-500',
    'from-amber-500 to-rose-500',
    'from-emerald-500 to-cyan-500',
    'from-violet-500 to-pink-500',
    'from-blue-600 to-violet-500',
    'from-amber-600 to-amber-500',
    'from-teal-500 to-blue-500',
    'from-purple-500 to-indigo-500',
    'from-red-500 to-amber-500',
    'from-sky-600 to-emerald-500',
    'from-purple-600 to-pink-500',
  ];
  let hash = 0;
  for (let i = 0; i < word.length; i++) {
    hash = word.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
}

interface WordCardProps {
  word: Word;
  status: WordStatus;
}

export function WordCard({ word, status }: WordCardProps) {
  const [hasImage, setHasImage] = useState(true);
  const slug = word.word.toLowerCase();
  const gradient = wordToGradient(word.word);

  return (
    <Link
      href={`/words/${slug}`}
      className="group block rounded-2xl overflow-hidden border border-card-border hover:border-gold-500/40 hover:shadow-lg transition-all duration-200"
    >
      {/* Image / gradient header */}
      <div className="relative h-28 overflow-hidden">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${STORAGE_URL}/${slug}.png`}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setHasImage(false)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
            <span className="font-serif text-2xl font-bold text-white/80">
              {word.word[0]}
            </span>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Content */}
      <div className="p-3 bg-card">
        <h3 className="font-serif text-base font-bold text-foreground">
          {word.word}
        </h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {word.meaning}
        </p>
      </div>
    </Link>
  );
}
