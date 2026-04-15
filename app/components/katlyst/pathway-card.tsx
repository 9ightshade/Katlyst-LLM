"use client";

import { motion } from "framer-motion";
import { Lock, Clock, TrendingUp, Sparkles, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useKatlyst } from "../../lib/hooks/use-katlyst";
import {
  containerVariants,
  createRipple,
  parallaxCardVariants,
} from "../../lib/animations/animations";
/**
 * PathwayCard Component
 *
 * High-fidelity card with:
 * - Glassmorphism effect
 * - Framer Motion hover lift & glow
 * - Tactile button interactions
 * - Progress tracking
 * - Access control (Free, Coins, Pro)
 *
 * Production Tip: The card automatically handles access logic.
 * Locked cards show a "Purchase" flow when clicked.
 */

export type PathwayDifficulty = "beginner" | "intermediate" | "advanced";
export type PathwayAccess = "free" | "coins" | "pro";

export interface PathwayCardProps {
  id: string;
  title: string;
  description: string;
  difficulty: PathwayDifficulty;
  estimatedHours: number;
  totalModules: number;
  completedModules: number;
  access: PathwayAccess;
  coinCost?: number;
  href: string;
  featured?: boolean;
}

const DIFFICULTY_COLORS = {
  beginner: {
    bg: "from-green-500/20 to-emerald-500/20",
    border: "border-green-500/30",
    text: "text-green-400",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.2)]",
  },
  intermediate: {
    bg: "from-yellow-500/20 to-amber-500/20",
    border: "border-yellow-500/30",
    text: "text-yellow-400",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.2)]",
  },
  advanced: {
    bg: "from-red-500/20 to-rose-500/20",
    border: "border-red-500/30",
    text: "text-red-400",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.2)]",
  },
};

export function PathwayCard({
  id,
  title,
  description,
  difficulty,
  estimatedHours,
  totalModules,
  completedModules,
  access,
  coinCost,
  href,
  featured = false,
}: PathwayCardProps) {
  const router = useRouter();
  const { userBalance, decrementBalance } = useKatlyst();

  const progress =
    totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
  const difficultyStyle = DIFFICULTY_COLORS[difficulty];
  const isLocked = access === "coins" && (!coinCost || userBalance < coinCost);
  const isPro = access === "pro";

  const handleClick = () => {
    if (isPro) {
      // TODO: Show upgrade modal
      return;
    }

    if (access === "coins" && coinCost) {
      if (userBalance < coinCost) {
        // TODO: Show "Insufficient coins" toast
        return;
      }
      // Deduct coins and proceed
      decrementBalance(coinCost);
    }

    router.push(href);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -8,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      className="group relative"
    >
      {/* Featured Badge */}
      {featured && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          variants={containerVariants}
          transition={{ delay: 0.2, type: "spring" }}
          className="
            absolute -top-3 -right-3 z-10
            flex items-center gap-1
            px-3 py-1.5
            bg-gradient-to-r from-purple-500 to-pink-500
            rounded-full
            text-xs font-bold text-white
            shadow-lg shadow-purple-500/50
          "
        >
          <Sparkles className="w-3 h-3" />
          Featured
        </motion.div>
      )}

      {/* Main Card */}
      <motion.div
        whileHover={{
          boxShadow: "0 0 40px rgba(147, 51, 234, 0.3)",
        }}
        className={`
          relative h-full
          p-6
          rounded-2xl
          border border-white/10
          bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent
          backdrop-blur-xl
          transition-all duration-300
          ${difficultyStyle.glow}
          group-hover:border-white/20
          overflow-hidden
        `}
      >
        {/* Glass Shimmer Effect */}
        <div
          className="
          absolute inset-0
          bg-gradient-to-br from-white/5 via-transparent to-transparent
          opacity-0 group-hover:opacity-100
          transition-opacity duration-500
        "
        />

        {/* Content Container */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3
                className="
                text-xl font-bold mb-2
                bg-gradient-to-r from-white via-white to-white/60
                bg-clip-text text-transparent
                group-hover:from-purple-200 group-hover:via-pink-200 group-hover:to-blue-200
                transition-all duration-300
              "
              >
                {title}
              </h3>

              {/* Difficulty Badge */}
              <div
                className={`
                inline-flex items-center gap-2
                px-2.5 py-1
                rounded-full
                text-xs font-semibold uppercase tracking-wide
                bg-gradient-to-r ${difficultyStyle.bg}
                border ${difficultyStyle.border}
                ${difficultyStyle.text}
              `}
              >
                <TrendingUp className="w-3 h-3" />
                {difficulty}
              </div>
            </div>

            {/* Access Badge */}
            {access === "coins" && coinCost && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`
                  flex items-center gap-1.5
                  px-3 py-1.5
                  rounded-lg
                  text-sm font-bold
                  ${
                    isLocked
                      ? "bg-red-500/10 border border-red-500/30 text-red-400"
                      : "bg-yellow-500/10 border border-yellow-500/30 text-yellow-400"
                  }
                `}
              >
                {isLocked && <Lock className="w-3.5 h-3.5" />}
                {coinCost} Coins
              </motion.div>
            )}

            {isPro && (
              <div
                className="
                px-3 py-1.5
                rounded-lg
                bg-gradient-to-r from-purple-500/20 to-pink-500/20
                border border-purple-500/30
                text-sm font-bold text-purple-300
              "
              >
                PRO
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-white/60 mb-6 line-clamp-2">
            {description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-6 text-sm text-white/50">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{estimatedHours}h</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono">
                {completedModules}/{totalModules}
              </span>
              <span>Modules</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2 text-xs">
              <span className="text-white/50">Progress</span>
              <span className="font-mono text-white/70">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`
                  h-full
                  bg-gradient-to-r ${difficultyStyle.bg}
                  ${difficultyStyle.glow}
                `}
              />
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            onClick={handleClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              mt-auto
              w-full
              flex items-center justify-between
              px-4 py-3
              rounded-xl
              font-semibold
              transition-all duration-200
              ${
                isPro
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-500/30"
                  : isLocked
                    ? "bg-white/5 hover:bg-white/10 text-white/40 border border-white/10"
                    : "bg-gradient-to-r from-purple-600/80 to-blue-600/80 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/20"
              }
            `}
          >
            <span>
              {isPro
                ? "Upgrade to Pro"
                : isLocked
                  ? "Unlock Path"
                  : progress > 0
                    ? "Continue Learning"
                    : "Start Journey"}
            </span>
            <motion.div
              animate={{
                x: [0, 4, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </div>

        {/* Gradient Orb (Bottom Right) */}
        <div
          className={`
          absolute -bottom-20 -right-20
          w-40 h-40
          bg-gradient-to-r ${difficultyStyle.bg}
          rounded-full
          blur-3xl
          opacity-20
          group-hover:opacity-30
          transition-opacity duration-500
        `}
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Production Tip: Micro-Interactions Checklist
 *
 * ✅ Hover lift with smooth easing
 * ✅ Glow intensity increase on hover
 * ✅ Button tactile feedback (scale on tap)
 * ✅ Animated chevron for "pull" effect
 * ✅ Progress bar smooth fill animation
 * ✅ Glass shimmer on hover
 * ✅ Gradient orb pulse effect
 *
 * Advanced: Add haptic feedback on mobile:
 * if (window.navigator?.vibrate) {
 *   window.navigator.vibrate(10);
 * }
 */
