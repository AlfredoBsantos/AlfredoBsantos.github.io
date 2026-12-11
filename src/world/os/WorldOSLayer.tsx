import { useCallback, useEffect, useState, type MutableRefObject, type RefObject } from 'react';
import type { WorldAssetNode, WorldRegionId } from '../types';
import { RetroOSWindow } from './RetroOSWindow';
import { RetroTaskbar } from './RetroTaskbar';
import type { OSWindowId, OSWorldSettingsBridge } from './types';
import { useWindowManager } from './useWindowManager';
import { OS_WINDOW_CONFIGS, WORLD_ACTION_TO_WINDOW } from './windowRegistry';
import { WorldOSAppContent } from './WorldOSAppContent';

interface WorldOSLayerProps {
  worldContainerRef: RefObject<HTMLDivElement | null>;
  settingsBridge: OSWorldSettingsBridge;
  prefersReducedMotion: boolean;
  worldActionHandlerRef: MutableRefObject<
    ((actionId: NonNullable<WorldAssetNode['actionId']>) => void) | null
  >;
}

export function WorldOSLayer({
  worldContainerRef,
  settingsBridge,
  prefersReducedMotion,
  worldActionHandlerRef,
}: WorldOSLayerProps) {
  const {
    openList,
    activeWindowId,
    openWindow,
    closeWindow,
    minimizeWindow,
    focusWindow,
    restoreOrToggleWindow,
    toggleMaximize,
    moveWindow,
    closeTopmostWindow,
  } = useWindowManager();

  const [startOpen, setStartOpen] = useState(false);

  const scrollToRegion = useCallback(
    (regionId: WorldRegionId) => {
      const target = worldContainerRef.current?.querySelector<HTMLElement>(
        `[data-world-region="${regionId}"]`
      );
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      if (regionId === 'surface') {
        const crtPower = worldContainerRef.current?.querySelector<HTMLElement>(
          '[data-world-node="crt-station"] button'
        );
        crtPower?.focus({ preventScroll: true });
      }
    },
    [prefersReducedMotion, worldContainerRef]
  );

  const handleOpenCrtStation = useCallback(() => {
    scrollToRegion('surface');
    openWindow('crt-game');
  }, [openWindow, scrollToRegion]);

  useEffect(() => {
    worldActionHandlerRef.current = (actionId) => {
      setStartOpen(false);
      if (actionId === 'crt-game') {
        scrollToRegion('surface');
      }
      const targetWindowId = WORLD_ACTION_TO_WINDOW[actionId];
      if (targetWindowId) {
        openWindow(targetWindowId);
      }
    };
    return () => {
      worldActionHandlerRef.current = null;
    };
  }, [openWindow, scrollToRegion, worldActionHandlerRef]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (startOpen) {
        e.preventDefault();
        setStartOpen(false);
        return;
      }
      if (closeTopmostWindow()) {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeTopmostWindow, startOpen]);

  return (
    <div data-os-layer="retro-os">
      {openList.map((winState) => {
        const id = winState.id as OSWindowId;
        const cfg = OS_WINDOW_CONFIGS[id];
        return (
          <RetroOSWindow
            key={id}
            config={cfg}
            state={winState}
            isActive={activeWindowId === id && !winState.isMinimized}
            onFocus={() => focusWindow(id)}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
            onToggleMaximize={() => toggleMaximize(id)}
            onMove={(x, y) => moveWindow(id, x, y)}
          >
            <WorldOSAppContent
              windowId={id}
              onExploreWelcome={() => minimizeWindow('welcome')}
              onOpenApp={(nextId) => {
                setStartOpen(false);
                openWindow(nextId);
              }}
              onScrollToRegion={(regionId) => {
                if (regionId === 'surface') {
                  minimizeWindow('crt-game');
                }
                scrollToRegion(regionId);
              }}
              settingsBridge={settingsBridge}
            />
          </RetroOSWindow>
        );
      })}

      <RetroTaskbar
        worldContainerRef={worldContainerRef}
        openList={openList}
        activeWindowId={activeWindowId}
        startOpen={startOpen}
        onToggleStart={() => setStartOpen((v) => !v)}
        onCloseStart={() => setStartOpen(false)}
        onOpenWindow={(id, trigger) => {
          setStartOpen(false);
          openWindow(id, trigger);
        }}
        onToggleTaskbarWindow={(id) => {
          setStartOpen(false);
          restoreOrToggleWindow(id);
        }}
        onOpenCrtStation={() => {
          setStartOpen(false);
          handleOpenCrtStation();
        }}
        settingsBridge={settingsBridge}
      />
    </div>
  );
}
