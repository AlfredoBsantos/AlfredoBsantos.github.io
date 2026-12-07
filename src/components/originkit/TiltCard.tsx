import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Adapted from OriginKit "tilt" functional card with subtle pointer spotlight
 * and prefers-reduced-motion fallback.
 */
export function TiltCard({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.12)',
}: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-4, 4]), { stiffness: 220, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px);
    my.set(py);
    cardRef.current?.style.setProperty('--spot-x', `${px * 100}%`);
    cardRef.current?.style.setProperty('--spot-y', `${py * 100}%`);
  };

  const handlePointerLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              ['--spot-color' as string]: spotlightColor,
            }
      }
      className={`group relative rounded-2xl border border-slate-800/90 bg-slate-900/75 transition-colors hover:border-sky-500/35 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spot-color, rgba(56,189,248,0.12)), transparent 65%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
