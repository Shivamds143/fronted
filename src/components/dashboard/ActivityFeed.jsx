import GlassCard from "./GlassCard";
import { activityFeed } from "@/data/content";
import { FiCpu, FiUser } from "react-icons/fi";

export default function ActivityFeed() {
  return (
    <GlassCard delay={0.26}>
      <h3 className="mb-4 font-display text-base font-semibold">Activity Feed</h3>
      <ul className="space-y-4">
        {activityFeed.map((a, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-2)] text-[var(--color-azure-soft)]">
              {a.who.includes("AI") || a.who.includes("Bot") ? <FiCpu size={13} /> : <FiUser size={13} />}
            </span>
            <div className="text-xs leading-relaxed">
              <p>
                <span className="font-medium text-[var(--color-ink)]">{a.who}</span>{" "}
                <span className="text-[var(--color-muted)]">{a.what}</span>
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[var(--color-dim)]">{a.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
