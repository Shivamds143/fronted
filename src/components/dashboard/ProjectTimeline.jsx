import GlassCard from "./GlassCard";

const projects = [
  { name: "Quant Model v4", progress: 82, color: "var(--color-azure-soft)" },
  { name: "Risk Engine Rebuild", progress: 61, color: "var(--color-violet-soft)" },
  { name: "Mobile App Launch", progress: 45, color: "var(--color-mint)" },
  { name: "Compliance Audit", progress: 93, color: "var(--color-rose)" },
];

export default function ProjectTimeline() {
  return (
    <GlassCard delay={0.22}>
      <h3 className="mb-4 font-display text-base font-semibold">Project Timeline</h3>
      <div className="space-y-5">
        {projects.map((p) => (
          <div key={p.name}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-[var(--color-ink)]">{p.name}</span>
              <span className="font-mono text-[var(--color-muted)]">{p.progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-line)]">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${p.progress}%`, background: p.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
