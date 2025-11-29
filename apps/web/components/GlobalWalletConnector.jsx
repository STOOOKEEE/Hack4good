"use client";

import { useEffect, useRef, useState } from "react";
import { useWallet } from "./providers/WalletProvider";
import { useWalletConnector } from "../hooks/useWalletConnector";
import { useWalletManager } from "../hooks/useWalletManager";

/**
 * GlobalWalletConnector - Renders the xrpl-wallet-connector at root level
 * Positioned to overlay on navbar, styled to match navbar glassmorphism
 */
export function GlobalWalletConnector() {
  // Initialize wallet manager - THIS IS CRITICAL for wallet connection to work
  useWalletManager();
  
  const { walletManager } = useWallet();
  const [isClient, setIsClient] = useState(false);
  const containerRef = useRef(null);

  // Setup wallet connector with walletManager
  const walletConnectorRef = useWalletConnector(walletManager);

  useEffect(() => {
    setIsClient(true);

    // Register the web component
    const registerWebComponent = async () => {
      try {
        const { WalletConnectorElement } = await import("xrpl-connect");

        // Define the custom element if not already defined
        if (!customElements.get("xrpl-wallet-connector")) {
          customElements.define("xrpl-wallet-connector", WalletConnectorElement);
        }
      } catch (error) {
        console.error("Failed to register wallet connector:", error);
      }
    };

    registerWebComponent();
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div 
      ref={containerRef}
      className="fixed z-[10000]"
      style={{
        // Align with navbar height and position inside navbar bounds on the right
        top: "calc(1.2em + 10px)",
        right: "calc(5% + 10px)",
      }}
    >
      <xrpl-wallet-connector
        ref={walletConnectorRef}
        id="global-wallet-connector"
        style={{
          "--xc-background-color": "rgba(255, 255, 255, 0.15)",
          "--xc-background-secondary": "#312e81",
          "--xc-background-tertiary": "#3730a3",
          "--xc-text-color": "#ffffff",
          "--xc-text-muted-color": "#ffffffcc",
          "--xc-primary-color": "#a78bfa",
          "--xc-font-family": "inherit",
          "--xc-border-radius": "0.5rem",
          "--xc-border-color": "rgba(255, 255, 255, 0.2)",
        }}
        primary-wallet="gemwallet"
      />
    </div>
  );
}

export default GlobalWalletConnector;
