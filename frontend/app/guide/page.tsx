"use client";

import { useState } from "react";
import Link from "next/link";

export default function GuidePage() {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <span className="text-xl">←</span>
            <span className="font-semibold">Back to EduVerse</span>
          </Link>
        </div>

        {/* Usage Guide */}
        <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-300 shadow-xl overflow-hidden">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between px-8 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl">📖</span>
              <div className="text-left">
                <h1 className="text-3xl font-bold">EduVerse Usage Guide</h1>
                <p className="text-blue-100 text-sm mt-1">Learn how to use the platform</p>
              </div>
            </div>
            <span className="text-3xl transform transition-transform duration-200" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▼
            </span>
          </button>
          
          {isExpanded && (
            <div className="p-8 space-y-8">
              {/* Introduction */}
              <div className="bg-white rounded-xl p-6 border-l-4 border-blue-500 shadow-md">
                <h2 className="font-bold text-blue-800 mb-3 flex items-center gap-3 text-2xl">
                  <span>🎯</span>
                  <span>Welcome to EduVerse</span>
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  EduVerse is a privacy-preserving educational platform powered by <strong>Zama FHEVM</strong> (Fully Homomorphic Encryption Virtual Machine). 
                  It allows you to create courses, rate them, and tip creators while keeping sensitive data encrypted on-chain. 
                  All operations maintain user privacy through advanced cryptographic techniques.
                </p>
              </div>

              {/* Workflow Steps */}
              <div className="space-y-5">
                <h2 className="font-bold text-indigo-800 flex items-center gap-3 text-2xl">
                  <span className="text-2xl">🔄</span>
                  <span>Workflow Steps</span>
                </h2>

                {/* Step 1 */}
                <div className="bg-white rounded-xl p-6 border-l-4 border-emerald-500 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md">
                      1
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-emerald-800 mb-2 text-xl">Create a Course</h3>
                      <p className="text-gray-700 mb-3 leading-relaxed">
                        Enter a Course URI (e.g., IPFS hash or URL) and click "Create Course". This will mint a new course on the blockchain.
                      </p>
                      <div className="text-sm text-gray-700 bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                        💡 <strong>Tip:</strong> Each course gets a unique Course ID that you'll use for rating and tipping. Make sure to note it down!
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-white rounded-xl p-6 border-l-4 border-amber-500 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md">
                      2
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-amber-800 mb-2 text-xl">Rate a Course (Encrypted)</h3>
                      <p className="text-gray-700 mb-3 leading-relaxed">
                        Enter the Course ID and a rating from 1 to 5 stars. Your rating will be <strong>encrypted</strong> using FHE before being sent to the blockchain.
                      </p>
                      <div className="text-sm text-gray-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
                        🔒 <strong>Privacy:</strong> Individual ratings remain encrypted on-chain. Only aggregated data can be decrypted by authorized users, protecting your privacy.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-white rounded-xl p-6 border-l-4 border-purple-500 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md">
                      3
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-purple-800 mb-2 text-xl">Tip Course Creator (Encrypted)</h3>
                      <p className="text-gray-700 mb-3 leading-relaxed">
                        Support creators by sending encrypted tips. Enter the Course ID and tip amount. Your contribution will be encrypted for privacy.
                      </p>
                      <div className="text-sm text-gray-700 bg-purple-50 p-3 rounded-lg border border-purple-200">
                        💰 <strong>Privacy:</strong> Tip amounts are fully encrypted, ensuring donor privacy while still accumulating securely on-chain.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="bg-white rounded-xl p-6 border-l-4 border-teal-500 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-teal-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md">
                      4
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-teal-800 mb-2 text-xl">View & Decrypt Aggregates</h3>
                      <p className="text-gray-700 mb-3 leading-relaxed">
                        Enter a Course ID and click "Search / Refresh" to fetch encrypted aggregate data. Then click "Decrypt Data" to reveal the following information:
                      </p>
                      <ul className="text-gray-700 ml-6 mb-3 space-y-2 list-disc">
                        <li><strong>Average Rating:</strong> Calculated from all encrypted ratings</li>
                        <li><strong>Total Rating Count:</strong> Number of ratings submitted</li>
                        <li><strong>Total Tips Amount:</strong> Cumulative tips received by the creator</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decryption Permissions */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-300 shadow-md">
                <h2 className="font-bold text-red-800 mb-4 flex items-center gap-3 text-2xl">
                  <span className="text-2xl">🔐</span>
                  <span>About Decryption Permissions</span>
                </h2>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
                    <span className="text-2xl flex-shrink-0">🔑</span>
                    <div>
                      <strong className="text-red-800">Signature Required:</strong> When you first decrypt data, FHEVM will ask you to sign a message using MetaMask. 
                      This signature proves you have permission to decrypt the data and is required for security.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
                    <span className="text-2xl flex-shrink-0">⏰</span>
                    <div>
                      <strong className="text-red-800">Time-Limited:</strong> Decryption signatures are valid for a specific duration (typically several days). 
                      After expiration, you'll need to sign again to continue decrypting data.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
                    <span className="text-2xl flex-shrink-0">🛡️</span>
                    <div>
                      <strong className="text-red-800">Privacy Preserved:</strong> Only aggregated data can be decrypted. Individual ratings and tips 
                      remain permanently encrypted, protecting user privacy at all times.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
                    <span className="text-2xl flex-shrink-0">⚡</span>
                    <div>
                      <strong className="text-red-800">On-Chain Processing:</strong> All computations happen directly on encrypted data on the blockchain. 
                      The FHEVM never exposes raw values during processing, ensuring complete data confidentiality.
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="bg-white rounded-xl p-6 border border-gray-300 shadow-md">
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-3 text-2xl">
                  <span>💡</span>
                  <span>Quick Tips</span>
                </h2>
                <ul className="text-gray-700 space-y-2 ml-6 list-disc">
                  <li>Always note the Course ID after creating a course - you'll need it for all operations</li>
                  <li>Ratings must be between 1 and 5 (whole numbers only)</li>
                  <li>All blockchain operations require MetaMask confirmation</li>
                  <li>Decryption may take a few moments to process - please be patient</li>
                  <li>Check the "System Status" section for real-time operation feedback</li>
                  <li>Make sure you're connected to the correct network in MetaMask</li>
                </ul>
              </div>

              {/* Technology Note */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-300 shadow-md">
                <h2 className="font-bold text-indigo-800 mb-3 flex items-center gap-3 text-2xl">
                  <span>🔬</span>
                  <span>Technology Behind EduVerse</span>
                </h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  EduVerse leverages <strong>Zama's FHEVM</strong> (Fully Homomorphic Encryption Virtual Machine) to enable computations on encrypted data. 
                  This groundbreaking technology allows the blockchain to process sensitive information without ever decrypting it, ensuring unprecedented privacy.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  With FHE, your ratings and tips are encrypted before leaving your browser, processed in their encrypted form on-chain, 
                  and only authorized parties can decrypt the final aggregated results. This is the future of privacy-preserving blockchain applications.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

