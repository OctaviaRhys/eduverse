"use client";

import Link from "next/link";
import { useFhevm } from "@/fhevm/useFhevm";
import { useInMemoryStorage } from "@/hooks/useInMemoryStorage";
import { useMetaMaskEthersSigner } from "@/hooks/metamask/useMetaMaskEthersSigner";
import { useEduVerse } from "@/hooks/useEduVerse";

export const EduVerseApp = () => {
  const { storage: fhevmDecryptionSignatureStorage } = useInMemoryStorage();
  const {
    provider,
    chainId,
    accounts,
    isConnected,
    connect,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
    initialMockChains,
  } = useMetaMaskEthersSigner();

  const { instance: fhevmInstance, status: fhevmStatus, error: fhevmError } = useFhevm({
    provider,
    chainId,
    initialMockChains,
    enabled: true,
  });

  const dapp = useEduVerse({
    instance: fhevmInstance,
    fhevmDecryptionSignatureStorage,
    eip1193Provider: provider,
    chainId,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
  });

  const buttonClass =
    "inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-semibold text-white shadow-lg " +
    "transition-all duration-300 hover:from-emerald-700 hover:to-teal-700 hover:shadow-xl hover:scale-105 active:scale-95 " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 " +
    "disabled:opacity-50 disabled:pointer-events-none disabled:hover:scale-100";

  const inputClass = "border-2 border-emerald-300 rounded-lg px-4 py-2.5 flex-1 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white text-gray-800 placeholder-gray-400";

  const cardClass = "rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-200";

  const titleClass = "font-bold text-emerald-800 text-xl mb-4 pt-6 px-6 border-b-2 border-emerald-200 pb-3";

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-8 max-w-2xl">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-teal-600">
              EduVerse
            </h1>
            <p className="text-2xl text-emerald-700 font-medium">Privacy-Preserving Micro Courses</p>
            <p className="text-lg text-gray-700 max-w-xl mx-auto">
              Powered by Zama FHEVM - A revolutionary platform for encrypted course ratings and tips
            </p>
          </div>
          <button 
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-12 py-6 font-bold text-white text-2xl shadow-2xl transition-all duration-300 hover:from-emerald-700 hover:to-teal-700 hover:shadow-3xl hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
            disabled={isConnected} 
            onClick={connect}
          >
            🦊 Connect to MetaMask
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="max-w-7xl mx-auto w-full h-full flex flex-col p-4 gap-4">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 rounded-3xl bg-gradient-to-r from-emerald-700 to-teal-600 text-white shadow-2xl p-6 transform hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-bold text-3xl mb-1">EduVerse</h1>
              <p className="text-emerald-100 text-base">Privacy-Preserving Educational Platform with Zama FHEVM</p>
            </div>
            <Link 
              href="/guide"
              className="flex items-center gap-2 px-5 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-xl border-2 border-white/30 hover:border-white/50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
            >
              <span className="text-2xl">📖</span>
              <span>Usage Guide</span>
            </Link>
          </div>
        </div>

        {/* Status Section - Fixed */}
        <div className="flex-shrink-0 space-y-3">
          {/* Chain Info */}
          <div className={cardClass}>
            <p className={titleClass}>📡 Chain Information</p>
            <div className="px-6 pb-6">
              {printProperty("Chain ID", chainId)}
            </div>
          </div>

          {/* Status Grid */}
          <div className="grid md:grid-cols-2 gap-3">
            <div className={cardClass}>
              <p className={titleClass}>🔐 FHEVM Instance</p>
              <div className="px-6 pb-6">
                {printProperty("FHEVM Instance", fhevmInstance ? "OK" : "undefined")}
              </div>
            </div>
            <div className={cardClass}>
              <p className={titleClass}>⚡ System Status</p>
              <div className="px-6 pb-6 space-y-1">
                {printProperty("Refreshing", dapp.isRefreshing)}
                {printProperty("Working", dapp.isWorking)}
                {printProperty("Message", dapp.message)}
              </div>
            </div>
          </div>
        </div>

        {/* Operations Container - Scrollable */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <div className="rounded-3xl bg-gradient-to-br from-white/80 to-emerald-50/50 backdrop-blur-sm shadow-xl border-2 border-emerald-200 h-full flex flex-col overflow-hidden">
            <h2 className="flex-shrink-0 text-2xl font-bold text-emerald-800 flex items-center gap-3 bg-white/90 backdrop-blur-sm px-6 py-4 border-b-2 border-emerald-200">
              <span className="text-3xl">⚙️</span>
              <span>Operations</span>
            </h2>
            
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="space-y-6">
                {/* Create Course */}
                <div className={cardClass}>
                  <p className={titleClass}>📚 Create New Course</p>
              <div className="px-6 pb-6 space-y-3">
                <div className="flex gap-3">
                      <input 
                        className={inputClass} 
                        placeholder="Enter Course URI (e.g., ipfs://...)" 
                        value={dapp.newCourseUri} 
                        onChange={(e) => dapp.setNewCourseUri(e.target.value)} 
                      />
                      <button 
                        className={buttonClass} 
                        disabled={!dapp.canCreateCourse} 
                        onClick={dapp.createCourse}
                      >
                        Create Course
                      </button>
                    </div>
                {dapp.lastCreatedCourseId && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-emerald-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">✅</span>
                      <span className="font-semibold">New Course ID:</span>
                      <span className="font-mono">#{dapp.lastCreatedCourseId}</span>
                    </div>
                    <button
                      className="text-sm px-3 py-1 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                      onClick={() => navigator.clipboard.writeText(String(dapp.lastCreatedCourseId))}
                    >
                      Copy
                    </button>
                  </div>
                )}
                  </div>
                </div>

                {/* Aggregates */}
                <div className={cardClass}>
                  <p className={titleClass}>📊 Course Aggregates</p>
                  <div className="px-6 pb-6">
                    <div className="grid md:grid-cols-3 gap-3 mb-4">
                      <input 
                        className={inputClass} 
                        placeholder="Course ID to Search" 
                        value={dapp.aggSearchId} 
                        onChange={(e) => dapp.setAggSearchId(e.target.value)} 
                      />
                      <button 
                        className={buttonClass} 
                        disabled={!dapp.canSearchAggregates} 
                        onClick={dapp.searchAggregates}
                      >
                        🔍 Search / Refresh
                      </button>
                      <button 
                        className={buttonClass} 
                        disabled={!dapp.canDecryptSearched} 
                        onClick={dapp.decryptSearchedAggregates}
                      >
                        {dapp.canDecryptSearched ? "🔓 Decrypt Data" : dapp.isWorking ? "⏳ Working..." : "🔒 Cannot Decrypt"}
                      </button>
                    </div>
                    
                    {/* Results Display */}
                    {renderAggregatesResults(dapp)}

                    {/* Actions: Rate & Tip inside Aggregates */}
                    <div className="mt-6 grid lg:grid-cols-2 gap-4">
                      {/* Rate */}
                      <div className="rounded-xl border border-emerald-200 bg-white p-4">
                        <p className="font-semibold text-emerald-800 mb-3">⭐ Rate this Course</p>
                        <div className="grid md:grid-cols-3 gap-3">
                          <input 
                            className={inputClass} 
                            placeholder="Rating (1-5)" 
                            value={dapp.ratingValue} 
                            onChange={(e) => dapp.setRatingValue(e.target.value)} 
                          />
                          <button 
                            className={buttonClass} 
                            disabled={!dapp.canRate} 
                            onClick={dapp.rate}
                          >
                            Submit Rating
                          </button>
                        </div>
                        <p className="text-xs text-gray-600 mt-2 px-1">Enter a rating from 1 to 5</p>
                      </div>

                      {/* Tip */}
                      <div className="rounded-xl border border-emerald-200 bg-white p-4">
                        <p className="font-semibold text-emerald-800 mb-3">💰 Tip the Creator</p>
                        <div className="grid md:grid-cols-3 gap-3">
                          <input 
                            className={inputClass} 
                            placeholder="Tip Amount" 
                            value={dapp.tipValue} 
                            onChange={(e) => dapp.setTipValue(e.target.value)} 
                          />
                          <button 
                            className={buttonClass} 
                            disabled={!dapp.canTip} 
                            onClick={dapp.tip}
                          >
                            Send Tip
                          </button>
                        </div>
                        <p className="text-xs text-gray-600 mt-2 px-1">Encrypted tip amount for privacy</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function printProperty(name: string, value: unknown) {
  let displayValue: string;
  if (typeof value === "boolean") return printBooleanProperty(name, value);
  if (typeof value === "string" || typeof value === "number") displayValue = String(value);
  else if (typeof value === "bigint") displayValue = String(value);
  else if (value === null) displayValue = "null";
  else if (value === undefined) displayValue = "undefined";
  else if (value instanceof Error) displayValue = value.message;
  else {
    try {
      displayValue = JSON.stringify(
        value,
        (_k, v) => (typeof v === "bigint" ? v.toString() : v)
      );
    } catch {
      displayValue = String(value);
    }
  }
  return (
    <p className="text-gray-800 text-sm">
      <span className="font-semibold text-emerald-700">{name}:</span>{" "}
      <span className="font-mono text-gray-900 bg-emerald-50 px-2 py-1 rounded">{displayValue}</span>
    </p>
  );
}

function printBooleanProperty(name: string, value: boolean) {
  if (value) {
    return (
      <p className="text-gray-800 text-sm">
        <span className="font-semibold text-emerald-700">{name}:</span>{" "}
        <span className="font-mono font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">true</span>
      </p>
    );
  }
  return (
    <p className="text-gray-800 text-sm">
      <span className="font-semibold text-emerald-700">{name}:</span>{" "}
      <span className="font-mono font-bold text-red-600 bg-red-50 px-2 py-1 rounded">false</span>
    </p>
  );
}

function renderAggregatesResults(dapp: any) {
  // If no course ID searched yet
  if (!dapp.aggregatesCourseId) {
    return (
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 text-center border-2 border-dashed border-emerald-300">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-lg font-semibold text-emerald-800 mb-2">Search for Course Aggregates</p>
        <p className="text-gray-600">Enter a Course ID above and click "Search / Refresh" to view aggregated data</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200 space-y-4">
      {/* Course ID Section */}
      <div className="flex items-center gap-3 pb-4 border-b border-emerald-200">
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white text-xl font-bold shadow-md">
          📚
        </div>
        <div className="flex-1">
          <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Course ID</p>
          <div className="flex items-center gap-3 flex-wrap">
            <p className="text-lg font-bold text-emerald-800">#{dapp.aggregatesCourseId}</p>
            {dapp.aggregatesCourseUri && (
              <a
                className="text-sm px-3 py-1 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                href={dapp.aggregatesCourseUri}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Course URI
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Encrypted Data Handle */}
      {dapp.aggregatesHandle && (
        <div className="bg-white rounded-lg p-4 shadow-sm border border-emerald-100">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center text-xl">
              🔐
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-700 mb-1">Encrypted Data Handle</p>
              <p className="text-xs font-mono text-gray-500 break-all bg-gray-50 p-2 rounded border border-gray-200">
                {dapp.aggregatesHandle}
              </p>
              <p className="text-xs text-gray-500 mt-2 italic">
                ℹ️ This is the encrypted handle. Click "Decrypt Data" to reveal the aggregated information.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Decrypted Aggregates */}
      {dapp.clearAggregates !== null && dapp.clearAggregates !== undefined ? (
        <div className="bg-white rounded-lg p-5 shadow-sm border-2 border-teal-200">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">✨</span>
            <h4 className="text-lg font-bold text-teal-700">Decrypted Aggregates</h4>
          </div>
          {(() => {
            const agg = dapp.clearAggregates as { ratingSum: string | bigint; ratingCount: string | bigint; tipsSum: string | bigint };
            const toBI = (v: string | bigint) => (typeof v === "bigint" ? v : BigInt(v));
            const toStr = (v: string | bigint) => (typeof v === "bigint" ? v.toString() : v);
            const ratingCount = toBI(agg.ratingCount);
            const ratingSum = toBI(agg.ratingSum);
            const tipsSum = toBI(agg.tipsSum);
            const avg = ratingCount > 0n ? (Number(ratingSum) / Number(ratingCount)).toFixed(1) : "N/A";
            return (
              <div className="grid md:grid-cols-3 gap-4">
                <div className="rounded-xl p-4 bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200">
                  <p className="text-sm text-gray-600 mb-1">Average Rating</p>
                  <p className="text-3xl font-bold text-teal-700">{avg === "N/A" ? "N/A" : `${avg} / 5`}</p>
                </div>
                <div className="rounded-xl p-4 bg-white border border-emerald-200">
                  <p className="text-sm text-gray-600 mb-1">Total Ratings</p>
                  <p className="text-3xl font-bold text-emerald-700">{toStr(agg.ratingCount)}</p>
                </div>
                <div className="rounded-xl p-4 bg-white border border-emerald-200">
                  <p className="text-sm text-gray-600 mb-1">Total Tips</p>
                  <p className="text-3xl font-bold text-emerald-700">{toStr(agg.tipsSum)}</p>
                </div>
              </div>
            );
          })()}
          <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <span className="flex-shrink-0">🔓</span>
            <span>Successfully decrypted using FHE (Fully Homomorphic Encryption)</span>
          </div>
        </div>
      ) : (
        <div className="bg-amber-50 rounded-lg p-5 border-2 border-amber-200">
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">🔒</span>
            <div>
              <h4 className="font-bold text-amber-800 mb-2">Data Not Yet Decrypted</h4>
              <p className="text-sm text-amber-700 mb-3">
                The aggregated data is still encrypted. Click the "Decrypt Data" button above to reveal the information.
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-600">
                <span>💡</span>
                <span>Decryption requires blockchain transaction confirmation</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


