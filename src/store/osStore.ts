import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { systemSounds } from '../lib/sounds';

export type AppId = 'stream' | 'search' | 'terminal' | 'resume' | 'contact' | 'browser' | 'calculator' | 'feedback' | 'about' | 'clock' | 'calendar' | 'settings' | 'linkedin' | 'github' | 'admin' | 'whatsapp' | 'aitaskmanager' | 'excerts' | 'weather' | 'maps' | 'music' | 'notes' | 'aichat' | 'blog';

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position?: { x: number; y: number };
  size?: { width: number; height: number };
}

interface OSState {
  isBooting: boolean;
  setBooting: (isBooting: boolean) => void;
  isLoggedIn: boolean;
  login: (name: string) => void;
  logout: () => void;
  windows: WindowState[];
  activeWindowId: string | null;
  openWindow: (appId: AppId, title: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, position: { x: number; y: number }) => void;
  updateWindowSize: (id: string, size: { width: number; height: number }) => void;
  
  // Personalization
  userName: string;
  setUserName: (name: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

let nextZIndex = 10;

export const useOSStore = create<OSState>()(
  persist(
    (set, get) => ({
      isBooting: true,
      setBooting: (isBooting) => set({ isBooting }),
      isLoggedIn: false,
      login: (userName) => set({ userName, isLoggedIn: true }),
      logout: () => set({ isLoggedIn: false, windows: [], activeWindowId: null }),
      windows: [],
      activeWindowId: null,
      userName: 'Sahil',
      setUserName: (userName) => set({ userName }),
      theme: 'dark',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      soundEnabled: true,
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

      openWindow: (appId, title) => {
        const { windows } = get();
        const existingWindow = windows.find((w) => w.appId === appId);

        if (existingWindow) {
          if (existingWindow.isMinimized) {
            systemSounds.playOpen();
            set((state) => ({
              windows: state.windows.map((w) =>
                w.id === existingWindow.id ? { ...w, isMinimized: false, zIndex: ++nextZIndex } : w
              ),
              activeWindowId: existingWindow.id,
            }));
          } else {
            get().focusWindow(existingWindow.id);
          }
          return;
        }

        systemSounds.playOpen();
        const newWindow: WindowState = {
          id: `${appId}-${Date.now()}`,
          appId,
          title,
          isOpen: true,
          isMinimized: false,
          isMaximized: false,
          zIndex: ++nextZIndex,
        };

        set((state) => ({
          windows: [...state.windows, newWindow],
          activeWindowId: newWindow.id,
        }));
      },

      closeWindow: (id) => {
        systemSounds.playClose();
        set((state) => ({
          windows: state.windows.filter((w) => w.id !== id),
          activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
        }));
      },

      minimizeWindow: (id) => {
        systemSounds.playMinimize();
        set((state) => {
          const newWindows = state.windows.map((w) =>
            w.id === id ? { ...w, isMinimized: true } : w
          );
          const activeWindows = newWindows.filter((w) => !w.isMinimized);
          const nextActive = activeWindows.length > 0 
            ? activeWindows.reduce((prev, current) => (prev.zIndex > current.zIndex ? prev : current)).id 
            : null;
            
          return {
            windows: newWindows,
            activeWindowId: nextActive,
          };
        });
      },

      maximizeWindow: (id) => {
        systemSounds.playMaximize();
        set((state) => ({
          windows: state.windows.map((w) =>
            w.id === id ? { ...w, isMaximized: !w.isMaximized, zIndex: ++nextZIndex } : w
          ),
          activeWindowId: id,
        }));
      },

      focusWindow: (id) => {
        set((state) => {
          if (state.activeWindowId === id) return state;
          return {
            windows: state.windows.map((w) =>
              w.id === id ? { ...w, zIndex: ++nextZIndex, isMinimized: false } : w
            ),
            activeWindowId: id,
          };
        });
      },

      updateWindowPosition: (id, position) => {
        set((state) => ({
          windows: state.windows.map((w) =>
            w.id === id ? { ...w, position } : w
          ),
        }));
      },

      updateWindowSize: (id, size) => {
        set((state) => ({
          windows: state.windows.map((w) =>
            w.id === id ? { ...w, size } : w
          ),
        }));
      },
    }),
    {
      name: 'sahil-os-storage',
      partialize: (state) => ({ userName: state.userName, theme: state.theme, soundEnabled: state.soundEnabled }), // Only persist these
    }
  )
);

