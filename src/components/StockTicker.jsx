import { tickerStocks } from "@/data/content";
import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";

export default function StockTicker({ className = "" }) {
  const items = [...tickerStocks, ...tickerStocks];

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-[var(--color-line)] bg-[var(--color-surface)]/60 py-3 ${className}`}
    >
      <div className="flex w-max animate-ticker gap-10">
        {items.map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-2 whitespace-nowrap font-mono text-xs sm:text-sm"
          >
            <span className="font-semibold text-[var(--color-ink)]">{s.sym}</span>
            <span className="text-[var(--color-muted)]">{s.price}</span>
            <span
              className={`flex items-center gap-0.5 ${
                s.up ? "text-[var(--color-mint)]" : "text-[var(--color-rose)]"
              }`}
            >
              {s.up ? <FiArrowUpRight /> : <FiArrowDownRight />}
              {s.change}
            </span>
            <span className="mx-4 h-1 w-1 rounded-full bg-[var(--color-line)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
