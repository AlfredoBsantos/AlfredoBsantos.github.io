import type { WorldRegionId } from '../types';

export type OSWindowId =
  | 'welcome'
  | 'about'
  | 'projects'
  | 'products'
  | 'ml-lab'
  | 'logscope'
  | 'crt-game'
  | 'experience'
  | 'contact'
  | 'settings';

export type OSWindowVariant = 'nature' | 'roots' | 'cyber';

export interface OSWindowState {
  id: OSWindowId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface OSWindowConfig {
  id: OSWindowId;
  title: { pt: string; en: string };
  shortLabel: { pt: string; en: string };
  variant: OSWindowVariant;
  defaultWidth: number;
  defaultHeight: number;
  regionId: WorldRegionId;
  regionAnchor: string;
}

export interface OSWorldSettingsBridge {
  parallaxEnabled: boolean;
  ambientEnabled: boolean;
  debugEnabled: boolean;
  prefersReducedMotion: boolean;
  onToggleParallax: () => void;
  onToggleAmbient: () => void;
  onToggleDebug: () => void;
}
