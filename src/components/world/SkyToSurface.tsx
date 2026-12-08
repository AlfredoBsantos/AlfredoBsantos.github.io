import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Spatial vertical transition from Sky Islands down through hanging roots & layered clouds
 * to The Surface (CRT Game Station). Uses exclusively the user's extracted sprite assets.
 */
export function SkyToSurface() {
  const { locale } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rootsY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['-10%', '14%']);
  const cloudLeftY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['14%', '-14%']);
  const cloudRightY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['22%', '-18%']);

  return (
    <div
      ref={ref}
      aria-label={locale === 'pt' ? 'Descida das ilhas flutuantes para a superfície' : 'Descent from floating islands to the surface'}
      className="relative h-56 overflow-hidden bg-gradient-to-b from-[#60B2DC] via-[#75C2E6] to-[#58A9E6] sm:h-72"
    >
      {/* Hanging roots emerging from the bottom of the floating island above */}
      <m.div style={{ y: rootsY }} className="pointer-events-none absolute inset-x-0 -top-4 z-[2] flex justify-around opacity-95">
        <img
          src="/assets/world/roots/natural-root-01.png"
          alt=""
          loading="lazy"
          width={213}
          height={235}
          className="h-36 w-auto sm:h-48"
        />
        <img
          src="/assets/world/roots/hanging-vine-01.png"
          alt=""
          loading="lazy"
          width={64}
          height={206}
          className="hidden h-40 w-auto sm:block"
        />
        <img
          src="/assets/world/roots/natural-root-02.png"
          alt=""
          loading="lazy"
          width={88}
          height={221}
          className="h-32 w-auto sm:h-44"
        />
      </m.div>

      {/* Multi-depth volumetric clouds parting during descent */}
      <m.img
        src="/assets/world/sky/cloud-01.png"
        alt=""
        loading="lazy"
        width={594}
        height={353}
        style={{ y: cloudLeftY }}
        className="animate-cloud-slow pointer-events-none absolute bottom-0 -left-12 z-[3] w-64 opacity-95 sm:w-96"
      />
      <m.img
        src="/assets/world/sky/cloud-03.png"
        alt=""
        loading="lazy"
        width={479}
        height={216}
        style={{ y: cloudRightY }}
        className="animate-cloud-reverse pointer-events-none absolute top-10 -right-10 z-[3] w-56 opacity-90 sm:w-80"
      />
    </div>
  );
}
