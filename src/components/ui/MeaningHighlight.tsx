'use client';

import { useState, useEffect } from 'react';

interface MeaningHighlightProps {
  meaning: string;
  explanation?: string;
}

export function MeaningHighlight({ meaning, explanation }: MeaningHighlightProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // Small delay so the user sees it animate in
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, [meaning]);

  return (
    <div>
      <p className="text-lg font-medium text-foreground leading-relaxed">
        <span
          className="relative inline"
          style={{
            backgroundImage:
              'linear-gradient(120deg, rgba(245, 158, 11, 0.2) 0%, rgba(251, 191, 36, 0.25) 100%)',
            backgroundRepeat: 'no-repeat',
            backgroundSize: animated ? '100% 100%' : '0% 100%',
            backgroundPosition: '0 0',
            transition: 'background-size 1s cubic-bezier(0.25, 0.1, 0.25, 1)',
            borderRadius: '2px',
            padding: '1px 3px',
          }}
        >
          {meaning}
        </span>
      </p>
      {explanation && (
        <p className="text-base text-muted-foreground leading-relaxed mt-3">
          {explanation}
        </p>
      )}
    </div>
  );
}
