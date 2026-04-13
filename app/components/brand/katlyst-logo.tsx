"use client";

import { motion } from "framer-motion";
import { cn } from "../../../lib/utils/cn";

interface KatlystLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
  showText?: boolean;
}

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-24 h-24",
};

const textSizeClasses = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-4xl",
  xl: "text-6xl",
};

export function KatlystLogo({
  size = "md",
  animated = true,
  className,
  showText = true,
}: KatlystLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Catalyst Flask Icon */}
      <motion.div
        className={cn("relative", sizeClasses[size])}
        initial={animated ? { scale: 0, rotate: -180 } : false}
        animate={animated ? { scale: 1, rotate: 0 } : false}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.1,
        }}
        whileHover={
          animated
            ? {
                scale: 1.1,
                rotate: [0, -10, 10, -10, 0],
                transition: { duration: 0.5 },
              }
            : undefined
        }
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Flask body */}
          <motion.path
            d="M35 25 L35 40 L25 65 Q25 75 30 80 Q35 85 50 85 Q65 85 70 80 Q75 75 75 65 L65 40 L65 25"
            className="fill-primary/20 stroke-primary"
            strokeWidth="2"
            initial={animated ? { pathLength: 0, opacity: 0 } : false}
            animate={animated ? { pathLength: 1, opacity: 1 } : false}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Flask neck */}
          <motion.rect
            x="40"
            y="15"
            width="20"
            height="10"
            className="fill-primary/20 stroke-primary"
            strokeWidth="2"
            rx="2"
            initial={animated ? { scaleY: 0, opacity: 0 } : false}
            animate={animated ? { scaleY: 1, opacity: 1 } : false}
            transition={{ duration: 0.5, delay: 0.3 }}
          />

          {/* Liquid inside - animated fill */}
          <motion.path
            d="M30 60 L25 70 Q25 75 30 78 Q35 81 50 81 Q65 81 70 78 Q75 75 75 70 L70 60 Z"
            className="fill-primary"
            initial={animated ? { scaleY: 0, opacity: 0 } : false}
            animate={
              animated
                ? { scaleY: 1, opacity: 0.8, y: [0, -2, 0] }
                : { opacity: 0.8 }
            }
            transition={
              animated
                ? {
                    scaleY: { duration: 1, delay: 0.8 },
                    y: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }
                : undefined
            }
            style={{ transformOrigin: "50% 100%" }}
          />

          {/* Bubbles */}
          {animated && (
            <>
              <motion.circle
                cx="45"
                cy="70"
                r="3"
                className="fill-primary-foreground"
                animate={{
                  y: [-10, -30],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1,
                  ease: "easeOut",
                }}
              />
              <motion.circle
                cx="55"
                cy="75"
                r="2"
                className="fill-primary-foreground"
                animate={{
                  y: [-10, -25],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay: 1.3,
                  ease: "easeOut",
                }}
              />
              <motion.circle
                cx="50"
                cy="68"
                r="2.5"
                className="fill-primary-foreground"
                animate={{
                  y: [-10, -28],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: 1.6,
                  ease: "easeOut",
                }}
              />
            </>
          )}

          {/* Glow effect */}
          <motion.circle
            cx="50"
            cy="60"
            r="35"
            className="fill-primary/5"
            animate={
              animated
                ? {
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.1, 0.3],
                  }
                : undefined
            }
            transition={
              animated
                ? {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : undefined
            }
          />
        </svg>
      </motion.div>

      {/* Brand Text */}
      {showText && (
        <motion.div
          className="flex flex-col"
          initial={animated ? { opacity: 0, x: -20 } : false}
          animate={animated ? { opacity: 1, x: 0 } : false}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.span
            className={cn(
              "font-bold tracking-tight text-glow-blue",
              textSizeClasses[size]
            )}
            whileHover={
              animated
                ? {
                    scale: 1.05,
                    transition: { duration: 0.2 },
                  }
                : undefined
            }
          >
            <span className="text-primary">Kat</span>
            <span className="text-foreground">lyst</span>
          </motion.span>
          {size !== "sm" && (
            <motion.span
              className="text-xs text-muted-foreground tracking-wider uppercase"
              initial={animated ? { opacity: 0 } : false}
              animate={animated ? { opacity: 1 } : false}
              transition={{ duration: 0.5, delay: 1 }}
            >
              Solana Dev Engine
            </motion.span>
          )}
        </motion.div>
      )}
    </div>
  );
}
