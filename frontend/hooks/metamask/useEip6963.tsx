"use client";

import { useEffect, useMemo, useState } from "react";
import type { EIP6963AnnounceProviderEvent } from "./Eip6963Types";

export function useEip6963() {
  const [providers, setProviders] = useState<EIP6963AnnounceProviderEvent["detail"][]>([]);

  useEffect(() => {
    const listener: EventListener = (evt) => {
      const event = evt as unknown as EIP6963AnnounceProviderEvent;
      setProviders((prev) => {
        const exists = prev.some((p) => p.info.uuid === event.detail.info.uuid);
        if (exists) return prev;
        return [...prev, event.detail];
      });
    };
    window.addEventListener("eip6963:announceProvider", listener);
    window.dispatchEvent(new Event("eip6963:requestProvider"));
    return () => window.removeEventListener("eip6963:announceProvider", listener);
  }, []);

  const first = useMemo(() => providers[0], [providers]);

  return { providers, first } as const;
}



