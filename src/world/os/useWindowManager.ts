import { useCallback, useEffect, useRef, useState } from 'react';
import type { OSWindowId, OSWindowState } from './types';
import { OS_WINDOW_CONFIGS } from './windowRegistry';

const TASKBAR_RESERVED_PX = 56;
const EDGE_MARGIN_PX = 12;

function getViewportBounds() {
  if (typeof window === 'undefined') {
    return { vw: 1280, vh: 800 };
  }
  return {
    vw: Math.max(320, window.innerWidth),
    vh: Math.max(480, window.innerHeight),
  };
}

function clampPosition(id: OSWindowId, x: number, y: number, width: number, height: number) {
  const { vw, vh } = getViewportBounds();
  const maxX = Math.max(EDGE_MARGIN_PX, vw - width - EDGE_MARGIN_PX);
  const maxY = Math.max(EDGE_MARGIN_PX, vh - TASKBAR_RESERVED_PX - Math.min(height, 140));
  const clampedX = Math.min(Math.max(EDGE_MARGIN_PX, x), maxX);
  const clampedY = Math.min(Math.max(EDGE_MARGIN_PX, y), maxY);
  if (id === 'welcome' && vw >= 768) {
    return { x: clampedX, y: Math.min(clampedY, Math.max(EDGE_MARGIN_PX, vh - TASKBAR_RESERVED_PX - 180)) };
  }
  return { x: clampedX, y: clampedY };
}

function createInitialWindows(): Record<OSWindowId, OSWindowState> {
  const { vw, vh } = getViewportBounds();
  const entries = (Object.keys(OS_WINDOW_CONFIGS) as OSWindowId[]).map((id, index) => {
    const cfg = OS_WINDOW_CONFIGS[id];
    const width = Math.min(cfg.defaultWidth, Math.max(296, vw - 24));
    const height = Math.min(cfg.defaultHeight, Math.max(260, vh - TASKBAR_RESERVED_PX - 28));
    // Keep Welcome window compact and tucked gently left on desktop so Sky Islands center remains visible
    const rawX = id === 'welcome' ? 20 : 60 + (index % 5) * 28;
    const rawY = id === 'welcome' ? 20 : 32 + (index % 4) * 26;
    const { x, y } = clampPosition(id, rawX, rawY, width, height);
    return [
      id,
      {
        id,
        isOpen: id === 'welcome',
        isMinimized: false,
        isMaximized: false,
        zIndex: id === 'welcome' ? 110 : 100,
        x,
        y,
        width,
        height,
      },
    ];
  });
  return Object.fromEntries(entries) as Record<OSWindowId, OSWindowState>;
}

export function useWindowManager() {
  const [windows, setWindows] = useState<Record<OSWindowId, OSWindowState>>(createInitialWindows);
  const [activeWindowId, setActiveWindowId] = useState<OSWindowId | null>('welcome');
  const topZRef = useRef(112);
  const triggerMapRef = useRef<Partial<Record<OSWindowId, HTMLElement | null>>>({});

  const nextZ = useCallback(() => {
    topZRef.current += 1;
    return topZRef.current;
  }, []);

  const focusWindow = useCallback(
    (id: OSWindowId) => {
      const z = nextZ();
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], isMinimized: false, zIndex: z },
      }));
      setActiveWindowId(id);
    },
    [nextZ]
  );

  const openWindow = useCallback(
    (id: OSWindowId, triggerEl?: HTMLElement | null) => {
      if (triggerEl) {
        triggerMapRef.current[id] = triggerEl;
      } else if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
        triggerMapRef.current[id] = document.activeElement;
      }
      const z = nextZ();
      setWindows((prev) => {
        const cur = prev[id];
        const cfg = OS_WINDOW_CONFIGS[id];
        const { vw, vh } = getViewportBounds();
        const width = Math.min(cfg.defaultWidth, Math.max(296, vw - 24));
        const height = Math.min(cfg.defaultHeight, Math.max(260, vh - TASKBAR_RESERVED_PX - 28));
        const { x, y } = clampPosition(id, cur.x, cur.y, width, height);
        return {
          ...prev,
          [id]: {
            ...cur,
            isOpen: true,
            isMinimized: false,
            zIndex: z,
            x,
            y,
            width,
            height,
          },
        };
      });
      setActiveWindowId(id);
    },
    [nextZ]
  );

  const closeWindow = useCallback((id: OSWindowId) => {
    setWindows((prev) => {
      const next = {
        ...prev,
        [id]: { ...prev[id], isOpen: false, isMinimized: false, isMaximized: false },
      };
      const remaining = (Object.values(next) as OSWindowState[])
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remaining[0]?.id ?? null);
      return next;
    });

    const opener = triggerMapRef.current[id];
    if (opener && opener.isConnected) {
      requestAnimationFrame(() => opener.focus());
    }
  }, []);

  const minimizeWindow = useCallback((id: OSWindowId) => {
    setWindows((prev) => {
      const next = {
        ...prev,
        [id]: { ...prev[id], isMinimized: true },
      };
      const remaining = (Object.values(next) as OSWindowState[])
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remaining[0]?.id ?? null);
      return next;
    });
  }, []);

  const restoreOrToggleWindow = useCallback(
    (id: OSWindowId) => {
      const cur = windows[id];
      if (!cur.isOpen) {
        openWindow(id);
        return;
      }
      if (cur.isMinimized) {
        focusWindow(id);
        return;
      }
      if (activeWindowId === id) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [activeWindowId, focusWindow, minimizeWindow, openWindow, windows]
  );

  const toggleMaximize = useCallback(
    (id: OSWindowId) => {
      const z = nextZ();
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: false,
          isMaximized: !prev[id].isMaximized,
          zIndex: z,
        },
      }));
      setActiveWindowId(id);
    },
    [nextZ]
  );

  const moveWindow = useCallback((id: OSWindowId, rawX: number, rawY: number) => {
    setWindows((prev) => {
      const cur = prev[id];
      if (!cur || cur.isMaximized) return prev;
      const clamped = clampPosition(id, rawX, rawY, cur.width, cur.height);
      return {
        ...prev,
        [id]: { ...cur, x: clamped.x, y: clamped.y },
      };
    });
  }, []);

  const closeTopmostWindow = useCallback(() => {
    const openVisible = (Object.values(windows) as OSWindowState[])
      .filter((w) => w.isOpen && !w.isMinimized)
      .sort((a, b) => b.zIndex - a.zIndex);
    if (openVisible.length > 0) {
      closeWindow(openVisible[0].id);
      return true;
    }
    return false;
  }, [closeWindow, windows]);

  useEffect(() => {
    const onResize = () => {
      const { vw, vh } = getViewportBounds();
      setWindows((prev) => {
        const next = { ...prev };
        for (const id of Object.keys(next) as OSWindowId[]) {
          const cfg = OS_WINDOW_CONFIGS[id];
          const w = next[id];
          const width = Math.min(cfg.defaultWidth, Math.max(296, vw - 24));
          const height = Math.min(cfg.defaultHeight, Math.max(260, vh - TASKBAR_RESERVED_PX - 28));
          const pos = clampPosition(id, w.x, w.y, width, height);
          next[id] = { ...w, width, height, x: pos.x, y: pos.y };
        }
        return next;
      });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const openList = (Object.values(windows) as OSWindowState[])
    .filter((w) => w.isOpen)
    .sort((a, b) => a.zIndex - b.zIndex);

  return {
    windows,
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
  };
}
