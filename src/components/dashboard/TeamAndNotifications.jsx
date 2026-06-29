import GlassCard from "./GlassCard";
import { teamMembers } from "@/data/content";
import { FiBell, FiCheckCircle, FiAlertTriangle, FiInfo } from "react-icons/fi";

const notifications = [
  { icon: FiCheckCircle, text: "Trade execution confirmed for NXAI", tone: "text-[var(--color-mint)]" },
  { icon: FiAlertTriangle, text: "Volatility alert: ZNTH +18%", tone: "text-[var(--color-rose)]" },
  { icon: FiInfo, text: "New compliance document ready for review", tone: "text-[var(--color-azure-soft)]" },
];

export function TeamPanel() {
  return (
    <GlassCard delay={0.3}>
      <h3 className="mb-4 font-display text-base font-semibold">Team Members</h3>
      <ul className="space-y-3.5">
        {teamMembers.map((m) => (
          <li key={m.name} className="flex items-center gap-3">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-azure)]/40 to-[var(--color-violet)]/40 font-display text-[11px] font-semibold">
              {m.name.split(" ").map((n) => n[0]).join("")}
              <span
                className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-surface)] ${
                  m.online ? "bg-[var(--color-mint)]" : "bg-[var(--color-dim)]"
                }`}
              />
            </span>
            <div className="text-xs">
              <p className="text-[var(--color-ink)]">{m.name}</p>
              <p className="text-[var(--color-dim)]">{m.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}

export function NotificationsPanel() {
  return (
    <GlassCard delay={0.34}>
      <div className="mb-4 flex items-center gap-2">
        <FiBell className="text-[var(--color-azure-soft)]" />
        <h3 className="font-display text-base font-semibold">Notifications</h3>
      </div>
      <ul className="space-y-3.5">
        {notifications.map((n, i) => (
          <li key={i} className="flex items-start gap-2.5 text-xs">
            <n.icon className={`mt-0.5 shrink-0 ${n.tone}`} size={14} />
            <span className="text-[var(--color-muted)]">{n.text}</span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
