'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { BookOpen, X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { words as allWords } from '@/data/words';

const STORAGE_URL = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/word-images`;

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

const EXTS = ['png', 'jpg', 'jpeg', 'webp'];

/* ── Lightbox image: tries all extensions, shows gradient fallback ── */
function LightboxImage({ word }: { word: string }) {
  const slug = word.toLowerCase();
  const [extIdx, setExtIdx] = useState(0);
  const [failed, setFailed] = useState(false);
  const { from, to } = wordToGradient(word);

  // Reset when word changes
  useEffect(() => { setExtIdx(0); setFailed(false); }, [word]);

  if (failed) {
    return (
      <div
        className="w-full h-full rounded-xl flex flex-col items-center justify-center gap-3"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <BookOpen className="w-12 h-12 text-white/40" />
        <span className="font-serif text-3xl font-bold text-white">{word}</span>
        <span className="text-sm text-white/40">No image yet</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${STORAGE_URL}/${slug}.${EXTS[extIdx]}`}
      alt={word}
      className="max-w-full max-h-[80vh] object-contain rounded-lg"
      onError={() => {
        if (extIdx < EXTS.length - 1) setExtIdx(extIdx + 1);
        else setFailed(true);
      }}
    />
  );
}

/* ── Thumbnail image for the detail page ── */
function ThumbnailImage({
  word,
  onNoImage,
}: {
  word: string;
  onNoImage: () => void;
}) {
  const slug = word.toLowerCase();
  const [extIdx, setExtIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => { setExtIdx(0); setFailed(false); }, [word]);
  useEffect(() => { if (failed) onNoImage(); }, [failed, onNoImage]);

  if (failed) return null;

  return (
    <Image
      src={`${STORAGE_URL}/${slug}.${EXTS[extIdx]}`}
      alt={word}
      fill
      className="object-contain"
      onError={() => {
        if (extIdx < EXTS.length - 1) setExtIdx(extIdx + 1);
        else setFailed(true);
      }}
      unoptimized
    />
  );
}

/* ── Main component ── */
interface WordImageProps {
  word: string;
  keyword: string;
  className?: string;
}

export function WordImage({ word, keyword, className = '' }: WordImageProps) {
  const { from, to } = wordToGradient(word);
  const [hasThumb, setHasThumb] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [lbIndex, setLbIndex] = useState(() =>
    allWords.findIndex((w) => w.word === word)
  );

  const currentWord = allWords[lbIndex];

  const goPrev = useCallback(() => {
    setLbIndex((i) => (i > 0 ? i - 1 : allWords.length - 1));
  }, []);

  const goNext = useCallback(() => {
    setLbIndex((i) => (i < allWords.length - 1 ? i + 1 : 0));
  }, []);

  // Keyboard nav
  useEffect(() => {
    if (!expanded) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
      else if (e.key === 'Escape') setExpanded(false);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [expanded, goPrev, goNext]);

  // Swipe in lightbox
  useEffect(() => {
    if (!expanded) return;
    let startX = 0;
    function onTouchStart(e: TouchEvent) { startX = e.touches[0].clientX; }
    function onTouchEnd(e: TouchEvent) {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 60) { dx > 0 ? goPrev() : goNext(); }
    }
    window.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchend', onTouchEnd);
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [expanded, goPrev, goNext]);

  // Reset index when page word changes
  useEffect(() => {
    setLbIndex(allWords.findIndex((w) => w.word === word));
    setHasThumb(true);
  }, [word]);

  const handleNoThumb = useCallback(() => setHasThumb(false), []);

  return (
    <>
      {/* Thumbnail on detail page */}
      {hasThumb ? (
        <div
          className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-navy-50 dark:bg-navy-900 border border-card-border cursor-pointer group ${className}`}
          onClick={() => setExpanded(true)}
        >
          <ThumbnailImage word={word} onNoImage={handleNoThumb} />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-80 transition-opacity drop-shadow-lg" />
          </div>
        </div>
      ) : (
        <div
          className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden flex items-center justify-center ${className}`}
          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }} />
          </div>
          <div className="relative flex flex-col items-center gap-3 text-white/90">
            <BookOpen className="w-10 h-10 text-white/40" />
            <span className="font-serif text-3xl font-bold tracking-tight text-white">{word}</span>
            <span className="text-sm text-white/50 italic">{keyword}</span>
          </div>
        </div>
      )}

      {/* Fullscreen lightbox — independent of thumbnail state */}
      {expanded && (
        <div
          data-lightbox
          className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          onClick={(e) => { if (e.target === e.currentTarget) setExpanded(false); }}
        >
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="font-serif text-2xl font-bold text-white">
              {currentWord.word}
            </h2>
            <button
              className="text-white/50 hover:text-white transition-colors"
              onClick={() => setExpanded(false)}
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center px-4 relative min-h-0">
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="w-full max-w-4xl max-h-[80vh] aspect-[16/9] flex items-center justify-center">
              <LightboxImage word={currentWord.word} />
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center py-3 text-white/40 text-sm">
            {lbIndex + 1} / {allWords.length}
          </div>
        </div>
      )}
    </>
  );
}
