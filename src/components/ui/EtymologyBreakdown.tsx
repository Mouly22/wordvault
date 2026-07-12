'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, Lightbulb } from 'lucide-react';
import { allEtymology } from '@/data/all-etymology';

interface EtymologyBreakdownProps {
  word: string;
}

function PartBadge({ label, className }: { label: string; className: string }) {
  return (
    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${className}`}>
      {label}
    </span>
  );
}

export function EtymologyBreakdown({ word }: EtymologyBreakdownProps) {
  const [expanded, setExpanded] = useState(false);
  const data = allEtymology[word.toLowerCase()];

  if (!data) return null;

  const { word_breakdown: wb, word_family: wf } = data;

  return (
    <div className="space-y-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full group"
      >
        <h2 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5" />
          Word Breakdown
        </h2>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {expanded && (
        <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
          {/* Visual word breakdown */}
          <div className="p-5 border-b border-card-border">
            <div className="flex items-center justify-center gap-1 flex-wrap">
              {wb.prefix && (
                <div className="text-center">
                  <PartBadge label="prefix" className="bg-blue-500/15 text-blue-500" />
                  <p className="font-serif text-2xl font-bold text-blue-500 mt-1">
                    {wb.prefix.part}
                  </p>
                  <p className="text-xs text-muted-foreground">{wb.prefix.meaning}</p>
                </div>
              )}
              {wb.prefix && <span className="text-2xl text-muted-foreground/30 mx-1">+</span>}
              <div className="text-center">
                <PartBadge label="root" className="bg-gold-500/15 text-gold-500" />
                <p className="font-serif text-2xl font-bold text-gold-500 mt-1">
                  {wb.root.part}
                </p>
                <p className="text-xs text-muted-foreground">{wb.root.meaning}</p>
              </div>
              {wb.suffix && <span className="text-2xl text-muted-foreground/30 mx-1">+</span>}
              {wb.suffix && (
                <div className="text-center">
                  <PartBadge label="suffix" className="bg-status-mastered/15 text-status-mastered" />
                  <p className="font-serif text-2xl font-bold text-status-mastered mt-1">
                    {wb.suffix.part}
                  </p>
                  <p className="text-xs text-muted-foreground">{wb.suffix.meaning}</p>
                </div>
              )}
            </div>
            <p className="text-center text-sm text-foreground/70 mt-3 italic">
              = &ldquo;{wb.literal_meaning}&rdquo;
            </p>
          </div>

          {/* Etymology story */}
          <div className="p-5 border-b border-card-border">
            <p className="text-sm text-foreground leading-relaxed">
              {wb.etymology_story}
            </p>
          </div>

          {/* Memory hook */}
          <div className="p-5 border-b border-card-border bg-gold-500/5">
            <div className="flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-foreground font-medium">
                {wb.memory_hook}
              </p>
            </div>
          </div>

          {/* Related word parts */}
          <div className="p-5 border-b border-card-border space-y-3">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              Related words
            </p>
            <div className="space-y-2">
              {wb.prefix && wb.prefix.family.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-blue-500 font-semibold w-12">{wb.prefix.part}-</span>
                  {wb.prefix.family.map((w) => (
                    <span key={w} className="text-xs bg-blue-500/10 text-blue-500 px-2 py-1 rounded-full">
                      {w}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gold-500 font-semibold w-12">{wb.root.part}</span>
                {wb.root.family.map((w) => (
                  <span key={w} className="text-xs bg-gold-500/10 text-gold-500 px-2 py-1 rounded-full">
                    {w}
                  </span>
                ))}
              </div>
              {wb.suffix && wb.suffix.family.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-status-mastered font-semibold w-12">-{wb.suffix.part}</span>
                  {wb.suffix.family.map((w) => (
                    <span key={w} className="text-xs bg-status-mastered/10 text-status-mastered px-2 py-1 rounded-full">
                      {w}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Word family */}
          {wf.length > 0 && (
            <div className="p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                Word forms
              </p>
              <div className="flex flex-wrap gap-2">
                {wf.map((f) => (
                  <div key={f.word} className="bg-muted rounded-xl px-3 py-2">
                    <span className="text-sm font-semibold text-foreground">{f.word}</span>
                    <span className="text-xs text-muted-foreground ml-1.5">({f.type})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
