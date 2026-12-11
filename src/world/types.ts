export type WorldRegionId =
  | 'sky-islands'
  | 'sky-descent'
  | 'surface'
  | 'roots'
  | 'underground-city';

export type WorldAssetKind =
  | 'backdrop'
  | 'landscape'
  | 'island'
  | 'cloud'
  | 'tree'
  | 'crt'
  | 'root'
  | 'crystal'
  | 'rock'
  | 'building'
  | 'tower'
  | 'platform'
  | 'bridge'
  | 'waterfall'
  | 'vegetation'
  | 'atmosphere'
  | 'particle';

export type WorldAmbientKind =
  | 'float'
  | 'cloud-drift'
  | 'sway'
  | 'cable-sway'
  | 'crystal-pulse'
  | 'mist-drift'
  | 'particle-drift'
  | 'waterfall-flow';

export interface WorldAmbientSpec {
  kind: WorldAmbientKind;
  amplitude: number;
  durationSec: number;
  delaySec?: number;
  driftXPx?: number;
  origin?: string;
  tint?: string;
}

export interface WorldAssetNode {
  id: string;
  label: string;
  src: string;
  region: WorldRegionId;
  type: WorldAssetKind;
  ambient?: WorldAmbientSpec;
  parentId?: string;
  naturalWidth: number;
  naturalHeight: number;
  position: {
    /** Horizontal coordinate in percentage (0-100) relative to its parent container */
    xPct: number;
    /** Vertical coordinate in percentage (0-100) or pixels depending on yUnit */
    y: number;
    yUnit: 'pct' | 'px';
    anchorX: number;
    anchorY: number;
  };
  size: {
    /** Width in % of parent container */
    widthPct: number;
    minWidthPx?: number;
    maxWidthPx?: number;
  };
  depth: {
    zIndex: number;
    /** Semantic parallax factor (100 = document scroll baseline; <100 slower background, >100 faster foreground) */
    parallaxPct: number;
  };
  opacity?: number;
  animation?: string;
  interactive?: boolean;
  actionId?: 'crt-game' | 'ml-lab' | 'logscope' | 'projetos' | 'alfredo-tower';
  hideOnMobile?: boolean;
  /** Coordenadas otimizadas para mobile (xPct y percentual da viewport, y e widthPct em porcentagem) */
  mobile?: {
    xPct: number;
    y: number;
    widthPct: number;
  };
}

export interface WorldSceneMeta {
  id: WorldRegionId;
  anchorId: string;
  titlePt: string;
  titleEn: string;
  baseGradient: string;
}

export interface WorldDebugState {
  enabled: boolean;
  showBoxes: boolean;
  disableParallax: boolean;
  disableAmbient: boolean;
  hiddenGroups: Record<WorldAssetKind, boolean>;
}
