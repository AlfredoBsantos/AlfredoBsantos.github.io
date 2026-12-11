import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { CRTStationEmbed } from './CRTStationEmbed';
import {
  NODE_LOCAL_OVERLAYS,
  REGION_ATMOSPHERE_OVERLAYS,
  REGION_PARTICLES,
  type NodeLocalOverlaySpec,
} from './ambientOverlays';
import type {
  WorldAmbientSpec,
  WorldAssetKind,
  WorldAssetNode,
  WorldDebugState,
  WorldRegionId,
} from './types';
import { usePrefersReducedMotion, useWorldParallax } from './useWorldParallax';
import { WorldAmbientParticles } from './WorldAmbientParticles';
import { WorldDebugOverlay } from './WorldDebugOverlay';
import { WORLD_ASSETS, WORLD_SCENES } from './worldManifest';
import { WorldOSLayer } from './os/WorldOSLayer';

type WorldAmbientCSSVars = CSSProperties & {
  '--amb-amp'?: string;
  '--amb-deg'?: string;
  '--amb-dur'?: string;
  '--amb-delay'?: string;
  '--amb-origin'?: string;
  '--amb-tint'?: string;
  '--amb-dx'?: string;
};

type WorldNodeCSSVars = CSSProperties & {
  '--wx'?: string;
  '--wy'?: string;
  '--ww'?: string;
  '--mwx'?: string;
  '--mwy'?: string;
  '--mww'?: string;
};

const REGION_STAGE_CLASSES: Record<WorldRegionId, string> = {
  'sky-islands': 'relative w-full aspect-[390/660] md:aspect-[1672/941]',
  'sky-descent': 'relative w-full aspect-[390/380] md:aspect-[1440/520]',
  surface: 'relative w-full aspect-[390/560] md:aspect-[1440/680]',
  roots: 'relative w-full aspect-[390/680] md:aspect-[1440/2320]',
  'underground-city': 'relative w-full aspect-[390/860] md:aspect-[1440/960]',
};

const REGION_Z_INDEX: Record<WorldRegionId, number> = {
  'sky-islands': 30,
  'sky-descent': 20,
  surface: 25,
  roots: 24,
  'underground-city': 22,
};

export function WorldEngine({
  enabledRegions = ['sky-islands', 'sky-descent', 'surface', 'roots', 'underground-city'],
  enableOS,
}: {
  enabledRegions?: WorldRegionId[];
  enableOS?: boolean;
}) {
  const { locale } = useLanguage();
  const [searchParams] = useSearchParams();
  const debugParam = searchParams.get('worldDebug') === '1';
  const osActive = enableOS ?? searchParams.get('worldOs') !== '0';
  const containerRef = useRef<HTMLDivElement>(null);
  const worldActionHandlerRef = useRef<
    ((actionId: NonNullable<WorldAssetNode['actionId']>) => void) | null
  >(null);
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  const [debugState, setDebugState] = useState<WorldDebugState>(() => ({
    enabled: debugParam,
    showBoxes: debugParam,
    disableParallax: false,
    disableAmbient: false,
    hiddenGroups: {} as Record<WorldAssetKind, boolean>,
  }));

  useEffect(() => {
    setDebugState((prev) => ({
      ...prev,
      enabled: debugParam,
      showBoxes: debugParam ? prev.showBoxes || true : false,
    }));
  }, [debugParam]);

  const prefersReducedMotion = usePrefersReducedMotion();
  const parallaxEnabled = !debugState.disableParallax && !prefersReducedMotion;
  const ambientEnabled = !debugState.disableAmbient && !prefersReducedMotion;

  const hiddenKey = Object.keys(debugState.hiddenGroups)
    .filter((k) => debugState.hiddenGroups[k as WorldAssetKind])
    .sort()
    .join(',');

  const enabledRegionsKey = `${enabledRegions.join(',')}|${hiddenKey}`;

  useWorldParallax({
    containerRef,
    enabled: parallaxEnabled,
    enabledRegionsKey,
  });

  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === 'undefined') return;
    const regionEls = Array.from(root.querySelectorAll<HTMLElement>('[data-world-region]'));
    if (typeof window.IntersectionObserver !== 'function') {
      regionEls.forEach((el) => el.setAttribute('data-region-active', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const targetEl = entry.target as HTMLElement | undefined;
          if (targetEl && typeof targetEl.setAttribute === 'function') {
            targetEl.setAttribute(
              'data-region-active',
              entry.isIntersecting ? 'true' : 'false'
            );
          }
        }
      },
      { rootMargin: '45% 0px 45% 0px' }
    );

    regionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabledRegionsKey]);

  const enabledScenes = WORLD_SCENES.filter((scene) => enabledRegions.includes(scene.id));

  const visibleAssets = WORLD_ASSETS.filter(
    (node) => enabledRegions.includes(node.region) && !debugState.hiddenGroups[node.type]
  );

  const handleWorldAction = (actionId: NonNullable<WorldAssetNode['actionId']>) => {
    worldActionHandlerRef.current?.(actionId);
  };

  return (
    <>
      <div
        ref={containerRef}
        data-world-engine="v2"
        data-parallax-enabled={parallaxEnabled ? 'true' : 'false'}
        data-ambient-enabled={ambientEnabled ? 'true' : 'false'}
        data-static-mode={parallaxEnabled ? 'false' : 'true'}
        data-reduced-motion={prefersReducedMotion ? 'true' : 'false'}
        data-render-count={renderCountRef.current}
        className={`w-full overflow-hidden bg-[#040710] ${osActive ? 'pb-11' : ''}`}
      >
      {enabledScenes.map((scene) => {
        const sceneNodes = visibleAssets
          .filter((node) => node.region === scene.id)
          .sort((a, b) => a.depth.zIndex - b.depth.zIndex);

        const activeIds = new Set(sceneNodes.map((n) => n.id));
        const rootNodes = sceneNodes.filter((n) => !n.parentId || !activeIds.has(n.parentId));

        const initialActive = scene.id === 'sky-islands' || scene.id === 'sky-descent';
        const regionAtmospheres = REGION_ATMOSPHERE_OVERLAYS[scene.id] ?? [];

        return (
          <section
            key={scene.id}
            id={scene.anchorId}
            data-world-region={scene.id}
            data-region-active={initialActive ? 'true' : 'false'}
            aria-label={locale === 'pt' ? scene.titlePt : scene.titleEn}
            style={{ background: scene.baseGradient, zIndex: REGION_Z_INDEX[scene.id] }}
            className={`relative w-full ${
              scene.id === 'underground-city' ? '-mt-24 md:-mt-40' : ''
            }`}
          >
            <div className={REGION_STAGE_CLASSES[scene.id]}>
              {regionAtmospheres.map((atmo) => (
                <div
                  key={atmo.id}
                  aria-hidden="true"
                  style={
                    {
                      background: atmo.gradient,
                      '--amb-dur': `${atmo.durationSec}s`,
                      '--amb-delay': `${atmo.delaySec}s`,
                    } as WorldAmbientCSSVars
                  }
                  className="world-ambient-neon-pulse world-ambient-anim world-ambient-fx pointer-events-none absolute inset-0 z-[21]"
                />
              ))}
              {rootNodes.map((node) =>
                renderWorldNode(
                  node,
                  sceneNodes,
                  debugState,
                  false,
                  ambientEnabled,
                  handleWorldAction
                )
              )}
              <WorldAmbientParticles region={scene.id} particles={REGION_PARTICLES[scene.id]} />
            </div>
          </section>
        );
      })}

        <WorldDebugOverlay
          state={debugState}
          onChange={setDebugState}
          activeRegion={enabledRegions.join(', ')}
          assetCount={visibleAssets.length}
          parallaxActive={parallaxEnabled}
          ambientActive={ambientEnabled}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>

      {osActive && (
        <WorldOSLayer
          worldContainerRef={containerRef}
          prefersReducedMotion={prefersReducedMotion}
          worldActionHandlerRef={worldActionHandlerRef}
          settingsBridge={{
            parallaxEnabled,
            ambientEnabled,
            debugEnabled: debugState.enabled,
            prefersReducedMotion,
            onToggleParallax: () =>
              setDebugState((prev) => ({ ...prev, disableParallax: !prev.disableParallax })),
            onToggleAmbient: () =>
              setDebugState((prev) => ({ ...prev, disableAmbient: !prev.disableAmbient })),
            onToggleDebug: () =>
              setDebugState((prev) => ({
                ...prev,
                enabled: !prev.enabled,
                showBoxes: !prev.enabled,
              })),
          }}
        />
      )}
    </>
  );
}

function buildAmbientStyleAndClass(ambient: WorldAmbientSpec): {
  className: string;
  style: WorldAmbientCSSVars;
} {
  const vars: WorldAmbientCSSVars = {
    '--amb-dur': `${ambient.durationSec}s`,
    '--amb-delay': `${ambient.delaySec ?? 0}s`,
  };
  if (ambient.kind === 'sway' || ambient.kind === 'cable-sway') {
    vars['--amb-deg'] = `${ambient.amplitude}deg`;
    vars['--amb-origin'] = ambient.origin ?? (ambient.kind === 'cable-sway' ? 'top center' : 'bottom center');
  } else {
    vars['--amb-amp'] = `${ambient.amplitude}px`;
  }
  if (ambient.driftXPx !== undefined) vars['--amb-dx'] = `${ambient.driftXPx}px`;
  if (ambient.tint) vars['--amb-tint'] = ambient.tint;

  const map: Record<WorldAmbientSpec['kind'], string> = {
    float: 'world-ambient-float world-ambient-anim',
    'cloud-drift': 'world-ambient-cloud-drift world-ambient-anim',
    sway: 'world-ambient-sway world-ambient-anim',
    'cable-sway': 'world-ambient-cable-sway world-ambient-anim',
    'crystal-pulse': 'world-ambient-crystal-pulse world-ambient-anim',
    'mist-drift': 'world-ambient-mist-drift world-ambient-anim',
    'particle-drift': 'world-ambient-particle-drift world-ambient-anim',
    'waterfall-flow': '',
  };

  return { className: map[ambient.kind], style: vars };
}

function renderLocalOverlay(spec: NodeLocalOverlaySpec): ReactNode {
  const baseStyle: WorldAmbientCSSVars = {
    left: `${spec.leftPct}%`,
    top: `${spec.topPct}%`,
    width: `${spec.widthPct}%`,
    height: `${spec.heightPct}%`,
    '--amb-dur': `${spec.durationSec}s`,
    '--amb-delay': `${spec.delaySec}s`,
  };

  if (spec.variant === 'waterfall-strip') {
    return (
      <span
        key={spec.id}
        aria-hidden="true"
        data-ambient-overlay={spec.id}
        style={{
          ...baseStyle,
          backgroundImage: `repeating-linear-gradient(180deg, transparent 0px, transparent 10px, ${spec.color} 16px, transparent 24px)`,
          backgroundSize: '100% 64px',
        }}
        className="world-ambient-waterfall-flow world-ambient-anim world-ambient-fx pointer-events-none absolute mix-blend-screen"
      />
    );
  }

  if (spec.variant === 'cable-flow' || spec.variant === 'tower-core') {
    return (
      <span
        key={spec.id}
        aria-hidden="true"
        data-ambient-overlay={spec.id}
        style={{
          ...baseStyle,
          backgroundImage: `repeating-linear-gradient(180deg, transparent 0px, transparent 10px, ${spec.color} 18px, transparent 26px)`,
          backgroundSize: '100% 48px',
        }}
        className="world-ambient-cable-energy world-ambient-anim world-ambient-fx pointer-events-none absolute rounded-full mix-blend-screen blur-[1px]"
      />
    );
  }

  if (spec.variant === 'led-dot') {
    return (
      <span
        key={spec.id}
        aria-hidden="true"
        data-ambient-overlay={spec.id}
        style={{
          ...baseStyle,
          backgroundColor: spec.color,
          boxShadow: `0 0 8px ${spec.color}`,
        }}
        className="world-ambient-neon-pulse world-ambient-anim world-ambient-fx pointer-events-none absolute rounded-full mix-blend-screen"
      />
    );
  }

  return (
    <span
      key={spec.id}
      aria-hidden="true"
      data-ambient-overlay={spec.id}
      style={{
        ...baseStyle,
        background: `radial-gradient(ellipse at center, ${spec.color} 0%, transparent 72%)`,
      }}
      className="world-ambient-neon-pulse world-ambient-anim world-ambient-fx pointer-events-none absolute mix-blend-screen"
    />
  );
}

function renderWorldNode(
  node: WorldAssetNode,
  sceneNodes: WorldAssetNode[],
  debugState: WorldDebugState,
  isChild = false,
  ambientEnabled = true,
  onWorldAction?: (actionId: NonNullable<WorldAssetNode['actionId']>) => void
): ReactNode {
  const children = sceneNodes.filter((child) => child.parentId === node.id);

  if (node.type === 'backdrop') {
    return (
      <div
        key={node.id}
        data-world-node={node.id}
        data-node-type={node.type}
        style={{
          zIndex: node.depth.zIndex,
          opacity: node.opacity ?? 1,
          ...(node.id === 'sky-base'
            ? {
                maskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 70%, transparent 100%)',
              }
            : node.id === 'deep-cave-background'
              ? {
                  maskImage: 'linear-gradient(to bottom, black 0%, black 74%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 0%, black 74%, transparent 100%)',
                }
              : node.id === 'cavern-background'
                ? {
                    maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
                  }
                : {}),
        }}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
      >
        <div
          data-parallax-target={isChild ? undefined : 'true'}
          data-parallax-backdrop="true"
          data-parallax-pct={node.depth.parallaxPct}
          style={{ transform: 'translate3d(0, var(--parallax-y, 0px), 0)' }}
          className="absolute inset-x-0 -top-12 -bottom-12 will-change-transform"
        >
          <img
            src={node.src}
            alt=""
            aria-hidden="true"
            width={node.naturalWidth}
            height={node.naturalHeight}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="block h-full w-full object-cover select-none [image-rendering:pixelated]"
          />
          {children.map((child) =>
            renderWorldNode(child, sceneNodes, debugState, true, ambientEnabled)
          )}
        </div>
      </div>
    );
  }

  const isCrtStation = node.id === 'crt-monitor';
  const groupId = node.parentId ?? (isCrtStation ? 'crt-station-group' : undefined);
  const unitSuffix = node.position.yUnit === 'pct' ? '%' : 'px';
  const anchorTransform =
    node.position.anchorX !== 0 || node.position.anchorY !== 0
      ? `translate(${-node.position.anchorX * 100}%, ${-node.position.anchorY * 100}%) `
      : '';

  const styleVars: WorldNodeCSSVars = {
    '--wx': `${node.position.xPct}%`,
    '--wy': `${node.position.y}${unitSuffix}`,
    '--ww': `${node.size.widthPct}%`,
    '--mwx': `${node.mobile?.xPct ?? node.position.xPct}%`,
    '--mwy': `${node.mobile?.y ?? node.position.y}${unitSuffix}`,
    '--mww': `${node.mobile?.widthPct ?? node.size.widthPct}%`,
    zIndex: node.depth.zIndex,
    opacity: node.opacity ?? 1,
    minWidth: !node.mobile && node.size.minWidthPx ? `${node.size.minWidthPx}px` : undefined,
    maxWidth: node.size.maxWidthPx ? `${node.size.maxWidthPx}px` : undefined,
    transform: `${anchorTransform}translate3d(0, var(--parallax-y, 0px), 0)`,
  };

  const willChangeClass = !isChild && node.depth.parallaxPct !== 100 ? 'will-change-transform' : '';
  const wrapperClasses = `${node.hideOnMobile ? 'hidden md:block' : 'block'} absolute left-[var(--mwx)] top-[var(--mwy)] w-[var(--mww)] md:left-[var(--wx)] md:top-[var(--wy)] md:w-[var(--ww)] ${
    node.interactive ? 'pointer-events-auto' : 'pointer-events-none'
  } ${willChangeClass}`.trim();

  const eager =
    node.id === 'hero-island' ||
    node.id === 'ruins-island' ||
    node.id === 'alfredo-tower' ||
    node.id === 'ml-lab' ||
    node.id === 'platform-01' ||
    node.id === 'logscope' ||
    node.id === 'projetos' ||
    node.id === 'cavern-background' ||
    node.id === 'underground-plant-01' ||
    node.id === 'underground-plant-05' ||
    isCrtStation;
  const localOverlays = NODE_LOCAL_OVERLAYS[node.id] ?? [];
  const isMaskedWaterfall = node.ambient?.kind === 'waterfall-flow';
  const ambientMeta =
    node.ambient && !isMaskedWaterfall ? buildAmbientStyleAndClass(node.ambient) : null;

  const innerContent = (
    <>
      {isCrtStation ? (
        <CRTStationEmbed node={node} ambientEnabled={ambientEnabled} />
      ) : node.interactive ? (
        <button
          type="button"
          aria-label={node.label}
          data-action-id={node.actionId}
          onClick={() => {
            if (node.actionId) onWorldAction?.(node.actionId);
          }}
          className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left transition-[filter] duration-200 hover:brightness-110 hover:drop-shadow-[0_0_10px_rgba(56,189,248,0.45)] focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
          <img
            src={node.src}
            alt=""
            aria-hidden="true"
            width={node.naturalWidth}
            height={node.naturalHeight}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={node.id === 'hero-island' ? 'high' : undefined}
            decoding={eager ? 'sync' : 'async'}
            draggable={false}
            className="block h-auto w-full select-none [image-rendering:pixelated]"
          />
          {localOverlays.map(renderLocalOverlay)}
        </button>
      ) : (
        <div className="relative block w-full">
          <img
            src={node.src}
            alt=""
            aria-hidden="true"
            width={node.naturalWidth}
            height={node.naturalHeight}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={node.id === 'hero-island' ? 'high' : undefined}
            decoding={eager ? 'sync' : 'async'}
            draggable={false}
            style={
              node.id === 'foreground-grass'
                ? {
                    clipPath:
                      'polygon(0% 0%, 100% 0%, 100% 74%, 98% 96%, 95% 76%, 92% 98%, 89% 73%, 86% 97%, 82% 75%, 79% 99%, 75% 72%, 71% 96%, 68% 76%, 64% 98%, 60% 73%, 56% 97%, 52% 75%, 48% 99%, 44% 72%, 40% 96%, 36% 74%, 32% 98%, 28% 72%, 24% 97%, 20% 75%, 16% 99%, 12% 74%, 8% 96%, 4% 73%, 1% 95%, 0% 76%)',
                  }
                : node.id === 'deep-cave-background' || node.id === 'geological-structure'
                  ? {
                      maskImage: 'linear-gradient(to bottom, black 0%, black 76%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, black 0%, black 76%, transparent 100%)',
                    }
                  : node.id === 'cavern-background'
                    ? {
                        maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
                        WebkitMaskImage:
                          'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
                      }
                    : node.type === 'atmosphere'
                      ? {
                          maskImage:
                            'radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 100%)',
                          WebkitMaskImage:
                            'radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 100%)',
                        }
                      : undefined
            }
            className="block h-auto w-full select-none [image-rendering:pixelated]"
          />
          {isMaskedWaterfall && node.ambient && (
            <span
              aria-hidden="true"
              data-ambient-layer="waterfall-flow"
              style={
                {
                  maskImage: `url(${node.src})`,
                  WebkitMaskImage: `url(${node.src})`,
                  maskSize: '100% 100%',
                  WebkitMaskSize: '100% 100%',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  backgroundImage:
                    'repeating-linear-gradient(180deg, transparent 0px, transparent 10px, rgba(165, 243, 252, 0.55) 18px, transparent 28px)',
                  backgroundSize: '100% 64px',
                  '--amb-dur': `${node.ambient.durationSec}s`,
                  '--amb-delay': `${node.ambient.delaySec ?? 0}s`,
                } as WorldAmbientCSSVars
              }
              className="world-ambient-waterfall-flow world-ambient-anim world-ambient-fx pointer-events-none absolute inset-0 mix-blend-screen"
            />
          )}
          {localOverlays.map(renderLocalOverlay)}
        </div>
      )}

      {children.map((child) =>
        renderWorldNode(child, sceneNodes, debugState, true, ambientEnabled, onWorldAction)
      )}
    </>
  );

  return (
    <div
      key={node.id}
      data-world-node={node.id}
      data-node-type={node.type}
      data-world-group={groupId}
      data-parallax-target={isChild ? undefined : 'true'}
      data-parallax-group={groupId}
      data-parallax-pct={node.depth.parallaxPct}
      style={styleVars}
      className={wrapperClasses}
    >
      {ambientMeta ? (
        <div
          data-ambient-layer={node.ambient!.kind}
          style={ambientMeta.style}
          className={ambientMeta.className}
        >
          {innerContent}
        </div>
      ) : (
        innerContent
      )}

      {debugState.enabled && debugState.showBoxes && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-cyan-400/90 bg-cyan-500/5"
        >
          <span className="absolute top-0 left-0 bg-slate-950/90 px-1 py-0.5 font-mono text-[9px] leading-tight whitespace-nowrap text-cyan-200">
            {node.id} z:{node.depth.zIndex} p:{node.depth.parallaxPct}%
            {node.parentId ? ` ->${node.parentId}` : ''}
          </span>
        </span>
      )}
    </div>
  );
}