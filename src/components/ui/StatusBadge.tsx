import type { WordStatus } from '@/types';

const config: Record<WordStatus, { label: string; className: string }> = {
  new: {
    label: 'New',
    className: 'bg-[rgba(148,163,184,0.16)] text-status-new',
  },
  learning: {
    label: 'Learning',
    className: 'bg-[rgba(59,130,246,0.18)] text-status-learning',
  },
  reviewing: {
    label: 'Reviewing',
    className: 'bg-[rgba(245,158,11,0.18)] text-status-reviewing',
  },
  mastered: {
    label: 'Mastered',
    className: 'bg-[rgba(16,185,129,0.18)] text-status-mastered',
  },
};

export function StatusBadge({ status }: { status: WordStatus }) {
  const { label, className } = config[status];
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide ${className}`}
    >
      {label}
    </span>
  );
}
