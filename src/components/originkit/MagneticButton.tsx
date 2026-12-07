import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  ariaLabel?: string;
}

/**
 * Adapted from OriginKit "magnetic-hover-button" with Alfredo's Software tokens
 * and full prefers-reduced-motion compliance.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  target,
  rel,
  variant = 'primary',
  className = '',
  ariaLabel,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 280, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const node = ref.current;
    if (!node) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 110) {
        const pull = (1 - dist / 110) * 0.22;
        x.set(dx * pull);
        y.set(dy * pull);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    const handleLeave = () => {
      x.set(0);
      y.set(0);
      setHover(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    node.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      node.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReducedMotion, x, y]);

  const variantClasses = {
    primary:
      'bg-sky-400 text-slate-950 font-semibold border border-sky-300/60 hover:bg-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.22)]',
    secondary:
      'bg-slate-900/90 text-slate-100 font-medium border border-slate-700 hover:border-sky-400/60 hover:text-sky-200',
    ghost:
      'bg-transparent text-slate-200 font-medium border border-slate-700/70 hover:bg-slate-800/70 hover:border-slate-500',
  }[variant];

  const baseClasses = `relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm transition-colors select-none cursor-pointer ${variantClasses} ${className}`;

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={prefersReducedMotion ? undefined : { x: sx, y: sy }}
        className={baseClasses}
        data-hovered={hover}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={prefersReducedMotion ? undefined : { x: sx, y: sy }}
      className={baseClasses}
      data-hovered={hover}
    >
      {children}
    </motion.button>
  );
}
