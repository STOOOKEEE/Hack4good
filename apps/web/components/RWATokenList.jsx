"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { FaSolarPanel, FaBatteryFull, FaExchangeAlt, FaGift } from "react-icons/fa";
import { useWallet } from "./providers/WalletProvider";

const PixelCard = dynamic(() => import("./PixelCard"), { ssr: false });

// Simulated RWA tokens owned by user
const MOCK_TOKENS = [
  {
    id: "SOLAR-001",
    name: "Solar Token",
    symbol: "SOLAR",
    amount: 5,
    value: 50.0,
    impact: "5m² solar panels",
    icon: FaSolarPanel,
    color: "yellow",
    issuer: "rSolarIssuer...x7K",
    metadata: {
      location: "California, USA",
      energyGenerated: "750kWh/year",
      verified: true,
    },
  },
  {
    id: "BATT-001",
    name: "Battery Token",
    symbol: "BATT",
    amount: 2,
    value: 30.0,
    impact: "2kWh storage",
    icon: FaBatteryFull,
    color: "blue",
    issuer: "rBatteryIssuer...m3P",
    metadata: {
      location: "Texas, USA",
      capacity: "2kWh",
      verified: true,
    },
  },
];

export function RWATokenList() {
  const { walletManager, isConnected, showStatus } = useWallet();
  const [selectedToken, setSelectedToken] = useState(null);
  const [showTradeModal, setShowTradeModal] = useState(false);

  const totalValue = MOCK_TOKENS.reduce((acc, token) => acc + token.value, 0);

  const handleTrade = (token) => {
    setSelectedToken(token);
    setShowTradeModal(true);
  };

  const handleReDonate = (token) => {
    showStatus(`Re-donating ${token.name} to another cause...`, "info");
    // Implementation: Transfer token to donation pool
  };

  const getColorClasses = (color) => {
    const colors = {
      purple: {
        bg: "bg-purple-500/10",
        border: "border-purple-500/30",
        text: "text-purple-400",
      },
      yellow: {
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        text: "text-yellow-400",
      },
      blue: {
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        text: "text-blue-400",
      },
    };
    return colors[color] || colors.purple;
  };

  return (
    <PixelCard variant="yellow" className="h-auto w-full p-6">
      <div className="relative z-10 w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-50">🪙 Your RWA Tokens</h2>
          <div className="text-right">
            <div className="text-xs text-slate-400">Total Value</div>
            <div className="text-lg font-bold text-purple-400">{totalValue.toFixed(1)} XRP</div>
          </div>
        </div>

        {isConnected ? (
          MOCK_TOKENS.length > 0 ? (
            <div className="space-y-4">
              {MOCK_TOKENS.map((token) => {
                const Icon = token.icon;
                const colors = getColorClasses(token.color);

                return (
                  <div
                    key={token.id}
                    className={`${colors.bg} border ${colors.border} rounded-xl p-4`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${colors.bg}`}>
                          <Icon className={`text-2xl ${colors.text}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-50">{token.name}</h3>
                          <div className="text-xs text-slate-400">
                            {token.amount} {token.symbol}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-bold ${colors.text}`}>{token.value} XRP</div>
                        <div className="text-xs text-slate-500">{token.impact}</div>
                      </div>
                    </div>

                    {/* Token Metadata */}
                    <div className="bg-slate-800/50 rounded-lg p-3 mb-3">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-slate-500">Location:</span>
                          <span className="text-slate-300 ml-1">{token.metadata.location}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Impact:</span>
                          <span className="text-slate-300 ml-1">
                            {token.metadata.co2Captured || token.metadata.energyGenerated}
                          </span>
                        </div>
                      </div>
                      {token.metadata.verified && (
                        <div className="flex items-center gap-1 mt-2">
                          <span className="text-emerald-400 text-xs">✓ Verified on-chain</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleTrade(token)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-200 text-sm transition-all"
                      >
                        <FaExchangeAlt className="text-xs" />
                        Trade on DEX
                      </button>
                      <button
                        onClick={() => handleReDonate(token)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 text-sm transition-all"
                      >
                        <FaGift className="text-xs" />
                        Reinvest
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Portfolio Summary */}
              <div className="mt-4 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl border border-purple-500/20">
                <h4 className="text-sm font-medium text-slate-300 mb-2">Your Energy Portfolio</h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-purple-400">
                      {MOCK_TOKENS.reduce((acc, t) => acc + t.amount, 0)}
                    </div>
                    <div className="text-xs text-slate-500">Total Tokens</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-yellow-400">750kWh</div>
                    <div className="text-xs text-slate-500">Energy/year</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-400">2kWh</div>
                    <div className="text-xs text-slate-500">Storage</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">🪙</div>
              <p className="text-slate-400 mb-2">No RWA tokens yet</p>
              <p className="text-sm text-slate-500">
                Make a donation to receive your first impact token!
              </p>
            </div>
          )
        ) : (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center">
            <p className="text-yellow-300 text-sm">
              <strong>Connect your wallet</strong> to view your RWA token portfolio
            </p>
          </div>
        )}
      </div>
    </PixelCard>
  );
}

export default RWATokenList;
