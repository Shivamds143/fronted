import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import MagneticButton from "./MagneticButton";
import Particles from "./Particles";

export default function CTA() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] px-8 py-16 text-center sm:px-16"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-azure)]/25 via-[var(--color-violet)]/20 to-transparent" />
        <div className="glass-strong absolute inset-0" />
        <Particles count={20} />

        <div className="relative z-10">
          <h2 className="mx-auto max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Put your dashboard on autopilot
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-[var(--color-muted)] sm:text-base">
            Join thousands of teams running their markets desk on NexusAI.
            No credit card required.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton className="w-full sm:w-auto">
              Explore Dashboard <HiArrowRight />
            </MagneticButton>
            <MagneticButton variant="ghost" className="w-full sm:w-auto">
              Talk to Sales
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
