"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Eip1193Provider } from "ethers";
import type { FhevmInstance } from "./fhevmTypes";
import { createFhevmInstance } from "./internal/fhevm";

type UseFhevmStatus =
  | "idle"
  | "sdk-loading"
  | "sdk-loaded"
  | "sdk-initializing"
  | "sdk-initialized"
  | "creating";

export function useFhevm(parameters: {
  provider: Eip1193Provider | undefined;
  chainId: number | undefined;
  initialMockChains?: Record<number, string>;
  enabled?: boolean;
}) {
  const { provider, chainId, initialMockChains, enabled = true } = parameters;

  const [instance, setInstance] = useState<FhevmInstance | undefined>(undefined);
  const [status, setStatus] = useState<UseFhevmStatus>("idle");
  const [error, setError] = useState<unknown>(undefined);

  const enabledKey = enabled && !!provider ? `${chainId ?? "unknown"}` : "disabled";
  const abortRef = useRef<AbortController | null>(null);

  const sameChain = useMemo(() => chainId, [chainId]);

  useEffect(() => {
    if (!enabled || !provider) {
      setInstance(undefined);
      setStatus("idle");
      setError(undefined);
      return;
    }

    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;

    setStatus("sdk-loading");
    setError(undefined);
    setInstance(undefined);

    (async () => {
      try {
        const created = await createFhevmInstance({
          provider,
          mockChains: initialMockChains,
          signal: controller.signal,
          onStatusChange: (s) => setStatus(s as UseFhevmStatus),
        });
        if (controller.signal.aborted) return;
        setInstance(created);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e);
      }
    })();

    return () => {
      controller.abort();
    };
  }, [enabledKey, provider, sameChain, initialMockChains]);

  return { instance, status, error } as const;
}



