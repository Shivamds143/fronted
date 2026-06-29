import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function GlassCard({ children, className, delay = 0, hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover={hover ? { y: -4, transition: { duration: 0.25 } } : undefined}
      className={cn(
        "glass relative overflow-hidden rounded-2xl p-5 transition-shadow duration-300",
        hover && "hover:border-[var(--color-azure-soft)]/30 hover:shadow-[0_20px_60px_-20px_rgba(94,231,255,0.25)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
