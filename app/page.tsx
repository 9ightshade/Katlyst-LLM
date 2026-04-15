"use client";

import { KatlystLayout } from "./components/katlyst/katlyst-layout";
import {
  PathwayCard,
  PathwayCardProps,
} from "./components/katlyst/pathway-card";

import { ReactNode } from "react";
import { useWallet } from "@/app/lib/wallet/context";
import { Zap, Target, Shield } from "lucide-react";
import { motion } from "framer-motion";
import StatCard from "./components/katlyst/statCard";
import FeaturePill from "./components/katlyst/featurePill";

// Mock pathway data (Production: Fetch from backend)
const PATHWAYS: PathwayCardProps[] = [
  {
    id: "solana-101",
    title: "Solana 101: The Basics",
    description:
      "Master the fundamentals of Solana development. Learn about accounts, transactions, and the runtime.",
    difficulty: "beginner",
    estimatedHours: 8,
    totalModules: 12,
    completedModules: 0,
    access: "free",
    href: "/learn/solana-101",
    featured: true,
  },
  {
    id: "anchor-deep-dive",
    title: "Anchor Deep Dive: PDAs & State",
    description:
      "Advanced program development with Anchor. Deep dive into PDAs, CPI, and cross-program invocations.",
    difficulty: "intermediate",
    estimatedHours: 16,
    totalModules: 20,
    completedModules: 0,
    access: "coins",
    coinCost: 10,
    href: "/learn/anchor-deep-dive",
  },
  {
    id: "security-ledger",
    title: "Security: The Ledger Logic",
    description:
      "Production-grade security patterns. Learn to audit programs, prevent exploits, and secure on-chain state.",
    difficulty: "advanced",
    estimatedHours: 24,
    totalModules: 18,
    completedModules: 0,
    access: "pro",
    href: "/learn/security-ledger",
  },
];
export default function Home() {
  return (
    <KatlystLayout>
      <div className="container mx-auto py-10 px-4">
        {/* Main Content */}
        <main className="relative z-10">
          {/* Hero Section */}
          <section className="container mx-auto px-4 py-16 md:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center mb-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="
                text-5xl md:text-6xl font-bold mb-6
                bg-gradient-to-r from-white via-purple-200 to-blue-200
                bg-clip-text text-transparent
              "
              >
                Master Solana Development
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-xl text-white/70 mb-8 max-w-2xl mx-auto"
              >
                Learn by doing. Earn coins as you build. Prove your mastery
                on-chain.
              </motion.p>

              {/* Feature Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex flex-wrap items-center justify-center gap-4"
              >
                <FeaturePill icon={Zap} text="Interactive Challenges" />
                <FeaturePill icon={Target} text="Hands-On Projects" />
                <FeaturePill icon={Shield} text="On-Chain Certificates" />
              </motion.div>
            </motion.div>

            {/* Pathways Grid */}
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mb-8"
              >
                <h3 className="text-2xl font-bold text-white/90 mb-2">
                  Choose Your Path
                </h3>
                <p className="text-white/60">
                  Start with the basics or dive into advanced topics
                </p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
              >
                {PATHWAYS.map((pathway, index) => (
                  <motion.div
                    key={pathway.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          delay: index * 0.1,
                          duration: 0.6,
                        },
                      },
                    }}
                  >
                    <PathwayCard {...pathway} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Stats Section (Optional) */}
          <section className="container mx-auto px-4 py-16 border-t border-white/5">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              <StatCard number="12K+" label="Learners" />
              <StatCard number="50+" label="Modules" />
              <StatCard number="1.2M" label="Coins Earned" />
              <StatCard number="500+" label="Mastery NFTs" />
            </motion.div>
          </section>
        </main>
      </div>
    </KatlystLayout>
  );
}
