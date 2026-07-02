'use client';

import { Check } from 'lucide-react';

interface SpacedRepetitionTimelineProps {
  currentStage: 0 | 1 | 2 | 3 | 4;
}

const stages = [
  { label: 'Learn', day: 'Day 1' },
  { label: 'Review 1', day: 'Day 3' },
  { label: 'Review 2', day: 'Day 7' },
  { label: 'Mastered', day: 'Day 30' },
];

export function SpacedRepetitionTimeline({
  currentStage,
}: SpacedRepetitionTimelineProps) {
  return (
    <div className="flex items-center w-full">
      {stages.map((stage, i) => {
        const stageNum = i + 1;
        const isCompleted = currentStage >= stageNum;
        const isCurrent = currentStage === stageNum;
        const isActive = isCompleted || isCurrent;

        return (
          <div key={stage.label} className="flex items-center flex-1 last:flex-none">
            {/* Node */}
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  isCompleted
                    ? 'bg-status-mastered text-white'
                    : isCurrent
                    ? 'bg-gold-500 text-navy-950 ring-4 ring-gold-500/20'
                    : 'bg-card border-2 border-card-border text-muted-foreground'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  stageNum
                )}
              </div>
              <span
                className={`text-xs mt-2 font-medium ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {stage.label}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {stage.day}
              </span>
            </div>

            {/* Connector line */}
            {i < stages.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 transition-colors ${
                  currentStage > stageNum
                    ? 'bg-status-mastered'
                    : 'bg-card-border'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
