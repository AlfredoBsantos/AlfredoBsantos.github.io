import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-#';

/**
 * Adapted from OriginKit "scrambletext" for subtle technical badge/eyebrow reveals.
 * Respects prefers-reduced-motion.
 */
export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = Math.min(text.length * 2, 26);
    const interval = window.setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealedCount) return char;
          return CHARS[(idx + frame) % CHARS.length];
        })
        .join('');

      setDisplay(next);

      if (frame >= totalFrames) {
        setDisplay(text);
        window.clearInterval(interval);
      }
    }, 28);

    return () => window.clearInterval(interval);
  }, [text, prefersReducedMotion]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
