import type { FhevmInstance } from "../../fhevmTypes";

export async function fhevmMockCreateInstance(_params: {
  rpcUrl: string;
  chainId: number;
  metadata: {
    ACLAddress: `0x${string}`;
    InputVerifierAddress: `0x${string}`;
    KMSVerifierAddress: `0x${string}`;
  };
}): Promise<FhevmInstance> {
  return Promise.reject(
    new Error("fhevmMock is only available when running the FHEVM Hardhat node")
  ) as Promise<FhevmInstance>;
}


