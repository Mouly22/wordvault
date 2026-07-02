'use client';

import { useState } from 'react';
import Image from 'next/image';
import { BookOpen, X, ZoomIn } from 'lucide-react';

function wordToGradient(word: string): { from: string; to: string } {
  const gradients = [
    { from: '#4f46e5', to: '#7c3aed' },
    { from: '#0891b2', to: '#6366f1' },
    { from: '#d97706', to: '#f43f5e' },
    { from: '#059669', to: '#0891b2' },
    { from: '#7c3aed', to: '#db2777' },
    { from: '#1d4ed8', to: '#7c3aed' },
    { from: '#b45309', to: '#d97706' },
    { from: '#0d9488', to: '#2563eb' },
    { from: '#9333ea', to: '#4f46e5' },
    { from: '#dc2626', to: '#f59e0b' },
    { from: '#0369a1', to: '#059669' },
    { from: '#7e22ce', to: '#be185d' },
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
  const slug = word.toLowerCase();
  const extensions = ['png', 'jpg', 'jpeg', 'webp'];
  const [extIndex, setExtIndex] = useState(0);
  const [hasImage, setHasImage] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const imagePath = `/images/${slug}.${extensions[extIndex]}`;

  if (hasImage) {
    return (
      <>
        <div
          className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-navy-50 dark:bg-navy-900 border border-card-border cursor-pointer group ${className}`}
          onClick={() => setExpanded(true)}
        >
          <Image
            src={imagePath}
            alt={word}
            fill
            className="object-contain"
            onError={() => {
              if (extIndex < extensions.length - 1) {
                setExtIndex(extIndex + 1);
              } else {
                setHasImage(false);
              }
            }}
            unoptimized
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-80 transition-opacity drop-shadow-lg" />
          </div>
        </div>

        {/* Fullscreen lightbox */}
        {expanded && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setExpanded(false)}
          >
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
              onClick={() => setExpanded(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
              <Image
                src={imagePath}
                alt={word}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden flex items-center justify-center ${className}`}
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
      }}
    >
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
