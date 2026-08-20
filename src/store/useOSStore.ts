import { create } from 'zustand';

export type Position = { x: number; y: number };
export type Size = { width: number | string; height: number | string };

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
  setDevServerRunning: (running: boolean) => void;
  openApp: (id: string, defaultTitle: string, defaultSize?: Size, defaultPosition?: Position, url?: string) => void;
  closeApp: (id: string) => void;
  minimizeApp: (id: string) => void;
  maximizeApp: (id: string) => void;
  goHome: () => void;
  focusApp: (id: string) => void;
  updateWindowPosition: (id: string, position: Position) => void;
  updateWindowSize: (id: string, size: Size) => void;
}

const DEFAULT_SIZE = { width: 800, height: 500 };
const DEFAULT_POSITION = { x: 100, y: 100 };

export const useOSStore = create<OSState>((set, get) => ({
  windows: {},
  activeApp: 'Finder',
  highestZIndex: 10,
  isDevServerRunning: false,

  setDevServerRunning: (running) => set({ isDevServerRunning: running }),

  openApp: (id, defaultTitle, defaultSize = DEFAULT_SIZE, defaultPosition = DEFAULT_POSITION, url) => {
    set((state) => {
      const window = state.windows[id];
      const newZIndex = state.highestZIndex + 1;

      if (window) {
        return {
          windows: {
            ...state.windows,
            [id]: {
              ...window,
              isOpen: true,
              isMinimized: false,
              zIndex: newZIndex,
              url,
            },
          },
          activeApp: id,
          highestZIndex: newZIndex,
        };
      }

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
            position: defaultPosition,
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
        newWindows[id].isOpen = false;
      }
      
      let devServerRunning = state.isDevServerRunning;
      if (id === 'VSCode') {
        devServerRunning = false;
      }
      
      return { windows: newWindows, activeApp: 'Finder', isDevServerRunning: devServerRunning };
    });
  },

  minimizeApp: (id) => {
    set((state) => {
      const newWindows = { ...state.windows };
      if (newWindows[id]) {
        newWindows[id].isMinimized = true;
      }
      return { windows: newWindows, activeApp: 'Finder' };
    });
  },

  goHome: () => {
    set((state) => {
      const newWindows = { ...state.windows };
      if (state.activeApp && newWindows[state.activeApp]) {
        newWindows[state.activeApp].isMinimized = true;
      }
      return { windows: newWindows, activeApp: '' };
    });
  },

  maximizeApp: (id) => {
    set((state) => {
      const newWindows = { ...state.windows };
      if (newWindows[id]) {
        newWindows[id].isMaximized = !newWindows[id].isMaximized;
      }
      return { windows: newWindows };
    });
  },

  focusApp: (id) => {
    set((state) => {
      if (state.activeApp === id && state.windows[id]?.zIndex === state.highestZIndex) {
        return state;
      }
      const newZIndex = state.highestZIndex + 1;
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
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
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position,
        },
      },
    }));
  },

  updateWindowSize: (id, size) => {
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          size,
        },
      },
    }));
  },
}));
