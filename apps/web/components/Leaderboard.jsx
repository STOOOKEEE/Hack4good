"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { FaTrophy, FaMedal, FaCrown } from "react-icons/fa";
import { useWallet } from "./providers/WalletProvider";

const PixelCard = dynamic(() => import("./PixelCard"), { ssr: false });

// Simulated leaderboard data
const MOCK_LEADERBOARD = [
  { rank: 1, address: "rSolarKing...x7K", investments: 156, xrp: 12500, badge: "☀️ Solar Pioneer" },
  { rank: 2, address: "rEnergyPro...m3P", investments: 89, xrp: 8900, badge: "⚡ Energy Champion" },
  { rank: 3, address: "rGridMaster...j9L", investments: 67, xrp: 5400, badge: "🔋 Battery Baron" },
  { rank: 4, address: "rWindRider...k2N", investments: 45, xrp: 3200, badge: "🌬️ Wind Warrior" },
  { rank: 5, address: "rCleanTech...h5Q", investments: 34, xrp: 2750, badge: "💡 Tech Innovator" },
];

const BADGES = [
  { name: "Bronze Investor", threshold: 10, icon: "🥉", color: "text-amber-600" },
  { name: "Silver Investor", threshold: 50, icon: "🥈", color: "text-slate-300" },
  { name: "Gold Investor", threshold: 100, icon: "🥇", color: "text-yellow-400" },
  { name: "Platinum Investor", threshold: 500, icon: "💎", color: "text-cyan-400" },
  { name: "Energy Legend", threshold: 1000, icon: "👑", color: "text-purple-400" },
];

export function Leaderboard() {
  const { walletManager, isConnected } = useWallet();
  const [activeTab, setActiveTab] = useState("global");

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <FaCrown className="text-yellow-400 text-xl" />;
      case 2:
        return <FaMedal className="text-slate-300 text-lg" />;
      case 3:
        return <FaMedal className="text-amber-600 text-lg" />;
      default:
        return <span className="text-slate-500 font-bold">#{rank}</span>;
    }
  };

  const userRank = isConnected ? {
    rank: 42,
    address: walletManager?.account?.address?.slice(0, 8) + "..." + walletManager?.account?.address?.slice(-3),
    investments: 12,
    xrp: 850,
    badge: "⚡ Energy Starter"
  } : null;

  return (
    <PixelCard variant="pink" className="h-auto w-full p-6">
      <div className="relative z-10 w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-50">🏆 Leaderboard</h2>
          <div className="flex bg-slate-800/50 rounded-lg p-1">
            <button
              onClick={() => setActiveTab("global")}
              className={`px-3 py-1 text-sm rounded-md transition-all ${
                activeTab === "global"
                  ? "bg-purple-500 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Global
            </button>
            <button
              onClick={() => setActiveTab("badges")}
              className={`px-3 py-1 text-sm rounded-md transition-all ${
                activeTab === "badges"
                  ? "bg-purple-500 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Badges
            </button>
          </div>
        </div>

        {activeTab === "global" ? (
          <>
            {/* Your Position */}
            {userRank && (
              <div className="mb-4 p-3 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-purple-400">#{userRank.rank}</span>
                    <div>
                      <div className="text-sm text-slate-200 font-medium">Your Position</div>
                      <div className="text-xs text-slate-400">{userRank.badge}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-purple-400 font-bold">{userRank.xrp} XRP</div>
                    <div className="text-xs text-slate-500">{userRank.investments} investments</div>
                  </div>
                </div>
              </div>
            )}

            {/* Top Investors */}
            <div className="space-y-2">
              {MOCK_LEADERBOARD.map((investor, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                    investor.rank <= 3
                      ? "bg-gradient-to-r from-slate-800/80 to-slate-700/50"
                      : "bg-slate-800/30 hover:bg-slate-800/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 flex justify-center">{getRankIcon(investor.rank)}</div>
                    <div>
                      <div className="text-sm text-slate-200 font-medium">{investor.address}</div>
                      <div className="text-xs text-slate-500">{investor.badge}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-purple-400 font-bold">{investor.xrp} XRP</div>
                    <div className="text-xs text-slate-500">{investor.investments} investments</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Badges Tab */
          <div className="space-y-3">
            <p className="text-sm text-slate-400 mb-4">
              Earn NFT badges based on your investment milestones!
            </p>
            {BADGES.map((badge, index) => {
              const userInvestments = userRank?.investments || 0;
              const isUnlocked = userInvestments >= badge.threshold;
              const progress = Math.min((userInvestments / badge.threshold) * 100, 100);

              return (
                <div
                  key={index}
                  className={`p-4 rounded-xl border ${
                    isUnlocked
                      ? "bg-purple-500/10 border-purple-500/30"
                      : "bg-slate-800/30 border-slate-700/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{badge.icon}</span>
                      <div>
                        <div className={`font-medium ${isUnlocked ? badge.color : "text-slate-400"}`}>
                          {badge.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {badge.threshold} investments required
                        </div>
                      </div>
                    </div>
                    {isUnlocked && (
                      <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-full">
                        ✓ Unlocked
                      </span>
                    )}
                  </div>
                  {!isUnlocked && (
                    <div className="mt-2">
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-400 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="text-xs text-slate-500 mt-1 text-right">
                        {userInvestments}/{badge.threshold}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {!isConnected && (
          <div className="mt-4 bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-sm text-purple-300 text-center">
            Connect wallet to see your ranking and badges
          </div>
        )}
      </div>
    </PixelCard>
  );
}

export default Leaderboard;
