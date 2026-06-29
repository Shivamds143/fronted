import { motion } from "framer-motion";
import {
  HiOutlineCpuChip,
  HiOutlineChartBar,
  HiOutlineCloud,
  HiOutlineShieldCheck,
  HiOutlineSignal,
  HiOutlinePuzzlePiece,
} from "react-icons/hi2";
import { SectionHeading } from "./DashboardPreview";
import { features } from "@/data/content";

const icons = {
  automation: HiOutlineCpuChip,
  analytics: HiOutlineChartBar,
  cloud: HiOutlineCloud,
  security: HiOutlineShieldCheck,
  monitor: HiOutlineSignal,
  api: HiOutlinePuzzlePiece,
};

export default function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="Everything your desk needs, native to AI"
          desc="Six pillars that replace a dozen disconnected tools with one intelligent layer."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="glass group relative overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:border-[var(--color-azure-soft)]/30"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--color-violet)]/0 blur-2xl transition-all duration-500 group-hover:bg-[var(--color-violet)]/20" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-azure)]/20 to-[var(--color-violet)]/20 text-[var(--color-azure-soft)] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
