import { motion } from "framer-motion";

export function LoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="glass-panel h-80 animate-pulse rounded-lg" />
      <div className="glass-panel h-80 animate-pulse rounded-lg" />
      <div className="glass-panel h-44 animate-pulse rounded-lg lg:col-span-2" />
    </motion.div>
  );
}
