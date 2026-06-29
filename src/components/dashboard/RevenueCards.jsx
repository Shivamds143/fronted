import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiUsers, FiActivity } from "react-icons/fi";
import GlassCard from "./GlassCard";
import CountUp from "../CountUp";

const kpis = [
  {
    label: "Total Revenue",
    value: 2487300,
    prefix: "$",
    change: "+18.4%",
    up: true,
    icon: FiDollarSign,
  },
  {
    label: "Active Portfolios",
    value: 14920,
    prefix: "",
    change: "+6.1%",
    up: true,
    icon: FiUsers,
  },
  {
    label: "AI Signals Today",
    value: 3186,
    prefix: "",
    change: "+24.7%",
    up: true,
    icon: FiActivity,
  },
  {
    label: "Churn Rate",
    value: 1.8,
    prefix: "",
    suffix: "%",
    decimals: 1,
    change: "-0.4%",
    up: false,
    icon: FiTrendingDown,
  },
];

export default function RevenueCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi, i) => (
        <GlassCard key={kpi.label} delay={i * 0.08}>
          <div className="flex items-start justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-azure)]/20 to-[var(--color-violet)]/20 text-[var(--color-azure-soft)]">
              <kpi.icon size={18} />
            </span>
            <span
              className={`flex items-center gap-1 font-mono text-xs ${
                kpi.up ? "text-[var(--color-mint)]" : "text-[var(--color-rose)]"
              }`}
            >
              {kpi.up ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
              {kpi.change}
            </span>
          </div>
          <p className="mt-5 font-display text-2xl font-semibold tracking-tight">
            <CountUp
              value={kpi.value}
              prefix={kpi.prefix}
              suffix={kpi.suffix}
              decimals={kpi.decimals || 0}
            />
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">{kpi.label}</p>
        </GlassCard>
      ))}
    </div>
  );
}
