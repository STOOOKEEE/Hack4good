"use client";

import { createContext, useContext, useState, useCallback, useRef } from "react";

const WalletContext = createContext(undefined);

export function WalletProvider({ children }) {
  const [walletManager, setWalletManagerState] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [accountInfo, setAccountInfo] = useState(null);
  const [events, setEvents] = useState([]);
  const [statusMessage, setStatusMessage] = useState(null);
  
  // Reference to the root wallet connector element
  const walletConnectorRef = useRef(null);

  const setWalletManager = useCallback((manager) => {
    setWalletManagerState(manager);
  }, []);

  // Function to set the wallet connector ref from GlobalWalletConnector
  const setWalletConnectorRef = useCallback((ref) => {
    walletConnectorRef.current = ref;
  }, []);

  // Function to trigger wallet connection from anywhere
  const openWalletConnector = useCallback(() => {
    const connector = walletConnectorRef.current;
    if (connector) {
      try {
        // Direct click on the connector element - this triggers the xrpl-connect Web Component
        connector.click();
      } catch (error) {
        console.error("Error triggering wallet connector:", error);
      }
    } else {
      console.warn("Wallet connector not yet initialized");
    }
  }, []);

  const addEvent = useCallback((name, data) => {
    const timestamp = new Date().toLocaleTimeString();
    setEvents((prev) => [{ timestamp, name, data }, ...prev]);
  }, []);

  const clearEvents = useCallback(() => {
    setEvents([]);
  }, []);

  const showStatus = useCallback((message, type) => {
    setStatusMessage({ message, type });
    setTimeout(() => {
      setStatusMessage(null);
    }, 5000);
  }, []);

  return (
    <WalletContext.Provider
      value={{
        walletManager,
        isConnected,
        accountInfo,
        events,
        statusMessage,
        setWalletManager,
        setIsConnected,
        setAccountInfo,
        addEvent,
        clearEvents,
        showStatus,
        setWalletConnectorRef,
        openWalletConnector,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
