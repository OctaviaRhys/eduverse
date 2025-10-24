"use client";

import { createContext, ReactNode, useContext, useMemo } from "react";
import { GenericStringInMemoryStorage, GenericStringStorage } from "@/fhevm/GenericStringStorage";

type Ctx = { storage: GenericStringStorage };
const C = createContext<Ctx | undefined>(undefined);

export function InMemoryStorageProvider({ children }: { children: ReactNode }) {
  const storage = useMemo(() => new GenericStringInMemoryStorage(), []);
  return <C.Provider value={{ storage }}>{children}</C.Provider>;
}

export function useInMemoryStorage() {
  const ctx = useContext(C);
  if (!ctx) throw new Error("useInMemoryStorage must be used within InMemoryStorageProvider");
  return ctx;
}


