/**
 * Feature Pill Component
 */
import { motion } from "framer-motion";
interface FeaturePillProps {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
}

export default function FeaturePill({ icon: Icon, text }: FeaturePillProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="
        flex items-center gap-2
        px-4 py-2
        bg-white/5
        border border-white/10
        rounded-full
        text-sm text-white/70
        hover:bg-white/10
        hover:border-white/20
        transition-all duration-200
      "
    >
      <Icon className="w-4 h-4 text-purple-400" />
      <span>{text}</span>
    </motion.div>
  );
}
