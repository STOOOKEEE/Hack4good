"use client";

import { useState, useEffect, useRef } from "react";
import { useWallet } from "./providers/WalletProvider";
import { useWalletConnector } from "../hooks/useWalletConnector";

export function WalletButton({ baseColor = "#fff", pillColor = "#0f172a", hoveredTextColor = "#fff", compact = false }) {
  const { walletManager, isConnected } = useWallet();
  const [isClient, setIsClient] = useState(false);
  const connectorRef = useRef(null);

  // Setup wallet connector ref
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

  // Inject styles into shadow DOM to fix modal positioning
  useEffect(() => {
    if (!isClient) return;
    
    const injectStyles = () => {
      const connector = document.querySelector('xrpl-wallet-connector');
      if (connector && connector.shadowRoot) {
        // Check if styles already injected
        if (connector.shadowRoot.querySelector('#custom-modal-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'custom-modal-styles';
        style.textContent = `
          .modal, .dialog, [role="dialog"], dialog {
            position: fixed !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
            z-index: 100000 !important;
            max-width: 400px !important;
            width: 90vw !important;
          }
          .overlay, .backdrop, [data-overlay], [data-backdrop] {
            position: fixed !important;
            inset: 0 !important;
            z-index: 99999 !important;
            background: rgba(0, 0, 0, 0.8) !important;
            backdrop-filter: blur(8px) !important;
          }
        `;
        connector.shadowRoot.appendChild(style);
      }
    };

    // Try to inject immediately and also observe for changes
    injectStyles();
    
    const observer = new MutationObserver(() => {
      injectStyles();
    });
    
    const connector = document.querySelector('xrpl-wallet-connector');
    if (connector) {
      observer.observe(connector, { childList: true, subtree: true });
      if (connector.shadowRoot) {
        observer.observe(connector.shadowRoot, { childList: true, subtree: true });
      }
    }

    return () => observer.disconnect();
  }, [isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <div className="wallet-button-wrapper relative" ref={connectorRef}>
      <xrpl-wallet-connector
        ref={walletConnectorRef}
        id="wallet-connector-main"
        style={{
          "--xc-background-color": pillColor,
          "--xc-background-secondary": "#312e81",
          "--xc-background-tertiary": "#3730a3",
          "--xc-text-color": "#ffffff",
          "--xc-text-muted-color": "#ffffffcc",
          "--xc-primary-color": "#a78bfa",
          "--xc-font-family": "inherit",
          "--xc-border-radius": "9999px",
        }}
        primary-wallet="xaman"
      />

      {/* Connected indicator */}
      {isConnected && (
        <span className="absolute right-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-green-400 z-[3] animate-pulse" />
      )}
    </div>
  );
}

export default WalletButton;
