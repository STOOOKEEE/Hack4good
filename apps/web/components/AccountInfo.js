"use client";

import { useWallet } from "./providers/WalletProvider";

export function AccountInfo() {
  const { isConnected, accountInfo } = useWallet();

  if (!isConnected || !accountInfo) {
    return null;
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4 text-slate-50">Account Info</h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
          <span className="text-sm font-medium text-slate-400">Address:</span>
          <span className="text-sm font-mono text-slate-200">{accountInfo.address}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
          <span className="text-sm font-medium text-slate-400">Network:</span>
          <span className="text-sm text-slate-200">{accountInfo.network}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
          <span className="text-sm font-medium text-slate-400">Wallet:</span>
          <span className="text-sm text-slate-200">{accountInfo.walletName}</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Click the button showing your address to disconnect
      </p>
    </div>
  );
}
