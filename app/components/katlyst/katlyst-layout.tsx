"use client";

import { ReactNode } from "react";
import { CoinPill } from "../../components/katlyst/coin-pill";
import { WalletButton } from "../../components/wallet-button";
import { ClusterSelect } from "../../components/cluster-select";
import { ThemeToggle } from "../../components/theme-toggle";
import { GridBackground } from "../../components/grid-background";
import { KatlystLogo } from "../brand/katlyst-logo";
import { useWallet } from "@/app/lib/wallet/context";
import { Zap, Target, Shield } from "lucide-react";
import { PathwayCard, PathwayCardProps } from "./pathway-card";

/**
 * KatlystLayout Component
 *
 * Main layout with:
 * - Solana-branded grid background
 * - Top navigation bar with wallet controls
 * - Coin balance pill (top-right)
 * - Dark, developer-centric aesthetic (blueshift.gg inspired)
 *
 * Production Tip: This layout should wrap your main content pages.
 * The CoinPill automatically syncs with the backend via providers.tsx.
 */


interface KatlystLayoutProps {
  children: ReactNode;
}

export function KatlystLayout({ children }: KatlystLayoutProps) {
  const { wallet } = useWallet();

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Solana Grid Background */}
      <GridBackground />

      {/* Navigation Bar */}
      <nav
        className="
        sticky top-0 z-50
        border-b border-white/5
        bg-black/80 backdrop-blur-xl
      "
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left: Logo & Brand */}
            <div className="flex items-center gap-4">
              <h1
                className="
                text-2xl font-bold
                bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400
                bg-clip-text text-transparent
              "
              >
                <KatlystLogo />
              </h1>
              <span
                className="
                hidden sm:inline-block
                px-2 py-1 
                text-xs font-mono 
                bg-purple-500/10 
                border border-purple-500/30 
                rounded
                text-purple-300
              "
              >
                Learn • Earn • Master
              </span>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center gap-3">
              {/* Coin Balance */}
              {wallet?.account?.address ? (
                <>
                  <CoinPill showDelta={true} />{" "}
                </>
              ) : null}

              {/* Cluster Selector */}
              <ClusterSelect />

              {/* Wallet Connect */}
              <WalletButton />

              {/* Theme Toggle */}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">{children}</main>

      {/* Footer */}
      <footer
        className="
        relative z-10
        mt-20 py-8
        border-t border-white/5
        text-center text-sm text-white/40
      "
      >
        <p>
          Built with <span className="text-purple-400">Solana</span> •{" "}
          <span className="text-blue-400">Anchor</span> •{" "}
          <span className="text-pink-400">Next.js</span>
        </p>
        <p className="mt-2 text-xs">
          Powered by on-chain mastery proofs & SIWS authentication
        </p>
      </footer>
    </div>
  );
}

/**
 * Production Tip: Mobile Coin Balance
 *
 * On mobile, you might want to show the coin balance differently.
 * Add a floating action button or a bottom sheet:
 *
 * <div className="md:hidden fixed bottom-4 right-4 z-50">
 *   <CoinPill showDelta={false} />
 * </div>
 */
