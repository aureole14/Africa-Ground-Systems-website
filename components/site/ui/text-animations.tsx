'use client';

import React, { useEffect, useState } from 'react';

/**
 * TextReveal: Animates words smoothly one by one upon loading/mounting.
 */
export function TextReveal({
  text,
  className = '',
  shimmerWord = '',
  delayMs = 80,
}: {
  text: string;
  className?: string;
  shimmerWord?: string;
  delayMs?: number;
}) {
  const [revealedCount, setRevealedCount] = useState(0);
  const words = text.split(' ');

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current++;
      setRevealedCount(current);
      if (current >= words.length) {
        clearInterval(interval);
      }
    }, delayMs);

    return () => clearInterval(interval);
  }, [text, delayMs, words.length]);

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, index) => {
        const isRevealed = index < revealedCount;
        const cleanWord = word.replace(/[.,:;!?]/g, '').toLowerCase();
        const targetClean = shimmerWord.toLowerCase();
        const isShimmer = shimmerWord && cleanWord === targetClean;

        return (
          <span
            key={index}
            className={`inline-block transition-all duration-700 ease-out mr-[0.26em] ${
              isRevealed
                ? 'opacity-100 translate-y-0 filter-none'
                : 'opacity-0 translate-y-4 blur-[2px]'
            }`}
            style={{
              transitionDelay: `${index * 35}ms`,
            }}
          >
            {isShimmer ? (
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#da8500] via-[#ffd280] to-[#da8500] bg-[length:200%_auto] animate-shimmer font-display">
                {word}
              </span>
            ) : (
              word
            )}
          </span>
        );
      })}
    </span>
  );
}

/**
 * TextShimmer: Shimmering gold animation for strong keyphrases
 */
export function TextShimmer({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#da8500] via-[#ffd280] to-[#da8500] bg-[length:200%_auto] animate-shimmer ${className}`}
    >
      {children}
    </span>
  );
}
