import { create } from 'zustand'

type PreloaderPhase = 'loading' | 'revealing' | 'done'

interface UIState {
  menuOpen: boolean
  preloaderPhase: PreloaderPhase
  studioFullscreen: boolean
  setMenuOpen: (open: boolean) => void
  setPreloaderPhase: (phase: PreloaderPhase) => void
  setStudioFullscreen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  menuOpen: false,
  preloaderPhase: 'loading',
  studioFullscreen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setPreloaderPhase: (preloaderPhase) => set({ preloaderPhase }),
  setStudioFullscreen: (studioFullscreen) => set({ studioFullscreen }),
}))
