"use client";

import { ethers } from "ethers";
import { RefObject, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FhevmInstance } from "@/fhevm/fhevmTypes";
import { FhevmDecryptionSignature } from "@/fhevm/FhevmDecryptionSignature";
import { GenericStringStorage } from "@/fhevm/GenericStringStorage";
import { EduVerseABI } from "@/abi/EduVerseABI";
import { EduVerseAddresses } from "@/abi/EduVerseAddresses";

type Aggregates = { ratingSum: string | bigint; ratingCount: string | bigint; tipsSum: string | bigint };

export const useEduVerse = (parameters: {
  instance: FhevmInstance | undefined;
  fhevmDecryptionSignatureStorage: GenericStringStorage;
  eip1193Provider: ethers.Eip1193Provider | undefined;
  chainId: number | undefined;
  ethersSigner: ethers.JsonRpcSigner | undefined;
  ethersReadonlyProvider: ethers.ContractRunner | undefined;
  sameChain: RefObject<(chainId: number | undefined) => boolean>;
  sameSigner: RefObject<(ethersSigner: ethers.JsonRpcSigner | undefined) => boolean>;
}) => {
  const { instance, fhevmDecryptionSignatureStorage, chainId, ethersSigner, ethersReadonlyProvider, sameChain, sameSigner } = parameters;

  const [message, setMessage] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isWorking, setIsWorking] = useState<boolean>(false);

  const [newCourseUri, setNewCourseUri] = useState<string>("");
  const [rateCourseId, setRateCourseId] = useState<string>("");
  const [ratingValue, setRatingValue] = useState<string>("");
  const [tipCourseId, setTipCourseId] = useState<string>("");
  const [tipValue, setTipValue] = useState<string>("");
  const [lastCreatedCourseId, setLastCreatedCourseId] = useState<string | undefined>(undefined);

  const [aggregatesHandle, setAggregatesHandle] = useState<string | undefined>(undefined);
  const [clearAggregates, setClearAggregates] = useState<Aggregates | undefined>(undefined);
  const clearAggregatesRef = useRef<Aggregates | undefined>(undefined);
  const [aggregatesCourseId, setAggregatesCourseId] = useState<number | undefined>(undefined);
  const [aggregatesCourseUri, setAggregatesCourseUri] = useState<string | undefined>(undefined);
  const [aggSearchId, setAggSearchId] = useState<string>("");

  const dappRef = useRef<{ address?: `0x${string}`; abi: typeof EduVerseABI.abi; chainId?: number } | undefined>(undefined);

  const dapp = useMemo(() => {
    const entry = chainId ? EduVerseAddresses[String(chainId) as keyof typeof EduVerseAddresses] : undefined;
    const address: `0x${string}` | undefined = entry?.address as `0x${string}` | undefined;
    const out = { address, abi: EduVerseABI.abi, chainId };
    dappRef.current = out;
    return out;
  }, [chainId]);

  const canCreateCourse = useMemo(() => {
    return Boolean(dapp.address && ethersSigner && newCourseUri && !isWorking);
  }, [dapp.address, ethersSigner, newCourseUri, isWorking]);

  const canRate = useMemo(() => {
    return Boolean(dapp.address && ethersSigner && ratingValue && aggregatesCourseId !== undefined && !isWorking);
  }, [dapp.address, ethersSigner, ratingValue, aggregatesCourseId, isWorking]);

  const canTip = useMemo(() => {
    return Boolean(dapp.address && ethersSigner && tipValue && aggregatesCourseId !== undefined && !isWorking);
  }, [dapp.address, ethersSigner, tipValue, aggregatesCourseId, isWorking]);

  const canGetAggregates = useMemo(() => {
    return Boolean(dapp.address && ethersReadonlyProvider && !isRefreshing);
  }, [dapp.address, ethersReadonlyProvider, isRefreshing]);

  const canDecrypt = useMemo(() => {
    return Boolean(dapp.address && instance && ethersSigner && aggregatesHandle && !isWorking && !isRefreshing);
  }, [dapp.address, instance, ethersSigner, aggregatesHandle, isWorking, isRefreshing]);

  const canSearchAggregates = useMemo(() => {
    const id = Number.parseInt(aggSearchId);
    return Boolean(dapp.address && ethersReadonlyProvider && Number.isInteger(id) && id > 0 && !isRefreshing);
  }, [dapp.address, ethersReadonlyProvider, aggSearchId, isRefreshing]);

  const canDecryptSearched = useMemo(() => {
    return Boolean(
      dapp.address && instance && ethersSigner && aggregatesHandle && aggregatesCourseId !== undefined && !isWorking && !isRefreshing
    );
  }, [dapp.address, instance, ethersSigner, aggregatesHandle, aggregatesCourseId, isWorking, isRefreshing]);

  const createCourse = useCallback(() => {
    if (!dappRef.current?.address || !ethersSigner || !newCourseUri) return;
    const run = async () => {
      setIsWorking(true);
      setMessage("Creating course...");
      try {
        const cur = dappRef.current!;
        const contract = new ethers.Contract(cur.address!, cur.abi, ethersSigner);
        const tx = await contract.createCourse(newCourseUri);
        const receipt = await tx.wait();

        let newId: string | undefined = undefined;
        try {
          for (const log of receipt.logs) {
            try {
              const parsed = contract.interface.parseLog(log);
              if (parsed && parsed.name === "CourseCreated") {
                const id = (parsed.args as any)?.courseId;
                if (typeof id === "bigint" || typeof id === "number") newId = String(id);
                else if (id && typeof id.toString === "function") newId = id.toString();
                break;
              }
            } catch {}
          }
        } catch {}

        if (!newId) {
          try {
            const cRead = new ethers.Contract(cur.address!, cur.abi, ethersSigner);
            const nextId = await cRead.nextCourseId();
            const bi = typeof nextId === "bigint" ? nextId : BigInt(nextId.toString());
            newId = (bi - 1n).toString();
          } catch {}
        }

        setLastCreatedCourseId(newId);
        setMessage(newId ? `Course created! ID #${newId}` : "Course created!");
      } finally {
        setIsWorking(false);
      }
    };
    run();
  }, [ethersSigner, newCourseUri]);

  const rate = useCallback(() => {
    if (!dappRef.current?.address || !ethersSigner || !instance || aggregatesCourseId === undefined) return;
    const value = parseInt(ratingValue);
    const id = aggregatesCourseId;
    if (!Number.isInteger(value)) return;
    const run = async () => {
      setIsWorking(true);
      setMessage("Encrypt rating and call rateCourse...");
      try {
        const cur = dappRef.current!;
        const input = instance.createEncryptedInput(cur.address!, ethersSigner.address);
        input.add32(value);
        const enc = await input.encrypt();
        const contract = new ethers.Contract(cur.address!, cur.abi, ethersSigner);
        const tx = await contract.rateCourse(id, enc.handles[0], enc.inputProof);
        await tx.wait();
        setMessage("Rated!");
      } finally {
        setIsWorking(false);
      }
    };
    run();
  }, [ethersSigner, instance, ratingValue, aggregatesCourseId]);

  const tip = useCallback(() => {
    if (!dappRef.current?.address || !ethersSigner || !instance || aggregatesCourseId === undefined) return;
    const value = parseInt(tipValue);
    const id = aggregatesCourseId;
    if (!Number.isInteger(value)) return;
    const run = async () => {
      setIsWorking(true);
      setMessage("Encrypt tip and call tipCreator...");
      try {
        const cur = dappRef.current!;
        const input = instance.createEncryptedInput(cur.address!, ethersSigner.address);
        input.add32(value);
        const enc = await input.encrypt();
        const contract = new ethers.Contract(cur.address!, cur.abi, ethersSigner);
        const tx = await contract.tipCreator(id, enc.handles[0], enc.inputProof);
        await tx.wait();
        setMessage("Tipped!");
      } finally {
        setIsWorking(false);
      }
    };
    run();
  }, [ethersSigner, instance, tipValue, aggregatesCourseId]);

  const searchAggregates = useCallback(() => {
    if (!dappRef.current?.address || !ethersReadonlyProvider) return;
    const id = Number.parseInt(aggSearchId);
    if (!Number.isInteger(id) || id <= 0) return;
    const run = async () => {
      setIsRefreshing(true);
      setMessage("Fetch aggregates handles...");
      try {
        const cur = dappRef.current!;
        const c = new ethers.Contract(cur.address!, cur.abi, ethersReadonlyProvider);
        const [sum, count, tips, course] = await Promise.all([
          c.getRatingSum(id).catch(() => undefined),
          c.getRatingCount(id).catch(() => undefined),
          c.getTipsSum(id).catch(() => undefined),
          c.getCourse(id).catch(() => undefined),
        ]);
        const handle = JSON.stringify({ courseId: id, sum, count, tips });
        setAggregatesHandle(handle);
        setAggregatesCourseId(id);
        try {
          const uri = (course && (course[1] ?? (course.uri as unknown))) as string | undefined;
          setAggregatesCourseUri(uri);
        } catch {
          setAggregatesCourseUri(undefined);
        }
        setClearAggregates(undefined);
      } finally {
        setIsRefreshing(false);
      }
    };
    run();
  }, [ethersReadonlyProvider, aggSearchId]);

  const decryptSearchedAggregates = useCallback(() => {
    if (!dappRef.current?.address || !ethersSigner || !instance || !aggregatesHandle || aggregatesCourseId === undefined) return;
    const id = aggregatesCourseId;
    const run = async () => {
      setIsWorking(true);
      setMessage("Prepare FHEVM userDecrypt for aggregates...");
      try {
        const cur = dappRef.current!;
        const sig = await FhevmDecryptionSignature.loadOrSign(
          instance,
          [cur.address!],
          ethersSigner,
          fhevmDecryptionSignatureStorage
        );
        if (!sig) { setMessage("Unable to build FHEVM decryption signature"); return; }

        const c = new ethers.Contract(cur.address!, cur.abi, ethersSigner);
        const [sumHandle, countHandle, tipsHandle] = await Promise.all([
          c.getRatingSum(id),
          c.getRatingCount(id),
          c.getTipsSum(id),
        ]);

        const res = await instance.userDecrypt(
          [
            { handle: sumHandle, contractAddress: cur.address! },
            { handle: countHandle, contractAddress: cur.address! },
            { handle: tipsHandle, contractAddress: cur.address! },
          ],
          sig.privateKey,
          sig.publicKey,
          sig.signature,
          sig.contractAddresses,
          sig.userAddress,
          sig.startTimestamp,
          sig.durationDays
        );

        const norm = (v: unknown): string | bigint => {
          if (typeof v === "bigint" || typeof v === "string") return v;
          return String(v);
        };
        const agg: Aggregates = {
          ratingSum: norm(res[sumHandle] as unknown),
          ratingCount: norm(res[countHandle] as unknown),
          tipsSum: norm(res[tipsHandle] as unknown),
        };
        setClearAggregates(agg);
        clearAggregatesRef.current = agg;
        setMessage("Aggregates decrypted");
      } finally {
        setIsWorking(false);
      }
    };
    run();
  }, [aggregatesHandle, aggregatesCourseId, ethersSigner, fhevmDecryptionSignatureStorage, instance]);

  // No auto refresh; search-based workflow

  return {
    // bindings
    newCourseUri,
    setNewCourseUri,
    rateCourseId,
    setRateCourseId,
    ratingValue,
    setRatingValue,
    tipCourseId,
    setTipCourseId,
    tipValue,
    setTipValue,
    aggSearchId,
    setAggSearchId,

    // flags
    canCreateCourse,
    canRate,
    canTip,
    canGetAggregates,
    canDecrypt,
    canSearchAggregates,
    canDecryptSearched,

    // actions
    createCourse,
    rate,
    tip,
    searchAggregates,
    decryptSearchedAggregates,

    // state
    lastCreatedCourseId,
    aggregatesHandle,
    clearAggregates,
    aggregatesCourseId,
    aggregatesCourseUri,
    isRefreshing,
    isWorking,
    message,
  };
};


