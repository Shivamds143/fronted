import { useMemo } from "react";
import GlassCard from "./GlassCard";

const markedDays = [4, 11, 18, 22, 27];

export default function Calendar() {
  const { days, monthLabel, todayDate } = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const blanks = Array.from({ length: firstDay }, () => null);
    const dayNums = Array.from({ length: totalDays }, (_, i) => i + 1);
    return {
      days: [...blanks, ...dayNums],
      monthLabel: now.toLocaleString("en-US", { month: "long", year: "numeric" }),
      todayDate: now.getDate(),
    };
  }, []);

  return (
    <GlassCard delay={0.38}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-base font-semibold">Calendar</h3>
        <span className="font-mono text-[11px] text-[var(--color-muted)]">{monthLabel}</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-[var(--color-dim)]">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
        {days.map((d, i) => (
          <span
            key={i}
            className={`relative flex h-7 items-center justify-center rounded-lg text-[11px] ${
              d === todayDate
                ? "bg-gradient-to-br from-[var(--color-azure)] to-[var(--color-violet)] font-semibold text-white"
                : d
                ? "text-[var(--color-muted)] hover:bg-white/5"
                : ""
            }`}
          >
            {d}
            {d && markedDays.includes(d) && d !== todayDate && (
              <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[var(--color-azure-soft)]" />
            )}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}
