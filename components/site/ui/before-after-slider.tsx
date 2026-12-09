'use client';

import { assetPath } from '@/lib/asset-path';
import React, { useState, useRef, useCallback, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Avant aménagement',
  afterLabel = 'Après réalisation AGS',
  aspectRatio = 'aspect-[16/10]',
  className = '',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  // Largeur du conteneur, mesurée hors rendu (l'image « avant » garde la pleine largeur).
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.target.clientWidth);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div
      ref={containerRef}
      className={`relative select-none overflow-hidden rounded-xl border border-[#e8d7be] bg-neutral-900 shadow-md ${aspectRatio} ${className}`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      role="slider"
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Glissière de comparaison avant et après travaux"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSliderPosition((prev) => Math.max(5, prev - 5));
        if (e.key === 'ArrowRight') setSliderPosition((prev) => Math.min(95, prev + 5));
      }}
    >
      {/* AFTER IMAGE (Background / Full view) */}
      <img
        src={assetPath(afterImage)}
        alt={afterLabel}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute top-4 right-4 z-10 rounded bg-[#512a03]/85 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm shadow-sm pointer-events-none">
        {afterLabel}
      </div>

      {/* BEFORE IMAGE (Clipped overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={assetPath(beforeImage)}
          alt={beforeLabel}
          className="absolute inset-0 h-full w-full object-cover object-left"
          style={{ width: containerWidth ? `${containerWidth}px` : '100%', maxWidth: 'none' }}
          loading="lazy"
        />
        <div className="absolute top-4 left-4 z-10 rounded bg-neutral-900/80 px-3 py-1 text-xs font-semibold tracking-wide text-neutral-200 backdrop-blur-sm shadow-sm pointer-events-none">
          {beforeLabel}
        </div>
      </div>

      {/* SLIDER DIVIDER LINE & HANDLE */}
      <div
        className="absolute top-0 bottom-0 z-20 w-1 bg-[#da8500] cursor-ew-resize shadow-[0_0_12px_rgba(218,133,0,0.6)]"
        style={{ left: `calc(${sliderPosition}% - 2px)` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#da8500] text-white shadow-lg transition-transform hover:scale-110 active:scale-95">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3m0 0l3 3m-3-3h14m-3-3l3 3m0 0l-3 3" />
          </svg>
        </div>
      </div>

      {/* Drag helper hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 rounded-full bg-black/60 px-3.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm pointer-events-none tracking-tight">
        Faites glisser pour comparer
      </div>
    </div>
  );
}
