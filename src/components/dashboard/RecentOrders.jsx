import GlassCard from "./GlassCard";
import { recentOrders } from "@/data/content";

const statusStyles = {
  Filled: "text-[var(--color-mint)] bg-[var(--color-mint)]/10",
  Pending: "text-[var(--color-azure-soft)] bg-[var(--color-azure-soft)]/10",
  Cancelled: "text-[var(--color-rose)] bg-[var(--color-rose)]/10",
};

export default function RecentOrders() {
  return (
    <GlassCard delay={0.1} className="lg:col-span-2" hover={false}>
      <h3 className="mb-4 font-display text-base font-semibold">Recent Orders</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-xs">
          <thead>
            <tr className="text-[var(--color-dim)]">
              <th className="pb-3 font-mono font-normal">Order</th>
              <th className="pb-3 font-mono font-normal">Client</th>
              <th className="pb-3 font-mono font-normal">Amount</th>
              <th className="pb-3 font-mono font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr
                key={o.id}
                className="border-t border-[var(--color-line)] transition-colors hover:bg-white/[0.02]"
              >
                <td className="py-3 font-mono text-[var(--color-muted)]">{o.id}</td>
                <td className="py-3 text-[var(--color-ink)]">{o.client}</td>
                <td className="py-3 font-mono">{o.amount}</td>
                <td className="py-3">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${statusStyles[o.status]}`}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
