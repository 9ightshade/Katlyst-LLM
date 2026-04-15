"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKatlyst } from "../../lib/hooks/use-katlyst";
import { Coins, TrendingUp, TrendingDown } from "lucide-react";

/**
 * CoinPill Component
 *
 * Displays the user's Katlyst coin balance with:
 * - Solana Gold glowing aesthetic
 * - Pulse animation on balance changes
 * - Delta indicator (+/- coins earned/spent)
 *
 * Production Tip: This component reads from Zustand.
 * The backend is the source of truth; sync on mount.
 */

interface CoinPillProps {
  className?: string;
  showDelta?: boolean;
}

export function CoinPill({ className = "", showDelta = true }: CoinPillProps) {
  const { userBalance, lastBalanceChange, setLastBalanceChange } = useKatlyst();
  const [shouldPulse, setShouldPulse] = useState(false);

  // Trigger pulse animation on balance change
  useEffect(() => {
    if (lastBalanceChange !== null) {
      const initialTimer = setTimeout(() => setShouldPulse(true), 0);

      // Reset pulse after animation
      const pulseTimer = setTimeout(() => setShouldPulse(false), 600);

      // Clear delta indicator after 2s
      const deltaTimer = setTimeout(() => {
        setLastBalanceChange(null);
      }, 2000);

      return () => {
        clearTimeout(initialTimer);
        clearTimeout(pulseTimer);
        clearTimeout(deltaTimer);
      };
    }
  }, [lastBalanceChange, setLastBalanceChange]);

  const isPositive = lastBalanceChange !== null && lastBalanceChange > 0;
  const isNegative = lastBalanceChange !== null && lastBalanceChange < 0;

  return (
    <div className={`relative ${className}`}>
      {/* Main Pill */}
      <motion.div
        animate={
          shouldPulse
            ? {
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 20px rgba(255, 215, 0, 0.3)",
                  "0 0 30px rgba(255, 215, 0, 0.6)",
                  "0 0 20px rgba(255, 215, 0, 0.3)",
                ],
              }
            : {}
        }
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="
          inline-flex items-center gap-2 
          px-4 py-2 
          bg-gradient-to-r from-yellow-500/10 via-amber-500/10 to-yellow-500/10
          border border-yellow-500/30
          rounded-full
          backdrop-blur-sm
          shadow-[0_0_20px_rgba(255,215,0,0.15)]
          hover:shadow-[0_0_30px_rgba(255,215,0,0.25)]
          transition-shadow duration-300
        "
      >
        {/* Coin Icon with Glow */}
        <motion.div
          animate={
            shouldPulse
              ? {
                  rotate: [0, 10, -10, 0],
                }
              : {}
          }
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <Coins className="w-5 h-5 text-yellow-400" />
          <div className="absolute inset-0 blur-md bg-yellow-400/50 rounded-full" />
        </motion.div>

        {/* Balance Display */}
        <span
          className="
          font-mono font-bold text-lg 
          bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-300 
          bg-clip-text text-transparent
          tabular-nums
        "
        >
          {userBalance.toLocaleString()}
        </span>

        {/* Label */}
        <span className="text-xs text-yellow-400/70 uppercase tracking-wider">
          Coins
        </span>
      </motion.div>

      {/* Delta Indicator */}
      <AnimatePresence>
        {showDelta && lastBalanceChange !== null && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.8 }}
            animate={{ opacity: 1, y: -25, scale: 1 }}
            exit={{ opacity: 0, y: -35, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={`
              absolute -top-8 right-0
              flex items-center gap-1
              px-2 py-1
              rounded-md
              text-xs font-bold
              ${isPositive ? "bg-green-500/20 text-green-400 border border-green-500/30" : ""}
              ${isNegative ? "bg-red-500/20 text-red-400 border border-red-500/30" : ""}
            `}
          >
            {isPositive && <TrendingUp className="w-3 h-3" />}
            {isNegative && <TrendingDown className="w-3 h-3" />}
            <span>
              {isPositive && "+"}
              {lastBalanceChange}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Production Tip: Tailwind v4 CSS Variables
 *
 * If using Tailwind v4 with custom theme tokens:
 *
 * @theme {
 *   --color-solana-gold: #ffd700;
 *   --color-solana-gold-glow: rgba(255, 215, 0, 0.3);
 * }
 *
 * Then use: text-solana-gold, shadow-[0_0_20px_var(--color-solana-gold-glow)]
 */
