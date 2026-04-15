"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

// Context Imports
import { ClusterProvider } from "./cluster-context";
import { SolanaClientProvider } from "../lib/solana-client-context"; // Ensure path is correct
import { WalletProvider } from "../lib/wallet/context";

// Logic/Sync Imports
import { useKatlyst } from "../lib/hooks/use-katlyst";
import { useWallet } from "../lib/wallet/context";
import { useEffect } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {/* 1. Base Cluster logic */}
      <ClusterProvider>
        {/* 2. Create the Solana Client based on the Cluster */}
        <SolanaClientProvider>
          {/* 3. Wallet and Auth Logic */}
          <WalletProvider>
            <KatlystSync>{children}</KatlystSync>
            <Toaster position="bottom-right" richColors />
          </WalletProvider>
        </SolanaClientProvider>
      </ClusterProvider>
    </ThemeProvider>
  );
}

/**
 * KatlystSync Component
 * Logic: Hydrates the store based on the active wallet.
 */
function KatlystSync({ children }: { children: ReactNode }) {
  const wallet = useWallet();
  const { setUserBalance, reset } = useKatlyst();


  console.log("wallet", wallet);
  

  useEffect(() => {
    // Optimization: Define as a separate function inside or outside
    // to keep the effect clean
    const syncBackend = async () => {
      // If no wallet is connected, clear the local store state
      if (!wallet?.wallet?.account.address) {
        reset();
        return;
      }

      try {
        const response = await fetch("/api/user/balance", {
          headers: {
            "Content-Type": "application/json",
            // Example: Authorization: `Bearer ${localStorage.getItem('jwt')}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch balance");
        }

        const data = await response.json();

        if (typeof data.balance === "number") {
          setUserBalance(data.balance);
        }
      } catch (error) {
        console.error("Error syncing Katlyst state:", error);
        // Tip: You could trigger a toast here
      }
    };

    syncBackend();

    // Dependencies: wallet.publicKey is the key trigger
  }, [wallet?.wallet?.account.address, setUserBalance, reset]);

  return <>{children}</>;
}
