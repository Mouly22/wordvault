import Link from 'next/link';
import type { Word, WordStatus } from '@/types';
import { StatusBadge } from './StatusBadge';

interface WordCardProps {
  word: Word;
  status: WordStatus;
}

export function WordCard({ word, status }: WordCardProps) {
  return (
    <Link
      href={`/words/${word.word.toLowerCase()}`}
      className="block bg-card border border-card-border rounded-2xl p-4 hover:border-gold-500/35 transition-colors"
    >
      <h3 className="font-serif text-lg font-bold text-foreground">
        {word.word}
      </h3>
      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
        {word.meaning}
      </p>
      <div className="mt-3">
        <StatusBadge status={status} />
      </div>
    </Link>
  );
}
