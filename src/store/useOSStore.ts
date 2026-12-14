import { create } from 'zustand';

export type Position = { x: number; y: number };
export type Size = { width: number | string; height: number | string };
export type WallpaperId = 'default' | 'sunset' | 'midnight' | 'aurora';
export type SnapSide = 'left' | 'right' | 'full';

export type OSWindow = {
  id: string;
  appName: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: Position;
  size: Size;
  url?: string;
};

interface OSState {
  windows: Record<string, OSWindow>;
  activeApp: string;
  highestZIndex: number;
  isDevServerRunning: boolean;
  wallpaper: WallpaperId;
  brightness: number;
  soundEnabled: boolean;
  wifiEnabled: boolean;
  spotlightOpen: boolean;
  aboutMacOpen: boolean;
  isLocked: boolean;
  bootCycle: number;
  bouncingApp: string | null;
  setDevServerRunning: (running: boolean) => void;
  setWallpaper: (wallpaper: WallpaperId) => void;
  setBrightness: (brightness: number) => void;
  toggleSound: () => void;
  toggleWifi: () => void;
  setSpotlightOpen: (open: boolean) => void;
  toggleSpotlight: () => void;
  setAboutMacOpen: (open: boolean) => void;
  setIsLocked: (locked: boolean) => void;
  triggerRestart: () => void;
  triggerBounce: (appId: string) => void;
  openApp: (id: string, defaultTitle: string, defaultSize?: Size, defaultPosition?: Position, url?: string) => void;
  closeApp: (id: string) => void;
  minimizeApp: (id: string) => void;
  maximizeApp: (id: string) => void;
  snapWindow: (id: string, side: SnapSide) => void;
  minimizeAllWindows: () => void;
  closeAllWindows: () => void;
  goHome: () => void;
  focusApp: (id: string) => void;
  updateWindowPosition: (id: string, position: Position) => void;
  updateWindowSize: (id: string, size: Size) => void;
}

const DEFAULT_SIZE: Size = { width: 800, height: 500 };

function computeCascadePosition(openCount: number, size: Size): Position {
  const offset = (openCount % 6) * 32;
  if (typeof window === 'undefined') {
    return { x: 100 + offset, y: 70 + offset };
  }
  const numericWidth = typeof size.width === 'number' ? size.width : 800;
  const numericHeight = typeof size.height === 'number' ? size.height : 500;
  const maxX = Math.max(40, window.innerWidth - numericWidth - 24);
  const maxY = Math.max(44, window.innerHeight - numericHeight - 90);
  const baseX = Math.min(Math.max(48, Math.round((window.innerWidth - numericWidth) / 2) - 40 + offset), maxX);
  const baseY = Math.min(Math.max(48, 56 + offset), maxY);
  return { x: baseX, y: baseY };
}

export const useOSStore = create<OSState>((set) => ({
  windows: {},
  activeApp: 'Finder',
  highestZIndex: 10,
  isDevServerRunning: false,
  wallpaper: 'default',
  brightness: 100,
  soundEnabled: true,
  wifiEnabled: true,
  spotlightOpen: false,
  aboutMacOpen: false,
  isLocked: false,
  bootCycle: 0,
  bouncingApp: null,

  setDevServerRunning: (running) => set({ isDevServerRunning: running }),
  setWallpaper: (wallpaper) => set({ wallpaper }),
  setBrightness: (brightness) => set({ brightness: Math.min(100, Math.max(40, brightness)) }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  toggleWifi: () => set((state) => ({ wifiEnabled: !state.wifiEnabled })),
  setSpotlightOpen: (open) => set({ spotlightOpen: open }),
  toggleSpotlight: () => set((state) => ({ spotlightOpen: !state.spotlightOpen })),
  setAboutMacOpen: (open) => set({ aboutMacOpen: open }),
  setIsLocked: (locked) => set({ isLocked: locked }),
  triggerRestart: () =>
    set((state) => ({
      bootCycle: state.bootCycle + 1,
      windows: {},
      activeApp: 'Finder',
      isLocked: false,
      aboutMacOpen: false,
      spotlightOpen: false,
    })),

  triggerBounce: (appId) => {
    set({ bouncingApp: appId });
    setTimeout(() => {
      set((state) => (state.bouncingApp === appId ? { bouncingApp: null } : state));
    }, 900);
  },

  openApp: (id, defaultTitle, defaultSize = DEFAULT_SIZE, defaultPosition, url) => {
    set((state) => {
      const existingWindow = state.windows[id];
      const newZIndex = state.highestZIndex + 1;

      if (existingWindow) {
        return {
          windows: {
            ...state.windows,
            [id]: {
              ...existingWindow,
              isOpen: true,
              isMinimized: false,
              zIndex: newZIndex,
              url: url ?? existingWindow.url,
            },
          },
          activeApp: id,
          highestZIndex: newZIndex,
        };
      }

      const openCount = Object.values(state.windows).filter((w) => w.isOpen).length;
      const position = defaultPosition ?? computeCascadePosition(openCount, defaultSize);

      return {
        windows: {
          ...state.windows,
          [id]: {
            id,
            appName: id,
            title: defaultTitle,
            isOpen: true,
            isMinimized: false,
            isMaximized: false,
            zIndex: newZIndex,
            position,
            size: defaultSize,
            url,
          },
        },
        activeApp: id,
        highestZIndex: newZIndex,
      };
    });
  },

  closeApp: (id) => {
    set((state) => {
      const newWindows = { ...state.windows };
      if (newWindows[id]) {
        newWindows[id] = { ...newWindows[id], isOpen: false, isMaximized: false };
      }

      const devServerRunning = id === 'VSCode' ? false : state.isDevServerRunning;
      const nextActive =
        Object.values(newWindows)
          .filter((w) => w.isOpen && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex)[0]?.id || 'Finder';

      return { windows: newWindows, activeApp: nextActive, isDevServerRunning: devServerRunning };
    });
  },

  minimizeApp: (id) => {
    set((state) => {
      const newWindows = { ...state.windows };
      if (newWindows[id]) {
        newWindows[id] = { ...newWindows[id], isMinimized: true };
      }
      const nextActive =
        Object.values(newWindows)
          .filter((w) => w.isOpen && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex)[0]?.id || 'Finder';
      return { windows: newWindows, activeApp: nextActive };
    });
  },

  maximizeApp: (id) => {
    set((state) => {
      const target = state.windows[id];
      if (!target) return state;
      return {
        windows: {
          ...state.windows,
          [id]: { ...target, isMaximized: !target.isMaximized },
        },
      };
    });
  },

  snapWindow: (id, side) => {
    set((state) => {
      const target = state.windows[id];
      if (!target || typeof window === 'undefined') return state;

      if (side === 'full') {
        return {
          windows: {
            ...state.windows,
            [id]: { ...target, isMaximized: true },
          },
        };
      }

      const menuBarHeight = 28;
      const availableHeight = Math.max(300, window.innerHeight - menuBarHeight);
      const halfWidth = Math.floor(window.innerWidth / 2);

      return {
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isMaximized: false,
            position: { x: side === 'left' ? 0 : halfWidth, y: menuBarHeight },
            size: { width: halfWidth, height: availableHeight },
          },
        },
      };
    });
  },

  minimizeAllWindows: () => {
    set((state) => {
      const nextWindows: Record<string, OSWindow> = {};
      for (const [key, win] of Object.entries(state.windows)) {
        nextWindows[key] = win.isOpen ? { ...win, isMinimized: true } : win;
      }
      return { windows: nextWindows, activeApp: 'Finder' };
    });
  },

  closeAllWindows: () => {
    set((state) => {
      const nextWindows: Record<string, OSWindow> = {};
      for (const [key, win] of Object.entries(state.windows)) {
        nextWindows[key] = { ...win, isOpen: false, isMaximized: false };
      }
      return { windows: nextWindows, activeApp: 'Finder', isDevServerRunning: false };
    });
  },

  goHome: () => {
    set((state) => {
      const newWindows = { ...state.windows };
      if (state.activeApp && newWindows[state.activeApp]) {
        newWindows[state.activeApp] = { ...newWindows[state.activeApp], isMinimized: true };
      }
      return { windows: newWindows, activeApp: '' };
    });
  },

  focusApp: (id) => {
    set((state) => {
      const target = state.windows[id];
      if (!target) return state;
      if (state.activeApp === id && target.zIndex === state.highestZIndex && !target.isMinimized) {
        return state;
      }
      const newZIndex = state.highestZIndex + 1;
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isMinimized: false,
            zIndex: newZIndex,
          },
        },
        activeApp: id,
        highestZIndex: newZIndex,
      };
    });
  },

  updateWindowPosition: (id, position) => {
    set((state) => {
      const target = state.windows[id];
      if (!target) return state;
      return {
        windows: {
          ...state.windows,
          [id]: { ...target, position },
        },
      };
    });
  },

  updateWindowSize: (id, size) => {
    set((state) => {
      const target = state.windows[id];
      if (!target) return state;
      return {
        windows: {
          ...state.windows,
          [id]: { ...target, size },
        },
      };
    });
  },
}));
