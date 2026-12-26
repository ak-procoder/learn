"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import { LocalStorageProgressStore, type ProgressStore } from "@/lib/progress/progress-store";

const ProgressContext = createContext<ProgressStore | null>(null);

function createBrowserStore(): ProgressStore {
  if (typeof window === "undefined") return new LocalStorageProgressStore(null);

  try {
    return new LocalStorageProgressStore(window.localStorage, window);
  } catch {
    // Storage access can throw when cookies are blocked.
    return new LocalStorageProgressStore(null);
  }
}

interface ProgressProviderProps {
  children: ReactNode;
  /** Inject another backend (account API, test double) without touching consumers. */
  store?: ProgressStore;
}

export function ProgressProvider({ children, store }: ProgressProviderProps) {
  const [value] = useState<ProgressStore>(() => store ?? createBrowserStore());
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgressStore(): ProgressStore {
  const store = useContext(ProgressContext);
  if (!store) throw new Error("useProgressStore must be used inside <ProgressProvider>.");
  return store;
}
