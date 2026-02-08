import { create } from 'zustand';

interface UIState {
  isVoiceActive: boolean;
  setVoiceActive: (active: boolean) => void;
  cursorVariant: 'default' | 'text' | 'button' | 'magnet';
  setCursorVariant: (variant: 'default' | 'text' | 'button' | 'magnet') => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const useStore = create<UIState>((set) => ({
  isVoiceActive: false,
  setVoiceActive: (active) => set({ isVoiceActive: active }),
  cursorVariant: 'default',
  setCursorVariant: (variant) => set({ cursorVariant: variant }),
  activeSection: 'home',
  setActiveSection: (section) => set({ activeSection: section }),
}));
