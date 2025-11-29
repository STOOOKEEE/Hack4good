"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useWallet } from "./providers/WalletProvider";
import { FaSolarPanel, FaBatteryFull, FaWind, FaPlug } from "react-icons/fa";

const PixelCard = dynamic(() => import("./PixelCard"), { ssr: false });

const ASSETS = [
  {
    id: "solar",
    name: "Solar Panel",
    description: "Tokenize solar panel ownership",
    icon: FaSolarPanel,
    priceXRP: 10,
    impact: "1m² panel = 150kWh/year",
    color: "yellow",
  },
  {
    id: "battery",
    name: "Battery Storage",
    description: "Own a share of energy storage",
    icon: FaBatteryFull,
    priceXRP: 15,
    impact: "1kWh storage capacity",
    color: "blue",
  },
  {
    id: "wind",
    name: "Wind Turbine",
    description: "Invest in wind energy production",
    icon: FaWind,
    priceXRP: 25,
    impact: "Share of 500kWh/year",
    color: "cyan",
  },
  {
    id: "grid",
    name: "Smart Grid",
    description: "Support grid infrastructure",
    icon: FaPlug,
    priceXRP: 5,
    impact: "Grid optimization token",
    color: "purple",
  },
];

export function DonateCard() {
  const { walletManager, isConnected, showStatus, addEvent } = useWallet();
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isInvesting, setIsInvesting] = useState(false);
  const [investmentResult, setInvestmentResult] = useState(null);

  const handleInvest = async () => {
    if (!walletManager || !walletManager.account) {
      showStatus("Please connect a wallet first", "error");
      return;
    }

    if (!selectedAsset) {
      showStatus("Please select an asset", "error");
      return;
    }

    try {
      setIsInvesting(true);
      setInvestmentResult(null);

      const asset = ASSETS.find((a) => a.id === selectedAsset);
      const amountDrops = (asset.priceXRP * quantity * 1000000).toString();

      // Create escrow for conditional investment
      const escrowFinish = Math.floor(Date.now() / 1000) + 86400; // 24h from now

      const transaction = {
        TransactionType: "EscrowCreate",
        Account: walletManager.account.address,
        Destination: "rImpactRWAEscrowAccount", // Replace with real escrow account
        Amount: amountDrops,
        FinishAfter: escrowFinish,
        Fee: "12",
      };

      // For demo, use simple payment instead of escrow
      const paymentTx = {
        TransactionType: "Payment",
        Account: walletManager.account.address,
        Destination: "rPT1Sjq2YGrBMTttX4GZHjKu9dyfzbpAYe", // Demo destination
        Amount: amountDrops,
        Fee: "12",
        Memos: [
          {
            Memo: {
              MemoType: Buffer.from("asset").toString("hex").toUpperCase(),
              MemoData: Buffer.from(selectedAsset).toString("hex").toUpperCase(),
            },
          },
        ],
      };

      const txResult = await walletManager.signAndSubmit(paymentTx);

      setInvestmentResult({
        success: true,
        hash: txResult.hash || "Pending",
        asset: asset.name,
        amount: asset.priceXRP * quantity,
        impact: `${quantity} x ${asset.impact}`,
      });

      showStatus(`Invested ${asset.priceXRP * quantity} XRP in ${asset.name}!`, "success");
      addEvent("Investment Made", { asset: asset.name, amount: asset.priceXRP * quantity, tx: txResult });
    } catch (error) {
      setInvestmentResult({
        success: false,
        error: error.message,
      });
      showStatus(`Investment failed: ${error.message}`, "error");
      addEvent("Investment Failed", error);
    } finally {
      setIsInvesting(false);
    }
  };

  return (
    <PixelCard variant="blue" className="h-auto w-full p-6">
      <div className="relative z-10 w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-50">⚡ Tokenize Assets</h2>
          <span className="text-sm text-purple-400 font-medium">
            Impact RWA
          </span>
        </div>

        {/* Asset Selection */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {ASSETS.map((asset) => {
            const Icon = asset.icon;
            const isSelected = selectedAsset === asset.id;
            return (
              <button
                key={asset.id}
                onClick={() => setSelectedAsset(asset.id)}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  isSelected
                    ? "border-purple-500 bg-purple-500/20"
                    : "border-slate-600/50 bg-slate-800/50 hover:border-slate-500"
                }`}
              >
                <Icon
                  className={`text-2xl mb-2 ${
                    isSelected ? "text-purple-400" : "text-slate-400"
                  }`}
                />
                <h3 className="font-semibold text-slate-50 text-sm">{asset.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{asset.description}</p>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-purple-400 font-bold">{asset.priceXRP} XRP</span>
                  <span className="text-xs text-slate-500">{asset.impact}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quantity Selector */}
        {selectedAsset && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Quantity
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg bg-slate-700 text-slate-50 font-bold hover:bg-slate-600"
              >
                -
              </button>
              <span className="text-2xl font-bold text-slate-50 w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg bg-slate-700 text-slate-50 font-bold hover:bg-slate-600"
              >
                +
              </button>
              <div className="ml-auto text-right">
                <div className="text-lg font-bold text-purple-400">
                  {ASSETS.find((a) => a.id === selectedAsset)?.priceXRP * quantity} XRP
                </div>
                <div className="text-xs text-slate-500">
                  {quantity} x {ASSETS.find((a) => a.id === selectedAsset)?.impact}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Invest Button */}
        {isConnected && selectedAsset && (
          <button
            onClick={handleInvest}
            disabled={isInvesting}
            className="w-full py-3 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/25 disabled:opacity-50"
          >
            {isInvesting ? "Processing..." : "🪙 Invest & Get RWA Token"}
          </button>
        )}

        {!isConnected && (
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-sm text-purple-300">
            <strong>Connect your wallet</strong> to invest and receive RWA tokens
          </div>
        )}

        {/* Result */}
        {investmentResult && (
          <div
            className={`mt-4 p-4 rounded-lg ${
              investmentResult.success
                ? "bg-purple-500/10 border border-purple-500/30"
                : "bg-red-500/10 border border-red-500/30"
            }`}
          >
            {investmentResult.success ? (
              <>
                <h3 className="font-bold text-purple-400 mb-2">🎉 Investment Successful!</h3>
                <p className="text-sm text-purple-300">
                  <strong>Asset:</strong> {investmentResult.asset}
                </p>
                <p className="text-sm text-purple-300">
                  <strong>Amount:</strong> {investmentResult.amount} XRP
                </p>
                <p className="text-sm text-purple-300">
                  <strong>Impact:</strong> {investmentResult.impact}
                </p>
                <p className="text-xs text-purple-400 mt-2">
                  🪙 RWA Token will be issued to your wallet shortly
                </p>
              </>
            ) : (
              <>
                <h3 className="font-bold text-red-400 mb-2">Investment Failed</h3>
                <p className="text-sm text-red-300">{investmentResult.error}</p>
              </>
            )}
          </div>
        )}
      </div>
    </PixelCard>
  );
}

export default DonateCard;
