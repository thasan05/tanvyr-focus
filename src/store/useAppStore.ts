import { create } from 'zustand';

type AppState = {
  commandPaletteOpen: boolean;
  togglePalette: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  commandPaletteOpen: false,
  togglePalette: () => set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),
}));
