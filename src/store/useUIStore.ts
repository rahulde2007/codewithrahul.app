
import { create } from 'zustand';
import { getSoundEnabled, setSoundEnabled } from '../lib/sounds';

interface UIState {
    isMobileMenuOpen: boolean;
    isCommandPaletteOpen: boolean;
    isSoundEnabled: boolean;
    toggleMobileMenu: () => void;
    setMobileMenuOpen: (isOpen: boolean) => void;
    toggleCommandPalette: () => void;
    setCommandPaletteOpen: (isOpen: boolean) => void;
    toggleSound: () => void;
}

const useUIStore = create<UIState>((set) => ({
    isMobileMenuOpen: false,
    isCommandPaletteOpen: false,
    isSoundEnabled: getSoundEnabled(),
    toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
    setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
    toggleCommandPalette: () => set((state) => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),
    setCommandPaletteOpen: (isOpen) => set({ isCommandPaletteOpen: isOpen }),
    toggleSound: () =>
        set((state) => {
            const next = !state.isSoundEnabled;
            setSoundEnabled(next);
            return { isSoundEnabled: next };
        }),
}));

export default useUIStore;
