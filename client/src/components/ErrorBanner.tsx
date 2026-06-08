import { AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

interface ErrorBannerProps {
  message: string;
}

export function ErrorBanner({ message }: ErrorBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3 rounded-lg border border-rose-300/60 bg-rose-50/90 p-4 text-rose-900 shadow-lg shadow-rose-900/10 dark:border-rose-400/20 dark:bg-rose-950/70 dark:text-rose-100"
      role="alert"
    >
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
      <p className="text-sm font-medium">{message}</p>
    </motion.div>
  );
}
