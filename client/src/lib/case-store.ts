import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Case } from "@shared/schema";

interface CaseStoreState {
  customCases: Case[];
  removedIds: string[];
  upsertCase: (caseItem: Case) => void;
  removeCase: (caseId: string) => void;
}

export const useCaseStore = create<CaseStoreState>()(
  persist(
    (set) => ({
      customCases: [],
      removedIds: [],

      upsertCase: (caseItem) =>
        set((state) => {
          const filteredCustom = state.customCases.filter((c) => c.id !== caseItem.id);
          const filteredRemoved = state.removedIds.filter((id) => id !== caseItem.id);
          return {
            customCases: [...filteredCustom, caseItem],
            removedIds: filteredRemoved,
          };
        }),

      removeCase: (caseId) =>
        set((state) => {
          const filteredCustom = state.customCases.filter((c) => c.id !== caseId);
          const alreadyRemoved = state.removedIds.includes(caseId);

          return {
            customCases: filteredCustom,
            removedIds: caseId.startsWith("custom-") || alreadyRemoved
              ? state.removedIds
              : [...state.removedIds, caseId],
          };
        }),
    }),
    {
      name: "steels-case-cases",
      storage: createJSONStorage(() => ({
        getItem: (name) => {
          try {
            return localStorage.getItem(name);
          } catch {
            return null;
          }
        },
        setItem: (name, value) => {
          try {
            localStorage.setItem(name, value);
          } catch (error) {
            console.warn("Failed to persist cases, storage quota exceeded", error);
          }
        },
        removeItem: (name) => {
          try {
            localStorage.removeItem(name);
          } catch {
            /* noop */
          }
        },
      })),
    }
  )
);
