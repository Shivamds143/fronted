import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const total = 1700;

    const tick = (t) => {
      const elapsed = t - start;
      const pct = Math.min(100, Math.round((elapsed / total) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone?.();
        }, 380);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--color-void)]"
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              className="font-display text-2xl tracking-[0.3em] text-[var(--color-ink)]"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              NEXUS<span className="text-gradient">AI</span>
            </motion.div>
            <div className="h-px w-48 overflow-hidden bg-[var(--color-line)]">
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--color-azure)] to-[var(--color-violet)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-xs tracking-widest text-[var(--color-dim)]">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
