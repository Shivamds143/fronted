import { motion } from "framer-motion";
import { HiArrowRight, HiOutlinePlay } from "react-icons/hi";
import SplitText from "./SplitText";
import MagneticButton from "./MagneticButton";
import Particles from "./Particles";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100vh] w-full items-center justify-center overflow-hidden"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/video/hero-dashboard.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-void)]/70 via-[var(--color-void)]/55 to-[var(--color-void)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(124,92,252,0.18),transparent_60%)]" />
      <Particles count={28} />

      <div className="relative z-10 mx-4 mt-20 w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 2.1 }}
          className="glass-strong border-glow noise relative overflow-hidden rounded-[28px] px-7 py-10 text-center sm:px-12 sm:py-14"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.4 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)]/60 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[var(--color-azure-soft)]"
          >
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-[var(--color-mint)]" />
            AI Dashboard
          </motion.span>

          <SplitText
            as="h1"
            text="Manage Everything With Intelligence"
            className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--color-ink)] sm:text-5xl md:text-6xl"
            delay={2.55}
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.15 }}
            className="mx-auto mt-6 max-w-lg text-sm text-[var(--color-muted)] sm:text-base"
          >
            One AI-native command center for markets, portfolios, and risk —
            built for teams who refuse to operate on a delay.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.35 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <MagneticButton as="a" href="#dashboard" className="w-full sm:w-auto">
              Explore Dashboard <HiArrowRight />
            </MagneticButton>
            <MagneticButton as="a" href="#ai" variant="ghost" className="w-full sm:w-auto">
              <HiOutlinePlay /> Live Demo
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.8 }}
          className="mx-auto mt-8 flex justify-center"
        >
          <div className="flex h-9 w-6 items-start justify-center rounded-full border border-[var(--color-line)] p-1.5">
            <motion.span
              className="h-1.5 w-1 rounded-full bg-[var(--color-azure-soft)]"
              animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
