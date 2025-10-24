"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from "react";

type Eip1193Provider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on?: (event: string, listener: (...args: any[]) => void) => void;
  removeListener?: (event: string, listener: (...args: any[]) => void) => void;
};

type Ctx = {
  provider: Eip1193Provider | undefined;
  accounts: string[] | undefined;
  isConnected: boolean;
  connect: () => void;
};

const C = createContext<Ctx | undefined>(undefined);

export function MetaMaskProvider({ children }: PropsWithChildren) {
  const [provider, setProvider] = useState<Eip1193Provider | undefined>(undefined);
  const [accounts, setAccounts] = useState<string[] | undefined>(undefined);

  useEffect(() => {
    const w = window as any;
    const p = (w.ethereum as Eip1193Provider | undefined) ?? undefined;
    setProvider(p);
    if (!p) return;
    const update = async () => {
      try {
        const res = (await p.request({ method: "eth_accounts" })) as string[];
        setAccounts(res);
      } catch {
        setAccounts(undefined);
      }
    };
    update();
    const onAccountsChanged = (accs: string[]) => setAccounts(accs);
    p.on?.("accountsChanged", onAccountsChanged);
    return () => p.removeListener?.("accountsChanged", onAccountsChanged);
  }, []);

  const connect = useCallback(() => {
    const p = provider;
    if (!p) return;
    (async () => {
      try {
        const res = (await p.request({ method: "eth_requestAccounts" })) as string[];
        setAccounts(res);
      } catch {
        // ignore
      }
    })();
  }, [provider]);

  const value = useMemo<Ctx>(() => ({
    provider,
    accounts,
    isConnected: !!accounts && accounts.length > 0 && !!provider,
    connect,
  }), [provider, accounts, connect]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useMetaMask() {
  const ctx = useContext(C);
  if (!ctx) throw new Error("useMetaMask must be used within MetaMaskProvider");
  return ctx;
}



