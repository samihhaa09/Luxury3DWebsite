import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from '@/constants/chapters';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tracks global scroll progress (0..1) via GSAP ScrollTrigger without causing
 * React re-renders on every scroll tick, while exposing activeChapterIndex
 * cleanly for UI indicators.
 */
export function useScrollProgress(containerRef) {
  const progressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const triggerEl = containerRef.current;
    if (!triggerEl) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const idx = Math.min(
            CHAPTERS.length - 1,
            Math.floor(self.progress * CHAPTERS.length * 0.999)
          );
          setActiveChapter((prev) => (prev !== idx ? idx : prev));
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);

  return { progressRef, activeChapter };
}
