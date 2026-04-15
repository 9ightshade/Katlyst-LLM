import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/**
 * Katlyst Global State Store
 *
 * Manages learner progress, coin balance, and mastery state.
 * Persisted to localStorage for cross-session continuity.
 *
 * Production Tip: This store syncs with the backend on mount.
 * The backend is the source of truth for `userBalance`.
 */

export interface KatlystState {
  // Coin Economy
  userBalance: number;
  setUserBalance: (balance: number) => void;
  incrementBalance: (amount: number) => void;
  decrementBalance: (amount: number) => void;

  // Learning Path
  currentPath: string;
  setCurrentPath: (path: string) => void;

  // Mastery Tracking (Module IDs that have been completed)
  masteredModules: string[];
  addMasteredModule: (moduleId: string) => void;
  removeMasteredModule: (moduleId: string) => void;
  isMastered: (moduleId: string) => boolean;

  // UI State
  lastBalanceChange: number | null;
  setLastBalanceChange: (amount: number | null) => void;

  // Reset (for testing/debugging)
  reset: () => void;
}

const initialState = {
  userBalance: 0,
  currentPath: "/",
  masteredModules: [],
  lastBalanceChange: null,
};

export const useKatlyst = create<KatlystState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Coin Balance Management
      setUserBalance: (balance) => set({ userBalance: balance }),

      incrementBalance: (amount) =>
        set((state) => ({
          userBalance: state.userBalance + amount,
          lastBalanceChange: amount,
        })),

      decrementBalance: (amount) =>
        set((state) => ({
          userBalance: Math.max(0, state.userBalance - amount),
          lastBalanceChange: -amount,
        })),

      // Learning Path
      setCurrentPath: (path) => set({ currentPath: path }),

      // Mastery Tracking
      addMasteredModule: (moduleId) =>
        set((state) => ({
          masteredModules: state.masteredModules.includes(moduleId)
            ? state.masteredModules
            : [...state.masteredModules, moduleId],
        })),

      removeMasteredModule: (moduleId) =>
        set((state) => ({
          masteredModules: state.masteredModules.filter(
            (id) => id !== moduleId
          ),
        })),

      isMastered: (moduleId) => get().masteredModules.includes(moduleId),

      // UI State
      setLastBalanceChange: (amount) => set({ lastBalanceChange: amount }),

      // Reset
      reset: () => set(initialState),
    }),
    {
      name: "katlyst-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        userBalance: state.userBalance,
        currentPath: state.currentPath,
        masteredModules: state.masteredModules,
      }),
    }
  )
);

/**
 * Production Tip: Sync this store with backend on app mount
 *
 * Example usage in a root component:
 *
 * useEffect(() => {
 *   async function syncBalance() {
 *     if (!wallet.publicKey) return;
 *     const response = await fetch('/api/user/balance', {
 *       headers: { Authorization: `Bearer ${jwt}` }
 *     });
 *     const { balance } = await response.json();
 *     useKatlyst.getState().setUserBalance(balance);
 *   }
 *   syncBalance();
 * }, [wallet.publicKey]);
 */
