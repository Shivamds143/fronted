import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import GlassCard from "./GlassCard";
import { revenueSeries, allocationSeries } from "@/data/content";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-lg px-3 py-2 font-mono text-xs">
      <p className="mb-1 text-[var(--color-muted)]">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.dataKey}: ${p.value}k
        </p>
      ))}
    </div>
  );
}

export function RevenueChart() {
  return (
    <GlassCard className="lg:col-span-2" delay={0.1}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-semibold">Revenue Overview</h3>
          <p className="text-xs text-[var(--color-muted)]">Last 12 months performance</p>
        </div>
        <div className="flex gap-3 font-mono text-[11px] text-[var(--color-muted)]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--color-azure-soft)]" /> Revenue
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--color-violet-soft)]" /> Profit
          </span>
        </div>
      </div>
      <div className="h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueSeries} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5ee7ff" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#5ee7ff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b388ff" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#b388ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1d2030" vertical={false} />
            <XAxis dataKey="m" stroke="#565d75" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#565d75" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#5ee7ff"
              strokeWidth={2}
              fill="url(#revGrad)"
            />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="#b388ff"
              strokeWidth={2}
              fill="url(#profGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}

export function AllocationDonut() {
  return (
    <GlassCard delay={0.18}>
      <h3 className="mb-1 font-display text-base font-semibold">Asset Allocation</h3>
      <p className="mb-2 text-xs text-[var(--color-muted)]">Portfolio breakdown</p>
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={allocationSeries}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              strokeWidth={0}
            >
              {allocationSeries.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "rgba(11,13,20,0.9)",
                border: "1px solid #1d2030",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {allocationSeries.map((a) => (
          <div key={a.name} className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
            <span className="h-2 w-2 rounded-full" style={{ background: a.color }} />
            {a.name} <span className="ml-auto font-mono text-[var(--color-ink)]">{a.value}%</span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
