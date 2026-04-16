import { create } from "zustand";

interface AppState {
  activeBranchId: string | null;
  setActiveBranchId: (id: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeBranchId: null,
  setActiveBranchId: (id) => set({ activeBranchId: id }),
}));
