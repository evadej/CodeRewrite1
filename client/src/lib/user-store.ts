import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { HistoryEntry } from "@shared/schema";

interface UserState {
  isAuthenticated: boolean;
  username: string | null;
  balance: number;
  history: HistoryEntry[];
  login: (username: string) => void;
  logout: () => void;
  addBalance: (amount: number) => void;
  subtractBalance: (amount: number) => boolean;
  addHistoryEntry: (entry: Omit<HistoryEntry, "timestamp">) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      username: null,
      balance: 1250,
      history: [],

      login: (username: string) => {
        set({ isAuthenticated: true, username });
      },

      logout: () => {
        set({ isAuthenticated: false, username: null });
      },

      addBalance: (amount: number) => {
        set((state) => ({ balance: state.balance + amount }));
      },

      subtractBalance: (amount: number) => {
        const currentBalance = get().balance;
        if (currentBalance >= amount) {
          set((state) => ({ balance: state.balance - amount }));
          return true;
        }
        return false;
      },

      addHistoryEntry: (entry: Omit<HistoryEntry, "timestamp">) => {
        set((state) => ({
          history: [
            { ...entry, timestamp: Date.now() },
            ...state.history.slice(0, 49),
          ],
        }));
      },
    }),
    {
      name: "steels-case-user",
    }
  )
);
