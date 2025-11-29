"use client";

import { WalletConnector } from "./WalletConnector";
import { useWalletManager } from "../hooks/useWalletManager";
import { useWallet } from "./providers/WalletProvider";

export function Header() {
  useWalletManager();
  const { statusMessage } = useWallet();

  return (
    <header className="bg-slate-900/70 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">X</span>
            </div>
            <span className="text-xl font-bold text-slate-50">Scaffold-XRP</span>
          </div>

          <div className="flex items-center space-x-4">
            {statusMessage && (
              <div
                className={`text-sm px-3 py-1 rounded-lg ${
                  statusMessage.type === "success"
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : statusMessage.type === "error"
                    ? "bg-red-500/20 text-red-300 border border-red-500/30"
                    : statusMessage.type === "warning"
                    ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                    : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                }`}
              >
                {statusMessage.message}
              </div>
            )}
            <WalletConnector />
          </div>
        </div>
      </div>
    </header>
  );
}
