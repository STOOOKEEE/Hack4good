"use client";

import "./globals.css";
import dynamic from "next/dynamic";
import { WalletProvider } from "../components/providers/WalletProvider";

const GlobalWalletConnector = dynamic(
  () => import("../components/GlobalWalletConnector"),
  { ssr: false }
);

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-slate-50">
        <WalletProvider>
          {children}
          <GlobalWalletConnector />
        </WalletProvider>
      </body>
    </html>
  );
}
