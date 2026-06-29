import { useMemo } from "react";

export default function Particles({ count = 36, className = "" }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.4 + 0.6,
        dur: Math.random() * 6 + 5,
        delay: Math.random() * 6,
        hue: Math.random() > 0.5 ? "var(--color-azure-soft)" : "var(--color-violet-soft)",
        opacity: Math.random() * 0.5 + 0.2,
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-drift"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            background: d.hue,
            opacity: d.opacity,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
            boxShadow: `0 0 6px 1px ${d.hue}`,
          }}
        />
      ))}
    </div>
  );
}
