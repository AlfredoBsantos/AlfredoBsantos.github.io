import type { WorldRegionId } from './types';

export type ParticleKind = 'sky-mote' | 'firefly' | 'spore' | 'petal' | 'energy';

export interface RegionParticleSpec {
  id: string;
  kind: ParticleKind;
  xPct: number;
  yPct: number;
  sizePx: number;
  opacity: number;
  durationSec: number;
  delaySec: number;
  dxPx: number;
  ampPx: number;
  color: string;
  glowColor: string;
  desktopOnly?: boolean;
}

export interface NodeLocalOverlaySpec {
  id: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  variant:
    | 'waterfall-strip'
    | 'cable-flow'
    | 'neon-glow'
    | 'led-dot'
    | 'window-flicker'
    | 'tower-core';
  color: string;
  durationSec: number;
  delaySec: number;
}

export interface RegionAtmosphereSpec {
  id: string;
  gradient: string;
  durationSec: number;
  delaySec: number;
}

export const REGION_PARTICLES: Record<WorldRegionId, RegionParticleSpec[]> = {
  'sky-islands': [
    { id: 'sky-mote-01', kind: 'sky-mote', xPct: 14, yPct: 32, sizePx: 4, opacity: 0.85, durationSec: 7.4, delaySec: -1.2, dxPx: 14, ampPx: -16, color: '#FEF08A', glowColor: 'rgba(250, 204, 21, 0.7)' },
    { id: 'sky-mote-02', kind: 'sky-mote', xPct: 44, yPct: 18, sizePx: 3, opacity: 0.78, durationSec: 8.9, delaySec: -3.5, dxPx: -12, ampPx: -14, color: '#BAE6FD', glowColor: 'rgba(125, 211, 252, 0.75)' },
    { id: 'sky-mote-03', kind: 'sky-mote', xPct: 72, yPct: 26, sizePx: 4, opacity: 0.82, durationSec: 6.8, delaySec: -2.1, dxPx: 10, ampPx: -18, color: '#E0F2FE', glowColor: 'rgba(56, 189, 248, 0.7)' },
    { id: 'sky-mote-04', kind: 'sky-mote', xPct: 86, yPct: 48, sizePx: 5, opacity: 0.8, durationSec: 9.6, delaySec: -4.4, dxPx: -14, ampPx: -15, color: '#FBCFE8', glowColor: 'rgba(244, 114, 182, 0.65)' },
    { id: 'sky-mote-05', kind: 'sky-mote', xPct: 28, yPct: 62, sizePx: 3, opacity: 0.74, durationSec: 10.4, delaySec: -5.2, dxPx: 12, ampPx: -12, color: '#BAE6FD', glowColor: 'rgba(125, 211, 252, 0.7)', desktopOnly: true },
    { id: 'sky-mote-06', kind: 'sky-mote', xPct: 58, yPct: 42, sizePx: 4, opacity: 0.76, durationSec: 7.9, delaySec: -0.9, dxPx: -10, ampPx: -16, color: '#FEF08A', glowColor: 'rgba(250, 204, 21, 0.7)', desktopOnly: true },
    { id: 'sky-mote-07', kind: 'sky-mote', xPct: 63, yPct: 68, sizePx: 3, opacity: 0.72, durationSec: 9.1, delaySec: -2.8, dxPx: 15, ampPx: -13, color: '#E0F2FE', glowColor: 'rgba(56, 189, 248, 0.68)', desktopOnly: true },
    { id: 'sky-mote-08', kind: 'sky-mote', xPct: 9, yPct: 58, sizePx: 4, opacity: 0.75, durationSec: 8.2, delaySec: -6.1, dxPx: -9, ampPx: -15, color: '#FDE68A', glowColor: 'rgba(251, 191, 36, 0.65)', desktopOnly: true },
  ],
  'sky-descent': [
    { id: 'descent-wisp-01', kind: 'sky-mote', xPct: 18, yPct: 36, sizePx: 3, opacity: 0.72, durationSec: 9.2, delaySec: -1.4, dxPx: 18, ampPx: -10, color: '#E0F2FE', glowColor: 'rgba(186, 230, 253, 0.7)' },
    { id: 'descent-wisp-02', kind: 'sky-mote', xPct: 74, yPct: 28, sizePx: 4, opacity: 0.7, durationSec: 10.6, delaySec: -4.2, dxPx: -16, ampPx: -12, color: '#FEF9C3', glowColor: 'rgba(253, 224, 71, 0.6)' },
    { id: 'descent-wisp-03', kind: 'sky-mote', xPct: 47, yPct: 54, sizePx: 3, opacity: 0.68, durationSec: 8.4, delaySec: -2.7, dxPx: 14, ampPx: -10, color: '#BAE6FD', glowColor: 'rgba(125, 211, 252, 0.65)', desktopOnly: true },
    { id: 'descent-wisp-04', kind: 'sky-mote', xPct: 84, yPct: 62, sizePx: 3, opacity: 0.68, durationSec: 9.8, delaySec: -5.5, dxPx: -12, ampPx: -11, color: '#E0F2FE', glowColor: 'rgba(186, 230, 253, 0.65)', desktopOnly: true },
  ],
  surface: [
    { id: 'surf-ff-01', kind: 'firefly', xPct: 11, yPct: 48, sizePx: 4, opacity: 0.9, durationSec: 6.2, delaySec: -0.9, dxPx: 12, ampPx: -16, color: '#FEF08A', glowColor: 'rgba(250, 204, 21, 0.85)' },
    { id: 'surf-ff-02', kind: 'firefly', xPct: 24, yPct: 59, sizePx: 5, opacity: 0.88, durationSec: 7.5, delaySec: -2.8, dxPx: -10, ampPx: -18, color: '#BEF264', glowColor: 'rgba(163, 230, 53, 0.82)' },
    { id: 'surf-ff-03', kind: 'firefly', xPct: 59, yPct: 54, sizePx: 4, opacity: 0.92, durationSec: 6.9, delaySec: -4.1, dxPx: 11, ampPx: -15, color: '#FDE047', glowColor: 'rgba(250, 204, 21, 0.88)' },
    { id: 'surf-ff-04', kind: 'firefly', xPct: 83, yPct: 46, sizePx: 4, opacity: 0.85, durationSec: 8.1, delaySec: -1.7, dxPx: -13, ampPx: -17, color: '#D9F99D', glowColor: 'rgba(163, 230, 53, 0.8)' },
    { id: 'surf-pollen-01', kind: 'firefly', xPct: 33, yPct: 78, sizePx: 3, opacity: 0.72, durationSec: 9.3, delaySec: -3.3, dxPx: 9, ampPx: -12, color: '#ECFCCB', glowColor: 'rgba(217, 249, 157, 0.65)' },
    { id: 'surf-pollen-02', kind: 'firefly', xPct: 68, yPct: 76, sizePx: 3, opacity: 0.74, durationSec: 8.7, delaySec: -5.1, dxPx: -9, ampPx: -11, color: '#FEF9C3', glowColor: 'rgba(254, 240, 138, 0.65)' },
    { id: 'surf-ff-05', kind: 'firefly', xPct: 16, yPct: 72, sizePx: 4, opacity: 0.86, durationSec: 7.3, delaySec: -2.2, dxPx: 10, ampPx: -14, color: '#BEF264', glowColor: 'rgba(163, 230, 53, 0.8)', desktopOnly: true },
    { id: 'surf-ff-06', kind: 'firefly', xPct: 48, yPct: 83, sizePx: 4, opacity: 0.84, durationSec: 6.6, delaySec: -4.8, dxPx: -11, ampPx: -15, color: '#FDE047', glowColor: 'rgba(250, 204, 21, 0.82)', desktopOnly: true },
    { id: 'surf-ff-07', kind: 'firefly', xPct: 77, yPct: 69, sizePx: 5, opacity: 0.88, durationSec: 8.4, delaySec: -1.2, dxPx: 12, ampPx: -16, color: '#FEF08A', glowColor: 'rgba(250, 204, 21, 0.84)', desktopOnly: true },
    { id: 'surf-ff-08', kind: 'firefly', xPct: 91, yPct: 58, sizePx: 4, opacity: 0.82, durationSec: 7.7, delaySec: -3.9, dxPx: -10, ampPx: -14, color: '#BEF264', glowColor: 'rgba(163, 230, 53, 0.78)', desktopOnly: true },
    { id: 'surf-pollen-03', kind: 'firefly', xPct: 27, yPct: 31, sizePx: 3, opacity: 0.68, durationSec: 9.8, delaySec: -6.0, dxPx: 8, ampPx: -11, color: '#ECFCCB', glowColor: 'rgba(217, 249, 157, 0.6)', desktopOnly: true },
    { id: 'surf-pollen-04', kind: 'firefly', xPct: 72, yPct: 33, sizePx: 3, opacity: 0.7, durationSec: 10.2, delaySec: -0.6, dxPx: -8, ampPx: -12, color: '#FEF9C3', glowColor: 'rgba(254, 240, 138, 0.6)', desktopOnly: true },
  ],
  roots: [
    { id: 'root-spore-01', kind: 'spore', xPct: 21, yPct: 27, sizePx: 4, opacity: 0.85, durationSec: 8.2, delaySec: -1.5, dxPx: 10, ampPx: -18, color: '#67E8F9', glowColor: 'rgba(34, 211, 238, 0.8)' },
    { id: 'root-spore-02', kind: 'spore', xPct: 64, yPct: 33, sizePx: 4, opacity: 0.82, durationSec: 9.4, delaySec: -3.1, dxPx: -11, ampPx: -16, color: '#A5F3FC', glowColor: 'rgba(56, 189, 248, 0.8)' },
    { id: 'root-spore-03', kind: 'spore', xPct: 36, yPct: 58, sizePx: 5, opacity: 0.86, durationSec: 7.6, delaySec: -2.4, dxPx: 12, ampPx: -20, color: '#E879F9', glowColor: 'rgba(217, 70, 239, 0.78)' },
    { id: 'root-spore-04', kind: 'spore', xPct: 79, yPct: 68, sizePx: 4, opacity: 0.84, durationSec: 8.8, delaySec: -4.9, dxPx: -9, ampPx: -15, color: '#C084FC', glowColor: 'rgba(168, 85, 247, 0.8)' },
    { id: 'root-spore-05', kind: 'spore', xPct: 50, yPct: 83, sizePx: 4, opacity: 0.8, durationSec: 9.9, delaySec: -5.6, dxPx: 11, ampPx: -17, color: '#67E8F9', glowColor: 'rgba(34, 211, 238, 0.8)' },
    { id: 'root-spore-06', kind: 'spore', xPct: 12, yPct: 48, sizePx: 3, opacity: 0.78, durationSec: 7.1, delaySec: -0.7, dxPx: 9, ampPx: -14, color: '#67E8F9', glowColor: 'rgba(34, 211, 238, 0.75)', desktopOnly: true },
    { id: 'root-spore-07', kind: 'spore', xPct: 44, yPct: 41, sizePx: 4, opacity: 0.82, durationSec: 10.3, delaySec: -6.2, dxPx: -12, ampPx: -16, color: '#E879F9', glowColor: 'rgba(217, 70, 239, 0.75)', desktopOnly: true },
    { id: 'root-spore-08', kind: 'spore', xPct: 73, yPct: 49, sizePx: 3, opacity: 0.76, durationSec: 8.5, delaySec: -2.9, dxPx: 10, ampPx: -14, color: '#67E8F9', glowColor: 'rgba(34, 211, 238, 0.75)', desktopOnly: true },
    { id: 'root-spore-09', kind: 'spore', xPct: 26, yPct: 77, sizePx: 4, opacity: 0.8, durationSec: 9.1, delaySec: -4.2, dxPx: -10, ampPx: -16, color: '#C084FC', glowColor: 'rgba(168, 85, 247, 0.78)', desktopOnly: true },
    { id: 'root-spore-10', kind: 'spore', xPct: 62, yPct: 88, sizePx: 3, opacity: 0.75, durationSec: 7.9, delaySec: -1.9, dxPx: 8, ampPx: -15, color: '#A5F3FC', glowColor: 'rgba(56, 189, 248, 0.75)', desktopOnly: true },
  ],
  'underground-city': [
    { id: 'city-petal-01', kind: 'petal', xPct: 8, yPct: 68, sizePx: 6, opacity: 0.88, durationSec: 7.4, delaySec: -1.1, dxPx: 26, ampPx: 42, color: '#F9A8D4', glowColor: 'rgba(244, 114, 182, 0.55)' },
    { id: 'city-petal-02', kind: 'petal', xPct: 16, yPct: 64, sizePx: 5, opacity: 0.86, durationSec: 8.6, delaySec: -3.7, dxPx: 22, ampPx: 38, color: '#FBCFE8', glowColor: 'rgba(244, 114, 182, 0.5)' },
    { id: 'city-petal-03', kind: 'petal', xPct: 22, yPct: 72, sizePx: 6, opacity: 0.84, durationSec: 9.1, delaySec: -5.2, dxPx: 28, ampPx: 44, color: '#F472B6', glowColor: 'rgba(236, 72, 153, 0.55)', desktopOnly: true },
    { id: 'city-petal-04', kind: 'petal', xPct: 12, yPct: 75, sizePx: 5, opacity: 0.82, durationSec: 8.2, delaySec: -2.4, dxPx: 20, ampPx: 36, color: '#FBCFE8', glowColor: 'rgba(244, 114, 182, 0.5)', desktopOnly: true },
    { id: 'city-spore-01', kind: 'spore', xPct: 28, yPct: 82, sizePx: 4, opacity: 0.84, durationSec: 8.3, delaySec: -1.9, dxPx: 12, ampPx: -18, color: '#C084FC', glowColor: 'rgba(192, 132, 252, 0.82)' },
    { id: 'city-spore-02', kind: 'spore', xPct: 55, yPct: 84, sizePx: 4, opacity: 0.86, durationSec: 7.7, delaySec: -4.1, dxPx: -10, ampPx: -16, color: '#67E8F9', glowColor: 'rgba(34, 211, 238, 0.84)' },
    { id: 'city-spore-03', kind: 'spore', xPct: 84, yPct: 78, sizePx: 4, opacity: 0.82, durationSec: 9.2, delaySec: -2.8, dxPx: 11, ampPx: -15, color: '#34D399', glowColor: 'rgba(16, 185, 129, 0.8)', desktopOnly: true },
    { id: 'city-spore-04', kind: 'spore', xPct: 43, yPct: 88, sizePx: 3, opacity: 0.8, durationSec: 8.9, delaySec: -5.8, dxPx: -12, ampPx: -14, color: '#67E8F9', glowColor: 'rgba(34, 211, 238, 0.78)', desktopOnly: true },
    { id: 'city-energy-01', kind: 'energy', xPct: 15, yPct: 37, sizePx: 4, opacity: 0.88, durationSec: 6.4, delaySec: -1.4, dxPx: 9, ampPx: -16, color: '#34D399', glowColor: 'rgba(16, 185, 129, 0.85)' },
    { id: 'city-energy-02', kind: 'energy', xPct: 49, yPct: 28, sizePx: 4, opacity: 0.9, durationSec: 5.8, delaySec: -2.9, dxPx: 7, ampPx: -20, color: '#FDE047', glowColor: 'rgba(250, 204, 21, 0.85)' },
    { id: 'city-energy-03', kind: 'energy', xPct: 68, yPct: 26, sizePx: 4, opacity: 0.88, durationSec: 6.9, delaySec: -0.7, dxPx: -10, ampPx: -15, color: '#38BDF8', glowColor: 'rgba(56, 189, 248, 0.85)' },
    { id: 'city-energy-04', kind: 'energy', xPct: 86, yPct: 39, sizePx: 4, opacity: 0.88, durationSec: 6.1, delaySec: -3.5, dxPx: 10, ampPx: -16, color: '#E879F9', glowColor: 'rgba(232, 121, 249, 0.85)' },
    { id: 'city-energy-05', kind: 'energy', xPct: 45, yPct: 42, sizePx: 3, opacity: 0.82, durationSec: 7.2, delaySec: -4.6, dxPx: -8, ampPx: -18, color: '#22D3EE', glowColor: 'rgba(34, 211, 238, 0.82)', desktopOnly: true },
    { id: 'city-energy-06', kind: 'energy', xPct: 76, yPct: 56, sizePx: 3, opacity: 0.84, durationSec: 6.7, delaySec: -1.8, dxPx: -9, ampPx: -15, color: '#E879F9', glowColor: 'rgba(232, 121, 249, 0.82)', desktopOnly: true },
  ],
};

export const NODE_LOCAL_OVERLAYS: Record<string, NodeLocalOverlaySpec[]> = {
  'ruins-island': [
    { id: 'ruins-wf-left', leftPct: 63.5, topPct: 50, widthPct: 4.5, heightPct: 37, variant: 'waterfall-strip', color: 'rgba(186, 230, 253, 0.55)', durationSec: 2.1, delaySec: -0.4 },
    { id: 'ruins-wf-right', leftPct: 71.5, topPct: 53, widthPct: 4.2, heightPct: 33, variant: 'waterfall-strip', color: 'rgba(224, 242, 254, 0.52)', durationSec: 2.5, delaySec: -1.1 },
  ],
  'sakura-island': [
    { id: 'sakura-wf', leftPct: 26.5, topPct: 51, widthPct: 4.8, heightPct: 35, variant: 'waterfall-strip', color: 'rgba(186, 230, 253, 0.52)', durationSec: 2.3, delaySec: -0.7 },
  ],
  'forest-island': [
    { id: 'forest-wf', leftPct: 67.5, topPct: 46, widthPct: 4.6, heightPct: 38, variant: 'waterfall-strip', color: 'rgba(186, 230, 253, 0.5)', durationSec: 2.6, delaySec: -1.5 },
  ],
  'techno-root-01': [
    { id: 'tr01-cable', leftPct: 38, topPct: 16, widthPct: 8, heightPct: 58, variant: 'cable-flow', color: 'rgba(34, 211, 238, 0.72)', durationSec: 2.6, delaySec: -0.4 },
    { id: 'tr01-led', leftPct: 48, topPct: 34, widthPct: 4, heightPct: 4, variant: 'led-dot', color: '#22D3EE', durationSec: 3.1, delaySec: -1.1 },
  ],
  'techno-root-02': [
    { id: 'tr02-pipe-cyan', leftPct: 14, topPct: 24, widthPct: 14, heightPct: 56, variant: 'cable-flow', color: 'rgba(34, 211, 238, 0.72)', durationSec: 2.9, delaySec: -0.8 },
    { id: 'tr02-pipe-mag', leftPct: 68, topPct: 16, widthPct: 12, heightPct: 58, variant: 'cable-flow', color: 'rgba(232, 121, 249, 0.72)', durationSec: 3.3, delaySec: -1.7 },
    { id: 'tr02-led', leftPct: 46, topPct: 80, widthPct: 8, heightPct: 6, variant: 'led-dot', color: '#38BDF8', durationSec: 2.7, delaySec: -0.5 },
  ],
  'techno-root-03': [
    { id: 'tr03-cable', leftPct: 44, topPct: 18, widthPct: 9, heightPct: 54, variant: 'cable-flow', color: 'rgba(232, 121, 249, 0.72)', durationSec: 2.8, delaySec: -1.3 },
    { id: 'tr03-led', leftPct: 36, topPct: 42, widthPct: 4.5, heightPct: 4.5, variant: 'led-dot', color: '#E879F9', durationSec: 3.5, delaySec: -2.1 },
  ],
  'roots-bio-01': [
    { id: 'bio01-led-1', leftPct: 38, topPct: 35, widthPct: 2.2, heightPct: 3.5, variant: 'led-dot', color: '#22D3EE', durationSec: 3.4, delaySec: -0.6 },
    { id: 'bio01-led-2', leftPct: 44, topPct: 56, widthPct: 2.2, heightPct: 3.5, variant: 'led-dot', color: '#38BDF8', durationSec: 4.1, delaySec: -1.9 },
  ],
  'roots-bio-02': [
    { id: 'bio02-led-1', leftPct: 72, topPct: 44, widthPct: 2.4, heightPct: 3.8, variant: 'led-dot', color: '#E879F9', durationSec: 3.7, delaySec: -1.2 },
    { id: 'bio02-led-2', leftPct: 59, topPct: 42, widthPct: 2.2, heightPct: 3.6, variant: 'led-dot', color: '#22D3EE', durationSec: 4.4, delaySec: -2.6 },
  ],
  'roots-bio-03': [
    { id: 'bio03-led', leftPct: 43, topPct: 72, widthPct: 2.5, heightPct: 3.5, variant: 'led-dot', color: '#22D3EE', durationSec: 3.2, delaySec: -0.9 },
  ],
  'roots-bio-04': [
    { id: 'bio04-led', leftPct: 48, topPct: 45, widthPct: 2.5, heightPct: 3.8, variant: 'led-dot', color: '#E879F9', durationSec: 3.8, delaySec: -1.5 },
  ],
  'alfredo-tower': [
    { id: 'tower-core-flow', leftPct: 46, topPct: 30, widthPct: 8, heightPct: 42, variant: 'tower-core', color: 'rgba(34, 211, 238, 0.72)', durationSec: 2.7, delaySec: -0.6 },
    { id: 'tower-a-glow', leftPct: 36, topPct: 14, widthPct: 28, heightPct: 16, variant: 'neon-glow', color: 'rgba(250, 204, 21, 0.42)', durationSec: 4.6, delaySec: -1.4 },
    { id: 'tower-beacon', leftPct: 48.5, topPct: 4.5, widthPct: 3, heightPct: 2, variant: 'led-dot', color: '#22D3EE', durationSec: 2.9, delaySec: -0.3 },
  ],
  'ml-lab': [
    { id: 'mllab-sign-glow', leftPct: 30, topPct: 24, widthPct: 42, heightPct: 14, variant: 'neon-glow', color: 'rgba(16, 185, 129, 0.44)', durationSec: 4.9, delaySec: -1.1 },
    { id: 'mllab-windows', leftPct: 32, topPct: 42, widthPct: 34, heightPct: 18, variant: 'window-flicker', color: 'rgba(34, 211, 238, 0.28)', durationSec: 6.2, delaySec: -2.4 },
    { id: 'mllab-led', leftPct: 17, topPct: 44, widthPct: 2.5, heightPct: 2.8, variant: 'led-dot', color: '#10B981', durationSec: 2.8, delaySec: -0.7 },
  ],
  logscope: [
    { id: 'logscope-sign-glow', leftPct: 24, topPct: 23, widthPct: 52, heightPct: 14, variant: 'neon-glow', color: 'rgba(56, 189, 248, 0.46)', durationSec: 4.3, delaySec: -2.2 },
    { id: 'logscope-windows', leftPct: 26, topPct: 40, widthPct: 44, heightPct: 16, variant: 'window-flicker', color: 'rgba(14, 165, 233, 0.28)', durationSec: 5.7, delaySec: -0.9 },
    { id: 'logscope-led', leftPct: 79, topPct: 46, widthPct: 2.4, heightPct: 2.6, variant: 'led-dot', color: '#38BDF8', durationSec: 3.1, delaySec: -1.6 },
  ],
  projetos: [
    { id: 'projetos-sign-glow', leftPct: 22, topPct: 25, widthPct: 56, heightPct: 14, variant: 'neon-glow', color: 'rgba(232, 121, 249, 0.46)', durationSec: 5.1, delaySec: -1.8 },
    { id: 'projetos-windows', leftPct: 26, topPct: 42, widthPct: 46, heightPct: 16, variant: 'window-flicker', color: 'rgba(168, 85, 247, 0.28)', durationSec: 6.4, delaySec: -3.2 },
    { id: 'projetos-led', leftPct: 16, topPct: 48, widthPct: 2.5, heightPct: 2.8, variant: 'led-dot', color: '#E879F9', durationSec: 3.3, delaySec: -0.5 },
  ],
};

export const REGION_ATMOSPHERE_OVERLAYS: Partial<Record<WorldRegionId, RegionAtmosphereSpec[]>> = {
  'sky-descent': [
    {
      id: 'descent-sun-haze',
      gradient: 'radial-gradient(ellipse at 52% 28%, rgba(224, 242, 254, 0.14) 0%, transparent 62%)',
      durationSec: 11,
      delaySec: -2.5,
    },
  ],
};
