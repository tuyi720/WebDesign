import { create } from 'zustand';

interface MenuState {
  selectedSecondKey: string;
  hideNoRisk: boolean;
  setSelectedSecondKey: (key: string) => void;
  toggleHideNoRisk: () => void;
}

export const useMenuStore = create<MenuState>((set) => ({
  selectedSecondKey: 'fault',
  hideNoRisk: false,
  setSelectedSecondKey: (key) => set({ selectedSecondKey: key }),
  toggleHideNoRisk: () => set((state) => ({ hideNoRisk: !state.hideNoRisk })),
}));
