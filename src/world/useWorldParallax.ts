import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { WorldRegionId } from './types';

export const PARALLAX_BASELINE_PCT = 100;

export interface ParallaxOffsetParams {
  parallaxPct: number;
  scrollY: number;
  viewportHeight: number;
  docHeight: number;
  sectionTop: number;
  sectionHeight: number;
  regionId: WorldRegionId;
  isMobile: boolean;
  isBackdrop?: boolean;
}

/**
 * Calcula o deslocamento vertical de parallax em pixels em torno do centro visual de cada região.
 * Semântica: parallaxPct = 100 corresponde à rolagem natural do documento (offset = 0px),
 * <100 produz atraso positivo (camadas distantes) e >100 produz avanço negativo (primeiro plano).
 */
export function computeParallaxOffsetPx({
  parallaxPct,
  scrollY,
  viewportHeight,
  docHeight,
  sectionTop,
  sectionHeight,
  regionId,
  isMobile,
  isBackdrop = false,
}: ParallaxOffsetParams): number {
  if (parallaxPct === PARALLAX_BASELINE_PCT || viewportHeight <= 0) {
    return 0;
  }

  const regionCenterY = sectionTop + sectionHeight * 0.5;
  let anchorCenterY = regionCenterY;
  if (regionId === 'sky-islands') {
    anchorCenterY = viewportHeight * 0.5;
  } else if (regionId === 'underground-city') {
    anchorCenterY = Math.max(viewportHeight * 0.5, docHeight - viewportHeight * 0.5);
  }

  const viewportCenterY = scrollY + viewportHeight * 0.5;
  const clampedDelta = Math.max(-viewportHeight, Math.min(viewportHeight, viewportCenterY - anchorCenterY));
  const factor = (PARALLAX_BASELINE_PCT - parallaxPct) / PARALLAX_BASELINE_PCT;
  const strength = isMobile ? 0.14 : 0.22;
  const maxShift = isBackdrop ? (isMobile ? 18 : 32) : isMobile ? 42 : 88;

  const raw = clampedDelta * factor * strength;
  const clamped = Math.max(-maxShift, Math.min(maxShift, raw));
  const rounded = Math.round(clamped * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Determina se uma região está visível ou próxima o bastante da viewport para receber transformações.
 */
export function isRegionNearViewport(
  sectionTop: number,
  sectionHeight: number,
  scrollY: number,
  viewportHeight: number,
  marginMultiplier = 1.2
): boolean {
  const minY = scrollY - viewportHeight * marginMultiplier;
  const maxY = scrollY + viewportHeight * (1 + marginMultiplier);
  return sectionTop + sectionHeight >= minY && sectionTop <= maxY;
}

/**
 * Observa a preferência do sistema operacional para redução de movimento.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mediaQuery.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onChange);
      return () => mediaQuery.removeEventListener('change', onChange);
    }

    mediaQuery.addListener(onChange);
    return () => mediaQuery.removeListener(onChange);
  }, []);

  return reduced;
}

interface CachedTarget {
  el: HTMLElement;
  parallaxPct: number;
  isBackdrop: boolean;
  lastValue: string;
}

interface CachedSection {
  el: HTMLElement;
  regionId: WorldRegionId;
  top: number;
  height: number;
  lastActive: string;
  targets: CachedTarget[];
}

export interface UseWorldParallaxOptions {
  containerRef: RefObject<HTMLElement | null>;
  enabled: boolean;
  enabledRegionsKey: string;
}

/**
 * Motor centralizado de parallax baseado em listener passivo + requestAnimationFrame.
 * Lê scrollY uma única vez por frame, evita reflows durante a rolagem e escreve apenas CSS custom properties (`--parallax-y`).
 */
export function useWorldParallax({
  containerRef,
  enabled,
  enabledRegionsKey,
}: UseWorldParallaxOptions): void {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === 'undefined') {
      return;
    }

    const resetAllTargets = () => {
      const regionEls = root.querySelectorAll<HTMLElement>('[data-world-region]');
      regionEls.forEach((secEl) => {
        secEl.setAttribute('data-parallax-active', 'false');
      });
      const targetEls = root.querySelectorAll<HTMLElement>('[data-parallax-target="true"]');
      targetEls.forEach((el) => {
        el.style.setProperty('--parallax-y', '0px');
      });
    };

    if (!enabled) {
      resetAllTargets();
      return;
    }

    let viewportHeight = window.innerHeight || 900;
    let docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body?.scrollHeight ?? 0,
      viewportHeight
    );
    let isMobile = (window.innerWidth || 1440) < 768;
    let sections: CachedSection[] = [];
    let scrollRafId: number | null = null;
    let resizeRafId: number | null = null;

    const measure = () => {
      const currentScrollY = window.scrollY || window.pageYOffset || 0;
      viewportHeight = window.innerHeight || 900;
      docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body?.scrollHeight ?? 0,
        viewportHeight
      );
      isMobile = (window.innerWidth || 1440) < 768;

      const regionEls = root.querySelectorAll<HTMLElement>('[data-world-region]');
      sections = Array.from(regionEls).map((secEl) => {
        const rect = secEl.getBoundingClientRect();
        const regionId = (secEl.getAttribute('data-world-region') ?? 'sky-islands') as WorldRegionId;
        const targetEls = Array.from(
          secEl.querySelectorAll<HTMLElement>('[data-parallax-target="true"]')
        );

        const groupPctMap = new Map<string, number>();
        for (const el of targetEls) {
          const group = el.getAttribute('data-parallax-group');
          if (group && !groupPctMap.has(group)) {
            const rawPct = Number(el.getAttribute('data-parallax-pct') ?? PARALLAX_BASELINE_PCT);
            groupPctMap.set(group, Number.isFinite(rawPct) ? rawPct : PARALLAX_BASELINE_PCT);
          }
        }

        const targets: CachedTarget[] = targetEls.map((el) => {
          const group = el.getAttribute('data-parallax-group');
          const rawPct = Number(el.getAttribute('data-parallax-pct') ?? PARALLAX_BASELINE_PCT);
          const fallbackPct = Number.isFinite(rawPct) ? rawPct : PARALLAX_BASELINE_PCT;
          const parallaxPct = group ? (groupPctMap.get(group) ?? fallbackPct) : fallbackPct;
          return {
            el,
            parallaxPct,
            isBackdrop: el.getAttribute('data-parallax-backdrop') === 'true',
            lastValue: el.style.getPropertyValue('--parallax-y'),
          };
        });

        return {
          el: secEl,
          regionId,
          top: rect.top + currentScrollY,
          height: rect.height,
          lastActive: secEl.getAttribute('data-parallax-active') ?? '',
          targets,
        };
      });
    };

    const applyTransforms = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;

      for (const section of sections) {
        const active = isRegionNearViewport(section.top, section.height, scrollY, viewportHeight);
        const activeStr = active ? 'true' : 'false';
        if (section.lastActive !== activeStr) {
          section.el.setAttribute('data-parallax-active', activeStr);
          section.lastActive = activeStr;
        }

        if (!active) {
          continue;
        }

        for (const target of section.targets) {
          const offset = computeParallaxOffsetPx({
            parallaxPct: target.parallaxPct,
            scrollY,
            viewportHeight,
            docHeight,
            sectionTop: section.top,
            sectionHeight: section.height,
            regionId: section.regionId,
            isMobile,
            isBackdrop: target.isBackdrop,
          });
          const nextValue = `${offset}px`;
          if (target.lastValue !== nextValue) {
            target.el.style.setProperty('--parallax-y', nextValue);
            target.lastValue = nextValue;
          }
        }
      }
    };

    const scheduleApply = () => {
      if (scrollRafId !== null) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = null;
        applyTransforms();
      });
    };

    const handleResize = () => {
      if (resizeRafId !== null) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null;
        measure();
        applyTransforms();
      });
    };

    measure();
    applyTransforms();

    window.addEventListener('scroll', scheduleApply, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(root);

    return () => {
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
      if (resizeRafId !== null) window.cancelAnimationFrame(resizeRafId);
      window.removeEventListener('scroll', scheduleApply);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      resetAllTargets();
    };
  }, [containerRef, enabled, enabledRegionsKey]);
}