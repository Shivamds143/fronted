import { motion } from "framer-motion";
import { HiCheck } from "react-icons/hi";
import { SectionHeading } from "./DashboardPreview";
import MagneticButton from "./MagneticButton";
import { pricingPlans } from "@/data/content";

export default function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-24 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans that scale with your desk"
          desc="Start free. Upgrade when the AI starts paying for itself."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex flex-col rounded-3xl p-8 ${
                plan.highlighted
                  ? "glass-strong border-glow scale-[1.02]"
                  : "glass"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--color-azure)] to-[var(--color-violet)] px-4 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-muted)]">{plan.tagline}</p>

              <div className="mt-6 flex items-baseline gap-1">
                {plan.price !== null ? (
                  <>
                    <span className="font-display text-4xl font-semibold">${plan.price}</span>
                    <span className="text-sm text-[var(--color-dim)]">/{plan.period}</span>
                  </>
                ) : (
                  <span className="font-display text-3xl font-semibold">Custom</span>
                )}
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--color-muted)]">
                    <HiCheck className="mt-0.5 shrink-0 text-[var(--color-mint)]" />
                    {f}
                  </li>
                ))}
              </ul>

              <MagneticButton
                variant={plan.highlighted ? "primary" : "ghost"}
                className="mt-8 w-full"
              >
                {plan.cta}
              </MagneticButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
