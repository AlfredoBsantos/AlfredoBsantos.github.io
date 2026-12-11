import { Eye, EyeOff, Layers, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import type { WorldAssetKind, WorldDebugState } from './types';

interface WorldDebugOverlayProps {
  state: WorldDebugState;
  onChange: (next: WorldDebugState) => void;
  activeRegion: string;
  assetCount: number;
  parallaxActive?: boolean;
  ambientActive?: boolean;
  prefersReducedMotion?: boolean;
}

const LAYER_GROUPS: WorldAssetKind[] = [
  'backdrop',
  'landscape',
  'island',
  'cloud',
  'tree',
  'crt',
  'root',
  'crystal',
  'rock',
  'tower',
  'building',
  'platform',
  'waterfall',
  'vegetation',
  'atmosphere',
  'particle',
];

export function WorldDebugOverlay({
  state,
  onChange,
  activeRegion,
  assetCount,
  parallaxActive = false,
  ambientActive = false,
  prefersReducedMotion = false,
}: WorldDebugOverlayProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (!state.enabled) return null;

  return (
    <aside
      aria-label="World Debug Overlay"
      className="fixed top-3 right-3 z-[90] w-72 border-2 border-cyan-400 bg-slate-950/95 p-3 font-mono text-[11px] text-slate-100 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-cyan-500/40 pb-2">
        <span className="flex items-center gap-1.5 font-bold text-cyan-300">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          WORLD DEBUG (?worldDebug=1)
        </span>
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="border border-cyan-500/50 px-1.5 py-0.5 text-[10px] hover:bg-cyan-500/20 cursor-pointer"
        >
          {collapsed ? 'Expand' : 'Hide'}
        </button>
      </div>

      {!collapsed && (
        <div className="mt-2.5 space-y-2.5">
          <div className="grid grid-cols-2 gap-1 rounded bg-slate-900 p-2 text-[10px]">
            <span className="text-slate-400">Region:</span>
            <span className="font-bold text-emerald-300">{activeRegion}</span>
            <span className="text-slate-400">Assets:</span>
            <span className="font-bold text-cyan-200">{assetCount}</span>
            <span className="text-slate-400">Parallax:</span>
            <span
              className={`font-bold ${parallaxActive ? 'text-emerald-300' : 'text-amber-300'}`}>
              {parallaxActive ? 'ON' : prefersReducedMotion ? 'OFF (Reduced Motion)' : 'OFF'}
            </span>
            <span className="text-slate-400">Ambient:</span>
            <span
              className={`font-bold ${ambientActive ? 'text-emerald-300' : 'text-amber-300'}`}>
              {ambientActive ? 'ON' : prefersReducedMotion ? 'OFF (Reduced Motion)' : 'OFF'}
            </span>
          </div>

          <label className="flex cursor-pointer items-center justify-between">
            <span>Bounding Boxes</span>
            <input
              type="checkbox"
              checked={state.showBoxes}
              onChange={(e) => onChange({ ...state, showBoxes: e.target.checked })}
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between">
            <span>Static Mode (Parallax OFF)</span>
            <input
              type="checkbox"
              checked={state.disableParallax}
              onChange={(e) => onChange({ ...state, disableParallax: e.target.checked })}
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between">
            <span>Ambient Animations</span>
            <input
              type="checkbox"
              checked={!state.disableAmbient}
              onChange={(e) => onChange({ ...state, disableAmbient: !e.target.checked })}
            />
          </label>

          <div className="border-t border-slate-800 pt-2">
            <div className="mb-1.5 flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase">
              <Layers className="h-3 w-3" />
              Layer Visibility
            </div>
            <div className="grid max-h-40 grid-cols-2 gap-1 overflow-y-auto">
              {LAYER_GROUPS.map((group) => {
                const hidden = Boolean(state.hiddenGroups[group]);
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...state,
                        hiddenGroups: { ...state.hiddenGroups, [group]: !hidden },
                      })
                    }
                    className={`flex items-center justify-between border px-1.5 py-0.5 text-[10px] cursor-pointer ${
                      hidden
                        ? 'border-rose-500/50 bg-rose-950/40 text-rose-300'
                        : 'border-slate-700 bg-slate-900 text-slate-200'
                    }`}
                  >
                    <span className="truncate">{group}</span>
                    {hidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
