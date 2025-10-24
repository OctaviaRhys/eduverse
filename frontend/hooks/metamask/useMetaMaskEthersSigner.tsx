"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type MutableRefObject, type PropsWithChildren } from "react";
import { ethers } from "ethers";
import { useMetaMask } from "./useMetaMaskProvider";

type Ctx = {
  provider: ethers.Eip1193Provider | undefined;
  chainId: number | undefined;
  accounts: string[] | undefined;
  isConnected: boolean;
  connect: () => void;
  ethersSigner: ethers.JsonRpcSigner | undefined;
  ethersReadonlyProvider: ethers.ContractRunner | undefined;
  sameChain: MutableRefObject<(chainId: number | undefined) => boolean>;
  sameSigner: MutableRefObject<(ethersSigner: ethers.JsonRpcSigner | undefined) => boolean>;
  initialMockChains?: Record<number, string>;
};

const C = createContext<Ctx | undefined>(undefined);

export function MetaMaskEthersSignerProvider({
  children,
  initialMockChains,
}: PropsWithChildren<{ initialMockChains?: Record<number, string> }>) {
  const { provider, accounts, isConnected, connect } = useMetaMask();
  const [ethersSigner, setEthersSigner] = useState<ethers.JsonRpcSigner | undefined>(undefined);
  const [ethersReadonlyProvider, setEthersReadonlyProvider] = useState<ethers.ContractRunner | undefined>(undefined);
  const [chainId, setChainId] = useState<number | undefined>(undefined);

  const sameChain = useRef<(chainId: number | undefined) => boolean>(() => false);
  const sameSigner = useRef<(ethersSigner: ethers.JsonRpcSigner | undefined) => boolean>(() => false);

  useEffect(() => {
    if (!provider) {
      setEthersSigner(undefined);
      setEthersReadonlyProvider(undefined);
      setChainId(undefined);
      return;
    }

    const rpc = new ethers.BrowserProvider(provider);
    const update = async () => {
      try {
        const net = await rpc.getNetwork();
        setChainId(Number(net.chainId));
        const signer = await rpc.getSigner().catch(() => undefined);
        setEthersSigner(signer);
        setEthersReadonlyProvider(rpc);
      } catch {
        // ignore
      }
    };

    update();

    const onChainChanged = () => update();
    const onAccountsChanged = () => update();
    provider.on?.("chainChanged", onChainChanged);
    provider.on?.("accountsChanged", onAccountsChanged);
    return () => {
      provider.removeListener?.("chainChanged", onChainChanged);
      provider.removeListener?.("accountsChanged", onAccountsChanged);
    };
  }, [provider]);

  const connectCb = useCallback(() => connect(), [connect]);

  useEffect(() => {
    sameChain.current = (cid?: number) => cid === chainId;
  }, [chainId]);

  useEffect(() => {
    sameSigner.current = (s?: ethers.JsonRpcSigner) => s?.address === ethersSigner?.address;
  }, [ethersSigner?.address]);

  const value = useMemo<Ctx>(() => ({
    provider,
    chainId,
    accounts,
    isConnected: !!accounts && accounts.length > 0 && !!provider,
    connect: connectCb,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
    initialMockChains,
  }), [provider, chainId, accounts, connectCb, ethersSigner, ethersReadonlyProvider, initialMockChains]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useMetaMaskEthersSigner() {
  const ctx = useContext(C);
  if (!ctx) throw new Error("useMetaMaskEthersSigner must be used within MetaMaskEthersSignerProvider");
  return ctx;
}



