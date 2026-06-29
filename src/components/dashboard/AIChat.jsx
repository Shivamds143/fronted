import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import { aiMessages } from "@/data/content";
import { HiOutlineSparkles } from "react-icons/hi";
import { FiSend } from "react-icons/fi";

export default function AIChat() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= aiMessages.length) return;
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 900);
    return () => clearTimeout(t);
  }, [visibleCount]);

  return (
    <GlassCard id="ai" delay={0.14} className="lg:col-span-2 flex flex-col">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-azure)] to-[var(--color-violet)] text-white">
          <HiOutlineSparkles size={15} />
        </span>
        <div>
          <h3 className="font-display text-base font-semibold">AI Assistant</h3>
          <p className="text-[10px] text-[var(--color-mint)]">● Online</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-hidden">
        {aiMessages.slice(0, visibleCount).map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                m.from === "user"
                  ? "bg-gradient-to-r from-[var(--color-azure)]/30 to-[var(--color-violet)]/30 text-[var(--color-ink)]"
                  : "bg-[var(--color-surface-2)] text-[var(--color-muted)]"
              }`}
            >
              {m.text}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)]/50 px-4 py-2.5">
        <input
          disabled
          placeholder="Ask the AI anything…"
          className="flex-1 bg-transparent text-xs text-[var(--color-muted)] outline-none placeholder:text-[var(--color-dim)]"
        />
        <FiSend className="text-[var(--color-azure-soft)]" size={14} />
      </div>
    </GlassCard>
  );
}
