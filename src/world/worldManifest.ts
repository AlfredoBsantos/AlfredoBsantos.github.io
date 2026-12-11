import type { WorldAssetNode, WorldSceneMeta } from './types';
import { ROOTS_ASSETS } from './regions/roots';
import { SKY_DESCENT_ASSETS } from './regions/skyDescent';
import { SKY_ISLANDS_ASSETS } from './regions/skyIslands';
import { SURFACE_ASSETS } from './regions/surface';
import { UNDERGROUND_CITY_ASSETS } from './regions/undergroundCity';

export const WORLD_SCENES: WorldSceneMeta[] = [
  {
    id: 'sky-islands',
    anchorId: 'inicio',
    titlePt: 'Sky Islands — Ilhas Flutuantes',
    titleEn: 'Sky Islands — Floating Horizon',
    baseGradient: 'linear-gradient(180deg, #0D5FD6 0%, #3799F0 48%, #8DDDFD 100%)',
  },
  {
    id: 'sky-descent',
    anchorId: 'descida',
    titlePt: 'Sky Descent — Montanhas & Florestas',
    titleEn: 'Sky Descent — Mountains & Forests',
    baseGradient: 'linear-gradient(180deg, #8DDDFD 0%, #A4E9FC 32%, #B4EEFA 54%, #175F99 100%)',
  },
  {
    id: 'surface',
    anchorId: 'jogo',
    titlePt: 'The Surface — CRT Game Station',
    titleEn: 'The Surface — CRT Game Station',
    baseGradient:
      'linear-gradient(180deg, rgba(9, 60, 63, 0) 0%, rgba(9, 60, 63, 0) 48%, #093C3F 62%, #093C3F 80%, rgba(9, 60, 63, 0) 94%)',
  },
  {
    id: 'roots',
    anchorId: 'trajetoria',
    titlePt: 'The Roots — Caverna & Raízes',
    titleEn: 'The Roots — Soil & Cavern',
    baseGradient:
      'linear-gradient(180deg, #2B1B12 0%, #161428 45%, #070C1D 84%, rgba(7, 12, 29, 0) 100%)',
  },
  {
    id: 'underground-city',
    anchorId: 'cidade',
    titlePt: 'Underground City — Metrópole Subterrânea',
    titleEn: 'Underground City — Neon Metropolis',
    baseGradient: 'linear-gradient(180deg, #070C1D 0%, #050914 75%, #040710 100%)',
  },
];

/**
 * Manifesto centralizado do universo ALFREDO.OS composto por regiões modulares.
 * Todas as dimensões naturais correspondem exatamente aos arquivos processados em public/assets/world/.
 * A propriedade `parallaxPct` segue a semântica: 100 = base natural do plano, <100 distante, >100 primeiro plano.
 */
export const WORLD_ASSETS: WorldAssetNode[] = [
  ...SKY_ISLANDS_ASSETS,
  ...SKY_DESCENT_ASSETS,
  ...SURFACE_ASSETS,
  ...ROOTS_ASSETS,
  ...UNDERGROUND_CITY_ASSETS,
];