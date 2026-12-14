import { create } from "zustand";
import type { NavbarState } from "./navbarModel";

const useNavbarStore = create<NavbarState>((set) => ({
    isNavbarAppear: false,
    setIsNavbarAppear: (isNavbarAppear) => set({ isNavbarAppear }),
    resetNavbarState: () => set({
        isNavbarAppear: false
    })
}));

export default useNavbarStore;