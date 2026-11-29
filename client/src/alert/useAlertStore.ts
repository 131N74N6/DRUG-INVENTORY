import { create } from "zustand";
import type { AlertState } from "./alertModel";

const useAlertStore = create<AlertState>((set) => ({
    message: null,
    setMessage: (message: string | null) => set({ message }),

    resetAlertState: () => set({ message: null })
}));

export default useAlertStore;