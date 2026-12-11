import type { CSSProperties } from 'react';
import type { RegionParticleSpec } from './ambientOverlays';
import type { WorldRegionId } from './types';

type ParticleVars = CSSProperties & {
  '--amb-dur'?: string;
  '--amb-delay'?: string;
  '--amb-dx'?: string;
  '--amb-amp'?: string;
};

interface WorldAmbientParticlesProps {
  region: WorldRegionId;
  particles: RegionParticleSpec[];
}

export function WorldAmbientParticles({ region, particles }: WorldAmbientParticlesProps) {
  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      data-world-particles={region}
      className="pointer-events-none absolute inset-0 z-[36] overflow-hidden"
    >
      {particles.map((particle) => {
        const isPetal = particle.kind === 'petal';
        const style: ParticleVars = {
          left: `${particle.xPct}%`,
          top: `${particle.yPct}%`,
          width: `${particle.sizePx}px`,
          height: isPetal ? `${Math.round(particle.sizePx * 0.65)}px` : `${particle.sizePx}px`,
          opacity: particle.opacity,
          backgroundColor: particle.color,
          boxShadow: `0 0 ${Math.max(4, particle.sizePx * 2)}px ${particle.glowColor}`,
          '--amb-dur': `${particle.durationSec}s`,
          '--amb-delay': `${particle.delaySec}s`,
          '--amb-dx': `${particle.dxPx}px`,
          '--amb-amp': `${particle.ampPx}px`,
        };

        const animClass = isPetal ? 'world-ambient-petal-fall' : 'world-ambient-particle-drift';
        const responsiveClass = particle.desktopOnly ? 'hidden md:block' : 'block';

        return (
          <span
            key={particle.id}
            data-particle-id={particle.id}
            style={style}
            className={`${responsiveClass} ${animClass} world-ambient-anim world-ambient-fx pointer-events-none absolute rounded-full`}
          />
        );
      })}
    </div>
  );
}
