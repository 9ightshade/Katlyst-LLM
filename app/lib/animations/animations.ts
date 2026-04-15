/**
 * Advanced Animation Variants for Katlyst
 *
 * Optional enhancements for pathway-card.tsx
 * Copy any of these into your components for extra polish
 */

import { Variants } from "framer-motion";

/**
 * 1. Magnetic Button Effect
 * Makes buttons "pull" towards cursor on hover
 */
export const magneticButtonEffect = {
  onMouseMove: (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
  },
  onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    button.style.transform = "translate(0, 0)";
  },
};

/**
 * 2. Parallax Card Effect
 * Card layers move at different speeds on hover
 */
export const parallaxCardVariants: Variants = {
  rest: {
    x: 0,
    y: 0,
    rotateX: 0,
    rotateY: 0,
  },
  hover: {
    x: 0,
    y: -8,
    rotateX: 2,
    rotateY: 2,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

/**
 * 3. Staggered List Animation
 * Cards appear one after another
 */
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier
    },
  },
};

/**
 * 4. Glow Pulse Effect
 * Subtle breathing animation for glows
 */
export const glowPulseVariants: Variants = {
  initial: {
    opacity: 0.3,
    scale: 1,
  },
  animate: {
    opacity: [0.3, 0.6, 0.3],
    scale: [1, 1.05, 1],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

/**
 * 5. Text Gradient Shift
 * Gradient slowly shifts across text
 */
export const gradientShiftKeyframes = `
  @keyframes gradient-shift {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;

export const gradientShiftClass = `
  bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400
  bg-[length:200%_200%]
  animate-[gradient-shift_3s_ease_infinite]
`;

/**
 * 6. Loading Skeleton for Cards
 * While data is fetching
 */
export const skeletonVariants: Variants = {
  initial: {
    opacity: 0.4,
  },
  animate: {
    opacity: [0.4, 0.7, 0.4],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

/**
 * 7. Success Confetti Trigger
 * When user unlocks a pathway
 */
export const triggerSuccessConfetti = async () => {
  // Requires: npm install canvas-confetti
//   const confetti = require("canvas-confetti");
const confetti = (await import("canvas-confetti")).default;
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#9945FF", "#14F195", "#ffd700"],
  });
};

/**
 * 8. Ripple Effect on Click
 * Material Design-style ripple
 */
export const createRipple = (e: React.MouseEvent<HTMLDivElement>) => {
  const button = e.currentTarget;
  const circle = document.createElement("span");
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${e.clientX - button.offsetLeft - radius}px`;
  circle.style.top = `${e.clientY - button.offsetTop - radius}px`;
  circle.classList.add("ripple");

  const ripple = button.getElementsByClassName("ripple")[0];
  if (ripple) {
    ripple.remove();
  }

  button.appendChild(circle);
};

// CSS for ripple
export const rippleStyles = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 600ms ease-out;
    pointer-events: none;
  }

  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;

/**
 * Usage Examples:
 *
 * // In pathway-card.tsx
 * import { parallaxCardVariants, createRipple } from '@/lib/animations';
 *
 * <motion.div
 *   variants={parallaxCardVariants}
 *   initial="rest"
 *   whileHover="hover"
 *   onClick={createRipple}
 * >
 *   // Card content
 * </motion.div>
 *
 * // In page.tsx
 * import { containerVariants, itemVariants } from '@/lib/animations';
 *
 * <motion.div variants={containerVariants} initial="hidden" animate="visible">
 *   {pathways.map(pathway => (
 *     <motion.div key={pathway.id} variants={itemVariants}>
 *       <PathwayCard {...pathway} />
 *     </motion.div>
 *   ))}
 * </motion.div>
 */

/**
 * Performance Tips:
 *
 * 1. Use `will-change` for animated properties:
 *    className="will-change-transform"
 *
 * 2. Throttle hover events:
 *    import { throttle } from 'lodash';
 *    const throttledHover = throttle(handleHover, 16); // 60fps
 *
 * 3. Use GPU-accelerated properties:
 *    ✅ transform, opacity
 *    ❌ width, height, top, left
 *
 * 4. Disable animations on low-end devices:
 *    const isLowEnd = navigator.hardwareConcurrency <= 4;
 *    const shouldAnimate = !isLowEnd && !prefersReducedMotion;
 */
